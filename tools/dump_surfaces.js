// 导出各分区「全部内容层」的文本，供 audit_coverage.py 做日期分析
// 用法：node tools/dump_surfaces.js > _surfaces.json
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const ctx = {};
vm.createContext(ctx);
for (const f of ['daily_data.js', 'detail_content.js']) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx);
}

const surface = {};

function add(section, layer, text) {
  if (!text) return;
  if (!surface[section]) surface[section] = {};
  if (!surface[section][layer]) surface[section][layer] = [];
  surface[section][layer].push(String(text));
}

// 1) INSIGHTS
const ins = ctx.INSIGHTS || {};
Object.keys(ins).forEach(k => {
  const s = ins[k];
  ['summary', 'trend', 'tip', 'verdict'].forEach(f => add(k, 'insight_' + f, s[f]));
  if (s.sources) s.sources.forEach(x => add(k, 'insight_src', (x.title || '') + ' ' + (x.date || '')));
});

// 2) PICKS（数组形式）
const picks = ctx.PICKS || {};
Object.keys(picks).forEach(k => {
  const arr = picks[k];
  if (!Array.isArray(arr)) { add(k, 'picks', JSON.stringify(arr)); return; }
  arr.forEach(it => {
    add(k, 'picks', [it.title, it.desc, it.note, it.tag, it.sub, it.when].filter(Boolean).join(' | '));
  });
});

// 3) DETAIL（HTML 字符串）
const det = ctx.DETAIL || {};
Object.keys(det).forEach(k => add(k, 'detail', String(det[k]).replace(/<[^>]+>/g, ' ')));

// 4) daily_recommendation 等杂项
['daily_recommendation', 'DAILY_DATA', 'MARKET_SENTIMENT'].forEach(k => {
  if (ctx[k]) add('_misc', k, JSON.stringify(ctx[k]));
});

process.stdout.write(JSON.stringify({
  today: (ctx.DAILY_BRIEFING && ctx.DAILY_BRIEFING.date) || '',
  version: ctx.SITE_VERSION || '',
  sections: surface
}, null, 1));
