# -*- coding: utf-8 -*-
"""抓取真实行情数据 → 生成 market_data.js

数据源：东方财富公开行情接口（push2 / push2his）
  · 指数快照与年初至今：push2.eastmoney.com/api/qt/ulist.np/get
  · 指数日线：push2his.eastmoney.com/api/qt/stock/kline/get
  · 行业板块排行：push2.eastmoney.com/api/qt/clist/get（fs=m:90+t:2）
  · ETF（基金）：push2.eastmoney.com/api/qt/clist/get（fs=b:MK0021..24）

用法：python scripts/fetch_market.py
输出：market_data.js（var MARKET_DATA = {...}）

原则：只写接口返回的真实数字，不做任何估算或补齐；抓取失败就报错退出，不落半份数据。
"""
import io
import json
import sys
import time
import urllib.request
import urllib.error
import datetime
import os

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, 'market_data.js')

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
HDRS = {'User-Agent': UA, 'Referer': 'https://quote.eastmoney.com/'}

# 6 个宽基指数：secid 前缀 1=沪市 0=深市
INDICES = [
    ('1.000001', '000001', '上证指数'),
    ('0.399001', '399001', '深证成指'),
    ('0.399006', '399006', '创业板指'),
    ('1.000688', '000688', '科创50'),
    ('1.000300', '000300', '沪深300'),
    ('1.000905', '000905', '中证500'),
]


def get(url, tries=4):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=HDRS)
            with urllib.request.urlopen(req, timeout=25) as r:
                return r.read().decode('utf-8', errors='replace')
        except Exception as e:
            last = e
            time.sleep(1.5 * (i + 1))
    raise RuntimeError('request failed: %s (%s)' % (url[:90], last))


def api(url):
    raw = get(url)
    d = json.loads(raw)
    if d.get('rc') != 0 or not d.get('data'):
        raise RuntimeError('bad payload: %s' % raw[:160])
    return d['data']


def api_all(url_tpl, max_pages=30):
    """分页抓全 —— 接口单页最多返回 100 条，不翻页会漏掉大部分标的（踩过）"""
    out, total, pn = [], None, 1
    while pn <= max_pages:
        d = api(url_tpl % pn)
        if total is None:
            total = d.get('total') or 0
        diff = d.get('diff') or []
        if not diff:
            break
        out.extend(diff)
        if total and len(out) >= total:
            break
        pn += 1
    if total and len(out) < total:
        raise RuntimeError('分页未抓全：拿到 %d / 总数 %d' % (len(out), total))
    return out, (total or len(out))


# ---------- 1) 指数快照 ----------
secids = ','.join(s for s, _, _ in INDICES)
snap = api('https://push2.eastmoney.com/api/qt/ulist.np/get?fltt=2&invt=2'
           '&fields=f1,f2,f3,f4,f12,f13,f14,f24,f25&secids=' + secids)
snap_map = {}
for it in snap.get('diff') or []:
    snap_map[str(it.get('f12'))] = it

asof = None
for _, code, _ in INDICES:
    if code not in snap_map:
        raise RuntimeError('快照缺少指数 ' + code)

# ---------- 2) 指数日线（今年以来，取每周最后一个交易日） ----------
START = '20260101'
end = datetime.date.today().strftime('%Y%m%d')

indices = []
for secid, code, name in INDICES:
    url = ('https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=%s'
           '&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57'
           '&klt=101&fqt=1&beg=%s&end=%s&lmt=400' % (secid, START, end))
    d = api(url)
    base = d.get('preKPrice')          # 2025 最后一个交易日收盘 = 年初基准
    klines = d.get('klines') or []
    if not klines:
        raise RuntimeError('无日线数据：' + name)
    rows = []
    for k in klines:
        p = k.split(',')
        rows.append((p[0], float(p[2])))   # date, close
    # 每周最后一个交易日（date 递增，取下一行日期跨周则收尾）
    weekly = []
    for i, (dt, close) in enumerate(rows):
        wd = datetime.date.fromisoformat(dt).weekday()
        last_of_week = (i == len(rows) - 1) or (
            datetime.date.fromisoformat(rows[i + 1][0]).weekday() <= wd)
        if last_of_week:
            weekly.append([dt, round(close, 2)])
    sn = snap_map[code]
    indices.append({
        'name': name,
        'code': code,
        'price': sn.get('f2'),
        'day': sn.get('f3'),
        'd60': sn.get('f24'),
        'ytd': sn.get('f25'),
        'base': round(float(base), 2) if base else None,
        'first': rows[0][0],
        'last': rows[-1][0],
        'n': len(rows),
        'weekly': weekly,
    })
    asof = rows[-1][0]
    print('  ✅ %-6s 基准 %.2f → 最新 %.2f  年内 %+.2f%%  日线 %d 条 / 周采样 %d 点'
          % (name, float(base), rows[-1][1], sn.get('f25') or 0, len(rows), len(weekly)))

