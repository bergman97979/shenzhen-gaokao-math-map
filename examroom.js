/* Everything, including the current responses, lives in this one in-memory session. */
window.makeExamroom=env=>{
'use strict';
const {$,all,math,worked,icon,topbar,coach,type,fullPart,screen,clock,time,when,button,link,fold,$m,read,explainShort,fix,qHref,fit}=env;
const years=['n26','n25','n24','n23','n22','n21'];
const modes=['整卷','选择填空','解答题'];
const paper=k=>'#learn/paper/'+k;
const locationOf=(id,mode)=>'#learn/room/'+id+'/'+mode;
const title=(id)=>'20'+id.slice(1)+' 年';
const next=icon('arrow');
const digits=k=>k.split(':')[1];
const letters='ABCD';
const answer=k=>worked[k].parts[0].answer.match(/^[ABCD]+/)[0];
function prompt(k){
 const x=worked[k],big=x.parts.length>1,images=[...new Set(x.parts.map((v,j)=>window.examSketch(k,j+1)).filter(Boolean))];
 return $m(x.given)+x.parts.map(v=>$m((big?fullPart(v)+'　':'')+v.ask,'fg-ask')).join('')+(images.length?fold('查看示意图',images.map(img=>`<figure class="fg-sketch">${img}<figcaption>示意位置仅供参考</figcaption></figure>`).join('')):'')
}
return (yr,mode)=>{
 const id=years.includes(yr)?yr:years[0],m=modes[+mode]?+mode:0;
 const allKeys=Object.keys(window.SZ.worked).filter(k=>k.startsWith(id+':')&&(m===0||(m===2)===(type(k)==='解答'))).sort((a,b)=>Number(digits(a))-Number(digits(b)));
 let keys=allKeys,index=0,start=0,round=0,limit=0,readStart=0,doneAt=0,log=[],now=0;
 const responses=new Map(),exit=paper(id);
 const bar=()=>topbar(exit,'退出练习',time);
 const top=()=>`<div class="fg-top"><button class="ex-prev">${icon('back')} 回到核对页</button>${time}</div>`;
 function welcome(){
  screen('限时练习',0,`${topbar(exit,'按题号找')}<h1>真题限时练习</h1>
   <p>准备纸笔。先独立做，交卷以后再看答案。</p>
   <div class="fg-years">${years.map(y=>`<a href="${locationOf(y,m)}" ${id===y?'aria-current="page"':''}>20${y.slice(1)}</a>`).join('')}</div>
   <div class="fg-tabs">${modes.map((n,i)=>`<a href="${locationOf(id,i)}" ${m===i?'aria-current="page"':''}>${n}</a>`).join('')}</div>
   <div class="fg-stats"><h2>${title(id)} · 共 ${keys.length} 题</h2>
   <p>${m===2?'按题号写全所有小问。检查证明、计算与结论。':m===1?'选择题在屏幕上选，填空题写在纸上。':'选择题在屏幕上选，填空和解答题写在纸上。'}做完可以只重做错题或没把握的题。</p>
   <label class="fg-clock">目标用时 <select aria-label="练习目标时长">${[10,20,30,45,60,75,90,120,0].map(t=>`<option value="${t}" ${t===[120,45,75][m]?'selected':''}>${t?t+' 分钟':'不设上限'}</option>`).join('')}</select></label></div>
   ${button('ex-begin','开始练习 '+next)}
   <small class="fg-fine">题意按原卷重述。计时超出后可继续。自查不估算分数。离开本页或刷新即清空，练习时请留在页面内。</small>`,'paper');
  $('.ex-begin').onclick=()=>{limit=60000*Number($('.fg-clock select').value);start=Date.now();begin(keys)}
 }
 function begin(list){
  keys=list;round++;index=0;now=Date.now();responses.clear();
  for(const k of keys)responses.set(k,{value:'',flag:false,written:false,review:[]});
  question()
 }
 const done=k=>{const r=responses.get(k);return worked[k].options?!!r.value:r.written};
 const grid=()=>`<div class="ex-grid">${keys.map((k,i)=>`<button type="button" class="ex-num ${done(k)?'ex-marked':''} ${responses.get(k).flag?'ex-hold':''}" data-idx="${i}" aria-label="第${digits(k)}题${done(k)?'已作答':'未完成'}${responses.get(k).flag?'待检查':''}" ${index===i?'aria-current="step"':''}>${digits(k)}</button>`).join('')}</div>`;
 function menu(){
  $('.ex-jumps').innerHTML=`${grid()}<small class="fg-fine">蓝色已答，橙色待检查。点题号可跳题。</small>`;
  all('.ex-num').forEach(el=>el.onclick=()=>{index=+el.dataset.idx;question()})
 }
 function question(){
  const k=keys[index],x=worked[k],r=responses.get(k),multi=type(k)==='多选';
  const left=index<keys.length-1;
  screen('独立作答',0,`${bar()}
   <small class="fg-kicker">${title(id)}　·　${round>1?'重做':'作答'} ${index+1} / ${keys.length}</small>
   <div class="fg-track"><i style="width:${(index+1)*100/keys.length}%"></i></div>
   <div class="ex-title"><h2>第 ${digits(k)} 题　${type(k)}${multi?' · 可选多项':''}</h2><button type="button" class="ex-flag" aria-pressed="${r.flag}">${r.flag?'已标记':'没把握'}</button></div>
   ${prompt(k)}
   ${x.options?`<div class="fg-opts">${x.options.map((t,j)=>`<button class="fg-opt" aria-pressed="${r.value.includes(letters[j])}"><b>${letters[j]}</b>${$m(t)}</button>`).join('')}</div>`:`<label class="mx-uncertain ex-done"><input type="checkbox" ${r.written?'checked':''}>已在纸上写完这道题</label>`}
   <div class="fg-actions">${index?button('ex-back','上一题','fg-minor'):'<span></span>'}${button('ex-next',left?'下一题 '+next:'检查答题情况','fg-go')}</div>
   <details class="cp-more"><summary>答题卡　·　跳到某题</summary><div class="ex-jumps"></div></details>
   ${button('ex-send','提前交卷','cp-pass')}`,'paper');
  clock(now,round===1?limit:0);
  const choices=all('.fg-opt');
  choices.forEach(b=>b.onclick=()=>{
   const v=b.getAttribute('aria-pressed')!=='true';
   if(!multi)choices.forEach(n=>n.setAttribute('aria-pressed','false'));
   b.setAttribute('aria-pressed',String(v));
   r.value=choices.map((e,j)=>e.getAttribute('aria-pressed')==='true'?letters[j]:'').join('');menu()
  });
  if(!x.options)$('.ex-done input').onchange=e=>{r.written=e.target.checked;menu()};
  $('.ex-flag').onclick=e=>{r.flag=!r.flag;e.currentTarget.setAttribute('aria-pressed',String(r.flag));e.currentTarget.textContent=r.flag?'已标记':'没把握';menu()};
  if(index)$('.ex-back').onclick=()=>{index--;question()};
  $('.ex-next').onclick=()=>{if(left){index++;question()}else confirm()};
  $('.ex-send').onclick=confirm;menu()
 }
 function confirm(){
  const todo=keys.filter(k=>!done(k)),flags=keys.filter(k=>responses.get(k).flag);
  screen('检查答题卡',0,`${bar()}<h1>交卷前检查</h1>
   <p>共 ${keys.length} 题，${todo.length} 题未完成，${flags.length} 题标了没把握。</p>
   <div class="ex-jumps"></div>
   <p class="fg-note">填空和大题按纸上作答情况勾选。确认后会显示参考答案。</p>
   ${button('ex-commit','确认交卷，开始核对')}
   ${button('ex-cancel','继续作答','fg-minor fg-block')}`,'paper');
  clock(now,round===1?limit:0);menu();
  $('.ex-cancel').onclick=question;
  $('.ex-commit').onclick=()=>{readStart=Date.now();summary()}
 }
 function state(k){
  const r=responses.get(k),x=worked[k];
  if(!done(k))return '未完成';
  if(x.options)return r.value===answer(k)?'全对':r.value.split('').every(c=>answer(k).includes(c))?'漏选':'错选';
  if(r.review.length<x.parts.length||r.review.some(v=>v===null))return '待自查';
  return r.review.every(Boolean)?'自查写全':'需要补写'
 }
 const revisit=k=>responses.get(k).flag||!['全对','自查写全'].includes(state(k));
 function summary(){
  const pending=keys.filter(k=>state(k)==='待自查');
  const checkable=keys.filter(k=>worked[k].options),correct=checkable.filter(k=>state(k)==='全对');
  const written=keys.filter(k=>!worked[k].options),complete=written.filter(k=>state(k)==='自查写全');
  const revisitCount=keys.filter(revisit).length;
  screen('按题核对',0,`${bar()}<h1>${pending.length?'按题核对':'核对结果'}</h1>
   <div class="fg-stats"><b>本轮作答 ${when(readStart-now)}</b>
    ${checkable.length?`<p>选择题完全正确 ${correct.length} / ${checkable.length}</p>`:''}
    ${written.length?`<p>纸上自查写全 ${complete.length} / ${written.length}　·　待自查 ${pending.length}</p>`:''}
   </div><p class="fg-note">计时包含本次练习的全部轮次和核对时间。多选漏选单列，未折算卷面分。</p>
   ${pending.length?button('ex-review','核对下一道纸笔题 '+next):button('ex-stop','结束核对，查看总用时')}
   <h2>${pending.length?'点题号核对':'需要再做或标记过的 '+revisitCount+' 题'}</h2>
   <div>${keys.slice().sort((a,b)=>Number(revisit(b))-Number(revisit(a))).map(k=>{
    const st=state(k),r=responses.get(k);
    return `<button class="ex-report ${revisit(k)?'ex-required':''}" data-review="${k}"><b>${digits(k)}　${type(k)}题</b><small>${r.flag?'没把握 · ':''}${st}</small>${next}</button>`
   }).join('')}</div>`,'paper');
  clock(start);
  if(pending.length)$('.ex-review').onclick=()=>review(pending[0]);
  else $('.ex-stop').onclick=finish;
  all('.ex-report').forEach(el=>el.onclick=()=>review(el.dataset.review))
 }
 function review(k){
  const r=responses.get(k),q=worked[k],wasDone=done(k),st=state(k);
  const list=q.parts.map((v,j)=>{
   const checks=window.SZ.coach.hinges[k+'.'+(j+1)]?.check||[v.check];
   const proof=coach.written(k,j+1);
   return `<section class="fg-part">
    ${q.parts.length>1?$m(fullPart(v)+'　'+v.ask,'fg-ask'):''}
    ${$m('结论　'+v.answer,'fg-final')}
    ${q.parts.length===1?explainShort(k,r.value):''}
    ${fold('看逐行推导',proof+$m(v.check,'fg-note'))}
    ${q.parts.length>1?`<div class="ex-criteria">${checks.map(t=>$m('· '+t)).join('')}</div>`:''}
    ${!q.options&&wasDone?`<div class="ex-judge" data-part="${j}">${[true,false].map(b=>`<button data-good="${b}" aria-pressed="${r.review[j]===b}">${b?'原来已写全':'还需重做'}</button>`).join('')}</div>`:''}
   </section>`
  }).join('');
  screen('对照自己的答卷',0,`${top()}<h2>第 ${digits(k)} 题　·　${st}</h2>
  ${fold('回看题目',prompt(k)+(q.options?q.options.map((t,j)=>$m(letters[j]+'　'+t)).join(''):''))}
  ${q.options?`<p>你选了 ${r.value||'空白'}</p>`:`<p class="fg-note">${wasDone?'只按订正前写出的内容判断。不同解法也可成立，需要理由充分、结论正确。':'未标记笔答完成，已列入重做。'}</p>`}
  ${list}${button('ex-save','回到核对页')}<small class="ex-msg" role="status"></small>`,'paper');
  clock(start);
  $('.ex-prev').onclick=summary;
  if(!q.options&&wasDone){
   if(!r.review.length)r.review=q.parts.map(()=>null);
   all('.ex-judge button').forEach(b=>b.onclick=()=>{
    const group=b.parentElement;
    group.querySelectorAll('button').forEach(d=>d.setAttribute('aria-pressed',String(d===b)));
    r.review[+group.dataset.part]=b.dataset.good==='true';$('.ex-msg').textContent=''
   })
  }
  $('.ex-save').onclick=()=>{
   if(state(k)==='待自查'){$('.ex-msg').textContent='逐问选择“原来已写全”或“还需重做”。';return}
   summary()
  }
 }
 function finish(){
  doneAt=Date.now();
  const redo=keys.filter(revisit);
  log.push({num:keys.length,answer:readStart-now,review:doneAt-readStart});
  screen('本次用时',0,`${topbar(exit,'按题号找')}<h1>${redo.length?'只重做这 '+redo.length+' 题':'这轮核对完了'}</h1>
   <div class="fg-stats"><h2>共用 ${when(doneAt-start)}</h2>
   ${log.map((e,j)=>`<p>第 ${j+1} 轮　${e.num} 题　·　作答 ${when(e.answer)}　·　核对 ${when(e.review)}</p>`).join('')}</div>
   <p class="fg-note">重做包含未完成、错选、漏选、推导不全和没把握的题。纸上部分由本人自查，不能据此推算分数。</p>
   ${redo.length?button('ex-retry','收起答案，重做 '+redo.length+' 题'):link('#learn/route/3','留到隔天，换题再测')}
   ${redo.length?'<h2>也可以只补一个关键步骤</h2><small>打开下方链接会结束本次计时。</small>':''}
   ${redo.map(k=>{const q=worked[k],r=responses.get(k),j=Math.max(0,r.review.indexOf(false));
    return link(q.options||q.parts.length===1?qHref(k):fix(k,j+1),'第 '+digits(k)+' 题　'+(q.parts.length===1?type(k):fullPart(q.parts[j])),'fg-item')
   }).join('')}`,'paper');
  if(redo.length)$('.ex-retry').onclick=()=>begin(redo)
 }
 welcome()
}
};
