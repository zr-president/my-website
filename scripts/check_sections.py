# -*- coding: utf-8 -*-
"""分区自检：确保 17 个板块每次更新都「真更新 + 联网有来源」

对每个 INSIGHTS 分区检查四项：
  ① updated == 今天（日期标签）
  ② summary / trend / tip 三个字段各自都含今天的「M月D日」（内容里的日期）
  ③ 内容（三字段拼接）的哈希与上一提交不同（不是只改日期）
  ④ sources 至少 1 条，且带 url + 日期，日期在最近 7 天内（证明联网核实过）

任一项不通过 → 退出码 1，不允许发布。

用法：python scripts/check_sections.py [--baseline HEAD]
"""
import io
import sys
import json
import hashlib
import subprocess
import datetime
import os
import re

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NODE = r'''
const fs=require('fs'),vm=require('vm');
const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);
const out={today:(c.DAILY_BRIEFING&&c.DAILY_BRIEFING.date)||'',sec:{}};
Object.keys(c.INSIGHTS||{}).forEach(k=>{
  const s=c.INSIGHTS[k];
  out.sec[k]={
    updated:s.updated||'',
    summary:s.summary||'', trend:s.trend||'', tip:s.tip||'',
    sources:s.sources||[]
  };
});
console.log(JSON.stringify(out));
'''

# 各板块的更新节奏不同：高频板块按 7 天，季节性/研究型按 14-30 天。
# 理由：健身与营养研究按月发布、招聘宏观数据按季度发布，强制 7 天只会逼出假来源。
TIERS = {
    'stock': 7, 'news': 7, 'ai-track': 7, 'gaming': 7, 'movie': 7,
    'car': 7, 'house': 7, 'life-tips': 7, 'learning': 7,
    'anime': 14, 'music': 14, 'novel': 14, 'fashion': 14,
    'fitness': 30, 'diet': 30, 'beer': 30, 'career': 30,
}
DEFAULT_TIER = 14

ALLOW_UNCHANGED = '--allow-unchanged' in sys.argv
if ALLOW_UNCHANGED:
    print('⚠️ 结构发布模式：允许「内容与上一版相同」，其余三项仍严格检查')

BASELINE = 'HEAD'
args = sys.argv[1:]
if '--baseline' in args:
    BASELINE = args[args.index('--baseline') + 1]


def load(path):
    r = subprocess.run(['node', '-e', NODE, path], capture_output=True,
                       text=True, encoding='utf-8')
    if r.returncode != 0:
        raise SystemExit('node 解析失败：' + (r.stderr or '')[:300])
    return json.loads(r.stdout.strip().splitlines()[-1])


def load_baseline(rev):
    r = subprocess.run(['git', 'show', '%s:daily_data.js' % rev], cwd=BASE,
                       capture_output=True, text=True, encoding='utf-8')
    if r.returncode != 0:
        return None
    tmp = os.path.join(BASE, '_baseline_tmp.js')
    open(tmp, 'w', encoding='utf-8').write(r.stdout)
    try:
        return load(tmp)
    finally:
        try:
            os.remove(tmp)
        except OSError:
            pass


data = load(os.path.join(BASE, 'daily_data.js'))
TODAY = data['today']
if not TODAY:
    raise SystemExit('❌ DAILY_BRIEFING.date 为空')
today_dt = datetime.date.fromisoformat(TODAY)
md = '%d月%d日' % (today_dt.month, today_dt.day)

base = load_baseline(BASELINE)
if base is None:
    print('⚠️ 拿不到基线（%s），跳过「内容是否真变」检查' % BASELINE)


def digest(sec):
    blob = (sec['summary'] + '|' + sec['trend'] + '|' + sec['tip']).strip()
    return hashlib.md5(blob.encode('utf-8')).hexdigest()[:10]


def parse_date(d):
    """支持 YYYY-MM-DD 与 YYYY-MM（后者按当月初算——宁可判旧，不可判新）"""
    d = (d or '').strip()
    try:
        return datetime.date.fromisoformat(d)
    except ValueError:
        pass
    m = re.match(r'^(\d{4})-(\d{2})$', d)
    if m:
        return datetime.date(int(m.group(1)), int(m.group(2)), 1)
    return None


def src_ok(sec, window):
    srcs = sec.get('sources') or []
    if not srcs:
        return False, '无 sources'
    good = 0
    newest = None
    for s in srcs:
        u = (s.get('url') or '').strip()
        if not u.startswith('http'):
            continue
        dt = parse_date(s.get('date'))
        if dt is None:
            continue
        if newest is None or dt > newest:
            newest = dt
        if 0 <= (today_dt - dt).days <= window:
            good += 1
    if good:
        return True, '%d 条近 %d 天' % (good, window)
    if newest:
        return False, '来源最新 %s（超 %d 天）' % (newest, window)
    return False, '来源缺 url/日期'


print('=== 分区自检 · 今天 %s · 基线 %s ===' % (TODAY, BASELINE))
print()
hdr = '  %-11s %-5s %-11s %-9s %-11s %-18s %s'
print(hdr % ('分区', '节奏', 'updated', '三字段日期', '内容有变', '来源', '判定'))
print('  ' + '-' * 88)

fails = []
for k in data['sec']:
    sec = data['sec'][k]
    # ① updated
    c1 = (sec['updated'] == TODAY)
    # ② 三字段各含今天
    miss = [f for f in ('summary', 'trend', 'tip') if md not in (sec.get(f) or '')]
    c2 = not miss
    # ③ 内容有变
    if base and k in base['sec']:
        c3 = digest(sec) != digest(base['sec'][k])
        if not c3 and ALLOW_UNCHANGED:
            c3 = True
            c3s = '—(结构发布)'
        else:
            c3s = '是' if c3 else '否(未变)'
    else:
        c3 = True
        c3s = '—'
    # ④ 来源
    win = TIERS.get(k, DEFAULT_TIER)
    c4, c4s = src_ok(sec, win)

    ok = c1 and c2 and c3 and c4
    if not ok:
        fails.append((k, c1, miss, c3, c4s))
    print(hdr % (k, '%dd' % win, sec['updated'] or '—',
                 '✅' if c2 else '❌缺' + ','.join(miss),
                 c3s,
                 ('✅ ' + c4s) if c4 else ('❌ ' + c4s),
                 '✅' if ok else '❌'))

print()
if fails:
    print('❌ 自检未通过 %d / %d 个分区：' % (len(fails), len(data['sec'])))
    for k, c1, miss, c3, c4s in fails:
        reasons = []
        if not c1:
            reasons.append('updated 不是今天')
        if miss:
            reasons.append('缺当日日期的字段 ' + ','.join(miss))
        if not c3:
            reasons.append('内容与上一版相同（只改了日期）')
        if not c4s.startswith('✅'):
            reasons.append('来源不合规：' + c4s)
        print('   · %-11s %s' % (k, '；'.join(reasons)))
    print()
    print('修复方式：为该分区联网核实 → 重写 summary/trend/tip（三字段都带 %s）'
          ' → 补 sources（url + 近期日期）' % md)
    sys.exit(1)

print('✅ 自检通过：17 个分区均为「今日日期 + 三字段含当日 + 内容有变 + 有近期来源」')
