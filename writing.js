/* Method choices are per example. All response and marking controls live in this page only. */
window.makeWriting=env=>{
'use strict';
const {main,$,all,math,h,worked,papers,head,fit,numbered,icon,topbar,coach,qHref,label}=env;
const {choices,trig,proofs,points,grades}=window.SZ.writing;
const {hinges}=window.SZ.coach, {probes}=window.SZ.focus;
const conditions=c=>window.SZ.writing.turns[c.id]||[];
function example(t){
 if(t.bj)return `<a class="wr-link" href="beijing.html?v=16#${t.bj}" target="_blank" rel="noopener">看北京卷答法 · 20${t.bj.slice(0,2)} 年${t.bj.split('/')[0].endsWith('s')?'春季':t.bj.split('/')[0].endsWith('w')?'文科':''}第 ${t.bj.split('/')[1].replace(/\.(\d+)/,'（$1）')} 题 ↗</a>`;
 if(!t.ref)return '';
 const [name,code,stamp]=t.ref;
 if(code)return link('#learn/exam/'+code,'试这道题 · '+h(name),'wr-link');
 return `<a class="wr-link" href="evidence.html?x=15#${encodeURIComponent(stamp)}" target="_blank" rel="noopener">看迁移题答卷 · ${h(name)} ↗</a>`
}
function more(c){
 const extra=conditions(c);
 return extra.map((x,i)=>`<details class="wr-tail cm-more" data-turn="${i+1}"><summary>${h(x.condition)}</summary><h2>${h(x.name)}</h2>${numbered(x.steps)}${example(x)}</details>`).join('')
}
function map(c,url){
 const list=methods(c);
 return `<div class="wr-smallmap">
  <b>${c.num?String(c.num).padStart(2,'0')+' · ':''}${h(c.name)}</b>
  ${c.worked?fmt(c.worked.action,'wr-action'):''}
  <div class="wr-tree">${list.map((m,j)=>`<a href="${url}/method${j+1}"><div class="fg-limit">${math(end(m.when))}</div>
   <strong>${j?'备选':'首选'}　${math(m.name)} ${icon('arrow')}</strong></a>`).join('')}
  ${conditions(c).map((x,i)=>`<a href="${url}/turn${i+1}">${fmt(x.condition)}<strong>${h(x.name)} ${icon('arrow')}</strong></a>`).join('')}</div>
 </div>`
}
function triangle(alt){
 // C=(0,0), B=(1+√3,0), A=(√3,√3). Keep all side/angle labels fixed when changing methods.
 const title=alt?'过 A 作高，分成两个直角三角形':'三角形中两底角与三边的对应关系';
 return `<figure class="wr-triangle"><svg viewBox="0 0 340 222" aria-label="${title}" role="img">
 <g stroke-width="2" stroke-linejoin="round">
 <path d="M34 178 186.42 25.58 274.42 178Z" fill="#edf4ff" stroke="#1f4e86"/>
 ${alt?'<path d="M186.42 25.58V178H274.42Z" stroke="#126e67" fill="#d4eee8"/><path d="M186.42 25.58V178" stroke="#b14829" stroke-dasharray="5 4"/><path d="M186.42 165h13v13" stroke="#b14829" fill="none"/>':'<path d="M34 178H274.42M34 178 186.42 25.58" stroke="#0c796e" stroke-width="3"/>'}
 <path d="M64 178 A30 30 0 0 0 55.21 156.79M244.42 178A30 30 0 0 1 259.42 152.02" fill="none" stroke="#174d91"/></g>
 <g fill="#203d60" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="19"><text x="17" y="184">C</text><text x="292" y="184">B</text><text x="185" y="19">A</text>
 <text x="247" y="100">c</text>${alt?'<text x="186" y="201" fill="#a03f22">D</text><text x="169" y="116" fill="#a03f22">h</text>':'<text x="96" y="94" fill="#006b64">b</text><text x="154" y="201" fill="#006b64">a</text>'}
 <g font-style="normal" font-size="16"><text x="91" y="164">45°</text><text x="228" y="161">60°</text></g></g></svg>
 <figcaption class="fg-limit">${math(alt?'$AD=h$，$CD=h$，$BC=BD+h$。':'用绿色的两边和夹角 $C$ 写面积，再把两边都换成 $c$。')}</figcaption></figure>`
}

const joined=s=>math(s).replace(/<\/span>([。，、！？])/g,'</span>\u2060$1');
const fmt=(s,css='')=>`<div class="fg-limit ${css}">${joined(s)}</div>`;
const fold=(name,body,css='')=>`<details class="cp-more ${css}"><summary>${name}</summary>${body}</details>`;
const keyPath=k=>k.replace(':','/');
const path=k=>'#learn/solo/'+keyPath(k)+'/write';
const link=(url,name,css='cp-ref')=>`<a class="${css}" href="${h(url)}">${name} ${icon('arrow')}</a>`;
const start=(k,n)=>proofs[k+'.'+n]?.start;
function max(key){
 const [id,no]=key.split(':'),portion=points[id]?.[0];
 return portion?.[+no-(portion.length===6?17:15)];
}
const maxLabel=key=>max(key)?`<small class="wr-value">整题 ${max(key)} 分</small>`:'';
const end=s=>s.match(/[。？！]$/)?s:s+'。';
function methods(c){
 const t=trig[c.id],o=c.old;
 if(t)return [{name:t.main,when:t.use,lines:c.worked.lines,guard:c.worked.trap,checks:t.checks},...t.others.map(a=>({name:a.alt,when:a.when,lines:a.lines,guard:a.guard,checks:[]}))];
 return o.methods.map((a,j)=>({name:a.title,when:choices[c.id][j],lines:a.steps,guard:a.pitfall,checks:[o.check].filter(Boolean)}))
}
function first(c){
 const o=c.old,t=trig[c.id],v=c.worked;
 const line=t?t.start:o.methods[0].steps[0];
 const another=(!t&&o.methods[0].steps.length>2&&!/[=＝＜＞≤≥<>∈≠≈∥⊥]/.test(line)&&line.length<18)?o.methods[0].steps[1]:'';
 return fmt(t?v.idea:o.cue)+fmt(line+another,'cm-key')
}
function toggle(list,i,inside=""){
 return `<div class="wr-switch">
  <div class="wr-buttons" role="group" aria-label="切换答卷写法">${list.map((m,j)=>`<button type="button" aria-pressed="${i===j}" data-pick="${j}"><span>${j?(list.length>2?'备选 '+j:'备选'):'首选'}</span>${math(m.name)}</button>`).join('')}</div>
  <div class="wr-why fg-limit"><b>${i?'什么时候换':'为什么先用'}</b>${math(end(list[i].when))}</div>${inside}
  </div>`;
}
function memo(lines){
 return lines.length?`<div class="wr-note"><b>在纸上找一找</b>${lines.map(s=>fmt('· '+end(s))).join('')}</div>`:''
}
function card(c){
 const list=methods(c),v=c.worked;
 return `<div class="wr-card">${toggle(list,0)}
  ${list.map((m,i)=>`<template><b>${i?'什么时候换':'为什么先用'}</b>${math(end(m.when))}</template>`).join('')}
  ${list.map((m,i)=>`<div class="wr-body" ${i?'hidden':''}>
   ${numbered(m.lines)}${fmt(v?v.answer:c.old.a,'fg-final')}
   <aside class="fg-limit"><b>容易漏</b>${math(m.guard)}</aside>
   ${memo(m.checks)}
  </div>`).join('')}
 </div>`
}
function checks(k,n,index,mode){
 const code=k+'.'+n,p=worked[k].parts[n-1],alt=proofs[code];
 const selected=index?alt.checks:(hinges[code]?.check||[probes[code].pen,p.check]);
 if(mode==='room')return memo(selected);
 if(mode==='solo')return coach.checks([...selected,'写出了必要的推理和计算，结论与本问要求一致。']);
 return coach.checks(selected)
}
const gradingNotes={
 's241:15':'原标准在首问先求具体数值，第二问用连乘。本站首问先作一般证明。',
 's241:16':'原标准把边长设为 3，再用勾股定理的逆定理。建系尺度和次序可与本站不同。',
 's241:17':'原标准列举最长连续段。第 8 页期望式有一处笔误，按第 7 页分布表用 $P(X=2)=4/9$。',
 's241:18':'按原标准先判导数，再研究临界值。其他证明路径请老师另批。',
 's241:19':'第⑵问按原法一，先找对称点再联立直线和曲线。本站的单位向量法另评。',
 's242:15':'第⑵问按原法一建系求法向量。几何截面法的给分位置不同。',
 's242:16':'原标准第⑵问用二阶导数。本站用分段比较或拆成非负项，不能套用下面的中间分。',
 's242:17':'原标准用二项模型作估计。文字条件要先译成条件概率。',
 's242:18':'第⑵问按原法一，用弦中点分割面积。竖直底边法另评。',
 's242:19':'原标准按除以 4 的余数分类。对能继续除以 2 的情形，写上界更严谨。',
 's251:15':'第⑵问按原解法二列示。',
 's251:16':'第⑵问按原解法一建系，变换坐标轴时对应向量也要调整。',
 's251:17':'第⑵问按因式分解的思路列示。',
 's251:18':'按原解法二。第⑵问的 13 至 14 分合列，不能自行拆开。',
 's251:19':'原标准用分类讨论。最大项反证法等其他解法不能套用这些中间分。'
};
function rubric(k,n){
 const id=k+'.'+n,rows=grades[id];if(!rows)return '';
 const paperId=k.split(':')[0],base=points[paperId][1],p=worked[k].parts[n-1];
 const before=grades[k+'.'+(n-1)]?.at(-1)[0]||0,end=rows.at(-1)[0],pages=[...new Set(rows.map(a=>a[2]))];
 return fold('深圳调研原评分 · '+env.fullPart(p)+' 共 '+(end-before)+' 分',`<p><b>从整题开头累计。</b>本问从 ${before} 分到 ${end} 分。各行不能相加。</p>
 ${fmt(gradingNotes[k],'wr-gradeNote')}
 <div class="wr-rubric">${rows.map(([count,txt,page])=>`<div><strong>累计 ${count} 分</strong>${fmt(txt)}</div>`).join('')}</div>
 <p class="fg-note">只列本卷评分示例的一个路径。写出最后一步不等于拿到此前所有分，换解法须看完整推理。</p>
 <div class="wr-original">${pages.map(num=>`<a target="_blank" rel="noopener" href="${h(base)}#page=${num}">评分原页 ${num} ↗</a>`).join('')}</div>`,'wr-standard')
}
function solution(key,n,mode,index=0){
 const id=key+'.'+n,detail=proofs[id];
 if(!detail)return '';
 const p=worked[key].parts[n-1];
 const options=[{name:detail.main,when:detail.use},{name:detail.alt,when:detail.when}];
 const body=index?numbered(detail.lines):coach.written(key,n);
 const tip=index?'':`<aside class="fg-limit"><b>注意</b>${math(detail.guard)}</aside>`;
 const intro=!index&&mode!=='exam'?coach.roadmap(key,n):'';
 const answer=mode==='room'?'':`<div class="fg-final fg-limit"><b>结论</b>${math(p.answer)}</div>`;
 return `<div class="wr-answer" data-key="${key}" data-n="${n}" data-mode="${mode}" data-picked="${index}">
  ${toggle(options,index,id==='n24:15.2'?triangle(index):'')}
  ${intro}${body}${answer}${tip}
  <div class="wr-after">
   ${rubric(key,n)}
   ${checks(key,n,index,mode)}
   ${mode!=='room'?fold('没写完，先保住哪一步？',fmt(index?detail.lines[0]:detail.start)+fmt('先写依据和能推出的等式，再继续往下算。只写方法名无法说明这一步成立。','wr-soft')):''}
   ${mode==='exam'?fold('再查条件与关键一步',(!index?coach.roadmap(key,n)+fmt(p.check):fmt(detail.when))+link('#learn/fix/'+keyPath(key)+'/'+n,'单练首选写法的关键一步')):''}
  </div>
 </div>`
}
main.addEventListener('click',e=>{
 const pick=e.target.closest('button[data-pick]');if(!pick)return;
 const w=pick.closest('.wr-answer,.wr-card');if(!w||pick.getAttribute('aria-pressed')==='true')return;
 const i=+pick.dataset.pick;
 if(w.matches('.wr-card')){
  w.querySelectorAll('[data-pick]').forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
  w.querySelectorAll('.wr-body').forEach((p,j)=>p.hidden=i!==j);
  const text=w.querySelector('.wr-why');
  text.innerHTML=w.querySelectorAll('template')[i].innerHTML;
 }else{
  // Keep marked checkpoints local to their own derivation. Only the visible one counts.
  const {key,n,mode,picked}=w.dataset;
  const marks=w._marks||{};
  marks[picked]=Array.from(w.querySelectorAll('.cp-checks input'),a=>a.checked);
  const path=w.querySelector('.wr-switch'),before=path.getBoundingClientRect().top;
  const template=document.createElement('template');template.innerHTML=solution(key,+n,mode,i);
  const updated=template.content.firstElementChild;w.replaceWith(updated);updated._marks=marks;
  const controls=updated.querySelectorAll('.cp-checks input');
  if(marks[i])controls.forEach((a,j)=>a.checked=!!marks[i][j]);
  if(controls.length&&marks[i])controls[0].dispatchEvent(new Event('change',{bubbles:true}));
  updated.querySelectorAll('[data-pick]')[i].focus({preventScroll:true});
  fit();if(before<0)updated.scrollIntoView({block:'start'});return;
 }
 fit()
});
function launch(cards,rows,prefer){
 const refs=rows(cards).filter(r=>r.full&&r.type==='解答');
 const r=refs.find(x=>x.key===prefer)||refs.find(x=>x.actual)||refs[0];
 if(!r)return '';
 return link(path(r.key),(r.actual?'真题盲练':'深圳模拟盲练')+' · '+label(r.key),'wr-link')
}

const ids=['n26','n25','n24','n23','n22','n21','s261','s252','s251','s242','s241'];
const paper=id=>papers.find(p=>p.id===id);
const name=id=>id[0]==='n'?'20'+id.slice(1)+' 年':label(id+':15').split(' · ')[0];
const keys=id=>Object.keys(worked).filter(k=>k.startsWith(id+':')&&worked[k].parts.length>1).sort((a,b)=>+a.split(':')[1]-b.split(':')[1]);
const tabs=(id,dest,all=true)=>`<div class="wr-years">${ids.filter(k=>all||points[k]).map(k=>`<a href="#learn/${dest}/${k}" ${k===id?'aria-current="page"':''}>${name(k)}</a>`).join('')}</div>`;
const pairs=[
 ['解三角形','n24:15','s252:15'],['立体几何','n24:17','s252:16'],['条件概率','n25:15','s242:17'],
 ['等差数列','n22:17','s241:15'],['解析几何','n24:16','n26:18'],['函数与导数','n23:19','s242:16']
];
function paired(key){
 const pair=pairs.find(a=>a.includes(key));if(!pair)return '';
 const target=pair[key===pair[2]?1:2];
 return `<div class="wr-next">${link(path(target),'同专题再练 · '+label(target))}<small>隔两天再做。见过答案时，另选一题。</small></div>`
}
function hub(id){
 if(!ids.includes(id))id='n24';
 const mock=id.startsWith('s');
 const qs=keys(id);
 head('大题盲练',`<section class="fg-panel wr-page">
  ${topbar('#learn','全科导图',link('#learn/marks/'+(points[id]?id:'n24'),'老师批分','wr-small'))}
  <h1>大题盲练</h1>
  <p>先在纸上独立写，再选一种解法核对。</p>
  <div class="wr-feature">
    <div><small>第一次用，先做这一道</small><b>2024 年第 15 题 · 共 2 问</b></div>
    ${link(path('n24:15'),'开始计时','fg-go')}
  </div>
  ${fold('按专题选两道题，隔天再测',`<p class="fg-note">先做左边，订正后隔两天再做右边。难度和分值有差异，只比较能否独立用出关键步骤。</p>
    ${pairs.map(([title,a,b])=>`<div class="wr-pair"><b>${title}</b><a href="${path(a)}">${label(a)}</a><a href="${path(b)}">${label(b)}</a></div>`).join('')}`)}
  <div class="wr-sourcejump">${link('#learn/full/s242/16','看一道深圳调研题怎样分步给分','wr-small')}</div>
  <details class="cp-more wr-bj"><summary>换一张卷，关键一步还会吗？</summary>
  <p class="fg-note">先做三道大题第一问，再对照北京卷。</p>
  <a class="wr-link" target="_blank" rel="noopener" href="beijing.html?v=16#practice">试做三道第一问 ↗</a>
  </details>
  <h2>按试卷选题</h2>${tabs(id,'write')}
  ${mock&&points[id]?'<p class="fg-note">本卷附逐步评分标准。写完后，在解法下展开“深圳调研原评分”。</p>':''}
  <div class="wr-list">${qs.map(k=>`<div><a class="wr-entry" href="${path(k)}"><b>第 ${k.split(':')[1]} 题</b><small>${worked[k].parts.length} 问${max(k)?'　'+max(k)+' 分':''}</small><span>盲练 ${icon('arrow')}</span></a><a class="wr-direct" href="${qHref(k)}">看解法</a></div>`).join('')}</div>
  <div class="fg-base">${link(mock?'#learn/city/'+id:'#learn/paper/'+id,'回到本卷','wr-small')}
   ${(mock?'':link('#learn/room/'+id+'/2','连做本卷大题','wr-small'))+(points[id]?link('#learn/marks/'+id,'录入老师批分','wr-small'):'')}</div>
  <small class="fg-fine">这里有六年真题 33 题和五套深圳模拟卷 25 题。阅卷时以老师批改为准，页面不保存用时和成绩。</small>
 </section>`,false,mock?'city':'paper')
}
const input=(name,total)=>`<label class="wr-grade"><span>${name}</span><input inputmode="decimal" type="text" placeholder="待批" autocomplete="off" maxlength="7" aria-label="${name}老师批分" data-points="${total}"><b>/ ${total}</b></label>`;
function teacher(key){
 const total=max(key);if(!total)return '';
 const id=key.split(':')[0];
 return `<section class="wr-score">
 <h2>老师实际批了多少分？</h2>
 <p class="fg-note">只填订正前的整题批分。没批就留空。自查不折分。</p>
 ${input('第 '+key.split(':')[1]+' 题',total)}
 <div class="wr-report" role="status">待老师批改</div>
 <small><a target="_blank" rel="noopener" href="${h(points[id][1])}" class="wr-source">题分参考 ↗</a>　${link('#learn/marks/'+id,'整卷核分','wr-source')}　离开即清空</small>
 </section>`
}
function sheet(id){
 if(!ids.includes(id)||!points[id])id='n24';
 const old=id<'n24',fields=[['单选',40],['多选',old?20:18],['填空',old?20:15]];
 const qs=keys(id);
 head('老师批分核对',`<section class="fg-panel wr-page">
 ${topbar('#learn/write/'+id,'大题盲练',`<a class="wr-source" href="${h(points[id][1])}" target="_blank" rel="noopener">题分参考 ↗</a>`)}
 <h1>老师批分核对</h1>
 <p>拿出老师批过的卷子，填第一次独立作答的分数。没批的留空，批了零分就填 0。</p>
 ${tabs(id,'marks',false)}
 <div class="wr-score wr-all">
 <h2>${name(id)} · 大题 ${old?70:77} 分</h2>
 ${qs.map(k=>input('第 '+k.split(':')[1]+' 题',max(k))).join('')}
 <details class="cp-more"><summary>还做了选择填空？加上各部分实得分</summary>
 ${fields.map(([name,full])=>input(name,full)).join('')}</details>
 <div class="wr-report" role="status">待老师批改</div>
 <div class="wr-follow"></div>
 <small class="fg-fine">只汇总已填的实得分。各题分值参考本年试卷与公开题解，不推算小问或中间步骤的得分。换年份、离开或刷新即清空。</small>
 </div></section>`,false,'paper')
}
main.addEventListener('input',event=>{
 const container=event.target.closest('.wr-score');if(!container)return;
 const fields=[...container.querySelectorAll('[data-points]')],msg=container.querySelector('.wr-report'),follow=container.querySelector('.wr-follow');
 if(follow)follow.innerHTML='';
 const data=fields.map((f,j)=>{
  const v=f.value.trim(),n=Number(v),bound=+f.dataset.points;
  const ok=!v||(/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(v)&&Number.isFinite(n)&&n<=bound);
  f.setAttribute('aria-invalid',String(!ok));
  return {v,n,j,bound,ok,name:f.previousElementSibling.textContent}
 });
 const invalid=data.find(x=>!x.ok);
 if(invalid){msg.textContent=invalid.name+' 请填 0 到 '+invalid.bound+' 之间的分数，最多两位小数。';return}
 const seen=data.filter(x=>x.v);
 if(!seen.length){msg.textContent='待老师批改';return}
 const show=n=>Number(n.toFixed(2)),sum=show(seen.reduce((s,x)=>s+x.n,0)),total=seen.reduce((s,x)=>s+x.bound,0);
 if(!follow){msg.textContent='老师批分 '+sum+' / '+total+'，差 '+show(total-sum)+' 分。';return}
 const count=fields.length-3,large=seen.filter(x=>x.j<count),full=seen.length===fields.length;
 const big=large.length===count?'大题 '+show(large.reduce((s,x)=>s+x.n,0))+' / '+large.reduce((s,x)=>s+x.bound,0)+' 分。':'大题已填 '+large.length+' / '+count+' 题。';
 msg.textContent=big+' '+(full?'整卷':'已批部分')+' '+sum+' / '+total+' 分。'+(full?'':'未填项不计入。');
 const lost=large.filter(x=>x.bound>x.n).sort((a,b)=>(b.bound-b.n)-(a.bound-a.n));
 const id=container.closest('.wr-page').querySelector('.wr-years [aria-current]').getAttribute('href').split('/').pop();
 if(lost.length)follow.innerHTML=link(path(keys(id)[lost[0].j]),'大题先重写'+lost[0].name+' · 差 '+show(lost[0].bound-lost[0].n)+' 分')
});
return {conditions,more,map,solution,card,first,methods,start,launch,hub,sheet,teacher,paired,maxLabel}
};
