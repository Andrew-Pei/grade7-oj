/* 云端成绩同步：只追加提交流水，读回按题目取最高分。
   SDK 已本地化（vendor/cloud-sdk.js），不依赖外网 CDN；断网或域名不匹配时
   全部静默降级，本地判题与成绩照常工作。 */
(function () {
  'use strict';
  var CFG = window.OJ_CLOUD_CONFIG;
  var TABLE = 'oj_submissions';
  var COLS = 'student_key,name,klass,pid,status,score,max_score,tries,submitted_at';
  var SDK_URL = 'vendor/cloud-sdk.js?v=10';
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

  /* 教师端全量拉取：服务端单次查询上限 1000 行（Content-Range 0-999），
     必须按 id 游标分页循环，否则最新提交会被截掉 */
  var PAGE = 1000;
  async function pullAll() {
    if (!ok) return fail('offline');
    try {
      var all = [], lastId = 0, guard = 0;
      while (guard++ < 500) {
        var q = cloud.database.from(TABLE).select('id,' + COLS)
          .order('id', { ascending: true }).limit(PAGE);
        if (lastId) q = q.gt('id', lastId);
        var r = await q;
        if (r && r.error) return fail(String(r.error.message || 'read failed'));
        var batch = (r && r.data) || [];
        all = all.concat(batch);
        /* 游标拿空才停：服务端单次上限可能小于请求量，不能用 batch.length<PAGE 判断结束 */
        if (!batch.length) break;
        lastId = Number(batch[batch.length - 1].id) || lastId;
        if (!lastId) break;
      }
      return win(mapRows(all));
    } catch (e) { return fail(String(e && e.message || e)); }
  }

  window.OJCloud = {
    init: init, onChange: onChange, push: push, pullMine: pullMine, pullAll: pullAll,
    get available() { return ok; }
  };
})();
