var SITE_VERSION = "1.9.8";

var DAILY_DATA = {"update_time": "2026-12-27T13:28:00+08:00", "update_date": "2026年12月27日", "market_summary": "12月27日（周日）休市 · 最新收盘 12月25日（周五）：沪指 -0.72% 报 3557.74，深证成指 -1.60%，创业板指 -2.18%，科创50 -2.25%｜沪深两市成交 1.23 万亿（放量 282 亿）｜超 4700 只下跌、稀土逆势走强｜年内：沪指 -10.36%、创业板 -31.65%", "news_headlines": [{"title": "全国财政工作会议：2027 年财政政策“更加积极有效”，力挺资本市场稳市", "url": "https://m.cnfin.com/hb-lb//zixun/20261226/4514189_1.html", "source": "新华财经", "category": "财政 / 宏观"}, {"title": "央行：继续实施适度宽松的货币政策；高技术产业引资 +26.5%", "url": "https://tv.cctv.cn/2026/12/26/VIDELuGdiqbZKKXum0xB65mT261226.shtml", "source": "央视", "category": "央行 / 外资"}, {"title": "沪指 3557.74（-0.72%），成交 1.23 万亿，超 4700 只下跌、稀土逆势走强", "url": "https://www.cnfin.com/gs-lb/detail/20261225/4513901_1.html", "source": "新华财经", "category": "A股"}, {"title": "元旦 1/1-1/3 放假：12/31 夜起新冷空气“跨年”，地铁分阶段延时", "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm", "source": "广州日报", "category": "元旦 / 出行"}, {"title": "OpenAI 邀请制 GPT-Ada 与 GPT-6.2 Cyber；Gemini Helium 省 40% 输出 token", "url": "https://bizarro.dev.to/felipe0liveira/claudes-flagship-refresh-openais-invite-only-superintelligence-preview-and-an-54bd", "source": "DEV 摘要", "category": "AI"}], "daily_recommendation": {"music": {"icon": "🎤", "title": "跨年档：李荣浩 12/31 起大学城连演三场", "desc": "李荣浩「黑马」巡演 12/31 起在广州大学城体育场连演三场；周杰伦广州站是 12/4-6（已结束）。以官方售票为准。", "link": "https://m.21jingji.com/article/20261113/herald/05f0163e45dcee99103fe2f911b72181_zaker.html", "updated": "2026-12-27"}, "anime": {"title": "今天 18:00《魂环》一次放 1-7 话", "desc": "TV 动画《Spirit circle-魂环-》12/27 18:00（日本时间）年末 3 小时特别篇一次放第 1-7 话；第 8 话 2027-01-08 起，全 18 话。", "link": "https://twinengine.jp/news/21576", "updated": "2026-12-27"}, "novel": {"title": "第 51 周 15 本完结：193 万字《我的职业面板怎么是二次元画风?》", "desc": "起点第 51 周完结 15 本，含 193 万字《我的职业面板怎么是二次元画风?》（12/17 完结）。", "link": "https://zhuanlan.zhihu.com/p/2117951632810026524", "updated": "2026-12-27"}, "cocktail": {"title": "晴天回暖：改喝美式淡色艾尔 🍺", "desc": "15-26℃ 下重酒体会显腻 · 赛松与 APA 更合适，帝国世涛留到下次降温", "link": "https://s.taobao.com/search?q=美式淡色艾尔"}}, "weather_summary": "12月27日（周日）广州晴 14/4℃；27-28 日早晨本轮冷空气最低（北部 2-3℃、山区 -2~1℃ 霜冰冻、中部 4-6℃、南部 6-8℃）；28 日白天起回升，29-31 日多云偶有小雨；12/31 夜间起新冷空气影响，气温再降、最低跌破 10℃", "weekly_focus": "12 月第五周（12/27-1/2）· 全国财政工作会议：2027 财政更积极、力挺资本市场（12/24-25）→ 央行继续适度宽松、LPR 连续 19 个月不变 → 沪指 3557.74（-0.72%）成交 1.23 万亿 → 贺岁档破 16 亿 → 元旦 1/1-1/3 放假、12/31 夜新冷空气“跨年” → GPT-Ada（邀请制）/ GPT-6.2 Cyber / Gemini Helium 省 40% token", "tip_of_day": "12月27日（周日）：① 27-28 早晨最冷，出门加一层；31 日夜起再降温（跨年）② 气象局 33 人报名 12/30 16:00 截止；③ 12/31 跨年：北京路无大型活动、地铁分阶段延时；④ 贺岁档破 16 亿，看电影先看评分", "movie": {"summary": "<b>12 月 27 日 · 贺岁档破 16 亿</b>——截至 12/26，2026 年贺岁档（11.27-12.31）票房（含预售）突破 16 亿元，《复仇者联盟5》《王俊凯“当·潮汐漫溢”演唱会》《悲惨世界》暂列前三。", "trend": "贺岁档进入最后一周，复联5 领跑；跨年场票价最高、人流最大。", "tip": "跨年档提前一天买票、选白天场；先看评分。"}};

// ===== 市场情绪指标条（#81：涨跌家数/涨停跌停/成交额·每日更新）=====
// 每日更新时按当日行情填写——让小白一眼看到市场情绪，不被指数误导
var MARKET_SENTIMENT = {"updated": "2026-12-27", "items": [{"label": "沪指", "value": "3557.74", "color": "#16a34a", "note": "12/25 收盘 -0.72%·年内 -10.36%"}, {"label": "成交额", "value": "1.23 万亿", "color": "#0891b2", "note": "12/25 沪深两市 1.23 万亿·较前日放量 282 亿"}, {"label": "涨跌结构", "value": "4700+ 下跌", "color": "#6b7280", "note": "稀土 +4.65% 逆势、保险银行上涨；CPO 重挫"}, {"label": "持续性验证", "value": "看 1.5 万亿", "color": "#6b7280", "note": "放量下跌谈不上积极；成交额回到 1.5 万亿才看资金回流"}]};

var DAILY_BRIEFING = {"date": "2026-12-27", "checkedAt": "2026-12-27 13:28", "notice": "本期新增（12/25-12/27）：全国财政工作会议（12/24-25，2027 年财政政策更积极、力挺资本市场）、央行 12/26 继续适度宽松、前 11 月高技术外资 +26.5%、12/25 A股收盘（沪指 3557.74）、贺岁档破 16 亿、元旦跨年冷空气与出行、OpenAI Voyager/GPT-Ada 与 GPT-6.2 Cyber、Gemini Helium 省 40%+ 输出 token。", "highlights": [{"priority": 1, "icon": "💰", "tag": "财政 / 宏观", "date": "12月25日", "headline": "全国财政工作会议：2027 年财政政策“更加积极有效”，力挺资本市场稳市", "fact": "<b>12 月 24 日至 25 日</b>，全国财政工作会议在北京召开。会议指出，2027 年财政政策<b>更加积极有效</b>，既要持续用力、用好用足政策空间、保持适当支出强度；并强调持续完善资本市场稳市机制，加力发挥“国家队”稳市作用，优化中央汇金公司的类“平准基金”功能，用好支持资本市场的结构性货币政策工具。", "why": "财政会议定 2027 年支出强度与方向；把“稳市”写进财政口径，是对 A 股资金面的中期信号。", "source": "新华财经", "sourceUrl": "https://m.cnfin.com/hb-lb//zixun/20261226/4514189_1.html", "sources": [{"name": "新华财经早报 12/26", "url": "https://m.cnfin.com/hb-lb//zixun/20261226/4514189_1.html", "date": "2026-12-27"}], "act": "关注 2027 年预算赤字率与专项债规模；看“国家队”稳市的具体落地方式"}, {"priority": 1, "icon": "🏦", "tag": "央行 / 外资", "date": "12月26日", "headline": "央行：继续实施适度宽松的货币政策；前 11 月高技术产业引资 +26.5%", "fact": "12 月 26 日，中国人民银行表示<b>继续实施适度宽松的货币政策</b>；商务部同日表示，前 11 个月高技术产业实际使用外资 2799.3 亿元人民币，<b>同比增长 26.5%</b>，占全国实际使用外资的 42.3%。另据 12/21 报道，<b>LPR 已连续 19 个月不变</b>。", "why": "货币宽松基调未变但 LPR 连续不动：说明宽松靠结构性工具而不是降息；高技术外资增速快于整体，是产业升级的证据。", "source": "央视《新闻直播间》/ 商务部", "sourceUrl": "https://tv.cctv.cn/2026/12/26/VIDELuGdiqbZKKXum0xB65mT261226.shtml", "sources": [{"name": "央视《新闻直播间》12/26", "url": "https://tv.cctv.cn/2026/12/26/VIDELuGdiqbZKKXum0xB65mT261226.shtml", "date": "2026-12-27"}, {"name": "新华财经早报 12/27", "url": "https://m.cnfin.com/hb-lb//zixun/20261227/4514279_1.html", "date": "2026-12-27"}], "act": "看 2027 年 1 月 LPR 是否变动；关注高技术产业外资流向的行业分布"}, {"priority": 1, "icon": "📉", "tag": "A股", "date": "12月25日", "headline": "沪指 3557.74（-0.72%），成交 1.23 万亿，超 4700 只个股飘绿", "fact": "12 月 25 日（周五）收盘：沪指 <b>-0.72%</b> 报 <b>3557.74</b>，深证成指 -1.60%，创业板指 <b>-2.18%</b>，科创50 -2.25%；沪深两市成交额 <b>1.23 万亿元</b>（较前日放量 282 亿）；全市场超 <b>4700 只</b> 个股下跌，<b>稀土</b>板块逆势走强（稀土指数 +4.65%），保险/银行/券商上涨，CPO 概念重挫。年内：沪指 <b>-10.36%</b>、创业板指 <b>-31.65%</b>。12 月 27 日（周日）休市。", "why": "放量下跌说明分歧加大；稀土逆势 + 四大行保险上涨是防御风格，CPO/半导体跌是成长回撤。", "source": "新华财经 / 中新经纬", "sourceUrl": "https://www.cnfin.com/gs-lb/detail/20261225/4513901_1.html", "sources": [{"name": "新华财经收评 12/25", "url": "https://www.cnfin.com/gs-lb/detail/20261225/4513901_1.html", "date": "2026-12-27"}, {"name": "中新经纬（腾讯新闻）", "url": "https://news.qq.com/rain/a/20261225A0CNU400", "date": "2026-12-27"}], "act": "看 12/31 最后一个交易日的量能；稀土持续性只作观察不追高"}, {"priority": 1, "icon": "🎆", "tag": "元旦 / 出行", "date": "12月27日", "headline": "元旦 1/1-1/3 放假：12/31 夜起新冷空气“跨年”，地铁分阶段延时", "fact": "2027 年元旦 <b>1 月 1 日（周五）至 3 日（周日）</b>放假 3 天。广州天气：<b>12/27-28 早晨</b>本轮冷空气最低（北部 2-3℃、山区 -2~1℃ 霜冰冻、中部 4-6℃、南部 6-8℃），28 日白天起气温回升，<b>29-31 日多云偶有小雨</b>；<b>12 月 31 日夜间起</b>新一股冷空气影响，广州气温再次下降、最低跌破 10℃（“跨年”冷空气）。北京路步行街 12/31 跨年夜<b>无</b>大型群众性活动；广州地铁按往年做法<b>分阶段延长运营服务时间</b>（以当日公告为准）。", "why": "跨年出行有两个变量：天气（31 日夜起降温）与地铁（延时但换乘末班可能早于主线）。", "source": "广州市气象台 / 南方都市报", "sourceUrl": "https://m.gmw.cn/2026-12/27/content_1304598702.htm", "sources": [{"name": "广州日报（光明网转载）", "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm", "date": "2026-12-27"}, {"name": "南方都市报（北京路公告）", "url": "https://www.sohu.com/a/1119928626_161795", "date": "2026-12-27"}], "act": "跨年出门：先穿厚外套 + 带伞；地铁延时只部分线路，集合时间比末班提前 40 分钟"}, {"priority": 2, "icon": "🤖", "tag": "AI", "date": "12月26日", "headline": "OpenAI 邀请制 GPT-Ada（Voyager）与 GPT-6.2 Cyber；Gemini Helium 省 40% 输出 token", "fact": "OpenAI <b>12 月 21 日</b>推出邀请制早期访问 <b>OpenAI Voyager</b>，首个模型 <b>GPT-Ada</b>：设计出 64 位 RISC-V CPU 核心、平均性能约为参考核心 <b>5 倍</b>，并为 Kimi K3.1-Pro 优化 GPU 内核；同时发布 <b>GPT-6.2 Cyber</b>（攻击/防御安全专项，ExploitBench Plus 任意代码执行 82.7%）；Google 12/22 披露 <b>Gemini Helium</b> 比 Hydrogen <b>少用 40%+ 输出 token</b> 且智能持平，成为 Gemini App 新 agent 默认模型。", "why": "前沿能力开始“邀请制 + 安全分级”发放（GPT-Ada 网络安全评级 Critical）；效率（省 token）成为旗舰升级的主战场。", "source": "DEV 模型发布摘要 / OpenAI / Google", "sourceUrl": "https://bizarro.dev.to/felipe0liveira/claudes-flagship-refresh-openais-invite-only-superintelligence-preview-and-an-54bd", "sources": [{"name": "Model Releases Digest（12/19-26）", "url": "https://bizarro.dev.to/felipe0liveira/claudes-flagship-refresh-openais-invite-only-superintelligence-preview-and-an-54bd", "date": "2026-12-27"}, {"name": "OpenAI Voyager", "url": "https://openai.com/index/voyager/", "date": "2026-12-27"}, {"name": "Gemini 复盘（Google Blog）", "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/", "date": "2026-12-27"}], "act": "GPT-Ada 不开放给个人——别为此调整现有组合；关注 Gemini Helium 省 token 对成本的实测"}], "briefs": [{"icon": "🎬", "text": "2026 贺岁档总票房（含预售）截至 12/26 <b>突破 16 亿元</b>，《复联5》《王俊凯“当·潮汐漫溢”演唱会》《悲惨世界》前三", "source": "灯塔专业版（财联社）", "sourceUrl": "https://k.sina.cn/article_2868676035_aafc85c3020020t3x.html"}, {"icon": "🏛️", "text": "子弹库帛书第一卷<b>回归祖国</b>：流失海外 80 载，三卷国宝已全部收回", "source": "央视《新闻直播间》12/27", "sourceUrl": "https://tv.cctv.com/2026/12/27/VIDE6Iilyw21jMSFpMiqY9Zs261227.shtml"}, {"icon": "🇺🇦", "text": "俄乌节日停火（48 小时）结束：俄军恢复打击，基辅遭导弹袭击；俄扩大禁止入境名单回应欧盟制裁", "source": "新华财经早报 12/27 / 央视", "sourceUrl": "https://m.cnfin.com/hb-lb//zixun/20261227/4514279_1.html"}, {"icon": "🚄", "text": "济滨高铁 <b>12 月 26 日</b>开通，山东高铁运营里程突破 3500 公里", "source": "新华财经早报 12/27", "sourceUrl": "https://m.cnfin.com/hb-lb//zixun/20261227/4514279_1.html"}, {"icon": "🏫", "text": "广东交通职业技术学院 2026 年第三批公开招聘 7 名事业单位工作人员", "source": "广东省人社厅", "sourceUrl": "https://hrss.gd.gov.cn/zwgk/sydwzp/zpgg/content/post_4993671.html"}, {"icon": "👩‍🏫", "text": "深圳市第七高级中学 12 月面向 2027 年应届毕业生公开招聘教师", "source": "全国事业单位招聘网", "sourceUrl": "https://www.qgsydw.com/qgsydw/recruit/insrecruit/20261226/232285.html"}, {"icon": "🪙", "text": "中国人民银行 12 月 25 日发行 <b>2027 年贺岁金银纪念币</b>一套", "source": "新华社", "sourceUrl": "https://m.gmw.cn/2026-12/26/content_39176268.htm"}, {"icon": "💊", "text": "我国建立<b>新药首发价格形成机制</b>，让创新药更快惠及百姓", "source": "《新闻联播》12/26", "sourceUrl": "https://tv.cctv.cn/2026/12/26/VIDEEpnAxs1M299Etn67nsf0261226.shtml"}]};

var PICKS = {
  anime: [
    {"icon": "🎬", "title": "物语系列新篇章 · 12/31 跨年夜开播 🎬", "desc": "《業物語 火憐·逢我》以阿良良木火憐为主角 · 11/27 官方公布第二波主视觉与首支 PV · 事件型排播，建议当天连看", "link": "https://search.bilibili.com/all?keyword=物语系列 業物語"},
    {"icon": "🎐", "title": "青春猪头少年最终章 · 11/6 上映 🎐", "desc": "日本首 3 日票房 1.84 亿日元 · 系列收束作，看的是落地是否体面", "link": "https://search.bilibili.com/all?keyword=青春猪头少年"},
    {"icon": "📺", "title": "十月番尾段：该结算，不开新坑 📺", "desc": "第 9-10 周多数季番剩不到一个月 · 只留 1-2 部跟完结，其余划「完结后补」", "link": "https://www.bilibili.com/"},
    {"icon": "🆕", "title": "冬季档开始定档 🆕", "desc": "12/31 与 1 月新番 PV 陆续放出 · 现在开始看，决定下季换不换赛道", "link": "https://search.bilibili.com/all?keyword=2027年1月新番"}
  
  ],
  music: [
    {"icon": "🎻", "title": "12 月 20 日，电影与游戏配乐走进广州剧场", "desc": "广州文广旅局公示了《星际远征 BOSS 之夜》在红线女大剧院的演出许可。实际售票、曲目与时间以主办方为准。", "link": "https://wglj.gz.gov.cn/zwgk/xyxxsgs/xzxk/content/post_11122017.html", "updated": "2026-12-14"},
    {"icon": "🏆", "title": "11/28 Billboard 200：ATEEZ 空降冠军 🏆", "desc": "《GOLDEN HOUR: Part.6》为其第四张冠军专辑 · 实体驱动，首周冲顶后掉得快", "link": "https://www.billboard.com/charts/billboard-200/"},
    {"icon": "🎌", "title": "11/28 日本 iTunes：timelesz 登顶 🎌", "desc": "宇多田ヒカル〈Intentions〉第 2、桑田佳祐〈神々の襷〉第 3 · 年末档口味偏稳", "link": "https://www.tnsori.com/"},
    {"icon": "💿", "title": "11/13 刘明湘《听见自己 Talk To Me》💿", "desc": "睽违 10 年第二张录音室专辑 · 先记者会再发行 → 传统媒体路线，值得整张听", "link": "https://music.163.com/"},
    {"icon": "📀", "title": "11/2 姚琛《WONDERFUL》📀", "desc": "2 首歌的 EP 属「维持热度」发行 · 听单曲就够，不进年度清单", "link": "https://music.163.com/"}
  
  ],
  novel: [
    {
      "icon": "📖",
      "title": "12/14 年末完结季：完结榜比畅销榜更值得看 📖",
      "desc": "完结意味着结构完整，不会在等更里烂尾。畅销榜把「已完结经典」和「正在连载」混在一起，参考价值反而低。",
      "link": "https://www.qidian.com/"
    },
    {
      "icon": "🎯",
      "title": "选书标准：只看「已完结 + 评分稳定」两个条件 🎯",
      "desc": "评分稳定 = 完结三个月后仍在同分位。刚完结的评分会被情绪拉高，等一季再看更准。",
      "link": "https://www.douban.com/"
    },
    {
      "icon": "🏖️",
      "title": "跨年假期读长篇：一次读完体验最好 🏖️",
      "desc": "12/31-1/2 有连续假期，适合一本 40 万字以上的长篇。留到假期读，别在通勤里碎片化消耗。",
      "link": "https://www.qidian.com/"
    },
    {
      "icon": "⚠️",
      "title": "避坑：正在连载的「神作」先别追 ⚠️",
      "desc": "年末是断更与烂尾高发期。追更的成本不是时间，是「等」——等一年最后烂尾，比没看过更亏。",
      "link": "https://www.qidian.com/"
    }
  ],
  beer: [
    {"icon": "📊", "title": "11/25 数据：精酿 5 年复合增速 33.9% 📊", "desc": "产量 50.2→216.3 万千升；同期啤酒总产量 3411.1→3536.0 万千升，复合增速仅 0.72%", "link": "https://www.cinic.org.cn/hy/qg/1661744.html"},
    {"icon": "🍺", "title": "2025 全年啤酒产量同比 -1.1% 🍺", "desc": "总量见顶、结构升级：喝的人没变多，喝的东西变贵变精了", "link": "https://www.cinic.org.cn/hy/qg/1661744.html"},
    {"icon": "💰", "title": "11/22 报告：精酿市场 2025 破 1300 亿，2026 预计 1600 亿 💰", "desc": "溢价来自「风格差异」而不是「更好喝」→ 按风格选，避开模糊款", "link": "https://caifuhao.eastmoney.com/news/20261122093150671117410"},
    {"icon": "🌾", "title": "世涛季：侍酒 12-14℃，不冰镇 🌾", "desc": "温度过低会把香气锁住，只剩苦和酒精 · 留一指泡沫带出可可与烘烤香", "link": "https://www.sohu.com/a/1101256477_713278"}
  
  ],
  gaming: [
    {
      "icon": "🌾",
      "title": "米哈游《星布谷地》12/4 已公测：生活模拟品类再添一员 🌾",
      "desc": "PC / Android / iOS 同步上线，预下载此前已开放。生活模拟品类的分水岭不是画面，是「一天不做任务会不会掉进度」——掉进度 = 强制日活，迟早劝退。",
      "link": "https://planet.hoyoverse.com/zh-cn/news?detail=167464"
    },
    {
      "icon": "🚗",
      "title": "GTA6 主机版已发售 25 天：看它不如看「谁被它挤掉了」 🚗",
      "desc": "大作发售的真实影响不在自身销量，而在同期其他游戏的时长被挤压。12 月是观察窗口——哪些服务型游戏的日活出现下滑，就是被吸走了。",
      "link": "https://www.rockstargames.com/"
    },
    {
      "icon": "❄️",
      "title": "12 月是「冬季限定」与年末促销的集中期 ❄️",
      "desc": "这个月的折扣通常是全年第二低（最低在夏促）。判断要不要买：看「历史最低价」而不是「折扣百分比」——7 折的 3A 可能比 5 折的旧作更值。",
      "link": "https://store.steampowered.com/"
    },
    {
      "icon": "🎯",
      "title": "试玩只测两件事，别被开场演出骗了 🎯",
      "desc": "① 一天不做任务是否掉进度（强制日活）② 社交是否强制加好友（社交绑架）。两条都不过关，再好看也不必投入时间。",
      "link": "https://planet.hoyoverse.com/"
    }
  ],
  learning: [
    {
      "icon": "🪜",
      "title": "12/14 推进到 day33：L0 第一单元「原生多模态」 🪜",
      "desc": "核心问题：为什么「先转文字再理解」会丢信息。用 GPT-6.3 Astra 的原生音视频理解当活例子反推，比背定义有效。",
      "link": "https://zr-president.github.io/my-website/"
    },
    {
      "icon": "📚",
      "title": "旧内容已归档到 2026-11-28，随时可回看 📚",
      "desc": "学院每天 10 条，旧条进 archive，不覆盖。想看前几天的直接在归档里翻，不用担心被刷掉。",
      "link": "https://zr-president.github.io/my-website/"
    },
    {
      "icon": "🔄",
      "title": "3 天后复测：这是「学了」和「会了」的分界线 🔄",
      "desc": "读完立刻复述一次不算掌握。隔 3 天再答一遍引导练习，答不出来的才是真没懂。",
      "link": "https://zr-president.github.io/my-website/"
    },
    {
      "icon": "🎯",
      "title": "每天只学 1 个单元，别贪多 🎯",
      "desc": "10 条全看完但一条没消化，等于 0。规则：当天只精读 1 条 + 标记已学习 + 排一次复测。",
      "link": "https://zr-president.github.io/my-website/"
    }
  ],
  fashion: [
    {"icon": "🌂", "title": "周中阴雨，把雨具放在常用包里", "desc": "广州 16 至 18 日预计多阴雨，通勤留一件便于增减的外套。", "link": "https://m.21jingji.com/article/20261214/herald/544638fdbaeed1d4965ea1d3a62c9f7e.html", "updated": "2026-12-14"},
    {"icon": "🧥", "title": "2026 秋冬：灯芯绒大回归 🧥", "desc": "11/20 优衣库×Cecilie Bahnsen 联名发售（摇粒绒+配饰）· 趋势回归剪裁与触感材质", "link": "https://s.taobao.com/search?q=细条灯芯绒外套 男"},
    {"icon": "🎯", "title": "面试：三明治配色，不用西装外套 🎯", "desc": "内浅-中深-外浅 · 11 月底广州穿西装外套会显得用力过猛，针织+衬衫足够", "link": "https://s.taobao.com/search?q=灯芯绒西裤 男 细条"},
    {"icon": "👖", "title": "细条偏正式，粗条偏休闲 👖", "desc": "灯芯绒条纹粗细决定正式度 · 只加一件选细条外套：比羽绒低调、比纯棉有质感", "link": "https://s.taobao.com/search?q=粗条灯芯绒夹克 男"}
  
  ],
  fitness: [
    {
      "icon": "🌡️",
      "title": "12/14 起广州周末降到 8℃：热身 8 → 15 分钟 🌡️",
      "desc": "低温下肌肉粘滞性上升、拉伤风险变高。热身 15 分钟（5 分钟有氧 + 4 个动态拉伸 + 2 组空杆），第一组重量降 10%，训练后 15 分钟内换掉湿衣。",
      "link": "https://m.gmw.cn/2026-12/14/content_1304594781.htm"
    },
    {
      "icon": "💪",
      "title": "离心收缩：下放 2-3 秒，比多加 5kg 更有效 💪",
      "desc": "肌肉在离心阶段能承受更大张力，是增肌的主要刺激。重量不变，只改下放速度，刺激就明显不同。",
      "link": "https://www.ncbi.nlm.nih.gov/"
    },
    {
      "icon": "📋",
      "title": "本周计划（12/14 起）：周一拉 / 周二下肢+后链 📋",
      "desc": "周三休息 / 周四推 / 周五核心+弱项补 / 周六 周日休息。降温不改变分化，只改变热身与保暖。",
      "link": "https://zr-president.github.io/my-website/"
    },
    {
      "icon": "⚖️",
      "title": "基线 170cm / 60.65kg / BMI 21.0 / 体脂 12-14% ⚖️",
      "desc": "冬季是维持期不是增肌期：先把体重稳定在 60.65kg 附近，再谈加量。每周固定同一时间称重一次即可。",
      "link": "https://zr-president.github.io/my-website/"
    }
  ],
  diet: [
    {
      "icon": "🥩",
      "title": "降温时的饮食备选 🥩",
      "desc": "训练日 2600 kcal / 休息日 2400 kcal 的框架不变，蛋白维持 <b>130-140g</b>（60.65kg → 约 2.1-2.3g/kg）。天冷食欲上升时，先加主食别加脂肪。",
      "link": "http://www.cnsoc.org/"
    },
    {
      "icon": "☀️",
      "title": "冬季日照短：维 D 是这段时间最容易缺的 ☀️",
      "desc": "12/14 起广州日照进一步缩短，室内时间长。连续两周几乎不晒太阳的人，维 D 合成会明显不足；补充剂先咨询医生再定剂量，别自行加量。",
      "link": "https://ods.od.nih.gov/factsheets/VitaminD-Consumer/"
    },
    {
      "icon": "🍚",
      "title": "主食优先热食：米饭 / 燕麦 / 红薯 🍚",
      "desc": "8℃ 的湿冷天，冷餐和冰饮会让体感更差、肠胃负担更重。把一天里最冷的那顿换成热食，不用改热量就能明显改善体感。",
      "link": "https://www.who.int/"
    },
    {
      "icon": "🥚",
      "title": "每天一个鸡蛋 + 一份奶制品：最便宜的蛋白补齐法 🥚",
      "desc": "约 13g 蛋白，覆盖 130-140g 目标的 10%。早餐吃热的（鸡蛋+燕麦+牛奶），比晚餐补蛋白更有利于全天分配。",
      "link": "http://www.cnsoc.org/"
    }
  ],
  career: [
    {
      "icon": "🎯",
      "title": "招聘会已结束：现场只拿信息，投递在线上 🎯",
      "desc": "12/12-13 深圳会展中心，2000+ 家单位、8.5 万岗位。官方口径「1 次活动，2 场招聘」，现场咨询+代收简历，正式投递走「粤聚英才」小程序与广东公共求职招聘服务平台。",
      "link": "https://ggfw.hrss.gd.gov.cn/recruitment/internet/main/#/jobFairsDetail?bcb048=2117914468373598210"
    },
    {
      "icon": "🏭",
      "title": "中央经济工作会议点名：服务贸易 / 数字贸易 / 医疗卫生 🏭",
      "desc": "12/9-10 会议部署 2027 年经济工作，明确这三个方向。写进简历关键词与求职搜索词，是成本最低的加分项——明年这些领域的预算与编制更稳。",
      "link": "https://www.studytimes.cn/xwtt/202612/t20261210_95563.html"
    },
    {
      "icon": "⚠️",
      "title": "会议同时提「加强外包领域治理」：问清用工主体 ⚠️",
      "desc": "这条对你直接相关。看到「人力资源服务/劳务派遣」主体时，务必问三件事：劳动合同跟谁签、实际用工单位是谁、社保由谁缴、按什么基数缴。",
      "link": "https://cpc.people.com.cn/n1/2026/1213/c64387-40850221.html"
    },
    {
      "icon": "📨",
      "title": "48 小时跟进模板：一句话让 HR 想起你 📨",
      "desc": "「X 老师您好，我是 12/13 上午 X 号馆和您聊过数据分析岗的钟锐，已在粤聚英才补投递，简历编号 XXX。附上我的作品站。」——日期+位置+岗位+编号，四个要素缺一不可。",
      "link": "https://zr-president.github.io/my-website/"
    }
  ],
  car: [
    {
      "icon": "🚗",
      "title": "11 月新能源占比 66.4%：增量已是「替换燃油」 🚗",
      "desc": "12/14 回溯中汽协 12/10 数据：11 月新能源产销 210.9 / 205 万辆，同比 +12.2% / +12.5%，占汽车总销量 66.4%。已是主体，再降价也换不来新增购车人 → 接下来拼配置与残值。",
      "link": "https://36kr.com/newsflashes/4106053810275843"
    },
    {
      "icon": "💰",
      "title": "12/14 起进入年底冲量期：谈总价最好的窗口 💰",
      "desc": "12 月中下旬经销商冲年度任务，优惠与金融方案最松；1 月初新任务起算后价格更硬。只谈落地总价五项：裸车/保险/上牌/装饰/金融手续费。",
      "link": "https://www.autohome.com.cn/"
    },
    {
      "icon": "🔋",
      "title": "纯电还是插混：按「每月跑几次长途」选 🔋",
      "desc": "每周通勤 ≤300km 且有固定车位 → 纯电；每月至少 2 次 500km 以上长途、或没车位 → 插混。参数表续航是理想工况，冬天空调会砍 20-30%。",
      "link": "https://www.dongchedi.com/"
    },
    {
      "icon": "📉",
      "title": "残值是新能源最大的隐性成本 📉",
      "desc": "三年保值率：主流纯电约 45-55%，同级燃油约 60-65%。3 年内可能换车就把这笔差额算进总持有成本。",
      "link": "https://www.51auto.com/"
    }
  ],
  house: [
    {
      "icon": "🏠",
      "title": "12/14 年末淡季：议价空间来自「房东不想空置过年」 🏠",
      "desc": "年底看房人少，成交慢但议价空间相对大。核心筹码不是「我再看看」，是<b>「我能马上签约」</b>。",
      "link": "https://gz.lianjia.com/"
    },
    {
      "icon": "📝",
      "title": "年底谈租约三件事：押付方式 / 免租期 / 涨幅条款 📝",
      "desc": "押一付三可谈成押一付一；空置久的房可谈 7-15 天免租期；续租涨幅写进合同（建议不超过 5%）。",
      "link": "https://gz.lianjia.com/"
    },
    {
      "icon": "📈",
      "title": "年后价格通常更高：这个筹码会迅速贬值 📈",
      "desc": "春节后返工潮是租房旺季，同样的房源在 2-3 月的报价普遍高于 12 月。要租就趁现在。",
      "link": "https://gz.lianjia.com/"
    },
    {
      "icon": "🔍",
      "title": "看房清单：只看三样，其余都是噪音 🔍",
      "desc": "① 水压与热水器（冬天最影响体验）② 朝向与晾晒（广州湿冷天决定衣服干不干）③ 楼下噪音（晚上 9 点后再看一次）。",
      "link": "https://gz.lianjia.com/"
    }
  ],
  movie: [
    {
      "icon": "🎬",
      "title": "贺岁档破 7 亿、年度 330 亿；《复联5》12/16 领先全球上映 🎬",
      "desc": "截至 12/15：年度总票房突破 330 亿元、贺岁档突破 7 亿元（观影人次超千万、场次超 800 万）。《复仇者联盟5》12 月 16 日中国内地领先全球上映（早北美 12/18 两天），会挤占同周其他影片排片。",
      "link": "https://www.cnstock.com/commonDetail/842767",
      "updated": "2026-12-15"
    },
    {
      "icon": "🍿",
      "title": "选片方法：看「上映 10 天后还有没有排片」 🍿",
      "desc": "首日排片是资本行为（发行方抢的），第 10 天的排片才是口碑行为。这条比任何评分都稳，因为影院经理只看上座率。",
      "link": "https://piaofang.maoyan.com/",
      "updated": "2026-12-15"
    },
    {
      "icon": "📊",
      "title": "近 70 部影片挤五周：这是「供给过剩」而不是「需求爆发」 📊",
      "desc": "5 亿 / 70 部 ≈ 单片平均 700 万，绝大多数片子拿不到排片。对观众的启示：今年贺岁档别指望「随便挑一部都不错」，要主动筛。",
      "link": "https://www.endata.com.cn/",
      "updated": "2026-12-15"
    },
    {
      "icon": "🎟️",
      "title": "跨年档是价格最高点，提前一天看能省 30% 🎟️",
      "desc": "12/31 与元旦当天的票价通常是全年峰值。同一部片提前一天（12/30）看，票价与选座都好得多——错峰的价值比会员折扣大。",
      "link": "https://www.taopiaopiao.com/",
      "updated": "2026-12-15"
    }
  ],
  "life-tips": [
    {
      "icon": "🌡️",
    "title": "12 月 16 至 18 日，广州预计多阴雨",
    "desc": "周中出门记得带伞，周末气温以临近预报为准。",
    "link": "https://m.21jingji.com/article/20261214/herald/544638fdbaeed1d4965ea1d3a62c9f7e.html"
    },
    {
      "icon": "💧",
      "title": "湿冷天要「除湿不加湿」 💧",
      "desc": "室内湿度超 60% 就开除湿机，衣服晾不干用烘干。一冷就开加湿器在广州是反的。",
      "link": "http://www.tqyb.com.cn/"
    },
    {
      "icon": "🦶",
      "title": "睡前泡脚 10 分钟，比加厚被子更快入睡 🦶",
      "desc": "核心体温下降是入睡信号。水温 40℃、10 分钟即可，泡到出汗反而影响睡眠。",
      "link": "https://www.sleepfoundation.org/"
    },
    {
      "icon": "🔥",
      "title": "取暖设备先做安全检查再用 🔥",
      "desc": "电暖器必须直插墙插（别接插排），周围 1 米清空；燃气热水器确认排烟通畅。广州冬天的一氧化碳事故多在「关窗 + 洗澡久」。",
      "link": "https://www.119.gov.cn/"
    }
  ],
  "ai-track": [
    {
      "icon": "🤖",
      "title": "GPT-6.3 Astra：24 天内再发旗舰 🤖",
      "desc": "12/11 发布，距 GPT-6.2 Astra 与 Sol 仅 24 天。首次在 Astra 系列加入原生音视频理解；Codex 与 Responses API 引入「持续模式」，复杂任务可连续跑超一天；API 提速 25%。",
      "link": "https://www.163.com/dy/article/LDUO3N020514R9OJ.html"
    },
    {
      "icon": "👤",
      "title": "英伟达：黄仁勋年薪 1 美元，辞任原因曝光 👤",
      "desc": "12/9 补交 10-Q：基本工资降至 1 美元至 2028 财年末，不参与现金激励、无新股权奖励，放弃上亿期权；辞任原因写明是违反《行为准则》和《利益冲突政策》。",
      "link": "https://www.163.com/dy/article/LDP28KOS05198CJN.html"
    },
    {
      "icon": "⏱️",
      "title": "「持续模式」意味着什么：Agent 从「一问一答」到「跑一天」 ⏱️",
      "desc": "上一代模型的瓶颈是上下文与任务时长；持续模式让复杂任务可连续运行超一天。对你作品集的含义：AI 增长中台里的「多步归因」可以改成一个长任务跑完，而不是分段调用。",
      "link": "https://platform.openai.com/docs"
    },
    {
      "icon": "📋",
      "title": "评分表更新到 GPT-6.3 Astra，并单独记「长任务」一栏 📋",
      "desc": "模型迭代已压缩到按月，评分表要有「版本」和「能力维度」两套字段，否则下次更新时会分不清是模型变强还是任务变简单。",
      "link": "https://zr-president.github.io/my-website/"
    }
  ],
  "tools-collection": [
    {icon:"🤖", title:"Claude", desc:"最强推理+超长上下文 · 免费/Pro $20 · AI编程Agent", link:"https://claude.ai", use:"编程·复杂推理", tag:"我在用它写码/做深度分析"},
    {icon:"💬", title:"ChatGPT", desc:"生态最完善+多模态 · 免费/Plus $20 · Muse Code新对手", link:"https://chat.openai.com", use:"多模态·问答", tag:"我在用它看图/多模态任务"},
    {icon:"🇨🇳", title:"DeepSeek", desc:"国产最强+成本极低 · 免费 · 连续14周全球霸榜", link:"https://chat.deepseek.com", use:"主力·高性价比", tag:"我在用它做日常主力/中文强"},
    {icon:"🔍", title:"Perplexity", desc:"AI搜索引擎+引用来源 · 免费/Pro $20 · 深度研究首选", link:"https://www.perplexity.ai", use:"研究·带引用", tag:"我在用它查资料/带来源"},
    {icon:"💼", title:"BOSS直聘", desc:"AI/互联网岗位最集中 · 免费 · AI岗位需求同比+87.7%", link:"https://www.zhipin.com", use:"求职投递", tag:"我在用它投递/求职主阵地"},
    {icon:"📝", title:"Notion", desc:"笔记+知识库+AI · 免费/Plus $10 · 知识管理中枢", link:"https://www.notion.so", use:"笔记·知识管理", tag:"我在用它沉淀知识"},
    {icon:"📊", title:"牛客网", desc:"SQL题库+面试经验 · 免费 · AI岗位面试必刷", link:"https://www.nowcoder.com", use:"刷题·面试", tag:"我在用它刷SQL/看面经"},
    {icon:"🎓", title:"Coursera", desc:"AI/数据科学课程 · 免费/付费 · Jeff Dean曾开课平台", link:"https://www.coursera.org", use:"系统学习", tag:"我在用它补AI基础课"}
  ],
  travel: [
    {"icon": "🎨", "title": "广东美术馆新馆两场展览，哪场更值得先看？", "desc": "《时代长安》展至 12 月 18 日。《山路松风》12 月 12 日开幕，展至 2027 年 3 月 4 日。", "link": "https://www.gdmoa.org/Exhibition/Exhibitions/2026/", "updated": "2026-12-14"},
    {
      "icon": "🚄",
      "title": "12/14 元旦只剩 17 天：3 天假选「2-3 小时高铁圈」 🚄",
      "desc": "元旦只有 3 天，长途不划算。广深出发 2-3 小时（清远温泉、惠州海边、肇庆）性价比最高——把交通压到 3 小时内，3 天才剩 2 天在玩。",
      "link": "https://www.ctrip.com/"
    },
    {
      "icon": "♨️",
      "title": "本周末降温：从化温泉一日往返最应景 ♨️",
      "desc": "8℃ 的周末，温泉是唯一「越冷越舒服」的目的地。广州出发 1.5 小时，当天可回。",
      "link": "https://www.ctrip.com/"
    },
    {
      "icon": "💸",
      "title": "越临近越贵：这周订比下周订便宜 💸",
      "desc": "元旦是全年次高峰（仅次于春节）。12/14 这周订，价格与房型都还有选择；12/25 之后再订，只剩高价尾房。",
      "link": "https://www.fliggy.com/"
    },
    {
      "icon": "🌴",
      "title": "避寒线要提前一个季度：现在订只能捡尾房 🌴",
      "desc": "海南/云南/东南亚的元旦房源基本在 11 月就订完。如果目标是避寒，考虑改到 1 月中下旬错峰。",
      "link": "https://www.ctrip.com/"
    }
  ]
};

var INSIGHTS = {
  stock: {
    "verdictDate": "2026-11-28",
    "verdict": "<b>放量确认后的判断框架（11月28日（周六） 更新 · 今天休市，最新收盘 11月27日）</b>：① 11/19 设的「成交额回到 1.5 万亿」前置条件已被触发（11/27 实际 2.02 万亿），框架从「缩量不可持续」切到「放量是否成立」 ② 单日放量不等于趋势，要看能否连续 3 天站上 1.8 万亿 ③ 结构上看半导体/AI算力/人形机器人是不是主线延续，而不是单日普涨。",
    "summary": "12 月 27 日（周日）休市，最新收盘 12 月 25 日（周五）：沪指 <b>-0.72%</b> 报 <b>3557.74</b>，深证成指 -1.60%，创业板指 <b>-2.18%</b>，科创50 -2.25%；沪深两市成交额 <b>1.23 万亿元</b>（较前日放量 282 亿）；全市场超 <b>4700 只</b> 个股下跌，<b>稀土</b>板块逆势走强（稀土指数 +4.65%），保险/银行/券商上涨，CPO 概念重挫。年内：沪指 <b>-10.36%</b>、深成指 -23.77%、创业板指 <b>-31.65%</b>、科创50 -8.15%、沪深300 -15.7%、中证500 -15.37%。",
    "trend": "放量下跌说明分歧加大；稀土逆势 + 保险银行上涨是防御风格，CPO/半导体下跌是成长回撤。",
    "tip": "看 12/31 最后一个交易日的量能；稀土只作观察不追高。",
    "reasoning": "为什么假期应该做复盘而不是预测：<b>预测的胜率不因假期而提高，但复盘的收益会因时间充裕而放大</b>。<br><br>平时你在盘中做判断，时间压力大、情绪干扰强，很难冷静检视自己的思维过程。假期恰好提供了这个条件——没有实时行情，没有操作冲动，可以纯粹地回顾【我当时的推理链条对不对】。<br><br>更重要的是，<b>复盘能区分【能力】和【运气】</b>。9 月里判断对的次数如果多于判断错，需要问一句：是因为逻辑成立，还是因为市场恰好配合？只有前者可以复用。这一点在假期想清楚，比 10 月多赚几个点有价值得多。<br><br>至于 10 月的方向判断，三个观察点（量能/3900/主线）已经涵盖了主要变量，开市后按信号验证即可，不需要提前押注。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "新华财经收评 12/25",
        "url": "https://www.cnfin.com/gs-lb/detail/20261225/4513901_1.html",
        "date": "2026-12-27"
      },
      {
        "name": "中新经纬（腾讯新闻）",
        "url": "https://news.qq.com/rain/a/20261225A0CNU400",
        "date": "2026-12-27"
      }
    ]
  },
  anime: {
    "summary": "12 月 27 日：<b>《Spirit circle-魂环-》今天 18:00（日本时间）年末 3 小时特别篇一次放第 1-7 话</b>（TOKYO MX 等；第 8 话 2027-01-08 起，全 18 话）；12/31 物语系列跨年特番；《茉莉花官吏伝》《Mera x Death》2027-01-05 开播。",
    "trend": "12/27 是三小时特番，一次放 7 话；1/8 起恢复每周。",
    "tip": "今晚可以连看 7 话；12/31 留出物语跨年。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "Twin Engine（魂环）",
        "url": "https://twinengine.jp/news/21576",
        "date": "2026-12-27"
      },
      {
        "name": "Animage Plus（1/8 起第8话）",
        "url": "https://modify.animageplus.jp/articles/detail/68572",
        "date": "2026-12-27"
      },
      {
        "name": "ABEMA TIMES（茉莉花官吏伝）",
        "url": "https://times.abema.tv/articles/-/10297214",
        "date": "2026-12-27"
      }
    ]
  },
  music: {
    "summary": "12 月 27 日：<b>李荣浩「黑马」巡演 12/31 起</b>在广州大学城体育场连演三场（跨年）；周杰伦「时光机广州嘉年华」12/4-6 天河（已结束）；林忆莲 12/19-20（已结束）。",
    "trend": "跨年场是年末最后一波大型演出；大学城散场公交/地铁压力大。",
    "tip": "提前定交通与返程；不带大件物品。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "21 世纪经济报道",
        "url": "https://m.21jingji.com/article/20261113/herald/05f0163e45dcee99103fe2f911b72181_zaker.html",
        "date": "2026-12-27"
      }
    ]
  },
  novel: {
    "summary": "12 月 24 日：起点第 51 周（12/17 前后）<b>15 本完结</b>，包括《我的职业面板怎么是二次元画风?》（193 万字，12/17 完结，2025/5/12 开书）。",
    "trend": "年末完结集中在 12 月中下旬；想直接看完本可以扫这几周的完结汇总。",
    "tip": "跨年前挑 1-2 本完结文，别开太多新坑。",
    "updated": "2026-12-24",
    "sources": [
      {
        "name": "知乎·2026第51周完结汇总",
        "url": "https://zhuanlan.zhihu.com/p/2117951632810026524",
        "date": "2026-12-24"
      }
    ]
  },
  gaming: {
    "summary": "12 月 27 日：《同泥玩》12/26 在 Steam 上线正式版；《三国志：王道天下》12/24 公测；《白银之城》12/14 公测（PS 4.85）。",
    "trend": "年末小体量联机游戏上线；正式版刚上，Bug 可能多。",
    "tip": "新上线的先看评价与联机人数再买。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "17173（同泥玩）",
        "url": "https://news.17173.com/content/12262026/184117040.shtml",
        "date": "2026-12-27"
      }
    ]
  },
  learning: {
    "verdict": "🎯 今日学习结论：① 今天最有价值的学习主题是【DeepSeek V4.1 Flash开源追平闭源旗舰】——5520亿MoE/原生视觉/MIT开源/API降价，理解\"开源vs闭源格局之变\"是AI面试核心；② 次优【Agent主战场】——OpenAI Agents API+Agent-Native模型+AutomationBench→理解Agent/自动化价值；③ 落地：把V4.1 Flash实测写成作品+更新简历+写行业观察。",
    "summary": "12 月 27 日（周日）：本期学习主题从新事件提炼——<b>三个“能力榜”各测什么</b>：AA 智能指数（Opus 5.6 65，max）、AI 十项全能（Astra 92.1 / Opus 5.6 89.9，限时 13 题）、Terminal-Bench 4.1（Opus 5.6 73.0%）。学院 day34 一期仍在，可回看。",
    "trend": "同一模型在不同榜的名次会不同：AA 指数偏通用能力，十项全能测限时长任务，Terminal-Bench 测终端操作。读榜先看“它测什么、带不带 Agent、时限多少”。",
    "tip": "看一个榜时先问三句：测什么任务？带不带自家 Agent？用什么评分？",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "Artificial Analysis（经 Simon Willison）",
        "url": "https://simonwillison.net/2026/Dec/21/claude-5-6/",
        "date": "2026-12-27"
      },
      {
        "name": "AI 十项全能",
        "url": "https://octathlon.wendystars.com/decathlon/leaderboard/",
        "date": "2026-12-27"
      },
      {
        "name": "Anthropic（Opus 5.6/Sonnet 5.6）",
        "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
        "date": "2026-12-27"
      }
    ]
  },
  beer: {
    "summary": "12月14日（周一）12 月是深色酒的季节，世涛/波特与冬季限定集中上市；本地精酿的冬季款多在这个月出。",
    "trend": "12月14日（周一）选酒提示：世涛看<b>烘烤度</b>而不是酒精度。烘烤度决定咖啡/巧克力/焦糖的走向；8% 以上的帝国世涛适合分两次喝，一次喝完只剩酒精感。",
    "tip": "12月14日（周一）动作：买一瓶本地精酿的冬季限定，配坚果而不是甜点——甜点会压掉烘烤味。",
    "updated": "2026-12-14",
    "sources": [
      {
        "name": "精酿行业数据",
        "url": "https://www.cbndata.com/",
        "date": "2026-12-14"
      }
    ]
  },
  fashion: {
    "summary": "12 月 27 日（周日）广州晴 14/4℃；27-28 日早晨最低（北部 2-3℃、中部 4-6℃、南部 6-8℃）。穿搭：<b>保暖中层 + 防风外层</b>；29-31 日回暖偶有小雨 → 带伞；31 日夜再降温。",
    "trend": "昼夜温差大（27 日 4→14℃），早晚穿脱要点：中层厚、外层薄。",
    "tip": "早晚加一件羽绒背心或厚毛衣；雨具放包里备用。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "广州日报（光明网转载）",
        "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm",
        "date": "2026-12-27"
      }
    ]
  },
  fitness: {
    "verdictDate": "2026-10-20",
    "verdict": "🎯 <b>按照片重估（10/20）</b>：<b>你不需要减脂，一克都不用。问题只有一个——负荷太轻。</b><br>① 体脂约 <b>12-14%</b>（比此前估的更低），腹肌有清晰分离、腰细无多余脂肪；② 但胸平坦、肩窄、手臂细、<b>完全看不到背阔外扩</b>；③ 每天 100 个俯卧撑一个月<b>胸肌基本没长</b>——证明高次数自重练的是耐力不是肌肥大；④ 「放松时肚子软」= 腹肌厚度不足 + 腹横肌弱，<b>不是脂肪</b>；⑤ 拉类改用<b>租房友好方案</b>（桌下划船 + 弹力带门锚），<b>不买门框单杠</b>。",
    "summary": "12 月 27 日（周日）广州晴 14/4℃；27-28 日早晨本轮最低（北部 2-3℃、中部 4-6℃、南部 6-8℃）；29-31 回暖偶有小雨，12/31 夜起新冷空气。基线 <b>170cm / 60.65kg / BMI 21.0 / 体脂 12-14%</b>；训练日 2600 / 休息日 2400 kcal，蛋白 130-140g。",
    "trend": "早晚温差大：晨练改到下午；计划不变：周一拉 / 周二下肢+后链 / 周三休息 / 周四推 / 周五核心+弱项补 / 周六 周日休息。",
    "tip": "冷天热身 15 分钟；训练后换掉湿衣。",
    "reasoning": "为什么这次判断和上次不同，以及为什么「加负荷」是唯一解：<br><br><b>① 照片修正了我两个判断。</b>上次我推测「肚子软 = 体脂偏高 + 可能骨盆前倾」，但照片显示体脂只有 12-14%（腹肌清晰、腰细），而且你确认没有骨盆前倾。所以真实原因是<b>腹肌厚度不足 + 腹横肌弱</b>——不是脂肪问题。<b>这个修正很重要</b>，因为如果按「减脂」的方向走，你会掉到 58kg、更瘦弱，问题反而更严重。<br><br><b>② 一个月 100 个俯卧撑/天 = 约 3000 个/月，胸肌却没长</b>——这是最有说服力的证据。说明问题不在「练得少」（你的自律性很好），而在<b>强度太轻</b>。肌肉接收到的信号是「这个重量我能做 60 次」，于是它优化的方向是<b>耐力</b>（毛细血管、线粒体），而不是<b>肌纤维横截面积</b>。要长肌肉，信号必须是「这个重量我做不动了」——即接近力竭。<br><br><b>③ 为什么先练背而不是先练胸或腹。</b>三个理由：（a）<b>视觉收益最大</b>——背阔肌决定上半身宽度，一宽腰就显细，轮廓立刻变倒三角；（b）<b>缺口最大</b>——你目前拉类训练为零，练什么都是净增长；（c）<b>纠正失衡</b>——推:拉 = 100:0 会导致圆肩，而圆肩本身会让胸腔下沉、腹部前推，视觉上加重「小肚子」的感觉。<br><br><b>④ 为什么坚持「不买门框单杠」。</b>这不是保守，是成本核算：门框单杠的收益（一个引体动作）可以用桌下划船 + 弹力带下拉基本替代，而它的风险（门框变形、押金损失）是<b>不可逆的财务损失</b>。在「收益可替代、风险不可逆」的情况下，标准答案是选替代方案。<br><br><b>⑤ 关于三个月后的预期。</b>你现在的起点其实很好——体脂低、腰细、腹肌有基础，这是很多人练两年都到不了的状态。你缺的只是<b>肌肉量</b>，而肌肉量是最容易通过「渐进负荷 + 足够蛋白 + 睡眠」稳定增长的。体重涨到 64-65kg、体脂到 15-16%，视觉效果会明显比现在壮，而那时想做精瘦，6-8 周小减脂就能回到 13%。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "广州日报（光明网转载）",
        "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm",
        "date": "2026-12-27"
      }
    ]
  },
  diet: {
    "summary": "12月14日（周一）关注周末降温预报，冬季饮食两个重点：<b>蛋白不降</b>、<b>维 D 要留意</b>——日照变短、室内时间长，皮肤合成维 D 会下降。基线 170cm / 60.65kg / BMI 21.0 / 体脂 12-14%；训练日 2600 kcal、休息日 2400 kcal，蛋白 130-140g（按 60.65kg 算约 2.1-2.3g/kg）。",
    "trend": "12月14日（周一）按基线执行的要点：天冷容易食欲上升，但蛋白不要「跟着热量一起涨」；主食优先热食（米饭/燕麦/红薯），减少冷餐和冰饮，减少肠胃负担。",
    "tip": "12月14日（周一）动作：这周每天一个鸡蛋 + 一份奶制品；早餐吃热的；如果连续两周几乎没晒太阳，维 D 补充剂先咨询医生再决定剂量。",
    "updated": "2026-12-14",
    "sources": [
      {
        "name": "营养学会膳食指南",
        "url": "http://www.cnsoc.org/",
        "date": "2026-12-14"
      }
    ]
  },
  career: {
    "summary": "12 月 27 日：广东省气象部门 2027 年招聘 33 人（报名 <b>12/30 16:00 截止</b>）；广东交通职业技术学院 2026 年第三批公开招聘 7 人；深圳市第七高级中学 12 月面向 2027 届应届生招聘教师。",
    "trend": "年末事业单位公告仍多，但多数面向应届或专业限制强；社招要看经验要求。",
    "tip": "气象局截止 12/30；交通职院 7 人岗可看有无对口管理岗。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "广东省气象部门招聘（12/30 截止）",
        "url": "https://hrss.gd.gov.cn/gkmlpt/content/4/4995/mpost_4995523.html",
        "date": "2026-12-27"
      },
      {
        "name": "广东交通职业技术学院招聘",
        "url": "https://hrss.gd.gov.cn/zwgk/sydwzp/zpgg/content/post_4993671.html",
        "date": "2026-12-27"
      },
      {
        "name": "深圳第七高级中学招聘",
        "url": "https://www.qgsydw.com/qgsydw/recruit/insrecruit/20261226/232285.html",
        "date": "2026-12-27"
      }
    ]
  },
  car: {
    "summary": "12 月 27 日：乘联分会预计 12 月狭义乘用车零售 <b>182.0 万辆</b>（环比 +6.0%、同比约 -19.5%），新能源预计 <b>124.0 万辆</b>（渗透率 68.1%）；周度日均零售 3.9/5.2/5.9 万辆逐周回升；以旧换新多数地区申报截止 2027-01-10。",
    "trend": "12 月环比修复但同比仍低；新能源渗透率小幅回落至 68.1%。",
    "tip": "年底下单先确认以旧换新截止与额度；别只看裸车优惠。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "乘联分会（12月预计）",
        "url": "https://www.d1ev.com/newsflash/319689",
        "date": "2026-12-27"
      },
      {
        "name": "乘联分会（周度走势）",
        "url": "https://auto.gasgoo.com/news/202612/17I70481312C110.shtml",
        "date": "2026-12-27"
      }
    ]
  },
  house: {
    "summary": "12 月 27 日：第 51 周（12/13-19）广州新房成交环比 <b>+10.1%</b>、同比 -0.4%，环比增幅居一线城市首位；当周广州住宅用地成交出让金达 56 亿元。11 月广州一手住宅网签均价 30654 元/㎡（环比 +8.6%）。",
    "trend": "年末周度回升是季节性的；11 月均价环比 +8.6% 有结构因素（改善盘占比上升）。",
    "tip": "年末看房人多，但议价空间看具体盘；分清挂牌与网签价。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "同花顺财经（第51周）",
        "url": "https://news.10jqka.com.cn/20261221/c683072348.shtml",
        "date": "2026-12-27"
      },
      {
        "name": "广州楼市（网易）",
        "url": "https://www.163.com/dy/article/LDJ9HD580515EKDR.html",
        "date": "2026-12-27"
      }
    ]
  },
  "life-tips": {
    "summary": "12 月 27 日（周日）广州晴 <b>14/4℃</b>；<b>27-28 日早晨</b>本轮冷空气最低：北部 2-3℃（山区 -2~1℃ 霜冰冻）、中部 4-6℃、南部 6-8℃；28 日白天起气温回升，<b>29-31 日</b>多云偶有小雨；<b>12/31 夜间起</b>新冷空气影响，气温再降、最低跌破 10℃。元旦 1/1-1/3 放假；北京路 12/31 跨年夜无大型群众性活动；广州地铁分阶段延长运营（以当日公告为准）。",
    "trend": "本轮冷空气已到最低点（27-28 早晨）；跨年冷空气 31 日夜到，元旦假期偏冷。",
    "tip": "27-28 日早出加一层；31 日夜跨年穿厚外套 + 带伞；地铁延时只覆盖部分线路，集合提前 40 分钟。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "广州日报（光明网转载）",
        "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm",
        "date": "2026-12-27"
      },
      {
        "name": "南方都市报（北京路公告）",
        "url": "https://www.sohu.com/a/1119928626_161795",
        "date": "2026-12-27"
      },
      {
        "name": "中国天气网（广州）",
        "url": "https://www.nmc.cn/publish/forecast/AGD/guangzhou.html",
        "date": "2026-12-27"
      }
    ]
  },
  movie: {
    "summary": "12 月 27 日：截至 12/26，2026 年贺岁档（11.27-12.31）票房（含预售）<b>突破 16 亿元</b>，《复联5》《王俊凯“当·潮汐漫溢”演唱会》《悲惨世界》暂列前三。",
    "trend": "贺岁档进入最后一周；跨年场票价最高、人流最大。",
    "tip": "跨年档提前一天买票、选白天场；先看评分。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "灯塔专业版（财联社/新浪）",
        "url": "https://k.sina.cn/article_2868676035_aafc85c3020020t3x.html",
        "date": "2026-12-27"
      }
    ]
  },
  "ai-track": {
    "verdictDate": "2026-10-18",
    "verdict": "🎯 <b>10/18 三条结论（AI 动态）</b>：<br><br>① <b>REA（Reverse Engineer Anything）</b>——GitHub 周榜第一（29 万星·周增 24.9 万），本质是 <b>MCP 服务器</b>，把应用/网页/二进制的逆向分析能力交给 Agent。<b>结论：理解优先，使用谨慎</b>——它不属于你的场景，但是「Agent 能力扩展」最好的教学案例。<br><br>② <b>DeepSeek-V4.1-Flash-1017</b>（10/17 上线）——<b>你正在用的就是它</b>（模型名仍是 deepseek-flash，旧调用自动升级）。代码与 Agent 基准大幅提升，且同时降延迟与输出长度。<br><br>③ <b>Meta Muse Wonder / Full</b>（10/12）——AA 智能指数 56（六周涨 8 分），SWE-Marathon 57.5% 超越 Opus 5.5 与 GPT-6 Astra，幻觉率仅 23%。<b>前沿模型重回三强格局</b>。",
    "summary": "12 月 27 日：OpenAI <b>12/21</b> 推出邀请制 <b>OpenAI Voyager</b>（首个模型 <b>GPT-Ada</b>：设计 64 位 RISC-V CPU 核心、平均性能约参考核心 5 倍；网络安全评级 Critical）与 <b>GPT-6.2 Cyber</b>（ExploitBench Plus 任意代码执行 82.7%）；Google 12/22 披露 <b>Gemini Helium</b> 比 Hydrogen 少用 40%+ 输出 token 且智能持平；Anthropic Opus 5.6 的 Terminal-Bench 4.1 从 69.2% 提到 73.0%。",
    "trend": "前沿能力转向「邀请制 + 安全分级」（GPT-Ada 只给伙伴）；效率（省 token）成为旗舰升级主线；Opus 5.6 在 Artificial Analysis 智能指数登顶（65，max 档）。",
    "tip": "GPT-Ada 不开放给个人，别改现有组合；可实测 Gemini Helium 的 token 节省。",
    "reasoning": "为什么这三件事值得一起看，而 REA 值得优先理解：<br><br><b>① 它们分别代表三个不同层面的变化。</b>DeepSeek 的更新是<b>模型层</b>（同一个模型更强、更快、更省）；Meta Muse Wonder 是<b>竞争格局层</b>（前沿模型从两家独大回到三家竞争，且各有明确长板）；REA 是<b>工具/接入层</b>（Agent 能做什么，取决于它能调用什么工具、怎么组织流程）。只看模型会误判——因为模型能力已经足够，瓶颈正在往「工具与流程」移动。<br><br><b>② GitHub 周榜是比发布会更早的信号。</b>前十名里有五个是 Agent 工具链项目（REA、skills、context-mode、claude-plugins-official、diagram-design）。一次发布会说明「某家公司打算做什么」，而榜单说明「开发者已经在用什么」。对求职者来说，后者的信息量更大——面试官问的往往是「你实际用过什么、怎么组织的」。<br><br><b>③ 为什么 REA 优先于 Jev。</b>Jev 的适用前提是「你有一个带后端的、判断密集的系统」，你现在没有；而 REA 揭示的<b>三层分工</b>是任何 AI 产品都要面对的架构问题，你即便不装它，也必须理解它——这正是我上次说的「理解的价值 &gt; 使用的价值」，只是这一次 REA 的理解价值更高、学习成本更低。<br><br><b>④ 一个容易被忽略的共同点：都在强调「证据」。</b>REA 强制输出证据与未知项；Muse Wonder 用「不确定就拒答」把幻觉率压到 23%；DeepSeek 把「减少输出长度」作为与分数提升并列的目标。三件事指向同一个方向：<b>AI 产品的评价标准，正在从「答案看起来对不对」转向「这个答案凭什么可信」</b>。理解这一条，比记住任何单个版本号都有用。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "Model Releases Digest（12/19-26）",
        "url": "https://bizarro.dev.to/felipe0liveira/claudes-flagship-refresh-openais-invite-only-superintelligence-preview-and-an-54bd",
        "date": "2026-12-27"
      },
      {
        "name": "OpenAI Voyager",
        "url": "https://openai.com/index/voyager/",
        "date": "2026-12-27"
      },
      {
        "name": "Google Blog（Gemini 复盘）",
        "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/",
        "date": "2026-12-27"
      }
    ]
  },
  news: {
    "summary": "12 月 27 日：① 全国财政工作会议 12/24-25 召开：2027 年财政政策<b>更加积极有效</b>，力挺资本市场稳市（优化中央汇金类“平准基金”功能）；② 央行 12/26：<b>继续实施适度宽松的货币政策</b>，LPR 已连续 19 个月不变；③ 商务部：前 11 个月高技术产业实际使用外资 <b>+26.5%</b>；④ 我国建立<b>新药首发价格形成机制</b>。",
    "trend": "财政定 2027 支出强度与方向；货币宽松但 LPR 不动，说明靠结构性工具；高技术外资增速快于整体。",
    "tip": "看 2027 年赤字率与专项债规模；关注 1 月 LPR 是否变动。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "新华财经早报 12/26",
        "url": "https://m.cnfin.com/hb-lb//zixun/20261226/4514189_1.html",
        "date": "2026-12-27"
      },
      {
        "name": "央视《新闻直播间》12/26",
        "url": "https://tv.cctv.cn/2026/12/26/VIDELuGdiqbZKKXum0xB65mT261226.shtml",
        "date": "2026-12-27"
      },
      {
        "name": "新华财经早报 12/27",
        "url": "https://m.cnfin.com/hb-lb//zixun/20261227/4514279_1.html",
        "date": "2026-12-27"
      }
    ]
  },
  travel: {
    "summary": "12 月 27 日：<b>2027 大湾区灯会 1/1</b> 南沙亮灯（90 天至 3/31，800 亩）；萝岗香雪文化季 12/31-1/1 18:00-21:00（至泰广场：篝火、非遗傩舞、跨年音乐会）；北京路 12/31 跨年夜<b>无</b>大型群众性活动；元旦 1/1-1/3 放假；广州地铁分阶段延时。",
    "trend": "跨年当晚人多且地铁末班会提前；灯会持续三个月，不必挤首日。",
    "tip": "12/31 去大学城/香雪，先定返程；1/1 灯会人多，可改 1/2-1/3 去。",
    "updated": "2026-12-27",
    "sources": [
      {
        "name": "广东省政府（灯会）",
        "url": "https://www.gd.gov.cn/gdywdt/dsdt/content/mpost_4992658.html",
        "date": "2026-12-27"
      },
      {
        "name": "广州萝岗香雪文化季",
        "url": "https://mp.weixin.qq.com/s/KXEZp48Ynnp4tODBIOQkqw",
        "date": "2026-12-27"
      },
      {
        "name": "南方都市报（北京路）",
        "url": "https://www.sohu.com/a/1119928626_161795",
        "date": "2026-12-27"
      }
    ]
  },
};

// Today's updated INSIGHTS sections (for optimization #33)
var INSIGHTS_TODAY_UPDATED = Object.keys(INSIGHTS).filter(function(k){return INSIGHTS[k].updated===DAILY_BRIEFING.date;});
var DAILY_REVIEW = {"date": "2026-12-27", "changed": ["news", "stock", "ai-track", "movie", "life-tips", "fashion", "travel", "music", "gaming", "anime", "career", "car", "house", "fitness", "learning"], "same": ["novel", "beer", "diet"], "pending": []};

// ===== AI工具链雷达（用户专用）=====
// 每日更新时必填：只关注钟锐正在用的工具链（Claude Code + DeepSeek + Harness + 其他模型）
// 每个条目回答 4 个问题：发生了什么 → 对我意味着什么 → 价格/性价比变化 → 我要不要行动
var TOOLCHAIN_RADAR = {"updated": "2026-12-15", "headline": "DeepSeek V4.1 Flash 发布(9/10)——多个benchmark超Claude Opus 5/GPT-5.6 Sol·原生视觉·MIT开源·API大降价：开源追平闭源旗舰", "items": [{"topic": "GPT-6.3 Astra（12/12）+ DeepSeek V4.1-Flash-1214（12/14）：两家都在抢「能自己干活的 Agent」", "type": "模型更新", "summary": "GPT-6.3 Astra 持久模式最长 24h、原生音视频、1.05M 上下文，价格不变（$8/$40）；DeepSeek V4.1-Flash-1214 强化自主操作电脑，官方支持 Harness / Codex / Claude Code / OpenCode，价格不变。", "impact": "主力与重活组合都该重测一遍：把同一个多步任务分别给两家跑，比较完成质量与单任务成本"}, {"topic": "【重磅】DeepSeek V4.1 Flash 发布（9/10）——你的主力模型该换了", "type": "模型更新", "summary": "DeepSeek 9月10日发布 V4.1 Flash：新架构家族最小模型，5520亿参数MoE(激活输入80亿/输出160亿)，原生支持视觉理解。多个benchmark超过 Claude Opus 5 与 GPT-5.6 Sol；AutomationBench-AA 事务Agent性能超 GPT-6 Astra 拿第一；Artificial Analysis 智能指数 v4.3 得40分(超GPT-5.6 Luna)。KV缓存token降至V4-Flash的1/3.9(显存1/4·存储1/8)，API峰值输入$0.3/缓存$0.006/输出$1.2(非峰值半价)，MIT开源可下载部署。", "impact": "对你的实际影响：①**性能升级**——V4.1 Flash 在多个测试超闭源旗舰，日常主力能力显著提升；②**原生视觉**——终于能用它看图(网站截图/穿搭图/海报分析)——之前DeepSeek不支持图片是你的工具链短板；③**成本再降**——KV缓存降至1/3.9+API降价，Agent/大规模任务的成本门槛进一步降低；④**本地部署**——MIT开源可下载，隐私数据不出域的方案更有竞争力；⑤**风险**——输出token偏多(单任务成本看场景)，速度略逊Gemini 3.8 Flash。", "action": "**本周务必实测（这是最高优先级）**：①获取(官网API / HuggingFace下载 / ModelScope)；②用 Harness+V4.1 Flash 跑你的高频任务(写码/中文分析/**看图**)；③对比 V4-Flash 的性能+成本；④把过程记录成「模型选型实测」→既是工具升级也是求职作品；⑤若视觉能力好用，可让它分析你的网站截图做UI评审(多模态工作流)"}, {"topic": "Agent 成为主战场——OpenAI Agents API + Agent-Native 模型", "type": "生态观察", "summary": "OpenAI 推出 Agents API 公开测试版(Agent开发标准化)；国内无问芯穹与基元律动联合发布行业首个 Agent-Native 模型 NeoHorse；DeepSeek V4.1 Flash 在 AutomationBench-AA(事务/财务/人事Agent)拿第一", "impact": "对你的实际影响：①Agent从『概念演示』进入『标准化开发』→AI Agent产品岗需求上升(你的AI产品/运营方向直接受益)；②Agent-Native模型出现→产品设计要理解Agent原生架构(而非把模型硬套进旧流程)；③AutomationBench是新的评测维度→面试聊Agent别只聊概念，要聊『自动化任务完成率/成本』", "action": "①写进行业观察：Agent从概念到标准化的演进；②求职搜索词加『AI Agent产品』『Agent应用』；③理解Agent-Native概念(为Agent场景原生设计)——面试加分"}, {"topic": "AI 治理立法化——加州签署AI安全法案", "type": "生态观察", "summary": "美国加州州长 Newsom 签署 AI 安全法案(获 Anthropic、OpenAI 支持)——AI安全从企业自律走向立法监管", "impact": "对你的实际影响：①AI安全/治理/合规从『学术话题』变『法规要求』→相关岗位(安全评估/红队测试/合规)需求将上升；②企业需要能讲清『模型风险+安全评估流程』的人→这是你的差异化加分项；③政策风险提示：未来模型使用/数据合规要求会更严", "action": "①简历技能栏补『AI安全/治理认知』；②了解红队测试/安全评估/关键资安能力等术语；③关注国内AI监管政策(工信部人工智能+软件专项等)"}, {"topic": "政策：工信部《人工智能+软件》专项行动", "type": "生态观察", "summary": "9/11 工信部发布专项行动实施方案：到2028年软件和信息技术服务业智能化水平显著提升、累计组织实施100项软件企业智能化技改项目，部署智能编程与算力协同；同日A股AI硬件(覆铜板/元件/MLCC)逆势走强", "impact": "对你的实际影响：①政策驱动『软件智能化改造』→既懂业务又懂AI的人才需求上升(你的复合背景适配)；②智能编程/算力协同是政策方向→相关产品岗机会；③A股AI硬件逆势走强→AI硬件/算力岗位热度上升(投资+求职双联动)", "action": "①关注『AI+软件』政策受益方向(智能编程/算力协同)；②把政策写进行业观察(体现宏观视角)；③A股AI硬件回踩可关注(覆铜板涨价链)"}, {"topic": "英伟达 FY27 Q2 财报持续发酵 + Anthropic 350亿算力协议", "type": "生态观察", "summary": "英伟达FY27 Q2营收翻倍+FY28指引+70%，Vera Rubin引爆算力供给革命；Anthropic 350亿美元算力协议(与Nvidia投资Lambda)——AI资本开支周期持续扩张", "impact": "算力需求远未见顶→你用的DeepSeek/讯飞等模型厂商算力底座稳固→A股AI硬件(光模块/PCB/覆铜板)中期逻辑不变，回调即关注", "action": "①A股AI硬件回调至支撑位可关注；②把『算力景气度』写进投资认知笔记"}, {"topic": "国产开源阵营：Qwen3.8-Max / GLM-5.3 / 讯飞端侧", "type": "模型更新", "summary": "国产开源持续扩容：Qwen3.8-Max(2.4万亿·27B笔记本可跑)、GLM-5.3-Flash(多模态·1/40价格)、科大讯飞端侧模型(离线推理)——叠加V4.1 Flash，国产开源已是工具链绝对主力", "impact": "工具链选型自由度极高：云端重活用V4.1 Flash/Qwen/GLM，端侧离线用讯飞，隐私任务本地部署(全部可免费/低成本)", "action": "本周实测组合：Harness+V4.1 Flash(日常主力) / Harness+Qwen3.8-27B(本地) / GLM-5.3-Flash(多模态) → 用数据定主力"}]};

// ===== 今日决策单（信息→行动）=====
// 每日更新时必填：从所有板块提炼 3-5 条今天真正要做的决策/行动
// 每条：做什么 → 为什么现在 → 怎么做
var DAILY_DECISIONS = {"updated": "2026-12-27", "items": [{"icon": "🧥", "action": "12/27-28 早晨最冷，出门加一层；31 日夜再降", "why": "27-28 日早晨最低 4℃（南部 6-8℃）；12/31 夜新冷空气、最低跌破 10℃。", "how": "今晚把厚外套/围巾放门口；31 日夜出门穿厚外套 + 带伞。", "priority": "P1"}, {"icon": "📄", "action": "今天查气象局 33 人岗位（12/30 16:00 截止）", "why": "报名窗口 12/24-12/30，剩下 3 天。", "how": "hrss.gd.gov.cn 下载岗位表，对专业；能报就在截止前提交。", "priority": "P1"}, {"icon": "🎆", "action": "跨年行程：北京路无大型活动；要玩去大学城/香雪", "why": "北京路 12/31 晚无大型群众性活动；李荣浩 12/31 起大学城连演三场；香雪 12/31-1/1 跨年。", "how": "先定返程（地铁延时只部分线路）；集合时间提前 40 分钟。", "priority": "P2"}, {"icon": "🎬", "action": "贺岁档破 16 亿：跨年档买票先看评分", "why": "贺岁档截至 12/26 破 16 亿；跨年场人多价高。", "how": "提前一天买、选白天场。", "priority": "P3"}]};

// ===== 小白学习路径（面向小白的每日一课科普）=====
// 每个板块分 3 级：L1入门(小白)→L2进阶→L3精通
// 每日更新时更新 lesson（今日一课）——每天教一个小知识点，积累成体系
// ===== 小白课堂（每日10条跨板块科普·可展开）=====
// 每天更新10条，覆盖各板块，每条一个知识点+记忆要点
// 结构：section(板块) + emoji + title + content + takeaway
var LEARN_PATHS = {
  updated: "2026-12-15",
  current_day: 34,           // 当前学到第几天
  items: 
  [{"section": "AI", "emoji": "🤖", "title": "Agent 怎么「操作电脑」：读屏 → 决策 → 执行 → 复核", "content": "把屏幕交给模型后，它的流程是四步：读取当前画面 → 判断在哪里点击或输入 → 执行操作 → 观察结果再决定下一步。DeepSeek V4.1 Flash-1214 强化的正是这条链路。对你作品集的含义：如果你能把「一次跑完多步任务」写成可复现的流程，这比展示提示词更有分量。", "takeaway": "Agent 的价值在「闭环」，不在「一句话」"}, {"section": "金融", "emoji": "📉", "title": "成交额缩到 1.4 万亿以下，意味着什么", "content": "12 月 14 日成交 1.71 万亿，15 日不足 1.4 万亿。成交额是参与度，价格是结果：缩量意味着愿意交易的人在减少，此时即使指数跌得少，个股层面也常常大面积下跌——15 日就是超 3200 只个股下跌。看指数要同时看成交额，这是判断反弹能否延续的第一道滤网。", "takeaway": "量在价先：先看成交额，再看涨跌"}, {"section": "数据", "emoji": "📊", "title": "辛普森悖论：为什么分组都赢、加起来反而输", "content": "每个渠道的转化率都高于对手，总转化率却更低——因为高转化渠道在分母里占比更小。做汇总指标前先按来源拆分；如果不拆，你会把「结构变化」误读成「效率变化」。", "takeaway": "先拆口径，再下结论"}, {"section": "求职", "emoji": "💼", "title": "PIP 绩效改进计划：收到之后先做三件事", "content": "① 确认目标是否可量化（有数字、有期限）；② 确认跟踪方式与评审人；③ 书面留痕。PIP 不一定是裁员前奏，但它明确表示此后只看结果。把它当成一个可验收的项目来管。", "takeaway": "把改进目标写成可验收的项目"}, {"section": "健身", "emoji": "💪", "title": "渐进超负荷：为什么每周只加一点点", "content": "肌肉对新刺激有适应，刺激不变就不再增长；所以需要缓慢增加负荷。但幅度必须小到能恢复——每周加 2.5kg 或同一重量多做 1 次，比一次加 10kg 更能长期积累，也减少受伤。", "takeaway": "小步加量，长期才有效"}, {"section": "法律", "emoji": "⚖️", "title": "竞业限制：入职时最该看清的条款之一", "content": "竞业限制约束的是「离职后的去向」，公司需要按月支付补偿。签之前要看清：期限、范围（哪些公司算竞争对手）、补偿标准与支付方式。它常被忽略，但会真正影响你几年后的选择空间。", "takeaway": "签约时看懂竞业，比涨薪更重要"}, {"section": "医学", "emoji": "🌡️", "title": "湿冷天为什么容易犯呼吸道感染", "content": "低温干燥或湿冷会让呼吸道黏膜防御能力下降，加上冬季室内通风变差，病毒传播更容易。广东这次 16-18 日阴雨、19-20 日降温，室内活动变多——保持通风、注意保暖比吃药更早一步。", "takeaway": "降温前先保暖，室内常通风"}, {"section": "心理", "emoji": "🧠", "title": "损失厌恶：为什么股票跌了死扛不卖", "content": "同样金额，损失的痛苦大于获得的快乐，所以人会倾向于「不实现亏损」，一直扛着。应对方法不是靠意志力，而是提前写出止损规则并在买入前确定。", "takeaway": "提前写规则，别在盘中做决定"}, {"section": "商业", "emoji": "🏢", "title": "边际成本：为什么软件能低价卖", "content": "多卖一份软件几乎不增加成本，所以软件的边际成本接近 0；这也是订阅制、免费+增值模式成立的前提。反过来，边际成本高的生意（制造、配送）规模效应有限，必须靠效率。", "takeaway": "边际成本决定商业模式的上限"}, {"section": "学习", "emoji": "🎓", "title": "费曼技巧：讲不清就是没懂", "content": "把知识用最简单的语言讲给别人听：卡住的地方，就是你的理解缺口。它的价值是把「以为自己懂了」变成「可验证的懂了」——最便宜的自我检测。", "takeaway": "能讲清楚，才算真学会"}]
,
  // 历史累积库：archive 只存【历史】日期（当天内容放 items，不进 archive）
  archive: {
    "2026-12-14": [
  {
    "section": "AI",
    "emoji": "🤖",
    "title": "原生多模态：为什么「先转文字再理解」会丢信息？",
    "content": "外挂式多模态的做法是：先把图片/音频转成文字描述，再交给语言模型理解。问题在于转换那一步就有损——语气、表情、画面里的空间关系，都在「转述」时丢掉了。原生多模态从训练起就直接处理原始信号，所以能捕捉这些细节。对使用者的含义：判断一个模型「能不能看懂视频」，不要看它宣称支持，要看它在需要「听语气」「看画面细节」的任务上是否真的答对。",
    "takeaway": "关键不是「支不支持」，是「有没有先转一道手」。"
  },
  {
    "section": "金融",
    "emoji": "💰",
    "title": "点阵图：为什么它是预期而不是承诺？",
    "content": "点阵图是每位委员对未来的利率预测，汇总成散点。它反映的是「当下这群人的想法」，不是有约束力的承诺——2025 年 12 月的点阵图显示 2026 年要降息，实际却加了两次。所以正确用法是：把它当作「政策制定者的倾向」来看，而不是「明年的路线图」。看中位数、看分布有没有分裂，比看某一个点更有意义。",
    "takeaway": "点阵图是倾向，不是路线图。"
  },
  {
    "section": "数据",
    "emoji": "📊",
    "title": "存活偏差：为什么「关掉的店」必须算进分母？",
    "content": "做门店分析时，如果只取「还在营业的门店」，得出的结论会系统性偏乐观——因为亏损关店的样本被剔除了。正确的分母应该是「期间内所有开过的店」，包括已关闭的。同理适用于用户流失、商品下架、渠道停投。检验方法：问一句「消失的那部分在哪」，如果答不出来，这个结论就有偏差。",
    "takeaway": "先问「消失的那部分在哪」，再信结论。"
  },
  {
    "section": "求职",
    "emoji": "💼",
    "title": "职级对标：为什么谈薪前要先对齐职级？",
    "content": "同样叫「运营经理」，在 A 公司可能带 3 人、管一条业务线，在 B 公司可能只是执行岗。薪酬差距的外在表现是数字，内在原因是职级。所以谈判顺序应该是：先确认对方给你定的是哪一级、这一级的职责范围与汇报关系，再谈钱。职级定错，后面三年的涨幅都会被压在同一档里。",
    "takeaway": "先定级，再谈钱。"
  },
  {
    "section": "健身",
    "emoji": "💪",
    "title": "离心收缩：为什么「下放」比「推起」更重要？",
    "content": "肌肉在离心阶段（被拉长时）能承受比向心阶段更大的张力，所以增肌与力量的主要刺激来自离心。多数人举铁的错误是「推上去很用力、放下来自由落体」，等于丢掉最有效的一半。改法很简单：把下放控制在 2-3 秒，重量可以不变，刺激会明显不同。",
    "takeaway": "下放 2-3 秒，比多加 5kg 更有效。"
  },
  {
    "section": "法律",
    "emoji": "📝",
    "title": "社保基数：为什么「按最低基数缴」等于隐性降薪？",
    "content": "社保与公积金的缴费基数决定了你未来能拿多少：养老账户的积累、公积金贷款额度、医疗与生育报销，都按基数算。按最低基数缴，当期到手工资会多一点，但长期权益明显缩水。入职时应该确认三件事：缴费基数是多少、公积金比例是多少、是否足额缴纳，最好写进 offer。",
    "takeaway": "基数决定未来，不只看当期到手。"
  },
  {
    "section": "医学",
    "emoji": "⏳",
    "title": "生物钟：为什么冬天「多睡」不如「多晒」？",
    "content": "生物钟的核心输入是光照时点，不是睡眠时长。冬天日照短、出门少，早晨的光照不足，褪黑素退得慢，所以会出现「睡够了还是困」。有效做法是早上出门晒 15 分钟（阴天也有效，室外照度远高于室内），而不是延长睡眠。",
    "takeaway": "调生物钟靠光，不靠时长。"
  },
  {
    "section": "心理",
    "emoji": "🧠",
    "title": "决策疲劳：为什么重要谈判要排在上午？",
    "content": "连续决策会消耗判断资源，之后的选择会倾向于「默认项」或「随便一个」。这就是为什么下午的会议更容易通过第一个方案。对策是把高价值决策前置：面试、谈薪、签约尽量约上午；日常琐碎选择（穿什么、吃什么）提前定好，别让它们占用当天的决策预算。",
    "takeaway": "把好状态留给重要决定。"
  },
  {
    "section": "商业",
    "emoji": "📉",
    "title": "价格歧视：为什么优惠券不是慈善？",
    "content": "同一商品对不同人收不同价格，本质是把「愿意付高价的人」和「只愿意付低价的人」分开，从而吃满两头的钱。优惠券的门槛（凑单、限时、会员）就是在筛选后者。对个人消费的含义：省钱靠「时机」和「身份」（会员日、预售、学生认证），而不是靠砍价技巧。",
    "takeaway": "省钱靠时机和身份，不靠砍价。"
  },
  {
    "section": "学习",
    "emoji": "🪜",
    "title": "刻意练习：为什么「练一万小时」是错的？",
    "content": "刻意练习的三个必要条件是：明确的目标、即时反馈、走出舒适区。只满足「时长」而不满足这三条，练再多也只是把已经会的东西做熟。所以有效的练习应该长这样：找出最弱的 3 类问题 → 每类做 5 道 → 立刻对答案 → 记录错因 → 明天只练错的。",
    "takeaway": "没有反馈的重复，只是熟练不是变强。"
  }
  ],
    "2026-11-28": [

    {
      "section": "AI",
      "emoji": "🤖",
      "title": "规模法则：为什么「堆算力」不是无限有效？",
      "content": "规模法则说：模型能力随参数、数据、算力增加按幂律提升。它解释了为什么这几年模型进步这么快，但也预示了边际递减——幂律意味着每提升一点，需要的投入越来越大。更关键的是「数据墙」：高质量语料是有限的，参数可以扩，数据扩不出来。所以当有人用「再扩 10 倍」来论证能力必然翻倍时，先问一句数据够不够。",
      "takeaway": "算力能买，数据买不到——这是规模法则真正的天花板。"
    },
    {
      "section": "金融",
      "emoji": "💰",
      "title": "平准基金：为什么「国家队入场」不等于底部？",
      "content": "平准基金的机制是在市场失序时提供买盘，目标是「防止踩踏」而不是「托出牛市」。所以它的存在改变的是下跌的尾部风险，不是上涨的斜率。历史上「国家队」表态后市场仍可能继续下探，因为真正的底部由盈利预期与资金结构决定。正确用法是把它当作「下行保护」，而不是「上行催化」。",
      "takeaway": "平准基金降低下跌风险，不提供上涨动力。"
    },
    {
      "section": "数据",
      "emoji": "📊",
      "title": "数据血缘：为什么「这个数从哪来」是必答题？",
      "content": "数据血缘记录一条指标从原始表到最终报表的全链路加工。它的价值在「对不上时五分鐘定位」：两个报表差 30%，有血缘就能逐层比对，发现差异发生在「退款剔除」那一层，而不是从头猜。做经营分析的第一个基本功不是会写 SQL，而是能画出自己核心指标的加工链路——画不出来，说明你对这个数不真正掌握。",
      "takeaway": "画不出指标的加工链路，就等于不掌握这个指标。"
    },
    {
      "section": "求职",
      "emoji": "💼",
      "title": "组织扁平化：为什么「管理岗变少」影响你的路径？",
      "content": "扁平化压缩的是中间层，不是管理本身。结果是一线负责人要直接带更多人、承担更多业务判断，而「纯上传下达」的岗位被合并掉。对求职的含义很具体：以「协调 / 汇报」为主要价值的岗位在减少，以「能直接产出判断」为主要价值的岗位在增加。所以简历上应突出你亲自做过的判断，而不是你协调过多少方。",
      "takeaway": "突出「我判断了什么」，不要突出「我协调了谁」。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "训练量：为什么「练得更多」不等于「长得更多」？",
      "content": "训练量 = 重量 × 次数 × 组数。它是刺激的量化，但恢复能力是有限的。常见错误是为了「练够」而堆次数：重量没涨、次数翻倍，训练量看着上去了，实际是在做低效容量，恢复被吃掉而刺激不足。正确做法是优先加重量（低次数高强度），再用组数微调总量。",
      "takeaway": "先加重量，再用组数微调——不要用次数堆量。"
    },
    {
      "section": "法律",
      "emoji": "📝",
      "title": "试用期解除：公司能不能「随时让你走」？",
      "content": "不能。试用期内解除劳动合同，公司仍需证明「不符合录用条件」，而且这个录用条件必须在入职时明确告知过（通常写在 offer 或岗位说明书里）。实操含义有三条：① 入职时把录用条件、考核标准留一份书面记录 ② 若被以「不符合条件」辞退，要求对方举证 ③ 试用期长度本身有法定上限，与合同期限挂钩。",
      "takeaway": "试用期不是无理由辞退，公司要举证「不符合录用条件」。"
    },
    {
      "section": "心理",
      "emoji": "🧠",
      "title": "锚定效应：为什么第一个报价决定整场谈判？",
      "content": "人会被最先出现的数字带偏，后续判断围绕它调整而不是重新计算。所以谈判中「谁先出价」很关键：先出价的人设定锚点，后出价的人在自己锚点基础上让步，看起来像在争取，实际一直在对方区间里。破解方法只有一个：进入谈判前自己算出合理区间，并且不因为对方先报而重算。",
      "takeaway": "先自己算好区间，再进谈判——不让对方先设锚。"
    },
    {
      "section": "商业",
      "emoji": "📉",
      "title": "补贴依赖：为什么「补贴来的用户」不算真用户？",
      "content": "补贴期的高复购会掩盖真实需求。判断方法很直接：看补贴退坡后的次月留存。如果从 40% 掉到 12%，说明之前买的是「一次交易」而不是「一个用户」。这个指标比「新增用户数」「补贴期 ROI」都硬，因为它无法被补贴美化——补贴一停，真相立刻出现。",
      "takeaway": "看补贴退坡后的次月留存，那才是真实需求。"
    },
    {
      "section": "生活",
      "emoji": "🏠",
      "title": "加湿还是除湿：为什么同一个指标要反向操作？",
      "content": "「冬天要加湿」是北方供暖环境的经验，在南方湿冷加降雨时恰好相反：室外湿度高、关窗保温后室内冲到 70% 以上，这时加湿只会让玻璃结露、衣物不干、霉菌活跃。而连续晴天时室内湿度又会掉到 40% 以下，需要加湿。所以判断依据不是季节，是<b>当前天气类型</b>加两个直观信号：玻璃结露 / 静电。",
      "takeaway": "看天气类型定方向，不看季节。"
    },
    {
      "section": "影视",
      "emoji": "🎬",
      "title": "贺岁档 vs 颁奖季：两种档期的选片标准为什么相反？",
      "content": "颁奖季看作者表达（节奏慢、主题重是加分），贺岁档看类型纯粹度（悬疑要够紧、喜剧要够密）。同一种「慢」在两个档期评价完全相反。所以选片前先确认档期属性：混血片（既想文艺又想商业）在贺岁档最容易崩，因为它两边都不满足。另一点是窗口期——贺岁档超 50 部挤五周，有效放映期只有 7-10 天，想看的要趁早。",
      "takeaway": "先判档期，再判片子；混血片在贺岁档最容易崩。"
    }
  
    ],
    "2026-11-19": [

    {
      "section": "AI",
      "emoji": "🤖",
      "title": "评测基准：为什么「跑分第一」不等于「好用」？",
      "content": "基准测试是一套公开固定的题目，用来横向比较模型。它解决的问题是「同一把尺子」，但尺子只量它自己那套题。模型在你的任务上好不好用，取决于你的输入长度、领域术语、格式要求——这些基准里都没有。所以正确用法是：用基准缩小候选范围（从 20 个缩到 3 个），再在自己的 20 条真实用例上测。搞反顺序，就会挑到一个「考得好但干不了活」的模型。",
      "takeaway": "基准用来筛人，自己的用例用来定人。"
    },
    {
      "section": "金融",
      "emoji": "💰",
      "title": "期限利差：为什么长短债利率倒挂是信号？",
      "content": "期限利差是长期国债收益率减短期国债收益率。正常情况下长债利率更高（锁钱更久要有补偿），所以利差为正。当它收窄甚至转负（倒挂），意思是市场认为未来利率会明显下行——通常对应降息预期或衰退预期。所以看债不能只看「收益率高低」，要看曲线形状：短端由政策决定，长端由预期决定，两者的差才是信息。",
      "takeaway": "收益率水平告诉你现在，期限利差告诉你预期。"
    },
    {
      "section": "数据",
      "emoji": "📊",
      "title": "归因窗口：为什么「7 天」和「1 天」能差 3 倍？",
      "content": "归因窗口决定「点击后多久内的转化算这个渠道的功劳」。窗口长（7 天），先触达的渠道（信息流、品牌）能分到更多；窗口短（1 天），只有临门一脚的渠道（搜索、社群）能拿到。同一批投放，两个窗口下的渠道排名可以直接反转。所以「哪个渠道 ROI 高」这个问题，不先问窗口多长，答案没有意义。",
      "takeaway": "改归因窗口等于改预算结论。先问窗口，再问渠道。"
    },
    {
      "section": "求职",
      "emoji": "💼",
      "title": "岗位画像：为什么该反推 JD 里的隐性要求？",
      "content": "JD 里写的是显性要求（学历、年限、技能），但筛人的往往是隐性要求：这个岗是「补缺口」还是「开新线」、汇报给谁、团队现在最痛的是什么。这些信息藏在措辞里——写「从 0 到 1」通常是新线、要能自己找方向；写「支撑业务方」通常是补缺口、要能接需求。反推对了，简历的着力点才准。",
      "takeaway": "JD 的显性要求决定你能不能投，隐性要求决定你该怎么写。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "肌浆肥大 vs 肌纤维肥大：围度涨了力量没涨是怎么回事？",
      "content": "肌肉变大有两种路径：肌浆肥大是细胞内液体与糖原增加，围度涨得快但力量增幅小；肌纤维肥大是收缩蛋白增加，力量与密度提升更明显。高次数、短休息、追求泵感的训练偏前者；低次数、大重量、长休息偏后者。所以「围度涨了力量没涨」不是练错了，是训练参数指向了另一个目标。",
      "takeaway": "先定目标再定参数：要围度还是力量，练法不同。"
    },
    {
      "section": "法律",
      "emoji": "📝",
      "title": "劳务派遣：同工同酬的边界在哪？",
      "content": "劳务派遣是「劳动合同跟派遣公司签、实际在用工单位干活」，劳动关系与用工关系分离。法律要求同工同酬，但实践中福利、晋升通道、社保基数常按两套标准执行。对求职者的实际意义是三条：和谁签合同、社保由谁缴、转正通道有没有写清。这三条不问清，入职后很难改。",
      "takeaway": "签之前问三件事：合同主体、社保主体、转正条件。"
    },
    {
      "section": "心理",
      "emoji": "🧠",
      "title": "沉没成本：为什么「已经投入这么多」不是继续的理由？",
      "content": "沉没成本是已经付出且收不回的成本。理性决策只看未来增量，但人会因为「不想承认白费」而继续投入，越陷越深。破解方法很具体：不问「我已经投入了多少」，改问「如果今天从零开始，我还会选它吗」。这一问能把已经花掉的部分从决策里剔除。",
      "takeaway": "问「从零开始还选吗」，不问「已经投了多少」。"
    },
    {
      "section": "商业",
      "emoji": "📉",
      "title": "净收入留存率：为什么它比新增用户更能说明产品力？",
      "content": "NDR = 同一批老客户今年的付费 / 去年付费，不含新客。高于 100% 说明老客户在自然增购（加席位、升档、买模块）；低于 100% 说明必须靠不断拉新来填补流失，增长质量差。它比「新增用户数」难造假，因为拉新可以买，老客增购买不到。所以看 SaaS 或订阅业务，先看 NDR 再看增速。",
      "takeaway": "新增可以买，老客增购买不到——所以 NDR 更硬。"
    },
    {
      "section": "生活",
      "emoji": "🏠",
      "title": "除湿：为什么南方湿冷天该开除湿而不是加湿？",
      "content": "「冬天要加湿」这条在北方供暖环境下成立，在南方湿冷加降雨的天气里恰好相反：室外湿度高、关窗保温后室内湿度会冲到 70% 以上。这时加湿只会让玻璃结露、衣物晾不干、螨虫和霉菌活跃。判断信号不用买仪器：玻璃内侧结露、衣服一天不干，就是该除湿或短时通风了。",
      "takeaway": "加湿还是除湿，看天气类型，不看季节。"
    },
    {
      "section": "影视",
      "emoji": "🎬",
      "title": "评分与体验的裂口：为什么 M 站 99 分仍有争议？",
      "content": "媒体评分衡量的是设计层面（画面、叙事、内容量），玩家争议常常来自技术层面（帧数、加载、优化）。两者不一致时，通常说明「设计成立、优化没跟上」——这类问题会出补丁，所以正确的等待策略是等补丁而不是等口碑。更普遍的一条：看到高分与差评同时出现，先分清分歧在<b>设计</b>还是在<b>执行</b>。",
      "takeaway": "分歧在设计上，是口味问题；在执行上，可以等修复。"
    }
  
    ],
    "2026-11-16": [

    {
      "section": "AI",
      "emoji": "🤖",
      "title": "评测集：为什么「改好了」这句话无法验证？",
      "content": "提示词迭代最常见的困境是：改完之后感觉更好了，但说不清是不是真的好。原因是缺少固定用例——每次都用新输入测试，你测的其实是运气。做法很具体：给最常用的任务准备 20 条固定输入（含 5 条「不该出现什么」的反向用例），每次改完跑一遍，只记通过数和没通过的那几条。有了这个数，「改好了」才是一句可以被检验的话。",
      "takeaway": "没有评测集的团队，提示词迭代全靠印象；有了评测集，才谈得上版本比较。"
    },
    {
      "section": "金融",
      "emoji": "💰",
      "title": "久期：为什么利率一动债基就跌？",
      "content": "债券价格与利率反向变动，敏感度由久期衡量。久期 5 年，利率上行 1%，价格约跌 5%。所以「债基稳不稳」的正确问法是「久期多长」：短债基金久期常在 1 年内，波动小；长债基金久期可达 5-7 年，利率上行时跌幅不亚于一次小股灾。看债基先看久期，比看历史年化有用。",
      "takeaway": "「低风险」说的是违约风险，不是利率风险。久期决定了后者有多大。"
    },
    {
      "section": "数据",
      "emoji": "📊",
      "title": "同期群：为什么总体留存会骗人？",
      "content": "把所有用户混在一起算留存，结果会被构成变化污染：老用户占比升高时，总体留参会自己变好，而产品质量一点没变。正确做法是按【首次出现时间】分组，跟踪同一批人的后续行为——这就是同期群。它回答的是「每一批新人的质量有没有变化」，而不是「今天的总体数字好不好看」。",
      "takeaway": "总体指标看趋势，同期群才看质量。两者混用会得出相反结论。"
    },
    {
      "section": "求职",
      "emoji": "💼",
      "title": "转化率：为什么该统计转化率而不是投递量？",
      "content": "投递量只能证明你花了时间，不能证明材料有效。真正有信息量的是投递到面试的转化率：低于 10% 说明简历或定位有问题，继续投只是把同一个错误重复更多次；高于 20% 才该扩大投递量。所以秋招收尾期该做的是统计三个数——投递数、面试数、转化率，然后决定改简历还是加量。",
      "takeaway": "投递量是努力指标，转化率是效果指标。收尾期只该优化后者。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "渐进超负荷：加重量之前要先保证什么？",
      "content": "渐进超负荷是在动作标准不变的前提下，逐步增加刺激（重量、组数或次数）。关键前提是【动作标准不变】——靠借力、靠缩短行程加上去的重量不是超负荷，是把受伤风险加了上来。判断方法是：如果新重量下动作变形，那这次不算超负荷，只算一次失败的尝试。",
      "takeaway": "有效的加重是「同样的动作做更多」，不是「更多的重量做更少的动作」。"
    },
    {
      "section": "法律",
      "emoji": "📝",
      "title": "竞业限制：签之前该看哪三件事？",
      "content": "竞业限制要有效，必须同时满足三点：① 用人单位按月支付补偿（不付补偿通常条款不生效）② 期限一般不超过 2 年 ③ 限于高管、高级技术人员与其他负有保密义务的人员。签之前看清的是【范围与补偿】，而不是违约金数字——范围写得太宽（如「所有互联网公司」）等于限制了你整个行业的再就业。",
      "takeaway": "看补偿与范围，比看违约金有用。没有补偿的竞业限制，通常约束不了你。"
    },
    {
      "section": "心理",
      "emoji": "🧠",
      "title": "依恋倾向：怎么用才不会变成贴标签？",
      "content": "依恋倾向描述的是「在关系里感到不安全时的自动反应」，它有三个边界：是倾向不是类型、不是诊断、会随关系与自我觉察改变。判断用法对不对，只需问一句：它让你更了解自己、更能行动，还是更会评价别人？前者是有用的工具，后者只是给偏见穿上了术语。",
      "takeaway": "说「我在不安时容易反复确认」是觉察；说「他是回避型所以没救」是贴标签。"
    },
    {
      "section": "商业",
      "emoji": "📉",
      "title": "单位经济：为什么 LTV/CAC 必须说清口径？",
      "content": "同一组业务数据，比值可以从 4.0 到 0.9——差别全在口径。LTV 有收入、毛利、贡献三种算法；CAC 若只算媒体费，会漏掉人力与工具分摊，系统性低估 20-40%。判断获客值不值，至少要用毛利 LTV 除以完整 CAC。另一个必看的数是回收期：比值健康但回收期 20 个月，现金流一样撑不住。",
      "takeaway": "报 LTV/CAC 不报口径，等于没说。先问「毛利还是收入」，再谈比值。"
    },
    {
      "section": "生活",
      "emoji": "🏠",
      "title": "冬季补水：为什么口渴感不可靠？",
      "content": "气温下降后口渴感明显减弱，但出汗量与呼吸失水并没有同比例下降——结果是隐性轻度脱水，表现为注意力下降、头痛、便秘，而你不觉得渴。可操作的做法是不按口渴喝，按次数喝：起床后一杯、每餐前一杯、训练前后各一杯，用次数代替感觉。",
      "takeaway": "口渴是滞后信号，等它出现时已经缺了一段时间。"
    },
    {
      "section": "影视",
      "emoji": "🎬",
      "title": "口碑分化：怎么从分歧方向判断片子类型？",
      "content": "看到一部片子口碑两极，先判断分歧在哪：如果集中在节奏上（太慢、太长、闷），说明这是作者片，属正常——它的目标不是即时爽感；如果集中在逻辑与人物动机上（说不通、人物行为不合理），说明是剧本问题，与是不是作者片无关。这个区分能让你避免把「剧本差」误当成「我看不懂艺术片」。",
      "takeaway": "分歧在节奏上可以接受，在逻辑上就别买票。"
    }
  
    ],
    "2026-11-06": [

    {
      "section": "AI",
      "emoji": "🤖",
      "title": "静默失败：为什么「流程跑成功了」不等于结果对？",
      "content": "AI 流程最危险的失败不是崩溃，而是格式正确但内容错误且不报错。崩溃你能发现，静默失败会被当成正确答案直接使用。对应的工程做法是两条：强制输出证据（每条结论要能指回原文）、必须能说不知道（找不到依据就明说）。做不到这两点的流程，不该接入任何决策链。",
      "takeaway": "评价一个 AI 流程，先问「它出错时我会不会发现」。答不出来说明这个流程还不该用。"
    },
    {
      "section": "金融",
      "emoji": "💰",
      "title": "实际利率：为什么「2% 的理财」可能是亏的？",
      "content": "判断一笔钱赚没赚，看的不是名义利率而是实际利率 = 名义利率 − 通胀率。通胀 3% 时，活期 0.25% 的实际利率是 −2.75%，2% 的理财是 −1%。账上钱变多了，能买的东西却变少了。换成金额更直观：10 万 × (−1%) = 亏 1,000 元购买力。",
      "takeaway": "看到任何收益率，先减掉通胀再判断。不减就是拿名义当实际。"
    },
    {
      "section": "数据",
      "emoji": "📊",
      "title": "辛普森悖论：分群都优、合并却劣，该信哪个？",
      "content": "当分群与总体结论方向相反时，通常不是数据错，而是【构成变化】在起作用——某个群体在总体里占比变了，把总体的加权结果拉向另一边。正确做法不是选一个信，而是把权重摊开：每一组的人数、转化率、占比都列出来，看清是【组内差异】还是【结构差异】。",
      "takeaway": "看到分群与总体矛盾，先查权重构成，别急着怀疑数据。"
    },
    {
      "section": "求职",
      "emoji": "💼",
      "title": "口径对齐：为什么两个报表能差 30%？",
      "content": "经营分析面试的高频题：运营报 GMV 1200 万、财务报收入 950 万，问你怎么处理。合格回答的顺序是——先确认差额总量，再列【可能的差异来源清单】（时间口径 / 退款 / 折扣补贴 / 运费代收），逐项量化，加总看能不能解释掉。能解释 90% 以上才算定位成功；差的那部分恰恰是风险。",
      "takeaway": "面试里能按这个顺序讲，比说【最后查出来是退款】有说服力得多。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "冬季训练的变量是热身时长，不是重量",
      "content": "气温下降后肌肉粘滞性增加，同样强度的动作需要更长时间进入状态。经验口径：热身从 8 分钟延长到 12 分钟，第一个正式组降 10% 重量做过渡组。另一个被忽略的变量是补水——冬季口渴感减弱，但出汗量并未显著下降。",
      "takeaway": "入冬先把热身和过渡组加上，再谈要不要冲重量。"
    },
    {
      "section": "法律",
      "emoji": "📝",
      "title": "定金与订金：一个字决定几千元能不能退",
      "content": "定金有担保效力：给付方违约不得要求返还，收受方违约要双倍返还。订金只是预付款，通常可以要求返还。签任何预付款合同（租房、买车、装修）前，只看这两个字，比通读其他条款更划算。",
      "takeaway": "签合同先搜【定金】两个字。有它就当钱已经花掉了。"
    },
    {
      "section": "心理",
      "emoji": "🧠",
      "title": "确认偏误：为什么看了很多资料反而更确信错的？",
      "content": "人倾向于寻找并相信支持自己观点的信息，忽略相反证据。这导致一个反直觉结果：信息越多，判断可能越偏，因为你只吸收了同侧的那部分。破解方法很具体——每形成一个判断，必须写下【最强的反对论证】。写不出来，说明还没真正理解，只是找到了同盟。",
      "takeaway": "判断的质量不看支持证据有多少，看你能不能说出反方最强的那一句。"
    },
    {
      "section": "商业",
      "emoji": "📉",
      "title": "边际收益递减：为什么 ROI 最高的渠道不该拿走全部预算？",
      "content": "某渠道 ROI 最高，往往是因为它只吃到了最优质的那批用户。预算翻倍后，新增的那部分用户质量下降，边际 ROI 会明显下滑。所以预算分配看的是【边际】而不是【平均】——最后一个单位的投入能带来多少回报，才决定该不该继续加。",
      "takeaway": "问【再加 10 万会怎样】，而不是【过去 10 万回报多少】。"
    },
    {
      "section": "生活",
      "emoji": "🏠",
      "title": "入冬先管湿度：40-60% 这个区间为什么重要",
      "content": "北方供暖后室内湿度常低于 30%，导致咽喉不适、皮肤干、静电；南方湿冷时湿度高于 70%，容易滋生霉菌。目标区间 40-60%。人对湿度的感知很不准，必须用温湿度计，不能凭体感。",
      "takeaway": "花几十元买个温湿度计，比反复调整空调温度有效。"
    },
    {
      "section": "影视",
      "emoji": "🎬",
      "title": "用「值不值得进影院」筛片，而不是「好不好看」",
      "content": "颁奖季的片子特点是作者表达强、节奏偏慢，用【好不好看】评价容易误判。换成【值不值得在影院看】：只有三类值得——视听设计是核心卖点、有剧透风险、需要大银幕沉浸。这个标准能砍掉大部分观影支出，也不会错过真正该在大银幕看的东西。",
      "takeaway": "把标准换成【必须在大银幕】，选择立刻变清晰。"
    }

    ],
    "2026-10-26": [
    {
      "section": "AI",
      "emoji": "🤖",
      "title": "能力边界：为什么「说清我不知道」比答得好更重要？",
      "content": "REA 这类工具在设计上有一个共同点：要求输出必须含【证据】与【未知项】。这不是保守，而是让使用者能判断哪部分可以信。反过来说，一个从不说「我不确定」的系统，你无法区分它的准确回答和编造的答案，于是整体可信度下降。",
      "takeaway": "评价 AI 产品时先看它敢不敢说不知道。不敢说的，其他指标都要打折看。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "幂等：为什么「重复点击不会出两次错」是一种能力？",
      "content": "幂等指同一个操作执行一次和执行多次，结果相同。赞一次和赞三次都只算一赞；提交一次和提交三次都只生成一条记录。实现方式通常是给每次操作一个唯一标识，服务端记住已处理过的标识。反例是「点两次提交生成两个订单」——这在支付场景是灾难。",
      "takeaway": "凡是「可能被重复触发」的动作，都要先问它幂等吗。没有幂等的地方就是事故点。"
    },
    {
      "section": "运营",
      "emoji": "🎯",
      "title": "反馈率：为什么它能分开「材料问题」和「面试问题」？",
      "content": "反馈率 =（约面 + 明确拒绝）÷ 已投递。它的价值在于：低于 10% 说明简历或方向有问题（连门都进不去），而反馈率正常但面试通过率低，说明问题在面试环节。两个问题需要的动作完全不同——改材料 vs 练面试。不统计反馈率，就只能在两者之间瞎猜。",
      "takeaway": "先算反馈率再决定改什么。没有这个数，所有「帮我看看简历」都是盲改。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "渐进超负荷：为什么「一直做同样重量」不会继续长？",
      "content": "肌肉增长依赖超过当前适应水平的刺激。如果一直用同样的重量、同样的次数，身体适应后就不再变化。渐进超负荷不是每次都加重量，可以是加次数、加组数、缩短组间休息、或提高动作质量。对偏瘦体型，最安全的加量方式是「先把次数做满，再考虑负重」。",
      "takeaway": "每周至少有一个变量比上周高（重量/次数/组数）。一个都没变，这周就只是维持。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "量价背离：为什么「价格不动但成交量萎缩」是信号？",
      "content": "成交量代表分歧与参与度。价格上涨但成交量持续萎缩，说明追高的资金在减少；价格不动但成交量明显萎缩，说明愿意在这个价位交易的人变少了。后者常见于业主不愿降价、买家不愿接盘的对峙期——通常会先出现撤牌或议价空间扩大，价格随后才动。",
      "takeaway": "判断价格会往哪走，先看量。量先变，价后变，这个顺序很少反。"
    },
    {
      "section": "求职",
      "emoji": "🎯",
      "title": "基线测评：为什么「感觉进步了」不能当证据？",
      "content": "基线测评是先做一次难度固定的测试，记录当时的水平；过一段时间用同难度但没见过的题再测一次。两次的差值才是真实进步。没有基线，「感觉进步了」可能只是因为题目变简单了、或你熟悉了题型。技能训练里最容易被自评骗过。",
      "takeaway": "开始练之前先测一次。没有基线的进步，都是自我感觉。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "沉没成本：为什么「已经投入这么多」不该影响下一步？",
      "content": "沉没成本是已经付出且无法收回的投入（时间、钱、精力）。理性决策只看【未来】的收益与成本，不看过去投入多少。但人对沉没成本异常敏感：看了一半的烂片舍不得关、学了两个月不想放弃的方向硬撑。判断标准是：如果今天从零开始，我还会选它吗？",
      "takeaway": "问「如果今天重新选，我还会选它吗」。答案是不会的时候，之前的投入就是应该止损的。"
    },
    {
      "section": "学习",
      "emoji": "📚",
      "title": "闭卷复述：为什么「读的时候懂了」不等于学会？",
      "content": "读的时候大脑在做【识别】——看到文字觉得熟悉，就以为懂了。真正掌握需要【提取】——在不看材料的情况下自己说出来。识别很容易，提取很难，两者的差距就是真实掌握程度。判断方法：合上材料，用自己的话讲 90 秒；讲不出来的部分就是没学会的部分。",
      "takeaway": "学完立刻闭卷复述。讲得卡住的地方，才是真正需要再看的地方。"
    },
    {
      "section": "生活",
      "emoji": "🌡️",
      "title": "洋葱式穿衣：为什么「穿一件厚的」反而更容易感冒？",
      "content": "温差大的季节，穿一件厚衣服的问题在于中午脱不掉：热了出不了汗，出汗后遇到降温或空调，反而更容易受凉。洋葱式是多层薄衣可随时增减，核心是让身体始终处在不出汗也不发冷的状态。判断标准是「能不能在 10 秒内调整一层的厚薄」。",
      "takeaway": "温差超过 6C 的日子，穿多层可脱的，别穿一件厚的。感冒多半来自出汗后受凉。"
    },
    {
      "section": "产品",
      "emoji": "🧭",
      "title": "反逃避设计：为什么「让人看到自己在逃避什么」是一种产品能力？",
      "content": "舒适的工具会被用来替代痛苦但重要的事。比如把训练做得很好玩，用户可能每天训练却不投简历——训练成了焦虑的出口。反逃避设计是主动把「真实进展」摆在显眼位置，让工具无法帮助用户自我安慰。做法通常是把两类指标并排显示，而不是只展示好看的那个。",
      "takeaway": "如果一个工具让你感觉良好但没推进真实目标，它可能在帮你逃避。看它敢不敢显示难看的数。"
    }
  ],
    "2026-10-25": [
        {
            "section": "AI",
            "emoji": "🤖",
            "title": "模型分工：为什么「全程用最强模型」是浪费？",
            "content": "同一个任务链里，不同环节对能力的要求差别很大。比如做一份方案：起草需要发散，评审需要挑错，执行需要精确。如果全程用同一个模型，等于用最强的模型做最机械的活——成本高但质量提升有限。实际做法是按环节分配：强模型做判断类环节，快模型做批量改写类环节。",
            "takeaway": "先问「这一步需要多强的判断力」，再决定用哪个模型。分工比选型更省钱。"
        },
        {
            "section": "技术",
            "emoji": "🔧",
            "title": "执行隔离：为什么「用户代码直接跑」是隐患？",
            "content": "判题系统让用户写 SQL 或 Python，如果在同一个数据库/进程里直接执行，会有两个问题：① 一句误删就污染后续所有判题（因为参考数据被改了）② 一个死循环就卡住整个页面。正确做法是只读快照 + 独立线程 + 超时。",
            "takeaway": "任何「执行外部输入」的功能，都要先问三件事：能改数据吗？会阻塞吗？超时怎么办？"
        },
        {
            "section": "运营",
            "emoji": "📊",
            "title": "分母口径：为什么很多指标「永远好看」？",
            "content": "「掌握度 100%」听起来很好，但如果分母是「已通过的题数」，那它必然 100%——只统计做对的题，当然全对。这类指标的问题不在分子，在分母。判断一个比率是否可信，第一步是问：分母包含谁、排除了谁。",
            "takeaway": "看到任何比例，先找分母。分母被精心挑选过的指标，通常是在自我表扬。"
        },
        {
            "section": "健身",
            "emoji": "💪",
            "title": "力竭距离：为什么「做了 60 个」不等于练到了？",
            "content": "增肌的有效刺激来自接近力竭时的机械张力。如果你一组能做 60 个，说明负荷只有极限的 40% 左右——前 50 次对增肌几乎没有意义。经验值是每组 8-15 次、结束时只剩 1-2 次的余力（RIR 1-2）。判断方法：一组做完如果你还能轻松再做 5 个以上，就是负荷太轻。",
            "takeaway": "衡量标准不是「做完没」，是「离力竭多近」。余力 3 次以上就等于热身。"
        },
        {
            "section": "财经",
            "emoji": "📈",
            "title": "业绩预告修正：为什么三季报截止前容易出现意外？",
            "content": "三季报必须在 10 月底前披露完。越接近截止，越容易出现业绩预告修正——尤其是那些此前给过乐观指引的公司。看到下修，要分两步判断：是行业整体需求走弱，还是这家公司自己的问题。前者影响整个板块，后者只影响它自己。",
            "takeaway": "截止日前的坏消息密度更高，不是概率变大了，是拖到最后才说的都挤在这几天。"
        },
        {
            "section": "求职",
            "emoji": "🎓",
            "title": "初筛通过率：怎么把「简历问题」和「面试问题」分开？",
            "content": "投递有两个关卡：① HR 初筛（看简历）② 面试（看表达）。如果初筛通过率低（<10%），说明问题在简历，继续投只是重复同一个错误；如果初筛过了但面试通过率低，问题在表达，该练案例而不是改简历。两个数字要分开算，混在一起就找不到病灶。",
            "takeaway": "先算清是哪个环节漏人，再决定改什么。多数人把两个问题混成一个「我不行」。"
        },
        {
            "section": "理财",
            "emoji": "💰",
            "title": "机会成本：为什么「什么都不做」也有代价？",
            "content": "把钱全放活期，看起来没有任何风险，但它放弃了本可以拿到的利息——这部分放弃的收益就是机会成本。理解这一点会改变一个判断：不是「不投资就没损失」，而是「不投资也在持续付出代价，只是账单看不见」。",
            "takeaway": "选择不做事，也是一种选择。它的成本不会出现在账单上，但真实存在。"
        },
        {
            "section": "学习",
            "emoji": "🧠",
            "title": "收尾效应：为什么月末最后几天不该开新坑？",
            "content": "临近截止时，人的注意力会自发转向「能完成」的事，而不是「该做」的事。这是心理规律，不是意志力问题。所以聪明的做法是顺应它：把月末两周定义为收尾期，目标只有「把已开的活收掉」；把新主题留到下月初。逆着它安排冲刺计划，通常会烂尾。",
            "takeaway": "不要和截止前的心理规律对抗，用它来安排任务类型。"
        },
        {
            "section": "生活",
            "emoji": "🍂",
            "title": "光照锚定：为什么秋冬天要「早上出门晒 10 分钟」？",
            "content": "生物钟最有效的校准信号不是「几点睡」，而是「早晨有没有见到强光」。秋天日照缩短、天黑提前，如果整天待在室内，生物钟会逐渐后移——表现为晚上不困、早上起不来。起床后 30 分钟内到户外待 10 分钟，比任何补剂都直接。",
            "takeaway": "作息调不回来时，先看早晨有没有光，而不是纠结晚上几点睡。"
        },
        {
            "section": "产品",
            "emoji": "⚖️",
            "title": "方案评审：为什么纠错要放在动手前？",
            "content": "方案评审是在动手前请另一双眼睛挑漏洞，只问三个问题：哪里会漏？有没有更简单的做法？什么情况下这个方案会失败？它的价值在于：改文档的成本远低于改代码。很多返工不是因为执行不力，而是方案本身有洞，却在做完之后才发现。",
            "takeaway": "评审的性价比永远高于复盘。同一份判断，放前面叫设计，放后面叫教训。"
        }
    ],
    "2026-10-20": [
{
      "section": "AI",
      "emoji": "🤖",
      "title": "单任务成本：为什么「每 token 便宜」可能是陷阱？",
      "content": "厂商习惯按每百万 token 报价，但用户真正支付的是【做完一件事】的总费用。如果模型 A 单价便宜一半，却要多花 3 倍 token 才完成任务，实际更贵。10 月的模型更新里，Anthropic 和 Google 都开始直接给出【单任务成本】而不是单价。",
      "takeaway": "选型时算三样：完成任务需要的 token 数、单价、重试次数。只看单价会被误导。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "懒加载：为什么「都提前加载好」反而是错的？",
      "content": "懒加载指资源只在真正需要时才下载。判断标准很简单：这个资源在首屏渲染时用得到吗？用不到就该推迟。例如一个 371KB 的搜索索引，如果只在用户点搜索时才需要，那么让每个访客都下载它就是纯浪费。",
      "takeaway": "首屏加载的每一个字节都应该为【看到内容】服务。其余的都往后放。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "种子用户：为什么「先买量」几乎总是错的？",
      "content": "种子用户是产品早期那批愿意容忍缺陷、并给出真实反馈的人。他们的作用不是贡献数据，而是<b>验证方向</b>。买量只能放大已有结论——如果方向错了，放大只会更快烧完预算。",
      "takeaway": "先找 50 个目标用户手动服务到位，再考虑规模化。顺序反了就是花钱买教训。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "接近力竭：为什么「做满 60 个」不等于练得好？",
      "content": "肌肉增长的刺激来自【接近力竭时的机械张力】。如果一组能轻松做 60 个，说明负荷只有极限的 40% 左右，前 50 次对增肌几乎没有意义——那是耐力训练。增肌区间的经验值是每组 8-15 次，做到还能再做 1-2 个就停。",
      "takeaway": "衡量标准不是「做完了吗」，而是「做完时离极限有多近」。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "业绩兑现：为什么三季报是「故事」的考验期？",
      "content": "股价由【预期】推动，三季报则是【实数】。市场此前按某个增长预期给估值，业绩公布时如果达不到，估值就要修正；超预期则继续被追捧。这就是 10 月下旬市场容易出现明显分化的原因。",
      "takeaway": "看三季报要对比【是否兑现了之前的预期】，而不是只看绝对数字好看不好看。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "结构化面试：为什么它其实对公司有利？",
      "content": "结构化面试要求所有候选人回答同一套问题、按同一标准打分。表面上是标准化流程，实质是把【主观印象】降到最低。对候选人的含义是：临场发挥的空间变小了，准备的收益变大了。",
      "takeaway": "既然问题可预测，就把 STAR 案例准备到能脱口而出——这是投入产出比最高的一步。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "再平衡：为什么它能把纪律变成自动操作？",
      "content": "再平衡指定期把资产比例调回目标值：卖出涨多的、买入跌多的。它的价值不在提高收益，而在<b>强制逆人性操作</b>——牛市自动减仓、熊市自动加仓，不需要每次都靠意志力判断。",
      "takeaway": "设一个固定周期（如每半年）再平衡，比凭感觉择时更可持续。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "知识错觉：为什么「看懂了」和「会做」差那么远？",
      "content": "看懂是【识别】，会做是【提取】。看代码注释觉得都懂，是因为信息都在眼前；合上材料自己写，才需要真正调用记忆和推理。两者的难度差一个量级，这也是自学最大的陷阱。",
      "takeaway": "检验标准只有一个：合上材料，能不能独立复现或讲清楚。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "温差适应：为什么入秋第一周最容易感冒？",
      "content": "身体对昼夜温差变化的调节需要 1-2 周。适应期内不是「冷」让人感冒，而是<b>冷热反复</b>——中午出汗、傍晚受凉，免疫系统更容易被击穿。",
      "takeaway": "适应期穿衣要【可调】而不是【够厚】：多层可脱，比一件厚外套更能应对 6-8C 的温差。"
    },
    {
      "section": "产品",
      "emoji": "⚖️",
      "title": "功能蔓延：为什么「多加一个功能」通常是亏的？",
      "content": "每加一个功能，都会增加：界面复杂度、测试面积、文档维护、后续迭代的约束。收益是一次性的（这个功能有了），成本是长期的（永远要维护它）。这就是功能蔓延的隐形账。",
      "takeaway": "判断标准：这个功能服务核心场景吗？不服务的，加了就是长期负债。"
    }
    ],
"2026-10-18": [
{
      "section": "AI",
      "emoji": "🤖",
      "title": "幻觉：为什么模型会「一本正经地编」？",
      "content": "模型的工作方式是预测【下一个最可能的词】，而不是查证事实。所以当它遇到不熟悉的问题时，会沿着语言上最通顺的方向生成——结果就是看起来合理但完全虚构的内容（编出不存在的论文、作者、数据）。这不是它故意骗人，而是机制决定的。",
      "takeaway": "关键场景必须接检索或人工核验。判断方法：凡是【具体数字、人名、文献、日期】，都当成待核验信息，而不是事实。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "缓存：为什么它既是最快的优化也是最常见的事故源？",
      "content": "缓存把计算结果暂存起来，下次直接取用，能把重复计算从秒级降到毫秒级。但它引入了【一致性】问题：原始数据变了，缓存里还是旧的，用户就会看到过期结果。所以成熟的系统都要设计【失效策略】（定时过期、数据变更时主动清除）。",
      "takeaway": "加缓存前先回答：这个数据过期多久可以接受？答不上来就不要加——错误的缓存比没有缓存更糟。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "北极星指标：为什么全公司只能有一个？",
      "content": "北极星指标是能代表产品核心价值的单一指标。只有一个的原因不是简单，而是【避免目标冲突】：如果增长团队看 DAU、商业团队看收入，就会做出【为了短期收入伤害体验】的决策。统一的指标让所有优化方向一致。",
      "takeaway": "选北极星的标准：它涨了，是否真的说明用户获得了价值？如果答案是【不完全是】，这个指标就不合格。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "减载周：为什么「少练一周」反而能继续进步？",
      "content": "增肌是【训练破坏 + 恢复重建】的循环。连续 4-6 周高强度训练后，恢复能力会被逐渐透支，表现为重量加不上去、疲劳感加重。减载周主动把训练量降到 60-70%，让身体完成积压的恢复——之后往往能直接突破原来的平台。",
      "takeaway": "平台期先怀疑恢复不足，而不是训练不够。减载不是偷懒，是计划的一部分。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "三季报：为什么 10 月下旬市场会明显分化？",
      "content": "三季报是上市公司 7-9 月的经营成绩单，按规定需在 10 月底前披露完。之前股价靠的是【预期】，现在要交【实数】。业绩超预期的会被资金继续追捧，业绩不及预期但此前涨幅大的会面临估值修正——这就是 10 月下旬分化的来源。",
      "takeaway": "题材能推动短期价格，但只有业绩能支撑长期估值。看三季报要对比【是否兑现了之前的预期】，而不是只看绝对数字。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "反馈率：为什么它比『投了多少家』重要得多？",
      "content": "反馈率 = 获得回应（面试邀请或拒信）的投递数 ÷ 总投递数。它的价值在于【区分问题出在哪】：反馈率过低（<10%）说明简历没打动 HR，问题在材料；反馈率正常但面试通过率低，问题在面试表达。两种情况的解法完全不同。",
      "takeaway": "先统计再行动。投 50 家零回应不是【运气不好】，是材料需要改——继续投只是重复同一个错误。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "资产配置：为什么「比例」比「选哪只」更重要？",
      "content": "研究表明，长期收益差异的绝大部分来自资产类别之间的比例分配，而不是具体选了哪只基金。原因很简单：股票涨跌主要由市场决定，而现金/债券/股票的比例决定了你整体组合的波动幅度。",
      "takeaway": "先定比例（应急金多少、稳的多少、博的多少），再在每一类里选具体产品。顺序反了，容易在波动中被迫卖出。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "刻意练习：为什么「刷会的题」几乎不产生进步？",
      "content": "刻意练习有三个必要条件：针对明确弱项、有即时反馈、处在能力边缘（刚好做不出来）。而刷已经会的题只满足【重复】，带来的是熟练感——大脑没有被迫建立新的连接，能力边界不会移动。",
      "takeaway": "有效的练习是【专攻那 10 道总错的题】，而不是把 100 道会的题再刷一遍。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "秋燥：为什么入秋后容易口干、皮肤干、睡不好？",
      "content": "秋季空气湿度明显下降，加上早晚温差大，身体水分流失比夏天更快（夏天是出汗，秋天是【看不见的蒸发】）。表现是口干、嘴唇干裂、皮肤紧绷，也会影响睡眠质量。",
      "takeaway": "三条：室内加湿、饮水保持在 2.5L、多吃含水蔬果。等到嘴唇裂了再处理，说明已经缺水一段时间了。"
    },
    {
      "section": "产品",
      "emoji": "⚖️",
      "title": "用户故事：为什么需求要写成「作为…我想要…以便…」？",
      "content": "这个句式的关键在【以便】那一段——它强制你说出用户的真实目的。缺了这一段，需求就变成【用户想要某功能】，而用户说的功能往往不是他真正需要的东西（经典例子：用户说要更快的马，真实需求是更快到达）。",
      "takeaway": "写不出【以便】就说明还没搞清为什么做。这时候该做的是访谈，而不是开发。"
    }
    ],
"2026-10-07": [
{
      "section": "AI",
      "emoji": "🤖",
      "title": "上下文窗口：为什么模型会「忘记」前面说过的话？",
      "content": "上下文窗口是模型单次能处理的最大文本长度（按 token 计）。超出这个长度，最早的内容会被挤出去 —— 不是模型故意忘，而是它物理上读不到了。128K 窗口大约相当于一次能读 6-8 万字中文。",
      "takeaway": "长任务要先想清楚【哪些信息必须全程保留】，把它们放在末尾或单独复述，而不是指望模型记住全部对话。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "幂等：为什么「重试」会造成重复扣款？",
      "content": "幂等指同一操作执行一次和多次，结果相同。【把余额设为 100】是幂等的；【余额加 10】不是 —— 重试三次就加了 30。而网络请求超时不代表对方没收到，客户端重试是常规行为。",
      "takeaway": "涉及金额、库存、订单的接口必须幂等（通常用一个唯一请求号做去重）。这是接口设计的基本功。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "转化漏斗：怎么找到「漏得最多」的那一步？",
      "content": "把用户从进入到完成目标拆成若干环节，逐环节计算转化率。例如 1000 访问 → 300 注册（30%）→ 90 下单（30%）→ 60 复购（67%）。比较各环节的【流失率】，流失最大的那一步就是优先优化对象。",
      "takeaway": "【效果不好】是无从下手的描述，【注册环节流失 70%】才是可执行的问题。漏斗的作用是把问题定位到具体一步。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "恢复期：为什么练得越勤反而没效果？",
      "content": "训练是对肌肉的破坏，真正的增长发生在训练后的恢复期（大肌群约需 48 小时）。恢复不足时，下一次训练是在没修复的基础上继续破坏，表现会下降而不是上升。恢复的两个关键条件：足够的热量蛋白 + 足够睡眠。",
      "takeaway": "训练频率不是越高越好。同一肌群两次训练之间要留够恢复时间，睡不够时降低强度比硬练更明智。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "量价背离：缩量上涨到底说明什么？",
      "content": "量价背离指价格与成交量方向不一致。典型形态是【指数创新高但成交量萎缩】。它的含义是：上涨靠的是少量资金推动，而不是广泛买盘。指数可以靠权重股拉起来，但没有成交量配合的上涨通常难以持续。",
      "takeaway": "看指数不能只看点位，要同时看量。缩量上涨是【上涨质量差】的提示，不是买入信号。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "作品集：为什么它比简历更有说服力？",
      "content": "简历是自述（【我具备分析能力】），作品集是证据（一份含背景-分析-结论的文档，读者可以自己判断你的水平）。对于转行、经验不足或跨领域的人，作品集往往能弥补简历的短板，因为它跳过了【我说我行】直接展示【我做过什么】。",
      "takeaway": "一份结构清晰的两页产品分析，胜过十句形容词。作品集的关键不是数量，而是每份都能看出【你怎么想的】。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "应急金：为什么它是整个理财计划的地基？",
      "content": "应急金是专门应对失业、疾病等突发状况的现金储备，通常覆盖 3-6 个月支出，放在随时可取的地方（如货币基金）。它的作用不是赚收益 —— 收益率低得可以忽略 —— 而是让你在意外发生时不必被迫卖出长期资产。",
      "takeaway": "先有应急金再谈投资。没有它，一次突发支出就可能让你在最差的价格卖掉长期持仓。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "费曼技巧：怎么检验自己是不是真的懂了？",
      "content": "方法是用最通俗的语言把知识讲给一个外行听，不许用术语。卡住的地方、需要含糊带过的地方，就是你的理解缺口。这个方法的有效性在于：复述会让你立刻发现自己其实只是在【认得这个词】，而不是【理解了这件事】。",
      "takeaway": "检验理解的标准是【能讲明白】，而不是【看着眼熟】。讲不通的地方就是下一步该学的地方。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "节后综合征：为什么它主要是作息问题而不是态度问题？",
      "content": "长假后出现的注意力涣散、疲惫、效率低，主因是昼夜节律被打乱 —— 生物钟需要 3-5 天重新校准。把它当成【意志力不够】会带来额外的自责，反而更难受。真正有效的干预是固定起床时间，而不是靠打鸡血。",
      "takeaway": "节后状态差是生理现象。提前一天把起床时间固定住，比任何自律方法都有效。"
    },
    {
      "section": "产品",
      "emoji": "⚖️",
      "title": "MVP：为什么「先做小」比「一次做全」成功率高？",
      "content": "MVP（最小可行产品）指用最小成本做出能验证核心假设的版本。理由是：大部分产品失败源于【方向错了】而不是【功能不够】。做全再上线，一旦方向错，浪费的是全部投入；做小先验证，错的成本只有一点点。",
      "takeaway": "先验证【用户是否真的需要】，再投入【把它做好】。顺序反了，做得越精致损失越大。"
    }
    ],
"2026-10-01": [
{
      "section": "AI",
      "emoji": "🤖",
      "title": "推理成本：为什么「都用最好的模型」是错的？",
      "content": "模型每回答一次都要付算力费（按 token 计）。不同模型价差可达几十倍：同一个问题，大模型要 0.02 元，小模型只要 0.0005 元。如果一天调用十万次，这个差价就是 2000 元 vs 50 元。所以模型选型不是【哪个更强】，而是【这个场景需要多强】。",
      "takeaway": "先用最强模型验证可行性，再降级到够用的最便宜模型 —— 而不是一上来就全量用大模型。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "冷启动：为什么「第一次总是最慢」？",
      "content": "冷启动指程序首次运行、缓存为空时的启动过程。它慢是因为要从零准备运行环境：下载依赖、构建索引、初始化缓存。一旦完成，后续启动只读缓存，速度可能差几十倍（例如 DSH 首次下载 200MB 要几分钟，之后几秒）。",
      "takeaway": "冷启动是用户流失的高发环节。产品设计上要能预热就预热，绝不把重活留到用户第一次使用。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "留存曲线：怎么看一条曲线判断产品好坏？",
      "content": "把次日、7 日、30 日等时间点的留存率连成曲线。判断标准是【曲线在哪走平】：如果 30 日后稳定在 15-20% 不再下滑，说明找到了真正的核心用户；如果一路下滑到接近 0，说明产品只有新鲜感没有使用价值。",
      "takeaway": "留存曲线走平的位置越高，产品的长期价值越大。看留存要看【平在哪】，而不是【起点多高】。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "训练容量：增肌到底该加什么？",
      "content": "训练容量 = 组数 × 次数 × 负重，是增肌最核心的可控变量。三种加法：加重量（最直接）、加次数（同重量练到更多次）、加组数（增加总量）。每周只推其中一项，才能判断哪个起了作用；同时改多项，进步或停滞都说不清原因。",
      "takeaway": "增肌不是比谁动作花，而是比谁能持续把容量往上推。进步的单位是【周】不是【次】。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "跳空缺口：为什么长假前必须提前定仓位？",
      "content": "跳空缺口指开盘价直接跳过前一日价格区间，中间留下一段无成交的空白。长假是跳空高发场景 —— 七天里海外市场照常交易，而你的持仓无法调整。10/8 开盘时，价格可能已经离你上次看到的位置很远。",
      "takeaway": "长假前定仓位，本质是承认【假期里你没有操作权】。仓位应该由你能承受多大跳空来决定。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "STAR 法则：怎么把一段经历讲成一种能力？",
      "content": "STAR 是描述经历的结构：情境（Situation）→ 任务（Task）→ 行动（Action）→ 结果（Result）。关键在于【行动】部分要讲出思考过程：为什么选这个方案、排除了哪些选项、依据是什么。只讲做了什么，面试官听不出你的判断力。",
      "takeaway": "面试官想听的是【你怎么想的】，不是【你做了什么】。同一个项目，讲清决策过程比罗列成果更有说服力。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "复利：为什么「早开始」比「追高收益」更靠谱？",
      "content": "复利指收益本身继续产生收益。假设同样投 10 万：年化 3% 十年后约 13.4 万，年化 6% 约 17.9 万 —— 收益率翻倍，结果只多约 1/3。但如果把期限从 10 年拉到 20 年，年化 3% 也能到约 18 万。",
      "takeaway": "时间的杠杆大于收益率的杠杆。追求高收益往往伴随本金风险，而延长时间几乎无风险。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "主动回忆：为什么「反复重读」几乎没用？",
      "content": "重读带来的是熟悉感 —— 你看一遍觉得【这个我知道】，但这种熟悉并不等于能想起来。主动回忆是合上材料，强迫自己把内容写出来或讲出来，再对照查漏。前者是识别，后者是提取，只有提取才真正强化记忆。",
      "takeaway": "检验学会没有的标准不是【看着眼熟】，而是【合上书能讲出来】。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "社交时差：假期作息该怎么管才不难受？",
      "content": "社交时差指工作日与休息日作息差异过大造成的疲惫感，本质是生物钟被反复拉扯。长假里最容易发生：平时 7 点起，假期每天 11 点起，节后像出了趟国。而昼夜节律的重新校准通常需要 3-5 天。",
      "takeaway": "假期只需要守一个指标：起床时间浮动不超过 1 小时。其余（几点睡、午睡多久）都可以宽松。"
    },
    {
      "section": "产品",
      "emoji": "⚖️",
      "title": "A/B 测试：为什么「指标选错」会让结论完全反过来？",
      "content": "A/B 测试把用户随机分组，比较不同版本。它的前提是【指标能代表目标】。经典反例：把【点击率】当指标，会导致标题越来越夸张（骗点击），而长期留存反而下降。指标选错时，数据越显著，跑偏越远。",
      "takeaway": "做 A/B 前先问一句：这个指标涨了，真的代表用户更满意吗？答不上来就先别测。"
    }
    ],
"2026-09-27": [
{
      "section": "AI",
      "emoji": "🤖",
      "title": "多模态是什么？为什么「能看图」是分水岭？",
      "content": "多模态指模型能同时理解文字、图像、音频、视频等多种输入。此前的做法是先用 OCR 把图片转成文字再交给模型，中间会丢信息、也会引入识别错误；原生支持视觉的模型可以直接读原图。对业务的意义在于：大量真实数据本来就是图片形式——票据、聊天截图、商品图、表格照片。",
      "takeaway": "多模态不是【多了个功能】，而是把一整类此前无法处理的数据纳入了可分析范围。"
    },
    {
      "section": "技术",
      "emoji": "🔧",
      "title": "本地优先：为什么「数据存本机」是产品选择而不是技术限制？",
      "content": "本地优先指的是数据默认存在用户设备上、功能在本机即可完整运行，而不是依赖服务器。它听起来像是技术受限，其实是产品选择：对个人工具类产品，本地优先同时做到两件事——隐私成本降到最低，功能却完全不打折。代价是换设备不同步。",
      "takeaway": "判断该不该上云，先问一句：用户愿意为【多设备同步】付出多少隐私代价？"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "RFM 分层：怎么用三个维度把用户分开？",
      "content": "RFM 用三个维度刻画用户：最近一次消费时间（Recency）、消费频率（Frequency）、消费金额（Monetary）。三者组合出可运营的群体：高 R 高 F 高 M 是核心用户值得维护；低 R 高 F 是【高价值但快流失】的预警人群，最该优先触达；高 R 低 F 是新人需要引导。",
      "takeaway": "分层的目的不是把用户分类，而是让每个群体对应一个具体动作，而不是对所有人发同样的券。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "增肌平台期：为什么第 3-4 周容易卡住？",
      "content": "前两周进步明显（动作熟悉 + 神经适应），到第 3-4 周常出现停滞。原因通常有两个：一是容量不再上升（同重量同次数重复），二是恢复不足（吃得不够或睡得不够）。判断顺序：先检查体重是否在涨、睡眠是否达标，再考虑调整训练计划。",
      "takeaway": "平台期优先怀疑【吃与睡】，而不是训练动作——大多数人卡住的原因不在健身房。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "仓位管理：为什么「留现金」也是一种仓位？",
      "content": "仓位管理决定你把多少比例的资产放在风险资产里，它独立于【买什么】的判断。留现金不是【没建仓】，而是一种主动选择——它的作用是应对不确定性（如长假七天无法交易）和保留在下跌中加仓的能力。",
      "takeaway": "决定回撤幅度的往往不是选股，而是仓位。很多人研究半年买什么，却从没想过拿多少钱在里面。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "秋招节奏：为什么国庆后是关键窗口？",
      "content": "秋季招聘的高峰通常在 9-10 月，但国庆假期后往往还有一波：企业新财年预算落地、秋招进入补录阶段，而此时大部分候选人的注意力已经分散。这意味着竞争强度可能略低于 9 月高峰。合理安排是：假期前打磨材料，节后集中投递。",
      "takeaway": "把【准备】和【投递】分开放进不同的时间窗，比在高峰期边准备边投更有效。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "流动性分层：钱为什么要按「什么时候用」分开放？",
      "content": "同一个金额，按使用时间分三层：随时可能用（应急金）、1-3 年内要用（如首付）、5 年以上不用（长期增值）。三层对应完全不同的风险等级。最常见的亏钱方式就是不分层——用随时要用的钱去承担短期波动，结果被迫在低位卖出。",
      "takeaway": "先按【什么时候用】分钱，再按【能承受多少波动】选产品。顺序反了就会出问题。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "间隔重复：为什么分散复习比集中刷题有效？",
      "content": "集中学习（一天刷三遍）带来的是短期熟悉感，很快消退；间隔重复（隔 2 天、7 天、21 天各复习一次）才能形成长期记忆。原理是每次【快要忘记时再想起来】的过程，本身就在强化记忆痕迹。",
      "takeaway": "错题本的价值不在记录，而在按间隔定期重做——只抄不重做等于没做。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "假期综合征：怎么把节后恢复期从 5 天压到 1 天？",
      "content": "长假后的低效主要来自作息紊乱，而昼夜节律的重新校准需要时间，通常 3-5 天。压缩恢复期的关键是把假日期间的【起床时间浮动控制在 1 小时内】——起床时间是昼夜节律最强的锚点，它不乱，整条节律就不会乱。",
      "takeaway": "假期不必严格自律，但起床时间这一项值得守住，它决定了节后的启动成本。"
    },
    {
      "section": "产品",
      "emoji": "⚖️",
      "title": "灰度发布：为什么 AI 功能尤其不能一次全量上线？",
      "content": "灰度发布指新功能先对小比例用户开放，观察指标正常后再逐步放量。传统功能可以靠测试覆盖主要路径，但 AI 功能的效果不确定性高——它面对的是开放输入，很难穷举测试用例。因此灰度是必需的：它用真实流量替代测试用例。",
      "takeaway": "AI 功能的上线节奏应该是 1% → 10% → 50% → 全量，每一档都要有明确的放量门槛。"
    }
    ],
"2026-09-26": [
{
      "section": "AI",
      "emoji": "🖥️",
      "title": "PTC 模式：为什么「写一段代码去调度工具」比「多轮往返」更快？",
      "content": "传统 Agent 调工具是【往返式】：模型说调用工具 A → 等结果 → 再决定调用 B → 再等结果。每一次往返都包含网络延迟与模型推理时间，20 个页面就是 20 次往返。PTC 换了个思路：让模型先写出一整段代码，由这段代码在本地批量调用、筛选、汇总，最后只把结果交回模型。往返次数从 20 次压到 1 次。",
      "takeaway": "复杂流水线的延迟瓶颈往往不在模型本身，而在往返次数。把编排交给代码，是当前 Agent 工程的明确方向。"
    },
    {
      "section": "技术",
      "emoji": "⚙️",
      "title": "Electron 复用 Web UI：多端产品的正确做法是什么？",
      "content": "DSH 桌面端的官方说明很关键：目标不是重做一套 Harness，而是直接复用现有 Web UI 以及 Agent、会话、工具、插件的运行逻辑。这意味着桌面端是【入口扩展】而不是【能力分叉】——两条路的能力是同一套。",
      "takeaway": "判断一个多端产品该不该换端时，先看它是复用还是分叉。复用的情况下，你只需要比较体验与成本，不必担心功能缺失。"
    },
    {
      "section": "产品",
      "emoji": "🔐",
      "title": "隐私成本：为什么「要实名」会劝退一部分用户？",
      "content": "实名认证不进财务报表，但它是一种真实的成本——用户要交出身份证信息，承担被泄露的风险。在【功能相同】的前提下，需要实名的产品会流失一部分在意隐私的用户。做产品决策时，它必须和金钱成本一起被权衡，而不是当成无所谓的小事。",
      "takeaway": "把隐私成本当成一个可量化的决策变量：它影响转化率，也影响用户对产品的信任定性。"
    },
    {
      "section": "AI",
      "emoji": "🧠",
      "title": "决策模型与生成模型的分工：什么时候不需要「说话」？",
      "content": "判断一个环节该用哪种模型，先问两件事：这个环节的接收者是人还是程序？判断错了会怎样？接收者是程序时，它要的只是一个能用于下一步的值，一段漂亮的文字说明是纯浪费；收益低、代价小的判断，就可以交给更快更便宜的专门组件。",
      "takeaway": "不是所有环节都需要最强模型。先分类，再分配——这是控制 AI 产品成本结构的第一步。"
    },
    {
      "section": "产品",
      "emoji": "🧭",
      "title": "新技术的采用时机：区分「理解价值」与「使用价值」",
      "content": "新工具的价值分两层：理解价值（知道它是什么、解决什么问题、边界在哪）和使用价值（你当下真的处在它的适用场景里）。前者立刻能拿到——写进观察、变成面试素材；后者取决于你的实际需求。混淆两者会导致两种错误：盲目追新，或者因为【暂时用不上】而完全不去理解。",
      "takeaway": "理解可以领先，采用必须滞后。对求职者来说，能讲清楚一个新方向的价值，往往比真的用它更值钱。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "超量恢复：肌肉到底是在什么时候长出来的？",
      "content": "训练只是给身体一个信号，真正的肌肉合成发生在训练后的休息期。身体不仅会修复，还会略微超过原有水平，以便适应下次同样强度的刺激——这就是超量恢复。睡眠不足、连续训练同一肌群、热量不够，都会让超量恢复无法发生。",
      "takeaway": "训练、营养、睡眠是同一件事的三个部分。任缺一个，另外两个的效果都会打折。"
    },
    {
      "section": "财经",
      "emoji": "📉",
      "title": "节前效应：为什么长假前市场容易缩量？",
      "content": "长假前资金会规避不确定性——假期里外盘可能大幅波动，而 A 股无法交易，等于被动承担了七天风险。部分资金因此选择减仓或观望，成交量随之下降。这是资金行为，不是基本面变化。",
      "takeaway": "判断行情性质时要区分【资金行为】与【基本面变化】。缩量本身不代表变差，但会让突破的可信度下降。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "激活率：为什么「注册数」不是一个好指标？",
      "content": "注册数只反映渠道带来了多少人，不反映产品是否让人真正用起来。激活率的做法是：找出一个与长期留存强相关的关键行为（如 7 天内发布 1 条内容），再看新用户完成该行为的比例。它把【量】换成了【质】。",
      "takeaway": "好的增长指标要能指导动作。注册数只能告诉你投放效果，激活率才能告诉你产品问题。"
    },
    {
      "section": "求职",
      "emoji": "🎓",
      "title": "技术判断力：AI 产品岗面试官真正想听的是什么？",
      "content": "面试官问【这个功能该怎么做】时，往往不是要方案细节，而是看你能否判断边界：什么该用模型、什么该用规则代码、失败了怎么办、成本大概多少、验收标准怎么定。这些都不需要你会写代码，但需要你能把取舍讲清楚。",
      "takeaway": "把每一个新技术都翻译成【它改变了什么取舍】，这就是技术判断力的训练方式。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "假期为什么容易打乱训练节奏？",
      "content": "假期的问题不是没时间，而是【环境线索全部变了】：作息推迟、饮食不规律、训练场地方便性下降。习惯依赖环境线索触发，线索一变，行为就容易断。解决办法是给假期设一个【最低训练量】——比如每天 15 分钟自重训练，保持连续性。",
      "takeaway": "假期保持连续性比保持强度更容易做到，也更重要——节后恢复成本会低很多。"
    }
    ],
"2026-09-23": [
{
      "section": "AI",
      "emoji": "🧠",
      "title": "Jev 是什么？为什么「不生成文字」是一个重要设计？",
      "content": "Jev 的用法是：给它一段 state（需要判断的上下文）和一组预先声明答案类型的 questions，它直接返回选择、评分或真假判断以及对应概率——中间没有文字生成这一步。这不是能力缩水，而是把输出空间提前限定：既然下游是程序、要的结果只是一个可以用于下一步判断的值，那么生成一段漂亮的说明就是纯浪费。",
      "takeaway": "判断类任务的接收者是代码。让模型为程序服务，而不是每次都出现在人眼前。"
    },
    {
      "section": "AI",
      "emoji": "⚠️",
      "title": "「零幻觉」的真相：结构保证 ≠ 判断正确",
      "content": "Jev 宣称的零幻觉，指的是输出结构上的保证——不会生成 schema 之外的选项、不会把该是数字的结果写成一段话。但它仍然可能判断错：让它在 A/B/C 里选一个，它可能选 B 而不是 A，只是不会跑出 D。把【不会跑出选项】当成【不会选错】，是使用这类模型时最容易犯的理解错误。",
      "takeaway": "看任何【零错误】宣传时，先问一句：它保证的是格式，还是结果？"
    },
    {
      "section": "产品",
      "emoji": "🎯",
      "title": "阈值陷阱：为什么模型返回精确小数反而更危险？",
      "content": "实测中，人工标注某条客服消息的严重度下限是 2.00，模型给出 1.99。如果业务规则写【严重度 ≥2.00 转人工】，1.99 和 2.00 在程序眼里就是完全不同的结果。重复测试 15 次，还有 3 道题出现通过与失分交替。小数提供了一个【精确的错觉】，但模型输出本质仍是概率性的。",
      "takeaway": "阈值附近必须设计复核或缓冲带。验收标准要写【如何处理边界波动】，而不只是写一个数。"
    },
    {
      "section": "产品",
      "emoji": "🔀",
      "title": "模型路由：为什么不是所有判断都该用大模型？",
      "content": "一个 Agent 完成任务要做很多小决定：这次请求能否交给便宜模型、检索结果是否相关、该调用哪个工具、任务继续还是重试、另一个模型的答案是否可信。如果每一步都调用通用大模型等待它组织回答，成本与延迟会层层累积。把边界清晰的小判断交给专门优化的组件，写作与复杂推理仍交给擅长这些的模型——这就是分工。",
      "takeaway": "先给任务分类，再分配模型。全都用最强模型，是成本失控最常见的原因。"
    },
    {
      "section": "健身",
      "emoji": "💪",
      "title": "训练容量：增肌真正该盯的变量",
      "content": "训练容量 = 组数 × 次数 × 负重，它衡量你总共做了多少功。增肌需要容量持续上升，但上升有两条路径：加负重，或加次数/组数。只在一条路径上猛推容易卡住——比如一直加负重但组数太少，或者一直做高次数但重量从不增加。",
      "takeaway": "判断训练有没有进步，先看容量是否在涨；容量不涨，其他细节都是次要的。"
    },
    {
      "section": "健身",
      "emoji": "⚖️",
      "title": "为什么增肌要「每周只推一项」？",
      "content": "渐进超负荷有两个旋钮：次数和负重。同一周既加重量又加次数，你无法判断进步来自哪个，也容易因恢复不足而停滞。正确做法是交替推进：先把同样负重从 8 次练到 12 次，再加重让次数回落，如此循环。",
      "takeaway": "一次只拧一个旋钮，进步才可追踪，恢复也跟得上。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "结构性行情：为什么指数不动，个别板块却很强？",
      "content": "在成交维持存量水平、没有增量资金入场时，市场无法支撑普涨，资金倾向于集中在逻辑最清晰的少数方向。这解释了一个常见现象：指数反复震荡，但某些板块持续走强。判断行情能否从结构性转为全面性，关键变量是量能——量能不放大的突破多半是假突破。",
      "takeaway": "结构市里，选方向的收益远大于猜指数点位。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "转化漏斗：怎么定位「流失最大的那一环」？",
      "content": "把用户从进入到完成目标拆成若干步骤，逐层计算转化率：注册→登录→互动→付费。四层一比，断层最大的那一环就是该优化的地方。注意每一环的流失原因完全不同——注册到登录通常是渠道或流程问题，互动到付费则是价值感知问题。",
      "takeaway": "漏斗的价值不在于算出百分比，而在于指出【该改哪一步】，并对应到不同的解法。"
    },
    {
      "section": "理财",
      "emoji": "💰",
      "title": "机会成本：为什么「什么都不做」也在亏钱？",
      "content": "把 14 万放在银行活期（约 0.2%），一年利息 280 元；放在货币基金（约 1.5%）是 2,100 元。差额 1,820 元就是【没有做选择】的机会成本。同理，如果有 18% 利率的消费贷没还，先把钱存理财就是一种亏损。",
      "takeaway": "机会成本让【不动】也变成一个有代价的决定。评估任何选项时，都要对比次优选择。"
    },
    {
      "section": "生活",
      "emoji": "🍂",
      "title": "昼夜节律：为什么作息乱会直接拖累训练效果？",
      "content": "肌肉修复主要发生在深度睡眠阶段，生长激素分泌也有明显的昼夜节律。秋分后昼短夜长，如果作息不跟着调整，容易出现入睡困难、深睡不足，直接表现就是训练恢复变慢、同一重量感觉更吃力。",
      "takeaway": "增肌期睡眠 7-8 小时不是建议而是硬指标——睡不够，练得再对也长不快。"
    }
    ],
"2026-09-19": [
{
      "section": "健身",
      "emoji": "📈",
      "title": "为什么增肌要「每周只推一项」？",
      "content": "渐进超负荷有两个旋钮：次数和负重。如果同一周既加重量又加次数，你无法判断进步来自哪个，也容易因为恢复不过来而停滞。正确做法是交替推进：先把同样负重从 8 次练到 12 次，再加重让次数回落，如此循环。",
      "takeaway": "同时拧两个旋钮 = 看不出进步也恢复不过来。一次只推一个变量，进步才可追踪。"
    },
    {
      "section": "健身",
      "emoji": "📏",
      "title": "训练第 1 周该记录什么？",
      "content": "第一周的唯一任务是把基线立起来：每个动作用了多少负重、做了多少次、最后一组还剩几次余力。没有基线，第 4 周你无法判断是进步了还是在原地。体重、腰围、胸围、大腿围、俯卧撑最大次数，这五项是增肌期最有用的追踪指标。",
      "takeaway": "记录不是为了好看，是为了让「有没有进步」变成一个可以被回答的问题。"
    },
    {
      "section": "AI",
      "emoji": "🧮",
      "title": "模型量化是什么？为什么它让本地部署变可行？",
      "content": "量化是把模型权重从高精度（如 16 位浮点）压缩到低精度（如 4 位整数）的过程。代价是少量精度损失，收益是显存占用和成本大幅下降——原本需要多卡才能跑动的模型，量化后单卡甚至消费级显卡就能推理。",
      "takeaway": "开源权重 + 量化 = 私有化部署门槛骤降。这也是 9/10 发布的开源模型能真正改变应用成本结构的原因。"
    },
    {
      "section": "AI",
      "emoji": "🛡️",
      "title": "AI 内容标识为什么是产品需求，而不只是法务需求？",
      "content": "生成式 AI 的内容标识要求落地后，产品必须回答：哪些内容由 AI 生成、能否溯源、用户是否能区分、出现争议时能否拿出记录。这些都要写进 PRD 的异常与边界部分，并落到日志与人工兜底路径上。",
      "takeaway": "合规不是上线前补的文件，而是设计功能时就要落进流程的约束。"
    },
    {
      "section": "运营",
      "emoji": "⭐",
      "title": "留存曲线「走平」意味着什么？",
      "content": "留存曲线通常前期快速下降，之后趋于平缓。曲线开始走平的那个点，代表【愿意长期留下来的人】的比例；走平位置越高，产品价值越强。如果曲线一直往下掉、始终不走平，说明产品没有形成稳定的使用理由。",
      "takeaway": "看留存不是看某一天的数字，而是找曲线在哪走平、平在多高。"
    },
    {
      "section": "运营",
      "emoji": "📊",
      "title": "为什么「人均消费次数」比「总消费」更能指导运营？",
      "content": "总消费受头部用户影响极大：一个用户一次买 1 万，就能盖住一百个用户的流失。人均消费次数把规模因素剥离，直接反映【普通用户的使用频率】，而频率才是可以被运营动作影响的变量。",
      "takeaway": "能被你的动作影响的指标才值得盯。总量指标通常是结果，频次类指标才是抓手。"
    },
    {
      "section": "财经",
      "emoji": "📈",
      "title": "量能配合：为什么「缩量突破」要警惕？",
      "content": "价格突破关键位时，如果成交量没有同步放大，说明推动突破的资金有限，更多是存量博弈或情绪冲动。这种突破容易被快速反噬，形成假突破；反之放量突破意味着有新增资金认可这个价位。",
      "takeaway": "价格告诉你方向，成交量告诉你这个方向有多少人真的认同。"
    },
    {
      "section": "学习",
      "emoji": "🧠",
      "title": "刻意练习：为什么刷「会做的题」没有用？",
      "content": "重复做已经掌握的内容只会带来熟练度错觉，不会带来能力增长。刻意练习的核心是持续攻击不会的部分，并且要有即时反馈——错题本之所以有效，正是因为它把练习范围锁定在薄弱点上。",
      "takeaway": "判断练习是否有效，看它让你不舒服的程度。全都做得很顺，说明选错了题目。"
    },
    {
      "section": "求职",
      "emoji": "🎯",
      "title": "AI 产品岗 JD 的变化说明了什么？",
      "content": "岗位描述从【熟悉大模型工具】转向【能判断什么该用与不该用模型、能定义验收标准与兜底路径】。这个转向把考核重点从工具熟练度移到了判断力与方案能力——对转型者是机会，因为判断力可以通过系统训练补齐，而不是靠工龄堆出来。",
      "takeaway": "当岗位要求从「会用」转向「会判断」，作品集的分量就超过了简历上的年限。"
    },
    {
      "section": "生活",
      "emoji": "🏛️",
      "title": "秋分前后为什么是全年最容易感冒的两周？",
      "content": "昼夜温差接近 9℃ 时，白天出汗、夜间受凉的概率同时上升，而身体的体温调节适应需要时间。加上这个阶段空调还在用、窗户又常开，冷热切换频繁。早晚加一件薄外套、运动后及时换掉湿衣，比事后吃药划算得多。",
      "takeaway": "季节交替期的健康策略不是「扛」，而是减少身体的调节负担。"
    }
    ],
"2026-09-14": [
{
      "section": "健身",
      "emoji": "🧍",
      "title": "瘦胖子是什么？为什么体脂率会被【肌肉少】推高？",
      "content": "同样 59kg，肌肉多的人体脂率可以只有 10%，肌肉少的人却会到 16%——因为体脂率 = 脂肪 ÷ 体重，而肌肉也是体重的一部分。瘦胖子的体重正常，但瘦体重偏低，于是脂肪占比被动升高。所以问题不是【脂肪太多要减】，而是【肌肉太少要加】。",
      "takeaway": "体脂率是个比值。可以通过降分子（减脂）改善，也可以通过升分母（增肌）改善——瘦胖子应该选后者。"
    },
    {
      "section": "健身",
      "emoji": "📈",
      "title": "渐进超负荷：增肌唯一必需的变量",
      "content": "肌肉增长的信号是【机械张力】——肌肉必须在超出以往的水平下发力。如果重量、次数、节奏长期不变，身体就没有理由继续长肌肉，只会提高神经效率与耐力。所以同样一组动作，必须持续加重量、加次数或加难度。",
      "takeaway": "判断训练有没有效，先问一句：这周的负重或次数比上周多了吗？没有就是在原地踏步。"
    },
    {
      "section": "健身",
      "emoji": "⚖️",
      "title": "干扰效应：为什么有氧做多了影响增肌？",
      "content": "有氧与力量训练争夺同一批恢复资源（糖原、氨基酸、恢复时间），并且有氧会激活 AMPK 通路、抑制肌肉合成的 mTOR 通路。每周 1-2 次中等强度有氧影响不大，但 4 次以上高强度有氧 + 热量缺口，增肌基本停滞。",
      "takeaway": "增肌期有氧要【够用就好】：控心肺与体脂靠 1-2 次，不要当主力练。"
    },
    {
      "section": "AI",
      "emoji": "🧩",
      "title": "上下文工程是什么？为什么【会写 Prompt】已经不够了？",
      "content": "模型能力逐渐趋同后，决定输出质量的不再是那句提问，而是你喂进去的全部信息：系统提示、检索到的原文、历史对话、工具返回结果、输出格式约束。这就是上下文工程——把【模型需要知道的一切】结构化地组织好，而不是指望一句话点石成金。类比：同一个聪明的员工，给他完整背景资料 vs 只丢一句话，产出完全不同。",
      "takeaway": "做 AI 产品时，先问【上下文够不够、准不准、有没有冲突】，再考虑换不换模型——后者往往不是瓶颈。"
    },
    {
      "section": "AI",
      "emoji": "🔗",
      "title": "Agentic Workflow：AI 从【回答问题】到【完成任务】差在哪？",
      "content": "单次问答只需要模型【生成一段话】；完成一个任务则需要拆解目标、调用外部工具、校验结果、失败重试、必要时转人工。Agentic Workflow 的本质是把不可靠的单次生成，变成多步可验证的流程——每一步都能检查、都能兜底。",
      "takeaway": "任务型 AI 产品的设计重点不是【一次答得多好】，而是【每一步错了怎么办】。"
    },
    {
      "section": "AI",
      "emoji": "🧪",
      "title": "知识蒸馏：小模型凭什么能学会大模型的能力？",
      "content": "传统训练只告诉模型【正确答案是什么】，蒸馏则让模型学习大模型输出的完整概率分布——相当于老师不只给答案，还解释了【为什么其他选项不对】。信息量更大，小模型因此能用少得多的参数逼近大模型表现。",
      "takeaway": "这也是开源模型能快速追上闭源、并让私有化部署成本变低的关键路径之一。"
    },
    {
      "section": "运营",
      "emoji": "⭐",
      "title": "北极星指标怎么选？为什么不能用 GMV 当北极星？",
      "content": "北极星指标要能代表【产品为用户创造的核心价值】，而不是财务结果。GMV 是结果不是原因——团队无法通过【直接提升 GMV】来行动，只能通过改善体验、提升复购等因。用结果指标当北极星，会导致团队只盯短期促销。",
      "takeaway": "好指标的三个标准：可行动（能指导具体动作）、可比（能跨时间/团队对比）、能预警（变化早于结果指标）。"
    },
    {
      "section": "运营",
      "emoji": "💰",
      "title": "LTV/CAC 小于 1 意味着什么？怎么算才对？",
      "content": "LTV 是单个用户整个生命周期贡献的毛利，CAC 是获取一个用户的成本。比值小于 1 说明花 1 块钱只赚回不到 1 块，规模越大亏得越多。常见错误有两个：用收入代替毛利算 LTV（高估）、只算广告费不算人力与补贴（低估 CAC）。",
      "takeaway": "用毛利算 LTV、用全成本算 CAC，比值大于 3 才考虑放量——这是投放决策的第一道门槛。"
    },
    {
      "section": "财经",
      "emoji": "📊",
      "title": "量价背离：为什么【缩量上涨】要警惕？",
      "content": "成交量代表参与意愿的强度。放量下跌说明抛压是真实的、有大量筹码在出逃；缩量上涨说明推动力有限、承接盘不足，更多是存量资金在博弈。两者含义完全不同，只看价格会误判。",
      "takeaway": "看趋势要【价 + 量】一起看：价格告诉你方向，成交量告诉你这个方向有多可信。"
    },
    {
      "section": "求职",
      "emoji": "🧭",
      "title": "AI 产品经理面试：为什么【能用代码解决的事别用模型】是第一条判断？",
      "content": "面试官问【什么需求适合用大模型】时，最想听的不是【什么都能做】，而是你知道边界：金额结算、风控裁决、实名审核这类需要 100% 确定性或涉及合规责任的场景，必须用规则代码或人工，因为模型输出本质上是概率性的。",
      "takeaway": "判断口诀：语言类任务 × 容错空间可接受 × 有兜底或可抽检 × 效果可度量 —— 四条都满足才适合上模型。"
    }
    ],
"2026-09-12": [
{section:"AI", emoji:"🐳", title:"DeepSeek V4.1 Flash 为什么能超过闭源旗舰？", content:"9/10 DeepSeek 发布 V4.1 Flash：5520亿参数 MoE（混合专家）模型，但每次只激活一小部分（输入80亿/输出160亿）——所以它既有大模型的能力，又有小模型的成本。关键是它换了新的预训练+强化学习方法，在多个测试上超过了 Claude Opus 5 和 GPT-5.6 Sol。类比：一家公司有5520个专家，但每个任务只叫最相关的80个人来干，又快又省。", takeaway:"MoE=参数大但激活少——这是开源模型能追平闭源旗舰的核心工程思路。"},
    {section:"AI", emoji:"👁️", title:"原生视觉理解是什么？AI能看图为什么是分水岭？", content:"原生视觉理解（Native Vision）=模型从训练起就能直接理解图像，而不是外挂一个OCR或图像识别模块。V4.1 Flash 这次就带了原生视觉。为什么重要：①你可以直接截图给AI看（分析网页/图表/穿搭/海报）；②多模态任务不再需要拼凑多个工具；③对产品经理意味着——能设计『看图干活』的AI功能。类比：以前是盲人摸象（靠文字描述），现在是睁眼看世界。", takeaway:"原生视觉=AI能直接看图——这是多模态应用（设计/电商/内容）的产品创新基础。"},
    {section:"AI", emoji:"💾", title:"KV缓存是什么？为什么它能让AI成本降到1/4？", content:"AI推理时，已经算过的内容会被存进『KV缓存』（Key-Value Cache），下次遇到相同前缀就不用重算——类似你写作业时参考自己之前的草稿。V4.1 Flash 把 KV 缓存的 token 数降到了上一代的 1/3.9，显存占用降到 1/4、存储降到 1/8。这意味着：同样的任务，AI 的算力/内存成本大幅下降。对使用者意味着：长时间对话、反复调用的Agent任务会便宜非常多。", takeaway:"KV缓存=AI的『草稿本』——缓存优化直接决定AI应用的成本天花板。"},
    {section:"AI", emoji:"🖥️", title:"Computer Use 是什么？AI替你操作电脑意味着什么？", content:"Computer Use（电脑操作）=AI 直接操控你的电脑界面：填表格、更新CRM、整理日历、上网查资料、写进文档、跑前端测试。GPT-6 Astra 的核心卖点就是这个——『任何你能在电脑上完成的事，Astra 都可以替你完成』。为什么是分水岭：以前AI只是『回答问题』，现在它开始『执行任务』——从回答者变成执行者。这也是模型竞争的新主线（取代了单纯的写代码能力）。", takeaway:"Computer Use=AI从『会回答』到『会干活』——竞争从Coding转向任务执行。"},
    {section:"AI", emoji:"🎯", title:"端到端任务交付 vs 单点回答——模型竞争主线为什么变了？", content:"过去比的是『写代码』『答题』这类单点能力；现在比的是『端到端完成任务』：理解需求→拆解步骤→调用工具→交付结果。原因很简单：会编程不等于能完成工作——编程只是高价值任务中的一环。GPT-6 和 V4.1 Flash 都在拼这个（AutomationBench 就是考『财务/人事等事务性Agent能不能真干完活』）。对求职的启示：会AI工具只是起点，能『用AI交付结果』才是竞争力。", takeaway:"竞争主线从『单点能力』到『端到端交付』——衡量标准变成了任务完成率。"},
    {section:"思维", emoji:"⚖️", title:"什么是『可验证的判断』？为什么判断力比信息量重要？", content:"可验证判断=你做出的、将来能明确判定对错的预测（而不是『我觉得AI很重要』这种无法验证的感想）。例：『我判断3-6个月内开源模型会在主流benchmark追平闭源旗舰』——有主题、有期限、有对错标准。为什么比信息量重要：信息谁都能搜到，但『持续做判断+验证对错』才能形成能力资产——你能拿出『我做过20个判断，准确率70%』这种别人没有的东西。方法：写下判断→设验证日期→到期复盘→归档。", takeaway:"判断力=可验证预测+事后复盘——这是把信息消费转为能力资产的唯一路径。"},
    {section:"股市", emoji:"📉", title:"A股失守3900怎么理解？放量下跌意味着什么？", content:"9/11 沪指跌1.18%收3888.11，失守3900，成交1.97万亿（比前一天多3247亿）——这是『放量下跌』。含义：①成交放大说明买卖双方都在积极出手，但卖方更强；②超4870只个股下跌、赚钱效应仅11%，是普跌而非结构性调整；③失守关键整数关口意味着短期人气受挫。对比：缩量下跌（没人接盘阴跌）通常不慌，放量下跌要谨慎等企稳。", takeaway:"放量下跌=抛压大于承接——失守关键位后要看能否快速收回。"},
    {section:"股市", emoji:"🔧", title:"覆铜板/元件为什么能在普跌中逆势上涨？", content:"覆铜板（CCL）是PCB（电路板）的上游材料，而PCB是AI服务器/光模块的基础。它逆势涨的两个原因：①**涨价链**——建滔积层板年内第七份涨价函、中国巨石电子布涨价15-20%，涨价直接改善利润预期；②**政策催化**——工信部《人工智能+软件》专项行动，AI硬件获政策支持。这就是『结构性主线』：大盘跌但它有独立逻辑（涨价+需求+政策）。", takeaway:"逆势上涨的板块往往有独立逻辑（涨价/政策/需求）——找主线要看逻辑不只看涨跌。"},
    {section:"健身", emoji:"🔥", title:"体脂率和腹肌的关系——为什么练腹≠有腹肌？", content:"腹肌人人都有，看不见是因为被脂肪盖住了。男性体脂率降到 12-15% 左右腹肌轮廓才会显现，10% 以下明显分块。所以：①狂练卷腹只让腹肌变厚，不减掉覆盖的脂肪；②局部减脂不存在（不能只减肚子）——必须整体降体脂；③59kg 的偏瘦体型（体脂约15-18%）不该靠饿（会掉肌肉更难看），而是『控脂+增肌』同步。类比：腹肌是埋在沙子里的石头，要挖掉沙子（减脂）才能看见。", takeaway:"腹肌可见度=体脂率决定——练腹只增厚，减脂才露出来。"},
    {section:"健身", emoji:"🪢", title:"HIIT（跳绳）为什么是减脂效率最高的训练之一？", content:"HIIT=高强度间歇训练（如跳绳30秒冲刺+30秒休息循环）。为什么高效：①单位时间热量消耗高（跳绳每小时约600-1000kcal）；②『后燃效应』（EPOC）——运动后身体仍在持续消耗热量；③省时间（15-20分钟=慢跑40分钟的效果）；④同时练心肺和协调。注意：①膝盖不适改无绳跳/开合跳；②落地用前脚掌、穿缓冲鞋；③每周3-4次别过量（关节需要恢复）。", takeaway:"HIIT=时间短消耗高+后燃效应——减脂期的时间效率之王。"}
    ],
"2026-09-06": [

    {section:"AI", emoji:"🤖", title:"GPT-6 Astra：为什么发布前会被暂停一个月？", content:"OpenAI 9/4正式发布GPT-6 Astra，总裁称『AGI时代已到来』——但8月它还因内部评估达到『关键资安能力』等级、可自主策划网络攻击而被暂停研发，完成安全加固后才放行。类比：新药要先过安全评审再上市，顶级AI发布也要过安全关。理解这条时间线，就读懂了AI安全治理与能力释放如何平衡。", takeaway:"GPT-6最值得学的不是参数，而是『安全评估决定发布节奏』这条治理逻辑。"},
    {section:"AI", emoji:"🧠", title:"AGI时代到来？通用人工智能到底指什么？", content:"AGI（通用人工智能）=像人一样能完成任何智力工作、可跨领域自主推理与学习的AI，区别于只会聊天画图的专用AI。OpenAI总裁称GPT-6 Astra让AGI时代到来，但质疑者认为：考试接近人类不等于能在真实世界独立干活，验证标准也不统一。类比：会背菜谱不等于会开餐厅。", takeaway:"AGI=跨领域通才型AI——算不算AGI没有公认标准，能讲清争议才加分。"},
    {section:"AI", emoji:"🧪", title:"红队测试是什么？AI发布前为什么要找茬？", content:"红队测试=安排专人模拟攻击者与恶意用户，故意尝试让AI越狱、泄露隐私、生成有害内容，把安全边界摸清楚——相当于请黑客来测试自家金库。GPT-6 Astra发布前经历过大规模红队，8月被暂停正是因为测试发现高危风险。类比：考试前请人专门挑错，提前挑出的问题越多，正式考越稳。", takeaway:"红队=专门给AI找茬的测试员——先发现风险再谈发布，红队正变成新岗位。"},
    {section:"股市", emoji:"📉", title:"日K连三黑是什么？为什么农业股反而逆市涨？", content:"9/4沪指-0.30%收3930.12，从9/2起日K连续收出三根阴线，叫【日K连三黑】，是短期趋势转弱的信号。同期农业板块逆市上涨——资金从高弹性成长股躲进粮食这类低波动板块，叫【防御切换】。类比：下雨了大家往有伞的地方躲，行情转弱资金就躲进防御股。周一(9/8)看3930能不能守住。", takeaway:"连三黑=趋势转弱；农业涨=资金在找避风港——防御板块是弱市的安全垫。"},
    {section:"影视", emoji:"🧧", title:"《龙餐馆》破20亿升年榜第三，含金量在哪？", content:"《欢迎来龙餐馆》累计票房破20亿，成为2026年第四部破20亿影片，超越《给阿嬷的情书》升至年度票房榜第三，前面是《功夫女足》22.69亿领跑。破20亿靠的不是首周爆发，而是豆瓣8.4的口碑在暑期档之后继续长尾卖座。类比：长跑后半程发力，质量决定一部片能跑多远。", takeaway:"破20亿是口碑长尾的胜利——内容行业里，质量才是复利。"},
    {section:"生活", emoji:"⛅", title:"科罗旺拐弯、杜鹃或将生成，秋高气爽能撑几天？", content:"台风科罗旺已拐弯远离广东，广州转多云到晴、气温回升到33C/25C左右，难得的秋高气爽上线。但新台风杜鹃或将生成——台风路径受副热带高压等引导气流影响，一天一变，生成与否还要继续观察。类比：水流里的漩涡会随主流方向漂移。昼夜温差渐大，早出晚归记得带件薄外套。", takeaway:"秋高气爽是台风让位换来的——杜鹃路径待观察，温差大带外套就对了。"},
    {section:"求职", emoji:"💼", title:"GPT-6发布叠加金九银十，9月AI岗位为什么更热？", content:"9-10月是全年最大招聘窗口：企业年中盘点后集中释放编制，秋招与社招叠加。今年再叠GPT-6 Astra发布：AI安全/治理/红队等新岗位冒头，可灵获14亿注资、Manus独立运营也在扩招，话题热度直接转成岗位供给。类比：集市日碰上新店开业，摊位多、人气旺。周一(9/8)黄金投递窗口别错过。", takeaway:"金九银十+GPT-6=求职双buff——9月每周稳定投递，作品集先备好。"},
    {section:"健身", emoji:"💪", title:"9/6恢复日：为什么增肌期也要专门偷懒？", content:"今天(9/6周日)是增肌期第8周的恢复日——快走30-40分钟+全身拉伸+泡沫轴放松，不安排大重量。肌肉增长公式：训练撕裂肌纤维→恢复期超量修复→变强。只练不恢复=一直拆墙不砌墙，越练越亏。类比：手机边充电边打游戏永远充不满，身体也需要专门时间回血。第9周起再执行渐进超负荷加重。", takeaway:"恢复是增肌的另一半——周日认真恢复，周一加重才有底气。"},
    {section:"理财", emoji:"🏦", title:"国家AI基金14亿投可灵：国家队为什么选中AI视频？", content:"国家人工智能基金向快手可灵注资14亿元，被看作国家队入场AI视频生成赛道。为什么是视频？文本模型同质化严重、价格战激烈，而AI视频的商业化空间大——影视、广告、短剧的素材成本能被大幅压低，需求看得见摸得着。类比：国家修路总先修主干道，资本下注挑的是带动面大的环节。", takeaway:"国家队注资=赛道风向标——AI视频生成是国产AI商业化最有想象力的落点。"},
    {section:"影视", emoji:"⏳", title:"Re:Zero完结倒计时24天：为什么现在补番正合适？", content:"Re:Zero S4夺还篇已追番第25天，最终话9/30定档，完结倒计时24天——486丧失记忆后的认知博弈进入收束阶段。为什么建议现在补？①完结前补免剧透，追更讨论区实时同步；②一口气补连贯性最好；③完结往往伴随热度峰值，提前入坑不吃亏。类比：球赛最后10分钟最精彩，别等吹哨才打开电视。", takeaway:"完结倒计时=补番倒计时——9/30前补完夺还篇，追番体验完整度最高。"}
    ],
    "2026-08-19": [
      {section:"股市", emoji:"📉", title:"A股大跌（七夕劫）该怎么应对？", content:"8/19 A股超5000股下跌、百股跌停——遇到这种恐慌性大跌，三个原则：①不恐慌割肉（大跌+尾盘V形反弹=有资金在接，割在最低点最亏）；②不急着抄底（等企稳信号：连续2天不创新低+缩量止跌）；③仓位控制（任何时候别超过你能承受的仓位）。大跌不是末日，是半年报窗口的正常波动。", takeaway:"大跌三原则：不割肉、不抄底、控仓位——等企稳信号。"},
      {section:"AI", emoji:"🐬", title:"Qwen3.8-Max 开源意味着什么？", content:"阿里正式开源 Qwen3.8-Max——2.4万亿参数的旗舰模型（全球最大开源模型之一）。类比：以前最强开源模型是【普通家用车】级别，现在把【顶级跑车】的设计图也公开了——谁都能下载、部署、商用。叠加 DeepSeek 涨价，这意味着：开源旗舰成了主流选择，本地部署时代真正来临。", takeaway:"Qwen3.8-Max开源=顶级模型进入开源时代——本地部署的春天来了。"},
      {section:"AI", emoji:"💻", title:"笔记本可运行是什么意思？为什么重要？", content:"Qwen3.8-27B 推出笔记本可运行版本——不用顶级显卡，普通笔记本就能跑本地AI。意义：①隐私：数据完全不出电脑（简历/财务材料最安全）；②成本：本地跑免费，躲开API涨价；③离线：没网也能用。但注意：笔记本跑的是27B小模型，能力比云端2.4万亿Max弱——本地+云端混合才是最佳实践。", takeaway:"笔记本可运行=本地部署门槛大降——隐私数据用本地，重活用云端。"},
      {section:"游戏", emoji:"🦑", title:"克苏鲁游戏三连发是什么？为什么值得关注？", content:"8/18-21一周内三款克苏鲁题材游戏密集登场：沉没之城2（8/18发售·生存恐怖·MC79）、命运石之门重启（8/20·重制满分）、诡秘之主（8/21·公测）。这说明克苏鲁从【小众文学】进化为【主流游戏品类】——游戏公司集体押注悬疑/克系题材。对玩家：一周三连发=选择多；对从业者：内容多元化趋势。", takeaway:"克系三连发=题材主流化信号——游戏行业的内容风向标。"},
      {section:"求职", emoji:"💼", title:"AI原生岗位是什么？为什么是求职新机会？", content:"美团2027校招新增十余种AI原生岗位——【AI原生岗位】=从岗位设计起就以AI为核心能力要求的新岗位（AI产品经理/AI运营/AI训练师等）。与你目标岗位的关系：AI产品运营/增长运营就是典型的AI原生岗位——需求同比+87.7%，供需比5.1:1。门槛：本科即可，比算法岗更早入行。", takeaway:"AI原生岗位=以AI为核心的新岗位类别——你的职业定位正处需求中心。"},
      {section:"理财", emoji:"🏦", title:"ETF天量买入是什么信号？", content:"8/19大跌尾盘四大ETF天量爆买385亿——ETF（指数基金）天量=机构级资金在借道指数基金抄底。类比：散户直接买股票（像自己去买菜），机构买ETF（像包下整个菜市场）。历史经验：ETF放量往往是政策支持的信号窗口。对小白：这也解释了为什么定投ETF比选个股更适合——机构都在用指数工具。", takeaway:"ETF天量=机构抄底信号——指数工具是小白参与市场的正确姿势。"},
      {section:"健身", emoji:"💪", title:"肩部训练为什么重要？瘦子练肩的秘诀", content:"肩部是【衣架子】——宽肩=显壮显高，170cm/60.65kg偏瘦体型最该练的就是肩。周三肩+腹训练：哑铃推举（三角肌前中束）、侧平举（中束·显宽关键）、悬垂举腿（腹）。要点：侧平举重量宁轻勿重（重量大了会借力耸肩）、动作慢而稳、顶峰收缩1秒。每周2次肩部训练，3个月能明显看到肩宽变化。", takeaway:"瘦子变壮的捷径=练肩——侧平举是显宽的王牌动作。"},
      {section:"饮食", emoji:"🥗", title:"暴雨天（倒水模式）饮食要注意什么？", content:"广州倒水模式（湿度98%）：①防潮——米面干货密封罐+干燥剂，否则霉变；②减少外卖——暴雨配送可能被淋/变质，宅家备餐更安心；③补水不能停——湿度大≠不缺水，空调房+出汗双流失，每天≥2.5L；④清淡高蛋白——鸡胸肉/清蒸鱼+糙米饭照旧，结石预防（柠檬水+控草酸）不变。", takeaway:"倒水模式饮食=防潮+备餐+照常补水——别让暴雨打乱健康节奏。"},
      {section:"影视", emoji:"🎬", title:"七夕档是什么？为什么票房能破2亿？", content:"七夕档=以七夕情人节为核心的档期（今年8/19）——情侣观影刚需+爱情片/口碑片扎堆。2026七夕档破2亿，龙餐馆居首。档期逻辑：节假日=流量高峰=排片倾斜。对内容行业：档期是放大器——好电影遇到好档期=票房起飞；对观众：七夕档白天场次人少价低，错峰观影更划算。", takeaway:"七夕档=节假日流量放大器——错峰观影性价比更高。"},
      {section:"生活", emoji:"⛈️", title:"倒水模式出行安全清单", content:"广州未来一周倒水模式（或有2个新台风）：①出门——折叠伞+防水鞋+避开低洼积水路段；②骑行——避开隧道下穿/立交桥底（易积水）；③雷雨——不在树下/广告牌/电线杆下停留；④防潮——湿度98%衣物放干燥剂，食物密封；⑤出行计划——台风影响时段尽量不安排海边/山区活动。", takeaway:"倒水模式安全=避水+避雷+防潮——伞不离身，行程留缓冲。"}
    ],
    "2026-09-02": [
      {section:"股市", emoji:"📊", title:"十字星是什么？为什么今天沪指收十字星？", content:"9/2沪指收阳十字星——【十字星】=开盘价≈收盘价的K线形态，多空力量暂时平衡。今天早盘沪指一度跌0.82%，午后拉回→说明空头砸盘被多头接住，但多头也没力量拉上去→市场在观望。十字星常出现在震荡行情中，预示【方向选择】——等放量突破再判断方向。类比：拔河双方僵持不下，绳子几乎不动。", takeaway:"十字星=多空平衡+方向选择前兆——放量方向明确再动。"},
      {section:"股市", emoji:"📉", title:"缩量调整是什么意思？要不要慌？", content:"9/2半日成交1.21万亿、缩量1403亿——【缩量调整】=下跌但成交额减少。为什么是好事：抛压不重（想卖的人不多），只是没人接盘所以阴跌→健康消化，不是恐慌出逃。对比：放量暴跌才危险（大量人抢着卖）。9月开局缩量调整=8月反弹后的正常消化。对小白：缩量调整不慌，放量暴跌才警惕。", takeaway:"缩量调整=抛压不重健康消化——放量暴跌才是危险信号。"},
      {section:"AI", emoji:"🎤", title:"端侧AI是什么？和云端AI有什么区别？", content:"科大讯飞9/1开源端侧模型——【端侧AI】=直接在手机/车机/耳机上本地运行的AI，数据不出设备、离线可用、响应快。云端AI=把数据传到服务器计算（能力更强、更新快，但延迟+隐私顾虑）。类比：端侧=随身计算器（快但简单），云端=去银行柜台办业务（慢但服务全）。现在端侧+云端混合是主流架构——简单任务端侧跑，重活传云端。", takeaway:"端侧AI=本地离线推理——隐私好延迟低；云端=能力大更新快——混合才是最佳实践。"},
      {section:"AI", emoji:"🏦", title:"算力锁定是什么？Anthropic 350亿协议在锁什么？", content:"Anthropic据报达成350亿美元算力协议（与Nvidia投资Lambda）——【算力锁定】=头部AI公司提前几年锁定GPU供给。为什么？算力=AI时代的地产：AI公司训练模型必须用GPU，供不应求→先签长约锁定产能，不然对手买走了自己就没算力用。类比：好地段的房子先囤下来。这验证了AI算力需求远未见顶→算力产业链确定性增强。", takeaway:"算力锁定=提前锁定GPU产能——算力=AI时代的地产，需求远未见顶。"},
      {section:"求职", emoji:"💼", title:"金九银十是什么？为什么9月投递效果最好？", content:"金九银十=9-10月的招聘与消费旺季。招聘侧：①企业年度编制盘点后9月集中释放岗位；②秋招（2027届）全面开启；③社招需求季节性放大。所以9月是全年投递窗口最大的月份——岗位多、竞争相对均衡。你的策略：9月每周投递10-15家，比8月更密集；作品集+行业观察准备好，差异化拿面试。", takeaway:"金九银十=全年最大求职窗口——9月每周投10-15家，差异化取胜。"},
      {section:"游戏", emoji:"🎮", title:"影之刃零为什么值得期待？国产3A的里程碑", content:"影之刃零预售持续中（268元起·10/29发售）——虚幻5暗黑武侠3A，甄子丹出任动作监制。为什么是里程碑：继《黑神话：悟空》后国产3A第二波——从【能不能做出来】到【怎么卖好】的商业化验证。预售数据=市场信心的试金石。对玩家：国产3A质量对标国际大作的希望；对行业：验证国产单机商业闭环。", takeaway:"影之刃零=国产3A商业化试金石——10/29发售见分晓。"},
      {section:"健身", emoji:"💪", title:"增肌期为什么要加重？渐进超负荷是什么？", content:"适应期（1-6周）建立动作模式，增肌期（7-12周）开始【渐进超负荷】——每两周微增2.5-5kg负重或增加1组。为什么：肌肉适应了当前重量就不长了——需要持续施加【超出适应】的刺激才继续增长。类比：举哑铃像爬楼梯，每两周多上一级。注意：加重宁慢勿快，动作变形=白练+受伤风险。", takeaway:"渐进超负荷=持续加重刺激——每两周微增2.5-5kg，动作标准优先。"},
      {section:"饮食", emoji:"🥗", title:"9月换季饮食要注意什么？增肌期怎么吃够？", content:"9月换季+增肌期（第8周）：①热量盈余跟上——增肌期每天2600-2800kcal，蛋白质≥130g（鸡胸肉/鱼/蛋），训练日加一餐；②换季食材——秋葵/山药/莲藕（低草酸+润燥），冬瓜/丝瓜仍在季；③补水不变——空调房干燥+湿度下降都是隐形脱水，每天≥2.5L+柠檬水（防结石）；④备餐照旧——周末卤鸡胸肉分装冷冻。", takeaway:"增肌期=热量盈余+蛋白质≥130g——换季食材润燥，补水防结石不变。"},
      {section:"影视", emoji:"🎬", title:"暑期档收官破124亿，为什么还要关注9月新片？", content:"2026暑期档收官：总票房破124亿。但更值得关注的是9月——近40部影片定档（动作/惊悚/喜剧/悬疑），从暑期档平滑过渡到国庆档。为什么重要：①内容供给不断档→大盘热度延续；②多类型齐发→观众选择多；③金九银十内容旺季+影院活动（会员日/票补）→观影性价比高。对内容从业者：档期平滑=内容排期策略的教科书。", takeaway:"暑期档收官≠内容降温——9月近40部新片接棒，金九银十内容旺季。"},
      {section:"生活", emoji:"🍂", title:"9月换季的健康管理清单", content:"10月7日（周三）广州：①天气——沙德尔影响减弱、雨势逐步减弱，但局部仍有暴雨+新台风消息，伞照带；②健康——昼夜温差增大，早晚添衣、空调房备外套，防换季感冒；③过敏——秋季花粉/尘螨过敏高发，鼻炎患者备药；④作息——开学季/工作节奏恢复，睡眠固定7-8小时；⑤运动——天气转好，户外快走/骑行恢复。", takeaway:"9月换季=温差+过敏+作息三件事——早晚添衣、备过敏药、固定睡眠。"}
    ],
    "2026-08-29": [
      {section:"股市", emoji:"📈", title:"指数跌、个股涨的分化行情是怎么回事？", content:"8/28沪指-0.11%但超3000只个股上涨——这就是【分化行情】。原因：指数是权重股（茅台/银行/半导体龙头）按市值加权算的平均数，权重股跌→指数跌；但中小票普遍上涨→个股涨。所以看市场别只看指数——【涨跌家数】才是市场真实的温度计。分化的本质是资金在板块间轮动（这周从半导体/医药流向农业/化工）。", takeaway:"看市场看涨跌家数不看指数——分化行情是常态，板块轮动是主线。"},
      {section:"AI", emoji:"🐬", title:"GLM-5.3-Flash开源意味着什么？", content:"智谱正式开源GLM-5.3-Flash多模态模型——定价仅为Claude Opus 4.8的1/40。之前国产开源是DeepSeek（文本强但无图像）+Qwen（有视觉）双雄，GLM加入后变【三足鼎立】。多模态=能看图理解图——这是DeepSeek的短板，GLM补齐了。对普通用户：多模态AI的成本降到原来的几十分之一，免费平替更多了。", takeaway:"GLM开源=国产开源三足鼎立——多模态能力进入白菜价时代。"},
      {section:"AI", emoji:"🟢", title:"英伟达财报为什么是全球AI风向标？", content:"英伟达8/28公布FY27 Q2财报：营收翻倍、FY28营收指引+70%——它是全球AI算力【卖铲人】，几乎所有AI公司（OpenAI/DeepSeek/智谱）训练模型都要买它的GPU。它的财报=全球AI投入的【体检报告】：营收翻倍说明AI公司在疯狂买算力→AI行业在扩张。指引+70%说明扩张远未见顶。对从业者：AI行业处于扩张期=岗位机会多。", takeaway:"英伟达=AI卖铲人——它的财报是判断AI行业景气度的最硬指标。"},
      {section:"求职", emoji:"💼", title:"AI资本化是什么？为什么IPO利好求职？", content:"Anthropic拟募资1300亿美元IPO（超SpaceX）——这就是AI资本化：AI公司从融资烧钱阶段走向上市融资阶段。IPO拿到钱→扩招团队→岗位供给放大。逻辑链：AI公司融资/上市→有钱→扩招→你投递的岗位变多。当前AI公司普遍在扩张期（英伟达指引+70%=行业需求旺盛）→AI应用层岗位（产品/运营/增长）确定性最高。", takeaway:"AI资本化=AI公司有钱扩招——IPO潮是求职的顺风车。"},
      {section:"理财", emoji:"💰", title:"定投浮盈后要不要止盈？", content:"8月A股反弹，定投沪深300/科创50的份额已有浮盈。止盈逻辑：①涨幅大（单月+15%以上）的份额分批止盈落袋，锁定利润；②涨幅小的继续持有；③定投不停——止盈≠停投，落袋的利润可以加码低位份额。简单规则：浮盈超20%减1/3，超30%再减1/3，留底仓吃长期。止盈落袋的钱，比账面浮盈更让人安心。", takeaway:"浮盈20%止盈1/3，30%再止盈1/3——落袋为安，定投不停。"},
      {section:"游戏", emoji:"🐑", title:"克苏鲁MMO是什么体验？诡秘之主为什么值得关注？", content:"《诡秘之主》8/21已公测——UE5开放世界MMO（10亿研发）。克苏鲁=不可名状的恐惧，MMO=大型多人在线。游戏把原著【22条神之途径+SAN值机制】做进世界观：你扮演序列途径的非凡者，在蒸汽朋克+克苏鲁世界里探索。原著党体验：读过的设定变成可玩的世界；非原著党：当成硬核奇幻MMO也能入坑。国产大制作MMO少见，10亿研发规模是背书。", takeaway:"诡秘之主=克苏鲁+MMO的国产10亿级尝试——原著设定直接可玩。"},
      {section:"健身", emoji:"💪", title:"为什么恢复日也是训练的一部分？", content:"适应期第6周收尾，周末是恢复日（泡沫轴+拉伸+快走）。肌肉增长公式：训练（撕裂）→恢复（修复+超量增长）→变强。只练不恢复=只破坏不建设，越练越弱。主动恢复四件套：①泡沫轴滚压（放松筋膜）②全身静态拉伸（每个部位30秒）③快走30分钟（促进血液循环送营养）④睡够7-8小时（生长激素分泌高峰）。下周进入增肌期——恢复习惯现在就要养好。", takeaway:"恢复是增肌的一半——泡沫轴+拉伸+睡眠，周末认真恢复。"},
      {section:"饮食", emoji:"🥗", title:"台风天为什么更要注意备餐和防潮？", content:"台风沙德尔影响周末：①防潮——湿度高，米面干货不密封会霉变（黄曲霉素致癌），密封罐+干燥剂必备；②减少外卖——暴雨配送可能被淋/变质，提前卤好鸡胸肉分装冷冻；③补水照常——雷雨天+空调房双脱水，每天≥2.5L；④青菜当天买当天吃（放久易烂）。台风天是检验厨房管理能力的时候。", takeaway:"台风天三件事：防潮密封、提前备餐、照常补水。"},
      {section:"影视", emoji:"🎬", title:"暑期档破120亿说明什么？", content:"2026暑期档总票房破120亿元、超去年全年——电影消费大盘强势复苏。意义：①消费者愿意为内容付费（观影是线下消费刚需）②内容行业景气度回升→影视/文娱公司营收改善→相关岗位（内容运营/宣发/影院管理）机会增多。结合B站净利润大增55%（AI提效），内容行业的AI化转型也在加速——懂内容+懂AI=文娱行业新宠。", takeaway:"暑期档破纪录=内容消费复苏——文娱行业+AI应用双机会。"},
      {section:"生活", emoji:"⛈️", title:"台风天出门的安全清单", content:"台风沙德尔8/29-30影响广东：①出门三件套——折叠伞+防水鞋+避开低洼积水路段（绕行隧道下穿/立交桥底）；②雷雨安全——不在树下/广告牌/电线杆下停留；③海边/山区活动暂停（风大浪高+山体滑坡风险）；④通勤预留缓冲时间（雨天交通慢30%）；⑤手机充满电+带充电宝（暴雨可能停电）。台风天宁可宅家，出门必看雷达图。", takeaway:"台风天安全=避水+避雷+避风——出门看雷达图，宅家最稳。"}
    ],
    "2026-08-16": [
      {section:"股市", emoji:"📅", title:"看盘为什么要分日线、周线？", content:"【周期决定视角】。日线=一天的价格变化，噪音大（一个利好一个利空就大起大落）；周线=一周的收盘点连线，过滤掉短期噪音，反映真实趋势。看大盘先看周线定方向，再看日线找买卖点。", takeaway:"日线看买卖点，周线看方向——别被单日红盘骗了。"},
      {section:"AI", emoji:"🔓", title:"开源权重(Open-weight)到底是什么？", content:"Qwen3.8-27B 8/15正式开源——【开源权重】=把训练好的模型参数（权重文件）公开发布，任何人都能下载、部署、微调。类比：开源权重=公开菜谱+免费食材，你可以自己开餐厅（本地部署）不用交加盟费。开源的意义：①数据不出域（安全）②成本趋近0（本地跑）③全球开发者一起改进。", takeaway:"开源权重=可下载可部署的模型文件——AI民主化的基础。"},
      {section:"理财", emoji:"⚡", title:"峰谷定价：DeepSeek涨价背后的商业逻辑", content:"DeepSeek 8/17起采用【峰谷定价】——高峰时段（工作日白天）输出价格涨到27元/百万tokens（约4.5倍），空闲时段是高峰一半。类比：高铁票分高峰/平峰票价。为什么涨价？V4-Flash单日80亿Token用量把服务器挤爆了——【烧钱换规模】行不通了，转向【价值定价】。", takeaway:"峰谷定价=用价格引导错峰使用——AI从业者的成本必修课。"},
      {section:"游戏", emoji:"🏆", title:"Steam畅销榜是什么？为什么登顶很重要？", content:"Steam畅销榜=Steam平台按销售额实时排名的榜单。影之刃零预售开启后登顶——说明【真金白银购买】的用户量最大，比愿望单（只是感兴趣）更有含金量。对游戏公司：预售登顶=回笼资金+验证定价+营销热点；对玩家：畅销榜=大家用钱投票的结果，踩坑概率低。", takeaway:"畅销榜=用钱投票的热度榜——比愿望单更真实。"},
      {section:"求职", emoji:"💼", title:"周末求职该做什么？为什么不是投简历？", content:"周日HR不处理简历（周一才集中看），所以周日投递=被淹没。周末的正确姿势是【备战】：①刷新简历；②准备打招呼语；③写作品集/行业观察短文；④定投递计划（周一9:30-11:00投3家）。周一黄金窗口一击即中，比周日乱投10家有效。", takeaway:"周末备战、周一出手——投递时机比投递数量更重要。"},
      {section:"健身", emoji:"🧘", title:"为什么增肌需要【恢复日】？", content:"肌肉不是练大的，是【恢复】大的——训练撕裂肌纤维→休息时超量恢复→肌肉变粗。天天练同一部位=一直在撕裂没时间恢复=越练越弱。周日主动恢复：泡沫轴放松+全身拉伸+快走30分钟，促进血液循环加速恢复。", takeaway:"训练是刺激，恢复才是生长——每周至少1天主动恢复。"},
      {section:"饮食", emoji:"💧", title:"闷热天为什么更容易缺水？怎么喝才对？", content:"35°C闷热+高湿度，人体靠出汗散热——每小时可出汗1-2L，肉眼看不见的【隐性出汗】也在流失水分。错误喝法：口渴才喝（已经缺水2%了）。正确喝法：①每天≥2.5L分散喝（每小时约200ml）；②柠檬水最佳（柠檬酸抑制草酸钙结晶）；③看尿液颜色判断。", takeaway:"不渴也要喝——每小时200ml，看尿液颜色自检。"},
      {section:"影视", emoji:"🎬", title:"点映和改档是什么？电影排片的门道", content:"点映=正式上映前在部分影院提前放映（先看口碑再定档）；改档=原定日期推迟/提前（避开与强片正面竞争）。排片逻辑：大档期是【零和博弈】——同期强片多，弱片就被挤出排片。改档不是怂，是商业理性。", takeaway:"点映=试水，改档=避战——排片是零和博弈。"},
      {section:"理财", emoji:"🎮", title:"事件催化：游戏板块为什么会突然涨？", content:"事件催化=某个具体事件（发售/公测/财报）引爆板块行情。逻辑链：事件→预期→资金→股价。但注意：①事件落地前涨预期，落地后【利好出尽】可能跌；②散户能买到的信息往往已是半山腰。事件催化适合【提前埋伏+及时止盈】，不适合追高。", takeaway:"事件催化=预期先行——提前埋伏、落地止盈，别追高。"},
      {section:"生活", emoji:"⛈️", title:"广州雷雨天气出门要注意什么？", content:"广州8月午后（14-17点）雷阵雨高发：①随身带折叠伞（晴雨两用）；②雷雨时避开大树/广告牌/电线杆；③打雷时别在户外用手机；④雨后路面湿滑+积水，走路防滑防漏电；⑤雨天通勤提前30分钟出门。", takeaway:"雷雨天三避：避树、避水、避金属——伞不离身。"}
    ],
    "2026-08-15": [
      {section:"股市", emoji:"🧠", title:"为什么指数涨了，我的股票却在跌？", content:"【指数≠个股】。沪指是几百只权重股按市值加权算出的平均数——茅台、银行、中石油涨，指数就红；但4000多只股票里可能有3000只在跌。看到【沪指+0.01%】别以为市场好，要看【涨跌家数】：2400涨3000跌=赚指数不赚钱，权重股撑面子，中小票在跌。", takeaway:"看大盘先看【涨跌家数】再看【指数】——指数红不一定赚钱。"},
      {section:"股市", emoji:"📊", title:"缩量上涨意味着什么？", content:"成交额是市场的【参与度】。缩量上涨（指数涨但成交额大幅减少）=大家都在观望，只有少数资金拉权重股，没有新增资金进场。这种上涨【不牢靠】——随时可能回落。放量上涨才是真突破。今天两市缩量16%，说明市场还在犹豫。", takeaway:"放量涨=真突破，缩量涨=虚涨，追高风险大。"},
      {section:"健身", emoji:"💪", title:"瘦子增肌最容易犯的3个错", content:"①只练不吃：不增热量摄入，练再多也不长肉——增肌期每天多吃300-500kcal；②天天练同一部位：肌肉在休息时生长，同一肌群需48小时恢复；③动作不标准急着加重：先用轻重量把动作做标准（深蹲/卧推/划船），再每两周加2.5-5kg。你170cm/60.65kg，先吃够+动作标准，比冲重量重要。", takeaway:"增肌=热量盈余+充足恢复+动作标准，缺一不可。"},
      {section:"AI", emoji:"🤖", title:"大模型到底是什么？10分钟建立底层认知", content:"大模型=读了整个互联网的超级预测器。它做的只有一件事：根据上文预测下一个字。你问【今天天气】，它不是在查数据库，而是在按概率生成最像正确答案的句子。为什么它【懂】？训练时看了海量文本学会了规律。为什么【胡说】？它在编造最合理的回答而非查证事实——这就是幻觉。", takeaway:"大模型=概率生成器不是知识库——重要信息要交叉验证。"},
      {section:"AI", emoji:"🌐", title:"开源vs闭源：AI未来的路线之争", content:"闭源（GPT/Claude）=私家菜馆：菜好吃但不给菜谱，想吃必须花钱。开源（DeepSeek/Qwen）=公开菜谱：可下载、研究、改进、自己部署。开源重要：①数据不出域（企业省钱安全）；②全球开发者一起改进；③防AI能力垄断。中国押注开源=后发者打破技术垄断的武器。", takeaway:"开源vs闭源不是技术优劣，是【生态路线】之争——面试必讲。"},
      {section:"购车", emoji:"🔋", title:"买电车先看这5个参数，别被销售忽悠", content:"①续航：标称×0.7≈真实续航（高速/空调打7折）；②充电功率：家桩7kW充8小时，快充100kW半小时到80%；③电池：磷酸铁锂便宜耐用vs三元锂能量密度高，南方选铁锂够用；④智驾：L2够日常，别为用不上的L3多花5万；⑤保值率：前3年贬值最快，电车3年保值率50-60%。", takeaway:"先定预算和场景再选车——参数是筛选工具不是理由。"},
      {section:"购房", emoji:"🏙️", title:"首付15%是什么概念？广州买房账本", content:"2026广州首套首付15%史上最低。增城1.4万/平×80平=112万，首付15%=16.8万，贷95万30年利率3.4%，月供约4200元。但别忘了：税费+中介+装修≈10万；月供≤收入40%；期房有烂尾风险。首付低≠买得起，要算【全周期成本】。", takeaway:"买房算三笔账：首付+月供+税费装修——月供才是长期承诺。"},
      {section:"饮食", emoji:"💧", title:"易结石体质夏天怎么喝水？", content:"广州37°C+出汗多=尿液浓缩，草酸钙结晶风险飙升。正确喝法：①每天≥2.5L分次喝（每小时200ml）；②柠檬水最佳——柠檬酸抑制草酸钙结晶；③避开高草酸食物：菠菜/苋菜/浓茶/巧克力/花生；④少喝含糖饮料（果糖促尿酸）；⑤睡前喝一杯（夜间尿液最浓缩）。", takeaway:"结石预防=足量分散喝水+柠檬水+控草酸——喝水是最便宜的预防药。"},
      {section:"求职", emoji:"💼", title:"为什么周二到周四上午投简历回复率最高？", content:"HR工作节奏：周一处理上周积压+开会，周五准备周末+收尾。周二-周四上午9:30-11:00是HR集中处理简历的黄金窗口——此时投递的简历会出现在列表顶部，且HR心态放松愿意细看。周一投会被淹没，周五投会被压到下周一。", takeaway:"投递黄金窗口=周二至周四9:30-11:00——比多投5家更有效。"},
      {section:"理财", emoji:"💰", title:"定投是什么？为什么小白从沪深300开始？", content:"定投=固定时间固定金额买同一基金，不看涨跌。沪深300=中国最大的300家公司（茅台/宁德/招行等），代表中国经济整体。为什么适合小白：①分散风险（300家公司不押注单一股票）；②无需择时（涨也买跌也买，摊平成本）；③门槛低（10元起）。长期看，经济在增长，指数就会向上。", takeaway:"小白理财第一步：定投沪深300指数基金——简单、分散、长期有效。"}
    ]
  }
};

// ===== Agent × 大模型 组合评分（为你量身推荐）=====
// 评分维度：编程能力 / 性价比 / 中文能力 / 生态成熟度 / 速度，各100分制
// 综合 = 编程40% + 性价比25% + 中文15% + 生态10% + 速度10%
var AGENT_STACKS = {"updated": "2026-12-27", "description": "常用 Agent（Claude Code / Codex / DeepSeek Harness / Cursor）+ 大模型的组合评分 · 针对钟锐的实际使用场景（日常编程 + 求职 + AI 学习）· <b>12/15 整理</b>：按最新模型重做组合（新增 V4.1-Flash-1214 / GPT-6.3 Astra / Sonnet 5.5 / Opus 5.5 / Fable 5.2 / Qwen4-35B-A3B / Grok 4.7），移除已下线的 V4-Flash / Sonnet 4.6 / Opus 5 / GPT-5.6 Sol / GPT-6 Astra / Qwen3.8-27B · 12/15 20:55 按「十项全能」复核：Codex×GPt-6.3 Astra 综合上调到 95，DeepSeek 系组合下调（长时限任务分数偏低） · 12/24 更新：Sonnet 5.6 / Opus 5.6 / Mythos 5.2 / Kimi K3.1 Pro / Qwen4 Max / GPT-6.1 Sol / Mistral 5 Flash · 12/27 核对：无新增可用的普遍模型（GPT-Ada/Cyber 为邀请制），组合不变。", "stacks": [{"agent": "DeepSeek Harness", "model": "DeepSeek V4.1-Flash-1214", "emoji": "🐳", "score": {"编程": 92, "性价比": 97, "中文": 96, "生态": 80, "速度": 91}, "综合": 89, "monthly_cost": "¥0-20（API）/ 本地部署免费", "monthly_cost_note": "12/14 更新·价格与调用方式不变·官方 Harness 原生适配", "pros": "12/14 版强化自主操作电脑（Computer Use）·支持 Harness / Codex / Claude Code / OpenCode·CUA 后端 DSH CUA / Codex CUA / Trycua·5520亿 MoE·1M 上下文·缓存便宜", "cons": "长上下文性能下降·多步任务本代才强化，需自己实测", "best_for": "⭐ 日常主力·多步 Agent / 电脑操作·成本敏感·中文环境", "verdict": "⭐ 主力升级：官方全家桶 + 12/14 新能力，建议本周实测替换"}, {"agent": "Codex", "model": "GPT-6.3 Astra", "emoji": "🚀", "score": {"编程": 94, "性价比": 80, "中文": 84, "生态": 92, "速度": 88}, "综合": 95, "monthly_cost": "ChatGPT Plus/Pro（API $8/$40）", "monthly_cost_note": "标准 $8/$40；>272K 输入 $16/$60；Fast 2 倍", "pros": "持久模式最长 24h（Codex / Responses API）·原生音视频输入·1.05M 上下文·API 提速 25%", "cons": "贵·长上下文费率翻倍·安全护栏偏严", "best_for": "长程任务·音视频多模态·长时迭代", "verdict": "⭐ 重活与长程任务的首选；日常高频仍用 Flash"}, {"agent": "Claude Code", "model": "Claude Sonnet 5.6", "emoji": "🟠", "score": {"编程": 90, "性价比": 88, "中文": 82, "生态": 92, "速度": 88}, "综合": 86, "monthly_cost": "$20/月（Claude Pro）/ API $2/$10", "monthly_cost_note": "中端价格·代码能力强", "pros": "Terminal-Bench 4.0 高·1M 上下文·生态最成熟", "cons": "价格仍是 Flash 的几十倍", "best_for": "代码质量要求高的日常主力", "verdict": "稳定选择：预算够就上"}, {"agent": "DeepSeek Harness", "model": "Qwen4-35B-A3B", "emoji": "🔷", "score": {"编程": 80, "性价比": 97, "中文": 90, "生态": 78, "速度": 88}, "综合": 87, "monthly_cost": "开源免费（本地部署）", "monthly_cost_note": "12/4 开源·350亿 MoE·30亿激活·1M 上下文", "pros": "本地/隐私·笔记本可跑·原生多模态", "cons": "35B 级别能力上限低于旗舰", "best_for": "本地 / 隐私任务·成本优先", "verdict": "值得配一套本地备选"}, {"agent": "Claude Code", "model": "DeepSeek V4.1-Flash-1214", "emoji": "🐳", "score": {"编程": 88, "性价比": 97, "中文": 93, "生态": 84, "速度": 90}, "综合": 85, "monthly_cost": "按 API 用量（≈¥0-20）", "monthly_cost_note": "12/14 版官方列为 Claude Code 支持框架", "pros": "便宜·中文强·官方适配", "cons": "生态不如 Claude 原生", "best_for": "省钱主力·中文场景", "verdict": "预算有限时的主力替代"}, {"agent": "Claude Code", "model": "Claude Opus 5.6", "emoji": "🔶", "score": {"编程": 95, "性价比": 70, "中文": 82, "生态": 92, "速度": 68}, "综合": 80, "monthly_cost": "$100/月（Max）/ API $4/$20", "monthly_cost_note": "重活专用", "pros": "AA 59.1·长任务知识工作强", "cons": "慢·贵", "best_for": "重活专用·低频使用", "verdict": "重活专用，日常别烧钱"}, {"agent": "Claude Code", "model": "Claude Mythos 5.2", "emoji": "🎭", "score": {"编程": 96, "性价比": 55, "中文": 82, "生态": 92, "速度": 62}, "综合": 74, "monthly_cost": "按 API 用量（$8/$40）", "monthly_cost_note": "单任务成本 $49.98（Terminal-Bench 4.1）", "pros": "AA 64.8 榜首", "cons": "最贵", "best_for": "最难任务·一次性深度分析", "verdict": "只在真的难时用"}, {"agent": "DeepSeek Harness", "model": "DeepSeek V4-Pro", "emoji": "🧠", "score": {"编程": 86, "性价比": 86, "中文": 93, "生态": 78, "速度": 74}, "综合": 86, "monthly_cost": "开源免费（本地部署）", "monthly_cost_note": "1.6T MoE / 49B 激活", "pros": "复杂推理·本地私有化", "cons": "慢·需要硬件", "best_for": "重活（复杂推理）·本地部署", "verdict": "重活备选"}, {"agent": "Codex", "model": "DeepSeek V4.1-Flash-1214", "emoji": "🐳", "score": {"编程": 88, "性价比": 97, "中文": 93, "生态": 82, "速度": 90}, "综合": 84, "monthly_cost": "按 API 用量（≈¥0-20）", "monthly_cost_note": "12/14 版官方列 Codex 为支持框架", "pros": "便宜·Codex 官方支持", "cons": "生态不如 GPT 原生", "best_for": "省钱·Codex 用户", "verdict": "省钱替代"}, {"agent": "Codex", "model": "GPT-6.1 Sol", "emoji": "🌙", "score": {"编程": 82, "性价比": 90, "中文": 80, "生态": 88, "速度": 88}, "综合": 85, "monthly_cost": "免费（网页）/ API 低", "monthly_cost_note": "免费备胎", "pros": "不用花钱", "cons": "能力上限有限", "best_for": "免费备胎·轻量任务", "verdict": "免费备胎"}, {"agent": "Cursor", "model": "Grok 4.7", "emoji": "⚡", "score": {"编程": 88, "性价比": 90, "中文": 84, "生态": 86, "速度": 88}, "综合": 87, "monthly_cost": "$2/$6（API）或 Cursor 订阅", "monthly_cost_note": "500K 上下文·可配置推理", "pros": "便宜·工具调用强·第三方支持广", "cons": "安全评分偏低", "best_for": "Cursor 里做主力", "verdict": "Cursor 用户可试"}, {"agent": "Cursor", "model": "DeepSeek V4.1-Flash-1214", "emoji": "🐳", "score": {"编程": 88, "性价比": 97, "中文": 93, "生态": 80, "速度": 90}, "综合": 84, "monthly_cost": "$20/月（Cursor）/ API 用量", "monthly_cost_note": "VS Code 用户顺手", "pros": "便宜·中文强", "cons": "Cursor 集成需配置", "best_for": "VS Code / Cursor 用户", "verdict": "顺手选择"}, {"agent": "Claude Code", "model": "Kimi K3.1 Pro", "emoji": "🌙", "score": {"编程": 82, "性价比": 84, "中文": 92, "生态": 78, "速度": 75}, "综合": 84, "monthly_cost": "$3/$15", "monthly_cost_note": "2.8T·1M 上下文·开放权重", "pros": "中文好·长上下文", "cons": "综合不如 Qwen4/DeepSeek", "best_for": "中文备选", "verdict": "备选"}, {"agent": "DeepSeek Harness", "model": "Qwen4 Max", "emoji": "🔷", "score": {"编程": 84, "性价比": 86, "中文": 90, "生态": 80, "速度": 72}, "综合": 85, "monthly_cost": "阿里云 API 用量", "monthly_cost_note": "2.4T MoE / 95B 激活·1M 上下文", "pros": "阿里生态·1M 上下文", "cons": "上一代（Qwen4 已开源）", "best_for": "阿里生态备选", "verdict": "可留作对照"}, {"agent": "Cursor", "model": "Mistral 5 Flash", "emoji": "🌬️", "score": {"编程": 60, "性价比": 98, "中文": 70, "生态": 70, "速度": 92}, "综合": 73, "monthly_cost": "开源可本地部署 / API 低价", "monthly_cost_note": "十项全能 36.9 分 / ¥3.0（全榜最低）", "pros": "开放权重·超低价·228 TPS", "cons": "绝对能力低（36.9）", "best_for": "批量/本地/超低价场景", "verdict": "便宜备选：能力有限，适合跑量"}], "recommendation": "💡 结论（12/24）：① <b>长时限/重活</b> = Codex × GPT-6.3 Astra（十项全能 92.1 第 1，¥23.9，综合 95）；② <b>中端性价比</b> = Claude Code × Sonnet 5.6（76.6 分 / ¥14.0，综合 86）；③ <b>日常省钱</b> = DeepSeek Harness × V4.1-Flash-1214（46.5 分 / 29.3 亿 token）；④ <b>本地/隐私</b> = Qwen4-35B-A3B（未参榜，开源）；⑤ <b>超低价</b> = Mistral 5 Flash（36.9 分 / ¥3.0，开放权重）；⑥ <b>最难任务</b> = Claude Code × Opus 5.6（89.9 第 2，但 ¥35.4）。", "checkedAt": "2026-12-27"};

var OPTIMIZATION_LOG = {
  date: "2026-10-20",
  total_suggestions: 115,
  total_implemented: 102,
  streak_days: 44,
    suggestions: [
    {id:1, cat:"已归档", title:"AI追踪板块周报自动生成", desc:"每周一自动汇总上周AI融资/模型发布/价格变动→已集成至INSIGHTS.ai-track周度总结", priority:"P1", status:"已完成"},
    {id:2, cat:"已归档", title:"cron更新后自动验证关键板块内容", desc:"检查DAILY_BRIEFING/INSIGHTS/PICKS非空+日期正确→daily_data.js增加校验注释标记", priority:"P1", status:"已完成"},
    {id:3, cat:"已归档", title:"黑暗模式下增加深蓝/墨绿配色微调", desc:"dark模式下增加navy(深蓝#1a1f3a)和teal(墨绿#0d3b3b)两种新的accent变体选项", priority:"P2", status:"已完成"},
    {id:4, cat:"已归档", title:"AI查询框增加历史搜索记录", desc:"localStorage存储最近10条查询+下拉快捷选择→侧边栏搜索框增强", priority:"P2", status:"已完成"},
    {id:5, cat:"已归档", title:"各板块增加热门标签快速筛选", desc:"首页分类卡片显示本周最热3个标签+点击筛选相关板块", priority:"P2", status:"已完成"},
    {id:6, cat:"已归档", title:"DAILY_BRIEFING卡片增加分享按钮", desc:"每条要闻卡片右下角增加【复制链接/分享到微信】按钮，方便转发讨论", priority:"P2", status:"已完成"},
    {id:7, cat:"已归档", title:"每日一词(DAILY_VOCAB)板块上线", desc:"10个跨领域术语(AI/金融/科技/数据/产品)+首页展示3个+换一批+查看全部+展开实例", priority:"P1", status:"已完成"},
    {id:8, cat:"已归档", title:"AI模型价格/能力实时对比表(百分制评分)", desc:"12款主流模型+同系列区分(Flash/Pro/Luna/Sol)+智能/性价比/速度百分制评分+最新调价标注+AI_MODEL_COMPARISON数据对象+index.html渲染表", priority:"P1", status:"已完成"},
    {id:9, cat:"已归档", title:"板块详情页增加【返回顶部】浮动按钮", desc:"长内容板块(INSIGHTS)阅读到底部后一键返回顶部→index.html L479已实现fabTop浮动按钮+scrollY>600触发", priority:"P2", status:"已完成"},
    {id:10, cat:"已归档", title:"知识库自动去重与合并", desc:"knowledge_base/每天新增文件自动与已有文件比对去重→scripts/dedup_kb.py实现跨日段落级去重(合并6处冗余)", priority:"P1", status:"已完成"},
    {id:11, cat:"已归档", title:"三层路由+18板块+悬浮渐变+密码锁", desc:"7/26-31完成", priority:"P0", status:"已完成"},
    {id:12, cat:"已归档", title:"GA+Claude双重更新+TOC+AI追踪", desc:"8/1-4完成", priority:"P0", status:"已完成"},
    {id:13, cat:"已归档", title:"待办详情+分享+语音+简历+练歌", desc:"7/29-8/3完成", priority:"P0", status:"已完成"},
    {id:14, cat:"已归档", title:"知识库1561条+全板块科普reasoning", desc:"7/27-8/4完成", priority:"P0", status:"已完成"},
    {id:15, cat:"已归档", title:"防崩机制+优化日记12/12", desc:"8/5完成", priority:"P0", status:"已完成"},
    {id:16, cat:"已归档", title:"TOC目录+AI价格+Prompt模板", desc:"8/5完成", priority:"P0", status:"已完成"},
    {id:17, cat:"已归档", title:"SpaceX崩盘专题+中国AI霸榜+谷歌重组+Meta Muse Code+L3国标专题", desc:"8/6每日更新全部INSIGHTS reasoning+DAILY_BRIEFING重写+PICKS全面刷新", priority:"P0", status:"已完成"},
    {id:18, cat:"已归档", title:"AI周报+暗色navy/teal配色+搜索历史+标签筛选+板块自验", desc:"8/6实现优化建议1-5", priority:"P0", status:"已完成"},
    {id:19, cat:"已归档", title:"PICKS动画/音乐/小说/游戏/电影/学习/AI追踪全面更新", desc:"8/6基于最新搜索结果→Re:Zero倒计时/天蚕土豆新书/Sandustry/八仙12亿/中国AI霸榜", priority:"P0", status:"已完成"},
    {id:20, cat:"已归档", title:"INSIGHTS 14板块全部更新reasoning科普格式", desc:"8/6所有板块增加🔍发生什么→🤔为什么→📊术语解释→💡启示四层科普", priority:"P0", status:"已完成"},
    {id:21, cat:"已归档", title:"知识库5板块新增2026-08-06日文件", desc:"8/6: ai/stock/news/movie/novel五个核心板块追加今日知识", priority:"P0", status:"已完成"},
    {id:22, cat:"已归档", title:"Grok 4.6发布+SpaceX反弹+DeepSeek涨价+Alphabet发债+英伟达降配五大专题", desc:"8/7每日更新全部INSIGHTS reasoning+DAILY_BRIEFING重写+PICKS全面刷新+VOCAB全新10词", priority:"P0", status:"已完成"},
    {id:23, cat:"已归档", title:"PICKS动画/音乐/小说/游戏/电影/学习/AI追踪全面更新8/7版", desc:"8/7: Stray Kids发售+去你的岛首映+大唐妖探明日上映+Grok 4.6发布+SpaceX Terafab", priority:"P0", status:"已完成"},
    {id:24, cat:"已归档", title:"INSIGHTS 17处日期+stock/ai-track/movie/news内容更新", desc:"8/7 stock reasoning重写(立秋+量价背离+DeepSeek涨价+英伟达HBM降配)", priority:"P0", status:"已完成"},
    {id:25, cat:"已归档", title:"DAILY_VOCAB全新10词(8/7版):HBM/量价背离/价值定价/Terafab等", desc:"覆盖科技(AI/HBM/Terafab/Post-training)+金融(量价背离/负FCF/战配/超额认购)+产品(价值定价/BE美学)", priority:"P0", status:"已完成"},
    {id:26, cat:"已归档", title:"板块详情页返回顶部浮动按钮确认", desc:"确认FAB已存在(index.html L479)且在section-detail视图正常工作——标记为已完成", priority:"P1", status:"已完成"},
    {id:27, cat:"设计优化", title:"AI对比表综合评分增加权益权重选项", desc:"当前综合=50%智能+35%性价比+15%速度·可考虑增加【生态/多模态/开源】等维度让评分更全面", priority:"P2", status:"已完成"},
    {id:28, cat:"数据优化", title:"Qwen3.8开源状态跟踪与数据更新", desc:"8/10千问预计开源Max+27B→需更新AI_MODEL_COMPARISON中开源状态/价格/benchmark数据·开源后价格可能调整", priority:"P1", status:"已完成"},
    {id:29, cat:"稳定性", title:"INSIGHTS编辑增加git备份安全机制", desc:"创建scripts/safe_edit.py——编辑前自动git stash备份→编辑后node语法校验→失败自动git checkout回滚→成功自动git stash drop。支持--no-git和--no-validate参数", priority:"P0", status:"已完成"},
    {id:30, cat:"内容优化", title:"网站版本号统一管理", desc:"修复三处版本号不一致：daily_data.js(SITE_VERSION=1.2.9✅)+index.html缓存破坏符(daily_data.js?v=1.2.4→1.2.9)+WEBSITE_GUIDE(1.2.8→1.2.9)", priority:"P1", status:"已完成"},
    {id:31, cat:"内容优化", title:"8/10知识库文件补充", desc:"新增4个知识库文件：novel(天蚕土豆开载/乌贼霸榜/克系扩张)+gaming(影之刃零倒计时/Big Walk94分/发售日历)+learning(Astra安全/中国开源/SpaceX财报/宇树招股书)+career(宇树IPO/AI安全岗/周一投递策略)", priority:"P1", status:"已完成"},
    {id:32, cat:"功能优化", title:"AI模型对比表增加【安全/对齐】评分维度", desc:"11款模型全部增加安全评分(Claude Opus 92分安全标杆→Grok 4.6仅62分)。评分标准：开源透明度+安全围栏+红队测试+对齐投入。table渲染新增安全列+scoring_guide补充安全说明+MODEL_SCORE_COLORS新增安全色彩(<70红色预警)", priority:"P2", status:"已完成"},
    {id:33, cat:"体验优化", title:"INSIGHTS板块增加【今日更新摘要】快速定位", desc:"daily_data.js新增INSIGHTS_TODAY_UPDATED变量声明今日更新板块。section-detail视图顶部增加📌今日更新标签行——当前板块高亮+点击标签跳转对应板块详情", priority:"P2", status:"已完成"},
    {id:34, cat:"内容优化", title:"PushPlus推送增加【今日重磅】头条标识", desc:"每日4次推送中，将当日最重要的1条资讯加🌟前缀突出显示——如影之刃零预售/龙餐馆首映/CoreWeave财报等重磅事件。提升推送信息层级可读性", priority:"P2", status:"已完成"},
    {id:35, cat:"功能优化", title:"INSIGHTS板块增加【今日热搜标签】快速定位行", desc:"每个INSIGHTS板块顶部summary后增加3-5个可点击的热搜标签(如#AI算力 #影之刃零 #龙餐馆)——点击跳转到对应DAILY_BRIEFING条目。提升板块间导航效率", priority:"P2", status:"已完成"},
    {id:36, cat:"工具优化", title:"daily_data.js每日编辑流程标准化为可复用脚本", desc:"当前每日更新依赖Python行内替换——虽有safe_edit.py但仅做备份校验。建议：创建scripts/daily_update.py模板——预设所有字段的替换位置→只需填入当日新值即可一键执行→减少人为出错概率", priority:"P1", status:"已完成"},
    {id:37, cat:"体验优化", title:"PICKS游戏板块增加【倒计时/预售/发售日】时间标签", desc:"游戏条目右侧显示【预售中🔥】【倒计时X天】【已发售✅】等时间状态标签——用户一眼看到哪些游戏正处于关键时间节点。影之刃零/诡秘之主/沉没之城2等均可受益", priority:"P2", status:"已完成"},
    {id:38, cat:"体验优化", title:"首页Dashboard增加【今日必看】置顶聚合卡片", desc:"在首页最顶部增加1个金色边框的聚合卡片——自动选取当日INSIGHTS_TODAY_UPDATED中最重要板块的核心结论(2-3行)+emoji。让首页一打开就有【今日最重要的事】而不是零散板块。类似Google Discover的Top Story", priority:"P2", status:"已完成"},
    {id:39, cat:"性能优化", title:"头像图片压缩：avatar.jpg 4.92MB→56KB", desc:"✅ 8/15已实施：用.NET System.Drawing等比压缩至400x533·JPEG质量82·4.92MB→56KB(压缩率98.9%)·备份avatar_original_backup.jpg。首页头像加载速度提升约90倍", priority:"P1", status:"已完成"},
    {id:40, cat:"体验优化", title:"求职板块增加每日投递打卡自动提醒联动", desc:"✅ 8/15已实施：求职中心新增【今日投递进度】进度条——自动计算本周投递数vs周目标(读personal_config.job.weekly_target)+显示还差X家+黄金窗口提示", priority:"P2", status:"已完成"},
    {id:41, cat:"内容优化", title:"AI对比表增加开源权重/生态维度细则", desc:"✅ 8/15已实施：scoring_guide补充生态/多模态/开源三维度0-100打分细则+权益权重用法公式（综合=智能50%+权益25%+速度15%+性价比10%）", priority:"P2", status:"已完成"},
    {id:42, cat:"功能优化", title:"知识库搜索增加结果高亮+相关度排序优化", desc:"✅ 8/15已实施：search.html新增highlight()函数——关键词命中<mark>高亮+HTML转义防XSS+keyword/info双字段高亮", priority:"P2", status:"已完成"},
    {id:43, cat:"数据优化", title:"OPTIMIZATION_LOG归档机制：已完成建议自动折叠", desc:"✅ 8/15已实施：已完成条目折叠进【已归档】分区(默认隐藏·点击展开)·首页只显示最近8条+更早记录归档提示", priority:"P3", status:"已完成"},
    {id:44, cat:"数据优化", title:"修复stock/news板块8/12旧数据残留+固化内容质量标准", desc:"发现stock.summary同时出现沪指+0.01%收3927.18和+0.32%收3946.51两个矛盾点位（8/15只改了首句，正文残留8/12旧数据）。已修复+在CLAUDE.md新增内容质量标准（日期一致性/双视角/禁止只改标题）。后续每日更新强制遵守", priority:"P1", status:"已完成"},
    {id:45, cat:"功能优化", title:"AI工具链雷达(TOOLCHAIN_RADAR)上线+推送模板改造", desc:"新增TOOLCHAIN_RADAR数据块（只追踪钟锐工具链：Claude Code+DeepSeek+Harness），index.html新增🔧AI工具链雷达板块，life_os_push.py早晚推送加入工具链速报，daily_update.py模板加入雷达必填项。首次内容：Harness公测/V4涨价4.5倍/Qwen3.8开源/V4-Pro-0813", priority:"P1", status:"已完成"},
    {id:46, cat:"体验优化", title:"INSIGHTS新增verdict结论先行字段（小白友好）", desc:"用户反馈股票板块只有数据没有结论。新增verdict字段：2-4句大白话回答①发生了什么②意味着什么/结果③该不该动④关注信号。首页卡片金色高亮展示🎯结论，详情页verdict置顶。stock/news/ai-track已填实盘内容，daily_update.py模板+CLAUDE.md质量标准已固化。目标：所有板块从【数据罗列】升级为【结果导向】", priority:"P1", status:"已完成"},
    {id:47, cat:"功能优化", title:"今日决策单(DAILY_DECISIONS)：信息→行动", desc:"基于信息价值理念：首页新增📌今日决策单卡片，每日3-5条可执行决策（做什么/为什么现在/怎么做/优先级P0-P2）。daily_data.js新增DAILY_DECISIONS数据块+index.html渲染+onDataReady接入。首日内容：投递简历/工具链成本评估/股市信号/健身/学习", priority:"P1", status:"已完成"},
    {id:48, cat:"功能优化", title:"小白课堂(LEARN_PATHS)：每日一课科普", desc:"用户反馈股票/车型等板块看不懂。新增📚小白课堂·每日一课：stock/car/learning/ai-track/house/diet六板块分级学习路径（L1入门→L2进阶→L3精通），每课讲透一个小知识点+记忆要点+下一课预告，支持换一课轮换。首页卡片展示+LEARN_PATHS数据块", priority:"P1", status:"已完成"},
    {id:49, cat:"功能优化", title:"Agent×大模型组合评分(AGENT_STACKS)", desc:"新增9种常用组合评分（Claude Code/Codex/Harness/Cursor × DeepSeek/Qwen/Claude/GPT/Kimi）：编程/性价比/中文/生态/速度五维+综合分+月成本+优缺点+适配场景+结论建议。ai-track板块新增组合推荐表（点击展开详情）。首日数据：日常主力=Claude Code+DeepSeek V4-Flash，涨价后切Qwen3.8-Max", priority:"P1", status:"已完成"},
    {id:50, cat:"功能优化", title:"板块价值权重系统+新闻噪音过滤", desc:"personal_config.js新增section_weights（0-5星，按钟锐信息价值偏好：工具链/股市/求职=5星，娱乐=1-2星）+news_filters（关注词/屏蔽词）。首页分类卡片按权重排序+高价值分类🔥标注+低价值降透明度+⭐标记，新闻RSS/推送双重过滤。信息价值最大化：3秒看到今天最重要的事", priority:"P1", status:"已完成"},
    {id:51, cat:"功能优化", title:"小白课堂分区化+Agent×模型组合表修复显示", desc:"✅ 8/15按用户反馈重构：①小白课堂首页改回3条+换一批，新增【课堂分区】入口（按板块分组：股市/AI/生活/职场+历史archive累积，可随时复习）；②修复ai-track详情页缺失Agent×模型组合评分表（全屏详情+弹窗详情均注入agentStacksSection）", priority:"P1", status:"已完成"},
    {id:52, cat:"内容优化", title:"学习区升级为全站知识中枢", desc:"✅ 8/15实施：学习区首页新增【今日新知】自动汇总（各板块INSIGHTS+小白课堂+决策单），AI基础科普移入AI学院子区，新增数据分析实训/面试冲刺独立入口，模型对比表改为动态引用AI动态追踪（删除过期的Claude Opus 4.8/GPT-4o旧数据）", priority:"P1", status:"已完成"},
    {id:53, cat:"内容优化", title:"购车区重建为选车决策系统", desc:"✅ 8/15实施：新增参数概念科普课（续航/电池/智驾/充电/保值率）+结合用户现状的购车时机判断（非刚需→结论：暂不买，Q4冲量季再入手）+降价车型关注（特斯拉Model Y等）+15万内推荐", priority:"P1", status:"已完成"},
    {id:54, cat:"内容优化", title:"穿搭区新增底层逻辑四课+购房区时机判断", desc:"✅ 8/15实施：穿搭区新增比例课（170cm显高）/色彩课（冷暖皮）/场合课（面试约会日常）/季节课（广州8月高温）；购房区新增概念科普（首付/月供/税费）+时机判断（非刚需先租房观望）+租房策略", priority:"P1", status:"已完成"},
    {id:55, cat:"稳定性", title:"全站时效检查机制（静态内容防过期）", desc:"✅ 8/15实施：daily_update.py新增check_static_freshness()扫描detail_content.js过期日期标记（旅游/小说连载/模型表等），CLAUDE.md固化规则9-11：全站时效/学习区动态引用/生活板块三层结构", priority:"P2", status:"已完成"},
    {id:56, cat:"安全性", title:"隐私保护修复：移除购车/购房区敏感信息", desc:"✅ 8/15按用户反馈：购车/购房区时机判断原含个人财务与就业状态等隐私（网站可能被分享）。已脱敏为通用表述（预算敏感型用户/非刚需），优化日记desc同步脱敏，CLAUDE.md新增规则12隐私保护（最高优先级）：禁止财务/就业/健康等隐私进入公开内容", priority:"P0", status:"已完成"},
    {id:57, cat:"体验优化", title:"学习区重构：今日新知置顶为重点+AI学院折叠", desc:"✅ 8/15按用户反馈：①今日新知/今日学习分析(verdict)/小白课堂预览置顶学习区，各板块新知识成为重点；②AI学院14课折叠式展开（点击课程标题展开/收起，首课默认展开），不再一次性展开21KB；③learning加入首页HOME_SECTIONS直接可见；④INSIGHTS.learning更新为8/15内容（原8/12旧数据）", priority:"P1", status:"已完成"},
    {id:58, cat:"内容优化", title:"工具链知识升级：Harness全家桶评分+对比科普+Qwen开源前瞻", desc:"✅ 8/15按用户反馈：①AGENT_STACKS补充Harness+V4-Flash组合（综合91分·缓存命中率高·官方全家桶）；②TOOLCHAIN_RADAR置顶科普Harness vs Claude Code/Codex区别+缓存命中省钱原理；③ai-track更新加入Harness发布头条；④决策单+小白课堂加入实测Harness/Qwen开源提醒", priority:"P1", status:"已完成"},
    {id:59, cat:"内容优化", title:"AI动态追踪分区重构：Agent对比科普+模型数据更新+生活助手分离", desc:"✅ 8/15按用户反馈：①ai-track详情页重建——新增Harness vs Claude Code/Codex对比表（定位/开源/中文/缓存/生态/价格/结论）；②模型对比表更新为8/15最新（V4-Flash 1M上下文/V4-Pro/Qwen3.8-Max等，删除旧128K数据）；③Agent组合评分表内嵌到详情页；④发现并修复生活助手(医保/护照)内容误放在ai-track的问题，恢复为独立DETAIL[life-tips]", priority:"P1", status:"已完成"},
    {id:60, cat:"内容优化", title:"全板块内容时效修复+每日更新全板块强制+时效词扫描", desc:"✅ 8/15按用户反馈：①动漫区从8/12开播日更新为8/15追番状态、游戏区影之刃零从[当日预售]改为[预售已开启]、影视/新闻/周焦点/每日推荐过期表述全部刷新；②CLAUDE.md每日更新清单明确17板块全量更新+时效词硬规则；③daily_update.py新增check_stale_phrases()扫描[当日预售/当日开播]等过期词，接入run()流程", priority:"P1", status:"已完成"},
    {id:61, cat:"内容优化", title:"AI动态追踪科普区新增 Harness 插件选型指南", desc:"✅ 8/15按用户需求：科普区新增插件选型——①视觉替代(Deepseek-omnimodal多模态MCP，解决DeepSeek不支持图像)；②长期记忆(dsh-memory-evolve跨会话记忆，维护网站刚需)；③PPT/简历文档处理方向；④安装方式(WhaleHub/dsh-plugin-hub一键装+awesome清单)+优先级建议", priority:"P1", status:"已完成"},
    {id:62, cat:"内容优化", title:"Qwen3.8开源状态全站同步（27B已开源）", desc:"✅ 8/16实施：Qwen3.8-27B于8/15正式开源——AI对比表新增27B模型行+Qwen3.8-Max价格注记更新+TOOLCHAIN_RADAR置顶+学习区/小白课堂/AI动态追踪同步刷新【下周开源→已开源】表述", priority:"P1", status:"已完成"},
    {id:63, cat:"内容优化", title:"DeepSeek涨价生效前全站策略统一为Qwen3.8切换", desc:"✅ 8/16实施：8/17涨价生效前——AGENT_STACKS推荐策略更新（涨价后切Qwen3.8-27B已开源）+TOOLCHAIN_RADAR新增今晚3件事+DAILY_DECISIONS置顶重排高峰任务+AI对比表key_takeaways刷新", priority:"P1", status:"已完成"},
    {id:64, cat:"内容优化", title:"股市板块周日复盘格式（周线+下周展望）", desc:"✅ 8/16实施：INSIGHTS.stock新增周日复盘模板——周线级别涨跌幅+缩量隐患+下周事件日历（8/17开盘/DeepSeek涨价/游戏发售）+周一操作预案，替代原单日复盘格式", priority:"P2", status:"已完成"},
    {id:65, cat:"内容优化", title:"影之刃零登顶Steam畅销榜专题入库", desc:"✅ 8/16实施：预售登顶畅销榜+甄子丹出任动作监制+DLSS 4.5/光线追踪→gaming/ai-track/news三板块同步更新+knowledge_base新增gaming/2026-08-16.md", priority:"P2", status:"已完成"},
    {id:66, cat:"学习机制", title:"每日一词升级为间隔重复闪卡系统（解决学了就忘）", desc:"✅ 8/16已实施：每日一词板块新增记忆闪卡——今日新词自动进入学习队列，复习按【😀认识→间隔+3/7/30天·🤔模糊→+1天·😵不认识→明天重学】三盒制推进，localStorage 保存状态与统计（学习中/巩固中/已掌握），记忆曲线可视化", priority:"P0", status:"已完成"},
    {id:67, cat:"求职功能", title:"AI 模拟面试舱：面向经营分析/商业化运营真题演练", desc:"✅ 8/16已实施：求职中心新增模拟面试舱——行为面试/产品分析/数据分析/增长策略四类题型随机抽题（复用每日一练题库）→文本框作答→对照答题要点→自评（好/一般/需改进）→成长档案沉淀（localStorage 记录最近10次+自评统计），面试练习从无到有", priority:"P0", status:"已完成"},
    {id:70, cat:"性能优化", title:"index.html首屏渲染性能优化", desc:"✅ 8/16已实施：detail_content.js/personal_config.js/daily_data.js 全部加 defer 延迟加载（不阻塞首屏解析）+头像 img 加 loading=lazy/decoding=async——首屏关键请求从 3 个大 JS 变为仅 HTML+内联，移动端首屏明显加速", priority:"P3", status:"已完成"},
    {id:71, cat:"学习机制", title:"技能雷达图：经营分析/商业化运营能力可视化", desc:"✅ 8/16已实施：新增技能雷达图板块——8维能力模型（产品思维/数据分析/SQL/Prompt工程/AI技术认知/增长方法论/行业认知/英语）点击星星自评 1-5 星→Canvas 雷达图实时绘制→自动按最低分 2 维生成本周学习计划（怎么做+看什么）→localStorage 保存可重评，学习从【看内容】变【补短板】", priority:"P0", status:"已完成"},
    {id:72, cat:"机制创新", title:"机会雷达板块上线（首期3个方向研判）", desc:"✅ 8/16已实施：新增OPPORTUNITY_RADAR板块——联网调研真实案例（ClawWork 11小时赚$15K/OpenClaw月入过万/AI漫剧单人创作/AI炒股被证伪）→给出3个方向的【风口判断/案例证据/可行性推理/技能清单/配置/上车路径/避坑】：AI代理接单(⭐最契合)·AI内容创作(窗口期)·AI炒股(避坑)。以后每次新技术出现，更新该板块即可", priority:"P0", status:"已完成"},
    {id:73, cat:"内容优化", title:"TOOLCHAIN_RADAR升级为【工具×我的场景】", desc:"✅ 8/16已实施：工具链雷达新增【工具×我的场景】卡片——以 Harness 为例给出 5 个用法（求职自动化/学习陪练/副业接单/投资研究/生活提效），新工具到手先问【怎么服务我的生活学习工作】而不是只当资讯看", priority:"P1", status:"已完成"},
    {id:74, cat:"机制创新", title:"AI 生活妙用板块上线：AI 改善生活品质的 8 个场景", desc:"✅ 8/16已实施：新增AI_LIFE_HACKS板块——抢票策略/穿搭买手/菜单生成/全网比价/办事日历/出行规划/体检解读/每日一文，每个场景给【AI怎么做/工具/技巧/注意】。原则：AI负责信息检索+策略生成+提醒，人负责决策+执行——AI 的复利不只学习赚钱，更在改善生活品质", priority:"P0", status:"已完成"},
    {id:75, cat:"内容优化", title:"Qwen3.8-Max 开源专题全站同步（2.4万亿旗舰+27B笔记本可运行）", desc:"✅ 8/19实施：Qwen3.8-Max正式开源——AI动态追踪/学习区/TOOLCHAIN_RADAR/决策单/AI对比表全站同步【Max已开源】状态+新增27B笔记本可运行信息+AGENT_STACKS推荐更新为本地Qwen组合", priority:"P1", status:"已完成"},
    {id:76, cat:"内容优化", title:"A股七夕劫专题：恐慌抛售vs ETF抄底的资金博弈科普", desc:"✅ 8/19实施：stock板块重写为七夕劫复盘——超5000股下跌+百股跌停+尾盘ETF天量385亿+半年报窗口逻辑+【不恐慌不抄底等企稳】小白操作框架+小白课堂新增《大跌怎么应对》一课", priority:"P1", status:"已完成"},
    {id:77, cat:"内容优化", title:"DeepSeek涨价生效后工具链切换效果验证", desc:"✅ 8/19实施：TOOLCHAIN_RADAR新增【从Claude Code切到Harness效果验证】——本周做三组合实测（Harness+本地Qwen27B / Harness+DeepSeek / Claude Code+DeepSeek），用数据决定主力配置", priority:"P2", status:"已完成"},
    {id:78, cat:"体验优化", title:"小白课堂分区页图标重复修复", desc:"✅ 8/19实施：修复课堂分区标题emoji显示两次（📈📈股市）——去掉重复的单独emoji渲染，分区标题只显示一次图标", priority:"P3", status:"已完成"},
    {id:79, cat:"求职功能", title:"AI原生岗位面试题库扩充（美团2027校招方向）", desc:"✅ 8/19已实施：每日一练题库新增3道AI原生岗位题（大模型原理与Agent应用/AI原生运营增长/AI产品安全伦理）+模拟面试舱新增【AI原生岗位】题型分类——匹配美团2027校招AI原生岗位面试场景", priority:"P1", status:"已完成"},
    {id:80, cat:"学习机制", title:"技能雷达图接入每日练习反馈（自评+实测双轨）", desc:"✅ 8/19已实施：技能雷达图新增【练习实测】区——模拟面试自评按题型→技能维度映射（SQL→SQL/产品分析→产品思维/AI原生→AI技术认知等）自动回写，显示各维度练习次数与成绩，自评与实测双轨评估短板", priority:"P1", status:"已完成"},
    {id:81, cat:"数据优化", title:"stock板块新增【情绪指标条】（涨跌家数/涨停跌停/成交额）", desc:"✅ 8/19已实施：新增MARKET_SENTIMENT数据+stock板块顶部情绪条渲染——涨跌比/跌停数/ETF扫货/强势板块一目了然，七夕劫这类普跌行情一眼可见，不再被指数误导；每日更新时按当日行情填写", priority:"P1", status:"已完成"},
    {id:82, cat:"机制创新", title:"AI生活妙用新增【台风季天气安全卡】置顶", desc:"✅ 8/19已实施：AI_LIFE_HACKS新增weather_safety字段+渲染置顶——极端天气（台风/暴雨）时显示安全卡（出行/雷雨/防潮/计划提醒），首期内容：广州倒水模式+2个新台风预警", priority:"P2", status:"已完成"},
    {id:83, cat:"机会雷达", title:"机会雷达方向A落地：本地部署+首个接单自动化示例", desc:"✅ 8/19已实施：方向A上车路径更新为实操版（装Ollama→跑Qwen3.8-27B→Harness指向本地）+创建scripts/automation_starter.py首个接单自动化示例（每日资讯汇总器·数据整理类最小模板·可改造接单）", priority:"P1", status:"已完成"},
    {id:84, cat:"稳定性", title:"启用 AI 每日自动更新（6:00定时已恢复+脚本日期bug已修）", desc:"✅ 9/2实施（代码部分）：①auto-update.yml schedule 已恢复（北京6:00·避开DeepSeek工作日白天高峰·低谷价约半价）②auto_update.py 修复硬编码日期bug（update_date 原来写死 2026年8月15日，跨月后无法匹配→改为动态正则）③脚本新增自动备份+失败回滚（#88）。剩余一步：在 GitHub 仓库 Settings→Secrets 添加 DEEPSEEK_API_KEY secret 后即全自动生效", priority:"P0", status:"已完成"},
    {id:87, cat:"内容优化", title:"GLM-5.3-Flash开源专题全站同步（多模态免费平替）", desc:"✅ 8/29实施：智谱开源GLM-5.3-Flash多模态模型（定价仅Opus 4.8的1/40）——AI动态追踪/学习区/TOOLCHAIN_RADAR/决策单/AI对比表全站同步【三足鼎立】状态+多模态平替候选加入评估", priority:"P1", status:"已完成"},
    {id:88, cat:"稳定性", title:"每日更新自动备份+失败回滚（防数据全损事故）", desc:"✅ 9/2实施：auto_update.py 新增 backup()（更新前自动备份 daily_data.js+index.html 为 .bak-日期）+ rollback()（语法校验失败自动从备份恢复，无备份时 git checkout 回滚）——已在 main 流程接入，让自动更新跑起来后依然安全", priority:"P1", status:"已完成"},
    {id:89, cat:"内容优化", title:"自定义 404 页面 + 网站 favicon/SEO 标签完善", desc:"✅ 9/2实施：①新建 404.html（渐变404+返回首页/知识库搜索入口，适配暗色模式）②生成 favicon.ico（64px ZR渐变图标）+favicon.svg（现代浏览器优先）③index.html head 补全 meta description/keywords + OG 标签（title/description/type/url）——专业感+搜索引擎收录提升（求职展示加分）", priority:"P2", status:"已完成"},
    {id:90, cat:"求职功能", title:"求职打招呼语批量生成模板（按公司/JD差异化）", desc:"✅ 9/2实施：已生成 templates/greetings.md——30条差异化打招呼语（字节/腾讯/美团/小红书/微众/SHEIN/滴滴各4条+通用万能款2条+使用提示），每条含【一句话背景+公司连接点+具体业绩+轻问题】结构，按公司特点定制切入点（如字节强调豆包生态/微众强调金融合规+AI）——投递时直接复制微调使用", priority:"P2", status:"已完成"},
    {id:91, cat:"内容优化", title:"科大讯飞端侧模型开源专题全站同步（端侧AI新赛道）", desc:"✅ 9/2实施：科大讯飞9/1开源词元星火X2.5端侧模型——ai-track/学习区/TOOLCHAIN_RADAR/决策单全站同步【端侧AI新赛道】状态+端侧vs云端架构科普入小白课堂", priority:"P1", status:"已完成"},
    {id:92, cat:"求职功能", title:"金九银十求职冲刺页：秋招岗位日历+投递目标仪表盘", desc:"✅ 9/6重做：#92 改为『投递作战台』(#107)——从秋招岗位日历这类外部信息汇总，改为真正能用的个人投递管理工具（7家公司投递状态×面试进度×本周计数，存本机）", priority:"P1", status:"已完成"},
    {id:93, cat:"内容优化", title:"9月新番/新片/新游前瞻清单（Re:Zero完结+秋季档+国庆档）", desc:"❌ 已取消：9/2实施过【9月内容前瞻】用户反馈不实用已移除；用户9/6确认不再重做，标记归档。如需同类功能可改做【今日内容速览】挂 DAILY_BRIEFING 下方", priority:"P2", status:"已归档"},
    {id:95, cat:"AI功能", title:"AI 简历匹配度分析器（粘贴JD→评分+缺口+优化建议）", desc:"✅ 9/2实施：求职中心新增【🤖 JD匹配分析器】——粘贴JD→①⚡本地预检（关键词覆盖对照：命中/缺口+机器筛选优化提示，无需Key立即可用）②🤖AI深度分析（配置Key后：匹配度评分/逐项对照/3条简历优化建议/80字定制打招呼语，走统一AI层）。已连 #90 打招呼语与 #97 公司雷达", priority:"P0", status:"已完成"},
    {id:96, cat:"内容优化", title:"AI 行业观察档案页（把每日AI分析沉淀为个人思考专题）", desc:"✅ 9/2实施：AI助手区新增【📝 我的AI行业观察】折叠卡——AI_OBSERVATIONS 数据块（历史主题时间线：讯飞端侧/Anthropic算力/英伟达财报/GLM开源等）+手写观察追加/删除（localStorage 存个人记录）——持续思考的证明（面试作品集）+成长记录", priority:"P1", status:"已完成"},
    {id:97, cat:"求职功能", title:"目标公司雷达卡片墙（7家公司可视化：进度/面试/AI观察）", desc:"✅ 9/2实施：求职中心新增【目标公司雷达】卡片墙——TARGET_COMPANIES 数据块（7家目标公司×定位/岗位/AI观察/打招呼语入口）+renderCompanyRadar 渲染（卡片含投递进度徽章·读本地 tracker 统计·洞察一句话·去投递直达）——一屏看清求职全局，面试前点开即功课", priority:"P1", status:"已完成"},
    {id:98, cat:"学习机制", title:"知识卡片库+错词本+间隔复习完善（治学了就忘）", desc:"✅ 9/2实施：记忆闪卡升级——①复习点「😵不认识」自动记错词（wrong计数）②每日一词区新增【📕错词本】折叠卡：易错词列表（错N次徽章）/单词重学/全部重学/导出错词表③与间隔复习（3/7/30天三盒）联动——错词次日自动进复习队列", priority:"P1", status:"已完成"},
    {id:99, cat:"AI功能", title:"可交互 AI 生活助手（结合个人约束实时问答）", desc:"✅ 9/2实施：AI生活妙用区新增【💬 问生活助手】问答框——①AI模式（配置Key）：基于个人档案 system prompt（低草酸饮食/增肌第8周/广州/预算敏感/精酿与克系偏好）实时回答『今天吃什么』『周末去哪』『体检指标怎么理解』『去深圳面试安排』②本地模式：按 吃/去玩/健康/求职 意图给模板建议（无需Key立即可用）。已接入统一AI层", priority:"P0", status:"已完成"},
    {id:100, cat:"功能优化", title:"我的智能日历（把散落日期聚合为提醒）", desc:"✅ 9/2实施：每日待办区新增【📅 我的智能日历】卡片——CALENDAR_EVENTS 数据块（通用节点：发售/上映/完结/自动更新/投递窗口）+renderCalendar 渲染+个人提醒添加/删除（存 localStorage 不外泄，隐私保护）——近期关键日期一眼看清", priority:"P1", status:"已完成"},
    {id:101, cat:"学习机制", title:"板块分级学习路径（L1入门→L2进阶→L3实战）", desc:"✅ 9/2实施：每日一词区新增【📚 板块系统课程】折叠卡——SUBJECT_PATHS 数据块（股市/精酿调酒/购车/购房/健身饮食 5板块 × L1-L3 课程，每节附学习指引：看详情页/小白课堂/生活助手联动）+勾选进度（localStorage·已完成N/M节）——把零散知识变成体系，每天学一节半年后各板块能独立判断", priority:"P1", status:"已完成"},
    {id:102, cat:"内容优化", title:"GPT-6 Astra 发布专题全站同步（AI安全vs能力释放）", desc:"✅ 9/6实施：OpenAI 9/4发布GPT-6 Astra——ai-track/news/career/AI_OBSERVATIONS 全站同步【GPT-6发布】头条+AI安全治理成面试高频议题", priority:"P0", status:"已完成"},
    {id:105, cat:"稳定性", title:"AI 自动更新失败监控与自愈（连续失败告警）", desc:"✅ 9/6实施：给 auto-update workflow 增加失败告警（失败时自动发 GitHub 站内信+PushPlus 通知，连续2次失败进入告警），验证自动更新可靠性后撤销人工盯守", priority:"P1", status:"已完成"},
    {id:106, cat:"求职功能", title:"首屏 Hero 品牌区：让面试官 3 秒看懂『我是谁+我要什么』", desc:"✅ 9/6实施：首页顶部新增求职品牌 Hero——『钟锐·求职AI产品/增长运营』大标题+定位副标题+7家目标公司徽标行+两个强CTA（让AI分析我的JD/看看我的AI作品集），解决首屏无定位、信息过载问题", priority:"P0", status:"已完成"},
    {id:107, cat:"求职功能", title:"求职投递作战台（重做#92）：7家公司投递状态×面试进度×本周计数", desc:"✅ 9/6实施：首屏新增可交互『投递作战台』——从 TARGET_COMPANIES 读取7家目标公司，每行一个状态下拉（未投递/已投递/笔试/面试/已拿offer）+备注，存 localStorage，刷新保留；本周投递计数+1；把#92原本『秋招岗位日历』这类外部信息汇总改为真正能用的个人投递管理工具", priority:"P0", status:"已完成"},
    {id:108, cat:"AI功能", title:"#94数字分身升级为『懂你的管家』：板块跳转+快捷指令+今日内容注入", desc:"✅ 9/6实施：①AI聊天支持意图识别自动跳转（问学习→每日一词/问股票→股市区/问投递→作战台/GPT-6→AI动态）②聊天框上方4-6个一键快捷指令chips③把今日AI观察(AI_OBSERVATIONS最近2条)注入上下文，让数字分身能回答『今天网站学了什么』——从『能对话』升级为『懂你的管家』", priority:"P0", status:"已完成"},
    {id:109, cat:"求职功能", title:"AI 行业观察提权为首屏可分享作品集（#96升级）", desc:"✅ 9/6实施：把折叠在AI助手里的『我的AI行业观察』提为首屏独立高权重板块——《把每日AI思考沉淀成可分享的个人作品集》，面试时可直接演示，是最强差异化资产", priority:"P1", status:"已完成"},
    {id:110, cat:"视觉优化", title:"首屏信息密度减肥+强CTA：优化日记默认折叠+语义分区", desc:"✅ 9/6实施：①优化日记默认可折叠只显示前3条，『展开全部』一键看全——降低首屏阅读压力②hero 区两个强CTA带hover③聊天框下加『现场演示给面试官看』引导——解决首屏拥挤、无行动引导", priority:"P1", status:"已完成"},
    {id:112, cat:"求职功能", title:"JD 匹配度体检器：粘贴岗位描述 → 本地打分 → 指出缺口", desc:"投递前 60 秒自检，避免盲投。做法：粘贴任意 JD → 用本地能力映射表（SQL/指标拆解/A-B实验/AI产品/增长/工具链/行业理解）逐项关键词命中打分 → 输出「已匹配 N 项 / 缺失 M 项 / 简历该补哪一句」。纯前端规则引擎，无需 API、可离线。创新点：它不是简历生成器，而是【投递前的反向体检】——先看缺口，再决定投不投", priority:"P0", status:"待办"},
    {id:113, cat:"求职功能", title:"「招聘视角」30 秒模式：一键切成 HR 看得懂的一屏", desc:"招聘方不会探索 17 个板块。做法：一键切换独立视图（如 #hire），一屏内只留 定位（我是谁+要什么）+ 3 个最强证据 + 作品集入口 + 联系方式，其余全部收起，可独立分享链接。与 #106 Hero 改造的区别：#106 是首屏信息密度优化，本条是【给陌生人看的专用视图】。价值：把「信息中枢」和「求职名片」拆成两种用途", priority:"P0", status:"待办"},
    {id:114, cat:"体验优化", title:"「今日行动」可打勾 + 连续天数：把「读到」变成「做到」", desc:"现状：今日行动只是静态文本，读完即结束。做法：tip 渲染成可勾选 checklist → localStorage 持久化 → 顶部显示「连续执行 X 天」。成本极低（约 80 行代码），但形成行为闭环。价值：① 你真会去做 ② 面试可讲「我用 streak 机制解决内容型产品的执行力问题」", priority:"P0", status:"待办"},
    {id:115, cat:"求职功能", title:"作品集一键导出：一页 PDF + 1080×1920 分享长图", desc:"做法：① window.print() + 专用 print CSS，把「AI 观察 + 产品分析 + 能力雷达」排成一页纸，Ctrl+P 存 PDF；② Canvas 绘制分享长图。零依赖、零后端。用途：邮件附件投递 / 朋友圈曝光 / 面试现场直接给人看。价值：把「网站」变成「可发送的资产」", priority:"P1", status:"待办"},
    {id:116, cat:"数据优化", title:"逐条数据来源与更新角标：从「今日已核查」升级为「本条更新于X·来源Y」", desc:"现状：全站只有一个模糊的「今日更新已核查」徽章。做法：给 INSIGHTS 每个分区加 sources 数组，渲染时在角落显示来源与时间戳。价值：面试官问「这些数据哪来的」时能当场点开——这是可信度，也是产品思维（AI 产品最缺的就是可追溯性）", priority:"P1", status:"待办"},
    {id:117, cat:"机制创新", title:"观点演化时间线：保留 7 次快照，能切换「7 天前 vs 现在」", desc:"做法：每次更新把该分区 summary 哈希后存入 localStorage（仅保留最近 7 次），提供「看变化」入口。价值：① 自己复盘判断有没有迭代 ② 面试可展示「我对一件事的看法是如何随证据修正的」——比结论本身更有说服力。创新点：多数人只展示结论，你展示的是【判断的进化过程】", priority:"P1", status:"待办"},
    {id:118, cat:"内容优化", title:"周报自动生成 + 分享长图：本周我关注的 7 件事", desc:"做法：汇总近 7 天 DAILY_BRIEFING → 生成周报页 + Canvas 长图，一键保存。零后端（数据本来就在本地）。用途：小红书/朋友圈持续曝光 + 证明「连续输出能力」。价值：日更的成本已经付出，周报是【同一份内容的第二次变现】", priority:"P1", status:"待办"},
    {id:119, cat:"性能优化", title:"内联 JS 200KB 外置 + 历史数据拆分（每日更新只重下 48KB）", desc:"实测：首屏 1.28MB（index.html 307KB 含 200.5KB 内联 JS + 4 个脚本 976KB）。做法：① 内联 JS 拆成 app.js → 内容更新时 HTML 只重下 48KB（现在每次都重下 307KB）；② OPTIMIZATION_LOG(22KB) + LEARN_PATHS.archive(34KB) 拆到 history_data.js 按需加载 → 首屏再 -56KB。预期：首屏 1.28MB → 约 0.95MB，重复访问省 200KB+", priority:"P1", status:"待办"},
    {id:120, cat:"学习机制", title:"间隔重复复习（SM-2）：每天从历史题库抽 3 题", desc:"做法：从 DAILY_QUIZ / LEARN_PATHS 历史库按 SM-2 算法每日抽 3 题，答错的更早再出现。纯前端实现，无需后端。价值：把「学过」变成「记住」——面试前两周的复习效率远高于重新通读。呼应 #101 学习路径：路径解决「学什么」，此题解决「记住没」", priority:"P2", status:"待办"},
    {id:121, cat:"功能优化", title:"PWA 离线可用：通勤/断网也能看今日内容", desc:"做法：加 manifest.json + Service Worker，缓存今日内容与核心 JS。收益：① 地铁上可读（国内网络不稳）② 面试现场断网也能演示——这本身是个好故事。注意：GitHub Pages 支持 HTTPS，满足 SW 要求", priority:"P2", status:"待办"},
    {id:122, cat:"视觉优化", title:"可访问性补全：aria-label + 键盘导航 + 焦点可见", desc:"实测现状：整站 aria-label 为 0、h1 有 2 个（侧栏品牌 + 主区）、无 :focus-visible 样式。做法：补约 20 处 aria-label、h1 收敛为 1 个、加键盘焦点样式、检查 Tab 顺序。价值：既是基础质量，也是「产品细节」的面试谈资（多数个人站完全不管可访问性）", priority:"P2", status:"待办"},
    {id:123, cat:"求职功能", title:"投递看板规则提醒：7 天无回应→跟话术；面试前 1 天→备 STAR", desc:"现状：#107 投递作战台只是状态记录，不会主动提醒。做法：加本地规则引擎——投递 7 天无回应 → 提示「该跟进」并生成跟进话术模板；面试前 1 天 → 提示「准备 3 个 STAR 案例」；连续 5 天零动作 → 提示「本周投递量为 0」。无需后端，纯规则。价值：把看板从「记录工具」变成「执行助手」", priority:"P2", status:"待办"},
  ]
};

var WEBSITE_GUIDE = {
  updated: "2026-12-14",
  summary: "版本1.9.8。首页汇总最新要闻、生活分区和每日待办。点开标题读原文与背景，点书签存到稍后读，也能用加号转为待办。电脑宽屏可并排显示，手机从底部进入分区和待办。设置里可以切换主题、查看更新记录和备份。",
  features: [
    {icon:"🏠", title:"首页仪表盘", desc:"一屏总览所有板块精华。分类卡片快速导航、实时股市/天气/新闻一目了然。点击分类卡片进入分类页。"},
    {icon:"📂", title:"分类浏览", desc:"点击侧边栏分类标题(👤关于/🎮娱乐/🏃生活/📊财经/🤖工具)，进入分类页集中浏览该类别所有板块。"},
    {icon:"📋", title:"板块详情", desc:"点击任意板块卡片→弹出全屏详情。顶部显示今日AI分析结论+推荐内容+完整指南。每板块含🔍发生什么→🤔为什么→📊术语解释→💡启示四层科普。"},
    {icon:"🔄", title:"每日自动更新", desc:"每天14:30PM，AI自动搜索最新资讯→更新股市/新闻/推荐/分析→推送到网站。你每天打开都是新的。"},
    {icon:"🔧", title:"自我优化系统", desc:"网站每天分析自身→生成5条改进建议(🔧优化日记板块)→逐步迭代。已完成61/66条优化建议。"},
    {icon:"📱", title:"移动端适配", desc:"手机访问时底部显示TabBar(首页|分类|AI|搜索)，触屏友好。适配安全区域。"},
    {icon:"🌙", title:"暗色模式+6色调+新增navy/teal", desc:"侧边栏底部切换按钮。6种主题色(indigo/ocean/emerald/rose/amber/slate)。暗色模式下新增navy深蓝和teal墨绿两种accent变体。"},
    {icon:"🔍", title:"搜索+历史记录", desc:"侧边栏搜索框支持板块名称搜索。新增最近10条搜索历史下拉快捷选择，localStorage自动保存。"},
    {icon:"📈", title:"实时数据", desc:"股市行情(60秒刷新)、新闻快讯(30分钟刷新)、天气数据(实时API)——不是静态截图，是活数据。"},
    {icon:"📚", title:"每日一词 🆕", desc:"每天10个跨领域专业术语(AI/金融/科技/数据/产品)+定义+实例+重要性。首页3个+换一批+查看全部10个。"},
    {icon:"💡", title:"每日一练", desc:"按星期轮换5种题型(SQL/产品分析/Prompt设计/数据分析/行为面试)，每天一道，附答案和答题技巧。"},
    {icon:"🏷️", title:"热门标签筛选", desc:"首页分类卡片显示本周最热3个标签，点击标签自动筛选相关板块。"},
    {icon:"📊", title:"AI模型全维度对比表 🆕", desc:"12款主流模型(同系列区分Flash/Pro/Luna/Sol)+智能/性价比/速度百分制评分+最新调价标注+日更。"}
  ]
};


var DAILY_QUIZ = {
  title: '每日一练',
  subtitle: '按星期轮换5种题型 · 每天一道 · 附答案和答题技巧',
  schedule: {
    '周一': 'SQL实战',
    '周二': '产品分析',
    '周三': 'Prompt设计',
    '周四': '数据分析',
    '周五': '行为面试'
  },
  questions: [
    {
      type: 'SQL实操',
      question: '有一张用户行为日志表 user_actions，字段包括 user_id (用户ID), action (行为类型: \'view\',\'click\',\'purchase\'), action_time (DATETIME), product_id (产品ID)。请写出SQL，找出每个用户从\'首次浏览\'到\'首次购买\'之间平均间隔了多少天（只统计最终完成购买的用户）。',
      answer: '解题思路：第一步，为每个用户找出首次浏览时间和首次购买时间；第二步，计算两者的天数差；第三步，求所有用户的平均间隔。\n\n完整SQL：\n```sql\nWITH first_view AS (\n    SELECT user_id, MIN(action_time) AS first_view_time\n    FROM user_actions\n    WHERE action = \'view\'\n    GROUP BY user_id\n),\nfirst_purchase AS (\n    SELECT user_id, MIN(action_time) AS first_purchase_time\n    FROM user_actions\n    WHERE action = \'purchase\'\n    GROUP BY user_id\n),\nuser_interval AS (\n    SELECT \n        v.user_id,\n        DATEDIFF(p.first_purchase_time, v.first_view_time) AS days_to_purchase\n    FROM first_view v\n    INNER JOIN first_purchase p ON v.user_id = p.user_id\n    WHERE p.first_purchase_time > v.first_view_time\n)\nSELECT \n    COUNT(*) AS purchase_user_count,\n    ROUND(AVG(days_to_purchase), 1) AS avg_days_to_purchase\nFROM user_interval;\n```\n\n关键点解析：\n(1) 使用CTE分步拆解，逻辑清晰，方便调试；\n(2) INNER JOIN 确保只统计有购买的用户，符合题目要求；\n(3) WHERE p.first_purchase_time > v.first_view_time 防止异常数据（购买时间早于浏览时间）；\n(4) DATEDIFF 返回日期差值，如果表是精确到秒的DATETIME，可改用 TIMESTAMPDIFF(DAY, ...);\n(5) 同时输出了购买用户数和平均天数，便于复核数据规模。\n\n常见易错点：没有过滤 action 类型直接用 MIN(action_time)；忘记排除购买早于浏览的脏数据；用了 LEFT JOIN 把未购买用户也算入平均。',
      tip: '面对时间间隔类SQL问题，先用CTE分别求出各关键时间节点，再JOIN计算差值，思路清晰且面试官容易理解你的逻辑。'
    },
    {
      type: '数据思维',
      question: '某电商App的首页CTR（点击率）从上周的12%突然下降到本周的8%，作为数据分析师，你会如何系统性地排查这个异常？请给出你的分析框架和具体步骤。',
      answer: '我采用"宏观定位→维度下钻→微观验证"三层分析框架：\n\n第一层：宏观定位——确认异常的真实性\n- 检查数据管道是否正常：埋点是否有丢失？ETL任务是否有延迟？数据上报率是否下降？排除数据质量问题。\n- 确认CTR口径一致性：分子（点击次数）和分母（曝光次数）的计算逻辑是否被人改动？是否新上线的去重策略导致计数变化？\n- 看同期其他指标：整体DAU、session数、页面停留时长是否也同步异常？如果只有CTR降而其他指标正常，说明问题聚焦在首页。\n\n第二层：维度下钻——找到异常的子群体\n- 用户维度：新老用户分别看CTR变化。如果只有新用户CTR暴跌，可能是渠道投放引入了低质流量；如果老用户也跌，说明是产品本身的问题。\n- 设备/地域维度：是否某个操作系统版本、某地区、某网络环境（WiFi vs 4G）出现异常？可能是客户端bug导致渲染问题。\n- 时间维度：是某天突然断崖下跌，还是逐步下滑？是否有发布版本的时间点重合？\n- 页面模块维度：首页由多个模块组成（Banner、推荐流、金刚区等），分别计算各模块的曝光和点击贡献，定位是哪个模块出了问题。\n\n第三层：微观验证——根因确认\n- 如果定位到是Banner模块CTR下降：检查本周Banner的创意素材是否有更换？活动是否结束导致吸引力下降？\n- 如果定位到推荐流：检查推荐算法是否有策略变更？推荐物品的库存是否发生变化？\n- 检查是否有A/B实验影响了CTR：查看实验平台，确认是否有正在运行的实验覆盖了首页流量。\n- 用户反馈/客服数据佐证：最近是否有大量用户投诉首页加载慢、内容不相关？\n\n输出格式建议：用金字塔原理，先说结论→再讲关键发现→最后展示详细分析过程，附上数据截图和BI看板链接。',
      tip: '指标异动分析记住一句话：先确认是"真异常"还是"假数据"，三层框架（宏观定位→维度下钻→微观验证）适用于90%的指标波动场景。'
    },
    {
      type: 'AI产品设计',
      question: '你是一家SaaS公司增长负责人，CEO让你设计一个基于LLM的"智能流失预警系统"，目标是提前7-14天预测哪些企业客户有流失风险并自动触发干预策略。请阐述你的产品设计方案，包括：模型策略、特征工程、干预机制、以及效果评估。',
      answer: '一、问题定义与产品定位\n将流失预警定义为二分类问题：在未来14天内，客户是否会产生流失（停止续费或大幅降级）？产品形态不是单纯的一个预测分数页面，而是一个"预警→诊断→干预→复盘"的闭环系统。\n\n二、模型策略（为什么用LLM + 传统ML的混合架构）\n- 传统ML（XGBoost/LightGBM）负责：基于结构化行为数据的实时评分。特征包括登录频率、关键功能使用率、工单数量/严重度、NPS评分趋势、账单金额变化等。每天凌晨跑批，输出每个客户的流失概率分数。\n- LLM负责两件事：(1) 分析非结构化数据——客户成功经理的沟通纪要、工单对话文本、产品反馈邮件，提取意图和情绪标签（如"竞品对比""价格抱怨""业务收缩"），转为结构化特征喂给传统模型；(2) 当模型标记高风险客户后，LLM自动生成诊断摘要和干预建议话术，推送给负责的CSM。\n- 为什么混合：传统模型做预测又快又准，LLM做语义理解和内容生成，各取所长。全用LLM做预测成本高且不可靠。\n\n三、特征工程（关键特征体系）\n(1) 使用行为特征——核心功能的活跃天数趋势（是否持续下滑）、最后登录距今天数、功能使用广度（用了多少个模块）；\n(2) 商业信号——合同到期天数、历史上是否有欠款/延迟付款、license利用率（买了100个只用30个=浪费→可能降级）；\n(3) 情感信号——NPS评分趋势（连续两次下降为红线）、工单情绪分析（愤怒/焦虑占比）、是否提及竞品名、是否新增了多个管理员（可能在做竞品评估）；\n(4) 组织变化——对接人是否离职/换岗（关键人风险）、客户公司是否在裁员/融资新闻中出现。\n\n四、干预机制（分级响应）\n- 低风险（0-40分）：自动邮件/In-App消息推送最佳实践内容，不打扰人工；\n- 中风险（40-70分）：LLM生成健康报告自动发给CSM，包含客户近况摘要和推荐话题，CSM在48小时内主动触达；\n- 高风险（70-100分）：自动创建Escalation工单，通知CSM Leader和销售VP，同时LLM生成"挽留方案"（如免费专业服务、功能定制、价格折扣建议），由管理层决策。\n\n五、效果评估体系\n- 核心指标：召回率优先（宁可多预警不漏掉），目标召回率>85%，精确率>50%；\n- 业务指标：预警后30天内客户留存率（干预组 vs 对照组），干预组留存率提升多少个百分点；\n- 效率指标：CSM平均响应时间缩短比例、预警到干预的中位数时长；\n- 上线策略：先做3个月影子运行（只预警不推送），用历史数据回测模型准确率，调优后再开启人工干预；最后A/B测试自动 vs 人工干预效果。',
      tip: 'AI产品设计面试题的核心不是模型本身，而是你如何定义问题→设计闭环→评估效果。记住公式：好的AI产品 = 准确的问题定义 + 合适的模型分工 + 可衡量的业务价值。'
    },
    {
      type: '增长策略',
      question: '你负责一款面向数据分析师的SQL编辑器SaaS工具，当前月活用户10万，付费转化率3%。CEO要求你在6个月内将付费转化率提升到6%。请给出你的增长策略，要求包含具体的增长模型、关键杠杆和A/B测试计划。',
      answer: '一、增长模型拆解（北极星指标推导）\n付费转化率 = 付费用户数 / 活跃用户数。提升转化率并不只是"让更多人付钱"一条路，也可以"优化活跃用户结构"。\n\n增长方程：Revenue = 总流量 × 激活率 × 试用转化率 × 平均客单价 × 续费率\n其中离钱最近的两个杠杆：激活率（让免费用户体验到核心价值）和试用转化率（从免费到付费的临门一脚）。\n\n具体策略分三步走：\n\n第一步：用户分层与洞察（第1-2周）\n- 将免费用户按行为分为四类：\n  种子用户（高频深层使用，≥3次/周且使用高级功能）—— 他们为什么不付费？可能是没感知到付费价值；\n  尝鲜用户（注册后活跃1-2周就沉默）—— 产品没有形成习惯；\n  轻度用户（偶尔用一次，功能使用浅）—— 可能是被迫使用，帮同事跑个SQL就走了；\n  僵尸用户（注册后再也没回来）—— 暂时放弃，优先级最低。\n- 关键洞察：付费最大增量来自"种子用户"和"尝鲜用户"，前者是定价/价值感知问题，后者是激活问题。\n\n第二步：核心增长杠杆（第3-16周）\n杠杆A——激活优化（目标：激活率从20%提升到35%）\n- 新用户首次体验：不做传统的新手引导教程，而是设计"Aha Moment"——让用户30秒内跑出第一条SQL并看到可视化结果。提供预置的示例数据集和模板查询。\n- 基于LLM的"自然语言转SQL"功能作为hook：用户输入"帮我统计上周各品类的销售额"，自动生成SQL并执行。降低使用门槛。\n\n杠杆B——转化率优化（目标：试用转付费率从3%提升到6%）\n- 推出"基于用量的价值定价"而不是一刀切的套餐：免费版每月100次查询，专业版1000次+团队协作，企业版无限+SSO。这样种子用户会因为自然用量超标而转化。\n- 在免费用户触及用量上限的3次之前（比如第80次查询时），温和提示升级，而不是用完才弹付费墙——用完弹墙转化率只有2%，提前预警转化率可达8-10%。\n- 付费功能"瞬时体验"：用户用到一个付费功能时，不弹出付费墙，而是给3天限时免费试用，让用户在真实场景中感受价值。到期前24小时邮件+站内信提醒。\n\n杠杆C——社交裂变（增量补充）\n- "分享查询"功能：用户可以生成一个带SQL和可视化的分享链接发到团队，接收者点击后自动进入注册流程。团队内3人以上使用后，触发团队版试用。\n\n第三步：A/B测试路线图\n- 第3-4周：测试"Aha Moment"新注册流程 vs 旧流程，核心指标是次日留存率和新手引导完成率；\n- 第5-8周：测试限时免费试用 vs 功能锁定付费墙，核心指标是7天试用转化率和14天付费率；\n- 第9-12周：测试用量预警提示位置（第80%、90%、100%用量时分别提示），核心指标是提示点击率和后续付费率；\n- 第13-16周：测试定价页布局（按年付 vs 按月付默认展示），核心指标是ARPU和选择年付的比例。\n\n四、风险与兜底方案\n- 如果6个月后转化率只到5%而非6%：一方面复盘哪个杠杆效果不及预期（用A/B结果说话），另一方面建议从"提升转化率"转向"提升绝对收入"——如果总流量翻倍但转化率不变，收入也翻倍。增长策略要有弹性。',
      tip: '增长面试题不要上来就列一堆运营动作（搞活动、发优惠券），先用增长模型找到最大杠杆点，再用A/B测试验证，最后用数据说话。'
    },
    {
      type: '行为面试',
      question: '请用STAR法则讲述一个你曾经在数据不完整、需求不明确的情况下，独立完成一次数据分析并推动业务决策的经历。',
      answer: '这是一道典型的行为面试题，考察在模糊环境下的分析能力和推动力。以下是高分回答框架和示例：\n\nS (Situation) - 背景：\n"在上家公司，我们的B端SaaS产品续费率连续两个季度下滑，从88%跌到82%。CEO在周会上说\'我觉得是竞品在抢我们客户\'，但没有数据支持这个判断。没人给我明确的指令，也没有现成的竞品数据。"\n\nT (Task) - 任务：\n"我需要自己界定问题：续费率下滑到底是竞品抢客、产品体验变差、还是价格因素？然后找到数据来验证或推翻每个假设，最终给出行动建议。"\n\nA (Action) - 行动（这是面试官最想听的部分，要有细节）：\n1. 先定义流失：把流失客户分成三类——主动流失（明确告知不续费）、被动流失（到期未续费未回应）、降级（从高级版降到低级版）。发现被动流失占比60%，说明很多客户是"悄悄走了"，而不是竞品强攻。\n2. 找数据源：虽然没有竞品数据库，但我把以下数据拼起来：\n   - CSM的客户沟通记录（从Salesforce导出），用关键词检索"竞品名""太贵""功能缺失"，做了一个简单的情感分类；\n   - 流失客户最后3个月的产品使用数据，看使用频率是否断崖下跌；\n   - 客服工单内容，看流失客户提了什么需求和投诉；\n   - 销售团队的丢单记录（虽然不完整，但能看出竞品是谁）。\n3. 综合分析发现：流失的第一大原因不是竞品，而是"关键功能使用率低"——流失客户中有70%只用了一个核心模块，而在续费客户中这个比例只有30%。说明客户没有深度使用产品，粘性不足。竞品抢客只占流失原因的20%。\n4. 推动决策：把分析结果做了一个5页PPT，核心结论一句话："续费率下滑的首要原因是产品粘性不足，建议优先投入Onboarding优化而非打价格战。"在汇报时，我提前把PPT发给CTO和产品VP，一对一聊了15分钟获取反馈，确保在会上他们支持我的方向。\n\nR (Result) - 结果：\n"CEO第二天就组建了客户成功专项组，产品VP把Onboarding改版排到了下个Q的最高优先级。上线新版Onboarding后，90天功能使用广度提升了40%，6个月后续费率回升到86%。我的分析方法也被CTO要求做成标准模板，每个季度跑一次。"\n\n关键加分点（面试官在打分表上找的东西）：\n- 主动性：没人给你布置任务，你自己发现问题并下手；\n- 方法论：不拍脑袋，用假设驱动+多源数据交叉验证；\n- 推动力：不只是交一份分析报告，而是预判阻力、提前对齐、让决策者成为你的盟友；\n- 量化结果：有前后的数据对比，证明你的分析创造了业务价值。',
      tip: 'STAR法则中面试官最关注A（Action）——你要展现出"我做了什么"而不是"我们团队做了什么"。每个步骤都要用"我"开头，并且解释你当时的思考逻辑（为什么这么做而不是那么做）。'
    },
    {
      type: '增长实验设计',
      question: '某电商App日活用户50万，次日留存率25%。你作为增长运营负责人，需要设计一套提升新用户次日留存率的增长实验。请详细描述你的实验设计全流程，包括：假设提出、实验变量选择、分组方案、实验周期、数据埋点、以及评估标准。',
      answer: '【完整实验设计流程】\n\n一、假设提出（基于数据分析发现）\n1. 新用户流失漏斗分析：假设在注册完成到首次核心行为（如下单/浏览商品详情页）之间流失最严重\n2. 核心假设："如果在新用户注册后30分钟内，通过个性化商品推荐+限时新人优惠券触达，次日留存率可提升至30%以上"\n3. 辅助假设："引导新用户完成首次收藏商品的用户，次日留存显著高于未收藏用户"\n\n二、实验变量设计\n- 自变量（干预措施）：注册后推送个性化推荐卡片（含新人专属价商品）+ 新人限时优惠券（满99减20，24小时有效）\n- 因变量（观测指标）：\n  · 主要指标：次日留存率（App打开率）\n  · 辅助指标：首日核心行为完成率（收藏/加购/下单）、券领取率、券核销率\n  · 护栏指标：推送退订率、App卸载率（防止过度打扰）\n\n三、分组方案\n- 实验组A（50%流量）：注册后即时弹窗 → 个性化推荐商品（基于注册时选择的兴趣标签）→ 新人限时券\n- 实验组B（25%流量）：注册后仅推送新人限时券，无个性化推荐\n- 对照组（25%流量）：不触发任何干预，保持现有体验\n- 采用分流哈希算法，确保同一用户始终属于同一分组\n\n四、实验周期\n- 最小运行周期：7天（覆盖一个完整周，消除工作日/周末差异）\n- 建议运行14天，确保样本量充足\n- 每日新用户约5000人（按照DAU 50万估测），14天可累积约70000新用户\n\n五、数据埋点方案\n1. 注册成功事件（携带：设备ID、渠道来源、注册时间）\n2. 实验分组事件（携带：分组ID、分流时间）\n3. 推送触达事件（携带：推送内容ID、触达时间、是否成功展示）\n4. 推送点击事件（携带：点击商品ID、点击时间）\n5. 券领取/核销事件\n6. 核心行为事件（收藏、加购、下单、支付）\n7. 次日打开事件（App前台切换事件）\n\n六、评估标准与决策框架\n1. 统计显著性：使用双样本Z检验，p值<0.05为显著\n2. 最小可检测效应：次日留存率提升≥3个百分点（从25%到28%），需样本量约12000人/组\n3. 决策矩阵：\n   · A组显著优于对照且护栏指标无恶化 → 全量上线A组方案\n   · A组和B组均无显著提升 → 宣告实验失败，复盘假设\n   · 护栏指标恶化（如卸载率上升）→ 立即终止实验\n4. 长期观测：实验结束后继续追踪实验组用户的7日留存、30日留存及LTV',
      tip: '增长实验的黄金法则——每次只验证一个核心变量，多个变量同时改动会导致归因困难。'
    },
    {
      type: '活动ROI计算',
      question: '你策划了一场为期7天的"邀请有礼"拉新活动：老用户每邀请1位新用户注册并完成首单（客单价80元，毛利率30%），奖励老用户15元优惠券（满50可用），奖励新用户10元无门槛券。活动总预算50万元（含券成本）。请计算：\n(1) 单次有效邀请的边际成本是多少？\n(2) 要达成ROI=2的目标，需要多少有效邀请数？\n(3) 如果实际达成30000次有效邀请，实际ROI是多少？\n(4) 考虑到被邀请用户的长期价值（假设单用户180天LTV=45元），修正后的ROI是多少？\n给出完整的计算过程。',
      answer: '【详细计算过程】\n\n已知条件：\n- 客单价 = 80元\n- 毛利率 = 30% → 单笔毛利 = 80 × 30% = 24元\n- 老用户券成本 = 15元/张（满50可用，按80%核销率估算实际成本）\n- 新用户券成本 = 10元/张（无门槛，按90%核销率估算实际成本）\n- 活动总预算 = 50万元\n\n(1) 单次有效邀请的边际成本\n- 老用户券实际成本 = 15 × 80% = 12元\n- 新用户券实际成本 = 10 × 90% = 9元\n- 单次有效邀请边际成本 = 12 + 9 = 21元\n- 单次有效邀请带来的首单毛利 = 24元\n- 单次有效邀请的边际净收益 = 24 - 21 = 3元（首次交易即可回正！）\n\n(2) 达成ROI=2所需的邀请数\n- ROI = 总收益 / 总成本 = 2\n- 设邀请数为N\n- 总成本 = 21N\n- 总收益（仅首单毛利）= 24N\n- 24N / 21N = 24/21 ≈ 1.14\n- 结论：仅靠首单毛利，ROI上限约1.14，无法达到2\n- 想达到ROI=2，需要长期价值补充\n- 假设部分用户复购，设平均复购贡献额外收益R\n- (24 + R) × N / (21 × N) = 2 → 24 + R = 42 → R = 18元\n- 即每邀请用户平均需贡献额外18元复购毛利\n- 邀请数：总预算50万 / 单次成本21元 ≈ 23,809次（预算耗尽时的最大邀请数）\n\n(3) 实际30000次邀请的ROI\n- 总成本 = 30000 × 21 = 630,000元（超出预算50万！需追加预算或控制券核销率）\n- 假设预算未超（通过降低券核销率至53%实现，即12×53%+9×53%≈16.67元/次）\n- 按标准券成本计算：\n  总收益（首单毛利）= 30000 × 24 = 720,000元\n  总成本 = 30000 × 21 = 630,000元\n  ROI = 720,000 / 630,000 ≈ 1.14\n\n(4) 修正后的ROI（含LTV）\n- 首单毛利 = 24元\n- 180天LTV = 45元（含首单）→ 复购贡献 = 45 - 24 = 21元\n- 单用户总价值 = 24（首单）+ 21（复购）= 45元\n- 总收益 = 30000 × 45 = 1,350,000元\n- 总成本 = 30000 × 21 = 630,000元\n- 修正ROI = 1,350,000 / 630,000 ≈ 2.14 ✅ 达到目标\n\n【关键洞察】\n- 仅看首单ROI为1.14（微利），但计入LTV后ROI翻倍至2.14\n- 这解释了为什么互联网公司敢于"烧钱拉新"——利润在后端\n- 风险点：LTV是预估的，若复购率不及预期，ROI会大幅缩水',
      tip: '运营活动ROI计算必须区分"首单ROI"和"LTV修正ROI"——面试官最想听到的正是这个区分。'
    },
    {
      type: '用户分层策略',
      question: '你负责一款内容社区App的运营，DAU 80万，用户行为数据如下：\n- 高频创作者（月发帖≥10）：占比3%，贡献60%内容\n- 中频互动者（月发帖1-9，月互动≥20次）：占比12%\n- 低频消费者（月发帖0，月互动1-19次）：占比45%\n- 沉默用户（月互动0）：占比40%\n\n请基于RFM模型（或你选择的框架）设计一套用户分层运营策略，包括：分层标准、每层运营目标、触达策略、激励手段，以及效果评估指标。',
      answer: '【用户分层运营策略方案】\n\n一、分层框架选择：RFM + 行为价值双维模型\n我选择在传统RFM基础上叠加"内容价值系数"，因为内容社区的核心资产是UGC。\n\n--- 分层明细 ---\n\n【第一层：核心创作者（超级KOL）】占比3%\n· 识别标签：R≤3天（最近发帖），F≥10次/月（发帖频率），内容价值系数≥0.7（点赞评论比≥5%）\n· 运营目标：留存+激励→提升发帖频次至15+，产出爆款内容\n\n· 触达策略：\n  1. 每月1次1v1电话/微信沟通（运营专员对接）\n  2. 建立核心创作者私密社群（微信群/Discord，限额50人）\n  3. 每周推送"社区周报"：你的内容被XX人看到、涨粉XX\n\n· 激励手段：\n  - 流量倾斜：首页推荐位优先展示（加权1.5倍）\n  - 现金激励：月度创作基金（按内容互动量阶梯奖励，500-5000元/月）\n  - 身份荣誉：黄V认证标识、定制头像框、"年度创作者"评选\n  - 平台共建：邀请参与产品需求讨论，提前体验新功能\n\n· 效果评估：月留存率（目标≥95%）、月均发帖量变化、内容互动率变化\n\n【第二层：潜力创作者（成长型用户）】占比12%\n· 识别标签：月发帖1-9，月互动≥20，且近30天发帖数呈上升趋势\n· 运营目标：激活→提升发帖频次，向核心创作者转化\n\n· 触达策略：\n  1. App内Push推送：发布内容后1小时内推送数据反馈（"你的帖子被200人看过"）\n  2. 站内信/私信：每周发送"创作灵感"话题推荐\n  3. 社群运营：按兴趣分类建立微信群，每日话题引导\n\n· 激励手段：\n  - 任务体系："30天发帖挑战赛"——连续发帖7天奖励50金币\n  - 质量激励：单帖互动超100，额外奖励曝光券\n  - 晋升通道：达到月发帖10篇→自动升级为核心创作者，解锁全部权益\n  - 荣誉体系："周更达人""优质内容作者"徽章\n\n· 效果评估：月均发帖量提升率（目标≥30%）、向核心层转化率（目标≥5%/月）\n\n【第三层：活跃消费者】占比45%\n· 识别标签：月互动1-19，月发帖=0\n· 运营目标：转化→引导首次发帖/评论，从"消费"转向"参与"\n\n· 触达策略：\n  1. 行为触发推送：浏览某话题≥3篇内容后，推送"你对这个话题怎么看？来聊聊"\n  2. 新手引导：注册后第3天推送"3分钟教你发布第一条动态"教程\n  3. 评论区轻量入口：在评论区底部增加"写句想法"快捷输入框\n\n· 激励手段：\n  - 破冰激励：首次发帖/评论即送50金币+3天会员体验\n  - 低门槛互动：投票、打分、话题PK（2秒完成，无需写作）\n  - 社交驱动：展示"你的好友也在这里""XX位用户正在讨论"\n  - 里程碑激励：首帖、第10次互动分别触发奖励\n\n· 效果评估：发帖转化率（目标从0%→15%）、互动频次提升率、沉默率下降幅度\n\n【第四层：沉默用户（唤醒层）】占比40%\n· 识别标签：月互动=0，注册≥30天\n· 运营目标：唤醒→重新激活App打开行为\n\n· 触达策略：\n  1. 沉默7天：短信/Push推送"你关注的XX用户发布了新内容"\n  2. 沉默14天：邮件推送"本周社区热门话题TOP10" + 回归礼包领取链接\n  3. 沉默30天：微信服务号模板消息（最后手段，限每月≤2次）\n  4. 沉默60天：停止主动触达，仅保留自然回流入口\n\n· 激励手段：\n  - 回归礼包：7天会员+100金币+热门内容合辑\n  - 关系链召回："你的3位微信好友正在使用"（好友关系链授权前提）\n  - 热点召回：结合社会热点/节日推送相关社区活动\n  - FOMO心理："你错过了XX个精彩话题"\n\n· 效果评估：7天唤醒率（目标≥8%）、14天唤醒率（目标≥15%）、唤醒后7日留存率\n\n--- 全量效果评估指标 ---\n1. 北极星指标：DAU变化率\n2. 分层健康度：各层用户占比变化趋势（核心层扩大、沉默层缩小）\n3. 流转效率：层间正向流转率（沉默→活跃、消费者→创作者）\n4. 内容生态：日均新增内容量、内容互动总量\n5. 成本效率：单用户唤醒成本、单创作者培养成本',
      tip: '用户分层的本质不是"把人分堆"，而是设计"向上的阶梯"——每层用户都能看到通往上一层的清晰路径和即时激励。'
    },
    {
      type: 'A/B测试',
      question: '你在运营一款知识付费产品的首页，想测试两种不同风格的Banner对课程点击率的影响。\n- 版本A（对照组）："限时优惠，全场课程5折"（利益驱动型）\n- 版本B（实验组）："每天10分钟，3个月后薪资翻倍"（结果承诺型）\n\n目前首页日均UV=20万，Banner日均CTR=3.2%。请回答：\n(1) 设计完整的A/B测试方案（流量分配、样本量、周期、统计方法）\n(2) 如果99%置信水平下最小可检测效应为CTR提升0.3个百分点，需要多少样本量？（提示：可使用近似公式 n = (Z² × 2p(1-p)) / Δ²，其中Z=2.576，p=0.032）\n(3) 实际运行7天后，版本A CTR=3.15%（样本95000），版本B CTR=3.58%（样本95200），版本B是否统计显著优于A？请计算并判断。\n(4) 如果发现版本B在18-25岁用户群CTR=5.2%，而在36岁以上用户群CTR=1.9%，你的下一步行动是什么？',
      answer: '【A/B测试完整方案】\n\n(1) 完整测试方案\n\n【流量分配】\n- 版本A（对照组，利益驱动）：50%流量（约10万UV/天）\n- 版本B（实验组，结果承诺）：50%流量（约10万UV/天）\n- 分流方式：基于user_id哈希取模，保证同一用户看到同一版本\n- 注意：需排除已付费用户（他们看到的Banner逻辑可能不同）\n\n【样本量与周期】\n- 根据(2)计算，每组最少需要约48,000样本\n- 日均流量分配到每组约10万UV，约0.5天即可达到最小样本量\n- 但必须跑完整7天（涵盖工作日+周末，用户行为模式不同）\n- 实际每组样本约70万UV\n\n【统计方法】\n- 使用双样本Z检验（two-tailed）\n- 置信水平：99%（α=0.01），Z_critical=2.576\n- 注意：如果每天看一次数据（peeking），需使用序贯检验或Bonferroni校正\n\n【核心指标】\n- 主指标：Banner点击率（CTR = 点击次数/曝光次数）\n- 辅助指标：点击后的课程详情页到达率、加购率、最终付费转化率\n- 护栏指标：首页跳出率（防止Banner B导致整体体验变差）\n\n(2) 样本量计算\n\n公式：n = (Z² × 2p(1-p)) / Δ²\n\n已知：\n- Z = 2.576（99%置信水平）\n- p = 0.032（基准CTR）\n- Δ = 0.003（最小可检测效应）\n\n计算：\nn = (2.576² × 2 × 0.032 × (1-0.032)) / 0.003²\nn = (6.6358 × 2 × 0.032 × 0.968) / 0.000009\nn = (6.6358 × 0.061952) / 0.000009\nn = 0.4111 / 0.000009\nn ≈ 45,678\n\n结论：每组最少需要约45,678个样本（曝光UV），两组共约91,356。日均20万UV，约0.5天即可完成。但建议跑满7天。\n\n(3) 统计显著性检验\n\n已知：\n- 版本A：CTR=3.15%，n₁=95000，成功次数 x₁=95000×0.0315≈2993\n- 版本B：CTR=3.58%，n₂=95200，成功次数 x₂=95200×0.0358≈3408\n\n步骤1：计算合并CTR\np_pool = (2993 + 3408) / (95000 + 95200) = 6401 / 190200 ≈ 0.03365\n\n步骤2：计算标准误\nSE = √[p_pool × (1-p_pool) × (1/n₁ + 1/n₂)]\nSE = √[0.03365 × 0.96635 × (1/95000 + 1/95200)]\nSE = √[0.03252 × (0.00001053 + 0.00001050)]\nSE = √[0.03252 × 0.00002103]\nSE = √[0.0000006839]\nSE ≈ 0.000827\n\n步骤3：计算Z统计量\nZ = (0.0358 - 0.0315) / 0.000827 = 0.0043 / 0.000827 ≈ 5.20\n\n步骤4：判断\nZ = 5.20 > Z_critical(2.576)\np值 < 0.000001（远小于0.01）\n\n结论：版本B在99%置信水平下统计显著优于版本A。实际CTR提升0.43个百分点，相对提升13.7%。\n\n但必须检查护栏指标和辅助指标！\n\n(4) 年龄差异的下一步行动\n\n发现版本B在不同年龄段效果显著分化，这是典型的"辛普森悖论"场景——整体显著性可能掩盖了细分群体的异质性。\n\n【下一步行动计划】\n\n第1步：确认数据质量\n- 检查年龄数据覆盖率（是否大量用户缺年龄信息）\n- 确认年龄标签来源（注册填写/行为推断/模型预测？准确性如何？）\n\n第2步：子群分析的统计验证\n- 对18-25岁和36岁+分别做Z检验，确认差异统计显著\n- 检查交互效应：年龄组×Banner版本的交互项是否显著（逻辑回归）\n\n第3步：分层决策\n- 方案1（推荐）：上线"千人千面"Banner策略\n  · 18-35岁用户 → 展示版本B（结果承诺型）\n  · 36岁以上用户 → 展示版本A（利益驱动型）或设计版本C\n- 方案2：分析36岁+用户对"薪资翻倍"不敏感的原因\n  · 可能该年龄段更关注实用性而非职业跳跃\n  · 针对该群体启动新一轮A/B测试（"终身学习，丰富退休生活"vs"拓展副业收入"）\n\n第4步：深入用户研究\n- 对36岁+用户做小范围电话访谈（各10人），理解其付费决策动因\n- 分析两类用户的历史购买数据：偏好课程类型、客单价、决策周期\n\n第5步：全量上线策略\n- 青少年用户（18-25）：全量上线版本B\n- 中青年用户（26-35）：A/B继续测试（该年龄段可能介于两者之间）\n- 成熟用户（36+）：回退至版本A，同时启动新实验\n- 持续监控全量后的长期转化漏斗（CTR → 加购 → 付费）',
      tip: 'A/B测试最大的陷阱不是统计方法，而是"整体显著就全量上线"——一定要按用户维度拆分看异质性，避免辛普森悖论。'
    },
    {
      type: '运营方案设计',
      question: '你是一家在线教育公司的新媒体运营总监。公司有一门Python入门课程（定价299元），目前主要依赖公众号推广，月销约500单。CEO要求你设计一个"0元学Python"的裂变增长方案，目标：3个月内将月销提升到3000单（6倍增长），同时保持正向ROI。\n\n请设计完整的运营方案，必须覆盖：活动机制设计、用户路径设计、渠道矩阵、内容策略、风险控制、预算分配、以及阶段性的KPI拆解。',
      answer: '【"0元学Python"裂变增长运营方案】\n\n一、活动机制设计\n\n核心理念："学费全额返"代替"免费"——用户先付299元，完成学习任务后全额返还，未完成则不返还。这个机制的关键优势：\n- 用户心智上感知为"免费"，降低决策门槛\n- 实际有沉没成本绑定，提高完课率\n- 公司现金流不受影响（先收后返）\n- 未完成者的学费即为利润\n\n【返现规则】\n- 30天内完成全部12章课程学习 + 每日打卡 → 返现299元（100%）\n- 30天内完成≥8章 → 返现149元（50%）\n- 完成<8章 → 不返现\n\n【裂变机制】\n- 每邀请1位好友报名 → 返现加速卡（完成任务天数减少3天，最多减少15天）\n- 邀请好友排行榜周榜TOP10 → 额外奖励200元现金+进阶课程免费资格\n- 组队学习（3人成团）→ 每人额外获得"组队奖励"完成返现后加赠50元课程代金券\n\n二、用户路径设计\n\n┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐\n│ 看到活动  │───→│ 扫码报名  │───→│ 支付299元 │───→│ 进入学习  │───→│ 完成打卡  │\n│ (多渠道)  │    │ (落地页)  │    │ (微信支付)│    │ (App/小程序)│   │ (30天内)  │\n└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘\n                                                      │                │\n                                                      ▼                ▼\n                                               ┌──────────┐    ┌──────────┐\n                                               │ 邀请好友  │    │ 学费返还  │\n                                               │ (裂变环节)│    │ (自动到账)│\n                                               └──────────┘    └──────────┘\n\n【关键节点优化】\n1. 报名→支付：支付成功页弹出"邀请好友一起学"海报（裂变第一触发点）\n2. 首次学习：完成第1章后弹出"已解锁邀请加速卡"（心理锚点：我能完成任务）\n3. 打卡第7天：推送"你已完成50%！邀请好友加速→"（中期激励）\n4. 完成任务：返现到账后弹出"进阶课程推荐"（二次转化）\n\n三、渠道矩阵\n\n【第一梯队：微信生态（占60%预算）】\n- 公众号矩阵：主号推文（阅读量5万+）+ 10个垂直学科号转发\n- 视频号：每天1条Python干货短视频（15-60秒）+ 直播答疑引流\n- 朋友圈广告：LBS+兴趣标签定向（25-40岁职场人群），投放7天\n- 微信群：建立50个"Python学习交流群"，群内每日打卡接龙+助教答疑\n\n【第二梯队：公域平台（占25%预算）】\n- 抖音/快手：与3-5位IT教育类KOL合作（单条视频预算2-5万，按CPA结算）\n- 小红书：素人铺量（50篇笔记，预算500元/篇）+ 腰部博主合作（5位，预算3000元/位）\n- B站：制作"30天Python从入门到放弃？不存在的"系列视频\n\n【第三梯队：精准渠道（占15%预算）】\n- 知乎：在Python话题下投放知+内容（精准定向自学编程人群）\n- 大学生社群：与20所高校计算机协会合作，赞助社团活动换取推广位\n- 企业合作：与3-5家企业的HR/培训部门合作，作为员工技能培训福利\n\n四、内容策略\n\n【种草期（前2周）】\n- 话题方向："月薪3000到15000，我只做对了一件事""2025年最值得学的技能TOP1"\n- 内容形式：真实学员案例短视频+聊天记录截图+薪资对比图\n- 发布频次：公众号每天1篇+短视频每天1条+小红书每天3篇\n\n【引爆期（第3-8周）】\n- 话题方向："0元学Python是真的吗？我亲自试了30天""30天打卡挑战Day1→Day30"\n- 内容形式：学习打卡Vlog、每日学习笔记、社群氛围截图\n- 发布频次：UGC内容爆发期，鼓励学员自发分享打卡内容\n\n【转化期（第9-12周）】\n- 话题方向："学完Python后，我接到了第一个外包项目"\n- 内容形式：进阶课程预告+学员成功案例+新一轮活动预热\n\n五、风险控制\n\n【财务风险】\n- 完课率预估模型：根据历史数据，预估完课率约35-45%\n- 盈亏平衡计算：\n  · 假设报名10,000人，完课率40%，返现4,000人\n  · 收入端：6,000人未完成（学费收入=6000×299=179.4万）+ 进阶课转化（预估15%×10000人×499元=74.85万）\n  · 成本端：返现4,000×299=119.6万 + 推广费用预算50万 + 运营人力20万\n  · 毛利 ≈ 179.4+74.85-119.6-50-20 = 64.65万 ✅正向\n\n【羊毛党风险】\n- 设备指纹+IP检测，识别多账号异常行为\n- 学习行为反作弊：识别"挂机刷课时"行为（需随机弹窗验证）\n- 邀请关系风控：同一设备邀请上限5人\n\n【口碑风险】\n- 退款条款明确展示在支付页面（用户知情确认勾选）\n- 建立24小时客服响应机制（微信群+在线客服）\n- 负面舆情监控：设立舆情关键词预警（"骗局""套路""退不了"）\n\n六、预算分配（总预算50万/月）\n\n| 项目             | 金额    | 占比   |\n|------------------|---------|--------|\n| KOL/达人合作      | 15万    | 30%    |\n| 信息流广告        | 12万    | 24%    |\n| 内容制作（视频/图文）| 8万    | 16%    |\n| 社群运营（助教+工具）| 6万    | 12%    |\n| 活动奖励（排行榜/组队）| 5万    | 10%    |\n| 应急预留          | 4万     | 8%     |\n\n七、阶段性KPI拆解\n\n【第1个月：冷启动期】目标：验证模型，月销800单\n- Week 1-2：公众号+朋友圈广告小规模测试（日预算3000元），观测CAC和转化漏斗\n- Week 3-4：根据数据优化落地页和话术，CAC控制在80元以内则放量\n- 核心指标：CAC≤80元、报名→支付转化率≥15%、首周完课率≥60%\n\n【第2个月：增长期】目标：月销2000单\n- KOL投放放量（从3人扩至8人）\n- 社群裂变开始运转（学员自发邀请占比≥30%）\n- 启动组队学习模式\n- 核心指标：CAC≤70元（规模效应）、邀请系数K≥0.6、完课率≥40%\n\n【第3个月：爆发期】目标：月销3000单\n- UGC内容爆发（学员打卡内容日均产出≥200条）\n- 品牌效应初现（自然搜索量增长50%）\n- 启动进阶课程转化\n- 核心指标：CAC≤60元、K因子≥1.0（自传播）、进阶课转化率≥15%\n\n【全周期北极星指标】\n- 3个月累计报名≥8000单\n- 累计返现用户≥3000人（他们是最佳口碑传播者）\n- 正向ROI（总收入/总成本≥1.3）',
      tip: '裂变方案的核心不是"撒钱"，而是设计一个"用户获利=产品增长"的共赢闭环——让用户的自私行为正好是你想要的增长行为。'
    },
    {
      type: 'AI原生',
      question: '大模型原理与Agent应用：你负责一家SaaS公司的AI原生产品规划。请说明：(1) 大模型（LLM）为什么会产生幻觉？哪些场景绝对不能容忍幻觉？(2) Agent（智能体）和大模型的区别是什么？一个典型的Agent工作流包含哪些环节？(3) 你会如何设计一个【AI客服+人工兜底】的Agent产品，包含模型选型（大/小模型、本地/API）与成本控制方案？',
      answer: '【AI原生岗位面试·标准回答框架】\n\n(1) 幻觉根源：LLM 是【概率生成器】不是知识库——它根据上文预测下一个字，当它不确定时会编造【听起来合理】的答案而非承认不知道。不能容忍幻觉的场景：医疗诊断、法律合同、金融交易指令、代码生产环境（会产生实际损失）。可容忍：创意写作、头脑风暴、内容草稿。\n\n(2) Agent vs 大模型：大模型=单次推理（你问它答）；Agent=多步执行（拆解目标→调用工具→读写文件→循环验证→交付结果）。典型Agent工作流：目标解析→任务拆解→工具调用（搜索/代码/API）→结果验证→修正重试→输出交付。类比：大模型是员工（会答），Agent是项目经理（会干活）。\n\n(3) AI客服+人工兜底设计：\n- 模型选型：高频简单问题用【小模型本地部署】（如Qwen3.8-27B·成本趋近0·隐私好），复杂问题/情绪敏感场景升级【大模型API】（DeepSeek/Qwen Max），人工兜底规则触发（置信度低/用户情绪激烈/二次失败）。\n- 成本控制：缓存命中策略（重复问题走缓存）+ 峰谷调度（高峰用本地、低谷用API）+ 长度限制（摘要前置）。\n- 兜底机制：AI回答附加【转人工】按钮，超时/投诉自动转接；人工坐席看AI生成的【用户意图摘要+推荐回复】提效。\n- 衡量指标：AI解决率、人工介入率、用户满意度、单次成本（AI成本 vs 人工成本对比）。',
      tip: 'AI原生岗位面试核心：①理解大模型能力边界（幻觉/上下文/成本）②Agent=多步执行与单次推理的区别 ③模型选型公式（用户价值÷成本）④兜底与风控设计——记住【AI负责效率，人负责兜底】这个原则。'
    },
    {
      type: 'AI原生',
      question: 'AI原生运营增长：你负责一款AI对话App的增长运营（DAU 50万，月留存20%）。老板要求6个月内付费率从2%提升到4%。请设计：AI原生运营的增长策略——包括：(1) 如何用AI做用户分群与个性化触达（举例）(2) 如何设计AI功能使用激励（让用户用完即走变成留下来）(3) 如何评估AI功能的ROI（给出计算框架）',
      answer: '【AI原生运营·增长策略框架】\n\n(1) AI用户分群与个性化触达：\n- 用AI分析用户行为→自动分群：重度问答型/创作型/闲聊型/僵尸用户\n- 个性化触达：创作型用户推【AI绘画/写作模板】、问答型推【深度问题挑战】、僵尸用户推【回归礼包+热门话题】\n- AI自动生成千人千面的Push文案（A/B测试文案池），提升点击率\n\n(2) AI功能使用激励（让用户留下）：\n- 【每日AI任务】设计：如"用AI写一段周报/生成一张图片/解决一个难题"——完成任务得积分，连续7天得徽章\n- 【AI创作成果沉淀】：用户的作品存进"我的AI作品集"，可分享——分享=社交裂变\n- 【能力解锁】：高级功能（长文档/多模态）通过深度使用解锁，而非直接付费墙\n\n(3) AI功能ROI评估框架：\n- 成本侧：API调用成本（每次请求token数×单价）+ 工程成本（分摊）\n- 收益侧：AI功能带来的留存提升（对比有/无AI功能的用户留存差）+ 付费转化（AI功能用户vs非AI功能用户付费率差）+ 拉新（分享带来的新用户）\n- 公式：ROI = (留存提升带来的LTV增量 + 付费增量 + 拉新价值) ÷ (API成本 + 工程成本)\n- 关键：把AI功能当成【增长杠杆】评估，而不是只看API账单',
      tip: 'AI原生运营的答法核心：①用AI做分群与个性化（而非一刀切）②激励设计要【让用户感受到AI价值】③ROI=增量收益÷增量成本，且要算留存与付费的传导——别只算API账单。'
    },
    {
      type: 'AI原生',
      question: 'AI产品安全与伦理：你在AI产品团队，产品上线前发现：AI在特定输入下会生成【歧视性内容】和【泄露用户隐私】的风险。请给出：(1) 风险评估清单（哪些风险最高优先级）(2) 技术缓解方案（提示词防护/内容过滤/脱敏等）(3) 上线后的监控与响应机制（红队测试/实时监测/召回流程）',
      answer: '【AI产品安全与伦理·完整方案】\n\n(1) 风险评估清单（按优先级）：\n- P0：隐私泄露（训练/推理数据泄露用户信息）——违法+信任崩塌\n- P0：歧视性/有害内容（种族/性别/暴力）——法律+品牌风险\n- P1：幻觉误导（医疗/法律/金融错误建议）——实际损害\n- P1：越狱攻击（诱导绕过安全限制）——系统性风险\n\n(2) 技术缓解方案：\n- 输入侧：提示词注入防护（检测系统指令混淆）、敏感词过滤、PII（个人可识别信息）脱敏（手机号/身份证/地址打码）\n- 模型侧：安全对齐（拒绝回答有害请求）、系统提示词注入安全守则、温度调低降低随机性\n- 输出侧：内容审核过滤器（违规内容拦截）、置信度阈值（低置信度拒绝或转人工）\n- 数据侧：训练数据清洗、差分隐私、数据最小化原则（只收集必要数据）\n\n(3) 上线后监控与响应：\n- 红队测试：定期用攻击手法测试模型（越狱/注入/歧视诱导）\n- 实时监测：滥用指标看板（违规内容率/越狱尝试/投诉量）\n- 召回流程：发现高危问题→立即下线功能→修复→重新评估→灰度上线\n- 用户反馈：举报入口+自动审核队列\n- 合规：对照《生成式AI服务管理暂行办法》等法规\n\n回答加分点：主动提到【安全不是上线后的事，是产品设计的一环】——把安全预算写进产品规划。',
      tip: 'AI安全题的核心框架：风险分级（P0-P2）→ 输入/模型/输出/数据四层防护 → 红队+监测+召回闭环。加分点：安全是产品设计的一环不是补丁。'
    }
  ]};

var DAILY_VOCAB = {"date": "2026-12-15", "words": [{"emoji": "📉", "category": "金融", "word": "量价背离", "definition": "价格与成交量的方向不一致（价涨量缩、价跌量缩）。", "example": "12 月 15 日沪指微跌 0.14%，成交额从 1.71 万亿缩到不足 1.4 万亿。", "why_matters": "成交量代表「多少人参与」，价格代表「结果」。缩量上涨多是存量资金推动，持续性差；看指数必须同时看成交额。"}, {"emoji": "🤖", "category": "AI", "word": "混合专家模型（MoE）", "definition": "模型把参数分成多个「专家」，每次推理只激活其中一部分。", "example": "DeepSeek V4.1 Flash-1214 采用 MoE：总参数很大，但每次只调用一小部分。", "why_matters": "它解释了「大模型为什么能便宜」：总参数决定能力上限，激活参数决定算力成本。"}, {"emoji": "📊", "category": "数据", "word": "辛普森悖论", "definition": "各组内部都占优，合并后的总体反而落后。", "example": "每个渠道的转化率都高于对手，总转化率却更低——因为高转化渠道占比小。", "why_matters": "看整体数据前先按来源拆分。这也是「口径决定结论」的经典例子。"}, {"emoji": "💼", "category": "职场", "word": "PIP（绩效改进计划）", "definition": "公司给绩效未达标员工设定的限期改进方案，通常带量化目标与跟踪。", "example": "「3 个月目标 + 每周复盘」是最常见的 PIP 形式。", "why_matters": "收到 PIP 不一定是裁员信号，但它意味着「用结果说话」。此时应把目标量化到可验收。"}, {"emoji": "💪", "category": "健身", "word": "渐进超负荷", "definition": "逐步增加训练负荷（重量、次数或密度），让肌肉持续获得新刺激。", "example": "卧推每周加 2.5kg，或同一重量多做 1 次，都是渐进超负荷。", "why_matters": "增肌靠持续增加刺激，但幅度要小到能恢复；每周加太多就是拉伤。"}, {"emoji": "⚖️", "category": "法律", "word": "竞业限制", "definition": "离职后一定期限内不得去竞争对手，公司需按月支付补偿。", "example": "两年竞业 + 每月按约定比例支付补偿，是最常见的形式。", "why_matters": "入职时看懂竞业条款比涨薪更重要：它决定你几年后能去哪。"}, {"emoji": "🌡️", "category": "气象", "word": "体感温度", "definition": "人体实际感受到的冷热，受风速与湿度影响。", "example": "广州 8℃ + 阴雨 + 风 = 体感更低；同样温度，干冷和湿冷完全不同。", "why_matters": "穿衣看体感不看气温；湿冷天加一层防风，比单纯加厚有效。"}, {"emoji": "🧠", "category": "心理", "word": "损失厌恶", "definition": "同样金额，损失带来的痛苦大于获得带来的快乐。", "example": "亏 100 元的难受，通常大于赚 100 元的开心。", "why_matters": "它解释了为什么人死扛亏损单。应对方法是提前写好止损规则并执行。"}, {"emoji": "🏢", "category": "商业", "word": "边际成本", "definition": "多生产一单位产品所增加的成本。", "example": "软件的边际成本接近 0；多卖一套和管理成本几乎不变。", "why_matters": "它解释了为什么 AI 服务能做订阅制，以及为什么规模能摊薄固定成本。"}, {"emoji": "🎓", "category": "学习", "word": "费曼技巧", "definition": "用最简单的语言把知识讲给别人听，讲不清的地方就是没懂。", "example": "用 3 句话向新同事解释你的分析结论，讲不清就回去重读。", "why_matters": "它把「以为自己懂」变成「可验证的懂」，是最便宜的自我检测。"}]};

var AI_MODEL_COMPARISON = {"updated": "2026-12-27", "description": "主流大模型全维度对比 · 每家厂商保留最新 2-3 款 · 百分制评分 · 综合加权 · 最新价格。<b>12/15 20:55 按第三方「AI 十项全能」榜重算</b>：新增 ten 项列（分数 / 测试开销）；智能分 = 0.6×原智能分 + 0.4×十项全能；性价比 = 0.5×原性价比 + 0.5×(分/元×25，上限 98)；综合 = 0.5×智能 + 0.35×性价比 + 0.15×速度。新增 Claude Mythos 5.2、GPT-6.2 Astra；重命名 GPT-6.1 Sol、Kimi K3.1 Pro、Qwen4 Max；移除 GPT-5.6 Luna。<b>十项全能≠综合能力</b>：它测的是 13 道限时 60-100 分钟的长任务（带 Claude Code / Codex 自家 Agent、xhigh 强度），站方自述「十项全能不代表模型综合能力」。 数据源：AI 十项全能（第三方实测榜，模型带自家 Agent 限时做题）→ 原始天梯图 https://octathlon.wendystars.com/decathlon/leaderboard/ 12/19 新增：Google Gemini Helium（12/18 发布，$1.50/$7.50，1M 上下文）。 12/24 更新：新增 Claude Opus 5.6（十项全能 89.9 #2）、Claude Sonnet 5.6（76.6 #5）、Mistral 5 Flash（36.9，¥3.0）；Gemini Helium 计入十项全能 67.5；移除 Claude Fable 5.2 / Opus 5.5 / Sonnet 5.5。 12/27 核对：新增信息为邀请制/GPT-Ada、GPT-6.2 Cyber、Gemini Helium 省 token；模型表型号不变。", "models": [{"name": "GPT-6.3 Astra", "emoji": "🚀", "provider": "OpenAI", "series": "Astra 系 · 12/12 发布", "tier": "🆕 最新旗舰 · 持久模式", "input_price": "$8", "output_price": "$40", "cost_per_task": "$4.40（Terminal-Bench 4.1）", "intelligence": 95, "speed": 88, "性价比": 86, "安全": 70, "综合": 91, "context": "1.05M（输出 128K）", "params": "未公开", "strengths": "<b>十项全能 92.1 分（第 1）</b>·开销 ¥24.7（3.7 亿 token）·1.05M 上下文·持久模式最长 24h（Codex/Responses API）·原生音视频输入·API 提速 25%", "weaknesses": "标准 $8/$40 偏贵·输入 >272K 整单按 $16/$60·网络安全等级 Critical（护栏可能误拦）", "best_for": "长程编程 Agent·音视频多模态分析·深度研究·Codex 主力", "price_note": "标准 $8/$40；>272K $16/$60；Batch 半价、Fast 2 倍", "free_tier": "❌ 无免费层（Plus/Pro/Business 有额度）", "decathlon": "92.1 / ¥23.9", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "GPT-6.2 Astra", "emoji": "🚀", "provider": "OpenAI", "series": "Astra 系 · 6.2", "tier": "🆕 十项全能第 2", "input_price": "$8", "output_price": "$40", "cost_per_task": "¥53.2（十项全能）", "context": "未公开", "params": "未公开", "strengths": "十项全能 <b>84.0</b> 分（第 2）；上一代 Astra 旗舰", "weaknesses": "十项全能开销 ¥53.2，是 6.3 的两倍多；分数低 8.1 分", "best_for": "上一代旗舰，仍强但不如 6.3 划算", "price_note": "同 $8/$40", "free_tier": "❌ 无免费层", "decathlon": "84.0 / ¥51.5", "intelligence": 89, "性价比": 54, "综合": 75, "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)", "speed": 80, "安全": 70}, {"name": "GPT-6.1 Sol", "emoji": "⚡", "provider": "OpenAI", "series": "Sol 超快版", "tier": "🆕 速度优先(10/9)", "input_price": "未公开", "output_price": "未公开", "cost_per_task": "—", "intelligence": 82, "speed": 93, "性价比": 87, "安全": 78, "综合": 85, "strengths": "10/9 由 OpenAI 开发者侧推出·定位是 GPT-6.1 Sol 的<b>超快版本</b>，在保留 Sol 推理能力的前提下拉高吞吐·适合延迟敏感的批量任务", "weaknesses": "官方未公布基准与定价·docs 信息极少·闭源，无法本地部署·「Ultrafast」通常意味着单 token 更贵、但按任务算可能更省", "best_for": "延迟敏感场景·高吞吐批处理·需要 Sol 级推理但要更快返回的工作流", "price_note": "🆕 10/9 发布·价格未公开·关注点应是「单任务总成本」而不是单 token 价格", "free_tier": "❌ 未开放免费", "decathlon": "67.8 / ¥12.9", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Claude Mythos 5.2", "emoji": "🔮", "provider": "Anthropic", "series": "Mythos · 5.2", "tier": "🆕 十项全能第 3", "input_price": "未公开", "output_price": "未公开", "cost_per_task": "¥144.1（十项全能）", "context": "未公开", "params": "未公开", "strengths": "十项全能 <b>77.0</b> 分（第 3，仅次于两款 GPT Astra）；长时限编程与设计任务", "weaknesses": "十项全能开销 ¥144.1（全榜最高）；价格与参数未公开", "best_for": "长时限复杂任务（预算不敏感）", "price_note": "按订阅折算 ¥144.1", "free_tier": "❌ 未公布", "decathlon": "77.0 / ¥144.1", "intelligence": 87, "性价比": 36, "综合": 66, "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)", "speed": 66, "安全": 90}, {"name": "Claude Opus 5.6", "emoji": "🔶", "provider": "Anthropic", "series": "Claude 5.6 · 12/21", "tier": "🆕 十项全能第 2", "input_price": "$4", "output_price": "$20", "cost_per_task": "¥35.4（十项全能）", "intelligence": 93, "speed": 70, "性价比": 66, "安全": 92, "综合": 80, "context": "1M（输出 128K）", "params": "未公开", "strengths": "12/21 发布·十项全能 <b>89.9（第 2）</b>·1M 上下文 / 128K 输出·自适应思考·知识截止 2026-10·$4/$20 与 5.5 同价", "weaknesses": "十项全能开销 ¥35.4 高于 Astra ¥23.9；价格高于 Sonnet", "best_for": "长程 agentic 编程·最难任务", "price_note": "$4/$20 · 缓存写 $5", "free_tier": "❌", "decathlon": "89.9 / ¥35.4", "score_note": "新模型按同一口径估算"}, {"name": "Claude Sonnet 5.6", "emoji": "🟠", "provider": "Anthropic", "series": "Claude 5.6 · 12/21", "tier": "🆕 十项全能第 5", "input_price": "$2", "output_price": "$10", "cost_per_task": "¥14.0（十项全能）", "intelligence": 82, "speed": 90, "性价比": 89, "安全": 92, "综合": 86, "context": "1M（输出 128K）", "params": "未公开", "strengths": "12/21 发布·十项全能 <b>76.6（第 5）</b>·只花 ¥14.0·大批量任务更可靠", "weaknesses": "能力弱于 Opus 5.6；与 5.5 同价", "best_for": "日常编程主力·中端性价比", "price_note": "$2/$10", "free_tier": "❌", "decathlon": "76.6 / ¥14.0", "score_note": "新模型按同一口径估算"}, {"name": "DeepSeek V4.1-Flash-1214", "emoji": "🐳", "provider": "DeepSeek", "series": "V4.1 Flash · 12/14", "tier": "🆕 自主操作电脑（Agent）", "input_price": "¥1/¥2（闲时/高峰）", "output_price": "¥4/¥8", "cost_per_task": "≈$0.02", "intelligence": 72, "speed": 91, "性价比": 74, "安全": 86, "综合": 76, "context": "1M", "params": "5520亿 MoE（激活 80亿 / 160亿）", "strengths": "12/14 更新：长程<b>自主操作电脑</b>（Computer Use）·支持 <b>DeepSeek Harness / Codex / Claude Code / OpenCode</b>·CUA 后端 DSH CUA / Trycua / Codex CUA·价格与调用方式不变", "weaknesses": "十项全能 46.5（第 13）用了 29.3 亿 token（Astra 的 8 倍）、TPS 220；单价便宜 ≠ 任务总成本低", "best_for": "日常主力·多步 Agent / 电脑操作·成本敏感场景", "price_note": "价格与调用方式不变（12/14 更新说明）", "free_tier": "✅ 网页 / App 免费", "decathlon": "46.5 / ¥22.7", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "DeepSeek V4.1-Flash-1017", "emoji": "🐳", "provider": "DeepSeek", "series": "V4.1 迭代版(10/17)", "tier": "🆕 开源旗舰·Agent优化", "input_price": "¥1.00/¥2.00(缓存未命中)", "output_price": "¥4.00/¥8.00(闲时/高峰)", "cost_per_task": "≈$0.02", "intelligence": 66, "speed": 92, "性价比": 81, "安全": 86, "综合": 75, "context": "1M(输出上限384K)", "params": "5520亿MoE(激活:输入80亿/输出160亿)", "strengths": "10/17 上线·代码/Agent/视觉全面提升：Terminal-Bench 4.0 42.3(+11.1)·ProgramBench 29.1(+8.8)·HLE 42.6(+5.8)·DeepSWE v1.1 77.0·Automation-Bench 60.5·NL2Repo 68.2·官方称为“性能—费用帕累托改进”(同时降延迟与输出长度)·“许愿式编程”带自反馈RL可端到端生成可运行项目·原生视觉·1M上下文+384K输出·MIT开源", "weaknesses": "基准为官方自测(harmess 不同不可直接拼排名)·知识广度仍是短板·中文长文写作未验证·输出仍偏长·生态适配仍在完善", "best_for": "日常主力(替代V4-Flash)·仓库级代码修改·多步Agent任务·多模态编程·联网检索流程·成本敏感+隐私场景·本地部署", "price_note": "🆕 10/17 上线：模型名仍为 deepseek-flash，旧名 deepseek-v4-flash 自动路由到新版。闲时输入¥1/输出¥4·高峰(工作日9-12/14-18)输入¥2/输出¥8·缓存命中输入¥0.02/¥0.04。MIT开源可本地部署", "free_tier": "✅ MIT开源·HuggingFace/ModelScope可下载·官网免费", "decathlon": "34.7 / ¥13.3", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "DeepSeek V4-Pro", "emoji": "🎯", "provider": "DeepSeek", "series": "V4旗舰深度版", "tier": "旗舰(已开源)", "input_price": "¥3.00($0.44)", "output_price": "¥6.00($0.87)", "cost_per_task": "预计$0.08-0.15", "intelligence": 86, "speed": 74, "性价比": 86, "安全": 83, "综合": 85, "context": "1M", "params": "1.6T(MoE/49B激活)", "strengths": "8/13已开源V4-Pro-0813(增强Agent能力)·复杂推理深度远超Flash·长上下文性能稳定·多步Agent链式任务·支持本地部署·Harness官方配套模型", "weaknesses": "速度比Flash慢·Agent基准低于Flash正式版·生态仍在建设·涨价后成本上升", "best_for": "复杂推理任务·深度代码审查·多步Agent编排·Harness+Pro组合·本地私有化部署", "price_note": "🆕 8/13开源V4-Pro-0813·受8/17涨价影响·本地部署可绕开API成本", "free_tier": "✅ 开源权重免费下载(本地部署)", "decathlon": "未参榜", "score_note": "未参榜，评分沿用原口径"}, {"name": "Gemini 4 Neon", "emoji": "🟣", "provider": "Google", "series": "Gemini 4 · 11/18", "tier": "🆕 Gemini 4 系列", "input_price": "$3", "output_price": "$15", "cost_per_task": "$5.82（Terminal-Bench 4.1）", "intelligence": 86, "speed": 88, "性价比": 64, "安全": 85, "综合": 79, "context": "1M（输出 64K）", "params": "未公开", "strengths": "AA 智能指数 61.5·1M 上下文·在 OpenAI 公布表中与 Opus 5.5 接近", "weaknesses": "输出上限 64K（长输出场景受限）·单任务成本高于 Astra", "best_for": "多模态·中等预算 Agent·长上下文", "price_note": "$3/$15", "free_tier": "—（以官网为准）", "decathlon": "70.6 / ¥33.2", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Gemini 4 Carbon", "emoji": "🔵", "provider": "Google", "series": "Gemini 4 · 11/18", "tier": "🆕 12/15 起 Argon 自动转到这里", "input_price": "$2", "output_price": "$10", "cost_per_task": "—（估算）", "intelligence": 80, "speed": 90, "性价比": 77, "安全": 85, "综合": 80, "context": "1M", "params": "未公开", "strengths": "Argon 在 API 弃用后（12/1）官方推荐的首选替代·价格 $2/$10（11/30 前促销）", "weaknesses": "官方未公布完整基准·促销价 11/30 结束后可能调整", "best_for": "性价比主力·长上下文·多模态", "price_note": "促销 $2/$10（截至 11/30）", "free_tier": "—（以官网为准）", "decathlon": "59.4 / ¥22.5", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Gemini Helium", "emoji": "💨", "provider": "Google", "series": "Gemini · 12/18 发布", "tier": "🆕 更快更低延迟", "input_price": "$1.50", "output_price": "$7.50", "cost_per_task": "—（估算）", "intelligence": 92, "speed": 94, "性价比": 90, "安全": 84, "综合": 89, "context": "1M", "params": "未公开", "strengths": "12/18 发布：比 Gemini Hydrogen 性能更强、延迟更低、成本更低；$1.50/$7.50，100 万上下文；上线 Gemini API / AI Studio / Antigravity / Search AI Mode", "weaknesses": "未参加十项全能，评分按原口径估算", "best_for": "高性价比主力·速度优先", "price_note": "$1.50/$7.50", "free_tier": "✅ Gemini 免费层可用", "decathlon": "67.5 / ¥27.7", "score_note": "未参榜，评分沿用原口径"}, {"name": "Grok 4.7", "emoji": "⚡", "provider": "xAI（SpaceXAI）", "series": "Grok 4 · 9/28", "tier": "旗舰 · 工具调用", "input_price": "$2", "output_price": "$6", "cost_per_task": "≈$0.40", "intelligence": 62, "speed": 88, "性价比": 58, "安全": 64, "综合": 64, "context": "500K", "params": "未公开", "strengths": "9/28 发布·500K 上下文·$2/$6（缓存 $0.50）·Fast $4/$12·可配置推理·主打 agentic tool calling 与长程 Agent·知识截止 2026-05", "weaknesses": "十项全能 21.7（第 28）·上下文 500K 小于对手 1M·安全评分偏低", "best_for": "编程·实时信息·工具调用·Cursor 等第三方", "price_note": "$2/$6·缓存 $0.50·Fast $4/$12", "free_tier": "✅ Grok 网页有限免费", "decathlon": "21.7 / ¥22.1", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Kimi K3.1 Pro", "emoji": "🔥", "provider": "Moonshot(月之暗面)", "series": "国产开源·全能旗舰", "tier": "旗舰", "input_price": "$3.00", "output_price": "$15.00", "cost_per_task": "$0.86", "intelligence": 67, "speed": 75, "性价比": 44, "安全": 76, "综合": 60, "context": "256K", "params": "未公开(推测~1T+)", "strengths": "国产最强全能模型·中文能力顶尖·开源生态活跃·256K长上下文·价格适中", "weaknesses": "英文能力不如Claude/GPT·生态不如OpenAI·速度中等", "best_for": "中文任务·长文档处理·国产替代首选·学术研究·企业私有化部署", "price_note": "🟡 7月K3发布时输入涨3倍+输出涨4倍(对比K2.5)·告别低价策略·但仍是国产旗舰中性价比最优", "free_tier": "✅ 有限免费(kimi.moonshot.cn)", "decathlon": "37.7 / ¥114.8", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Qwen4 Max", "emoji": "🐬", "provider": "阿里云(通义千问)", "series": "3.8旗舰·MoE·视觉原生", "tier": "旗舰(27B已开源·Max陆续开放)", "input_price": "$2.00(¥12)", "output_price": "$6.00(¥36)", "cost_per_task": "≈$0.35", "intelligence": 64, "speed": 72, "性价比": 50, "安全": 84, "综合": 60, "context": "1M", "params": "2.4T(MoE/95B激活)", "strengths": "Arena综合全球第5·PaperBench 93.0创纪录·Vision Arena全球第2·OSWorld终端操作86.1主流第一·1M超长上下文·自主编程16天从零构建项目", "weaknesses": "SWE-bench Pro仅67.7(落后Fable 5的80.0)·真实软件工程修改稳定性不足·代码能力弱于GLM 5.2·交付需拆细才能执行到位", "best_for": "科研编程(PaperBench)·多模态理解·长文档分析(200页PDF)·国产Agent替代·法律/金融/医疗专业办公·自主Agent长周期任务", "price_note": "🆕 8月3日发布·$2/$6国际定价(仅Opus5的24%)·夜间5折·Token Plan ¥150/月起·8/18-19正式开源Max(2.4T)权重+27B笔记本可运行版本(ModelScope/HuggingFace已可下载)", "free_tier": "✅ 有限免费(chat.qwen.ai)·新用户1亿Tokens", "decathlon": "27.1 / ¥48.1", "score_note": "智能分=0.6×原智能分+0.4×十项全能；性价比=0.5×原性价比+0.5×(分/元×25，上限98)"}, {"name": "Qwen4-35B-A3B", "emoji": "🔷", "provider": "阿里云(通义千问)", "series": "Qwen4 · 12/4 开源", "tier": "🆕 开源（12/4）", "input_price": "开源可本地部署", "output_price": "—", "cost_per_task": "本地电费", "intelligence": 80, "speed": 88, "性价比": 96, "安全": 86, "综合": 87, "context": "1M", "params": "350亿 MoE（激活约 30亿）", "strengths": "12/4 正式开源·Qwen4 新一代架构·原生多模态·1M 上下文·笔记本可跑（30亿激活）", "weaknesses": "35B 级别，能力上限低于旗舰", "best_for": "本地 / 隐私任务·开发测试·高性价比", "price_note": "开源免费（本地）·API 价格见阿里云", "free_tier": "✅ 开源本地免费", "decathlon": "未参榜", "score_note": "未参榜，评分沿用原口径"}, {"name": "豆包 Seed 2.2 Preview", "emoji": "🫘", "provider": "字节跳动", "series": "Seed 2.2 · 12/14 Preview", "tier": "🆕 预览版", "input_price": "按订阅额度", "output_price": "按订阅额度", "cost_per_task": "0.05x 额度", "intelligence": 86, "speed": 82, "性价比": 90, "安全": 80, "综合": 87, "context": "未公开", "params": "未公开", "strengths": "12/14 上线·新增<b>音频输入</b>·多模态理解增强·Agent / 游戏开发 / Code to Video / 3D 建模突出·限时 0.05x 额度", "weaknesses": "Preview 版稳定性待观察·仅豆包工作平台可用", "best_for": "豆包生态·多模态 Agent·专业工作场景", "price_note": "限时 0.05x 倍率扣减订阅额度", "free_tier": "—", "decathlon": "未参榜", "score_note": "未参榜，评分沿用原口径"}, {"name": "Meta Muse Wonder Full", "emoji": "🌌", "provider": "Meta", "series": "Muse · 高配版", "tier": "专业工作旗舰", "input_price": "订阅制($50/$200每月)", "output_price": "含在订阅内", "cost_per_task": "按订阅折算", "intelligence": 84, "speed": 72, "性价比": 60, "安全": 88, "综合": 74, "context": "1M", "params": "未公开", "strengths": "AA智能指数56(与Claude Sonnet 5.5并列·上代Spark 1.3为48·六周涨8分)·SWE-Marathon 57.5%(超Opus 5.5 11.2pt)·Harvey法律LAB-AA 13.1分(Opus 5.5的3.1倍)·幻觉率仅23%(Astra 51%/Opus 59%)·ProofBench输出token少40%(450万→270万)·解题步骤120→62·Vals综合64.57排第五(超所有OpenAI模型)", "weaknesses": "无独立API(仅 Muse Code 订阅)·知识广度低于Astra(43)与Opus(46)·订阅制无法按量弹性·$50/月起门槛·价格折算成本高", "best_for": "高置信度专业工作(法律/合规/金融)·超长任务软件开发·对幻觉零容忍的场景·需要少token完成复杂推理", "price_note": "⚠️ 仅通过 Muse Code 订阅开放：Power $50/月(基础档20倍用量) / Maximum $200/月(80倍)·独立API未公布时间表", "free_tier": "❌ 无免费额度", "decathlon": "未参榜", "score_note": "未参榜，评分沿用原口径"}, {"name": "Mistral 5 Flash", "emoji": "🌬️", "provider": "Mistral", "series": "Mistral 5 · 12/19", "tier": "🆕 开放权重·最便宜", "input_price": "开源可本地部署", "output_price": "—", "cost_per_task": "¥3.0（十项全能，最低）", "intelligence": 52, "speed": 92, "性价比": 94, "安全": 80, "综合": 73, "context": "未公开", "params": "未公开", "strengths": "12/19 进十项全能榜·<b>36.9 分只花 ¥3.0</b>（全榜最低）·开放权重·AA 智能指数 40", "weaknesses": "绝对能力低（36.9）", "best_for": "超低价·批量·本地部署", "price_note": "开源可本地部署", "free_tier": "✅ 开源", "decathlon": "36.9 / ¥3.0", "score_note": "新模型按同一口径估算"}], "scoring_guide": {"intelligence": "基于Artificial Analysis Intelligence Index+Agent基准+代码能力综合评估·满分100·90+:顶级推理·80-89:旗舰水平·70-79:优秀中端·<70:入门/轻量", "性价比": "综合考虑每美元可获得的智能水平+速度+上下文长度+生态完善度·满分100·90+:极致性价比·80-89:高性价比·70-79:合理·<70:品牌溢价/专业溢价", "speed": "基于实际API响应速度(TTFT+生成速度)·满分100·90+:极快(<1s首Token)·80-89:快·70-79:中等·<70:慢(深度推理模型常态)", "综合": "智能50%+性价比35%+速度15%加权·满分100·90+:全能王者·80-89:综合优秀·70-79:偏科型·<70:特定场景专用·可选权益权重(生态/多模态/开源)替换性价比→见scoring_guide末尾 · 2026-12-15 说明：新增模型的智能分按 AA 指数换算（AA 59→95、61.5→96、64→97、64.8→98），未公布基准的为估算 · 2026-12-15 起：有「十项全能」成绩的模型，智能分=0.6×原智能分+0.4×十项全能，性价比=0.5×原性价比+0.5×(分/元×25，上限98)；未参榜模型沿用原口径", "安全": "开源透明度+安全围栏+红队测试+对齐投入·满分100·≥85绿(安全标杆:Claude/DeepSeek开源/Qwen开源)·70-84琥珀(有安全措施但透明度不足)·<70灰(安全投入不足:xAI)", "生态": "生态成熟度=开发者社区+工具链+第三方集成+文档质量·满分100·90+:完整生态(OpenAI/Claude·海量SDK/插件/教程)·80-89:成熟生态(DeepSeek/Gemini)·70-79:成长中(国产新旗舰)·<70:早期(新发布/小众)", "多模态": "多模态能力=图像输入+音频+视频理解+生成·满分100·90+:全模态旗舰(GPT-5.6/Gemini/Qwen3.8-Max)·80-89:视觉+音频强(Claude/GPT)·70-79:仅图像输入·<70:纯文本(DeepSeek V4系列)", "开源": "开源程度=权重公开+许可证宽松度+社区贡献+可私有部署·满分100·90+:完全开源可商用部署(DeepSeek/Qwen开源版·本地部署)·80-89:开源但有限制·70-79:部分开源(仅小模型)·<70:闭源(OpenAI/Anthropic/xAI)", "权益权重用法": "综合(权益版) = 智能50% + 权益维度25%(生态/多模态/开源三选一或加权) + 速度15% + 性价比10%。示例：看重开源→综合=智能50%+开源25%+速度15%+性价比10%；看重多模态→综合=智能50%+多模态25%+速度15%+性价比10%", "updated": "2026-11-28"}, "key_takeaways": ["🥇 <b>十项全能（12/15）：GPT-6.3 Astra 92.1 分第一</b>，开销 ¥24.7、3.7 亿 token；第二名 GPT-6.2 Astra 84.0 需 ¥53.2——分数高 8.1，开销不到一半", "👑 <b>Claude 系</b>：Mythos 5.2 77.0（¥144.1）、Fable 5.2 68.5（¥126.7）、Opus 5.5 62.9（¥27.4）、Sonnet 5.5 57.3（¥23.8）——最强的 Claude 反而最贵", "💰 <b>按「分/元」算性价比</b>：GPT-6.3 Astra 3.7 分/元，是前排里最高；GPT-6.1 Sol 5.3 分/元（仅 67.8 分）；GPT 6 Luna 15.9 分/元（仅 22.2 分）；最贵的 Mythos 5.2 只有 0.53 分/元", "⚠️ <b>DeepSeek V4.1-Flash-1214</b>：十项全能 46.5（第 13），但为 13 道题耗了 <b>29.3 亿 token</b>（Astra 的 8 倍）、开销 ¥22.7 与 Astra 相当 → <b>token 单价便宜 ≠ 任务总成本低</b>", "📌 <b>十项全能≠综合能力</b>：13 题 / 10 类 / 60-100 分钟限时 / 带自家 Agent（Claude Code、Codex）/ xhigh；6 道设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 双评分。站方自述「AI 娱乐测试，不代表模型综合能力」——它是「限时交付」榜，不是「日常好不好用」榜", "🆕 <b>本轮新增/更名</b>：Claude Mythos 5.2、GPT-6.2 Astra；Kimi K3 → K3.1 Pro；Qwen3.8-Max → Qwen4 Max；GPT-6.1 Sol Ultrafast → GPT-6.1 Sol；移除 GPT-5.6 Luna", "🆕 12/18：Google 发布 Gemini Helium（$1.50/$7.50、1M、延迟更低），替换了 Gemini 4 Hydrogen 的位置；未参加十项全能，评分按原口径估算", "🆕 12/21：Anthropic 发布 Claude Opus 5.6 / Sonnet 5.6，与 5.5 同价（$4/$20、$2/$10）；十项全能 Opus 5.6 89.9 第 2（¥35.4）、Sonnet 5.6 76.6（¥14.0）", "💰 12/23 十项全能 37 模型：Mistral 5 Flash 36.9 分只花 ¥3.0（全榜最低）；Gemini Helium 67.5（¥27.7）", "🆕 12/21 OpenAI 推邀请制 <b>OpenAI Voyager</b>（首个模型 <b>GPT-Ada</b>：64 位 RISC-V CPU 核心性能约参考核心 5 倍；网络安全评级 Critical）与 <b>GPT-6.2 Cyber</b>（ExploitBench Plus 任意代码执行 82.7%）——均不开放给个人，不进本表", "💨 Google 12/22：<b>Gemini Helium</b> 比 Hydrogen 少用 40%+ 输出 token 且智能持平；成为 Gemini App 新 agent 默认模型", "📈 Anthropic Opus 5.6：Terminal-Bench 4.1 由 69.2% → 73.0%；Artificial Analysis 智能指数登顶（65，max 档）"], "price_adjustments": [{"model": "Claude Opus 5.6", "date": "2026-12-21", "change": "🆕 发布：$4/$20（与 5.5 同价，1M 上下文、128K 输出）", "reason": "十项全能 89.9（第 2）", "impact": "只比 Astra 低 2.2 分，但测试开销 ¥35.4 高于 Astra ¥23.9"}, {"model": "Claude Sonnet 5.6", "date": "2026-12-21", "change": "🆕 发布：$2/$10（与 5.5 同价）", "reason": "十项全能 76.6（第 5）", "impact": "¥14.0 拿 76.6 分，中端性价比突出"}, {"model": "Mistral 5 Flash", "date": "2026-12-19", "change": "🆕 进十项全能榜：36.9 分 / ¥3.0（全榜最低）", "reason": "开放权重", "impact": "超低价档；能力上限低"}, {"model": "GPT-6.3 Astra", "date": "2026-12-12", "change": "🆕 发布（价格与 GPT-6.2 Astra 相同：$8/$40；>272K 输入 $16/$60）", "reason": "1.05M 上下文·持久模式 24h·原生音视频输入·API 提速 25%", "impact": "单价不变但能力提升、单任务成本明显下降（$4.40 vs Opus 5.5 $14.30）"}, {"model": "Gemini 4 Argon", "date": "2026-12-01", "change": "⚠️ 在 Gemini API 弃用（未给停用日期），12/15 起自动转发到 Carbon", "reason": "官方推荐改用 Carbon 或 Neon", "impact": "用 Argon 的脚本/服务要改模型 ID；别等到自动切换才发现"}, {"model": "Claude Fable 5.2", "date": "2026-12", "change": "🆕 发布：$8/$40，1M 上下文、输出 128K", "reason": "AA 智能指数 64.8（OpenAI 公布表中最高）", "impact": "最强推理但最贵；难任务专用"}], "checkedAt": "2026-12-27"};


// ===== 机会雷达（新事物→该不该上车→怎么上车）=====
// 机制：每次新技术/趋势出现→联网调研真实案例→判断风口/苗头→推理可行性→给上车路径（技能/配置/流程图）
// 每日更新时：有新技术出现则新增/更新条目；无新技术则保持并刷新 updated
var OPPORTUNITY_RADAR = {
  updated: "2026-11-28",
  headline: "5 个方向研判：①AI代理接单（现在就能做）②AI内容创作（6-12个月窗口）③AI炒股（是坑）｜9/12新增：④SQL训练场（能力资产·纯前端可做产品）⑤AI内容复利（把每日学习变成内容资产）",
  intro: "机制说明：每次新技术更迭 → 联网调研别人怎么用 AI 赚钱（漫剧/接单/电商/炒股等）→ 判断风口与苗头 → 推理可行性 → 给上车路径（从哪入手/学什么技能/需要什么配置/流程图）。判断标准：需求真实性 × 门槛 × 竞争 × 我的匹配度 × 风险。",
  items: [
    {
      emoji: "🤖",
      title: "AI 代理接单（OPC 一人公司）",
      tag: "⭐ 最契合你",
      verdict: "风口已现但竞争未饱和——你已掌握 Claude Code/Harness，做 AI 代理接单是【技能复用】而非从零开始，且与求职（经营分析）互为作品集",
      evidence: "真实案例：ClawWork 用 OpenClaw 11 小时赚 $15K（GitHub 热榜）；OpenClaw 接单月入 ¥10,000+ 完整指南（掘金）；「龙虾」OPC 模式一人开公司 25 分钟赚 8000 元；00 后应届生靠 AIGC 年营收近千万。核心逻辑：中小企业降本刚需+AI 自动化供给不足=信息差红利",
      feasibility: "需求真实（企业数据整理/爬虫/文档自动化/PPT/周报是高频外包）· 门槛中等（会调 Agent+找单渠道）· 竞争初期（会的人还不多）· 我的匹配度高（工具链已就绪+有网站维护实战）· 风险：平台政策与价格战",
      skills: "Agent 框架（Harness/Claude Code/OpenClaw 三选一精通）· 提示词工程 · 基础编程（Python/Node）· 需求沟通与交付规范",
      setup: "现有电脑 + DeepSeek API（低成本）或本地部署 Qwen3.8-27B + 接单渠道（闲鱼/猪八戒/Upwork/小红书引流）",
      path: [
        "学透 Harness + 本地部署 Qwen3.8-27B（笔记本可运行版已开源·8/19实操：装 Ollama→ollama run qwen3:8b→Harness API 地址指向本地）",
        "跑通第一个自用自动化当作品集：scripts/automation_starter.py（每日资讯汇总器）已就绪——改造成你的需求（数据整理/简历批量优化/网站维护）",
        "闲鱼/小红书挂【AI 自动化代做】接首单（定价 50-200 元小单试水）",
        "从单脚本升级到【流程自动化解决方案】（客单价 ×10，按月订阅制）",
        "案例反哺求职：把 3 个交付案例写进简历/面试=比证书更硬的作品集"
      ],
      risk: "别接超出能力的单（先小单试水）；交付前测清 AI 幻觉边界；接单数据打码保护客户隐私"
    },
    {
      emoji: "🎬",
      title: "AI 内容创作（漫剧/短视频/小说）",
      tag: "有 6-12 个月窗口",
      verdict: "中高可行性——你有 B站 UP 主身份（刀战大神，真实粉丝基础）+写小说兴趣，是 AI 辅助创作赛道的差异化入场者，但窗口期有限",
      evidence: "真实案例：重庆一人用 AI 完成全部创作的漫剧《我和我的AI男友》上线；36氪报道 AI 漫剧正在批量养成赛博抽卡师；应届生 AIGC 轻量化创业（年营收近千万）；你本人已用 AI 维护网站=创作工具链熟练度已验证",
      feasibility: "内容蓝海但竞争在起（窗口 6-12 个月）· 门槛低但差异化难 · 你的 B站账号权重+刀战人设是壁垒 · 风险：平台 AI 内容标识政策收紧",
      skills: "AI 剪辑/配音/字幕自动化（降本增产）· AI 绘图/漫剧工具链 · 小说大纲方法论（呼应创作工作台点子）· 平台运营（你已有）",
      setup: "现有设备 + B站/抖音/小红书账号 + Harness 辅助批量处理脚本",
      path: [
        "第一步先提质增效：用 AI 把刀战视频制作时间砍一半（剪辑/文案/封面自动化）",
        "跑通一条 AI 漫剧/动画短片验证单人产能（10 分钟短片全流程）",
        "结合小说兴趣做【AI 辅助连载】差异化内容（你的克苏鲁/玄幻偏好是选题富矿）",
        "多平台分发（B站为主+抖音/小红书切片引流）",
        "保持刀战大神人设的真实感——AI 是产能放大器，不是人设替代品"
      ],
      risk: "别做无差异化全 AI 内容（同质化必死）；AI 内容标注政策要跟进；先验证再投入"
    },
    {
      emoji: "📈",
      title: "AI 炒股（自动交易方向）",
      tag: "⚠️ 避坑",
      verdict: "不建议直接上——大量【AI 炒股】是卖课割韭菜；AI 无法访问实时行情是硬伤；正确姿势是 AI 做【信息整理】而非【自动交易】",
      evidence: "真实调查：记者实测【AI 炒股狂赚 5 万】为炒作实为引流卖课；AI【龙虾】炒股有人称月赚 90%、有人 20 万亏 8 万；个别 50 岁男子 AI 自动炒股跑赢大盘案例不可复制（数据源/回测/运气成分大）",
      feasibility: "自动交易门槛极高（实时数据源/风控/回测体系）· 散户量化是机构红海 · 你的定位=炒股小白 → AI 辅助理解、自己决策才是正道",
      skills: "无需新增——用现有工具读研报/财报/复盘即可（stock 板块已在做）",
      setup: "无额外配置（不花钱买课/荐股群）",
      path: [
        "用 AI 读每日研报+复盘（现有 stock 板块已具备）",
        "学基础分析框架（小白课堂：量价/周线/估值）",
        "用 AI 生成【决策备忘】但自己拍板（AI 结论必须人工核验）",
        "坚决不碰：付费荐股群/自动交易软件/任何【稳赚】话术"
      ],
      risk: "任何【稳赚】【月赚翻倍】话术=骗局；AI 生成的财经结论存在幻觉，必须交叉验证"
    },
    {
      emoji: "🗄️",
      title: "数据分析 + 策略运营 能力训练平台（原SQL训练场升级）",
      tag: "🎓 能力资产 · 对标策略运营JD",
      verdict: "升级定位：不只是练SQL，而是打造「策略运营」岗位的能力训练系统。依据字节跳动策略运营岗真实JD（作者策略运营·抖音增长）反推能力模型，逐项设计可训练模块——纯前端可实现（sql.js跑SQL + Pyodide跑Python），零服务器成本，且平台本身就是最强的能力证明。",
      evidence: "真实JD依据（字节·作者策略运营/规模化运营方向）：①熟练使用SQL、数据分析与问题拆解能力扎实 ②实验分析、指标体系设计经验加分 ③对AI产品/LLM/Agent/Workflow有较强兴趣，理解AI如何提升运营效率 ④善于将复杂业务问题量化拆解和系统化思考 ⑤职位描述含：运营策略设计、case拆解、运营SOP优化、工作流建设、AI能力与自动化工具落地、数据监控/效果分析/实验复盘、方法论沉淀",
      feasibility: "技术可行性高：sql.js（浏览器跑真实SQLite）+ Pyodide（浏览器跑真实Python/pandas）→ 全部纯前端、GitHub Pages 部署、0成本 · 内容成本中等（题库+数据集需自己积累，但可复用你现有网站基础设施）· 竞争：市面刷题站偏算法题，缺「策略运营业务场景」训练 · 匹配度高（SQL是JD硬性要求，Agent正是JD第2条）· 风险：需要持续投入内容",
      skills: "SQL（JD硬性要求）· Python数据处理 · 指标体系设计 · 实验分析(A/B) · 业务问题拆解 · AI Agent搭建（JD第2条）",
      setup: "复用现有网站项目：sql.js + Pyodide（均CDN引入）+ 内置数据集(CSV/JSON) + localStorage 存进度 + GitHub Pages（0成本）",
      path: [
        "【能力模型·9维·基于字节JD拆解】①SQL数据提取(硬性·强可训练)②Python数据处理(强可训练)③数据分析思维(数据集探索)④业务问题拆解(量化拆解+系统化思考)⑤指标体系设计(JD加分项)⑥实验分析A/B(JD加分项)⑦AI/Agent运营落地(JD第2条·搭Agent并量化提效)⑧运营SOP/工作流设计⑨方法论沉淀(复盘+案例库)",
        "【模块1·SQL训练场·1周MVP】sql.js跑真实SQL：题库分层(基础查询/聚合/JOIN/窗口函数/业务场景)·自动判分(结果集比对)·错题本。业务场景题是重点(次日留存/漏斗转化/渠道ROI/高价值用户)",
        "【模块2·数据集实验室·1周】内置真实业务数据集(内容平台/电商/增长)→ 给业务问题自己写SQL+Python找答案。例：某类作者3个月活跃度下降30%，用数据找原因(按渠道/内容类型/时段拆维度)",
        "【模块3·指标设计工坊】给业务场景→设计指标体系(北极星指标+拆解树)，对比参考答案。例：设计抖音作者生态健康度指标体系(活跃/留存/内容供给/变现)",
        "【模块4·实验分析训练】A/B场景：给实验数据→判断显著性→结论是否可信→下一步。例：新推荐策略CTR+2%，能否判定成功(样本量/显著性/辛普森悖论)",
        "【模块5·Case拆解训练·JD明确要求】给真实运营现象→拆解问题→输出可落地方案。例：头部作者流失率上升，怎么排查+怎么留",
        "【模块6·AI Agent实操·JD第2条】从0搭一个运营Agent(自动周报/自动数据分析/自动回复)→用Harness+V4.1 Flash→量化提效(节省多少时间)",
        "【模块7·能力雷达】9维自评+训练进度→自动对标JD→输出差距清单与学习建议(复用网站现有技能雷达机制)"
      ],
      risk: "别贪多：先把模块1(SQL)做到能用，再扩展；数据集注意脱敏(不用真实业务敏感数据，用公开/模拟数据)；每道业务题都要回答「业务上意味着什么」——否则只是打字练习；不要把训练平台做成又一个信息展示页"
    },
    {
      emoji: "📈",
      title: "AI 内容复利（把每日学习变成内容资产）",
      tag: "💰 副业 · 慢启动高复利",
      verdict: "你已经在每天做这件事（逛AI资讯+写观察+维护网站），边际成本几乎为0——把它顺手发出来就是一条内容资产线。不追求立刻赚钱，追求6-12个月的复利（影响力→机会/接单/付费）。",
      evidence: "AI工具实操/教程类内容在小红书/B站持续有需求 · 『个人网站+每日AI自动更新』本身就是稀缺选题 · 你已有 B站UP主经验（内容能力具备）",
      feasibility: "门槛低（已在做）· 需求真实 · 变现慢（6-12个月）· 匹配度高（学习习惯+内容经验+网站作品）· 风险：需持续输出，容易半途而废",
      skills: "选题与标题 · 简单剪辑/排版 · 平台运营（只选1个主阵地）",
      setup: "手机+电脑即可；网站本身就是素材库（每日更新随手截图即内容）",
      path: [
        "定主阵地：只选1个（建议小红书或B站）",
        "选题公式：【我遇到的问题 + AI怎么解决 + 效果】——例：我用AI把个人网站做成每天自动更新",
        "每周2-3条，从正在做的事取材（不额外造内容）",
        "3个月目标：不追粉丝，只验证『有没有人看/问』——有人问=需求信号",
        "6个月：沉淀体系化内容（如 AI工作流实战系列）→ 接单/咨询/付费专栏",
        "关键指标不是播放量，而是【私信咨询数】——那才是钱"
      ],
      risk: "别为流量放弃能力提升；不要一开始就想变现（先验证需求）；注意隐私（不晒敏感信息）"
    }
  ]
};

// ===== AI 生活妙用（AI 改善生活品质·方便生活·增长见识）=====
// 原则：AI 负责【信息检索+策略生成+提醒】，人负责【决策+执行】
// 每个场景：AI怎么做 → 工具 → 技巧 → 注意事项
var AI_LIFE_HACKS = {
  updated: "2026-11-28",
  headline: "AI 不止学习赚钱——8 个让生活更省心/更懂你的场景（抢票/买衣服/菜单/比价/办事/出行/体检/阅读）",
  intro: "原则：AI 负责【信息检索+策略生成+提醒】，你做【决策+执行】。AI 不替你做危险的事（自动付款/自动交易），但能把繁琐变简单——改善生活品质，才是 AI 对你最大的复利。",
  // #82: 台风季天气安全卡（极端天气时置顶，每日更新天气状态）
  weather_safety: {
    active: true,
    title: "⛈️ 台风季天气安全卡",
    date: "2026-08-29",
    summary: "台风【沙德尔】影响减弱：广州雨势逐步减弱（广州日报）·广东局部仍有暴雨大暴雨·新台风消息跟进·湿度仍高",
    items: [
      "🚶 出行：折叠伞+防水鞋+避开低洼积水路段，骑行避开隧道下穿/立交桥底",
      "⚡ 雷雨安全：不在树下/广告牌/电线杆下停留，户外不举金属物",
      "🏖️ 海边/山区：沙德尔影响时段暂停海边/山区活动，风大浪高+山体滑坡风险",
      "🧺 防潮：湿度高·衣物放干燥剂·米面干货密封罐存储防霉变",
      "🗓️ 通勤：雨天交通慢30%·预留缓冲时间·手机充满电+带充电宝"
    ]
  },
  items: [
    {
      emoji: "🚄",
      title: "AI 抢票助手",
      tag: "节假日刚需",
      how: "AI 生成购票策略：①预售日历提醒（高铁提前15天放票，设好提醒）②捡漏时段（放票后30分钟未支付回流/开车前1-2天退票高峰/夜间23点后）③分段购票（直达无票时拆成两段：广州南→深圳北+深圳北→目的地）④官方候补优先（成功率高于第三方）",
      tool: "12306官方APP候补 + 智行/携程开售提醒 + 日历提醒",
      tip: "候补+第三方提醒双保险；短途可以多买一站或少买一站再补票；高峰期提前蹲守预售",
      risk: "别用外挂脚本抢票——12306反爬会封号；第三方【加速包】大概率是智商税"
    },
    {
      emoji: "👕",
      title: "AI 买手：买到合身的衣服",
      tag: "你的身材专属",
      how: "把身材参数（170cm/60.65kg偏瘦）告诉 AI → 生成精准搜索词（如【重磅棉落肩T恤男 250g 肩宽45cm】【九分西裤 裤长92 腰围76】）→ 按【肩宽/胸围/衣长】三围比对尺码表 → 同款 3 平台比价 → 加购物车冷静 24 小时再下单",
      tool: "AI 搜索词生成 + 淘宝/京东/拼多多 + 尺码对照表",
      tip: "看商品评价里【身高体重参考】最准；偏瘦体型选【修身微松】剪裁，避开紧身（显单薄）和极端宽松（压个子）；裤脚在脚踝上2-3cm显高",
      risk: "AI 建议的码数要人工核对评价再定；别被【AI 推荐】【限时】诱导冲动消费——冷静期是防剁手神器"
    },
    {
      emoji: "🍳",
      title: "菜单生成器：增肌+结石友好",
      tag: "健康刚需",
      how: "拍照冰箱/说出食材 → AI 按约束生成菜谱（蛋白质≥130g/天·低草酸避开菠菜苋菜浓茶·控钠≤5g）→ 每周日晚批量生成下周 7 天食谱+采购清单 → 贴冰箱执行",
      tool: "多模态 AI（Qwen3.8-27B 本地部署可看图）+ 薄荷健康记录",
      tip: "先囤鸡胸肉/鲈鱼/鸡蛋/糙米/红薯；训练后 30 分钟快碳+乳清蛋白；柠檬水常备抑制草酸钙结晶",
      risk: "AI 菜谱要自己核对食材草酸含量；饮食细节以医嘱为准"
    },
    {
      emoji: "💰",
      title: "全网比价助手",
      tag: "省钱",
      how: "输入商品名 → AI 抓取京东/淘宝/拼多多同款价格+历史价格曲线 → 判断当前是否好价（对比历史低价）→ 生成入手建议（现在买/等大促/换渠道）",
      tool: "AI 比价脚本/浏览器插件 + 慢慢买历史价查询",
      tip: "大件（家电/手机）等 618/双11/百亿补贴；日用品拼多多更便宜；买前先看历史价防【先涨后降】",
      risk: "只比【自营/官方店】同款，谨防翻新/山寨低价；比价结果人工确认型号完全一致"
    },
    {
      emoji: "📋",
      title: "个人办事日历",
      tag: "省心",
      how: "AI 把你的证件/事项做成自动提醒日历：护照换发（到期前6个月）、港澳通行证签注（7个工作日）、驾驶证期满换证、医保续缴（断缴3个月内）、公积金提取 → 到期前30天/7天各提醒一次",
      tool: "日历+提醒（life-tips 板块升级）+ AI 材料清单生成",
      tip: "广州事项用微信预约（出入境/政务大厅）；办事材料让 AI 列清单，一次带齐免跑两趟",
      risk: "政策会变动，重要事项（如签证新政）办事前再人工确认一次"
    },
    {
      emoji: "🏃",
      title: "周末出行规划师",
      tag: "广州出发",
      how: "输入预算/天数/天气 → AI 生成1-2日行程（省内：潮汕美食/惠州海滩/清远漂流/深圳东西涌徒步）+ 交通/住宿/餐厅推荐 + 避坑提示",
      tool: "AI 行程生成 + 12306/顺风车 + 天气 API",
      tip: "8月下旬错峰：暑假尾巴人少价低（机票酒店比上旬便宜20-30%）；广州午后雷雨频繁，行程备室内方案",
      risk: "景区实时政策（预约/限流）AI 不一定知道，出发前查官方公众号"
    },
    {
      emoji: "🩺",
      title: "体检报告解读助手",
      tag: "健康管理",
      how: "体检报告拍照 → AI 解读指标变化（对比上次体检）→ 异常项分级提醒（复查/观察/正常）→ 生成复查日历（按医嘱周期设置）",
      tool: "多模态 AI + 医院在线预约",
      tip: "AI 只做【科普+提醒】不做诊断；指标异常第一时间挂专科；结石预防=每天≥2.5L水+控草酸",
      risk: "严禁 AI 诊断替代就医；体检报告含隐私，别传公共云端"
    },
    {
      emoji: "📖",
      title: "每日一文：增长见识",
      tag: "自我提升",
      how: "AI 每天从【当日资讯+知识库+AI动态】里选 1 篇最有价值的深度内容 → 三层阅读法（1分钟速览/10分钟精读/30分钟深挖+记笔记）→ 读后 AI 出 2 个思考题检验理解",
      tool: "知识库搜索（search.html）+ AI 摘要",
      tip: "固定时间读（如晚8点）；每周挑1篇写300字读后感——既是见识也是面试素材",
      risk: "选权威来源（券商研报/权威媒体/官方文档），警惕 AI 生成的【看起来很专业】的垃圾文"
    }
  ]
};

// ===== 技能雷达图（经营分析/商业化运营能力模型·每周自评）=====
// 机制：8维自评1-5星 → 雷达图可视化 → 短板自动给学习建议 → localStorage 保存可重评
var SKILL_RADAR = {
  updated: "2026-11-28",
  role: "经营分析 / 商业化运营 能力模型",
  intro: "每周自评一次（点击星星 1-5 星）→ 雷达图可视化差距 → 自动按短板生成学习建议。数据保存在本机浏览器，可随时重评。目标岗位：字节/腾讯/美团/小红书/微众/SHEIN/滴滴 的 经营分析、商业化运营。",
  dimensions: [
    {emoji:"🧠", name:"产品思维", desc:"需求分析/功能设计/PRD/用户洞察", how:"每周拆解 1 个 AI 产品（豆包/Kimi/钉钉AI）的迭代逻辑，写 1 个功能假设+验证方法", resource:"人人都是产品经理·AI产品专栏 / AI学院课程"},
    {emoji:"📊", name:"数据分析", desc:"指标拆解/漏斗分析/A/B实验解读", how:"用 SQL 跑 1 个用户行为漏斗；每周复盘 stock 板块数据练手", resource:"牛客网数据分析题库 / 每日一练数据分析题"},
    {emoji:"🗄️", name:"SQL", desc:"查询/聚合/窗口函数/性能优化", how:"每天 1 道 SQL（牛客 SQL 题库），把每日一练的 SQL 实操独立重写一遍", resource:"牛客网SQL题库 / LeetCode SQL 专题"},
    {emoji:"✍️", name:"Prompt工程", desc:"结构化提示/少样本/思维链/防幻觉", how:"每天挑 2 个真实场景（求职/学习/生活）重写提示词并对比效果，沉淀自己的提示词库", resource:"Prompt 工程指南 / AI学院 / 每日一练Prompt题"},
    {emoji:"🤖", name:"AI技术认知", desc:"大模型原理/MoE/Agent/RAG/API成本", how:"每周精读 1 个概念（用每日一词+小白课堂），动手部署 1 个开源模型（Qwen3.8-27B）", resource:"AI动态追踪 / 小白课堂 / 机会雷达"},
    {emoji:"📈", name:"增长方法论", desc:"北极星指标/AARRR/裂变/留存/ROI", how:"每周拆解 1 个 AI 工具的获客/留存案例，画增长漏斗图", resource:"增长黑客案例 / 每日一练增长题 / 面试冲刺"},
    {emoji:"🏭", name:"行业认知", desc:"AI竞争格局/开源生态/商业化/监管", how:"每天读当日 AI 动态+每周写 1 篇 300 字行业观察（可作面试作品集）", resource:"AI动态追踪 / 每日一文 / 机会雷达"},
    {emoji:"🇬🇧", name:"英语", desc:"技术文档阅读/海外资讯/开源社区", how:"每天读 1 条英文 AI 资讯（TechCrunch），不懂的让 AI 精讲", resource:"英文 AI 资讯 RSS / GPT 辅助精读"}
  ]
};

// ===== 目标公司雷达（#97：求职中心可视化卡片墙）=====
// 每日更新时：可刷新 each 公司的 insight（AI 行业观察一句话）；进度从本地 tracker 读取
var TARGET_COMPANIES = {
  updated: "2026-11-28",
  headline: "7 家目标公司 · 定位 经营分析 / 商业化运营 · 投递进度实时同步",
  items: [
    {emoji:"📱", name:"字节跳动", tier:"🥇第一梯队", role:"经营分析/商业化运营", insight:"豆包生态高速扩张期——AI应用落地深度行业领先，Agent产品化方向与我的作品（AI增长中台）高度契合", greeting:"greetings.md#字节跳动"},
    {emoji:"🐧", name:"腾讯", tier:"🥇第一梯队", role:"经营分析/商业化运营", insight:"混元/元宝加速产品化+数据生态优势——我做过经营分析（30+BI报表）也做过AI增长，双能力匹配", greeting:"greetings.md#腾讯"},
    {emoji:"🍔", name:"美团", tier:"🥇第一梯队", role:"经营分析", insight:"2027校招新增AI原生岗位——本地生活AI化场景多，我懂线下+线上双场景（平安400+网点经营分析）", greeting:"greetings.md#美团"},
    {emoji:"📕", name:"小红书", tier:"🥈第二梯队", role:"经营分析/内容运营", insight:"内容+电商+AI结合最好的平台之一——我本身是B站UP主，懂内容又懂AI，能快速上手UGC运营场景", greeting:"greetings.md#小红书"},
    {emoji:"🏦", name:"微众银行", tier:"🥈第二梯队", role:"商业化运营", insight:"数字银行AI化标杆——我金融背景（平安）+AI增长双能力，懂合规又懂增长，组合稀缺", greeting:"greetings.md#微众银行"},
    {emoji:"👗", name:"SHEIN", tier:"🥈第二梯队", role:"商业化运营", insight:"供应链+AI全球标杆——我做增长擅长AI渠道归因与成本控制（月毛利80万+），匹配出海增长场景", greeting:"greetings.md#SHEIN"},
    {emoji:"🚗", name:"滴滴", tier:"🥉第三梯队", role:"商业化运营", insight:"出行场景数据量大——我做AI增长中台（实时监控+AI归因），供需调度类业务数据密集型匹配", greeting:"greetings.md#滴滴"}
  ]
};

// ===== 我的智能日历（#100：把散落日期聚合为提醒·挂每日待办内）=====
// 公开通用节点（每日更新时维护）；个人事件（体检复查等）由用户在页面本地 localStorage 添加，不外泄
var CALENDAR_EVENTS = {"updated": "2026-12-27", "headline": "未来两周·广州可去处", "items": [{"date": "12/27–28", "text": "广州早晨最冷：北部 2-3℃、中部 4-6℃、南部 6-8℃（27 日晴 14/4℃）。", "url": "https://m.gmw.cn/2026-12/27/content_1304598702.htm"}, {"date": "12/27", "text": "《Spirit circle-魂环-》12/27 18:00（日本时间）3 小时特别篇一次放第 1-7 话。", "url": "https://twinengine.jp/news/21576"}, {"date": "12/30", "text": "广东省气象部门招聘报名截止 16:00（33 人）。", "url": "https://hrss.gd.gov.cn/gkmlpt/content/4/4995/mpost_4995523.html"}, {"date": "12/31", "text": "物语系列跨年特番；北京路跨年夜无大型群众性活动；广州地铁分阶段延时（以公告为准）。", "url": "https://www.sohu.com/a/1119928626_161795"}, {"date": "12/31–1/2", "text": "李荣浩「黑马」巡演：广州大学城体育场连演三场。", "url": "https://m.21jingji.com/article/20261113/herald/05f0163e45dcee99103fe2f911b72181_zaker.html"}, {"date": "12/31–1/1", "text": "萝岗香雪文化季跨年：18:00-21:00 至泰广场（篝火、非遗傩舞、跨年音乐会）。", "url": "https://mp.weixin.qq.com/s/KXEZp48Ynnp4tODBIOQkqw"}, {"date": "2027-01-01", "text": "2027 大湾区灯会（庙会）南沙亮灯，展期至 3/31。", "url": "https://www.gd.gov.cn/gdywdt/dsdt/content/mpost_4992658.html"}, {"date": "2027-01-01~03", "text": "元旦放假 3 天。", "url": "https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html"}, {"date": "2027-01-05", "text": "《茉莉花官吏伝》《Mera x Death》开播。", "url": "https://times.abema.tv/articles/-/10297214"}, {"date": "2027-01-08", "text": "《Spirit circle-魂环-》第 8 话起播出（全 18 话）。", "url": "https://modify.animageplus.jp/articles/detail/68572"}, {"date": "2027-01-10", "text": "以旧换新申报截止（多数地区）。", "url": "http://qiche365.org.cn/index.php/index/article/detail/id/43773.html"}, {"date": "2027-02-05", "text": "春节假期 2/5（除夕）-2/13（正月初八）共 9 天；1/31、2/14 上班。", "url": "https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html"}]};

// ===== AI 行业观察档案（#96：每日AI分析的沉淀，可手写追加）=====
// 每日更新时：把当日 ai-track/news 的核心分析提炼为一条观察（date+topic+summary）加到数组头部
// ===== 我的 AI 判断台账（突破一：把信息消费转为能力资产）=====
// 每条 = 主题 + 我的判断(可验证的预测) + 判断日期 + 验证日期 + 结果 + 证据
// 渲染时合并内置示例 + 用户本机自记(localStorage: myJudgments) → 自动算准确率
var AI_JUDGMENTS = {
  updated: "2026-11-28",
  items: [
    {date:'2026-09-07', topic:'开源模型追平闭源旗舰', judgment:'我判断：3-6个月内，开源模型会在主流benchmark追平闭源旗舰（Opus/GPT系列），且保持成本优势', verifyDate:'2026-12-07', status:'已验证', result:'正确', evidence:'9/10 DeepSeek V4.1 Flash 发布——多个benchmark超Claude Opus 5与GPT-5.6 Sol，MIT开源、API峰值$0.3/$1.2，验证了判断（比预期更快）', action:'✓已应验：①把这次判断写成行业观察《开源追平闭源意味着什么》②升级工具链 Harness+V4.1 Flash 实测 ③继续跟踪下一个开源发布(Qwen/GLM)是否延续'},
    {date:'2026-09-04', topic:'GPT-6会引爆AI安全治理议题', judgment:'我判断：GPT-6 Astra（8月因安全暂停）发布后，"AI安全治理"会从技术圈话题变成行业/政策议题', verifyDate:'2026-09-11', status:'已验证', result:'正确', evidence:'9/9-9/11 美国加州签署AI安全法案（Anthropic/OpenAI支持）；OpenAI系统卡披露推理可监控性下降引发安全研究者关注——安全治理确实进入政策议程', action:'✓已应验：①简历技能栏补『AI安全治理/AI合规认知』②了解红队测试/安全评估术语 ③关注国内AI监管政策(工信部人工智能+软件)'},
    {date:'2026-09-11', topic:'AI硬件是A股结构主线', judgment:'我判断：AI硬件（覆铜板/元件/光通信）在普跌行情中会持续跑赢，是政策+涨价双驱动的结构主线', verifyDate:'2026-09-18', status:'待验证', result:'', evidence:'9/11 覆铜板+4.31%/元件+1.80%/MLCC+1.76% 逆势走强（沪指-1.18%），初步验证中', action:'📌今天要做：①留意覆铜板/元件/光通信是否继续跑赢大盘 ②若连续3日跑赢→记入观察清单(不追高) ③9/18验证日复盘：涨跌对比 + 判断对错归档'},
    {date:'2026-09-12', topic:'V4.1 Flash将拉低Agent应用成本', judgment:'我判断：V4.1 Flash（KV缓存降至1/3.9+API降价）会让Agent/自动化应用的推理成本显著下降，2026Q4会出现更多低价Agent产品', verifyDate:'2026-12-12', status:'待验证', result:'', evidence:'V4.1 Flash AutomationBench-AA 超 GPT-6 Astra 拿第一（事务Agent）；Agents API 标准化中', action:'📌本周要做：①用 Harness+V4.1 Flash 跑一个真实自动化任务(如每日资讯汇总)，记录耗时与成本 ②把过程写成『Agent降本实测』作品 ③Q4观察：市面上是否出现低价Agent产品'},
    {date:'2026-09-12', topic:'AI Agent岗位需求将上升', judgment:'我判断：6个月内"AI Agent产品/应用"相关岗位需求会明显上升（OpenAI Agents API标准化+Agent-Native模型出现）', verifyDate:'2027-03-12', status:'待验证', result:'', evidence:'OpenAI Agents API公开测试；无问芯穹发布Agent-Native模型NeoHorse；招聘侧待观察', action:'📌每周要做：①在BOSS直聘搜『AI Agent产品/策略运营』记录岗位数量变化 ②收藏3个目标岗位JD做能力对标 ③把『Agent-Native/AutomationBench』等术语补进知识库'}
  ]
};

var AI_OBSERVATIONS = [
  {date:"2026-09-13", topic:"AI 产品岗能力要求从「会用工具」转向「会定义边界」", summary:"本周多个招聘需求的能力描述正在变化：过去写【熟悉大模型工具/Prompt 工程】，现在更多写【能判断什么该用与不该用模型、能定义验收标准与兜底路径】。这一转向意味着 AI 产品的门槛从【会玩工具】上移到【能对不确定性负责】。"},
  {date:'2026-09-12', topic:'DeepSeek V4.1 Flash发布，开源追平闭源旗舰', summary:'9/10发布：5520亿MoE、原生视觉理解、多个benchmark超Claude Opus 5/GPT-5.6 Sol、AutomationBench-AA超GPT-6 Astra拿第一、MIT开源、API峰值$0.3/$1.2——开源模型与闭源旗舰的能力差距正在消失，本地部署/私有化方案竞争力质变'},
  {date:'2026-09-12', topic:'AI治理立法化+Agent标准化', summary:'美国加州签署AI安全法案(Anthropic/OpenAI支持)+OpenAI推出Agents API公开测试版+无问芯穹发布Agent-Native模型NeoHorse——AI安全从企业自律走向立法，Agent开发走向标准化，AI安全/治理与Agent产品岗位需求上升'},
  {date:'2026-09-12', topic:'工信部人工智能+软件专项行动', summary:'到2028年累计100项软件企业智能化技改项目、部署智能编程与算力协同——政策驱动软件智能化改造，AI硬件(覆铜板/元件)与软件智能化方向获边际催化'},
  {date:'2026-09-07', topic:'GPT-6开启新叙事：从Coding转向端到端任务交付', summary:'模型竞争从聊天/写代码转向长程Agent/Computer Use：『任何你在电脑上能做的事Astra都替你完成』——10万卡训练+Recurrent Depth架构+API价$10/$50(比5.6Sol贵2.5倍但单任务成本更低)，国产模型差距在执行层'},
  {date:'2026-09-07', topic:'A股算力硬件爆发', summary:'GPT-6发布后A股算力链情绪兑现：创业板大涨3.41%、CPO/光通信/元件领涨——算力需求长期强化逻辑获资金认可，人工智能硬件/算力岗位热度随之上行'},
  {date:'2026-09-06', topic:'GPT-6 Astra 正式发布', summary:'OpenAI 9/4发布GPT-6 Astra（总裁称AGI时代到来）——8月因网络安全风险暂停研发后一个月内反转放行：『AI安全治理 vs 能力释放』成全球焦点，也成AI岗位面试高频议题'},
  {date:'2026-09-06', topic:'国家AI基金注资可灵14亿', summary:'国家人工智能基金向快手可灵注资14亿元——AI视频生成国家队入场；叠加阿里更新Qwen3.8-Max、Manus恢复独立运营：中国AI资本+产品双热，应用层求职窗口放大'},
  {date:'2026-09-02', topic:'科大讯飞开源端侧模型', summary:'端侧AI从概念到开源落地——手机/车机/离线场景的AI平替开始免费化；端侧vs云端架构差异成为AI产品面试必考题'},
  {date:'2026-09-02', topic:'Anthropic 350亿美元算力协议', summary:'头部AI公司提前锁定GPU供给（与Nvidia投资Lambda）——算力=AI时代的地产，全球AI资本开支远未见顶'},
  {date:'2026-09-01', topic:'英伟达FY27 Q2财报', summary:'营收翻倍+FY28指引+70%——AI景气度最强验证；对A股影响：光模块/PCB/AI硬件链中期确定性增强，回调即关注'},
  {date:'2026-08-29', topic:'GLM-5.3-Flash 开源', summary:'国产开源三足鼎立（DeepSeek/Qwen/GLM）——多模态能力进入1/40价格时代，工具链与产品选型空间更大'},
  {date:'2026-08-28', topic:'A股 AI 硬件回调', summary:'财报利好落地前的获利了结，非趋势反转——AI硬件链中期逻辑不变，缩量回调反而是关注窗口'}
];

// ===== 板块分级学习路径（#101：L1入门→L2进阶→L3实战，进度存本机）=====
// 用法：在【每日一词】区展开「板块系统课程」，逐节勾选，进度存 localStorage 不外泄
var SUBJECT_PATHS = {
  updated: "2026-11-28",
  headline: "把零散知识变成体系：每板块 L1入门 → L2进阶 → L3实战，每天推进一节（10分钟）",
  subjects: [
    {cat:'📈 股市', levels:[
      {L:1, title:'看懂大盘：指数 vs 涨跌家数', guide:'看「股市详情页·五步教学」+ 小白课堂《十字星/缩量调整》'},
      {L:2, title:'定投与ETF：小白的入场工具', guide:'读《沪深300定投》+ 每日一练 SQL 题练数据思维'},
      {L:3, title:'板块轮动与年线判断', guide:'连续跟踪 stock 板块每日复盘，每周写100字自己的周复盘'}]},
    {cat:'🍺 精酿调酒', levels:[
      {L:1, title:'四大原料 & 艾尔vs拉格', guide:'开「精酿详情页·知识体系」先读懂分类'},
      {L:2, title:'小麦/IPA/世涛品鉴路线', guide:'按推荐酒单逐款品尝，用 Untappd 记录品鉴笔记'},
      {L:3, title:'鸡尾酒技法与家庭Bar', guide:'练熟8款IBA配方（金汤力→威士忌酸→尼格罗尼），搭建家庭吧台'}]},
    {cat:'🚗 购车', levels:[
      {L:1, title:'看懂参数：续航/电池/智驾/充电', guide:'读购车详情页 + 小白课堂《买电车先看5个参数》'},
      {L:2, title:'15-20万三标杆横向对比', guide:'极氪007/MONA M03/海豹07EV 参数表自己做一版对比'},
      {L:3, title:'试驾清单与购车时机', guide:'列10项试驾检查清单，11 月先试驾比价、12 月再谈价'}]},
    {cat:'🏠 购房租房', levels:[
      {L:1, title:'首付/月供/税费怎么算', guide:'读购房详情页《三笔账》+ 广州/深圳政策'},
      {L:2, title:'广深板块地图', guide:'天河/南沙/增城 + 南山/龙岗…实地看片区价格与通勤'},
      {L:3, title:'政策与时机判断', guide:'跟踪六部委新政 + 每月15日70城房价，形成自己的判断'}]},
    {cat:'💪 健身饮食', levels:[
      {L:1, title:'增肌原理 & 12周计划', guide:'读健身/饮食详情页，理解渐进超负荷+热量盈余'},
      {L:2, title:'动作标准化 + 渐进加重', guide:'录动作自查 + 训练日志（当前第8周增肌期，每两周加重2.5-5kg）'},
      {L:3, title:'定制化：低草酸饮食+增肌食谱', guide:'用「问生活助手」按约束生成专属方案，每周复盘执行'}]}
  ]
};
// Centralized data-ready
if(typeof onDataReady === 'function') onDataReady();