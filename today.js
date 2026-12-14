/* 个人首页与阅读工具。每日更新只需维护 daily_data.js。 */
(()=>{
'use strict';
const shape={
right:'M4 12h16m-7-7 7 7-7 7',out:'M5.5 18.5l13-13m-11 0h11v11',down:'M12 3v18m-7-7 7 7 7-7',menu:'M3.5 8.5h17M3.5 15.5h17',search:'M18.2 10.5a7.7 7.7 0 1 1-15.4 0a7.7 7.7 0 1 1 15.4 0M16.2 16.2l5 5',pin:'M19 10c0 4-7 11-7 11S5 14 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6.5v6l4 2',check:'M5 12l4.5 4.5L19 7',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',read:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',brief:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 6 18 0M12 13v3',bar:'M4 20v-7M10 20V9M16 20V4M22 20v-9',arc:'M3 16l6-7 5 4 7-9M15 4h6v6',feather:'M3 21 16 8M6 18l1-7 6-6a4.5 4.5 0 1 1 6 6l-2 2-4 1 1.5 1.5-2 2Z',box:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5m-9 5v10',cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 14h2m4 0h2m-8 3h2',tasks:'M10 6h11M10 12h11M10 18h11M3 6l1 1 2-3M3 12l1 1 2-3M3 18l1 1 2-3',plus:'M4 12h16M12 4v16',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',bookmark:'M6 3h12v18l-6-4-6 4Z',back:'M14 6l-6 6 6 6',next:'M10 6l6 6-6 6',coffee:'M3 6h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 7h1a3 3 0 0 1 0 6h-1M3 21h16',edit:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',layers:'M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',book:'M5 19V6q0-3 3-3h11v15H8q-3 0-3 1.5T8 21h11M9 7h6',more:'M5 12h.5m6.5 0h.5m6.5 0h.5',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 5 0 0 1 16 0v2',
}
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="${shape[k]}"/></svg>`;
const logo=`<svg class="zr" viewBox="0 0 48 36" fill="currentColor"><path d="M2 4h25L12 25h11l-5 7H0L15 11H2ZM30 4h7a10 10 0 0 1 4 19l6 9h-9L29 18h7a3.5 3.5 0 0 0 0-7h-3L19 32h-8Z"/></svg>`

Object.assign(shape,{
 x:'M6 6l12 12M18 6 6 18',moon:'M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z',
 sort:'M8 20V4M4 8l4-4 4 4m4-4v16m-4-4 4 4 4-4',trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
 home:'M3 10l9-7 9 7v10H3Zm6 10v-7h6v7', split:'M3 4h18v16H3zm11 0v16',news:'M3 4h18v16H3zM7 8h10M7 12h4v4H7zM14 12h3m-3 4h3',
 compass:'M21.5 12a9.5 9.5 0 1 0-19 0 9.5 9.5 0 1 0 19 0ZM8 16l2.5-5.5L16 8l-2.5 5.5z',
 audio:'M9 17V5l11-2v12M9 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0Zm11-2a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',
 gear:'M4 6h4m4 0h8M4 12h9m4 0h3M4 18h2m4 0h10M8 4h4v4H8zM13 10h4v4h-4zM6 16h4v4H6z'
});
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function plain(s){const el=document.createElement('template');el.innerHTML=String(s||'').replace(/<br\s*\/?>/gi,' ');return el.content.textContent.replace(/\*\*/g,'').trim()}
function url(v){try{const u=new URL(v);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}}
const text=s=>esc(plain(s)),day=()=>new Date(Date.now()+28800000).toISOString().slice(0,10);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('zh_'+k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem('zh_'+k,JSON.stringify(v));
const labels={dashboard:'每日待办',news:'要闻分析',music:'音乐',novel:'小说',gaming:'游戏',anime:'动漫',movie:'影视',fashion:'穿搭',fitness:'健身',diet:'饮食',beer:'精酿与调酒','life-tips':'生活指南','life-hacks':'AI 生活妙用',travel:'旅行',car:'购车',house:'买房租房',stock:'股市基金',learning:'学习区','ai-track':'AI 动态','ai-growth':'AI 成长','toolchain-radar':'工具链雷达','skill-radar':'技能雷达',opportunity:'机会雷达',guide:'使用指南',optimization:'优化日记',career:'求职中心',about:'个人介绍','mock-interview':'模拟面试','growth-workbench':'成长工作台','daily-vocab':'每日一词','daily-quiz':'每日一练','zh-growth':'成长记录','ai-assistant':'AI 助手','tools-collection':'工具箱','learn-path':'小白课堂'};
const label=k=>labels[k]||k;
const groups=[
 ['日常生活','coffee','穿搭 · 健身 · 饮食',['life-tips','fashion','fitness','diet','beer','life-hacks']],
 ['文化娱乐','audio','音乐 · 影视 · 游戏',['music','movie','anime','gaming','novel']],
 ['财经出行','bar','股市 · 购车 · 旅行',['stock','travel','house','car']],
 ['学习科技','layers','学习 · AI · 新工具',['learning','ai-track','toolchain-radar','skill-radar','learn-path','daily-vocab','daily-quiz','ai-growth','zh-growth']],
 ['工作工具','brief','求职 · 记录 · 助手',['career','mock-interview','opportunity','about','growth-workbench','tools-collection','ai-assistant','guide','optimization']]
];
const brief=DAILY_BRIEFING, insights=INSIGHTS, keys=Object.keys(insights);
const buttons=(a,t,i='',cl='',title='')=>`<button type="button" data-z="${esc(a)}" class="${cl}" ${title?'aria-label="'+esc(title)+'" title="'+esc(title)+'"':''}>${i?icon(i):''}${esc(t)}</button>`;
const btn=buttons, tiny=(a,i,t)=>btn(a,'',i,'z-icon',t);
const link=(href,s)=>url(href)?`<a href="${esc(url(href))}" target="_blank" rel="noopener noreferrer">${esc(s)} ${icon('out')}</a>`:'';
const name=(a,n)=>btn('go:'+a,n||label(a));
const block=(i,t,more='')=>`<div class="z-head"><h2>${icon(i)}${t}</h2>${more}</div>`;
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h.toString(36)};
const articles=[...(brief.highlights||[]),...(brief.briefs||[])].map(a=>({...a,id:hash(plain(a.headline||a.text)+a.sourceUrl)}));
const count=brief.highlights.length, decisions=window.DAILY_DECISIONS||{}, plan=decisions.items||[];
const review=window.DAILY_REVIEW, reviewed=review?.date===day()&&brief.date===day();
const previous=read('digest',null), digest={};
keys.forEach(k=>{const t=insights[k];digest[k]=hash([t.summary,t.trend,t.tip,t.verdict,JSON.stringify(window.PICKS?.[k]||[])].join())});
articles.forEach(a=>digest['@'+a.id]=hash([a.fact,a.why,a.text].join()));
const changes=previous?Object.keys(digest).filter(k=>digest[k]!==previous[k]):[];
let saved=read('later',[]), stats=read('visits',{}), pick=0;
const lastWeek=()=>Date.now()-7*86400000;
function hits(k){return (stats[k]||[]).filter(t=>t>=lastWeek()).length}
function visit(k){
 if(!keys.includes(k))return;
 const a=(stats[k]||[]).filter(t=>t>=lastWeek());
 if(!a.length||Date.now()-a.at(-1)>60000)a.push(Date.now());
 stats[k]=a.slice(-80);write('visits',stats)
}
function sources(a){
 const arr=[{url:a.sourceUrl,name:a.source},...(a.sources||[])], seen=new Set();
 return arr.filter(j=>url(j.url)&&!seen.has(url(j.url))&&seen.add(url(j.url))).map(j=>link(j.url,j.name||'原文')).join(' ')
}
const current=()=>brief.date===day();
function shell(){
 const sidebar=`<div class="z-brand">${logo}<div>钟锐<small>个人数字空间</small></div></div>
 ${btn('search','搜索分区与知识库','search','z-find')}
 <div class="z-mainnav">${btn('home','今日首页','home')}${btn('news','要闻速览','news')}${btn('go:dashboard','每日待办','tasks')}${btn('later','稍后读','bookmark')}</div>
 ${groups.map(([title,i,_,ids],j)=>`<div class="z-sidegroup">${btn('group:'+j,title,i)}<div>${ids.slice(0,j===3?4:j===4?3:6).map(k=>name(k)).join('')}</div></div>`).join('')}
 <div class="z-sidefoot">${btn('all','所有分区','grid')}${btn('settings','设置与备份','gear')}</div>`;
 document.body.insertAdjacentHTML('beforeend',`<nav id="zrSide" class="zr-ui" aria-label="主导航">${sidebar}</nav>
 <nav id="zrTabs" class="zr-ui" aria-label="快捷导航">${[['home','首页','home'],['news','要闻','news'],['all','分区','grid'],['go:dashboard','待办','tasks'],['later','稍后读','bookmark']].map(v=>btn(...v)).join('')}</nav>
 <dialog class="zr-ui" id="zrPop" aria-labelledby="zrTitle"></dialog><div id="zrToast" class="zr-ui" role="status" hidden></div>`);
}
let undo=null,timer;
function toast(s,fn){
 undo=fn;clearTimeout(timer);
 const el=$('#zrToast');el.innerHTML=esc(s)+(fn?btn('undo','撤销'):'');el.hidden=false;timer=setTimeout(()=>{el.hidden=true;undo=null},6500)
}
function pop(s,html){
 const el=$('#zrPop');el.innerHTML=`<div class="z-poptop"><h2 id="zrTitle">${esc(s)}</h2>${tiny('close','x','关闭')}</div><div class="z-popbody">${html}</div>`;
 if(!el.open)el.showModal();el.scrollTop=0
}
function close(){ $('#zrPop').close() }
function card(a,i){
 let k='article:'+a.id;
 return `<article class="z-card"><div class="z-row"><span class="z-tag">${text(a.tag||'快讯')}</span><small>${text(a.date||brief.date)}</small>${tiny('save:'+a.id,'bookmark',saved.some(v=>v.id===a.id)?'已收藏，取消稍后读':'稍后读')}</div>
 ${btn(k,plain(a.headline||a.text),'','z-title')}
 <p>${text(a.fact)}</p><div class="z-foot">${link(a.sourceUrl,plain(a.source||'来源').split(/[\/、]/)[0].trim())}${tiny('to:'+a.id,'plus','转为待办')}${tiny(k,'right','阅读全文')}</div></article>`
}
function home(){
 const top=articles[0],dt=day(),date=new Date(dt+'T12:00:00+08:00'),num=keys.filter(k=>insights[k].updated===dt).length;
 const isToday=current(),check=brief.checkedAt||brief.date;
 $('#zrHome').innerHTML=`<div class="z-strip"><span>${icon('cal')} ${dt.slice(5,7)} 月 ${dt.slice(-2)} 日　星期${'日一二三四五六'[date.getUTCDay()]}</span><span class="z-desk">广州　·　个人数字空间</span>
 <div>${btn('audit',isToday?'简报 '+check.slice(11,16):'上期 '+brief.date.slice(5),'clock')}${tiny('search','search','搜索')}${tiny('theme','moon','切换深浅色')}${tiny('settings','gear','阅读与备份设置')}</div></div>
 <header class="z-hero"><div class="z-head"><h1>你的 <em>AI</em> 个人信息中枢</h1><div class="z-meta">${btn('changes',previous?'新增与变化 '+changes.length+' 处':'首次访问 · 查看本期','layers')}${btn('audit',reviewed?'本次复核 '+(review.changed.length+review.same.length)+' / '+keys.length+' 区':'各区更新日期','clock')}</div></div>
 <p>看各区新鲜事、读要闻，安排今天的生活和工作。</p>
 <div class="z-groups">${groups.map(([s,i,d],j)=>`<button data-z="group:${j}">${icon(i)}<span>${s}<small>${d}</small></span>${icon('next')}</button>`).join('')}</div></header>
 <details class="z-plan"><summary>${icon('compass')} <strong>${decisions.updated===dt?'今日作战计划':'行动参考'}</strong><span>${text(plan[0]?.action||'从今天最想做的一件事开始')}</span><small>${plan.length} 项</small>${icon('down')}</summary><div>${plan.map((p,i)=>`<div><b>${text(p.action)}</b><p>${text(p.how||p.why)}</p>${btn('plan:'+i,'加入待办','plus')}</div>`).join('')}<small>建议日期 ${esc(decisions.updated)} · 仅选中的项目会进入待办</small><div id="zOldPlan">${btn('go:judgments','查看判断记录','read')}</div></div></details>
 <div class="z-quick"></div>
 <div class="z-columns"><div class="z-reading" id="zNews">
 ${top?`<article class="z-top">${icon('pin')}<div><div class="z-eyebrow">${isToday?'今日必看':'本期必看'}　·　${text(top.tag)} <small>${text(top.date||brief.date)}</small></div>${btn('article:'+top.id,plain(top.headline||top.text),'','z-title')}<p>${text(top.fact||top.why)}</p><div class="z-foot">${sources(top)}${btn('to:'+top.id,'转待办','plus')}${btn('article:'+top.id,'展开','right')}</div></div></article>`:''}
 ${block('news',(isToday?'今日':'本期')+'要闻速览',btn('briefs','快讯 '+(articles.length-count)+' 条','right')+btn('layout','并排待办','split','z-layout'))}
 <div class="z-cards">${articles.slice(1,count).map(card).join('')}</div>
 <div id="zDiscover"></div><div class="z-shorts">${articles.slice(count,count+3).map(a=>btn('article:'+a.id,plain(a.text),'','z-short')).join('')}</div>
 </div><div class="z-task" id="zrTasks"></div></div>`;
 layout();discover();tasks()
}
function layout(){
 const side=read('split',false);$('#zrHome').classList.toggle('z-split',side);$('.z-layout').innerHTML=icon('split')+(side?'上下排列':'并排待办')
}
function discover(){
 const box=$('#zDiscover');if(!box)return;
 if(read('quiet',false)){box.innerHTML='';return}
 const list=keys.filter(k=>!['news','career','stock','ai-track'].includes(k)&&insights[k].summary)
 .sort((a,b)=>hits(a)-hits(b)||(reviewed?Number(review.pending.includes(a))-Number(review.pending.includes(b)):0)||String(insights[b].updated).localeCompare(String(insights[a].updated))||hash(day()+a).localeCompare(hash(day()+b)));
 const k=list[pick%list.length];if(!k)return;
 box.innerHTML=`<div class="z-discover">${icon('compass')}<div><small>换个视角　·　近 7 天打开 ${hits(k)} 次　·　${esc(insights[k].updated)}</small>${btn('go:'+k,label(k)+'　'+plain(insights[k].summary))}</div>${btn('other','换一条')}</div>`
}

// 待办沿用 zhongrui_todos。每次写入前重读并核对，避免另一标签页的修改被覆盖。
let filter='',order=read('taskOrder','priority'),checked='',draft=null;
const byTime=t=>/^\d{1,2}:\d{2}$/.test(t.deadline||'')?t.deadline.padStart(5,'0'):'99:99';
const options=(arr,x)=>arr.map(v=>`<option value="${esc(v)}" ${v===x?'selected':''}>${esc(v||'全部分类')}</option>`).join('');
const categories=t=>[...new Set([...TODO_CATS,...t.map(j=>j.cat).filter(Boolean)])];
function safeTodos(){
 const raw=localStorage.getItem('zhongrui_todos');
 try{const t=JSON.parse(raw||'[]');if(Array.isArray(t)&&t.every(v=>v&&typeof v.text==='string'))return t}catch{}
 return null
}
function tasks(){
 const t=safeTodos();if(!t){all('.z-task').forEach(e=>e.innerHTML='待办数据格式异常。请先在设置中备份并恢复，原始数据已保留。');return}
 checked=JSON.stringify(t);const n=t.filter(v=>v.done).length, cats=categories(t);
 if(!cats.includes(filter))filter='';
 let rows=t.map((v,i)=>({...v,i})).filter(v=>!filter||v.cat===filter);
 const sort=(a,b)=>Number(!!a.done)-Number(!!b.done)||(order==='priority'?(a.pri||'P2').localeCompare(b.pri||'P2')||byTime(a).localeCompare(byTime(b)):order==='time'?byTime(a).localeCompare(byTime(b)):a.i-b.i);
 rows.sort(sort);
 const row=v=>`<div class="z-taskrow ${v.done?'done':''}"><input type="checkbox" data-check="${v.i}" aria-label="完成 ${esc(v.text)}" ${v.done?'checked':''}>
 <button class="z-tasktext" data-z="edit:${v.i}">${esc(v.text)}${v.from?' ↗':''}</button>
 <div class="z-fields"><button data-z="edit:${v.i}">${esc(v.deadline||'截止')}</button><select aria-label="分类" data-index="${v.i}" data-field="cat">${options(cats,v.cat)}</select><select class="p-${esc(v.pri)}" aria-label="优先级" data-index="${v.i}" data-field="pri">${options(TODO_PRIORITIES,v.pri||'P2')}</select></div>${tiny('edit:'+v.i,'edit','编辑')}${tiny('del:'+v.i,'trash','删除')}</div>`;
 const done=rows.filter(v=>v.done),active=rows.filter(v=>!v.done);
 const html=block('tasks','每日待办',`<small>已完成 ${n} / ${t.length}</small>`+btn('add','新增待办','plus','z-primary'))+
 `<div class="z-taskbody"><div class="z-toolbar"><select data-filter aria-label="按分类筛选">${options(['',...cats],filter)}</select><select data-sort aria-label="排序方式">${[['priority','优先级排序'],['time','截止时间'],['manual','添加顺序']].map(([v,s])=>`<option value="${v}" ${v===order?'selected':''}>${s}</option>`).join('')}</select>${btn('schedule','今日行程','clock')}${btn('clear','清除已完成')}</div>
 <div class="z-list">${active.map(row).join('')||`<div class="z-empty">${t.length?'当前分类没有未完成事项':'今天想做些什么？可以直接输入，也可以从要闻加入。'}</div>`}
 ${done.length?`<details class="z-done"><summary>已完成 ${done.length} 项</summary>${done.map(row).join('')}</details>`:''}</div>
 <form class="z-fast"><input name="task" aria-label="快速添加待办" placeholder="输入待办，回车添加…" required maxlength="400"><select name="cat" aria-label="新待办分类">${options(cats,filter||cats[0])}</select><select name="pri" aria-label="新待办优先级">${options(TODO_PRIORITIES,'P2')}</select><input name="deadline" type="time" aria-label="新待办截止时间"><button class="z-primary" aria-label="添加">${icon('plus')}</button></form></div>`;
 all('.z-task').forEach(el=>{
  const f=el.querySelector('form'), values=f&&new FormData(f),isOpen=el.querySelector('details')?.open;
  el.innerHTML=html;
  if(values)for(const [k,v] of values)if(k!=='cat'||!filter)el.querySelector('form').elements[k].value=v;
  if(isOpen&&el.querySelector('details'))el.querySelector('details').open=true
 });
 $('.z-quick').innerHTML=btn('go:dashboard','待办　'+(t.length-n)+' 项未完成','tasks')+btn('add','新增','plus')
}
function update(op,msg){
 const t=safeTodos(),old=JSON.stringify(t);
 if(!t||checked!==old){tasks();toast('清单已变化，请核对后再操作');return false}
 op(t);saveTodos(t);tasks();
 if(msg)toast(msg,()=>{if(JSON.stringify(safeTodos())!==JSON.stringify(t))return toast('清单已有其他改动，未覆盖');saveTodos(JSON.parse(old));tasks();toast('已撤销')});
 return true
}
function add(t,cat,pri='P2',deadline='',from='',id=''){
 const v=t.trim();if(!v)return false;
 if(safeTodos()?.some(j=>!j.done&&(j.text===v||id&&j.storyId===id))){toast('待办中已有这一项');return false}
 return update(arr=>arr.push({text:v,cat:cat||TODO_CATS[0],pri,deadline,done:false,...(from?{from}:{}),...(id?{storyId:id}:{})}),'已加入待办')
}
function edit(i){
 const arr=safeTodos();if(!arr)return;
 draft={i,old:JSON.stringify(arr)};
 const v=arr[i]||{cat:filter||TODO_CATS[0],pri:'P2'};
 pop(i<0?'新增待办':'编辑待办',`<form id="zEdit"><label>事项<input name="task" required maxlength="600" value="${esc(v.text)}" autofocus></label><div class="z-row"><label>分类<select name="cat">${options(categories(arr),v.cat)}</select></label><label>优先级<select name="pri">${options(TODO_PRIORITIES,v.pri)}</select></label><label>截止时间<input type="text" name="deadline" placeholder="如 18:00" value="${esc(v.deadline)}" maxlength="32"></label></div><div class="z-row">${link(v.from,'回看来源')}${i>=0?btn('del:'+i,'删除','trash'):''}<button class="z-primary">保存待办</button></div></form>`);
 $('#zEdit input').focus()
}
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.matches('.z-fast,#zEdit'))return;
 e.preventDefault();const parent=f.closest('.z-task')?.id;const v=Object.fromEntries(new FormData(f)),t=v.task.trim();
 if(!t)return f.elements.task.focus();
 if(f.id==='zEdit'&&draft.old!==JSON.stringify(safeTodos()))return toast('清单已变化，请重新打开编辑');
 if(f.id==='zEdit'&&draft.i>=0){if(update(arr=>Object.assign(arr[draft.i],{text:t,cat:v.cat,pri:v.pri,deadline:v.deadline}),'已保存'))close()}
 else if(add(t,v.cat,v.pri,v.deadline)){close();if(f.matches('.z-fast')){const n=$('#'+parent+' form');n.reset();n.elements.task.focus()}}
});
document.addEventListener('change',e=>{
 if(!e.target.closest('.z-task'))return;
 const {field,index,check}=e.target.dataset,v=e.target.value;
 if(field==='cat'||field==='pri')update(t=>t[index][field]=v);
 else if(check!==undefined)update(t=>t[check].done=e.target.checked,'已更新状态');
 else if(e.target.matches('[data-sort]')){order=v;write('taskOrder',v);tasks()}
 else if(e.target.matches('[data-filter]')){filter=v;tasks()}
});
window.addEventListener('storage',e=>{if(e.key==='zhongrui_todos')tasks()});
function schedule(){
 const a=(safeTodos()||[]).filter(v=>!v.done).sort((x,y)=>byTime(x).localeCompare(byTime(y))||String(x.pri).localeCompare(y.pri));
 pop('今日行程',`<p>按已填截止时间排列，未定时间的事项按优先级排在后面。</p>`+(a.map(v=>`<p><b>${esc(v.deadline||'待安排')}　·　${esc(v.pri)}</b>　${esc(v.text)}</p>`).join('')||'尚无未完成事项'))
}
function group(j){
 return groups.map(([title,i,d,list],n)=>j!=null&&n!==j?'':`<div class="z-menu"><h3>${icon(i)}${title}</h3>${list.map(k=>name(k)).join('')}</div>`).join('')
}
function search(q=''){
 const value=q.trim().toLowerCase(),box=$('#zResults');if(!box)return;
 const matches=s=>plain(s).toLowerCase().includes(value);
 const ids=Object.keys(labels).filter(k=>matches(label(k)+k+(insights[k]?.summary||'')));
 const info=articles.filter(a=>matches(a.headline||a.text));
 const kb=(window.KNOWLEDGE_INDEX||[]).filter(v=>matches(v.keyword+' '+v.info)).slice(0,12);
 box.innerHTML=value?`<div class="z-menu">${ids.map(k=>name(k)).join('')}</div>${info.map(a=>btn('article:'+a.id,plain(a.headline||a.text),'news','z-result')).join('')}${kb.map(j=>`<div class="z-result"><b>${text(j.keyword)}</b><p>${text(j.info)}</p>${name(j.section)}</div>`).join('')}${ids.length+info.length+kb.length?'':'暂无匹配结果'}`:group()
}
function audit(){
 const rows=[['要闻简报',brief.checkedAt||brief.date],['每日行动',decisions.updated],['模型比较',window.AI_MODEL_COMPARISON?.updated],['每日一词',window.DAILY_VOCAB?.date],['小白课堂',window.LEARN_PATHS?.updated],['工具链雷达',window.TOOLCHAIN_RADAR?.updated],...keys.map(k=>[label(k),insights[k].updated])];
 const html=`${reviewed?`<div class="z-context"><b>本轮内容复核 · ${esc(review.date)}</b><p>有更新　${review.changed.map(label).join('、')||'无'}<br>已查无变化　${review.same.map(label).join('、')||'无'}<br>本轮未复核　${review.pending.map(label).join('、')||'无'}</p></div>`:''}<p>按数据文件标注的日期展示。时间仅代表该项的维护记录，原文、行情和历史资料各有自己的日期。</p>${rows.map(([s,t])=>`<div class="z-audit"><span>${esc(s)}</span><span>${esc(t||'缺日期')}</span><b>${!zh_iso(t)?'待确认':zh_iso(t)===day()?'今天':zh_iso(t)>day()?'日期异常':'往期'}</b></div>`).join('')}`;
 if($('#zhAuditBox'))$('#zhAuditBox').innerHTML=html;return html
}
function article(a){
 visit('news');
 const isSaved=saved.some(v=>v.id===a.id);
 pop(plain(a.tag||'快讯')+' · '+plain(a.date||a.issue||brief.date),`<h3>${text(a.headline||a.text)}</h3><p>${text(a.fact)}</p>${a.why?`<div class="z-context"><b>为什么值得看</b><p>${text(a.why)}</p></div>`:''}
 <div class="z-links">${sources(a)||'暂无原文链接'}</div>
 <div class="z-row">${btn('save:'+a.id,isSaved?'取消稍后读':'稍后读','bookmark')}${btn('to:'+a.id,'转为待办','plus','z-primary')}</div>`)
}
function getStory(id){return [...articles,...saved].find(v=>v.id===id)}
function storyList(arr){return arr.map(a=>btn('article:'+a.id,plain(a.headline||a.text),'news','z-result')).join('')}
function settings(){
 pop('阅读与数据',`<div class="z-menu">${btn('theme','切换深浅色','moon')}${btn('quiet',read('quiet',false)?'开启换个视角':'隐藏换个视角')}${btn('reset','清除阅读计数')}${btn('audit','更新记录')}${btn('changes','本期变化')}</div>
 <h3>主题色</h3><div class="z-menu">${['靛蓝','海蓝','墨绿','玫瑰','琥珀','石墨'].map((s,i)=>btn('color:'+['indigo','ocean','emerald','rose','amber','slate'][i],s)).join('')}</div>
 <h3>数据与其他入口</h3><p>待办、稍后读和分区访问次数只保存在当前浏览器。更换设备前请先导出备份。</p>
 <div class="z-links"><a href="backup.html">备份与恢复</a><a href="portfolio.html">公开作品集</a><a href="search.html">独立搜索</a>${link('https://zr-president.github.io/training/','能力训练场')}</div>
 <p>网站版本 ${esc(SITE_VERSION)}</p>`)
}

let route='',returnY=0;
function go(k){
 close();
 if(route==='home')returnY=window.scrollY;
 if(k==='home'||k==='news-list'||k==='ai-assistant'||k==='judgments'){
  if(route!=='home')showView('home');
  requestAnimationFrame(()=>{if(k==='home')window.scrollTo(0,0);else $(k==='judgments'?'#zhJudgments':k==='ai-assistant'?'#ai-assistant':'#zNews')?.scrollIntoView()});return
 }
 
 if(!Object.hasOwn(labels,k)&&!document.getElementById(k))return toast('未找到对应分区');
 showView('section-detail',k);
}
function view(type,k){
 route=type==='home'?'home':type==='category'?'category-'+k:k;
 all('#zrSide [data-z],#zrTabs [data-z]').forEach(el=>el.classList.toggle('on',el.dataset.z===(route==='home'?'home':'go:'+route)));
 if(type==='home'){discover();return}
 if(type!=='section-detail')return;
 visit(k);
 const ins=insights[k],root=$('#sectionDetailContent');
 if(k==='learn-path')$('#sectionDetailTitle').textContent=label(k);
 if(k==='dashboard'){
  $('#sectionTOC').style.display='none';$('#sectionQueryBox').style.display='none';return
 }
 $('#sectionQueryBox').style.display='';
 if(ins){
  $('#sectionDetailSub').textContent='分区内容 · '+(ins.updated||'日期待核');
  let a=root.querySelector('.zr-analysis');
  if(!a&&k==='career'){root.querySelector('.zr-career')?.remove();root.insertAdjacentHTML('afterbegin',`<div class="zr-analysis zr-career"><p>${text(ins.summary)}</p></div>`);a=root.querySelector('.zr-analysis')}
  if(a&&reviewed&&review.pending.includes(k)&&!a.querySelector('.z-history'))a.insertAdjacentHTML('afterbegin','<small class="z-history">沿用早前内容 · 本轮未复核</small>');
  if(a&&!a.querySelector('.z-citations'))a.insertAdjacentHTML('beforeend',`<div class="zr-ui z-citations">${sources(ins)}${ins.tip?btn('tip:'+k,'建议转待办','plus'):''}</div>`);
  if(a&&a.previousElementSibling?.classList.contains('zr-note'))a.after(a.previousElementSibling);
 }
 root.querySelectorAll('.zr-reading h2,.zr-reading h3,.zr-reading h4').forEach(h=>{if(!h.textContent.trim())h.hidden=true});
 tables(root)
}
function tables(root){
 root.querySelectorAll('table').forEach(el=>{
  if(el.closest('.z-scroll'))return;
  let wrap=document.createElement('div');wrap.className='z-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','数据表，可左右滚动');el.replaceWith(wrap);wrap.append(el)
 })
}
function click(a,v){
 const i=Number(v),story=getStory(v);
 switch(a){
 case 'close':close();break;
 case 'home':go('home');break;
 case 'news':go('news-list');break;
 case 'go':go(v);break;
 case 'settings':settings();break;
 case 'theme':toggleTheme();break;
 case 'color':setColorTheme(v);close();break;
 case 'quiet':write('quiet',!read('quiet',false));discover();settings();break;
 case 'reset':stats={};write('visits',stats);discover();close();toast('已清除分区阅读计数');break;
 case 'layout':write('split',!read('split',false));layout();break;
 case 'all':pop('全部分区',`<div class="z-menu">${btn('search','搜索','search')}${name('news')}${btn('settings','设置与备份','gear')}${name('dashboard')}</div>`+group());break;
 case 'group':pop(groups[i][0],group(i)+btn('all','查看所有分区','grid'));break;
 case 'search':pop('站内搜索','<input id="zSearch" type="search" placeholder="搜索分区、要闻、知识库" aria-label="搜索" autofocus><div id="zResults"></div>');
 $('#zSearch').focus();$('#zSearch').oninput=e=>search(e.target.value);search();ensureKnowledgeIndex(()=>search($('#zSearch')?.value));break;
 case 'changes':{
  const diff=previous?changes:Object.keys(digest);
  pop(previous?'上次访问后的变化':'本期内容',diff.length?`<div class="z-menu">${diff.filter(k=>!k.startsWith('@')).map(k=>name(k)).join('')}</div>`+storyList(articles.filter(a=>diff.includes('@'+a.id))):'与上次打开时相比，分区摘要和要闻没有新内容。');break
 }
 case 'audit':pop('更新日期',audit());break;
 case 'briefs':pop('本期快讯',storyList(articles.slice(count))||'本期暂无快讯');break;
 case 'article':if(story)article(story);break;
 case 'save':{
  if(!story)break;
  const remove=saved.some(v=>v.id===story.id);
  saved=remove?saved.filter(v=>v.id!==story.id):[{issue:brief.date,...story},...saved];
  write('later',saved);
  all('[data-z="save:'+v+'"]').forEach(b=>{b.title=remove?'稍后读':'已收藏，取消稍后读';b.setAttribute('aria-label',b.title)});
  if($('#zrPop').open){if(remove&&!articles.includes(story))click('later');else article(story)}
  else toast(remove?'已取消稍后读':'已收藏到稍后读');break
 }
 case 'later':pop('稍后读',storyList(saved)||'<p>想留到晚些时候看的文章，点书签就能存到这里。</p>');break;
 case 'to':if(story){close();add(plain(story.act||story.headline||story.text),'📖 阅读','P2','',url(story.sourceUrl),story.id)}break;
 case 'tip':add(plain(insights[v].tip),'🏠 生活','P2','',url(insights[v].sources?.[0]?.url));break;
 case 'plan':add(plain(plan[i].action),'🏠 生活',plan[i].priority||'P2');break;
 case 'other':pick++;discover();break;
 case 'undo':if(undo)undo();break;
 case 'add':edit(-1);break;
 case 'edit':edit(i);break;
 case 'del':close();update(t=>t.splice(i,1),'已删除待办');break;
 case 'clear':{
  const del=t=>t.done&&(!filter||t.cat===filter);const n=safeTodos()?.filter(del).length;
  if(!n)return toast('没有可清除的已完成事项');
  if(confirm('清除'+(filter||'全部分类')+'中已完成的 '+n+' 项？'))update(t=>t.splice(0,t.length,...t.filter(v=>!del(v))),'已清除 '+n+' 项');break
 }
 case 'schedule':schedule();break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-z]');if(b){e.preventDefault();click(...b.dataset.z.split(':'))}
 if(e.target===$('#zrPop'))close()
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();click('search')}});
const originalHash=location.hash.slice(1);
shell();home();
window.ZR={label,tasks,view,audit,at:k=>k===route,back:()=>{go('home');requestAnimationFrame(()=>window.scrollTo(0,returnY))}};
const obs=new MutationObserver(entries=>{
 for(const r of entries)for(const n of r.addedNodes)if(n.nodeType===1&&!n.classList.contains('z-scroll')&&(n.matches('table')||n.querySelector('table')))tables(r.target)
});
['#sectionDetailContent','#detailOverlay'].forEach(s=>{if($(s))obs.observe($(s),{subtree:true,childList:true})});
document.documentElement.classList.add('zr-active');
audit();renderTodayKnowledge();write('digest',digest);
if(originalHash.startsWith('category-')&&Object.hasOwn(CATEGORIES,originalHash.slice(9)))showView('category',originalHash.slice(9));
else if(Object.hasOwn(labels,originalHash))go(originalHash);
else {view('home');if(!$('#dashboardView').classList.contains('active'))showView('home')}


})();
