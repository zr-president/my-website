# -*- coding: utf-8 -*-
"""全内容层新鲜度审计 —— 检查每个分区的 ALL 内容层，而不只是「今日分析」

对每个分区检查四层：
  1) INSIGHTS.*（今日分析三字段 + verdict + sources）
  2) PICKS.*（首页推荐卡：标题/描述/链接）
  3) DETAIL.*（详情页正文：链接、插图说明、对比表）
  4) index.html 的静态区块（如旅游区、AI 对比表）

每层提取出现的日期（支持 2026年11月28日 / 11月28日 / 11-28 / 2026-11），取最新一条，
再与今天对比。同时检测季节/月份类陈旧表述（如「7月天气」「夏季推荐」）。

用法：python tools/audit_coverage.py
退出码：任一层的「最新日期」落后超过该层阈值 → 1
"""
import io
import json
import os
import re
import subprocess
import sys
import datetime

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

BASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
YEAR = 2026

# 各层容忍的落后天数（详情页与推荐卡内容量大，允许稍旧，但必须在本季度内）
TOL = {
    'insight': 0,      # 今日分析：必须是今天（由 check_sections 严格把关）
    'picks': 14,
    'detail': 30,
    'static': 30,
}

# 推荐卡层按板块节奏放宽：宏观数据（求职）、研究结论（饮食）、周报（网文）
# 本身就是 2-4 周一次发布，卡死 14 天只会逼出假日期。
PICKS_TOL = {
    'career': 30, 'diet': 30, 'beer': 30, 'fitness': 30,
    'novel': 21, 'anime': 21, 'music': 21, 'fashion': 21,
}

# 非内容区（个人介绍 / 工具清单 / 杂项），不参与内容新鲜度判定
EXEMPT = {'about', 'tools-collection', '_misc'}

CN_M = {m: i for i, m in enumerate('一二三四五六七八九十', 1)}


def run_dump():
    r = subprocess.run(['node', os.path.join(BASE, 'tools', 'dump_surfaces.js')],
                       capture_output=True, text=True, encoding='utf-8')
    if r.returncode != 0:
        raise SystemExit('dump_surfaces.js 失败: ' + (r.stderr or '')[:400])
    return json.loads(r.stdout)


def dates_in(text):
    """返回文本里出现的 (month, day) 列表；day 可能为 None（仅年份-月份）"""
    out = []
    t = str(text or '')
    for m in re.finditer(r'(20\d{2})\s*[-年]\s*(\d{1,2})\s*[-月]\s*(\d{1,2})', t):
        out.append((int(m.group(2)), int(m.group(3))))
    for m in re.finditer(r'(?<![\d-])(\d{1,2})\s*月\s*(\d{1,2})\s*日', t):
        out.append((int(m.group(1)), int(m.group(2))))
    # 形如 11-28 / 11/28，但必须排除温度/区间：12-14℃、15-26 度、40-60%
    for m in re.finditer(r'(?<![\d])(\d{1,2})\s*[-/]\s*(\d{1,2})(?![\d])', t):
        mo, dy = int(m.group(1)), int(m.group(2))
        tail = t[m.end():m.end() + 2]
        if tail and tail[0] in '℃度%元克折岁天':
            continue
        if tail[:2] in ('kcal', 'kg', 'cm', 'ml', 'mb', 'MB', 'GB'):
            continue
        if 1 <= mo <= 12 and 1 <= dy <= 31:
            out.append((mo, dy))
    for m in re.finditer(r'(20\d{2})\s*[-年]\s*(\d{1,2})\s*月', t):
        out.append((int(m.group(2)), None))
    return out


def month_only(text):
    """仅月份的表述（如「7月天气」「8月」）——用于抓季节陈旧"""
    out = []
    for m in re.finditer(r'(?<![\d])(\d{1,2})\s*月(?!\s*\d)', str(text or '')):
        mo = int(m.group(1))
        if 1 <= mo <= 12:
            out.append(mo)
    return out


def newest(texts, today_dt):
    best = None
    for tx in texts:
        for mo, dy in dates_in(tx):
            if dy is None:
                dt = datetime.date(YEAR, mo, 1)
            else:
                try:
                    dt = datetime.date(YEAR, mo, dy)
                except ValueError:
                    continue
            if best is None or dt > best:
                best = dt
    return best


