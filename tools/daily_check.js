/* UTF-8. Node.js built-ins only. Run from the site directory. */
'use strict'
const fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm'),crypto=require('crypto')
const root=path.resolve(__dirname,'..'), read=(f,dir=root)=>fs.readFileSync(path.join(dir,f),'utf8')
const stamp=new Date(Date.now()+8*3600*1000).toISOString().replace('T',' ').slice(0,16),day=stamp.slice(0,10)
const action=process.argv[2]||'check', hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12)
const cache=path.join(os.tmpdir(),'zr-daily-'+hash(root)), files=['daily_data.js','detail_content.js','index.html','market_data.js']
function parse(f,dir=root){const ctx={};vm.runInNewContext(read(f,dir),ctx,{filename:f,timeout:5000});return ctx}
function error(s){console.error('拒绝通过 · '+s);process.exitCode=1}
function expect(b,s){if(!b)error(s)}
function norm(s){const m=String(s||'').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);return m?[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):''}
function dateOK(s){return /^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s)&&s<=day}
function web(s){try{const u=new URL(s);return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')&&u.pathname!=='/'}catch{return false}}
const data=parse('daily_data.js'),B=data.DAILY_BRIEFING,R=data.DAILY_REVIEW||{},I=data.INSIGHTS,K=Object.keys(I),v=data.SITE_VERSION
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const body=o=>[o.summary,o.trend,o.tip,o.verdict,o.reasoning].join(' ').replace(/(?:\d{4}[-年/])?\d{1,2}[-月/]\d{1,2}日?|（周[一二三四五六日]）|\s|<[^>]*>/g,'')
const urlList=s=>(s.sources||[]).map(a=>a.url).filter(web)
function sets(r){return ['changed','same','pending'].flatMap(k=>Array.isArray(r[k])?r[k]:[])}
function snapshot(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'zr-backup-'))
 for(const f of files)fs.copyFileSync(path.join(root,f),path.join(dir,f))
 fs.writeFileSync(cache,JSON.stringify({dir,day,root}))
 console.log('本次备份位于 '+dir+' 。再次 start 会切换比对基线。')
}
function before(){
 const rec=JSON.parse(fs.readFileSync(cache,'utf8'))
 if(rec.day!==day||rec.root!==root)throw Error('今日尚未 start，不能核算本轮差异')
 return parse('daily_data.js',rec.dir)
}
function bump(){
 const old=before()
 if(old.SITE_VERSION!==v)throw Error('本轮已升级版本，跳过重复操作')
 const nv=v.replace(/\d+$/,n=>String(+n+1)),d=read('daily_data.js'),html=read('index.html')
 const updated=d.replace('var SITE_VERSION = "'+v+'"','var SITE_VERSION = "'+nv+'"').replace('版本'+v,'版本'+nv)
 const index=html.split('?v='+v).join('?v='+nv)
 if(!updated.includes('版本'+nv)||!updated.includes('SITE_VERSION = "'+nv+'"')||!index.includes('daily_data.js?v='+nv))throw Error('版本定位失败，未写入')
 if(d===read('daily_data.js',JSON.parse(fs.readFileSync(cache,'utf8')).dir))throw Error('无数据变化，无需升级')
 fs.writeFileSync(path.join(root,'daily_data.js'),updated)
 fs.writeFileSync(path.join(root,'index.html'),index)
 console.log(v+' → '+nv)
}
function inspect(){
 console.log('北京时间 '+stamp+' | v'+v+' | 要闻 '+B.checkedAt+' | '+K.length+' 区')
 console.log('要闻 '+B.highlights.map(a=>a.tag).join('、')+' | 快讯 '+B.briefs.length)
 for(const k of K)console.log(k+' '+I[k].updated+' '+(urlList(I[k]).length?'':'[需具体来源] ')+String(I[k].summary).replace(/<[^>]+>/g,'').slice(0,42))
 console.log('日历 '+data.CALENDAR_EVENTS?.updated+' / 工具链 '+data.TOOLCHAIN_RADAR?.updated+' / 模型表 '+data.AI_MODEL_COMPARISON?.updated+' (核对 '+data.AI_MODEL_COMPARISON?.checkedAt+') / Agent组合 '+data.AGENT_STACKS?.updated+' / 课堂 '+data.LEARN_PATHS?.updated+' / 单词 '+data.DAILY_VOCAB?.date)
 console.log('漏项自检（每区必查「未来 1-14 天」的事，只查已发生的一律填 pending）：')
 console.log('  movie 上映/首映/预售 · gaming 公测/发售/版本 · anime 定档/开播 · music 演出许可/开票 · travel 展览开幕/闭馆')
 console.log('  career 报名/笔试截止 · car 新车/政策到期 · house 政策/旺季 · stock 交易日/财报与会议 · life-tips 天气预警')
 console.log('  ai-track 新模型/版本/调价（同时核对 AI_MODEL_COMPARISON 与 AGENT_STACKS）')
 console.log('防漏检索（硬性）：① 先扫热榜（微博/百度热搜 + 猫眼/Steam/大麦等分区榜） ② 每区至少一次专属查询（不可合并）③ pending 上限 5 个，超过 = 检索不到位，必须补查')
}
function run(){
 const html=read('index.html'), detail=parse('detail_content.js').DETAIL
 for(const f of ['today.js','market_data.js','backup.js'])new vm.Script(read(f),{filename:f})
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(!/\bsrc=|application\/(ld\+)?json/i.test(m[1]))new vm.Script(m[2])
 for(const f of ['daily_data.js','personal_config.js','img_style.js','detail_content.js','market_data.js','today.js','today.css']){
  expect(fs.existsSync(path.join(root,f))&&html.includes(f+'?v='+v+'"'),f+' 引用或版本错误')
 }
 expect(data.WEBSITE_GUIDE.summary.includes('版本'+v),'指南版本')
 for(const [key,s] of Object.entries(detail)){
  expect(!/'\s*\+\s*'/.test(s)&&!/<h[1-6][^>]*>\s*\+{2,}/i.test(s)&&!/^"\s*</.test(s),key+' 详情混入拼接符或外层引号')
 }
 expect(dateOK(B.date)&&B.checkedAt.startsWith(B.date)&&B.checkedAt<=stamp,'简报日期或核查时间异常')
 expect(dateOK(norm(data.DAILY_DATA.update_date)),'站点日期异常')
 expect(B.highlights.length>0,'缺少主新闻')
 const seen=new Set()
 for(const a of [...B.highlights,...B.briefs]){
  const t=a.headline||a.text
  expect(t&&!seen.has(t),'空白或重复新闻 '+t);seen.add(t)
  expect(!!a.source&&/^https?:\/\/\S+/.test(a.sourceUrl),'缺来源 '+t)
 }
 for(const k of K){
  const s=I[k];expect(dateOK(s.updated)&&s.summary&&s.tip,k+' 日期或内容异常')
  expect(!/'\s*\+\s*'/.test(body(s)),k+' 出现拼接残留')
 }
 expect(!data.LEARN_PATHS.archive?.[data.LEARN_PATHS.updated],'课堂当期内容与归档冲突')
 const all=sets(R)
 expect(new Set(all).size===K.length&&all.length===K.length&&K.every(k=>all.includes(k)),'复核清单应完整覆盖每个分区一次')
 expect((R.pending||[]).length<=5,'pending 超过 5 个（检索不到位，先补查）：'+(R.pending||[]).join(','))
 expect(dateOK(R.date),'复核日期异常')
 for(const k of R.changed||[]){
  const s=I[k];expect(s&&s.updated===R.date&&urlList(s).length,k+' 更新缺当期日期或具体原文网址')
 }
 if(action==='finish'){
  const old=before()
  expect(R.date===day,'请填写当天 DAILY_REVIEW')
  expect(old.SITE_VERSION!==v,'数据修改后请先执行 bump')
  for(const k of K){
   const a=old.INSIGHTS[k],b=I[k],diff=!a||body(a)!==body(b)
   if(R.changed.includes(k))expect(diff,k+' 标为更新但正文未变')
   else expect(!diff&&a?.updated===b.updated,k+' 不应改正文或刷新日期，实质变化请列入 changed')
  }
  for(const k of Object.keys(old.INSIGHTS))expect(k in I,'意外删除分区 '+k)
  const oldB=old.DAILY_BRIEFING
  if(B.date!==oldB.date)expect(!same([...oldB.highlights,...oldB.briefs].map(a=>a.headline||a.text),[...B.highlights,...B.briefs].map(a=>a.headline||a.text)),'只改了要闻日期')
  for(const a of [...B.highlights,...B.briefs])if(![...oldB.highlights,...oldB.briefs].some(b=>same(a,b)))expect(web(a.sourceUrl),'新增新闻需要具体原文 '+(a.headline||a.text))
  for(const [k,f,field] of [['MARKET_SENTIMENT','updated','items'],['DAILY_DECISIONS','updated','items'],['TOOLCHAIN_RADAR','updated','items'],['CALENDAR_EVENTS','updated','items'],['LEARN_PATHS','updated','items'],['DAILY_VOCAB','date','words']]){
   if(data[k]?.[f]!==old[k]?.[f])expect(!same(data[k]?.[field],old[k]?.[field]),k+' 只换了日期')
  }
 }
 if(!process.exitCode)console.log('通过 · v'+v+' · '+K.length+' 区 · '+Object.keys(detail).length+' 段详情 · 本轮改写 '+R.changed.length+' / 已查无变化 '+R.same.length+' / 未复核 '+R.pending.length+'。原文真实性仍需逐条核实。')
}
if(action==='start'){snapshot();inspect()}
else if(action==='plan')inspect()
else if(action==='bump')bump()
else if(['check','finish'].includes(action))run()
else throw Error('用法 node tools/daily_check.js [plan|start|bump|check|finish]')

