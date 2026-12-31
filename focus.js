window.makeFocus=env=>{
'use strict';
const {main,$,all,h,math,icon,mark,tint,lessons,groups,worked,papers,head,fit,numbered,methodURL,topbar,root,qHref,listRef,fullPart,type,label,number,answerBox,coach}=env;
const {atlas,probes,fast}=window.SZ.focus;
const leaves=atlas.flatMap((g,i)=>g.items.map(t=>({...t,i})));
const byRef=new Map(leaves.flatMap(t=>t.refs.map(r=>[r,t])));
const pc=i=>tint[i]||'#70448d',arr=icon('arrow');
const $m=(s,c='')=>`<div class="fg-limit ${c}">${math(s)}</div>`;
const fold=(t,s,c='')=>`<details class="cp-more ${c}"><summary>${t}</summary>${s}</details>`;
const link=(href,text,cl='fg-go fg-block')=>`<a class="${cl}" href="${href}">${text} ${arr}</a>`;
const button=(c,t,cl='fg-go fg-block')=>`<button type="button" class="${cl} ${c}">${t}</button>`;
const fix=(k,n)=>'#learn/fix/'+k.replace(':','/')+'/'+n;
const leaf=i=>'#learn/leaf/'+i;
const topic=i=>'#learn/topic/'+(i+1);
const nice=(k,n)=>label(k)+(worked[k].parts.length>1?' '+fullPart(worked[k].parts[n-1]):'');
const titleOf=r=>{const [k,n]=r.split('.');return nice(k,+n)};
const target=r=>{const [k,n]=r.split('.');return probes[r]?fix(k,n):qHref(k,n)};
const panel=(i,body)=>`<section class="fg-panel cp-page mx-panel" style="--ink:${pc(i)}">${body}</section>`;
const when=(ms)=>[Math.floor(ms/60000),Math.floor(ms/1000)%60].map(t=>String(t).padStart(2,'0')).join(':');
let timer;
function cancel(){clearInterval(timer)}
function screen(title,i,body,tab=''){
 cancel();head(title,panel(i,body),false,tab)
}
function clock(from,limit=0){
 cancel();const paint=()=>{
  const node=$('.mx-time');if(!node)return;
  const d=Date.now()-from;
  node.textContent='用时 '+when(d)+(limit?' / '+when(limit):'');
  node.classList.toggle('cp-over',!!limit&&d>limit)
 };
 paint();timer=setInterval(paint,600)
}
const time='<span class="cp-clock mx-time" role="timer"></span>';
function read(dom){
 fit();
 if(dom&&dom.getBoundingClientRect().top>innerHeight*.52)dom.scrollIntoView({block:'start'})
}
const gicon=i=>i===6?icon('map'):mark(i);
function tree(i){
 const group=atlas[i];if(!group)return env.home();
 screen(group.name,i,`${topbar(root,'全科导图',i===6?'<a href="#learn/sprint">压轴题</a>':`<a href="#learn/test/${i+1}">测基础</a>`)}
 <div class="fg-chapter">${gicon(i)}<h1>${group.name} · 起手速查</h1></div>
 <div class="cm-redirect">${i===0?'下面四条只帮你起步。<a href="#learn/module/3/5">解三角形的 19 种考法 ›</a><a href="#learn/unit/3">三角函数与解三角形 · 5 个专题 70 种考法 ›</a>':`<a href="${i===6?'#learn':'#learn/unit/'+[3,5,7,4,2,6][i]}">${i===2?'计数与概率':i===6?'查看全科导图':'查看这一部分的考法'} ›</a>${i===2?'<a href="#learn/unit/8">统计与推断 ›</a>':''}`}</div>
 <h2 class="mx-sub">${group.start}</h2>${$m(group.why,'mx-intro')}
 <div class="mx-tree">${group.items.map((x,j)=>`<a class="mx-knot fg-limb" href="${leaf(x.id)}">
 <div class="mx-heading"><strong>${x.cue}</strong>${arr}<b>${x.act}</b></div>
 ${$m(x.eq,'mx-equation')}</a>`).join('')}</div>
 <small class="fg-fine">只选题目里出现的条件。点进去试一步，再做相关真题。</small>`)
}
function leafPage(k){
 const x=leaves[k-1];if(!x)return env.home();
 const i=x.i,me=atlas[i];
 const list=x.refs.map((r,z)=>{
  const [key,n]=r.split('.'),meta=window.SZ.coach.hinges[r];
  return `<a class="fg-item" href="${target(r)}"><div><small>${titleOf(r)}</small>${$m(meta?meta.route[0]:worked[key].title,'mx-reftext')}</div>${arr}</a>`
 }).join('');
 screen(x.act,i,`${topbar(topic(i),me.name,'<a href="#learn">全科导图</a>')}
 <small class="fg-kicker">看到　${x.cue}</small><h1>${x.act}</h1>
 ${$m(x.eq,'fg-rule')}${$m(x.move)}
 <div class="mx-one"><h2>先试一步</h2>${$m(x.sample.q)}<div class="fg-answer"></div>
 <div class="mx-reply" hidden></div></div>
 ${fold('最容易漏哪一点', $m(x.risk))}
 ${i===0?link('#learn/module/3/5','解三角形的 19 种考法','cp-ref'):''}
 <h2>试一道真题</h2>${list}
 ${link(future(x.id),'隔两天再练 · '+paperNo(x.id),'cp-ref')}
 ${x.lesson?link(methodURL(x.lesson-1),'需要从基础开始？','fg-minor fg-block'):''}`);
 const box=$('.fg-answer');
 const reset=()=>{
  $('.mx-reply').hidden=true;
  answerBox(x.sample,ok=>{
   const r=$('.mx-reply');
   r.hidden=false;
   r.innerHTML=`${ok?fold('看图核对思路',window.nodeGraphic(k)+$m(x.sample.steps[0])):window.nodeGraphic(k)+$m(x.sample.steps[0])}
   <aside>${$m(x.risk)}</aside>
   ${link(target(x.refs[0]),'用在 '+titleOf(x.refs[0]))}
   ${button('mx-again','再算一次','fg-minor fg-block')}`;
   $('.mx-again').onclick=reset;read(r)
  });
  box.querySelector('.fg-pass').textContent='看图解';box.querySelector('.fg-go').textContent='核对';
 };reset()
}
function explainShort(k,picks=''){
 const f=fast[k];if(!f)return '';
 const answer=worked[k].parts[0].answer.match(/^[A-D]+/)?.[0]||'';
 const rows=f.options.map((t,j)=>{
  const l='ABCD'[j],yes=answer.includes(l),chosen=picks.includes(l),bad=!!picks&&yes!==chosen;
  return `<div class="mx-optline ${bad?'mx-optmiss':''}">
  <div><b>${l}</b><small>${bad?(yes?'漏选':'错选'):yes?'正确':'排除'}</small></div>${$m(t)}</div>`
 });
 const bad=rows.filter(x=>x.includes('mx-optmiss')).join(''),rest=rows.filter(x=>!x.includes('mx-optmiss')).join('');
 return `<div class="mx-short"><h3>${bad?'先看错在哪里':'简便解法'}</h3>${bad}${$m(f.fast,'mx-fast')}
 ${rest?fold(bad?'再查其余选项':'逐项看理由',rest):''}
 <aside><b>自查　</b>${math(f.trap)}</aside></div>`
}
function quickLink(k,n){
 const r=k+'.'+n;
 if(probes[r])return `<a class="fg-minor fg-block mx-prompt" href="${fix(k,n)}">只试最关键的一步 ${arr}</a>`;
 return fast[k]?`<div class="mx-diagnose">${fold('看简便解法与易错点',explainShort(k))}</div>`:''
}
function reply(k,picks){
 const dst=$('.mx-diagnose');
 if(dst&&picks){dst.innerHTML=explainShort(k,picks);read(dst)}
}
function after(k,n){
 const x=byRef.get(k+'.'+n);
 return x?link(leaf(x.id),'回到导图 · '+x.act,'cp-ref'):''
}
function highlight(k,n,idx){
 const el=coach.written(k,n);
 const d=document.createElement('div');d.innerHTML=el;
 d.querySelectorAll('li')[idx-1].classList.add('mx-pin');
 return d.innerHTML
}
function probe(k,n){
 const r=k+'.'+n,info=probes[r],x=byRef.get(r);
 if(!info)return env.home();
 const q=worked[k],v=q.parts[n-1],i=x?.i??0,show=nice(k,n),start=Date.now();
 const back=x?leaf(x.id):qHref(k,n);
 const prev=q.parts.slice(0,n-1);
 const old=prev.length?fold('看前面的设问',prev.map(p=>$m(fullPart(p)+'　'+p.ask)).join('')):'';
 const fig=window.examSketch(k,n);
 const stem=`${$m(q.given)}${old}${$m(fullPart(v)+'　'+v.ask,'fg-ask')}${fig?fold('查看示意图',`<figure class="fg-sketch">${fig}</figure>`):''}`;
 const showStage=(t,content)=>{
  screen(t,i,`${topbar(back,x?'解题导图':'回原题',time)}<small class="fg-kicker">${show}</small><h1>${t}</h1>${content}`,k.startsWith('s')?'city':'paper');clock(start)
 };
 const order=[0,1,2];
 for(let z=2;z>=1;z--){const y=Math.floor(Math.random()*(z+1));[order[z],order[y]]=[order[y],order[z]]}
 showStage('关键一步怎么写？',`${stem}
 <div class="mx-challenge">${$m(info.ask,'cp-calc')}
 <div class="fg-opts">${order.map((j,z)=>`<button type="button" class="fg-opt" data-try="${j}" aria-pressed="false"><b>${'ABC'[z]}</b>${$m(info.picks[j])}</button>`).join('')}</div>
 ${button('mx-idk','还没思路','cp-pass')}</div><div class="mx-result" aria-live="polite"></div>
 <small class="fg-fine">练习题据原题改编。先在纸上试，再选一项。退出即清空。</small>`);
 const pick=choice=>{
  $('.mx-idk').hidden=true;
  all('[data-try]').forEach(a=>{
   const j=Number(a.dataset.try);
   a.disabled=true;a.classList.toggle('cp-right',!j);a.classList.toggle('cp-miss',j===choice&&j>0);
   a.setAttribute('aria-pressed',String(j===choice))
  });
  const out=$('.mx-result');
  const ok=choice===0;
  out.innerHTML=`${choice>0?`<aside><b>错在哪里　</b>${math(info.why[choice])}</aside>`:''}
  <div class="fg-hint"><b>${ok?'选对了':'选 '+'ABC'[order.indexOf(0)]}</b>${$m(info.why[0])}</div>
  ${fold('比较三个选项',order.map((j,z)=>$m('ABC'[z]+'　'+info.why[j])).join(''))}
  ${button('mx-write','收起答案，自己写 '+arr)}
  ${link(qHref(k,n),'看整问推导','cp-ref')}`;
  $('.mx-write').onclick=()=>rewrite(ok);
  read(out)
 };
 all('[data-try]').forEach(e=>e.onclick=()=>pick(+e.dataset.try));
 $('.mx-idk').onclick=()=>pick(-1);
 function rewrite(ok){
  showStage('你能自己写出来吗？',`${stem}
   <div class="fg-hint">${$m(info.pen)}</div>
   ${info.line>1?fold('需要前面的推导？',numbered(v.lines.slice(0,info.line-1)),'mx-prefix'):''}
   ${button('mx-open','写完了，对照关键行')}
   <div class="mx-key"></div>`);
  let helped=false;
  const pre=$('.mx-prefix');if(pre)pre.ontoggle=()=>{if(pre.open)helped=true};
  $('.mx-open').onclick=()=>{
   $('.mx-open').hidden=true;
   const out=$('.mx-key');
   out.innerHTML=`<h2>参考答卷 · 第 ${info.line} 行</h2>
    ${$m(v.lines[info.line-1],'mx-line')}${$m(info.why[0])}
    ${fold('放回完整答卷里看',highlight(k,n,info.line)+$m(v.answer,'fg-final'))}
    <aside>${$m(v.check)}</aside>
    <p class="fg-note">表达可以不同。对照后，选自己原来在纸上写出的情况。</p>
    <div class="fg-actions">${button('mx-missing','还缺一步','fg-minor')}${button('mx-got','能独立写出','fg-go')}</div>`;
   $('.mx-missing').onclick=()=>end(false,helped,ok);$('.mx-got').onclick=()=>end(true,helped,ok);read(out)
  }
 }
 function end(wrote,help,ok){
  const next=x?.refs.find(z=>z!==r&&probes[z]);
  const goal=next?target(next):x?.lesson?'#learn/retry/'+x.lesson:'#learn/solo/'+k.replace(':','/');
  const text=next?'换一道相关题':x?.lesson?'换个问法再试':'独立做完整题';
  screen('核对结果',i,`${topbar(back,'返回')}<h1>${!wrote?'回到没接上的那一步':help||!ok?'已经补写，再独立试一次':'下一次，换题检验'}</h1>
   <div class="fg-stats"><b>${show}</b><p>用时 ${when(Date.now()-start)}　·　${ok?'关键步首选正确':'看过提示后订正'}</p>
   <p>${!wrote?'纸上过程还要补写':help?'借助了前面的推导':'纸上步骤自查通过'}</p></div>
   ${wrote?link(goal,text):button('mx-tryagain','只重写这一处')}
   ${link(qHref(k,n),'回到原题，核对完整答卷','fg-minor fg-block')}
   ${after(k,n)}${n===q.parts.length?extraLink(k):''}<p class="fg-note">这里只检验一个关键步骤。证明和计算需要自己对照。</p>`);
  if(!wrote)$('.mx-tryagain').onclick=()=>rewrite(ok)
 }
}

function scan(batch=0){
 const sets=[[1,6,9,13,17,21],[11,2,19,22,5,15],[18,14,24,10,3,7],[4,8,12,16,20,23],[25,26,27,28]];
 if(!sets[batch])batch=0;
 const sequence=sets[batch].map(id=>leaves[id-1]),total=sequence.length;
 let limit=0,origin=0,index=0,miss=[],tries=0,second=0,opener=0,reviewed=0;
 const exit=topbar(root,'退出练习',time);
 const show=(title,i,body)=>{
  screen(title,i,exit+body);
  clock(origin,limit)
 };
 function intro(){
  screen('先找一处不会的',0,`${topbar(root,'全科导图')}<h1>只练没写对的</h1>
  <p>先试 ${total} 道小题，有把握又答对的跳过复习。只补弱项，最后独立写一问真题。</p>
  <div class="mx-batches">${sets.map((a,i)=>`<a href="#learn/scan/${i+1}" ${i===batch?'aria-current="page"':''}>${i===4?'新定义':'第 '+(i+1)+' 组'}</a>`).join('')}</div>
  <label class="fg-clock">平时学同一组用 <select aria-label="常规学习分钟数">${[30,50,60,90,120,0].map(d=>`<option value="${d}" ${d===50?'selected':''}>${d?d+' 分钟':'不设目标'}</option>`).join('')}</select></label>
  <p class="fg-note mx-budget"></p>${button('mx-begin','开始 '+arr)}
  <small class="fg-fine">计时含读题、看解法、订正和重做。超时可继续，离开即清空。</small>`);
  const update=()=>{
   limit=+$('.fg-clock select').value*6000;
   $('.mx-budget').textContent=limit?'练习目标按十分之一计算，共 '+(limit/60000)+' 分钟。':'按实际用时完成。'
  };
  update();$('.fg-clock select').onchange=update;
  $('.mx-begin').onclick=()=>{origin=Date.now();initial()}
 }
 function initial(){
  const x=sequence[index];
  show('先独立做',0,`<small class="fg-kicker">先独立做　${index+1} / ${total}</small>
   <div class="fg-track"><i style="width:${(index+1)/total*100}%"></i></div>
   ${$m(x.sample.q,'fg-task')}<div class="fg-answer"></div>
   <label class="mx-uncertain"><input type="checkbox">这道没把握，答对也要再练</label>
   <p class="fg-note">先在纸上算。分数可以填成 1/2。</p>`);
  answerBox(x.sample,ok=>{
   const unsure=$('.mx-uncertain input').checked;
   if(ok)tries++;
   if(!ok||unsure)miss.push({x,ok});
   if(++index<total)initial();else {opener=Date.now();if(miss.length)study();else finish()}
  })
 }
 function study(){
  const {x,ok}=miss[reviewed];
  show('只补这一处',x.i,`<small class="fg-kicker">${ok?'答对但没把握':'还没算对'}　·　补第 ${reviewed+1} / ${miss.length} 处</small>
  <h1>${x.act}</h1>${$m(x.sample.q)}
  ${window.nodeGraphic(x.id)}${$m(x.sample.steps[0],'mx-line')}
  ${fold('还没看懂？', $m(x.eq,'fg-rule')+$m(x.move)+$m(x.risk))}
  ${button('mx-change','收起解法，换题再试 '+arr)}`);
  $('.mx-change').onclick=()=>again(x)
 }
 function again(x){
  let q=x.lesson?lessons[x.lesson-1].pair[1]:null;
  const add={
   4:['三角形里 $A+B=5C$。求 $C$ 的度数。','30','$6C=180^\\circ$，所以 $C=30^\\circ$。'],
   8:['球经过 $(2,0,1)$ 和 $(2,0,-7)$。求球心的第三个坐标。','-3','设第三个坐标为 $z$。$(z-1)^2=(z+7)^2$，解得 $z=-3$。'],
   12:['四格表的两行分别为 $10,20$ 和 $20,10$。求 $\\chi^2$。','20/3','四个合计数都是 $30$。$\\chi^2=60(100-400)^2/30^4=20/3$。'],
   16:['若 $(n+2)(an+1)=3n^2+7n+2$ 对所有正整数 $n$ 成立，求 $a$。','3','比较二次项系数得 $a=3$，代回后一次项和常数项也符合。'],
   19:['图像关于 $(2,7)$ 中心对称，若 $f(3)=9$，求 $f(1)$。','5','$3+1=4$，故 $f(3)+f(1)=14$，于是 $f(1)=5$。'],
   24:['一条线段在直线 $y=2$ 上，长为 $5$。用它作底，三角形面积是 $10$，顶点在该直线下方。求顶点纵坐标。','-2','高 $h=2\\times10/5=4$。顶点在下方，纵坐标为 $2-4=-2$。'],
   25:['$f(t)=-t^2$。从 $-2$ 出发，有几个整数步长 $d$ 使 $f(-2+d)>f(-2)$？','3','较高的终点满足 $-2<-2+d<2$，故 $d=1,2,3$。'],
   26:['令 $D(x)=\\{d:f(x+d)>f(x)\\}$。若 $D(2)\\subseteq D(1)$ 且 $5\\in D(2)$，则 $f(1)$ 与 $f(6)$ 中较大者的自变量是多少？','6','由包含关系得 $5\\in D(1)$，所以 $f(1+5)>f(1)$。'],
   27:['公差非零的等差数列里，$a_1,a_5,a_9,a_m$ 依次成等差数列。求 $m$。','13','下标公差为 $4$，故 $m=9+4=13$。'],
   28:['等可能的 $12$ 种结果中，两组已知合格的结果分别有 $4$ 种、$5$ 种，恰有 $2$ 种重复。仅据此，合格概率至少是多少？','7/12','去掉重复的两种，至少有 $4+5-2=7$ 种，故下界为 $7/12$。']
  }[x.id];
  if(!q)q={q:add[0],a:add[1],steps:[add[2]]};
  show('换题再试',x.i,`<small class="fg-kicker">换题再试　${reviewed+1} / ${miss.length}</small>${$m(q.q,'fg-task')}
   <div class="fg-answer"></div><div class="mx-feedback"></div>`);
  answerBox(q,ok=>{
   miss[reviewed].ret=ok;if(ok)second++;
   const out=$('.mx-feedback');out.innerHTML=`${ok?fold('对照过程',numbered(q.steps)):numbered(q.steps)}
    ${button('mx-more',reviewed+1<miss.length?'只补下一处 '+arr:'完成核对，看结果')}`;
   $('.mx-more').onclick=()=>{if(++reviewed<miss.length)study();else finish()};read(out)
  })
 }
 function finish(){
  const end=Date.now(),left=miss.filter(v=>!v.ret),first=left[0]?.x||miss[0]?.x||sequence[0];
  const intro=left.length?'先补「'+first.cue+'」':miss.length?'换题算对了，试一问真题':'基础全对，直接试真题';
  screen('本组结果',0,`${topbar(root,'全科导图',time)}
   <h1>${intro}</h1>
   <div class="fg-stats"><h2>短测与订正 ${when(end-origin)}</h2>
   <p>初测答对 ${tries} / ${total}　·　${when(opener-origin)}</p>
   <p>${total-miss.length} 处跳过复习。${miss.length?'另用 '+when(end-opener)+' 订正，换题答对 '+second+' / '+miss.length+'。':''}</p></div>
   ${left.length?fold('卡住了，再看一次关键算式',$m(first.eq,'fg-rule')+$m(first.move)+$m(first.risk)):''}
   ${button('mx-finaltask','最后独立写一问 '+arr)}
   <p class="fg-note">计时继续。把方法用到真题上，合上提示仍能写出完整过程才算过关。</p>
   ${miss.length?fold('查看本组需复习的地方',miss.map(({x,ret})=>$m(x.cue+' · '+(ret?'换题已答对':'仍需练习'),'fg-note')).join('')):''}
   ${button('mx-earlyexit','今天只做短测','fg-minor fg-block')}`);
  clock(origin,limit);
  const extras=[...new Set([...first.refs,...sequence.flatMap(x=>x.refs)])];
  $('.mx-finaltask').onclick=()=>independent(first,extras,0,end);
  $('.mx-earlyexit').onclick=()=>wrap(first,end,null)
 }
 function independent(x,refs,idx,end){
  const ref=refs[idx], [k,z]=ref.split('.'),n=+z,q=worked[k],v=q.parts[n-1];
  const title=nice(k,n),a=byRef.get(ref)||x,fig=window.examSketch(k,n);
  const prior=q.parts.slice(0,n-1);
  const given=`${$m(q.given)}${q.options?q.options.map((t,j)=>$m('ABCD'[j]+'　'+t)).join(''):''}${prior.length?fold('查看前面的设问',prior.map(p=>$m(fullPart(p)+'　'+p.ask)).join('')):''}
  ${$m(fullPart(v)+'　'+v.ask,'fg-ask')}${fig?fold('查看示意图',`<figure class="fg-sketch">${fig}</figure>`):''}`;
  let helped=false;
  show(title,a.i,`<small class="fg-kicker">最后一步　·　${title}</small>
   <h1>在纸上独立写完</h1>${given}${q.parts.length===1?'<small>这道选填题也请写出理由，再核对步骤。</small>':''}
   ${prior.length?fold('需要前问结果？',prior.map(p=>$m(fullPart(p)+'　'+p.answer)).join('')+'<p class="fg-note">只沿用本问条件下仍成立的结论。</p>','mx-peek'):''}
   ${button('mx-checkwork','写完了，核对答卷')}
   ${button('mx-stuck','卡住了，只看第一步','fg-minor fg-block')}<div class="mx-first"></div>
   ${idx+1<refs.length?button('mx-seen','这题见过，换一问','cp-pass'):''}
   <small class="fg-fine">换题也继续计时。核对前打开推导提示或前问答案，将标为借助提示。</small>`);
  const peek=$('.mx-peek');
  if(peek)peek.ontoggle=()=>{if(peek.open)helped=true};
  if($('.mx-seen'))$('.mx-seen').onclick=()=>independent(x,refs,idx+1,end);
  $('.mx-stuck').onclick=()=>{
   helped=true;$('.mx-stuck').hidden=true;
   $('.mx-first').innerHTML=`<div class="fg-hint">${$m(v.signal)}<b>第一行</b>${$m(v.first)}</div>${button('mx-seeproof','还不会，展开推导','fg-minor fg-block')}`;
   $('.mx-seeproof').onclick=()=>check(false);read($('.mx-first'))
  };
  $('.mx-checkwork').onclick=()=>check(true);
  function check(wrote){
   const done=Date.now(),assisted=helped||!!peek?.open;
   show(title,a.i,`<small class="fg-kicker">${title}</small>
   <h1>从第一处不同的地方核对</h1>
   ${fold('回看题目',given)}
   ${coach.roadmap(k,n)}${coach.written(k,n)}
   ${$m(v.answer,'fg-final')}<aside>${$m(v.check)}</aside>
   ${window.SZ.coach.hinges[ref]?`<div class="ex-criteria">${window.SZ.coach.hinges[ref].check.map(t=>$m('· '+t)).join('')}</div>`:''}<p class="fg-note">对照原来写出的内容。不同解法也要有充分理由，不能只对上数字。</p>
   ${button('mx-verified',wrote?'原来已写全':'收起来，独立重写')}
   ${wrote?button('mx-rewrite','还差几步，收起来重写','fg-minor fg-block'):''}`);
   const result={ref,title,assisted,done,redone:false,wrote,correct:false};
   const redo=()=>{
    show(title,a.i,`<h1>从没写出的那一行接下去</h1>${given}
    ${button('mx-redone','补写完了，再核对')}
    ${button('mx-remain','还不会，先结束','fg-minor fg-block')}`);
    $('.mx-remain').onclick=()=>wrap(a,end,result);
    $('.mx-redone').onclick=()=>{
     result.redone=true;
     show(title,a.i,`<h1>最后核对一次</h1>${coach.written(k,n)}${$m(v.answer,'fg-final')}<aside>${$m(v.check)}</aside>
      ${button('mx-secondok','重写后已补全') }${button('mx-secondmiss','仍然有遗漏','fg-minor fg-block')}`);
     $('.mx-secondok').onclick=()=>wrap(a,end,{...result,correct:true});
     $('.mx-secondmiss').onclick=()=>wrap(a,end,result)
    }
   };
   $('.mx-verified').onclick=()=>wrote?wrap(a,end,{...result,correct:true}):redo();
   if(wrote)$('.mx-rewrite').onclick=redo
  }
 }
 function wrap(x,end,result){
  const stopped=Date.now(),duration=stopped-origin;
  const independent=result&&result.correct&&!result.assisted&&!result.redone&&result.wrote;
  const status=!result?'完成短测':!result.correct?'还需补写':result.redone?'重写后自查通过':result.assisted?'借助提示完成':'独立书写，自查通过';
  const budget=limit?`<p class="fg-note">参照平时 ${limit/6000} 分钟，尝试目标 ${when(limit)}。${!independent?'本次未独立写全真题，暂不比较快慢。':duration>limit?'比目标多用 '+when(duration-limit)+'。':'用时在目标内，隔天再用新题检验。'}</p>`:'';
  const follow=future(x.id);
  const followText='隔两天复测 · '+paperNo(x.id);
  screen('这组练完了',x.i,`${topbar(root,'全科导图')}<h1>${status}</h1>
   <div class="fg-stats"><h2>共用 ${when(duration)}</h2>${budget}
   <p>初测 ${tries} / ${total} 题答对，跳过 ${total-miss.length} 处复习。</p>
   ${miss.length?`<p>订正后换题答对 ${second} / ${miss.length} 题。</p>`:''}
   <p>短测和订正　${when(end-origin)}</p>
   ${result?`<p>读题和作答　${when(result.done-end)}</p><p>核对和补写　${when(stopped-result.done)}</p><small>${result.title}　·　${status}</small>`:'<small>本次未验证真题书写。</small>'}</div>
   ${!result?link(target(x.refs[0]),'需要时再练真题'):!independent?link(target(result.ref),'下次先练这一步'):''}
   ${result?`<p class="fg-note">下次在首页点“隔天复测”，按编号找。现在先别看题。</p>${link(follow,followText,independent?'fg-go fg-block':'fg-minor fg-block')}`:''}
   ${batch<4?link('#learn/scan/'+(batch+2),'换下一组','cp-ref'):''}
   <p class="fg-note">按本次作答和自查汇总。离开后清空。复测或另开练习需另计时间。</p>`)
 }

 intro()
}
const hardKeys=Object.keys(window.SZ.focus.hard);
const challengeLink=i=>'#learn/challenge/'+(i+1);
function extraLink(key){
 const j=hardKeys.indexOf(key);
 return j<0?'':link(challengeLink(j),'换个问法再做 · 原创压轴题','fg-minor fg-block')
}
function challenge(i){
 const k=hardKeys[i],q=window.SZ.focus.hard[k];
 if(!q){
  screen('压轴题换题检验',0,`${topbar(root,'全科导图','<a href="#learn/sprint">先看真题</a>')}
   <h1>换个问法，还会写吗？</h1><p>七道原创题，每道三问。先合上讲义独立写，核对时再找它和真题共用了哪一步。</p>
   <div class="cp-deck">${hardKeys.map((key,j)=>`<a href="${challengeLink(j)}">第 0${j+1} 题</a>`).join('')}</div>
   ${fold('按对应的高考题找',hardKeys.map((key,j)=>link(challengeLink(j),label(key),'fg-item')).join(''))}
   <small class="fg-fine">打开题目开始计时。不按官方标准估分，不保存作答。</small>`);
  return
 }
 const started=Date.now(),parts=q.parts,bar=()=>topbar('#learn/challenge','原创题',time);
 const fig=window.hardSketch(k);
 const ask=(p,j)=>$m('（'+(j+1)+'）'+p.ask,'fg-ask');
 const stem=$m(q.given)+parts.map(ask).join('')+(fig?fold('查看示意图',fig):'');
 const title='第 0'+(i+1)+' 题 · 原创';
 let pos=0,needs=[],ended;
 const round=(text,body)=>{
  screen(title,i%6,bar()+'<h1>'+text+'</h1>'+body);
  clock(started)
 };
 round(title,`${stem}${button('mx-ch-done','写完了，逐问核对')}
  <small class="fg-fine">先在纸上答题。用时包含审题、独立作答、核对和补写。</small>`);
 $('.mx-ch-done').onclick=()=>{ended=Date.now();judge()};
 function judge(){
  const v=parts[pos];
  round('检查第 '+(pos+1)+' 问',`${ask(v,pos)}
   ${fold('回看完整题目',stem)}
   ${$m(v.why,'fg-hint')}<h2>参考答卷</h2>${numbered(v.lines)}
   ${$m(v.answer,'fg-final')}
   <div class="ex-criteria">${v.check.map(t=>$m('· '+t)).join('')}</div>
   <p class="fg-note">只按自己最初写出的步骤判断。不同写法也要给出充分理由。</p>
   <div class="fg-actions">${button('mx-ch-miss','还缺步骤','fg-minor')}${button('mx-ch-ok','原来已写全','fg-go')}</div>`);
  const pick=ok=>{if(!ok)needs.push(pos);if(++pos<parts.length)judge();else if(needs.length)repair();else finish()};
  $('.mx-ch-miss').onclick=()=>pick(false);$('.mx-ch-ok').onclick=()=>pick(true)
 }
 function repair(){
  round('只补没写出的部分',`<p>重新写第 ${needs.map(j=>j+1).join('、')} 问。写完再打开推导核对。</p>
  ${stem}${needs.map(j=>fold('第 '+(j+1)+' 问的推导',numbered(parts[j].lines))).join('')}
  ${button('mx-ch-end','结束练习')}`);
  $('.mx-ch-end').onclick=finish
 }
 function finish(){
  const end=Date.now();
  screen('压轴题自查',i%6,`${topbar('#learn/challenge','原创题')}<h1>${q.title}</h1>
   <div class="fg-stats"><h2>总用时 ${when(end-started)}</h2>
   <p>独立作答 ${when(ended-started)}　·　核对与补写 ${when(end-ended)}</p>
   <p>首次自查写全 ${parts.length-needs.length} / ${parts.length} 问</p></div>
   <h2>两道题共用哪一步？</h2>${$m(q.transfer)}
   ${link(qHref(k),'对照 '+label(k))}
   ${link('#learn/challenge','换一道原创题','fg-minor fg-block')}
   <p class="fg-note">以上是纸上自查。一道题练对了，还要在陌生卷里再验证。</p>`)
 }
}
const paperNo=i=>'卷面 '+String(i).padStart(2,'0');
const future=i=>'#learn/revisit/'+i;
function revisit(id){
 const x=leaves[id-1],v=window.SZ.focus.revisit[id];
 const rnd=j=>{const rest=leaves.filter(t=>t.id!==j);return future(rest[Math.floor(Math.random()*rest.length)].id)};
 if(!x||!v){
  screen('隔天复测',0,`${topbar(root,'全科导图')}<h1>隔天复测</h1>
  <p>按上次提示的编号选题。没有编号就抽一题。不看笔记，先在纸上写出理由和结论。</p>
  ${link(rnd(0),'随机抽一道')}
  <div class="fg-tabs mx-tabs"><a aria-current="page" href="#learn/revisit">卷面题</a><a href="#learn/later">基础题</a></div>
  <div class="cp-deck mx-deck">${leaves.map(t=>`<a href="${future(t.id)}">${paperNo(t.id)}</a>`).join('')}</div>
  <small class="fg-fine">题目均为原创。页面不保存上次作答，打开题目开始计时。</small>`);
  return
 }
 const start=Date.now(),label=paperNo(id),back='#learn/revisit';
 let written=0,marked=0,missed=[],before=0;
 const stage=(t,body)=>{screen(label,0,topbar(back,'隔天复测',time)+`<small class="fg-kicker">${label}　·　原创</small><h1>${t}</h1>`+body);clock(start)};
 const plain=window.rvPicture(id,false),illustration=window.rvPicture(id);
 const stem=$m(v.q,'fg-task')+(plain?fold('展开题图',plain+'<small class="fg-fine">位置仅作示意，长度和角度按题设判断。</small>'):'');
 stage('独立写一问',`${stem}
  ${button('mx-wrote','写完了，看参考答卷')}
  ${button('mx-noidea','写不下去，看图解和答卷','fg-minor fg-block')}
  ${link(rnd(id),'这题见过，换一道','cp-pass')}
  <small class="fg-fine">题目没有给出方法。请写出完整推导，核对前不要翻看导图。换题会重新计时。</small>`);
 $('.mx-wrote').onclick=()=>check(true);
 $('.mx-noidea').onclick=()=>check(false);
 function check(wrote){
  written=Date.now();
  stage('检查第一次写的内容',`${fold('回看题目',stem)}
  <div class="fg-hint"><b>为什么这样想</b>${$m(v.why)}</div>
  ${illustration}<h2>参考答卷</h2>${numbered(v.lines)}${$m(v.answer,'fg-final')}
  <aside>${math(v.mistake)}</aside>
  ${wrote?`<h2>逐条核对</h2><p class="fg-note">只勾选看答案前自己写全的地方。其他解法也可以，须有同等充分的理由。</p>
  <div class="ex-criteria">${v.check.map((t,j)=>`<label class="mx-uncertain"><input type="checkbox" data-rcheck="${j}">${$m(t)}</label>`).join('')}</div>`:''}
  ${button('mx-mark',wrote?'核对完了':'合上答案，重新写')}`);
  $('.mx-mark').onclick=()=>{
   missed=v.check.filter((t,j)=>!wrote||!$('[data-rcheck="'+j+'"]').checked);
   before=v.check.length-missed.length;marked=Date.now();
   if(missed.length)rewrite();else finish(false)
  }
 }
 function rewrite(){
  stage('只补第一次没写全的部分',`${stem}
  <p class="fg-note">先不看参考答卷，从自己卡住的地方接着写。还有 ${missed.length} 处要核对。</p>
  ${button('mx-recheck','补写完了，再核对')}
  ${button('mx-unfinished','仍然不会，先结束','fg-minor fg-block')}`);
  $('.mx-unfinished').onclick=()=>finish(false);
  $('.mx-recheck').onclick=()=>{
   stage('核对补写的地方',`<div class="ex-criteria">${missed.map(t=>$m('· '+t)).join('')}</div>
    ${numbered(v.lines)}${$m(v.answer,'fg-final')}
    ${button('mx-did','现在补全了')}
    ${button('mx-didnt','仍有遗漏','fg-minor fg-block')}`);
   $('.mx-did').onclick=()=>finish(true);
   $('.mx-didnt').onclick=()=>finish(false)
  }
 }
 function finish(repaired){
  const at=Date.now(),ok=!missed.length;
  screen(label,x.i,`${topbar(back,'隔天复测')}
   <h1>${ok?'独立写全了':repaired?'重写后补全了':'先补关键一步'}</h1>
   <div class="fg-stats"><h2>${label}　·　共用 ${when(at-start)}</h2>
    <p>独立作答 ${when(written-start)}　·　核对 ${when(marked-written)}</p>
    ${!ok?`<p>补写与复核 ${when(at-marked)}</p>`:''}
    <p>首次自查写全 ${before} / ${v.check.length} 处</p></div>
   <h2>${x.cue}　→　${x.act}</h2>${$m(v.why)}
   ${ok?link(target(x.refs.at(-1)),'在真题里找这一步'):link(leaf(id),'回导图补这一处')}
   ${link(rnd(id),'再抽一道','fg-minor fg-block')}
   <small class="fg-fine">只反映本题的纸上自查。若此前有讲解、短测或订正，比较总用时还需把这些时间加上。</small>`)
 }
}

const room=window.makeExamroom({...env,screen,clock,time,when,button,link,fold,$m,read,explainShort,fix,after});
const routes=['revisit','challenge','leaf','fix','scan','room'];
function render(path,a,b,c){
 if(path==='revisit')return revisit(+a);
 if(path==='challenge')return challenge(Number(a)-1);
 if(path==='leaf')return leafPage(+a);
 if(path==='fix')return probe(a+':'+b,Number(c)||1);
 if(path==='room')return room(a,b);
 if(path==='scan')return scan((+a||1)-1);
}
return {routes,render,cancel,tree,after,quickLink,reply,extraLink};
};
