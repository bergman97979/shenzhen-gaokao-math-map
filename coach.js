
/* Guided writing, decision maps and paper checks. State exists only within the current exercise. */
window.makeCoach=env=>{
'use strict';
const {main,$,all,h,math,icon,mark,tint,lessons,groups,worked,papers,head,fit,numbered,methodURL,topbar,root,qHref,listRef,fullPart,type,label,number}=env;
const {hinges,bridges,transfer,delayed,shared,gaps,short}=window.SZ.coach;
const home='#learn',run=i=>home+'/run/'+(i+1);
const atext=(s,cls='')=>`<div class="fg-limit ${cls}">${math(s)}</div>`;
const button=(id,t,kind='fg-go')=>`<button type="button" class="${kind} ${id}">${t}</button>`;
const go=(url,t,wide=false)=>`<a class="fg-go${wide?' fg-block':''}" href="${url}">${t} ${icon('arrow')}</a>`;
const more=(t,body,cls='')=>`<details class="cp-more ${cls}"><summary>${t}</summary>${body}</details>`;
const ref=(r)=>{const [key,n]=r.split('.');return qHref(key,n)};
const cpref=r=>{const [k,n]=r.split('.');return `20${k.slice(1,3)} 年第 ${worked[k].parts[+n-1].no} 题`};
const refButton=(r,t)=>`<a class="cp-ref" href="${ref(r)}">${t||cpref(r)} ${icon('arrow')}</a>`;
const paperName=k=>papers.find(p=>p.id===k.split(':')[0]).short;
const palette=i=>`style="--ink:${tint[i%6]}"`;
const arrow=icon('arrow');
const hint=(s,cap='检查')=>`<aside class="fg-limit"><b>${cap}</b>${math(s)}</aside>`;
const pad=(s)=>String(s).padStart(2,'0');
const elapsed=(ms)=>pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60);
let tick;
function cancel(){clearInterval(tick)}
function screen(title,body,tab='',wide=false){
 cancel();head(title,body,wide,tab);
}
function flow(steps,captions=['看条件','关键一步','写到最后']){
 return `<div class="cp-flow">${steps.map((s,i)=>`${i?arrow:''}<div><small>${captions[i]}</small>${atext(s)}</div>`).join('')}</div>`;
}
function roadmap(key,n){
 const x=hinges[key+'.'+n];
 return x?flow(x.route):'';
}
function explainer(key,n,j){
 const text=hinges[key+'.'+n]?.why[j];
 return text?more('这一步怎么想到？',atext(text),'cp-why'):'';
}
function written(key,n){
 const p=worked[key].parts[n-1];
 return `<ol class="fg-lines">${p.lines.map((t,i)=>`<li>${atext(t)}${explainer(key,n,i+1)}</li>`).join('')}</ol>`;
}
function checks(values){
 return `<fieldset class="cp-checks"><legend>对照自己的答卷</legend>
 ${values.map(t=>`<label><input type="checkbox">${atext(t)}</label>`).join('')}
 <small class="cp-status" aria-live="polite">写过的才勾选。漏一处，就补写那一行。</small></fieldset>`;
}
function audit(key,n){
 const x=hinges[key+'.'+n];
 return x?checks(x.check):'';
}
main.addEventListener('change',e=>{
 const block=e.target.closest('.cp-checks');if(!block)return;
 const left=block.querySelectorAll('input:not(:checked)').length;
 block.querySelector('.cp-status').textContent=left?'还有 '+left+' 处没核对。':'这几处都核过了。最后确认问题问的量和你的结论一致。';
});
function plainSection(i,txt){return `<section class="fg-panel cp-page" ${palette(i)}>${txt}</section>`}
function lesson(i){
 const m=lessons[i];if(!m)return env.home();
 const [a,b]=m.pair;
 const [key,n]=m.refs[0].split('.');
 const use=shared.map((z,j)=>z.methods.includes(i+1)?`<a class="fg-item" href="#learn/same/${j+1}">${z.move}${arrow}</a>`:'').join('');
 const branch=hinges[m.refs[0]]?.route||['两条曲线共用切线','分别设两个切点','比较斜率和纵坐标'];
 screen(m.action,plainSection(m.i,`${topbar('#learn/topic/'+(m.i+1),groups[m.i].name,'<a href="#learn">回到总图</a>')}
 <small class="fg-kicker">看到　${m.cue}</small><h1>${m.action}</h1>
 ${atext(m.formula,'fg-rule')}${atext(m.signal)}
 <div class="cp-lesson-map"><h2>${cpref(m.refs[0])} 怎么写</h2>${flow(branch)}</div>
 ${go(run(i),'带我做这一问',true)}
 <div class="cp-minilinks">${refButton(m.refs[0],'直接看真题')}<a href="#learn/retry/${i+1}">换题自测 ${arrow}</a></div>
 ${more('公式不熟？先看一道小题',`<p class="fg-limit">${math(a.q)}</p>${numbered(a.steps)}${hint(m.check)}<h3>自己试一次</h3>${atext(b.q)}<div class="fg-answer"></div>`,'cp-basics')}
 ${use?more('换个章节，这个办法还能怎么用？',use):''}
 ${more('同类真题',m.refs.map(listRef).join(''))}
 ${more('隔两天，再做一道没见过的题',go('#learn/later/'+(i+1),'打开隔天复测'))}`));
 env.answerBox(b,()=>{},false);
}
function mapTabs(active){
 return `<div class="cp-tabs" aria-label="切换导图">${[['','全科导图'],['fastmap','大题起手'],['same','一式多用'],['short','选择填空']].map(([k,t])=>`<a href="#learn${k?'/'+k:''}" ${k===active?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
}
function same(i){
 const item=shared[i];
 if(!item){
  screen('一式多用',plainSection(0,`${mapTabs('same')}
   <h1>换了题面，算式没变</h1><p class="fg-note">认准一个关系，看它怎样解三种题。</p>
   <div class="cp-spine">${shared.map((x,j)=>`<a class="cp-bough" ${palette(j)} href="#learn/same/${j+1}"><small>${x.cue}</small><div><b>${x.move}</b>${arrow}</div><p>${x.cases.map(z=>z.name).join('　·　')}</p></a>`).join('')}</div>`));
  return
 }
 screen(item.move,plainSection(i,`${topbar('#learn/same','一式多用','<a href="#learn">全科导图</a>')}
 <small class="fg-kicker">${item.cue}</small><h1>${item.move}</h1>${atext(item.rule,'fg-rule')}
 <div class="cp-spine">${item.cases.map((c,j)=>`<div class="cp-bough"><h3>${c.name}</h3>${atext(c.q)}
 ${more('看怎么换成同一个算式',atext(c.match)+atext(c.line,'cp-calc')+refButton(c.ref,'相关真题 · '+cpref(c.ref)))}</div>`).join('')}</div>
 ${hint(item.check)}${go(run(item.methods[0]-1),'用一题检查自己',true)}`));
}
function shortMap(i,filter){
 const kinds=['全部','单选','多选','填空'],kind=kinds[filter]||kinds[0],id=kinds.indexOf(kind);
 const url=(j,k=id)=>`#learn/short/${j+1}/${k}`;
 const found=(x)=>x.keys.filter(k=>!id||type(k)===kind);
 const filterBar=`<div class="fg-tabs cp-filter">${kinds.map((t,k)=>`<a href="${url(i<0?-1:i,k)}" ${id===k?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
 const item=short[i];
 if(!item){
  const tips=['先选卷面题型，再找题里给的条件。','先用范围、符号和特殊值排除，再核对剩下的选项。','分开判断每一项。找出反例就能否定，要肯定则需覆盖所有情况。','先圈清楚要填的是量、平方、范围还是个数。最后核对端点和符号。'];
  screen('选择与填空',plainSection(0,`${mapTabs('short')}<h1>小题考什么？</h1>${filterBar}
  <p class="fg-note">${tips[id]}</p><div class="cp-grid">${short.map((x,j)=>{
   const active=x.nodes.filter(z=>found(z).length),count=active.flatMap(found).length;
   return count?`<a href="${url(j)}" ${palette(j)}><b>${x.name} ${arrow}</b><small>${active.length} 种考法 · ${count} 题</small></a>`:''
  }).join('')}</div><div class="cp-minilinks"><a href="#learn/paper/n26/short">按年份找题 ${arrow}</a><a href="#learn/mind/e">历年题型 ${arrow}</a></div>`));
  return
 }
 const visible=item.nodes.filter(z=>found(z).length);
 screen(item.name,plainSection(i,`${topbar(url(-1),'选择与填空')}<h1>${item.name}</h1>${filterBar}
 ${visible.length?`<div class="cp-spine">${visible.map(z=>`<div class="cp-bough"><small>${math(z.cue)}</small>${atext(z.action,'cp-calc')}${atext(z.guard)}
 <div class="cp-tokens">${found(z).map(k=>`<a href="${qHref(k)}">${type(k)} · 20${k.slice(1,3)} 第 ${k.split(':')[1]} 题</a>`).join('')}</div></div>`).join('')}</div>`:'<p>近六年这一组没有该题型，点“全部”查看其他题型。</p>'}`));
}
function strengthen(key){
 const gap=gaps[key];
 const keylist=Object.keys(gaps),href=k=>home+'/extra/'+k.replace(':','/');
 if(!gap){
  screen('深圳模拟补强',plainSection(2,`${topbar(home,'全科导图')}<h1>深圳模拟补强</h1>
  <p class="fg-note">按深圳市级模拟题选出的八个难点。先做原创练习，再回看原卷。这里的题不计入真题导图。</p>
  <div class="cp-spine">${keylist.map(k=>`<a class="cp-bough" href="${href(k)}"><small>${paperName(k)} · 第 ${k.split(':')[1]} 题</small><div>${atext(gaps[k].cue,'cp-calc')}${arrow}</div></a>`).join('')}</div>
  <div class="cp-minilinks"><a href="?model=prep&view=teacher#papers">全部备考试卷 ${arrow}</a></div>`));return
 }
 const [pid,num]=key.split(':');
 screen('深圳补强练习',plainSection(2,`${topbar(home+'/extra','深圳模拟补强')}<small class="fg-kicker">原创练习 · 对应 ${paperName(key)}第 ${num} 题</small>
 <h1>${math(gap.cue)}</h1>${atext(gap.q,'cp-stem')}
 ${more('卡住了，看看思路',atext(gap.move,'cp-calc')+atext(gap.formula,'fg-rule')+atext(gap.why))}
 ${more('看完整答卷',numbered(gap.lines)+checks(gap.check))}
 <div class="cp-minilinks"><a href="?model=prep&view=teacher#big/${pid}/${num}">看模拟题拆解 ${arrow}</a><a href="${h(papers.find(p=>p.id===pid).url)}" target="_blank" rel="noopener">原卷出处 ↗</a></div>`));
}


function practice(i,mode){
 if(!lessons[i])i=0;
 const m=lessons[i],b=bridges[i],late=mode==='later',alone=late||mode==='retry';
 const [key,which]=m.refs[0].split('.'),n=Number(which),x=worked[key],v=x.parts[n-1];
 const titles=alone?[late?'隔天复测':'换题自测']:['选关键一步','独立写真题','换题检验'];
 let start,limit,period,choice,realHelp=false,realOpen=false,againOk=false;
 const stops=[],seen=[],follow=late?delayed[i]:transfer[i];
 function stage(pos,html){
  const trail=titles.map((name,z)=>`<span ${pos===z?'aria-current="step"':''}>${alone?'':(z+1)+'　'}${name}</span>`).join('');
  screen(titles[pos],plainSection(m.i,`${topbar(home,'退出练习','<span class="cp-clock"></span>')}
   <div class="cp-progress">${trail}</div>${html}<small class="fg-fine">计时包含读题、思考、看讲解和订正。退出即清空。</small>`));
  const update=()=>{
   const t=Date.now()-start;
   const clock=$('.cp-clock');if(!clock)return;
   clock.textContent='总用时 '+elapsed(t)+(limit?' / '+elapsed(limit):'');
   clock.classList.toggle('cp-over',limit>0&&t>limit)
  };
  update();tick=setInterval(update,500)
 }
 function intro(){
  const label=alone?titles[0]:'只练一问';
  const heading=alone?'先在纸上写完整过程':'先选一步，再写一问';
  screen(label,plainSection(m.i,`${topbar(home,'全科导图')}<small class="fg-kicker">${label} · ${pad(i+1)}</small><h1>${heading}</h1>
  ${alone?`<p>${late?'建议与上一次相隔两天。合上讲义，做完再看解答。':'先写在纸上，再填一个数。还要对照答卷检查理由。'}</p>`:`<label class="cp-select">这次练习<select aria-label="换一道练习">${lessons.map((item,z)=>`<option value="${z}" ${z===i?'selected':''}>${pad(z+1)}　${groups[item.i].name} · ${item.cue}</option>`).join('')}</select></label><p>准备纸和笔。选对就直接做真题，卡住时只补缺的那一步。</p>${flow(['选关键一步','写真题','换题检查'],['先试','再写','最后'])}
  <label class="fg-clock">平时练同类题用 <select aria-label="平时同类练习分钟数">${[30,50,60,90,120,0].map(t=>`<option value="${t}" ${t===50?'selected':''}>${t?t+' 分钟':'不设目标'}</option>`).join('')}</select></label>
  <p class="cp-goal fg-note"></p>`}
  ${button('cp-begin','开始 '+arrow,'fg-go fg-block')}
  ${alone?'':`<a href="#learn/retry/${i+1}" class="fg-minor fg-block">会做了，直接换题检验 ${arrow}</a>`}
  <small class="fg-fine">从点“开始”算到最后核对完。只在当前页面计时，退出不保存。</small>`));
  if(!alone){
   $('.cp-select select').onchange=e=>{location.hash=run(+e.target.value)};
   const calc=()=>{period=Number($('.fg-clock select').value);limit=period*6000;
    $('.cp-goal').textContent=limit?'本轮三步合计试用 '+period/10+' 分钟，超过后可以继续。':'按实际用时练完这一问。'};
   $('.fg-clock select').onchange=calc;calc()
  }
  $('.cp-begin').onclick=()=>{start=Date.now();if(alone)retry();else choose()}
 }
 function endStep(ok){
  stops.push(Date.now()-start);seen.push(ok);
 }
 function choose(){
  const order=[0,1,2];
  for(let t=2;t>=1;t--){const k=Math.floor(Math.random()*(t+1));[order[t],order[k]]=[order[k],order[t]]}
  stage(0,`<h2>原创练习</h2>${atext(b.q,'cp-stem')}${atext(b.decision,'cp-calc')}
   <div class="fg-opts cp-opts">${order.map((j,p)=>`<button type="button" data-pick="${j}" class="fg-opt" aria-pressed="false"><b>${'ABC'[p]}</b>${atext(b.choices[j])}</button>`).join('')}</div>
   <button type="button" class="cp-pass">还没思路</button><div class="cp-feedback" aria-live="polite"></div>`);
  function picked(j){
   choice=j;
   all('.cp-opts button').forEach(t=>{const a=Number(t.dataset.pick);t.disabled=true;
    t.setAttribute('aria-pressed',a===j);t.classList.toggle('cp-right',a===0);t.classList.toggle('cp-miss',a===j&&j>0)});
   $('.cp-pass').hidden=true;
   const trap=j>0?hint(b.reasons[j],'这一步哪里错了'):'';
   const extra=`<h3>这一题怎样写完</h3>${numbered(b.lines)}${hint(b.check)}`;
   $('.cp-feedback').innerHTML=`${trap}<div class="fg-hint"><b>${j===0?'选对了':'关键一步'}</b>${atext(b.reasons[0])}</div>
    ${j===0?more('需要时再看完整写法',extra):extra+more('还不明白？从简单的题开始',atext(m.pair[0].q)+numbered(m.pair[0].steps))}
    ${button('cp-onto','独立写一问 '+arrow,'fg-go fg-block')}`;
   $('.cp-onto').onclick=()=>{endStep(choice===0);real()};
   fit();reveal('.cp-feedback')
  }
  all('.cp-opts button').forEach(t=>t.onclick=()=>picked(+t.dataset.pick));$('.cp-pass').onclick=()=>picked(-1)
 }
 function real(){
  const svg=window.examSketch?.(key,n);
  const prev=x.parts.slice(0,n-1);
  const prior=prev.length?`<div class="cp-prior"><small>本题前面各问 · 只沿用本问条件下仍成立的结果</small>${prev.map(z=>atext(fullPart(z)+' '+z.ask)).join('')}
   ${more('只看前问结论',prev.map(z=>atext(fullPart(z)+' '+z.answer)).join(''),'cp-prereq')}</div>`:'';
  stage(1,`<h2>${cpref(m.refs[0])}</h2>${atext(x.given)}${prior}
   ${atext(fullPart(v)+' '+v.ask,'cp-stem')}${svg?`<figure class="fg-sketch">${svg}<figcaption>示意图仅供定位</figcaption></figure>`:''}
   <div class="cp-realtry">
   <p class="fg-note">先在纸上写完。已经会的步骤，不必再读提示。</p>
   <div class="fg-actions">${button('cp-help','只看第一步','fg-minor')}${button('cp-done','写完了，核对')}</div>
   <div class="cp-helptext"></div></div>
   <div class="cp-realanswer"></div>`);
  if($('.cp-prereq'))$('.cp-prereq').addEventListener('toggle',e=>{if(e.target.open)realHelp=true});
  $('.cp-help').onclick=()=>{
   realHelp=true;$('.cp-help').hidden=true;
   $('.cp-helptext').innerHTML=`<div class="fg-hint">${atext(v.signal)}<b>第一行</b>${atext(v.first)}</div>${button('cp-stuck','还是不会，展开推导','fg-minor fg-block')}`;
   $('.cp-stuck').onclick=()=>openPaper(false);fit();reveal('.cp-helptext')
  };
  $('.cp-done').onclick=()=>openPaper(true);
  function openPaper(wrote){
   realOpen=wrote;
   $('.cp-realtry').hidden=true;
   $('.cp-realanswer').innerHTML=`<h2>对照参考答卷</h2>${roadmap(key,n)}${written(key,n)}
    <div class="fg-final fg-limit"><b>结论</b>${math(v.answer)}</div>${hint(v.check)}
    ${hinges[m.refs[0]]?audit(key,n):checks(['分别找出两个切点，用同一条切线的斜率。','把第二个切点代入切线，算出参数并验算。'])}
    <p class="fg-note">按看答案前写出的内容勾选。未勾的部分先在纸上补写。</p>
    ${button('cp-next','换一道题检验 '+arrow,'fg-go fg-block')}`;
   $('.cp-next').onclick=()=>{endStep(realOpen&&!realHelp&&!$('.cp-realanswer input:not(:checked)'));retry()};
   fit();reveal('.cp-realanswer')
  }
 }
 function retry(){
  stage(alone?0:2,`<h2>${late?'隔天独立做':'换个问法，自己写'}</h2>
   <p class="fg-note">原创题 · 先在纸上写理由，再填题目要求的数。</p>
   ${atext(follow.q,'cp-stem')}
   <form class="fg-form cp-type" autocomplete="off"><input type="text" aria-label="填写数值答案" maxlength="32" placeholder="数字或分数，如 1/2"><button class="fg-go">核对</button><button type="button" class="fg-pass">不会</button></form>
   <div class="cp-warning" role="alert"></div><div class="cp-marked"></div>`);
  const input=$('.cp-type input');
  $('.cp-type').onsubmit=e=>{e.preventDefault();markIt(false)};
  $('.cp-type .fg-pass').onclick=()=>markIt(true);
  function markIt(skip){
   const value=number(input.value);
   if(!skip&&!Number.isFinite(value)){$('.cp-warning').textContent='请输入整数、小数或分数，分母不能为零。';input.focus();return}
   againOk=!skip&&Math.abs(value-number(follow.a))<1e-9;
   $('.cp-type').hidden=true;$('.cp-warning').textContent='';
   $('.cp-marked').innerHTML=`<div class="fg-result ${againOk?'':'fg-wrong'}">${skip?'先看哪一步没有想到':againOk?'数值正确，再查理由':'你填了 '+h(input.value)+'，请找第一处不同的步骤'}</div>
    ${numbered(follow.lines)}${checks(follow.check)}
    <p class="fg-note">只勾核对前已写全的步骤。对照后补写的部分留空。</p>
    ${button('cp-finish','核对完了，看本次结果','fg-go fg-block')}`;
   $('.cp-finish').onclick=()=>{endStep(againOk&&!$('.cp-marked input:not(:checked)'));finish()};
   fit();reveal('.cp-marked')
  }
 }
 function finish(){
  const total=stops.at(-1),complete=seen.every(Boolean),back=late?'#learn/retry/':'#learn/later/';
  const desc=complete?'纸上步骤也核过了':seen.at(-1)?'换题后写出来了，再巩固一次':againOk?'结果对了，补上理由':'先补最早卡住的那一步';
  const plan=limit?`<p>目标 ${elapsed(limit)}　·　${total>limit?'超出 '+elapsed(total-limit):'在目标时间内'}。</p>`:'';
  screen('练习结果',plainSection(m.i,`${topbar(home,'回到导图')}<h1>${desc}</h1>
  <div class="fg-stats"><h2>共用 ${elapsed(total)}</h2>${plan}
   ${titles.map((t,j)=>`<div class="cp-report"><span>${t}</span><b>${seen[j]?(j===0&&!alone?'首选正确':'自查写全'):!alone&&j===1&&realHelp?'借助提示':'需要再练'}</b><span>${elapsed(stops[j]-(stops[j-1]||0))}</span></div>`).join('')}</div>
   <p class="fg-note">含读题、解答、看提示和订正。系统只核对选项和填入的数字，推导过程由你自查。离开后清空。</p>
   ${!complete?go(hinges[m.refs[0]]?'#learn/fix/'+key.replace(':','/')+'/'+n:methodURL(i),'只补最容易错的那一步',true):''}
   ${!late?`<div class="cp-later"><b>隔两天，再做第 ${pad(i+1)} 题</b><p>从首页进入“隔天复测”，选“基础题”，按题号找。先别看题，留到下一次。</p><a href="${back}${i+1}">复测题 ${pad(i+1)} ${arrow}</a></div>`:go('#learn/paper','找一份没练过的真题',true)}
   ${more('再找一道同类真题',m.refs.slice(1).map(listRef).join(''))}
   ${alone?refButton(m.refs[0],'回看对应真题'):''}`))
 }
 intro()
}
function reveal(sel){
 const t=$(sel);if(!t)return;
 if(t.getBoundingClientRect().top>window.innerHeight*.55||t.getBoundingClientRect().top<0)t.scrollIntoView({block:'start'})
}
function deck(mode){
 const late=mode==='later';
 screen(late?'隔天复测':'换题自测',plainSection(0,`${topbar(home,'全科导图')}<h1>${late?'隔天复测':'换题自测'}</h1><p>按上次的题号选一题。这里先藏起章节和公式，做完再对照。</p>
 ${late?'<div class="fg-tabs mx-tabs"><a href="#learn/revisit">卷面题</a><a href="#learn/later" aria-current="page">基础题</a></div>':''}
 <div class="cp-deck">${lessons.map((m,j)=>`<a href="#learn/${mode}/${j+1}">第 ${pad(j+1)} 题</a>`).join('')}</div>
 <small class="fg-fine">不记作答历史。两组是不同的原创题，难度可能略有差别。</small>`))
}

function priority(part){
 const list=window.SZ.coach.tiers;
 const included=new Set(list.map(t=>t[0]));
 const kept=Object.keys(window.SZ.worked).filter(k=>worked[k].parts.length>1&&!included.has(k)).sort((a,b)=>b.slice(0,3).localeCompare(a.slice(0,3))||Number(a.split(':')[1])-Number(b.split(':')[1]));
 const sections=[['先学起手','六类大题各选一题。先挑自己最弱的一类，只写第一问。',list.slice(0,6)],['再练组合','找上一步的结果能用在哪。先独立写完，再打开整题详解。',list.slice(6,15)],['最后攻压轴','写清每一个关键量怎么选。遇到放缩，补上等号是否成立。',list.slice(15)],['留题检验','选一道没做过的题，打开就开始计时。先独立写完所有小问，再逐问核对。',kept.map(k=>[k])]];
 const i=sections[+part]?+part:0,[title,intro,qs]=sections[i];
 const buttons=sections.map(([t],j)=>`<a href="#learn/route/${j}" ${i===j?'aria-current="page"':''}>${t}</a>`).join('');
 const items=qs.map(([k,t,p],j)=>`<a class="fg-item" href="${i===3?'#learn/solo/'+k.replace(':','/'):qHref(k)}"><span class="fg-no">${pad(j+1)}</span><div><small>${label(k)}</small><b>${t||'独立写完 '+worked[k].parts.length+' 个分问'}</b>${p?'<p>'+p+'</p>':''}</div>${arrow}</a>`).join('');
 screen('分层练真题',plainSection(i,`${topbar(home,'全科导图','<a href="#learn/paper">按年份找</a>')}<h1>先练哪一道？</h1>
 <div class="fg-tabs cp-route">${buttons}</div><p>${intro}</p>${items}
 ${i===2?go('#learn/challenge','原创压轴题 · 换题检验',true):''}
 ${more('为什么选这些题？','<p>2021—2026 年的 33 道大题，按教师库标记的 53 种做法选了 22 道，分三组练。每道都按整题计算，剩下 11 道单列给你自测。</p><p>每种做法在 22 道中至少出现一次。会不会自己想到，要用没做过的题检验。若在其他入口已做过某题，换一道。</p>')}`),'paper');
}


function solo(key){
 const q=worked[key];if(!q||q.parts.length<2)return priority(3);
 const mock=key.startsWith('s'),exit=location.hash.endsWith('/write')?'#learn/write/'+key.split(':')[0]:mock?'#learn/city/'+key.split(':')[0]:'#learn/route/3';
 const title=label(key),clock='<span class="cp-clock" role="timer"></span>';
 const ask=p=>atext(fullPart(p)+'　'+p.ask,'fg-ask');
 const figs=[...new Set(q.parts.map((v,i)=>window.examSketch?.(key,i+1)).filter(Boolean))];
 const drawing=figs.length?more('需要时查看示意图',figs.map(s=>`<figure class="fg-sketch">${s}</figure>`).join('')+'<p class="fg-note">图中只画一种位置，作答以题设为准。</p>'):'';
 const stem=atext(q.given)+q.parts.map(ask).join('')+drawing;
 const answer=(p,i)=>env.writing.solution(key,i+1,'solo',selected[i]||0);
 const selected={};
 const bar=()=>topbar(exit,exit.startsWith('#learn/write')?'大题盲练':mock?'深圳模拟':'留题检验',clock);
 function view(t,body){
  screen(t,plainSection(0,body),mock?'city':'paper');
  const show=()=>{const el=$('.cp-clock');if(el)el.textContent='总用时 '+elapsed(Date.now()-start)};
  if($('.cp-clock')){show();tick=setInterval(show,500)}
 }
 const start=Date.now();let marked,reviewed,miss=[];
 view('整题盲练',`${bar()}<h1>${title} ${env.writing.maxLabel(key)}</h1><p class="fg-note">计时已开始。先在纸上写完所有小问，再点下方核对。</p>
 ${stem}${button('cp-submit','写完了，逐问核对','fg-go fg-block')}
 <small class="fg-fine">题意按原卷重述。离开即清空。</small>`);
 $('.cp-submit').onclick=()=>{marked=Date.now();mark(0)};
 function mark(i){
  const p=q.parts[i],last=i===q.parts.length-1;
  view('逐问核对',`${bar()}<h2>核对 ${fullPart(p)}　·　${i+1} / ${q.parts.length}</h2>${ask(p)}
  ${more('回看题目',stem)}
  <p class="fg-note">只勾在看答案前已独立写对的内容。解法不同也可以，需有同等充分的理由。</p>
  ${answer(p,i)}
  ${button('cp-reviewed',last?'核对完了':'下一问 '+arrow,'fg-go fg-block')}`);
  $('.cp-reviewed').onclick=()=>{
   selected[i]=+$('.wr-answer').dataset.picked;
   const missing=all('.cp-checks input:not(:checked)').length;
   if(missing)miss.push(i);
   if(!last)return mark(i+1);
   reviewed=Date.now();
   if(!miss.length)return report(false);
   view('只重写漏掉的部分',`${bar()}<h1>只重写漏掉的部分</h1><p class="fg-note">答案已经收起。看自己纸上的断点，从那里补到结论。</p>${atext(q.given)}
   ${q.parts.map((x,j)=>miss.includes(j)?ask(x):more('查看 '+fullPart(x)+' 的题目',ask(x))).join('')}${drawing}
   ${button('cp-corrected','写好了，复核','fg-go fg-block')}${button('cp-skipredo','这次先不重写','fg-minor fg-block')}`);
   $('.cp-skipredo').onclick=()=>report(false);
   $('.cp-corrected').onclick=()=>{
    view('检查重写',`${bar()}<h1>最后查一遍</h1><p class="fg-note">只看补写的几行。若仍有疑问，展开推导逐行对照。</p>
    ${miss.map(j=>`<div class="fg-part">${ask(q.parts[j])}${answer(q.parts[j],j)}</div>`).join('')}
    ${button('cp-confirm','完成核对','fg-go fg-block')}`);
    $('.cp-confirm').onclick=()=>report(true)
   }
  }
 }
 function report(redone){
  const end=Date.now(),ok=q.parts.length-miss.length;
  const needs=redone?miss.filter((z,j)=>all('.cp-checks')[j].querySelector('input:not(:checked)')):miss;
  const fmt=(k,v)=>`<p class="cp-minilinks"><span>${k}</span><b>${elapsed(v)}</b></p>`;
  view('本次自查',`${topbar(exit,exit.startsWith('#learn/write')?'大题盲练':mock?'深圳模拟':'留题检验')}<h1>${title}</h1>
  <div class="fg-stats"><h2>共用 ${elapsed(end-start)}</h2>${fmt('独立作答',marked-start)}${fmt('核对推导',reviewed-marked)}
  ${miss.length?fmt(redone?'重写和复核':'回顾题目',end-reviewed):''}</div>
  <p>首次自查写全 ${ok} / ${q.parts.length} 问。${needs.length?'下次优先练下面的分问。':redone?'漏掉的步骤已补写。隔两天换题独立做。':'隔两天换一道没见过的题。'}</p>
  ${needs.map(i=>refButton(key+'.'+(i+1),'再看 '+fullPart(q.parts[i])+' 的推导')).join('')}
  ${env.writing.teacher(key)}
  ${env.writing.paired(key)}
  ${go(exit,'换一道题',true)}
  <small class="fg-fine">按你勾选的步骤汇总，未自动批改纸上答案。退出即清空。</small>`)
 }
}

const routes=['solo','route','same','extra','short','later','run','retry'];
function render(id,a,b){
 const i=(Number(a)||0)-1;
 if(id==='solo')return solo(a+':'+b);
 if(id==='route')return priority(a);
 if(id==='same')return same(i);
 if(id==='short')return shortMap(i,Number(b));
 if(id==='extra')return strengthen(a+':'+b);
 if((id==='later'||id==='retry')&&!lessons[i])return deck(id);
 return practice(i,id)
}
return {cancel,roadmap,written,audit,checks,lesson,mapTabs,routes,render};
};
