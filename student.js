// One problem at a time. Only the address identifies the current exercise.
window.studentPractice=(()=>{
'use strict';
const {students:{small,order,big},compact:{cards,fresh},shortlists}=window.SZ;
const $=s=>document.querySelector(s), wrap=()=>$('#main');
const has=id=>Object.hasOwn(small,id);
const topics=order.map(([name,seq])=>[name,seq.split(' ')]);
const ids=topics.flatMap(([,list])=>list);
const param=new URLSearchParams(location.search);
const bank=param.get('model')==='real'?'real':'prep';
const firstHash=location.hash.slice(1).split('/');
const direct=(page,id='')=>page==='solve'&&has(id)||page==='reduce'&&(!id||id==='mini'||id==='fresh');
const library=param.get('view')==='teacher'||!!(firstHash[0]&&firstHash[0]!=='learn'&&!direct(...firstHash));
const symbol={
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 done:'M5 12l4 4 10-10', right:'M5 12h14m-6-6 6 6-6 6',close:'M6 6l12 12M6 18 18 6',
 back:'M20 12H4m6-6-6 6 6 6', down:'M6 9l6 6 6-6',
 book:'M12 6C8 4 4 4 2 5v14c3-1 6-1 10 1 4-2 7-2 10-1V5c-3-1-6-1-10 1v14',
 bulb:'M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zM10 20h4'
};
const icon=k=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbol[k]}"/></svg>`;
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/([₀-₉₊₋ₙₘₖ]+)/g,'<span class="subnum">$1</span>');
const frac=(a,b)=>`<span class="s-fraction"><span>${a}</span><span>${b}</span></span>`;
const homeId='N01';
const alt={
 N01:{q:'第 2 项是 11，第 6 项是 19。第 10 项是多少？',
  steps:[['第 2 项到第 6 项，数值增加了多少？','8','4','项数往后走了 4 步。数值要用 19 减去 11。','19 − 11 ＝ 8。往后走 4 步，数值增加 8。'],
   ['再往后走 4 步，第 10 项是多少？','27','23','每一步增加 2，走 4 步共增加 8。','19 ＋ 8 ＝ 27，第 10 项是 27。']]},
 F13:{q:'方程 x² − 8x ＋ 13 ＝ 0 的两个根相差多少？',
  steps:[['配方得 (x − 4)² ＝ 3。x − 4 可以取哪些值？','√3 和 −√3','只有 √3','负数的平方也是正的。把 −√3 平方试试看。','两个根是 4 ＋ √3 和 4 − √3。'],
   ['大根减去小根，结果是多少？','2√3','8','把减号分给小根的每一项。两个 4 会抵消。','(4 ＋ √3) − (4 − √3) ＝ 2√3。']]}
};
const figure=(id,phase,again)=>{
 const svg=(label,body,height=122)=>`<svg class="s-drawing" viewBox="0 0 420 ${height}" role="img" aria-label="${label}">${body}</svg>`;
 const words=(x,y,s,css='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="${css}">${s}</text>`;
 if(id==='N01'){
  const nums=again?[11,19,27]:[7,25,43],pos=again?[2,6,10]:[3,9,15];
  return svg('三个位置等距离，数值每次增加相同的量',`<path class="s-line" d="M55 60H365"/>
   ${[0,1].map(j=>`<path d="M${55+j*155} 40q77.5 -45 155 0" class="s-dash"/>${words(132.5+j*155,24,phase?'＋'+(nums[1]-nums[0]):'＋ ?', 's-diff')}`).join('')}
   ${pos.map((n,j)=>`<circle cx="${55+155*j}" cy="60" r="26" class="${j===2&&phase<2?'s-mystery':'s-node'}"/>${words(55+155*j,68,j===2&&phase<2?'?':nums[j],j===2&&phase<2?'s-question':'s-val')}${words(55+155*j,112,'第 '+n+' 项')}`).join('')}`);
 }
 if(id==='F13'){
  const l=again?'4 − √3':'小根',r=again?'4 ＋ √3':'大根';
  return svg('两根的差就是它们在数轴上相隔的距离',`<path class="s-line" d="M22 58H398l-8 -5m8 5-8 5"/>
   <path class="s-span" d="M90 57H330M90 42v-8h240v8"/>
   <circle cx="90" cy="58" r="7" class="s-node"/><circle cx="330" cy="58" r="7" class="s-node"/>
   ${words(210,23,phase===2?(again?'2√3':'2√10 / 3'):'相差多少？','s-diff')}
   ${words(90,92,phase&&again?l:'小根')}${words(330,92,phase&&again?r:'大根')}`,105);
 }
 if(id==='G01')return svg('把 AB 等分成三段，P 在从 A 数第二段的终点',`<path d="M60 24L360 144" class="s-line"/><path class="s-span" d="M60 24L260 104"/><path class="s-line" d="M156 75l8-22"/>
  <circle cx="60" cy="24" r="6" class="s-node"/><circle cx="260" cy="104" r="6" class="s-node"/><circle cx="360" cy="144" r="6" class="s-node"/>${words(55,54,'A(−1, 2)')}${words(274,89,phase===2?'P(3, 0)':'P','s-diff')}${words(368,125,'B(5, −1)')}`,166);
 if(id==='G13')return svg('两个等半径的圆，公共弦垂直平分圆心连线',`<g class="s-shape"><circle cx="168" cy="86" r="70"/><circle cx="252" cy="86" r="70"/></g><path class="s-dash" d="M168 86h84"/><path class="s-span" d="M210 30V142"/>${words(150,80,'O₁')}${words(270,80,'O₂')}`,172);
 if(id==='G03'||id==='G04')return svg('四面体 PABC 的示意图',`<path d="M110 143L110 25 300 105 220 179 110 143 300 105M110 25L220 179" class="s-shape"/>${words(108,18,'P')}${words(93,149,'A')}${words(218,199,'B')}${words(319,108,'C')}${id==='G03'?`<path class="s-span" d="M110 84L165 102"/>${words(92,91,'M')}${words(177,99,'N')}`:'<path d="M110 124l18 6v19" class="s-span"/>'}`,209);
 if(id==='T02')return svg('两条边长分别是 3 和 4，夹角为 120°',`<path d="M150 143L90 39.08 310 143Z" class="s-shape"/><path d="M182 143A32 32 0 0 0 134 115.29" class="s-span"/>${words(143,164,'A')}${words(78,33,'B')}${words(329,149,'C')}${words(102,98,'3')}${words(235,164,'4')}${words(189,123,'120°','s-diff')}`,178);
 if(id==='T03')return svg('两直角边为 6 和 8 的直角三角形及其内切圆',`<path class="s-shape" d="M122 18V150H298Z"/><circle class="s-shape" cx="166" cy="106" r="44"/><path d="M166 106v44" class="s-span"/>${words(103,91,'6')}${words(210,175,'8')}${words(178,135,'r','s-diff')}`,188);
 return '';
};
const learnLink=id=>'#learn/'+id;
function chooser(current){
 const dlg=$('#dialog');
 dlg.classList.add('s-menu');
 const sections=topics.map(([name,keys])=>[name,keys.map(id=>[id,small[id][0]])]);
 sections.push(['大题练习',big.map(([,name],j)=>['big/'+(j+1),name])]);
 dlg.innerHTML=`<div class="s-menubar"><h2>想练什么？</h2><button type="button" aria-label="关闭选题" data-do="close">${icon('close')}</button></div>
 <div class="s-groups">${sections.map(([title,items])=>`<details><summary>${title}${icon('down')}</summary>${items.map(([id,label])=>`<a href="${learnLink(id)}" ${current===id?'aria-current="page"':''}>${text(label)} ${icon('right')}</a>`).join('')}</details>`).join('')}</div>`;
 dlg.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{
  if(!d.open)return;
  dlg.querySelectorAll('details').forEach(v=>{if(v!==d)v.open=false});
  $('.s-groups').scrollTop=d.offsetTop-$('.s-groups').offsetTop;
 });
 dlg.showModal();
 $('.s-groups').scrollTop=0;
}
function shell(id,content,ref){
 document.body.dataset.mode='learn';
 document.body.classList.remove('hasCard','hasPaper');
 const teacher='?model='+bank+'&view=teacher'+ref;
 wrap().innerHTML=`<div class="s-bar"><a href="#learn" class="s-brand">${icon('book')}深圳高考数学</a><button type="button" id="chooseLesson">${icon('grid')}选题</button></div>
 <article id="lesson">${content}</article>
 <div class="s-foot"><a class="s-library" href="${teacher}">教师资料 ${icon('right')}</a></div>`;
 $('#chooseLesson').onclick=()=>chooser(id);
 window.scrollTo(0,0);
}
function focusAt(el){
 el.focus({preventScroll:true});
 const r=el.getBoundingClientRect();
 if(r.bottom>innerHeight-12||r.top<0)el.scrollIntoView({block:'nearest'});
}
function twoSteps(id,again){
 const [title,...raw]=small[id],variant=again?alt[id]:null;
 const steps=variant?variant.steps:raw;
 const subject=id==='N01'?'等差数列':id==='F13'?'一元二次方程':topics.find(t=>t[1].includes(id))[0];
 const q=variant?variant.q:id==='F13'?'3t² − 8t ＋ 2 ＝ 0。两个根相差多少？':
  id==='N01'?'第 3 项是 7，第 9 项是 25。第 15 项是多少？':cards[id][2];
 document.title=title+' · 深圳高考数学';
 const next=ids[(ids.indexOf(id)+1)%ids.length];
 const retry=!!alt[id]&&!variant;
 const nextLink=retry?learnLink(id)+'/again':learnLink(next);
 const diagram=figure(id,0,!!variant);
 shell(id,`<div class="s-info">${text(subject)}${variant?' · 再试一道':''}</div>
 <h1 class="s-stem">${alt[id]?text(q).replace('。','。<br>'):text(q)}</h1>${diagram?`<div class="s-illustration">${diagram}</div>`:''}
 <div id="s-steps"></div>`,'#solve/'+id);
 let helped=false;
 const root=$('#s-steps');
 const eq=`<div class="s-equations"><span>大根　${frac('8 ＋ √40','6')}</span><span>小根　${frac('8 − √40','6')}</span></div>`;
 const firstInfo=()=>`<div class="s-before">${icon(helped?'bulb':'done')}<div>${helped?'<b>先选 '+text(steps[0][1])+'</b><br>':''}${text(steps[0][4])}${id==='F13'&&!variant?eq:''}</div></div>`;
 function change(n){
  if(diagram)$('.s-illustration').innerHTML=figure(id,n,!!variant);
  if(n===2){
   let solution=text(cards[id][3]);
   if(id==='N01')solution=variant?'第 2 项到第 6 项、第 6 项到第 10 项都隔了 4 步。等差数列里，步数相同，增加的数就相同。19 − 11 ＝ 8，所以第 10 项是 19 ＋ 8 ＝ 27。':'从第 3 项到第 9 项，走了 6 步，增加 25 − 7 ＝ 18。再走 6 步就是第 15 项，所以第 15 项是 25 ＋ 18 ＝ 43。';
   if(id==='F13')solution=variant?'两边加 3 再配方，得 (x − 4)² ＝ 3。于是 x ＝ 4 ± √3。用大根减去小根，相同的 4 抵消，剩下 2√3。':`<p>先用求根公式。根号内是 (−8)² − 4 × 3 × 2 ＝ 40，分母是 2 × 3 ＝ 6。</p>${eq}<p>两根相减，分子里的 8 抵消，√40 加了两次。最后用 √40 ＝ 2√10 化简。</p>`;
   const final=id==='F13'&&!variant?`<div class="s-equations">两根相差 ${frac('2√40','6')} ＝ ${frac('2√10','3')}</div>`:'';
   root.innerHTML=`<div class="s-finish" tabindex="-1"><b>${icon('done')}${helped?'这题的解法':'答对了'}</b><div>${text(steps[1][4])}${final}</div></div>
   <details class="s-work" ${helped?'open':''}><summary>看完整过程 ${icon('down')}</summary><div>${solution}</div></details>
   <div class="s-row"><button type="button" class="s-link" id="retryStep">重做这题</button>
   <a class="s-go" href="${nextLink}">${retry?'换个数字再试试':'下一题'} ${icon('right')}</a></div>`;
   $('#retryStep').onclick=()=>twoSteps(id,again);
   focusAt($('.s-finish'));
   return;
  }
  const [prompt,right,wrong,hint]=steps[n];
  const list=Math.random()<0.5?[right,wrong]:[wrong,right];
  root.innerHTML=`${n?firstInfo():''}<div class="s-prompt" tabindex="-1"><div class="s-step">第${n?'二':'一'}步　选一个答案</div><h2>${text(prompt)}</h2></div>
  <div class="s-answers ${list.some(s=>s.length>10)?'s-long':''}">${list.map((s,i)=>`<button type="button" class="s-pick${list.some(s=>s.replace(/[^ -~]/g,"aa").length>9)?" s-wide":""}"><span>${i?'B':'A'}</span><strong>${text(s)}</strong></button>`).join('')}</div>
  <div class="s-tip" role="status"></div>
  <div class="s-tools"><button class="s-link" id="s-help">${icon('bulb')}不会？看提示</button></div>`;
  function showHint(){
   const tip=$('.s-tip');
   tip.textContent=hint;
   $('#s-help').innerHTML='这一步怎么做？';
   $('#s-help').onclick=()=>{helped=true;change(n+1)};
   if(tip.getBoundingClientRect().bottom>innerHeight-10)tip.scrollIntoView({block:'nearest'});
  }
  $('#s-help').onclick=showHint;
  root.querySelectorAll('.s-pick').forEach((btn,i)=>btn.onclick=()=>{
   if(list[i]===right)return change(n+1);
   btn.classList.add('s-wrong');btn.setAttribute('aria-invalid','true');showHint();
  });
  if(n)focusAt($('.s-prompt'));
 }
 change(0);
}


