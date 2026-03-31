var tf = Object.defineProperty;
var wy = Object.getPrototypeOf;
var Ey = Reflect.get;
var nf = (e) => {
  throw TypeError(e);
};
var Sy = (e, t, n) => t in e ? tf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var c = (e, t) => tf(e, "name", { value: t, configurable: !0 });
var le = (e, t, n) => Sy(e, typeof t != "symbol" ? t + "" : t, n), Pl = (e, t, n) => t.has(e) || nf("Cannot " + n);
var p = (e, t, n) => (Pl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), N = (e, t, n) => t.has(e) ? nf("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), A = (e, t, n, i) => (Pl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), I = (e, t, n) => (Pl(e, t, "access private method"), n);
var Rl = (e, t, n, i) => ({
  set _(r) {
    A(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), Se = (e, t, n) => Ey(wy(e), n, t);
const O = "eidolon-utilities", Xs = "timeTriggerActive", Ec = "timeTriggerHideWindow", Sc = "timeTriggerShowPlayerWindow", Cc = "timeTriggerAllowRealTime", Um = "timeTriggers", Os = "timeTriggerHistory", Tc = "debug", Lc = "timeFormat", Ic = "manageTime", Oc = "secondsPerRound";
const Cy = [-30, -15, -5, 5, 15, 30], br = 1440 * 60, ks = "playSound", is = 6;
function C(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
c(C, "localize");
function en(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
c(en, "escapeHtml");
function Qe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
c(Qe, "duplicateData");
function Ty() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
c(Ty, "generateTriggerId");
function Wm(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
c(Wm, "parseTriggerTimeToSeconds");
function no() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
c(no, "getActiveScene");
function ht(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
c(ht, "getSceneFromApplication");
function ze(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
c(ze, "hasSceneDocument");
const kc = /* @__PURE__ */ new Set(), Ac = /* @__PURE__ */ new Set(), Mc = /* @__PURE__ */ new Set(), _c = /* @__PURE__ */ new Set();
let Yi = !1, To = !1, Js = is, Qs = "12h", rf = !1;
function Hl(e) {
  Yi = !!e;
  for (const t of kc)
    try {
      t(Yi);
    } catch (n) {
      console.error(`${O} | Debug change handler failed`, n);
    }
}
c(Hl, "notifyDebugChange");
function ql(e) {
  To = !!e;
  for (const t of Ac)
    try {
      t(To);
    } catch (n) {
      console.error(`${O} | Manage time change handler failed`, n);
    }
}
c(ql, "notifyManageTimeChange");
function Vm(e) {
  return e === "24h" ? "24h" : "12h";
}
c(Vm, "normalizeTimeFormatValue");
function rd(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? is : t;
}
c(rd, "normalizeSecondsPerRoundValue");
function jl(e) {
  const t = rd(e);
  Js = t;
  for (const n of Mc)
    try {
      n(t);
    } catch (i) {
      console.error(`${O} | Seconds-per-round change handler failed`, i);
    }
}
c(jl, "notifySecondsPerRoundChange");
function Bl(e) {
  const t = Vm(e);
  Qs = t;
  for (const n of _c)
    try {
      n(t);
    } catch (i) {
      console.error(`${O} | Time format change handler failed`, i);
    }
}
c(Bl, "notifyTimeFormatChange");
function Ly() {
  var t;
  if (rf) return;
  if (rf = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    console.warn(
      `${O} | game.settings.register is unavailable. Module settings could not be registered.`
    );
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(O, Tc, {
    name: C("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: C(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Hl
  }), e && game.settings.registerChange(O, Tc, Hl), Yi = od(), Hl(Yi), game.settings.register(O, Ic, {
    name: C("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: C(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : ql
  }), e && game.settings.registerChange(O, Ic, ql), To = Oy(), ql(To), game.settings.register(O, Oc, {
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
    default: is,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : jl
  }), e && game.settings.registerChange(
    O,
    Oc,
    jl
  ), Js = rd(ky()), jl(Js), game.settings.register(O, Lc, {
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
    onChange: e ? void 0 : Bl
  }), e && game.settings.registerChange(O, Lc, Bl), Qs = Vm(Gm()), Bl(Qs);
}
c(Ly, "registerTimeTriggerSettings");
function od() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(O, Tc);
  } catch (t) {
    console.error(`${O} | Failed to read debug setting`, t);
  }
  return !1;
}
c(od, "getDebugSetting");
function Iy() {
  return Yi = od(), Yi;
}
c(Iy, "refreshDebugSettingCache");
function Oy() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(O, Ic);
  } catch (t) {
    console.error(`${O} | Failed to read manage time setting`, t);
  }
  return !1;
}
c(Oy, "getManageTimeSetting");
function Gm() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(O, Lc) === "24h" ? "24h" : "12h";
  } catch (t) {
    console.error(`${O} | Failed to read time format setting`, t);
  }
  return "12h";
}
c(Gm, "getTimeFormatSetting");
function ky() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(O, Oc);
      return rd(t);
    }
  } catch (t) {
    console.error(`${O} | Failed to read seconds-per-round setting`, t);
  }
  return is;
}
c(ky, "getSecondsPerRoundSetting");
function Ay(e) {
  if (typeof e != "function")
    return () => {
    };
  kc.add(e);
  try {
    e(Yi);
  } catch (t) {
    console.error(`${O} | Debug change handler failed`, t);
  }
  return () => {
    kc.delete(e);
  };
}
c(Ay, "onDebugSettingChange");
function zm(e) {
  if (typeof e != "function")
    return () => {
    };
  Ac.add(e);
  try {
    e(To);
  } catch (t) {
    console.error(`${O} | Manage time change handler failed`, t);
  }
  return () => {
    Ac.delete(e);
  };
}
c(zm, "onManageTimeSettingChange");
function sd(e) {
  if (typeof e != "function")
    return () => {
    };
  _c.add(e);
  try {
    e(Qs);
  } catch (t) {
    console.error(`${O} | Time format change handler failed`, t);
  }
  return () => {
    _c.delete(e);
  };
}
c(sd, "onTimeFormatSettingChange");
function My(e) {
  if (typeof e != "function")
    return () => {
    };
  Mc.add(e);
  try {
    e(Js);
  } catch (t) {
    console.error(`${O} | Seconds-per-round change handler failed`, t);
  }
  return () => {
    Mc.delete(e);
  };
}
c(My, "onSecondsPerRoundSettingChange");
let ml = !1, xc = !1;
function Nc(e) {
  ml = !!e;
}
c(Nc, "updateDebugState");
function Ym() {
  xc || (xc = !0, Nc(od()), Ay((e) => {
    Nc(e), console.info(`${O} | Debug ${ml ? "enabled" : "disabled"}`);
  }));
}
c(Ym, "ensureInitialized");
function ad() {
  return xc || Ym(), ml;
}
c(ad, "shouldLog");
function Km(e) {
  if (!e.length)
    return [`${O} |`];
  const [t, ...n] = e;
  return typeof t == "string" ? [`${O} | ${t}`, ...n] : [`${O} |`, t, ...n];
}
c(Km, "formatArgs");
function _y() {
  Ym();
}
c(_y, "initializeDebug");
function xy() {
  return Nc(Iy()), ml;
}
c(xy, "syncDebugState");
function P(...e) {
  ad() && console.debug(...Km(e));
}
c(P, "debugLog");
function Nr(...e) {
  ad() && console.group(...Km(e));
}
c(Nr, "debugGroup");
function oi() {
  ad() && console.groupEnd();
}
c(oi, "debugGroupEnd");
function vr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, O, Um);
  if (!t) return [];
  const n = Qe(t), i = Array.isArray(n) ? n : [];
  return P("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
c(vr, "getTimeTriggers");
async function Xm(e, t) {
  e != null && e.setFlag && (P("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(O, Um, t));
}
c(Xm, "setTimeTriggers");
function Ny(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, O, Os);
  if (!t) return {};
  const n = Qe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, s] of Object.entries(n))
    typeof s == "number" && Number.isFinite(s) && (i[o] = s);
  return P("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
c(Ny, "getTimeTriggerHistory");
async function Ul(e, t) {
  var l, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [m, h] of Object.entries(t))
      typeof h == "number" && Number.isFinite(h) && (n[m] = h);
  const i = ((l = e.getFlag) == null ? void 0 : l.call(e, O, Os)) ?? {}, r = {};
  if (i && typeof i == "object")
    for (const [m, h] of Object.entries(i))
      typeof h == "number" && Number.isFinite(h) && (r[m] = h);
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
    removedKeys: s.filter((m) => !o.includes(m))
  });
  try {
    s.length && typeof e.unsetFlag == "function" && await e.unsetFlag(O, Os), o.length && await e.setFlag(O, Os, n);
  } catch (m) {
    console.error(`${O} | Failed to persist time trigger history`, m), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      C(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
c(Ul, "updateTimeTriggerHistory");
const Zs = /* @__PURE__ */ new Map(), of = /* @__PURE__ */ new Set();
function $y(e) {
  if (!(e != null && e.id))
    throw new Error(`${O} | Action definitions require an id.`);
  if (Zs.has(e.id))
    throw new Error(`${O} | Duplicate time trigger action id: ${e.id}`);
  Zs.set(e.id, {
    ...e
  }), P("Registered time trigger action", { actionId: e.id });
}
c($y, "registerAction");
function rs(e) {
  return Zs.get(e) ?? null;
}
c(rs, "getAction");
function Dy(e) {
  const t = rs(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
c(Dy, "getActionLabel");
function sf() {
  return Array.from(Zs.values());
}
c(sf, "listActions");
async function Jm(e, t) {
  var i, r;
  const n = rs(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = C(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), console.warn(`${O} | Unknown time trigger action`, t), P("Encountered unknown time trigger action", {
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
c(Jm, "executeTriggerAction");
function Fy(e) {
  const t = rs(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: en, localize: C }) ?? [];
}
c(Fy, "buildActionSummaryParts");
function Py(e) {
  const t = rs(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: en, localize: C }) ?? "";
}
c(Py, "buildActionFormSection");
function Ry(e, t) {
  const n = rs(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
c(Ry, "applyActionFormData");
function Hy(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (of.has(i)) return;
  of.add(i);
  const r = C(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), console.warn(`${O} | Missing trigger data (${n})`, { scene: e == null ? void 0 : e.id, trigger: t });
}
c(Hy, "warnMissingTriggerData");
async function qy({ scene: e, trigger: t }) {
  var o, s, a, l, u;
  const n = (a = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : a.call(s);
  if (!n) {
    Hy(e, t, "missing-audio-path");
    return;
  }
  const i = {
    src: n,
    autoplay: !0,
    loop: !1
  }, r = (() => {
    var d, f, m, h, g;
    return typeof ((f = (d = foundry == null ? void 0 : foundry.audio) == null ? void 0 : d.AudioHelper) == null ? void 0 : f.play) == "function" ? foundry.audio.AudioHelper.play(i, !0) : typeof ((h = (m = game == null ? void 0 : game.audio) == null ? void 0 : m.constructor) == null ? void 0 : h.play) == "function" ? game.audio.constructor.play(i, !0) : typeof ((g = game == null ? void 0 : game.audio) == null ? void 0 : g.play) == "function" ? game.audio.play(i, !0) : null;
  })();
  if (!r) {
    console.error(`${O} | Foundry audio helper is unavailable`), (u = (l = ui.notifications) == null ? void 0 : l.error) == null || u.call(
      l,
      C(
        "EIDOLON.TimeTrigger.AudioHelperUnavailable",
        "Unable to play audio for a time trigger because the Foundry audio helper is unavailable."
      )
    );
    return;
  }
  await r;
}
c(qy, "executePlaySoundAction");
$y({
  id: ks,
  label: /* @__PURE__ */ c(() => C("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: qy,
  buildSummaryParts: /* @__PURE__ */ c(({ trigger: e, escapeHtml: t, localize: n }) => {
    var r;
    return (r = e == null ? void 0 : e.data) != null && r.path ? [`${t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File"))}: ${t(e.data.path)}`] : [];
  }, "buildSummaryParts"),
  buildFormContent: /* @__PURE__ */ c(({ trigger: e, escapeHtml: t, localize: n }) => {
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
  prepareFormData: /* @__PURE__ */ c(({ trigger: e, formData: t }) => {
    var n, i;
    e.data.path = ((i = (n = t.playSoundPath) == null ? void 0 : n.trim) == null ? void 0 : i.call(n)) ?? "";
  }, "prepareFormData")
});
var _m;
const { ApplicationV2: Tt, HandlebarsApplicationMixin: Lt } = ((_m = foundry.applications) == null ? void 0 : _m.api) ?? {};
if (!Tt || !Lt)
  throw new Error(
    `${O} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
const ci = "AM", Ki = "PM";
function si() {
  return Gm();
}
c(si, "getConfiguredTimeFormat");
function hl(e) {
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
c(hl, "parseCanonicalTimeString");
function mn({ hours: e, minutes: t, seconds: n }) {
  if (!Number.isInteger(e) || !Number.isInteger(t) || e < 0 || e > 23 || t < 0 || t > 59) return null;
  const i = String(e).padStart(2, "0"), r = String(t).padStart(2, "0");
  if (Number.isInteger(n)) {
    if (n < 0 || n > 59) return null;
    const o = String(n).padStart(2, "0");
    return `${i}:${r}:${o}`;
  }
  return `${i}:${r}`;
}
c(mn, "formatCanonicalTime");
function jy(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, s = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const a = t ?? si();
  return ea(
    {
      hours: n,
      minutes: i,
      seconds: s
    },
    a
  );
}
c(jy, "formatTimeComponentsForDisplay");
function By(e, { format: t } = {}) {
  const n = hl(e);
  if (!n) return "";
  const i = t ?? si();
  return ea(n, i);
}
c(By, "formatTriggerTimeForDisplay");
function ea(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const m = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${m}:${String(r).padStart(2, "0")}` : m;
  }
  const s = n >= 12 ? Ki : ci, a = n % 12 === 0 ? 12 : n % 12, l = String(a), u = String(i).padStart(2, "0"), d = `${l}:${u}`, f = s === ci ? C("EIDOLON.TimeTrigger.TimePeriodAM", ci) : C("EIDOLON.TimeTrigger.TimePeriodPM", Ki);
  if (o) {
    const m = String(r).padStart(2, "0");
    return `${d}:${m} ${f}`;
  }
  return `${d} ${f}`;
}
c(ea, "formatTimeParts");
function af(e, t = si()) {
  const n = hl(e);
  if (t === "24h")
    return {
      format: t,
      canonical: n ? mn(n) ?? "" : "",
      hour: n ? String(n.hours).padStart(2, "0") : "",
      minute: n ? String(n.minutes).padStart(2, "0") : ""
    };
  if (!n)
    return {
      format: t,
      canonical: "",
      hour: "",
      minute: "",
      period: ci
    };
  const i = n.hours >= 12 ? Ki : ci, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: mn(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
c(af, "getTimeFormValues");
function Uy({ hour: e, minute: t, period: n, time: i }, r = si()) {
  if (r === "24h") {
    const h = typeof e == "string" ? e.trim() : "", g = typeof t == "string" ? t.trim() : "", y = typeof i == "string" ? i.trim() : "";
    if (!h && !g && y) {
      const E = hl(y);
      return E ? { canonical: mn(E) ?? "", error: null } : {
        canonical: "",
        error: C(
          "EIDOLON.TimeTrigger.TimeFormatInvalid24",
          "Enter a valid time in HH:MM format."
        )
      };
    }
    if (!h || !g)
      return {
        canonical: "",
        error: C("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.")
      };
    const w = Number(h), v = Number(g);
    return !Number.isInteger(w) || w < 0 || w > 23 ? {
      canonical: "",
      error: C(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    } : !Number.isInteger(v) || v < 0 || v > 59 ? {
      canonical: "",
      error: C(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    } : { canonical: mn({
      hours: w,
      minutes: v
    }) ?? "", error: null };
  }
  const o = typeof e == "string" ? e.trim() : "", s = typeof t == "string" ? t.trim() : "", a = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!o || !s || !a)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (a !== ci && a !== Ki)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  const l = Number(o), u = Number(s);
  if (!Number.isInteger(l) || l < 1 || l > 12)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  if (!Number.isInteger(u) || u < 0 || u > 59)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  const d = l % 12, m = {
    hours: a === Ki ? d + 12 : d,
    minutes: u
  };
  return {
    canonical: mn(m) ?? "",
    error: null
  };
}
c(Uy, "normalizeFormTimeInput");
function Wy() {
  return [
    {
      value: ci,
      label: C("EIDOLON.TimeTrigger.TimePeriodAM", ci)
    },
    {
      value: Ki,
      label: C("EIDOLON.TimeTrigger.TimePeriodPM", Ki)
    }
  ];
}
c(Wy, "getPeriodOptions");
var xi, Ni, ce, Qm, $a, Da, Zm, Dc, Fc, Fa, Pa, eh, th, nh, Pc, Rc, Hc, Ra, Ha, qc, qa, ih, rh;
const Ai = class Ai extends Lt(Tt) {
  constructor(n = {}) {
    var s;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    N(this, ce);
    N(this, xi, null);
    N(this, Ni, null);
    N(this, $a, /* @__PURE__ */ c((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && (P("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    N(this, Da, /* @__PURE__ */ c((n) => {
      var i, r;
      n.preventDefault(), !(!this.showControls || !((i = game.user) != null && i.isGM)) && (P("Time value double clicked", { sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null }), I(this, ce, Zm).call(this));
    }, "#onTimeDoubleClick"));
    N(this, Fa, /* @__PURE__ */ c((n) => {
      if (this.isEditingTime && !this._commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const i = n.currentTarget, r = typeof (i == null ? void 0 : i.value) == "string" ? i.value : "";
          I(this, ce, Fc).call(this, r);
        } else n.key === "Escape" && (n.preventDefault(), I(this, ce, Dc).call(this));
    }, "#onTimeInputKeydown"));
    N(this, Pa, /* @__PURE__ */ c((n) => {
      if (!this.isEditingTime || this._commitTimeInProgress || this._suppressBlurCommit) return;
      const i = n.currentTarget, r = typeof (i == null ? void 0 : i.value) == "string" ? i.value : "";
      I(this, ce, Fc).call(this, r);
    }, "#onTimeInputBlur"));
    N(this, Ra, /* @__PURE__ */ c((n) => {
      const i = !!n;
      if (this.manageTimeEnabled === i) return;
      this.manageTimeEnabled = i, (this.rendered ?? this.isRendered ?? !1) && this.render({ force: !0 });
    }, "#handleManageTimeChange"));
    N(this, Ha, /* @__PURE__ */ c(async (n) => {
      var o, s, a, l, u, d, f, m, h;
      if (n.preventDefault(), !this.showControls || !((o = game.user) != null && o.isGM)) return;
      if (!this.manageTimeEnabled) {
        (a = (s = ui.notifications) == null ? void 0 : s.error) == null || a.call(
          s,
          C(
            "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
            "Enable Manage Time in module settings to allow automatic real-time flow."
          )
        );
        return;
      }
      const i = this.scene;
      if (!i || typeof i.setFlag != "function") {
        (u = (l = ui.notifications) == null ? void 0 : l.error) == null || u.call(
          l,
          C(
            "EIDOLON.TimeTrigger.SceneUnavailable",
            "The active scene is unavailable. Try again after reloading the world."
          )
        );
        return;
      }
      const r = !this.sceneAllowsRealTime;
      try {
        await i.setFlag(O, Cc, r), this.sceneAllowsRealTime = r;
        const g = r ? C(
          "EIDOLON.TimeTrigger.SceneRealTimeEnabled",
          "Automatic real-time flow enabled for this scene."
        ) : C(
          "EIDOLON.TimeTrigger.SceneRealTimeDisabled",
          "Automatic real-time flow disabled for this scene."
        );
        (f = (d = ui.notifications) == null ? void 0 : d.info) == null || f.call(d, g);
      } catch (g) {
        console.error(`${O} | Failed to toggle scene real-time flow`, g), (h = (m = ui.notifications) == null ? void 0 : m.error) == null || h.call(
          m,
          C(
            "EIDOLON.TimeTrigger.SceneRealTimeToggleError",
            "Failed to update the scene's real-time flow setting."
          )
        );
      } finally {
        this.render({ force: !0 });
      }
    }, "#onRealTimeToggleClick"));
    N(this, qa, /* @__PURE__ */ c(() => {
      (this.rendered ?? this.isRendered ?? !1) && (this.isEditingTime && (this.editValue = I(this, ce, Pc).call(this)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.isEditingTime = !1, this.editValue = "", this._commitTimeInProgress = !1, this._suppressBlurCommit = !1, this.manageTimeEnabled = !1, this.sceneAllowsRealTime = I(this, ce, qc).call(this), A(this, xi, sd(p(this, qa))), A(this, Ni, zm(p(this, Ra)));
  }
  async _prepareContext() {
    var v, b;
    const n = ((v = game.time) == null ? void 0 : v.components) ?? {}, r = ((n == null ? void 0 : n.second) !== void 0 && (n == null ? void 0 : n.second) !== null ? jy(n) : null) ?? I(this, ce, Qm).call(this), o = si(), s = o === "24h", a = s ? C("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : C("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), l = this.showControls ? C(
      "EIDOLON.TimeTrigger.EditTimeHint",
      "Double-click to set a specific time."
    ) : "", u = this.showControls ? C(
      "EIDOLON.TimeTrigger.EditTimeLabel",
      "New time (HH:MM or HH:MM AM/PM)"
    ) : "", d = Cy.map((E) => ({
      minutes: E,
      label: E > 0 ? `+${E}` : `${E}`
    })), f = !!this.manageTimeEnabled, m = I(this, ce, qc).call(this);
    this.sceneAllowsRealTime = m;
    const h = C(
      "EIDOLON.TimeTrigger.SceneRealTimeEnable",
      "Enable automatic real-time flow for this scene."
    ), g = C(
      "EIDOLON.TimeTrigger.SceneRealTimeDisable",
      "Disable automatic real-time flow for this scene."
    ), y = C(
      "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
      "Enable Manage Time in module settings to allow automatic real-time flow."
    );
    return {
      formattedTime: r,
      deltas: d,
      manageTimeEnabled: f,
      sceneAllowsRealTime: m,
      realTimeButtonLabel: f ? m ? g : h : y,
      isGM: ((b = game.user) == null ? void 0 : b.isGM) ?? !1,
      showControls: !!this.showControls,
      editHint: l,
      editLabel: u,
      editPlaceholder: a,
      timeFormat: o,
      is24Hour: s,
      isEditingTime: !!this.isEditingTime,
      editValue: this.isEditingTime ? this.editValue ?? "" : ""
    };
  }
  async close(n = {}) {
    var r, o;
    if (!n.force)
      return (this.rendered ?? this.isRendered ?? !1) || (P("TimeTriggerWindow close request rerendering", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null
      }), this.render({ force: !0 })), this;
    P("Closing time trigger window", { sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null, force: !0 });
    const i = await super.close(n);
    return I(this, ce, ih).call(this), I(this, ce, rh).call(this), i;
  }
  async _advanceTime(n) {
    var r, o, s, a, l, u, d;
    const i = n * 60;
    if (P("Advancing world time", { sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null, minutes: n, seconds: i }), !((o = game.user) != null && o.isGM)) {
      (a = (s = ui.notifications) == null ? void 0 : s.warn) == null || a.call(s, C("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time."));
      return;
    }
    try {
      await game.time.advance(i);
    } catch (f) {
      console.error(`${O} | Failed to advance time`, f), (u = (l = ui.notifications) == null ? void 0 : l.error) == null || u.call(
        l,
        C("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
      ), P("Failed to advance time from window", {
        sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
        minutes: n,
        message: (f == null ? void 0 : f.message) ?? String(f)
      });
    }
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = this.element;
    if (r) {
      if (this.showControls) {
        P("Binding time trigger interactions", {
          sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
          buttonCount: r.querySelectorAll("[data-delta]").length
        }), r.querySelectorAll("[data-delta]").forEach((u) => {
          u.addEventListener("click", p(this, $a));
        });
        const s = r.querySelector('.time-trigger-window__time-value[data-editable="true"]');
        s && s.addEventListener("dblclick", p(this, Da), { once: !1 });
        const a = r.querySelector(".time-trigger-window__time-input");
        a && (a.addEventListener("keydown", p(this, Fa)), a.addEventListener("blur", p(this, Pa)), typeof a.focus == "function" && (a.focus(), typeof a.select == "function" && a.select()));
        const l = r.querySelector('[data-action="toggle-real-time"]');
        l && l.addEventListener("click", p(this, Ha));
      }
      this._suppressBlurCommit = !1;
    }
  }
};
xi = new WeakMap(), Ni = new WeakMap(), ce = new WeakSet(), Qm = /* @__PURE__ */ c(function() {
  var l;
  const n = (l = game.time) == null ? void 0 : l.worldTime;
  if (typeof n != "number" || !Number.isFinite(n)) return "";
  const i = 1440 * 60, r = (Math.floor(n) % i + i) % i, o = Math.floor(r / 3600), s = Math.floor(r % 3600 / 60), a = r % 60;
  return ea({ hours: o, minutes: s, seconds: a }, si());
}, "#formatFallbackTime"), $a = new WeakMap(), Da = new WeakMap(), Zm = /* @__PURE__ */ c(function() {
  var n;
  (n = game.user) != null && n.isGM && (this.isEditingTime = !0, this._suppressBlurCommit = !1, this.editValue = I(this, ce, Pc).call(this), this.render({ force: !0 }));
}, "#enterTimeEditMode"), Dc = /* @__PURE__ */ c(function() {
  this.isEditingTime = !1, this.editValue = "", this._suppressBlurCommit = !1, this.render({ force: !0 });
}, "#cancelTimeEdit"), Fc = /* @__PURE__ */ c(async function(n) {
  var o, s, a;
  if (!((o = game.user) != null && o.isGM) || !this.isEditingTime || this._commitTimeInProgress) return;
  this._commitTimeInProgress = !0;
  const i = typeof n == "string" ? n.trim() : "";
  if (!i) {
    I(this, ce, Dc).call(this), this._commitTimeInProgress = !1;
    return;
  }
  const r = I(this, ce, nh).call(this, i);
  if (r.error) {
    (a = (s = ui.notifications) == null ? void 0 : s.error) == null || a.call(s, r.error), this._suppressBlurCommit = !0, this.editValue = i, this.render({ force: !0 }), this._commitTimeInProgress = !1;
    return;
  }
  try {
    await I(this, ce, th).call(this, r.seconds, r.includeSeconds) ? (this.isEditingTime = !1, this.editValue = "", this.render({ force: !0 })) : (this.editValue = i, this.render({ force: !0 }));
  } finally {
    this._commitTimeInProgress = !1;
  }
}, "#commitTimeInput"), Fa = new WeakMap(), Pa = new WeakMap(), eh = /* @__PURE__ */ c(function() {
  var u, d;
  const n = (u = game.time) == null ? void 0 : u.worldTime;
  if (typeof n != "number" || !Number.isFinite(n))
    return "";
  const i = ((d = game.time) == null ? void 0 : d.components) ?? {}, r = Number(i.hour), o = Number(i.minute), s = i.second !== void 0 ? Number(i.second) : null, a = Number.isInteger(s);
  return (Number.isFinite(r) && Number.isFinite(o) ? mn({
    hours: Math.max(0, Math.min(23, Number(r))),
    minutes: Math.max(0, Math.min(59, Number(o))),
    seconds: a && Number.isFinite(s) ? Math.max(0, Math.min(59, Number(s))) : void 0
  }) ?? "" : "") ?? "";
}, "#getCurrentCanonicalTime"), th = /* @__PURE__ */ c(async function(n, i) {
  var m, h, g, y, w, v, b, E, S, T;
  const r = (m = game.time) == null ? void 0 : m.worldTime;
  if (typeof r != "number" || !Number.isFinite(r))
    return (g = (h = ui.notifications) == null ? void 0 : h.error) == null || g.call(
      h,
      C(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(n) || n < 0 || n >= br)
    return (w = (y = ui.notifications) == null ? void 0 : y.error) == null || w.call(
      y,
      C(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const a = Math.floor(r / br) * br + n - r;
  if (!Number.isFinite(a) || a === 0)
    return !0;
  const l = Math.floor(n / 3600), u = Math.floor(n % 3600 / 60), d = n % 60, f = mn({
    hours: l,
    minutes: u,
    seconds: i ? d : void 0
  });
  try {
    P("Updating world time directly", {
      sceneId: ((v = this.scene) == null ? void 0 : v.id) ?? null,
      targetCanonical: f ?? null,
      diff: a
    }), await game.time.advance(a);
    const L = ea(
      {
        hours: l,
        minutes: u,
        seconds: i ? d : null
      },
      si()
    );
    (E = (b = ui.notifications) == null ? void 0 : b.info) == null || E.call(
      b,
      C(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (L) {
    return console.error(`${O} | Failed to set world time`, L), (T = (S = ui.notifications) == null ? void 0 : S.error) == null || T.call(
      S,
      C(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}, "#applyTargetSeconds"), nh = /* @__PURE__ */ c(function(n) {
  var f;
  const i = C(
    "EIDOLON.TimeTrigger.EditTimeInvalid",
    "Enter a valid time like 14:30 or 2:30 PM."
  );
  if (typeof n != "string")
    return { error: i };
  const r = n.trim();
  if (!r)
    return { error: i };
  const o = r.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (o) {
    const m = Number(o[1]), h = Number(o[2]), g = o[3] !== void 0 ? Number(o[3]) : void 0;
    if (Number.isInteger(m) && m >= 0 && m <= 23 && Number.isInteger(h) && h >= 0 && h <= 59 && (g === void 0 || Number.isInteger(g) && g >= 0 && g <= 59)) {
      const y = m * 3600 + h * 60 + (g ?? 0);
      return {
        canonical: mn({ hours: m, minutes: h, seconds: g }),
        seconds: y,
        includeSeconds: g !== void 0,
        error: null
      };
    }
    return { error: i };
  }
  const { amLower: s, pmLower: a, periodPattern: l } = I(this, ce, Rc).call(this), u = r.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (u) {
    let m = Number(u[1]);
    const h = Number(u[2]), g = u[3] !== void 0 ? Number(u[3]) : void 0, y = u[4] ?? "", w = typeof y == "string" ? ((f = y.toLocaleLowerCase) == null ? void 0 : f.call(y)) ?? y.toLowerCase() : "";
    if (Number.isInteger(m) && m >= 1 && m <= 12 && Number.isInteger(h) && h >= 0 && h <= 59 && (g === void 0 || Number.isInteger(g) && g >= 0 && g <= 59) && (w === s || w === a || w === "am" || w === "pm")) {
      m = m % 12, (w === a || w === "pm") && (m += 12);
      const b = m * 3600 + h * 60 + (g ?? 0);
      return {
        canonical: mn({ hours: m, minutes: h, seconds: g }),
        seconds: b,
        includeSeconds: g !== void 0,
        error: null
      };
    }
    return { error: i };
  }
  const d = Wm(r);
  if (d !== null) {
    const m = Math.floor(d / 3600), h = Math.floor(d % 3600 / 60), g = d % 60, y = g !== 0;
    return {
      canonical: mn({
        hours: m,
        minutes: h,
        seconds: y ? g : void 0
      }),
      seconds: d,
      includeSeconds: y,
      error: null
    };
  }
  return { error: i };
}, "#parseInputTime"), Pc = /* @__PURE__ */ c(function() {
  const n = I(this, ce, eh).call(this);
  if (!n) return "";
  if (si() === "24h")
    return n;
  const r = hl(n);
  if (!r) return n;
  const o = Number(r.hours), s = Number(r.minutes), a = r.seconds !== null && r.seconds !== void 0 ? Number(r.seconds) : void 0;
  if (!Number.isFinite(o) || !Number.isFinite(s)) return n;
  const l = Number.isFinite(a), u = o % 12 === 0 ? 12 : o % 12, d = String(s).padStart(2, "0"), f = l ? `:${String(a).padStart(2, "0")}` : "", { amLabel: m, pmLabel: h } = I(this, ce, Rc).call(this), g = o >= 12 ? h : m;
  return `${u}:${d}${f} ${g}`.trim();
}, "#getInitialEditValue"), Rc = /* @__PURE__ */ c(function() {
  var u, d;
  const n = C("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), i = C("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = ((d = i.toLocaleLowerCase) == null ? void 0 : d.call(i)) ?? i.toLowerCase(), s = I(this, ce, Hc).call(this, n), a = I(this, ce, Hc).call(this, i), l = `${s}|${a}|AM|PM`;
  return {
    amLabel: n,
    pmLabel: i,
    amLower: r,
    pmLower: o,
    periodPattern: l
  };
}, "#getPeriodMatchData"), Hc = /* @__PURE__ */ c(function(n) {
  return typeof n != "string" ? "" : n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}, "#escapeForRegex"), Ra = new WeakMap(), Ha = new WeakMap(), qc = /* @__PURE__ */ c(function() {
  const n = this.scene;
  if (!n || typeof n.getFlag != "function") return !1;
  try {
    return !!n.getFlag(O, Cc);
  } catch (i) {
    P("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (n == null ? void 0 : n.id) ?? null,
      message: (i == null ? void 0 : i.message) ?? String(i)
    });
  }
  return !1;
}, "#readSceneRealTimeFlag"), qa = new WeakMap(), ih = /* @__PURE__ */ c(function() {
  if (typeof p(this, xi) == "function")
    try {
      p(this, xi).call(this);
    } catch (n) {
      console.error(`${O} | Failed to dispose time format subscription`, n);
    }
  A(this, xi, null);
}, "#disposeTimeFormatSubscription"), rh = /* @__PURE__ */ c(function() {
  if (typeof p(this, Ni) == "function")
    try {
      p(this, Ni).call(this);
    } catch (n) {
      console.error(`${O} | Failed to dispose manage time subscription`, n);
    }
  A(this, Ni, null);
}, "#disposeManageTimeSubscription"), c(Ai, "TimeTriggerWindow"), le(Ai, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Ai, Ai, "DEFAULT_OPTIONS"),
  {
    id: `${O}-time-trigger`,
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
)), le(Ai, "PARTS", {
  content: {
    template: `modules/${O}/templates/time-trigger.html`
  }
});
let $c = Ai;
function tr(e, t = {}) {
  if (typeof e != "function")
    throw new TypeError("createApplicationFactory requires a constructor function.");
  const n = /* @__PURE__ */ c(function(r = {}) {
    const o = foundry.utils.mergeObject(
      t ?? {},
      r ?? {},
      { inplace: !1 }
    );
    return new e(o);
  }, "applicationFactory");
  return n.__eidolonFactorySignature = "options", n.__eidolonFactoryTarget = e, n;
}
c(tr, "createApplicationFactory");
const lf = /* @__PURE__ */ new Set();
var He, yt, $i, qr, oh, sh;
const zd = class zd {
  constructor({ windowFactory: t } = {}) {
    N(this, qr);
    N(this, He, null);
    N(this, yt, null);
    N(this, $i);
    const n = tr($c);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? A(this, $i, (r, o = {}) => t({ scene: r, ...o ?? {} })) : A(this, $i, t) : A(this, $i, /* @__PURE__ */ c((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    P("TimeTriggerManager#onReady", { worldTime: t }), t !== null && A(this, yt, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? no();
    P("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = no();
    P("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    P("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!p(this, He)
    }), p(this, He) && p(this, He).render();
    const i = no(), r = I(this, qr, oh).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var l, u, d;
    if (!t) return;
    const n = !!((l = game.user) != null && l.isGM), i = !!t.getFlag(O, Xs), r = !!t.getFlag(O, Ec), o = !!t.getFlag(O, Sc);
    if (P("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, He) && (P("Closing time trigger window", { reason: "not-visible" }), p(this, He).close({ force: !0 }), A(this, He, null));
      return;
    }
    const a = !!n;
    if (p(this, He) && ((u = p(this, He).scene) == null ? void 0 : u.id) === t.id) {
      P("Refreshing existing time trigger window", { sceneId: t.id }), p(this, He).showControls = a, p(this, He).render();
      return;
    }
    p(this, He) && (P("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, He).scene) == null ? void 0 : d.id) ?? null
    }), p(this, He).close({ force: !0 })), A(this, He, p(this, $i).call(this, t, { showControls: a })), P("Rendering new time trigger window", { sceneId: t.id }), p(this, He).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var l;
    const r = t ?? no();
    if (!r) {
      P("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && A(this, yt, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((l = game.time) == null ? void 0 : l.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, a = s !== null ? s : typeof p(this, yt) == "number" && Number.isFinite(p(this, yt)) ? p(this, yt) : o;
    Nr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: a,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await I(this, qr, sh).call(this, r, a, o);
    } catch (u) {
      console.error(`${O} | Unexpected error while evaluating time triggers`, u), P("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      A(this, yt, o), oi();
    }
  }
};
He = new WeakMap(), yt = new WeakMap(), $i = new WeakMap(), qr = new WeakSet(), oh = /* @__PURE__ */ c(function(t, n) {
  return typeof p(this, yt) == "number" && Number.isFinite(p(this, yt)) ? (P("Resolved previous world time from cache", {
    previousWorldTime: p(this, yt)
  }), p(this, yt)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (P("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), sh = /* @__PURE__ */ c(async function(t, n, i) {
  var g, y, w;
  if (!((g = game.user) != null && g.isGM)) {
    P("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(t != null && t.id)) {
    P("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!t.getFlag(O, Xs)) {
    P("Skipping trigger evaluation because scene is inactive", { sceneId: t.id });
    return;
  }
  if (typeof i != "number" || !Number.isFinite(i)) return;
  (typeof n != "number" || !Number.isFinite(n)) && (n = i);
  const o = vr(t);
  if (!o.length) {
    P("No time triggers configured for scene", { sceneId: t.id });
    return;
  }
  const s = Ny(t), a = /* @__PURE__ */ new Set();
  for (const v of o)
    v != null && v.id && a.add(v.id);
  let l = !1;
  for (const v of Object.keys(s))
    a.has(v) || (delete s[v], l = !0);
  if (Nr("Evaluating scene time triggers", {
    sceneId: t.id,
    previousWorldTime: n,
    currentWorldTime: i,
    triggerCount: o.length
  }), i <= n) {
    P("Detected world time rewind", {
      previousWorldTime: n,
      currentWorldTime: i
    });
    for (const v of o) {
      if (!(v != null && v.id) || !v.allowReplayOnRewind) continue;
      const b = s[v.id];
      typeof b == "number" ? i < b ? (P("Clearing trigger history due to rewind", {
        triggerId: v.id,
        lastFired: b,
        currentWorldTime: i
      }), delete s[v.id], l = !0) : P("Preserving trigger history after rewind", {
        triggerId: v.id,
        lastFired: b,
        currentWorldTime: i
      }) : P("No history stored for rewind-enabled trigger", {
        triggerId: v.id
      });
    }
    l && (P("Persisting history cleanup after rewind", {
      sceneId: t.id
    }), await Ul(t, s)), oi();
    return;
  }
  const u = n, d = i, f = [], m = Math.floor(u / br), h = Math.floor(d / br);
  for (const v of o) {
    if (!(v != null && v.id)) continue;
    const b = Wm(v.time);
    if (b === null) {
      Vy(t, v), P("Skipping trigger with invalid time", {
        triggerId: v.id,
        time: v.time
      });
      continue;
    }
    for (let E = m; E <= h; E++) {
      const S = E * br + b;
      if (S < u || S > d) continue;
      const L = s[v.id];
      if (typeof L == "number" && L >= S) {
        P("Skipping trigger because it already fired within window", {
          triggerId: v.id,
          lastFired: L,
          absoluteTime: S
        });
        continue;
      }
      f.push({ trigger: v, absoluteTime: S });
    }
  }
  if (!f.length) {
    l && await Ul(t, s), P("No triggers scheduled to fire within evaluation window", {
      sceneId: t.id
    }), oi();
    return;
  }
  f.sort((v, b) => v.absoluteTime - b.absoluteTime), P("Queued triggers for execution", {
    entries: f.map((v) => ({
      triggerId: v.trigger.id,
      absoluteTime: v.absoluteTime
    }))
  });
  for (const v of f)
    try {
      P("Executing time trigger action", {
        triggerId: v.trigger.id,
        absoluteTime: v.absoluteTime
      }), await Jm(t, v.trigger);
    } catch (b) {
      console.error(`${O} | Failed to execute time trigger action`, b), (w = (y = ui.notifications) == null ? void 0 : y.error) == null || w.call(
        y,
        C(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), P("Trigger execution failed", {
        triggerId: v.trigger.id,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    } finally {
      s[v.trigger.id] = v.absoluteTime, l = !0, P("Recorded trigger execution", {
        triggerId: v.trigger.id,
        absoluteTime: v.absoluteTime
      });
    }
  l && (P("Persisting trigger history updates", { sceneId: t.id }), await Ul(t, s)), oi();
}, "#evaluateSceneTimeTriggers"), c(zd, "TimeTriggerManager");
let jc = zd;
function Vy(e, t) {
  var r, o;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (lf.has(n)) return;
  lf.add(n);
  const i = C(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (o = (r = ui.notifications) == null ? void 0 : r.warn) == null || o.call(r, i), console.warn(`${O} | Invalid time for trigger`, { scene: e == null ? void 0 : e.id, trigger: t });
}
c(Vy, "warnInvalidTriggerTime");
var Ut, Fo, Wt, Un, Di, ln, Lr, ja, Ba, Po, Ro, Fi, cn, J, Uc, sr, As, Wc, Ms, Vc, sn, ah, Gc, lh, zc, ch, Ua, Wa, Va, Ga, za, Ya, Yc, uh, _s, Ka, Xa;
const Yd = class Yd {
  constructor() {
    N(this, J);
    N(this, Ut, !1);
    N(this, Fo, is);
    N(this, Wt, /* @__PURE__ */ new Map());
    N(this, Un, null);
    N(this, Di, null);
    N(this, ln, 0);
    N(this, Lr, null);
    N(this, ja, null);
    N(this, Ba, null);
    N(this, Po, !1);
    N(this, Ro, !1);
    N(this, Fi, !1);
    N(this, cn, !1);
    N(this, Ua, /* @__PURE__ */ c((t, n = {}) => {
      P("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), I(this, J, sn).call(this, { pausedOverride: t });
    }, "#handlePause"));
    N(this, Wa, /* @__PURE__ */ c((t) => {
      t != null && t.id && (p(this, Wt).set(t.id, Math.max(t.round ?? 0, 1)), P("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), I(this, J, sn).call(this));
    }, "#handleCombatStart"));
    N(this, Va, /* @__PURE__ */ c((t, n) => {
      if (!(t != null && t.id)) return;
      const i = typeof n == "number" && Number.isFinite(n) ? n : typeof t.round == "number" && Number.isFinite(t.round) ? t.round : 0, r = i > 0 ? i : 1, o = p(this, Wt).get(t.id), s = o ? Math.max(o, 1) : 1, a = r > 1 ? Math.max(r - s, 0) : 0;
      if (P("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: r,
        completedRounds: a,
        enabled: p(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), a > 0 && p(this, Ut) && p(this, cn) && !(game != null && game.paused) && I(this, J, sr).call(this) && I(this, J, As).call(this, t)) {
        const l = a * p(this, Fo);
        l > 0 && (P("GameTimeAutomation | Advancing time for completed combat rounds", {
          combatId: t.id,
          completedRounds: a,
          delta: l
        }), I(this, J, zc).call(this, l));
      }
      p(this, Wt).set(t.id, Math.max(r, 1));
    }, "#handleCombatRound"));
    N(this, Ga, /* @__PURE__ */ c((t) => {
      t != null && t.id && (p(this, Wt).delete(t.id), P("GameTimeAutomation | Combat ended", { combatId: t.id }), I(this, J, sn).call(this));
    }, "#handleCombatEnd"));
    N(this, za, /* @__PURE__ */ c((t) => {
      t != null && t.id && (p(this, Wt).delete(t.id), P("GameTimeAutomation | Combat deleted", { combatId: t.id }), I(this, J, sn).call(this));
    }, "#handleCombatDelete"));
    N(this, Ya, /* @__PURE__ */ c((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, Wt).set(t.id, i), P("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && I(this, J, sn).call(this);
      }
    }, "#handleCombatUpdate"));
    N(this, Ka, /* @__PURE__ */ c((t) => {
      I(this, J, _s).call(this, t == null ? void 0 : t.scene), I(this, J, sn).call(this);
    }, "#handleCanvasReady"));
    N(this, Xa, /* @__PURE__ */ c((t) => {
      if (!ze(t)) return;
      const n = I(this, J, Yc).call(this);
      if (!n || n.id !== t.id) return;
      I(this, J, _s).call(this, t) && I(this, J, sn).call(this);
    }, "#handleSceneUpdate"));
  }
  registerHooks() {
    p(this, Po) || (A(this, Po, !0), Hooks.on("pauseGame", p(this, Ua)), Hooks.on("combatStart", p(this, Wa)), Hooks.on("combatRound", p(this, Va)), Hooks.on("combatEnd", p(this, Ga)), Hooks.on("deleteCombat", p(this, za)), Hooks.on("updateCombat", p(this, Ya)), Hooks.on("canvasReady", p(this, Ka)), Hooks.on("updateScene", p(this, Xa)));
  }
  initialize() {
    p(this, Ro) || (A(this, Ro, !0), A(this, ja, zm((t) => {
      const n = !!t, i = n !== p(this, Ut);
      A(this, Ut, n), P("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && I(this, J, Vc).call(this), I(this, J, sn).call(this);
    })), A(this, Ba, My((t) => {
      A(this, Fo, t), P("GameTimeAutomation | Seconds per round updated", { value: t });
    })), I(this, J, Vc).call(this), I(this, J, _s).call(this), I(this, J, sn).call(this));
  }
};
Ut = new WeakMap(), Fo = new WeakMap(), Wt = new WeakMap(), Un = new WeakMap(), Di = new WeakMap(), ln = new WeakMap(), Lr = new WeakMap(), ja = new WeakMap(), Ba = new WeakMap(), Po = new WeakMap(), Ro = new WeakMap(), Fi = new WeakMap(), cn = new WeakMap(), J = new WeakSet(), Uc = /* @__PURE__ */ c(function() {
  var t;
  try {
    if (typeof ((t = globalThis.performance) == null ? void 0 : t.now) == "function")
      return globalThis.performance.now();
  } catch (n) {
    P("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return Date.now();
}, "#currentTimestamp"), sr = /* @__PURE__ */ c(function() {
  var t;
  return !!((t = game == null ? void 0 : game.user) != null && t.isGM && game.user.active !== !1);
}, "#canControlTime"), As = /* @__PURE__ */ c(function(t) {
  var i, r;
  if (!t) return !1;
  if (t.active === !0) return !0;
  if (t.active === !1) return !1;
  const n = (i = game == null ? void 0 : game.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === t.id ? !0 : ((r = game == null ? void 0 : game.combat) == null ? void 0 : r.id) === t.id ? game.combat.active ?? !0 : !1;
}, "#isCombatDocumentActive"), Wc = /* @__PURE__ */ c(function(t) {
  return t ? typeof t.started == "boolean" ? t.started : (t.round ?? 0) > 0 : !1;
}, "#hasCombatStarted"), Ms = /* @__PURE__ */ c(function() {
  var i;
  const t = Array.isArray((i = game == null ? void 0 : game.combats) == null ? void 0 : i.contents) ? game.combats.contents : [];
  for (const r of t)
    if (I(this, J, As).call(this, r) && I(this, J, Wc).call(this, r))
      return !0;
  const n = game == null ? void 0 : game.combat;
  return !!(n && I(this, J, As).call(this, n) && I(this, J, Wc).call(this, n));
}, "#isCombatRunning"), Vc = /* @__PURE__ */ c(function() {
  var n;
  p(this, Wt).clear();
  const t = Array.isArray((n = game == null ? void 0 : game.combats) == null ? void 0 : n.contents) ? game.combats.contents : [];
  for (const i of t)
    i != null && i.id && p(this, Wt).set(i.id, Math.max(i.round ?? 0, 1));
}, "#hydrateRoundTracking"), sn = /* @__PURE__ */ c(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, Ut), r = p(this, cn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: I(this, J, sr).call(this),
    combatRunning: I(this, J, Ms).call(this),
    overrideApplied: typeof t == "boolean"
  };
  if (P("GameTimeAutomation | Sync running state", s), !o || !I(this, J, sr).call(this)) {
    I(this, J, Gc).call(this);
    return;
  }
  I(this, J, ah).call(this);
}, "#syncRunningState"), ah = /* @__PURE__ */ c(function() {
  p(this, Un) === null && (A(this, Di, I(this, J, Uc).call(this)), A(this, Un, globalThis.setInterval(() => I(this, J, lh).call(this), 1e3)), P("GameTimeAutomation | Started real-time ticker"));
}, "#startRealTimeTicker"), Gc = /* @__PURE__ */ c(function() {
  p(this, Un) !== null && (globalThis.clearInterval(p(this, Un)), A(this, Un, null), P("GameTimeAutomation | Stopped real-time ticker")), A(this, Di, null), A(this, ln, 0), A(this, Fi, !1);
}, "#stopRealTimeTicker"), lh = /* @__PURE__ */ c(function() {
  if (!p(this, Ut) || !p(this, cn) || !I(this, J, sr).call(this)) {
    I(this, J, Gc).call(this);
    return;
  }
  const t = I(this, J, Uc).call(this);
  if (typeof t != "number" || !Number.isFinite(t)) return;
  const n = p(this, Di) ?? t, i = (t - n) / 1e3;
  if (A(this, Di, t), !Number.isFinite(i) || i <= 0) return;
  const r = !!(game != null && game.paused), o = I(this, J, Ms).call(this);
  if (r || o) {
    p(this, Fi) || P("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), A(this, Fi, !0), A(this, ln, 0);
    return;
  }
  A(this, Fi, !1), P("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), I(this, J, zc).call(this, i);
}, "#tickRealTime"), zc = /* @__PURE__ */ c(function(t) {
  if (!p(this, Ut) || !p(this, cn)) return;
  const n = Number(t);
  !Number.isFinite(n) || n <= 0 || (A(this, ln, p(this, ln) + n), !p(this, Lr) && A(this, Lr, I(this, J, ch).call(this)));
}, "#queueAdvance"), ch = /* @__PURE__ */ c(async function() {
  var t, n;
  for (; p(this, ln) > 0; ) {
    if (!p(this, Ut) || !p(this, cn) || game != null && game.paused || !I(this, J, sr).call(this) || I(this, J, Ms).call(this)) {
      A(this, ln, 0);
      break;
    }
    const i = p(this, ln);
    A(this, ln, 0);
    try {
      if (typeof ((t = game == null ? void 0 : game.time) == null ? void 0 : t.advance) == "function")
        P("GameTimeAutomation | Advancing world time", { delta: i }), await game.time.advance(i), P("GameTimeAutomation | World time advanced", {
          worldTime: ((n = game.time) == null ? void 0 : n.worldTime) ?? null
        });
      else {
        console.warn(`${O} | game.time.advance is unavailable; cannot manage world time.`);
        break;
      }
    } catch (r) {
      console.error(`${O} | Failed to advance world time`, r);
      break;
    }
  }
  A(this, Lr, null);
}, "#flushAdvanceQueue"), Ua = new WeakMap(), Wa = new WeakMap(), Va = new WeakMap(), Ga = new WeakMap(), za = new WeakMap(), Ya = new WeakMap(), Yc = /* @__PURE__ */ c(function() {
  const t = no();
  return ze(t) ? t : null;
}, "#getActiveSceneDocument"), uh = /* @__PURE__ */ c(function(t) {
  if (!ze(t)) return !1;
  try {
    return !!t.getFlag(O, Cc);
  } catch (n) {
    return P("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    }), !1;
  }
}, "#isSceneRealTimeAllowed"), _s = /* @__PURE__ */ c(function(t) {
  const n = ze(t) ? t : I(this, J, Yc).call(this), i = I(this, J, uh).call(this, n), r = p(this, cn);
  return A(this, cn, i), r !== i ? (P("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Ka = new WeakMap(), Xa = new WeakMap(), c(Yd, "GameTimeAutomation");
let Bc = Yd;
var xm, Wn, rt, Pi, On, Ja, Re, dh, fh, mh, hh, Qa, Xc, Za, gh, el, ph, yh;
const wn = class wn extends Lt(Tt) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: s, ...a } = n ?? {};
    super(a);
    N(this, Re);
    N(this, Wn, null);
    N(this, rt, null);
    N(this, Pi, null);
    N(this, On, null);
    N(this, Ja, /* @__PURE__ */ c(() => {
      (this.rendered ?? this.isRendered ?? !1) && (A(this, On, I(this, Re, dh).call(this)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    N(this, Qa, /* @__PURE__ */ c((n) => {
      var o, s;
      const i = n.currentTarget, r = i == null ? void 0 : i.closest("form");
      r && (P("Trigger action selection changed", {
        sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
        triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null,
        actionId: (i == null ? void 0 : i.value) ?? null
      }), I(this, Re, Xc).call(this, i.value, r));
    }, "#onActionSelectChange"));
    N(this, Za, /* @__PURE__ */ c((n) => {
      var u, d, f, m;
      n.preventDefault();
      const i = n.currentTarget, r = i == null ? void 0 : i.closest("form");
      if (!r) return;
      const o = (u = i.dataset) == null ? void 0 : u.target;
      if (!o) return;
      const s = typeof (CSS == null ? void 0 : CSS.escape) == "function" ? CSS.escape : (h) => h, a = r.querySelector(`[name="${s(o)}"]`);
      if (!a) return;
      P("Opening file picker for trigger", {
        sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
        triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
        target: o
      }), new FilePicker({
        type: ((m = i.dataset) == null ? void 0 : m.type) || "audio",
        current: a.value,
        callback: /* @__PURE__ */ c((h) => {
          var g, y;
          a.value = h, a.dispatchEvent(new Event("change")), P("Trigger form file selected", {
            sceneId: ((g = this.scene) == null ? void 0 : g.id) ?? null,
            triggerId: ((y = this.trigger) == null ? void 0 : y.id) ?? null,
            target: o,
            path: h
          });
        }, "callback")
      }).render({ force: !0 });
    }, "#onFilePicker"));
    N(this, el, /* @__PURE__ */ c(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (P("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await I(this, Re, ph).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, A(this, Pi, sd(p(this, Ja)));
  }
  async _prepareContext() {
    var n, i;
    Nr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      const r = this.trigger ?? { action: ks, data: {} }, o = r.action ?? ks, s = af(r.time), a = s.format ?? "12h", l = a === "12h" ? Wy() : [], u = s.period ?? (l.length > 0 ? l[0].value : null), d = a === "12h" ? l.map((h) => ({
        ...h,
        selected: h.value === u
      })) : [], f = sf().map((h) => ({
        id: h.id,
        label: typeof h.label == "function" ? h.label() : h.label,
        selected: h.id === o
      })), m = sf().map((h) => {
        const g = h.id === r.action ? r : { ...r, action: h.id }, y = Py(g);
        return y ? {
          id: h.id,
          visible: h.id === o,
          content: y
        } : null;
      }).filter(Boolean);
      return {
        timeValue: s.canonical ?? "",
        timeHourValue: s.hour ?? "",
        timeMinuteValue: s.minute ?? "",
        timePeriodValue: u ?? "",
        timeFormat: a,
        is12HourFormat: a === "12h",
        is24HourFormat: a === "24h",
        timePeriodOptions: d,
        actions: f,
        actionSections: m,
        allowReplayOnRewind: !!r.allowReplayOnRewind,
        labels: {
          time: C("EIDOLON.TimeTrigger.TriggerTime", "Trigger Time"),
          hour: C("EIDOLON.TimeTrigger.TriggerTimeHour", "Hour"),
          minute: C("EIDOLON.TimeTrigger.TriggerTimeMinute", "Minute"),
          period: C("EIDOLON.TimeTrigger.TriggerTimePeriod", "AM / PM"),
          action: C("EIDOLON.TimeTrigger.TriggerAction", "Action"),
          allowReplayOnRewind: C(
            "EIDOLON.TimeTrigger.AllowReplayOnRewind",
            "Allow replay after rewinding time"
          ),
          allowReplayOnRewindHint: C(
            "EIDOLON.TimeTrigger.AllowReplayOnRewindHint",
            "When enabled, this trigger can fire again if world time moves backward."
          ),
          save: C("EIDOLON.TimeTrigger.TriggerSave", "Save Trigger")
        }
      };
    } finally {
      oi();
    }
  }
  _onRender(n, i) {
    var l, u, d;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    P("Trigger form rendered", {
      sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
      triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null
    });
    const o = Array.from(((d = document == null ? void 0 : document.body) == null ? void 0 : d.classList) ?? []).find(
      (f) => f.startsWith("theme-")
    );
    o && r.classList.add(o);
    const s = r.querySelector("form");
    if (!s) return;
    I(this, Re, gh).call(this, s), I(this, Re, fh).call(this, s), s.addEventListener("submit", p(this, el));
    const a = s.querySelector("[data-action-select]");
    a && (a.addEventListener("change", p(this, Qa)), I(this, Re, Xc).call(this, a.value, s)), s.querySelectorAll("[data-action-file-picker]").forEach((f) => {
      f.addEventListener("click", p(this, Za));
    });
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, Wn)) == null || i.call(this), A(this, Wn, null), A(this, rt, null), A(this, On, null), typeof p(this, Pi) == "function")
      try {
        p(this, Pi).call(this);
      } catch (r) {
        console.error(`${O} | Failed to dispose trigger form time format subscription`, r);
      }
    return A(this, Pi, null), super.close(n);
  }
};
Wn = new WeakMap(), rt = new WeakMap(), Pi = new WeakMap(), On = new WeakMap(), Ja = new WeakMap(), Re = new WeakSet(), dh = /* @__PURE__ */ c(function() {
  var a, l, u, d, f, m, h;
  const n = (l = (a = this.element) == null ? void 0 : a.querySelector) == null ? void 0 : l.call(a, "form");
  if (!(n instanceof HTMLFormElement)) return null;
  const i = Array.from(n.elements ?? []), r = [];
  for (const g of i)
    if ((g instanceof HTMLInputElement || g instanceof HTMLSelectElement || g instanceof HTMLTextAreaElement) && g.name && !(((u = g.dataset) == null ? void 0 : u.timeHidden) !== void 0 || ((d = g.dataset) == null ? void 0 : d.timeHour) !== void 0 || ((f = g.dataset) == null ? void 0 : f.timeMinute) !== void 0 || ((m = g.dataset) == null ? void 0 : m.timePeriod) !== void 0)) {
      if (g instanceof HTMLInputElement) {
        if (g.type === "checkbox" || g.type === "radio") {
          r.push({
            kind: g.type,
            name: g.name,
            value: g.value,
            checked: g.checked
          });
          continue;
        }
        r.push({
          kind: "value",
          name: g.name,
          value: g.value
        });
        continue;
      }
      if (g instanceof HTMLSelectElement) {
        g.multiple ? r.push({
          kind: "select-multiple",
          name: g.name,
          values: Array.from(g.selectedOptions ?? []).map((y) => y.value)
        }) : r.push({
          kind: "value",
          name: g.name,
          value: g.value
        });
        continue;
      }
      r.push({
        kind: "value",
        name: g.name,
        value: g.value
      });
    }
  const o = n.querySelector("[data-time-format]");
  let s = null;
  if (o instanceof HTMLElement) {
    const g = o.querySelector("[data-time-hidden]"), y = o.querySelector("[data-time-hour]"), w = o.querySelector("[data-time-minute]"), v = o.querySelector("[data-time-period]");
    s = {
      format: ((h = o.dataset) == null ? void 0 : h.timeFormat) ?? null,
      canonical: g instanceof HTMLInputElement ? g.value : "",
      hour: y instanceof HTMLInputElement ? y.value : "",
      minute: w instanceof HTMLInputElement ? w.value : "",
      period: v instanceof HTMLSelectElement ? v.value : ""
    };
  }
  return {
    fields: r,
    time: s
  };
}, "#captureFormState"), fh = /* @__PURE__ */ c(function(n) {
  if (!p(this, On)) return;
  if (!(n instanceof HTMLFormElement)) {
    A(this, On, null);
    return;
  }
  const { fields: i = [], time: r = null } = p(this, On) ?? {};
  A(this, On, null), I(this, Re, mh).call(this, n, i), I(this, Re, hh).call(this, n, r);
}, "#restorePendingFormState"), mh = /* @__PURE__ */ c(function(n, i) {
  if (!Array.isArray(i) || i.length === 0) return;
  const r = typeof (CSS == null ? void 0 : CSS.escape) == "function" ? CSS.escape : (o) => o;
  for (const o of i) {
    if (!o || typeof o.name != "string") continue;
    const s = r(o.name);
    if (o.kind === "checkbox" || o.kind === "radio") {
      const l = `input[type="${o.kind}"][name="${s}"]`, u = n.querySelectorAll(l);
      u.forEach((d) => {
        d instanceof HTMLInputElement && (u.length === 1 || d.value === o.value) && (d.checked = !!o.checked);
      });
      continue;
    }
    if (o.kind === "select-multiple") {
      const l = n.querySelector(`select[name="${s}"]`);
      if (!(l instanceof HTMLSelectElement)) continue;
      const u = new Set(Array.isArray(o.values) ? o.values : []);
      Array.from(l.options ?? []).forEach((d) => {
        d.selected = u.has(d.value);
      });
      continue;
    }
    const a = n.querySelector(`[name="${s}"]`);
    (a instanceof HTMLInputElement || a instanceof HTMLSelectElement || a instanceof HTMLTextAreaElement) && (a.value = o.value ?? "");
  }
}, "#restoreFieldValues"), hh = /* @__PURE__ */ c(function(n, i) {
  var b, E, S;
  const r = n.querySelector("[data-time-format]");
  if (!(r instanceof HTMLElement)) {
    typeof p(this, rt) == "function" && p(this, rt).call(this);
    return;
  }
  const o = ((b = r.dataset) == null ? void 0 : b.timeFormat) === "24h" ? "24h" : "12h", s = r.querySelector("[data-time-hour]"), a = r.querySelector("[data-time-minute]"), l = r.querySelector("[data-time-period]"), u = r.querySelector("[data-time-hidden]");
  if (!i) {
    if (s instanceof HTMLInputElement && (s.value = ""), a instanceof HTMLInputElement && (a.value = ""), l instanceof HTMLSelectElement) {
      const T = ((S = (E = l.options) == null ? void 0 : E[0]) == null ? void 0 : S.value) ?? "";
      l.value = T;
    }
    u instanceof HTMLInputElement && (u.value = ""), typeof p(this, rt) == "function" && p(this, rt).call(this);
    return;
  }
  const d = typeof i.canonical == "string" ? i.canonical : "", f = typeof i.period == "string" ? i.period : "", m = typeof i.hour == "string" ? i.hour : "", h = typeof i.minute == "string" ? i.minute : "";
  let g = "", y = "", w = f, v = d;
  if (d) {
    const T = af(d, o);
    g = T.hour ?? "", y = T.minute ?? "", v = T.canonical ?? d, o === "12h" ? w = T.period ?? f : w = "";
  } else
    g = m, y = h, o !== "12h" && (w = "");
  if (s instanceof HTMLInputElement && (s.value = g ?? ""), a instanceof HTMLInputElement && (a.value = y ?? ""), l instanceof HTMLSelectElement)
    if (o === "12h") {
      const T = Array.from(l.options ?? []);
      T.find((k) => k.value === w) ? l.value = w : T.length > 0 ? l.value = T[0].value : l.value = "";
    } else
      l.value = "";
  u instanceof HTMLInputElement && (u.value = v ?? ""), typeof p(this, rt) == "function" && p(this, rt).call(this);
}, "#restoreTimeInputs"), Qa = new WeakMap(), Xc = /* @__PURE__ */ c(function(n, i) {
  i && i.querySelectorAll("[data-action-config]").forEach((r) => {
    const o = r.dataset.actionConfig === n;
    r.style.display = o ? "" : "none";
  });
}, "#updateActionSections"), Za = new WeakMap(), gh = /* @__PURE__ */ c(function(n) {
  var f, m, h, g;
  if ((f = p(this, Wn)) == null || f.call(this), A(this, Wn, null), A(this, rt, null), !(n instanceof HTMLFormElement)) return;
  const i = n.querySelector("[data-time-format]"), r = ((m = i == null ? void 0 : i.dataset) == null ? void 0 : m.timeFormat) ?? null;
  if (r !== "12h" && r !== "24h")
    return;
  const o = i.querySelector("[data-time-hidden]"), s = i.querySelector("[data-time-hour]"), a = i.querySelector("[data-time-minute]"), l = r === "12h" ? i.querySelector("[data-time-period]") : null;
  if (!o || !s || !a || r === "12h" && !l) {
    P("Trigger form time inputs missing elements", {
      format: r,
      hasHidden: !!o,
      hasHour: !!s,
      hasMinute: !!a,
      hasPeriod: !!l
    });
    return;
  }
  const u = [s, a, ...l ? [l] : []], d = /* @__PURE__ */ c(() => {
    const { canonical: y, error: w } = Uy(
      {
        hour: s.value,
        minute: a.value,
        period: (l == null ? void 0 : l.value) ?? null,
        time: o.value
      },
      r
    );
    o.value = y ?? "";
    const v = w ?? "";
    o.setCustomValidity(v), u.forEach((b) => {
      b.setCustomValidity(v);
    });
  }, "update");
  u.forEach((y) => {
    y.addEventListener("input", d), y.addEventListener("change", d);
  }), d(), A(this, Wn, () => {
    u.forEach((y) => {
      y.removeEventListener("input", d), y.removeEventListener("change", d);
    });
  }), A(this, rt, d), P("Trigger form configured for time input", {
    format: r,
    sceneId: ((h = this.scene) == null ? void 0 : h.id) ?? null,
    triggerId: ((g = this.trigger) == null ? void 0 : g.id) ?? null
  });
}, "#setupTimeInput"), el = new WeakMap(), ph = /* @__PURE__ */ c(async function(n) {
  var o, s, a, l, u;
  if (typeof p(this, rt) == "function" && p(this, rt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), P("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((a = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : a.checked) ?? !1, P("Processing trigger form submission", {
    sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await I(this, Re, yh).call(this, r), await this.close();
}, "#handleSubmit"), yh = /* @__PURE__ */ c(async function(n) {
  var o, s, a, l, u, d;
  const i = {
    id: ((o = this.trigger) == null ? void 0 : o.id) ?? Ty(),
    time: n.time ?? "",
    action: n.action ?? ks,
    allowReplayOnRewind: !!n.allowReplayOnRewind,
    data: {}
  };
  P("Persisting trigger from form", {
    sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
    triggerId: i.id,
    existingIndex: this.triggerIndex
  }), Ry(i, n);
  const r = vr(this.scene);
  this.triggerIndex !== null && r[this.triggerIndex] ? r[this.triggerIndex] = i : r.push(i);
  try {
    await Xm(this.scene, r), P("Trigger list saved", {
      sceneId: ((a = this.scene) == null ? void 0 : a.id) ?? null,
      triggerCount: r.length
    });
  } catch (f) {
    throw console.error(`${O} | Failed to save time trigger`, f), (u = (l = ui.notifications) == null ? void 0 : l.error) == null || u.call(
      l,
      C(
        "EIDOLON.TimeTrigger.TriggerSaveError",
        "Failed to save the scene's time triggers."
      )
    ), f;
  }
  if (this.onSave)
    try {
      this.onSave(r);
    } catch (f) {
      console.error(`${O} | Trigger onSave callback failed`, f), P("Trigger onSave callback failed", {
        sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
        message: (f == null ? void 0 : f.message) ?? String(f)
      });
    }
}, "#persistTrigger"), c(wn, "TriggerFormApplication"), le(wn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(wn, wn, "DEFAULT_OPTIONS"),
  {
    id: `${O}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((xm = Se(wn, wn, "DEFAULT_OPTIONS")) == null ? void 0 : xm.classes) ?? [], "standard-form", "themed"])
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
)), le(wn, "PARTS", {
  content: {
    template: `modules/${O}/templates/time-trigger-form.html`
  }
});
let Kc = wn;
function Me(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
c(Me, "asHTMLElement");
function xs(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
c(xs, "isAppV2");
function ld(e, t, n, i = {}) {
  if (xs(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((s) => s._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      Gy(e, t);
    }
  }
}
c(ld, "setActiveTab");
function Gy(e, t) {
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
c(Gy, "_manualTabActivation");
function rr(e) {
  var t, n;
  return typeof e != "string" ? "" : typeof ((t = foundry == null ? void 0 : foundry.utils) == null ? void 0 : t.escapeHTML) == "function" ? foundry.utils.escapeHTML(e) : typeof ((n = Handlebars == null ? void 0 : Handlebars.Utils) == null ? void 0 : n.escapeExpression) == "function" ? Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
c(rr, "escapeHTML");
function ta(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
c(ta, "sharedPathDepth");
function bh(e) {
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
c(bh, "readFormData");
const cf = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function cd(e = {}) {
  const {
    tabId: t,
    tabLabel: n,
    getScene: i,
    isApplicable: r,
    renderContent: o,
    debugNamespace: s = "SceneConfigTab",
    onButtonCreate: a,
    onTabCreate: l,
    onAfterRender: u,
    logger: d = {},
    moduleId: f = "eidolon-utilities",
    tabIcon: m = "fa-solid fa-puzzle-piece"
  } = e ?? {};
  if (!t)
    throw new Error("createSceneConfigTabFactory requires a tabId.");
  if (typeof o != "function")
    throw new TypeError("createSceneConfigTabFactory requires a renderContent callback.");
  const h = typeof d.log == "function" ? d.log.bind(d) : (...M) => {
    var R;
    return (R = console.debug) == null ? void 0 : R.call(console, `${s}`, ...M);
  }, g = typeof d.group == "function" ? d.group.bind(d) : (...M) => {
    var R;
    return (R = console.groupCollapsed) == null ? void 0 : R.call(console, `${s}`, ...M);
  }, y = typeof d.groupEnd == "function" ? d.groupEnd.bind(d) : () => {
    var M;
    return (M = console.groupEnd) == null ? void 0 : M.call(console);
  }, w = Symbol(`EIDOLON_SCENE_CONFIG_TAB_CLEANUP_${t}`), v = typeof i == "function" ? i : () => null, b = typeof r == "function" ? r : () => !0, E = typeof n == "function" ? n : () => typeof n == "string" ? n : t;
  function S() {
    var q, H, B, G, X;
    const M = ((H = (q = foundry == null ? void 0 : foundry.applications) == null ? void 0 : q.sheets) == null ? void 0 : H.SceneConfig) ?? ((B = CONFIG == null ? void 0 : CONFIG.Scene) == null ? void 0 : B.sheetClass);
    if (!M || !xs({ changeTab: (G = M.prototype) == null ? void 0 : G.changeTab })) return;
    const R = M[cf] ?? /* @__PURE__ */ new Set();
    if (R.has(t)) return;
    R.add(t), M[cf] = R;
    const F = (X = M.TABS) == null ? void 0 : X.sheet;
    if (F && Array.isArray(F.tabs) && !F.tabs.some((W) => W.id === t)) {
      const W = E({ app: null, scene: null }) ?? t;
      F.tabs.push({
        id: t,
        icon: m,
        label: W
      });
    }
    M.PARTS && !M.PARTS[t] && (M.PARTS[t] = {
      template: `modules/${f}/templates/scene-config-tab-mount.hbs`,
      scrollable: [`.tab[data-tab="${t}"]`]
    }), h("Patched v13 SceneConfig TABS/PARTS", { tabId: t });
  }
  c(S, "patchV13SceneConfig");
  function T(M, R) {
    var q, H;
    const F = v(M);
    if (!b(M, F)) {
      h("Skipped render", {
        tabId: t,
        reason: "inapplicable",
        constructor: ((q = M == null ? void 0 : M.constructor) == null ? void 0 : q.name) ?? null
      });
      return;
    }
    g("render", {
      tabId: t,
      sceneId: (F == null ? void 0 : F.id) ?? null,
      constructor: ((H = M == null ? void 0 : M.constructor) == null ? void 0 : H.name) ?? null
    });
    try {
      const B = Me(R) ?? Me(M.element);
      if (!B) {
        h("Missing root element", { tabId: t });
        return;
      }
      xs(M) ? _(M, B, F) : k(M, B, F);
    } finally {
      y();
    }
  }
  c(T, "handleRender");
  function L(M, R, F) {
    var B;
    if (!m) {
      M.textContent = R;
      return;
    }
    const q = (B = M.querySelector("i")) == null ? void 0 : B.cloneNode(!0);
    M.textContent = "";
    const H = q ?? document.createElement("i");
    if (q || (H.className = m, F && (H.inert = !0)), M.append(H, " "), F) {
      const G = document.createElement("span");
      G.textContent = R, M.append(G);
    } else
      M.append(document.createTextNode(R));
  }
  c(L, "setButtonContent");
  function k(M, R, F) {
    var Ce, re, Te, Be, Ze, z, ye, U, Ue, ee, it, De, Gr, fs, zr, bi, Yr, vi;
    const H = [
      "nav.sheet-tabs[data-group]",
      "nav.tabs[data-group]",
      "nav.sheet-tabs",
      "nav.tabs"
    ].map((we) => R.querySelector(we)).find((we) => we instanceof HTMLElement), G = [
      (Ce = R.querySelector(".tab[data-tab]")) == null ? void 0 : Ce.parentElement,
      R.querySelector(".sheet-body"),
      (Te = (re = H == null ? void 0 : H.parentElement) == null ? void 0 : re.querySelector) == null ? void 0 : Te.call(re, ":scope > .sheet-body"),
      H == null ? void 0 : H.parentElement
    ].find((we) => we instanceof HTMLElement), X = ((Be = H == null ? void 0 : H.dataset) == null ? void 0 : Be.group) ?? ((ye = (z = (Ze = H == null ? void 0 : H.querySelector) == null ? void 0 : Ze.call(H, "a[data-group]")) == null ? void 0 : z.dataset) == null ? void 0 : ye.group) ?? ((ee = (Ue = (U = H == null ? void 0 : H.querySelector) == null ? void 0 : U.call(H, "[data-group]")) == null ? void 0 : Ue.dataset) == null ? void 0 : ee.group) ?? ((Gr = (De = (it = G == null ? void 0 : G.querySelector) == null ? void 0 : it.call(G, ".tab[data-group]")) == null ? void 0 : De.dataset) == null ? void 0 : Gr.group) ?? ((zr = (fs = M._tabs) == null ? void 0 : fs[0]) == null ? void 0 : zr._group) ?? null;
    if (!H || !G) {
      h("Missing navigation elements", {
        tabId: t,
        hasNav: !!H,
        hasBody: !!G
      });
      return;
    }
    let W = H.querySelector(`[data-tab="${t}"]`);
    if (!W) {
      W = document.createElement("a"), W.dataset.action = "tab", X && (W.dataset.group = X), W.dataset.tab = t;
      const we = H.querySelector("a[data-tab]");
      (bi = we == null ? void 0 : we.classList) != null && bi.contains("item") && W.classList.add("item"), H.appendChild(W), typeof a == "function" && a({ app: M, button: W, nav: H, scene: F }), h("Created tab button", { tabId: t, group: X });
    }
    L(W, E({ app: M, scene: F }) ?? t, xs(M));
    let V = G.querySelector(`.tab[data-tab="${t}"]`), de = !1;
    if (!V) {
      de = !0, V = document.createElement("div"), V.classList.add("tab"), V.dataset.tab = t, X && (V.dataset.group = X);
      const we = vh(G);
      G.insertBefore(V, we ?? null), typeof l == "function" && l({ app: M, tab: V, body: G, scene: F }), h("Created tab container", { tabId: t, group: X });
    }
    M._eidolonActiveTab === t || ((Yr = W.classList) == null ? void 0 : Yr.contains("active")) || V.classList.contains("active") ? (H.querySelectorAll("[data-tab].active").forEach((we) => {
      we !== W && we.classList.remove("active");
    }), G.querySelectorAll(".tab[data-tab].active").forEach((we) => {
      we !== V && (we.classList.remove("active"), we.setAttribute("hidden", "true"));
    }), W.classList.add("active"), V.classList.add("active"), V.removeAttribute("hidden")) : (W.classList.remove("active"), V.classList.remove("active"), V.setAttribute("hidden", "true"));
    const ae = /* @__PURE__ */ c(() => {
      var j, K;
      ((j = W.classList) != null && j.contains("active") || V.classList.contains("active")) && ((K = W.classList) == null || K.add("active"), V.classList.add("active"), V.removeAttribute("hidden"), V.removeAttribute("aria-hidden"), V.style.display === "none" && (V.style.display = ""));
    }, "ensureTabVisible"), ge = /* @__PURE__ */ c(() => {
      ae(), requestAnimationFrame(ae);
    }, "scheduleEnsureTabVisible");
    W.dataset.eidolonEnsureSceneTabVisibility || (W.addEventListener("click", () => {
      M._eidolonActiveTab = t, ld(M, t, X), requestAnimationFrame(ae);
    }), W.dataset.eidolonEnsureSceneTabVisibility = "true");
    const pe = `data-eidolon-nav-watched-${t}`;
    H.hasAttribute(pe) || (H.addEventListener("click", (we) => {
      const j = we.target.closest("[data-tab]");
      j && j.dataset.tab !== t && delete M._eidolonActiveTab;
    }), H.setAttribute(pe, "true")), Wl(M, w, h);
    const fe = o({
      app: M,
      scene: F,
      tab: V,
      tabButton: W,
      ensureTabVisible: ae,
      scheduleEnsureTabVisible: ge
    });
    typeof fe == "function" && uf(M, w, fe), typeof u == "function" && u({
      app: M,
      scene: F,
      tab: V,
      tabButton: W,
      ensureTabVisible: ae,
      scheduleEnsureTabVisible: ge
    }), de && ((vi = M.setPosition) == null || vi.call(M, { height: "auto" }));
  }
  c(k, "handleRenderV1");
  function _(M, R, F) {
    const q = R.querySelector(`.tab[data-tab="${t}"]`), H = R.querySelector(`nav [data-tab="${t}"]`);
    if (!q || !H) {
      h("v2 mount not found, falling back to v1 injection", { tabId: t }), k(M, R, F);
      return;
    }
    L(H, E({ app: M, scene: F }) ?? t, !0);
    const B = /* @__PURE__ */ c(() => {
      var W;
      !((W = H.classList) != null && W.contains("active")) && !q.classList.contains("active") || (q.classList.add("active"), q.removeAttribute("hidden"), q.removeAttribute("aria-hidden"), q.style.display === "none" && (q.style.display = ""));
    }, "ensureTabVisible"), G = /* @__PURE__ */ c(() => {
      B(), requestAnimationFrame(B);
    }, "scheduleEnsureTabVisible");
    Wl(M, w, h);
    const X = o({
      app: M,
      scene: F,
      tab: q,
      tabButton: H,
      ensureTabVisible: B,
      scheduleEnsureTabVisible: G
    });
    typeof X == "function" && uf(M, w, X), typeof u == "function" && u({
      app: M,
      scene: F,
      tab: q,
      tabButton: H,
      ensureTabVisible: B,
      scheduleEnsureTabVisible: G
    });
  }
  c(_, "handleRenderV2");
  function D(M) {
    Wl(M, w, h);
  }
  c(D, "handleClose");
  function x() {
    return Hooks.once("init", () => {
      S();
    }), Hooks.on("renderSceneConfig", T), Hooks.on("closeSceneConfig", D), () => $();
  }
  c(x, "register");
  function $() {
    Hooks.off("renderSceneConfig", T), Hooks.off("closeSceneConfig", D);
  }
  return c($, "unregister"), { register: x, unregister: $ };
}
c(cd, "createSceneConfigTabFactory");
function uf(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
c(uf, "registerCleanup");
function Wl(e, t, n) {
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
c(Wl, "invokeCleanup");
function vh(e) {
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
c(vh, "findFooterElement");
const zy = tr(Kc), Yy = `modules/${O}/templates/time-trigger-scene-tab.html`, Ky = cd({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ c(() => C("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: ht,
  isApplicable: Zy,
  renderContent: /* @__PURE__ */ c(({ app: e, scene: t, tab: n }) => Jy(e, n, t), "renderContent"),
  logger: {
    log: P,
    group: Nr,
    groupEnd: oi
  }
});
function Xy() {
  return P("Registering SceneConfig render hook"), Ky.register();
}
c(Xy, "registerSceneConfigHook");
function Jy(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ze(n) ? n : ht(e);
  na(e, t, i);
  const r = sd(() => {
    na(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        console.error(
          `${O} | Failed to dispose scene config time format subscription`,
          o
        );
      }
  };
}
c(Jy, "renderTimeTriggerTab");
async function na(e, t, n) {
  var r, o;
  const i = n ?? ht(e);
  Nr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ze(i)) {
      const q = C(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${q}</p>`, P("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const s = `flags.${O}.${Xs}`, a = `flags.${O}.${Ec}`, l = `flags.${O}.${Sc}`, u = !!i.getFlag(O, Xs), d = !!i.getFlag(O, Ec), f = !!i.getFlag(O, Sc), m = vr(i);
    P("Rendering time trigger list", {
      sceneId: i.id,
      isActive: u,
      shouldHideWindow: d,
      shouldShowPlayerWindow: f,
      triggerCount: m.length
    });
    const h = C("EIDOLON.TimeTrigger.Activate", "Activate Time Trigger"), g = C(
      "EIDOLON.TimeTrigger.Description",
      "Enable scene time triggers so scheduled actions can run automatically."
    ), y = C(
      "EIDOLON.TimeTrigger.HideWindowLabel",
      "Hide Floating Time Window"
    ), w = C(
      "EIDOLON.TimeTrigger.HideWindowDescription",
      "Keep the floating time control window hidden while leaving time triggers active."
    ), v = C(
      "EIDOLON.TimeTrigger.ShowPlayerWindowLabel",
      "Share Floating Time Window with Players"
    ), b = C(
      "EIDOLON.TimeTrigger.ShowPlayerWindowDescription",
      "Let non-GM players see the floating time window (without time controls)."
    ), E = C(
      "EIDOLON.TimeTrigger.TriggerListLabel",
      "Scene Time Triggers"
    ), S = C(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), T = C("EIDOLON.TimeTrigger.AddTrigger", "Add Trigger"), L = C("EIDOLON.TimeTrigger.EditTrigger", "Edit"), k = C("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), _ = C("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), D = C("EIDOLON.TimeTrigger.AtLabel", "At"), x = C("EIDOLON.TimeTrigger.DoLabel", "Do"), $ = C("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), M = m.map((q, H) => {
      const X = (q.time ? By(q.time) : "") || q.time || "" || $, W = Dy(q.action), V = [
        `${D} ${X}`,
        `${x} ${W}`,
        ...Fy(q)
      ];
      return {
        index: H,
        summaryParts: V,
        tooltips: {
          triggerNow: _,
          edit: L,
          delete: k
        }
      };
    }), R = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof R != "function") {
      console.error(`${O} | renderTemplate is unavailable; cannot render scene tab.`), t.innerHTML = `<p class="notes">${S}</p>`;
      return;
    }
    let F = "";
    try {
      F = await R(Yy, {
        flags: {
          active: s,
          hideWindow: a,
          showPlayerWindow: l
        },
        states: {
          isActive: u,
          hideWindow: d,
          showPlayerWindow: f
        },
        labels: {
          activate: h,
          hideWindow: y,
          showPlayerWindow: v,
          triggerList: E,
          empty: S,
          add: T
        },
        hints: {
          activate: g,
          hideWindow: w,
          showPlayerWindow: b
        },
        triggers: M,
        hasTriggers: M.length > 0
      });
    } catch (q) {
      console.error(`${O} | Failed to render time trigger scene tab template`, q), t.innerHTML = `<p class="notes">${S}</p>`;
      return;
    }
    t.innerHTML = F, Qy(e, t, i);
  } finally {
    oi();
  }
}
c(na, "renderTimeTriggersTabContent");
function Qy(e, t, n) {
  const i = n ?? ht(e);
  if (!ze(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    P("Add trigger button clicked", { sceneId: i.id }), df(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const l = vr(i)[s];
      l && (P("Edit trigger button clicked", { sceneId: i.id, triggerId: l.id, index: s }), df(e, { trigger: l, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var u, d;
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const a = vr(i), l = a[s];
      if (l) {
        a.splice(s, 1);
        try {
          P("Deleting trigger", {
            sceneId: i.id,
            index: s,
            triggerId: (l == null ? void 0 : l.id) ?? null
          }), await Xm(i, a), await na(e, t, i);
        } catch (f) {
          console.error(`${O} | Failed to delete time trigger`, f), (d = (u = ui.notifications) == null ? void 0 : u.error) == null || d.call(
            u,
            C(
              "EIDOLON.TimeTrigger.TriggerDeleteError",
              "Failed to remove the selected time trigger."
            )
          );
        }
      }
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var u, d, f, m, h, g, y;
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const l = vr(i)[s];
      if (l) {
        if (!((u = game.user) != null && u.isGM)) {
          (f = (d = ui.notifications) == null ? void 0 : d.warn) == null || f.call(
            d,
            C("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
          );
          return;
        }
        try {
          P("Manually firing trigger", { sceneId: i.id, triggerId: l.id, index: s }), await Jm(i, l), (h = (m = ui.notifications) == null ? void 0 : m.info) == null || h.call(
            m,
            C(
              "EIDOLON.TimeTrigger.TriggerNowSuccess",
              "Triggered the selected time trigger."
            )
          );
        } catch (w) {
          console.error(`${O} | Failed to execute time trigger manually`, w), (y = (g = ui.notifications) == null ? void 0 : g.error) == null || y.call(
            g,
            C(
              "EIDOLON.TimeTrigger.TriggerNowError",
              "Failed to execute the selected time trigger."
            )
          ), P("Manual trigger execution failed", {
            sceneId: i.id,
            triggerId: l.id,
            index: s,
            message: (w == null ? void 0 : w.message) ?? String(w)
          });
        }
      }
    });
  });
}
c(Qy, "bindTimeTriggerTabEvents");
function df(e, t = {}) {
  var s;
  const n = t.scene ?? null, i = n && ze(n) ? n : ht(e);
  if (!ze(i)) {
    console.warn(`${O} | Unable to open trigger form because no scene document is available.`);
    return;
  }
  P("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((s = t.trigger) == null ? void 0 : s.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), zy({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ c(() => {
      var l, u;
      const a = (u = (l = e.element) == null ? void 0 : l[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      a && na(e, a, i);
    }, "onSave")
  }).render({ force: !0 });
}
c(df, "openTriggerForm");
function Zy(e, t) {
  var o, s, a, l, u;
  if (!e) return !1;
  const n = ((s = (o = foundry == null ? void 0 : foundry.applications) == null ? void 0 : o.sheets) == null ? void 0 : s.SceneConfig) ?? (globalThis == null ? void 0 : globalThis.SceneConfig);
  if (n && e instanceof n) return !0;
  const i = (a = e == null ? void 0 : e.constructor) == null ? void 0 : a.name;
  if (typeof i == "string" && i.includes("SceneConfig")) return !0;
  if (t) {
    const d = globalThis == null ? void 0 : globalThis.Scene;
    if (d && t instanceof d || (t == null ? void 0 : t.documentName) === "Scene" || (t == null ? void 0 : t.documentName) === "scenes" || (t == null ? void 0 : t.collection) === "scenes") return !0;
  }
  const r = ((l = e == null ? void 0 : e.options) == null ? void 0 : l.baseApplication) ?? ((u = e == null ? void 0 : e.options) == null ? void 0 : u.id);
  return !!(typeof r == "string" && r.includes("SceneConfig"));
}
c(Zy, "isRecognizedSceneConfig");
const gs = new jc(), ff = new Bc();
function eb() {
  P("Registering time trigger hooks"), Hooks.once("init", () => {
    Ly(), _y(), P("Time trigger settings registered during init");
  }), Xy(), P("Scene config hook registered"), ff.registerHooks(), P("Time automation hooks registered"), Hooks.once("ready", () => {
    xy(), P("Ready hook fired"), gs.onReady(), ff.initialize();
  }), Hooks.on("canvasReady", (e) => {
    var t;
    P("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), gs.onCanvasReady(e);
  }), Hooks.on("updateScene", (e) => {
    P("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), gs.onUpdateScene(e);
  }), Hooks.on("updateWorldTime", (e, t) => {
    P("updateWorldTime hook received", { worldTime: e, diff: t }), gs.onUpdateWorldTime(e, t);
  });
}
c(eb, "registerTimeTriggerHooks");
eb();
const Pe = O, wh = "criteria", ia = "state", tb = "criteriaVersion", nb = 1, Eh = "enableCriteriaSurfaces";
let mf = !1;
function ib() {
  var e;
  if (!mf) {
    if (mf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      console.warn(`${Pe} | game.settings.register unavailable; scene criteria setting skipped.`);
      return;
    }
    game.settings.register(Pe, Eh, {
      name: C("EIDOLON.SceneCriteria.EnableSurfacesSettingName", "Enable Criteria Editor Surfaces"),
      hint: C(
        "EIDOLON.SceneCriteria.EnableSurfacesSettingHint",
        "Show criteria authoring surfaces (Scene > Criteria tab and tile/light/wall editor controls). The Criteria Switcher remains available."
      ),
      scope: "world",
      config: !0,
      type: Boolean,
      default: !0,
      onChange: /* @__PURE__ */ c(() => {
        rb();
      }, "onChange")
    });
  }
}
c(ib, "registerSceneCriteriaSettings");
function os() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Pe, Eh);
  } catch (t) {
    console.error(`${Pe} | Failed to read criteria surfaces setting`, t);
  }
  return !0;
}
c(os, "getCriteriaSurfacesEnabled");
function rb() {
  var o, s, a, l, u;
  const e = C("EIDOLON.SceneCriteria.ReloadPromptTitle", "Reload Required"), t = `<p>${C(
    "EIDOLON.SceneCriteria.ReloadPromptBody",
    "Changes to criteria editor surfaces require a reload. Reload now?"
  )}</p>`, n = typeof ((o = foundry == null ? void 0 : foundry.utils) == null ? void 0 : o.debouncedReload) == "function", i = /* @__PURE__ */ c(() => {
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
      yes: /* @__PURE__ */ c(() => i(), "yes"),
      no: /* @__PURE__ */ c(() => {
      }, "no")
    });
    return;
  }
  (u = (l = ui.notifications) == null ? void 0 : l.info) == null || u.call(
    l,
    C(
      "EIDOLON.SceneCriteria.ReloadNotice",
      "Please reload the world to apply criteria editor surface changes."
    )
  );
}
c(rb, "promptReloadForCriteriaSurfaces");
const ra = "Standard";
function gt(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Pe, wh);
  return t ? Sh(t) : [];
}
c(gt, "getSceneCriteria");
async function gl(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = Sh(t), r = pl(
    Qe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, Pe, ia)) ?? {}),
    i
  );
  await e.update({
    [`flags.${Pe}.${wh}`]: i,
    [`flags.${Pe}.${tb}`]: nb,
    [`flags.${Pe}.${ia}`]: r
  }, n);
}
c(gl, "setSceneCriteria");
function ss(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : gt(e), i = Qe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Pe, ia)) ?? {});
  return pl(i, n);
}
c(ss, "getSceneCriteriaState");
async function ob(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : gt(e), r = pl(t, i);
  await e.setFlag(Pe, ia, r);
}
c(ob, "setSceneCriteriaState");
function ud(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = Th(Qc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Lh(),
    key: n,
    label: t,
    values: [ra],
    default: ra,
    order: 0
  };
}
c(ud, "createSceneCriterion");
function Sh(e) {
  const t = Array.isArray(e) ? Qe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Jc(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
c(Sh, "sanitizeCriteria$1");
function Jc(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Lh(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? Qc(e.key) : Qc(o || `criterion-${Number(t) + 1}`), a = Th(s, n), l = sb(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = l[0] ?? ra), l.includes(u) || l.unshift(u);
  const d = Number.isFinite(e.order) ? Number(e.order) : Number(t);
  return {
    id: i,
    key: a,
    label: o,
    values: l,
    default: u,
    order: d
  };
}
c(Jc, "sanitizeCriterion");
function pl(e, t = []) {
  const n = e && typeof e == "object" ? Qe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
c(pl, "sanitizeSceneCriteriaState");
function Ch(e) {
  return gt(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
c(Ch, "getSceneCriteriaCategories");
function sb(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(ra), n;
}
c(sb, "sanitizeCriterionValues");
function Qc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
c(Qc, "slugifyCriterionKey");
function Th(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
c(Th, "ensureUniqueCriterionKey");
function Lh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
c(Lh, "generateCriterionId");
function Ih(e) {
  var t, n;
  console.error(`${Pe} | Failed to persist scene criteria`, e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    C(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
c(Ih, "notifyPersistError");
var Nm, Ae, kn, nt, Oh, tl, nl, il, rl, Ns, ol, Ho, qo, io, kh;
const En = class En extends Lt(Tt) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: s, ...a } = n ?? {};
    super(a);
    N(this, nt);
    N(this, Ae, null);
    N(this, kn, !1);
    N(this, tl, /* @__PURE__ */ c(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("criterionLabel") ?? "").trim(), s = String(r.get("criterionKey") ?? "").trim(), a = Array.from(i.querySelectorAll('[name="criterionValues"]')).map((f) => f instanceof HTMLInputElement ? f.value.trim() : "").filter((f, m, h) => f && h.indexOf(f) === m), u = String(r.get("criterionDefault") ?? "").trim() || a[0] || "Standard", d = Jc(
        {
          id: p(this, Ae).id,
          key: s,
          label: o,
          values: a,
          default: u,
          order: Number(p(this, Ae).order ?? 0)
        },
        0,
        /* @__PURE__ */ new Set()
      );
      d && (A(this, Ae, d), await I(this, nt, kh).call(this), this.close());
    }, "#onSubmit"));
    N(this, nl, /* @__PURE__ */ c((n) => {
      var s;
      if (p(this, kn)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((s = this.element) == null ? void 0 : s.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Jr(i.value));
    }, "#onLabelInput"));
    N(this, il, /* @__PURE__ */ c((n) => {
      var l;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), s = Jr(o instanceof HTMLInputElement ? o.value : ""), a = Jr(i.value);
      A(this, kn, a !== s), i.value = a, I(this, nt, Ns).call(this, r);
    }, "#onKeyInput"));
    N(this, rl, /* @__PURE__ */ c((n) => {
      var s, a;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Jr(r instanceof HTMLInputElement ? r.value : ""), A(this, kn, !1), I(this, nt, Ns).call(this, i));
    }, "#onResetAutoKey"));
    N(this, ol, /* @__PURE__ */ c((n) => {
      var l, u, d, f, m, h;
      n.preventDefault();
      const i = ((l = n.currentTarget) == null ? void 0 : l.form) ?? ((u = this.element) == null ? void 0 : u.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector(".scene-criterion-editor__values");
      if (!(r instanceof HTMLElement)) return;
      (d = r.querySelector(".scene-criterion-editor__empty")) == null || d.remove();
      const o = document.createElement("div");
      o.classList.add("scene-criterion-editor__value");
      const s = en(C("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), a = en(C("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
      o.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${s}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${a}" title="${a}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, r.appendChild(o), (f = o.querySelector('[data-action="remove-value"]')) == null || f.addEventListener("click", p(this, Ho)), (m = o.querySelector('input[name="criterionValues"]')) == null || m.addEventListener("input", p(this, qo)), I(this, nt, io).call(this, i), (h = o.querySelector('input[name="criterionValues"]')) == null || h.focus();
    }, "#onAddValue"));
    N(this, Ho, /* @__PURE__ */ c((n) => {
      var o, s, a, l;
      n.preventDefault(), (s = (o = n.currentTarget) == null ? void 0 : o.closest(".scene-criterion-editor__value")) == null || s.remove();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector(".scene-criterion-editor__values");
      if (r instanceof HTMLElement) {
        if (!r.querySelector(".scene-criterion-editor__value")) {
          const u = document.createElement("p");
          u.classList.add("notes", "scene-criterion-editor__empty"), u.textContent = C(
            "EIDOLON.SceneCriteria.ValueListEmpty",
            "No values have been added to this criterion."
          ), r.appendChild(u);
        }
        I(this, nt, io).call(this, i);
      }
    }, "#onRemoveValue"));
    N(this, qo, /* @__PURE__ */ c((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && I(this, nt, io).call(this, i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, A(this, Ae, I(this, nt, Oh).call(this)), A(this, kn, p(this, Ae).key !== Jr(p(this, Ae).label));
  }
  async _prepareContext() {
    var i, r, o, s;
    const n = Array.isArray((i = p(this, Ae)) == null ? void 0 : i.values) ? p(this, Ae).values : [];
    return {
      isNew: this.isNew,
      key: ((r = p(this, Ae)) == null ? void 0 : r.key) ?? "",
      label: ((o = p(this, Ae)) == null ? void 0 : o.label) ?? "",
      defaultValue: ((s = p(this, Ae)) == null ? void 0 : s.default) ?? "",
      values: n.map((a, l) => {
        var u;
        return {
          index: l,
          value: a,
          selected: a === ((u = p(this, Ae)) == null ? void 0 : u.default)
        };
      }),
      hasValues: n.length > 0,
      labels: {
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
        save: this.isNew ? C("EIDOLON.SceneCriteria.CreateCategory", "Add Criterion") : C("EIDOLON.SceneCriteria.SaveCategory", "Save Criterion"),
        cancel: C("EIDOLON.SceneCriteria.CancelEdit", "Cancel")
      },
      keyIsCustom: p(this, kn)
    };
  }
  _onRender(n, i) {
    var o, s, a, l, u, d;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && (r.addEventListener("submit", p(this, tl)), (s = r.querySelector('[data-action="add-value"]')) == null || s.addEventListener("click", p(this, ol)), (a = r.querySelector('input[name="criterionLabel"]')) == null || a.addEventListener("input", p(this, nl)), (l = r.querySelector('input[name="criterionKey"]')) == null || l.addEventListener("input", p(this, il)), (u = r.querySelector('[data-action="reset-auto-key"]')) == null || u.addEventListener("click", p(this, rl)), r.querySelectorAll('[data-action="remove-value"]').forEach((f) => {
      f.addEventListener("click", p(this, Ho));
    }), r.querySelectorAll('input[name="criterionValues"]').forEach((f) => {
      f.addEventListener("input", p(this, qo));
    }), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    }), I(this, nt, Ns).call(this, r), I(this, nt, io).call(this, r));
  }
};
Ae = new WeakMap(), kn = new WeakMap(), nt = new WeakSet(), Oh = /* @__PURE__ */ c(function() {
  const n = Jc(this.criterion, 0, /* @__PURE__ */ new Set()) ?? ud(C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: n.id,
    key: n.key,
    label: n.label ?? "",
    values: Array.isArray(n.values) ? [...n.values] : [],
    default: n.default
  };
}, "#initializeState"), tl = new WeakMap(), nl = new WeakMap(), il = new WeakMap(), rl = new WeakMap(), Ns = /* @__PURE__ */ c(function(n) {
  const i = n.querySelector('[data-action="reset-auto-key"]');
  i instanceof HTMLButtonElement && (i.disabled = !p(this, kn));
}, "#syncAutoKeyButton"), ol = new WeakMap(), Ho = new WeakMap(), qo = new WeakMap(), io = /* @__PURE__ */ c(function(n) {
  var l, u;
  const i = n.querySelector('select[name="criterionDefault"]');
  if (!(i instanceof HTMLSelectElement)) return;
  const r = ((u = (l = i.value) == null ? void 0 : l.trim) == null ? void 0 : u.call(l)) ?? "", o = Array.from(n.querySelectorAll('input[name="criterionValues"]')).map((d) => d instanceof HTMLInputElement ? d.value.trim() : "").filter((d, f, m) => d && m.indexOf(d) === f), s = i.dataset.emptyLabel || C("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
  if (i.innerHTML = "", !o.length) {
    const d = document.createElement("option");
    d.value = "", d.textContent = s, d.selected = !0, i.appendChild(d);
    return;
  }
  const a = o.includes(r) ? r : o[0];
  for (const d of o) {
    const f = document.createElement("option");
    f.value = d, f.textContent = d, f.selected = d === a, i.appendChild(f);
  }
}, "#syncDefaultOptions"), kh = /* @__PURE__ */ c(async function() {
  if (!this.scene) return;
  const n = gt(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Ae).id);
  i < 0 ? (p(this, Ae).order = n.length, n.push(p(this, Ae))) : (p(this, Ae).order = n[i].order, n.splice(i, 1, p(this, Ae)));
  try {
    await gl(this.scene, n), this.onSave && await this.onSave(p(this, Ae));
  } catch (r) {
    Ih(r);
  }
}, "#persist"), c(En, "CategoryEditorApplication"), le(En, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(En, En, "DEFAULT_OPTIONS"),
  {
    id: `${Pe}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Nm = Se(En, En, "DEFAULT_OPTIONS")) == null ? void 0 : Nm.classes) ?? [], "standard-form", "themed"])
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
)), le(En, "PARTS", {
  content: {
    template: `modules/${Pe}/templates/scene-criteria-editor.html`
  }
});
let Zc = En;
function Jr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
c(Jr, "slugifyKey");
const ab = `modules/${Pe}/templates/scene-criteria-tab.html`, eu = {
  log: /* @__PURE__ */ c((...e) => {
    var t;
    return (t = console.debug) == null ? void 0 : t.call(console, `${Pe} | Criteria`, ...e);
  }, "log"),
  group: /* @__PURE__ */ c((...e) => {
    var t;
    return (t = console.groupCollapsed) == null ? void 0 : t.call(console, `${Pe} | Criteria`, ...e);
  }, "group"),
  groupEnd: /* @__PURE__ */ c(() => {
    var e;
    return (e = console.groupEnd) == null ? void 0 : e.call(console);
  }, "groupEnd")
}, lb = tr(Zc), cb = cd({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ c(() => C("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: ht,
  isApplicable: /* @__PURE__ */ c(() => os(), "isApplicable"),
  renderContent: /* @__PURE__ */ c(({ app: e, tab: t, scene: n }) => db(e, t, n), "renderContent"),
  logger: eu
});
function ub() {
  return cb.register();
}
c(ub, "registerSceneCriteriaConfigHook");
function db(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ze(n) ? n : ht(e);
  ar(e, t, i);
}
c(db, "renderCriteriaTab");
async function ar(e, t, n) {
  var r, o;
  const i = n ?? ht(e);
  eu.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ze(i)) {
      const d = C(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const s = gt(i).sort((d, f) => d.order - f.order), a = ss(i, s), l = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof l != "function") {
      t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await l(ab, {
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
        var m, h;
        return {
          id: d.id,
          label: d.label,
          displayName: ((h = (m = d.label) == null ? void 0 : m.trim) == null ? void 0 : h.call(m)) || C("EIDOLON.SceneCriteria.UnnamedCategory", "Unnamed Criterion"),
          hasValues: d.values.length > 0,
          values: d.values.map((g) => ({
            value: g,
            isCurrent: (a[d.key] ?? d.default) === g
          })),
          valueCountLabel: mb(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, fb(e, t, i);
  } catch (s) {
    console.error(`${Pe} | Failed to render criteria tab`, s), t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    eu.groupEnd();
  }
}
c(ar, "renderCriteriaTabContent");
function fb(e, t, n) {
  const i = n ?? ht(e);
  if (!ze(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    hf(e, {
      scene: i,
      criterion: ud(
        C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ c(() => ar(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const a = gt(i).find((l) => l.id === s);
      a && hf(e, {
        scene: i,
        criterion: a,
        onSave: /* @__PURE__ */ c(() => ar(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Vl(i, (l) => {
        const u = l.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (l.splice(u, 1), Gl(l), !0);
      }) && await ar(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Vl(i, (l) => {
        const u = l.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = l.splice(u, 1);
        return l.splice(u - 1, 0, d), Gl(l), !0;
      }) && await ar(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Vl(i, (l) => {
        const u = l.findIndex((f) => f.id === s);
        if (u < 0 || u >= l.length - 1) return !1;
        const [d] = l.splice(u, 1);
        return l.splice(u + 1, 0, d), Gl(l), !0;
      }) && await ar(e, t, i);
    });
  });
}
c(fb, "bindCriteriaTabEvents");
async function Vl(e, t) {
  const n = gt(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await gl(e, n, { render: !1 }), !0;
  } catch (r) {
    return Ih(r), !1;
  }
}
c(Vl, "mutateCriteria");
function hf(e, t = {}) {
  const n = t.scene ?? null, i = n && ze(n) ? n : ht(e);
  if (!ze(i))
    return;
  lb({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
c(hf, "openCriterionEditor");
function Gl(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
c(Gl, "reindexCriteriaOrder");
function mb(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      console.error(`${Pe} | Failed to format value count label`, i);
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
c(mb, "formatValueCount");
let gf = !1;
function hb() {
  Hooks.once("init", () => {
    ib();
  }), Hooks.once("ready", () => {
    os() && (gf || (ub(), gf = !0));
  });
}
c(hb, "registerSceneCriteriaHooks");
hb();
const oe = O, Ah = "criteriaEngineVersion", Vi = "fileIndex", Gi = "tileCriteria", dd = {
  LEGACY: 1,
  CRITERIA: 2
}, Mh = dd.CRITERIA;
function _h(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, oe, Ah)) ?? dd.LEGACY;
}
c(_h, "getSceneEngineVersion");
function gb(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const a of n)
    o[a] = t[a];
  const s = pf(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const a = { ...o };
    for (const l of i) {
      if (!(l in a)) continue;
      a[l] = r[l] ?? "Standard";
      const u = pf(e, a, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
c(gb, "findBestMatch");
function pf(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
c(pf, "findExactMatch");
function pb(e, t) {
  if (!(e != null && e.length)) return -1;
  let n = -1, i = -1;
  for (let r = 0; r < e.length; r += 1) {
    const o = e[r] ?? {}, s = Object.keys(o);
    if (s.length === 0) {
      i < 0 && (n = r, i = 0);
      continue;
    }
    let a = !0;
    for (const l of s)
      if (o[l] !== t[l]) {
        a = !1;
        break;
      }
    a && s.length > i && (n = r, i = s.length);
  }
  return n;
}
c(pb, "findFileIndex");
function $s(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
c($s, "isPlainObject$3");
function yf(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
c(yf, "deepClone");
function yb(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!$s(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
c(yb, "deletePath");
function xh(e, t) {
  const n = yf(e ?? {});
  if (!$s(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      yb(n, i.slice(2));
      continue;
    }
    $s(r) && $s(n[i]) ? n[i] = xh(n[i], r) : n[i] = yf(r);
  }
  return n;
}
c(xh, "fallbackMerge");
function bb(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : xh(e, t);
}
c(bb, "defaultMerge");
function vb(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
c(vb, "criteriaMatch");
function Nh(e, t, n, i) {
  const r = i ?? bb;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let a = 0; a < t.length; a += 1) {
    const l = t[a];
    if (vb(l == null ? void 0 : l.criteria, n)) {
      const u = l != null && l.criteria ? Object.keys(l.criteria).length : 0;
      s.push({ specificity: u, index: a, delta: l == null ? void 0 : l.delta });
    }
  }
  s.sort((a, l) => a.specificity - l.specificity || a.index - l.index);
  for (const a of s)
    a.delta && (o = r(o, a.delta));
  return o;
}
c(Nh, "resolveRules");
function yl(e = null) {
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
c(yl, "canManageCriteria");
function wb(e = null) {
  if (!yl(e))
    throw new Error(`${oe} | You do not have permission to manage scene criteria.`);
}
c(wb, "requireCriteriaAccess");
const bf = 200;
function $h(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
c($h, "getCollectionSize");
function Jt() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
c(Jt, "nowMs");
function Dh(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
c(Dh, "uniqueStringKeys");
function Eb(e, t = bf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : bf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
c(Eb, "chunkArray");
function fr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
c(fr, "isPlainObject$2");
function tu(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!tu(e[n], t[n])) return !1;
    return !0;
  }
  if (fr(e) || fr(t)) {
    if (!fr(e) || !fr(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!tu(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
c(tu, "areValuesEqual");
function wr(e) {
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
c(wr, "normalizeFilePath");
function Fh(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
c(Fh, "getFilePath");
function fd(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = wr(Fh(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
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
c(fd, "buildTileFileEntries");
function fi(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = fd(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
c(fi, "createTileTargetFromIndex");
function bl(e) {
  if (!e || typeof e != "object") return null;
  const t = wr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
c(bl, "normalizeTileTarget");
function Lo(e, t) {
  const n = bl(e);
  if (!n) return -1;
  const i = fd(t);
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
c(Lo, "resolveTileTargetIndex");
function mi(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
c(mi, "sanitizeCriteria");
function Sb(e) {
  return Object.entries(mi(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
c(Sb, "serializeCriteria");
function Cb(e) {
  return Object.keys(mi(e)).length;
}
c(Cb, "getCriteriaSpecificity");
function Tb(e, t) {
  const n = mi(e), i = mi(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
c(Tb, "areCriteriaCompatible");
function Lb(e, t) {
  const n = Lo(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = bl(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
c(Lb, "getTargetIdentity");
function Ph(e, t = {}) {
  var a;
  const n = Array.isArray(t.files) ? t.files : [], i = Xi(e, { files: n });
  if (!((a = i == null ? void 0 : i.variants) != null && a.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((l, u) => ({
    index: u,
    criteria: mi(l.criteria),
    specificity: Cb(l.criteria),
    criteriaSignature: Sb(l.criteria),
    targetIdentity: Lb(l.target, n)
  })), o = [], s = [];
  for (let l = 0; l < r.length; l += 1) {
    const u = r[l];
    for (let d = l + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !Tb(u.criteria, f.criteria)) continue;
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
c(Ph, "detectTileCriteriaConflicts");
function Ib(e, t) {
  if (!e || typeof e != "object") return null;
  let n = bl(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = fi(t, i));
  }
  return n ? {
    criteria: mi(e.criteria),
    target: n
  } : null;
}
c(Ib, "normalizeTileVariant");
function Rh(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((l, u) => ({
    criteria: mi(l),
    target: fi(n, u)
  })).filter((l) => l.target);
  if (!i.length) return null;
  const r = i.find((l) => Object.keys(l.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let s = null;
  const a = Number(t.defaultFileIndex);
  return Number.isInteger(a) && a >= 0 && (s = fi(n, a)), s || (s = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: s
  };
}
c(Rh, "buildTileCriteriaFromFileIndex");
function Xi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return Rh(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => Ib(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = bl(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = fi(n, o));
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
c(Xi, "normalizeTileCriteria");
let oa = /* @__PURE__ */ new WeakMap();
function Ob(e, t) {
  const n = Xi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const s = mi(o.criteria), a = Lo(o.target, t);
    return !Number.isInteger(a) || a < 0 ? null : {
      criteria: s,
      keys: Object.keys(s),
      targetIndex: a
    };
  }).filter(Boolean), r = Lo(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
c(Ob, "compileTileMatcher");
function kb(e, t, n) {
  const i = oa.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = Ob(t, n);
  return oa.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
c(kb, "getCompiledTileMatcher");
function Ab(e, t) {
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
c(Ab, "selectTileFileIndexFromCompiled");
function vf(e = null) {
  e ? oa.delete(e) : oa = /* @__PURE__ */ new WeakMap();
}
c(vf, "invalidateTileMatcherCache");
function Mb({ extractKeys: e, label: t = "doc" }) {
  let n = /* @__PURE__ */ new WeakMap();
  function i(a, l) {
    const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
    for (const f of l) {
      const m = e(f);
      if (m) {
        d.add(f.id);
        for (const h of m)
          u.has(h) || u.set(h, /* @__PURE__ */ new Set()), u.get(h).add(f.id);
      }
    }
    return { collection: l, keyToDocIds: u, allDocIds: d };
  }
  c(i, "build");
  function r(a, l) {
    const u = n.get(a);
    if ((u == null ? void 0 : u.collection) === l) return u;
    const d = i(a, l);
    return n.set(a, d), d;
  }
  c(r, "get");
  function o(a, l, u) {
    const d = Dh(u), f = r(a, l);
    if (!d.length)
      return typeof (l == null ? void 0 : l.get) == "function" ? Array.from(f.allDocIds).map((h) => l.get(h)).filter(Boolean) : Array.from(l ?? []).filter((h) => f.allDocIds.has(h.id));
    const m = /* @__PURE__ */ new Set();
    for (const h of d) {
      const g = f.keyToDocIds.get(h);
      if (g)
        for (const y of g) m.add(y);
    }
    return m.size ? typeof (l == null ? void 0 : l.get) == "function" ? Array.from(m).map((h) => l.get(h)).filter(Boolean) : Array.from(l ?? []).filter((h) => m.has(h.id)) : [];
  }
  c(o, "getAffectedDocs");
  function s(a = null) {
    a ? n.delete(a) : n = /* @__PURE__ */ new WeakMap();
  }
  return c(s, "invalidate"), { getAffectedDocs: o, invalidate: s };
}
c(Mb, "createDependencyIndexManager");
async function Hh(e, t, n, i) {
  const r = Eb(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
c(Hh, "updateDocumentsInChunks");
const nu = /* @__PURE__ */ c((...e) => console.log(`${oe} | criteria tiles:`, ...e), "log$1"), qh = Mb({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(oe, Gi) ?? e.getFlag(oe, Vi);
    if (!t) return null;
    const n = Xi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const s of Object.keys(o.criteria ?? {}))
        s && i.push(s);
    return i;
  }
});
function _b(e = null, t = null) {
  qh.invalidate(e ?? void 0), t ? vf(t) : e || vf(null);
}
c(_b, "invalidateTileCriteriaCaches");
async function jh(e, t, n = {}) {
  var l, u, d, f, m, h, g, y;
  const i = Jt(), r = {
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
  if (t = t ?? ((l = game.scenes) == null ? void 0 : l.viewed), !t)
    return r.durationMs = Jt() - i, r;
  const o = t.getEmbeddedCollection("Tile") ?? [];
  r.total = $h(o);
  const s = qh.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = Jt() - i, r;
  const a = [];
  for (const w of s) {
    const v = w.getFlag(oe, Gi) ?? w.getFlag(oe, Vi);
    if (!v) {
      r.skipped.noCriteria += 1;
      continue;
    }
    const b = w.getFlag("monks-active-tiles", "files");
    if (!(b != null && b.length)) {
      r.skipped.noFiles += 1;
      continue;
    }
    const E = kb(w, v, b), S = Ab(E, e);
    if (!Number.isInteger(S) || S < 0 || S >= b.length) {
      console.warn(`${oe} | Tile ${w.id} has no valid file match for state`, e), r.skipped.noMatch += 1;
      continue;
    }
    const T = S, k = Number(w.getFlag("monks-active-tiles", "fileindex")) !== T, _ = b.some((F, q) => !!(F != null && F.selected) != (q === S)), D = wr(((u = w.texture) == null ? void 0 : u.src) ?? ((f = (d = w._source) == null ? void 0 : d.texture) == null ? void 0 : f.src) ?? ""), x = Fh(b[S]), $ = wr(x), M = !!$ && $ !== D;
    if (!_ && !k && !M) {
      r.skipped.unchanged += 1;
      continue;
    }
    const R = {
      _id: w._id
    };
    _ && (R["flags.monks-active-tiles.files"] = b.map((F, q) => ({
      ...F,
      selected: q === S
    }))), k && (R["flags.monks-active-tiles.fileindex"] = T), M && (R.texture = { src: x }), a.push(R), nu(`Tile ${w.id} -> ${x}`);
  }
  if (a.length > 0) {
    const w = /* @__PURE__ */ new Map(), v = [];
    for (const b of a)
      if ((m = b.texture) != null && m.src) {
        v.push(b.texture.src);
        const E = t.tiles.get(b._id), S = ((h = E == null ? void 0 : E.texture) == null ? void 0 : h.src) ?? ((y = (g = E == null ? void 0 : E._source) == null ? void 0 : g.texture) == null ? void 0 : y.src);
        S && w.set(wr(S), S);
      }
    if (v.length > 1) {
      const b = await Nb(v);
      b > 0 && nu(`Pre-loaded ${b}/${v.length} texture(s)`);
    }
    r.chunks = await Hh(t, "Tile", a, n.chunkSize), r.updated = a.length, w.size > 0 && Db(t, w);
  }
  return r.durationMs = Jt() - i, r;
}
c(jh, "updateTiles");
const xb = 2;
async function Nb(e) {
  var s;
  const t = [...e];
  let n = 0;
  const i = (s = canvas == null ? void 0 : canvas.app) == null ? void 0 : s.renderer;
  async function r() {
    var a;
    for (; t.length > 0; ) {
      const l = t.shift();
      try {
        const u = await loadTexture(l);
        i && ((a = u == null ? void 0 : u.baseTexture) != null && a.valid) && i.texture.bind(u.baseTexture), n++, await new Promise((d) => requestAnimationFrame(d));
      } catch {
      }
    }
  }
  c(r, "worker");
  const o = Math.min(xb, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
c(Nb, "preloadTexturesThrottled");
const $b = 3e3;
function Db(e, t) {
  const n = e.id;
  setTimeout(async () => {
    var a, l, u, d;
    const i = (a = game.scenes) == null ? void 0 : a.get(n);
    if (!i) return;
    const r = /* @__PURE__ */ new Set(), o = i.getEmbeddedCollection("Tile") ?? [];
    for (const f of o) {
      const m = ((l = f.texture) == null ? void 0 : l.src) ?? ((d = (u = f._source) == null ? void 0 : u.texture) == null ? void 0 : d.src);
      m && r.add(wr(m));
    }
    let s = 0;
    for (const [f, m] of t)
      if (!r.has(f))
        try {
          await PIXI.Assets.unload(m), s++;
        } catch {
        }
    s > 0 && nu(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, $b);
}
c(Db, "scheduleTextureCleanup");
const uo = O, fo = "lightCriteria", md = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function zl(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
c(zl, "isPlainObject$1");
function Bh(e, t) {
  if (!zl(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (zl(r) && zl(o)) {
      const s = Bh(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Qe(r));
  }
  return n;
}
c(Bh, "computeDelta$1");
function Uh(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, uo, fo)) ?? md;
  return Io(t);
}
c(Uh, "getLightCriteriaState");
async function Wh(e, t) {
  const n = Io(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(uo, fo) : await e.setFlag(uo, fo, null), md) : (await e.setFlag(uo, fo, n), n);
}
c(Wh, "setLightCriteriaState");
async function as(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Qe(Uh(e)), i = await t(n);
  return Wh(e, i);
}
c(as, "updateLightCriteriaState");
async function wf(e, t) {
  const n = Ji(t);
  if (!n)
    throw new Error("Invalid light configuration payload.");
  return as(e, (i) => ({
    ...i,
    base: n
  }));
}
c(wf, "storeBaseLighting");
async function Ef(e, t, n, { label: i } = {}) {
  const r = ls(t);
  if (!r)
    throw new Error("Cannot create a mapping without at least one category selection.");
  const o = Ji(n);
  if (!o)
    throw new Error("Invalid light configuration payload.");
  return as(e, (s) => {
    const a = Br(r), l = Array.isArray(s == null ? void 0 : s.mappings) ? [...s.mappings] : [], u = l.findIndex((h) => (h == null ? void 0 : h.key) === a), d = u >= 0 ? l[u] : null, f = typeof (d == null ? void 0 : d.id) == "string" && d.id.trim() ? d.id.trim() : Gh(), m = vl({
      id: f,
      categories: r,
      config: o,
      label: typeof i == "string" ? i : (d == null ? void 0 : d.label) ?? null,
      updatedAt: Date.now()
    });
    if (!m)
      throw new Error("Failed to sanitize criteria mapping entry.");
    return u >= 0 ? l[u] = m : l.push(m), {
      ...s,
      mappings: l
    };
  });
}
c(Ef, "upsertLightCriteriaMapping");
async function Fb(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  const o = typeof t == "string" ? t.trim() : "";
  if (!o)
    throw new Error("A mapping id is required to retarget criteria.");
  const s = ls(n);
  if (!s)
    throw new Error("Cannot retarget mapping without at least one category selection.");
  const a = Ji(i);
  if (!a)
    throw new Error("Invalid light configuration payload.");
  return as(e, (l) => {
    const u = Array.isArray(l == null ? void 0 : l.mappings) ? [...l.mappings] : [], d = u.findIndex((v) => (v == null ? void 0 : v.id) === o);
    if (d < 0)
      throw new Error("The selected mapping no longer exists.");
    const f = Br(s), m = u.findIndex(
      (v, b) => b !== d && (v == null ? void 0 : v.key) === f
    );
    if (m >= 0 && !r)
      throw new Error("A mapping already exists for the selected criteria.");
    const h = u[d], g = vl({
      ...h,
      id: o,
      categories: s,
      config: a,
      updatedAt: Date.now()
    });
    if (!g)
      throw new Error("Failed to sanitize updated mapping.");
    u[d] = g;
    let y = null;
    if (m >= 0) {
      const [v] = u.splice(m, 1);
      y = (v == null ? void 0 : v.id) ?? null;
    }
    let w = (l == null ? void 0 : l.current) ?? null;
    return w && typeof w == "object" && (w.mappingId === o ? w = {
      ...w,
      mappingId: o,
      categories: s,
      updatedAt: Date.now()
    } : y && w.mappingId === y && (w = {
      ...w,
      mappingId: o,
      categories: s,
      updatedAt: Date.now()
    })), {
      ...l,
      mappings: u,
      current: w
    };
  });
}
c(Fb, "retargetLightCriteriaMapping");
async function Pb(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n)
    throw new Error("A mapping id is required to remove a mapping.");
  return as(e, (i) => {
    const r = Array.isArray(i == null ? void 0 : i.mappings) ? [...i.mappings] : [], o = r.findIndex((a) => (a == null ? void 0 : a.id) === n);
    if (o < 0) return i;
    r.splice(o, 1);
    let s = (i == null ? void 0 : i.current) ?? null;
    return (s == null ? void 0 : s.mappingId) === n && (s = null), {
      ...i,
      mappings: r,
      current: s
    };
  });
}
c(Pb, "removeLightCriteriaMapping");
async function mo(e, t) {
  const n = Vh(t);
  return as(e, (i) => ({
    ...i,
    current: n
  }));
}
c(mo, "storeCurrentCriteriaSelection");
function Rb(e) {
  const t = Io(e), n = t.base ?? {}, i = [];
  for (const r of t.mappings) {
    const o = ls(r == null ? void 0 : r.categories);
    if (!o) continue;
    const s = Bh(n, (r == null ? void 0 : r.config) ?? {});
    Object.keys(s).length !== 0 && i.push({
      criteria: o,
      delta: s
    });
  }
  return {
    base: n,
    rules: i
  };
}
c(Rb, "convertLightCriteriaStateToPresets");
function Hb(e, t = []) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  for (const l of t)
    typeof (l == null ? void 0 : l.key) == "string" && l.key.trim() && i.add(l.key.trim()), typeof (l == null ? void 0 : l.id) == "string" && l.id.trim() && typeof (l == null ? void 0 : l.key) == "string" && n.set(l.id.trim(), l.key.trim());
  const r = Io(e), o = /* @__PURE__ */ c((l) => {
    const u = {};
    for (const [d, f] of Object.entries(l ?? {})) {
      const m = String(d ?? "").trim(), h = typeof f == "string" ? f.trim() : "";
      if (!m || !h) continue;
      if (i.has(m)) {
        u[m] = h;
        continue;
      }
      const g = n.get(m);
      g && (u[g] = h);
    }
    return Object.keys(u).length ? u : null;
  }, "remapCategories"), s = r.mappings.map((l) => {
    const u = o(l.categories);
    return u ? vl({
      ...l,
      categories: u,
      key: Br(u)
    }) : null;
  }).filter(Boolean);
  let a = r.current;
  if (a != null && a.categories) {
    const l = o(a.categories);
    a = l ? {
      ...a,
      categories: l
    } : null;
  }
  return Io({
    ...r,
    mappings: s,
    current: a
  });
}
c(Hb, "migrateLightCriteriaCategoriesToKeys");
function Io(e) {
  var l;
  const t = Qe(e);
  if (!t || typeof t != "object")
    return Qe(md);
  const n = Ji(t.base), i = Array.isArray(t.mappings) ? t.mappings : [], r = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = vl(u);
    d && r.set(d.key, d);
  }
  const o = Array.from(r.values()), s = new Map(o.map((u) => [u.id, u]));
  let a = Vh(t.current);
  if (a) {
    const u = a.categories && Object.keys(a.categories).length > 0;
    if (a.mappingId && !s.has(a.mappingId)) {
      const d = u ? ((l = o.find((f) => f.key === Br(a.categories))) == null ? void 0 : l.id) ?? null : null;
      d ? a = {
        ...a,
        mappingId: d
      } : u && (a = {
        mappingId: null,
        categories: a.categories,
        updatedAt: a.updatedAt
      });
    }
  }
  return {
    base: n ?? null,
    mappings: o,
    current: a
  };
}
c(Io, "sanitizeLightCriteriaState");
function Ji(e) {
  const t = Qe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
c(Ji, "sanitizeLightConfigPayload");
function vl(e) {
  if (!e || typeof e != "object") return null;
  const t = ls(e.categories);
  if (!t) return null;
  const n = Ji(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Gh(), r = Br(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
c(vl, "sanitizeCriteriaMappingEntry$1");
function Vh(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = ls(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
c(Vh, "sanitizeCurrentSelection$1");
function ls(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = Sf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = Cf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = Sf(n), o = Cf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
c(ls, "sanitizeCriteriaCategories$1");
function Br(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
c(Br, "computeCriteriaMappingKey$1");
function Gh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
c(Gh, "generateLightMappingId");
function Sf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
c(Sf, "normalizeCategoryId$1");
function Cf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
c(Cf, "normalizeCategoryValue$1");
const Ds = O, Fs = "wallCriteria", hd = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function Ps(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
c(Ps, "isPlainObject");
function zh(e, t) {
  if (!Ps(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (Ps(r) && Ps(o)) {
      const s = zh(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Qe(r));
  }
  return n;
}
c(zh, "computeDelta");
function Yh(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ds, Fs)) ?? hd;
  return Oo(t);
}
c(Yh, "getWallCriteriaState");
async function Kh(e, t) {
  const n = Oo(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Ds, Fs) : await e.setFlag(Ds, Fs, null), hd) : (await e.setFlag(Ds, Fs, n), n);
}
c(Kh, "setWallCriteriaState");
async function cs(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Qe(Yh(e)), i = await t(n);
  return Kh(e, i);
}
c(cs, "updateWallCriteriaState");
async function Tf(e, t) {
  const n = Ur(t);
  if (!n)
    throw new Error("Invalid wall configuration payload.");
  return cs(e, (i) => ({
    ...i,
    base: n
  }));
}
c(Tf, "storeBaseWallState");
async function Lf(e, t, n, { label: i } = {}) {
  const r = us(t);
  if (!r)
    throw new Error("Cannot create a mapping without at least one category selection.");
  const o = Ur(n);
  if (!o)
    throw new Error("Invalid wall configuration payload.");
  return cs(e, (s) => {
    const a = Wr(r), l = Array.isArray(s == null ? void 0 : s.mappings) ? [...s.mappings] : [], u = l.findIndex((h) => (h == null ? void 0 : h.key) === a), d = u >= 0 ? l[u] : null, f = typeof (d == null ? void 0 : d.id) == "string" && d.id.trim() ? d.id.trim() : Jh(), m = wl({
      id: f,
      categories: r,
      config: o,
      label: typeof i == "string" ? i : (d == null ? void 0 : d.label) ?? null,
      updatedAt: Date.now()
    });
    if (!m)
      throw new Error("Failed to sanitize criteria mapping entry.");
    return u >= 0 ? l[u] = m : l.push(m), {
      ...s,
      mappings: l
    };
  });
}
c(Lf, "upsertWallCriteriaMapping");
async function qb(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  const o = typeof t == "string" ? t.trim() : "";
  if (!o)
    throw new Error("A mapping id is required to retarget criteria.");
  const s = us(n);
  if (!s)
    throw new Error("Cannot retarget mapping without at least one category selection.");
  const a = Ur(i);
  if (!a)
    throw new Error("Invalid wall configuration payload.");
  return cs(e, (l) => {
    const u = Array.isArray(l == null ? void 0 : l.mappings) ? [...l.mappings] : [], d = u.findIndex((v) => (v == null ? void 0 : v.id) === o);
    if (d < 0)
      throw new Error("The selected mapping no longer exists.");
    const f = Wr(s), m = u.findIndex(
      (v, b) => b !== d && (v == null ? void 0 : v.key) === f
    );
    if (m >= 0 && !r)
      throw new Error("A mapping already exists for the selected criteria.");
    const h = u[d], g = wl({
      ...h,
      id: o,
      categories: s,
      config: a,
      updatedAt: Date.now()
    });
    if (!g)
      throw new Error("Failed to sanitize updated mapping.");
    u[d] = g;
    let y = null;
    if (m >= 0) {
      const [v] = u.splice(m, 1);
      y = (v == null ? void 0 : v.id) ?? null;
    }
    let w = (l == null ? void 0 : l.current) ?? null;
    return w && typeof w == "object" && (w.mappingId === o ? w = {
      ...w,
      mappingId: o,
      categories: s,
      updatedAt: Date.now()
    } : y && w.mappingId === y && (w = {
      ...w,
      mappingId: o,
      categories: s,
      updatedAt: Date.now()
    })), {
      ...l,
      mappings: u,
      current: w
    };
  });
}
c(qb, "retargetWallCriteriaMapping");
async function jb(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n)
    throw new Error("A mapping id is required to remove a mapping.");
  return cs(e, (i) => {
    const r = Array.isArray(i == null ? void 0 : i.mappings) ? [...i.mappings] : [], o = r.findIndex((a) => (a == null ? void 0 : a.id) === n);
    if (o < 0) return i;
    r.splice(o, 1);
    let s = (i == null ? void 0 : i.current) ?? null;
    return (s == null ? void 0 : s.mappingId) === n && (s = null), {
      ...i,
      mappings: r,
      current: s
    };
  });
}
c(jb, "removeWallCriteriaMapping");
async function Yl(e, t) {
  const n = Xh(t);
  return cs(e, (i) => ({
    ...i,
    current: n
  }));
}
c(Yl, "storeCurrentWallCriteriaSelection");
function Bb(e) {
  const t = Oo(e), n = t.base ?? {}, i = [];
  for (const r of t.mappings) {
    const o = us(r == null ? void 0 : r.categories);
    if (!o) continue;
    const s = zh(n, (r == null ? void 0 : r.config) ?? {});
    Object.keys(s).length !== 0 && i.push({
      criteria: o,
      delta: s
    });
  }
  return {
    base: n,
    rules: i
  };
}
c(Bb, "convertWallCriteriaStateToPresets");
function Ub(e, t = []) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  for (const l of t)
    typeof (l == null ? void 0 : l.key) == "string" && l.key.trim() && i.add(l.key.trim()), typeof (l == null ? void 0 : l.id) == "string" && l.id.trim() && typeof (l == null ? void 0 : l.key) == "string" && n.set(l.id.trim(), l.key.trim());
  const r = Oo(e), o = /* @__PURE__ */ c((l) => {
    const u = {};
    for (const [d, f] of Object.entries(l ?? {})) {
      const m = String(d ?? "").trim(), h = typeof f == "string" ? f.trim() : "";
      if (!m || !h) continue;
      if (i.has(m)) {
        u[m] = h;
        continue;
      }
      const g = n.get(m);
      g && (u[g] = h);
    }
    return Object.keys(u).length ? u : null;
  }, "remapCategories"), s = r.mappings.map((l) => {
    const u = o(l.categories);
    return u ? wl({
      ...l,
      categories: u,
      key: Wr(u)
    }) : null;
  }).filter(Boolean);
  let a = r.current;
  if (a != null && a.categories) {
    const l = o(a.categories);
    a = l ? {
      ...a,
      categories: l
    } : null;
  }
  return Oo({
    ...r,
    mappings: s,
    current: a
  });
}
c(Ub, "migrateWallCriteriaCategoriesToKeys");
function Oo(e) {
  var l;
  const t = Qe(e);
  if (!t || typeof t != "object")
    return Qe(hd);
  const n = Ur(t.base), i = Array.isArray(t.mappings) ? t.mappings : [], r = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = wl(u);
    d && r.set(d.key, d);
  }
  const o = Array.from(r.values()), s = new Map(o.map((u) => [u.id, u]));
  let a = Xh(t.current);
  if (a) {
    const u = a.categories && Object.keys(a.categories).length > 0;
    if (a.mappingId && !s.has(a.mappingId)) {
      const d = u ? ((l = o.find((f) => f.key === Wr(a.categories))) == null ? void 0 : l.id) ?? null : null;
      d ? a = {
        ...a,
        mappingId: d
      } : u && (a = {
        mappingId: null,
        categories: a.categories,
        updatedAt: a.updatedAt
      });
    }
  }
  return {
    base: n ?? null,
    mappings: o,
    current: a
  };
}
c(Oo, "sanitizeWallCriteriaState");
function Ur(e) {
  const t = Qe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  for (const i of ["door", "ds", "dir", "light", "move", "sight", "sound"]) {
    if (!(i in t)) continue;
    const r = Number(t[i]);
    Number.isFinite(r) ? t[i] = r : delete t[i];
  }
  return "threshold" in t && !Ps(t.threshold) && delete t.threshold, Object.keys(t).length > 0 ? t : null;
}
c(Ur, "sanitizeWallConfigPayload");
function wl(e) {
  if (!e || typeof e != "object") return null;
  const t = us(e.categories);
  if (!t) return null;
  const n = Ur(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Jh(), r = Wr(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
c(wl, "sanitizeCriteriaMappingEntry");
function Xh(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = us(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
c(Xh, "sanitizeCurrentSelection");
function us(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = If((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = Of((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = If(n), o = Of(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
c(us, "sanitizeCriteriaCategories");
function Wr(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
c(Wr, "computeCriteriaMappingKey");
function Jh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
c(Jh, "generateWallMappingId");
function If(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
c(If, "normalizeCategoryId");
function Of(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
c(Of, "normalizeCategoryValue");
const ko = [];
function Qh(e) {
  typeof e == "function" && (ko.includes(e) || ko.push(e));
}
c(Qh, "registerHiddenLightProvider");
function Wb(e) {
  const t = ko.indexOf(e);
  t >= 0 && ko.splice(t, 1);
}
c(Wb, "unregisterHiddenLightProvider");
function Vb() {
  const e = /* @__PURE__ */ new Set();
  for (const t of ko)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      console.warn("eidolon-utilities | Hidden light provider error:", n);
    }
  return e;
}
c(Vb, "getHiddenLightIds");
const gd = /* @__PURE__ */ new Map(), Ao = [];
function ro(e) {
  e != null && e.tag && gd.set(e.tag, { ...e });
}
c(ro, "registerTileConvention");
function Gb(e) {
  gd.delete(e);
}
c(Gb, "unregisterTileConvention");
function Zh() {
  return gd;
}
c(Zh, "getTileConventions");
function zb(e) {
  typeof e == "function" && (Ao.includes(e) || Ao.push(e));
}
c(zb, "registerIndexingHook");
function Yb(e) {
  const t = Ao.indexOf(e);
  t >= 0 && Ao.splice(t, 1);
}
c(Yb, "unregisterIndexingHook");
function Kb() {
  return Ao;
}
c(Kb, "getIndexingHooks");
const sa = ["AmbientLight", "Wall", "AmbientSound"];
let aa = /* @__PURE__ */ new WeakMap(), la = /* @__PURE__ */ new WeakMap();
function Xb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
c(Xb, "getPresetDependencyKeys");
function Jb(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of sa) {
    const r = t.get(i) ?? [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
    for (const a of r) {
      const l = tg(a, i);
      if (l != null && l.base) {
        o.add(a.id);
        for (const u of Xb(l))
          s.has(u) || s.set(u, /* @__PURE__ */ new Set()), s.get(u).add(a.id);
      }
    }
    n.set(i, {
      allDocIds: o,
      keyToDocIds: s
    });
  }
  return {
    collectionsByType: t,
    byType: n
  };
}
c(Jb, "buildPlaceableDependencyIndex");
function Qb(e, t) {
  const n = la.get(e);
  if (n && sa.every((r) => n.collectionsByType.get(r) === t.get(r)))
    return n;
  const i = Jb(e, t);
  return la.set(e, i), i;
}
c(Qb, "getPlaceableDependencyIndex");
function Zb(e, t, n) {
  if (!t || !e) return [];
  const i = Dh(n);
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
c(Zb, "getDocsForChangedKeys");
function eg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (fr(o) && fr(s)) {
      const a = eg(s, { _id: t._id, ...o });
      if (!a) continue;
      const l = Object.keys(a).filter((u) => u !== "_id");
      if (l.length > 0) {
        n[r] = {};
        for (const u of l)
          n[r][u] = a[u];
      }
      continue;
    }
    tu(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
c(eg, "buildChangedPayload");
function tg(e, t) {
  var l;
  const n = ((l = e == null ? void 0 : e.flags) == null ? void 0 : l[oe]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = aa.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  let a = null;
  if (n != null && n.presets) {
    const u = n.presets.base ?? null, d = Array.isArray(n.presets.rules) ? n.presets.rules : [];
    (u && Object.keys(u).length > 0 || d.length > 0) && (a = {
      base: u ?? {},
      rules: d
    });
  }
  if (!a && t === "AmbientLight" && (n != null && n.lightCriteria)) {
    const u = Rb(n.lightCriteria);
    (u.base && Object.keys(u.base).length > 0 || u.rules.length > 0) && (a = {
      base: u.base,
      rules: u.rules
    });
  }
  if (!a && t === "Wall" && (n != null && n.wallCriteria)) {
    const u = Bb(n.wallCriteria);
    (u.base && Object.keys(u.base).length > 0 || u.rules.length > 0) && (a = {
      base: u.base,
      rules: u.rules
    });
  }
  return aa.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: a
  }), a;
}
c(tg, "getPresetsForDocument");
function ev(e = null, t = null) {
  e ? la.delete(e) : la = /* @__PURE__ */ new WeakMap(), t ? aa.delete(t) : e || (aa = /* @__PURE__ */ new WeakMap());
}
c(ev, "invalidatePlaceableCriteriaCaches");
async function ng(e, t, n = {}) {
  var u, d;
  const i = Jt(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    byType: {},
    durationMs: 0
  };
  if (t = t ?? ((u = game.scenes) == null ? void 0 : u.viewed), !t)
    return r.durationMs = Jt() - i, r;
  const o = Vb(), s = new Map(
    sa.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), a = Qb(t, s), l = [];
  for (const f of sa) {
    const m = s.get(f) ?? [], h = {
      total: $h(m),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = a.byType.get(f) ?? null, y = Zb(m, g, n.changedKeys);
    if (h.scanned = y.length, r.total += h.total, r.scanned += h.scanned, r.byType[f] = h, !y.length) continue;
    const w = [];
    for (const v of y) {
      const b = tg(v, f);
      if (!(b != null && b.base)) continue;
      const E = Nh(b.base, b.rules ?? [], e);
      E._id = v._id, f === "AmbientLight" && o.has(v._id) && (E.hidden = !0);
      const S = (v == null ? void 0 : v._source) ?? ((d = v == null ? void 0 : v.toObject) == null ? void 0 : d.call(v)) ?? {}, T = eg(S, E);
      T && w.push(T);
    }
    w.length > 0 && l.push({ type: f, updates: w, typeMetrics: h });
  }
  return l.length > 0 && await Promise.all(l.map(async ({ type: f, updates: m, typeMetrics: h }) => {
    h.chunks = await Hh(t, f, m, n.chunkSize), h.updated = m.length, r.updated += m.length, r.chunks += h.chunks, console.log(`${oe} | Updated ${m.length} ${f}(s)`);
  })), r.durationMs = Jt() - i, r;
}
c(ng, "updatePlaceables");
const ps = /* @__PURE__ */ new Map();
function tv(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? ss(e) : null;
}
c(tv, "getState");
async function nv(e, t, n = 0) {
  var h;
  const i = Jt();
  if (t = t ?? ((h = game.scenes) == null ? void 0 : h.viewed), !t) return null;
  wb(t);
  const r = gt(t);
  if (!r.length)
    return console.warn(`${oe} | applyState skipped: scene has no criteria.`), null;
  const o = ss(t, r), s = pl({ ...o, ...e ?? {} }, r), a = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), l = a.length > 0;
  l && await ob(t, s, r);
  const u = l ? s : o, [d, f] = await Promise.all([
    jh(u, t, { changedKeys: a }),
    ng(u, t, { changedKeys: a })
  ]), m = Jt() - i;
  return P("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: a,
    didChange: l,
    queuedMs: n,
    durationMs: m,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
c(nv, "applyStateInternal");
async function pd(e, t) {
  var l;
  if (t = t ?? ((l = game.scenes) == null ? void 0 : l.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = Jt(), r = ps.get(n) ?? Promise.resolve();
  let o = null;
  const s = r.catch(() => null).then(async () => {
    const u = Jt() - i;
    return nv(e, t, u);
  });
  o = s;
  const a = s.finally(() => {
    ps.get(n) === a && ps.delete(n);
  });
  return ps.set(n, a), o;
}
c(pd, "applyState$1");
function iv(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? _h(e) : null;
}
c(iv, "getVersion");
async function ig(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(oe, Ah, Number(e));
}
c(ig, "setVersion");
async function rv(e) {
  return ig(Mh, e);
}
c(rv, "markCurrentVersion");
const Mi = "Standard", ov = {
  nolights: "No Lights"
}, sv = /* @__PURE__ */ c((...e) => console.log(`${oe} | criteria indexer:`, ...e), "log");
function av() {
  ro({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), ro({ tag: "Floor", positionMap: "inherit" }), ro({ tag: "Roof", positionMap: "inherit" }), ro({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
c(av, "registerDefaultConventions");
function ca(e) {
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
c(ca, "parseFileTags");
function lv(e, t, n = Mi, i = null) {
  return e != null && e.length ? e.map((r) => {
    var a;
    const o = ca(r == null ? void 0 : r.name);
    if (!o) return {};
    const s = {};
    for (const [l, u] of Object.entries(t)) {
      const d = o[Number(l)];
      if (d == null) continue;
      const f = (a = i == null ? void 0 : i[l]) == null ? void 0 : a[d], m = f ?? u;
      (d !== n || f) && (s[m] = d);
    }
    return s;
  }) : [];
}
c(lv, "buildFileIndex");
function cv(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), s = r.includes(Mi) ? Mi : r[0] ?? Mi, a = ud(n);
    return a.key = n, a.label = ov[n] ?? n.charAt(0).toUpperCase() + n.slice(1), a.values = r.length ? r : [Mi], a.default = a.values.includes(s) ? s : a.values[0], a.order = i, a;
  });
}
c(cv, "buildCriteriaDefinitions");
async function kf(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  var l;
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = lv(o, t, Mi, r), a = Rh(s, { files: o });
  for (const u of o) {
    const d = ca(u == null ? void 0 : u.name);
    if (d)
      for (const [f, m] of Object.entries(t)) {
        const h = d[Number(f)];
        if (h == null) continue;
        const y = ((l = r == null ? void 0 : r[f]) == null ? void 0 : l[h]) ?? m;
        n[y] && n[y].add(h);
      }
  }
  return i || (await e.setFlag(oe, Gi, a), typeof e.unsetFlag == "function" && await e.unsetFlag(oe, Vi)), { files: o.length };
}
c(kf, "indexTile");
function Af(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
c(Af, "resolvePositionMap");
function uv(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
c(uv, "resolvePrimaryPositionMap");
function dv(e) {
  if (!Array.isArray(e)) return Zh();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
c(dv, "resolveConventions");
async function fv(e, t = {}) {
  var E, S, T, L, k, _, D;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const {
    dryRun: n = !1,
    force: i = !1
  } = t;
  if (e = e ?? ((E = game.scenes) == null ? void 0 : E.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && _h(e) >= Mh)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = dv(t.conventions), s = { sceneId: e.id };
  let a = null, l = null, u = 3;
  for (const [x, $] of o) {
    if (!$.required) continue;
    const M = Tagger.getByTag(x, s) ?? [];
    if (!M.length) throw new Error(`No ${x} tile found.`);
    if ($.maxCount && M.length > $.maxCount)
      throw new Error(`Expected ${$.maxCount} ${x} tile(s), found ${M.length}.`);
    a = $, l = M[0];
    const R = l.getFlag("monks-active-tiles", "files");
    if (!(R != null && R.length)) throw new Error(`${x} tile has no MATT files.`);
    const F = ca((S = R[0]) == null ? void 0 : S.name);
    if (!(F != null && F.length))
      throw new Error(`Cannot parse bracket tags from: ${((T = R[0]) == null ? void 0 : T.name) ?? "<unknown>"}`);
    if (F.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${F.length}.`);
    u = F.length, !r && u === 3 && ((L = a.positionMap) == null ? void 0 : L[2]) === "effect" && R.some((H) => {
      const B = ca(H == null ? void 0 : H.name);
      return (B == null ? void 0 : B[2]) === "No Lights";
    }) && (a = {
      ...a,
      positionMap: { ...a.positionMap, 2: "nolights" }
    }, o.set(x, a));
    break;
  }
  if (!a)
    throw new Error("No required tile convention registered. Register conventions before indexing.");
  const d = uv(a, u), f = [], m = Object.keys(d).map(Number).sort((x, $) => x - $);
  for (const x of m) {
    const $ = d[x];
    f.includes($) || f.push($);
  }
  for (const [, x] of o)
    if (x.valueOverrides)
      for (const $ of Object.values(x.valueOverrides))
        for (const M of Object.values($))
          f.includes(M) || f.push(M);
  const h = {};
  for (const x of f)
    h[x] = /* @__PURE__ */ new Set();
  for (const [, x] of o)
    if (x.valueOverrides)
      for (const $ of Object.values(x.valueOverrides))
        for (const M of Object.values($))
          h[M] && h[M].add(Mi);
  for (const [, x] of o) {
    if (x.positionMap === "inherit") continue;
    const $ = Af(x, u, d);
    for (const M of Object.values($))
      h[M] || (h[M] = /* @__PURE__ */ new Set(), f.includes(M) || f.push(M));
  }
  const g = {}, y = Kb();
  for (const [x, $] of o) {
    const M = Tagger.getByTag(x, s) ?? [], R = Af($, u, d), F = x.toLowerCase(), q = [];
    for (const H of M) {
      const B = await kf(H, R, h, { dryRun: n, valueOverrides: $.valueOverrides });
      B && q.push(B);
    }
    g[F] = $.maxCount === 1 ? q[0] ?? null : q;
  }
  if (y.length > 0) {
    const x = e.getEmbeddedCollection("Tile") ?? [], $ = new Set(o.keys());
    for (const M of x) {
      if ((((_ = (k = globalThis.Tagger) == null ? void 0 : k.getTags) == null ? void 0 : _.call(k, M)) ?? []).some((H) => $.has(H))) continue;
      const q = M.getFlag("monks-active-tiles", "files");
      if (q != null && q.length)
        for (const H of y)
          try {
            const B = H(e, M, q);
            if (B != null && B.positionMap) {
              await kf(M, B.positionMap, h, { dryRun: n });
              break;
            }
          } catch (B) {
            console.warn(`${oe} | Indexing hook error:`, B);
          }
    }
  }
  const w = cv(f, h);
  n || (await gl(e, w), await rv(e));
  const v = a.tag.toLowerCase();
  sv(
    n ? "Dry run complete" : "Indexing complete",
    `- ${w.length} criteria,`,
    `${((D = g[v]) == null ? void 0 : D.files) ?? 0} ${a.tag.toLowerCase()} files`
  );
  const b = Array.from(o.keys()).filter((x) => x !== a.tag).some((x) => {
    const $ = g[x.toLowerCase()];
    return Array.isArray($) ? $.length > 0 : !!$;
  });
  return {
    criteria: w,
    state: w.reduce((x, $) => (x[$.key] = $.default, x), {}),
    tiles: g,
    overlayMode: b
  };
}
c(fv, "indexScene");
var $m, ot, Nt, $t, Ri, bt, un, Vn, sl, ve, rg, og, sg, ru, ag, ou, lg, oo, su;
const qt = class qt extends Lt(Tt) {
  constructor(n = {}) {
    var i;
    super(n);
    N(this, ve);
    N(this, ot, null);
    N(this, Nt, []);
    N(this, $t, {});
    N(this, Ri, !1);
    N(this, bt, null);
    N(this, un, null);
    N(this, Vn, null);
    N(this, sl, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    A(this, ot, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), I(this, ve, rg).call(this);
  }
  get scene() {
    return p(this, ot);
  }
  async _prepareContext() {
    var r;
    const n = !!p(this, ot), i = n && p(this, Nt).length > 0;
    return {
      hasScene: n,
      hasCriteria: i,
      sceneName: ((r = p(this, ot)) == null ? void 0 : r.name) ?? C("EIDOLON.CriteriaSwitcher.NoScene", "No active scene"),
      labels: {
        subtitle: C(
          "EIDOLON.CriteriaSwitcher.Subtitle",
          "Switch criteria live and immediately apply all mapped updates."
        ),
        empty: C(
          "EIDOLON.CriteriaSwitcher.Empty",
          "No criteria found for this scene. Configure criteria first."
        ),
        reset: C("EIDOLON.CriteriaSwitcher.Reset", "Reset Defaults"),
        close: C("EIDOLON.CriteriaSwitcher.Close", "Close"),
        applying: C("EIDOLON.CriteriaSwitcher.Applying", "Applying changes..."),
        ready: C("EIDOLON.CriteriaSwitcher.Ready", "Ready")
      },
      criteria: p(this, Nt).map((o) => ({
        key: o.key,
        label: o.label || o.key,
        values: o.values.map((s) => {
          var a;
          return {
            value: s,
            selected: ((a = p(this, $t)) == null ? void 0 : a[o.key]) === s
          };
        }),
        defaultValue: o.default
      })),
      stateSummary: I(this, ve, su).call(this)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), I(this, ve, og).call(this), I(this, ve, sg).call(this);
  }
  async _onClose(n) {
    return p(this, bt) !== null && (clearTimeout(p(this, bt)), A(this, bt, null)), p(this, Vn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, Vn)), A(this, Vn, null)), super._onClose(n);
  }
};
ot = new WeakMap(), Nt = new WeakMap(), $t = new WeakMap(), Ri = new WeakMap(), bt = new WeakMap(), un = new WeakMap(), Vn = new WeakMap(), sl = new WeakMap(), ve = new WeakSet(), rg = /* @__PURE__ */ c(function() {
  if (!p(this, ot)) {
    A(this, Nt, []), A(this, $t, {});
    return;
  }
  A(this, Nt, gt(p(this, ot)).sort((n, i) => n.order - i.order)), A(this, $t, ss(p(this, ot), p(this, Nt)));
}, "#hydrateFromScene"), og = /* @__PURE__ */ c(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-criteria-key]").forEach((o) => {
    o.addEventListener("change", (s) => {
      const a = s.currentTarget;
      if (!(a instanceof HTMLSelectElement)) return;
      const l = a.dataset.criteriaKey;
      l && (A(this, $t, {
        ...p(this, $t),
        [l]: a.value
      }), I(this, ve, ag).call(this, { [l]: a.value }));
    });
  }), (i = n.querySelector("[data-action='reset-defaults']")) == null || i.addEventListener("click", () => {
    I(this, ve, lg).call(this);
  }), (r = n.querySelector("[data-action='close-switcher']")) == null || r.addEventListener("click", () => {
    this.close();
  }));
}, "#bindEvents"), sg = /* @__PURE__ */ c(function() {
  p(this, Vn) === null && A(this, Vn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, ot) || (n == null ? void 0 : n.id) !== p(this, ot).id || p(this, Ri) || (A(this, $t, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), ru = /* @__PURE__ */ c(async function(n) {
  var i, r;
  if (p(this, ot)) {
    I(this, ve, oo).call(this, "applying"), A(this, Ri, !0);
    try {
      const o = await pd(n, p(this, ot));
      o && A(this, $t, o), I(this, ve, oo).call(this, "ready"), this.render({ force: !0 });
    } catch (o) {
      console.error(`${oe} | Failed to apply criteria state`, o), (r = (i = ui.notifications) == null ? void 0 : i.error) == null || r.call(
        i,
        C(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), I(this, ve, oo).call(this, "error", (o == null ? void 0 : o.message) ?? "Unknown error");
    } finally {
      A(this, Ri, !1), p(this, un) && I(this, ve, ou).call(this);
    }
  }
}, "#applyPartialState"), ag = /* @__PURE__ */ c(function(n) {
  A(this, un, {
    ...p(this, un) ?? {},
    ...n ?? {}
  }), p(this, bt) !== null && clearTimeout(p(this, bt)), I(this, ve, oo).call(this, "applying"), A(this, bt, setTimeout(() => {
    A(this, bt, null), I(this, ve, ou).call(this);
  }, p(this, sl)));
}, "#queuePartialState"), ou = /* @__PURE__ */ c(async function() {
  if (p(this, Ri) || !p(this, un)) return;
  const n = p(this, un);
  A(this, un, null), await I(this, ve, ru).call(this, n);
}, "#flushPendingState"), lg = /* @__PURE__ */ c(async function() {
  if (!p(this, Nt).length) return;
  const n = p(this, Nt).reduce((i, r) => (i[r.key] = r.default, i), {});
  A(this, $t, n), p(this, bt) !== null && (clearTimeout(p(this, bt)), A(this, bt, null)), A(this, un, null), await I(this, ve, ru).call(this, n);
}, "#resetToDefaults"), oo = /* @__PURE__ */ c(function(n, i = "") {
  const r = this.element;
  if (!(r instanceof HTMLElement)) return;
  const o = r.querySelector("[data-role='status']");
  if (o instanceof HTMLElement)
    switch (o.dataset.mode = n, n) {
      case "applying":
        o.textContent = C("EIDOLON.CriteriaSwitcher.Applying", "Applying changes...");
        break;
      case "error":
        o.textContent = `${C("EIDOLON.CriteriaSwitcher.Error", "Error")}: ${i}`;
        break;
      case "ready":
      default:
        o.textContent = `${C("EIDOLON.CriteriaSwitcher.Ready", "Ready")}: ${I(this, ve, su).call(this)}`;
        break;
    }
}, "#setStatus"), su = /* @__PURE__ */ c(function() {
  return p(this, Nt).length ? `[${p(this, Nt).map((n) => {
    var i;
    return ((i = p(this, $t)) == null ? void 0 : i[n.key]) ?? n.default;
  }).join(" | ")}]` : "-";
}, "#formatStateSummary"), c(qt, "CriteriaSwitcherApplication"), le(qt, "APP_ID", `${oe}-criteria-switcher`), le(qt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(qt, qt, "DEFAULT_OPTIONS"),
  {
    id: qt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...(($m = Se(qt, qt, "DEFAULT_OPTIONS")) == null ? void 0 : $m.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
)), le(qt, "PARTS", {
  content: {
    template: `modules/${oe}/templates/criteria-switcher.html`
  }
});
let iu = qt;
const mv = tr(iu);
let zi = null;
function hv(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
c(hv, "resolveScene$1");
function gv(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
c(gv, "isRendered");
function El() {
  return gv(zi) ? zi : (zi = null, null);
}
c(El, "getCriteriaSwitcher");
function cg(e) {
  var i, r, o, s, a;
  const t = hv(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!yl(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = El();
  return n ? (n.setScene(t), n.render({ force: !0 }), (a = n.bringToFront) == null || a.call(n), n) : (zi = mv({ scene: t }), zi.render({ force: !0 }), zi);
}
c(cg, "openCriteriaSwitcher");
function ug() {
  const e = El();
  e && (e.close(), zi = null);
}
c(ug, "closeCriteriaSwitcher");
function yd(e) {
  return El() ? (ug(), null) : cg(e);
}
c(yd, "toggleCriteriaSwitcher");
const pv = {
  SCHEMA_VERSION: dd,
  applyState: pd,
  getState: tv,
  getVersion: iv,
  setVersion: ig,
  getCriteria(e) {
    var t;
    return gt(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return gl(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: jh,
  updatePlaceables: ng,
  indexScene: fv,
  openCriteriaSwitcher: cg,
  closeCriteriaSwitcher: ug,
  toggleCriteriaSwitcher: yd,
  findBestMatch: gb,
  findFileIndex: pb,
  resolveRules: Nh,
  // Convention registration API
  registerTileConvention: ro,
  unregisterTileConvention: Gb,
  getTileConventions: Zh,
  // Hidden light provider API
  registerHiddenLightProvider: Qh,
  unregisterHiddenLightProvider: Wb,
  // Indexing hook API
  registerIndexingHook: zb,
  unregisterIndexingHook: Yb
};
function au(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
c(au, "elementDepth");
function yv(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
c(yv, "getAppTabGroups");
function dg(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
c(dg, "getElementTabGroup");
function bv(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
c(bv, "countPanelsForGroup");
function vv(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
c(vv, "collectParentTabContainers");
function wv(e, t = null) {
  var s;
  if (!(e instanceof HTMLElement)) return null;
  const n = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ], i = [];
  for (const a of n)
    for (const l of e.querySelectorAll(a))
      !(l instanceof HTMLElement) || i.includes(l) || i.push(l);
  if (!i.length) return null;
  const r = yv(t), o = i.map((a) => {
    const l = dg(a), u = bv(e, l), d = au(a, e), f = l && r.has(l) ? 100 : 0;
    return {
      nav: a,
      group: l,
      panelCount: u,
      depth: d,
      score: f + u * 10 - d
    };
  });
  return o.sort((a, l) => l.score - a.score || a.depth - l.depth), ((s = o[0]) == null ? void 0 : s.nav) ?? null;
}
c(wv, "findTabNav");
function Ev(e, t) {
  var s, a, l;
  if (!(e instanceof HTMLElement)) return null;
  const n = dg(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = vv(e, n).sort((u, d) => d.tabCount - u.tabCount || au(u.element, e) - au(d.element, e)).map((u) => u.element);
  return [
    (a = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : a.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (l = e.querySelector(".tab[data-tab]")) == null ? void 0 : l.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
c(Ev, "findTabBody");
function Sv(e, t) {
  var n, i, r, o, s, a, l;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((l = (a = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : a.dataset) == null ? void 0 : l.group) ?? null;
}
c(Sv, "getTabGroup");
function Cv(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
c(Cv, "setTabButtonContent");
function Tv(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
c(Tv, "createTabButton");
function Lv(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = vh(e);
  return e.insertBefore(i, r ?? null), i;
}
c(Lv, "createTabPanel");
function Kl(e, t, n, i, r) {
  var a;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (a = e == null ? void 0 : e.tabGroups) == null ? void 0 : a[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
c(Kl, "syncTabVisibility");
function bd(e, t, n, i, r) {
  const o = wv(t, e), s = Ev(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const a = Sv(o, s);
  let l = o.querySelector(`[data-tab="${n}"]`);
  l instanceof HTMLElement || (l = Tv(o, a, n), o.appendChild(l)), Cv(l, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  u instanceof HTMLElement || (u = Lv(s, a, n));
  const d = `data-eidolon-bound-${n}`;
  return l.hasAttribute(d) || (l.addEventListener("click", () => {
    ld(e, n, a), requestAnimationFrame(() => {
      Kl(e, a, n, l, u);
    });
  }), l.setAttribute(d, "true")), Kl(e, a, n, l, u), requestAnimationFrame(() => {
    Kl(e, a, n, l, u);
  }), Iv(e, o), u;
}
c(bd, "ensureTileConfigTab");
function Iv(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
c(Iv, "fitNavWidth");
function fg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
c(fg, "getTileFiles$1");
function Ov(e = []) {
  return {
    strategy: "select-one",
    defaultTarget: fi(e, 0) ?? { indexHint: 0 },
    variants: [
      {
        criteria: {},
        target: fi(e, 0) ?? { indexHint: 0 }
      }
    ]
  };
}
c(Ov, "createDefaultTileCriteria");
function kv(e, t = {}) {
  var s, a;
  const { allowLegacy: n = !0 } = t, i = fg(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, oe, Gi);
  if (r) return Xi(r, { files: i });
  if (!n) return null;
  const o = (a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, oe, Vi);
  return o ? Xi(o, { files: i }) : null;
}
c(kv, "getTileCriteria");
async function Mf(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = fg(e), o = Xi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(oe, Gi), await e.unsetFlag(oe, Vi)) : (await e.setFlag(oe, Gi, null), await e.setFlag(oe, Vi, null)), null;
  if (i) {
    const s = Ph(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(oe, Gi, o), typeof e.unsetFlag == "function" && await e.unsetFlag(oe, Vi), o;
}
c(Mf, "setTileCriteria");
const lu = "__eidolon_any__", ua = "eidolon-tile-criteria", Av = "fa-solid fa-sliders", Mv = "monks-active-tiles", mg = Symbol.for("eidolon.tileCriteriaUiState"), Sl = ["all", "unmapped", "mapped", "conflicts"];
function _v(e) {
  const t = e == null ? void 0 : e[mg];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: Sl.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
c(_v, "readUiState");
function xv(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Sl.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
c(xv, "applyUiState");
function Nv(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[mg] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Sl.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
c(Nv, "persistUiState");
function $v(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
c($v, "getTileDocument");
function Dv(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
c(Dv, "getTileFiles");
function Fv(e, t) {
  var a;
  const n = (e == null ? void 0 : e.parent) ?? ((a = game.scenes) == null ? void 0 : a.viewed) ?? null, r = gt(n).sort((l, u) => l.order - u.order).map((l) => ({
    key: l.key,
    label: l.label || l.key,
    values: [...l.values ?? []]
  })), o = new Set(r.map((l) => l.key)), s = /* @__PURE__ */ new Map();
  for (const l of (t == null ? void 0 : t.variants) ?? [])
    for (const [u, d] of Object.entries((l == null ? void 0 : l.criteria) ?? {}))
      o.has(u) || (s.has(u) || s.set(u, /* @__PURE__ */ new Set()), typeof d == "string" && d.trim() && s.get(u).add(d.trim()));
  for (const [l, u] of s.entries())
    r.push({
      key: l,
      label: l,
      values: [...u]
    });
  return r;
}
c(Fv, "getCriteriaDefinitions");
function Pv(e) {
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
c(Pv, "buildTree");
function Rv(e, t) {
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
c(Rv, "collapseFolderBranch");
function Hv(e, t) {
  const n = e.rulesByFile.get(t) ?? [], i = [];
  for (const r of n) {
    const o = Object.entries(r.criteria ?? {}).filter(([, a]) => typeof a == "string" && a.trim());
    if (!o.length) {
      i.push("*");
      continue;
    }
    const s = o.map(([a, l]) => `${e.criteriaLabels.get(a) ?? a}: ${l}`).join(" · ");
    i.push(s);
  }
  return i;
}
c(Hv, "getRuleSummariesForFile");
function cu(e) {
  var h, g;
  const t = Dv(e), n = fd(t), i = kv(e, { allowLegacy: !0 }) ?? Ov(t), r = Fv(e, i), o = new Map(r.map((y) => [y.key, y.label])), s = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), a = Lo(i.defaultTarget, t), l = ((h = n[0]) == null ? void 0 : h.index) ?? 0, u = a >= 0 ? a : l, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const w = Lo(y.target, t);
    w < 0 || (d.has(w) || d.set(w, []), d.get(w).push({
      id: f,
      criteria: { ...y.criteria ?? {} }
    }), f += 1);
  }
  const m = n.some((y) => y.index === u) ? u : ((g = n[0]) == null ? void 0 : g.index) ?? null;
  return {
    files: t,
    fileEntries: n,
    criteriaDefinitions: r,
    criteriaLabels: o,
    relativePaths: s,
    defaultIndex: u,
    selectedFileIndex: m,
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
c(cu, "buildEditorState");
function uu(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
c(uu, "getRulesForFile");
function qv(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
c(qv, "sanitizeRuleCriteria");
function hg(e) {
  const t = fi(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const a = fi(e.files, o);
    if (a)
      for (const [l, u] of s.entries()) {
        const d = qv(u.criteria);
        n.push({
          criteria: d,
          target: { ...a }
        }), i.push({
          fileIndex: o,
          ruleId: u.id,
          rulePosition: l,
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
    normalized: Xi(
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
c(hg, "buildTileCriteriaDraft");
function jv(e) {
  var t;
  return ((t = hg(e)) == null ? void 0 : t.normalized) ?? null;
}
c(jv, "exportTileCriteria");
function _f(e) {
  const t = hg(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = Ph(t.normalized, { files: e.files }), i = /* @__PURE__ */ c((a) => {
    const l = t.sources[a.leftIndex] ?? null, u = t.sources[a.rightIndex] ?? null;
    return {
      ...a,
      leftFileIndex: l == null ? void 0 : l.fileIndex,
      rightFileIndex: u == null ? void 0 : u.fileIndex
    };
  }, "mapConflict"), r = n.errors.map((a) => i(a)), o = n.warnings.map((a) => i(a)), s = /* @__PURE__ */ c((a) => {
    const l = /* @__PURE__ */ new Set();
    for (const u of a)
      Number.isInteger(u.leftFileIndex) && l.add(u.leftFileIndex), Number.isInteger(u.rightFileIndex) && l.add(u.rightFileIndex);
    return [...l];
  }, "toFileIndexes");
  return {
    errors: r,
    warnings: o,
    errorFileIndexes: s(r),
    warningFileIndexes: s(o)
  };
}
c(_f, "analyzeRuleConflicts");
function ys(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
c(ys, "createBadge");
function Bv(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), a = n.slice(-o).trimStart();
  return `${s}...${a}`;
}
c(Bv, "middleEllipsis");
function Uv(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t)
    return {
      error: "",
      matches: /* @__PURE__ */ c(() => !0, "matches")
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
      matches: /* @__PURE__ */ c((o) => r.test(String(o ?? "")), "matches")
    };
  } catch (r) {
    return {
      error: (r == null ? void 0 : r.message) ?? C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: /* @__PURE__ */ c(() => !0, "matches")
    };
  }
}
c(Uv, "createRegexFilter");
function Wv(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = lu, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const s = document.createElement("option");
    s.value = o, s.textContent = o, n.appendChild(s);
  }
  return n.value = t ?? lu, n;
}
c(Wv, "createCriterionSelect");
function Vv(e, t, n, i) {
  var a;
  const r = document.createElement("div");
  r.classList.add("eidolon-tile-criteria__rule-editor");
  const o = document.createElement("div");
  o.classList.add("eidolon-tile-criteria__rule-grid");
  for (const l of t.criteriaDefinitions) {
    const u = document.createElement("label");
    u.classList.add("eidolon-tile-criteria__rule-field");
    const d = document.createElement("span");
    d.classList.add("eidolon-tile-criteria__criterion-label"), d.textContent = l.label, u.appendChild(d);
    const f = Wv(l, (a = e.criteria) == null ? void 0 : a[l.key]);
    f.addEventListener("change", () => {
      f.value === lu ? delete e.criteria[l.key] : e.criteria[l.key] = f.value, i();
    }), u.appendChild(f), o.appendChild(u);
  }
  r.appendChild(o);
  const s = document.createElement("button");
  return s.type = "button", s.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), s.textContent = C("EIDOLON.TileCriteria.RemoveRule", "Remove"), s.addEventListener("click", () => {
    const u = uu(t, n).filter((d) => d.id !== e.id);
    t.rulesByFile.set(n, u), i();
  }), r.appendChild(s), r;
}
c(Vv, "renderRuleEditor");
const Rs = /* @__PURE__ */ new WeakMap();
function gg(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
c(gg, "getDialogOwner");
function Gv(e) {
  for (const t of e) {
    const n = Me(t);
    if (n) return n;
    const i = Me(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
c(Gv, "findDialogRoot$2");
function zv(e, t, n) {
  const i = e.state, r = i.fileEntries.find((y) => y.index === t);
  if (!r) return document.createElement("div");
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__dialog-content");
  const s = document.createElement("header");
  s.classList.add("eidolon-tile-criteria__editor-header");
  const a = document.createElement("h4");
  a.textContent = i.relativePaths.get(r.index) || r.label, s.appendChild(a);
  const l = document.createElement("p");
  l.classList.add("notes"), l.textContent = `#${r.index + 1} · ${r.path || C("EIDOLON.TileCriteria.UnknownPath", "Unknown path")}`, s.appendChild(l), o.appendChild(s);
  const u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__editor-controls");
  const d = document.createElement("button");
  d.type = "button", d.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), i.defaultIndex === r.index ? (d.textContent = C("EIDOLON.TileCriteria.IsDefault", "Default Target"), d.disabled = !0) : (d.textContent = C("EIDOLON.TileCriteria.SetDefault", "Set As Default"), d.addEventListener("click", () => {
    i.defaultIndex = r.index, ft(e), n();
  })), u.appendChild(d);
  const f = document.createElement("button");
  f.type = "button", f.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), f.textContent = C("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), f.addEventListener("click", () => {
    i.rulesByFile.set(r.index, []), ft(e), n();
  }), u.appendChild(f), o.appendChild(u);
  const m = document.createElement("div");
  m.classList.add("eidolon-tile-criteria__rule-editors");
  const h = uu(i, r.index);
  if (h.length)
    for (const y of h)
      m.appendChild(
        Vv(y, i, r.index, () => {
          ft(e), n();
        })
      );
  else {
    const y = document.createElement("p");
    y.classList.add("notes"), y.textContent = C(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), m.appendChild(y);
  }
  o.appendChild(m);
  const g = document.createElement("button");
  return g.type = "button", g.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), g.textContent = C("EIDOLON.TileCriteria.AddRule", "Add Rule"), g.disabled = !i.criteriaDefinitions.length, g.addEventListener("click", () => {
    uu(i, r.index).push({
      id: i.nextRuleId,
      criteria: {}
    }), i.nextRuleId += 1, ft(e), n();
  }), o.appendChild(g), o;
}
c(zv, "buildRuleEditorContent");
function Yv(e, t) {
  var f, m, h;
  const n = gg(e);
  if (!n) return;
  const i = Rs.get(n);
  if (i) {
    i.controller = e, i.fileIndex = t, (f = i.refresh) == null || f.call(i);
    return;
  }
  const r = {
    controller: e,
    fileIndex: t,
    host: null,
    refresh: null
  };
  Rs.set(n, r);
  const o = /* @__PURE__ */ c(() => {
    Rs.delete(n);
  }, "closeDialog"), s = /* @__PURE__ */ c(() => {
    r.host instanceof HTMLElement && r.host.replaceChildren(
      zv(r.controller, r.fileIndex, s)
    );
  }, "refreshDialog");
  r.refresh = s;
  const a = C("EIDOLON.TileCriteria.EditorTitle", "Edit Tile Criteria Rules"), l = '<div class="eidolon-tile-criteria-editor-host"></div>', u = C("EIDOLON.TileCriteria.CloseEditor", "Close"), d = (h = (m = foundry == null ? void 0 : foundry.applications) == null ? void 0 : m.api) == null ? void 0 : h.DialogV2;
  if (typeof (d == null ? void 0 : d.wait) == "function") {
    d.wait({
      window: { title: a },
      content: l,
      buttons: [{ action: "close", label: u, default: !0 }],
      render: /* @__PURE__ */ c((...g) => {
        var v;
        const y = Gv(g), w = (v = y == null ? void 0 : y.querySelector) == null ? void 0 : v.call(y, ".eidolon-tile-criteria-editor-host");
        w instanceof HTMLElement && (r.host = w, s());
      }, "render"),
      close: o,
      rejectClose: !1
    }).catch((g) => {
      console.warn(`${oe} | Rule editor dialog failed`, g), o();
    });
    return;
  }
  o();
}
c(Yv, "openRuleEditorDialog");
function xf(e) {
  var i;
  const t = gg(e);
  if (!t) return;
  const n = Rs.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
c(xf, "refreshOpenRuleEditor");
function du(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
c(du, "hasRulesForFile");
function pg(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
c(pg, "hasConflictForFile");
function Kv(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !du(e, t.index);
    case "mapped":
      return du(e, t.index);
    case "conflicts":
      return pg(n, t.index);
    case "all":
    default:
      return !0;
  }
}
c(Kv, "matchesFilterMode");
function Xv(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    du(e, o.index) ? n += 1 : i += 1, pg(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
c(Xv, "getFilterModeCounts");
function Jv(e) {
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
c(Jv, "getFilterModeLabel");
function yg(e, t, n, i, r) {
  var u, d;
  const o = [...e.folders.keys()].sort((f, m) => f.localeCompare(m));
  for (const f of o) {
    const m = Rv(f, e.folders.get(f)), h = document.createElement("li");
    h.classList.add("eidolon-tile-criteria__tree-branch");
    const g = document.createElement("div");
    g.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
    const y = document.createElement("i");
    y.classList.add("fa-solid", "fa-folder-open"), g.appendChild(y);
    const w = document.createElement("span");
    w.classList.add("eidolon-tile-criteria__tree-folder-label"), w.textContent = m.label, w.title = m.label, g.appendChild(w), h.appendChild(g);
    const v = document.createElement("ul");
    v.classList.add("eidolon-tile-criteria__tree"), v.dataset.folder = m.label, yg(m.node, t, n, i, v), v.childElementCount > 0 && h.appendChild(v), r.appendChild(h);
  }
  const s = [...e.files].sort((f, m) => f.name.localeCompare(m.name));
  if (!s.length) return;
  const a = document.createElement("li"), l = document.createElement("ul");
  l.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const f of s) {
    const m = f.entry, h = m.index === t.selectedFileIndex, g = m.index === t.defaultIndex, y = Hv(t, m.index), w = document.createElement("li");
    w.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
    const v = document.createElement("button");
    v.type = "button", v.classList.add("eidolon-tile-criteria__file-row");
    const b = (u = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : u.includes(m.index), E = (d = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : d.includes(m.index);
    b ? v.classList.add("has-conflict") : E && v.classList.add("has-warning");
    const S = t.relativePaths.get(m.index) || m.path || f.name, T = [S];
    b ? T.push(
      C(
        "EIDOLON.TileCriteria.ConflictFileHint",
        "This file participates in one or more conflicting rules."
      )
    ) : E && T.push(
      C(
        "EIDOLON.TileCriteria.WarningFileHint",
        "This file has potentially redundant rules."
      )
    ), y.length || T.push(
      C(
        "EIDOLON.TileCriteria.UnmappedHint",
        "No criteria rules map to this file."
      )
    ), v.title = T.join(`
`), h && v.classList.add("is-selected"), v.addEventListener("click", () => {
      t.selectedFileIndex = m.index, ft(n), Yv(n, m.index);
    });
    const L = document.createElement("span");
    L.classList.add("eidolon-tile-criteria__indicator"), L.dataset.kind = g ? "default" : y.length ? "mapped" : "unmapped", v.appendChild(L);
    const k = document.createElement("span");
    k.classList.add("eidolon-tile-criteria__file-content");
    const _ = document.createElement("span");
    _.classList.add("eidolon-tile-criteria__file-heading");
    const D = document.createElement("span");
    D.classList.add("eidolon-tile-criteria__file-title"), D.textContent = Bv(f.name || m.label), D.title = S, _.appendChild(D);
    const x = ys(`#${m.index + 1}`, "meta");
    x.classList.add("eidolon-tile-criteria__index-badge"), _.appendChild(x), k.appendChild(_);
    const $ = document.createElement("span");
    $.classList.add("eidolon-tile-criteria__badges"), g && $.appendChild(ys(C("EIDOLON.TileCriteria.DefaultBadge", "Default"), "default"));
    const M = y.slice(0, 2);
    for (const R of M)
      $.appendChild(ys(R, "rule"));
    if (y.length > M.length && $.appendChild(ys(`+${y.length - M.length}`, "meta")), k.appendChild($), v.appendChild(k), b || E) {
      const R = document.createElement("span");
      R.classList.add("eidolon-tile-criteria__row-warning"), R.dataset.mode = b ? "error" : "warning", R.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', v.appendChild(R);
    }
    w.appendChild(v), l.appendChild(w);
  }
  a.appendChild(l), r.appendChild(a);
}
c(yg, "renderTreeNode");
function Qv(e, t, n, i = {}) {
  const r = document.createElement("section");
  r.classList.add("eidolon-tile-criteria__tree-panel");
  const o = Uv(e.filterQuery), s = Xv(e, n);
  e.filterMode !== "all" && s[e.filterMode] === 0 && (e.filterMode = "all");
  const a = document.createElement("div");
  a.classList.add("eidolon-tile-criteria__toolbar");
  const l = document.createElement("div");
  l.classList.add("eidolon-tile-criteria__mode-bar");
  for (const b of Sl) {
    const E = document.createElement("button");
    E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), E.dataset.mode = b, E.textContent = Jv(b);
    const S = b === "all" || s[b] > 0;
    E.disabled = !S, S || (E.dataset.tooltip = C(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    ), E.title = E.dataset.tooltip), e.filterMode === b ? (E.classList.add("is-active"), E.setAttribute("aria-pressed", "true")) : E.setAttribute("aria-pressed", "false"), E.addEventListener("click", () => {
      e.filterMode !== b && (e.filterMode = b, ft(t));
    }), l.appendChild(E);
  }
  a.appendChild(l);
  const u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__filter-row");
  const d = document.createElement("input");
  d.type = "text", d.classList.add("eidolon-tile-criteria__filter-input"), d.placeholder = C("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), d.value = e.filterQuery, d.autocomplete = "off", d.addEventListener("keydown", (b) => {
    b.stopPropagation(), b.key === "Enter" && b.preventDefault();
  }), d.addEventListener("keyup", (b) => {
    b.stopPropagation();
  }), d.addEventListener("change", (b) => {
    b.stopPropagation();
  }), d.addEventListener("input", (b) => {
    b.stopPropagation();
    const E = d.selectionStart ?? d.value.length, S = d.selectionEnd ?? E;
    e.filterQuery = d.value, ft(t), requestAnimationFrame(() => {
      const T = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (T instanceof HTMLInputElement) {
        T.focus();
        try {
          T.setSelectionRange(E, S);
        } catch {
        }
      }
    });
  }), u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__toolbar-actions");
  const m = document.createElement("button");
  m.type = "button";
  const h = C("EIDOLON.TileCriteria.Save", "Save Rules");
  m.classList.add("control", "ui-control", "eidolon-tile-criteria__toolbar-action", "icon-only"), m.dataset.tooltip = h, m.setAttribute("aria-label", h), m.title = h, m.innerHTML = '<i class="fa-solid fa-floppy-disk" inert=""></i>', m.disabled = n.errors.length > 0, m.addEventListener("click", () => {
    var b;
    (b = i.onSave) == null || b.call(i);
  }), f.appendChild(m);
  const g = document.createElement("button");
  g.type = "button";
  const y = C("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (g.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), g.dataset.tooltip = y, g.setAttribute("aria-label", y), g.title = y, g.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', g.addEventListener("click", () => {
    var b;
    (b = i.onClear) == null || b.call(i);
  }), f.appendChild(g), u.appendChild(f), a.appendChild(u), r.appendChild(a), o.error) {
    const b = document.createElement("p");
    b.classList.add("notes", "eidolon-tile-criteria__filter-error"), b.textContent = `${C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${o.error}`, r.appendChild(b);
  }
  const w = document.createElement("div");
  w.classList.add("eidolon-tile-criteria__library-tree");
  const v = e.fileEntries.filter((b) => {
    const E = e.relativePaths.get(b.index) || b.path || b.label;
    return Kv(e, b, n) && o.matches(E);
  });
  if (e.fileEntries.length)
    if (v.length) {
      const b = document.createElement("ul");
      b.classList.add("eidolon-tile-criteria__tree"), yg(Pv(v), e, t, n, b), w.appendChild(b);
    } else {
      const b = document.createElement("p");
      b.classList.add("notes"), b.textContent = C("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), w.appendChild(b);
    }
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = C("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), w.appendChild(b);
  }
  return r.appendChild(w), r;
}
c(Qv, "renderTreePanel");
function ft(e) {
  const { section: t, state: n } = e, i = _f(n);
  Nv(e), t.replaceChildren();
  const r = /* @__PURE__ */ c(async () => {
    try {
      const s = _f(n);
      if (s.errors.length) {
        n.status = {
          mode: "error",
          message: C(
            "EIDOLON.TileCriteria.ConflictSaveBlocked",
            `Resolve ${s.errors.length} conflict(s) before saving tile criteria rules.`
          )
        }, ft(e);
        return;
      }
      const a = jv(n);
      if (!a) {
        n.status = {
          mode: "error",
          message: C("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
        }, ft(e);
        return;
      }
      await Mf(e.tile, a);
      const l = n.filterQuery, u = n.filterMode, d = n.selectedFileIndex;
      e.state = cu(e.tile), e.state.filterQuery = l, e.state.filterMode = u, Number.isInteger(d) && (e.state.selectedFileIndex = d), e.state.status = {
        mode: "ready",
        message: C("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
      }, ft(e), xf(e);
    } catch (s) {
      console.error(`${oe} | Failed to save tile criteria`, s), n.status = {
        mode: "error",
        message: (s == null ? void 0 : s.message) ?? "Failed to save tile criteria rules."
      }, ft(e);
    }
  }, "handleSave"), o = /* @__PURE__ */ c(async () => {
    try {
      await Mf(e.tile, null);
      const s = n.filterQuery, a = n.filterMode, l = n.selectedFileIndex;
      e.state = cu(e.tile), e.state.filterQuery = s, e.state.filterMode = a, Number.isInteger(l) && (e.state.selectedFileIndex = l), e.state.status = {
        mode: "ready",
        message: C("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
      }, ft(e), xf(e);
    } catch (s) {
      console.error(`${oe} | Failed to clear tile criteria`, s), n.status = {
        mode: "error",
        message: (s == null ? void 0 : s.message) ?? "Failed to clear tile criteria rules."
      }, ft(e);
    }
  }, "handleClear");
  if (t.appendChild(Qv(n, e, i, {
    onSave: r,
    onClear: o
  })), i.errors.length || i.warnings.length) {
    const s = document.createElement("section");
    s.classList.add("eidolon-tile-criteria__conflicts");
    const a = document.createElement("p");
    a.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), i.errors.length ? (a.dataset.mode = "error", a.textContent = C(
      "EIDOLON.TileCriteria.ConflictSummary",
      `${i.errors.length} conflict(s) must be resolved before saving${i.warnings.length ? ` (${i.warnings.length} warning(s))` : ""}.`
    )) : (a.dataset.mode = "warning", a.textContent = C(
      "EIDOLON.TileCriteria.WarningSummary",
      `${i.warnings.length} potential issue(s) detected.`
    )), s.appendChild(a);
    const l = document.createElement("p");
    l.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), l.textContent = C(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    ), s.appendChild(l), t.appendChild(s);
  }
  if (n.status.mode === "error" || n.status.mode === "warning") {
    const s = document.createElement("p");
    s.classList.add("eidolon-tile-criteria__status", "notes"), s.dataset.mode = n.status.mode, s.textContent = n.status.message, t.appendChild(s);
  }
}
c(ft, "renderController");
function Zv(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = cu(e);
  xv(i, _v(t));
  const r = {
    app: t,
    tile: e,
    section: n,
    state: i
  };
  return ft(r), r;
}
c(Zv, "createController");
function ew(e, t) {
  return bd(
    e,
    t,
    ua,
    C("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    Av
  );
}
c(ew, "ensureTileCriteriaTab");
function tw(e, t) {
  var i;
  return [
    Me(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    Me(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
c(tw, "resolveTileConfigRoot");
function nw() {
  var e;
  return ((e = game.modules.get(Mv)) == null ? void 0 : e.active) === !0;
}
c(nw, "isMattActive");
function iw(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${ua}']`).forEach((t) => t.remove());
}
c(iw, "removeInjectedTileCriteria");
function rw() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, a, l;
    const n = tw(e, t);
    if (!n) return;
    const i = $v(e);
    if (!i || (iw(n), !nw()))
      return;
    if (!os()) {
      (s = n.querySelector(`.item[data-tab='${ua}']`)) == null || s.remove(), (a = n.querySelector(`.tab[data-tab='${ua}']`)) == null || a.remove();
      return;
    }
    const r = Zv(i, e), o = ew(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (l = e.setPosition) == null || l.call(e, { height: "auto" });
      return;
    }
    console.warn("eidolon-utilities | TileCriteria skipped unsafe fallback mount", {
      tileId: i.id ?? null
    });
  });
}
c(rw, "registerTileCriteriaConfigControls");
const ow = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], sw = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function aw() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(ow) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((s) => !sw.includes(s)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const s of o)
      s != null && s._id && t.push(s._id);
  }
  return t;
}
c(aw, "buildLightControlsMap");
function lw() {
  Qh(aw);
}
c(lw, "registerCheckboxLightProvider");
function cw(e) {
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
c(cw, "toList");
function uw(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
c(uw, "hasTool");
function dw(e, t) {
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
c(dw, "addTool");
function fw() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = cw(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (uw(n, "eidolonCriteriaSwitcher") || dw(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: yl(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ c(() => yd(), "onClick")
    }));
  });
}
c(fw, "registerSceneControlButton");
function Qr(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
c(Qr, "hasOwnPath");
function mw() {
  const e = /* @__PURE__ */ c((i, r = null) => {
    i && _b(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ c((i, r = null) => {
    i && ev(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Qr(r, `flags.${oe}.tileCriteria`) || Qr(r, `flags.${oe}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ c((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const s = Qr(o, `flags.${oe}.presets`), a = i === "AmbientLight" && Qr(o, `flags.${oe}.lightCriteria`), l = i === "Wall" && Qr(o, `flags.${oe}.wallCriteria`);
      !s && !a && !l || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
c(mw, "registerCriteriaCacheInvalidationHooks");
function hw() {
  av(), lw(), fw(), rw(), mw(), Hooks.once("init", () => {
    var e, t;
    (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, oe, "toggleCriteriaSwitcher", {
      name: "Toggle Criteria Switcher",
      hint: "Open or close the criteria switcher window for live scene state updates.",
      editable: [{ key: "KeyM", modifiers: ["Alt"] }],
      onDown: /* @__PURE__ */ c(() => {
        var n, i, r;
        return yl(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (yd(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
      }, "onDown"),
      restricted: !0,
      precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
    });
  }), Hooks.on("canvasReady", (e) => {
    var n;
    const t = El();
    t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
  }), Hooks.once("ready", () => {
    var t, n;
    const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, oe);
    e && (e.api || (e.api = {}), e.api.criteria = pv, console.log(`${oe} | Criteria engine API registered`));
  });
}
c(hw, "registerCriteriaEngineHooks");
hw();
const Hs = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), Ne = "__eidolon_default__";
function gw() {
  Hooks.on("renderAmbientLightConfig", pw), P("LightCriteria | AmbientLightConfig controls registered");
}
c(gw, "registerAmbientLightCriteriaControls");
function pw(e, t) {
  var n;
  Nr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = Me(t);
    if (!i) return;
    if (!os()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    yw(e, i);
  } catch (i) {
    console.error("eidolon-utilities | Failed to enhance AmbientLightConfig UI", i);
  } finally {
    oi();
  }
}
c(pw, "handleAmbientLightConfigRender");
function yw(e, t) {
  var zr, bi, Yr, vi, we;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (zr = t == null ? void 0 : t.closest) == null ? void 0 : zr.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = wg(e);
  if (!r) return;
  const o = jw(r);
  P("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, a = s ? Ch(s) : [], l = a.filter(
    (j) => Array.isArray(j == null ? void 0 : j.values) && j.values.length > 0
  ), u = _w(a), d = a.map((j) => typeof (j == null ? void 0 : j.id) == "string" ? j.id : null).filter((j) => !!j), f = o ?? r, m = s ? gt(s) : [];
  let h = Uh(f);
  const g = Hb(h, m);
  JSON.stringify(g) !== JSON.stringify(h) && (h = g, Wh(f, g).catch((j) => {
    console.warn("eidolon-utilities | Failed to persist migrated light criteria keys", j);
  })), P("LightCriteria | Loaded mapping state", {
    hasBase: !!(h != null && h.base),
    mappingCount: Array.isArray(h == null ? void 0 : h.mappings) ? h.mappings.length : 0,
    mappings: Array.isArray(h == null ? void 0 : h.mappings) ? h.mappings.map((j) => {
      var K, ne;
      return {
        id: j.id,
        key: j.key,
        hasColor: !!((ne = (K = j.config) == null ? void 0 : K.config) != null && ne.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((j) => j.remove());
  const w = document.createElement("fieldset");
  w.classList.add("eidolon-light-criteria");
  const v = document.createElement("legend");
  v.textContent = C("EIDOLON.LightCriteria.Legend", "Scene Criteria Lighting"), w.appendChild(v);
  const b = document.createElement("p");
  b.classList.add("notes"), b.textContent = C(
    "EIDOLON.LightCriteria.Description",
    "Capture a base lighting state, then map criteria values to lighting configurations."
  ), w.appendChild(b);
  const E = document.createElement("div");
  E.classList.add("eidolon-light-criteria__controls");
  const S = document.createElement("button");
  S.type = "button", S.dataset.action = "make-default", S.classList.add("eidolon-light-criteria__button"), S.textContent = C(
    "EIDOLON.LightCriteria.SetBase",
    "Set Base"
  ), E.appendChild(S);
  const T = document.createElement("button");
  T.type = "button", T.dataset.action = "create-mapping", T.classList.add("eidolon-light-criteria__button"), T.textContent = C(
    "EIDOLON.LightCriteria.CreateMapping",
    "Add Criteria Mapping"
  ), T.setAttribute("aria-expanded", "false"), E.appendChild(T), w.appendChild(E);
  const L = document.createElement("p");
  L.classList.add("notes", "eidolon-light-criteria__status"), w.appendChild(L);
  const k = document.createElement("div");
  k.classList.add("eidolon-light-criteria__switcher");
  const _ = document.createElement("label");
  _.classList.add("eidolon-light-criteria__switcher-label");
  const D = `${(e == null ? void 0 : e.id) ?? (r == null ? void 0 : r.id) ?? "eidolon-light"}-mapping-select`;
  _.htmlFor = D, _.textContent = C("EIDOLON.LightCriteria.SelectLabel", "Criteria Mapping"), k.appendChild(_);
  const x = document.createElement("details");
  x.classList.add("eidolon-light-criteria__filter-details");
  const $ = document.createElement("summary");
  $.classList.add("eidolon-light-criteria__filter-summary");
  const M = document.createElement("span");
  M.classList.add("eidolon-light-criteria__filter-summary-label"), M.textContent = C(
    "EIDOLON.LightCriteria.FilterHeading",
    "Filter mappings"
  ), $.appendChild(M);
  const R = document.createElement("span");
  R.classList.add("eidolon-light-criteria__filter-meta"), $.appendChild(R), x.appendChild($);
  const F = document.createElement("div");
  F.classList.add("eidolon-light-criteria__filter-panel");
  const q = document.createElement("div");
  q.classList.add("eidolon-light-criteria__filter-grid");
  for (const j of l) {
    const K = document.createElement("label");
    K.classList.add("eidolon-light-criteria__filter");
    const ne = document.createElement("span");
    ne.classList.add("eidolon-light-criteria__filter-name"), ne.textContent = (Yr = (bi = j.name) == null ? void 0 : bi.trim) != null && Yr.call(bi) ? j.name.trim() : C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"), K.appendChild(ne);
    const ie = document.createElement("select");
    ie.dataset.filterCategoryId = j.id, ie.classList.add("eidolon-light-criteria__filter-select");
    const se = document.createElement("option");
    se.value = "", se.textContent = C("EIDOLON.LightCriteria.FilterAny", "Any"), ie.appendChild(se);
    for (const Ee of j.values) {
      const Le = document.createElement("option");
      Le.value = Ee, Le.textContent = Ee, ie.appendChild(Le);
    }
    K.appendChild(ie), q.appendChild(K);
  }
  F.appendChild(q);
  const H = document.createElement("div");
  H.classList.add("eidolon-light-criteria__filter-actions");
  const B = document.createElement("button");
  B.type = "button", B.dataset.action = "clear-mapping-filters", B.classList.add("eidolon-light-criteria__button", "secondary", "compact"), B.textContent = C("EIDOLON.LightCriteria.ClearFilters", "Clear Filters"), H.appendChild(B), F.appendChild(H), x.appendChild(F), x.hidden = l.length === 0, k.appendChild(x);
  const G = document.createElement("div");
  G.classList.add("eidolon-light-criteria__switcher-controls"), k.appendChild(G);
  const X = document.createElement("select");
  X.id = D, X.classList.add("eidolon-light-criteria__select"), X.dataset.action = "select-mapping", G.appendChild(X);
  const W = document.createElement("button");
  W.type = "button", W.dataset.action = "apply-selected-mapping", W.classList.add("eidolon-light-criteria__button", "secondary"), W.textContent = C("EIDOLON.LightCriteria.ApplyButton", "Apply"), G.appendChild(W);
  const V = document.createElement("details");
  V.classList.add("eidolon-light-criteria__menu"), V.dataset.action = "mapping-actions-menu";
  const de = document.createElement("summary");
  de.classList.add("eidolon-light-criteria__menu-toggle"), de.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>', de.setAttribute(
    "aria-label",
    C("EIDOLON.LightCriteria.MoreActions", "More actions")
  ), de.dataset.tooltip = C("EIDOLON.LightCriteria.MoreActions", "More actions"), V.appendChild(de);
  const _e = document.createElement("div");
  _e.classList.add("eidolon-light-criteria__menu-list"), V.appendChild(_e);
  const ae = document.createElement("button");
  ae.type = "button", ae.dataset.action = "update-selected-mapping", ae.classList.add("eidolon-light-criteria__menu-item"), ae.textContent = C(
    "EIDOLON.LightCriteria.UpdateSelected",
    "Save current config to selected"
  ), _e.appendChild(ae);
  const ge = document.createElement("button");
  ge.type = "button", ge.dataset.action = "edit-selected-mapping-criteria", ge.classList.add("eidolon-light-criteria__menu-item"), ge.textContent = C(
    "EIDOLON.LightCriteria.EditSelectedCriteria",
    "Edit selected mapping criteria"
  ), _e.appendChild(ge);
  const pe = document.createElement("button");
  pe.type = "button", pe.dataset.action = "remove-selected-mapping", pe.classList.add("eidolon-light-criteria__menu-item", "danger"), pe.textContent = C(
    "EIDOLON.LightCriteria.RemoveSelected",
    "Delete selected mapping"
  ), _e.appendChild(pe), G.appendChild(V);
  const fe = document.createElement("div");
  fe.classList.add("eidolon-light-criteria-main-switcher"), fe.appendChild(k);
  const Ce = document.createElement("p");
  if (Ce.classList.add("notes", "eidolon-light-criteria-main-switcher__empty"), Ce.textContent = C(
    "EIDOLON.LightCriteria.ActiveRequiresBase",
    "Set Base Lighting to enable mapping selection and actions."
  ), fe.appendChild(Ce), a.length === 0) {
    const j = document.createElement("p");
    j.classList.add("notification", "warning", "eidolon-light-criteria__warning"), j.textContent = C(
      "EIDOLON.LightCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven lighting."
    ), w.appendChild(j);
  } else if (l.length === 0) {
    const j = document.createElement("p");
    j.classList.add("notification", "warning", "eidolon-light-criteria__warning"), j.textContent = C(
      "EIDOLON.LightCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    ), w.appendChild(j);
  }
  const re = document.createElement("div");
  re.classList.add("eidolon-light-criteria__creation"), re.dataset.section = "creation", re.hidden = !0;
  const Te = document.createElement("p");
  Te.classList.add("notes"), Te.textContent = C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ), re.appendChild(Te);
  const Be = document.createElement("div");
  Be.classList.add("eidolon-light-criteria__category-list"), re.appendChild(Be);
  for (const j of l) {
    const K = document.createElement("label");
    K.classList.add("eidolon-light-criteria__category");
    const ne = document.createElement("span");
    ne.classList.add("eidolon-light-criteria__category-name"), ne.textContent = (we = (vi = j.name) == null ? void 0 : vi.trim) != null && we.call(vi) ? j.name.trim() : C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"), K.appendChild(ne);
    const ie = document.createElement("select");
    ie.dataset.categoryId = j.id, ie.classList.add("eidolon-light-criteria__category-select");
    const se = document.createElement("option");
    se.value = "", se.textContent = C(
      "EIDOLON.LightCriteria.IgnoreCategory",
      "Ignore"
    ), ie.appendChild(se);
    for (const Ee of j.values) {
      const Le = document.createElement("option");
      Le.value = Ee, Le.textContent = Ee, ie.appendChild(Le);
    }
    K.appendChild(ie), Be.appendChild(K);
  }
  const Ze = document.createElement("div");
  Ze.classList.add("eidolon-light-criteria__creation-actions");
  const z = document.createElement("button");
  z.type = "button", z.dataset.action = "save-mapping", z.classList.add("eidolon-light-criteria__button", "primary"), z.textContent = C(
    "EIDOLON.LightCriteria.SaveMapping",
    "Save Mapping"
  ), Ze.appendChild(z);
  const ye = document.createElement("button");
  ye.type = "button", ye.dataset.action = "cancel-create", ye.classList.add("eidolon-light-criteria__button", "secondary"), ye.textContent = C(
    "EIDOLON.LightCriteria.Cancel",
    "Cancel"
  ), Ze.appendChild(ye), re.appendChild(Ze), w.appendChild(re), i.prepend(fe), w.hidden = !0, ww(e, {
    fieldset: w,
    homeContainer: i
  }), requestAnimationFrame(() => {
    var j;
    (j = e.setPosition) == null || j.call(e, { height: "auto" });
  });
  let U = h;
  Si({ switcher: k, emptyState: Ce, state: U }), Ei(L, U), Zr(T, {
    state: U,
    hasCategories: l.length > 0
  }), P("LightCriteria | Controls injected", {
    sceneId: (s == null ? void 0 : s.id) ?? null,
    lightId: (r == null ? void 0 : r.id) ?? null,
    hasBase: !!(U != null && U.base),
    mappingCount: Array.isArray(U == null ? void 0 : U.mappings) ? U.mappings.length : 0,
    categories: l.length
  });
  const Ue = Pw(U), ee = {
    restoreConfig: null,
    app: e,
    selectedMapping: Ue,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  };
  Hs.set(w, ee);
  const it = /* @__PURE__ */ c(() => {
    V.open = !1;
  }, "closeActionsMenu");
  de.addEventListener("click", (j) => {
    V.classList.contains("is-disabled") && (j.preventDefault(), it());
  });
  const De = /* @__PURE__ */ c((j = ee.selectedMapping) => {
    const K = xw(q), ne = Array.isArray(U == null ? void 0 : U.mappings) ? U.mappings : [], ie = $w(ne, K, u), se = Object.keys(K).length;
    ee.mappingFilters = K, B.disabled = se === 0, Dw(R, {
      totalCount: ne.length,
      visibleCount: ie.length,
      hasFilters: se > 0,
      activeFilterCount: se
    }), x.classList.toggle("has-active-filters", se > 0), Fw(X, U, u, j, {
      mappings: ie,
      categoryOrder: d
    }), ee.selectedMapping = X.value ?? "", Xl({
      mappingSelect: X,
      applyMappingButton: W,
      updateMappingButton: ae,
      editCriteriaButton: ge,
      removeMappingButton: pe,
      actionsMenu: V,
      state: U
    }), V.classList.contains("is-disabled") && it();
  }, "refreshMappingSelector");
  q.querySelectorAll("select[data-filter-category-id]").forEach((j) => {
    j.addEventListener("change", () => {
      const K = ee.selectedMapping;
      De(K), ee.selectedMapping !== K && Jl(
        o ?? r,
        U,
        ee.selectedMapping
      ).then((ne) => {
        ne && (U = ne);
      });
    });
  }), B.addEventListener("click", () => {
    Nw(q);
    const j = ee.selectedMapping;
    De(j), x.open = !1, ee.selectedMapping !== j && Jl(
      o ?? r,
      U,
      ee.selectedMapping
    ).then((K) => {
      K && (U = K);
    });
  }), X.addEventListener("change", () => {
    ee.selectedMapping = X.value ?? "", Xl({
      mappingSelect: X,
      applyMappingButton: W,
      updateMappingButton: ae,
      editCriteriaButton: ge,
      removeMappingButton: pe,
      actionsMenu: V,
      state: U
    }), Jl(
      o ?? r,
      U,
      ee.selectedMapping
    ).then((j) => {
      j && (U = j);
    });
  });
  const Gr = /* @__PURE__ */ c(async () => {
    var ie, se, Ee, Le, Ot, $n, kt, Dn, xe, Fn, Pn, on, wi, Kr;
    const j = X.value ?? "";
    if (!j) {
      (se = (ie = ui.notifications) == null ? void 0 : ie.warn) == null || se.call(
        ie,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), De(ee.selectedMapping);
      return;
    }
    if (j === Ne) {
      if (!(U != null && U.base)) {
        (Le = (Ee = ui.notifications) == null ? void 0 : Ee.warn) == null || Le.call(
          Ee,
          C(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      vs(w, re, T), js(e, n, U.base), await $f(o ?? r, U.base), U = await mo(o ?? r, {
        mappingId: Ne,
        categories: null,
        updatedAt: Date.now()
      }), ee.selectedMapping = Ne, De(ee.selectedMapping), Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U }), Zr(T, {
        state: U,
        hasCategories: l.length > 0
      }), Df(n, {
        mappingId: Ne,
        color: (($n = (Ot = U.base) == null ? void 0 : Ot.config) == null ? void 0 : $n.color) ?? null
      }), (Dn = (kt = ui.notifications) == null ? void 0 : kt.info) == null || Dn.call(
        kt,
        C(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), it();
      return;
    }
    const K = Array.isArray(U == null ? void 0 : U.mappings) && U.mappings.length ? U.mappings.find((nr) => (nr == null ? void 0 : nr.id) === j) : null;
    if (!K) {
      (Fn = (xe = ui.notifications) == null ? void 0 : xe.warn) == null || Fn.call(
        xe,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), ee.selectedMapping = "", De(ee.selectedMapping);
      return;
    }
    vs(w, re, T), js(e, n, K.config), await $f(o ?? r, K.config), U = await mo(o ?? r, {
      mappingId: K.id,
      categories: K.categories,
      updatedAt: Date.now()
    }), ee.selectedMapping = K.id, De(ee.selectedMapping), Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U }), Zr(T, {
      state: U,
      hasCategories: l.length > 0
    }), Df(n, {
      mappingId: K.id,
      color: ((on = (Pn = K.config) == null ? void 0 : Pn.config) == null ? void 0 : on.color) ?? null
    });
    const ne = Er(K, u, d);
    (Kr = (wi = ui.notifications) == null ? void 0 : wi.info) == null || Kr.call(
      wi,
      C(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", ne)
    ), it();
  }, "applySelectedMapping");
  W.addEventListener("click", () => {
    Gr();
  }), X.addEventListener("keydown", (j) => {
    j.key === "Enter" && (j.preventDefault(), Gr());
  });
  const fs = /* @__PURE__ */ c(async () => {
    var K, ne, ie, se, Ee, Le, Ot, $n, kt, Dn, xe, Fn, Pn, on, wi, Kr, nr, ms, Zd, hs, ef;
    const j = ee.selectedMapping;
    if (!j) {
      (ne = (K = ui.notifications) == null ? void 0 : K.warn) == null || ne.call(
        K,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }
    ae.disabled = !0;
    try {
      const pt = qs(e, o);
      if (j === Ne)
        U = await wf(o ?? r, pt), P("LightCriteria | Base lighting updated", {
          lightId: ((ie = o ?? r) == null ? void 0 : ie.id) ?? null,
          configColor: ((se = pt == null ? void 0 : pt.config) == null ? void 0 : se.color) ?? null
        }), (Le = (Ee = ui.notifications) == null ? void 0 : Ee.info) == null || Le.call(
          Ee,
          C(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), ee.selectedMapping = Ne;
      else {
        const ir = ho(U, j);
        if (!ir) {
          ($n = (Ot = ui.notifications) == null ? void 0 : Ot.warn) == null || $n.call(
            Ot,
            C(
              "EIDOLON.LightCriteria.MappingUnavailable",
              "The selected criteria mapping is no longer available."
            )
          ), ee.selectedMapping = "", De(ee.selectedMapping);
          return;
        }
        U = await Ef(
          o ?? r,
          ir.categories,
          pt,
          { label: ir.label ?? null }
        ), P("LightCriteria | Mapping updated", {
          mappingId: j,
          hasColor: !!((kt = pt == null ? void 0 : pt.config) != null && kt.color),
          stored: Array.isArray(U == null ? void 0 : U.mappings) ? ((Dn = U.mappings.find((Fl) => (Fl == null ? void 0 : Fl.id) === j)) == null ? void 0 : Dn.config) ?? null : null,
          persisted: (Fn = (xe = o ?? r) == null ? void 0 : xe.getFlag) == null ? void 0 : Fn.call(xe, uo, fo)
        });
        const Xr = ho(U, j), vy = Er(Xr || ir, u, d);
        P("LightCriteria | Mapping updated", {
          mappingId: j,
          categories: ir.categories,
          updatedColor: ((Pn = pt == null ? void 0 : pt.config) == null ? void 0 : Pn.color) ?? null,
          storedColor: ((wi = (on = Xr == null ? void 0 : Xr.config) == null ? void 0 : on.config) == null ? void 0 : wi.color) ?? ((nr = (Kr = ir.config) == null ? void 0 : Kr.config) == null ? void 0 : nr.color) ?? null
        }), (Zd = (ms = ui.notifications) == null ? void 0 : ms.info) == null || Zd.call(
          ms,
          C(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", vy)
        ), ee.selectedMapping = j;
      }
      Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U }), Zr(T, {
        state: U,
        hasCategories: l.length > 0
      }), De(ee.selectedMapping), it();
    } catch (pt) {
      console.error("eidolon-utilities | Failed to update light criteria mapping", pt), (ef = (hs = ui.notifications) == null ? void 0 : hs.error) == null || ef.call(
        hs,
        C(
          "EIDOLON.LightCriteria.MappingUpdateError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      ae.disabled = !1, Xl({
        mappingSelect: X,
        applyMappingButton: W,
        updateMappingButton: ae,
        editCriteriaButton: ge,
        removeMappingButton: pe,
        actionsMenu: V,
        state: U
      });
    }
  }, "updateSelectedMapping");
  ae.addEventListener("click", () => {
    fs();
  }), De(ee.selectedMapping), S.addEventListener("click", async () => {
    var j, K, ne, ie, se, Ee;
    S.disabled = !0;
    try {
      const Le = qs(e, o);
      U = await wf(o ?? r, Le), P("LightCriteria | Base lighting stored", {
        lightId: ((j = o ?? r) == null ? void 0 : j.id) ?? null,
        configColor: ((K = Le == null ? void 0 : Le.config) == null ? void 0 : K.color) ?? null
      }), (ie = (ne = ui.notifications) == null ? void 0 : ne.info) == null || ie.call(
        ne,
        C(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U }), Zr(T, {
        state: U,
        hasCategories: l.length > 0
      }), ee.selectedMapping = Ne, De(ee.selectedMapping);
    } catch (Le) {
      console.error("eidolon-utilities | Failed to store base light criteria state", Le), (Ee = (se = ui.notifications) == null ? void 0 : se.error) == null || Ee.call(
        se,
        C(
          "EIDOLON.LightCriteria.BaseError",
          "Failed to save the base lighting state. Check the console for details."
        )
      );
    } finally {
      S.disabled = !1;
    }
  }), T.addEventListener("click", () => {
    var K, ne, ie, se;
    if (!(U != null && U.base)) {
      (ne = (K = ui.notifications) == null ? void 0 : K.warn) == null || ne.call(
        K,
        C(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (l.length === 0) {
      (se = (ie = ui.notifications) == null ? void 0 : ie.warn) == null || se.call(
        ie,
        C(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    const j = Hs.get(w);
    Nf({
      app: e,
      fieldset: w,
      createButton: T,
      creationSection: re,
      categoryList: Be,
      form: n,
      persistedLight: o,
      stateEntry: j,
      mode: "create",
      mapping: null,
      preloadConfig: U.base
    });
  }), ge.addEventListener("click", () => {
    var ne, ie, se, Ee;
    const j = ee.selectedMapping;
    if (!j || j === Ne) {
      (ie = (ne = ui.notifications) == null ? void 0 : ne.warn) == null || ie.call(
        ne,
        C(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    const K = ho(U, j);
    if (!K) {
      (Ee = (se = ui.notifications) == null ? void 0 : se.warn) == null || Ee.call(
        se,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    it(), bg(e, { fieldset: w, homeContainer: i }), Nf({
      app: e,
      fieldset: w,
      createButton: T,
      creationSection: re,
      categoryList: Be,
      form: n,
      persistedLight: o,
      stateEntry: ee,
      mode: "retarget",
      mapping: K,
      preloadConfig: K.config
    });
  }), z.addEventListener("click", async () => {
    var K, ne, ie, se, Ee, Le, Ot, $n, kt, Dn;
    const j = qw(Be);
    if (!j) {
      (ne = (K = ui.notifications) == null ? void 0 : K.warn) == null || ne.call(
        K,
        C(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    z.disabled = !0;
    try {
      const xe = qs(e, o);
      if (ee.editorMode === "retarget" && ee.editingMappingId) {
        const Pn = fu(U, j);
        let on = !1;
        if (Pn && Pn !== ee.editingMappingId && (on = await bw(), !on)) {
          z.disabled = !1;
          return;
        }
        U = await Fb(
          o ?? r,
          ee.editingMappingId,
          j,
          xe,
          { replaceExisting: on }
        ), P("LightCriteria | Mapping criteria retargeted", {
          mappingId: ee.editingMappingId,
          categories: j,
          replaced: on,
          configColor: ((ie = xe == null ? void 0 : xe.config) == null ? void 0 : ie.color) ?? null
        }), (Ee = (se = ui.notifications) == null ? void 0 : se.info) == null || Ee.call(
          se,
          C(
            "EIDOLON.LightCriteria.MappingCriteriaUpdated",
            "Updated mapping criteria for the selected mapping."
          )
        );
      } else
        U = await Ef(
          o ?? r,
          j,
          xe,
          {}
        ), P("LightCriteria | Mapping saved from editor", {
          categories: j,
          configColor: ((Le = xe == null ? void 0 : xe.config) == null ? void 0 : Le.color) ?? null
        }), ($n = (Ot = ui.notifications) == null ? void 0 : Ot.info) == null || $n.call(
          Ot,
          C(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U });
      const Fn = fu(U, j);
      Fn && (ee.selectedMapping = Fn), De(ee.selectedMapping), vs(w, re, T), it();
    } catch (xe) {
      console.error("eidolon-utilities | Failed to persist light criteria mapping", xe), (Dn = (kt = ui.notifications) == null ? void 0 : kt.error) == null || Dn.call(
        kt,
        C(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      z.disabled = !1;
    }
  }), ye.addEventListener("click", () => {
    const j = Hs.get(w);
    j != null && j.restoreConfig && js(e, n, j.restoreConfig), vs(w, re, T);
  }), pe.addEventListener("click", async () => {
    var ne, ie;
    const j = ee.selectedMapping;
    !j || j === Ne || !await vw() || (U = await Pb(o ?? r, j), ee.selectedMapping = "", Ei(L, U), Si({ switcher: k, emptyState: Ce, state: U }), De(ee.selectedMapping), it(), (ie = (ne = ui.notifications) == null ? void 0 : ne.info) == null || ie.call(
      ne,
      C("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    ));
  });
}
c(yw, "enhanceAmbientLightConfig");
function Nf({
  app: e,
  fieldset: t,
  createButton: n,
  creationSection: i,
  categoryList: r,
  form: o,
  persistedLight: s,
  stateEntry: a,
  mode: l,
  mapping: u,
  preloadConfig: d
}) {
  a && (a.restoreConfig = qs(e, s), a.editorMode = l, a.editingMappingId = l === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && js(e, o, d), l === "retarget" && (u != null && u.categories) ? Hw(r, u.categories) : Rw(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = l === "retarget" ? C(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const m = i.querySelector('button[data-action="save-mapping"]');
  m instanceof HTMLButtonElement && (m.textContent = l === "retarget" ? C("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), vd(t, i), requestAnimationFrame(() => {
    var h;
    (h = e.setPosition) == null || h.call(e, { height: "auto" });
  });
}
c(Nf, "openMappingEditor");
async function bw() {
  var n, i;
  const e = (i = (n = foundry == null ? void 0 : foundry.applications) == null ? void 0 : n.api) == null ? void 0 : i.DialogV2;
  if (typeof (e == null ? void 0 : e.confirm) == "function")
    return e.confirm({
      window: { title: C("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?") },
      content: `<p>${C(
        "EIDOLON.LightCriteria.ConflictBody",
        "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
      )}</p>`,
      rejectClose: !1
    });
  const t = globalThis.Dialog;
  return typeof (t == null ? void 0 : t.confirm) != "function" ? !1 : t.confirm({
    title: C("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    yes: /* @__PURE__ */ c(() => !0, "yes"),
    no: /* @__PURE__ */ c(() => !1, "no"),
    defaultYes: !1
  });
}
c(bw, "confirmCriteriaConflict");
async function vw() {
  var n, i;
  const e = (i = (n = foundry == null ? void 0 : foundry.applications) == null ? void 0 : n.api) == null ? void 0 : i.DialogV2;
  if (typeof (e == null ? void 0 : e.confirm) == "function")
    return e.confirm({
      window: { title: C("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?") },
      content: `<p>${C(
        "EIDOLON.LightCriteria.RemoveBody",
        "Remove the currently selected mapping? This cannot be undone."
      )}</p>`,
      rejectClose: !1
    });
  const t = globalThis.Dialog;
  return typeof (t == null ? void 0 : t.confirm) != "function" ? !1 : t.confirm({
    title: C("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    yes: /* @__PURE__ */ c(() => !0, "yes"),
    no: /* @__PURE__ */ c(() => !1, "no"),
    defaultYes: !1
  });
}
c(vw, "confirmRemoveMapping");
function ww(e, { fieldset: t, homeContainer: n }) {
  const i = Lw(e, n);
  if (!(i instanceof HTMLElement)) return;
  const r = i.querySelector(".window-header");
  if (!(r instanceof HTMLElement)) return;
  let o = r.querySelector('[data-eidolon-action="open-light-criteria-manager"]');
  if (!(o instanceof HTMLElement)) {
    o = Ew(r, {
      action: "open-light-criteria-manager",
      tooltip: C("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
      iconClass: "fa-solid fa-sliders"
    });
    const s = Sw(r);
    s ? s.before(o) : r.append(o);
  }
  o.onclick = (s) => {
    s.preventDefault(), s.stopPropagation(), bg(e, { fieldset: t, homeContainer: n });
  };
}
c(ww, "ensureManagerHeaderButton$1");
function Ew(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
c(Ew, "createHeaderActionControl$1");
function Sw(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
c(Sw, "findHeaderInsertAnchor$1");
function bg(e, { fieldset: t, homeContainer: n }) {
  var m, h, g;
  const i = bs.get(e);
  if (i != null && i.rendered) {
    (m = i.bringToTop) == null || m.call(i);
    return;
  }
  const r = /* @__PURE__ */ c((...y) => {
    var b;
    const w = Cw(y), v = (b = w == null ? void 0 : w.querySelector) == null ? void 0 : b.call(w, ".eidolon-light-criteria-manager-host");
    v instanceof HTMLElement && (Tw(t), t.hidden = !1, v.appendChild(t));
  }, "onRender"), o = /* @__PURE__ */ c(() => {
    t.remove(), t.hidden = !0, bs.delete(e), requestAnimationFrame(() => {
      var y;
      (y = e.setPosition) == null || y.call(e, { height: "auto" });
    });
  }, "onClose"), s = C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"), a = '<div class="eidolon-light-criteria-manager-host"></div>', l = C("EIDOLON.LightCriteria.Close", "Close"), u = (g = (h = foundry == null ? void 0 : foundry.applications) == null ? void 0 : h.api) == null ? void 0 : g.DialogV2;
  if (typeof (u == null ? void 0 : u.wait) == "function")
    try {
      let y = !1;
      const w = /* @__PURE__ */ c(() => {
        y || (y = !0, o());
      }, "closeOnce");
      bs.set(e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ c(() => {
        }, "bringToTop")
      }), u.wait({
        window: { title: s },
        content: a,
        buttons: [{ action: "close", label: l, default: !0 }],
        render: /* @__PURE__ */ c((...v) => r(...v), "render"),
        close: w,
        rejectClose: !1
      }).catch((v) => {
        console.warn("eidolon-utilities | DialogV2 manager failed, falling back to Dialog", v), w();
      });
      return;
    } catch (y) {
      console.warn("eidolon-utilities | DialogV2 manager failed, falling back to Dialog", y), o();
    }
  const d = globalThis.Dialog;
  if (typeof d != "function") return;
  const f = new d(
    {
      title: s,
      content: a,
      buttons: {
        close: {
          label: l
        }
      },
      render: /* @__PURE__ */ c((...y) => r(...y), "render"),
      close: o
    },
    {
      width: 640,
      resizable: !0
    }
  );
  bs.set(e, f), f.render(!0);
}
c(bg, "openManagerDialog$1");
function Cw(e) {
  for (const t of e) {
    const n = Me(t);
    if (n) return n;
    const i = Me(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
c(Cw, "findDialogRoot$1");
function Tw(e) {
  if (!(e instanceof HTMLElement) || e.dataset.managerLayout === "true") return;
  e.dataset.managerLayout = "true", e.classList.add("is-manager");
  const t = e.querySelector("legend"), n = e.querySelector("p.notes:not(.eidolon-light-criteria__status)"), i = e.querySelector(".eidolon-light-criteria__controls"), r = e.querySelector(".eidolon-light-criteria__status"), o = e.querySelector(".eidolon-light-criteria__creation"), s = Array.from(e.querySelectorAll(".eidolon-light-criteria__warning")), a = document.createElement("div");
  a.classList.add("eidolon-light-criteria-manager");
  const l = document.createElement("section");
  l.classList.add("eidolon-light-criteria-manager__section", "is-top"), a.appendChild(l);
  const u = document.createElement("section");
  u.classList.add("eidolon-light-criteria-manager__section", "is-bottom"), a.appendChild(u);
  const d = document.createElement("div");
  if (d.classList.add("eidolon-light-criteria-manager__header"), d.textContent = C("EIDOLON.LightCriteria.ManagerHeader", "Base State"), l.appendChild(d), r && l.appendChild(r), i && l.appendChild(i), s.length) {
    const m = document.createElement("div");
    m.classList.add("eidolon-light-criteria-manager__warnings");
    for (const h of s) m.appendChild(h);
    l.appendChild(m);
  }
  const f = document.createElement("div");
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = C("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(a), vd(e, o);
}
c(Tw, "applyManagerLayout");
function Lw(e, t) {
  var i;
  const n = Me(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
c(Lw, "resolveApplicationRoot$1");
function vs(e, t, n) {
  const i = Hs.get(e);
  i && (i.restoreConfig = null, i.editorMode = "create", i.editingMappingId = null), t.hidden = !0, n.setAttribute("aria-expanded", "false");
  const r = t.querySelector("p.notes");
  r instanceof HTMLElement && (r.textContent = C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const o = t.querySelector('button[data-action="save-mapping"]');
  o instanceof HTMLButtonElement && (o.textContent = C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), vd(e, t), requestAnimationFrame(() => {
    var s, a;
    (a = (s = i == null ? void 0 : i.app) == null ? void 0 : s.setPosition) == null || a.call(s, { height: "auto" });
  });
}
c(vs, "hideCreationSection");
function Ei(e, t) {
  if (!e) return;
  const n = !!(t != null && t.base), i = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, r = [];
  r.push(
    n ? C(
      "EIDOLON.LightCriteria.StatusBaseSaved",
      "Base lighting saved."
    ) : C(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    )
  ), r.push(
    C(
      "EIDOLON.LightCriteria.StatusMappingCount",
      "Mappings: {count}"
    ).replace("{count}", String(i))
  ), e.textContent = r.join(" ");
}
c(Ei, "updateStatusLine");
function Zr(e, { state: t, hasCategories: n }) {
  if (!e) return;
  const i = !!(t != null && t.base), r = i && n;
  e.disabled = !r, e.title = r ? "" : i ? C(
    "EIDOLON.LightCriteria.CreateDisabledNoCategories",
    "Add scene criteria with values before creating mappings."
  ) : C(
    "EIDOLON.LightCriteria.CreateDisabledNoBase",
    "Save a base lighting state before creating criteria mappings."
  );
}
c(Zr, "updateCreateButtonState");
function qs(e, t) {
  var l, u, d;
  const n = t ?? wg(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = Ji(((l = n.toObject) == null ? void 0 : l.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? bh(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (r.querySelectorAll("color-picker[name]").forEach((f) => {
    var v, b;
    const m = f.getAttribute("name");
    if (!m) return;
    const h = typeof f.value == "string" ? f.value : "", g = ((v = f.ui) == null ? void 0 : v.input) ?? ((b = f.querySelector) == null ? void 0 : b.call(f, 'input[type="color"]')), y = (g == null ? void 0 : g.value) ?? "", w = h || y;
    typeof w != "string" || !w || (foundry.utils.setProperty(s, m, w), P("LightCriteria | Captured color-picker value", {
      path: m,
      pickerValue: h,
      swatchValue: y,
      chosenValue: w
    }));
  }), r.querySelectorAll("range-picker[name]").forEach((f) => {
    var T, L;
    const m = f.getAttribute("name");
    if (!m) return;
    const h = f.value !== void 0 && f.value !== null ? String(f.value) : "", g = (T = f.querySelector) == null ? void 0 : T.call(f, 'input[type="range"]'), y = (L = f.querySelector) == null ? void 0 : L.call(f, 'input[type="number"]'), w = g instanceof HTMLInputElement ? g.value : "", v = y instanceof HTMLInputElement ? y.value : "", b = h || v || w;
    if (typeof b != "string" || !b.length) return;
    const E = Number(b), S = Number.isFinite(E) ? E : b;
    foundry.utils.setProperty(s, m, S), P("LightCriteria | Captured range-picker value", {
      path: m,
      elementValue: h,
      numberValue: v,
      rangeValue: w,
      chosenValue: S
    });
  }), r.querySelectorAll("input[name], select[name], textarea[name]").forEach((f) => {
    const m = f.parentElement;
    if ((m == null ? void 0 : m.tagName) === "COLOR-PICKER" || (m == null ? void 0 : m.tagName) === "RANGE-PICKER") return;
    const h = f.getAttribute("name");
    if (h)
      if (f instanceof HTMLInputElement)
        if (f.type === "checkbox")
          foundry.utils.setProperty(s, h, f.checked);
        else if (f.type === "number" || f.type === "range") {
          const g = Number(f.value);
          Number.isFinite(g) && foundry.utils.setProperty(s, h, g);
        } else
          foundry.utils.setProperty(s, h, f.value);
      else (f instanceof HTMLSelectElement || f instanceof HTMLTextAreaElement) && foundry.utils.setProperty(s, h, f.value);
  }));
  const a = Ji(s);
  return P("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = a == null ? void 0 : a.config) != null && u.color),
    color: ((d = a == null ? void 0 : a.config) == null ? void 0 : d.color) ?? null
  }), a;
}
c(qs, "captureAmbientLightFormConfig");
async function $f(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (P("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
c($f, "applyFormlessProperties");
function js(e, t, n) {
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
      for (const a of s)
        a instanceof HTMLElement && a.tagName === "COLOR-PICKER" ? Ow(a, o) : a instanceof HTMLElement && a.tagName === "RANGE-PICKER" ? kw(a, o) : a instanceof HTMLInputElement ? Iw(a, o) : a instanceof HTMLSelectElement ? Aw(a, o) : a instanceof HTMLTextAreaElement && Mw(a, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
c(js, "applyConfigToForm");
function Iw(e, t, n) {
  const i = e.type;
  if (i === "checkbox") {
    const s = !!t;
    e.checked !== s && (e.checked = s, tn(e));
    return;
  }
  if (i === "radio") {
    const s = t == null ? "" : String(t), a = e.value === s;
    e.checked !== a && (e.checked = a, a && tn(e));
    return;
  }
  const r = t == null ? "" : String(t);
  let o = !1;
  e.value !== r && (e.value = r, o = !0), o && tn(e);
}
c(Iw, "applyValueToInput");
function Ow(e, t, n) {
  var a, l, u, d, f, m;
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, e.setAttribute("value", i), (a = e.ui) != null && a.setValue && e.ui.setValue(i), r = !0);
  const o = ((l = e.ui) == null ? void 0 : l.input) ?? ((u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="color"]'));
  o instanceof HTMLInputElement && o.value !== i && (o.value = i, tn(o));
  const s = ((d = e.ui) == null ? void 0 : d.text) ?? ((f = e.querySelector) == null ? void 0 : f.call(e, 'input[type="text"]'));
  s instanceof HTMLInputElement && s.value !== i && (s.value = i, tn(s)), (m = e.ui) != null && m.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), P("LightCriteria | Color picker applied", {
    value: i,
    pickerValue: e.value ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null,
    textValue: (s == null ? void 0 : s.value) ?? null
  }), r && tn(e);
}
c(Ow, "applyValueToColorPicker");
function kw(e, t, n) {
  var u, d;
  const i = t == null ? "" : String(t), r = Number(i), o = Number.isFinite(r) ? r : i;
  let s = !1;
  e.value !== void 0 && e.value !== o && (e.value = o, s = !0), e.getAttribute("value") !== i && (e.setAttribute("value", i), s = !0);
  const a = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="range"]');
  a instanceof HTMLInputElement && a.value !== i && (a.value = i, tn(a));
  const l = (d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="number"]');
  if (l instanceof HTMLInputElement && l.value !== i && (l.value = i, tn(l)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (f) {
      console.error("eidolon-utilities | range-picker commit failed", f);
    }
  P("LightCriteria | Range picker applied", {
    value: i,
    resolvedValue: o,
    rangeValue: (a == null ? void 0 : a.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), s && tn(e);
}
c(kw, "applyValueToRangePicker");
function Aw(e, t, n) {
  const i = t == null ? "" : String(t);
  e.value !== i && (e.value = i, tn(e));
}
c(Aw, "applyValueToSelect");
function Mw(e, t, n) {
  const i = t == null ? "" : String(t);
  e.value !== i && (e.value = i, tn(e));
}
c(Mw, "applyValueToTextarea");
function tn(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
c(tn, "triggerInputChange");
function Xl({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  const a = (e == null ? void 0 : e.value) ?? "", l = !!(s != null && s.base), u = a && a !== Ne ? !!ho(s, a) : !1;
  if (t instanceof HTMLButtonElement && (a ? a === Ne ? t.disabled = !l : t.disabled = !u : t.disabled = !0), n instanceof HTMLButtonElement && (a ? a === Ne ? n.disabled = !1 : n.disabled = !u : n.disabled = !0), i instanceof HTMLButtonElement && (i.disabled = !a || a === Ne || !u), r instanceof HTMLButtonElement && (r.disabled = !a || a === Ne || !u), o instanceof HTMLElement) {
    const d = n instanceof HTMLButtonElement && !n.disabled || i instanceof HTMLButtonElement && !i.disabled || r instanceof HTMLButtonElement && !r.disabled;
    o.classList.toggle("is-disabled", !d), !d && "open" in o && (o.open = !1);
  }
}
c(Xl, "syncMappingSwitcherState$1");
function _w(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n) continue;
    const i = typeof n.id == "string" ? n.id : null;
    if (!i) continue;
    const r = typeof n.name == "string" && n.name.trim() ? n.name.trim() : C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category");
    t.has(i) || t.set(i, r);
  }
  return t;
}
c(_w, "buildCategoryNameLookup$1");
function xw(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
c(xw, "readMappingFilterSelections");
function Nw(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
c(Nw, "resetMappingFilterSelections");
function $w(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && vg(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [a, l] of r)
      if ((s == null ? void 0 : s[a]) !== l) return !1;
    return !0;
  }) : i.slice();
}
c($w, "filterMappingsByCriteria");
function vg(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
c(vg, "isStaleMappingForScene");
function Dw(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  if (!(e instanceof HTMLElement)) return;
  if (!i) {
    e.textContent = C(
      "EIDOLON.LightCriteria.FilterSummaryAll",
      "All ({count})"
    ).replace("{count}", String(t));
    return;
  }
  const o = C(
    "EIDOLON.LightCriteria.FilterSummaryActive",
    "{active} filters · {visible}/{total}"
  ).replace("{active}", String(r)).replace("{visible}", String(n)).replace("{total}", String(t));
  e.textContent = o;
}
c(Dw, "updateMappingFilterMeta");
function Fw(e, t, n, i, r = {}) {
  if (!(e instanceof HTMLSelectElement)) return;
  const o = typeof i == "string" ? i : "", s = !!(t != null && t.base), a = Array.isArray(r == null ? void 0 : r.categoryOrder) ? r.categoryOrder : [], l = Array.isArray(r == null ? void 0 : r.mappings) ? r.mappings.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], u = e.value;
  e.innerHTML = "";
  const d = document.createElement("option");
  d.value = "", d.textContent = C(
    "EIDOLON.LightCriteria.SelectPlaceholder",
    "Select a mapping"
  ), d.disabled = s, e.appendChild(d);
  const f = document.createElement("option");
  f.value = Ne, f.textContent = C(
    "EIDOLON.LightCriteria.BaseOption",
    "Base Lighting"
  ), f.disabled = !s, e.appendChild(f), l.slice().sort((y, w) => {
    var E;
    const v = Er(y, n, a), b = Er(w, n, a);
    return v.localeCompare(b, ((E = game.i18n) == null ? void 0 : E.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((y) => {
    if (!(y != null && y.id)) return;
    const w = document.createElement("option");
    w.value = y.id;
    const v = Er(y, n, a);
    vg(y, n) ? (w.textContent = `⚠ ${v}`, w.style.fontStyle = "italic", w.dataset.stale = "true") : w.textContent = v, e.appendChild(w);
  });
  const m = new Set(
    Array.from(e.options).filter((y) => !y.disabled).map((y) => y.value)
  ), h = s && u === "" ? "" : u, g = o || (m.has(h) ? h : "");
  g && m.has(g) ? e.value = g : s ? e.value = Ne : e.value = "";
}
c(Fw, "populateMappingSelector$1");
function Er(e, t, n = []) {
  if (!e || typeof e != "object")
    return C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping");
  if (typeof e.label == "string" && e.label.trim())
    return e.label.trim();
  const i = e.categories ?? {}, r = [], o = /* @__PURE__ */ new Set();
  for (const a of n)
    !a || o.has(a) || (r.push(a), o.add(a));
  for (const a of Object.keys(i).sort((l, u) => l.localeCompare(u)))
    o.has(a) || (r.push(a), o.add(a));
  const s = r.map((a) => {
    const l = i == null ? void 0 : i[a];
    if (typeof l != "string" || !l.trim()) return null;
    const u = l.trim();
    return `${t.get(a) ?? C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")}=${u}`;
  }).filter(Boolean);
  return s.length === 0 ? C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping") : s.join(" | ");
}
c(Er, "formatMappingOptionLabel$1");
function fu(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = Br(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
c(fu, "findMappingIdByCategories$1");
function ho(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
c(ho, "getMappingById$1");
function Pw(e) {
  if (!e || typeof e != "object") return "";
  const t = e.current;
  if (t != null && t.mappingId) {
    if (t.mappingId === Ne)
      return e != null && e.base ? Ne : "";
    if (Array.isArray(e.mappings) && e.mappings.some((n) => n.id === t.mappingId))
      return t.mappingId;
  }
  if (t != null && t.categories) {
    const n = fu(e, t.categories);
    if (n) return n;
  }
  return "";
}
c(Pw, "resolveInitialMappingSelection$1");
function Df(e, t = {}) {
  var s, a, l, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((s = n == null ? void 0 : n.ui) == null ? void 0 : s.text) ?? ((a = n == null ? void 0 : n.querySelector) == null ? void 0 : a.call(n, 'input[type="text"]')), o = ((l = n == null ? void 0 : n.ui) == null ? void 0 : l.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  P("LightCriteria | Color state after apply", {
    ...t,
    textValue: (r == null ? void 0 : r.value) ?? null,
    pickerValue: i,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
c(Df, "logAppliedColorState");
function Rw(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
c(Rw, "resetCategorySelections$1");
function Hw(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
c(Hw, "setCategorySelections$1");
function qw(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
c(qw, "readCategorySelections$1");
async function Jl(e, t, n) {
  if (!e) return null;
  try {
    if (!n)
      return await mo(e, {});
    if (n === Ne)
      return await mo(e, {
        mappingId: Ne,
        categories: null,
        updatedAt: Date.now()
      });
    const i = ho(t, n);
    return i ? await mo(e, {
      mappingId: i.id,
      categories: i.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (i) {
    return console.warn("eidolon-utilities | Failed to persist mapping selection", i), null;
  }
}
c(Jl, "persistCurrentSelection$1");
function vd(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
c(vd, "updateManagerSectionVisibility");
function Si({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
c(Si, "updateActiveMappingVisibility$1");
function wg(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
c(wg, "getAmbientLightDocument");
function jw(e) {
  if (!(e != null && e.isEmbedded)) return null;
  const t = e.parent ?? null;
  if (!t) return e;
  if (typeof t.getEmbeddedDocument == "function") {
    const i = t.getEmbeddedDocument(e.documentName, e.id);
    if (i) return i;
  }
  const n = t.lights;
  if (n != null && n.get) {
    const i = n.get(e.id);
    if (i) return i;
  }
  return e;
}
c(jw, "getPersistedAmbientLightDocument");
function Bw() {
  gw();
}
c(Bw, "registerLightCriteriaHooks");
Bw();
const Eg = "eidolon-wall-criteria", Sg = "eidolon-wall-criteria-main-switcher", Je = "__eidolon_default__", ws = /* @__PURE__ */ new WeakMap();
function Uw() {
  Hooks.on("renderWallConfig", Ww);
}
c(Uw, "registerWallCriteriaControls");
function Ww(e, t) {
  const n = Me(t);
  if (n && (n.querySelectorAll(`.${Eg}, .${Sg}`).forEach((i) => i.remove()), !!os()))
    try {
      Vw(e, n);
    } catch (i) {
      console.error("eidolon-utilities | Failed to enhance WallConfig UI", i);
    }
}
c(Ww, "handleWallConfigRender");
function Vw(e, t) {
  var re, Te, Be, Ze;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((re = t == null ? void 0 : t.closest) == null ? void 0 : re.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = eE(e);
  if (!i) return;
  const o = tE(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, a = s ? Ch(s) : [], l = a.filter(
    (z) => Array.isArray(z == null ? void 0 : z.values) && z.values.length > 0
  ), u = rE(a), d = a.map((z) => typeof (z == null ? void 0 : z.id) == "string" ? z.id : null).filter(Boolean), f = s ? gt(s) : [];
  let m = Yh(o);
  const h = Ub(m, f);
  JSON.stringify(h) !== JSON.stringify(m) && (m = h, Kh(o, h).catch((z) => {
    console.warn("eidolon-utilities | Failed to persist migrated wall criteria keys", z);
  }));
  const g = document.createElement("fieldset");
  g.className = `eidolon-light-criteria ${Eg}`;
  const y = document.createElement("legend");
  y.textContent = C("EIDOLON.WallCriteria.Legend", "Scene Criteria Walls"), g.appendChild(y);
  const w = document.createElement("p");
  w.classList.add("notes"), w.textContent = C(
    "EIDOLON.WallCriteria.Description",
    "Capture a base wall state, then map criteria values to wall restrictions and door states."
  ), g.appendChild(w);
  const v = document.createElement("div");
  v.classList.add("eidolon-light-criteria__controls");
  const b = document.createElement("button");
  b.type = "button", b.classList.add("eidolon-light-criteria__button"), b.textContent = C("EIDOLON.WallCriteria.SetBase", "Set Base"), v.appendChild(b);
  const E = document.createElement("button");
  E.type = "button", E.classList.add("eidolon-light-criteria__button"), E.textContent = C("EIDOLON.WallCriteria.CreateMapping", "Add Criteria Mapping"), v.appendChild(E), g.appendChild(v);
  const S = document.createElement("p");
  S.classList.add("notes", "eidolon-light-criteria__status"), g.appendChild(S);
  const T = document.createElement("div");
  T.className = `eidolon-light-criteria-main-switcher ${Sg}`;
  const L = document.createElement("div");
  L.classList.add("eidolon-light-criteria__switcher"), T.appendChild(L);
  const k = document.createElement("label");
  k.classList.add("eidolon-light-criteria__switcher-label");
  const _ = `${(e == null ? void 0 : e.id) ?? (o == null ? void 0 : o.id) ?? "eidolon-wall"}-mapping-select`;
  k.htmlFor = _, k.textContent = C("EIDOLON.WallCriteria.SelectLabel", "Criteria Mapping"), L.appendChild(k);
  const D = document.createElement("div");
  D.classList.add("eidolon-light-criteria__switcher-controls"), L.appendChild(D);
  const x = document.createElement("select");
  x.id = _, x.classList.add("eidolon-light-criteria__select"), D.appendChild(x);
  const $ = document.createElement("button");
  $.type = "button", $.classList.add("eidolon-light-criteria__button", "secondary"), $.textContent = C("EIDOLON.WallCriteria.Apply", "Apply"), D.appendChild($);
  const M = document.createElement("details");
  M.classList.add("eidolon-light-criteria__menu"), D.appendChild(M);
  const R = document.createElement("summary");
  R.classList.add("eidolon-light-criteria__menu-toggle"), R.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>', R.setAttribute("aria-label", C("EIDOLON.WallCriteria.MoreActions", "More actions")), M.appendChild(R);
  const F = document.createElement("div");
  F.classList.add("eidolon-light-criteria__menu-list"), M.appendChild(F);
  const q = document.createElement("button");
  q.type = "button", q.classList.add("eidolon-light-criteria__menu-item"), q.textContent = C(
    "EIDOLON.WallCriteria.UpdateSelected",
    "Save current config to selected"
  ), F.appendChild(q);
  const H = document.createElement("button");
  H.type = "button", H.classList.add("eidolon-light-criteria__menu-item"), H.textContent = C(
    "EIDOLON.WallCriteria.EditSelectedCriteria",
    "Edit selected mapping criteria"
  ), F.appendChild(H);
  const B = document.createElement("button");
  B.type = "button", B.classList.add("eidolon-light-criteria__menu-item", "danger"), B.textContent = C("EIDOLON.WallCriteria.RemoveSelected", "Delete selected mapping"), F.appendChild(B);
  const G = document.createElement("p");
  G.classList.add("notes", "eidolon-light-criteria-main-switcher__empty"), G.textContent = C(
    "EIDOLON.WallCriteria.ActiveRequiresBase",
    "Set Base Wall State to enable mapping selection and actions."
  ), T.appendChild(G);
  const X = document.createElement("div");
  X.classList.add("eidolon-light-criteria__creation"), X.hidden = !0;
  const W = document.createElement("p");
  W.classList.add("notes"), W.textContent = C(
    "EIDOLON.WallCriteria.CreateDescription",
    "Assign scene criteria values to map the current wall configuration."
  ), X.appendChild(W);
  const V = document.createElement("div");
  V.classList.add("eidolon-light-criteria__category-list"), X.appendChild(V);
  for (const z of l) {
    const ye = document.createElement("label");
    ye.classList.add("eidolon-light-criteria__category");
    const U = document.createElement("span");
    U.classList.add("eidolon-light-criteria__category-name"), U.textContent = (Be = (Te = z.name) == null ? void 0 : Te.trim) != null && Be.call(Te) ? z.name.trim() : C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category"), ye.appendChild(U);
    const Ue = document.createElement("select");
    Ue.dataset.categoryId = z.id, Ue.classList.add("eidolon-light-criteria__category-select");
    const ee = document.createElement("option");
    ee.value = "", ee.textContent = C("EIDOLON.WallCriteria.IgnoreCategory", "Ignore"), Ue.appendChild(ee);
    for (const it of z.values) {
      const De = document.createElement("option");
      De.value = it, De.textContent = it, Ue.appendChild(De);
    }
    ye.appendChild(Ue), V.appendChild(ye);
  }
  const de = document.createElement("div");
  de.classList.add("eidolon-light-criteria__creation-actions"), X.appendChild(de);
  const _e = document.createElement("button");
  _e.type = "button", _e.classList.add("eidolon-light-criteria__button", "primary"), _e.textContent = C("EIDOLON.WallCriteria.SaveMapping", "Save Mapping"), de.appendChild(_e);
  const ae = document.createElement("button");
  if (ae.type = "button", ae.classList.add("eidolon-light-criteria__button", "secondary"), ae.textContent = C("EIDOLON.WallCriteria.Cancel", "Cancel"), de.appendChild(ae), a.length === 0) {
    const z = document.createElement("p");
    z.classList.add("notification", "warning", "eidolon-light-criteria__warning"), z.textContent = C(
      "EIDOLON.WallCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven wall states."
    ), g.appendChild(z);
  } else if (l.length === 0) {
    const z = document.createElement("p");
    z.classList.add("notification", "warning", "eidolon-light-criteria__warning"), z.textContent = C(
      "EIDOLON.WallCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    ), g.appendChild(z);
  }
  g.appendChild(X);
  const ge = nE(t);
  if (!ge) return;
  ge.appendChild(T), g.hidden = !0, Gw(e, { fieldset: g, homeContainer: ge });
  let pe = null, fe = Pf(m);
  const Ce = /* @__PURE__ */ c(({ preserveCreation: z = !1 } = {}) => {
    iE(x, m, u, fe, { categoryOrder: d }), fe = x.value, Jw(S, m), lE({ switcher: L, emptyState: G, state: m }), Ff({
      mappingSelect: x,
      applyButton: $,
      updateButton: q,
      editCriteriaButton: H,
      removeButton: B,
      actionsMenu: M,
      state: m
    }), !z && !X.hidden && (X.hidden = !0, pe = null, Es(V));
  }, "refresh");
  b.addEventListener("click", async () => {
    const z = Ql(n, o);
    m = await Tf(o, z), fe = Je, Ce();
  }), E.addEventListener("click", () => {
    pe = null, Es(V), X.hidden = !1;
  }), ae.addEventListener("click", () => {
    X.hidden = !0, pe = null, Es(V);
  }), _e.addEventListener("click", async () => {
    var z, ye;
    try {
      const U = oE(V), Ue = Ql(n, o);
      m = pe ? await qb(o, pe, U, Ue) : await Lf(o, U, Ue), fe = pe || (Lg(m, U) ?? ""), X.hidden = !0, pe = null, Es(V), Ce();
    } catch (U) {
      (ye = (z = ui.notifications) == null ? void 0 : z.error) == null || ye.call(z, (U == null ? void 0 : U.message) ?? "Unable to save wall criteria mapping.");
    }
  }), x.addEventListener("change", () => {
    fe = x.value, Ff({
      mappingSelect: x,
      applyButton: $,
      updateButton: q,
      editCriteriaButton: H,
      removeButton: B,
      actionsMenu: M,
      state: m
    });
  }), $.addEventListener("click", async () => {
    var ye;
    if (!fe) return;
    const z = fe === Je ? m.base : ((ye = go(m, fe)) == null ? void 0 : ye.config) ?? null;
    z && (Qw(n, z), await aE(o, m, fe));
  }), q.addEventListener("click", async () => {
    var z, ye;
    try {
      const U = Ql(n, o);
      if (fe === Je)
        m = await Tf(o, U);
      else if (fe) {
        const Ue = go(m, fe);
        if (!Ue) return;
        m = await Lf(o, Ue.categories, U, { label: Ue.label ?? null });
      }
      Ce();
    } catch (U) {
      (ye = (z = ui.notifications) == null ? void 0 : z.error) == null || ye.call(z, (U == null ? void 0 : U.message) ?? "Unable to update wall criteria state.");
    }
  }), H.addEventListener("click", () => {
    if (!fe || fe === Je) return;
    const z = go(m, fe);
    z && (Cg(e, { fieldset: g, homeContainer: ge }), pe = z.id, X.hidden = !1, sE(V, z.categories));
  }), B.addEventListener("click", async () => {
    !fe || fe === Je || (m = await jb(o, fe), fe = Pf(m), Ce());
  }), Ce(), (Ze = e.setPosition) == null || Ze.call(e, { height: "auto" });
}
c(Vw, "enhanceWallConfig");
function Gw(e, { fieldset: t, homeContainer: n }) {
  const i = Xw(e, n);
  if (!(i instanceof HTMLElement)) return;
  const r = i.querySelector(".window-header");
  if (!(r instanceof HTMLElement)) return;
  let o = r.querySelector('[data-eidolon-action="open-wall-criteria-manager"]');
  if (!(o instanceof HTMLElement)) {
    o = zw(r, {
      action: "open-wall-criteria-manager",
      tooltip: C("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
      iconClass: "fa-solid fa-sliders"
    });
    const s = Yw(r);
    s ? s.before(o) : r.append(o);
  }
  o.onclick = (s) => {
    s.preventDefault(), s.stopPropagation(), Cg(e, { fieldset: t, homeContainer: n });
  };
}
c(Gw, "ensureManagerHeaderButton");
function zw(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
c(zw, "createHeaderActionControl");
function Yw(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
c(Yw, "findHeaderInsertAnchor");
function Cg(e, { fieldset: t, homeContainer: n }) {
  var m, h, g;
  const i = ws.get(e);
  if (i != null && i.rendered) {
    (m = i.bringToTop) == null || m.call(i);
    return;
  }
  const r = /* @__PURE__ */ c((...y) => {
    var b;
    const w = Kw(y), v = (b = w == null ? void 0 : w.querySelector) == null ? void 0 : b.call(w, ".eidolon-light-criteria-manager-host");
    v instanceof HTMLElement && (t.hidden = !1, v.appendChild(t));
  }, "onRender"), o = /* @__PURE__ */ c(() => {
    t.remove(), t.hidden = !0, ws.delete(e), requestAnimationFrame(() => {
      var y;
      (y = e.setPosition) == null || y.call(e, { height: "auto" });
    });
  }, "onClose"), s = C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"), a = '<div class="eidolon-light-criteria-manager-host"></div>', l = C("EIDOLON.WallCriteria.Close", "Close"), u = (g = (h = foundry == null ? void 0 : foundry.applications) == null ? void 0 : h.api) == null ? void 0 : g.DialogV2;
  if (typeof (u == null ? void 0 : u.wait) == "function")
    try {
      let y = !1;
      const w = /* @__PURE__ */ c(() => {
        y || (y = !0, o());
      }, "closeOnce");
      ws.set(e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ c(() => {
        }, "bringToTop")
      }), u.wait({
        window: { title: s },
        content: a,
        buttons: [{ action: "close", label: l, default: !0 }],
        render: /* @__PURE__ */ c((...v) => r(...v), "render"),
        close: w,
        rejectClose: !1
      }).catch((v) => {
        console.warn("eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog", v), w();
      });
      return;
    } catch (y) {
      console.warn("eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog", y), o();
    }
  const d = globalThis.Dialog;
  if (typeof d != "function") return;
  const f = new d(
    {
      title: s,
      content: a,
      buttons: {
        close: {
          label: l
        }
      },
      render: /* @__PURE__ */ c((...y) => r(...y), "render"),
      close: o
    },
    {
      width: 640,
      resizable: !0
    }
  );
  ws.set(e, f), f.render(!0);
}
c(Cg, "openManagerDialog");
function Kw(e) {
  for (const t of e) {
    const n = Me(t);
    if (n) return n;
    const i = Me(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
c(Kw, "findDialogRoot");
function Xw(e, t) {
  var i;
  const n = Me(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
c(Xw, "resolveApplicationRoot");
function Jw(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = t != null && t.base ? C("EIDOLON.WallCriteria.BaseReady", "Base state captured") : C("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"), i = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0;
  e.textContent = `${n}. ${i} ${i === 1 ? "mapping" : "mappings"}.`;
}
c(Jw, "updateStatus");
function Ql(e, t) {
  var r;
  const n = bh(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return Ur({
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
c(Ql, "captureWallFormConfig");
function Qw(e, t) {
  const n = Tg(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && Zw(o, r);
  }
}
c(Qw, "applyWallConfigToForm");
function Zw(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
c(Zw, "applyValueToControl");
function Tg(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? Tg(r, o, n) : n[o] = r;
  }
  return n;
}
c(Tg, "flattenObject");
function eE(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
c(eE, "getWallDocument");
function tE(e) {
  if (!(e != null && e.isEmbedded)) return null;
  const t = e.parent ?? null;
  if (!t) return e;
  if (typeof t.getEmbeddedDocument == "function") {
    const i = t.getEmbeddedDocument(e.documentName, e.id);
    if (i) return i;
  }
  const n = t.walls;
  if (n != null && n.get) {
    const i = n.get(e.id);
    if (i) return i;
  }
  return e;
}
c(tE, "getPersistedWallDocument");
function nE(e) {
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
c(nE, "findMountPoint$1");
function Ff({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  const a = (e == null ? void 0 : e.value) ?? "", l = !!(s != null && s.base), u = a && a !== Je ? !!go(s, a) : !1;
  if (t instanceof HTMLButtonElement && (t.disabled = !a || (a === Je ? !l : !u)), n instanceof HTMLButtonElement && (a ? a === Je ? n.disabled = !l : n.disabled = !u : n.disabled = !0), i instanceof HTMLButtonElement && (i.disabled = !a || a === Je || !u), r instanceof HTMLButtonElement && (r.disabled = !a || a === Je || !u), o instanceof HTMLElement) {
    const d = n instanceof HTMLButtonElement && !n.disabled || i instanceof HTMLButtonElement && !i.disabled || r instanceof HTMLButtonElement && !r.disabled;
    o.classList.toggle("is-disabled", !d), !d && "open" in o && (o.open = !1);
  }
}
c(Ff, "syncMappingSwitcherState");
function iE(e, t, n, i, r = {}) {
  if (!(e instanceof HTMLSelectElement)) return;
  const o = typeof i == "string" ? i : "", s = !!(t != null && t.base), a = Array.isArray(r == null ? void 0 : r.categoryOrder) ? r.categoryOrder : [], l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [];
  e.innerHTML = "";
  const u = document.createElement("option");
  u.value = "", u.textContent = C("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"), u.disabled = s, e.appendChild(u);
  const d = document.createElement("option");
  d.value = Je, d.textContent = C("EIDOLON.WallCriteria.BaseOption", "Base Wall State"), d.disabled = !s, e.appendChild(d), l.slice().sort((m, h) => {
    var g;
    return Zl(m, n, a).localeCompare(
      Zl(h, n, a),
      ((g = game.i18n) == null ? void 0 : g.lang) ?? void 0,
      { sensitivity: "base" }
    );
  }).forEach((m) => {
    if (!(m != null && m.id)) return;
    const h = document.createElement("option");
    h.value = m.id, h.textContent = Zl(m, n, a), e.appendChild(h);
  });
  const f = new Set(Array.from(e.options).filter((m) => !m.disabled).map((m) => m.value));
  o && f.has(o) ? e.value = o : s ? e.value = Je : e.value = "";
}
c(iE, "populateMappingSelector");
function Zl(e, t, n = []) {
  if (!e || typeof e != "object")
    return C("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping");
  if (typeof e.label == "string" && e.label.trim())
    return e.label.trim();
  const i = e.categories ?? {}, r = [], o = /* @__PURE__ */ new Set();
  for (const a of n)
    !a || o.has(a) || (r.push(a), o.add(a));
  for (const a of Object.keys(i).sort((l, u) => l.localeCompare(u)))
    o.has(a) || (r.push(a), o.add(a));
  const s = r.map((a) => {
    const l = i == null ? void 0 : i[a];
    return typeof l != "string" || !l.trim() ? null : `${t.get(a) ?? C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")}=${l.trim()}`;
  }).filter(Boolean);
  return s.length > 0 ? s.join(" | ") : C("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping");
}
c(Zl, "formatMappingOptionLabel");
function rE(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n) continue;
    const i = typeof n.id == "string" ? n.id : null;
    if (!i) continue;
    const r = typeof n.name == "string" && n.name.trim() ? n.name.trim() : C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category");
    t.has(i) || t.set(i, r);
  }
  return t;
}
c(rE, "buildCategoryNameLookup");
function oE(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
c(oE, "readCategorySelections");
function Es(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
c(Es, "resetCategorySelections");
function sE(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    r && (i.value = typeof n[r] == "string" ? n[r] : "");
  });
}
c(sE, "setCategorySelections");
function Lg(e, t) {
  var i;
  if (!e || !Array.isArray(e.mappings)) return null;
  const n = Wr(t);
  return n ? ((i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n)) == null ? void 0 : i.id) ?? null : null;
}
c(Lg, "findMappingIdByCategories");
function go(e, t) {
  return !t || !e || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
c(go, "getMappingById");
function Pf(e) {
  if (!e || typeof e != "object") return "";
  const t = e.current;
  if (t != null && t.mappingId) {
    if (t.mappingId === Je)
      return e != null && e.base ? Je : "";
    if (Array.isArray(e.mappings) && e.mappings.some((n) => n.id === t.mappingId))
      return t.mappingId;
  }
  if (t != null && t.categories) {
    const n = Lg(e, t.categories);
    if (n) return n;
  }
  return "";
}
c(Pf, "resolveInitialMappingSelection");
async function aE(e, t, n) {
  if (!e) return null;
  try {
    if (!n)
      return await Yl(e, {});
    if (n === Je)
      return await Yl(e, {
        mappingId: Je,
        categories: null,
        updatedAt: Date.now()
      });
    const i = go(t, n);
    return i ? await Yl(e, {
      mappingId: i.id,
      categories: i.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (i) {
    return console.warn("eidolon-utilities | Failed to persist wall mapping selection", i), null;
  }
}
c(aE, "persistCurrentSelection");
function lE({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
c(lE, "updateActiveMappingVisibility");
function cE() {
  Uw();
}
c(cE, "registerWallCriteriaHooks");
cE();
const mu = /* @__PURE__ */ new Map();
let hu = !1;
function wd(e, t) {
  mu.has(e) && console.warn(`[${O}] Socket handler for type "${e}" already registered, overwriting.`), mu.set(e, t);
}
c(wd, "registerSocketHandler");
function Bs(e, t) {
  if (!hu) {
    console.error(`[${O}] Socket not initialized. Call initializeSocket() first.`);
    return;
  }
  game.socket.emit(`module.${O}`, { type: e, payload: t });
}
c(Bs, "emitSocket");
function uE() {
  hu || (game.socket.on(`module.${O}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = mu.get(t);
    i ? i(n) : console.warn(`[${O}] No socket handler for type "${t}"`);
  }), hu = !0, console.log(`[${O}] Socket initialized on channel module.${O}`));
}
c(uE, "initializeSocket");
const Ig = "tween", Og = "tween-sequence", gu = "tween-sequence-cancel", Ve = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), Rn = Object.freeze({
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  FAILED: "failed"
}), Rt = Object.freeze({
  BEFORE_ALL: "beforeAll",
  BEFORE_STEP: "before",
  ENTRY: "entry",
  AFTER_STEP: "after",
  RUNTIME: "runtime",
  VALIDATION: "validation",
  AWAIT: "await",
  EMIT: "emit",
  PARALLEL: "parallel"
}), da = /* @__PURE__ */ new Map();
function rn({ type: e, execute: t, validate: n }) {
  da.has(e) && console.warn(`[tween-registry] Type "${e}" already registered, overwriting.`), da.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
c(rn, "registerTweenType");
function Vr(e) {
  return da.get(e);
}
c(Vr, "getTweenType");
function dE(e, t = {}) {
  const n = Vr(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
c(dE, "validateTweenEntry");
function pu() {
  return [...da.keys()];
}
c(pu, "listTweenTypes");
const Sr = {
  easeInQuad: /* @__PURE__ */ c((e) => e * e, "easeInQuad"),
  easeOutQuad: /* @__PURE__ */ c((e) => e * (2 - e), "easeOutQuad"),
  easeInOutQuad: /* @__PURE__ */ c((e) => e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e, "easeInOutQuad"),
  easeInCubic: /* @__PURE__ */ c((e) => e * e * e, "easeInCubic"),
  easeOutCubic: /* @__PURE__ */ c((e) => {
    const t = e - 1;
    return t * t * t + 1;
  }, "easeOutCubic"),
  easeInOutCubic: /* @__PURE__ */ c((e) => e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1, "easeInOutCubic"),
  easeOutBounce: /* @__PURE__ */ c((e) => {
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
  easeInBounce: /* @__PURE__ */ c((e) => 1 - Sr.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ c((e) => e < 0.5 ? (1 - Sr.easeOutBounce(1 - 2 * e)) / 2 : (1 + Sr.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ c((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ c((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function It(e) {
  if (e && Sr[e])
    return Sr[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
c(It, "resolveEasing");
function Ed() {
  return ["linear", "easeInOutCosine", ...Object.keys(Sr)];
}
c(Ed, "listEasingNames");
function fa(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
c(fa, "srgbToLinear");
function Cr(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
c(Cr, "linearToSrgb");
function Rf(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), a = Math.cbrt(r), l = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * a - 0.0040720468 * l,
    1.9779984951 * s - 2.428592205 * a + 0.4505937099 * l,
    0.0259040371 * s + 0.7827717662 * a - 0.808675766 * l
  ];
}
c(Rf, "linearRgbToOklab");
function fE(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
c(fE, "oklabToLinearRgb");
function ma(e) {
  return [e.r, e.g, e.b];
}
c(ma, "colorToRgb");
function kg(e, t, n) {
  const i = /* @__PURE__ */ c((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ c((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
c(kg, "rgbToHex");
function mE(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [a, l, u] = t.hsl, d = (a - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, m = o + (l - o) * n, h = s + (u - s) * n;
  return i.fromHSL([f, m, h]).toHTML();
}
c(mE, "interpolateHsl");
function hE(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = ma(e).map(fa), [s, a, l] = ma(t).map(fa), u = Cr(i + (s - i) * n), d = Cr(r + (a - r) * n), f = Cr(o + (l - o) * n);
  return kg(u, d, f);
}
c(hE, "interpolateRgb");
function gE(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = ma(e).map(fa), [s, a, l] = ma(t).map(fa), [u, d, f] = Rf(i, r, o), [m, h, g] = Rf(s, a, l), y = 0.02, w = Math.sqrt(d * d + f * f), v = Math.sqrt(h * h + g * g);
  let b, E, S;
  if (w < y || v < y)
    b = u + (m - u) * n, E = d + (h - d) * n, S = f + (g - f) * n;
  else {
    const _ = Math.atan2(f, d);
    let x = Math.atan2(g, h) - _;
    x > Math.PI && (x -= 2 * Math.PI), x < -Math.PI && (x += 2 * Math.PI), b = u + (m - u) * n;
    const $ = w + (v - w) * n, M = _ + x * n;
    E = $ * Math.cos(M), S = $ * Math.sin(M);
  }
  const [T, L, k] = fE(b, E, S);
  return kg(Cr(T), Cr(L), Cr(k));
}
c(gE, "interpolateOklch");
const yu = {
  hsl: mE,
  rgb: hE,
  oklch: gE
};
function Sd(e = "hsl") {
  return yu[e] ?? yu.hsl;
}
c(Sd, "getInterpolator");
function $r() {
  return Object.keys(yu);
}
c($r, "listInterpolationModes");
function pE(e) {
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
  if (e.mode && !$r().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${$r().join(", ")}`
    );
}
c(pE, "validate$7");
async function yE(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: a = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return console.warn("light-color tween: empty uuid array, nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: m = null,
    signal: h = null
  } = t, g = It(d), y = o != null, w = s != null, v = y ? Sd(a) : null, b = y ? i.fromString(o) : null;
  if (y && !b.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function E(T) {
    var q, H;
    if (h != null && h.aborted) return !1;
    const L = await fromUuid(T);
    if (!L) return !1;
    const k = L.object;
    if (!k) return !1;
    let _;
    if (y) {
      const B = (q = L.config) == null ? void 0 : q.color;
      B != null && B.valid || console.warn(`light-color tween: source color invalid on ${T}, using white.`), _ = B != null && B.valid ? B : i.fromString("#ffffff");
    }
    const D = w ? ((H = L._source.config) == null ? void 0 : H.alpha) ?? 0.5 : null, x = { t: 0 }, $ = `ambient-hue-tween:${T}`;
    n.terminateAnimation($), h && h.addEventListener("abort", () => {
      n.terminateAnimation($);
    }, { once: !0 });
    const M = typeof m == "number" ? Math.max(0, Math.min(u, Date.now() - m)) : 0, R = /* @__PURE__ */ c((B) => {
      const G = {};
      y && (G.color = v(_, b, B)), w && (G.alpha = D + (s - D) * B), L.updateSource({ config: G }), k.initializeLightSource();
    }, "applyFrame");
    M > 0 && (x.t = M / u, R(x.t));
    const F = await n.animate(
      [{ parent: x, attribute: "t", to: 1 }],
      {
        name: $,
        duration: u,
        easing: g,
        time: M,
        ontick: /* @__PURE__ */ c(() => R(x.t), "ontick")
      }
    );
    if (F !== !1) {
      if (h != null && h.aborted) return !1;
      const B = {};
      y && (B.color = b.toHTML()), w && (B.alpha = s), L.updateSource({ config: B }), k.initializeLightSource();
    }
    if (f && F !== !1 && L.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      const B = {}, G = {};
      y && (B.color = _.toHTML(), G["config.color"] = b.toHTML()), w && (B.alpha = D, G["config.alpha"] = s), L.updateSource({ config: B }), await L.update(G);
    }
    return F !== !1;
  }
  return c(E, "animateOne"), (await Promise.all(l.map(E))).every(Boolean);
}
c(yE, "execute$7");
function bE() {
  rn({ type: "light-color", execute: yE, validate: pE });
}
c(bE, "registerLightColorTween");
const Hn = /* @__PURE__ */ new WeakMap();
function vE(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
c(vE, "validate$6");
async function wE(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return console.warn("light-state tween: empty uuid array, nothing to animate."), !0;
  const {
    durationMS: s = 2e3,
    easing: a = "easeInOutCosine",
    commit: l = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = It(a);
  async function m(g) {
    var L, k, _, D;
    if (d != null && d.aborted) return !1;
    const y = await fromUuid(g);
    if (!y) return !1;
    const w = y.object;
    if (!w) return !1;
    const v = `ambient-state-tween:${g}`;
    n.terminateAnimation(v), d && d.addEventListener("abort", () => {
      n.terminateAnimation(v);
    }, { once: !0 });
    const b = Hn.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((L = y._source.config) == null ? void 0 : L.alpha) ?? 0.5
    };
    if (Hn.set(y, b), P(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(b)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(k = y._source.config) == null ? void 0 : k.alpha}`), r && !b.hidden || !r && b.hidden)
      return Hn.delete(y), !0;
    const E = b.alpha, S = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, T = /* @__PURE__ */ c((x) => {
      y.updateSource({ config: { alpha: x } }), w.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), w.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const x = { t: 0 };
      S > 0 && (x.t = S / s, T(E * x.t));
      const $ = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: v,
          duration: s,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ c(() => T(E * x.t), "ontick")
        }
      );
      return $ !== !1 && !(d != null && d.aborted) && l && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: E } }), await y.update({ hidden: !1 }), P(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(_ = y._source.config) == null ? void 0 : _.alpha}`), Hn.delete(y)) : $ === !1 || Hn.delete(y), $ !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: b.alpha } }), w.initializeLightSource();
      const x = { t: 0 };
      S > 0 && (x.t = S / s, T(E * (1 - x.t)));
      const $ = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: v,
          duration: s,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ c(() => T(E * (1 - x.t)), "ontick")
        }
      );
      return $ !== !1 && !(d != null && d.aborted) && l && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: E } }), w.initializeLightSource(), P(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(D = y._source.config) == null ? void 0 : D.alpha}`), Hn.delete(y)) : $ === !1 || (y.updateSource({ hidden: !0, config: { alpha: E } }), w.initializeLightSource(), Hn.delete(y)), $ !== !1;
    }
  }
  return c(m, "animateOne"), (await Promise.all(o.map(m))).every(Boolean);
}
c(wE, "execute$6");
function EE() {
  rn({ type: "light-state", execute: wE, validate: vE });
}
c(EE, "registerLightStateTween");
function Cl(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
c(Cl, "validate$5");
async function Tl(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, s = Array.isArray(i) ? i : [i];
  if (s.length === 0)
    return console.warn("tile-prop tween: empty uuid array, nothing to animate."), !0;
  const {
    durationMS: a = 2e3,
    easing: l = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, m = It(l);
  async function h(y) {
    if (f != null && f.aborted) return !1;
    const w = await fromUuid(y);
    if (!w) return !1;
    const v = w.object;
    if (!v) return !1;
    const b = foundry.utils.getProperty(w._source, r);
    if (typeof b != "number")
      return console.warn(`tile-prop tween: source value at '${r}' on ${y} is not a number (got ${typeof b}). Skipping.`), !1;
    const E = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(E), f && f.addEventListener("abort", () => {
      n.terminateAnimation(E);
    }, { once: !0 });
    const S = typeof d == "number" ? Math.max(0, Math.min(a, Date.now() - d)) : 0, T = /* @__PURE__ */ c((_) => {
      const D = b + (o - b) * _;
      w.updateSource(foundry.utils.expandObject({ [r]: D })), v.refresh();
    }, "applyFrame"), L = { t: 0 };
    S > 0 && (L.t = S / a, T(L.t));
    const k = await n.animate(
      [{ parent: L, attribute: "t", to: 1 }],
      {
        name: E,
        duration: a,
        easing: m,
        time: S,
        ontick: /* @__PURE__ */ c(() => T(L.t), "ontick")
      }
    );
    if (k !== !1) {
      if (f != null && f.aborted) return !1;
      w.updateSource(foundry.utils.expandObject({ [r]: o })), v.refresh();
    }
    if (u && k !== !1 && w.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      w.updateSource(foundry.utils.expandObject({ [r]: b })), await w.update({ [r]: o });
    }
    return k !== !1;
  }
  return c(h, "animateOne"), (await Promise.all(s.map(h))).every(Boolean);
}
c(Tl, "execute$5");
function SE() {
  rn({ type: "tile-prop", execute: Tl, validate: Cl });
}
c(SE, "registerTilePropTween");
function CE(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
c(CE, "validate$4");
async function TE(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: a = null,
    signal: l = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return console.warn("particles-prop tween: canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return console.warn(`particles-prop tween: current value of '${i}' is not a number (got ${typeof d}). Skipping.`), !1;
  const f = It(s), m = `particles-prop-tween:${i}`;
  n.terminateAnimation(m), l && l.addEventListener("abort", () => {
    n.terminateAnimation(m);
  }, { once: !0 });
  const h = typeof a == "number" ? Math.max(0, Math.min(o, Date.now() - a)) : 0, g = /* @__PURE__ */ c((v) => {
    u[i] = d + (r - d) * v;
  }, "applyFrame"), y = { t: 0 };
  h > 0 && (y.t = h / o, g(y.t));
  const w = await n.animate(
    [{ parent: y, attribute: "t", to: 1 }],
    {
      name: m,
      duration: o,
      easing: f,
      time: h,
      ontick: /* @__PURE__ */ c(() => g(y.t), "ontick")
    }
  );
  if (w !== !1) {
    if (l != null && l.aborted) return !1;
    u[i] = r;
  }
  return w !== !1;
}
c(TE, "execute$4");
function LE() {
  rn({ type: "particles-prop", execute: TE, validate: CE });
}
c(LE, "registerParticlesPropTween");
var Gn, jo, Bo, Uo, Wo, Vo, Ir;
const Kd = class Kd {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    N(this, Gn);
    N(this, jo);
    N(this, Bo);
    N(this, Uo);
    N(this, Wo);
    N(this, Vo, !1);
    N(this, Ir, null);
    A(this, Gn, t), A(this, Uo, new Promise((n) => {
      A(this, jo, n);
    })), A(this, Wo, new Promise((n) => {
      A(this, Bo, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, Uo);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, Wo);
  }
  /** @returns {boolean} */
  get cancelled() {
    return p(this, Gn).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return p(this, Gn).signal;
  }
  /** @returns {string} */
  get status() {
    return p(this, Ir) ? p(this, Ir).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    p(this, Gn).signal.aborted || p(this, Gn).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (p(this, Vo)) return;
    A(this, Vo, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    A(this, Ir, n), p(this, jo).call(this, n.status === "completed"), p(this, Bo).call(this, n);
  }
};
Gn = new WeakMap(), jo = new WeakMap(), Bo = new WeakMap(), Uo = new WeakMap(), Wo = new WeakMap(), Vo = new WeakMap(), Ir = new WeakMap(), c(Kd, "TimelineHandle");
let bu = Kd;
var Hi, Or, qi;
const Xd = class Xd {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    N(this, Hi, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    N(this, Or, /* @__PURE__ */ new Set());
    N(this, qi, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (p(this, qi)) return () => {
    };
    let i = p(this, Hi).get(t);
    return i || (i = /* @__PURE__ */ new Set(), p(this, Hi).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (p(this, qi)) return;
    p(this, Or).add(t);
    const n = p(this, Hi).get(t);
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
    return p(this, qi) ? Promise.reject(new Error("EventBus destroyed")) : p(this, Or).has(t) ? Promise.resolve() : new Promise((i, r) => {
      if (n != null && n.aborted)
        return r(n.reason ?? "aborted");
      const o = this.on(t, () => {
        o(), s && (n == null || n.removeEventListener("abort", s)), i();
      });
      let s;
      n && (s = /* @__PURE__ */ c(() => {
        o(), r(n.reason ?? "aborted");
      }, "onAbort"), n.addEventListener("abort", s, { once: !0 }));
    });
  }
  /**
   * Tear down the bus, clearing all listeners.
   */
  destroy() {
    A(this, qi, !0), p(this, Hi).clear(), p(this, Or).clear();
  }
};
Hi = new WeakMap(), Or = new WeakMap(), qi = new WeakMap(), c(Xd, "EventBus");
let vu = Xd;
const Ag = /* @__PURE__ */ new Map();
function Ll(e, t) {
  Ag.set(e, t);
}
c(Ll, "registerAwaitProvider");
function wu(e, t) {
  const n = Ag.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
c(wu, "createAwaitPromise");
Ll("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
Ll("click", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ c(() => {
    s(), n();
  }, "onClick"), o = /* @__PURE__ */ c(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ c(() => {
    document.removeEventListener("click", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("click", r, { once: !0 }), t.signal.addEventListener("abort", o, { once: !0 });
}));
Ll("keypress", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ c((a) => {
    e.key && a.key !== e.key || (s(), n());
  }, "onKey"), o = /* @__PURE__ */ c(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ c(() => {
    document.removeEventListener("keydown", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("keydown", r), t.signal.addEventListener("abort", o, { once: !0 });
}));
const mr = /* @__PURE__ */ new Map();
function IE(e, t) {
  const n = mr.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), mr.set(e, t), t.finished.then(() => {
    mr.get(e) === t && mr.delete(e);
  });
}
c(IE, "registerTimeline");
function Mg(e) {
  const t = mr.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
c(Mg, "cancelTimeline");
function OE(e) {
  return mr.get(e);
}
c(OE, "getTimeline");
function Hf(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
c(Hf, "cancellableDelay");
var st, zn, Go, zo;
const Jd = class Jd {
  constructor(t) {
    /** @type {TweenTimeline} */
    N(this, st);
    /** @type {Array<{ type: string, params: object, opts?: object, detach: boolean }>} */
    N(this, zn, []);
    /** @type {Function|null} */
    N(this, Go, null);
    /** @type {Function|null} */
    N(this, zo, null);
    A(this, st, t);
  }
  /**
   * Add a tween entry to this step.
   * @param {string} type  Registered tween type name
   * @param {object} params  Type-specific parameters
   * @param {object} [opts]  Options (durationMS, easing, etc.)
   * @returns {StepBuilder} this
   */
  add(t, n, i) {
    return p(this, zn).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget (does not block step progression).
   * @returns {StepBuilder} this
   */
  detach() {
    if (p(this, zn).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return p(this, zn)[p(this, zn).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder} this
   */
  before(t) {
    return A(this, Go, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder} this
   */
  after(t) {
    return A(this, zo, t), this;
  }
  // ── Delegation to parent TweenTimeline for fluent chaining ──
  /** Start a new step (finalizes this one). */
  step() {
    return p(this, st).step();
  }
  /** Insert a delay between steps. */
  delay(t) {
    return p(this, st).delay(t);
  }
  /** Insert an await segment. */
  await(t) {
    return p(this, st).await(t);
  }
  /** Insert an emit segment. */
  emit(t) {
    return p(this, st).emit(t);
  }
  /** Insert a parallel segment. */
  parallel(t, n) {
    return p(this, st).parallel(t, n);
  }
  /** Register onComplete callback. */
  onComplete(t) {
    return p(this, st).onComplete(t);
  }
  /** Register onCancel callback. */
  onCancel(t) {
    return p(this, st).onCancel(t);
  }
  /** Register onError callback. */
  onError(t) {
    return p(this, st).onError(t);
  }
  /** Execute the timeline. */
  run(t) {
    return p(this, st).run(t);
  }
  /** Serialize the timeline. */
  toJSON() {
    return p(this, st).toJSON();
  }
  // ── Internal access ──
  /** @returns {{ entries: Array, before: Function|null, after: Function|null }} */
  _finalize() {
    return {
      entries: p(this, zn),
      before: p(this, Go),
      after: p(this, zo)
    };
  }
};
st = new WeakMap(), zn = new WeakMap(), Go = new WeakMap(), zo = new WeakMap(), c(Jd, "StepBuilder");
let Eu = Jd;
var at, Ye, Vt, Yn, Yo, Ko, Xo, Jo, pi, Su, te, vn, Cu, _g, Tu, xg, Ng, Us, At, an;
const Sn = class Sn {
  constructor() {
    N(this, te);
    /** @type {string|null} */
    N(this, at, null);
    /** @type {string} */
    N(this, Ye, Ve.ABORT);
    /** @type {Array<object>} */
    N(this, Vt, []);
    /** @type {StepBuilder|null} */
    N(this, Yn, null);
    /** @type {Function|null} */
    N(this, Yo, null);
    /** @type {Function|null} */
    N(this, Ko, null);
    /** @type {Function|null} */
    N(this, Xo, null);
    /** @type {Function|null} */
    N(this, Jo, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new
   * timeline with the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline} this
   */
  name(t) {
    return A(this, at, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline} this
   */
  errorPolicy(t) {
    if (t !== Ve.ABORT && t !== Ve.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return A(this, Ye, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return I(this, te, vn).call(this), A(this, Yn, new Eu(this)), p(this, Yn);
  }
  /**
   * Insert a delay (in ms) between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline} this
   */
  delay(t) {
    return I(this, te, vn).call(this), p(this, Vt).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config  e.g. { event: "click" }, { event: "signal", name: "fog-done" }
   * @returns {TweenTimeline} this
   */
  await(t) {
    return I(this, te, vn).call(this), p(this, Vt).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal (instant, non-blocking).
   * @param {string} signal  Signal name
   * @returns {TweenTimeline} this
   */
  emit(t) {
    return I(this, te, vn).call(this), p(this, Vt).push({ kind: "emit", signal: t }), this;
  }
  /**
   * Fork N branches with a join strategy.
   * @param {Array<(tl: TweenTimeline) => void>} branchFns  Callbacks that build each branch
   * @param {object} [opts]
   * @param {"all"|"any"|number} [opts.join="all"]  Join strategy
   * @param {"detach"|"cancel"} [opts.overflow="detach"]  What to do with un-joined branches
   * @returns {TweenTimeline} this
   */
  parallel(t, n = {}) {
    I(this, te, vn).call(this);
    const i = n.join ?? "all", r = n.overflow ?? "detach";
    if (i !== "all" && i !== "any" && (typeof i != "number" || i < 1 || i > t.length))
      throw new Error(`parallel: join must be "all", "any", or 1..${t.length}, got ${JSON.stringify(i)}`);
    if (r !== "detach" && r !== "cancel")
      throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(r)}`);
    const o = t.map((s) => {
      var l;
      const a = new Sn();
      return s(a), I(l = a, te, vn).call(l), p(a, Vt);
    });
    return p(this, Vt).push({ kind: "parallel", branches: o, join: i, overflow: r }), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline} this
   */
  beforeAll(t) {
    return A(this, Yo, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline} this
   */
  onComplete(t) {
    return A(this, Ko, t), this;
  }
  /**
   * Callback invoked on cancellation (mutually exclusive with onComplete).
   * @param {Function} fn
   * @returns {TweenTimeline} this
   */
  onCancel(t) {
    return A(this, Xo, t), this;
  }
  /**
   * Callback invoked on runtime failure (mutually exclusive with onComplete/onCancel).
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline} this
   */
  onError(t) {
    return A(this, Jo, t), this;
  }
  /**
   * Execute the timeline.
   * @param {object} [opts]
   * @param {boolean} [opts.commit]     Default true for GM, false for socket receivers
   * @param {number}  [opts.startEpochMS]  For socket sync
   * @param {boolean} [opts.broadcast]  Default game.user.isGM, gates socket emission
   * @param {AbortSignal} [opts.signal] Parent signal for nested timeline cancellation
   * @returns {TimelineHandle}
   */
  run(t = {}) {
    I(this, te, vn).call(this);
    const n = new AbortController();
    t.signal && (t.signal.aborted ? n.abort(t.signal.reason ?? "parent-aborted") : t.signal.addEventListener("abort", () => {
      n.signal.aborted || n.abort(t.signal.reason ?? "parent-aborted");
    }, { once: !0 }));
    const i = new bu(n);
    p(this, at) && IE(p(this, at), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && p(this, at) && Bs(Og, {
      name: p(this, at),
      data: this.toJSON(),
      startEpochMS: s
    });
    const a = new vu(), l = {
      signal: i.signal,
      commit: o,
      startEpochMS: s,
      eventBus: a,
      errors: [],
      detachedPromises: []
    };
    return I(this, te, _g).call(this, i, l).then((u) => {
      var d, f, m;
      a.destroy(), i._resolve(u), u.status === Rn.COMPLETED ? (d = p(this, Ko)) == null || d.call(this) : u.status === Rn.CANCELLED ? ((f = p(this, Xo)) == null || f.call(this), r && p(this, at) && Bs(gu, {
        name: p(this, at),
        reason: u.reason
      })) : ((m = p(this, Jo)) == null || m.call(this, u), r && p(this, at) && Bs(gu, {
        name: p(this, at),
        reason: "failed"
      }));
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    var i;
    I(this, te, vn).call(this);
    const n = { timeline: I(i = Sn, pi, Su).call(i, p(this, Vt)) };
    return p(this, at) && (n.name = p(this, at)), p(this, Ye) !== Ve.ABORT && (n.errorPolicy = p(this, Ye)), n;
  }
};
at = new WeakMap(), Ye = new WeakMap(), Vt = new WeakMap(), Yn = new WeakMap(), Yo = new WeakMap(), Ko = new WeakMap(), Xo = new WeakMap(), Jo = new WeakMap(), pi = new WeakSet(), Su = /* @__PURE__ */ c(function(t) {
  const n = [];
  for (const i of t)
    if (i.kind === "delay")
      n.push({ delay: i.ms });
    else if (i.kind === "await")
      n.push({ await: i.config });
    else if (i.kind === "emit")
      n.push({ emit: i.signal });
    else if (i.kind === "parallel")
      n.push({
        parallel: {
          branches: i.branches.map((r) => {
            var o;
            return I(o = Sn, pi, Su).call(o, r);
          }),
          join: i.join,
          overflow: i.overflow
        }
      });
    else {
      const r = i.data.entries.map((o) => {
        const s = { type: o.type, params: o.params };
        return Object.keys(o.opts).length > 0 && (s.opts = o.opts), o.detach && (s.detach = !0), s;
      });
      n.push(r);
    }
  return n;
}, "#serializeSegments"), te = new WeakSet(), // ── Private ─────────────────────────────────────────────────────────
vn = /* @__PURE__ */ c(function() {
  p(this, Yn) && (p(this, Vt).push({ kind: "step", data: p(this, Yn)._finalize() }), A(this, Yn, null));
}, "#finalizeCurrentStep"), Cu = /* @__PURE__ */ c(function(t) {
  t.length !== 0 && Promise.allSettled(t).catch(() => {
  });
}, "#drainDetached"), _g = /* @__PURE__ */ c(async function(t, n) {
  var i, r;
  try {
    if (n.signal.aborted) return I(this, te, At).call(this, n.signal.reason);
    const o = await I(this, te, Us).call(this, p(this, Yo), Rt.BEFORE_ALL, null);
    if (o) {
      if (p(this, Ye) === Ve.ABORT) return o;
      n.errors.push(o);
    }
    const s = await I(this, te, Tu).call(this, p(this, Vt), n);
    if (s)
      return I(i = Sn, pi, Cu).call(i, n.detachedPromises), s;
    if (!n.signal.aborted) {
      const a = await Promise.allSettled(n.detachedPromises);
      for (const l of a)
        if (l.status === "rejected") {
          const u = I(this, te, an).call(this, l.reason, Rt.ENTRY);
          if (p(this, Ye) === Ve.ABORT) return u;
          n.errors.push(u);
        }
    }
    return n.signal.aborted ? I(this, te, At).call(this, n.signal.reason) : {
      status: Rn.COMPLETED,
      ...n.errors.length > 0 ? { errors: n.errors } : {}
    };
  } catch (o) {
    return I(r = Sn, pi, Cu).call(r, n.detachedPromises), n.signal.aborted ? I(this, te, At).call(this, n.signal.reason) : (console.error("TweenTimeline execution error:", o), I(this, te, an).call(this, o, Rt.RUNTIME));
  }
}, "#execute"), Tu = /* @__PURE__ */ c(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return I(this, te, At).call(this, n.signal.reason);
    if (o.kind === "delay") {
      try {
        await Hf(o.ms, n.signal);
      } catch {
        return I(this, te, At).call(this, n.signal.reason);
      }
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      try {
        let g = wu(o.config, {
          signal: n.signal,
          eventBus: n.eventBus
        });
        const y = o.config.timeout;
        typeof y == "number" && y > 0 && (g = Promise.race([
          g,
          Hf(y, n.signal)
        ])), await g;
      } catch (g) {
        if (n.signal.aborted) return I(this, te, At).call(this, n.signal.reason);
        const y = I(this, te, an).call(this, g, Rt.AWAIT);
        if (p(this, Ye) === Ve.ABORT) return y;
        n.errors.push(y);
      }
      continue;
    }
    if (o.kind === "emit") {
      try {
        n.eventBus.emit(o.signal);
      } catch (g) {
        const y = I(this, te, an).call(this, g, Rt.EMIT);
        if (p(this, Ye) === Ve.ABORT) return y;
        n.errors.push(y);
      }
      continue;
    }
    if (o.kind === "parallel") {
      const g = await I(this, te, xg).call(this, o, n, r);
      if (g) return g;
      continue;
    }
    i += 1;
    const { entries: s, before: a, after: l } = o.data, u = await I(this, te, Us).call(this, a, Rt.BEFORE_STEP, i);
    if (u) {
      if (p(this, Ye) === Ve.ABORT) return u;
      n.errors.push(u);
      continue;
    }
    if (n.signal.aborted) return I(this, te, At).call(this, n.signal.reason);
    const d = [];
    let f = 0;
    for (const g of s) {
      const y = Vr(g.type);
      if (!y) {
        const E = I(this, te, an).call(this, new Error(`TweenTimeline: unknown tween type "${g.type}"`), Rt.ENTRY, i, g.type);
        if (p(this, Ye) === Ve.ABORT) return E;
        n.errors.push(E), console.warn(E.error.message);
        continue;
      }
      const w = {
        ...g.opts,
        commit: n.commit,
        startEpochMS: n.startEpochMS + r,
        signal: n.signal
      }, v = w.durationMS ?? 2e3, b = Promise.resolve().then(() => y.execute(g.params, w)).then((E) => E === !1 ? {
        ok: !1,
        failure: I(this, te, an).call(this, new Error("Tween entry returned false."), Rt.ENTRY, i, g.type)
      } : { ok: !0 }).catch((E) => ({
        ok: !1,
        failure: I(this, te, an).call(this, E, Rt.ENTRY, i, g.type)
      }));
      g.detach ? n.detachedPromises.push(b) : (d.push(b), f = Math.max(f, v));
    }
    const m = await I(this, te, Ng).call(this, d, n.signal);
    if (m === null) return I(this, te, At).call(this, n.signal.reason);
    for (const g of m)
      if (!g.ok) {
        if (p(this, Ye) === Ve.ABORT) return g.failure;
        n.errors.push(g.failure), console.warn("TweenTimeline: entry failed:", g.failure.error);
      }
    const h = await I(this, te, Us).call(this, l, Rt.AFTER_STEP, i);
    if (h) {
      if (p(this, Ye) === Ve.ABORT) return h;
      n.errors.push(h);
    }
    if (n.signal.aborted) return I(this, te, At).call(this, n.signal.reason);
    r += f;
  }
  return null;
}, "#executeSegments"), xg = /* @__PURE__ */ c(async function(t, n, i = 0) {
  const { branches: r, join: o, overflow: s } = t, a = r.length, l = o === "all" ? a : o === "any" ? 1 : o, u = r.map(() => {
    const g = new AbortController();
    return n.signal.aborted ? g.abort(n.signal.reason ?? "parent-aborted") : n.signal.addEventListener("abort", () => {
      g.signal.aborted || g.abort(n.signal.reason ?? "parent-aborted");
    }, { once: !0 }), g;
  });
  let d = 0, f = 0;
  const m = new Array(a).fill(null);
  let h;
  return new Promise((g) => {
    let y = !1;
    const w = /* @__PURE__ */ c(() => {
      if (y) return;
      if (d >= l) {
        y = !0, v(), g(null);
        return;
      }
      const b = a - d - f;
      if (d + b < l) {
        y = !0, v();
        const E = m.filter((T) => T && T.status === Rn.FAILED).map((T) => T), S = I(this, te, an).call(this, new Error(`parallel: join target ${l} impossible (${d} completed, ${f} failed)`), Rt.PARALLEL);
        p(this, Ye) === Ve.ABORT ? g(S) : (n.errors.push(S), n.errors.push(...E), g(null));
      }
    }, "checkJoin"), v = /* @__PURE__ */ c(() => {
      if (s === "cancel")
        for (let b = 0; b < a; b++)
          !m[b] && !u[b].signal.aborted && u[b].abort("overflow-cancel");
      for (let b = 0; b < a; b++)
        m[b] || n.detachedPromises.push(h[b]);
    }, "applyOverflow");
    if (h = r.map((b, E) => {
      const S = {
        signal: u[E].signal,
        commit: n.commit,
        startEpochMS: n.startEpochMS + i,
        eventBus: n.eventBus,
        // shared
        errors: n.errors,
        // shared
        detachedPromises: n.detachedPromises
        // shared
      };
      return I(this, te, Tu).call(this, b, S).then((T) => {
        if (T)
          if (T.status === Rn.CANCELLED) {
            if (u[E].signal.aborted) {
              m[E] = T;
              return;
            }
            m[E] = T, f++;
          } else
            m[E] = T, f++;
        else
          m[E] = { status: Rn.COMPLETED }, d++;
        w();
      });
    }), n.signal.aborted) {
      y = !0, g(I(this, te, At).call(this, n.signal.reason));
      return;
    }
    n.signal.addEventListener("abort", () => {
      y || (y = !0, g(I(this, te, At).call(this, n.signal.reason)));
    }, { once: !0 });
  });
}, "#executeParallel"), /**
 * @param {Array<Promise<{ok: boolean, failure?: object}>>} stepPromises
 * @param {AbortSignal} signal
 * @returns {Promise<Array<{ok: boolean, failure?: object}>|null>}
 */
Ng = /* @__PURE__ */ c(function(t, n) {
  return t.length === 0 ? Promise.resolve([]) : n.aborted ? Promise.resolve(null) : new Promise((i, r) => {
    const o = /* @__PURE__ */ c(() => i(null), "onAbort");
    n.addEventListener("abort", o, { once: !0 }), Promise.all(t).then((s) => {
      n.removeEventListener("abort", o), i(s);
    }).catch((s) => {
      n.removeEventListener("abort", o), r(s);
    });
  });
}, "#waitForStep"), Us = /* @__PURE__ */ c(async function(t, n, i) {
  if (!t) return null;
  try {
    return await t(), null;
  } catch (r) {
    const o = I(this, te, an).call(this, r, n, i ?? void 0);
    return p(this, Ye) === Ve.CONTINUE && console.warn(`TweenTimeline: hook failure in ${n}:`, r), o;
  }
}, "#runHook"), /** @param {unknown} reason */
At = /* @__PURE__ */ c(function(t) {
  let n;
  return typeof t == "string" ? n = t : t instanceof Error && (n = t.message), {
    status: Rn.CANCELLED,
    ...n ? { reason: n } : {}
  };
}, "#cancelledOutcome"), /**
 * @param {unknown} err
 * @param {string} phase
 * @param {number} [stepIndex]
 * @param {string} [entryType]
 */
an = /* @__PURE__ */ c(function(t, n, i, r) {
  const o = t instanceof Error ? t : new Error(String(t));
  return {
    status: Rn.FAILED,
    error: o,
    phase: n,
    ...typeof i == "number" ? { stepIndex: i } : {},
    ...r ? { entryType: r } : {}
  };
}, "#failedOutcome"), N(Sn, pi), c(Sn, "TweenTimeline");
let ha = Sn;
function Cd(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== Ve.ABORT && e.errorPolicy !== Ve.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  $g(e.timeline, "timeline", 0);
}
c(Cd, "validateSequenceJSON");
function $g(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      if (r.length === 0)
        throw new Error(`Sequence JSON: ${o} is an empty step.`);
      for (let s = 0; s < r.length; s++) {
        const a = r[s];
        if (!a || typeof a != "object")
          throw new Error(`Sequence JSON: ${o}[${s}] must be an object.`);
        if (typeof a.type != "string" || !a.type)
          throw new Error(`Sequence JSON: ${o}[${s}].type must be a non-empty string.`);
        if (a.params != null && typeof a.params != "object")
          throw new Error(`Sequence JSON: ${o}[${s}].params must be an object.`);
        if (a.opts != null && typeof a.opts != "object")
          throw new Error(`Sequence JSON: ${o}[${s}].opts must be an object.`);
        if (a.detach != null && typeof a.detach != "boolean")
          throw new Error(`Sequence JSON: ${o}[${s}].detach must be a boolean.`);
      }
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      if (typeof r.delay != "number" || r.delay < 0)
        throw new Error(`Sequence JSON: ${o}.delay must be a non-negative number.`);
      continue;
    }
    if (r.await !== void 0) {
      const s = r.await;
      if (!s || typeof s != "object")
        throw new Error(`Sequence JSON: ${o}.await must be an object.`);
      if (typeof s.event != "string" || !s.event)
        throw new Error(`Sequence JSON: ${o}.await.event must be a non-empty string.`);
      if (s.event === "signal" && (typeof s.name != "string" || !s.name))
        throw new Error(`Sequence JSON: ${o}.await signal requires a non-empty "name".`);
      if (s.event === "keypress" && s.key != null && typeof s.key != "string")
        throw new Error(`Sequence JSON: ${o}.await keypress "key" must be a string.`);
      if (s.timeout != null && (typeof s.timeout != "number" || s.timeout <= 0))
        throw new Error(`Sequence JSON: ${o}.await.timeout must be a positive number.`);
      continue;
    }
    if (r.emit !== void 0) {
      if (typeof r.emit != "string" || !r.emit)
        throw new Error(`Sequence JSON: ${o}.emit must be a non-empty string.`);
      continue;
    }
    if (r.parallel !== void 0) {
      if (n >= 8)
        throw new Error(`Sequence JSON: ${o} exceeds maximum parallel nesting depth of 8.`);
      const s = r.parallel;
      if (!s || typeof s != "object")
        throw new Error(`Sequence JSON: ${o}.parallel must be an object.`);
      if (!Array.isArray(s.branches) || s.branches.length === 0)
        throw new Error(`Sequence JSON: ${o}.parallel.branches must be a non-empty array.`);
      const a = s.join ?? "all";
      if (a !== "all" && a !== "any" && (typeof a != "number" || !Number.isInteger(a) || a < 1 || a > s.branches.length))
        throw new Error(`Sequence JSON: ${o}.parallel.join must be "all", "any", or 1..${s.branches.length}.`);
      const l = s.overflow ?? "detach";
      if (l !== "detach" && l !== "cancel")
        throw new Error(`Sequence JSON: ${o}.parallel.overflow must be "detach" or "cancel".`);
      for (let u = 0; u < s.branches.length; u++) {
        const d = s.branches[u];
        if (!Array.isArray(d))
          throw new Error(`Sequence JSON: ${o}.parallel.branches[${u}] must be an array.`);
        $g(d, `${o}.parallel.branches[${u}]`, n + 1);
      }
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
c($g, "validateSegmentsJSON");
function Dg(e) {
  Cd(e), Fg(e.timeline, "timeline");
}
c(Dg, "validateSequenceSemantics");
function Fg(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          dE(s.type, s.params ?? {});
        } catch (a) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${a.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        Fg(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
c(Fg, "validateSegmentsSemantics");
function Td(e, t = {}) {
  Cd(e), t.validateSemantics && Dg(e);
  const n = new ha();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Pg(e.timeline, n), n;
}
c(Td, "compileSequence");
function Pg(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (s) => Pg(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
c(Pg, "compileSegments");
function kE(e) {
  Cd(e), Dg(e);
}
c(kE, "validate$3");
async function AE(e, t = {}) {
  return Td(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
c(AE, "execute$3");
function ME() {
  rn({ type: "sequence", execute: AE, validate: kE });
}
c(ME, "registerSequenceTween");
function _E(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
c(_E, "validate$2");
async function xE(e, t = {}) {
  const {
    durationMS: n = 2e3,
    startEpochMS: i = null,
    signal: r = null
  } = t;
  if (r != null && r.aborted) return !1;
  const o = typeof i == "number" ? Math.max(0, Math.min(n, Date.now() - i)) : 0, s = Math.max(0, n - o), a = { duration: s };
  if (e.x != null && (a.x = e.x), e.y != null && (a.y = e.y), e.scale != null && (a.scale = e.scale), s <= 0)
    return await canvas.animatePan({ ...a, duration: 0 }), !0;
  const l = canvas.animatePan(a);
  return r ? new Promise((u) => {
    const d = /* @__PURE__ */ c(() => {
      u(!1);
    }, "onAbort");
    r.addEventListener("abort", d, { once: !0 }), l.then(() => {
      r.removeEventListener("abort", d), u(!r.aborted);
    }).catch(() => {
      r.removeEventListener("abort", d), u(!1);
    });
  }) : (await l, !0);
}
c(xE, "execute$2");
function NE() {
  rn({ type: "camera-pan", execute: xE, validate: _E });
}
c(NE, "registerCameraPanTween");
function $E(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !$r().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${$r().join(", ")}`
    );
}
c($E, "validate$1");
async function DE(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, a = Array.isArray(r) ? r : [r];
  if (a.length === 0)
    return console.warn("tile-tint tween: empty uuid array, nothing to animate."), !0;
  const {
    durationMS: l = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: m = null
  } = t, h = It(u), g = Sd(s), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function w(b) {
    var R, F;
    if (m != null && m.aborted) return !1;
    const E = await fromUuid(b);
    if (!E) return !1;
    const S = E.object;
    if (!S) return !1;
    const T = ((F = (R = E._source) == null ? void 0 : R.texture) == null ? void 0 : F.tint) ?? "#ffffff", L = i.fromString(T);
    L.valid || console.warn(`tile-tint tween: source tint invalid on ${b}, using white.`);
    const k = L.valid ? L : i.fromString("#ffffff"), _ = { t: 0 }, D = `tile-tint-tween:${b}`;
    n.terminateAnimation(D), m && m.addEventListener("abort", () => {
      n.terminateAnimation(D);
    }, { once: !0 });
    const x = typeof f == "number" ? Math.max(0, Math.min(l, Date.now() - f)) : 0, $ = /* @__PURE__ */ c((q) => {
      const H = g(k, y, q);
      E.updateSource({ texture: { tint: H } }), S.refresh();
    }, "applyFrame");
    x > 0 && (_.t = x / l, $(_.t));
    const M = await n.animate(
      [{ parent: _, attribute: "t", to: 1 }],
      {
        name: D,
        duration: l,
        easing: h,
        time: x,
        ontick: /* @__PURE__ */ c(() => $(_.t), "ontick")
      }
    );
    if (M !== !1) {
      if (m != null && m.aborted) return !1;
      E.updateSource({ texture: { tint: y.toHTML() } }), S.refresh();
    }
    if (d && M !== !1 && E.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      E.updateSource({ texture: { tint: k.toHTML() } }), await E.update({ "texture.tint": y.toHTML() });
    }
    return M !== !1;
  }
  return c(w, "animateOne"), (await Promise.all(a.map(w))).every(Boolean);
}
c(DE, "execute$1");
function FE() {
  rn({ type: "tile-tint", execute: DE, validate: $E });
}
c(FE, "registerTileTintTween");
function PE(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
c(PE, "validate");
async function RE(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: a, centerY: l } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: m = !0,
    startEpochMS: h = null,
    signal: g = null
  } = t, y = It(f), w = o * r, v = s * r, b = a - w / 2, E = l - v / 2;
  async function S(L) {
    if (g != null && g.aborted) return !1;
    const k = await fromUuid(L);
    if (!k) return !1;
    const _ = k.object;
    if (!_) return !1;
    const D = k._source.width, x = k._source.height, $ = k._source.x, M = k._source.y, R = `tile-scale-tween:${L}`;
    n.terminateAnimation(R), g && g.addEventListener("abort", () => {
      n.terminateAnimation(R);
    }, { once: !0 });
    const F = typeof h == "number" ? Math.max(0, Math.min(d, Date.now() - h)) : 0, q = /* @__PURE__ */ c((G) => {
      const X = D + (w - D) * G, W = x + (v - x) * G, V = $ + (b - $) * G, de = M + (E - M) * G;
      k.updateSource({ width: X, height: W, x: V, y: de }), _.refresh();
    }, "applyFrame"), H = { t: 0 };
    F > 0 && (H.t = F / d, q(H.t));
    const B = await n.animate(
      [{ parent: H, attribute: "t", to: 1 }],
      {
        name: R,
        duration: d,
        easing: y,
        time: F,
        ontick: /* @__PURE__ */ c(() => q(H.t), "ontick")
      }
    );
    if (B !== !1) {
      if (g != null && g.aborted) return !1;
      k.updateSource({ width: w, height: v, x: b, y: E }), _.refresh();
    }
    if (m && B !== !1 && k.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      k.updateSource({ width: D, height: x, x: $, y: M }), await k.update({ width: w, height: v, x: b, y: E });
    }
    return B !== !1;
  }
  return c(S, "animateOne"), (await Promise.all(u.map(S))).every(Boolean);
}
c(RE, "execute");
function HE() {
  rn({ type: "tile-scale", execute: RE, validate: PE });
}
c(HE, "registerTileScaleTween");
async function qE(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = Vr(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${pu().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, a = Date.now();
  return Bs(Ig, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: a,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: a });
}
c(qE, "dispatchTween");
function jE(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, a = Vr(t);
  if (!a) {
    console.warn(`[${O}] Received unknown tween type over socket: "${t}"`);
    return;
  }
  a.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
c(jE, "handleTweenSocketMessage");
bE();
EE();
SE();
LE();
ME();
NE();
FE();
HE();
rn({ type: "token-prop", execute: Tl, validate: Cl });
rn({ type: "drawing-prop", execute: Tl, validate: Cl });
rn({ type: "sound-prop", execute: Tl, validate: Cl });
wd(Ig, jE);
wd(Og, BE);
wd(gu, UE);
function BE(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    console.warn(`[${O}] Received empty tween-sequence socket message.`);
    return;
  }
  try {
    Td(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    console.error(`[${O}] Failed to run received tween sequence:`, i);
  }
}
c(BE, "handleSequenceSocketMessage");
function UE(e) {
  const { name: t } = e ?? {};
  t && Mg(t);
}
c(UE, "handleSequenceCancelMessage");
function WE() {
  Hooks.once("ready", () => {
    uE();
    const e = game.modules.get(O);
    e.api || (e.api = {}), e.api.tween = {
      dispatch: qE,
      types: pu,
      Timeline: ha,
      ErrorPolicy: Ve,
      compileSequence: Td,
      cancelTimeline: Mg,
      getTimeline: OE
    }, console.log(`[${O}] Tween API registered. Types: ${pu().join(", ")}`);
  });
}
c(WE, "registerTweenHooks");
WE();
const VE = ["tag", "tag-all", "id", "tags-any", "tags-all"], GE = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function Ld(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of VE)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = GE.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
c(Ld, "parseSelector");
function zE(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
c(zE, "buildSelector");
function Rg(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
c(Rg, "buildTagSelector");
function Il(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
c(Il, "normalizePlaceable");
function Hg() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
c(Hg, "getTaggerAPI");
function Ol(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = Ld(e);
  switch (i.type) {
    case "special":
      return YE(i.value);
    case "tag":
      return qf(i.value, n);
    case "tag-all":
      return qf(i.value, n);
    case "id":
      return KE(i.value, n);
    case "tags-any":
      return jf(i.value, n, !0);
    case "tags-all":
      return jf(i.value, n, !1);
    case "uuid":
      return XE(i.value);
    default:
      return null;
  }
}
c(Ol, "resolveSelector");
function YE(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return console.warn(`[${O}] Picker: FXMaster not active, cannot resolve "$particles".`), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
c(YE, "resolveSpecial");
function qf(e, t, n) {
  const i = Hg();
  if (!i)
    return console.warn(`[${O}] Picker: Tagger not available, cannot resolve tag "${e}".`), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const a = Il(s);
    a && o.push(a);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
c(qf, "resolveTag");
function KE(e, t) {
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
      const o = Il(r);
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
c(KE, "resolveById");
function jf(e, t, n) {
  const i = Hg();
  if (!i)
    return console.warn(`[${O}] Picker: Tagger not available, cannot resolve multi-tag.`), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const a = Il(s);
    a && o.push(a);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
c(jf, "resolveMultiTag");
function XE(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = Il(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
c(XE, "resolveUUID");
function JE(e) {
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
c(JE, "adaptResolved");
function ga(e) {
  var r;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    if (e.setup) for (const o of Object.keys(e.setup)) t.add(o);
    if (e.landing) for (const o of Object.keys(e.landing)) t.add(o);
    for (const o of Object.values(e.segments)) {
      if (o.setup) for (const s of Object.keys(o.setup)) t.add(s);
      if (o.landing) for (const s of Object.keys(o.landing)) t.add(s);
      o.timeline && Iu(o.timeline, t), (r = o.gate) != null && r.target && t.add(o.gate.target);
    }
  } else {
    if (e.setup) for (const o of Object.keys(e.setup)) t.add(o);
    if (e.landing) for (const o of Object.keys(e.landing)) t.add(o);
    e.timeline && Iu(e.timeline, t);
  }
  const n = /* @__PURE__ */ new Map(), i = [];
  for (const o of t) {
    const s = Ol(o), a = JE(s);
    a ? n.set(o, a) : i.push(o);
  }
  return i.length && console.warn(`[${O}] Cinematic: ${i.length} unresolved target(s): ${i.join(", ")}`), { targets: n, unresolved: i };
}
c(ga, "resolveAllTargets");
function QE(e, t) {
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
        for (const l of Object.keys(r))
          a[l] = foundry.utils.getProperty(s.doc._source, l);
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
c(QE, "captureSnapshot");
function ZE(e) {
  const t = {};
  function n(i) {
    if (i)
      for (const [r, o] of Object.entries(i))
        t[r] || (t[r] = {}), Object.assign(t[r], o);
  }
  if (c(n, "mergeMap"), e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Lu(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Lu(e.timeline, t, n);
  return t;
}
c(ZE, "gatherAllStateMaps");
function Lu(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Lu(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
c(Lu, "gatherFromEntries");
function Iu(e, t) {
  for (const n of e)
    if (n.delay == null && n.await == null && n.emit == null && n.transitionTo == null && n.sound == null && n.stopSound == null) {
      if (n.parallel) {
        const i = n.parallel;
        if (i.branches)
          for (const r of i.branches)
            Iu(r, t);
        continue;
      }
      if (n.before)
        for (const i of Object.keys(n.before)) t.add(i);
      if (n.after)
        for (const i of Object.keys(n.after)) t.add(i);
      if (n.tweens)
        for (const i of n.tweens)
          i.target && t.add(i.target);
    }
}
c(Iu, "collectSelectorsFromEntries");
const Bf = {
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
}, eS = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function ec(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : console.warn(`[${O}] Cinematic: blocked property "${r}" on ${n}.`);
  return i;
}
c(ec, "filterOverrides");
function Ge(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const a = t.get(o);
    if (a)
      if (a.kind === "particles") {
        if (a.target.destroyed) continue;
        const l = ec(s, eS, "$particles");
        for (const [u, d] of Object.entries(l))
          a.target[u] = d;
      } else if (a.kind === "multi-placeable")
        for (const { placeable: l, doc: u } of a.placeables) {
          if (!(u != null && u.parent) || !(l != null && l.scene)) continue;
          const d = u.documentName, f = Bf[d];
          if (!f) {
            console.warn(`[${O}] Cinematic: no allowlist for document type "${d}" on "${o}", skipping.`);
            continue;
          }
          const m = ec(s, f, `${d} "${o}"`);
          u.updateSource(m), n.push(l);
        }
      else {
        if (!((i = a.doc) != null && i.parent) || !((r = a.placeable) != null && r.scene)) continue;
        const l = a.doc.documentName, u = Bf[l];
        if (!u) {
          console.warn(`[${O}] Cinematic: no allowlist for document type "${l}" on "${o}", skipping.`);
          continue;
        }
        const d = ec(s, u, `${l} "${o}"`);
        a.doc.updateSource(d), n.push(a.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
c(Ge, "applyState");
function hr(e, t) {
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
c(hr, "refreshPerceptionIfNeeded");
const tS = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, nS = /* @__PURE__ */ new Set(["easing"]), iS = /* @__PURE__ */ new Set(["type", "target"]);
function qg(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return console.warn(`[${O}] Cinematic: tween entry missing 'type', skipping.`), null;
  const o = {}, s = {}, a = tS[n];
  if (i === "$particles")
    o.target = "$particles";
  else if (i) {
    const l = t.get(i);
    if (!l) return null;
    l.kind === "multi-placeable" ? o.uuid = l.placeables.map((u) => u.doc.uuid) : o.uuid = l.doc.uuid;
  }
  for (const [l, u] of Object.entries(r))
    iS.has(l) || (nS.has(l) ? s[l] = u : (a != null && a.has(l), o[l] = u));
  return { type: n, params: o, opts: s };
}
c(qg, "compileTween");
const Mo = /* @__PURE__ */ new Map();
let rS = 0;
async function oS(e) {
  var u, d, f, m, h;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    console.warn(`[${O}] Cinematic sound: missing 'src', skipping.`);
    return;
  }
  const s = t || `__auto_${++rS}`, a = {
    src: n,
    autoplay: !0,
    loop: r,
    volume: i
  };
  let l = null;
  try {
    typeof ((d = (u = foundry == null ? void 0 : foundry.audio) == null ? void 0 : u.AudioHelper) == null ? void 0 : d.play) == "function" ? l = await foundry.audio.AudioHelper.play(a, !1) : typeof ((m = (f = game == null ? void 0 : game.audio) == null ? void 0 : f.constructor) == null ? void 0 : m.play) == "function" ? l = await game.audio.constructor.play(a, !1) : typeof ((h = game == null ? void 0 : game.audio) == null ? void 0 : h.play) == "function" && (l = await game.audio.play(a, !1));
  } catch (g) {
    console.error(`[${O}] Cinematic sound: failed to play "${n}":`, g);
    return;
  }
  if (!l) {
    console.warn(`[${O}] Cinematic sound: audio helper unavailable for "${n}".`);
    return;
  }
  o && o > 0 && l.fade && l.fade(i, { duration: o, from: 0 }), Mo.set(s, { sound: l, config: e }), console.log(`[${O}] Cinematic sound: playing "${n}" as "${s}" (loop=${r}, vol=${i})`);
}
c(oS, "playLocalSound");
function tc(e) {
  var i, r;
  const t = Mo.get(e);
  if (!t) {
    console.warn(`[${O}] Cinematic sound: no active sound with id "${e}".`);
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, s;
      return (s = (o = t.sound).stop) == null ? void 0 : s.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    console.warn(`[${O}] Cinematic sound: error stopping "${e}":`, o);
  }
  Mo.delete(e);
}
c(tc, "stopCinematicSound");
function Uf() {
  var e, t;
  for (const [n, i] of Mo)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      console.warn(`[${O}] Cinematic sound: error stopping "${n}" during cleanup:`, r);
    }
  Mo.clear();
}
c(Uf, "stopAllCinematicSounds");
function sS(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, a = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return a.beforeAll(() => {
    var l;
    try {
      Ge(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw console.error(`[${O}] Cinematic: error in beforeAll (setup state) on scene ${(l = canvas.scene) == null ? void 0 : l.id}:`, u), u;
    }
  }), Bg(e.timeline, a, t, { skipToStep: r, onStepComplete: o }), { tl: a };
}
c(sS, "buildTimeline");
function jg(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            Ge(r.before, t), hr(r.before, t);
          } catch (o) {
            console.warn(`[${O}] Cinematic: error in skipped parallel before:`, o);
          }
        if (r.after)
          try {
            Ge(r.after, t), hr(r.after, t);
          } catch (o) {
            console.warn(`[${O}] Cinematic: error in skipped parallel after:`, o);
          }
        (n = r.parallel) != null && n.branches && jg(r.parallel.branches, t);
      }
}
c(jg, "applyParallelStatesForSkip");
function Bg(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const a of e) {
    if (a.sound != null) {
      if (r != null && s < r) continue;
      const f = a.sound, { duration: m, loop: h, fireAndForget: g } = f, y = t.step();
      if (y.before(() => {
        oS(f);
      }), m && m > 0)
        if (g) {
          if (h && f.id) {
            const w = f.id, v = m;
            y.before(() => {
              setTimeout(() => tc(w), v);
            });
          }
        } else
          t.delay(m), h && t.step().before(() => {
            tc(f.id);
          });
      continue;
    }
    if (a.stopSound != null) {
      if (r != null && s < r) continue;
      const f = a.stopSound;
      t.step().before(() => {
        tc(f);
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
        jg(a.parallel.branches, n);
        continue;
      }
      const f = a.parallel, m = f.branches.map((h) => (g) => Bg(h, g, n));
      t.parallel(m, {
        join: f.join ?? "all",
        overflow: f.overflow ?? "detach"
      });
      continue;
    }
    if (!a.tweens || !Array.isArray(a.tweens)) {
      console.warn(`[${O}] Cinematic: timeline entry has no tweens array, skipping.`);
      continue;
    }
    if (s++, r != null && s < r) {
      if (a.before)
        try {
          Ge(a.before, n), hr(a.before, n);
        } catch (f) {
          console.warn(`[${O}] Cinematic: error applying skipped step.before:`, f);
        }
      if (a.after)
        try {
          Ge(a.after, n), hr(a.after, n);
        } catch (f) {
          console.warn(`[${O}] Cinematic: error applying skipped step.after:`, f);
        }
      continue;
    }
    const l = s, u = t.step();
    a.before && u.before(() => {
      var f;
      try {
        Ge(a.before, n), hr(a.before, n);
      } catch (m) {
        throw console.error(`[${O}] Cinematic: error in step.before callback on scene ${(f = canvas.scene) == null ? void 0 : f.id}:`, m), m;
      }
    });
    const d = a.duration ?? 500;
    for (const f of a.tweens) {
      const m = qg(f, n);
      m && u.add(m.type, m.params, { ...m.opts, durationMS: d });
    }
    u.after(() => {
      var f;
      try {
        a.after && (Ge(a.after, n), hr(a.after, n)), o == null || o(l);
      } catch (m) {
        throw console.error(`[${O}] Cinematic: error in step.after callback on scene ${(f = canvas.scene) == null ? void 0 : f.id}:`, m), m;
      }
    });
  }
}
c(Bg, "compileCinematicEntries");
function gr(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
c(gr, "validateStateMap");
function Ou(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const s = e[o], a = `${t}[${o}]`;
    if (!(s.delay != null || s.await != null || s.emit != null) && !(s.transitionTo != null || s.sound != null || s.stopSound != null)) {
      if ((r = s.parallel) != null && r.branches) {
        for (let l = 0; l < s.parallel.branches.length; l++)
          Ou(s.parallel.branches[l], `${a}.parallel.branches[${l}]`, n, i);
        continue;
      }
      if (gr(s.before, `${a}.before`, i), gr(s.after, `${a}.after`, i), s.tweens)
        for (let l = 0; l < s.tweens.length; l++) {
          const u = s.tweens[l], d = `${a}.tweens[${l}]`;
          if (!u.type) {
            i.push({ path: d, level: "error", message: "Missing 'type' field" });
            continue;
          }
          const f = Vr(u.type);
          if (!f) {
            i.push({ path: d, level: "error", message: `Unknown tween type: "${u.type}"` });
            continue;
          }
          if (n)
            try {
              const m = qg(u, n);
              m ? f.validate(m.params) : u.target && i.push({ path: d, level: "warn", message: `Target "${u.target}" could not be resolved for compilation` });
            } catch (m) {
              i.push({ path: d, level: "error", message: m.message });
            }
          n && u.target && !n.has(u.target) && i.push({ path: `${d}.target`, level: "warn", message: `Target "${u.target}" is not resolved` });
        }
    }
  }
}
c(Ou, "validateEntries");
function aS(e, t = null) {
  var i;
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    e.entry ? e.segments[e.entry] || n.push({ path: "entry", level: "error", message: `Entry segment "${e.entry}" not found in segments` }) : n.push({ path: "entry", level: "error", message: "Missing 'entry' field" });
    const r = /* @__PURE__ */ new Set();
    let o = e.entry;
    for (; o && typeof o == "string"; ) {
      if (r.has(o)) {
        n.push({ path: `segments.${o}.next`, level: "error", message: `Cycle detected in segment graph at "${o}"` });
        break;
      }
      r.add(o), o = (i = e.segments[o]) == null ? void 0 : i.next;
    }
    for (const [s, a] of Object.entries(e.segments)) {
      const l = `segments.${s}`;
      gr(a.setup, `${l}.setup`, n), gr(a.landing, `${l}.landing`, n), a.timeline && Array.isArray(a.timeline) && Ou(a.timeline, `${l}.timeline`, t, n), a.next && typeof a.next == "string" && !e.segments[a.next] && n.push({ path: `${l}.next`, level: "error", message: `Next segment "${a.next}" not found` });
    }
  } else
    gr(e.setup, "setup", n), gr(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Ou(e.timeline, "timeline", t, n);
  return n;
}
c(aS, "validateCinematicDeep");
const nc = 5, Wf = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
var he, ke, lt, Ke, Pt, so, ku, Ug, Z, et, Ws, We, Ht;
const me = class me {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    N(this, Z);
    N(this, he);
    N(this, ke);
    N(this, lt);
    N(this, Ke);
    var s;
    A(this, he, t ?? me.empty()), A(this, ke, i), A(this, Ke, n);
    const o = (s = p(this, he).cinematics) == null ? void 0 : s[p(this, ke)];
    A(this, lt, r ?? (o == null ? void 0 : o.entry) ?? "main");
  }
  static empty() {
    return {
      version: nc,
      cinematics: {
        default: me.emptyCinematic()
      }
    };
  }
  static emptyCinematic() {
    return {
      trigger: "canvasReady",
      tracking: !0,
      entry: "main",
      segments: {
        main: me.emptySegment()
      }
    };
  }
  static emptySegment() {
    return { timeline: [] };
  }
  /**
   * Migrate a v3 single cinematic object to v4 segment structure.
   * Splits flat timeline at interaction gate boundaries.
   *
   * @param {object} v3Data  A single cinematic: { trigger, tracking, synchronized?, setup?, landing?, timeline }
   * @returns {object}  v4 cinematic: { trigger, tracking, synchronized?, entry, segments }
   */
  static migrateV3toV4(t) {
    var w;
    const { trigger: n, tracking: i, synchronized: r, setup: o, landing: s, timeline: a = [] } = t;
    if (!a.some(
      (v) => {
        var b;
        return v.await != null && Wf.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
      }
    )) {
      const v = a.filter((S) => S.transitionTo == null), b = a.find((S) => S.transitionTo != null), E = { timeline: v };
      if (o && Object.keys(o).length && (E.setup = o), s && Object.keys(s).length && (E.landing = s), b) {
        const S = b.transitionTo;
        S.scene && S.cinematic ? E.next = { segment: S.cinematic, scene: S.scene } : S.cinematic;
      }
      return {
        trigger: n,
        tracking: i,
        ...r ? { synchronized: r } : {},
        entry: "main",
        segments: { main: E }
      };
    }
    const u = {};
    let d = [], f = 1, m = null;
    const h = [];
    function g() {
      const v = `segment-${f++}`, b = { timeline: [...d] };
      return m && (b.gate = m), u[v] = b, h.push(v), d = [], m = null, v;
    }
    c(g, "flushSegment");
    for (const v of a)
      if (v.transitionTo == null) {
        if (v.await != null && Wf.has(((w = v.await) == null ? void 0 : w.event) ?? "click")) {
          g(), m = { ...v.await }, delete m.event, m = { event: v.await.event ?? "click", ...m };
          continue;
        }
        d.push(v);
      }
    (d.length > 0 || m) && g();
    for (let v = 0; v < h.length - 1; v++)
      u[h[v]].next = h[v + 1];
    h.length > 0 && (o && Object.keys(o).length && (u[h[0]].setup = o), s && Object.keys(s).length && (u[h[h.length - 1]].landing = s));
    const y = a.find((v) => v.transitionTo != null);
    if (y && h.length > 0) {
      const v = y.transitionTo, b = u[h[h.length - 1]];
      v.scene && v.cinematic && (b.next = { segment: v.cinematic, scene: v.scene });
    }
    return {
      trigger: n,
      tracking: i,
      ...r ? { synchronized: r } : {},
      entry: h[0] ?? "main",
      segments: u
    };
  }
  /**
   * Migrate a v4 cinematic to v5 step-level duration model.
   * Lifts per-tween duration to the step, removes detach field.
   * Steps with detached tweens become parallel entries.
   *
   * @param {object} v4Data  A single v4 cinematic
   * @returns {object}  v5 cinematic (same shape, timeline entries transformed)
   */
  static migrateV4toV5(t) {
    var i, r;
    if (!t.segments) return t;
    const n = foundry.utils.deepClone(t);
    for (const o of Object.values(n.segments))
      (i = o.timeline) != null && i.length && (o.timeline = I(r = me, Pt, ku).call(r, o.timeline));
    return n;
  }
  static fromScene(t, n = "default") {
    var s;
    const i = t == null ? void 0 : t.getFlag(O, "cinematic");
    let r = i ? foundry.utils.deepClone(i) : null;
    const o = i ? I(s = me, Pt, Ug).call(s, i) : null;
    if (r && (r.version ?? 1) < 3) {
      const { version: a, ...l } = r;
      r = { version: 3, cinematics: { default: l } };
    }
    if (r && r.version === 3) {
      for (const [a, l] of Object.entries(r.cinematics ?? {}))
        r.cinematics[a] = me.migrateV3toV4(l);
      r.version = 4;
    }
    if (r && r.version === 4) {
      for (const [a, l] of Object.entries(r.cinematics ?? {}))
        r.cinematics[a] = me.migrateV4toV5(l);
      r.version = nc;
    }
    return new me(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    if (!p(this, Ke)) return !1;
    const n = t == null ? void 0 : t.getFlag(O, "cinematic");
    return n ? !foundry.utils.objectsEqual(n, p(this, Ke)) : !1;
  }
  // ── Read ──────────────────────────────────────────────────────────────
  get data() {
    return p(this, he);
  }
  get trigger() {
    return p(this, Z, et).trigger;
  }
  get tracking() {
    return p(this, Z, et).tracking;
  }
  get synchronized() {
    return p(this, Z, et).synchronized ?? !1;
  }
  get activeCinematicName() {
    return p(this, ke);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return p(this, Z, et).segments;
  }
  get entry() {
    return p(this, Z, et).entry;
  }
  get activeSegmentName() {
    return p(this, lt);
  }
  get activeSegment() {
    var t;
    return ((t = p(this, Z, et).segments) == null ? void 0 : t[p(this, lt)]) ?? null;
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
    return Object.keys(p(this, he).cinematics);
  }
  switchCinematic(t) {
    if (!p(this, he).cinematics[t]) return this;
    const n = p(this, he).cinematics[t];
    return new me(foundry.utils.deepClone(p(this, he)), {
      loadedHash: p(this, Ke),
      cinematicName: t,
      segmentName: n.entry ?? "main"
    });
  }
  addCinematic(t) {
    if (!t || p(this, he).cinematics[t]) return this;
    const n = foundry.utils.deepClone(p(this, he));
    return n.cinematics[t] = me.emptyCinematic(), new me(n, {
      loadedHash: p(this, Ke),
      cinematicName: t,
      segmentName: "main"
    });
  }
  removeCinematic(t) {
    if (Object.keys(p(this, he).cinematics).length <= 1) return this;
    if (!p(this, he).cinematics[t]) return this;
    const i = foundry.utils.deepClone(p(this, he));
    delete i.cinematics[t];
    const r = p(this, ke) === t ? Object.keys(i.cinematics)[0] : p(this, ke), o = i.cinematics[r];
    return new me(i, {
      loadedHash: p(this, Ke),
      cinematicName: r,
      segmentName: (o == null ? void 0 : o.entry) ?? "main"
    });
  }
  renameCinematic(t, n) {
    if (!t || !n || t === n) return this;
    if (!p(this, he).cinematics[t]) return this;
    if (p(this, he).cinematics[n]) return this;
    const i = foundry.utils.deepClone(p(this, he)), r = {};
    for (const [s, a] of Object.entries(i.cinematics))
      r[s === t ? n : s] = a;
    i.cinematics = r;
    const o = p(this, ke) === t ? n : p(this, ke);
    return new me(i, {
      loadedHash: p(this, Ke),
      cinematicName: o,
      segmentName: p(this, lt)
    });
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return I(this, Z, Ws).call(this, { trigger: t });
  }
  setTracking(t) {
    return I(this, Z, Ws).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return I(this, Z, Ws).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return I(this, Z, We).call(this, { setup: t });
  }
  setLanding(t) {
    return I(this, Z, We).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    var n;
    return (n = p(this, Z, et).segments) != null && n[t] ? new me(foundry.utils.deepClone(p(this, he)), {
      loadedHash: p(this, Ke),
      cinematicName: p(this, ke),
      segmentName: t
    }) : this;
  }
  addSegment(t, n = null) {
    var o;
    if (!t || (o = p(this, Z, et).segments) != null && o[t]) return this;
    const i = foundry.utils.deepClone(p(this, he)), r = i.cinematics[p(this, ke)];
    if (r.segments[t] = me.emptySegment(), n && r.segments[n]) {
      const s = r.segments[n].next;
      r.segments[n].next = t, s && (r.segments[t].next = s);
    }
    return new me(i, {
      loadedHash: p(this, Ke),
      cinematicName: p(this, ke),
      segmentName: t
    });
  }
  removeSegment(t) {
    var a, l;
    if (Object.keys(p(this, Z, et).segments ?? {}).length <= 1) return this;
    if (!((a = p(this, Z, et).segments) != null && a[t])) return this;
    const i = foundry.utils.deepClone(p(this, he)), r = i.cinematics[p(this, ke)], o = r.segments[t].next;
    for (const [, u] of Object.entries(r.segments))
      (u.next === t || typeof u.next == "object" && ((l = u.next) == null ? void 0 : l.segment) === t) && (u.next = o ?? void 0, u.next || delete u.next);
    delete r.segments[t], r.entry === t && (r.entry = Object.keys(r.segments)[0]);
    const s = p(this, lt) === t ? r.entry : p(this, lt);
    return new me(i, {
      loadedHash: p(this, Ke),
      cinematicName: p(this, ke),
      segmentName: s
    });
  }
  renameSegment(t, n) {
    var a, l, u;
    if (!t || !n || t === n) return this;
    if (!((a = p(this, Z, et).segments) != null && a[t])) return this;
    if ((l = p(this, Z, et).segments) != null && l[n]) return this;
    const i = foundry.utils.deepClone(p(this, he)), r = i.cinematics[p(this, ke)], o = {};
    for (const [d, f] of Object.entries(r.segments))
      o[d === t ? n : d] = f;
    r.segments = o;
    for (const [, d] of Object.entries(r.segments))
      d.next === t ? d.next = n : typeof d.next == "object" && ((u = d.next) == null ? void 0 : u.segment) === t && (d.next.segment = n);
    r.entry === t && (r.entry = n);
    const s = p(this, lt) === t ? n : p(this, lt);
    return new me(i, {
      loadedHash: p(this, Ke),
      cinematicName: p(this, ke),
      segmentName: s
    });
  }
  setSegmentGate(t) {
    return I(this, Z, We).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return I(this, Z, We).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return I(this, Z, We).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return I(this, Z, We).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, Z, et).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    const n = [...this.activeSegment.timeline], i = { duration: 1e3, tweens: [] };
    return t < 0 || t >= n.length ? n.push(i) : n.splice(t, 0, i), I(this, Z, We).call(this, { timeline: n });
  }
  addDelay(t = -1, n = 1e3) {
    const i = [...this.activeSegment.timeline], r = { delay: n };
    return t < 0 || t >= i.length ? i.push(r) : i.splice(t, 0, r), I(this, Z, We).call(this, { timeline: i });
  }
  addAwait(t = -1, n = null) {
    return console.warn(`[${O}] CinematicState.addAwait() is deprecated in v4. Use segment gates instead.`), this;
  }
  addEmit(t = -1, n = "") {
    const i = [...this.activeSegment.timeline], r = { emit: n };
    return t < 0 || t >= i.length ? i.push(r) : i.splice(t, 0, r), I(this, Z, We).call(this, { timeline: i });
  }
  addParallel(t = -1) {
    const n = [...this.activeSegment.timeline], i = { parallel: { branches: [[], []], join: "all", overflow: "detach" } };
    return t < 0 || t >= n.length ? n.push(i) : n.splice(t, 0, i), I(this, Z, We).call(this, { timeline: n });
  }
  addTransitionTo(t = -1, n = null) {
    return console.warn(`[${O}] CinematicState.addTransitionTo() is deprecated in v4. Use segment next edges instead.`), this;
  }
  addSound(t = -1, n = null) {
    const i = [...this.activeSegment.timeline], r = { sound: n ?? { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 } };
    return t < 0 || t >= i.length ? i.push(r) : i.splice(t, 0, r), I(this, Z, We).call(this, { timeline: i });
  }
  addStopSound(t = -1, n = "") {
    const i = [...this.activeSegment.timeline], r = { stopSound: n };
    return t < 0 || t >= i.length ? i.push(r) : i.splice(t, 0, r), I(this, Z, We).call(this, { timeline: i });
  }
  moveEntry(t, n) {
    if (t === n) return this;
    const i = [...this.activeSegment.timeline];
    if (t < 0 || t >= i.length) return this;
    if (n < 0 || n >= i.length) return this;
    const [r] = i.splice(t, 1);
    return i.splice(n, 0, r), I(this, Z, We).call(this, { timeline: i });
  }
  removeEntry(t) {
    const n = [...this.activeSegment.timeline];
    return t < 0 || t >= n.length ? this : (n.splice(t, 1), I(this, Z, We).call(this, { timeline: n }));
  }
  updateEntry(t, n) {
    const i = this.activeSegment.timeline.map((r, o) => o !== t ? r : { ...foundry.utils.deepClone(r), ...n });
    return I(this, Z, We).call(this, { timeline: i });
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    const i = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
    return I(this, Z, Ht).call(this, t, (r) => {
      const o = [...r.tweens ?? [], n ?? i];
      return { ...r, tweens: o };
    });
  }
  updateTween(t, n, i) {
    return I(this, Z, Ht).call(this, t, (r) => {
      const o = (r.tweens ?? []).map((s, a) => a !== n ? s : { ...s, ...i });
      return { ...r, tweens: o };
    });
  }
  removeTween(t, n) {
    return I(this, Z, Ht).call(this, t, (i) => {
      const r = (i.tweens ?? []).filter((o, s) => s !== n);
      return { ...i, tweens: r };
    });
  }
  updateStepDuration(t, n) {
    return I(this, Z, Ht).call(this, t, (i) => ({ ...i, duration: Math.max(0, n) }));
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return I(this, Z, Ht).call(this, t, (n) => {
      if (!n.parallel) return n;
      const i = [...n.parallel.branches, []];
      return { ...n, parallel: { ...n.parallel, branches: i } };
    });
  }
  removeBranch(t, n) {
    return I(this, Z, Ht).call(this, t, (i) => {
      if (!i.parallel) return i;
      const r = i.parallel.branches.filter((o, s) => s !== n);
      return r.length < 1 ? i : { ...i, parallel: { ...i.parallel, branches: r } };
    });
  }
  addBranchEntry(t, n, i = null) {
    const r = { duration: 1e3, tweens: [] };
    return I(this, Z, Ht).call(this, t, (o) => {
      if (!o.parallel) return o;
      const s = o.parallel.branches.map((a, l) => l !== n ? a : [...a, i ?? r]);
      return { ...o, parallel: { ...o.parallel, branches: s } };
    });
  }
  removeBranchEntry(t, n, i) {
    return I(this, Z, Ht).call(this, t, (r) => {
      if (!r.parallel) return r;
      const o = r.parallel.branches.map((s, a) => a !== n ? s : s.filter((l, u) => u !== i));
      return { ...r, parallel: { ...r.parallel, branches: o } };
    });
  }
  updateBranchEntry(t, n, i, r) {
    return I(this, Z, Ht).call(this, t, (o) => {
      if (!o.parallel) return o;
      const s = o.parallel.branches.map((a, l) => l !== n ? a : a.map((u, d) => d !== i ? u : { ...foundry.utils.deepClone(u), ...r }));
      return { ...o, parallel: { ...o.parallel, branches: s } };
    });
  }
  moveBranchEntry(t, n, i, r) {
    return i === r ? this : I(this, Z, Ht).call(this, t, (o) => {
      if (!o.parallel) return o;
      const s = o.parallel.branches.map((a, l) => {
        if (l !== n) return a;
        const u = [...a];
        if (i < 0 || i >= u.length || r < 0 || r >= u.length) return a;
        const [d] = u.splice(i, 1);
        return u.splice(r, 0, d), u;
      });
      return { ...o, parallel: { ...o.parallel, branches: s } };
    });
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, he)), version: nc };
    await t.setFlag(O, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(p(this, Z, et));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(p(this, he));
  }
};
he = new WeakMap(), ke = new WeakMap(), lt = new WeakMap(), Ke = new WeakMap(), Pt = new WeakSet(), so = /* @__PURE__ */ c(function(t) {
  const { duration: n, detach: i, ...r } = t;
  return r;
}, "#stripTween"), ku = /* @__PURE__ */ c(function(t) {
  var i, r;
  const n = [];
  for (const o of t) {
    if (o.delay != null || o.await != null || o.emit != null || o.transitionTo != null || o.sound != null || o.stopSound != null) {
      n.push(o);
      continue;
    }
    if ((i = o.parallel) != null && i.branches) {
      const l = o.parallel.branches.map(
        (u) => {
          var d;
          return I(d = me, Pt, ku).call(d, u);
        }
      );
      n.push({ ...o, parallel: { ...o.parallel, branches: l } });
      continue;
    }
    if (!((r = o.tweens) != null && r.length)) {
      n.push({ duration: 500, ...o });
      continue;
    }
    const s = [], a = [];
    for (const l of o.tweens)
      l.detach ? a.push(l) : s.push(l);
    if (a.length === 0) {
      const l = Math.max(500, ...o.tweens.map((f) => f.duration ?? 0)), { tweens: u, ...d } = o;
      n.push({
        ...d,
        duration: l,
        tweens: u.map(I(me, Pt, so))
      });
    } else if (s.length === 0) {
      const l = Math.max(500, ...a.map((f) => f.duration ?? 0)), { tweens: u, ...d } = o;
      n.push({
        ...d,
        duration: l,
        tweens: a.map(I(me, Pt, so))
      });
    } else {
      const l = Math.max(500, ...s.map((m) => m.duration ?? 0)), u = Math.max(500, ...a.map((m) => m.duration ?? 0)), { tweens: d, ...f } = o;
      n.push({
        parallel: {
          branches: [
            [{ ...f, duration: l, tweens: s.map(I(me, Pt, so)) }],
            [{ duration: u, tweens: a.map(I(me, Pt, so)) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return n;
}, "#migrateTimelineV5"), Ug = /* @__PURE__ */ c(function(t) {
  return foundry.utils.deepClone(t);
}, "#computeHash"), Z = new WeakSet(), et = /* @__PURE__ */ c(function() {
  return p(this, he).cinematics[p(this, ke)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
Ws = /* @__PURE__ */ c(function(t) {
  const n = foundry.utils.deepClone(p(this, he));
  return Object.assign(n.cinematics[p(this, ke)], t), new me(n, {
    loadedHash: p(this, Ke),
    cinematicName: p(this, ke),
    segmentName: p(this, lt)
  });
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
We = /* @__PURE__ */ c(function(t) {
  const n = foundry.utils.deepClone(p(this, he)), i = n.cinematics[p(this, ke)].segments[p(this, lt)];
  if (!i) return this;
  Object.assign(i, t);
  for (const [r, o] of Object.entries(i))
    o === void 0 && delete i[r];
  return new me(n, {
    loadedHash: p(this, Ke),
    cinematicName: p(this, ke),
    segmentName: p(this, lt)
  });
}, "#cloneActiveSegment"), /** Mutate a single timeline entry within the active segment. */
Ht = /* @__PURE__ */ c(function(t, n) {
  const i = this.activeSegment;
  if (!i || t < 0 || t >= i.timeline.length) return this;
  const r = i.timeline.map((o, s) => s !== t ? o : n(foundry.utils.deepClone(o)));
  return I(this, Z, We).call(this, { timeline: r });
}, "#mutateEntry"), N(me, Pt), c(me, "CinematicState");
let pn = me;
const Vf = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], Wg = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, lS = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function Gf(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
c(Gf, "soundIdFromPath");
function zf(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
c(zf, "loadAudioDurationMs");
const ai = 40, po = 24, _o = 50, Yf = 50, Li = 60, _i = 10, ic = 16, Vg = 40, Gg = 20, cS = 90, Kf = 70, Xf = 8;
function kl(e) {
  return { stepDuration: Math.max(500, e.duration ?? 500), detachOverflow: 0 };
}
c(kl, "computeStepDurations");
function uS(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      s.delay != null ? o += s.delay : s.await != null || s.emit != null || (s.sound != null ? o += s.sound.fireAndForget ? 0 : s.sound.duration ?? 0 : s.stopSound != null || (o += kl(s).stepDuration));
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
c(uS, "computeParallelDuration");
function Id(e) {
  return e.reduce((t, n) => n.delay != null ? t + n.delay : n.await != null || n.emit != null || n.transitionTo != null ? t : n.sound != null ? t + (n.sound.fireAndForget ? 0 : n.sound.duration ?? 0) : n.stopSound != null ? t : n.parallel != null ? t + uS(n) : t + kl(n).stepDuration, 0);
}
c(Id, "computeTotalDuration");
function dS(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
c(dS, "computeScale");
function zg(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
c(zg, "deriveStepLabel");
function fS(e, t, n, i, r) {
  var u, d;
  const o = [], s = [], a = [];
  let l = t;
  for (let f = 0; f < e.length; f++) {
    const m = e[f], h = `${i}.${f}`, g = r === h;
    if (m.delay != null) {
      const y = Math.max(Gg, m.delay * n);
      o.push({ type: "delay", leftPx: l, widthPx: y, label: `${m.delay}ms`, entryPath: h, selected: g }), l += y;
    } else if (m.await != null) {
      const y = ((u = m.await) == null ? void 0 : u.event) ?? "click", w = y === "tile-click" ? "fa-hand-pointer" : y === "signal" ? "fa-bolt" : "fa-pause";
      o.push({ type: "await", leftPx: l, widthPx: ic, label: y, entryPath: h, selected: g, isGate: !0, gateIcon: w }), ((d = m.await) == null ? void 0 : d.event) === "signal" && a.push({ signal: m.await.signal, centerPx: l + ic / 2 }), l += ic;
    } else if (m.emit != null)
      o.push({ type: "emit", leftPx: l, widthPx: _i, label: "emit", entryPath: h, selected: g, isMarker: !0 }), s.push({ signal: m.emit, centerPx: l + _i / 2 });
    else if (m.sound != null) {
      const y = (m.sound.src || "").split("/").pop() || "Sound", w = m.sound.duration ?? 0;
      if (m.sound.fireAndForget ?? !1)
        o.push({ type: "sound", leftPx: l, widthPx: _i, label: y, entryPath: h, selected: g, isMarker: !0 });
      else {
        const b = w > 0 ? Math.max(Li, w * n) : Li, E = (m.sound.loop ?? !1) && w <= 0;
        o.push({ type: "sound", leftPx: l, widthPx: b, label: y, entryPath: h, selected: g, hasTrailingArrow: E }), l += b;
      }
    } else if (m.stopSound != null)
      o.push({ type: "stopSound", leftPx: l, widthPx: _i, label: "Stop", entryPath: h, selected: g, isMarker: !0 });
    else {
      const { stepDuration: y } = kl(m), w = Math.max(Vg, y * n), v = zg(m);
      o.push({ type: "step", leftPx: l, widthPx: w, label: v, entryPath: h, selected: g }), l += w;
    }
  }
  return { blocks: o, width: l - t, emits: s, awaits: a };
}
c(fS, "computeBranchLane");
function Jf(e) {
  return po + e * ai;
}
c(Jf, "laneIndexToY");
function mS(e, t) {
  const n = [];
  for (const i of e.emits)
    for (const r of e.awaits) {
      if (i.signal !== r.signal) continue;
      const o = i.centerPx, s = Jf(i.laneIndex) + ai / 2, a = r.centerPx, l = Jf(r.laneIndex) + ai / 2, u = l - s, d = (o + a) / 2, f = s + Math.sign(u || 1) * Math.min(40, Math.abs(u) * 0.5 + 20), m = l - Math.sign(u || 1) * Math.min(40, Math.abs(u) * 0.5 + 20);
      n.push({
        pathD: `M ${o} ${s} C ${d} ${f}, ${d} ${m}, ${a} ${l}`,
        signal: i.signal
      });
    }
  return n;
}
c(mS, "computeSignalArcs");
function hS(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const s = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: _o + o * t, label: s });
  }
  return n;
}
c(hS, "computeTimeMarkers");
function gS(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, s = po + ai / 2;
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
    const l = r.entryPath === "landing";
    t.push({ leftPx: o, topPx: s, insertIndex: a, lane: "main", isEnd: l });
  }
  return t;
}
c(gS, "computeInsertionPoints");
function pS(e, { selectedPath: t, windowWidth: n }) {
  const i = Id(e), r = n - 70 - 100, o = dS(i, r), s = [], a = [], l = { emits: [], awaits: [] }, u = [];
  s.push({
    type: "setup",
    leftPx: 0,
    widthPx: _o,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = _o;
  for (let b = 0; b < e.length; b++) {
    const E = e[b], S = `timeline.${b}`, T = t === S;
    if (E.delay != null) {
      const L = Math.max(Gg, E.delay * o);
      s.push({
        type: "delay",
        leftPx: d,
        widthPx: L,
        label: `${E.delay}ms`,
        entryPath: S,
        selected: T
      }), d += L;
    } else if (E.emit != null)
      s.push({
        type: "emit",
        leftPx: d,
        widthPx: _i,
        label: "Emit",
        entryPath: S,
        selected: T,
        isMarker: !0
      }), l.emits.push({
        signal: E.emit,
        centerPx: d + _i / 2,
        laneIndex: 0
      });
    else if (E.sound != null) {
      const L = (E.sound.src || "").split("/").pop() || "Sound", k = E.sound.duration ?? 0;
      if (E.sound.fireAndForget ?? !1) {
        const D = k > 0 ? Math.max(Li, k * o) : Li, x = (E.sound.loop ?? !1) && k <= 0, $ = {
          type: "sound",
          leftPx: d,
          widthPx: D,
          label: L,
          entryPath: S,
          selected: T,
          hasTrailingArrow: x
        };
        let M = !1;
        for (const R of u)
          if (R.rightEdgePx <= d) {
            R.blocks.push($), R.rightEdgePx = d + D, M = !0;
            break;
          }
        M || u.push({
          label: "♫ F&F",
          blocks: [$],
          rightEdgePx: d + D
        });
      } else {
        const D = k > 0 ? Math.max(Li, k * o) : Li, x = (E.sound.loop ?? !1) && k <= 0;
        s.push({
          type: "sound",
          leftPx: d,
          widthPx: D,
          label: L,
          entryPath: S,
          selected: T,
          hasTrailingArrow: x
        }), d += D;
      }
    } else if (E.stopSound != null)
      s.push({
        type: "stopSound",
        leftPx: d,
        widthPx: _i,
        label: "Stop",
        entryPath: S,
        selected: T,
        isMarker: !0
      });
    else if (E.parallel != null) {
      const L = E.parallel.branches ?? [], k = d, _ = [];
      let D = 0;
      for (let $ = 0; $ < L.length; $++) {
        const M = `timeline.${b}.parallel.branches.${$}`, { blocks: R, width: F, emits: q, awaits: H } = fS(L[$], k, o, M, t);
        _.push({ label: `Br ${$ + 1}`, blocks: R }), D = Math.max(D, F);
        const B = a.length * 10 + $ + 1;
        for (const G of q) l.emits.push({ ...G, laneIndex: B });
        for (const G of H) l.awaits.push({ ...G, laneIndex: B });
      }
      const x = Math.max(Li, D);
      s.push({
        type: "parallel",
        leftPx: k,
        widthPx: x,
        label: `${L.length} br`,
        entryPath: S,
        selected: T
      }), a.push({ parallelEntryIndex: b, startPx: k, lanes: _ }), d += x;
    } else {
      const { stepDuration: L } = kl(E), k = Math.max(Vg, L * o), _ = zg(E);
      s.push({
        type: "step",
        leftPx: d,
        widthPx: k,
        label: _,
        entryPath: S,
        selected: T
      }), d += k;
    }
  }
  s.push({
    type: "landing",
    leftPx: d,
    widthPx: Yf,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Yf;
  const f = a.flatMap((b) => b.lanes), m = f.length;
  for (const b of u)
    f.push({ label: b.label, blocks: b.blocks });
  const h = mS(l, f.length), g = [];
  for (let b = 0; b < u.length; b++) {
    const E = m + b;
    for (const S of u[b].blocks) {
      const T = S.leftPx, L = po + ai, k = po + (1 + E) * ai + ai / 2;
      g.push({ x: T, y1: L, y2: k });
    }
  }
  const y = hS(i, o), w = gS(s), v = po + (1 + f.length) * ai;
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: h,
    fafConnectors: g,
    timeMarkers: y,
    insertionPoints: w,
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: v,
    totalDurationMs: i
  };
}
c(pS, "computeLanes");
function yS(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
c(yS, "formatDuration");
function bS(e, t) {
  var h, g, y, w;
  const n = e.segments ?? {}, i = e.entry ?? "main", r = Object.keys(n);
  if (r.length === 0)
    return { nodes: [], edges: [], totalWidthPx: 0 };
  const o = /* @__PURE__ */ new Set(), s = [];
  let a = i;
  for (; a && typeof a == "string" && n[a] && !o.has(a); )
    o.add(a), s.push(a), a = n[a].next;
  for (const v of r)
    o.has(v) || s.push(v);
  const l = [];
  let u = Xf;
  for (const v of s) {
    const b = n[v], E = Id(b.timeline ?? []), S = yS(E), T = v === i, L = v === t, k = !o.has(v), _ = cS;
    l.push({
      name: v,
      durationMs: E,
      durationLabel: S,
      isEntry: T,
      isActive: L,
      isOrphan: k,
      leftPx: u,
      widthPx: _,
      hasGate: !!b.gate,
      gateEvent: ((h = b.gate) == null ? void 0 : h.event) ?? null
    }), u += _ + Kf;
  }
  const d = [], f = new Map(l.map((v) => [v.name, v]));
  for (const v of s) {
    const b = n[v];
    if (!b.next) continue;
    const E = typeof b.next == "string" ? b.next : (g = b.next) == null ? void 0 : g.segment;
    if (!E) continue;
    const S = f.get(v), T = f.get(E);
    if (!S || !T) continue;
    const L = n[E], k = ((y = L == null ? void 0 : L.gate) == null ? void 0 : y.event) ?? null, _ = typeof b.next == "object" && ((w = b.next) == null ? void 0 : w.scene);
    d.push({
      fromName: v,
      toName: E,
      gateLabel: k,
      isCrossScene: _,
      fromRightPx: S.leftPx + S.widthPx,
      toLeftPx: T.leftPx
    });
  }
  const m = u - Kf + Xf;
  return { nodes: l, edges: d, totalWidthPx: m };
}
c(bS, "computeSegmentGraph");
function hi(e) {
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
c(hi, "parseEntryPath");
function pa(e, t) {
  var i, r, o, s;
  const n = hi(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (s = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : s[n.branchEntryIndex] : null : null;
}
c(pa, "getEntryAtPath");
function Qf(e) {
  const t = hi(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
c(Qf, "getTimelineIndexFromPath");
function vS(e) {
  var o, s;
  const t = /* @__PURE__ */ new Set(), i = (o = e.data.cinematics) == null ? void 0 : o[e.activeCinematicName];
  if (!i) return 0;
  function r(a) {
    var l;
    for (const u of a ?? []) {
      if (u.tweens)
        for (const d of u.tweens)
          d.target && t.add(d.target);
      if (u.before) for (const d of Object.keys(u.before)) t.add(d);
      if (u.after) for (const d of Object.keys(u.after)) t.add(d);
      if ((l = u.parallel) != null && l.branches)
        for (const d of u.parallel.branches) r(d);
    }
  }
  if (c(r, "collectFromTimeline"), i.segments)
    for (const a of Object.values(i.segments)) {
      if (a.setup) for (const l of Object.keys(a.setup)) t.add(l);
      if (a.landing) for (const l of Object.keys(a.landing)) t.add(l);
      (s = a.gate) != null && s.target && t.add(a.gate.target), r(a.timeline);
    }
  else {
    if (i.setup) for (const a of Object.keys(i.setup)) t.add(a);
    if (i.landing) for (const a of Object.keys(i.landing)) t.add(a);
    r(i.timeline);
  }
  return t.size;
}
c(vS, "countUniqueTargets");
function wS(e, t) {
  var i, r, o;
  const n = hi(e);
  if (!n) return 0;
  if (n.type === "timeline") {
    let s = 0;
    for (let a = 0; a <= n.index; a++) {
      const l = t.timeline[a];
      l && l.delay == null && l.emit == null && l.parallel == null && l.sound == null && l.stopSound == null && s++;
    }
    return s;
  }
  if (n.type === "branch") {
    const s = ((o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) ?? [];
    let a = 0;
    for (let l = 0; l <= n.branchEntryIndex; l++) {
      const u = s[l];
      u && u.delay == null && u.emit == null && u.sound == null && u.stopSound == null && a++;
    }
    return a;
  }
  return 0;
}
c(wS, "stepNumberForPath");
function ES(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
c(ES, "buildSetupDetail");
function SS(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
c(SS, "buildLandingDetail");
function CS(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
c(CS, "buildDelayDetail");
function TS(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
c(TS, "buildEmitDetail");
function LS(e) {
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
c(LS, "buildSoundDetail");
function IS(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
c(IS, "buildStopSoundDetail");
function OS(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((a, l) => ({
    branchIndex: l,
    label: `Branch ${l + 1}`,
    entries: (a ?? []).map((u, d) => {
      var E, S;
      const f = u.delay != null, m = u.await != null, h = u.emit != null, g = u.sound != null, y = u.stopSound != null, w = !f && !m && !h && !g && !y;
      let v, b;
      return f ? (v = `${u.delay}ms`, b = "delay") : m ? (v = "Await", b = ((E = u.await) == null ? void 0 : E.event) ?? "click") : h ? (v = "Emit", b = u.emit || "(unnamed)") : g ? (v = "Sound", b = (u.sound.src || "").split("/").pop() || "(none)") : y ? (v = "Stop Sound", b = u.stopSound || "(no id)") : (v = "Step", b = `${((S = u.tweens) == null ? void 0 : S.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: m, isEmit: h, isSound: g, isStopSound: y, isStep: w, label: v, sub: b };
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
c(OS, "buildParallelDetail");
function kS(e, t, n, i) {
  const r = Ed(), o = (e.tweens ?? []).map((l, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), m = l.type ?? "tile-prop", h = Vf.find((v) => v.value === m), g = Wg[m], y = (g == null ? void 0 : g.form) ?? "prop", w = l.mode ?? "oklch";
    return {
      tweenIndex: u,
      isExpanded: f,
      type: m,
      typeLabel: (h == null ? void 0 : h.label) ?? l.type ?? "Tile Prop",
      target: l.target ?? "",
      attribute: l.attribute ?? "",
      attributePlaceholder: (g == null ? void 0 : g.placeholder) ?? "",
      value: l.value ?? "",
      easing: l.easing ?? "",
      // Form group flags
      formGroup: y,
      formIsProp: y === "prop",
      formIsParticles: y === "particles",
      formIsCamera: y === "camera",
      formIsLightColor: y === "lightColor",
      formIsLightState: y === "lightState",
      // Camera fields
      camX: l.x ?? "",
      camY: l.y ?? "",
      camScale: l.scale ?? "",
      // Light-color fields
      toColor: l.toColor ?? "#ffffff",
      toAlpha: l.toAlpha ?? "",
      colorMode: w,
      colorModeIsOklch: w === "oklch",
      colorModeIsHsl: w === "hsl",
      colorModeIsRgb: w === "rgb",
      // Light-state fields
      enabled: l.enabled ?? !0,
      typeOptions: Vf.map((v) => ({
        ...v,
        selected: v.value === (l.type ?? "tile-prop")
      })),
      easingOptions: [
        { value: "", label: "(default)", selected: !l.easing },
        ...r.map((v) => ({
          value: v,
          label: v,
          selected: l.easing === v
        }))
      ]
    };
  }), s = Object.keys(e.before ?? {}), a = Object.keys(e.after ?? {});
  return {
    type: "step",
    isStep: !0,
    isDelay: !1,
    stepNumber: wS(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: a.length ? `${a.length} target${a.length !== 1 ? "s" : ""}` : "(none)"
  };
}
c(kS, "buildStepDetail");
function AS(e, { state: t, expandedTweens: n }) {
  const i = hi(e);
  if (!i) return null;
  if (i.type === "setup") return ES(t);
  if (i.type === "landing") return SS(t);
  const r = pa(e, t);
  return r ? r.delay != null ? CS(r) : r.emit != null ? TS(r) : r.sound != null ? LS(r) : r.stopSound != null ? IS(r) : r.parallel != null && i.type === "timeline" ? OS(r) : kS(r, e, n, t) : null;
}
c(AS, "buildDetail");
function MS({ state: e, mutate: t }) {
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
        callback: /* @__PURE__ */ c((n) => {
          var r, o, s, a;
          const i = n.find("#cinematic-import-json").val();
          try {
            const l = JSON.parse(i);
            if (typeof l != "object" || l === null || Array.isArray(l))
              throw new Error("Expected a JSON object");
            if (l.cinematics)
              t(() => new pn(l));
            else if (l.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: l } };
              t(() => new pn(u, { cinematicName: e.activeCinematicName }));
            } else if (l.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: l } };
              t(() => new pn(u, { cinematicName: e.activeCinematicName }));
            } else
              throw new Error("Expected v3/v4 wrapper or single cinematic with 'segments' or 'timeline'");
            (o = (r = ui.notifications) == null ? void 0 : r.info) == null || o.call(r, "Cinematic JSON imported.");
          } catch (l) {
            (a = (s = ui.notifications) == null ? void 0 : s.error) == null || a.call(s, `Import failed: ${l.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "import"
  }).render(!0);
}
c(MS, "showImportDialog");
function ya(e, { state: t, mutate: n }) {
  const i = e === "setup" ? t.setup : t.landing, r = JSON.stringify(i ?? {}, null, 2);
  new Dialog({
    title: `Edit ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${en(r)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ c((o) => {
          var a, l;
          const s = o.find("#cinematic-json-edit").val();
          try {
            const u = JSON.parse(s);
            n(e === "setup" ? (d) => d.setSetup(u) : (d) => d.setLanding(u));
          } catch (u) {
            (l = (a = ui.notifications) == null ? void 0 : a.error) == null || l.call(a, `Invalid JSON: ${u.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
c(ya, "showEditJsonDialog");
function Zf(e, { selectedPath: t, state: n, mutate: i }) {
  const r = pa(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, s = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${en(s)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ c((a) => {
          var u, d;
          const l = a.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(l), m = hi(t);
            (m == null ? void 0 : m.type) === "timeline" ? i((h) => h.updateEntry(m.index, { [e]: f })) : (m == null ? void 0 : m.type) === "branch" && i((h) => h.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { [e]: f }));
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
c(Zf, "showEditStepStateDialog");
function _S({ selectedPath: e, state: t, mutate: n }) {
  const i = hi(e);
  if (!i || i.type !== "timeline") return;
  const r = t.timeline[i.index];
  if (!(r != null && r.parallel)) return;
  const o = JSON.stringify(r.parallel.branches ?? [], null, 2);
  new Dialog({
    title: "Edit Parallel Branches",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON array of branch timelines:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem">${en(o)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ c((s) => {
          var l, u;
          const a = s.find("#cinematic-json-edit").val();
          try {
            const d = JSON.parse(a);
            if (!Array.isArray(d)) throw new Error("Expected an array of branches");
            n((f) => f.updateEntry(i.index, {
              parallel: { ...r.parallel, branches: d }
            }));
          } catch (d) {
            (u = (l = ui.notifications) == null ? void 0 : l.error) == null || u.call(l, `Invalid JSON: ${d.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
c(_S, "showEditParallelJsonDialog");
var Dm, Kn, di, Vs, Yg;
const jt = class jt extends Lt(Tt) {
  constructor(n = {}) {
    super(n);
    N(this, di);
    N(this, Kn, null);
    A(this, Kn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = p(this, di, Vs), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, Kn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((s = p(this, Kn)) == null ? void 0 : s.name) ?? "No scene",
      users: i.map((a) => ({
        ...a,
        statusLabel: a.seen ? "Seen" : "Not seen",
        statusClass: a.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((a) => a.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), I(this, di, Yg).call(this);
  }
};
Kn = new WeakMap(), di = new WeakSet(), Vs = /* @__PURE__ */ c(function() {
  var n, i;
  return (i = (n = game.modules.get(O)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Yg = /* @__PURE__ */ c(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const s = o.dataset.userId;
      if (!s) return;
      const a = p(this, di, Vs);
      a != null && a.resetForUser && (await a.resetForUser((l = p(this, Kn)) == null ? void 0 : l.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = p(this, di, Vs);
    o != null && o.resetForAll && (await o.resetForAll((s = p(this, Kn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), c(jt, "CinematicTrackingApplication"), le(jt, "APP_ID", `${O}-cinematic-tracking`), le(jt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(jt, jt, "DEFAULT_OPTIONS"),
  {
    id: jt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Dm = Se(jt, jt, "DEFAULT_OPTIONS")) == null ? void 0 : Dm.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
)), le(jt, "PARTS", {
  content: {
    template: `modules/${O}/templates/cinematic-tracking.html`
  }
});
let Au = jt;
function xS(e, t) {
  var n, i, r, o, s, a, l, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (a = e.querySelector("[data-action='redo']")) == null || a.addEventListener("click", () => t.redo()), (l = e.querySelector("[data-action='validate']")) == null || l.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new Au({ scene: t.scene }).render(!0);
  });
}
c(xS, "bindToolbarEvents");
function NS(e, t) {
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
          callback: /* @__PURE__ */ c((s) => {
            var l, u, d, f, m, h, g;
            const a = (l = s.find("#cinematic-new-name").val()) == null ? void 0 : l.trim();
            if (!a) {
              (d = (u = ui.notifications) == null ? void 0 : u.warn) == null || d.call(u, "Name cannot be empty.");
              return;
            }
            if (/[.\s]/.test(a)) {
              (m = (f = ui.notifications) == null ? void 0 : f.warn) == null || m.call(f, "Name cannot contain dots or spaces.");
              return;
            }
            if (t.state.listCinematicNames().includes(a)) {
              (g = (h = ui.notifications) == null ? void 0 : h.warn) == null || g.call(h, "Name already exists.");
              return;
            }
            t.mutate((y) => y.addCinematic(a));
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  }), (r = e.querySelector("[data-action='remove-cinematic']")) == null || r.addEventListener("click", () => {
    var l, u;
    if (t.state.listCinematicNames().length <= 1) {
      (u = (l = ui.notifications) == null ? void 0 : l.warn) == null || u.call(l, "Cannot remove the last cinematic.");
      return;
    }
    const a = t.state.activeCinematicName;
    new Dialog({
      title: "Remove Cinematic",
      content: `<p>Remove cinematic "${a}"? This cannot be undone after saving.</p>`,
      buttons: {
        ok: {
          label: "Remove",
          callback: /* @__PURE__ */ c(() => {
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
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${en(s)}" /></label>`,
      buttons: {
        ok: {
          label: "Rename",
          callback: /* @__PURE__ */ c((a) => {
            var u, d, f, m, h, g, y;
            const l = (u = a.find("#cinematic-rename").val()) == null ? void 0 : u.trim();
            if (!l) {
              (f = (d = ui.notifications) == null ? void 0 : d.warn) == null || f.call(d, "Name cannot be empty.");
              return;
            }
            if (/[.\s]/.test(l)) {
              (h = (m = ui.notifications) == null ? void 0 : m.warn) == null || h.call(m, "Name cannot contain dots or spaces.");
              return;
            }
            if (l !== s) {
              if (t.state.listCinematicNames().includes(l)) {
                (y = (g = ui.notifications) == null ? void 0 : g.warn) == null || y.call(g, "Name already exists.");
                return;
              }
              t.mutate((w) => w.renameCinematic(s, l));
            }
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  });
}
c(NS, "bindCinematicSelectorEvents");
function $S(e, t) {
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
        const a = Qf(n), l = Qf(s);
        a != null && l != null && (t.selectedPath === n && t.setSelectedPath(s), t.mutate((u) => u.moveEntry(a, l)));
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
c($S, "bindSwimlaneEvents");
function DS(e, t) {
  var n, i, r, o, s, a, l, u, d, f, m;
  (n = e.querySelector("[data-action='delete-entry']")) == null || n.addEventListener("click", () => {
    const h = t.parseEntryPath(t.selectedPath);
    h && (h.type === "timeline" ? (t.mutate((g) => g.removeEntry(h.index)), t.setSelectedPath(null)) : h.type === "branch" && (t.mutate((g) => g.removeBranchEntry(h.index, h.branchIndex, h.branchEntryIndex)), t.setSelectedPath(null)));
  }), (i = e.querySelector("[data-action='step-duration']")) == null || i.addEventListener("input", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(h.target.value) || 0;
    g.type === "timeline" ? t.mutate((w) => w.updateStepDuration(g.index, y)) : g.type === "branch" && t.mutate((w) => w.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { duration: Math.max(0, y) }));
  }), (r = e.querySelector("[data-action='add-tween']")) == null || r.addEventListener("click", () => {
    const h = t.parseEntryPath(t.selectedPath);
    if (h) {
      if (h.type === "timeline")
        t.mutate((g) => g.addTween(h.index));
      else if (h.type === "branch") {
        const g = t.getEntryAtPath(t.selectedPath);
        if (!g) return;
        const y = { type: "tile-prop", target: "", attribute: "alpha", value: 1 }, w = [...g.tweens ?? [], y];
        t.mutate((v) => v.updateBranchEntry(h.index, h.branchIndex, h.branchEntryIndex, { tweens: w }));
      }
    }
  }), (o = e.querySelector("[data-action='change-delay']")) == null || o.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(h.target.value) || 0;
    g.type === "timeline" ? t.mutate((w) => w.updateEntry(g.index, { delay: y })) : g.type === "branch" && t.mutate((w) => w.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { delay: y }));
  }), (s = e.querySelector("[data-action='edit-setup']")) == null || s.addEventListener("click", () => {
    ya("setup", { state: t.state, mutate: t.mutate });
  }), (a = e.querySelector("[data-action='edit-landing']")) == null || a.addEventListener("click", () => {
    ya("landing", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-before']")) == null || l.addEventListener("click", () => {
    Zf("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    Zf("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (h) => {
    t.mutate((g) => g.setTrigger(h.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (h) => {
    t.mutate((g) => g.setTracking(h.target.checked));
  }), (m = e.querySelector("[data-action='change-synchronized']")) == null || m.addEventListener("change", (h) => {
    t.mutate((g) => g.setSynchronized(h.target.checked));
  });
}
c(DS, "bindDetailPanelEvents");
const Dr = /* @__PURE__ */ new WeakMap(), ba = /* @__PURE__ */ new Set(), va = /* @__PURE__ */ new Set(), em = {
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
function wa(e, t = {}) {
  var g, y, w;
  if (!e) return !1;
  Fr(e);
  const n = t.mode ?? (t.color != null ? "custom" : "hover"), i = em[n] ?? em.hover, r = t.color ?? i.borderColor, o = t.alpha ?? i.borderAlpha, s = t.color ?? i.spriteTint, a = i.spriteAlpha, l = t.pulse ?? i.pulse, u = { border: null, sprite: null, pulseData: null, mode: n }, d = ((g = e.document) == null ? void 0 : g.width) ?? e.w ?? 100, f = ((y = e.document) == null ? void 0 : y.height) ?? e.h ?? 100, m = new PIXI.Graphics();
  m.lineStyle(i.borderWidth, r, o), m.drawRect(0, 0, d, f), e.addChild(m), u.border = m;
  const h = FS(e, s, a);
  if (h && (canvas.controls.debug.addChild(h), va.add(h), u.sprite = h), l && ((w = canvas.app) != null && w.ticker)) {
    const v = {
      elapsed: 0,
      fn: /* @__PURE__ */ c((b) => {
        v.elapsed += b;
        const E = (Math.sin(v.elapsed * 0.05) + 1) / 2;
        u.border && (u.border.alpha = o * (0.4 + 0.6 * E)), u.sprite && (u.sprite.alpha = a * (0.5 + 0.5 * E));
      }, "fn")
    };
    canvas.app.ticker.add(v.fn), u.pulseData = v, ba.add(v);
  }
  return Dr.set(e, u), !0;
}
c(wa, "addHighlight");
function Fr(e) {
  var n, i;
  if (!e) return;
  const t = Dr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), ba.delete(t.pulseData)), t.border && (t.border.parent && t.border.parent.removeChild(t.border), t.border.destroy({ children: !0 })), t.sprite && (t.sprite.parent && t.sprite.parent.removeChild(t.sprite), t.sprite.destroy({ children: !0 }), va.delete(t.sprite)), Dr.delete(e));
}
c(Fr, "removeHighlight");
function Kg(e) {
  return Dr.has(e);
}
c(Kg, "hasHighlight");
function Gs() {
  var t, n, i, r, o, s, a;
  for (const l of ba)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(l.fn);
  ba.clear();
  for (const l of va)
    l.parent && l.parent.removeChild(l), l.destroy({ children: !0 });
  va.clear();
  const e = [
    (i = canvas.tiles) == null ? void 0 : i.placeables,
    (r = canvas.tokens) == null ? void 0 : r.placeables,
    (o = canvas.lighting) == null ? void 0 : o.placeables,
    (s = canvas.drawings) == null ? void 0 : s.placeables,
    (a = canvas.sounds) == null ? void 0 : a.placeables
  ];
  for (const l of e)
    if (l)
      for (const u of l) {
        const d = Dr.get(u);
        d && (d.border && (d.border.parent && d.border.parent.removeChild(d.border), d.border.destroy({ children: !0 })), Dr.delete(u));
      }
}
c(Gs, "clearAllHighlights");
function FS(e, t, n) {
  var o;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture)) return null;
  const r = PIXI.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = n, r.tint = t, r.name = "eidolonPickerHighlight", r;
}
c(FS, "createTintSprite");
let Ii = null;
function Xg(e) {
  var g, y, w;
  Ii && Ii.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, a = /* @__PURE__ */ c((v, b) => {
    var S;
    if (!b) return;
    const E = v.document ?? v;
    (S = v.release) == null || S.call(v), n(E);
  }, "onControl"), l = /* @__PURE__ */ c((v, b) => {
    b ? (r = v, wa(v, { mode: "pick" })) : r === v && (Fr(v), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ c((v) => {
    v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), h());
  }, "onKeydown"), d = /* @__PURE__ */ c((v) => {
    v.preventDefault(), h();
  }, "onContextMenu"), f = Hooks.on(o, a), m = Hooks.on(s, l);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (w = (y = ui.notifications) == null ? void 0 : y.info) == null || w.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function h() {
    var v;
    Ii && (Ii = null, Hooks.off(o, f), Hooks.off(s, m), document.removeEventListener("keydown", u, { capture: !0 }), (v = canvas.stage) == null || v.removeEventListener("rightclick", d), r && (Fr(r), r = null), i == null || i());
  }
  return c(h, "cancel"), Ii = { cancel: h }, { cancel: h };
}
c(Xg, "enterPickMode");
function ao() {
  Ii && Ii.cancel();
}
c(ao, "cancelPickMode");
const PS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: ao,
  enterPickMode: Xg
}, Symbol.toStringTag, { value: "Module" }));
var Fm, Xe, ct, Qo, Xn, Zo, es, vt, Jn, Ie, Jg, Mu, Qg, Zg, ep, _u, xu, tp, np;
const Mt = class Mt extends Lt(Tt) {
  /**
   * @param {object} options
   * @param {string[]} [options.selections]  Initial selections
   * @param {string} [options.placeableType]  "Tile", "Token", etc.
   * @param {(selectors: string[]) => void} [options.onApply]
   * @param {() => void} [options.onCancel]
   */
  constructor(n = {}) {
    super(n);
    N(this, Ie);
    /** @type {string[]} Current selections (selector strings). */
    N(this, Xe, []);
    /** @type {boolean} Whether pick mode is active. */
    N(this, ct, !1);
    /** @type {string} Placeable type (Tile, Token, etc.). */
    N(this, Qo, "Tile");
    /** @type {string} Current tag match mode. */
    N(this, Xn, "any");
    /** @type {((selectors: string[]) => void) | null} */
    N(this, Zo, null);
    /** @type {(() => void) | null} */
    N(this, es, null);
    /** @type {Promise resolve function for the open() API. */
    N(this, vt, null);
    /** @type {PlaceableObject | null} Currently hovered tile in the browser. */
    N(this, Jn, null);
    A(this, Xe, [...n.selections ?? []]), A(this, Qo, n.placeableType ?? "Tile"), A(this, Zo, n.onApply ?? null), A(this, es, n.onCancel ?? null);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var r;
    const n = I(this, Ie, _u).call(this), i = (((r = canvas.tiles) == null ? void 0 : r.placeables) ?? []).map((o, s) => {
      var d, f;
      const a = o.document, l = a.id, u = (d = a.texture) != null && d.src ? a.texture.src.split("/").pop().replace(/\.[^.]+$/, "") : `Tile ${s + 1}`;
      return {
        id: l,
        name: u.length > 20 ? u.slice(0, 18) + "..." : u,
        thumbnailSrc: ((f = a.texture) == null ? void 0 : f.src) ?? null,
        selected: n.has(l)
      };
    });
    return {
      selections: p(this, Xe),
      selectionCount: p(this, Xe).length,
      pickModeActive: p(this, ct),
      tagModeIsAny: p(this, Xn) === "any",
      tagModeIsAll: p(this, Xn) === "all",
      tagPreviewCount: 0,
      tiles: i,
      tileCount: i.length
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), I(this, Ie, Jg).call(this), I(this, Ie, xu).call(this);
  }
  async _onClose(n) {
    return p(this, ct) && (ao(), A(this, ct, !1)), Gs(), p(this, vt) && (p(this, vt).call(this, null), A(this, vt, null)), super._onClose(n);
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
      const r = new Mt({
        ...n,
        onApply: /* @__PURE__ */ c((o) => i(o), "onApply"),
        onCancel: /* @__PURE__ */ c(() => i(null), "onCancel")
      });
      A(r, vt, i), r.render(!0);
    });
  }
};
Xe = new WeakMap(), ct = new WeakMap(), Qo = new WeakMap(), Xn = new WeakMap(), Zo = new WeakMap(), es = new WeakMap(), vt = new WeakMap(), Jn = new WeakMap(), Ie = new WeakSet(), Jg = /* @__PURE__ */ c(function() {
  var o, s, a, l;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='tag-input']"), r = n.querySelector("[data-role='tag-mode']");
  r == null || r.addEventListener("change", (u) => {
    A(this, Xn, u.target.value);
  }), i == null || i.addEventListener("input", () => {
    I(this, Ie, Qg).call(this, n);
  }), i == null || i.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), I(this, Ie, Mu).call(this, n));
  }), (o = n.querySelector("[data-action='add-tag-selector']")) == null || o.addEventListener("click", () => {
    I(this, Ie, Mu).call(this, n);
  }), (s = n.querySelector("[data-action='toggle-pick-mode']")) == null || s.addEventListener("click", () => {
    p(this, ct) ? (ao(), A(this, ct, !1)) : (A(this, ct, !0), Xg({
      placeableType: p(this, Qo),
      onPick: /* @__PURE__ */ c((u) => {
        I(this, Ie, Zg).call(this, u.id);
      }, "onPick"),
      onCancel: /* @__PURE__ */ c(() => {
        A(this, ct, !1), this.render({ force: !0 });
      }, "onCancel")
    })), this.render({ force: !0 });
  }), n.querySelectorAll("[data-action='toggle-tile']").forEach((u) => {
    u.addEventListener("click", () => {
      const d = u.dataset.docId;
      d && I(this, Ie, ep).call(this, d);
    }), u.addEventListener("mouseenter", () => {
      var m, h;
      const d = u.dataset.docId;
      if (!d) return;
      const f = (h = (m = canvas.tiles) == null ? void 0 : m.placeables) == null ? void 0 : h.find((g) => g.document.id === d);
      f && (A(this, Jn, f), wa(f, { mode: "hover" }));
    }), u.addEventListener("mouseleave", () => {
      p(this, Jn) && (Fr(p(this, Jn)), A(this, Jn, null), I(this, Ie, xu).call(this));
    });
  }), n.querySelectorAll("[data-action='remove-selection']").forEach((u) => {
    u.addEventListener("click", () => {
      const d = Number(u.dataset.selectionIndex);
      Number.isNaN(d) || (p(this, Xe).splice(d, 1), this.render({ force: !0 }));
    });
  }), (a = n.querySelector("[data-action='apply']")) == null || a.addEventListener("click", () => {
    I(this, Ie, tp).call(this);
  }), (l = n.querySelector("[data-action='cancel']")) == null || l.addEventListener("click", () => {
    I(this, Ie, np).call(this);
  });
}, "#bindEvents"), // ── Tag helpers ───────────────────────────────────────────────────────
Mu = /* @__PURE__ */ c(function(n) {
  var a;
  const i = n.querySelector("[data-role='tag-input']"), r = (a = i == null ? void 0 : i.value) == null ? void 0 : a.trim();
  if (!r) return;
  const o = r.split(",").map((l) => l.trim()).filter(Boolean);
  if (o.length === 0) return;
  const s = Rg(o, p(this, Xn));
  s && !p(this, Xe).includes(s) && p(this, Xe).push(s), i && (i.value = ""), this.render({ force: !0 });
}, "#addTagSelector"), Qg = /* @__PURE__ */ c(function(n) {
  var f, m;
  const i = n.querySelector("[data-role='tag-input']"), r = n.querySelector("[data-role='tag-preview']");
  if (!i || !r) return;
  const o = i.value.trim();
  if (!o) {
    r.textContent = "";
    return;
  }
  const s = o.split(",").map((h) => h.trim()).filter(Boolean);
  if (s.length === 0) {
    r.textContent = "";
    return;
  }
  const a = window.Tagger ?? ((f = game.modules.get("tagger")) == null ? void 0 : f.api);
  if (!a) {
    r.textContent = "Tagger not available";
    return;
  }
  const l = p(this, Xn) === "any", u = a.getByTag(s, {
    sceneId: (m = canvas.scene) == null ? void 0 : m.id,
    matchAny: l
  }), d = (u == null ? void 0 : u.length) ?? 0;
  r.textContent = `${d} matching placeable(s)`;
}, "#updateTagPreview"), // ── ID selector helpers ──────────────────────────────────────────────
Zg = /* @__PURE__ */ c(function(n) {
  const i = `id:${n}`;
  p(this, Xe).includes(i) || (p(this, Xe).push(i), this.render({ force: !0 }));
}, "#addIdSelector"), ep = /* @__PURE__ */ c(function(n) {
  const i = `id:${n}`, r = p(this, Xe).indexOf(i);
  r >= 0 ? p(this, Xe).splice(r, 1) : p(this, Xe).push(i), this.render({ force: !0 });
}, "#toggleIdSelector"), /**
 * Get the set of document IDs that are currently selected across all selector types.
 * Resolves tag/tags-any/tags-all selectors to find matching document IDs.
 * @returns {Set<string>}
 */
_u = /* @__PURE__ */ c(function() {
  const n = /* @__PURE__ */ new Set();
  for (const i of p(this, Xe)) {
    const r = Ld(i);
    if (r.type === "id") {
      n.add(r.value);
      continue;
    }
    const o = Ol(i);
    if (o != null && o.placeables)
      for (const { doc: s } of o.placeables)
        s != null && s.id && n.add(s.id);
  }
  return n;
}, "#getSelectedIds"), // ── Canvas selection highlights ──────────────────────────────────────
/**
 * Maintain "selected" highlights on canvas tiles that are in the selection list.
 * Clears stale highlights and adds missing ones (skipping the hovered tile).
 */
xu = /* @__PURE__ */ c(function() {
  var r, o;
  const n = I(this, Ie, _u).call(this), i = ((r = canvas.tiles) == null ? void 0 : r.placeables) ?? [];
  for (const s of i) {
    const a = (o = s.document) == null ? void 0 : o.id;
    if (!a) continue;
    const l = n.has(a), u = s === p(this, Jn), d = Kg(s);
    l && !u && !d ? wa(s, { mode: "selected" }) : !l && d && !u && Fr(s);
  }
}, "#refreshSelectionHighlights"), // ── Apply / Cancel ──────────────────────────────────────────────────
tp = /* @__PURE__ */ c(function() {
  var i;
  p(this, ct) && (ao(), A(this, ct, !1)), Gs();
  const n = [...p(this, Xe)];
  (i = p(this, Zo)) == null || i.call(this, n), p(this, vt) && (p(this, vt).call(this, n), A(this, vt, null)), this.close({ force: !0 });
}, "#doApply"), np = /* @__PURE__ */ c(function() {
  var n;
  p(this, ct) && (ao(), A(this, ct, !1)), Gs(), (n = p(this, es)) == null || n.call(this), p(this, vt) && (p(this, vt).call(this, null), A(this, vt, null)), this.close({ force: !0 });
}, "#doCancel"), c(Mt, "PlaceablePickerApplication"), le(Mt, "APP_ID", `${O}-placeable-picker`), le(Mt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Mt, Mt, "DEFAULT_OPTIONS"),
  {
    id: Mt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Fm = Se(Mt, Mt, "DEFAULT_OPTIONS")) == null ? void 0 : Fm.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
)), le(Mt, "PARTS", {
  content: {
    template: `modules/${O}/templates/placeable-picker.html`
  }
});
let Ea = Mt;
function RS(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), s = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", a = s ? [s] : [], l = await Ea.open({ selections: a });
      if (l && l.length > 0) {
        if (r.type === "timeline")
          t.mutate((f) => f.updateTween(r.index, i, { target: l[0] }));
        else if (r.type === "branch") {
          const f = (o.tweens ?? []).map((m, h) => h === i ? { ...m, target: l[0] } : m);
          t.mutate((m) => m.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: f }));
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
          const s = (o.tweens ?? []).filter((a, l) => l !== i);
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
          const l = Wg[a], u = { type: a };
          if (l) {
            const d = l.form ?? "prop";
            d === "prop" || d === "particles" ? Object.assign(u, { attribute: l.attribute, value: l.value }) : d === "camera" ? Object.assign(u, { x: l.x, y: l.y, scale: l.scale }) : d === "lightColor" ? Object.assign(u, { toColor: l.toColor, toAlpha: l.toAlpha, mode: l.mode }) : d === "lightState" && Object.assign(u, { enabled: l.enabled });
          }
          t.queueTweenChange(i, u), t.flushTweenChangesImmediate(), t.render();
        } else
          t.queueTweenChange(i, { [o]: a });
      });
    });
  });
}
c(RS, "bindTweenFieldEvents");
function HS(e, t) {
  var i, r, o, s, a, l, u, d, f, m;
  function n(h, g, y) {
    h.type === "timeline" ? t.mutate((w) => w.updateEntry(h.index, { sound: y })) : h.type === "branch" && t.mutate((w) => w.updateBranchEntry(h.index, h.branchIndex, h.branchEntryIndex, { sound: y }));
  }
  c(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    if (!(y != null && y.sound)) return;
    const w = h.target.value, v = { ...y.sound, src: w };
    v.id || (v.id = Gf(w));
    const b = await zf(w);
    b > 0 && (v.duration = b), n(g, y, v);
  }), (r = e.querySelector("[data-action='pick-sound-src']")) == null || r.addEventListener("click", () => {
    const h = t.parseEntryPath(t.selectedPath);
    if (!h) return;
    const g = t.getEntryAtPath(t.selectedPath);
    if (!(g != null && g.sound)) return;
    new FilePicker({
      type: "audio",
      current: g.sound.src || "",
      callback: /* @__PURE__ */ c(async (w) => {
        const v = { ...g.sound, src: w };
        v.id || (v.id = Gf(w));
        const b = await zf(w);
        b > 0 && (v.duration = b), n(h, g, v);
      }, "callback")
    }).render(!0);
  }), (o = e.querySelector("[data-action='change-sound-id']")) == null || o.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, id: h.target.value || void 0 });
  }), (s = e.querySelector("[data-action='change-sound-volume']")) == null || s.addEventListener("input", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, volume: Number(h.target.value) || 0.8 });
  }), (a = e.querySelector("[data-action='change-sound-loop']")) == null || a.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, loop: h.target.checked });
  }), (l = e.querySelector("[data-action='change-sound-fadein']")) == null || l.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fadeIn: Number(h.target.value) || void 0 });
  }), (u = e.querySelector("[data-action='change-sound-fadeout']")) == null || u.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fadeOut: Number(h.target.value) || void 0 });
  }), (d = e.querySelector("[data-action='change-sound-duration']")) == null || d.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, duration: Number(h.target.value) || 0 });
  }), (f = e.querySelector("[data-action='change-sound-fireandforget']")) == null || f.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fireAndForget: h.target.checked });
  }), (m = e.querySelector("[data-action='change-stopsound-id']")) == null || m.addEventListener("change", (h) => {
    const g = t.parseEntryPath(t.selectedPath);
    g && (g.type === "timeline" ? t.mutate((y) => y.updateEntry(g.index, { stopSound: h.target.value })) : g.type === "branch" && t.mutate((y) => y.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { stopSound: h.target.value })));
  });
}
c(HS, "bindSoundFieldEvents");
function qS(e, t) {
  var n, i, r, o, s;
  (n = e.querySelector("[data-action='change-emit-signal']")) == null || n.addEventListener("change", (a) => {
    const l = t.parseEntryPath(t.selectedPath);
    l && l.type === "timeline" && t.mutate((u) => u.updateEntry(l.index, { emit: a.target.value }));
  }), (i = e.querySelector("[data-action='change-parallel-join']")) == null || i.addEventListener("change", (a) => {
    const l = t.parseEntryPath(t.selectedPath);
    if (!l || l.type !== "timeline") return;
    const u = t.state.timeline[l.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(l.index, { parallel: { ...u.parallel, join: a.target.value } }));
  }), (r = e.querySelector("[data-action='change-parallel-overflow']")) == null || r.addEventListener("change", (a) => {
    const l = t.parseEntryPath(t.selectedPath);
    if (!l || l.type !== "timeline") return;
    const u = t.state.timeline[l.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(l.index, { parallel: { ...u.parallel, overflow: a.target.value } }));
  }), (o = e.querySelector("[data-action='edit-parallel-json']")) == null || o.addEventListener("click", () => {
    _S({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (s = e.querySelector("[data-action='add-branch']")) == null || s.addEventListener("click", () => {
    const a = t.parseEntryPath(t.selectedPath);
    !a || a.type !== "timeline" || t.mutate((l) => l.addBranch(a.index));
  }), e.querySelectorAll("[data-action='remove-branch']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(l) || t.mutate((d) => d.removeBranch(u.index, l));
    });
  }), e.querySelectorAll("[data-action='add-branch-step']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(l) || t.mutate((d) => d.addBranchEntry(u.index, l, { tweens: [] }));
    });
  }), e.querySelectorAll("[data-action='add-branch-delay']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(l) || t.mutate((d) => d.addBranchEntry(u.index, l, { delay: 1e3 }));
    });
  }), e.querySelectorAll("[data-action='add-branch-sound']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(l) || t.mutate((d) => d.addBranchEntry(u.index, l, { sound: { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 } }));
    });
  }), e.querySelectorAll("[data-action='add-branch-stopSound']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(l) || t.mutate((d) => d.addBranchEntry(u.index, l, { stopSound: "" }));
    });
  }), e.querySelectorAll("[data-action='remove-branch-entry']").forEach((a) => {
    a.addEventListener("click", () => {
      const l = Number(a.dataset.branchIndex), u = Number(a.dataset.branchEntryIndex), d = t.parseEntryPath(t.selectedPath);
      !d || d.type !== "timeline" || Number.isNaN(l) || Number.isNaN(u) || t.mutate((f) => f.removeBranchEntry(d.index, l, u));
    });
  });
}
c(qS, "bindSpecialEntryEvents");
function jS(e, t) {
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
            callback: /* @__PURE__ */ c((o) => {
              var s;
              return r((s = o.find("#seg-name").val()) == null ? void 0 : s.trim());
            }, "callback")
          },
          cancel: { label: "Cancel", callback: /* @__PURE__ */ c(() => r(null), "callback") }
        },
        default: "ok",
        close: /* @__PURE__ */ c(() => r(null), "close")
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
              callback: /* @__PURE__ */ c((a) => {
                var l;
                return s((l = a.find("#seg-name").val()) == null ? void 0 : l.trim());
              }, "callback")
            },
            cancel: { label: "Cancel", callback: /* @__PURE__ */ c(() => s(null), "callback") }
          },
          default: "ok",
          close: /* @__PURE__ */ c(() => s(null), "close")
        }).render(!0);
      });
      o && o !== r && t.renameSegment(r, o);
    });
  });
}
c(jS, "bindSegmentGraphEvents");
function BS(e, t) {
  var n, i, r, o, s, a, l;
  (n = e.querySelector("[data-action='change-gate-event']")) == null || n.addEventListener("change", (u) => {
    var f;
    const d = u.target.value;
    if (!d)
      t.setSegmentGate(null);
    else {
      const m = ((f = t.state.activeSegment) == null ? void 0 : f.gate) ?? {};
      t.setSegmentGate({ ...m, event: d });
    }
  }), (i = e.querySelector("[data-action='change-gate-target']")) == null || i.addEventListener("change", (u) => {
    var f;
    const d = (f = t.state.activeSegment) == null ? void 0 : f.gate;
    d && t.setSegmentGate({ ...d, target: u.target.value || void 0 });
  }), (r = e.querySelector("[data-action='pick-gate-target']")) == null || r.addEventListener("click", async () => {
    var f;
    const u = (f = t.state.activeSegment) == null ? void 0 : f.gate;
    if (!u) return;
    const { enterPickMode: d } = await Promise.resolve().then(() => PS);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ c((m) => {
        var y, w;
        const h = (w = (y = m.flags) == null ? void 0 : y.tagger) == null ? void 0 : w.tags, g = h != null && h.length ? `tag:${h[0]}` : `id:${m.id}`;
        t.setSegmentGate({ ...u, target: g });
      }, "onPick")
    });
  });
  for (const [u, d] of [["change-gate-anim-idle", "idle"], ["change-gate-anim-hover", "hover"], ["change-gate-anim-dim", "dim"]])
    (o = e.querySelector(`[data-action='${u}']`)) == null || o.addEventListener("change", (f) => {
      var v;
      const m = (v = t.state.activeSegment) == null ? void 0 : v.gate;
      if (!m) return;
      const h = f.target.value.trim(), g = h ? h.split(",").map((b) => b.trim()).filter(Boolean) : void 0, y = { ...m.animation ?? {} };
      g != null && g.length ? y[d] = g.length === 1 ? g[0] : g : delete y[d];
      const w = { ...m, animation: Object.keys(y).length ? y : void 0 };
      w.animation || delete w.animation, t.setSegmentGate(w);
    });
  (s = e.querySelector("[data-action='change-segment-next']")) == null || s.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (a = e.querySelector("[data-action='edit-segment-setup']")) == null || a.addEventListener("click", () => {
    ya("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-segment-landing']")) == null || l.addEventListener("click", () => {
    ya("landing", { state: t.state, mutate: t.mutate });
  });
}
c(BS, "bindSegmentDetailEvents");
var Pm, ut, Q, wt, Qn, Gt, Et, dt, al, tt, St, ll, An, kr, Dt, ji, Zn, Bi, Y, ip, rp, op, sp, jn, $u, Du, Fu, Pu, ap, Bn, Ru, lp, cp, up, dp, fp, Hu, lo;
const Bt = class Bt extends Lt(Tt) {
  constructor(n = {}) {
    super(n);
    N(this, Y);
    N(this, ut, null);
    N(this, Q, null);
    N(this, wt, null);
    N(this, Qn, /* @__PURE__ */ new Set());
    N(this, Gt, !1);
    N(this, Et, null);
    N(this, dt, null);
    N(this, al, 120);
    N(this, tt, []);
    N(this, St, -1);
    N(this, ll, 50);
    N(this, An, null);
    N(this, kr, null);
    N(this, Dt, null);
    N(this, ji, null);
    N(this, Zn, null);
    N(this, Bi, null);
    A(this, ut, n.scene ?? canvas.scene ?? null), A(this, Q, pn.fromScene(p(this, ut)));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var h, g;
    const n = bS(p(this, Q), p(this, Q).activeSegmentName), i = pS(p(this, Q).timeline, {
      selectedPath: p(this, wt),
      windowWidth: ((h = this.position) == null ? void 0 : h.width) ?? 1100
    }), r = p(this, wt) != null ? AS(p(this, wt), { state: p(this, Q), expandedTweens: p(this, Qn) }) : null, o = p(this, Q).listCinematicNames(), s = p(this, Q).activeCinematicName, l = p(this, Q).listSegmentNames().length > 1, u = p(this, Q).activeSegment, d = (u == null ? void 0 : u.gate) ?? null, f = (u == null ? void 0 : u.next) ?? null, m = typeof f == "string" ? f : (f == null ? void 0 : f.segment) ?? null;
    return {
      // Toolbar
      sceneName: ((g = p(this, ut)) == null ? void 0 : g.name) ?? "No scene",
      dirty: p(this, Gt),
      canUndo: p(this, Y, $u),
      canRedo: p(this, Y, Du),
      // Cinematic selector
      cinematicNames: o,
      activeCinematicName: s,
      cinematicOptions: o.map((y) => ({
        value: y,
        label: y,
        selected: y === s
      })),
      hasMultipleCinematics: o.length > 1,
      // Segment graph
      segmentGraph: n,
      activeSegmentName: p(this, Q).activeSegmentName,
      hasMultipleSegments: l,
      // Swimlane
      timeMarkers: i.timeMarkers,
      mainBlocks: i.mainBlocks,
      subLanes: i.subLanes,
      signalArcs: i.signalArcs,
      fafConnectors: i.fafConnectors,
      totalWidthPx: i.totalWidthPx,
      swimlaneHeightPx: i.swimlaneHeightPx,
      insertionPoints: i.insertionPoints,
      // Detail
      detail: r,
      // Active segment detail
      activeSegmentGate: d,
      activeSegmentNext: m,
      activeSegmentSetupCount: Object.keys((u == null ? void 0 : u.setup) ?? {}).length,
      activeSegmentLandingCount: Object.keys((u == null ? void 0 : u.landing) ?? {}).length,
      // Footer
      trigger: p(this, Q).trigger,
      tracking: p(this, Q).tracking,
      synchronized: p(this, Q).synchronized,
      triggerOptions: lS.map((y) => ({
        ...y,
        selected: y.value === p(this, Q).trigger
      })),
      entryCount: p(this, Q).timeline.length,
      totalDuration: i.totalDurationMs,
      targetCount: vS(p(this, Q)),
      setupCount: Object.keys(p(this, Q).setup ?? {}).length,
      landingCount: Object.keys(p(this, Q).landing ?? {}).length
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    var r, o, s;
    if (super._onRender(n, i), I(this, Y, ip).call(this), !p(this, ji)) {
      const a = (o = (r = game.modules.get(O)) == null ? void 0 : r.api) == null ? void 0 : o.cinematic;
      a != null && a.onPlaybackProgress ? (A(this, ji, a.onPlaybackProgress((l) => I(this, Y, fp).call(this, l))), console.log("[cinematic-editor] Subscribed to playback progress events")) : console.warn("[cinematic-editor] onPlaybackProgress not available on API", a);
    }
    if (p(this, Bi) && ((s = this.element) == null || s.querySelectorAll(".cinematic-editor__segment-node").forEach((a) => {
      a.classList.toggle("cinematic-editor__segment-node--playing", a.dataset.segmentName === p(this, Bi));
    }), p(this, Dt) && p(this, Dt).segmentName === p(this, Q).activeSegmentName)) {
      const a = performance.now() - p(this, Dt).startTime;
      p(this, Dt).durationMs - a > 0 && I(this, Y, Hu).call(this, p(this, Dt).durationMs, p(this, Dt).startTime);
    }
    p(this, An) || (A(this, An, (a) => {
      !a.ctrlKey && !a.metaKey || (a.key === "z" && !a.shiftKey ? (a.preventDefault(), I(this, Y, Fu).call(this)) : (a.key === "z" && a.shiftKey || a.key === "y") && (a.preventDefault(), I(this, Y, Pu).call(this)));
    }), document.addEventListener("keydown", p(this, An)));
  }
  async close(n = {}) {
    if (p(this, dt) && I(this, Y, Bn).call(this), p(this, Gt) && !n.force) {
      const i = await new Promise((r) => {
        new Dialog({
          title: "Unsaved Changes",
          content: "<p>You have unsaved cinematic changes.</p>",
          buttons: {
            save: { label: "Save & Close", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ c(() => r("save"), "callback") },
            discard: { label: "Discard", icon: '<i class="fas fa-trash"></i>', callback: /* @__PURE__ */ c(() => r("discard"), "callback") },
            cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ c(() => r("cancel"), "callback") }
          },
          default: "cancel",
          close: /* @__PURE__ */ c(() => r("cancel"), "close")
        }).render(!0);
      });
      if (i === "cancel") return;
      i === "save" && await I(this, Y, Ru).call(this);
    }
    return super.close(n);
  }
  async _onClose(n) {
    var i;
    return p(this, Et) !== null && (clearTimeout(p(this, Et)), A(this, Et, null)), p(this, An) && (document.removeEventListener("keydown", p(this, An)), A(this, An, null)), (i = p(this, ji)) == null || i.call(this), A(this, ji, null), I(this, Y, lo).call(this), super._onClose(n);
  }
};
ut = new WeakMap(), Q = new WeakMap(), wt = new WeakMap(), Qn = new WeakMap(), Gt = new WeakMap(), Et = new WeakMap(), dt = new WeakMap(), al = new WeakMap(), tt = new WeakMap(), St = new WeakMap(), ll = new WeakMap(), An = new WeakMap(), kr = new WeakMap(), Dt = new WeakMap(), ji = new WeakMap(), Zn = new WeakMap(), Bi = new WeakMap(), Y = new WeakSet(), // ── Event binding ─────────────────────────────────────────────────────
ip = /* @__PURE__ */ c(function() {
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = I(this, Y, rp).call(this);
  xS(n, i), NS(n, i), jS(n, i), $S(n, i), DS(n, i), RS(n, i), HS(n, i), qS(n, i), BS(n, i);
}, "#bindEvents"), rp = /* @__PURE__ */ c(function() {
  const n = this;
  return {
    // State access (read-only getters — closures over `self` for private field access)
    get state() {
      return p(n, Q);
    },
    get selectedPath() {
      return p(n, wt);
    },
    get scene() {
      return p(n, ut);
    },
    get expandedTweens() {
      return p(n, Qn);
    },
    get insertMenuState() {
      return p(n, kr);
    },
    // Mutations
    mutate: /* @__PURE__ */ c((i) => I(this, Y, jn).call(this, i), "mutate"),
    setSelectedPath: /* @__PURE__ */ c((i) => {
      A(this, wt, i), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ c(() => this.render({ force: !0 }), "render"),
    // Cinematic switching (needs full state swap + clear)
    switchCinematic: /* @__PURE__ */ c((i) => {
      p(this, dt) && I(this, Y, Bn).call(this), A(this, Q, p(this, Q).switchCinematic(i)), A(this, wt, null), p(this, Qn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    // Segment management
    selectSegment: /* @__PURE__ */ c((i) => {
      p(this, dt) && I(this, Y, Bn).call(this), A(this, Q, p(this, Q).switchSegment(i)), A(this, wt, null), p(this, Qn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    addSegment: /* @__PURE__ */ c((i) => {
      I(this, Y, jn).call(this, (r) => r.addSegment(i, r.activeSegmentName));
    }, "addSegment"),
    removeSegment: /* @__PURE__ */ c((i) => {
      I(this, Y, jn).call(this, (r) => r.removeSegment(i));
    }, "removeSegment"),
    renameSegment: /* @__PURE__ */ c((i, r) => {
      I(this, Y, jn).call(this, (o) => o.renameSegment(i, r));
    }, "renameSegment"),
    setSegmentGate: /* @__PURE__ */ c((i) => {
      I(this, Y, jn).call(this, (r) => r.setSegmentGate(i));
    }, "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ c((i) => {
      I(this, Y, jn).call(this, (r) => r.setSegmentNext(i));
    }, "setSegmentNext"),
    // Tween debouncing
    queueTweenChange: /* @__PURE__ */ c((i, r) => I(this, Y, ap).call(this, i, r), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ c(() => {
      p(this, dt) && I(this, Y, Bn).call(this);
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ c(() => {
      p(this, Et) !== null && clearTimeout(p(this, Et)), A(this, Et, null), I(this, Y, Bn).call(this);
    }, "flushTweenChangesImmediate"),
    // Path utilities
    parseEntryPath: hi,
    getEntryAtPath: /* @__PURE__ */ c((i) => pa(i, p(this, Q)), "getEntryAtPath"),
    // Insert menu
    showInsertMenu: /* @__PURE__ */ c((i, r, o) => I(this, Y, op).call(this, i, r, o), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ c(() => I(this, Y, sp).call(this), "hideInsertMenu"),
    // Toolbar actions
    save: /* @__PURE__ */ c(() => I(this, Y, Ru).call(this), "save"),
    play: /* @__PURE__ */ c(() => I(this, Y, lp).call(this), "play"),
    resetTracking: /* @__PURE__ */ c(() => I(this, Y, cp).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ c(() => I(this, Y, up).call(this), "exportJSON"),
    validate: /* @__PURE__ */ c(() => I(this, Y, dp).call(this), "validate"),
    importJSON: /* @__PURE__ */ c(() => MS({ state: p(this, Q), mutate: /* @__PURE__ */ c((i) => I(this, Y, jn).call(this, i), "mutate") }), "importJSON"),
    undo: /* @__PURE__ */ c(() => I(this, Y, Fu).call(this), "undo"),
    redo: /* @__PURE__ */ c(() => I(this, Y, Pu).call(this), "redo")
  };
}, "#createEventContext"), // ── Insert menu ───────────────────────────────────────────────────────
op = /* @__PURE__ */ c(function(n, i, r) {
  var l;
  const o = (l = this.element) == null ? void 0 : l.querySelector(".cinematic-editor__insert-menu");
  if (!o) return;
  const s = n.getBoundingClientRect();
  document.body.appendChild(o), o.style.display = "", o.style.position = "fixed", o.style.left = `${s.left}px`;
  const a = o.offsetHeight || 200;
  s.bottom + 4 + a > window.innerHeight ? o.style.top = `${s.top - a - 4}px` : o.style.top = `${s.bottom + 4}px`, A(this, kr, { insertIndex: i, lane: r });
}, "#showInsertMenu"), sp = /* @__PURE__ */ c(function() {
  var i, r;
  const n = document.body.querySelector(".cinematic-editor__insert-menu") ?? ((i = this.element) == null ? void 0 : i.querySelector(".cinematic-editor__insert-menu"));
  if (n) {
    n.style.display = "none";
    const o = (r = this.element) == null ? void 0 : r.querySelector(".cinematic-editor");
    o && n.parentNode !== o && o.appendChild(n);
  }
  A(this, kr, null);
}, "#hideInsertMenu"), // ── State mutation ────────────────────────────────────────────────────
jn = /* @__PURE__ */ c(function(n) {
  A(this, tt, p(this, tt).slice(0, p(this, St) + 1)), p(this, tt).push(p(this, Q)), p(this, tt).length > p(this, ll) && p(this, tt).shift(), A(this, St, p(this, tt).length - 1), A(this, Q, n(p(this, Q))), A(this, Gt, !0), this.render({ force: !0 });
}, "#mutate"), $u = /* @__PURE__ */ c(function() {
  return p(this, St) >= 0;
}, "#canUndo"), Du = /* @__PURE__ */ c(function() {
  return p(this, St) < p(this, tt).length - 1;
}, "#canRedo"), Fu = /* @__PURE__ */ c(function() {
  p(this, Y, $u) && (p(this, St) === p(this, tt).length - 1 && p(this, tt).push(p(this, Q)), A(this, Q, p(this, tt)[p(this, St)]), Rl(this, St)._--, A(this, Gt, !0), this.render({ force: !0 }));
}, "#undo"), Pu = /* @__PURE__ */ c(function() {
  p(this, Y, Du) && (Rl(this, St)._++, A(this, Q, p(this, tt)[p(this, St) + 1]), A(this, Gt, !0), this.render({ force: !0 }));
}, "#redo"), ap = /* @__PURE__ */ c(function(n, i) {
  var r;
  p(this, wt) != null && (A(this, dt, {
    ...p(this, dt) ?? {},
    entryPath: p(this, wt),
    tweenIndex: n,
    patch: { ...((r = p(this, dt)) == null ? void 0 : r.patch) ?? {}, ...i }
  }), p(this, Et) !== null && clearTimeout(p(this, Et)), A(this, Et, setTimeout(() => {
    A(this, Et, null), I(this, Y, Bn).call(this);
  }, p(this, al))));
}, "#queueTweenChange"), Bn = /* @__PURE__ */ c(function() {
  if (!p(this, dt)) return;
  const { entryPath: n, tweenIndex: i, patch: r } = p(this, dt);
  A(this, dt, null);
  const o = hi(n);
  if (o) {
    if (o.type === "timeline")
      A(this, Q, p(this, Q).updateTween(o.index, i, r));
    else if (o.type === "branch") {
      const s = pa(n, p(this, Q));
      if (s) {
        const a = (s.tweens ?? []).map((l, u) => u === i ? { ...l, ...r } : l);
        A(this, Q, p(this, Q).updateBranchEntry(o.index, o.branchIndex, o.branchEntryIndex, { tweens: a }));
      }
    }
    A(this, Gt, !0);
  }
}, "#flushTweenChanges"), Ru = /* @__PURE__ */ c(async function() {
  var n, i, r, o, s, a;
  if (p(this, ut)) {
    if (p(this, dt) && I(this, Y, Bn).call(this), p(this, Q).isStale(p(this, ut))) {
      const l = await new Promise((u) => {
        new Dialog({
          title: "External Changes Detected",
          content: "<p>The scene's cinematic data was modified externally. Overwrite with your changes?</p>",
          buttons: {
            overwrite: { label: "Overwrite", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ c(() => u(!0), "callback") },
            reload: { label: "Reload", icon: '<i class="fas fa-sync"></i>', callback: /* @__PURE__ */ c(() => u("reload"), "callback") },
            cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ c(() => u(!1), "callback") }
          },
          default: "cancel",
          close: /* @__PURE__ */ c(() => u(!1), "close")
        }).render(!0);
      });
      if (l === "reload") {
        A(this, Q, pn.fromScene(p(this, ut), p(this, Q).activeCinematicName)), A(this, Gt, !1), A(this, tt, []), A(this, St, -1), this.render({ force: !0 }), (i = (n = ui.notifications) == null ? void 0 : n.info) == null || i.call(n, "Cinematic reloaded from scene.");
        return;
      }
      if (!l) return;
    }
    try {
      await p(this, Q).save(p(this, ut)), A(this, Q, pn.fromScene(p(this, ut), p(this, Q).activeCinematicName)), A(this, Gt, !1), (o = (r = ui.notifications) == null ? void 0 : r.info) == null || o.call(r, "Cinematic saved."), this.render({ force: !0 });
    } catch (l) {
      console.error(`${O} | Cinematic save failed`, l), (a = (s = ui.notifications) == null ? void 0 : s.error) == null || a.call(s, "Failed to save cinematic data.");
    }
  }
}, "#onSave"), lp = /* @__PURE__ */ c(async function() {
  var i, r, o, s, a;
  const n = (r = (i = game.modules.get(O)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
  if (!(n != null && n.play)) {
    (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "Cinematic API not available.");
    return;
  }
  await n.play((a = p(this, ut)) == null ? void 0 : a.id, p(this, Q).activeCinematicName);
}, "#onPlay"), cp = /* @__PURE__ */ c(async function() {
  var i, r, o, s, a;
  const n = (r = (i = game.modules.get(O)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
  n != null && n.reset && (await n.reset((o = p(this, ut)) == null ? void 0 : o.id, p(this, Q).activeCinematicName), (a = (s = ui.notifications) == null ? void 0 : s.info) == null || a.call(s, "Cinematic tracking reset."));
}, "#onResetTracking"), up = /* @__PURE__ */ c(async function() {
  var i, r;
  const n = JSON.stringify(p(this, Q).toJSON(), null, 2);
  try {
    await navigator.clipboard.writeText(n), (r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, "Cinematic JSON copied to clipboard.");
  } catch {
    new Dialog({
      title: "Cinematic JSON",
      content: `<textarea style="width:100%;height:300px;font-family:monospace;font-size:0.8rem">${en(n)}</textarea>`,
      buttons: { ok: { label: "Close" } }
    }).render(!0);
  }
}, "#onExportJSON"), dp = /* @__PURE__ */ c(function() {
  var l, u;
  const n = p(this, Q).toJSON(), { targets: i, unresolved: r } = ga(n), o = aS(n, i), s = [
    ...r.map((d) => ({ path: "targets", level: "warn", message: `Unresolved target: "${d}"` })),
    ...o
  ];
  if (s.length === 0) {
    (u = (l = ui.notifications) == null ? void 0 : l.info) == null || u.call(l, "Cinematic validation passed — no issues found.");
    return;
  }
  const a = s.map((d) => {
    const f = d.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", m = d.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${f}" style="color:${m};margin-right:0.3rem"></i><strong>${en(d.path)}</strong>: ${en(d.message)}</li>`;
  });
  new Dialog({
    title: "Cinematic Validation",
    content: `<p>${s.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${a.join("")}</ul>`,
    buttons: { ok: { label: "Close" } }
  }).render(!0);
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
fp = /* @__PURE__ */ c(function(n) {
  var i, r, o, s, a, l;
  switch (console.log(`[cinematic-editor] playback event: ${n.type}`, n), n.type) {
    case "segment-start":
      A(this, Bi, n.segmentName), n.segmentName !== p(this, Q).activeSegmentName ? (A(this, Q, p(this, Q).switchSegment(n.segmentName)), A(this, wt, null), p(this, Qn).clear(), this.render({ force: !0 })) : (i = this.element) == null || i.querySelectorAll(".cinematic-editor__segment-node").forEach((u) => {
        u.classList.toggle("cinematic-editor__segment-node--playing", u.dataset.segmentName === n.segmentName);
      });
      break;
    case "gate-wait":
      (o = (r = this.element) == null ? void 0 : r.querySelector(`.cinematic-editor__segment-node[data-segment-name="${CSS.escape(n.segmentName)}"]`)) == null || o.classList.add("cinematic-editor__segment-node--gate-waiting");
      break;
    case "gate-resolved":
      (a = (s = this.element) == null ? void 0 : s.querySelector(`.cinematic-editor__segment-node[data-segment-name="${CSS.escape(n.segmentName)}"]`)) == null || a.classList.remove("cinematic-editor__segment-node--gate-waiting");
      break;
    case "timeline-start":
      A(this, Dt, { segmentName: n.segmentName, startTime: performance.now(), durationMs: n.durationMs }), n.segmentName === p(this, Q).activeSegmentName && I(this, Y, Hu).call(this, n.durationMs);
      break;
    case "timeline-end":
      I(this, Y, lo).call(this), A(this, Dt, null);
      break;
    case "playback-end":
      I(this, Y, lo).call(this), A(this, Dt, null), A(this, Bi, null), (l = this.element) == null || l.querySelectorAll(".cinematic-editor__segment-node--playing, .cinematic-editor__segment-node--gate-waiting").forEach((u) => {
        u.classList.remove("cinematic-editor__segment-node--playing", "cinematic-editor__segment-node--gate-waiting");
      });
      break;
  }
}, "#onPlaybackEvent"), Hu = /* @__PURE__ */ c(function(n, i = null) {
  var u, d;
  I(this, Y, lo).call(this);
  const r = (u = this.element) == null ? void 0 : u.querySelector(".cinematic-editor__playback-cursor"), o = (d = this.element) == null ? void 0 : d.querySelector(".cinematic-editor__swimlane");
  if (console.log(`[cinematic-editor] startCursor: duration=${n}, cursor=${!!r}, swimlane=${!!o}, width=${o == null ? void 0 : o.scrollWidth}`), !r || !o || n <= 0) return;
  r.style.display = "block";
  const s = i ?? performance.now(), a = o.scrollWidth, l = /* @__PURE__ */ c(() => {
    const f = performance.now() - s, m = Math.min(f / n, 1), h = _o + m * (a - _o);
    r.style.left = `${h}px`, m < 1 && A(this, Zn, requestAnimationFrame(l));
  }, "tick");
  A(this, Zn, requestAnimationFrame(l));
}, "#startCursorAnimation"), lo = /* @__PURE__ */ c(function() {
  var i;
  p(this, Zn) && (cancelAnimationFrame(p(this, Zn)), A(this, Zn, null));
  const n = (i = this.element) == null ? void 0 : i.querySelector(".cinematic-editor__playback-cursor");
  n && (n.style.display = "none");
}, "#stopCursorAnimation"), c(Bt, "CinematicEditorApplication"), le(Bt, "APP_ID", `${O}-cinematic-editor`), le(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: Bt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Pm = Se(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : Pm.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
)), le(Bt, "PARTS", {
  content: {
    template: `modules/${O}/templates/cinematic-editor.html`
  }
});
let Nu = Bt;
const mp = /* @__PURE__ */ new Map();
function Oe(e, t) {
  mp.set(e, t);
}
c(Oe, "registerBehaviour");
function zs(e) {
  return mp.get(e);
}
c(zs, "getBehaviour");
function be(e) {
  var t;
  return ((t = e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e.mesh ? e.mesh : e.destroyed || !e.transform ? null : e;
}
c(be, "getAnimationTarget");
function US(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ c((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    i = s(l, a, e + 1 / 3), r = s(l, a, e), o = s(l, a, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
c(US, "hslToInt");
Oe("float", (e, t = {}) => {
  const n = be(e);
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
Oe("pulse", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.minAlpha ?? 0.6, r = t.maxAlpha ?? 1, o = t.speed ?? 0.05, s = n.alpha;
  let a = Math.PI / 2;
  return {
    update(l) {
      a += l * o;
      const u = (Math.sin(a) + 1) / 2;
      n.alpha = i + (r - i) * u;
    },
    detach() {
      n.alpha = s;
    }
  };
});
Oe("scale", (e, t = {}, n) => {
  var b, E, S, T, L, k;
  const i = be(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = It(t.easing ?? "easeOutCubic"), a = i.scale.x, l = i.scale.y, u = a * r, d = l * r, m = !(!!e.mesh || ((b = i.pivot) == null ? void 0 : b.x) || ((E = i.pivot) == null ? void 0 : E.y)), h = m ? (((T = (S = e.document) == null ? void 0 : S.shape) == null ? void 0 : T.width) ?? 0) / 2 : 0, g = m ? (((k = (L = e.document) == null ? void 0 : L.shape) == null ? void 0 : k.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, w = (n == null ? void 0 : n.y) ?? i.position.y;
  let v = 0;
  return {
    update(_) {
      if (v < o) {
        v += _;
        const D = Math.min(v / o, 1), x = s(D), $ = a + (u - a) * x, M = l + (d - l) * x;
        i.scale.x = $, i.scale.y = M, m && (i.position.x = y - h * ($ - a), i.position.y = w - g * (M - l));
      }
    },
    detach() {
      i.scale.x = a, i.scale.y = l, m && (i.position.x = y, i.position.y = w);
    }
  };
});
Oe("glow", (e, t = {}) => {
  var y, w;
  const n = be(e);
  if (!((y = n == null ? void 0 : n.texture) != null && y.baseTexture)) return { update() {
  }, detach() {
  } };
  const i = e.document, r = t.color ?? 4513279, o = t.alpha ?? 0.5, s = t.blur ?? 8, a = t.pulseSpeed ?? 0.03, l = Math.abs(i.width), u = Math.abs(i.height), d = PIXI.Sprite.from(n.texture);
  d.anchor.set(0.5, 0.5), d.scale.set(n.scale.x, n.scale.y), d.position.set(l / 2, u / 2), d.angle = i.rotation ?? 0, d.alpha = o, d.tint = r;
  const f = PIXI.BlurFilter ?? ((w = PIXI.filters) == null ? void 0 : w.BlurFilter), m = new f(s);
  d.filters = [m], e.addChildAt(d, 0);
  const h = n.angle;
  let g = 0;
  return {
    update(v) {
      g += v;
      const b = (Math.sin(g * a) + 1) / 2;
      d.visible = n.visible !== !1, d.alpha = o * (0.5 + 0.5 * b) * (n.alpha ?? 1), d.scale.set(n.scale.x, n.scale.y), d.angle = (i.rotation ?? 0) + (n.angle - h);
    },
    detach() {
      d.parent && d.parent.removeChild(d), d.destroy({ children: !0 });
    }
  };
});
Oe("wobble", (e, t = {}) => {
  const n = be(e);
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
Oe("colorCycle", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 5e-3, r = t.saturation ?? 0.6, o = t.lightness ?? 0.6, s = n.tint;
  let a = 0;
  return {
    update(l) {
      a = (a + l * i) % 1, n.tint = US(a, r, o);
    },
    detach() {
      n.tint = s;
    }
  };
});
Oe("spin", (e, t = {}) => {
  const n = be(e);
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
Oe("bounce", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.02, r = t.amplitude ?? 6, o = It("easeOutBounce"), s = n.position.y;
  let a = 0;
  return {
    update(l) {
      a += l;
      const u = Math.abs(a * i % 2 - 1);
      n.position.y = s + o(u) * r;
    },
    detach() {
      n.position.y = s;
    }
  };
});
Oe("borderTrace", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), a = t.speed ?? 1.5, l = t.length ?? 60, u = t.color ?? 4513279, d = t.alpha ?? 0.8, f = t.lineWidth ?? 2, m = new PIXI.Graphics();
  m.alpha = d, m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2), e.addChildAt(m, 0);
  const h = n.scale.x, g = n.scale.y, y = n.angle;
  let w = 0;
  function v(b) {
    return b = (b % s + s) % s, b < r ? { x: b, y: 0 } : (b -= r, b < o ? { x: r, y: b } : (b -= o, b < r ? { x: r - b, y: o } : (b -= r, { x: 0, y: o - b })));
  }
  return c(v, "perimeterPoint"), {
    update(b) {
      w = (w + b * a) % s, m.visible = n.visible !== !1, m.alpha = d * (n.alpha ?? 1), m.scale.set(n.scale.x / h, n.scale.y / g), m.angle = n.angle - y, m.clear(), m.lineStyle(f, u, 1);
      const E = 16, S = l / E, T = v(w);
      m.moveTo(T.x, T.y);
      for (let L = 1; L <= E; L++) {
        const k = v(w + L * S);
        m.lineTo(k.x, k.y);
      }
    },
    detach() {
      m.parent && m.parent.removeChild(m), m.destroy({ children: !0 });
    }
  };
});
Oe("shimmer", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.speed ?? 1, a = t.bandWidth ?? 40, l = t.alpha ?? 0.15, u = t.pause ?? 120, d = r + o + a, f = d + u * s, m = new PIXI.Container();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics();
  h.alpha = l;
  const g = new PIXI.Graphics();
  g.beginFill(16777215), g.drawRect(0, 0, r, o), g.endFill(), m.addChild(g), h.mask = g, m.addChild(h), e.addChild(m);
  const y = n.scale.x, w = n.scale.y, v = n.angle;
  let b = 0;
  return {
    update(E) {
      if (b = (b + E * s) % f, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / w), m.angle = n.angle - v, h.alpha = l * (n.alpha ?? 1), h.clear(), b < d) {
        const S = b - a;
        h.beginFill(16777215, 1), h.moveTo(S, 0), h.lineTo(S + a, 0), h.lineTo(S + a - o, o), h.lineTo(S - o, o), h.closePath(), h.endFill();
      }
    },
    detach() {
      h.mask = null, m.parent && m.parent.removeChild(m), m.destroy({ children: !0 });
    }
  };
});
Oe("breathe", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.factor ?? 1.03, r = t.speed ?? 0.02, o = n.scale.x, s = n.scale.y;
  let a = 0;
  return {
    update(l) {
      a += l;
      const u = Math.sin(a * r);
      n.scale.x = o * (1 + (i - 1) * u), n.scale.y = s * (1 + (i - 1) * u);
    },
    detach() {
      n.scale.x = o, n.scale.y = s;
    }
  };
});
Oe("tiltFollow", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.maxAngle ?? 3, r = t.smoothing ?? 0.15, o = e.document, s = n.angle;
  let a = 0;
  return {
    update() {
      const l = canvas.mousePosition;
      if (!l) return;
      const u = Math.abs(o.width), d = o.x + u / 2, f = l.x - d, m = Math.max(-i, Math.min(i, f / (u / 2) * i));
      a += (m - a) * r, n.angle = s + a;
    },
    detach() {
      n.angle = s;
    }
  };
});
Oe("slideReveal", (e, t = {}, n) => {
  const i = be(e);
  if (!i) return { update() {
  }, detach() {
  } };
  if (n) return { update() {
  }, detach() {
  } };
  const r = t.offsetX ?? 0, o = t.offsetY ?? 20, s = t.durationFrames ?? 20, a = It(t.easing ?? "easeOutCubic"), l = t.delay ?? 0, u = i.position.x, d = i.position.y, f = i.alpha;
  i.position.x = u + r, i.position.y = d + o, i.alpha = 0;
  let m = -l;
  return {
    update(h) {
      if (m += h, m < 0) return;
      if (m >= s) {
        i.position.x = u, i.position.y = d, i.alpha = f;
        return;
      }
      const g = Math.min(m / s, 1), y = a(g);
      i.position.x = u + r * (1 - y), i.position.y = d + o * (1 - y), i.alpha = f * y;
    },
    detach() {
      i.position.x = u, i.position.y = d, i.alpha = f;
    }
  };
});
Oe("embers", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.count ?? 12, a = t.speed ?? 0.5, l = t.color ?? 16737792, u = t.alpha ?? 0.6, d = t.size ?? 2, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const m = new PIXI.Graphics();
  f.addChild(m), e.addChild(f);
  const h = n.scale.x, g = n.scale.y, y = n.angle, w = [];
  function v() {
    const b = Math.random();
    let E, S;
    return b < 0.7 ? (E = Math.random() * r, S = o) : b < 0.85 ? (E = 0, S = o * 0.5 + Math.random() * o * 0.5) : (E = r, S = o * 0.5 + Math.random() * o * 0.5), {
      x: E,
      y: S,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -a * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return c(v, "spawnParticle"), {
    update(b) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / h, n.scale.y / g), f.angle = n.angle - y, w.length < s && w.push(v());
      for (let E = w.length - 1; E >= 0; E--) {
        const S = w[E];
        if (S.life += b, S.life >= S.maxLife) {
          w.splice(E, 1);
          continue;
        }
        S.x += S.vx * b, S.y += S.vy * b, S.vx += (Math.random() - 0.5) * 0.05 * b;
      }
      m.clear();
      for (const E of w) {
        const S = 1 - E.life / E.maxLife;
        m.beginFill(l, u * S * (n.alpha ?? 1)), m.drawCircle(E.x, E.y, E.size), m.endFill();
      }
    },
    detach() {
      f.parent && f.parent.removeChild(f), f.destroy({ children: !0 });
    }
  };
});
Oe("runeGlow", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), a = t.dots ?? 3, l = t.speed ?? 1.2, u = t.color ?? 4513279, d = t.color2 ?? 8930559, f = t.radius ?? 3, m = t.alpha ?? 0.7, h = new PIXI.Graphics();
  h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2), e.addChildAt(h, 0);
  const g = n.scale.x, y = n.scale.y, w = n.angle, v = [];
  for (let S = 0; S < a; S++)
    v.push({
      phase: S / a * s,
      speedMul: 0.7 + Math.random() * 0.6,
      color: S % 2 === 0 ? u : d
    });
  function b(S) {
    return S = (S % s + s) % s, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  c(b, "perimeterPoint");
  let E = 0;
  return {
    update(S) {
      E += S, h.visible = n.visible !== !1, h.alpha = m * (n.alpha ?? 1), h.scale.set(n.scale.x / g, n.scale.y / y), h.angle = n.angle - w, h.clear();
      for (const T of v) {
        const L = b(T.phase + E * l * T.speedMul);
        h.beginFill(T.color, 1), h.drawCircle(L.x, L.y, f), h.endFill();
      }
    },
    detach() {
      h.parent && h.parent.removeChild(h), h.destroy({ children: !0 });
    }
  };
});
Oe("ripple", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.maxRadius ?? Math.sqrt(r * r + o * o) / 2, a = t.rings ?? 3, l = t.interval ?? 30, u = t.speed ?? 1.5, d = t.color ?? 4513279, f = t.alpha ?? 0.4, m = t.lineWidth ?? 1.5, h = new PIXI.Container();
  h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2);
  const g = new PIXI.Graphics();
  h.addChild(g), e.addChild(h);
  const y = n.scale.x, w = n.scale.y, v = n.angle, b = [];
  let E = 0, S = 0;
  return {
    update(T) {
      E += T, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / w), h.angle = n.angle - v, E >= S && b.length < a && (b.push({ radius: 0, alpha: f }), S = E + l);
      for (let _ = b.length - 1; _ >= 0; _--) {
        const D = b[_];
        D.radius += u * T, D.alpha = f * (1 - D.radius / s), D.radius >= s && b.splice(_, 1);
      }
      g.clear();
      const L = r / 2, k = o / 2;
      for (const _ of b)
        g.lineStyle(m, d, _.alpha * (n.alpha ?? 1)), g.drawCircle(L, k, _.radius);
    },
    detach() {
      h.parent && h.parent.removeChild(h), h.destroy({ children: !0 });
    }
  };
});
Oe("frostEdge", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.segments ?? 20, a = t.maxLength ?? 15, l = t.color ?? 11197951, u = t.alpha ?? 0.5, d = t.growSpeed ?? 0.02, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const m = new PIXI.Graphics(), h = new PIXI.Graphics();
  h.beginFill(16777215), h.drawRect(0, 0, r, o), h.endFill(), f.addChild(h), m.mask = h, f.addChild(m), e.addChild(f);
  const g = n.scale.x, y = n.scale.y, w = n.angle, v = [];
  for (let S = 0; S < s; S++) {
    const T = Math.floor(Math.random() * 4);
    let L, k, _;
    switch (T) {
      case 0:
        L = Math.random() * r, k = 0, _ = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        L = r, k = Math.random() * o, _ = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        L = Math.random() * r, k = o, _ = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        L = 0, k = Math.random() * o, _ = (Math.random() - 0.5) * 0.6;
        break;
    }
    v.push({ sx: L, sy: k, angle: _, targetLength: a * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let b = !1, E = 0;
  return {
    update(S) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - w, b)
        E += S * 0.03;
      else {
        b = !0;
        for (const L of v)
          L.grown || (L.currentLength += (L.targetLength - L.currentLength) * d * S, L.currentLength >= L.targetLength * 0.99 ? (L.currentLength = L.targetLength, L.grown = !0) : b = !1);
      }
      const T = b ? u * (0.7 + 0.3 * Math.sin(E)) : u;
      m.clear(), m.lineStyle(1.5, l, T * (n.alpha ?? 1));
      for (const L of v)
        L.currentLength <= 0 || (m.moveTo(L.sx, L.sy), m.lineTo(L.sx + Math.cos(L.angle) * L.currentLength, L.sy + Math.sin(L.angle) * L.currentLength));
    },
    detach() {
      m.mask = null, f.parent && f.parent.removeChild(f), f.destroy({ children: !0 });
    }
  };
});
Oe("shadowLift", (e, t = {}) => {
  var h, g, y;
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = PIXI.DropShadowFilter ?? ((h = PIXI.filters) == null ? void 0 : h.DropShadowFilter) ?? ((y = (g = globalThis.PIXI) == null ? void 0 : g.filters) == null ? void 0 : y.DropShadowFilter);
  if (!i)
    return console.warn("shadowLift: DropShadowFilter not available in this PIXI build"), { update() {
    }, detach() {
    } };
  const r = t.offsetY ?? 6, o = t.blur ?? 6, s = t.alpha ?? 0.35, a = t.color ?? 0, l = t.durationFrames ?? 12, u = It(t.easing ?? "easeOutCubic"), d = new i();
  d.blur = o, d.alpha = 0, d.color = a, d.quality = 3, d.distance = 0, d.rotation = 90;
  const f = n.filters ? [...n.filters] : [];
  n.filters = [...f, d];
  let m = 0;
  return {
    update(w) {
      if (m < l) {
        m += w;
        const v = Math.min(m / l, 1), b = u(v);
        d.distance = r * b, d.alpha = s * b;
      }
    },
    detach() {
      n.filters && (n.filters = n.filters.filter((w) => w !== d), n.filters.length === 0 && (n.filters = null)), d.destroy();
    }
  };
});
Oe("none", () => ({ update() {
}, detach() {
} }));
Oe("tween-prop", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.attribute ?? "alpha", r = t.from ?? 0.85, o = t.to ?? 1, s = t.period ?? 1500, a = It(t.easing ?? "easeInOutCosine"), u = { alpha: "alpha", rotation: "angle" }[i] ?? i, d = n[u];
  let f = 0;
  return {
    update(m) {
      f += m;
      const h = s / 16.667, g = Math.abs(f / h % 2 - 1), y = a(g);
      n[u] = r + (o - r) * y;
    },
    detach() {
      n[u] = d;
    }
  };
});
Oe("tween-tint", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", s = t.period ?? 3e3, a = It(t.easing ?? "easeInOutCosine"), l = Sd(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), m = n.tint;
  let h = 0;
  return {
    update(g) {
      h += g;
      const y = s / 16.667, w = Math.abs(h / y % 2 - 1), v = a(w), b = l(d, f, v);
      n.tint = u.from(b).valueOf();
    },
    detach() {
      n.tint = m;
    }
  };
});
Oe("tween-scale", (e, t = {}) => {
  const n = be(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.fromScale ?? 0.95, r = t.toScale ?? 1.05, o = t.period ?? 2e3, s = It(t.easing ?? "easeInOutCosine"), a = n.scale.x, l = n.scale.y;
  let u = 0;
  return {
    update(d) {
      u += d;
      const f = o / 16.667, m = Math.abs(u / f % 2 - 1), h = s(m), g = i + (r - i) * h;
      n.scale.set(a * g, l * g);
    },
    detach() {
      n.scale.set(a, l);
    }
  };
});
const eo = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function WS(e) {
  if (!e) return { ...eo };
  const t = /* @__PURE__ */ c((n, i) => n === void 0 ? i : typeof n == "string" ? [n] : typeof n == "object" && !Array.isArray(n) && n.name ? [n] : Array.isArray(n) ? n : i, "normalize");
  return {
    always: t(e.always, eo.always),
    idle: t(e.idle, eo.idle),
    hover: t(e.hover, eo.hover),
    dim: t(e.dim, eo.dim)
  };
}
c(WS, "normalizeConfig");
var Fe, zt, Ct, Yt, ei, ti, Ft, Kt, Mn, $e, hp, Ys, gp, pp, yp, bp, vp, wp;
const Co = class Co {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    N(this, $e);
    N(this, Fe);
    N(this, zt);
    N(this, Ct, null);
    N(this, Yt, []);
    N(this, ei, []);
    N(this, ti, null);
    N(this, Ft, null);
    N(this, Kt, null);
    N(this, Mn, 0);
    A(this, Fe, t), A(this, zt, WS(n));
  }
  /** Current animation state name. */
  get state() {
    return p(this, Ct);
  }
  /**
   * Start animating in the given state.
   * @param {string} [state="idle"]
   */
  start(t = "idle") {
    A(this, Ct, t), A(this, ti, (n) => {
      if (p(this, Fe).destroyed || !p(this, Fe).transform) {
        this.detach();
        return;
      }
      if (!p(this, Ft)) {
        if (I(this, $e, hp).call(this), !p(this, Ft)) return;
        I(this, $e, vp).call(this), I(this, $e, yp).call(this, p(this, Ct));
        return;
      }
      p(this, Kt) && I(this, $e, Ys).call(this);
      for (const i of p(this, ei)) i.update(n);
      for (const i of p(this, Yt)) i.update(n);
      I(this, $e, pp).call(this, n);
    }), canvas.app.ticker.add(p(this, ti));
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
    var f;
    if (t === p(this, Ct)) return;
    if (!p(this, Ft)) {
      A(this, Ct, t);
      return;
    }
    const n = ((f = p(this, Fe).document) == null ? void 0 : f.id) ?? "?", i = be(p(this, Fe)), r = p(this, zt)[p(this, Ct)] ?? p(this, zt).idle ?? ["none"], o = p(this, zt)[t] ?? p(this, zt).idle ?? ["none"], s = r.map((m) => typeof m == "string" ? m : m == null ? void 0 : m.name), a = o.map((m) => typeof m == "string" ? m : m == null ? void 0 : m.name);
    if (console.log(`%c[TileAnimator ${n}] setState: ${p(this, Ct)} → ${t}`, "color: #44DDFF; font-weight: bold"), console.log(`  old behaviours: [${s.join(", ")}]  →  new: [${a.join(", ")}]`), i && console.log(`  mesh BEFORE detach: pos=(${i.position.x.toFixed(2)}, ${i.position.y.toFixed(2)}) scale=(${i.scale.x.toFixed(4)}, ${i.scale.y.toFixed(4)}) alpha=${i.alpha.toFixed(4)} angle=${i.angle.toFixed(2)}`), p(this, Ft)) {
      const m = p(this, Ft);
      console.log(`  canonical: pos=(${m.x.toFixed(2)}, ${m.y.toFixed(2)}) scale=(${m.scaleX.toFixed(4)}, ${m.scaleY.toFixed(4)}) alpha=${m.alpha.toFixed(4)} angle=${m.angle.toFixed(2)}`);
    }
    const l = /* @__PURE__ */ new Map();
    for (let m = 0; m < p(this, Yt).length; m++) {
      const h = r[m], g = typeof h == "string" ? h : h == null ? void 0 : h.name;
      g && l.set(g, p(this, Yt)[m]);
    }
    const u = [], d = /* @__PURE__ */ new Set();
    for (const m of o) {
      const h = typeof m == "string" ? m : m.name;
      l.has(h) && !d.has(h) && d.add(h);
    }
    console.log(`  reused: [${[...d].join(", ")}]  detaching: [${[...l.keys()].filter((m) => !d.has(m)).join(", ")}]`), I(this, $e, gp).call(this);
    for (const [m, h] of l)
      d.has(m) || (h.detach(), i && console.log(`  mesh AFTER detach("${m}"): scale=(${i.scale.x.toFixed(4)}, ${i.scale.y.toFixed(4)}) alpha=${i.alpha.toFixed(4)}`));
    I(this, $e, Ys).call(this), i && console.log(`  mesh AFTER canonical restore: scale=(${i.scale.x.toFixed(4)}, ${i.scale.y.toFixed(4)}) alpha=${i.alpha.toFixed(4)}`);
    for (const m of o) {
      const h = typeof m == "string" ? m : m.name;
      if (l.has(h) && d.has(h))
        u.push(l.get(h)), d.delete(h), console.log(`  → reuse "${h}"`);
      else {
        const g = typeof m == "string" ? void 0 : m, y = zs(h);
        if (!y) {
          console.warn(`TileAnimator: unknown behaviour "${h}"`);
          continue;
        }
        u.push(y(p(this, Fe), g, p(this, Ft))), i && console.log(`  → create "${h}" — mesh after factory: scale=(${i.scale.x.toFixed(4)}, ${i.scale.y.toFixed(4)}) alpha=${i.alpha.toFixed(4)} pos=(${i.position.x.toFixed(2)}, ${i.position.y.toFixed(2)})`);
      }
    }
    if (p(this, Kt)) {
      const m = p(this, Kt);
      console.log(`  blend FROM: pos=(${m.x.toFixed(2)}, ${m.y.toFixed(2)}) scale=(${m.scaleX.toFixed(4)}, ${m.scaleY.toFixed(4)}) alpha=${m.alpha.toFixed(4)}`);
    }
    A(this, Ct, t), A(this, Yt, u);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    p(this, Fe).destroyed || !p(this, Fe).transform ? (A(this, Yt, []), A(this, ei, [])) : (I(this, $e, bp).call(this), I(this, $e, wp).call(this), I(this, $e, Ys).call(this)), A(this, Kt, null), A(this, Ct, null), p(this, ti) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, ti)), A(this, ti, null));
  }
};
Fe = new WeakMap(), zt = new WeakMap(), Ct = new WeakMap(), Yt = new WeakMap(), ei = new WeakMap(), ti = new WeakMap(), Ft = new WeakMap(), Kt = new WeakMap(), Mn = new WeakMap(), $e = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
hp = /* @__PURE__ */ c(function() {
  const t = be(p(this, Fe));
  t && A(this, Ft, {
    x: t.position.x,
    y: t.position.y,
    scaleX: t.scale.x,
    scaleY: t.scale.y,
    angle: t.angle,
    alpha: t.alpha,
    tint: t.tint
  });
}, "#captureCanonical"), Ys = /* @__PURE__ */ c(function() {
  const t = be(p(this, Fe));
  if (!t || !p(this, Ft)) return;
  const n = p(this, Ft);
  t.position.x = n.x, t.position.y = n.y, t.scale.x = n.scaleX, t.scale.y = n.scaleY, t.angle = n.angle, t.alpha = n.alpha, t.tint = n.tint;
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
gp = /* @__PURE__ */ c(function() {
  const t = be(p(this, Fe));
  t && (A(this, Kt, {
    x: t.position.x,
    y: t.position.y,
    scaleX: t.scale.x,
    scaleY: t.scale.y,
    angle: t.angle,
    alpha: t.alpha
  }), A(this, Mn, 0));
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
pp = /* @__PURE__ */ c(function(t) {
  var s, a;
  if (!p(this, Kt)) return;
  A(this, Mn, p(this, Mn) + t);
  const n = Math.min(p(this, Mn) / Co.BLEND_FRAMES, 1);
  if (n >= 1) {
    const l = ((s = p(this, Fe).document) == null ? void 0 : s.id) ?? "?";
    console.log(`%c[TileAnimator ${l}] blend complete`, "color: #88FF88"), A(this, Kt, null);
    return;
  }
  const i = 1 - (1 - n) ** 3, r = be(p(this, Fe));
  if (!r) return;
  const o = p(this, Kt);
  if (p(this, Mn) <= t * 3) {
    const l = ((a = p(this, Fe).document) == null ? void 0 : a.id) ?? "?", u = Math.round(p(this, Mn) / t);
    console.log(`  [blend ${l} f${u}] t=${n.toFixed(3)} eased=${i.toFixed(3)} | behaviour→scale=(${r.scale.x.toFixed(4)},${r.scale.y.toFixed(4)}) alpha=${r.alpha.toFixed(4)} | blendFrom→scale=(${o.scaleX.toFixed(4)},${o.scaleY.toFixed(4)}) alpha=${o.alpha.toFixed(4)}`);
  }
  r.position.x = o.x + (r.position.x - o.x) * i, r.position.y = o.y + (r.position.y - o.y) * i, r.scale.x = o.scaleX + (r.scale.x - o.scaleX) * i, r.scale.y = o.scaleY + (r.scale.y - o.scaleY) * i, r.angle = o.angle + (r.angle - o.angle) * i, r.alpha = o.alpha + (r.alpha - o.alpha) * i, p(this, Mn) <= t * 3 && console.log(`  [blend result] scale=(${r.scale.x.toFixed(4)},${r.scale.y.toFixed(4)}) alpha=${r.alpha.toFixed(4)} pos=(${r.position.x.toFixed(2)},${r.position.y.toFixed(2)})`);
}, "#applyBlend"), yp = /* @__PURE__ */ c(function(t) {
  A(this, Ct, t);
  const n = p(this, zt)[t] ?? p(this, zt).idle ?? ["none"];
  for (const i of n) {
    const r = typeof i == "string" ? i : i.name, o = typeof i == "string" ? void 0 : i, s = zs(r);
    if (!s) {
      console.warn(`TileAnimator: unknown behaviour "${r}"`);
      continue;
    }
    p(this, Yt).push(s(p(this, Fe), o));
  }
}, "#attachBehaviours"), bp = /* @__PURE__ */ c(function() {
  for (const t of p(this, Yt)) t.detach();
  A(this, Yt, []);
}, "#detachBehaviours"), vp = /* @__PURE__ */ c(function() {
  const t = p(this, zt).always ?? [];
  for (const n of t) {
    const i = typeof n == "string" ? n : n.name, r = typeof n == "string" ? void 0 : n, o = zs(i);
    if (!o) {
      console.warn(`TileAnimator: unknown always behaviour "${i}"`);
      continue;
    }
    p(this, ei).push(o(p(this, Fe), r));
  }
}, "#attachAlwaysBehaviours"), wp = /* @__PURE__ */ c(function() {
  for (const t of p(this, ei)) t.detach();
  A(this, ei, []);
}, "#detachAlwaysBehaviours"), c(Co, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
le(Co, "BLEND_FRAMES", 8);
let Qi = Co;
const VS = "cinematic", rc = 5, qu = /* @__PURE__ */ new Set();
function bn(e) {
  for (const t of qu)
    try {
      t(e);
    } catch (n) {
      console.error("[cinematic] playback listener error:", n);
    }
}
c(bn, "emitPlaybackEvent");
function GS(e) {
  return qu.add(e), () => qu.delete(e);
}
c(GS, "onPlaybackProgress");
let qe = null, In = null, yo = null, bo = null, or = 0, Oi = null;
function Od(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
c(Od, "progressFlagKey");
function zS(e, t, n, i) {
  game.user.setFlag(O, Od(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
c(zS, "saveSegmentProgress");
function ju(e, t = "default") {
  game.user.unsetFlag(O, Od(e, t)).catch(() => {
  });
}
c(ju, "clearProgress");
function Ep(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(O, Od(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
c(Ep, "getSavedProgress");
function Zi(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
c(Zi, "seenFlagKey");
function tm(e, t = "default") {
  return !!game.user.getFlag(O, Zi(e, t));
}
c(tm, "hasSeenCinematic");
function YS(e, t) {
  var n;
  if (e == null) return null;
  if (typeof e != "object" || Array.isArray(e))
    return console.warn(`[${O}] Cinematic: invalid data for ${t} (expected object). Ignoring.`), null;
  if (e.trigger !== void 0 && typeof e.trigger != "string")
    return console.warn(`[${O}] Cinematic: invalid 'trigger' on ${t} (expected string). Ignoring.`), null;
  if (e.tracking !== void 0 && typeof e.tracking != "boolean")
    return console.warn(`[${O}] Cinematic: invalid 'tracking' on ${t} (expected boolean). Ignoring.`), null;
  if (e.synchronized !== void 0 && typeof e.synchronized != "boolean")
    return console.warn(`[${O}] Cinematic: invalid 'synchronized' on ${t} (expected boolean). Ignoring.`), null;
  if (e.segments) {
    if (typeof e.segments != "object" || Array.isArray(e.segments))
      return console.warn(`[${O}] Cinematic: invalid 'segments' on ${t} (expected object). Ignoring.`), null;
    for (const [i, r] of Object.entries(e.segments)) {
      if (!r || typeof r != "object" || Array.isArray(r)) {
        console.warn(`[${O}] Cinematic: invalid segment "${i}" on ${t}. Removing.`), delete e.segments[i];
        continue;
      }
      if (r.timeline !== void 0 && !Array.isArray(r.timeline)) {
        console.warn(`[${O}] Cinematic: invalid timeline on segment "${i}" of ${t}. Removing.`), delete e.segments[i];
        continue;
      }
      (n = r.timeline) != null && n.length && (r.timeline = r.timeline.filter((o, s) => !o || typeof o != "object" || Array.isArray(o) ? (console.warn(`[${O}] Cinematic: segment "${i}" timeline[${s}] on ${t} is not a valid object, removing.`), !1) : !0));
    }
    if (Object.keys(e.segments).length === 0)
      return console.warn(`[${O}] Cinematic: no valid segments on ${t}. Ignoring.`), null;
  }
  return e.timeline !== void 0 && !Array.isArray(e.timeline) ? (console.warn(`[${O}] Cinematic: invalid 'timeline' on ${t} (expected array). Ignoring.`), null) : e;
}
c(YS, "validateSingleCinematic");
function Al(e) {
  const t = e ? game.scenes.get(e) : canvas.scene;
  let n = (t == null ? void 0 : t.getFlag(O, VS)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return console.warn(`[${O}] Cinematic: invalid flag data on scene ${t == null ? void 0 : t.id} (expected object). Ignoring.`), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = pn.migrateV3toV4(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = pn.migrateV4toV5(r);
    n.version = rc;
  }
  if (n.version > rc)
    return console.warn(`[${O}] Cinematic: scene ${t == null ? void 0 : t.id} has version ${n.version}, runtime supports up to ${rc}. Skipping.`), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return console.warn(`[${O}] Cinematic: no 'cinematics' map on scene ${t == null ? void 0 : t.id}. Ignoring.`), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = YS(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
c(Al, "getCinematicData");
function Sa(e, t = "default") {
  var i;
  const n = Al(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
c(Sa, "getNamedCinematic");
function KS(e) {
  const t = Al(e);
  return t ? Object.keys(t.cinematics) : [];
}
c(KS, "listCinematicNames");
function XS() {
  return game.ready ? Promise.resolve() : new Promise((e) => Hooks.once("ready", e));
}
c(XS, "waitForReady");
async function JS(e = 1e4) {
  var n, i;
  const t = (i = (n = game.modules.get(O)) == null ? void 0 : n.api) == null ? void 0 : i.tween;
  return t != null && t.Timeline ? t.Timeline : new Promise((r) => {
    const o = Date.now(), s = setTimeout(() => {
      var l, u;
      (u = (l = ui.notifications) == null ? void 0 : l.info) == null || u.call(l, `[${O}] Cinematic: waiting for tween engine...`);
    }, 2e3), a = setInterval(() => {
      var u, d, f, m;
      const l = (d = (u = game.modules.get(O)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
      l != null && l.Timeline ? (clearInterval(a), clearTimeout(s), r(l.Timeline)) : Date.now() - o > e && (clearInterval(a), clearTimeout(s), console.warn(`[${O}] Cinematic: tween API not available after ${e}ms.`), (m = (f = ui.notifications) == null ? void 0 : f.warn) == null || m.call(f, `[${O}] Cinematic: tween engine unavailable — cinematic cannot play.`), r(null));
    }, 200);
  });
}
c(JS, "waitForTweenAPI");
async function Bu(e = 5e3) {
  var t;
  return window.Tagger ?? ((t = game.modules.get("tagger")) == null ? void 0 : t.api) ? !0 : new Promise((n) => {
    const i = Date.now(), r = setInterval(() => {
      var o;
      window.Tagger ?? ((o = game.modules.get("tagger")) == null ? void 0 : o.api) ? (clearInterval(r), n(!0)) : Date.now() - i > e && (clearInterval(r), console.warn(`[${O}] Cinematic: Tagger API not available after ${e}ms.`), n(!1));
    }, 200);
  });
}
c(Bu, "waitForTagger");
async function QS(e, t, n) {
  if (!e || !e.event) return;
  const i = { ...e };
  console.log(`[${O}] Cinematic: waiting for gate: ${e.event}`);
  let r = null;
  if (e.event === "tile-click" && e.target && e.animation) {
    const o = t.get(e.target);
    (o == null ? void 0 : o.kind) === "placeable" && o.placeable && (r = new Qi(o.placeable, e.animation), r.start());
  }
  try {
    if (e.timeout && e.timeout > 0) {
      const o = new Promise((a) => setTimeout(a, e.timeout)), s = wu(i, { signal: n.signal, eventBus: null });
      await Promise.race([s, o]);
    } else
      await wu(i, { signal: n.signal, eventBus: null });
  } finally {
    r && r.detach();
  }
}
c(QS, "processGate");
function Sp(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
c(Sp, "getSegmentOrder");
function Ca(e, t) {
  if (e.setup)
    try {
      Ge(e.setup, t);
    } catch (i) {
      console.warn(`[${O}] Cinematic: error applying cinematic-level setup:`, i);
    }
  const n = Sp(e);
  for (const i of n) {
    const r = e.segments[i];
    if (r.setup)
      try {
        Ge(r.setup, t);
      } catch (o) {
        console.warn(`[${O}] Cinematic: error applying setup for segment "${i}":`, o);
      }
    if (r.landing)
      try {
        Ge(r.landing, t);
      } catch (o) {
        console.warn(`[${O}] Cinematic: error applying landing for segment "${i}":`, o);
      }
  }
  if (e.landing)
    try {
      Ge(e.landing, t);
    } catch (i) {
      console.warn(`[${O}] Cinematic: error applying cinematic-level landing:`, i);
    }
  canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
}
c(Ca, "applyAllSegmentLandingStates");
async function vo(e, t = "default", n = null) {
  var b, E, S, T, L, k, _, D;
  const i = e ?? ((b = canvas.scene) == null ? void 0 : b.id);
  if (!i) return;
  const r = `${i}:${t}`;
  if (n || (n = /* @__PURE__ */ new Set()), n.has(r)) {
    console.warn(`[${O}] Cinematic: circular transition detected at "${r}". Stopping chain.`), (S = (E = ui.notifications) == null ? void 0 : E.warn) == null || S.call(E, "Cinematic: circular transition detected, stopping.");
    return;
  }
  n.add(r), (qe == null ? void 0 : qe.status) === "running" && qe.cancel("replaced"), qe = null, In && (In.abort("replaced"), In = null);
  const o = Sa(i, t);
  if (!o) {
    console.warn(`[${O}] Cinematic: no cinematic "${t}" on scene ${i}.`);
    return;
  }
  const s = await JS();
  if (!s || ((T = canvas.scene) == null ? void 0 : T.id) !== i || (await Bu(), ((L = canvas.scene) == null ? void 0 : L.id) !== i)) return;
  const { targets: a, unresolved: l } = ga(o);
  if (console.log(`[${O}] Cinematic "${t}": resolved ${a.size} targets`), l.length && console.warn(`[${O}] Cinematic "${t}": skipping ${l.length} unresolved: ${l.join(", ")}`), a.size === 0) {
    console.warn(`[${O}] Cinematic "${t}": no targets could be resolved on scene ${i}.`);
    return;
  }
  const u = ZE(o);
  yo = QE(u, a), bo = a;
  const d = Ep(i, t), f = new AbortController();
  In = f;
  const m = o.synchronized === !0 && game.user.isGM, h = Sp(o);
  if (h.length === 0) {
    console.warn(`[${O}] Cinematic "${t}": no segments to execute.`);
    return;
  }
  let g = 0;
  const y = /* @__PURE__ */ new Set();
  if (d) {
    const x = d.completedSegments ?? [];
    for (const M of x) y.add(M);
    const $ = h.indexOf(d.currentSegment);
    $ >= 0 && (g = $, console.log(`[${O}] Cinematic "${t}": resuming from segment "${d.currentSegment}" (${x.length} completed)`));
  }
  if (o.setup)
    try {
      Ge(o.setup, a), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (x) {
      console.error(`[${O}] Cinematic "${t}": error applying cinematic-level setup:`, x);
    }
  for (let x = 0; x < g; x++) {
    const $ = h[x], M = o.segments[$];
    if (M.setup)
      try {
        Ge(M.setup, a);
      } catch (R) {
        console.warn(`[${O}] Cinematic: error applying setup for completed segment "${$}":`, R);
      }
    if (M.landing)
      try {
        Ge(M.landing, a);
      } catch (R) {
        console.warn(`[${O}] Cinematic: error applying landing for completed segment "${$}":`, R);
      }
  }
  let w = !1, v = !1;
  bn({ type: "playback-start", sceneName: ((k = canvas.scene) == null ? void 0 : k.name) ?? i });
  try {
    for (let x = g; x < h.length; x++) {
      if (f.signal.aborted) {
        w = !0;
        break;
      }
      if (((_ = canvas.scene) == null ? void 0 : _.id) !== i) {
        w = !0;
        break;
      }
      const $ = h[x], M = o.segments[$];
      if (console.log(`[${O}] Cinematic "${t}": entering segment "${$}"`), bn({ type: "segment-start", segmentName: $ }), zS(i, t, $, [...y]), M.gate) {
        bn({ type: "gate-wait", segmentName: $, gate: M.gate });
        try {
          await QS(M.gate, a, f);
        } catch (F) {
          if (f.signal.aborted) {
            w = !0;
            break;
          }
          throw F;
        }
        bn({ type: "gate-resolved", segmentName: $ });
      }
      if (f.signal.aborted) {
        w = !0;
        break;
      }
      if (M.setup)
        try {
          Ge(M.setup, a), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
        } catch (F) {
          console.error(`[${O}] Cinematic "${t}": error applying setup for segment "${$}":`, F);
        }
      if ((D = M.timeline) != null && D.length) {
        const F = Id(M.timeline);
        bn({ type: "timeline-start", segmentName: $, durationMs: F });
        const { tl: q } = sS(
          { setup: {}, timeline: M.timeline },
          a,
          s,
          {
            timelineName: `cinematic-${i}-${t}-${$}`,
            onStepComplete: /* @__PURE__ */ c((B) => {
              bn({ type: "step-complete", segmentName: $, stepIndex: B });
            }, "onStepComplete")
          }
        );
        qe = q.run({
          broadcast: m,
          commit: m
        });
        try {
          await new Promise((B, G) => {
            q.onComplete(() => B()), q.onCancel(() => G(new Error("cancelled"))), q.onError((W) => G(new Error(`timeline error: ${W}`)));
            const X = /* @__PURE__ */ c(() => G(new Error("cancelled")), "onAbort");
            f.signal.addEventListener("abort", X, { once: !0 });
          });
        } catch (B) {
          if (B.message === "cancelled" || f.signal.aborted) {
            w = !0;
            break;
          }
          throw B;
        }
        bn({ type: "timeline-end", segmentName: $ });
      }
      if (f.signal.aborted) {
        w = !0;
        break;
      }
      if (M.landing)
        try {
          Ge(M.landing, a), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
        } catch (F) {
          console.error(`[${O}] Cinematic "${t}": error applying landing for segment "${$}":`, F);
        }
      bn({ type: "segment-complete", segmentName: $ }), y.add($);
      const R = M.next;
      if (R && typeof R == "object" && R.scene) {
        const F = R.scene, q = R.segment ?? o.entry;
        console.log(`[${O}] Cinematic "${t}": cross-scene transition to scene ${F}, segment "${q}"`), qe = null, In = null, ju(i, t), Uf(), o.tracking !== !1 && await game.user.setFlag(O, Zi(i, t), !0), Oi = { sceneId: F, cinematicName: t, visitedChain: n };
        const H = game.scenes.get(F);
        H ? H.view() : (console.warn(`[${O}] Cinematic: cross-scene transition target scene "${F}" not found.`), Oi = null);
        return;
      }
    }
  } catch (x) {
    v = !0, console.error(`[${O}] Cinematic "${t}" error on scene ${i}:`, x);
  }
  if (qe = null, In = null, ju(i, t), Uf(), yo = null, bo = null, bn({ type: "playback-end", cancelled: !!w }), w) {
    console.log(`[${O}] Cinematic "${t}" cancelled on scene ${i}.`), Ca(o, a);
    return;
  }
  if (v) {
    Ca(o, a);
    return;
  }
  o.tracking !== !1 && await game.user.setFlag(O, Zi(i, t), !0), console.log(`[${O}] Cinematic "${t}" complete on scene ${i}.`);
}
c(vo, "playCinematic");
async function ZS(e, t = "default") {
  var i;
  const n = e ?? ((i = canvas.scene) == null ? void 0 : i.id);
  n && (await game.user.unsetFlag(O, Zi(n, t)), console.log(`[${O}] Cinematic: cleared seen flag for "${t}" on scene ${n}.`));
}
c(ZS, "resetCinematic");
async function eC(e, t, n = "default") {
  var o;
  if (!game.user.isGM) return;
  const i = e ?? ((o = canvas.scene) == null ? void 0 : o.id);
  if (!i || !t) return;
  const r = game.users.get(t);
  r && (await r.unsetFlag(O, Zi(i, n)), console.log(`[${O}] Cinematic: cleared seen flag for user ${r.name} on "${n}" scene ${i}.`));
}
c(eC, "resetCinematicForUser");
async function tC(e, t = "default") {
  var o;
  if (!game.user.isGM) return;
  const n = e ?? ((o = canvas.scene) == null ? void 0 : o.id);
  if (!n) return;
  const i = Zi(n, t), r = game.users.map((s) => s.getFlag(O, i) ? s.unsetFlag(O, i) : Promise.resolve());
  await Promise.all(r), console.log(`[${O}] Cinematic: cleared seen flag for all users on "${t}" scene ${n}.`);
}
c(tC, "resetCinematicForAll");
function nC(e, t = "default") {
  var r;
  const n = e ?? ((r = canvas.scene) == null ? void 0 : r.id);
  if (!n) return [];
  const i = Zi(n, t);
  return game.users.map((o) => ({
    userId: o.id,
    name: o.name,
    color: o.color ?? "#888888",
    isGM: o.isGM,
    seen: !!o.getFlag(O, i)
  }));
}
c(nC, "getSeenStatus");
function iC(e, t) {
  var i;
  const n = e ?? ((i = canvas.scene) == null ? void 0 : i.id);
  return t ? Sa(n, t) != null : Al(n) != null;
}
c(iC, "hasCinematic");
function rC() {
  if (!yo || !bo) {
    console.warn(`[${O}] Cinematic: no snapshot available for revert.`);
    return;
  }
  (qe == null ? void 0 : qe.status) === "running" && qe.cancel("reverted"), qe = null, In && (In.abort("reverted"), In = null);
  try {
    Ge(yo, bo), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 }), console.log(`[${O}] Cinematic: reverted to pre-cinematic state.`);
  } catch (e) {
    console.error(`[${O}] Cinematic: error during revert:`, e);
  }
  yo = null, bo = null;
}
c(rC, "revertCinematic");
async function oC() {
  const e = ++or;
  if (console.log(`[${O}] Cinematic: canvasReady fired, gen=${e}, game.ready=${game.ready}`), await XS(), e !== or) return;
  console.log(`[${O}] Cinematic: game is ready`);
  const t = canvas.scene;
  if (!t) {
    console.log(`[${O}] Cinematic: no canvas.scene, exiting`);
    return;
  }
  if (Oi && Oi.sceneId === t.id) {
    const o = Oi;
    Oi = null, console.log(`[${O}] Cinematic: picking up pending transition to "${o.cinematicName}" on scene ${t.id}`);
    try {
      await vo(t.id, o.cinematicName, o.visitedChain);
    } catch (s) {
      console.error(`[${O}] Cinematic: error during pending transition playback on scene ${t.id}:`, s);
    }
    return;
  }
  Oi = null;
  const n = Al(t.id);
  if (!n) {
    console.log(`[${O}] Cinematic: no cinematic flag on scene ${t.id}, exiting`);
    return;
  }
  console.log(`[${O}] Cinematic: found ${Object.keys(n.cinematics).length} cinematic(s) on scene ${t.id}`);
  const i = [];
  for (const [o, s] of Object.entries(n.cinematics))
    (!s.trigger || s.trigger === "canvasReady") && i.push({ name: o, data: s });
  if (i.length === 0) {
    console.log(`[${O}] Cinematic: no canvasReady cinematics on scene ${t.id}, exiting`);
    return;
  }
  for (const { name: o } of i) {
    const s = Ep(t.id, o);
    if (e !== or) return;
    if (s) {
      console.log(`[${O}] Cinematic "${o}": found saved progress at segment "${s.currentSegment}", resuming...`);
      try {
        await vo(t.id, o);
      } catch (a) {
        console.error(`[${O}] Cinematic "${o}": error during resumed playback on scene ${t.id}:`, a);
      }
      return;
    }
  }
  let r = null;
  for (const { name: o, data: s } of i)
    if (!(s.tracking !== !1 && tm(t.id, o))) {
      r = { name: o, data: s };
      break;
    }
  if (!r) {
    if (console.log(`[${O}] Cinematic: all canvasReady cinematics already seen on scene ${t.id}`), sC(t.id, i), (qe == null ? void 0 : qe.status) === "running" && qe.cancel("already-seen"), qe = null, await Bu(), e !== or) return;
    for (const { name: o, data: s } of i)
      try {
        const { targets: a } = ga(s);
        Ca(s, a);
      } catch (a) {
        console.error(`[${O}] Cinematic "${o}": error applying landing states (already seen) on scene ${t.id}:`, a);
      }
    canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    return;
  }
  if (e === or && (console.log(`[${O}] Cinematic: playing first unseen cinematic "${r.name}"...`), await Bu(), e === or)) {
    for (const { name: o, data: s } of i) {
      if (o === r.name) continue;
      if (s.tracking !== !1 && tm(t.id, o))
        try {
          const { targets: l } = ga(s);
          Ca(s, l);
        } catch (l) {
          console.error(`[${O}] Cinematic "${o}": error applying landing states (already seen) on scene ${t.id}:`, l);
        }
    }
    try {
      await vo(t.id, r.name);
    } catch (o) {
      console.error(`[${O}] Cinematic "${r.name}": error during playback on scene ${t.id}:`, o);
    }
  }
}
c(oC, "onCanvasReady$3");
function sC(e, t) {
  for (const { name: n } of t)
    ju(e, n);
}
c(sC, "clearAllCanvasReadyProgress");
function aC(e = 3e5) {
  var i;
  const t = (i = game.user.flags) == null ? void 0 : i[O];
  if (!t) return;
  const n = Date.now();
  for (const r of Object.keys(t)) {
    if (!r.startsWith("cinematic-progress-")) continue;
    const o = t[r];
    if (!o || typeof o.timestamp != "number") {
      game.user.unsetFlag(O, r).catch(() => {
      });
      continue;
    }
    n - o.timestamp > e && (console.log(`[${O}] Cinematic: cleaning up stale progress flag "${r}" (age: ${n - o.timestamp}ms)`), game.user.unsetFlag(O, r).catch(() => {
    }));
  }
}
c(aC, "cleanupStaleProgressFlags");
function lC() {
  Hooks.on("getSceneControlButtons", (e) => {
    if (!game.user.isGM) return;
    const t = Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : Object.values(e);
    if (!t.length) return;
    const n = t.find((s) => (s == null ? void 0 : s.name) === "tiles") ?? t.find((s) => (s == null ? void 0 : s.name) === "tokens" || (s == null ? void 0 : s.name) === "token") ?? t[0];
    if (!n) return;
    const i = n.tools, r = "eidolonCinematicEditor";
    if (Array.isArray(i) && i.some((s) => (s == null ? void 0 : s.name) === r) || i instanceof Map && i.has(r)) return;
    const o = {
      name: r,
      title: "Cinematic Editor",
      icon: "fa-solid fa-film",
      button: !0,
      toggle: !1,
      visible: !0,
      onClick: /* @__PURE__ */ c(() => {
        new Nu({ scene: canvas.scene }).render(!0);
      }, "onClick")
    };
    Array.isArray(i) ? i.push(o) : i instanceof Map ? i.set(r, o) : i && typeof i == "object" ? i[r] = o : n.tools = [o];
  });
}
c(lC, "registerEditorButton");
function cC() {
  Hooks.on("canvasReady", oC), lC(), Hooks.once("ready", () => {
    aC();
    const e = game.modules.get(O);
    e.api || (e.api = {}), e.api.cinematic = {
      play: vo,
      reset: ZS,
      resetForUser: eC,
      resetForAll: tC,
      getSeenStatus: nC,
      has: iC,
      get: Sa,
      list: KS,
      revert: rC,
      onPlaybackProgress: GS,
      TileAnimator: Qi,
      registerBehaviour: Oe,
      getBehaviour: zs,
      trigger: /* @__PURE__ */ c(async (t, n, i = "default") => {
        var s;
        const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
        if (!r) return;
        const o = Sa(r, i);
        o && (o.trigger && o.trigger !== t || await vo(r, i));
      }, "trigger")
    }, console.log(`[${O}] Cinematic API registered (v5).`);
  });
}
c(cC, "registerCinematicHooks");
function Uu(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let s = t.x - (e.x + r), a = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const l = Math.toRadians(e.rotation), u = Math.cos(l), d = Math.sin(l), f = u * s + d * a, m = u * a - d * s;
    s = f, a = m;
  }
  return s += r, a += o, s >= 0 && s <= n && a >= 0 && a <= i;
}
c(Uu, "pointWithinTile");
Ll("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var h;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = Ol(e.target);
  if (!((h = r == null ? void 0 : r.placeables) != null && h.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, s = [];
  for (const { placeable: g } of o) {
    const y = new Qi(g, e.animation);
    y.start("idle"), s.push({ placeable: g, animator: y });
  }
  const a = document.getElementById("board");
  let l = null;
  const u = /* @__PURE__ */ c((g) => {
    const y = canvas.activeLayer;
    if (!y) return;
    const w = y.toLocal(g);
    if (!w || isNaN(w.x) || isNaN(w.y)) return;
    let v = !1;
    for (const { placeable: b, animator: E } of s)
      Uu(b.document, w) ? (v = !0, E.state !== "hover" && E.setState("hover")) : E.state === "hover" && E.setState("idle");
    v ? l === null && (l = document.body.style.cursor, document.body.style.cursor = "pointer") : l !== null && (document.body.style.cursor = l, l = null);
  }, "onPointerMove");
  a == null || a.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ c((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const w = y.toLocal(g);
    isNaN(w.x) || isNaN(w.y) || !o.filter(({ doc: b }) => Uu(b, w)).sort((b, E) => (E.doc.sort ?? 0) - (b.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), m(), n());
  }, "onPointerDown");
  a == null || a.addEventListener("pointerdown", d, { capture: !0 });
  const f = /* @__PURE__ */ c(() => {
    m(), i(t.signal.reason ?? "aborted");
  }, "onAbort");
  t.signal.addEventListener("abort", f, { once: !0 });
  function m() {
    a == null || a.removeEventListener("pointerdown", d, { capture: !0 }), a == null || a.removeEventListener("pointermove", u), t.signal.removeEventListener("abort", f);
    for (const { animator: g } of s)
      g.detach();
    l !== null ? (document.body.style.cursor = l, l = null) : document.body.style.cursor = "";
  }
  c(m, "cleanup");
}) : Promise.reject(new Error('await tile-click: "target" is required')));
cC();
function uC() {
  Hooks.once("ready", () => {
    const e = game.modules.get(O);
    e.api || (e.api = {}), e.api.picker = {
      /** Open the picker window. Returns Promise<string[] | null>. */
      open: /* @__PURE__ */ c((t) => Ea.open(t), "open"),
      /** Resolve a selector string to documents. */
      resolveSelector: Ol,
      /** Parse a selector string into { type, value }. */
      parseSelector: Ld,
      /** Build a selector string from { type, value }. */
      buildSelector: zE,
      /** Build a tag selector from tags array + mode. */
      buildTagSelector: Rg,
      /** Canvas highlight utilities. */
      highlight: {
        add: wa,
        remove: Fr,
        has: Kg,
        clearAll: Gs
      }
    }, console.log(`[${O}] Placeable Picker API registered.`);
  });
}
c(uC, "registerPlaceablePickerHooks");
uC();
const to = "canvas-popup", dC = 100;
function fC(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
c(fC, "canvasToScreen");
function mC() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
c(mC, "getZoom");
function oc(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
c(oc, "resolveUnit");
function hC(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 0 && (e.contains(r.target) || t());
  }
  return c(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
c(hC, "attachClickOutside");
function gC(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 2 && (e.contains(r.target) || t());
  }
  return c(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
c(gC, "attachRightClickOutside");
function pC(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return c(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
c(pC, "attachEscape");
const sc = /* @__PURE__ */ new Set(), Ss = 8, nm = 0.5, Qd = class Qd {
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
    this._anchor = this._resolveAnchor(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._listeners = /* @__PURE__ */ new Map(), this._hookId = null, this._tickerFn = null, this._lastScreenPos = { x: -99999, y: -99999 };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    var o;
    if (this.isOpen) return this;
    const t = document.createElement("div");
    t.className = to, this._cssClass && t.classList.add(...this._cssClass.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = dC;
    const n = document.createElement("div");
    n.className = `${to}__content`, t.appendChild(n), this.element = t, this._contentWrap = n;
    const i = this._resolveWidth();
    i != null && (n.style.width = `${i}px`, n.style.minWidth = "0", n.style.boxSizing = "border-box"), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), this._animate ? requestAnimationFrame(() => {
      this.element && this.element.classList.add(`${to}--visible`);
    }) : t.classList.add(`${to}--visible`), this._hookId = Hooks.on("canvasPan", () => this.reposition()), this._anchor.placeable && ((o = canvas.app) != null && o.ticker) && (this._tickerFn = () => this.reposition(), canvas.app.ticker.add(this._tickerFn));
    const r = /* @__PURE__ */ c((s) => {
      this._emit("dismiss", s), this.destroy();
    }, "dismissFn");
    return this._dismiss.clickOutside && this._cleanups.push(hC(t, () => r("clickOutside"))), this._dismiss.rightClickOutside && this._cleanups.push(gC(t, () => r("rightClickOutside"))), this._dismiss.escape && this._cleanups.push(pC(t, () => r("escape"))), this.isOpen = !0, sc.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    var n;
    if (!this.isOpen) return;
    this.isOpen = !1, sc.delete(this);
    for (const i of this._cleanups) i();
    this._cleanups.length = 0, this._hookId != null && (Hooks.off("canvasPan", this._hookId), this._hookId = null), this._tickerFn && ((n = canvas.app) != null && n.ticker) && (canvas.app.ticker.remove(this._tickerFn), this._tickerFn = null);
    const t = this.element;
    if (t) {
      if (this._animate) {
        t.classList.remove(`${to}--visible`);
        const i = /* @__PURE__ */ c(() => {
          t.removeEventListener("transitionend", i), t.remove();
        }, "onEnd");
        t.addEventListener("transitionend", i), setTimeout(() => t.remove(), 200);
      } else
        t.remove();
      this.element = null, this._contentWrap = null, this._emit("close");
    }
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
    this._contentWrap.innerHTML = "", typeof t == "string" ? this._contentWrap.innerHTML = t : t instanceof HTMLElement && this._contentWrap.appendChild(t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    var r, o;
    const n = !!this._anchor.placeable;
    this._anchor = this._resolveAnchor(t);
    const i = !!this._anchor.placeable;
    n && !i && this._tickerFn && ((r = canvas.app) != null && r.ticker) ? (canvas.app.ticker.remove(this._tickerFn), this._tickerFn = null) : !n && i && this.isOpen && ((o = canvas.app) != null && o.ticker) && !this._tickerFn && (this._tickerFn = () => this.reposition(), canvas.app.ticker.add(this._tickerFn)), this._lastScreenPos = { x: -99999, y: -99999 }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = this._getAnchorCanvasPoint();
    if (!t) return;
    const n = mC(), i = this._sizeUnit !== "screen", r = oc(this._offset.x, this._sizeUnit), o = oc(this._offset.y, this._sizeUnit), s = {
      x: t.x + r,
      y: t.y + o
    }, a = fC(s);
    if (Math.abs(a.x - this._lastScreenPos.x) < nm && Math.abs(a.y - this._lastScreenPos.y) < nm)
      return;
    this._lastScreenPos = { x: a.x, y: a.y };
    const l = this.element, u = i ? n : 1;
    i ? (l.style.transformOrigin = `${this._anchorX} ${this._anchorY}`, l.style.transform = `scale(${u})`) : (l.style.transform = "", l.style.transformOrigin = "");
    let d = 0, f = 0;
    const m = l.getBoundingClientRect();
    this._anchorX === "center" ? d = -m.width / 2 : this._anchorX === "right" && (d = -m.width), this._anchorY === "center" ? f = -m.height / 2 : this._anchorY === "bottom" && (f = -m.height);
    let h = a.x + d, g = a.y + f;
    if (this._clampToViewport) {
      const y = window.innerWidth - m.width - Ss, w = window.innerHeight - m.height - Ss;
      h = Math.max(Ss, Math.min(h, y)), g = Math.max(Ss, Math.min(g, w));
    }
    l.style.left = `${h}px`, l.style.top = `${g}px`, this._emit("reposition", { x: h, y: g });
  }
  // ── Event emitter ─────────────────────────────────────────────────────
  /**
   * Register a lifecycle callback.
   * @param {"open" | "close" | "dismiss" | "reposition"} event
   * @param {Function} fn
   * @returns {this}
   */
  on(t, n) {
    return this._listeners.has(t) || this._listeners.set(t, /* @__PURE__ */ new Set()), this._listeners.get(t).add(n), this;
  }
  /**
   * Unregister a lifecycle callback.
   * @param {"open" | "close" | "dismiss" | "reposition"} event
   * @param {Function} fn
   * @returns {this}
   */
  off(t, n) {
    var i;
    return (i = this._listeners.get(t)) == null || i.delete(n), this;
  }
  // ── Static ────────────────────────────────────────────────────────────
  /**
   * Destroy all mounted popup instances.
   */
  static destroyAll() {
    for (const t of [...sc])
      t.destroy();
  }
  // ── Internal ──────────────────────────────────────────────────────────
  /**
   * Normalize anchor input to a consistent internal shape.
   * @param {object} anchor
   * @returns {{ x?: number, y?: number, placeable?: PlaceableObject }}
   */
  _resolveAnchor(t) {
    if (!t) throw new Error("CanvasPopup: anchor is required");
    if (t.placeable) return { placeable: t.placeable };
    if (t.document) {
      const n = t.document.object;
      if (n) return { placeable: n };
      throw new Error("CanvasPopup: anchor.document has no rendered object on the canvas");
    }
    if (t.x != null && t.y != null) return { x: t.x, y: t.y };
    throw new Error("CanvasPopup: anchor must be { x, y }, { placeable }, or { document }");
  }
  /**
   * Resolve the width option to canvas pixels.
   * @returns {number | null}
   */
  _resolveWidth() {
    return this._width == null ? null : this._width === "anchor" ? this._getAnchorSize().width : oc(this._width, this._sizeUnit);
  }
  /**
   * Get the anchor placeable's canvas-pixel size.
   * Works across tiles, drawings, tokens, etc.
   * @returns {{ width: number, height: number }}
   */
  _getAnchorSize() {
    var i, r, o;
    const t = this._anchor.placeable;
    if (!t) return { width: 0, height: 0 };
    const n = t.document;
    return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? { width: n.width * (((r = canvas.grid) == null ? void 0 : r.size) ?? 100), height: n.height * (((o = canvas.grid) == null ? void 0 : o.size) ?? 100) } : { width: 0, height: 0 };
  }
  /**
   * Get the current canvas-space anchor point.
   * @returns {{ x: number, y: number } | null}
   */
  _getAnchorCanvasPoint() {
    if (this._anchor.placeable) {
      const t = this._anchor.placeable, n = t.document;
      return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
    }
    return { x: this._anchor.x, y: this._anchor.y };
  }
  /**
   * Emit a lifecycle event.
   * @param {string} event
   * @param  {...any} args
   */
  _emit(t, ...n) {
    const i = this._listeners.get(t);
    if (i)
      for (const r of i)
        try {
          r(this, ...n);
        } catch (o) {
          console.error(`[CanvasPopup] Error in '${t}' listener:`, o);
        }
  }
};
c(Qd, "CanvasPopup");
let Ta = Qd;
const Ci = "canvas-popup-options";
function yC({ sections: e = [] } = {}) {
  const t = /* @__PURE__ */ new Map(), n = document.createElement("div");
  n.className = Ci;
  for (const a of e) {
    const l = document.createElement("div");
    l.className = `${Ci}__section`;
    const u = document.createElement("div");
    u.className = `${Ci}__header`, u.textContent = a.label, l.appendChild(u);
    for (const d of a.items) {
      const f = document.createElement("div");
      f.className = `${Ci}__item`, d.active && f.classList.add(`${Ci}__item--active`), f.dataset.key = a.key, f.dataset.value = d.value;
      const m = document.createElement("span");
      m.className = `${Ci}__dot`, f.appendChild(m);
      const h = document.createElement("span");
      h.className = `${Ci}__label`, h.textContent = d.label, f.appendChild(h), f.addEventListener("click", (g) => {
        i("select", a.key, d.value, d, g);
      }), f.addEventListener("mouseenter", () => {
        i("hover", a.key, d.value, d);
      }), f.addEventListener("mouseleave", () => {
        i("hoverEnd", a.key, d.value, d);
      }), l.appendChild(f);
    }
    n.appendChild(l);
  }
  function i(a, ...l) {
    const u = t.get(a);
    if (u)
      for (const d of u)
        try {
          d(...l);
        } catch (f) {
          console.error(`[OptionList] Error in '${a}' listener:`, f);
        }
  }
  c(i, "emit");
  function r(a, l) {
    t.has(a) || t.set(a, /* @__PURE__ */ new Set()), t.get(a).add(l);
  }
  c(r, "on");
  function o(a, l) {
    var u;
    (u = t.get(a)) == null || u.delete(l);
  }
  c(o, "off");
  function s() {
    t.clear(), n.remove();
  }
  return c(s, "destroy"), { element: n, on: r, off: o, destroy: s };
}
c(yC, "createOptionList");
function bC() {
  Hooks.once("ready", () => {
    const e = game.modules.get(O);
    e.api || (e.api = {}), e.api.canvasPopup = {
      CanvasPopup: Ta,
      content: { createOptionList: yC }
    }, console.log(`[${O}] Canvas Popup API registered.`);
  }), Hooks.on("canvasTearDown", () => Ta.destroyAll());
}
c(bC, "registerCanvasPopupHooks");
bC();
function vC(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, s = n.height ?? 0, a = e.rotation ?? 0, l = i + o / 2, u = r + s / 2;
  let d = t.x - l, f = t.y - u;
  if (a !== 0) {
    const m = Math.toRadians(a), h = Math.cos(m), g = Math.sin(m), y = h * d + g * f, w = h * f - g * d;
    d = y, f = w;
  }
  switch (d += o / 2, f += s / 2, n.type) {
    case "r":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    case "e": {
      const m = o / 2, h = s / 2;
      if (m <= 0 || h <= 0) return !1;
      const g = (d - m) / m, y = (f - h) / h;
      return g * g + y * y <= 1;
    }
    case "p": {
      const m = n.points;
      return !Array.isArray(m) || m.length < 6 ? !1 : wC(d, f, m);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
c(vC, "pointWithinDrawing");
function wC(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const a = n[o], l = n[o + 1], u = n[s], d = n[s + 1];
    l > t != d > t && e < (u - a) * (t - l) / (d - l) + a && (i = !i);
  }
  return i;
}
c(wC, "pointInPolygon");
const wo = "eidolon-utilities", EC = "tile-interactions", SC = "tile-animations", CC = "idle-animation";
function TC(e) {
  const t = e.type ?? "tile-prop";
  return t === "tile-tint" ? { name: "tween-tint", fromColor: e.fromColor, toColor: e.toColor, mode: e.mode, period: e.period, easing: e.easing } : t === "tile-scale" ? { name: "tween-scale", fromScale: e.fromScale, toScale: e.toScale, period: e.period, easing: e.easing } : { name: "tween-prop", attribute: e.attribute, from: e.from, to: e.to, period: e.period, easing: e.easing };
}
c(TC, "migrateIdleTweenToAlways");
function kd(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, wo, SC);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, wo, CC), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, wo, EC);
  let r = [], o = [], s = [], a = [];
  if (n) {
    let m;
    Array.isArray(n) ? m = n : typeof n == "object" && "0" in n ? m = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? m = [n] : m = [], r = m.filter((h) => h && typeof h == "object").map(TC);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (a = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || a.length > 0 ? { always: r, idle: o, hover: s, click: a } : null;
}
c(kd, "readUnifiedConfig");
const Nn = /* @__PURE__ */ new Map(), gi = /* @__PURE__ */ new Map(), im = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new Set();
let Qt = null, mt = null, Xt = null, hn = null, gn = null;
function Cp(e) {
  const t = canvas.activeLayer;
  if (!t) return null;
  const n = t.toLocal(e);
  return !n || Number.isNaN(n.x) || Number.isNaN(n.y) ? null : n;
}
c(Cp, "canvasToLocal");
function Tp(e) {
  let t = null, n = -1 / 0;
  for (const [i, r] of Nn) {
    if (!(r.placeableType === "drawing" ? vC(r.doc, e) : Uu(r.doc, e))) continue;
    const s = (r.doc.sort ?? 0) + (r.placeableType === "drawing" ? 1e9 : 0);
    s > n && (t = r, n = s);
  }
  return t;
}
c(Tp, "hitTest");
function LC(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
c(LC, "buildAnimatorConfig");
function Ad(e, t, n) {
  ds(e);
  const i = LC(n), r = new Qi(t, i);
  r.start("idle"), gi.set(e, r);
}
c(Ad, "startHoverAnimator");
function ds(e) {
  const t = gi.get(e);
  t && (t.detach(), gi.delete(e));
}
c(ds, "stopHoverAnimator");
function ac(e, t, n, i) {
  return t.type === "tile-tint" ? { uuid: e, toColor: n ? t.toColor : t.fromColor, mode: t.mode } : t.type === "tile-scale" ? {
    uuid: e,
    toScale: n ? t.toScale : t.fromScale,
    ...i
  } : { uuid: e, attribute: t.attribute, value: n ? t.to : t.from };
}
c(ac, "buildClickParams");
function IC(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
c(IC, "captureRefGeometry");
async function OC(e, t) {
  const n = e.uuid, i = t.type ?? "tile-prop", r = Vr(i);
  if (!r) {
    console.warn(`[${wo}] tile-interactions: unknown tween type "${i}"`);
    return;
  }
  const o = t.period ?? 300, s = t.easing ?? "easeOutCubic", a = t.mode ?? "bounce", l = i === "tile-scale" ? IC(e) : null;
  if (a === "toggle") {
    const d = !(im.get(e) ?? !1);
    await r.execute(
      ac(n, t, d, l),
      { durationMS: o, easing: s, commit: !0 }
    ), im.set(e, d);
  } else {
    const u = o / 2;
    await r.execute(
      ac(n, t, !0, l),
      { durationMS: u, easing: s, commit: !1 }
    ), await r.execute(
      ac(n, t, !1, l),
      { durationMS: u, easing: s, commit: !1 }
    );
  }
}
c(OC, "playClickAnimation");
async function kC(e) {
  var n, i, r, o, s;
  const t = e.doc.id;
  if (!Eo.has(t)) {
    Eo.add(t);
    try {
      if (ds(t), (n = e.clickConfig) != null && n.length) {
        const a = e.clickConfig.map((l) => OC(e.doc, l));
        await Promise.all(a);
      }
      if (e.macroUuid) {
        const a = await fromUuid(e.macroUuid);
        a ? a.execute({ placeable: e.placeable }) : console.warn(`[${wo}] tile-interactions: macro not found: ${e.macroUuid}`);
      }
    } finally {
      Eo.delete(t), e.animConfig && (((i = e.animConfig.always) == null ? void 0 : i.length) > 0 || ((r = e.animConfig.idle) == null ? void 0 : r.length) > 0 || ((o = e.animConfig.hover) == null ? void 0 : o.length) > 0) && (Ad(t, e.placeable, e.animConfig), Qt === t && ((s = gi.get(t)) == null || s.setState("hover")));
    }
  }
}
c(kC, "handleClick");
function Lp(e) {
  var l, u, d;
  const t = Cp(e);
  if (!t) return;
  const n = Tp(t), i = (n == null ? void 0 : n.doc.id) ?? null;
  if (i === Qt) return;
  if (Qt) {
    const f = gi.get(Qt);
    f && f.setState("idle");
  }
  if (i) {
    const f = gi.get(i);
    f && f.setState("hover");
  }
  Qt = i;
  const r = (l = canvas.tokens) == null ? void 0 : l.active, o = (u = n == null ? void 0 : n.animConfig) == null ? void 0 : u.cursor, s = r && i && (o === !0 || o !== !1 && (((d = n.clickConfig) == null ? void 0 : d.length) || n.macroUuid)), a = document.getElementById("board");
  s ? (mt === null && (mt = (a == null ? void 0 : a.style.cursor) ?? ""), a && (a.style.cursor = "pointer")) : mt !== null && (a && (a.style.cursor = mt), mt = null);
}
c(Lp, "onPointerMove");
function Ip(e) {
  var i, r;
  if (e.button !== 0 || !((i = canvas.tokens) != null && i.active)) return;
  const t = Cp(e);
  if (!t) return;
  const n = Tp(t);
  n && (!((r = n.clickConfig) != null && r.length) && !n.macroUuid || kC(n));
}
c(Ip, "onPointerDown");
function Op() {
  if (Qt) {
    const e = gi.get(Qt);
    e && e.setState("idle"), Qt = null;
  }
  if (mt !== null) {
    const e = document.getElementById("board");
    e && (e.style.cursor = mt), mt = null;
  }
}
c(Op, "onPointerLeave");
function rm(e, t, n) {
  var a, l, u;
  const i = kd(e);
  if (!i) return;
  const r = ((a = i.always) == null ? void 0 : a.length) > 0 || ((l = i.idle) == null ? void 0 : l.length) > 0 || ((u = i.hover) == null ? void 0 : u.length) > 0, o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
  !r && !o && !s || (Nn.set(e.id, { doc: e, placeable: t, animConfig: i, clickConfig: o, macroUuid: s, placeableType: n }), r && Ad(e.id, t, i));
}
c(rm, "registerPlaceable");
function Ml() {
  var i, r;
  for (const o of gi.keys())
    ds(o);
  if (Nn.clear(), Eo.clear(), Qt = null, mt !== null) {
    const o = document.getElementById("board");
    o && (o.style.cursor = mt), mt = null;
  }
  const e = document.getElementById("board");
  Xt && (e == null || e.removeEventListener("pointermove", Xt), Xt = null), hn && (e == null || e.removeEventListener("pointerdown", hn), hn = null), gn && (e == null || e.removeEventListener("pointerleave", gn), gn = null);
  const t = (i = canvas.tiles) == null ? void 0 : i.placeables;
  if (Array.isArray(t))
    for (const o of t)
      rm(o.document, o, "tile");
  const n = (r = canvas.drawings) == null ? void 0 : r.placeables;
  if (Array.isArray(n))
    for (const o of n)
      rm(o.document, o, "drawing");
  Nn.size !== 0 && (Xt = Lp, hn = Ip, gn = Op, e == null || e.addEventListener("pointermove", Xt), e == null || e.addEventListener("pointerdown", hn), e == null || e.addEventListener("pointerleave", gn));
}
c(Ml, "rebuild");
function AC() {
  Ml();
}
c(AC, "refreshInteractions");
function kp(e) {
  Mp(e, "tile");
}
c(kp, "updateTile");
function MC(e) {
  Md(e);
}
c(MC, "removeTile");
function Ap(e) {
  Mp(e, "drawing");
}
c(Ap, "updateDrawing");
function _C(e) {
  Md(e);
}
c(_C, "removeDrawing");
function Mp(e, t) {
  var l, u, d;
  const n = e.id, i = kd(e), r = i && (((l = i.always) == null ? void 0 : l.length) > 0 || ((u = i.idle) == null ? void 0 : u.length) > 0 || ((d = i.hover) == null ? void 0 : d.length) > 0), o = i && Array.isArray(i.click) && i.click.length ? i.click : null, s = (i == null ? void 0 : i.macro) || null;
  if (!r && !o && !s) {
    Md(e);
    return;
  }
  ds(n);
  const a = e.object;
  if (!a) {
    Nn.delete(n);
    return;
  }
  Nn.set(n, { doc: e, placeable: a, animConfig: i, clickConfig: o, macroUuid: s, placeableType: t }), r && Ad(n, a, i), xC();
}
c(Mp, "updatePlaceable");
function Md(e) {
  const t = e.id;
  if (ds(t), Nn.delete(t), Eo.delete(t), Qt === t && (Qt = null, mt !== null)) {
    const n = document.getElementById("board");
    n && (n.style.cursor = mt), mt = null;
  }
  if (Nn.size === 0) {
    const n = document.getElementById("board");
    Xt && (n == null || n.removeEventListener("pointermove", Xt), Xt = null), hn && (n == null || n.removeEventListener("pointerdown", hn), hn = null), gn && (n == null || n.removeEventListener("pointerleave", gn), gn = null);
  }
}
c(Md, "removePlaceable");
function xC() {
  if (Nn.size === 0 || Xt) return;
  const e = document.getElementById("board");
  e && (Xt = Lp, hn = Ip, gn = Op, e.addEventListener("pointermove", Xt), e.addEventListener("pointerdown", hn), e.addEventListener("pointerleave", gn));
}
c(xC, "ensureListeners");
function lr(e, t, n) {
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
c(lr, "buildSelectGroup");
function cr(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const s = document.createElement("input");
  s.type = "number", s.classList.add(t), s.value = String(n);
  for (const [a, l] of Object.entries(i)) s.setAttribute(a, l);
  return r.append(o, s), r;
}
c(cr, "buildNumberGroup");
function Wu(e, t, n) {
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
c(Wu, "buildColorGroup");
let ue = null;
function lc() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
c(lc, "clearInsertIndicators");
function om(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
c(om, "setDragActive");
function La(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
c(La, "notifyReorder");
function _p(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    ue = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), om(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!ue || ue.group !== t || ue.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), s = o.top + o.height / 2, a = r.clientY < s ? "before" : "after";
    (ue.insertTarget !== e || ue.insertMode !== a) && (lc(), e.classList.add(a === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), ue.insertTarget = e, ue.insertMode = a);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (ue == null ? void 0 : ue.insertTarget) === e && (ue.insertTarget = null, ue.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), lc(), !ue || ue.group !== t || ue.card === e) return;
    const o = ue.card, s = ue.sourceContainer, a = e.parentElement;
    ue.insertMode === "after" ? a.insertBefore(o, e.nextSibling) : a.insertBefore(o, e), La(a, o), s !== a && La(s, o), ue = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), lc(), om(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    ue = null;
  });
}
c(_p, "makeDraggable");
function xp(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !ue || ue.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !ue || ue.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !ue || ue.group !== t) return;
    const r = ue.card, o = ue.sourceContainer;
    e.appendChild(r), La(e, r), o !== e && La(o, r), ue = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
c(xp, "makeDropContainer");
const Cs = "eidolon-utilities", sm = "tile-animations", NC = "tile-interactions", $C = "idle-animation", DC = "eidolon-idle-animation", FC = "fa-solid fa-wave-pulse", Np = [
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
], PC = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], $p = {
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
  // Tween-as-behaviour param defs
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
}, ur = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, pr = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, Ks = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, Dp = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
let qn = null;
function RC(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
c(RC, "getPlaceableDocument");
function HC(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const a of Np) {
    const l = document.createElement("option");
    l.value = a.value, l.textContent = a.label, a.value === e && (l.selected = !0), o.appendChild(l);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const a of PC) {
    const l = document.createElement("option");
    l.value = a.value, l.textContent = a.label, a.value === e && (l.selected = !0), s.appendChild(l);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
c(HC, "buildEffectTypeSelect");
function am(e) {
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
  const n = Np.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
c(am, "summarizeEffectConfig");
function lm(e, t, n, i) {
  const r = e.name ?? "float", o = Ed(), s = $r(), a = document.createElement("div");
  a.classList.add("idle-anim__slot", "is-collapsed", n), a.dataset.index = String(t);
  const l = document.createElement("div");
  l.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = am(e);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("idle-anim__slot-remove"), m.innerHTML = '<i class="fa-solid fa-xmark"></i>', m.title = "Remove effect", l.append(u, d, f, m), a.appendChild(l);
  const h = document.createElement("div");
  h.classList.add("idle-anim__slot-body");
  const g = HC(r, "ti-effect__type");
  h.appendChild(g);
  const y = document.createElement("div");
  y.classList.add("idle-anim__type-fields"), h.appendChild(y);
  function w(b, E) {
    y.innerHTML = "";
    const S = $p[b];
    if (S)
      for (const T of S) {
        const L = E[T.key] ?? T.default;
        if (T.type === "color")
          y.appendChild(Wu(T.label, `ti-effect__${T.key}`, L));
        else if (T.type === "select") {
          let k;
          T.options === "interpolation" ? k = s.map((_) => ({ value: _, label: _, selected: _ === L })) : Array.isArray(T.options) ? k = T.options.map((_) => ({ value: _.value, label: _.label, selected: _.value === L })) : k = o.map((_) => ({ value: _, label: _, selected: _ === L })), y.appendChild(lr(T.label, `ti-effect__${T.key}`, k));
        } else
          y.appendChild(cr(T.label, `ti-effect__${T.key}`, L, T.attrs ?? {}));
      }
  }
  c(w, "renderParams"), w(r, e), a.appendChild(h);
  const v = a.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    w(v.value, {});
  }), l.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (a.classList.toggle("is-collapsed"), a.classList.contains("is-collapsed"))) {
      const E = Fp(a);
      E && (f.textContent = am(E));
    }
  }), m.addEventListener("click", (b) => {
    b.stopPropagation();
    const E = a.parentElement;
    a.remove(), E && _l(E, n, i);
  }), _p(a, { dropGroup: "effect" }), a;
}
c(lm, "buildEffectSlot");
function Fp(e) {
  var r;
  const t = ((r = e.querySelector(".ti-effect__type")) == null ? void 0 : r.value) ?? "float", n = $p[t], i = { name: t };
  if (n)
    for (const o of n) {
      const s = e.querySelector(`.ti-effect__${o.key}`);
      if (s)
        if (o.type === "color")
          i[o.key] = s.value;
        else if (o.type === "select")
          i[o.key] = s.value;
        else {
          const a = Number.parseFloat(s.value);
          Number.isNaN(a) || (i[o.key] = a);
        }
    }
  return i;
}
c(Fp, "readEffectSlot");
function cm(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", a = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${a} (${e.period ?? "?"}ms)`;
  }
  const r = Dp.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
c(cm, "summarizeClickConfig");
function um(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = Ed(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const a = document.createElement("i");
  a.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const l = document.createElement("span");
  l.classList.add("idle-anim__slot-title"), l.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = cm(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", s.append(a, l, u, d), o.appendChild(s);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const m = document.createElement("div");
  m.classList.add("idle-anim__range-row"), m.appendChild(lr("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), m.appendChild(lr("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(m);
  const h = document.createElement("div");
  h.classList.add("idle-anim__type-fields"), f.appendChild(h);
  function g(b, E) {
    if (h.innerHTML = "", b === "tile-tint") {
      const S = $r(), T = E.fromColor ?? pr.fromColor, L = E.toColor ?? pr.toColor, k = E.mode ?? "oklch", _ = document.createElement("div");
      _.classList.add("idle-anim__range-row"), _.appendChild(Wu("From", "ti-click__from-color", T)), _.appendChild(Wu("To", "ti-click__to-color", L)), h.appendChild(_), h.appendChild(lr(
        "Interpolation",
        "ti-click__color-mode",
        S.map((D) => ({ value: D, label: D, selected: D === k }))
      ));
    } else if (b === "tile-scale") {
      const S = E.fromScale ?? Ks.fromScale, T = E.toScale ?? Ks.toScale, L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(cr("From", "ti-click__from-scale", S, { step: "0.01", min: "0.01" })), L.appendChild(cr("To", "ti-click__to-scale", T, { step: "0.01", min: "0.01" })), h.appendChild(L);
      const k = document.createElement("p");
      k.classList.add("idle-anim__hint"), k.textContent = "1.0 = original size. Scales from center.", h.appendChild(k);
    } else {
      const S = E.attribute ?? ur.attribute, T = E.from ?? ur.from, L = E.to ?? ur.to;
      h.appendChild(lr(
        "Attribute",
        "ti-click__attribute",
        Dp.map((_) => ({ value: _.value, label: _.label, selected: _.value === S }))
      ));
      const k = document.createElement("div");
      k.classList.add("idle-anim__range-row"), k.appendChild(cr("From", "ti-click__from", T, { step: "0.01" })), k.appendChild(cr("To", "ti-click__to", L, { step: "0.01" })), h.appendChild(k);
    }
  }
  c(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? pr.period : ur.period), w = e.easing ?? "easeOutCubic";
  f.appendChild(cr("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(lr(
    "Easing",
    "ti-click__easing",
    r.map((b) => ({ value: b, label: b, selected: b === w }))
  )), o.appendChild(f);
  const v = o.querySelector(".ti-click__type");
  return v == null || v.addEventListener("change", () => {
    const b = v.value;
    g(b, b === "tile-tint" ? pr : b === "tile-scale" ? Ks : ur);
  }), s.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const E = Pp(o);
      E && (u.textContent = cm(E));
    }
  }), d.addEventListener("click", (b) => {
    b.stopPropagation();
    const E = o.parentElement;
    o.remove(), E && _l(E, "ti-click-slot", "Animation");
  }), _p(o, { dropGroup: "click" }), o;
}
c(um, "buildClickSlot");
function Pp(e) {
  var u, d, f, m, h, g, y, w, v, b, E, S, T, L;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((m = e.querySelector(".ti-click__easing")) == null ? void 0 : m.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const k = ((h = e.querySelector(".ti-click__from-color")) == null ? void 0 : h.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? pr.fromColor, _ = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((w = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : w.value) ?? pr.toColor, D = ((v = e.querySelector(".ti-click__color-mode")) == null ? void 0 : v.value) ?? "oklch";
    return { type: "tile-tint", fromColor: k, toColor: _, mode: D, ...o };
  }
  if (t === "tile-scale") {
    const k = Number.parseFloat((b = e.querySelector(".ti-click__from-scale")) == null ? void 0 : b.value), _ = Number.parseFloat((E = e.querySelector(".ti-click__to-scale")) == null ? void 0 : E.value);
    return Number.isNaN(k) || Number.isNaN(_) || k <= 0 || _ <= 0 ? null : { type: "tile-scale", fromScale: k, toScale: _, ...o };
  }
  const s = ((S = e.querySelector(".ti-click__attribute")) == null ? void 0 : S.value) ?? ur.attribute, a = Number.parseFloat((T = e.querySelector(".ti-click__from")) == null ? void 0 : T.value), l = Number.parseFloat((L = e.querySelector(".ti-click__to")) == null ? void 0 : L.value);
  return Number.isNaN(a) || Number.isNaN(l) ? null : { type: "tile-prop", attribute: s, from: a, to: l, ...o };
}
c(Pp, "readClickSlot");
function _l(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
c(_l, "renumberSlots");
function cc(e, { heading: t, hint: n, configs: i, slotClass: r, titlePrefix: o, dropGroup: s, defaultEffect: a }) {
  const l = document.createElement("div");
  l.classList.add("ti-section-heading");
  const u = document.createElement("h3");
  u.textContent = t, l.appendChild(u);
  const d = document.createElement("div");
  d.classList.add("idle-anim__slots", `${r}s`);
  const f = document.createElement("button");
  f.type = "button", f.classList.add("ti-section-heading__add"), f.innerHTML = '<i class="fa-solid fa-plus"></i>', f.title = `Add ${t.toLowerCase()} effect`, f.addEventListener("click", () => {
    const g = d.querySelectorAll(`.${r}`).length, y = lm(a, g, r, o);
    y.classList.remove("is-collapsed"), d.appendChild(y);
  }), l.appendChild(f), e.appendChild(l);
  const m = document.createElement("p");
  m.classList.add("idle-anim__hint"), m.textContent = n, e.appendChild(m);
  for (let g = 0; g < i.length; g++)
    d.appendChild(lm(i[g], g, r, o));
  e.appendChild(d);
  const h = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
  return xp(d, {
    dropGroup: s,
    onDrop(g) {
      if (g.parentElement === d)
        for (const y of h)
          y !== r && g.classList.contains(y) && g.classList.replace(y, r);
      _l(d, r, o);
    }
  }), d;
}
c(cc, "buildEffectCategory");
function qC(e) {
  const t = kd(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  n.classList.add("eidolon-tile-interactions"), cc(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), cc(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), cc(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  });
  const i = document.createElement("div");
  i.classList.add("ti-section-heading");
  const r = document.createElement("h3");
  r.textContent = "Click", i.appendChild(r);
  const o = t.click ?? [], s = document.createElement("div");
  s.classList.add("idle-anim__slots", "ti-click-slots");
  const a = document.createElement("button");
  a.type = "button", a.classList.add("ti-section-heading__add"), a.innerHTML = '<i class="fa-solid fa-plus"></i>', a.title = "Add click animation", a.addEventListener("click", () => {
    const T = s.querySelectorAll(".ti-click-slot").length, L = um(Ks, T);
    L.classList.remove("is-collapsed"), s.appendChild(L);
  }), i.appendChild(a), n.appendChild(i);
  const l = document.createElement("p");
  l.classList.add("idle-anim__hint"), l.textContent = "One-shot animation on click.", n.appendChild(l);
  for (let T = 0; T < o.length; T++)
    s.appendChild(um(o[T], T));
  n.appendChild(s), xp(s, {
    dropGroup: "click",
    onDrop() {
      _l(s, "ti-click-slot", "Animation");
    }
  });
  const u = document.createElement("div");
  u.classList.add("ti-section-heading");
  const d = document.createElement("h3");
  d.textContent = "Options", u.appendChild(d), n.appendChild(u);
  const f = document.createElement("div");
  f.classList.add("form-group");
  const m = document.createElement("label");
  m.textContent = "Pointer cursor on hover";
  const h = document.createElement("input");
  h.type = "checkbox", h.classList.add("ti-cursor-check"), h.checked = t.cursor ?? !1, f.append(m, h), n.appendChild(f);
  const g = document.createElement("p");
  g.classList.add("idle-anim__hint"), g.textContent = "Execute a macro when clicked. Drag a macro here or paste its UUID.", n.appendChild(g);
  const y = document.createElement("div");
  y.classList.add("form-group", "ti-macro");
  const w = document.createElement("label");
  w.textContent = "Macro", y.appendChild(w);
  const v = document.createElement("input");
  v.type = "text", v.classList.add("ti-macro__uuid"), v.placeholder = "Drag a macro here or paste UUID", v.value = t.macro ?? "", y.appendChild(v);
  const b = document.createElement("button");
  b.type = "button", b.classList.add("ti-macro__clear"), b.innerHTML = '<i class="fa-solid fa-xmark"></i>', b.title = "Clear macro", b.addEventListener("click", () => {
    v.value = "";
  }), y.appendChild(b), y.addEventListener("dragover", (T) => {
    T.preventDefault(), T.dataTransfer.dropEffect = "link";
  }), y.addEventListener("drop", (T) => {
    T.preventDefault();
    try {
      const L = T.dataTransfer.getData("text/plain"), k = JSON.parse(L);
      k.type === "Macro" && k.uuid && (v.value = k.uuid);
    } catch {
    }
  }), n.appendChild(y);
  const E = document.createElement("div");
  E.classList.add("idle-anim__actions");
  const S = document.createElement("button");
  return S.type = "button", S.classList.add("idle-anim__preview"), S.innerHTML = '<i class="fa-solid fa-play"></i> Preview', E.append(S), n.appendChild(E), n;
}
c(qC, "buildSectionContent");
function uc(e, t) {
  const n = [];
  for (const i of e.querySelectorAll(`.${t}`)) {
    const r = Fp(i);
    r && n.push(r);
  }
  return n;
}
c(uc, "readAllEffectSlots");
function jC(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Pp(n);
    i && t.push(i);
  }
  return t;
}
c(jC, "readAllClickConfigs");
function dm(e) {
  var r, o, s;
  const t = ((o = (r = e.querySelector(".ti-macro__uuid")) == null ? void 0 : r.value) == null ? void 0 : o.trim()) || null, n = ((s = e.querySelector(".ti-cursor-check")) == null ? void 0 : s.checked) ?? !1, i = {
    always: uc(e, "ti-always-slot"),
    idle: uc(e, "ti-idle-slot"),
    hover: uc(e, "ti-hover-slot"),
    click: jC(e)
  };
  return t && (i.macro = t), n && (i.cursor = !0), i;
}
c(dm, "readFormConfig");
function Rp(e, t) {
  var l;
  const n = Me(t);
  if (!n) return;
  const i = RC(e);
  if (!i) return;
  const r = bd(e, n, DC, "Animations", FC);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = qC(i);
  r.appendChild(s), (l = e.setPosition) == null || l.call(e, { height: "auto" });
  const a = r.querySelector(".idle-anim__preview");
  a == null || a.addEventListener("click", () => {
    const u = i.object;
    if (!u) return;
    if (qn) {
      qn.detach(), qn = null, a.classList.remove("is-active"), a.innerHTML = '<i class="fa-solid fa-play"></i> Preview';
      return;
    }
    const d = dm(s);
    (d.always.length > 0 || d.idle.length > 0 || d.hover.length > 0) && (qn = new Qi(u, d), qn.start("idle"), a.classList.add("is-active"), a.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), o && o.addEventListener("submit", () => {
    qn && (qn.detach(), qn = null);
    const u = dm(s), d = u.always.length > 0 || u.idle.length > 0 || u.hover.length > 0 || u.click.length > 0 || !!u.macro || !!u.cursor, f = {
      [`flags.${Cs}.-=${sm}`]: null,
      [`flags.${Cs}.-=${NC}`]: null,
      [`flags.${Cs}.-=${$C}`]: null
    };
    i.update(f).then(() => {
      if (d)
        return i.update({ [`flags.${Cs}.${sm}`]: u });
    });
  });
}
c(Rp, "renderAnimationSection");
const Ia = /* @__PURE__ */ new Map();
function Hp(e) {
  const t = Ia.get(e);
  t && (t.controller.abort(), Ia.delete(e), t.restore());
}
c(Hp, "stopLoopByKey");
function qp(e) {
  const t = `${e}::`;
  for (const n of [...Ia.keys()])
    n.startsWith(t) && Hp(n);
}
c(qp, "stopLoopsForTile");
function jp() {
  for (const e of [...Ia.keys()])
    Hp(e);
}
c(jp, "stopAllLoops");
const Oa = "eidolon-utilities", Bp = ["tile-animations", "tile-interactions", "idle-animation"];
function BC() {
  jp(), Ml();
}
c(BC, "onCanvasTearDown");
function UC() {
  jp(), Ml();
}
c(UC, "onCanvasReady$2");
function WC(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Oa];
  !n || !Bp.some((o) => o in n || `-=${o}` in n) || (qp(e.id), kp(e));
}
c(WC, "onUpdateTile");
function VC(e) {
  kp(e);
}
c(VC, "onCreateTile");
function GC(e) {
  qp(e.id), MC(e);
}
c(GC, "onDeleteTile");
function zC(e, t) {
  Rp(e, t);
}
c(zC, "onRenderTileConfig");
function YC(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Oa];
  !n || !Bp.some((o) => o in n || `-=${o}` in n) || Ap(e);
}
c(YC, "onUpdateDrawing");
function KC(e) {
  Ap(e);
}
c(KC, "onCreateDrawing");
function XC(e) {
  _C(e);
}
c(XC, "onDeleteDrawing");
function JC(e, t) {
  Rp(e, t);
}
c(JC, "onRenderDrawingConfig");
function QC() {
  Hooks.on("canvasTearDown", BC), Hooks.on("canvasReady", UC), Hooks.on("createTile", VC), Hooks.on("updateTile", WC), Hooks.on("deleteTile", GC), Hooks.on("renderTileConfig", zC), Hooks.on("createDrawing", KC), Hooks.on("updateDrawing", YC), Hooks.on("deleteDrawing", XC), Hooks.on("renderDrawingConfig", JC), Hooks.once("ready", () => {
    const e = game.modules.get(Oa);
    e && (e.api || (e.api = {}), e.api.tileInteractions = {
      rebuild: Ml,
      refresh: AC
    }, console.log(`[${Oa}] Tile Interactions API registered.`));
  });
}
c(QC, "registerTileInteractionHooks");
QC();
const ka = /* @__PURE__ */ new Map();
function _d(e, t) {
  ka.has(e) && console.warn(`[eidolon-utilities] Door-link behavior "${e}" is already registered. Overwriting.`), ka.set(e, t);
}
c(_d, "registerBehavior");
function Up(e) {
  return ka.get(e);
}
c(Up, "getBehavior");
function xl() {
  return ka;
}
c(xl, "getAllBehaviors");
const ZC = {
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
}, eT = {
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
}, xo = "eidolon-utilities", Vu = "door-links", Wp = "door-link-default";
function xn(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[xo]) == null ? void 0 : n[Vu]) ?? {};
}
c(xn, "getDoorLinks");
function No(e, t) {
  const n = { [`flags.${xo}.${Vu}`]: t }, i = xn(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${xo}.${Vu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
c(No, "setDoorLinks");
function tT(e, t) {
  const n = xn(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const a = s.filter((l) => l !== t);
    a.length !== s.length && (i = !0), a.length > 0 && (r[o] = a);
  }
  return i ? No(e, r) : null;
}
c(tT, "removeWallFromAllLinks");
function xd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[xo]) == null ? void 0 : n[Wp]) ?? null;
}
c(xd, "getDefaultState");
function Vp(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${xo}.${Wp}`]: t }, { render: !1 });
}
c(Vp, "captureDefaultState");
function fm(e) {
  return xd(e) ? Promise.resolve() : Vp(e);
}
c(fm, "ensureDefaultState");
async function Gp(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = xn(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let a = null;
  for (const l of r) {
    const u = Up(l);
    if (!u) {
      console.warn(`[eidolon-utilities] Unknown door-link behavior: "${l}"`);
      continue;
    }
    const d = i[l];
    if (d != null && d.length)
      for (const f of d) {
        const m = n.walls.get(f);
        if (!m) continue;
        const h = xd(m);
        if (h)
          if (o) {
            const g = u.apply(m, h);
            s.push({ _id: f, ...g });
          } else {
            a || (a = nT(n, e.id));
            const g = a.get(f);
            if ((g == null ? void 0 : g.length) > 0)
              continue;
            const y = u.revert(m, h);
            s.push({ _id: f, ...y });
          }
      }
  }
  s.length > 0 && await n.updateEmbeddedDocuments("Wall", s);
}
c(Gp, "onDoorStateChange");
function nT(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = xn(i);
    for (const o of Object.values(r))
      for (const s of o)
        n.has(s) || n.set(s, []), n.get(s).push(i);
  }
  return n;
}
c(nT, "buildReverseIndex");
const $o = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new Set();
function Nd(e, t = {}) {
  var v;
  if (!(e != null && e.document)) return !1;
  Gu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [s, a, l, u] = e.document.c, d = s - e.x, f = a - e.y, m = l - e.x, h = u - e.y, g = new PIXI.Graphics(), y = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const b of y)
    g.lineStyle(b.w, n, b.a), g.moveTo(d, f), g.lineTo(m, h);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(m, h), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const w = { gfx: g, pulseData: null };
  if (o && ((v = canvas.app) != null && v.ticker)) {
    const b = {
      elapsed: 0,
      fn: /* @__PURE__ */ c((E) => {
        b.elapsed += E;
        const S = (Math.sin(b.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * S);
      }, "fn")
    };
    canvas.app.ticker.add(b.fn), w.pulseData = b, Aa.add(b);
  }
  return $o.set(e, w), !0;
}
c(Nd, "highlightWall");
function Gu(e) {
  var n, i;
  if (!e) return;
  const t = $o.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), Aa.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), $o.delete(e));
}
c(Gu, "removeWallHighlight");
function zp() {
  var t, n, i;
  for (const r of Aa)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  Aa.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = $o.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), $o.delete(r));
    }
}
c(zp, "clearWallHighlights");
let ki = null;
function iT(e) {
  var y, w, v, b, E;
  ki && ki.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: s } = e;
  let a = null;
  (y = canvas.walls) == null || y.activate();
  for (const S of ((w = canvas.walls) == null ? void 0 : w.controlled) ?? [])
    (v = S.release) == null || v.call(S);
  const l = /* @__PURE__ */ c((S, T) => {
    var _, D, x;
    if (!T) return;
    const L = S.document ?? S;
    if (s && L.id === s) {
      (_ = ui.notifications) == null || _.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(L.id)) {
      (D = S.release) == null || D.call(S), n == null || n(L);
      return;
    }
    (x = S.release) == null || x.call(S), t(L);
  }, "onControl"), u = /* @__PURE__ */ c((S, T) => {
    T ? (a = S, Nd(S, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : a === S && (Gu(S), a = null);
  }, "onHover"), d = /* @__PURE__ */ c((S) => {
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ c((S) => {
    S.preventDefault(), g();
  }, "onContextMenu"), m = Hooks.on("controlWall", l), h = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (b = canvas.stage) == null || b.addEventListener("rightclick", f), (E = ui.notifications) == null || E.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var S;
    ki && (ki = null, Hooks.off("controlWall", m), Hooks.off("hoverWall", h), document.removeEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.removeEventListener("rightclick", f), a && (Gu(a), a = null), i == null || i());
  }
  return c(g, "cancel"), ki = { cancel: g }, { cancel: g };
}
c(iT, "enterWallPickMode");
function rT() {
  ki && ki.cancel();
}
c(rT, "cancelWallPickMode");
const Ts = "eidolon-door-links", oT = "Links", sT = "fa-solid fa-link", nn = "eidolon-door-links";
function aT(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
c(aT, "formatWallCoords");
function lT(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
c(lT, "shortId");
function mm(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e))
    for (const i of n) t.add(i);
  return t;
}
c(mm, "allLinkedIds");
function cT(e) {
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
c(cT, "classifyWall");
function dc(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const h = e.object;
    h && ((g = canvas.walls) == null || g.activate(), h.controlled ? h.release() : h.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = cT(e);
  r.classList.add(s), r.title = o;
  const a = document.createElement("div");
  a.classList.add("dl-wall-entry__info");
  const l = document.createElement("span");
  l.classList.add("dl-wall-entry__coords"), l.textContent = `#${lT(e.id)}  ${aT(e)}`, a.appendChild(l);
  const u = xd(e);
  if (u) {
    const h = document.createElement("span");
    h.classList.add("dl-wall-entry__defaults"), h.textContent = `L:${u.light} M:${u.move} S:${u.sight} Snd:${u.sound}`, a.appendChild(h);
  }
  const d = document.createElement("span");
  d.classList.add("dl-wall-entry__actions");
  const f = document.createElement("button");
  f.type = "button", f.classList.add("dl-wall-entry__btn"), f.innerHTML = '<i class="fa-solid fa-eye"></i>', f.title = "Highlight on canvas", f.addEventListener("click", (h) => {
    var y;
    h.stopPropagation();
    const g = e.object;
    g && Nd(g, { color: ((y = xl().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const m = document.createElement("button");
  return m.type = "button", m.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), m.innerHTML = '<i class="fa-solid fa-xmark"></i>', m.title = "Remove link", m.addEventListener("click", (h) => {
    h.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, m), r.append(a, d), r;
}
c(dc, "buildWallEntry");
function uT(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const a = document.createElement("div");
  a.classList.add("dl-behavior-section__header");
  const l = document.createElement("i");
  l.className = t.icon;
  const u = document.createElement("span");
  u.classList.add("dl-behavior-section__title"), u.textContent = t.label;
  const d = document.createElement("span");
  d.classList.add("dl-behavior-section__count"), d.textContent = `(${n.length})`;
  const f = document.createElement("span");
  f.classList.add("dl-behavior-section__header-actions");
  const m = document.createElement("button");
  m.type = "button", m.classList.add("dl-header-btn"), m.innerHTML = '<i class="fa-solid fa-crosshairs"></i>', m.title = "Pick from canvas";
  const h = document.createElement("button");
  h.type = "button", h.classList.add("dl-header-btn"), h.innerHTML = '<i class="fa-solid fa-object-group"></i>', h.title = "Add selected walls";
  const g = document.createElement("button");
  g.type = "button", g.classList.add("dl-header-btn"), g.innerHTML = '<i class="fa-solid fa-arrows-to-dot"></i>', g.title = "Select all linked walls on canvas", f.append(g, h, m), a.append(l, u, d, f), s.appendChild(a);
  const y = document.createElement("p");
  y.classList.add("dl-behavior-section__desc"), y.textContent = t.description, s.appendChild(y);
  const w = document.createElement("div");
  w.classList.add("dl-behavior-section__walls");
  function v() {
    const E = w.querySelectorAll(".dl-wall-entry");
    d.textContent = `(${E.length})`;
  }
  c(v, "updateCount");
  function b(E, S) {
    v(), o();
  }
  c(b, "handleRemove");
  for (const E of n) {
    const S = r.walls.get(E);
    S && w.appendChild(dc(S, e, i, b));
  }
  return s.appendChild(w), m.addEventListener("click", (E) => {
    E.stopPropagation(), iT({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ c(() => mm(Ma(s.closest(`.${nn}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ c(async (S) => {
        await fm(S), w.appendChild(dc(S, e, i, b)), v(), o();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ c((S) => {
        const T = s.closest(`.${nn}`), L = T == null ? void 0 : T.querySelector(`.dl-wall-entry[data-wall-id="${S.id}"]`);
        if (L) {
          L.remove();
          for (const k of T.querySelectorAll(".dl-behavior-section")) {
            const _ = k.querySelectorAll(".dl-wall-entry");
            k.querySelector(".dl-behavior-section__count").textContent = `(${_.length})`;
          }
          o();
        }
      }, "onUnpick")
    });
  }), h.addEventListener("click", async (E) => {
    var _, D, x, $;
    E.stopPropagation();
    const S = ((_ = canvas.walls) == null ? void 0 : _.controlled) ?? [];
    if (S.length === 0) {
      (D = ui.notifications) == null || D.warn("No walls selected. Select walls on the canvas first.");
      return;
    }
    const T = Ma(s.closest(`.${nn}`)), L = mm(T);
    let k = 0;
    for (const M of S) {
      const R = M.document;
      !R || R.id === i.id || L.has(R.id) || (await fm(R), w.appendChild(dc(R, e, i, b)), L.add(R.id), k++);
    }
    k > 0 ? (v(), o(), (x = ui.notifications) == null || x.info(`Added ${k} wall(s) to ${t.label}.`)) : ($ = ui.notifications) == null || $.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  }), g.addEventListener("click", (E) => {
    var _, D, x, $;
    E.stopPropagation();
    const S = [...w.querySelectorAll(".dl-wall-entry")].map((M) => M.dataset.wallId);
    if (S.length === 0) {
      (_ = ui.notifications) == null || _.info("No walls to select.");
      return;
    }
    (D = canvas.walls) == null || D.activate();
    const T = S.map((M) => {
      var R;
      return (R = r.walls.get(M)) == null ? void 0 : R.object;
    }).filter(Boolean);
    if (T.length > 0 && T.every((M) => M.controlled)) {
      for (const M of T) M.release();
      return;
    }
    (x = canvas.walls) == null || x.releaseAll();
    let k = 0;
    for (const M of T)
      M.control({ releaseOthers: !1 }), k++;
    ($ = ui.notifications) == null || $.info(`Selected ${k} wall(s).`);
  }), s;
}
c(uT, "buildBehaviorSection");
function Ma(e) {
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
c(Ma, "readLinksFromDOM");
function Pr(e, t, n) {
  var m;
  const i = document.createElement("div");
  i.classList.add(nn);
  const r = xn(e);
  let o = !1;
  const s = {};
  for (const [h, g] of Object.entries(r)) {
    const y = g.filter((w) => t.walls.has(w));
    y.length !== g.length && (o = !0), y.length > 0 && (s[h] = y);
  }
  o && No(e, s);
  const a = xl(), l = /* @__PURE__ */ c(() => {
    const h = Ma(i);
    No(e, h);
  }, "onLinksChanged");
  for (const [h, g] of a) {
    const y = s[h] ?? [];
    i.appendChild(uT(h, g, y, e, t, l));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (h) => {
    var w;
    h.stopPropagation();
    const g = Ma(i);
    let y = 0;
    for (const v of Object.values(g))
      for (const b of v) {
        const E = t.walls.get(b);
        E && (await Vp(E), y++);
      }
    (w = ui.notifications) == null || w.info(`Re-captured defaults for ${y} linked wall(s).`), n();
  }), i.appendChild(u), gT(s, t);
  const d = /* @__PURE__ */ c((h, g) => {
    var v;
    const y = ((v = h.document) == null ? void 0 : v.id) ?? h.id, w = i.querySelector(`.dl-wall-entry[data-wall-id="${y}"]`);
    w && w.classList.toggle("dl-wall-entry--selected", g);
  }, "syncSelection"), f = Hooks.on("controlWall", d);
  i._dlSelectionHookId = f;
  for (const h of i.querySelectorAll(".dl-wall-entry")) {
    const g = t.walls.get(h.dataset.wallId);
    (m = g == null ? void 0 : g.object) != null && m.controlled && h.classList.add("dl-wall-entry--selected");
  }
  return i;
}
c(Pr, "buildDoorLinksContent");
function dT(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
c(dT, "findV2Body");
function fT(e, t, n, i) {
  const r = dT(t);
  if (!r) return !1;
  if (r.querySelector(`.${nn}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const a = /* @__PURE__ */ c(() => {
    var l;
    (l = o.querySelector(`.${nn}`)) == null || l.remove(), o.appendChild(Pr(n, i, a));
  }, "refresh");
  return o.appendChild(Pr(n, i, a)), r.appendChild(o), !0;
}
c(fT, "injectAsFieldset");
function mT(e, t, n, i) {
  var a;
  const r = bd(e, t, Ts, oT, sT);
  if (!r) return !1;
  if (e._eidolonActiveTab === Ts && ld(e, Ts), r.querySelector(`.${nn}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ c(() => {
    var l;
    e._eidolonActiveTab = Ts, (l = r.querySelector(`.${nn}`)) == null || l.remove(), r.appendChild(Pr(n, i, s));
  }, "refresh");
  return r.appendChild(Pr(n, i, s)), (a = e.setPosition) == null || a.call(e, { height: "auto" }), !0;
}
c(mT, "injectAsTab");
function hT(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${nn}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const a = /* @__PURE__ */ c(() => {
    var d;
    (d = o.querySelector(`.${nn}`)) == null || d.remove(), o.appendChild(Pr(n, i, a));
  }, "refresh");
  o.appendChild(Pr(n, i, a));
  const l = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, l ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
c(hT, "injectAsFormSection");
function fc(e, t) {
  var l;
  const n = Me(t);
  if (!n) return;
  const i = e.document ?? ((l = e.object) == null ? void 0 : l.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(fT(e, n, i, r) || mT(e, n, i, r) || hT(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, a = Hooks.on(s, (u) => {
    if (u === e) {
      zp(), rT();
      const d = n.querySelector(`.${nn}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, a);
    }
  });
}
c(fc, "renderDoorLinksTab");
function gT(e, t) {
  var i;
  const n = xl();
  for (const [r, o] of Object.entries(e)) {
    const s = ((i = n.get(r)) == null ? void 0 : i.highlightColor) ?? 16739115;
    for (const a of o) {
      const l = t.walls.get(a), u = l == null ? void 0 : l.object;
      u && Nd(u, { color: s });
    }
  }
}
c(gT, "highlightLinkedWalls");
const hm = "eidolon-utilities";
function pT(e, t) {
  t.ds !== void 0 && e.door !== 0 && Gp(e, t.ds);
}
c(pT, "onUpdateWall");
function yT(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && tT(i, n);
}
c(yT, "onDeleteWall");
function bT(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    fc(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    fc(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), fc(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (s) => {
    s === e && i.disconnect();
  });
}
c(bT, "onRenderWallConfig$1");
async function vT(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = xn(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(xn(u)))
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
  const s = /* @__PURE__ */ c((u) => u.join(","), "coordKey"), a = /* @__PURE__ */ new Map();
  for (const u of e.walls)
    a.set(s(u.c), u.id);
  const l = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = o.walls.get(u);
    if (!d) continue;
    const f = a.get(s(d.c));
    f && l.set(u, f);
  }
  for (const u of t) {
    const d = xn(u), f = {};
    let m = !1;
    for (const [h, g] of Object.entries(d))
      f[h] = g.map((y) => {
        const w = l.get(y);
        return w ? (m = !0, w) : y;
      });
    m && await No(u, f);
  }
}
c(vT, "onCreateScene");
function wT() {
  zp();
}
c(wT, "onCanvasReady$1");
function ET() {
  Hooks.on("updateWall", pT), Hooks.on("deleteWall", yT), Hooks.on("renderWallConfig", bT), Hooks.on("createScene", vT), Hooks.on("canvasReady", wT), Hooks.once("ready", () => {
    const e = game.modules.get(hm);
    e.api || (e.api = {}), e.api.doorLinks = {
      registerBehavior: _d,
      getBehavior: Up,
      getAllBehaviors: xl,
      getDoorLinks: xn,
      setDoorLinks: No,
      triggerDoor: Gp
    }, console.log(`[${hm}] Door Links API registered.`);
  });
}
c(ET, "registerDoorLinksHooks");
const _a = "eidolon-utilities", xa = "tokenOccluder", gm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function $d(e) {
  var n, i, r;
  const t = (r = (i = (n = e == null ? void 0 : e.flags) == null ? void 0 : n["map-ui-presets"]) == null ? void 0 : i.links) == null ? void 0 : r.doors;
  return Array.isArray(t) ? t.filter((o) => typeof o == "string" && o.length > 0) : typeof t == "string" && t.length > 0 ? [t] : [];
}
c($d, "getLinkedDoorIds");
function Yp(e) {
  var i, r, o;
  const t = $d(e), n = ((i = e == null ? void 0 : e.getFlag) == null ? void 0 : i.call(e, _a, xa)) ?? ((o = (r = e == null ? void 0 : e.flags) == null ? void 0 : r[_a]) == null ? void 0 : o[xa]) ?? {};
  return {
    enabled: n.enabled ?? gm.enabled,
    gateByLinkedDoors: n.gateByLinkedDoors ?? (t.length > 0 ? !0 : gm.gateByLinkedDoors)
  };
}
c(Yp, "getTokenOccluderConfig");
function ST(e, t = e == null ? void 0 : e.parent) {
  const n = Yp(e);
  if (!n.enabled) return !1;
  const i = $d(e);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = t.walls.get(r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
c(ST, "isTokenOccluderActive");
function CT(e) {
  var t, n, i, r;
  return !e || typeof e != "object" ? !1 : !!(e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0 || (n = (t = foundry == null ? void 0 : foundry.utils) == null ? void 0 : t.hasProperty) != null && n.call(t, e, `flags.${_a}.${xa}`) || (r = (i = foundry == null ? void 0 : foundry.utils) == null ? void 0 : i.hasProperty) != null && r.call(i, e, "flags.map-ui-presets.links.doors"));
}
c(CT, "touchesTokenOccluderState");
const TT = "eidolon-utilities", mc = Symbol("eidolonTokenOccluderRefreshVisibilityPatch");
let dr = null, Tr = !1, Dd = 0;
function LT() {
  dr = null;
}
c(LT, "invalidateTokenOccluderCache");
function Fd() {
  var e, t;
  LT(), (t = (e = canvas == null ? void 0 : canvas.perception) == null ? void 0 : e.update) == null || t.call(e, { refreshVisibility: !0 });
}
c(Fd, "refreshTokenOccluders");
function IT(e) {
  return Tr = !!e, console.info(`[eidolon-utilities] Token occluder debug ${Tr ? "enabled" : "disabled"}.`), Tr;
}
c(IT, "setTokenOccluderDebug");
function OT() {
  return {
    debugEnabled: Tr,
    visibilityCheckCount: Dd,
    activeWallIds: Hd().map((e) => e.document.id),
    visionSourceIds: Rd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
c(OT, "getTokenOccluderDebugState");
function zu() {
  var i;
  const e = kT();
  if (!e) return !1;
  if (e[mc]) return !0;
  const t = /* @__PURE__ */ c(function(o, ...s) {
    o(...s), pm(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(TT, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[mc] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ c(function(...o) {
    n.apply(this, o), pm(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[mc] = { mode: "direct", original: n }, !0;
}
c(zu, "patchTokenVisibilityGetter");
function Kp(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
c(Kp, "getOriginalTokenVisibility");
function kT() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
c(kT, "findRefreshVisibilityOwner");
function pm(e) {
  var r;
  Dd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Tr && ym(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Pd(e);
  if (Tr && ym(e, t, n), !n.occluded) return;
  const i = e.visible;
  e.visible = !1, e.mesh && (e.mesh.visible = !1), e.visible !== i && MouseInteractionManager.emulateMoveEvent(), ((r = e.layer) == null ? void 0 : r.occlusionMode) === CONST.TOKEN_OCCLUSION_MODES.VISIBLE && canvas.perception.update({ refreshOcclusion: !0 });
}
c(pm, "applyTokenOccluderVisibility");
function Pd(e) {
  var a, l, u;
  if (!(canvas != null && canvas.ready))
    return { occluded: !1, reason: "canvas-not-ready", visionSourceCount: 0, wallCount: 0, viewers: [] };
  const t = Rd();
  if (t.length === 0)
    return { occluded: !1, reason: "no-vision-sources", visionSourceCount: 0, wallCount: 0, viewers: [] };
  if (new Set(t.map((d) => {
    var f;
    return (f = d.object) == null ? void 0 : f.id;
  }).filter(Boolean)).has(e.id))
    return { occluded: !1, reason: "token-is-vision-source", visionSourceCount: t.length, wallCount: 0, viewers: [] };
  const i = Hd();
  if (i.length === 0)
    return { occluded: !1, reason: "no-active-occluder-walls", visionSourceCount: t.length, wallCount: 0, viewers: [] };
  const r = qd(e), o = AT(e), s = [];
  for (const d of t) {
    if (((a = d.object) == null ? void 0 : a.id) === e.id)
      return { occluded: !1, reason: "token-is-vision-source", visionSourceCount: t.length, wallCount: i.length, viewers: s };
    const f = { x: d.x, y: d.y }, m = {
      viewerTokenId: ((l = d.object) == null ? void 0 : l.id) ?? null,
      viewerTokenName: ((u = d.object) == null ? void 0 : u.name) ?? null,
      sourcePoint: f,
      blocked: !0,
      visibleSampleIndex: null,
      visibleSamplePoint: null,
      sampleChecks: []
    };
    for (const [h, g] of o.entries()) {
      const y = {
        sampleIndex: h,
        targetPoint: g,
        blocked: !1,
        blockingWallId: null,
        wallChecks: []
      };
      for (const w of i) {
        const v = Xp(w, f, g);
        if (y.wallChecks.push(v), v.blocks) {
          y.blocked = !0, y.blockingWallId = v.wallId;
          break;
        }
      }
      if (m.sampleChecks.push(y), !y.blocked) {
        m.blocked = !1, m.visibleSampleIndex = h, m.visibleSamplePoint = g;
        break;
      }
    }
    if (s.push(m), !m.blocked)
      return {
        occluded: !1,
        reason: "visible-to-at-least-one-viewer",
        visionSourceCount: t.length,
        wallCount: i.length,
        target: r,
        targetPoints: o,
        viewers: s
      };
  }
  return {
    occluded: !0,
    reason: "blocked-for-all-viewers",
    visionSourceCount: t.length,
    wallCount: i.length,
    target: r,
    targetPoints: o,
    viewers: s
  };
}
c(Pd, "evaluateTokenOcclusion");
function Rd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
c(Rd, "getVisionSources");
function Hd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((dr == null ? void 0 : dr.sceneId) === e) return dr.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => ST(r.document));
  return dr = { sceneId: e, walls: t }, t;
}
c(Hd, "getActiveOccluderWalls");
function qd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
c(qd, "getTokenCenter");
function AT(e) {
  const t = qd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, a = e.x + n - r, l = e.y + o, u = e.y + i - o;
  return _T([
    t,
    { x: s, y: l },
    { x: a, y: l },
    { x: s, y: u },
    { x: a, y: u }
  ]);
}
c(AT, "getTokenTestPoints");
function Xp(e, t, n) {
  var u, d, f, m;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((m = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : m.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = MT(o, t, n, i);
  if (!s)
    return { wallId: r, blocks: !1, reason: "no-segment-intersection", intersectionRatio: null, directionalAllows: null, coords: i };
  const a = s.t1 ?? null, l = { angle: Math.atan2(n.y - t.y, n.x - t.x) };
  if (typeof (e == null ? void 0 : e.canRayIntersect) == "function") {
    const h = e.canRayIntersect(l);
    return {
      wallId: r,
      blocks: h,
      reason: h ? "intersects-and-direction-allows" : "intersects-but-direction-blocks",
      intersectionRatio: a,
      directionalAllows: h,
      coords: i,
      rayAngle: l.angle
    };
  }
  return {
    wallId: r,
    blocks: !0,
    reason: "intersects-no-direction-check",
    intersectionRatio: a,
    directionalAllows: null,
    coords: i,
    rayAngle: l.angle
  };
}
c(Xp, "inspectWallIntersection");
function MT(e, t, n, i) {
  var s, a, l, u, d, f;
  const r = (a = (s = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : s.edges) == null ? void 0 : a.Edge, o = (u = (l = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : l.edges) == null ? void 0 : u.PolygonVertex;
  if (e && r && (o != null && o.fromPoint)) {
    const m = new r(
      o.fromPoint(t),
      o.fromPoint(n),
      { type: "sight" }
    );
    return e.getIntersection(m) ?? null;
  }
  return ((f = (d = foundry == null ? void 0 : foundry.utils) == null ? void 0 : d.lineLineIntersection) == null ? void 0 : f.call(
    d,
    { x: i[0], y: i[1] },
    { x: i[2], y: i[3] },
    t,
    n,
    { t1: !0 }
  )) ?? null;
}
c(MT, "getWallIntersection");
function _T(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
c(_T, "dedupePoints");
function ym(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  console.groupCollapsed(
    `[eidolon-utilities] token-occluder visibility ${e.name ?? i}`
  ), console.log({
    check: Dd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  }), console.groupEnd();
}
c(ym, "logVisibilityCheck");
function xT({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((s) => s.document.id),
    selectedWallIds: n.map((s) => s.document.id),
    activeOccluderWallIds: Hd().map((s) => s.document.id),
    visionSourceIds: Rd().map((s) => {
      var a;
      return (a = s.object) == null ? void 0 : a.id;
    }).filter(Boolean),
    tokens: t.map((s) => ({
      tokenId: s.document.id,
      name: s.name,
      center: qd(s),
      coreVisible: Kp(s),
      isVisible: s.isVisible,
      occlusion: Pd(s)
    }))
  };
  return e && (console.group("[eidolon-utilities] token-occluder debugSelectedTokenOccluders"), console.dir(i), console.groupEnd()), i;
}
c(xT, "debugSelectedTokenOccluders");
const bm = "eidolon-token-occluder";
function NT(e, t) {
  var f, m;
  const n = Me(t);
  if (!n || n.querySelector(`.${bm}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = Yp(i), o = $d(i), s = `flags.${_a}.${xa}`, a = document.createElement("fieldset");
  a.className = bm, a.innerHTML = `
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
  const l = $T(n);
  if (!l) return;
  l.appendChild(a);
  const u = a.querySelector(`input[name="${s}.enabled"]`), d = a.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (m = e.setPosition) == null || m.call(e, { height: "auto" });
}
c(NT, "renderTokenOccluderWallConfig");
function $T(e) {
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
c($T, "findMountPoint");
const DT = "eidolon-utilities";
let vm = !1;
function FT() {
  zu(), Fd();
}
c(FT, "onCanvasReady");
function hc(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !CT(t) || Fd());
}
c(hc, "onWallMutation");
function PT(e, t) {
  NT(e, t);
}
c(PT, "onRenderWallConfig");
function wm() {
  const e = game.modules.get(DT);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Fd,
    setDebug: IT,
    getDebugState: OT,
    debugSelection: xT,
    evaluateToken: /* @__PURE__ */ c((t) => Pd(Em(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ c((t, n, i) => Xp(RT(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ c((t) => Kp(Em(t)), "getOriginalVisibility")
  });
}
c(wm, "registerApi");
function Jp() {
  vm || (vm = !0, Hooks.on("canvasReady", FT), Hooks.on("renderWallConfig", PT), Hooks.on("createWall", (e) => hc(e)), Hooks.on("deleteWall", (e) => hc(e)), Hooks.on("updateWall", hc), Hooks.once("ready", () => {
    zu(), wm();
  }), game.ready && (zu(), wm()));
}
c(Jp, "registerTokenOccluderHooks");
function Em(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
c(Em, "resolveToken");
function RT(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
c(RT, "resolveWall");
Jp();
_d("reflect", ZC);
_d("passthru", eT);
ET();
Jp();
const Nl = "eidolon-utilities", Qp = "sceneLinks";
function yn(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Nl]) == null ? void 0 : n[Qp]) ?? [];
}
c(yn, "getSceneLinks");
function $l(e, t, n = {}) {
  return e.update({ [`flags.${Nl}.${Qp}`]: t }, n);
}
c($l, "setSceneLinks");
function Na(e, { label: t, target: n }, i = {}) {
  const r = yn(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : $l(e, [...r, { label: t, target: n }], i);
}
c(Na, "addSceneLink");
function Do(e, t, n = {}) {
  const i = yn(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : $l(e, r, n);
}
c(Do, "removeSceneLink");
function HT(e, t) {
  const n = t.toLowerCase();
  return yn(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
c(HT, "findLinkByLabel");
function qT(e, t, n, i = {}) {
  const o = yn(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return $l(e, o, i);
}
c(qT, "updateLinkLabel");
const Zp = "syncLinkedCriteria";
function jd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Nl]) == null ? void 0 : n[Zp]) === !0;
}
c(jd, "getSyncLinkedCriteria");
function ey(e, t, n = {}) {
  return e.update({ [`flags.${Nl}.${Zp}`]: !!t }, n);
}
c(ey, "setSyncLinkedCriteria");
function Rr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
c(Rr, "resolveScene");
async function ty(e) {
  const t = Rr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
c(ty, "navigateToLink");
let er = !1;
function jT() {
  return er;
}
c(jT, "isSyncing");
async function BT(e, t, n, i) {
  er = !0;
  try {
    await Na(e, { label: n, target: t.id }), await Na(t, { label: i, target: e.id });
  } finally {
    er = !1;
  }
}
c(BT, "addBidirectionalLink");
async function UT(e, t) {
  er = !0;
  try {
    await Do(e, t.id), await Do(t, e.id);
  } finally {
    er = !1;
  }
}
c(UT, "removeBidirectionalLink");
async function WT(e) {
  er = !0;
  try {
    for (const t of game.scenes)
      yn(t).some((i) => i.target === e) && await Do(t, e);
  } finally {
    er = !1;
  }
}
c(WT, "cleanupDanglingLinks");
let gc = !1;
async function VT(e, t) {
  if (gc || !jd(e)) return;
  const n = yn(e);
  if (!n.length) return;
  gc = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const s = gt(o);
      if (!s.length) continue;
      const a = {}, l = ss(o, s);
      for (const [u, d] of Object.entries(t)) {
        const f = s.find((m) => m.key === u);
        f && (f.values.includes(d) ? l[u] !== d && (a[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(a).length > 0 && await pd(a, o);
    }
  } finally {
    gc = !1;
  }
  if (i.length > 0) {
    const r = i.map((s) => `${s.label}: "${s.value}" not available for ${s.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
c(VT, "onCriteriaStateApplied");
const Sm = "eidolon-utilities";
var Rm, dn, Ar, ts, Ui, cl, Mr, je, ny, iy, co, ry, ul, oy, Ku;
const Cn = class Cn extends Lt(Tt) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    N(this, je);
    N(this, dn, null);
    N(this, Ar, null);
    N(this, ts, "browse");
    N(this, Ui, null);
    N(this, cl, null);
    N(this, Mr, null);
    // ── Submit ────────────────────────────────────────────────────────────
    N(this, ul, /* @__PURE__ */ c(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), s = String(r.get("label") ?? "").trim(), a = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, l = String(r.get("reverseLabel") ?? "").trim();
      if (!o || !s) {
        ui.notifications.warn("Target and label are required.");
        return;
      }
      const u = Rr(o);
      if (!u) {
        ui.notifications.warn(`Scene not found: ${o}`);
        return;
      }
      a && l ? await BT(p(this, dn), u, s, l) : await Na(p(this, dn), { label: s, target: u.id }), p(this, Ar) && p(this, Ar).call(this), this.close();
    }, "#onSubmit"));
    A(this, dn, i ?? null), A(this, Ar, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    const n = p(this, dn), i = I(this, je, oy).call(this);
    return {
      groups: i,
      hasScenes: i.some((r) => r.scenes.length > 0),
      sceneName: (n == null ? void 0 : n.name) ?? "",
      labels: {
        target: C("EIDOLON.SceneLinks.Target", "Target Scene"),
        label: C("EIDOLON.SceneLinks.Label", "Label"),
        reverseLink: C("EIDOLON.SceneLinks.AddDialog.ReverseLink", "Also add reverse link on target scene"),
        reverseLabel: C("EIDOLON.SceneLinks.AddDialog.ReverseLabel", "Reverse label"),
        add: C("EIDOLON.SceneLinks.AddLink", "Add Link"),
        cancel: C("EIDOLON.SceneLinks.Cancel", "Cancel"),
        browseTitle: C("EIDOLON.SceneLinks.Picker.Browse", "Browse scenes by folder"),
        uuidTitle: C("EIDOLON.SceneLinks.Picker.UUID", "Enter scene ID or UUID"),
        sidebarTitle: C("EIDOLON.SceneLinks.Picker.Sidebar", "Click a scene in the sidebar"),
        sidebarWaiting: C("EIDOLON.SceneLinks.Picker.SidebarWaiting", "Click a scene in the Scenes sidebar…")
      }
    };
  }
  _onRender(n, i) {
    var d;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    r.querySelectorAll("[data-picker-mode]").forEach((f) => {
      f.addEventListener("click", (m) => {
        m.preventDefault(), I(this, je, ny).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    I(this, je, ry).call(this, r, o);
    const s = r.querySelector('input[name="targetUuid"]');
    s && s.addEventListener("input", () => {
      if (p(this, ts) !== "uuid") return;
      const f = s.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const a = r.querySelector('input[name="reverse"]'), l = r.querySelector("[data-reverse-label-group]");
    a && l && a.addEventListener("change", () => {
      l.style.display = a.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", p(this, ul)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    I(this, je, co).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
dn = new WeakMap(), Ar = new WeakMap(), ts = new WeakMap(), Ui = new WeakMap(), cl = new WeakMap(), Mr = new WeakMap(), je = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
ny = /* @__PURE__ */ c(function(n) {
  A(this, ts, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, Mr) && (r.value = p(this, Mr)), I(this, je, co).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    I(this, je, co).call(this);
  } else n === "sidebar" && I(this, je, iy).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
iy = /* @__PURE__ */ c(function() {
  var d;
  I(this, je, co).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = p(this, dn)) == null ? void 0 : d.id, o = this.element, s = o == null ? void 0 : o.querySelector('input[name="target"]'), a = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ c((f) => {
    const m = f.target.closest(".directory-item.document");
    if (!m) return;
    const h = m.dataset.documentId ?? m.dataset.entryId;
    if (!h || h === r) return;
    const g = game.scenes.get(h);
    g && (f.preventDefault(), f.stopPropagation(), A(this, cl, h), s && (s.value = h), a && (a.style.display = "none"), l && (l.textContent = g.name, l.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), A(this, Ui, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), co = /* @__PURE__ */ c(function() {
  p(this, Ui) && (p(this, Ui).call(this), A(this, Ui, null));
}, "#cleanupSidebar"), // ── Scene picker (searchable browse) ─────────────────────────────────
ry = /* @__PURE__ */ c(function(n, i) {
  const r = n.querySelector(".eidutil-scene-picker");
  if (!r) return;
  const o = r.querySelector(".eidutil-scene-search"), s = r.querySelector(".eidutil-scene-clear"), a = n.querySelector(".eidutil-scene-dropdown-data");
  if (!o || !a) return;
  const l = document.createElement("div");
  l.classList.add("eidutil-scene-dropdown"), l.style.display = "none", l.innerHTML = a.innerHTML, document.body.appendChild(l), [...l.querySelectorAll(".eidutil-scene-option")];
  const u = [...l.querySelectorAll(".eidutil-scene-group-label")];
  let d = "";
  const f = I(this, je, Ku).call(this, p(this, dn)), m = /* @__PURE__ */ c(() => {
    const E = o.getBoundingClientRect();
    l.style.top = `${E.bottom + 2}px`, l.style.left = `${E.left}px`, l.style.width = `${E.width}px`;
  }, "positionDropdown"), h = [];
  for (const E of u) {
    const S = E.dataset.folder || "", T = [];
    let L = E.nextElementSibling;
    for (; L && !L.classList.contains("eidutil-scene-group-label"); )
      L.classList.contains("eidutil-scene-option") && T.push(L), L = L.nextElementSibling;
    h.push({ groupEl: E, folderPath: S, options: T });
  }
  const g = /* @__PURE__ */ c((E) => {
    const S = (E || "").toLowerCase().trim();
    if (!S) {
      h.sort((L, k) => L.folderPath.localeCompare(k.folderPath));
      for (const L of h) {
        L.groupEl.style.display = "", l.appendChild(L.groupEl);
        for (const k of L.options)
          k.style.display = "", l.appendChild(k);
      }
      return;
    }
    for (const L of h) {
      const k = L.folderPath.toLowerCase();
      let _ = !1;
      for (const D of L.options) {
        const $ = D.textContent.toLowerCase().includes(S) || k.includes(S);
        D.style.display = $ ? "" : "none", $ && (_ = !0);
      }
      L.groupEl.style.display = _ ? "" : "none", L._hasVisible = _;
    }
    const T = [...h].sort((L, k) => {
      if (L._hasVisible !== k._hasVisible) return L._hasVisible ? -1 : 1;
      const _ = ta(f, L.folderPath), D = ta(f, k.folderPath);
      return _ !== D ? D - _ : L.folderPath.localeCompare(k.folderPath);
    });
    for (const L of T) {
      l.appendChild(L.groupEl);
      for (const k of L.options)
        l.appendChild(k);
    }
  }, "filter"), y = /* @__PURE__ */ c(() => {
    requestAnimationFrame(() => {
      const E = f ? l.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(f)}"]:not([style*="display: none"])`) : l.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      E && E.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), w = /* @__PURE__ */ c(() => {
    g(o.value === d ? "" : o.value), m(), l.style.display = "block", y(), setTimeout(() => {
      const E = /* @__PURE__ */ c((S) => {
        r.contains(S.target) || l.contains(S.target) || (v(), document.removeEventListener("pointerdown", E, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", E, !0);
    }, 0);
  }, "openDropdown"), v = /* @__PURE__ */ c(() => {
    l.style.display = "none", o.value = d;
  }, "closeDropdown"), b = /* @__PURE__ */ c((E, S) => {
    A(this, Mr, E), i && (i.value = E), d = S, o.value = S, s && (s.style.display = E ? "" : "none"), l.style.display = "none";
  }, "select");
  o.addEventListener("focus", () => {
    o.select(), w();
  }), o.addEventListener("input", () => {
    g(o.value), m(), l.style.display = "block", o.value.trim() || y();
  }), l.addEventListener("pointerdown", (E) => {
    const S = E.target.closest(".eidutil-scene-option");
    S && (E.preventDefault(), E.stopPropagation(), b(S.dataset.id, S.textContent.trim()));
  }), s && s.addEventListener("click", (E) => {
    E.preventDefault(), b("", ""), o.focus();
  }), o.addEventListener("keydown", (E) => {
    if (E.key === "Escape")
      v(), o.blur();
    else if (E.key === "Enter") {
      E.preventDefault();
      const S = l.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      S && S.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), this.addEventListener("close", () => l.remove(), { once: !0 });
}, "#activateScenePicker"), ul = new WeakMap(), // ── Helpers ───────────────────────────────────────────────────────────
/** Build folder-grouped scene list, excluding the current scene. */
oy = /* @__PURE__ */ c(function() {
  var r;
  const n = /* @__PURE__ */ new Map(), i = (r = p(this, dn)) == null ? void 0 : r.id;
  for (const o of game.scenes) {
    if (o.id === i) continue;
    const s = I(this, je, Ku).call(this, o) || "— No Folder —";
    n.has(s) || n.set(s, []), n.get(s).push({ id: o.id, name: o.name });
  }
  return [...n.keys()].sort((o, s) => o.localeCompare(s)).map((o) => ({
    path: o,
    scenes: n.get(o).sort((s, a) => s.name.localeCompare(a.name))
  }));
}, "#buildSceneGroups"), Ku = /* @__PURE__ */ c(function(n) {
  const i = [];
  let r = n.folder;
  for (; r; )
    i.unshift(r.name), r = r.folder;
  return i.join(" / ");
}, "#getFolderPath"), c(Cn, "AddLinkApplication"), le(Cn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Cn, Cn, "DEFAULT_OPTIONS"),
  {
    id: `${Sm}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Rm = Se(Cn, Cn, "DEFAULT_OPTIONS")) == null ? void 0 : Rm.classes) ?? [], "standard-form", "themed"])),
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
)), le(Cn, "PARTS", {
  content: {
    template: `modules/${Sm}/templates/scene-links-add.html`
  }
});
let Yu = Cn;
const Cm = "eidolon-utilities";
var Hm, ns, ni, _r, dl;
const Tn = class Tn extends Lt(Tt) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...s } = n ?? {};
    super(s);
    N(this, ns, null);
    N(this, ni, null);
    N(this, _r, null);
    N(this, dl, /* @__PURE__ */ c(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await qT(p(this, ns), p(this, ni).target, r), p(this, _r) && p(this, _r).call(this), this.close());
    }, "#onSubmit"));
    A(this, ns, i ?? null), A(this, ni, r ?? null), A(this, _r, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = Rr((i = p(this, ni)) == null ? void 0 : i.target);
    return {
      label: ((r = p(this, ni)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = p(this, ni)) == null ? void 0 : o.target) ?? "",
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
    o && o.addEventListener("submit", p(this, dl)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (a) => {
      a.preventDefault(), this.close();
    });
  }
};
ns = new WeakMap(), ni = new WeakMap(), _r = new WeakMap(), dl = new WeakMap(), c(Tn, "EditLinkApplication"), le(Tn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Tn, Tn, "DEFAULT_OPTIONS"),
  {
    id: `${Cm}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Hm = Se(Tn, Tn, "DEFAULT_OPTIONS")) == null ? void 0 : Hm.classes) ?? [], "standard-form", "themed"])),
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
)), le(Tn, "PARTS", {
  content: {
    template: `modules/${Cm}/templates/scene-links-edit.html`
  }
});
let Xu = Tn;
const Tm = "eidolon-utilities";
var qm, Wi, ii, xr, fl;
const Ln = class Ln extends Lt(Tt) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...s } = n ?? {};
    super(s);
    N(this, Wi, null);
    N(this, ii, null);
    N(this, xr, null);
    N(this, fl, /* @__PURE__ */ c(async (n) => {
      var s;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = Rr(p(this, ii));
      r && o ? await UT(p(this, Wi), o) : await Do(p(this, Wi), p(this, ii)), p(this, xr) && p(this, xr).call(this), this.close();
    }, "#onSubmit"));
    A(this, Wi, i ?? null), A(this, ii, r ?? null), A(this, xr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = Rr(p(this, ii)), i = n ? yn(n).some((r) => {
      var o;
      return r.target === ((o = p(this, Wi)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? p(this, ii) ?? "",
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
    o && o.addEventListener("submit", p(this, fl)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (a) => {
      a.preventDefault(), this.close();
    });
  }
};
Wi = new WeakMap(), ii = new WeakMap(), xr = new WeakMap(), fl = new WeakMap(), c(Ln, "RemoveLinkApplication"), le(Ln, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(Ln, Ln, "DEFAULT_OPTIONS"),
  {
    id: `${Tm}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((qm = Se(Ln, Ln, "DEFAULT_OPTIONS")) == null ? void 0 : qm.classes) ?? [], "standard-form", "themed"])),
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
)), le(Ln, "PARTS", {
  content: {
    template: `modules/${Tm}/templates/scene-links-remove.html`
  }
});
let Ju = Ln;
const Qu = "eidolon-utilities", GT = `modules/${Qu}/templates/scene-links-tab.html`, zT = {
  log: /* @__PURE__ */ c((...e) => {
    var t;
    return (t = console.debug) == null ? void 0 : t.call(console, `${Qu} | SceneLinks`, ...e);
  }, "log"),
  group: /* @__PURE__ */ c((...e) => {
    var t;
    return (t = console.groupCollapsed) == null ? void 0 : t.call(console, `${Qu} | SceneLinks`, ...e);
  }, "group"),
  groupEnd: /* @__PURE__ */ c(() => {
    var e;
    return (e = console.groupEnd) == null ? void 0 : e.call(console);
  }, "groupEnd")
}, YT = tr(Yu), KT = tr(Xu), XT = tr(Ju), JT = cd({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ c(() => C("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: ht,
  isApplicable: /* @__PURE__ */ c(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ c(({ app: e, tab: t, scene: n }) => ZT(e, t, n), "renderContent"),
  logger: zT
});
function QT() {
  return JT.register();
}
c(QT, "registerSceneLinksConfigTab");
function ZT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ze(n) ? n : ht(e);
  Dl(e, t, i);
}
c(ZT, "renderLinksTab");
async function Dl(e, t, n) {
  var l, u, d;
  const i = n ?? ht(e);
  if (!ze(i)) {
    t.innerHTML = `<p class="notes">${C("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = yn(i).map((f) => {
    const m = Rr(f.target);
    return {
      label: f.label,
      target: f.target,
      sceneName: (m == null ? void 0 : m.name) ?? `[Missing: ${f.target}]`,
      isMissing: !m
    };
  }), s = ((u = (l = foundry == null ? void 0 : foundry.applications) == null ? void 0 : l.handlebars) == null ? void 0 : u.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
  if (typeof s != "function") {
    t.innerHTML = `<p class="notes">${C("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const a = await s(GT, {
    description: C("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: jd(i),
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
  t.innerHTML = a, eL(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
c(Dl, "renderLinksTabContent");
function eL(e, t, n) {
  const i = n ?? ht(e);
  if (!ze(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (a) => {
      a.preventDefault();
      const l = s.dataset.target;
      l && ty(l);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (a) => {
      a.preventDefault();
      const l = s.dataset.target;
      if (!l) return;
      const u = yn(i).find((d) => d.target === l);
      u && await iL(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (a) => {
      a.preventDefault();
      const l = s.dataset.target;
      l && await nL(e, t, i, l);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await tL(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", ey(i, o.checked);
  });
}
c(eL, "bindTabEvents");
function tL(e, t, n) {
  e._eidolonActiveTab = "scene-links", YT({
    scene: n,
    onComplete: /* @__PURE__ */ c(() => {
      e._eidolonActiveTab = "scene-links", Dl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
c(tL, "openAddDialog");
function nL(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", XT({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ c(() => {
      e._eidolonActiveTab = "scene-links", Dl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
c(nL, "openRemoveDialog");
function iL(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", KT({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ c(() => {
      e._eidolonActiveTab = "scene-links", Dl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
c(iL, "openEditDialog");
const Lm = "eidolon-utilities";
function rL(e) {
  jT() || WT(e.id);
}
c(rL, "onDeleteScene");
function oL() {
  QT(), Hooks.on("deleteScene", rL), Hooks.on("eidolon-utilities.criteriaStateApplied", VT), Hooks.once("ready", () => {
    const e = game.modules.get(Lm);
    e.api || (e.api = {}), e.api.sceneLinks = {
      getSceneLinks: yn,
      setSceneLinks: $l,
      addSceneLink: Na,
      removeSceneLink: Do,
      findLinkByLabel: HT,
      navigateToLink: ty,
      getSyncLinkedCriteria: jd,
      setSyncLinkedCriteria: ey
    }, console.log(`[${Lm}] Scene Links API registered.`);
  });
}
c(oL, "registerSceneLinksHooks");
oL();
const Ti = "application/x-foundry-region-shape", Bd = /* @__PURE__ */ new Map();
function Zu() {
  for (const e of document.querySelectorAll(
    ".rs-shape--insert-before, .rs-shape--insert-after"
  ))
    e.classList.remove("rs-shape--insert-before", "rs-shape--insert-after");
}
c(Zu, "clearAllIndicators");
function sy(e) {
  var t;
  for (const n of Bd.values())
    (t = n.container) == null || t.classList.toggle("rs-drag-active", e);
}
c(sy, "setAllDragActive");
function sL() {
  Zu(), sy(!1);
  for (const e of document.querySelectorAll(
    ".is-dragging, .rs-drop-over"
  ))
    e.classList.remove("is-dragging", "rs-drop-over");
}
c(sL, "globalCleanup");
async function Im(e, t, n) {
  const i = e.dataTransfer.getData(Ti);
  if (!i) return;
  let r;
  try {
    r = JSON.parse(i);
  } catch {
    return;
  }
  const { shape: o, sourceRegionUuid: s, sourceIndex: a } = r;
  if (!o || s == null) return;
  const l = e.ctrlKey || e.metaKey, u = s === t.uuid;
  if (u && !l) {
    const f = n === -1 ? t.shapes.length : n;
    if (f === a || f === a + 1)
      return;
  }
  const d = foundry.utils.deepClone(o);
  if (u) {
    const f = foundry.utils.deepClone(t.shapes);
    f.splice(a, 1);
    const m = n === -1 ? f.length : n, h = a < m ? m - 1 : m;
    f.splice(h, 0, d), await t.update({ shapes: f });
  } else {
    const f = foundry.utils.deepClone(t.shapes), m = n === -1 ? f.length : n;
    if (f.splice(m, 0, d), await t.update({ shapes: f }), l) {
      const h = await fromUuid(s);
      if (h) {
        const g = foundry.utils.deepClone(h.shapes);
        g.splice(a, 1), await h.update({ shapes: g });
      }
    }
  }
}
c(Im, "handleShapeDrop");
function aL(e, t) {
  const n = Me(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const a of s) {
    const l = Number(a.dataset.shapeIndex);
    if (!a.querySelector(".rs-drag-handle")) {
      const d = document.createElement("i");
      d.className = "fa-solid fa-grip-vertical rs-drag-handle", d.title = "Drag to reorder or copy to another region", a.prepend(d);
    }
    a.setAttribute("draggable", "true"), a.classList.add("rs-shape-fieldset");
    let u = !1;
    a.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), a.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[l]), m = JSON.stringify({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: l
      });
      d.dataTransfer.setData(Ti, m), d.dataTransfer.effectAllowed = "copyMove", a.classList.add("is-dragging"), sy(!0);
    }), a.addEventListener("dragover", (d) => {
      if (!d.dataTransfer.types.includes(Ti)) return;
      d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy";
      const f = a.getBoundingClientRect(), m = f.top + f.height / 2, h = d.clientY < m ? "before" : "after";
      Zu(), a.classList.add(
        h === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after"
      );
    }), a.addEventListener("dragleave", () => {
      a.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), a.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), Zu(), !d.dataTransfer.types.includes(Ti)) return;
      const m = (() => {
        const h = a.getBoundingClientRect(), g = h.top + h.height / 2;
        return d.clientY < g ? "before" : "after";
      })() === "before" ? l : l + 1;
      Im(d, i, m);
    }), a.addEventListener("dragend", () => {
      sL();
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (a) => {
    a.dataTransfer.types.includes(Ti) && (a.preventDefault(), a.dataTransfer.dropEffect = a.ctrlKey || a.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (a) => {
    a.dataTransfer.types.includes(Ti) && (a.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (a) => {
    a.relatedTarget && o.contains(a.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (a) => {
    a.preventDefault(), o.classList.remove("rs-drop-over"), a.dataTransfer.types.includes(Ti) && Im(a, i, -1);
  }), Bd.set(i.uuid, { app: e, container: o });
}
c(aL, "injectShapeDragHandles");
function lL(e) {
  const t = e.document;
  t && Bd.delete(t.uuid);
}
c(lL, "cleanupShapeDrag");
const cL = 100, ay = 32;
function uL(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
c(uL, "polygonToPath");
function dL(e, t, n) {
  const { x: i, y: r, width: o, height: s, rotation: a } = e;
  let l = i * t, u = r * t, d = (i + o) * t, f = (r + s) * t;
  if (!a)
    return l = Math.round(l), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(l, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(l, f)];
  const m = (l + d) / 2, h = (u + f) / 2;
  l -= m, u -= h, d -= m, f -= h;
  const g = a * Math.PI / 180, y = Math.cos(g), w = Math.sin(g);
  return [
    new n.IntPoint(Math.round(y * l - w * u + m), Math.round(w * l + y * u + h)),
    new n.IntPoint(Math.round(y * d - w * u + m), Math.round(w * d + y * u + h)),
    new n.IntPoint(Math.round(y * d - w * f + m), Math.round(w * d + y * f + h)),
    new n.IntPoint(Math.round(y * l - w * f + m), Math.round(w * l + y * f + h))
  ];
}
c(dL, "rectangleToPath");
function fL(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, a = r * t, l = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const m = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(a + Math.cos(m) * u), Math.round(l + Math.sin(m) * u)));
  }
  return d;
}
c(fL, "circleToPath");
function mL(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: a, rotation: l } = e, u = r * t, d = o * t, f = s * t, m = a * t, h = (l || 0) * Math.PI / 180, g = Math.cos(h), y = Math.sin(h), w = [];
  for (let v = 0; v < i; v++) {
    const b = 2 * Math.PI * v / i, E = Math.cos(b) * f, S = Math.sin(b) * m;
    w.push(new n.IntPoint(Math.round(u + g * E - y * S), Math.round(d + y * E + g * S)));
  }
  return w;
}
c(mL, "ellipseToPath");
function ed(e, t, n, i = {}) {
  const r = i.vertexCount ?? ay;
  switch (e.type) {
    case "polygon":
      return uL(e.points, t, n);
    case "rectangle":
      return dL(e, t, n);
    case "circle":
      return fL(e, t, n, r);
    case "ellipse":
      return mL(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
c(ed, "shapeToClipperPath");
function ly(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
c(ly, "clipperPathToPolygonShape");
function Om(e) {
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
c(Om, "walkPolyTree");
function cy(e, t, n = {}) {
  const i = n.scalingFactor ?? cL, r = n.vertexCount ?? ay, o = [], s = [];
  for (const m of e)
    m.hole ? s.push(m) : o.push(m);
  if (o.length <= 1 && s.length === 0 || o.length === 0) return null;
  const a = [];
  for (const m of o)
    a.push(ed(m, i, t, { vertexCount: r }));
  const l = new t.Clipper();
  l.AddPaths(a, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  l.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (s.length > 0) {
    const m = [];
    for (const { path: b, hole: E } of Om(u))
      E || m.push(b);
    const h = [];
    for (const b of s) {
      const E = ed(b, i, t, { vertexCount: r });
      t.Clipper.Orientation(E) || E.reverse(), h.push(E);
    }
    const g = new t.Clipper();
    g.AddPaths(h, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const w = [];
    for (const b of y)
      t.Clipper.Orientation(b) && b.reverse(), w.push(b);
    const v = new t.Clipper();
    v.AddPaths(m, t.PolyType.ptSubject, !0), v.AddPaths(w, t.PolyType.ptClip, !0), d = new t.PolyTree(), v.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: m, hole: h } of Om(d))
    f.push(ly(m, i, h));
  return f;
}
c(cy, "mergeShapes");
function hL(e, t) {
  const n = Me(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector("header.region-element.region-shape .region-element-controls");
  if (!r || r.querySelector('[data-action="shapeMergeOverlapping"]')) return;
  const o = document.createElement("a");
  o.className = "control", o.dataset.action = "shapeMergeOverlapping", o.dataset.tooltip = "Merge shapes & apply holes", o.setAttribute("aria-label", "Merge shapes and apply holes"), o.innerHTML = '<i class="fa-solid fa-object-union fa-fw"></i>';
  const s = i.shapes.filter((l) => !l.hole).length, a = i.shapes.filter((l) => l.hole).length;
  s < 2 && (s === 0 || a === 0) && (o.classList.add("disabled"), o.dataset.tooltip = "Need 2+ shapes to merge, or shapes with holes to subtract"), o.addEventListener("click", async (l) => {
    if (l.preventDefault(), o.classList.contains("disabled")) return;
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = cy(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
c(hL, "injectMergeButton");
var jm, jr, uy, dy;
const _t = class _t extends Lt(Tt) {
  constructor() {
    super(...arguments);
    N(this, jr);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var a, l, u;
    const n = CONST.REGION_VISIBILITY, i = ((l = (a = canvas.scene) == null ? void 0 : a.regions) == null ? void 0 : l.contents) ?? [], r = {};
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
    super._onRender(n, i), I(this, jr, uy).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  static open() {
    var r, o;
    if ((((o = (r = canvas.scene) == null ? void 0 : r.regions) == null ? void 0 : o.contents) ?? []).length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    new _t().render(!0);
  }
};
jr = new WeakSet(), uy = /* @__PURE__ */ c(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => I(this, jr, dy).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), dy = /* @__PURE__ */ c(async function() {
  var u, d, f;
  const i = this.element.querySelector("[data-role='visibility-select']"), r = Number(i.value), o = ((d = (u = canvas.scene) == null ? void 0 : u.regions) == null ? void 0 : d.contents) ?? [];
  if (o.length === 0) {
    ui.notifications.info("No regions on this scene."), this.close();
    return;
  }
  const s = o.filter((m) => m.visibility !== r).map((m) => ({ _id: m.id, visibility: r }));
  if (s.length === 0) {
    ui.notifications.info("All regions already have the selected visibility."), this.close();
    return;
  }
  await canvas.scene.updateEmbeddedDocuments("Region", s);
  const a = CONST.REGION_VISIBILITY, l = game.i18n.localize(
    `REGION.VISIBILITY.${(f = Object.entries(a).find(([, m]) => m === r)) == null ? void 0 : f[0]}.label`
  );
  ui.notifications.info(`Set visibility to "${l}" on ${s.length} region(s).`), this.close();
}, "#doApply"), c(_t, "GlobalVisibilityApplication"), le(_t, "APP_ID", `${O}-global-visibility`), le(_t, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(_t, _t, "DEFAULT_OPTIONS"),
  {
    id: _t.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((jm = Se(_t, _t, "DEFAULT_OPTIONS")) == null ? void 0 : jm.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
)), le(_t, "PARTS", {
  content: {
    template: `modules/${O}/templates/global-visibility.html`
  }
});
let td = _t;
const fy = 100, my = 32;
function gL(e) {
  let t = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0, o = !1;
  for (const s of e)
    if (!s.hole)
      switch (s.type) {
        case "polygon":
          for (let a = 0; a < s.points.length; a += 2) {
            const l = s.points[a], u = s.points[a + 1];
            l < t && (t = l), u < n && (n = u), l > i && (i = l), u > r && (r = u), o = !0;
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
            const l = s.x + s.width / 2, u = s.y + s.height / 2, d = s.rotation * Math.PI / 180, f = Math.cos(d), m = Math.sin(d);
            for (const [h, g] of a) {
              const y = h - l, w = g - u, v = f * y - m * w + l, b = m * y + f * w + u;
              v < t && (t = v), b < n && (n = b), v > i && (i = v), b > r && (r = b), o = !0;
            }
          } else
            for (const [l, u] of a)
              l < t && (t = l), u < n && (n = u), l > i && (i = l), u > r && (r = u), o = !0;
          break;
        }
        case "circle": {
          const a = s.radius;
          s.x - a < t && (t = s.x - a), s.y - a < n && (n = s.y - a), s.x + a > i && (i = s.x + a), s.y + a > r && (r = s.y + a), o = !0;
          break;
        }
        case "ellipse": {
          const a = s.radiusX, l = s.radiusY;
          s.x - a < t && (t = s.x - a), s.y - l < n && (n = s.y - l), s.x + a > i && (i = s.x + a), s.y + l > r && (r = s.y + l), o = !0;
          break;
        }
      }
  return o ? { minX: t, minY: n, maxX: i, maxY: r } : null;
}
c(gL, "regionBBox");
function pL(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
c(pL, "bboxOverlaps");
function hy(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(ed(o, t, n, { vertexCount: i }));
  return r;
}
c(hy, "nonHolePaths");
function km(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
c(km, "unionPaths");
function yL(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((a) => Math.abs(n.Clipper.Area(a)) > s);
}
c(yL, "pathsIntersect");
function bL(e, t, n = {}) {
  const i = n.scalingFactor ?? fy, r = n.vertexCount ?? my, o = [];
  for (const a of e) {
    const l = a.shapes ?? [], u = gL(l);
    if (!u) continue;
    const d = hy(l, i, t, r);
    d.length !== 0 && o.push({ region: a, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let a = 0; a < o.length; a++)
    for (let l = a + 1; l < o.length; l++)
      pL(o[a].bbox, o[l].bbox) && yL(o[a].paths, o[l].paths, t, i) && (s.add(o[a].region), s.add(o[l].region));
  return [...s];
}
c(bL, "findOverlappingRegions");
function vL(e, t, n = {}) {
  const i = n.scalingFactor ?? fy, r = n.vertexCount ?? my;
  let o = [];
  const s = [];
  for (let a = 0; a < e.length; a++) {
    const l = e[a], u = l.shapes ?? [], d = hy(u, i, t, r);
    if (a === 0) {
      o = km(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = new t.Clipper();
    f.AddPaths(d, t.PolyType.ptSubject, !0), f.AddPaths(o, t.PolyType.ptClip, !0);
    const m = new t.PolyTree();
    f.Execute(t.ClipType.ctDifference, m, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const h = [], g = [], y = m.Childs();
    for (let v = y.length - 1; v >= 0; v--) g.push(y[v]);
    for (; g.length > 0; ) {
      const v = g.pop();
      h.push(ly(v.Contour(), i, v.IsHole()));
      const b = v.Childs();
      for (let E = b.length - 1; E >= 0; E--) g.push(b[E]);
    }
    for (const v of u)
      v.hole && h.push(foundry.utils.deepClone(v));
    s.push({ region: l, newShapes: h });
    const w = [...o, ...d];
    o = km(w, t);
  }
  return s;
}
c(vL, "resolveOverlaps");
var Bm, _n, ri, fn, yi, gy, py, yy;
const xt = class xt extends Lt(Tt) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    N(this, yi);
    /** @type {object[]} Ordered region documents. */
    N(this, _n, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    N(this, ri, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    N(this, fn, null);
    A(this, _n, [...n.regions ?? []]);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    return {
      regions: p(this, _n).map((n) => ({
        id: n.id,
        name: n.name,
        color: n.color ?? "#999999",
        shapeCount: (n.shapes ?? []).length,
        isSingle: (n.shapes ?? []).length === 1,
        excluded: p(this, ri).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), I(this, yi, gy).call(this);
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
    const i = bL(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new xt({ regions: i }).render(!0);
  }
};
_n = new WeakMap(), ri = new WeakMap(), fn = new WeakMap(), yi = new WeakSet(), gy = /* @__PURE__ */ c(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && I(this, yi, py).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (a) => {
      a.stopPropagation();
      const l = Number(s.dataset.index), u = p(this, _n)[l];
      u && (p(this, ri).has(u.id) ? p(this, ri).delete(u.id) : p(this, ri).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => I(this, yi, yy).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
py = /* @__PURE__ */ c(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      A(this, fn, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(p(this, fn))), requestAnimationFrame(() => r.classList.add("is-dragging"));
    }), r.addEventListener("dragover", (o) => {
      o.preventDefault(), o.dataTransfer.dropEffect = "move";
      const s = r.getBoundingClientRect(), a = s.top + s.height / 2, l = o.clientY < a;
      for (const u of n.querySelectorAll(".overlap-resolver__item"))
        u.classList.remove("or--insert-before", "or--insert-after");
      r.classList.add(l ? "or--insert-before" : "or--insert-after");
    }), r.addEventListener("dragleave", () => {
      r.classList.remove("or--insert-before", "or--insert-after");
    }), r.addEventListener("drop", (o) => {
      o.preventDefault();
      for (const m of n.querySelectorAll(".overlap-resolver__item"))
        m.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
      if (p(this, fn) == null) return;
      const s = Number(r.dataset.index), a = r.getBoundingClientRect(), l = a.top + a.height / 2;
      let u = o.clientY < l ? s : s + 1;
      const d = p(this, fn);
      if (d === u || d + 1 === u) {
        A(this, fn, null);
        return;
      }
      const [f] = p(this, _n).splice(d, 1);
      d < u && u--, p(this, _n).splice(u, 0, f), A(this, fn, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      A(this, fn, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), yy = /* @__PURE__ */ c(async function() {
  const n = p(this, _n).filter((s) => !p(this, ri).has(s.id)), i = vL(n, ClipperLib);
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
}, "#doResolve"), c(xt, "OverlapResolverApplication"), le(xt, "APP_ID", `${O}-overlap-resolver`), le(xt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  Se(xt, xt, "DEFAULT_OPTIONS"),
  {
    id: xt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Bm = Se(xt, xt, "DEFAULT_OPTIONS")) == null ? void 0 : Bm.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
)), le(xt, "PARTS", {
  content: {
    template: `modules/${O}/templates/overlap-resolver.html`
  }
});
let nd = xt;
function wL(e, t) {
  var u;
  const n = Me(t);
  if (!n) return;
  const i = n.querySelector("header.window-header") ?? ((u = n.closest("section")) == null ? void 0 : u.querySelector("header.window-header"));
  if (!i || i.querySelector('[data-action="openGlobalVisibility"]')) return;
  const r = i.querySelector("button.close") ?? i.querySelector('[data-action="close"]'), o = /* @__PURE__ */ c((d) => r ? r.before(d) : i.append(d), "insertBefore"), s = document.createElement("button");
  s.type = "button", s.className = "header-control fa-solid fa-object-union", s.dataset.action = "mergeAllRegionShapes", s.dataset.tooltip = "Merge shapes in all regions", s.setAttribute("aria-label", "Merge shapes in all regions"), s.addEventListener("click", async (d) => {
    var g, y;
    d.preventDefault(), d.stopPropagation();
    const f = ((y = (g = canvas.scene) == null ? void 0 : g.regions) == null ? void 0 : y.contents) ?? [];
    if (f.length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    const m = [];
    for (const w of f) {
      const v = (w.shapes ?? []).map((E) => foundry.utils.deepClone(E)), b = cy(v, ClipperLib);
      b && (b.length >= v.length || m.push({ _id: w.id, shapes: b }));
    }
    if (m.length === 0) {
      ui.notifications.info("Nothing to merge — all regions already have simple shapes.");
      return;
    }
    await canvas.scene.updateEmbeddedDocuments("Region", m);
    const h = m.reduce((w, v) => w + v.shapes.length, 0);
    ui.notifications.info(`Merged shapes in ${m.length} region(s) (${h} shapes total).`);
  }), o(s);
  const a = document.createElement("button");
  a.type = "button", a.className = "header-control fa-solid fa-eye", a.dataset.action = "openGlobalVisibility", a.dataset.tooltip = "Global Region Visibility", a.setAttribute("aria-label", "Set visibility for all regions"), a.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), td.open();
  }), o(a);
  const l = document.createElement("button");
  l.type = "button", l.className = "header-control fa-solid fa-scissors", l.dataset.action = "openOverlapResolver", l.dataset.tooltip = "Overlap Resolver", l.setAttribute("aria-label", "Open overlap resolver"), l.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), nd.open();
  }), o(l);
}
c(wL, "injectRegionLegendButtons");
function EL() {
  Hooks.on("renderRegionConfig", (e, t) => {
    aL(e, t), hL(e, t);
  }), Hooks.on("closeRegionConfig", (e) => {
    lL(e);
  }), Hooks.on("renderRegionLegend", (e, t) => {
    wL(e, t);
  });
}
c(EL, "registerRegionShapeHooks");
EL();
const li = O, Ud = "softVisionAttenuation", Wd = "softVisionBrightness", Vd = "softVisionContrast", Gd = "softVisionSaturation", So = "softFade", yr = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function Ls(e) {
  try {
    const t = Number(game.settings.get(li, e));
    return Number.isFinite(t) ? t : yr[Am(e)];
  } catch {
    return yr[Am(e)] ?? 0;
  }
}
c(Ls, "getNumberSetting");
function Am(e) {
  return {
    [Ud]: "attenuation",
    [Wd]: "brightness",
    [Vd]: "contrast",
    [Gd]: "saturation"
  }[e];
}
c(Am, "settingToDefaultKey");
function SL(e) {
  game.settings.register(li, Ud, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: yr.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(li, Wd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: yr.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(li, Vd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: yr.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(li, Gd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: yr.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
c(SL, "registerSettings");
function CL() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
c(CL, "getVisionModeClass");
function TL() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
c(TL, "getColorAdjustmentsShader");
function LL() {
  const e = CL(), t = TL();
  return !e || !t ? null : new e({
    id: So,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: Ls(Ud),
        brightness: Ls(Wd),
        contrast: Ls(Vd),
        saturation: Ls(Gd)
      }
    }
  });
}
c(LL, "buildSoftVisionMode");
function pc() {
  var t;
  const e = LL();
  return e ? (CONFIG.Canvas.visionModes[So] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (console.warn(`[${li}] Soft Vision: required classes not available yet, deferring.`), !1);
}
c(pc, "refreshVisionMode");
function IL() {
  Hooks.once("init", () => {
    SL(pc);
  }), Hooks.once("setup", () => {
    pc();
  }), Hooks.once("ready", () => {
    CONFIG.Canvas.visionModes[So] || pc();
    const e = game.modules.get(li);
    e.api || (e.api = {}), e.api.softVision = {
      VISION_MODE_ID: So,
      /** Apply the Soft Fade vision mode to all currently controlled tokens. */
      async applyToControlled() {
        const t = canvas.tokens.controlled;
        if (!t.length) {
          ui.notifications.warn("Select at least one token.");
          return;
        }
        for (const n of t)
          await n.document.updateVisionMode(So, !0);
      }
    }, console.log(`[${li}] Soft Vision API registered.`);
  });
}
c(IL, "registerSoftVisionHooks");
IL();
const Hr = O, id = "softLightFade", Zt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), OL = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, kL = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, yc = "uniform float saturation;", AL = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function ML() {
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
c(ML, "collectIlluminationShaders");
function _L(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(yc);
  if (n === -1)
    return console.warn("[eidolon-utilities] Soft Light: could not find uniform anchor in", e.name), !1;
  const i = t.slice(0, n + yc.length) + OL + t.slice(n + yc.length), r = i.indexOf(AL);
  if (r === -1)
    return console.warn("[eidolon-utilities] Soft Light: could not find FALLOFF anchor in", e.name), !1;
  const o = i.slice(0, r) + kL + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: Zt.enabled,
    softFadeThreshold: Zt.threshold,
    softFadeSaturation: Zt.saturation,
    softFadeBrightness: Zt.brightness
  }), !0;
}
c(_L, "patchShaderClass");
function xL() {
  const e = ML();
  let t = 0;
  for (const n of e)
    _L(n) && t++;
  return t;
}
c(xL, "patchIlluminationShaders");
function NL() {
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
c(NL, "getBaseLightSourceProto");
function $L() {
  const e = NL();
  if (!e)
    return console.warn(`[${Hr}] Soft Light: could not find _updateCommonUniforms on BaseLightSource`), !1;
  const t = e._updateCommonUniforms;
  return e._updateCommonUniforms = /* @__PURE__ */ c(function(i) {
    var a, l;
    t.call(this, i);
    const r = i == null ? void 0 : i.uniforms;
    if (!r || !("softFadeEnabled" in r)) return;
    const o = (a = this.object) == null ? void 0 : a.document;
    if (!o) {
      r.softFadeEnabled = !1;
      return;
    }
    const s = (l = o.getFlag) == null ? void 0 : l.call(o, Hr, id);
    if (!(s != null && s.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = s.threshold ?? Zt.threshold, r.softFadeSaturation = s.saturation ?? Zt.saturation, r.softFadeBrightness = s.brightness ?? Zt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
c($L, "patchUniformUpdater");
function DL() {
  Hooks.on("renderAmbientLightConfig", FL);
}
c(DL, "registerLightConfigUI");
function FL(e, t) {
  var v, b, E, S;
  const n = Me(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((v = e.object) == null ? void 0 : v.document) ?? e.object;
  if (!r) return;
  const o = ((b = r.getFlag) == null ? void 0 : b.call(r, Hr, id)) ?? {}, s = o.enabled ?? Zt.enabled, a = o.threshold ?? Zt.threshold, l = o.saturation ?? Zt.saturation, u = o.brightness ?? Zt.brightness, d = `flags.${Hr}.${id}`, f = document.createElement("fieldset");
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
					value="${l}">
				<span class="range-value">${l}</span>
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
  const m = f.querySelector('input[type="checkbox"]'), h = f.querySelector(".eidolon-soft-light-threshold-group"), g = f.querySelector(".eidolon-soft-light-saturation-group"), y = f.querySelector(".eidolon-soft-light-brightness-group"), w = [h, g, y];
  m == null || m.addEventListener("change", () => {
    const T = m.checked;
    for (const L of w)
      L && (L.style.opacity = T ? "" : "0.5");
  });
  for (const T of f.querySelectorAll('input[type="range"]')) {
    const L = (E = T.parentElement) == null ? void 0 : E.querySelector(".range-value");
    L && T.addEventListener("input", () => {
      L.textContent = T.value;
    });
  }
  (S = e.setPosition) == null || S.call(e, { height: "auto" });
}
c(FL, "handleRender");
function PL() {
  Hooks.once("init", () => {
    const e = xL();
    console.log(`[${Hr}] Soft Light: patched ${e} illumination shaders`);
  }), Hooks.once("setup", () => {
    $L() && console.log(`[${Hr}] Soft Light: uniform updater installed`);
  }), DL();
}
c(PL, "registerSoftLightHooks");
PL();
const by = "eidolon-utilities", RL = "directionalTeleport", bc = `${by}.${RL}`, Mm = `[${by}] Directional Teleport:`, Is = ["left", "right", "up", "down"], vc = { left: "Left", right: "Right", up: "Up", down: "Down" }, wc = { left: "fa-arrow-left", right: "fa-arrow-right", up: "fa-arrow-up", down: "fa-arrow-down" }, HL = { left: "fa-arrow-right", right: "fa-arrow-left", up: "fa-arrow-down", down: "fa-arrow-up" };
Hooks.once("init", () => {
  const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, DocumentUUIDField: n, StringField: i } = foundry.data.fields, g = class g extends i {
    /** @override */
    _toInput(b) {
      const E = b.value || "";
      let S = "";
      if (E)
        try {
          const L = fromUuidSync(E);
          if (L) {
            const k = L.parent;
            S = `${L.name} — ${(k == null ? void 0 : k.name) || "?"}`;
          } else
            S = E;
        } catch {
          S = E;
        }
      const T = document.createElement("div");
      return T.classList.add("eidutil-region-picker"), T.dataset.uuid = E, T.innerHTML = `<input type="hidden" name="${b.name}" value="${rr(E)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${rr(S)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${rr(E)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${E ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`, T;
    }
  };
  c(g, "RegionPickerField");
  let r = g;
  const y = class y extends i {
    /** @override — returns static HTML, no event listeners */
    _toInput(b) {
      const E = b.value || "", S = E ? E.split(",").filter((x) => Is.includes(x)) : [], T = S.map(
        (x) => `<span class="eidutil-pill" data-value="${x}"><i class="fa-solid ${wc[x]}"></i> <span>${vc[x]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
      ).join(""), L = S.length > 0 ? ' style="display:none"' : "", k = S.length >= Is.length ? ' style="display:none"' : "", _ = Is.map(
        (x) => `<a class="eidutil-pill-option" data-value="${x}"` + (S.includes(x) ? ' style="display:none"' : "") + `><i class="fa-solid ${wc[x]}"></i> ${vc[x]}</a>`
      ).join(""), D = document.createElement("div");
      return D.classList.add("eidutil-direction-pills"), D.innerHTML = `<input type="hidden" name="${b.name}" value="${E}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${L}>Any direction</span>` + T + `</div><div class="eidutil-pill-add-wrapper"${k}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${_}</div></div>`, D;
    }
  };
  c(y, "DirectionPillField");
  let o = y;
  Hooks.on("renderRegionBehaviorConfig", (v, b) => {
    var _, D;
    const E = b.querySelectorAll(".eidutil-direction-pills");
    if (E.length) {
      const x = b.querySelector('select[name="system.event"]');
      for (const $ of E) l($, x);
    }
    const S = (D = (_ = v.document) == null ? void 0 : _.parent) == null ? void 0 : D.parent, T = S == null ? void 0 : S.id, L = d(S == null ? void 0 : S.folder), k = b.querySelectorAll(".eidutil-region-picker");
    for (const x of k) m(x, T, L);
  });
  function s(v) {
    return (v == null ? void 0 : v.value) === "enter" ? HL : wc;
  }
  c(s, "_iconMap");
  function a(v, b) {
    const E = s(b);
    for (const S of v.querySelectorAll(".eidutil-pill")) {
      const T = S.dataset.value, L = S.querySelector("i:first-child");
      L && E[T] && (L.className = `fa-solid ${E[T]}`);
    }
    for (const S of v.querySelectorAll(".eidutil-pill-option")) {
      const T = S.dataset.value, L = S.querySelector("i");
      L && E[T] && (L.className = `fa-solid ${E[T]}`);
    }
  }
  c(a, "_refreshIcons");
  function l(v, b) {
    const E = v.querySelector('input[type="hidden"]'), S = v.querySelector(".eidutil-pill-box"), T = v.querySelector(".eidutil-pill-empty-hint"), L = v.querySelector(".eidutil-pill-add-wrapper"), k = v.querySelector(".eidutil-pill-add"), _ = v.querySelector(".eidutil-pill-dropdown");
    if (!E || !S || !k || !_) return;
    a(v, b), b && b.addEventListener("change", () => a(v, b));
    const D = /* @__PURE__ */ c(() => {
      const F = [...S.querySelectorAll(".eidutil-pill")].map((q) => q.dataset.value);
      E.value = F.join(",");
    }, "syncHidden"), x = /* @__PURE__ */ c(() => {
      T && (T.style.display = S.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
    }, "updateHint"), $ = /* @__PURE__ */ c(() => {
      const F = S.querySelectorAll(".eidutil-pill").length;
      L && (L.style.display = F >= Is.length ? "none" : "");
    }, "updateAddButton"), M = /* @__PURE__ */ c(() => {
      const F = new Set(E.value ? E.value.split(",") : []);
      for (const q of _.querySelectorAll(".eidutil-pill-option"))
        q.style.display = F.has(q.dataset.value) ? "none" : "";
    }, "updateDropdownOptions"), R = /* @__PURE__ */ c((F) => {
      const q = s(b), H = document.createElement("span");
      H.classList.add("eidutil-pill"), H.dataset.value = F, H.innerHTML = `<i class="fa-solid ${q[F]}"></i> <span>${vc[F]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, S.appendChild(H);
    }, "addPill");
    S.addEventListener("click", (F) => {
      const q = F.target.closest(".eidutil-pill-remove");
      q && (F.preventDefault(), q.closest(".eidutil-pill").remove(), D(), x(), $(), M());
    }), k.addEventListener("pointerdown", (F) => {
      F.preventDefault(), F.stopPropagation(), M();
      const q = _.style.display === "none";
      _.style.display = q ? "block" : "none", q && setTimeout(() => {
        const H = /* @__PURE__ */ c((B) => {
          _.contains(B.target) || (_.style.display = "none", document.removeEventListener("pointerdown", H, !0));
        }, "closeHandler");
        document.addEventListener("pointerdown", H, !0);
      }, 0);
    }), _.addEventListener("pointerdown", (F) => {
      const q = F.target.closest(".eidutil-pill-option");
      q && (F.preventDefault(), F.stopPropagation(), R(q.dataset.value), D(), _.style.display = "none", x(), $());
    });
  }
  c(l, "_activateDirectionPills");
  function u() {
    const v = [];
    for (const b of game.scenes) {
      const E = d(b.folder);
      for (const S of b.regions) {
        const T = S.uuid, L = S.name || "Unnamed Region", k = b.name || "Unnamed Scene", _ = `${E} ${k} ${L}`.toLowerCase();
        v.push({ uuid: T, sceneId: b.id, regionName: L, sceneName: k, folderPath: E, searchText: _ });
      }
    }
    return v;
  }
  c(u, "_buildRegionIndex");
  function d(v) {
    if (!v) return "";
    const b = [];
    let E = v;
    for (; E; )
      b.unshift(E.name), E = E.folder;
    return b.join(" / ");
  }
  c(d, "_folderPath");
  function f(v) {
    var T, L;
    const b = v.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
    if (!b) return null;
    const E = (T = game.scenes) == null ? void 0 : T.get(b[1]);
    return E ? ((L = E.regions) == null ? void 0 : L.get(b[2])) ?? null : null;
  }
  c(f, "_resolveRegionUuid");
  function m(v, b, E) {
    const S = v.querySelector('input[type="hidden"]'), T = v.querySelector(".eidutil-region-search"), L = v.querySelector(".eidutil-region-uuid"), k = v.querySelector(".eidutil-region-mode"), _ = v.querySelector(".eidutil-region-clear"), D = v.querySelector(".eidutil-region-dropdown");
    if (!S || !T || !L || !k || !D) return;
    let x = null, $ = T.value || "", M = !1;
    const R = /* @__PURE__ */ c(() => (x || (x = u()), x), "ensureIndex"), F = /* @__PURE__ */ c((W) => {
      const V = R(), de = (W || "").toLowerCase().trim(), _e = de ? V.filter((re) => re.searchText.includes(de)) : V;
      if (_e.length === 0) {
        D.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
        return;
      }
      const ae = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ new Map(), pe = /* @__PURE__ */ new Map();
      for (const re of _e) {
        const Te = re.sceneName + (re.folderPath ? ` (${re.folderPath})` : "");
        ae.has(Te) || (ae.set(Te, []), ge.set(Te, re.sceneId), pe.set(Te, re.folderPath)), ae.get(Te).push(re);
      }
      const fe = [...ae.keys()].sort((re, Te) => {
        const Be = ge.get(re) === b, Ze = ge.get(Te) === b;
        if (Be !== Ze) return Be ? -1 : 1;
        const z = ta(E, pe.get(re)), ye = ta(E, pe.get(Te));
        return z !== ye ? ye - z : re.localeCompare(Te);
      });
      let Ce = "";
      for (const re of fe) {
        const Te = ae.get(re), Be = ge.get(re) === b;
        Ce += `<div class="eidutil-region-group-label"${Be ? ' data-current-scene="true"' : ""}>${rr(re)}</div>`;
        for (const Ze of Te)
          Ce += `<a class="eidutil-region-option" data-uuid="${rr(Ze.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${rr(Ze.regionName)}</a>`;
      }
      D.innerHTML = Ce;
    }, "renderOptions"), q = /* @__PURE__ */ c(() => {
      F(T.value === $ ? "" : T.value), D.style.display = "block", requestAnimationFrame(() => {
        const W = D.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
        W && W.scrollIntoView({ block: "start" });
      }), setTimeout(() => {
        const W = /* @__PURE__ */ c((V) => {
          v.contains(V.target) || (H(), document.removeEventListener("pointerdown", W, !0));
        }, "closeHandler");
        document.addEventListener("pointerdown", W, !0);
      }, 0);
    }, "openDropdown"), H = /* @__PURE__ */ c(() => {
      D.style.display = "none", T.value = $;
    }, "closeDropdown"), B = /* @__PURE__ */ c((W, V) => {
      S.value = W, $ = V, T.value = V, _ && (_.style.display = W ? "" : "none"), D.style.display = "none";
    }, "select");
    T.addEventListener("focus", () => {
      T.select(), q();
    }), T.addEventListener("input", () => {
      F(T.value), D.style.display = "block";
    }), D.addEventListener("pointerdown", (W) => {
      const V = W.target.closest(".eidutil-region-option");
      if (!V) return;
      W.preventDefault(), W.stopPropagation();
      const de = V.dataset.uuid, _e = V.textContent.trim(), ae = R().find((ge) => ge.uuid === de);
      B(de, ae ? `${ae.regionName} — ${ae.sceneName}` : _e);
    }), _ && _.addEventListener("click", (W) => {
      W.preventDefault(), B("", ""), L.value = "", T.focus();
    });
    const G = /* @__PURE__ */ c((W) => {
      M = W, T.style.display = W ? "none" : "", L.style.display = W ? "" : "none", D.style.display = "none", k.querySelector("i").className = W ? "fa-solid fa-search" : "fa-solid fa-keyboard", k.title = W ? "Switch to search" : "Switch to UUID paste", W ? (L.value = S.value, L.focus(), L.select()) : (T.value = $, T.focus(), T.select());
    }, "setMode");
    k.addEventListener("click", (W) => {
      W.preventDefault(), G(!M);
    });
    const X = /* @__PURE__ */ c(() => {
      const W = L.value.trim();
      if (!W) {
        B("", "");
        return;
      }
      const V = f(W);
      if (V) {
        const de = V.parent;
        B(W, `${V.name} — ${(de == null ? void 0 : de.name) || "?"}`), L.value = W;
      } else
        L.classList.add("eidutil-region-uuid-error"), setTimeout(() => L.classList.remove("eidutil-region-uuid-error"), 1500);
    }, "commitUuid");
    L.addEventListener("keydown", (W) => {
      W.key === "Enter" ? (W.preventDefault(), X()) : W.key === "Escape" && L.blur();
    }), L.addEventListener("blur", X), T.addEventListener("keydown", (W) => {
      if (W.key === "Escape")
        H(), T.blur();
      else if (W.key === "Enter") {
        W.preventDefault();
        const V = D.querySelector(".eidutil-region-option");
        V && V.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
      }
    });
  }
  c(m, "_activateRegionPicker");
  const w = class w extends e {
    static defineSchema() {
      return {
        destination: new r({
          required: !1,
          initial: "",
          nullable: !1
        }),
        choice: new t(),
        directions: new o({
          required: !0,
          initial: "",
          nullable: !1
        }),
        event: new i({
          required: !0,
          initial: "enter",
          choices: {
            enter: "On Enter (from)",
            exit: "On Exit (toward)"
          }
        })
      };
    }
    /* -------------------------------------------------- */
    /*  Direction detection                                */
    /* -------------------------------------------------- */
    /**
     * Determine the primary direction of a movement vector.
     * Returns "left", "right", "up", or "down".
     */
    static _detectDirection(b, E) {
      const S = E.x - b.x, T = E.y - b.y;
      return Math.abs(S) >= Math.abs(T) ? S >= 0 ? "right" : "left" : T >= 0 ? "down" : "up";
    }
    /** Find the first ENTER segment. */
    static _findEnterSegment(b) {
      for (const E of b)
        if (E.type === Region.MOVEMENT_SEGMENT_TYPES.ENTER) return E;
      return null;
    }
    /** Find the last EXIT segment. */
    static _findExitSegment(b) {
      for (let E = b.length - 1; E >= 0; E--)
        if (b[E].type === Region.MOVEMENT_SEGMENT_TYPES.EXIT) return b[E];
      return null;
    }
    /**
     * Check if the token's movement direction matches the configured directions.
     * Empty directions set = match any direction.
     */
    static _matchesDirection(b, E, S) {
      const T = E ? new Set(E.split(",")) : /* @__PURE__ */ new Set();
      if (T.size === 0) return !0;
      const L = S === "enter" ? w._findEnterSegment(b) : w._findExitSegment(b);
      if (!L) return !1;
      const k = w._detectDirection(
        L.from,
        L.to
      );
      if (S === "enter") {
        const _ = { left: "right", right: "left", up: "down", down: "up" }[k];
        return T.has(_);
      }
      return T.has(k);
    }
    /** Enter trigger: teleport the token if direction matches. */
    static async _onTokenMoveIn(b) {
      this.event !== "enter" || !this.destination || b.data.forced || w._matchesDirection(
        b.data.segments,
        this.directions,
        "enter"
      ) && await w._handleTeleport.call(this, b);
    }
    /** Exit trigger: teleport the token if direction matches. */
    static async _onTokenMoveOut(b) {
      this.event !== "exit" || !this.destination || b.data.forced || w._matchesDirection(
        b.data.segments,
        this.directions,
        "exit"
      ) && await w._handleTeleport.call(this, b);
    }
    /** Pre-move: stop the token at the entry point (enter mode only, if direction matches). */
    static async _onTokenPreMove(b) {
      if (!(this.event !== "enter" || !this.destination) && w._matchesDirection(
        b.data.segments,
        this.directions,
        "enter"
      )) {
        for (const E of b.data.segments)
          if (E.type === Region.MOVEMENT_SEGMENT_TYPES.ENTER) {
            b.data.destination = E.to;
            break;
          }
      }
    }
    /* -------------------------------------------------- */
    /*  Core teleport logic                                */
    /* -------------------------------------------------- */
    /** Shared handler for both enter and exit events. */
    static async _handleTeleport(b) {
      const E = fromUuidSync(this.destination);
      if (!(E instanceof RegionDocument)) {
        console.error(`${Mm} ${this.destination} does not exist`);
        return;
      }
      const S = b.data.token, T = b.user;
      if (w._shouldTeleport(S, E, T)) {
        if (S.object) {
          const L = CanvasAnimation.getAnimation(S.object.animationName);
          L && await L.promise;
        }
        this.choice && T.isSelf && !await w._confirmDialog(S, E) || await w._teleportToken(S, E, T);
      }
    }
    /**
     * Determine which user should execute the teleport.
     * Mirrors core logic: owner teleports if they can, otherwise the highest-role active GM.
     */
    static _shouldTeleport(b, E, S) {
      if (b.parent === E.parent || S.can("TOKEN_CREATE") && S.can("TOKEN_DELETE")) return S.isSelf;
      const L = game.users.filter(
        (k) => k.active && k.isGM && k.can("TOKEN_CREATE") && k.can("TOKEN_DELETE")
      );
      return L.length === 0 ? !1 : (L.sort((k, _) => _.role - k.role || k.id.compare(_.id)), L[0].isSelf);
    }
    /** Confirmation dialog using i18n strings. */
    static async _confirmDialog(b, E) {
      var k, _;
      const S = ((_ = (k = foundry.applications) == null ? void 0 : k.api) == null ? void 0 : _.DialogV2) ?? Dialog, T = game.user.isGM ? "EIDUTIL.TYPES.directionalTeleport.ConfirmGM" : "EIDUTIL.TYPES.directionalTeleport.Confirm", L = game.i18n.format(T, {
        token: b.name,
        region: E.name,
        scene: E.parent.name
      });
      return S.confirm({
        window: { title: game.i18n.localize("EIDUTIL.directionalTeleport.typeLabel") },
        content: `<p>${L}</p>`,
        rejectClose: !1
      });
    }
    /* -------------------------------------------------- */
    /*  Random destination (same as core)                  */
    /* -------------------------------------------------- */
    /**
     * Find a random valid position within the destination region.
     * Mirrors core teleportToken #getDestination logic.
     */
    static _getRandomDestination(b, E) {
      const S = b.document.parent, T = S.grid;
      if (b.polygons.length === 0) throw new Error(`${b.document.uuid} is empty`);
      const L = Math.clamp(E.document.elevation, b.bottom, b.top), k = E.getCenterPoint({ x: 0, y: 0 });
      let _;
      if (!T.isGridless) {
        const R = [], [F, q, H, B] = T.getOffsetRange(
          new PIXI.Rectangle(0, 0, S.dimensions.width, S.dimensions.height).fit(b.bounds).pad(1)
        );
        for (let G = F; G < H; G++)
          for (let X = q; X < B; X++) {
            const W = T.getCenterPoint({ i: G, j: X });
            if (!b.polygonTree.testPoint(W)) continue;
            const V = E.getSnappedPosition({ x: W.x - k.x, y: W.y - k.y });
            V.x = Math.round(V.x), V.y = Math.round(V.y), V.elevation = L, b.polygonTree.testPoint(E.getCenterPoint(V)) && E.testInsideRegion(b, V) && R.push(V);
          }
        R.length !== 0 && (_ = R[Math.floor(Math.random() * R.length)]);
      }
      if (_) return _;
      const { vertices: D, indices: x } = b.triangulation, $ = [];
      let M = 0;
      for (let R = 0; R < x.length; R += 3) {
        const F = x[R] * 2, q = x[R + 1] * 2, H = x[R + 2] * 2, B = Math.abs(
          (D[q] - D[F]) * (D[H + 1] - D[F + 1]) - (D[H] - D[F]) * (D[q + 1] - D[F + 1])
        ) / 2;
        M += B, $.push(B);
      }
      for (let R = 0; R < 10; R++) {
        _ = void 0;
        let F, q = M * Math.random();
        for (F = 0; F < $.length - 1 && (q -= $[F], !(q < 0)); F++)
          ;
        const H = 3 * F, B = x[H] * 2, G = x[H + 1] * 2, X = x[H + 2] * 2, W = Math.sqrt(Math.random()), V = Math.random(), de = W * (1 - V), _e = W * V, ae = Math.round(
          D[B] + (D[G] - D[B]) * de + (D[X] - D[B]) * _e - k.x
        ), ge = Math.round(
          D[B + 1] + (D[G + 1] - D[B + 1]) * de + (D[X + 1] - D[B + 1]) * _e - k.y
        );
        _ = { x: ae, y: ge, elevation: L }, b.polygonTree.testPoint(E.getCenterPoint(_)) && E.testInsideRegion(b, _);
      }
      if (!_) throw new Error(`${b.document.uuid} cannot accommodate ${E.document.uuid}`);
      return _;
    }
    /* -------------------------------------------------- */
    /*  Token teleportation                                */
    /* -------------------------------------------------- */
    /** Perform the actual teleportation, handling same-scene and cross-scene cases. */
    static async _teleportToken(b, E, S) {
      const T = E.parent, L = b.parent, k = E.object ?? new CONFIG.Region.objectClass(E);
      let _;
      if (L === T)
        _ = b;
      else {
        const M = b.toObject();
        delete M._id, _ = TokenDocument.implementation.fromSource(M, { parent: T });
      }
      const D = _.object ?? new CONFIG.Token.objectClass(_);
      D.animationContexts.size !== 0 && _.reset();
      let x;
      try {
        x = w._getRandomDestination(
          k,
          D
        );
      } finally {
        E.object || k.destroy({ children: !0 }), (!_.id || !_.object) && D.destroy({ children: !0 });
      }
      if (b === _) {
        await b.update(x, { teleport: !0, forced: !0 });
        return;
      }
      _.updateSource(x);
      const $ = _.toObject();
      T.tokens.has(b.id) ? delete $._id : $._id = b.id, _ = await TokenDocument.implementation.create(_, {
        parent: T,
        keepId: !0
      });
      for (const M of game.combats) {
        const R = [];
        for (const F of M.combatants)
          F.sceneId === L.id && F.tokenId === b.id && R.push({
            _id: F.id,
            sceneId: T.id,
            tokenId: _.id
          });
        R.length && await M.updateEmbeddedDocuments("Combatant", R);
      }
      await b.delete(), S.isSelf ? L.isView && await T.view() : L.id === S.viewedScene && await game.socket.emit("pullToScene", T.id, S.id);
    }
  };
  c(w, "DirectionalTeleportRegionBehaviorType"), le(w, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.directionalTeleport"]), /* -------------------------------------------------- */
  /*  Event handlers                                     */
  /* -------------------------------------------------- */
  le(w, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: w._onTokenMoveIn,
    [CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: w._onTokenPreMove,
    [CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: w._onTokenMoveOut
  });
  let h = w;
  Object.assign(CONFIG.RegionBehavior.dataModels, {
    [bc]: h
  }), CONFIG.RegionBehavior.typeLabels[bc] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[bc] = "fa-solid fa-compass", console.log(`${Mm} Behavior registered.`);
});
Hooks.on("init", () => {
  const e = game.modules.get("betterroofs");
  e != null && e.active && libWrapper.register(
    "eidolon-utilities",
    "CanvasOcclusionMask.prototype._identifyOccludedObjects",
    /* @__PURE__ */ c(function(n, ...i) {
      var s, a, l, u, d, f, m, h, g, y, w, v, b;
      const r = n(...i), o = [];
      for (const E of canvas.tiles.placeables) {
        const S = (a = (s = E.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : a.occlusionLinkId;
        if (!S || !S.includes(",") || r.has(E.mesh) || (l = globalThis._betterRoofs) != null && l.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= E.document.elevation)
          continue;
        const T = S.split(",").map((k) => k.trim());
        let L = !1;
        for (const k of canvas.tiles.placeables) {
          if ((f = globalThis._betterRoofs) != null && f.isLevels && ((h = (m = CONFIG.Levels.currentToken) == null ? void 0 : m.document) == null ? void 0 : h.elevation) >= k.document.elevation || !r.has(k.mesh) || k.id === E.id) continue;
          const _ = (y = (g = k.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, D = (v = (w = k.document.flags) == null ? void 0 : w.betterroofs) == null ? void 0 : v.occlusionLinkId;
          if (_ && T.includes(D)) {
            L = !0;
            break;
          }
        }
        L && (r.add(E.mesh), o.push(E));
      }
      for (const E of o)
        (b = globalThis._betterRoofsHelpers) == null || b.hideTileThroughFog(E);
      return r;
    }, "multiLinkOcclusion"),
    "WRAPPER"
  );
});
//# sourceMappingURL=eidolon-utilities.js.map
