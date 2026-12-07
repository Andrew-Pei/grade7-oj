/* 名单构建脚本（教师本地运行：node tools/build-roster.js）
 * 从 .sheet-materials/20261207_roster/roster.json（由教师名单 xlsx 导出）生成 js/roster.js
 * 名单更新流程：更新 xlsx → 重新导出 roster.json → 重跑本脚本 → 重新发布网站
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
  return true;
});
const byClass = {};
list.forEach(r => { (byClass[r.c] = byClass[r.c] || []).push(r.k); });
console.log('名单：共 ' + list.length + ' 人；各班人数 ' +
  Object.keys(byClass).sort((a, b) => a - b).map(c => c + '班 ' + byClass[c].length + ' 人').join('，'));
if (bad) console.error('已跳过 ' + bad + ' 条无效记录');

fs.writeFileSync(
  path.join(ROOT, 'js', 'roster.js'),
  '/* 由 tools/build-roster.js 自动生成；更新名单请改 roster.json 后重跑，勿直接编辑 */\n' +
  'window.OJ_ROSTER = ' + JSON.stringify(list) + ';\n',
  'utf8'
);
console.log('已生成 js/roster.js');
