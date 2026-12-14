# 钟锐的个人数字空间

## 日常内容维护

收到“更新我的个人网站”时，先读根目录的 [每日更新.md](每日更新.md)。这份文件统一维护分区清单、选题、来源、更新、版本和检查流程。默认只更新本地。其他历史脚本和定时任务与 DSH 独立。

- 直接打开 index.html 使用。today.css 和 today.js 负责首页、阅读与待办。index.html 保留原始渲染器、分区和工具。
- daily_data.js 是动态数据源，末尾保留 onDataReady 调用。detail_content.js 保存长期资料。使用 JSON 序列化单个值后再编辑，保持 UTF-8。
- INSIGHTS 的键决定实际分区，DAILY_REVIEW 记录单次维护范围。个人待办和阅读记录保存在浏览器。个人设置、学习档案和训练场与日常内容分开维护。
- 查看现状运行 node tools/daily_check.js plan。全量验收顺序见每日更新.md，不按历史脚本强制更新所有日期。
- .github/workflows/auto-update.yml 属于独立的远端定时任务。它有自己的提示词和版本处理逻辑。不要将本机 DSH 的验收视作远端执行成功。
- 部署和脚本操作保留原项目记录，是否发布按用户本次指令和每日更新.md 判断。

### 实施优化建议
说「按照今天的优化建议去优化」或「根据优化建议更新网站」

### 编辑 daily_data.js 的安全流程
如果直接编辑 `daily_data.js` 有风险（会被坏脚本截断），建议：
1. 编辑前确认 git 状态干净
2. 编辑后 `node -e "new Function(require('fs').readFileSync('daily_data.js','utf8'))"` 校验语法
3. 或使用 `python scripts/safe_edit.py <target> <script>` 包装器

### 历史编辑经验
**1. 先快照再动手**：开始编辑前，先 grep 关键字段确认文件实际状态，不要凭记忆写替换目标——
- `SITE_VERSION` / `daily_data.js?v=`（index.html）实际版本号
- `"update_time"` / `"update_date"`（可能被 quick-update 工作流改动，如 08:57:00）
- WEBSITE_GUIDE summary 里的版本号可能滞后于 SITE_VERSION（quick-update 只改版本号行不改 summary）
- 每个板块的 `updated:` 日期是否与预期一致

**2. 小粒度替换**：按板块逐个替换（每板块 5-6 行），不要用跨多个板块的大块 old_string——大块拼接极易因一个字符差异（全角/半角、· 符号）导致替换失败，失败后读取确认再重试更费时。

**3. 跨多天更新**：若距上次更新超过 1 天（如 8/16→8/19），先梳理中间积压的时间节点（发售日/调价生效日/公测日等），再逐日推进状态，避免一次性堆大量内容。

**4. 编辑后统一校验**：所有字段改完再一次性 `node` 校验（daily_data.js + index.html 内联 JS），避免每改一块校验一次拖慢节奏。


## 用户偏好
- 工作目录：项目在桌面「钟锐的个人网站」文件夹，脚本均用相对路径定位（sync.bat 用 %~dp0，Python 用 __file__），两台机器通用
- 名词解释偏好 B站搜索链接
- INSIGHTS 每个板块包含四层科普：🔍发生了什么 → 🤔为什么 → 📊术语解释 → 💡启示