function longQuestion(i,j){
 const [key,title]=big[i],item=fresh[key];
 const [prompt,,hint,result]=item.parts[j];
 const url=(a,b)=>'#learn/big/'+(a+1)+'/'+(b+1);
 const more=j+1<item.parts.length;
 document.title=title+' · 深圳高考数学';
 shell('big/'+(i+1),`<div class="s-info">大题练习 · ${text(title)}</div>
 <div class="s-given">${text(item.stem)}</div>
 ${j?`<details class="s-work"><summary>回看前面的条件和结果 ${icon('down')}</summary>${item.parts.slice(0,j).map(([p,,,a])=>`<h3>${text(p)}</h3><div>${text(a)}</div>`).join('')}</details>`:''}
 <div id="s-steps"><div class="s-step">第 ${j+1} 问</div><h1 class="s-ask">${text(prompt)}</h1>
 <div id="s-big-help" aria-live="polite"></div>
 <div class="s-row">${j?`<a href="${url(i,j-1)}" class="s-link">上一问</a>`:'<span class="s-paper">先在纸上试一试</span>'}
 <button type="button" id="s-open" class="s-go">看第一步 ${icon('right')}</button></div></div>`,
 '#reduce/fresh/'+(shortlists.prep.balance.practice.list.indexOf(key)+1));
 const btn=$('#s-open'),out=$('#s-big-help');
 btn.onclick=()=>{
  out.innerHTML=`<div class="s-tip" tabindex="-1">${text(hint)}</div>`;
  btn.innerHTML='看完整解答 '+icon('right');
  focusAt(out.firstElementChild);
  btn.onclick=()=>{
   out.insertAdjacentHTML('beforeend',`<div class="s-result" tabindex="-1">${text(result)}</div>`);
   btn.outerHTML=`<a href="${more?url(i,j+1):url((i+1)%big.length,0)}" class="s-go">${more?'下一问':'下一题'} ${icon('right')}</a>`;
   focusAt(out.lastElementChild);
  };
 };
}
function route(page,id){
 $('#dialog').classList.remove('s-menu');
 if(page!=='learn'&&(library||page&&!direct(page,id)))return false;
 const [, ,k,part]=location.hash.slice(1).split('/');
 if(page==='learn'&&id==='big'||page==='reduce'&&id==='fresh'){
  let i=page==='learn'?Number(k)-1:big.findIndex(([key])=>key===shortlists.prep.balance.practice.list[Number(k)-1]);
  if(!Number.isInteger(i)||i<0||i>=big.length)i=0;
  const j=Number(part)-1;
  longQuestion(i,Number.isInteger(j)&&j>=0&&j<fresh[big[i][0]].parts.length?j:0);
 }else{
  let key=id;
  if(page==='reduce'&&id==='mini')key=has(k)?k:has(part)?part:'P06';
  twoSteps(has(key)?key:homeId,page==='learn'&&k==='again');
 }
 return true;
}
return {route,library};
})();
