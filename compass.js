/* The chapter map is distinct from the short list of proof starters. */
window.buildCompass=()=>{
 const {cards,papers,worked,coach,compass:{sets,extra,examples}}=window.SZ;
 const topics=Object.keys(sets),forms=['解答','单选','多选','填空'],eras=[[2021,2026],[2016,2020],[2007,2015],[2000,2006]];
 const real=papers.filter(p=>p.kind==='高考真题');
 const source=new Map(),links=new Map(),byID=new Map();
 const titles=['集合与代数','函数与导数','三角函数与解三角形','数列与递推','向量与立体几何','解析几何','计数与概率','统计与推断'];
 const short=['集合 · 复数 · 不等式','性质 · 零点 · 导数','角 · 变换 · 图像 · 方程 · 解三角形','等差 · 等比 · 递推 · 求和','平面向量 · 空间关系','直线 · 圆 · 圆锥曲线','排列组合 · 二项式 · 分布','抽样 · 回归 · 独立性'];
 const palette=['#335fba','#863d79','#00776e','#a2471a','#6744b3','#19698b','#ab3856','#3b7031'];
 const chapters=titles.map((title,i)=>({title,subtitle:short[i],i:i+1,color:palette[i],mods:[],cards:[]}));
 const types=(p,r)=>{
  if(p.formats?.[r[0]])return p.formats[r[0]];
  const [a,b,c]=p.breaks||(p.year<2024?[8,12,16]:[8,11,14]),n=parseInt(r[0],10);
  return n<=a?'单选':n<=b?'多选':n<=c?'填空':'解答'
 };
 const allQ={...worked,...coach.city};
 for(const paper of papers){
  const actual=paper.kind==='高考真题',region=actual?'exam':paper.kind==='市级调研'?'sz':'school';
  const i=actual?eras.findIndex(([a,b])=>paper.year>=a&&paper.year<=b):-1;
  const j=actual?real.filter(x=>x.year>=eras[i][0]&&x.year<=eras[i][1]).indexOf(paper):-1;
  const available=forms.filter(f=>paper.items.some(r=>types(paper,r)===f)),counters={};
  for(const row of paper.items){
   const type=types(paper,row),key=paper.id+':'+parseInt(row[0],10),orig=allQ[key],ix=orig?orig.parts.findIndex(x=>x.no===row[0]):-1;
   const k=available.indexOf(type),l=counters[type]||0;counters[type]=l+1;
   const original=actual?'#learn/mind/p/'+[i,j,k,l].join('/'):'?model=prep&view=teacher#papers/'+paper.id;
   const url=ix>=0?'#learn/exam/'+key.replace(':','/')+'/'+(ix+1):original;
   const item={paper,row,key,url,original,actual,region,type,full:ix>=0};
   if(ix>=0)links.set(key+'.'+(ix+1),row.slice(2));
   for(const id of row.slice(2)){
    if(!source.has(id))source.set(id,[]);
    source.get(id).push(item)
   }
  }
 }
 const unique=items=>[...new Set(items)];
 const rows=(cards,region)=>unique(cards.flatMap(x=>x.refs)).filter(r=>!region||r.region===region).sort((a,b)=>b.paper.year-a.paper.year||a.paper.id.localeCompare(b.paper.id,'en')||parseInt(a.row[0])-parseInt(b.row[0]));
 const rank=c=>c.current?0:c.recent?1:c.city?2:c.real?3:4;
 const label=c=>['近四年真题','2021–22 真题','深圳调研','历年真题','补充练习'][rank(c)];
 let triNo=0;
 for(const name of topics){
  const ch=chapters[cards.find(c=>c.topic===name).g];
  const m={title:name,i:ch.mods.length+1,ch,groups:[],cards:[]};
  ch.mods.push(m);
  for(const [title,idea,formula,tokens] of sets[name]){
   const method={title,idea,formula,cards:[],i:m.groups.length+1};
   m.groups.push(method);
   for(const id of tokens.split(/\s+/)){
    const old=cards.find(t=>t.id===id);
    const refs=source.get(id)||[];
    const yrs=unique(refs.filter(t=>t.actual).map(t=>t.paper.year));
    const c={id,name:old?.name||extra[id][0],key:old?.key||extra[id][1],old,worked:examples[id],ch,m,method,refs,yrs,
     num:examples[id]?++triNo:0,real:yrs.length,recent:yrs.filter(y=>y>=2021).length,current:yrs.filter(y=>y>=2023).length,city:unique(refs.filter(t=>t.region==='sz'&&t.paper.complete).map(t=>t.paper.id)).length};
    method.cards.push(c);m.cards.push(c);ch.cards.push(c);byID.set(id,c)
   }
  }
 }
 const ordered=cs=>[...cs].sort((a,b)=>rank(a)-rank(b)||b.current-a.current||b.recent-a.recent||b.city-a.city||b.real-a.real);
 const best=cs=>ordered(cs)[0];
 const size=cs=>unique(rows(cs,'exam').map(r=>r.key)).length;
 const unit=ch=>'#learn/unit/'+ch.i,part=m=>'#learn/module/'+m.ch.i+'/'+m.i,item=c=>'#learn/item/'+c.id;
 return {chapters,byID,rows,links,forms,unique,rank,label,ordered,best,size,unit,part,item}
};
window.makeCompass=env=>{
 const {$,all,h,math,icon,topbar,head,coach,fit,numbered,writing}=env;
 const {chapters,byID,rows,links,forms,unique,rank,label,ordered,best,size,unit,part,item}=window.buildCompass();
 const arrow=icon('arrow'),pad=i=>String(i).padStart(2,'0');
 const prose=s=>math(s).replace(/<\/span>([。，；、：！？])/g,'</span>\u2060$1');
 const mm=(s,k='')=>`<div class="fg-limit ${k}">${prose(s)}</div>`;
 const route=(url,t,c='cm-next')=>`<a class="${c}" href="${url}">${t} ${arrow}</a>`;
 const chips=(url,t)=>`<a class="cm-chip" href="${url}">${t}</a>`;
 const panel=(title,body,ch=chapters[0],wide=false)=>head(title,`<section class="fg-panel cm-page" style="--cm:${ch.color}">${body}</section>`,wide);
 const glyph=i=>`<svg viewBox="0 0 40 40" class="cm-glyph" aria-hidden="true">${[
 '<circle cx="14" cy="20" r="11"/><circle cx="26" cy="20" r="11"/>',
 '<path d="M4 25H36M14 4V36M5 14C14 49 22 0 35 9M13 34L31 4"/>',
 '<path d="M2 17Q10 0 18 17T34 17M5 35L14 22L32 35ZM11 35a6 6 0 0 0-3-5"/>',
 '<path d="M4 33H14V25H23V16H32V7H37"/><circle cx="8" cy="26" r="1.4"/><circle cx="17" cy="17" r="1.4"/><circle cx="26" cy="8" r="1.4"/>',
 '<path d="M4 12 19 5 36 11V28L20 36L4 29ZM4 12L20 19L36 11M20 19V36M4 29L36 11m-8-1 8 1-3 7"/>',
 '<ellipse cx="20" cy="20" rx="16" ry="10"/><path d="M7 36L33 4M20 5V35"/>',
 '<path d="M4 20H13L23 9H35M13 20L23 31H35M28 5L35 9L28 13M28 27L35 31L28 35"/>',
 '<path d="M4 34H36M8 29V20H13V29M18 29V10H23V29M28 29V6H33V29"/>'
 ][i-1]}</svg>`;
 const filters=()=>`<div class="cm-filters" aria-label="按真题题型选考法">${['全部','解答','单选','多选','填空'].map((v,j)=>`<button type="button" data-form="${j}" aria-pressed="${j===0}">${j?v+'题':v}</button>`).join('')}</div>
 <small class="cm-tally" aria-live="polite"></small>`;
 const strip=(title,cs)=>cs.length?`<details class="cm-more"><summary>${title}</summary>${cs.map(row).join('')}</details>`:'';
 const row=c=>`<a href="${item(c)}" class="cm-kind"><div>${c.num?`<span class="cm-no">${pad(c.num)}</span>`:''}<b>${h(c.name)}<em class="wr-count">${writing.methods(c).length} 种写法</em></b></div><small class="cm-label t${rank(c)}">${label(c)}</small>${arrow}</a>`;
 const jump=ch=>`<a href="${unit(ch)}" class="cm-branch" style="--cm:${ch.color}"><div>${glyph(ch.i)}<strong>${ch.title}</strong><em>${ch.mods.length} 个专题 · ${ch.cards.length} 种考法</em>${arrow}</div><span>${ch.subtitle}</span></a>`;
 const subjects=chapters.flatMap(g=>g.cards);
 function search(){
  const el=$('.cm-search input'),out=$('.cm-results');
  const norm=x=>String(x).toLowerCase().replace(/[\s\\$·：，。、\(\)（）]/g,'').replace(/图象/g,'图像').replace(/三角形的解/g,'解三角形').replace(/座标/g,'坐标');
  const coordinateIds=new Set('gvang gvperp gvbase gvcen gvtri gsnormal gsparam gsskew gslineangle gsdihedral gsdis gspointline gsfold gsobtuse gscross tcoord gkFixedBase'.split(' '));
  const idx=subjects.map(c=>[c,norm(c.name+c.key+c.method.title),norm([c.ch.title,c.m.title,c.key,c.name,c.method.title,c.method.idea,c.method.formula,c.worked?.q||c.old.q,c.old?.cue||'',...writing.methods(c).map(x=>x.name+' '+x.when),...writing.conditions(c).map(x=>x.name+' '+x.condition),coordinateIds.has(c.id)?'坐标法 建系 建立坐标系':'',...c.refs.map(r=>r.paper.short+r.row[0]+'题'+r.row[1])].join(''))]);
  el.oninput=()=>{
   const query=el.value.trim(),parts=query.split(/\s+/).map(norm).filter(Boolean);out.hidden=!parts.length;$('.cm-main').hidden=!!parts.length;
   if(!parts.length){out.innerHTML='';return}
   const matches=idx.filter(([c,n,x])=>parts.every(t=>x.includes(t))).sort((a,b)=>Number(parts.every(t=>b[1].includes(t)))-Number(parts.every(t=>a[1].includes(t)))||rank(a[0])-rank(b[0]));
   const groups=unique(matches.map(([c])=>c.m));
   const direct=chapters.filter(ch=>parts.every(t=>norm(ch.title).includes(t)));
   const branch=chapters.flatMap(ch=>ch.mods).find(m=>norm(m.title)===parts.join(''));
   const attached=subjects.flatMap(c=>writing.conditions(c).map((x,j)=>({c,x,j}))).filter(({x})=>parts.every(t=>norm(x.condition+x.name).includes(t)));
   const addon=unique(attached.map(({x})=>x.condition)).slice(0,6).map(condition=>{
    const {c,j}=attached.find(z=>z.x.condition===condition);
    return route(item(c)+'/turn'+(j+1),h(condition),'cm-fast')
   }).join('');
   out.innerHTML=`<div class="cm-summary"><b>${matches.length} 种相关考法</b><button class="cm-clear">清空</button></div>${addon}${branch?route(part(branch),branch.title+' · '+branch.cards.length+' 种考法','cm-fast'):''}${direct.map(ch=>route(unit(ch),ch.title+' · '+ch.mods.length+' 个专题','cm-fast')).join('')}${!matches.length?'<p>换个短词试试，如“角平分线”“对称轴”或“坐标”。</p>':groups.map(m=>`<h2>${route(part(m),m.title)}</h2>${matches.filter(([c])=>c.m===m).map(([c])=>row(c)).join('')}`).join('')}`;
   $('.cm-clear').onclick=()=>{el.value='';el.oninput();el.focus()}
  };
 }
 function home(){
  panel('高中数学思维导图',`<div class="cm-hero"><div><h1>高中数学思维导图</h1><p>8 个板块，29 个专题。选题后先动笔。</p></div>
  <label class="cm-search"><svg viewBox="0 0 24 24" class="fg-icon"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg><input type="search" placeholder="搜考法，如三角函数、坐标法" aria-label="搜索题型和解法" autocomplete="off"></label></div>
  <div class="cm-results" hidden></div><div class="cm-main">
   <div class="cm-mode">${coach.mapTabs('')}<div class="wr-jumps">${route('#learn/scan','先测 6 题','cm-test')}${route('#learn/write','大题盲练','cm-test')}${route('lean.html?v=17#start','精简练习','cm-test wr-primary')}</div></div>
   <div class="cm-hub"><strong>深圳高考数学</strong></div>
   <div class="cm-network">${chapters.map(c=>jump(c)).join('')}</div>
   <div class="cm-quick">${route('#learn/mind/e','按卷面题型') }${route('#learn/mind/c','课标与建模')}${route('#learn/mind/k/8','旧卷专题')}${route('#learn/mind/p','试卷索引')}</div>
   <div class="fg-base">${route('#learn/run/1','带我练一问')}${route('#learn/room','整卷练习')}${route('#learn/revisit','隔天复测')}</div>
   <small class="fg-fine">按本站收录的真题与补充练习归类。大题起手只列常用的第一步。</small>
  </div>`,chapters[0],true);search()
 }
 const starter=[[],[5],[1],[4,7],[2],[6],[3],[3]];
 const shortcuts=ch=>`<div class="cm-chips">${ch.i===3?chips('#learn/wave','拖动正弦图像'):''}${starter[ch.i-1].map(j=>chips('#learn/topic/'+j,window.SZ.focus.atlas[j-1].name+'起手速查')).join('')}${chips('#learn/mind/c/'+(ch.i-1),'课标与补充题')}</div>`;
 const scope=ch=>ch.i===3?'5 个专题。先选题目问的内容。':'先点一个专题，再找题目里的条件。';
 const top=(ch,m)=>`${topbar(m?unit(ch):'#learn',m?ch.title:'全科导图',m?'<a href="#learn">总图</a>':'<a href="#learn/mind/e">按题型找</a>')}
 <div class="cm-heading">${glyph(ch.i)}<h1>${m?m.title:ch.title}</h1></div>`;
 const crossRefs=[['向量与夹角','gvang gvmod gvtri gvproject'],['空间角','gslineangle gsdihedral'],['圆锥曲线与三角形','getri gkHypAngle gkangle gkFixedBase'],['函数与不等式','asinratio adsym']];
 function renderUnit(ch){
  const trig=ch.i===3;
  const hits=ch.cards.filter(c=>c.real).length;
  panel(ch.title,`${top(ch)}
  <p class="cm-sub">${scope(ch)}</p>
  ${filters()}
  <div class="cm-spine"></div>
  ${shortcuts(ch)}
  ${trig?`<section class="cm-also"><h2>三角还会在哪里用到？</h2>
  ${crossRefs.map(([title,list])=>strip(title,list.split(' ').map(id=>byID.get(id)))).join('')}</section>`:''}
  <small class="fg-fine">本章 ${ch.cards.length} 种考法里，有 ${hits} 种关联 2000–2026 年高考真题，按卷别和题号去重共 ${size(ch.cards)} 题。其余有模拟卷练习或补充题。数量是本站归纳，部分题只用到其中一步。</small>`,ch);
  bind(ch,cs=>{
   $('.cm-spine').innerHTML=ch.mods.map((m,i)=>{
    const found=m.cards.filter(x=>cs.includes(x));
    return !found.length?'':`<a class="cm-twig" href="${part(m)}"><span class="cm-cap">${pad(i+1)}</span><div><div class="cm-topline"><b>${m.title}</b><small>${found.length} 种考法</small></div>
    <p>${m.groups.filter(g=>g.cards.some(c=>cs.includes(c))).map(g=>h(g.title)).join('　·　')}</p></div>${arrow}</a>`
   }).join('')
  })
 }
 function bind(parent,paint){
  const btns=all('.cm-filters button');
  const update=j=>{
   btns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)));
   const list=parent.cards,cs=j?list.filter(c=>c.refs.some(r=>r.actual&&r.type===forms[j-1])):list;
   $('.cm-tally').textContent=j?(cs.length?`历年高考${forms[j-1]}题涉及 ${cs.length} 种考法。只列有真题关联的分支。`:'本站暂未标到该题型，点“全部”查看其他练习。'):`共 ${cs.length} 种考法（含补充）。点题型筛真题。`;
   paint(cs);
   const suffix=j?'/f'+j:'';
   for(const a of all('.cm-spine a.cm-twig,.cm-list a.cm-kind,.cm-page .fg-back[href^="#learn/unit/"]')){
    a.setAttribute('href',a.getAttribute('href').replace(/\/f[1-4]$/,'')+suffix)
   }
   fit()
  };
  btns.forEach((b,i)=>b.onclick=()=>{
   history.replaceState(null,'',location.hash.replace(/\/f[1-4]$/,'')+(i?'/f'+i:''));
   update(i)
  });
  update(Number(location.hash.match(/\/f([1-4])$/)?.[1])||0)
 }
 function renderModule(m){
  const {ch}=m;
  panel(m.title,`${top(ch,m)}
  ${m.ch.i===3&&m.i===5?'<p class="cm-sub">正弦定理、余弦定理之外，还要会处理面积、分点、测量和最值。</p>':''}
  <a href="#learn/checkset/${ch.i}/${m.i}" class="cm-fast"><span>每组先试一题 · 共 ${m.groups.length} 题</span>${arrow}</a>
  ${m.ch.i===3&&m.i===3?route('#learn/wave','拖动图像，看变换顺序','cm-next'):''}
  ${writing.launch(m.cards,rows,ch.i===3&&m.i===5?'n24:15':null)}
  ${filters()}<div class="cm-list"></div>${shortcuts(ch)}
  <details class="cm-more"><summary>标签和排序怎么看？</summary><p>近四年指 2023–2026 年广东适用高考卷。每组先列近年真题用过的方法，再列其他练习。深圳调研指本站收齐的五份市级模拟卷。标签按题库关联标注，不预测下一次考试。</p></details>`,ch);
  bind(m,cs=>{
   $('.cm-list').innerHTML=m.groups.map((g,i)=>{
    const shown=ordered(g.cards.filter(c=>cs.includes(c)));
    if(!shown.length)return '';
    return `<section class="cm-group"><h2><i>${i+1}</i>${h(g.title)}</h2>
     ${mm(g.idea,'cm-idea')}
     <details class="cm-formula"><summary>共用公式与选法分图</summary>${mm(g.formula)}
     <div class="wr-fork">${shown.map(c=>writing.map(c,item(c)+(location.hash.match(/\/f[1-4]$/)?.[0]||''))).join('')}</div></details>
     <div class="cm-lines">${shown.map(row).join('')}</div></section>`
   }).join('')
  })
 }

 function card(c){
  const {ch,m,method:g,worked:v,old:o}=c;
  const type=Number(location.hash.match(/\/f([1-4])(?:\/|$)/)?.[1])||0;
  const sourceLink=r=>`<a class="cm-source" href="${r.url}"><div><small>${h(r.paper.short)}　·　${r.type}题　${h(r.row[0])}　·　${r.full?'逐步详解':r.actual?'关键步骤':'试卷索引'}</small><b>${h(r.row[1])}</b></div>${arrow}</a>`;
  const refs=rows([c]),real=refs.filter(r=>r.actual&&(!type||r.type===forms[type-1])),mock=refs.filter(r=>!r.actual);
  const others=ordered(g.cards.filter(x=>x!==c));
  const src=`<div class="cm-src">
   ${real.length?`<h2>${type?'真题 · '+forms[type-1]+'题':'关联高考真题'}</h2>
    ${real.slice(0,2).map(sourceLink).join('')}${real.length>2?`<details class="cm-more"><summary>再看 ${real.length-2} 个真题出处</summary>${real.slice(2).map(sourceLink).join('')}</details>`:''}`:''}
   ${mock.length?`<details class="cm-more"><summary>深圳调研与校卷 · ${mock.length} 条</summary>${mock.map(sourceLink).join('')}</details>`:''}
   ${!real.length&&!mock.length?'<p class="fg-note">本站补充练习，未计入真题统计。</p>':''}</div>`;
  const isWave=m.title==='三角函数的图像与性质';
  const q=v?v.q:o.q;
  const fig=window.compassPic(c.id);
  panel(c.name,`${topbar(part(m)+(type?'/f'+type:''),m.title,'<a href="'+unit(ch)+'">本章总图</a>')}
   <div class="cm-tag">${v?'三角图解 '+pad(c.num)+'　·　':''}${h(g.title)}</div>
   <h1>${h(c.name)}</h1>
   <div class="cm-problem"><b>例题　·　先在纸上试一遍</b>${mm(q)}</div>
   <details class="cm-hint"><summary>卡住了，第一行怎么写？</summary>${writing.first(c)}</details>
   <button class="fg-go fg-block cm-open">写完了，对照 ${writing.methods(c).length} 种写法 ${icon('down')}</button>
   <div class="cm-solution" hidden>
    <h2>选一种写法核对</h2>
    ${writing.card(c)}
    ${fig?`<figure>${fig}<figcaption>首选写法示意图</figcaption></figure>`:''}
    <details class="cm-more"><summary>同一组题，怎么认？</summary>${mm(g.idea)}${mm(g.formula,'cm-key')}</details>
    ${writing.launch([c],rows)}
    ${practiceLink(c)}
    <button type="button" class="fg-minor fg-block cm-close">合上答案，自己再写一次</button>
   </div>
   ${isWave?route('#learn/wave','拖动图像，看参数怎么变','cp-ref'):''}
   ${writing.more(c)}
   ${src}${strip('同组还有哪些问法？',others)}
   <div class="cm-chips">${chips(part(m),'本专题 '+m.cards.length+' 种考法')}${chips(unit(ch),ch.title)}</div>
   <small class="fg-fine">例题与高考真题分列。题目可能只共用一个步骤，做真题时请以原题条件为准。</small>`,ch);
  const reveal=open=>{
   $('.cm-solution').hidden=!open;$('.cm-open').hidden=open;$('.cm-hint').open=false;
   fit();
   (open?$('.cm-solution'):$('.cm-problem')).scrollIntoView({block:'start'})
  };
  $('.cm-open').onclick=()=>reveal(true);$('.cm-close').onclick=()=>reveal(false);
  const turn=Number(location.hash.match(/\/turn([1-9])$/)?.[1]);
  if(turn){
   const more=all('.wr-tail')[turn-1];
   if(more){more.open=true;fit();more.scrollIntoView({block:'start'})}
  }
  const pick=Number(location.hash.match(/\/method([1-3])$/)?.[1]);
  if(pick){
   const btn=all('.wr-buttons [data-pick]')[pick-1];
   if(btn){btn.click();reveal(true)}
  }
 }

 const transfer=window.SZ.compass.transfer||{};
 const different=c=>ordered(c.method.cards.filter(d=>d!==c))[0];
 const practiceLink=c=>(transfer[c.id]||different(c))?route('#learn/swap/'+c.id,transfer[c.id]?'换个问法，自己再做一题':'同组换一道，不看提示','fg-go fg-block cm-swap'):'';
 // The drill keeps only its current screen in memory. Leaving it discards all answers.
 function checkset(module,initial){
  const m=module||initial.m,ch=m.ch;
  const triFirst=[1,3,6,7,10,13,18,21,23,28,31,33,36,39,43,46,49,52,55,58,60,64,68];
  const list=initial?[initial]:m.groups.map(g=>g.cards.find(d=>triFirst.includes(d.num))||best(g.cards));
  const attempts=[],back=initial?item(initial):part(m),began=Date.now();
  const header=()=>topbar(back,initial?'回到例题':'返回专题',route(unit(ch),'本章总图','cm-next'));
  const clock=()=>{const t=Math.max(0,Math.floor((Date.now()-began)/1000));return Math.floor(t/60)+' 分 '+t%60+' 秒'};
  let pos=0;
  const finish=()=>{
   const help=attempts.filter(x=>!x.pass),passes=attempts.length-help.length;
   const retry=unique(help.map(x=>x.c));
   const focus=retry.length?retry:attempts.map(x=>x.c);
   const direct=rows(focus,'exam').find(r=>r.full);
   const sameGroup=rows(focus.flatMap(c=>c.method.cards),'exam').find(r=>r.full);
   const real=direct||sameGroup||rows(m.cards,'exam').find(r=>r.full);
   const more=rows(focus,'exam')[0];
   const other=m.cards.find(c=>!focus.includes(c));
   panel('练习小结',`${header()}<h1>${help.length?'先补漏掉的步骤':real?'换一道真题试试':'换一道题试试'}</h1>
   <p class="cm-sub">本次自查 · 独立写全 ${passes} / ${attempts.length} 题，含订正用时 ${clock()}。</p>
   ${help.length?retry.map(c=>route(item(c),h(c.name)+' · 看解法','cm-fast')).join(''):'<p>合上讲解，换一道没有做过的题，独立写清依据、演算和结论。</p>'}
   ${real?route(real.url,(direct?'关联真题':sameGroup?'同组真题':'本专题真题')+' · '+real.paper.short+' 第 '+real.row[0]+' 题','fg-go fg-block'):more?route(more.url,'看真题 · '+more.paper.short+' 第 '+more.row[0]+' 题','fg-go fg-block'):other?route(item(other),'换一道 · '+h(other.name),'fg-go fg-block'):''}
   ${route(part(m),'回到'+h(m.title)+'，看其他考法','fg-minor fg-block')}
   <small class="fg-fine">${initial?'单题自查只反映这一次作答。':'每组只抽一题，不能据此判定整组都已掌握。'}离开页面后不保存作答。</small>`,ch)
  };
  const show=(swap=false)=>{
   const base=list[pos],variant=swap&&transfer[base.id];
   const c=swap&&!variant?different(base):base;
   if(!c)return card(base);
   const v=variant||c.worked,o=c.old;
   const q=v?v.q:o.q,lines=v?v.lines:o.methods[0].steps,answer=v?v.answer:o.a;
   const fig=variant?'':window.compassPic(c.id),expected=v?v.trap:o.methods[0].pitfall;
   const alt=!swap&&(transfer[c.id]||different(c));
   const intro=swap?(variant?'三角换题 '+pad(c.num):'同组换题'):m.title+' · 每组一题';
   const forward=pos===list.length-1?'看本次小结':'下一组';
   const index='第 '+(pos+1)+' / '+list.length+' 题';
   panel(intro,`${header()}<div class="cm-tag">${intro}</div>
    <h1>${initial?'自己再做一题':index}</h1>
    <p class="cm-sub">先在纸上写出依据、演算和结论。</p>
    <div class="cm-problem">${mm(q)}</div>
    <div class="cm-take"><button class="fg-go fg-block cm-done">写好了，核对答卷</button><button class="fg-minor fg-block cm-stuck">卡住了，看第一步</button></div>
    <div class="cm-show" hidden></div>`,ch);
   let hint=false;
   const done=$('.cm-done'),stuck=$('.cm-stuck'),target=$('.cm-show');
   stuck.onclick=()=>{
    hint=true;stuck.hidden=true;
    $('.cm-problem').insertAdjacentHTML('afterend',variant?mm(v.same,'cm-key'):writing.first(c));
    done.textContent='继续写，再看完整步骤';fit()
   };
   done.onclick=()=>{
    $('.cm-take').hidden=true;target.hidden=false;
    target.innerHTML=`<div class="cm-solution">
     <h2>${variant?'换了什么条件？':h(c.name)}</h2>
     ${variant?mm(v.same,'cm-key'):''}${fig?`<figure>${fig}</figure>`:''}
     ${variant?`${numbered(lines)}${mm(answer,'fg-final')}<aside>${mm('自查　'+expected)}</aside>`:writing.card(c)}
     <p class="fg-note">${hint?'这一题用过提示。合上解答，先自己重写一遍。':'结论、关键推导和条件都写对了，才算独立写全。'}</p>
     ${!hint?`<button class="fg-go fg-block cm-pass">独立写全，${forward}</button>`:''}
     <button class="${hint?'fg-go':'fg-minor'} fg-block cm-repair">${alt?(hint?'再试一道同组题':'有遗漏，换一道再试'):(hint?'已补写，':'这题还需练，')+forward}</button>
     </div>`;
    const next=pass=>{attempts.push({c,swap,pass});if(!pass&&alt)return show(true);pos++;return pos<list.length?show():finish()};
    if(!hint)$('.cm-pass').onclick=()=>next(true);
    $('.cm-repair').onclick=()=>next(false);
    fit();target.scrollIntoView({block:'nearest'})
   }
  };
  show(!!initial)
 }

 function related(key,n){
  const code=key+'.'+n,list=(links.get(code)||[]).map(k=>byID.get(k)).filter(Boolean);
  const data=window.SZ.writing.paths[code];
  if(!data)return strip('这一步属于哪些考法？',list);
  const [how,paths]=data;
  const ids=paths.map(t=>t.split('/')[0]);
  const seen=new Set();
  const selected=paths.map((go,i)=>{
   const [id,idx]=go.split('/'),c=byID.get(id),turn=idx.startsWith('turn');
   const tag=turn?writing.conditions(c)[+idx.slice(4)-1]:writing.methods(c)[+idx.slice(6)-1];
   if(turn&&seen.has(tag.name))return '';
   seen.add(tag.name);
   return `<div class="wr-chain"><small>${i?'配合用':'先看'}　${h(c.ch.title)} › <a href="${part(c.m)}">${h(c.m.title)}</a></small>
    <div>${h(c.method.title)}</div>
    ${route(item(c)+'/'+idx,mm(turn?tag.condition:c.name)+mm(tag.name,'wr-choice'),'wr-branch')}</div>`
  }).join('');
  return `<details class="cm-more wr-locate"><summary>这道题在导图哪里？</summary>
   ${mm(how)}
   ${selected}
   ${strip('原题还关联这些考法',list.filter(x=>!ids.includes(x.id)))}
   <small class="fg-fine">这是试做时用到的一条路。点开可看相应例题，有些卡只用到一个步骤。</small></details>`
 }
 function wave(){
  panel('正弦函数图像',`${topbar('#learn/module/3/3','三角函数的图像与性质','<a href="#learn/unit/3">三角总图</a>')}
   <h1>为什么变换顺序很重要？</h1>
   <p class="cm-sub">分别点两种顺序，观察绿点和第一个峰的位置。</p>
   <div class="cm-wave"></div>
   ${route('#learn/item/txmove','试一道顺序互换题','fg-go fg-block')}`,chapters[2]);
  window.drawWave($('.cm-wave'))
 }
 function render(id,a,b){
  if(id==='wave')return wave();
  if(id==='swap')return byID.has(a)?checkset(null,byID.get(a)):home();
  if(id==='item')return byID.has(a)?card(byID.get(a)):home();
  const ch=chapters[Number(a)-1];if(!ch)return home();
  const m=ch.mods[Number(b)-1];
  if(id==='checkset'&&m)return checkset(m);
  return id==='module'&&m?renderModule(m):renderUnit(ch)
 }
 return {home,related,render,routes:['unit','module','item','wave','checkset','swap']}
};
