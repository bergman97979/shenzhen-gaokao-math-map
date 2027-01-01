// The first screen is a decision map. No student data is written to storage.
window.examGuide=(()=>{
'use strict';
const {guide:{groups,hard},papers}=window.SZ;
const worked={...window.SZ.worked,...window.SZ.coach.city};
const cityIDs=['s261','s252','s251','s242','s241'];
const cityNames={'s261':'2026 一模','s252':'2025 二模','s251':'2025 一模','s242':'2024 二模','s241':'2024 一模'};
const lessons=groups.flatMap((g,i)=>g.lessons.map((m,j)=>({...m,i,index:3*i+j})));
const tint=['#1963bc','#6a4bab','#06796d','#a05125','#b03862','#246780'];
const letters='ABCD',root='#learn',main=document.querySelector('#main');
const $=sel=>main.querySelector(sel),all=sel=>[...main.querySelectorAll(sel)];
const h=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const math=t=>t.split('$').map((x,i)=>i%2?katex.renderToString(x,{throwOnError:true,strict:'error',trust:false}):h(x)).join('').replace(/<\/span>([。，、！？])/g,'</span>\u2060$1');
const board={back:'M19 12H5m6 6-6-6 6-6',arrow:'M4 12h16m-6-6 6 6-6 6',down:'m6 9 6 6 6-6',up:'m5 12 7-7 7 7M12 5v14',plus:'M4 12h16M12 4v16',pen:'M4 20l1-5L17 3l4 4L9 19l-5 1M14 6l4 4',map:'M3 10h6v5H3zM15 3h6v5h-6zM15 16h6v5h-6zM9 12.5h3V5.5h3M12 12v6.5h3',check:'m4 12 5 5L20 6',bulb:'M8 16c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7zM10 20h4',paper:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',book:'M12 6C8 3 5 4 2 5v15q6-3 10 0 5-3 10 0V5q-5-2-10 1v14'};
const icon=key=>`<svg class="fg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${board[key]}"/></svg>`;
const sym=[
 '<path d="M4 32 14 6 36 32zM10 32a7 7 0 0 0-4-6M14 6v26" /><path d="M14 28h4v4"/>',
 '<path d="m5 12 12-8 18 6v18l-12 8-18-6zM5 12l18 6 12-8M23 18v18"/><path stroke-dasharray="3 3" d="M17 4v18L5 30m12-8 18 6"/>',
 '<path d="M5 33h32M9 28V18h5v10M19 28V6h5v22M29 28V12h5v16"/>',
 '<path d="M4 32h32M10 28V22h7v-7h7V8h8"/><circle cx="10" cy="22" r="2"/><circle cx="17" cy="15" r="2"/><circle cx="24" cy="8" r="2"/>',
 '<path d="M4 22h32M18 4v32M5 32C15-22 23 63 35 6"/>',
 '<ellipse cx="20" cy="20" rx="16" ry="10"/><path d="m6 34 25-30M3 20h34M20 5v30"/>'
];
const mark=i=>`<svg class="fg-mark" viewBox="0 0 40 40" aria-hidden="true">${sym[i]}</svg>`;
const qHref=(key,n=1)=>root+'/exam/'+key.replace(':','/')+'/'+n;
const methodURL=i=>root+'/how/'+(i+1);
const type=(key)=>{if(key.startsWith('s'))return '解答';const [p,num]=key.split(':'),n=+num;return n<=8?'单选':n<=(+p.slice(1)>=24?11:12)?'多选':n<=(+p.slice(1)>=24?14:16)?'填空':'解答'};
const label=key=>key.startsWith('s')?cityNames[key.split(':')[0]]+' · 第 '+key.split(':')[1]+' 题':`20${key.slice(1,3)} 年 · 第 ${key.split(':')[1]} 题`;
const paperURL=p=>root+(cityIDs.includes(p)?'/city/':'/paper/')+p;
const ordered=Object.keys(worked).sort((a,b)=>b.split(':')[0].localeCompare(a.split(':')[0])||+a.split(':')[1]-b.split(':')[1]);
const fullPart=p=>p.no.replace(/^[0-9]+/,'')||'本题';
let resize,timer;
function stop(){resize?.disconnect();clearInterval(timer);coach.cancel();focus.cancel()}
function head(title,body,wide=false,tab=''){
 resize?.disconnect();
 document.title=title+' · 深圳高考数学';
 document.body.dataset.mode='learn';document.body.classList.remove('hasCard','hasPaper');
 main.className='guide'+(wide?' fg-wide':'');
 const links=[['','全科导图'],['paper','历年真题'],['city','深圳模拟'],['mind','真题总图']];
 main.innerHTML=`<div class="fg-head"><a class="fg-logo" href="#learn">${icon('book')}深圳高考数学</a>
 <div class="fg-nav">${links.map(([id,t])=>`<a href="${root}${id?'/'+id:''}" ${tab===id?'aria-current="page"':''}>${t}</a>`).join('')}</div></div>
 ${body}<footer class="fg-foot"><a href="#learn/N01">基础练习</a><a href="#learn/mind/p">历年试卷</a><a href="#learn/mind/c">课标补充</a><a href="?model=prep&view=teacher#map">教师资料</a><a href="evidence.html">逐题实测</a><a href="beijing.html?v=16">北京卷首测</a></footer>`;
 window.scrollTo(0,0);
 resize=new ResizeObserver(fit);resize.observe(main);fit();
}
function fit(){
 const canvas=$('.fg-tree');
 if(canvas)wires(canvas);
 for(const e of all('.katex')){
  if(!e.offsetWidth)continue;
  const parent=e.closest('.fg-limit');
  if(!parent)continue;
  const base=parseFloat(getComputedStyle(e.parentElement).fontSize);
  if(!e.dataset.base)e.dataset.base=String(e.getBoundingClientRect().width/(parseFloat(getComputedStyle(e).fontSize)/base));
  const w=parent.clientWidth-parseFloat(getComputedStyle(parent).paddingLeft)-parseFloat(getComputedStyle(parent).paddingRight)-6;
  const scale=Math.min(1.07,w/+e.dataset.base);
  const z=Math.max(.78,scale).toFixed(3)+'em';
  if(e.style.fontSize!==z)e.style.fontSize=z;
 }
}
function wires(canvas){
 const bb=canvas.getBoundingClientRect(),hub=$('.fg-hub').getBoundingClientRect();
 const compact=matchMedia('(max-width:760px)').matches;
 const svg=$('.fg-edges');
 svg.innerHTML=all('.fg-node').map(el=>{
  const r=el.getBoundingClientRect(),left=el.classList.contains('fg-left');
  const x=(left?r.right:r.left)-bb.left,y=r.top-bb.top+r.height/2;
  const a=(compact?hub.left+hub.width/2:left?hub.left:hub.right)-bb.left;
  const b=(compact?hub.bottom:hub.top+hub.height/2)-bb.top,mid=(a+x)/2;
  const path=compact?`M ${a} ${b} V ${y-11} Q ${a} ${y} ${x} ${y}`:`M ${a} ${b} C ${mid} ${b} ${mid} ${y} ${x} ${y}`;
  return `<path d="${path}" stroke="${compact?'#91a7c5':el.style.getPropertyValue('--ink')}"/>`;
 }).join('');
 const special=$('.mx-seven');if(special){
  const pos=special.getBoundingClientRect(),x=(pos.left+pos.right)/2-bb.left;
  svg.insertAdjacentHTML('beforeend',`<path d="M ${x} ${hub.bottom-bb.top} V ${pos.top-bb.top}" stroke="#94aaca"/>`)
 }
}
function quickMap(){
 head('大题起手速查',`<section class="fg-panel fg-map">
 <div class="fg-intro"><div><h1>今天只补不会的那一步</h1><p>先测 6 题，答对又有把握的直接跳过。</p></div><a class="fg-go" href="#learn/scan">开始自测 ${icon('arrow')}</a></div>
 ${coach.mapTabs('fastmap')}<div class="fg-tree"><svg class="fg-edges" aria-hidden="true"></svg>
 <div class="fg-hub">${icon('map')}<b>大题起手速查</b><small>7 类任务 · 28 个起手提示</small></div>
 ${window.SZ.focus.atlas.slice(0,6).map((g,i)=>`<section class="fg-node ${i%2?'fg-right':'fg-left'}" style="--ink:${tint[i]}">
 <a class="fg-title" href="#learn/topic/${i+1}">${mark(i)}<b>${g.name}</b>${icon('arrow')}</a>
 <div class="fg-pairs">${g.items.map((m,j)=>`<a href="#learn/leaf/${m.id}"><span>${m.cue}</span>${icon('arrow')}<b>${m.act}</b></a>`).join('')}</div>
 </section>`).join('')}
 <a class="mx-seven" href="#learn/topic/7">${icon('map')} 新定义与构造 ${icon('arrow')}</a></div>
 <div class="fg-base"><a href="#learn/run/1">${icon('pen')} 带我练一问</a><a href="#learn/room">${icon('paper')} 整卷练习</a><a href="#learn/revisit">${icon('book')} 隔天复测</a></div></section>`,true);
}
const back=(link,name)=>`<a class="fg-back" href="${link}">${icon('back')}${name}</a>`;
const topbar=(link,name,right='')=>`<div class="fg-top">${back(link,name)}${right}</div>`;
function topic(i){return focus.tree(i)}
const numbered=lines=>`<ol class="fg-lines">${lines.map(s=>`<li><div class="fg-limit">${math(s)}</div></li>`).join('')}</ol>`;
function listRef(ref){
 const [key,n]=ref.split('.'),x=worked[key],part=x.parts[+n-1];
 return `<a class="fg-item" href="${qHref(key,n)}"><div><small>${label(key)} ${type(key)==='解答'?fullPart(part):type(key)}</small><b>${h(x.title)}</b></div>${icon('arrow')}</a>`;
}
function lesson(i){return coach.lesson(i)}
function sprint(){
 head('压轴题怎么拆',`<section class="fg-panel">${topbar(root,'全科导图')}<h1>压轴题怎么拆</h1><p class="fg-note">先写第一问，再看它留下了什么。展开答卷中的“这一步怎么想到？”查看推理。</p>
 <a class="fg-minor fg-block" href="#learn/challenge">7 道原创压轴题 · 换题检验 ${icon('arrow')}</a>
 ${hard.map(([key,t,p])=>`<a class="fg-item" href="${qHref(key)}"><div><small>${label(key)}</small><b>${h(t)}</b><p>${h(p)}</p></div>${icon('arrow')}</a>`).join('')}</section>`);
}
function paper(pid,focus){
 const id=['n26','n25','n24','n23','n22','n21'].includes(pid)?pid:'n26';
 const active=['short','all'].includes(focus)?focus:'big';
 const cats=active==='all'?['解答','单选','多选','填空']:active==='short'?['单选','多选','填空']:['解答'];
 const base=paperURL(id);
 head('真题详解',`<section class="fg-panel"><div class="fg-intro"><div><h1>广东适用高考数学卷</h1><p>按原卷重述题意，逐问写出参考解答。</p></div>
 <a class="fg-source" href="${h(papers.find(p=>p.id===id).url)}" target="_blank" rel="noopener">查看原卷 ↗</a></div>
 <a class="fg-go fg-block" href="#learn/room/${id}">限时做 20${id.slice(1)} 年真题 ${icon('arrow')}</a>
 <div class="cp-minilinks"><a href="#learn/route">按优先顺序练 ${icon('arrow')}</a><a href="#learn/short">选择填空导图 ${icon('arrow')}</a></div><div class="fg-years">${['n26','n25','n24','n23','n22','n21'].map(y=>`<a ${y===id?'aria-current="page"':''} href="${paperURL(y)}/${active}">20${y.slice(1)}</a>`).join('')}</div>
 <div class="fg-tabs">${[['big','解答题'],['short','选择与填空'],['all','全部题目']].map(([k,t])=>`<a ${k===active?'aria-current="page"':''} href="${base}/${k}">${t}</a>`).join('')}</div>
 ${cats.map(t=>`<section class="fg-paper">${cats.length>1?`<h2>${t}题</h2>`:''}${ordered.filter(k=>k.startsWith(id+':')&&type(k)===t).map(k=>`<a class="fg-item" href="${qHref(k)}"><span class="fg-no">${k.split(':')[1]}</span><div><b>${h(worked[k].title)}</b>${worked[k].parts.length>1?`<small>${worked[k].parts.length} 个分问</small>`:''}</div>${icon('arrow')}</a>`).join('')}</section>`).join('')}
 <div class="fg-base"><a href="#learn/mind/p">查看 2000 年起的真题索引</a><a href="#learn/city">深圳模拟卷</a></div></section>`,false,'paper');
}

function city(pid){
 const id=cityIDs.includes(pid)?pid:'s261',paper=papers.find(p=>p.id===id);
 const subset=Object.keys(worked).filter(k=>k.startsWith(id+':')).sort((a,b)=>Number(a.split(':')[1])-Number(b.split(':')[1]));
 head('深圳模拟',`<section class="fg-panel"><div class="fg-intro"><div><h1>深圳模拟 · 解答题</h1><p>试试同一方法换到深圳卷还能不能用。</p></div>
 <a class="fg-source" href="${h(paper.url)}" target="_blank" rel="noopener">原卷 ↗</a></div>
 <div class="cp-minilinks"><a href="#learn/extra">八个容易卡住的地方 ${icon('arrow')}</a><a href="?model=prep&view=teacher#papers">试卷索引 ${icon('arrow')}</a></div>
 <div class="fg-years cp-city">${cityIDs.map(y=>`<a ${y===id?'aria-current="page"':''} href="${paperURL(y)}">${cityNames[y]}</a>`).join('')}</div>
 <h2>${h(paper.short)}</h2>
 <div class="fg-paper">${subset.map(k=>`<a class="fg-item" href="${qHref(k)}"><span class="fg-no">${k.split(':')[1]}</span><div><b>${h(worked[k].title)}</b><small>${worked[k].parts.length} 个分问</small></div>${icon('arrow')}</a>`).join('')}</div>
 <div class="fg-base"><a href="#learn/paper">返回高考真题</a><a href="#learn/extra">做补强练习</a></div><small class="fg-fine">选取已收齐的 5 份市级整卷，重述解答题条件。模拟卷单独列出，不计入高考真题。</small></section>`,false,'city');
}
function link(pid,no,tiny=false){
 const key=pid+':'+parseInt(no,10),q=worked[key];
 if(!q)return '';
 const i=q.parts.findIndex(p=>p.no===String(no));
 return `<a class="fg-deep ${tiny?'fg-mini':''}" href="${qHref(key,i>=0?i+1:1)}">${tiny?'详解 ↗':'看题目与完整解答 →'}</a>`;
}
const proof=(v,key,n)=>writing.solution(key,n,"exam")||`${coach.written(key,n)}<div class="fg-final fg-limit"><b>结论</b>${math(v.answer)}</div><aside class="fg-limit"><b>检查</b>${math(v.check)}</aside>${coach.audit(key,n)}`;
function exam(key,n,full=false){
 const x=worked[key];if(!x)return paper();
 if(!x.parts[n-1])n=1;
 const v=x.parts[n-1],kind=type(key),big=kind==='解答',id=key.split(':')[0],mock=cityIDs.includes(id);
 const url=paperURL(id)+(big?'':'/short'),more=x.parts.length>n,idx=ordered.indexOf(key),next=ordered[idx+1];
 const nxt=more?qHref(key,n+1):next?.startsWith(id+':')?qHref(next):url;
 const sketch=window.examSketch?.(key,n)||'';
 const draw=svg=>svg?`<figure class="fg-sketch">${svg}<figcaption>图示为一种可能的位置，长度以题目为准</figcaption></figure>`:'';
 const carry=n>1?`<details class="fg-carry"><summary>需要用前一问的结论？</summary>${x.parts.slice(0,n-1).map((part,j)=>`<div class="fg-limit"><a href="${qHref(key,j+1)}">${fullPart(part)}　</a>${math(part.answer)}</div>`).join('')}<small>只沿用满足本问条件的结论。单独给出的假设不能直接照搬。</small></details>`:'';
 const prompt=part=>`<p class="fg-ask fg-limit">${big?'<b>'+fullPart(part)+'</b> ':''}${math(part.ask)}</p>`;
 const partTabs=x.parts.length<2?'':`<div class="fg-tabs fg-parts">${x.parts.map((p,i)=>`<a href="${qHref(key,i+1)}" ${n===i+1&&!full?'aria-current="page"':''}>${fullPart(p)}</a>`).join('')}<a href="${root}/full/${key.replace(':','/')}" ${full?'aria-current="page"':''}>整题详解</a></div>`;
 const opts=x.options?.map((s,i)=>`<button type="button" class="fg-opt" aria-pressed="false"><b>${letters[i]}</b><span class="fg-limit">${math(s)}</span></button>`).join('')||'';
 const related=lessons.filter(m=>m.refs.includes(key+'.'+n));
 const title=label(key)+' · '+kind+'题';
 const fullText=()=>x.parts.map((p,i)=>{
  const svg=window.examSketch?.(key,i+1)||'';
  return `<section class="fg-part">${prompt(p)}${i&&svg===window.examSketch?.(key,i)?'':draw(svg)}<div class="fg-hint fg-limit">${math(p.signal)}</div>${proof(p,key,i+1)}</section>`;
 }).join('');
 head(title,`<section class="fg-panel fg-qpanel">${topbar(url,mock?cityNames[id]:'20'+id.slice(1)+' 年真题',`<a class="fg-source" href="${h(papers.find(p=>p.id===id).url)}" target="_blank" rel="noopener">原卷 ↗</a>`)}
 <h1>${title}</h1>${big?`<a class="cp-ref cp-sololink" href="#learn/solo/${key.replace(':','/')}">整题盲练 ${writing.maxLabel(key)} ${icon('arrow')}</a>`:''}${partTabs}
 <p class="fg-limit fg-given">${math(x.given)}</p>
 ${full?fullText():`${n>1?`<details class="fg-prev" open><summary>前面各问（条件按各问要求使用）</summary>${x.parts.slice(0,n-1).map(prompt).join('')}</details>`:''}
 ${prompt(v)}${draw(sketch)}${carry}
 ${opts?`<div class="fg-opts">${opts}</div><div class="fg-choice"><button class="fg-go fg-grade">核对选项</button><span role="status"></span></div>`:''}
 ${focus.quickLink(key,n)}
 <div class="fg-reading"><div class="fg-hint" hidden><b>为什么这样做</b><p class="fg-limit">${math(v.signal)}</p><b>第一行</b><p class="fg-limit">${math(writing.start(key,n)||v.first)}</p></div>
 <div class="fg-proof" hidden><h2>参考答卷</h2>${proof(v,key,n)}</div></div>
 <div class="fg-actions"><button class="fg-minor fg-clue">${icon('bulb')}看第一步</button><button class="fg-minor fg-step" hidden>下一步</button><button class="fg-go fg-open">看完整答卷 ${icon('down')}</button></div>
 <div class="fg-end" hidden>${window.SZ.coach.gaps[key]?`<a class="fg-item" href="#learn/extra/${key.replace(':','/')}">同类补强题 ${icon('arrow')}</a>`:''}<div class="fg-top"><button class="fg-hide">收起重做</button><a class="fg-go" href="${nxt}">${more?'下一问':nxt===url?'返回本卷':'下一题'} ${icon('arrow')}</a></div>
 ${compass.related(key,n)}${focus.after(key,n)}${!more?focus.extraLink(key):''}${related.length?'<h2>相关的起手方法</h2>'+related.map(m=>`<a class="fg-item" href="${methodURL(m.index)}">${m.cue} → ${m.action}${icon('arrow')}</a>`).join(''):''}</div>`}
 <small class="fg-fine">题意据原卷重述。解法供核对步骤，阅卷以正式评分细则为准。</small></section>`,false,mock?'city':'paper');
 if(full)return;
 const hint=$('.fg-reading>.fg-hint'),show=$('.fg-proof'),lines=all('.fg-proof .fg-lines li'),step=$('.fg-step'),clue=$('.fg-clue');
 const choices=all('.fg-opt');
 choices.forEach(btn=>btn.onclick=()=>{
  const yes=btn.getAttribute('aria-pressed')!=='true';
  if(kind==='单选')choices.forEach(e=>e.setAttribute('aria-pressed',false));
  btn.setAttribute('aria-pressed',yes);$('.fg-choice span').textContent='';
 });
 if(choices.length)$('.fg-grade').onclick=()=>{
  const picks=choices.map((e,i)=>e.getAttribute('aria-pressed')==='true'?letters[i]:'').join('');
  const right=v.answer.match(/^[ABCD]+/)[0],out=$('.fg-choice span');
  out.textContent=!picks?(kind==='多选'?'可选多项。':'请先选一项。'):right===picks?'答对了。':picks.split('').every(c=>right.includes(c))?'选的都对，还有遗漏。':'有选项判断错了，再试一次。';
  out.classList.toggle('fg-wrong',right!==picks);if(picks)focus.reply(key,picks);
 };
 let shown=0;
 function reveal(k,open=false){
  shown=Math.min(k,lines.length);
  const done=shown===lines.length;
  show.hidden=false;
  if(big)hint.hidden=done;
  lines.forEach((l,i)=>l.hidden=i>=shown);
  for(const el of ['.fg-final','.fg-proof aside','.fg-end','.wr-switch','.cp-checks','.wr-after']){
   const node=$(el);if(node)node.hidden=!done;
  }
  $('.fg-actions').hidden=done;
  fit();
  const anchor=big&&done?show:open||shown===1?hint:lines[shown-1];
  if(anchor&&(anchor.getBoundingClientRect().top>innerHeight*.74||anchor.getBoundingClientRect().top<0))anchor.scrollIntoView({block:'start'});
 }
 clue.onclick=()=>{
  clue.hidden=true;hint.hidden=false;step.hidden=false;
  step.textContent='看答卷第一行';
  if(v.lines[0]===(writing.start(key,n)||v.first))step.textContent='继续推导';
  fit();if(hint.getBoundingClientRect().top>innerHeight*.66)hint.scrollIntoView({block:'start'});
 };
 step.onclick=()=>{
  if(!shown&&v.lines[0]===(writing.start(key,n)||v.first))shown=1;
  hint.querySelectorAll('b,p').forEach((e,i)=>e.hidden=i>=2);
  reveal(shown+1);step.textContent='再看一步';
 };
 $('.fg-open').onclick=()=>{
  hint.hidden=false;hint.querySelectorAll('b,p').forEach((e,i)=>e.hidden=i>=2);reveal(lines.length,true);
 };
 $('.fg-hide').onclick=()=>{stop();exam(key,n)};
}
function number(raw){
 const s=raw.normalize('NFKC').trim().replace(/[−–]/g,'-').replace(/⁄/g,'/').replace(/\s*\/\s*/g,'/');
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/[+-]?(?:\d+\.?\d*|\.\d+))?$/.test(s))return NaN;
 const [a,b=1]=s.split('/').map(Number);
 return b?a/b:NaN;
}
function answerBox(q,done,quiz=true){
 const box=$('.fg-answer');
 box.innerHTML=`<form class="fg-form" autocomplete="off"><input aria-label="填写答案" maxlength="32" placeholder="数字或分数，如 1/2" autocapitalize="off" spellcheck="false"><button class="fg-go">${quiz?'提交':'核对'}</button><button type="button" class="fg-pass">${quiz?'不会':'看解法'}</button></form><small role="status"></small>`;
 const input=box.querySelector('input');
 function submit(skip){
  if(!skip&&!Number.isFinite(number(input.value))){box.querySelector('small').textContent='只填数值。例如，二分之一写成 1/2 或 0.5。';input.focus();return}
  const ok=!skip&&Math.abs(number(input.value)-number(q.a))<1e-9;
  const value=skip?'':input.value;
  box.innerHTML=`<div class="fg-result ${ok?'':'fg-wrong'}" role="status">${skip?'先看这一题的做法':ok?'答对了':'再核对一次'}${value?'　你填了 '+h(value):''}</div>`;
  if(!quiz)box.innerHTML+=numbered(q.steps)+`<button class="fg-again">重新做</button>`;
  if(!quiz)$('.fg-again').onclick=()=>answerBox(q,done,false);
  done(ok);fit();
 }
 box.querySelector('form').onsubmit=e=>{e.preventDefault();submit(false)};
 box.querySelector('button[type=button]').onclick=()=>submit(true);
}


function test(chapter,batch=0){
 const batches=[[0,4,6,10,12,16],[8,2,13,15,3,11],[14,9,17,7,1,5]];
 if(!batches[batch])batch=0;
 const i=chapter-1,group=groups[i];
 const list=(group?[3*i,3*i+1,3*i+2]:batches[batch]).map(k=>lessons[k]);
 const url=group?'#learn/topic/'+chapter:root;
 const title=group?group.name+' · 3 题':'6 题找薄弱点';
 let round=0,pos=0,now=0,origin=0,limit=300,wrong=[[],[]],times=[];
 const sec=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 function tick(){
  const d=Math.floor((Date.now()-origin)/1000);
  const t=$('.fg-time');
  if(t)t.textContent=d>limit?'已用 '+sec(d):'剩余 '+sec(limit-d);
 }
 function shell(body,title2=''){
  stop();
  head(title,`<section class="fg-panel fg-test">${topbar(url,group?group.name:'回到导图',title2)}${body}</section>`);
 }
 function start(){
  pos=0;now=Date.now();if(!round)origin=now;task();
 }
 function task(){
  const m=list[pos],q=m.pair[round];
  shell(`<small class="fg-kicker">${round?'换题再测':'先独立做'}　${pos+1} / ${list.length}</small>
  <div class="fg-track"><i style="width:${(pos+1)/list.length*100}%"></i></div>
  <p class="fg-limit fg-task">${math(q.q)}</p><div class="fg-answer"></div><section class="fg-feedback"></section>`,'<span class="fg-time"></span>');
  tick();timer=setInterval(tick,500);
  answerBox(q,ok=>{
   if(!ok)wrong[round].push(m);
   $('.fg-feedback').innerHTML=`${ok?'':`<h2>${m.action}</h2><div class="fg-rule fg-limit">${math(m.formula)}</div>${numbered(q.steps)}<aside class="fg-limit">${math(m.check)}</aside>`}
   <button class="fg-go fg-next">${pos===list.length-1?'看结果':'下一题'} ${icon('arrow')}</button>
   ${ok?`<details class="fg-more"><summary>核对过程</summary>${numbered(q.steps)}</details>`:''}`;
   $('.fg-next').onclick=()=>{pos++;if(pos===list.length)finish();else task()};
   $('.fg-next').focus({preventScroll:true});
  });
 }
 function finish(){
  times.push(Math.round((Date.now()-now)/1000));
  const misses=wrong[round],review=misses.find(m=>wrong[0].includes(m))||misses[0],others=misses.filter(m=>m!==review);
  const report=times.map((t,j)=>`<p>${j?'换题':'初测'}　答对 <b>${list.length-wrong[j].length} / ${list.length}</b>　用时 ${sec(t)}</p>`).join('');
  shell(`<h1>${review?'先补一处就好':'去真题里试一问'}</h1>
  <div class="fg-stats">${report}<small>两轮共用目标 ${sec(limit)}，含读题、讲解和订正。${round?'含两轮间隔合计 '+sec(Math.round((Date.now()-origin)/1000))+'。':''}只检验起手方法。</small></div>
  ${round===0?`<button class="fg-go fg-block fg-retest">换一组题再测 ${icon('arrow')}</button>`:''}
  ${review?`<h2>${review.cue} → ${review.action}</h2><p class="fg-limit">${math(review.signal)}</p>
  <a href="${methodURL(review.index)}" class="fg-item">回看公式与例题 ${icon('arrow')}</a>
  ${misses.length>1?`<details class="fg-more"><summary>其余 ${misses.length-1} 处</summary>${others.map(m=>`<a class="fg-item" href="${methodURL(m.index)}">${m.cue} → ${m.action} ${icon('arrow')}</a>`).join('')}</details>`:''}`:''}
  <a class="fg-minor fg-block" href="#learn/run/${(review||wrong[0][0]||list[1]).index+1}">带我练这一问 ${icon('arrow')}</a><h2 class="fg-below">也可以直接做真题</h2>${listRef((review||wrong[0][0]||list[1]).refs[0])}
  <small class="fg-fine">退出即清空。两组题难度有差别，不能据此推算高考成绩。</small>`);
  if(round&&!group&&batch<2)$('.fg-stats').insertAdjacentHTML('afterend',`<a class="fg-minor fg-block" href="#learn/test/0/${batch+2}">再测第 ${batch+2} 组 ${icon('arrow')}</a>`);
  if(!round)$('.fg-retest').onclick=()=>{round=1;start()};
 }
 shell(`<h1>${title}</h1><p>做对就跳过。不会的题，学会第一行，再换一道试。</p>
 ${group?'':`<div class="fg-tabs fg-batch">${batches.map((_,j)=>`<a href="#learn/test/0/${j+1}" ${j===batch?'aria-current="page"':''}>第 ${j+1} 组</a>`).join('')}</div>`}
 <label class="fg-clock">平时做完两轮用 <select aria-label="平时复习分钟数">${[30,50,60,90,120].map(d=>`<option value="${d}" ${d===50?'selected':''}>${d} 分钟</option>`).join('')}</select></label>
 <button class="fg-go fg-block fg-start"></button>
 <small class="fg-fine">两轮共用平时用时的十分之一。讲解、订正和轮间停留也计时。超时仍可继续。退出不保存。</small>`);
 const update=()=>{limit=Number($('.fg-clock select').value)*6;$('.fg-start').innerHTML=`开始 ${list.length} 题 · 总目标 ${limit/60} 分钟 ${icon('arrow')}`};
 $('.fg-clock select').onchange=update;update();$('.fg-start').onclick=start;
}
const common={main,$,all,h,math,icon,mark,tint,lessons,groups,worked,papers,head,fit,numbered,methodURL,topbar,root,qHref,listRef,fullPart,type,label,number,home,answerBox};
const coach=window.makeCoach(common);
const writing=common.writing=window.makeWriting({...common,coach});
const focus=window.makeFocus({...common,coach});
const compass=window.makeCompass({...common,coach});
function home(){return compass.home()}
function route(id){
 const [,,a,b,c]=location.hash.slice(1).split('/');
 if(compass.routes.includes(id))return compass.render(id,a,b,c);
 if(id==='fastmap')return quickMap();
 if(focus.routes.includes(id))return focus.render(id,a,b,c);
 if(coach.routes.includes(id))return coach.render(id,a,b);
 switch(id){
  case 'write':return writing.hub(a);
  case 'marks':return writing.sheet(a);
  case 'city':return city(a);
  case 'test':return test(+a||0,+b-1);
  case 'exam':case 'full':return exam(a+':'+b,+c||1,id==='full');
  case 'how':return lesson(+a-1);
  case 'topic':return topic(+a-1);
  case 'sprint':return sprint();
  case 'paper':return paper(a,b);
  default:return home();
 }
}
main.addEventListener('toggle',()=>{if(main.classList.contains('guide'))fit()},true);
document.fonts.addEventListener('loadingdone',()=>{if(main.classList.contains('guide')){all('.katex').forEach(e=>delete e.dataset.base);fit()}});
return {route,stop,link,accept:id=>!id||id==='fastmap'||compass.routes.includes(id)||focus.routes.includes(id)||coach.routes.includes(id)||['write','marks','city','test','sprint','how','topic','paper','exam','full'].includes(id)};
})();