# 一致性自检：接口给的 ytd 必须与 (price/base-1) 吻合（容差 0.15 个百分点）
for it in indices:
    if it['base'] and it['price']:
        calc = (it['price'] / it['base'] - 1) * 100
        diff = abs(calc - (it['ytd'] or 0))
        if diff > 0.15:
            raise RuntimeError('%s 年初至今不一致：接口 %.2f%% vs 计算 %.2f%%'
                               % (it['name'], it['ytd'], calc))
print('  ✅ 年初至今交叉校验通过（接口值 vs 基准价计算，容差 0.15pt）')

# ---------- 3) 行业板块（分页抓全） ----------
SEC_URL = ('https://push2.eastmoney.com/api/qt/clist/get?pn=%d&pz=100&po=1&np=1'
           '&fltt=2&invt=2&fid=f25&fs=m:90+t:2&fields=f12,f14,f3,f24,f25,f20')
sec_raw, SEC_TOTAL = api_all(SEC_URL)
secs = []
for it in sec_raw:
    ytd = it.get('f25')
    if ytd is None or it.get('f14') is None:
        continue
    secs.append({'name': it['f14'], 'ytd': ytd, 'd60': it.get('f24'), 'day': it.get('f3'),
                 'cap': it.get('f20')})
secs.sort(key=lambda x: x['ytd'], reverse=True)
TOTAL = len(secs)
if TOTAL < 300:
    raise RuntimeError('板块数量异常：%d（接口总数 %d）' % (TOTAL, SEC_TOTAL))

BINS = [
    ('≥ +50%', lambda v: v >= 50),
    ('+20% ~ +50%', lambda v: 20 <= v < 50),
    ('0% ~ +20%', lambda v: 0 <= v < 20),
    ('-20% ~ 0%', lambda v: -20 <= v < 0),
    ('-50% ~ -20%', lambda v: -50 <= v < -20),
    ('< -50%', lambda v: v < -50),
]
dist = [{'label': lab, 'count': sum(1 for x in secs if f(x['ytd']))} for lab, f in BINS]
assert sum(d['count'] for d in dist) == TOTAL
up = sum(1 for x in secs if x['ytd'] > 0)
print('  ✅ 板块 %d 个：年初至今上涨 %d 个 / 下跌 %d 个' % (TOTAL, up, TOTAL - up))
for d in dist:
    print('       %-12s %d' % (d['label'], d['count']))

# ---------- 4) ETF（基金，分页抓全） ----------
ETF_URL = ('https://push2.eastmoney.com/api/qt/clist/get?pn=%d&pz=100&po=1&np=1'
           '&fltt=2&invt=2&fid=f25&fs=b:MK0021,b:MK0022,b:MK0023,b:MK0024'
           '&fields=f12,f14,f2,f3,f25')
etf_raw, ETF_TOTAL = api_all(ETF_URL)
etfs = []
for it in etf_raw:
    if it.get('f25') is None or it.get('f14') is None:
        continue
    etfs.append({'name': it['f14'], 'code': it.get('f12'), 'ytd': it['f25'],
                 'day': it.get('f3'), 'price': it.get('f2')})
etfs.sort(key=lambda x: x['ytd'], reverse=True)
etf_up = sum(1 for x in etfs if x['ytd'] > 0)
print('  ✅ ETF %d 只（全量）：年初至今上涨 %d 只 / 下跌 %d 只'
      % (len(etfs), etf_up, len(etfs) - etf_up))

# ---------- 5) 写出 ----------
payload = {
    'asof': asof,
    'fetched': datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),
    'source': '东方财富公开行情接口（push2 / push2his）',
    'sourceNote': '年初至今 = 2025 年最后一个交易日收盘 → %s 收盘；板块与 ETF 口径相同' % asof,
    'indices': indices,
    'sectors': {
        'total': TOTAL,
        'apiTotal': SEC_TOTAL,
        'up': up,
        'down': TOTAL - up,
        'top': secs[:12],
        'bottom': secs[-12:][::-1],
        'dist': dist,
    },
    'etfs': {
        'total': len(etfs),
        'apiTotal': ETF_TOTAL,
        'up': etf_up,
        'top': etfs[:12],
        'bottom': etfs[-8:][::-1],
    },
}

js = ('/* 自动生成，请勿手改 —— 由 scripts/fetch_market.py 抓取\n'
      '   数据源：东方财富公开行情接口 · 抓取时间 %s · 数据截至 %s */\n'
      'var MARKET_DATA = %s;\n') % (payload['fetched'], asof,
                                   json.dumps(payload, ensure_ascii=False, indent=1))
open(OUT, 'w', encoding='utf-8', newline='\n').write(js)
print('')
print('✅ 已写入 market_data.js：%.1f KB · 数据截至 %s · 抓取 %s'
      % (len(js.encode('utf-8')) / 1024, asof, payload['fetched']))
