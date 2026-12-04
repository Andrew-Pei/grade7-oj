/* 云端成绩同步：只追加提交流水，读回按题目取最高分。
   SDK 用动态脚本异步加载，绝不阻塞页面；断网、CDN 不可达或域名不匹配时
   全部静默降级，本地判题与成绩照常工作。 */
(function () {
  'use strict';
  var CFG = window.OJ_CLOUD_CONFIG;
  var TABLE = 'oj_submissions';
  var COLS = 'student_key,name,klass,pid,status,score,max_score,tries,submitted_at';
  var SDK_URL = 'https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-cloud-sdk@dev/lib/index.global.js';
  var cloud = null, ok = false, listeners = [];

  function fail(reason) { return { ok: false, rows: [], reason: reason }; }
  function win(rows) { return { ok: true, rows: rows, reason: '' }; }
  function key(name, klass) { return String(name).trim() + '|' + String(klass).trim(); }

  function emit() { listeners.forEach(function (f) { try { f(ok); } catch (e) {} }); }

  function attach() {
    if (!window.WorkBuddyCloud || !window.WorkBuddyCloud.createWorkBuddyCloud) return false;
    try {
      cloud = window.WorkBuddyCloud.createWorkBuddyCloud({
        endpoint: CFG.endpoint,
        oauthRelayBaseUrl: CFG.oauthRelayBaseUrl,
        publishableKey: CFG.publishableKey
      });
      ok = !!(cloud && cloud.database);
    } catch (e) { ok = false; }
    return ok;
  }

  function init() {
    if (!CFG) return false;
    if (window.WorkBuddyCloud) return attach();
    var s = document.createElement('script');
    s.src = SDK_URL;
    s.async = true;
    s.onload = function () { attach(); emit(); };
    s.onerror = function () { emit(); };
    document.head.appendChild(s);
    return false;
  }

  function onChange(fn) { if (fn) listeners.push(fn); }

  function mapRows(rows) {
    return (rows || []).map(function (r) {
      return {
        student_key: r.student_key, name: r.name, klass: r.klass, pid: r.pid,
        status: r.status, score: Number(r.score) || 0,
        max_score: Number(r.max_score) || 0, tries: Number(r.tries) || 1,
        submitted_at: r.submitted_at
      };
    });
  }

  async function push(rec) {
    if (!ok) return fail('offline');
    try {
      var r = await cloud.database.from(TABLE).insert({
        student_key: key(rec.name, rec.klass),
        name: String(rec.name).trim(),
        klass: String(rec.klass).trim(),
        pid: String(rec.pid),
        status: String(rec.status || ''),
        score: Number(rec.score) || 0,
        max_score: Number(rec.maxScore) || 0,
        tries: Number(rec.tries) || 1,
        machine_id: String(rec.machineId || ''),
        submitted_at: new Date(rec.at || Date.now()).toISOString()
      });
      return r && r.error ? fail(String(r.error.message || 'write failed')) : win([]);
    } catch (e) { return fail(String(e && e.message || e)); }
  }

  async function pullMine(name, klass) {
    if (!ok) return fail('offline');
    try {
      var r = await cloud.database.from(TABLE).select(COLS)
        .eq('student_key', key(name, klass)).limit(5000);
      return r && r.error ? fail(String(r.error.message || 'read failed')) : win(mapRows(r && r.data));
    } catch (e) { return fail(String(e && e.message || e)); }
  }

  async function pullAll() {
    if (!ok) return fail('offline');
    try {
      var r = await cloud.database.from(TABLE).select(COLS)
        .order('id', { ascending: true }).limit(20000);
      return r && r.error ? fail(String(r.error.message || 'read failed')) : win(mapRows(r && r.data));
    } catch (e) { return fail(String(e && e.message || e)); }
  }

  window.OJCloud = {
    init: init, onChange: onChange, push: push, pullMine: pullMine, pullAll: pullAll,
    get available() { return ok; }
  };
})();
