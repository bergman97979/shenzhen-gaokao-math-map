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
 mind:'M2 10h6v5H2zM16 3h6v5h-6zM16 16h6v5h-6zM8 12.5h4V5.5h4M12 12v6.5h4',
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 done:'M5 12l4 4 10-10', right:'M5 12h14m-6-6 6 6-6 6',close:'M6 6l12 12M6 18 18 6',
 back:'M20 12H4m6-6-6 6 6 6', down:'M6 9l6 6 6-6',
 book:'M12 6C8 4 4 4 2 5v14c3-1 6-1 10 1 4-2 7-2 10-1V5c-3-1-6-1-10 1v14',
 bulb:'M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zM10 20h4'
};
const icon=k=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbol[k]}"/></svg>`;
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/\^(?:\(([a-zA-Z0-9＋−+./π -]+)\)|([−-]?(?:[0-9]+(?:\.[0-9]+)?|[a-zA-Z])))/g,(_,a,b)=>'<sup>'+(a||b)+'</sup>').replace(/([₀-₉₊₋ₙₘₖ]+)/g,'<span class="subnum">$1</span>');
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
 wrap().innerHTML=`<div class="s-bar"><a href="#learn" class="s-brand">${icon('book')}深圳高考数学</a><div class="sm-entry"><a href="#learn/mind">${icon('mind')}思维导图</a><button type="button" id="chooseLesson">${icon('grid')}选题</button></div></div>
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
   $('#retryStep').onclick=()=>wrap().classList.contains('sm-reading')?route('learn','mind'):twoSteps(id,again);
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

// Build the student diagrams from the historical papers, regardless of the active bank.
const mapRoot='#learn/mind';
const mapTabs={k:'按知识点',e:'按题型',m:'按解法'};
const tagColors=['#285fc7','#087e73','#9155ae','#ac5a1e','#395aa7','#167b8b','#8d4779','#386d41','#636782'];
let charts,paused,watchSize;
function makeCharts(format){
 const data=window.SZ;
 const named=new Map(data.cards.map(c=>[c.id,c]));
 const refs=new Map(),used=new Map();
 const store=(map,id,ref)=>{if(!map.has(id))map.set(id,[]);map.get(id).push(ref)};
 for(const paper of data.papers){
  if(paper.kind!=='高考真题')continue;
  for(const row of paper.items){
   const ref={paper,row,kind:format(paper,row)};
   for(const id of row.slice(2))store(refs,id,ref);
   for(const id of data.models.byRow[paper.id+':'+row[0]]?.[0]||[])store(used,id,ref);
  }
 }
 const all=Array.from(named.values()).filter(c=>refs.has(c.id));
 const node=(label,children,tone)=>({label,children,tone});
 const group=(cs,name,child)=>Array.from(new Set(cs.map(c=>c[name]))).map(k=>{
  const ls=cs.filter(c=>c[name]===k);
  return node(name==='g'?data.groups[k]:k,child(ls),ls[0].g);
 });
 const types=(cs,form)=>cs.map(c=>({label:c.name,tone:c.g,card:c,refs:refs.get(c.id).filter(x=>!form||x.kind===form)}));
 const keys=(cs,f)=>group(cs,'key',v=>types(v,f));
 const knowledge=group(all,'g',gs=>group(gs,'topic',cs=>keys(cs)));
 const byForm=['解答','单选','多选','填空'].map((f,i)=>{
  const filtered=all.filter(c=>refs.get(c.id).some(r=>r.kind===f));
  return node(f+'题',group(filtered,'g',cs=>keys(cs,f)),[1,0,2,3][i]);
 });
 const groups={
  F:[['求导与最值',1,4],['方程与不等式',5,10],['切线与代数运算',11,16],['条件与函数性质',17,20],['应用题与复数',21,24]],
  N:[['通项与递推',1,6],['求和与变化规律',7,10],['整数与分组',11,14]],
  T:[['解三角形',1,4],['化简与图像',5,10]],
  G:[['向量与空间位置',1,6],['立体图形的度量',7,10],['直线与圆',11,13],['圆锥曲线',14,18],['坐标与动点',19,21]],
  P:[['计数与概率',1,7],['期望与分布',8,10],['统计与推断',11,14]]
 };
 const byMethod=topics.map(([label,list],i)=>{
  const letter=list[0][0],tone=[3,1,2,4,6][i];
  const clusters=groups[letter].map(([name,min,max])=>node(name,list.filter(id=>used.has(id)&&+id.slice(1)>=min&&+id.slice(1)<=max)
   .map(id=>({label:small[id][0],pick:id,tone,refs:used.get(id)})),tone));
  return node(label,clusters.filter(c=>c.children.length),tone);
 });
 const tree={k:node('深圳高考数学',knowledge),e:node('高考题型',byForm),m:node('大题解法',byMethod)};
 const common=new Set(data.models.common);
 tree.b=node('常考大题',byMethod.map(subject=>node(subject.label,
  subject.children.flatMap(t=>t.children).filter(leaf=>common.has(leaf.pick)).sort((a,b)=>b.refs.length-a.refs.length),subject.tone)));
 const {course,extra,methods}=data.review;
 for(const family of methods)for(const key of family[0])families.set(key,family);
 const supplement=([name,q,cue,steps,a,pitfall],id,g)=>({id,name,g,q,cue,a,methods:[{steps,pitfall,title:'看完整步骤'}],added:true});
 const subjects=[...new Set(course.map(r=>r[0]))];
 tree.c=node('课标补充',subjects.map((unit,i)=>node(unit,course.filter(r=>r[0]===unit).map(([,level,label,goal,entries])=>{
  const item=node(label,entries.map(id=>{
   const card=named.get(id)||supplement(extra[id],id,i);
   return {label:card.name,tone:i,card,level,goal,refs:refs.get(id)||[]};
  }),i);
  item.goal=goal;item.level=level;
  return item;
 }),i)));
 const eras=[[2021,2026],[2016,2020],[2007,2015],[2000,2006]];
 tree.p=node('按卷找题',eras.map(([start,end],i)=>node(start+'—'+end,data.papers.filter(p=>p.kind==='高考真题'&&p.year>=start&&p.year<=end).map(paper=>{
  const parts=['解答','单选','多选','填空'].map((kind,tone)=>{
   const questions=paper.items.filter(r=>format(paper,r)===kind).map(row=>({
    label:'第 '+row[0]+' 题 · '+row[1],tone,original:{paper,row,kind}
   }));
   return node(kind+'题',questions,tone);
  });
  return node(paper.short,parts.filter(n=>n.children.length),i);
 }),i)));
 const linkAll=(item,kind,path)=>{
  const link=mapHref(kind,path);
  if(item.card&&!readingList.has(item.card.id))readingList.set(item.card.id,link);
  if(item.original)paperLinks.set(item.original.paper.id+':'+item.original.row[0],link);
  item.children?.forEach((c,i)=>linkAll(c,kind,[...path,i]));
 };
 for(const k of ['k','c','p'])linkAll(tree[k],k,[]);
 return tree;

}
const mapHref=(kind,trail=[])=>[mapRoot,kind,...trail].join('/');
function drawWires(){
 const tree=$('.sm-tree');
 if(!tree)return;
 const box=tree.getBoundingClientRect();
 const hub=$('.sm-hub').getBoundingClientRect();
 const narrow=matchMedia('(max-width:720px)').matches;
 const paths=[...tree.querySelectorAll('.sm-branch')].map(b=>{
  const r=b.getBoundingClientRect(),left=b.classList.contains('sm-left');
  const x=(left?r.right:r.left)-box.left,y=r.top-box.top+r.height/2;
  const a=(narrow?hub.left+hub.width/2:left?hub.left:hub.right)-box.left;
  const h=(narrow?hub.bottom:hub.top+hub.height/2)-box.top;
  const mid=(a+x)/2;
  const bend=narrow?`V ${y-12} Q ${a} ${y} ${x} ${y}`:`C ${mid} ${h} ${mid} ${y} ${x} ${y}`;
  return `<path d="M ${a} ${h} ${bend}" stroke="${narrow?'#99afcf':b.style.getPropertyValue('--branch')}"/>`;
 });
 $('.sm-wires').innerHTML=paths.join('');
}
function mapBoard(current,kind,path){
 const children=current.children;
 const branch=(item,i)=>{
  const url=mapHref(kind,path.concat(i));
  const preview=(item.children||[]).slice(0,3);
  const flag=item.original?'看真题步骤':item.card||item.pick?'练一题':'展开';
  return `<section class="sm-branch ${i%2?'sm-right':'sm-left'}" style="--branch:${tagColors[item.tone%9]}">
   <a href="${url}" class="sm-name" aria-label="${flag} · ${text(item.label)}"><span>${text(item.label)}</span>${icon('right')}</a>
   ${preview.length?`<div class="sm-tips">${preview.map((v,j)=>`<a href="${url}/${j}">${text(v.label)}</a>`).join('')}${item.children.length>preview.length?`<a href="${url}" class="sm-more">更多</a>`:''}</div>`:''}</section>`;
 };
 return `<div class="sm-tree ${children.length<=3?'sm-few':''}"><svg class="sm-wires" aria-hidden="true"></svg><h2 class="sm-hub">${text(current.label)}</h2>${children.map(branch).join('')}</div>`;
}
const families=new Map(),readingList=new Map(),paperLinks=new Map();
const allExamples=new Map(window.SZ.cards.map(c=>[c.id,c]));
function referenceWarning(paper,row){
 const key=paper.id+':'+parseInt(row[0],10);
 return window.SZ.review.notes[key]||'';
}
function stepText(s){
 return '<div class="rv-steps">'+s.split(/(?<=。)(?=.)/u).map(v=>`<p>${text(v)}</p>`).join('')+'</div>';
}
function sourceNote(current){
 const seen=new Set(),refs=[];
 for(const {paper,row,kind} of current.refs.slice().sort((a,b)=>b.paper.year-a.paper.year)){
  const key=paper.id+':'+row[0];
  if(seen.has(key))continue;
  seen.add(key);
  refs.push(`<a href="${paperLinks.get(key)}">${text(paper.short)} · ${kind}题 · 第 ${text(row[0])} 题　›</a>`);
 }
 return refs.length?`<details class="sm-sources"><summary>看真题怎么做（${refs.length}）</summary>${refs.join('')}</details>`:'';
}
function linkCard(key){
 const c=allExamples.get(key);
 if(!c)return '';
 const dest=readingList.get(key)||'?model=prep&view=teacher#card/'+key;
 return `<a href="${dest}">${text(c.name)}　›</a>`;
}
function paperQuestion(current){
 const {paper,row,kind}=current.original,key=paper.id+':'+row[0];
 const warning=referenceWarning(paper,row);
 const source=paper.year>=2021&&paper.year<=2025||paper.id==='h2006u'?paper.alt:paper.url;
 return `<div class="sm-example rv-original"><div class="s-info">${text(paper.short)} · ${kind}题 · 第 ${text(row[0])} 题</div>
 <h2>${text(row[1])}</h2>
 <div class="rv-nav"><a href="${text(paper.url)}" target="_blank" rel="noopener">${paper.archive?'查看原题重排版':'打开原卷'} ↗</a>${source&&source!==paper.url?`<a href="${text(source)}" target="_blank" rel="noopener">${paper.id==='h2006u'?'校对来源':'核对用重排版'} ↗</a>`:''}
 <a href="?model=real&view=teacher#papers/${paper.id}">查看本卷索引</a></div>
 ${warning?`<div class="rv-care">${text(warning)}</div>`:''}
 ${window.examGuide.link(paper.id,row[0])}
 <details class="rv-brief"><summary>看关键步骤</summary>${stepText(window.SZ.review.tips[key])}</details>
 <div class="rv-related"><h3>练一道相关题</h3>${row.slice(2).map(linkCard).join('')}</div>
 </div>`;
}
function plot(id){
 if(id==='bisect'){
  return `<div class="rv-flow"><b>留下异号的半段</b><div>确认连续、两端异号</div>↓<div>求中点 m，计算 f(m)</div>↓<div>等于 0 或误差达标？</div><div>是　→　输出 m</div><div>否　→　用 m 替换同号端点，回到求中点</div></div>`;
 }
 const curves={
  chartpower:[['x',x=>x],['x²',x=>x*x],['x³',x=>x*x*x],['√x',x=>Math.sqrt(x)],['1/x',x=>1/x]],
  invgraph:[['2ˣ',x=>2**x],['log₂x',x=>Math.log2(x)],['y＝x',x=>x]],
  plotbase:[['(1/2)ˣ',x=>.5**x],['2ˣ',x=>2**x]],
  sinwave:[['sin x',x=>x>=0&&x<=2*Math.PI?Math.sin(x):NaN]]
 }[id];
 if(!curves)return '';
 const sin=id==='sinwave',a=sin?-.55:-2.6,b=sin?6.85:3.4,top=sin?1.55:3.3,bottom=sin?-1.55:-2.7;
 const x=u=>+(12+256*(u-a)/(b-a)).toFixed(2),y=v=>+(10+(sin?118:256)*(top-v)/(top-bottom)).toFixed(2);
 const colors=['#275dcc','#aa4807','#0b8162','#9441a8','#a6384a'];
 let svg=`<path stroke="#8295b1" d="M12 ${y(0)}H268 M${x(0)} 10V${y(bottom)}"/>`;
 for(const [u,v,label] of (sin?[[Math.PI/2,0,'π/2'],[Math.PI,0,'π'],[3*Math.PI/2,0,'3π/2'],[Math.PI*2,0,'2π'],[0,1,'1'],[0,-1,'−1']]:[[1,0,'1'],[0,1,'1'],[-1,0,'−1'],[0,-1,'−1']])){
  svg+=`<circle cx="${x(u)}" cy="${y(v)}" r="1.8" fill="#687b98"/><text x="${x(u)+(u?0:-10)}" y="${y(v)+(u?15:4)}" font-size="11" fill="#415672" text-anchor="middle">${label}</text>`;
 }
 curves.forEach(([,f],i)=>{
  let points='',start=true;
  for(let j=0;j<=550;j++){
   const t=a+j*(b-a)/550,z=f(t);
   if(!Number.isFinite(z)||z>top||z<bottom){start=true;continue}
   points+=(start?'M':'L')+x(t)+' '+y(z);start=false;
  }
  svg+=`<path d="${points}" fill="none" stroke="${colors[i]}" stroke-width="2" ${id==='invgraph'&&i===2?'stroke-dasharray="4 4"':''}/>`;
 });
 return `<figure class="rv-plot"><svg viewBox="0 0 280 ${sin?143:276}" role="img" aria-label="${curves.map(e=>e[0]).join('、')} 的函数图像">${svg}</svg><figcaption>${curves.map(([name],i)=>`<span style="color:${colors[i]}">━ ${name}</span>`).join('')}</figcaption></figure>`;
}
function exampleCard(current){
 const c=current.card,method=families.get(c.id),m=c.methods[0];
 const other=method?.[0].filter(k=>k!==c.id&&readingList.has(k))||[];
 const label=c.added?'原创补充练习':current.refs.length?'真题相关练习':'基础练习';
 return `<div class="sm-example"><div class="s-info">${text(current.level||c.key)} · ${label}</div><h2>${text(c.name)}</h2><p class="sm-sum">${text(c.q)}</p>
 <details class="s-work"><summary>${icon('bulb')}看提示 ${icon('down')}</summary><div>${text(c.cue)}</div></details>
 <details class="s-work sm-how"><summary>看解题步骤 ${icon('down')}</summary>
 <ol>${m.steps.map(s=>`<li>${text(s)}</li>`).join('')}</ol>${plot(c.id)}
 <div class="s-result"><b>答案　</b>${text(c.a)}</div><div class="s-tip"><b>容易出错　</b>${text(m.pitfall)}</div></details>
 ${method?`<details class="rv-same"><summary>换个问法，怎么认出来？</summary><h3>${text(method[1])}</h3>
 ${['看到','记住','动手','检查'].map((label,i)=>`<p><b>${label}</b>${text(method[i+2])}</p>`).join('')}
 ${other.length?`<div class="rv-related">${other.map(linkCard).join('')}</div>`:''}</details>`:''}
 ${sourceNote(current)}
 ${!c.added?`<div class="rv-alt"><a href="?model=${current.refs.length?'real':'prep'}&view=teacher#card/${c.id}">看其他解法 ›</a></div>`:''}</div>`;
}
function moreLinks(kind,path,current){
 if(current.card||current.original)return '';
 if(kind==='c')return `<div class="rv-note">按高中数学必修和选择性必修整理，另列拓展和实践。练习为教学示例，不能代替完整课题研究。<a target="_blank" rel="noopener" href="${text(window.SZ.review.standard)}">查看课标 ↗</a></div>`;
 if(kind==='p')return '<div class="rv-note">先打开原卷读题，再对照关键步骤。早年部分解答题合并展示各问，题卡为相关练习。</div>';
 if(kind==='b')return '<div class="rv-nav rv-bottom"><a href="#learn/mind/m">看全部大题解法 ›</a></div>';
 const sub=kind==='k'&&path.length&&path[0]<8?'/'+path[0]:'';
 const focus=kind==='k'&&path[0]===1&&path[1]===1?'<a href="#learn/mind/c/1/2/0">五种幂函数图像 ›</a><a href="#learn/mind/c/1/4/0">指数和对数互逆 ›</a>':'';
 return `<div class="rv-nav rv-bottom">${path.length?'':'<a class="rv-start" href="#learn/mind/b">常考基础练习 ›</a>'}<a href="#learn/mind/p">按年份找真题 ›</a><a href="#learn/mind/c${sub}">${sub?'本章课标补充':'课标补充'} ›</a>${focus}</div>`;
}
function mindScreen(format){
 if(!charts)charts=makeCharts(format);
 if($('#lesson')&&!wrap().classList.contains('sm-page')){
  paused={title:document.title,origin:wrap().dataset.original,hash:wrap().dataset.exercise,nodes:[...wrap().childNodes],scroll:scrollY};
 }
 const [,,raw,...segments]=location.hash.split('/');
 const kind=Object.hasOwn(charts,raw)?raw:'k';
 const path=[],trail=[charts[kind]];
 let current=charts[kind];
 for(const seg of segments){
  if(!/^\d+$/.test(seg)||!current.children?.[+seg])break;
  path.push(+seg);current=current.children[+seg];trail.push(current);
 }
 const back=mapHref(kind,path.slice(0,-1));
 const toExercise=paused?.hash||'#learn';
 const header=`<div class="s-bar"><a href="#learn" class="s-brand">${icon('book')}深圳高考数学</a><a class="sm-return" href="${text(toExercise)}">${icon('back')}返回练习</a></div>`;
 document.body.dataset.mode='learn';
 document.body.classList.remove('hasCard','hasPaper');
 wrap().classList.add('sm-page');
 if(current.pick){
  twoSteps(current.pick,false);
  wrap().classList.add('sm-page','sm-reading');
  $('.s-bar').outerHTML=header;
  $('#lesson').insertAdjacentHTML('afterbegin',`<a href="${back}" class="sm-up">${icon('back')}返回导图</a>`);
  $('#lesson').insertAdjacentHTML('beforeend',sourceNote(current));
  return;
 }
 const methodView=(kind==='m'||kind==='b')&&path.length>0;
 const subjectId=kind==='k'||kind==='c'?path[0]:kind==='e'?path[1]:methodView?[3,1,2,4,6][path[0]]:undefined;
 const moreMap=methodView&&kind==='m'&&path[0]===2&&current.label==='解三角形'?'这里只列真题大题常用的四种解法。':methodView?'这里只列历年大题用到的解法。':'';
 const combined=methodView&&[1,3,4].includes(path[0]);
 const moreChapters=combined?({1:[1,2],3:[5,6],4:[7,8]})[path[0]]:[];
 const full=combined?`<div class="guide-entry">${moreMap}${moreChapters.map(i=>`<a href="#learn/unit/${i}">${window.SZ.groups[i-1]}　›</a>`).join('')}</div>`:subjectId<8?`<div class="guide-entry">${moreMap}<a href="#learn/unit/${subjectId+1}">${subjectId===2?'三角专题 · 5 个专题 70 种考法':'看本章考法和例题'}　›</a>${subjectId===2&&!current.card?'<a href="#learn/module/3/5">解三角形 · 19 种考法　›</a>':''}${current.card&&!current.card.added?`<a href="#learn/item/${current.card.id}">${subjectId===2?'看分步图解':'打开同类解法'}　›</a>`:''}</div>`:'';
 const reading=!!(current.card||current.original);
 const heading=kind==='b'?'大题先练':kind==='c'?'课标补充':kind==='p'?'真题关键步骤':'真题思维导图';
 const note=kind==='b'?'从两套题库里都常见的解法开始，选一道试试。':current.card?'先自己试一遍，卡住再看提示。':current.original?'对照原卷，先想第一步。':kind==='c'?(current.goal?current.level+' · '+current.goal:'按知识点补基础 · 练习不计入真题考频'):kind==='p'?'选年份、试卷、题型，再点题号。':'2000—2026 年高考真题 · 点分支继续看';
 const crumbs=path.length?`<div class="sm-crumb"><a class="sm-up" href="${back}">${icon('back')}上一级</a>
 ${path.length>1?`<a href="${mapHref(kind)}">回总图</a>`:''}</div>`:'';
 document.title=current.label+' · 思维导图';
 wrap().classList.toggle('sm-reading',reading);
 wrap().innerHTML=header+`<article class="sm-panel"><div class="sm-heading"><div><h1>${heading}</h1><p>${text(note)}</p></div>
 <div class="sm-tabs">${Object.entries(mapTabs).map(([key,label])=>`<a href="${mapHref(key)}" ${key===kind?'aria-current="page"':''}>${label}</a>`).join('')}</div></div>
 ${!path.length?'<div class="guide-entry"><a href="#learn">全科思维导图　›</a><a href="#learn/paper">真题逐问详解　›</a></div>':''}
 ${crumbs}${full}${current.original?paperQuestion(current):current.card?exampleCard(current):mapBoard(current,kind,path)}${moreLinks(kind,path,current)}</article>
 <div class="s-foot"><a class="s-library" href="?model=real&view=teacher#mind${kind==='k'||kind==='c'?'':kind==='m'||kind==='b'?'/solve':'/exam'}">教师资料 ${icon('right')}</a></div>`;
 if(!reading){
  drawWires();
  watchSize=new ResizeObserver(drawWires);
  watchSize.observe($('.sm-tree'));
 }
 window.scrollTo(0,0);
}


function route(page,id,format){
 $('#dialog').classList.remove('s-menu');
 watchSize?.disconnect();
 window.examGuide.stop();
 wrap().classList.remove('guide');
 if((page==='learn'||!page&&!library)&&window.examGuide.accept(id)){
  paused=null;window.examGuide.route(id);return true;
 }
 if(page==='learn'&&id==='mind'){mindScreen(format);return true}
 wrap().classList.remove('sm-page','sm-reading');
 if(paused&&(paused.hash===location.hash||paused.origin===location.hash)){
  wrap().replaceChildren(...paused.nodes);
  wrap().dataset.exercise=paused.hash;
  document.title=paused.title;
  window.scrollTo(0,paused.scroll);paused=null;
  return true;
 }
 paused=null;
 if(page!=='learn'&&(library||page&&!direct(page,id)))return false;
 wrap().dataset.original=location.hash;
 const [, ,k,part]=location.hash.slice(1).split('/');
 if(page==='learn'&&id==='big'||page==='reduce'&&id==='fresh'){
  let i=page==='learn'?Number(k)-1:big.findIndex(([key])=>key===shortlists.prep.balance.practice.list[Number(k)-1]);
  if(!Number.isInteger(i)||i<0||i>=big.length)i=0;
  const j=Number(part)-1;
  wrap().dataset.exercise='#learn/big/'+(i+1)+'/'+(Number.isInteger(j)&&j>=0&&j<fresh[big[i][0]].parts.length?j+1:1);
  longQuestion(i,Number.isInteger(j)&&j>=0&&j<fresh[big[i][0]].parts.length?j:0);
 }else{
  let key=id;
  if(page==='reduce'&&id==='mini')key=has(k)?k:has(part)?part:'P06';
  wrap().dataset.exercise=learnLink(has(key)?key:homeId)+(page==='learn'&&k==='again'?'/again':'');
  twoSteps(has(key)?key:homeId,page==='learn'&&k==='again');
 }
 return true;
}
return {route,library};
})();
