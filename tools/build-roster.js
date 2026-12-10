/* 名单构建脚本（教师本地运行：node tools/build-roster.js）
 * 从 .sheet-materials/20261207_roster/roster.json（由教师名单 xlsx 导出）生成 js/roster.js
 * 名单更新流程：更新 xlsx → 重新导出 roster.json → 重跑本脚本 → 重新发布网站
 * 注意：源文件可能滞后于线上名单。生成后会与现有 js/roster.js 合并，
 *       保留源文件缺失的记录，并按「姓名+班号+学号」补全新名单的年级字段。
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..', '.sheet-materials', '20261207_roster', 'roster.json');

let list;
try {
  list = JSON.parse(fs.readFileSync(SRC, 'utf8'));
} catch (e) {
  console.error('读取名单失败：' + SRC + '\n' + e.message);
  process.exit(1);
}
// 校验数据：姓名非空、班号/学号为正整数、班内学号唯一
const seen = new Set();
let bad = 0;
list = list.filter(r => {
  const ok = r.n && r.n.trim() && Number.isInteger(r.c) && r.c > 0 && Number.isInteger(r.k) && r.k > 0;
  if (!ok) { console.error('无效记录：' + JSON.stringify(r)); bad++; return false; }
  const key = r.c + '-' + r.k;
  if (seen.has(key)) { console.error('班内学号重复：' + JSON.stringify(r)); bad++; return false; }
  seen.add(key);
  r.n = r.n.trim();
  // 年级：源名单均为初2029级（原初一同学）；如源数据带 g 则尊重原值
  r.g = r.g || '初2029级';
  return true;
});
// 与线上现有名单合并：源 JSON 若滞后，保留其缺失的记录，避免误删学生。
const OUT = path.join(ROOT, 'js', 'roster.js');
try {
  const cur = fs.readFileSync(OUT, 'utf8').match(/window\.OJ_ROSTER = (\[[\s\S]*\]);/);
  if (cur && cur[1]) {
    const old = JSON.parse(cur[1]);
    const key = r => r.n + '|' + r.c + '|' + r.k;
    const seen = new Set(list.map(key));
    let kept = 0;
    old.forEach(r => { if (!seen.has(key(r))) { list.push(r); kept++; } });
    if (kept) console.log('合并线上名单额外 ' + kept + ' 人（源 JSON 未含）');
  }
} catch (e) { /* 首次生成：无现有名单 */ }

const byClass = {};
list.forEach(r => { (byClass[r.c] = byClass[r.c] || []).push(r.k); });
console.log('名单：共 ' + list.length + ' 人；各班人数 ' +
  Object.keys(byClass).sort((a, b) => a - b).map(c => c + '班 ' + byClass[c].length + ' 人').join('，'));
if (bad) console.error('已跳过 ' + bad + ' 条无效记录');

fs.writeFileSync(
  OUT,
  '/* 由 tools/build-roster.js 自动生成；更新名单请改 roster.json 后重跑，勿直接编辑 */\n' +
  'window.OJ_ROSTER = ' + JSON.stringify(list) + ';\n',
  'utf8'
);
console.log('已生成 js/roster.js');
