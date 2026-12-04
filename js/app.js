/* 主应用：路由、页面渲染、答题交互、教师端 */
(function () {
  'use strict';
  var DATA = window.OJ_DATA, Store = window.OJStore, Judge = window.OJJudge;
  var allWeeks = DATA.weeks;
  var allProblems = allWeeks.reduce(function (a, w) { return a.concat(w.problems.map(function (p) { return Object.assign({ week: w.id, weekTitle: w.title, exam: !!w.exam }, p); })); }, []);
  var app = document.getElementById('app');
  var modal = document.getElementById('modal');
  var editorState = { code: '', problemId: '' };
  var teacherUnlocked = false;

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function hl(code) {
    var re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/[^\n]*|#[a-z]+|\b(?:int|double|char|bool|void|if|else|for|while|do|return|include|using|namespace|std|break|continue|true|false)\b|\b\d+(?:\.\d+)?\b)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(code)) !== null) {
      out += esc(code.slice(last, m.index));
      var t = m[0], cls = /^["']/.test(t) ? 'str' : /^\/\//.test(t) ? 'com' : /^#/.test(t) ? 'pre' : /^\d/.test(t) ? 'num' : 'kw';
      out += '<span class="hl-' + cls + '">' + esc(t) + '</span>';
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function mdInline(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  function problemById(id) { return allProblems.find(function (p) { return p.id === id; }); }
  function weekById(id) { return allWeeks.find(function (w) { return w.id === Number(id); }); }
  function typeName(t) { return { choice: '单选题', judge: '判断题', output: '读程序', fill: '代码填空', code: '编程题' }[t] || t; }
  function statusName(s) { return { AC: '通过', WA: '答案错误', CE: '编译错误', TLE: '运行超时', RE: '运行错误' }[s] || s; }
  function rec(pid) { var s = Store.current(); return s && s.submissions[pid] || null; }
  function isSolved(pid) { var r = rec(pid), p = problemById(pid); return !!(r && p && (r.bestScore || r.score || 0) >= p.points); }
  function scoreOf(pid) { var r = rec(pid); return r ? (r.bestScore || r.score || 0) : 0; }
  function download(name, text) {
    var blob = new Blob(['\uFEFF' + text], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }
  function toast(msg, kind) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(t._timer); t._timer = setTimeout(function () { t.className = 'toast'; }, 2600);
  }
  function unlockCheck(weekId) {
    if (!Store.settings.sequentialUnlock || weekId <= 1) return true;
    var prev = weekById(weekId - 1);
    var got = prev.problems.reduce(function (a, p) { return a + scoreOf(p.id); }, 0);
    var max = prev.problems.reduce(function (a, p) { return a + p.points; }, 0);
    return got >= max * 0.6;
  }

  /* ---------- 路由 ---------- */
  function route() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { page: parts[0] || 'home', arg: parts[1] || '' };
  }
  function go(path) { location.hash = '#/' + path; }

  /* ---------- 身份 ---------- */
  function renderIdentity() {
    var existing = Store.data.students;
    modal.innerHTML = '<div class="modal-card identity-card">' +
      '<div class="identity-hero"><div class="logo-mark">OJ</div><h1>' + esc(Store.settings.siteTitle) + '</h1>' +
      '<p>' + esc(Store.settings.school) + ' · ' + esc(DATA.meta.subtitle) + '</p></div>' +
      '<div class="identity-body">' +
      '<h2>先告诉我是谁 😊</h2><p class="muted">填好姓名和班级，成绩才会记到你名下。同一台电脑可以切换身份。</p>' +
      '<form id="identity-form">' +
      '<label>姓名<input name="name" required maxlength="20" placeholder="例如：张小明" autocomplete="off"></label>' +
      '<label>班级 / 学号<input name="klass" required maxlength="20" placeholder="例如：初一(3)班 12号"></label>' +
      '<button class="btn primary big" type="submit">开始学习 →</button></form>' +
      (existing.length ? '<div class="identity-existing"><div class="muted small">或者切换到已有身份：</div><div class="chip-row">' +
        existing.map(function (s) { return '<button class="chip" data-act="switch" data-id="' + esc(s.id) + '">' + esc(s.name) + ' · ' + esc(s.klass) + '</button>'; }).join('') + '</div></div>' : '') +
      '</div></div>';
    modal.classList.add('show');
  }
  function closeModal() { modal.classList.remove('show'); modal.innerHTML = ''; }

  /* ---------- 布局 ---------- */
  function shell(active, body) {
    var s = Store.current(), pg = Store.progress(s);
    var nav = [['home', '课程首页'], ['progress', '我的成绩'], ['board', '排行榜'], ['teacher', '教师端']];
    return '<header class="topbar"><div class="topbar-inner">' +
      '<a class="brand" href="#/home"><span class="logo-mark small">OJ</span><span class="brand-txt">' + esc(Store.settings.siteTitle) + '</span></a>' +
      '<nav class="nav">' + nav.map(function (n) {
        return '<a href="#/' + n[0] + '" class="' + (active === n[0] ? 'active' : '') + '">' + n[1] + '</a>';
      }).join('') + '</nav>' +
      '<div class="topbar-right"><span class="score-pill" title="我的累计得分">' + pg.score + ' / ' + pg.max + ' 分</span>' +
      '<button class="user-btn" data-act="identity" title="切换身份">' + esc(s.name) + ' <span class="muted">' + esc(s.klass) + '</span> ▾</button></div>' +
      '</div></header><main class="main">' + body + '</main>' +
      '<footer class="footer">' + esc(Store.settings.school) + ' · ' + esc(Store.settings.siteTitle) +
      ' · 共 ' + DATA.meta.totalProblems + ' 题 / ' + DATA.meta.totalPoints + ' 分 · 代码在本机浏览器中运行，不上传服务器</footer>';
  }

  /* ---------- 首页 ---------- */
  function renderHome() {
    var pg = Store.progress(Store.current());
    var cards = allWeeks.map(function (w) {
      var p = pg.byWeek[w.id - 1];
      var pct = p.max ? Math.round(p.score / p.max * 100) : 0;
      var locked = !unlockCheck(w.id);
      return '<a class="week-card ' + (pct === 100 ? 'done' : '') + ' ' + (locked ? 'locked' : '') + ' ' + (w.exam ? 'exam' : '') + '" ' +
        (locked ? 'data-act="locked"' : 'href="#/week/' + w.id + '"') + '>' +
        '<div class="wc-head"><span class="wc-no">W' + String(w.id).padStart(2, '0') + '</span>' +
        (w.exam ? '<span class="tag exam-tag">测评</span>' : '') + (pct === 100 ? '<span class="tag ok-tag">已完成</span>' : '') + '</div>' +
        '<h3>' + esc(w.title) + '</h3><p class="wc-topic">' + esc(w.topic) + '</p>' +
        '<div class="wc-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="wc-foot"><span>' + p.done + '/' + p.total + ' 题通过</span><span>' + p.score + '/' + p.max + ' 分</span></div>' +
        (locked ? '<div class="wc-lock">🔒 完成上一周 60% 后解锁</div>' : '') + '</a>';
    }).join('');
    var body = '<section class="hero"><div class="hero-txt"><h1>本学期，一起把代码写对 ✨</h1>' +
      '<p>16 周 · 每周一节课 · 从第一行 cout 到能自己写函数。每做完一题，这里都会记住。</p>' +
      '<div class="hero-actions"><a class="btn primary" href="#/week/' + Math.min(16, pg.byWeek.findIndex(function (w) { return w.score < w.max; }) + 1 || 1) + '">继续上次进度 →</a>' +
      '<a class="btn ghost" href="#/progress">看看我的成绩</a></div></div>' +
      '<div class="hero-stats"><div><b>' + pg.solved + '</b><span>已通过题目</span></div><div><b>' + pg.score + '</b><span>累计得分</span></div>' +
      '<div><b>' + Math.round(pg.score / pg.max * 100) + '%</b><span>学期进度</span></div></div></section>' +
      '<section class="section"><div class="section-head"><h2>16 周课程</h2><span class="muted">按顺序学，随时可以回头重做</span></div>' +
      '<div class="week-grid">' + cards + '</div></section>';
    return shell('home', body);
  }

  /* ---------- 周详情 ---------- */
  function renderWeek(id) {
    var w = weekById(id);
    if (!w) return shell('home', '<div class="empty">没有找到这一周，<a href="#/home">返回首页</a></div>');
    var sub = Store.current().submissions;
    var rows = w.problems.map(function (p, i) {
      var r = sub[p.id], solved = isSolved(p.id);
      return '<a class="prob-row" href="#/problem/' + p.id + '">' +
        '<span class="pr-no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="pr-status ' + (solved ? 'ok' : (r ? 'try' : '')) + '">' + (solved ? '✓' : (r ? '·' : '')) + '</span>' +
        '<span class="pr-main"><b>' + esc(p.title) + '</b><small>' + esc(p.desc.slice(0, 46)) + '…</small></span>' +
        '<span class="tag">' + typeName(p.type) + '</span>' +
        '<span class="pr-score">' + (r ? (r.bestScore || r.score) : 0) + '/' + p.points + '</span></a>';
    }).join('');
    var body = '<div class="crumb"><a href="#/home">课程首页</a> / 第 ' + w.id + ' 周</div>' +
      '<section class="week-head"><div><span class="tag big-tag">' + (w.exam ? '阶段测评' : 'W' + String(w.id).padStart(2, '0')) + '</span>' +
      '<h1>' + esc(w.title) + '</h1><p class="muted">' + esc(w.topic) + '</p></div>' +
      '<a class="btn ghost" href="#/week/' + (w.id > 1 ? w.id - 1 : 1) + '">← 上一周</a>' +
      '<a class="btn ghost" href="#/week/' + (w.id < 16 ? w.id + 1 : 16) + '">下一周 →</a></section>' +
      '<section class="knowledge"><h2>本周知识点</h2><ul>' + w.knowledge.map(function (k) { return '<li>' + mdInline(k) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="section"><div class="section-head"><h2>本周题目</h2><span class="muted">' + w.problems.length + ' 题 · ' + w.problems.reduce(function (a, p) { return a + p.points; }, 0) + ' 分</span></div>' +
      '<div class="prob-list">' + rows + '</div></section>';
    return shell('home', body);
  }

  /* ---------- 答题页 ---------- */
  function answerArea(p) {
    var r = rec(p.id);
    var saved = r ? (r.lastAnswer !== undefined ? r.lastAnswer : '') : '';
    var key = window.OJAnswers.get(p.id).answer;
    if (p.type === 'choice') {
      return '<div class="options">' + p.options.map(function (o, i) {
        return '<label class="option ' + (Number(saved) === i ? 'selected' : '') + '"><input type="radio" name="answer" value="' + i + '" ' + (Number(saved) === i ? 'checked' : '') + '>' +
          '<span class="opt-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span></label>';
      }).join('') + '</div>';
    }
    if (p.type === 'judge') {
      return '<div class="options two">' +
        ['正确', '错误'].map(function (t, i) {
          var v = i === 0 ? 'true' : 'false';
          return '<label class="option ' + (String(saved) === v ? 'selected' : '') + '"><input type="radio" name="answer" value="' + v + '" ' + (String(saved) === v ? 'checked' : '') + '>' +
            '<span class="opt-key">' + (i ? '✗' : '✓') + '</span><span>' + t + '</span></label>';
        }).join('') + '</div>';
    }
    if (p.type === 'output') {
      return '<label class="field-label">写出运行结果' + (String(key).indexOf('\n') >= 0 ? '（多行请换行填写）' : '') + '</label>' +
        '<textarea class="answer-input" id="answer-text" rows="4" placeholder="把程序输出的内容原样写在这里">' + esc(saved) + '</textarea>';
    }
    if (p.type === 'fill') {
      return '<label class="field-label">填入 `___` 处的内容（只填空缺部分）</label>' +
        '<input class="answer-input one-line" id="answer-text" value="' + esc(saved) + '" placeholder="只填 ___ 处缺少的内容" autocomplete="off">';
    }
    return '';
  }

  function editorArea(p) {
    var r = rec(p.id);
    var code = (editorState.problemId === p.id) ? editorState.code : (r && r.lastCode || p.starter || '#include <iostream>\nusing namespace std;\nint main(){\n    \n    return 0;\n}');
    return '<div class="editor-wrap">' +
      '<div class="editor-toolbar"><span class="editor-title">main.cpp</span>' +
      '<button class="mini-btn" data-act="reset-code">恢复模板</button>' +
      '<button class="mini-btn" data-act="self-run">自测运行 ▶</button>' +
      '<span class="muted small">Ctrl + Enter 提交</span></div>' +
      '<div class="editor"><div class="gutter" id="gutter"></div>' +
      '<textarea id="code-editor" spellcheck="false" autocomplete="off" autocapitalize="off">' + esc(code) + '</textarea></div>' +
      '<div class="self-run-box" id="self-run-box" hidden>' +
      '<div class="srt-head"><b>自测运行</b><span class="muted small">自己给一组输入，看看程序输出什么（不计分）</span>' +
      '<button class="mini-btn" data-act="close-run">收起</button></div>' +
      '<label class="field-label">输入 (stdin)</label><textarea id="run-input" rows="2" placeholder="例如：3 5"></textarea>' +
      '<div class="srt-actions"><button class="btn small primary" data-act="do-run">运行</button></div>' +
      '<div id="run-output" class="run-output"></div></div>' +
      '</div>';
  }

  function renderProblem(id) {
    var p = problemById(id);
    if (!p) return shell('home', '<div class="empty">没有找到这道题，<a href="#/home">返回首页</a></div>');
    var r = rec(p.id);
    var left = '<div class="crumb"><a href="#/home">课程首页</a> / <a href="#/week/' + p.week + '">第 ' + p.week + ' 周</a> / ' + esc(p.title) + '</div>' +
      '<div class="problem-card"><div class="pc-head"><span class="tag">' + typeName(p.type) + '</span>' +
      '<span class="tag">' + p.points + ' 分</span>' + (isSolved(p.id) ? '<span class="tag ok-tag">已通过</span>' : (r ? '<span class="tag warn-tag">已尝试 ' + r.tries + ' 次</span>' : '')) + '</div>' +
      '<h1>' + esc(p.title) + '</h1><div class="pc-desc">' + mdInline(p.desc) + '</div>' +
      (p.snippet ? '<div class="block-label">' + (p.type === 'code' || p.type === 'fill' || p.type === 'output' ? '代码 / 示例' : '示例') + '</div><pre class="code-block">' + hl(p.snippet) + '</pre>' : '') +
      (p.type === 'code' ? '<div class="tips"><b>提示</b><ul><li>只支持本周学过的语法：iostream、cin/cout、if/else、for/while、数组、函数。</li>' +
        '<li>暂时不支持 <code>string</code>、<code>vector</code>、<code>max()</code> / <code>min()</code>，需要自己用 if 比较。</li>' +
        '<li>程序必须在限定时间内结束，写死循环会被判「运行超时」。</li></ul></div>' : '') +
      '</div>';
    var right = '<div class="answer-card">' +
      '<div class="ac-head"><h2>' + (p.type === 'code' ? '编写程序' : '作答') + '</h2><span class="muted small">' + esc(p.id) + '</span></div>' +
      (p.type === 'code' ? editorArea(p) : '<div class="objective-area">' + answerArea(p) + '</div>') +
      '<div class="submit-row"><button class="btn primary big" data-act="submit" data-pid="' + esc(p.id) + '">提交判题</button>' +
      '<span class="muted small" id="judging-hint"></span></div>' +
      '<div id="result-area"></div>' +
      (r ? '<div class="last-record"><b>上次记录：</b>' + statusName(r.bestStatus || r.status) + ' · 最高 ' + (r.bestScore || r.score) + '/' + p.points + ' 分</div>' : '') +
      '</div>';
    var nav = '<div class="problem-nav">' + (function () {
      var idx = allProblems.findIndex(function (x) { return x.id === p.id; });
      var prev = allProblems[idx - 1], next = allProblems[idx + 1];
      return (prev ? '<a class="btn ghost small" href="#/problem/' + prev.id + '">← 上一题</a>' : '') +
        (next ? '<a class="btn ghost small" href="#/problem/' + next.id + '">下一题 →</a>' : '') +
        '<a class="btn ghost small" href="#/week/' + p.week + '">返回本周</a>';
    })() + '</div>';
    return shell('home', '<div class="problem-layout"><div class="pl-left">' + left + '</div><div class="pl-right">' + right + nav + '</div></div>');
  }

  /* ---------- 结果面板 ---------- */
  function resultPanel(p, res) {
    var cls = res.status === 'AC' ? 'ac' : 'bad';
    var html = '<div class="result-panel ' + cls + '"><div class="rp-head">' +
      '<span class="rp-badge">' + res.status + '</span><b>' + statusName(res.status) + '</b>' +
      '<span class="rp-score">' + res.score + ' / ' + p.points + ' 分</span></div>';
    if (res.status === 'AC') html += '<p>全部通过，漂亮！🎉 这一题的分数已经记下了。</p>';
    else html += '<p>还差一点。看看下面的反馈，改完再提交一次（成绩取最高的一次，重做不会掉分）。</p>';

    // 期中 / 期末测评：默认只给分数，不给答案和讲评，保证测评结果真实
    var hideFeedback = p.exam && !Store.settings.examShowFeedback;
    if (hideFeedback) {
      html += '<div class="exam-notice">📝 测评模式：详细反馈已隐藏，讲评课上由老师统一讲解。分数已计入成绩。</div></div>';
      return html;
    }

    if (res.details && res.details.length) {
      html += '<div class="test-head">测试点 <b>' + res.passed + '/' + res.total + '</b> 通过</div><div class="test-list">';
      res.details.forEach(function (d) {
        html += '<div class="test-item ' + (d.pass ? 'pass' : 'fail') + '" data-act="toggle-test" data-i="' + d.index + '">' +
          '<span class="ti-dot"></span><span>#' + d.index + '</span><span class="ti-status">' + d.status + '</span>' +
          (d.error ? '<span class="ti-err">' + esc(d.error) + '</span>' : '') + '<span class="ti-more">详情 ▾</span></div>' +
          '<div class="test-detail" id="td-' + d.index + '" hidden>' +
          (d.input ? '<div><b>输入</b><pre>' + esc(d.input) + '</pre></div>' : '') +
          (Store.settings.showExpected ? '<div><b>期望输出</b><pre>' + esc(d.expected) + '</pre></div>' : '') +
          '<div><b>你的输出</b><pre>' + esc(d.actual || '（无输出）') + '</pre></div></div>';
      });
      html += '</div>';
    } else if (Store.settings.showExpected && res.expected !== undefined) {
      html += '<div class="expected-line">正确答案：<code>' + esc(String(res.expected).replace(/\n/g, ' / ')) + '</code></div>';
    }
    if (res.error) html += '<div class="err-box">' + esc(res.error) + '</div>';
    var ana = window.OJAnswers.get(p.id).analysis;
    if (ana && Store.settings.showAnalysis && (res.status === 'AC' || res.showAnalysisAnyway)) {
      html += '<div class="analysis"><b>💡 讲评</b><p>' + mdInline(ana) + '</p></div>';
    }
    html += '</div>';
    return html;
  }

  /* ---------- 我的成绩 ---------- */
  function renderProgress() {
    var s = Store.current(), pg = Store.progress(s);
    var wrong = allProblems.filter(function (p) { var r = s.submissions[p.id]; return r && (r.bestScore || r.score) < p.points; });
    var bars = pg.byWeek.map(function (w) {
      var pct = w.max ? Math.round(w.score / w.max * 100) : 0;
      return '<div class="stat-row"><a href="#/week/' + w.week + '" class="sr-name">W' + String(w.week).padStart(2, '0') + ' ' + esc(w.title) + (w.exam ? ' <span class="tag exam-tag">测评</span>' : '') + '</a>' +
        '<div class="sr-bar"><i style="width:' + pct + '%"></i></div><span class="sr-val">' + w.score + '/' + w.max + '</span></div>';
    }).join('');
    var body = '<div class="crumb"><a href="#/home">课程首页</a> / 我的成绩</div>' +
      '<h1 class="page-title">我的成绩单 <span class="muted small">' + esc(s.name) + ' · ' + esc(s.klass) + '</span></h1>' +
      '<div class="stat-cards"><div class="stat-card"><b>' + pg.score + '</b><span>累计得分 / ' + pg.max + '</span></div>' +
      '<div class="stat-card"><b>' + pg.solved + '</b><span>通过题目 / ' + pg.total + '</span></div>' +
      '<div class="stat-card"><b>' + Math.round(pg.score / pg.max * 100) + '%</b><span>学期完成度</span></div>' +
      '<div class="stat-card"><b>' + pg.tried + '</b><span>已尝试题目</span></div></div>' +
      '<section class="section"><div class="section-head"><h2>每周得分</h2><span class="muted">点周次可以回到那一周继续做</span></div><div class="stat-list">' + bars + '</div></section>' +
      '<section class="section"><div class="section-head"><h2>还没拿满分的题</h2><span class="muted">' + wrong.length + ' 题</span></div>' +
      (wrong.length ? '<div class="prob-list">' + wrong.map(function (p) {
        return '<a class="prob-row" href="#/problem/' + p.id + '"><span class="pr-status try">·</span><span class="pr-main"><b>' + esc(p.title) + '</b><small>第 ' + p.week + ' 周 · ' + typeName(p.type) + '</small></span><span class="pr-score">' + scoreOf(p.id) + '/' + p.points + '</span></a>';
      }).join('') + '</div>' : '<div class="empty">全部满分，太厉害了 🏆</div>') + '</section>';
    return shell('progress', body);
  }

  /* ---------- 排行榜 ---------- */
  function renderBoard() {
    var rows = Store.leaderboard();
    var body = '<div class="crumb"><a href="#/home">课程首页</a> / 排行榜</div>' +
      '<h1 class="page-title">班级排行榜</h1>' +
      '<p class="muted">按累计得分排序。这份榜单记录的是<b>这台电脑</b>上登录过的同学；机房有多台电脑时，请在教师端用「导出明细 / 导入合并」汇总。</p>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>名次</th><th>姓名</th><th>班级</th><th>通过题数</th><th>得分</th><th>最近提交</th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (r, i) {
        var medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
        return '<tr><td class="rank">' + medal + '</td><td><b>' + esc(r.name) + '</b>' + (r.id === Store.data.currentId ? '<span class="tag">我</span>' : '') + '</td>' +
          '<td>' + esc(r.klass) + '</td><td>' + r.solved + '</td><td><b>' + r.score + '</b></td><td class="muted small">' + (r.lastAt ? new Date(r.lastAt).toLocaleString('zh-CN') : '—') + '</td></tr>';
      }).join('') : '<tr><td colspan="6" class="empty">还没有成绩，先去做一题吧</td></tr>') +
      '</tbody></table></div>';
    return shell('board', body);
  }

  /* ---------- 教师端 ---------- */
  function renderTeacher() {
    if (!teacherUnlocked) {
      return shell('teacher', '<div class="crumb"><a href="#/home">课程首页</a> / 教师端</div>' +
        '<div class="login-card"><h1>教师端</h1><p class="muted">成绩统计、导出报表和课程设置。请输入教师密码。</p>' +
        '<form id="teacher-login"><label>教师密码<input type="password" name="pwd" required autocomplete="off" placeholder="默认 cqbz2026"></label>' +
        '<button class="btn primary big" type="submit">进入 →</button></form>' +
        '<p class="muted small">密码保存在本机设置里，可在进入后修改。</p></div>');
    }
    var rows = Store.leaderboard();
    var total = rows.length;
    var avg = total ? Math.round(rows.reduce(function (a, r) { return a + r.score; }, 0) / total) : 0;
    var weekStat = allWeeks.map(function (w) {
      var done = 0, full = 0;
      Store.data.students.forEach(function (s) {
        var sc = w.problems.reduce(function (a, p) { var r = s.submissions[p.id]; return a + (r ? (r.bestScore || r.score) : 0); }, 0);
        var mx = w.problems.reduce(function (a, p) { return a + p.points; }, 0);
        if (sc > 0) done++; if (sc >= mx) full++;
      });
      return { w: w, done: done, full: full };
    });
    var body = '<div class="crumb"><a href="#/home">课程首页</a> / 教师端</div>' +
      '<h1 class="page-title">教师工作台</h1>' +
      '<div class="stat-cards"><div class="stat-card"><b>' + total + '</b><span>已登记学生</span></div>' +
      '<div class="stat-card"><b>' + avg + '</b><span>平均得分 / ' + DATA.meta.totalPoints + '</span></div>' +
      '<div class="stat-card"><b>' + rows.filter(function (r) { return r.solved > 0; }).length + '</b><span>有提交记录</span></div>' +
      '<div class="stat-card"><b>' + DATA.meta.totalProblems + '</b><span>题库总题数</span></div></div>' +
      '<section class="section"><div class="section-head"><h2>成绩报表</h2><div class="btn-row">' +
      '<button class="btn small" data-act="export-summary">导出成绩汇总 CSV</button>' +
      '<button class="btn small" data-act="export-detail">导出明细（用于合并）</button>' +
      '<button class="btn small" data-act="import-detail">导入合并 CSV</button>' +
      '<input type="file" id="import-file" accept=".csv,text/csv" hidden></div></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>姓名</th><th>班级</th><th>通过</th><th>得分</th><th>完成度</th><th>最近提交</th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (r) {
        return '<tr><td><b>' + esc(r.name) + '</b></td><td>' + esc(r.klass) + '</td><td>' + r.solved + '/' + DATA.meta.totalProblems + '</td><td><b>' + r.score + '</b></td>' +
          '<td><div class="mini-bar"><i style="width:' + Math.round(r.score / r.max * 100) + '%"></i></div></td>' +
          '<td class="muted small">' + (r.lastAt ? new Date(r.lastAt).toLocaleString('zh-CN') : '—') + '</td></tr>';
      }).join('') : '<tr><td colspan="6" class="empty">还没有学生数据</td></tr>') + '</tbody></table></div></section>' +
      '<section class="section"><div class="section-head"><h2>各周完成情况</h2><span class="muted">「有人做」/「全对」人数</span></div>' +
      '<div class="stat-list">' + weekStat.map(function (x) {
        return '<div class="stat-row"><span class="sr-name">W' + String(x.w.id).padStart(2, '0') + ' ' + esc(x.w.title) + (x.w.exam ? ' <span class="tag exam-tag">测评</span>' : '') + '</span>' +
          '<div class="sr-bar"><i style="width:' + (total ? Math.round(x.done / total * 100) : 0) + '%"></i></div>' +
          '<span class="sr-val">' + x.done + ' / ' + x.full + ' 人</span></div>';
      }).join('') + '</div></section>' +
      '<section class="section"><div class="section-head"><h2>课程设置</h2></div>' +
      '<form id="settings-form" class="settings"><label>网站名称<input name="siteTitle" value="' + esc(Store.settings.siteTitle) + '"></label>' +
      '<label>学校 / 单位<input name="school" value="' + esc(Store.settings.school) + '"></label>' +
      '<label>教师密码<input name="teacherPassword" value="' + esc(Store.settings.teacherPassword) + '"></label>' +
      '<div class="checks"><label><input type="checkbox" name="showAnalysis" ' + (Store.settings.showAnalysis ? 'checked' : '') + '> 提交后显示讲评</label>' +
      '<label><input type="checkbox" name="showExpected" ' + (Store.settings.showExpected ? 'checked' : '') + '> 编程题显示期望输出</label>' +
      '<label><input type="checkbox" name="sequentialUnlock" ' + (Store.settings.sequentialUnlock ? 'checked' : '') + '> 按周顺序解锁（上一周达 60% 才开放下一周）</label>' +
      '<label><input type="checkbox" name="examShowFeedback" ' + (Store.settings.examShowFeedback ? 'checked' : '') + '> 期中 / 期末测评显示详细反馈（默认关闭，只给分数）</label></div>' +
      '<button class="btn primary" type="submit">保存设置</button></form>' +
      '<div class="danger-zone"><div><b>清空本机全部成绩</b><p class="muted small">只影响这台电脑，不会删除网站题库。清空前请先导出报表。</p></div>' +
      '<button class="btn danger" data-act="reset">清空数据</button></div></section>';
    return shell('teacher', body);
  }

  /* ---------- 渲染入口 ---------- */
  function render() {
    if (!Store.current()) { renderIdentity(); return; }
    closeModal();
    var r = route(), html = '';
    if (r.page === 'week') html = renderWeek(r.arg);
    else if (r.page === 'problem') html = renderProblem(r.arg);
    else if (r.page === 'progress') html = renderProgress();
    else if (r.page === 'board') html = renderBoard();
    else if (r.page === 'teacher') html = renderTeacher();
    else html = renderHome();
    app.innerHTML = html;
    if (r.page === 'problem') initEditor(problemById(r.arg));
    window.scrollTo(0, 0);
  }

  /* ---------- 编辑器交互 ---------- */
  function initEditor(p) {
    if (!p || p.type !== 'code') return;
    var ta = document.getElementById('code-editor'), gutter = document.getElementById('gutter');
    if (!ta) return;
    editorState.problemId = p.id;
    editorState.code = ta.value;
    function syncGutter() {
      var n = ta.value.split('\n').length;
      gutter.innerHTML = Array.from({ length: n }, function (_, i) { return i + 1; }).join('\n');
      gutter.scrollTop = ta.scrollTop;
    }
    syncGutter();
    ta.addEventListener('input', function () { editorState.code = ta.value; syncGutter(); });
    ta.addEventListener('scroll', function () { gutter.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var st = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, st) + '    ' + ta.value.slice(en);
        ta.selectionStart = ta.selectionEnd = st + 4;
        editorState.code = ta.value; syncGutter();
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doSubmit(p.id); }
    });
    // 选中单选项高亮
    document.querySelectorAll('.option input').forEach(function (i) {
      i.addEventListener('change', function () {
        document.querySelectorAll('.option').forEach(function (o) { o.classList.remove('selected'); });
        i.closest('.option').classList.add('selected');
      });
    });
  }

  function getAnswer(p) {
    if (p.type === 'choice' || p.type === 'judge') {
      var c = document.querySelector('input[name="answer"]:checked');
      return c ? c.value : null;
    }
    var t = document.getElementById('answer-text');
    return t ? t.value : '';
  }

  /* ---------- 提交判题 ---------- */
  async function doSubmit(pid) {
    var p = problemById(pid);
    if (!p) return;
    var hint = document.getElementById('judging-hint'), area = document.getElementById('result-area');
    var btn = document.querySelector('[data-act="submit"]');
    var answer, code = '';
    if (p.type === 'code') {
      var ta = document.getElementById('code-editor');
      code = ta ? ta.value : '';
      editorState.code = code;
      if (!code.trim()) { toast('还没写代码呢', 'warn'); return; }
    } else {
      answer = getAnswer(p);
      if (answer === null || String(answer).trim() === '') { toast('请先作答', 'warn'); return; }
    }
    if (btn) btn.disabled = true;
    if (hint) hint.textContent = p.type === 'code' ? '正在运行测试点…' : '正在批改…';

    var res;
    try {
      if (p.type === 'code') {
        res = await Judge.judgeCode(p, code);
        res.maxScore = p.points;
      } else {
        var chk = Judge.checkAnswer(p, answer);
        res = { status: chk.pass ? 'AC' : 'WA', score: chk.pass ? p.points : 0, maxScore: p.points, expected: chk.expected, showAnalysisAnyway: true };
      }
    } catch (e) {
      res = { status: 'RE', score: 0, maxScore: p.points, error: '判题出错：' + String(e.message || e) };
    }
    Store.submit(pid, res, { code: code, answer: answer });
    if (area) area.innerHTML = resultPanel(p, res);
    if (hint) hint.textContent = '';
    if (btn) btn.disabled = false;
    toast(res.status === 'AC' ? '通过！+' + res.score + ' 分 🎉' : statusName(res.status), res.status === 'AC' ? 'ok' : 'warn');
  }

  /* ---------- 自测运行 ---------- */
  async function selfRun(pid) {
    var p = problemById(pid), box = document.getElementById('self-run-box'), out = document.getElementById('run-output');
    var ta = document.getElementById('code-editor');
    if (!ta || !ta.value.trim()) { toast('先写点代码', 'warn'); return; }
    if (box) box.hidden = false;
    if (out) out.innerHTML = '<span class="muted">运行中…</span>';
    var input = document.getElementById('run-input').value;
    var r = await Judge.runCode(ta.value, input, 3000);
    if (out) out.innerHTML = r.status === 'OK'
      ? '<div class="run-ok"><b>程序输出</b><pre>' + esc(r.output || '（没有输出）') + '</pre></div>'
      : '<div class="run-err"><b>' + statusName(r.status) + '</b><pre>' + esc(r.error || '') + '</pre></div>';
  }

  /* ---------- 事件委托 ---------- */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.id === 'identity-form') {
      e.preventDefault();
      var fd = new FormData(f), name = String(fd.get('name') || '').trim(), klass = String(fd.get('klass') || '').trim();
      if (!name || !klass) return;
      Store.ensureStudent(name, klass); render(); toast('欢迎，' + name + '！', 'ok');
    } else if (f.id === 'teacher-login') {
      e.preventDefault();
      var pwd = new FormData(f).get('pwd');
      if (String(pwd) === String(Store.settings.teacherPassword)) { teacherUnlocked = true; render(); }
      else toast('密码不对', 'warn');
    } else if (f.id === 'settings-form') {
      e.preventDefault();
      var d = new FormData(f);
      Store.settings.siteTitle = String(d.get('siteTitle') || Store.settings.siteTitle);
      Store.settings.school = String(d.get('school') || Store.settings.school);
      Store.settings.teacherPassword = String(d.get('teacherPassword') || Store.settings.teacherPassword);
      Store.settings.showAnalysis = !!d.get('showAnalysis');
      Store.settings.showExpected = !!d.get('showExpected');
      Store.settings.sequentialUnlock = !!d.get('sequentialUnlock');
      Store.settings.examShowFeedback = !!d.get('examShowFeedback');
      Store.save(); toast('设置已保存', 'ok'); render();
    }
  });

  document.addEventListener('click', async function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.dataset.act;
    if (act === 'identity') { Store.data.currentId = null; Store.save(); render(); }
    else if (act === 'switch') { Store.switchStudent(t.dataset.id); render(); }
    else if (act === 'locked') { toast('先完成上一周 60% 的题目', 'warn'); }
    else if (act === 'submit') { await doSubmit(t.dataset.pid); }
    else if (act === 'reset-code') {
      var p = problemById(route().arg), ta = document.getElementById('code-editor');
      if (p && ta) {
        if (confirm('把代码恢复成题目给的模板？当前写的内容会丢失。')) {
          ta.value = p.starter || ''; editorState.code = ta.value;
          ta.dispatchEvent(new Event('input'));
        }
      }
    } else if (act === 'self-run') { var box = document.getElementById('self-run-box'); if (box) box.hidden = false; }
    else if (act === 'close-run') { var b2 = document.getElementById('self-run-box'); if (b2) b2.hidden = true; }
    else if (act === 'do-run') { await selfRun(route().arg); }
    else if (act === 'toggle-test') {
      var d = document.getElementById('td-' + t.dataset.i); if (d) d.hidden = !d.hidden;
    } else if (act === 'export-summary') {
      download('成绩汇总.csv', Store.exportSummaryCSV()); toast('已导出成绩汇总', 'ok');
    } else if (act === 'export-detail') {
      download('成绩明细.csv', Store.exportDetailCSV()); toast('已导出明细，可在另一台电脑导入合并', 'ok');
    } else if (act === 'import-detail') {
      var fi = document.getElementById('import-file'); if (fi) fi.click();
    } else if (act === 'reset') {
      if (confirm('确定清空这台电脑上的全部学生成绩和身份记录？此操作不可撤销。')) {
        if (confirm('再确认一次：建议先导出明细 CSV 备份。真的要清空吗？')) {
          Store.resetAll(); teacherUnlocked = false; render(); toast('已清空本机数据', 'ok');
        }
      }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'import-file' && e.target.files && e.target.files[0]) {
      var file = e.target.files[0], reader = new FileReader();
      reader.onload = function (ev) {
        var r = Store.importDetailCSV(String(ev.target.result));
        if (r.error) toast(r.error, 'warn');
        else { toast('合并完成：新增 ' + r.added + ' 人，更新 ' + r.updated + ' 条记录', 'ok'); render(); }
      };
      reader.readAsText(file, 'UTF-8');
      e.target.value = '';
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
