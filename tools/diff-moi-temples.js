#!/usr/bin/env node
// 台灣進香地圖 — moi-temples.js 重產後 diff 檢查(O1 補完,2026-12-01)
// 用法:node tools/diff-moi-temples.js
// 比較 data/moi-temples.js(當前工作區)與 git HEAD 版本,輸出新增/移除/欄位變更摘要。
// 時機:每季重跑 import-moi-data.js 後、commit 前;搭配 DATA_SOURCES.md 版本紀錄。
// 注意:底層資料無 id 欄位,以「名稱|地址|縣市」為鍵——來源端地址格式改寫時
//       會呈現同名異址對(新增+移除各一筆),屬已知模式(2026-11-30 Q4 季更先例)。

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const FILE = path.join(__dirname, '..', 'data', 'moi-temples.js');
const load = src => new Function(src + ';return moiTemples;')();

const cur = load(fs.readFileSync(FILE, 'utf8'));

let old;
try {
  old = load(execSync('git show HEAD:data/moi-temples.js', { maxBuffer: 64 * 1024 * 1024 }).toString());
} catch (err) {
  console.error('[error] 無法讀取 git HEAD 版本的 moi-temples.js(檔案尚未提交過,或非 git 環境):' + err.message);
  process.exit(1);
}

const key = t => t.nameZh + '|' + (t.addressZh || '') + '|' + (t.county || '');
const om = new Map(old.map(t => [key(t), t]));
const cm = new Map(cur.map(t => [key(t), t]));

const added = [...cm.keys()].filter(k => !om.has(k));
const removed = [...om.keys()].filter(k => !cm.has(k));
let changed = 0;
const changeSamples = [];
for (const [k, a] of om) {
  const b = cm.get(k);
  if (!b) continue;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  const diffs = [];
  for (const kk of keys) {
    if (JSON.stringify(a[kk]) !== JSON.stringify(b[kk])) diffs.push(kk);
  }
  if (diffs.length) {
    changed++;
    if (changeSamples.length < 15) changeSamples.push(k + ' [' + diffs.join(',') + ']');
  }
}

const net = cur.length - old.length;
console.log(`moi-temples diff(對 git HEAD):${old.length} → ${cur.length}(淨 ${net >= 0 ? '+' : ''}${net})`);
console.log(`新增(名+址鍵): ${added.length}`);
added.slice(0, 10).forEach(x => console.log('  +', x));
console.log(`移除(名+址鍵): ${removed.length}`);
removed.slice(0, 10).forEach(x => console.log('  -', x));
console.log(`欄位變更: ${changed}`);
changeSamples.forEach(x => console.log('  *', x));

if (added.length > 0 && removed.length > 0 && Math.abs(added.length - removed.length) < added.length) {
  console.log('[note] 新增/移除同時大量出現:多為來源端地址格式改寫(同名異址對),請抽樣逐對確認');
}