# 静态区块：抓 index.html 里某个 section 的纯文本
def static_sections():
    p = os.path.join(BASE, 'index.html')
    html = open(p, encoding='utf-8', errors='replace').read()
    out = {}
    for m in re.finditer(r'<section\s+id="([a-z0-9-]+)"[^>]*>', html):
        sid = m.group(1)
        start = m.end()
        nxt = html.find('<section', start)
        end = nxt if nxt > 0 else len(html)
        chunk = html[start:end]
        # 去掉 script/style，标签留空格
        chunk = re.sub(r'<script[\s\S]*?</script>', ' ', chunk)
        chunk = re.sub(r'<style[\s\S]*?</style>', ' ', chunk)
        chunk = re.sub(r'<[^>]+>', ' ', chunk)
        chunk = re.sub(r'\s+', ' ', chunk)
        out[sid] = chunk
    return out


def main():
    data = run_dump()
    today = data['today']
    today_dt = datetime.date.fromisoformat(today)
    st = static_sections()

    print('=== 全内容层新鲜度审计 · 今天 %s · 版本 %s ===' % (today, data['version']))
    print()
    hdr = '  %-12s %-22s %-22s %-22s %s'
    print(hdr % ('分区', '今日分析', '推荐卡 PICKS', '详情页 DETAIL', '静态区块'))
    print('  ' + '-' * 104)

    problems = []
    sections = sorted(data['sections'].keys())
    for sid in sections:
        layers = data['sections'][sid]
        cells = {}
        tol_picks = PICKS_TOL.get(sid, TOL['picks'])
        for layer, tol in (('insight', TOL['insight']), ('picks', tol_picks), ('detail', TOL['detail'])):
            keys = [k for k in layers if k.startswith(layer)]
            if not keys:
                cells[layer] = ('—', True, None)
                continue
            texts = []
            for k in keys:
                texts.extend(layers[k])
            dt = newest(texts, today_dt)
            if dt is None:
                cells[layer] = ('无日期', False, None)
                continue
            lag = (today_dt - dt).days
            ok = lag <= tol
            cells[layer] = ('%s (落后%d天)' % (dt.strftime('%m-%d'), lag), ok, dt)

        # 静态区块
        if sid in st and st[sid].strip():
            dt = newest([st[sid]], today_dt)
            if dt is None:
                cells['static'] = ('无日期', True, None)
            else:
                lag = (today_dt - dt).days
                cells['static'] = ('%s (落后%d天)' % (dt.strftime('%m-%d'), lag), lag <= TOL['static'], dt)
        else:
            cells['static'] = ('—', True, None)

        def fmt(c):
            return ('✅ ' if c[1] else '❌ ') + c[0]

        print(hdr % (sid, fmt(cells['insight']), fmt(cells['picks']), fmt(cells['detail']), fmt(cells['static'])))

        bad = [k for k, c in cells.items() if not c[1] and c[0] not in ('—',)]
        if sid in EXEMPT:
            bad = []
        if bad:
            problems.append((sid, bad, cells))

    # 季节/月份陈旧检测
    print()
    print('=== 季节/月份类陈旧表述（当前 %d 月，出现 ≥2 个月前的月份即提示）===' % today_dt.month)
    seasonal_hits = []
    for sid in sections:
        for layer in ('insight', 'picks', 'detail'):
            for k, arr in data['sections'][sid].items():
                if not k.startswith(layer):
                    continue
                for tx in arr:
                    for mo in month_only(tx):
                        if today_dt.month - mo >= 2:
                            seasonal_hits.append((sid, layer, mo, tx[:70]))
    for sid in sorted(st.keys()):
        for mo in month_only(st[sid]):
            if today_dt.month - mo >= 2:
                seasonal_hits.append((sid, 'static', mo, st[sid][:70]))
    if not seasonal_hits:
        print('  无')
    else:
        seen = set()
        for sid, layer, mo, tx in seasonal_hits:
            key = (sid, mo)
            if key in seen:
                continue
            seen.add(key)
            print('  · %-12s %-8s 出现「%d月」  %s' % (sid, layer, mo, tx))

    print()
    if problems:
        print('❌ 有 %d 个分区的内容层落后：' % len(problems))
        for sid, bad, cells in problems:
            detail = ', '.join('%s=%s' % (b, cells[b][0]) for b in bad)
            print('   · %-12s %s' % (sid, detail))
        sys.exit(1)
    print('✅ 所有分区的内容层均在容忍范围内')


if __name__ == '__main__':
    main()
