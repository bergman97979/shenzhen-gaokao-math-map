(()=>{
'use strict';
const {cards:allCards,papers:allPapers}=window.SZ, $=s=>document.querySelector(s);
const real=new URLSearchParams(location.search).get('model')!=='prep';
const P=allPapers.filter(p=>real?p.kind==='高考真题':p.year>=2023);
const mapped=new Set(P.flatMap(p=>p.items.flatMap(r=>r.slice(2))));
const C=allCards.filter(c=>real?mapped.has(c.id):!c.legacy);
const G=window.SZ.groups.slice(0,real?9:8);
const otherURL=(hist,path='#map')=>'?model='+(hist?'real':'prep')+(window.studentPractice.library?'&view=teacher':'')+path;
const modeName=real?'历年真题':'课改后备考';
document.body.classList.add(real?'realSet':'prep');
const otherName=real?'课改后备考':'历年真题';
const icons={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6',
 back:'M20 12H4m7-7-7 7 7 7',right:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
 folder:'M3 5h7l2 3h9v12H3z',check:'M4 12l5 5L20 6',x:'M6 6l12 12M6 18 18 6',
 pin:'M6 3h12v18l-6-4-6 4z', print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 link:'M14 3h7v7M21 3 10 14M19 14v6H4V5h6',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v6M12 7h.01',
 g0:'M4 7h16M4 17h16M6 12l4-9m4 18 4-9',
 g1:'M3 3v18h18M6 17C12 17 9 6 20 5',
 g2:'M2 12h20M2 12C5 0 9 0 12 12s7 12 10 0',
 g3:'M4 19h4v-4h5v-5h5V5h3M3 5h5M5.5 2.5v5',
 g4:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 22V12',
 g5:'M2 12h20M12 2v20M21 12a9 6 0 1 1-18 0a9 6 0 1 1 18 0',
 g6:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M7 7h.5M16 16h.5M12 12h.5M7 16h.5M16 7h.5',
 g8:'M3 10a9 9 0 1 1 1.5 7M3 4v6h6m3-3v6l4 2',
 g7:'M4 20V10h3v10zm7 0V4h3v16zm7 0v-7h3v7z',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
};
const I=(key,n=18)=>`<svg class="ico" viewBox="0 0 24 24" width="${n}" height="${n}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const math=s=>esc(s).replace(/\^(?:\(([a-zA-Z0-9＋−+./π -]+)\)|([−-]?(?:[0-9]+(?:\.[0-9]+)?|[a-zA-Z])))/g,(_,a,b)=>'<sup>'+(a||b)+'</sup>').replace(/([₀-₉₊₋ₙₘₖ]+)/g,'<span class="subnum">$1</span>');
const sum=(a,fn)=>a.reduce((n,x)=>n+fn(x),0), uniq=a=>[...new Set(a)], join=(a,f)=>a.map(f).join('');
const indexed=new Map(C.map(c=>[c.id,c])), paper=id=>P.find(p=>p.id===id);
const regular=P.filter(p=>p.complete),strict=regular.filter(p=>p.kind==='高考真题'),city=regular.filter(p=>p.kind==='市级调研'),schoolP=P.filter(p=>p.extra);
const scopes=real?{
 core:['全部真题',strict],
 science:['理科＋统一卷',strict.filter(p=>p.track!=='文科')],
 arts:['文科＋统一卷',strict.filter(p=>p.track!=='理科')],
 first:['2000–06 · 同卷',strict.filter(p=>p.year<=2006)],
 gd:['2007–15 · 广东',strict.filter(p=>p.year>=2007&&p.year<=2015)],
 national:['2016–20 · 全国Ⅰ',strict.filter(p=>p.year>=2016&&p.year<=2020)],
 united:['2021 起 · 新高考',strict.filter(p=>p.year>=2021)],
 course:['2023 起 · 新课程',strict.filter(p=>p.year>=2023)],
 recent:['2024 起 · 19 题',strict.filter(p=>p.year>=2024)]
}:{core:['真题＋深圳调研',regular],strict:['只看高考真题',strict],city:['只看深圳调研',city],recent:['19 题真题',strict.filter(p=>p.year>=2024)]};
const unit=real?'年':'卷',countP=a=>real?uniq(a.map(x=>x.year)).length:a.length;
const entries=sum(P,p=>p.items.length), districts=uniq(P.map(p=>p.district)), methods=sum(C,c=>c.methods.length);
const keyCount=uniq(C.map(c=>c.key)).length;
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replaceAll('正余弦','三角').replaceAll('立几','立体几何').replaceAll('圆锥曲线','解析几何').replaceAll('机率','概率').replaceAll('概率统计','概率').replaceAll('数列求和','求和').replaceAll('求导数','求导').replaceAll('正切函数','正切').replaceAll('点积','数量积').replaceAll('内积','数量积').replaceAll('期望值','期望').replaceAll('均值','平均数').replaceAll('二次项系数','二次项').replaceAll('tan','正切').replaceAll('cos','余弦').replaceAll('sin','正弦').replaceAll('π','pi').replaceAll('−','-').replace(/[\s,。?、·“”^]/g,'');
const idsOf=r=>r.slice(2);
const forms=['解答','单选','多选','填空'];
const baseNo=r=>parseInt(r[0],10);
function format(p,r){
 if(p.formats?.[r[0]])return p.formats[r[0]];
 const [one,many,fill]=p.breaks||(p.year<2024?[8,12,16]:[8,11,14]),n=baseNo(r);
 return n<=one?'单选':n<=many?'多选':n<=fill?'填空':'解答';
}
const serves=({p,rows})=>!form||rows.some(r=>format(p,r)===form);
const picked=c=>c.sources.filter(serves);
const numKey=s=>normalize(s).replace(/[第题()（）.]/g,'');
for(const c of C){
 c.sources=P.map(p=>({p,rows:p.items.filter(r=>idsOf(r).includes(c.id))})).filter(x=>x.rows.length);
 c.school=c.sources.filter(x=>x.p.extra).length;
 c.weight=c.sources.length+c.sources.filter(x=>x.p.featured).length;
 c.search=normalize([G[c.g],c.name,c.topic,c.key,c.note,c.cue,c.q,...c.methods.map(m=>m.title),...c.methods.flatMap(m=>[m.pitfall,...m.risks]),...c.sources.flatMap(x=>[x.p.title,...x.rows.map(r=>r[1])])].join(' '));
}
const u={marks:[]};
const freqs=['待补样本','其他资料','低频','中频','高频'];
let g=-1,topic='',key='',sort='count',s='',level=-1,only=false,scope='core',form='',cur=null,mode='map',target=null,from='',visible=[],focusPaper='',hide=false;
let area='',yr='',kind='',shape='',pq='',dlg=$('#dialog'),timer;
const sample=()=>scopes[scope][1].filter(p=>!form||p.items.some(r=>format(p,r)===form));
const nTotal=()=>countP(sample());
const refsFor=c=>real?picked(c).filter(x=>sample().includes(x.p)):c.sources;
const countedRows=x=>x.rows.filter(r=>!form||format(x.p,r)===form);

function showModels(){
 const path=['papers','big','solve','train','reduce'].includes(mode)?'#'+mode:'#map';
 const pair=[['历年真题','2000–2026','27 年 · 41 份真题'],['课改后备考','2023–2026','真题 · 深圳调研 · 校卷']];
 $('#models').innerHTML=join(pair,([label,years,caption],i)=>`<a class="mdl ${real===(i===0)?'selected':''}" href="${otherURL(i===0,path)}" ${real===(i===0)?'aria-current="page"':''}><span><b>${label}</b> <em>${years}</em></span><small>${caption}</small></a>`)+`<a class="popout" aria-label="另开${otherName}" title="在新窗口打开${otherName}" target="_blank" rel="noopener" href="${otherURL(!real,path)}">${I('link',17)}<span>另开对照</span></a>`;
 const a=$('nav a[href*="#mind"]');
 a.setAttribute('href',real?'#mind':otherURL(true,'#mind'));
 a.innerText=real?'思维导图':'真题导图';
}
function calendar(c){
 if(!real)return '';
 const times=refsFor(c);
 const period=sample().map(x=>x.year);
 const explain=form==='多选'?'仅统计设有多选题的年份。':'同年只计一次。';
 return `<section class="calendar"><div class="row"><b>哪些年份考过</b><small>${explain}点年份看题号</small></div>
 <div class="tiles">${join(Array.from({length:27},(_,i)=>2000+i),y=>{
 let found=times.filter(x=>x.p.year===y);
 let label=found.map(x=>x.p.track+' '+countedRows(x).map(r=>r[0]).join('、')).join(' / ');
 return found.length?ctrl('yearRefs',y,String(y).slice(2),'hit',y+' 年 '+label):`<span class="${period.includes(y)?'absent':'outside'}" title="${y} 年${period.includes(y)?'未见此考法':'不在统计范围'}">${String(y).slice(2)}</span>`
 })}</div></section>`;
}
function yearDialog(y){
 modal(y+' 年 · '+esc(cur.name),join(refsFor(cur).filter(x=>x.p.year===Number(y)),x=>`<section class="source"><div class="row"><a href="#papers/${x.p.id}">${x.p.short} ↗</a>${ext(x.p.url,'看原卷')}</div>${join(countedRows(x),r=>`<p><b>${esc(r[0])} · ${format(x.p,r)}题</b>　${esc(r[1])} ${format(x.p,r)==='解答'?' <a href="#big/'+x.p.id+'/'+baseNo(r)+'">整题拆解 →</a>':''}</p>`)}</section>`));
}
function score(){
 const S=sample(), total=countP(S);
 for(const c of C){
  const src=picked(c);
  c.school=src.filter(x=>x.p.extra).length;
  c.weight=src.length+src.filter(x=>x.p.featured).length;
  c.n=countP(src.filter(x=>S.includes(x.p)).map(x=>x.p));
  c.lv=c.n/total>=.5?4:c.n/total>=.25?3:c.n?2:src.length?1:0;
 }
}
score();
const nameOf=p=>p.short;
function splitStats(c){
 if(real)return '';
 const counted=picked(c).filter(x=>sample().includes(x.p));
 const pieces=[strict,city].map((a,i)=>[i?'深圳调研':'高考真题',counted.filter(x=>a.includes(x.p)).length,sample().filter(p=>a.includes(p)).length]).filter(a=>a[2]);
 return pieces.length>1?'<p class="split">'+pieces.map(([name,v,n])=>name+' '+v+'/'+n).join('　·　')+'</p>':'';
}
const origin=p=>real?p.track:p.extra?(p.featured?'重点校卷':'校卷拓展'):p.complete?p.kind:'调研节选';
const rank=c=>`<span class="badge f${c.lv}">${freqs[c.lv]}</span>`;
const ext=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ${I('link',13)}</a>`;
const ctrl=(action,v,txt,cls='',label='')=>`<button type="button" data-do="${action}" data-v="${esc(v)}" class="${cls}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${txt}</button>`;
const option=(value,label,chosen)=>`<option value="${esc(value)}" ${String(value)===String(chosen)?'selected':''}>${esc(label)}</option>`;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
function modal(title,html){dlg.innerHTML=`<div class="dlgHead"><h2>${title}</h2>${ctrl('close','',I('x'),'tool','关闭')}</div><div class="dlgBody">${html}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function top(){
 showModels();
 $('#about').innerHTML=I('help',16)+'<span>数据说明</span>';$('#about').setAttribute('aria-label','数据说明');
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(mode==='big'?'map':mode)));
 document.body.dataset.mode=mode;
}
function criteria(){return `<select aria-label="统计范围" id="scope">${Object.entries(scopes).map(([k,[n,l]])=>option(k,n+' · '+countP(form?l.filter(p=>p.items.some(r=>format(p,r)===form)):l)+' '+unit,scope)).join('')}</select>`}
function renderMap(){
 $('#main').innerHTML=`<section class="intro"><div><h1>深圳高考数学<span>题型地图</span></h1>
 <p><span class="summaryName">${real?'广东适用 · 27 年真题':'新课程 · 深圳备考'} <i></i></span> ${keyCount} 个知识点 <i></i> ${C.length} 种题型 <i></i> ${methods} 套解法 <i></i> <a href="#reduce">精简备考 · 查代表题与决策树 →</a></p></div>
 <div class="search">${I('search',21)}<input id="search" type="search" autocomplete="off" placeholder="搜题目线索，如「二倍角」「焦点弦」" aria-label="全库搜索" value="${esc(s)}"><kbd>/</kbd></div></section>
 <section class="workspace">
 <aside id="tree" class="panel"></aside>
 <section class="panel results"><div id="filters"></div><div id="list"></div></section>
 <article id="detail" class="panel"></article></section>`;
 draw();
}
function tree(){
 const active=C.filter(c=>(!real||c.n>0)&&(!form||picked(c).length));
 const rows=active.filter(c=>c.g===g);
 $('#tree').innerHTML=`<div class="treeTitle"><h2>知识地图</h2>${ctrl('guide','',I('help',16),'tool','样本与统计说明')}</div>
 <div class="branches">${ctrl('reset','',I('map')+'全部题型<small>'+active.length+'</small>',g<0&&!only?'root current':'root')}
 ${G.map((name,i)=>{
 let on=g===i;
 return `<div class="branch tone${i}">${ctrl('group',i,`<b>${I('g'+i)}</b>${name}<small>${active.filter(c=>c.g===i).length}</small>${I(on?'down':'right',14)}`,'group '+(on?'current':''))}
 ${on?`<div class="topics">${join(uniq(rows.map(c=>c.topic)),t=>{
 const sub=rows.filter(c=>c.topic===t);
 return `<div class="twig">${ctrl('topic',t,esc(t)+'<small>'+sub.length+'</small>',topic===t?'current':'')}${topic===t?'<div class="leaves">'+join(uniq(sub.map(c=>c.key)),k=>ctrl('key',k,esc(k),key===k?'current':''))+'</div>':''}</div>`;
 })}</div>`:''}</div>`
 }).join('')}</div>
 ${ctrl('marks','',I('pin')+'本页收藏<small>'+u.marks.length+'</small>','root bookmark '+(only?'current':''))}
 <div class="treeFoot"><a href="#papers">${I('book',17)} ${real?'27 年 · 41 份真题':strict.length+' 套真题 · '+P.length+' 份资料'} ${I('right',14)}</a>
 ${criteria()}<p>${real?'同年文理卷合计一次。':'同一考法每卷至多一次。'}</p></div>`;
}
function filtered(){
 let words=s.trim().split(/\s+/).map(normalize);
 const rows=C.filter(c=>(!real||c.n>0)&&(!form||picked(c).length)&&(g<0||c.g===g)&&(!topic||c.topic===topic)&&(!key||c.key===key)&&(level<0||c.lv===level)&&(!only||u.marks.includes(c.id))&&words.every(w=>c.search.includes(w)));
 return rows.sort((a,b)=>(sort==='school'?(b.weight-a.weight):0)||(sort==='tree'?0:b.n-a.n||(real?0:picked(b).length-picked(a).length)));
}
function draw(keep=false){
 visible=filtered();
 if(!visible.includes(cur))cur=visible[0];
 tree();const total=nTotal();
 $('#filters').innerHTML=`<div class="row"><h2>${s?'搜索结果':only?'我的收藏':topic||G[g]||'全部题型'}<em>${visible.length}</em></h2>
 <select id="sort" aria-label="题型排序">${option('count','按考频',sort)}${real?'':option('school','名校优先',sort)}${option('tree','知识顺序',sort)}</select></div>
 <div class="examTabs">${join(['',...forms],x=>ctrl('form',x,x?x+'题':'全部',x===form?'on':''))}</div>
 ${real&&form&&form!=='解答'?'<a class="doForm" href="#mind/exam/'+forms.indexOf(form)+'">看'+form+'题真题导图 →</a>':form?'<a class="doForm" href="#big'+({解答:'',单选:'/quick/1',多选:'/quick/9',填空:'/quick/12'})[form]+'">'+(form==='解答'?'看整题拆解':'做一道'+form+'题')+' →</a>':''}
 <div class="chips">${join([[-1,'全部'],[4,'高频'],[3,'中频'],[2,'低频'],...(real?[]:[[1,'其他卷'],[0,'待补']])],([v,l])=>ctrl('lv',v,l,v===level?'chosen':''))}</div>
 <div class="fine">${sort==='school'?'重点校卷计 2 分，其余计 1 分。':''+scopes[scope][0]+' · '+total+' '+unit} ${ctrl('guide','','统计说明 '+I('help',13))}</div>`;
 const old=$('#list').scrollTop;
 $('#list').innerHTML=visible.length?join(visible,c=>`<button class="result ${cur===c?'active':''}" data-do="pick" data-v="${c.id}"><div class="row"><span>${rank(c)} ${c.lv>1?c.n+' / '+total+' '+unit:c.lv?'另见 '+picked(c).length+' 份':'基础拓展'}${sort==='school'?' · 权重 '+c.weight:''}</span><small>${u.marks.includes(c.id)?I('pin',13):''} ${c.methods.length} 种解法</small></div>
 <strong>${esc(c.name)}</strong><p>${esc(c.topic)} · ${esc(c.key)}</p></button>`):`<div class="empty">${!total?'当前所选范围没有这种题类，请切换年份或题类。':'没有符合条件的题型。'}<br>${ctrl('reset','','查看全部','primary')}</div>`;
 $('#list').scrollTop=keep?old:0;
 detail();
}

function method(c,m,i){
 let count=m.risks.length, risk=Math.min(3,count);
 return `<section class="method"><div class="row"><h3><em>${i+1}</em>${esc(m.title)}</h3><span class="risk r${risk}">${['','低','中','高'][risk]}风险 · ${count} 处</span></div>
 <ol>${join(m.steps,t=>'<li>'+math(t)+'</li>')}</ol>
 <div class="danger"><b>易错点</b> ${math(m.pitfall)}</div><div class="fine tags">检查项　${esc(m.risks.join(' · '))}</div>
</section>`;
}
function detail(){
 const box=$('#detail'),c=cur;
 if(!box)return;
 if(!c){box.innerHTML='<div class="empty">选中题型后，这里会显示例题、解法和易错点。</div>';return}
 let path=[G[c.g],c.topic,c.key],marked=u.marks.includes(c.id);
 const siblings=C.filter(x=>x!==c&&x.key===c.key&&(!real||x.n));
 const refs=refsFor(c);
 box.innerHTML=`<div class="detailTop"><div class="bread">${ctrl('back','',I('back',20),'mback','返回列表')}${path.map((x,i)=>ctrl(['group','topicJump','keyJump'][i],x,esc(x))).join(I('right',12))}</div><div class="tools">
 ${ctrl('bookmark',c.id,I('pin',19),'tool '+(marked?'saved':''),marked?'取消收藏':'收藏题型')}${ctrl('print','',I('print',19),'tool','打印这张题型卡')}</div></div>
 <div class="detailBody">
 ${from?ctrl('sourceBack','',I('back',15)+' 返回'+(from.startsWith('#solve')?'解题模型':from.startsWith('#mind')?'思维导图':from.startsWith('#big/quick')?'选择填空':from.startsWith('#big/practice')?'原创综合题':from.startsWith('#big')?'大题拆解':'试卷索引'),'linkBack'):''}
 <div class="heading"><h2>${esc(c.name)}</h2>${rank(c)}</div>
 <div class="keyline">${ctrl('refs','',scopes[scope][0]+(form?' · '+form+'题':'')+' '+c.n+' / '+nTotal()+' '+unit+' · '+refs.length+' 份出处 '+I('down',14))}${'　'+uniq(c.sources.flatMap(({p,rows})=>rows.map(r=>format(p,r)+'题'))).join(' / ')}</div>
 ${cardModels(c.id)}${calendar(c)}${splitStats(c)}<div class="rule"><b>怎么认</b><span>${math(c.cue)}</span></div>
 <details class="note"><summary>知识点　${esc(c.key)}</summary>${math(c.note)}</details>
 <section class="example"><div class="row"><b>同型例题 · 原创</b>${ctrl('hide','',I('eye',16)+(hide?' 查看解法':' 先自己做'))}</div>
 <div class="problem">${math(c.q)}</div>${hide?'':window.exampleFigure(c.id)}</section>
 <div class="solves ${hide?'hidden':''}"><div class="row subhead"><h3>${c.methods.length} 种解法</h3>${ctrl('guide','','按检查项由少到多 '+I('help',14))}</div>
 <div class="methods">${join(c.methods,(m,i)=>method(c,m,i))}</div>
 <div class="check"><div><b>答案</b><span>${math(c.a)}</span></div><div><b>验算</b><span>${math(c.check)}</span></div></div>
 </div>${hide?ctrl('hide','','查看解法与验算','primary reveal'):''}
 ${siblings.length?`<section class="near"><h3>同一知识点，还会怎么问？</h3>${join(siblings,x=>ctrl('near',x.id,esc(x.name)+I('right',16)))}</section>`:''}
 <section id="refs"><h3>试卷出处 <em>${refs.length}</em></h3>
 ${refs.length?join([...refs].sort((a,b)=>(2*Number(serves(b))+Number(sample().includes(b.p)))-(2*Number(serves(a))+Number(sample().includes(a.p)))),({p,rows})=>`<div class="source"><div class="row"><a href="#papers/${p.id}">${nameOf(p)} · ${origin(p)} ${I('right',14)}</a>${ext(p.url,'看原卷')}</div>${join(real?countedRows({p,rows}):rows,([no,desc,...refs])=>`<p><b>${esc(no)} · ${format(p,[no])}题</b> ${esc(desc)} ${format(p,[no])==='解答'&&p.big?.some(b=>Number(b[0])===parseInt(no,10))?'<a href="#big/'+p.id+'/'+parseInt(no,10)+'">整题拆解 →</a>':''}</p>${join(refs.filter(id=>id!==c.id),id=>'<a class="parallel" href="#card/'+id+'">同题还用到 '+esc(indexed.get(id).name)+'</a>')}`)}</div>`):'<p>知识点补充题。已整理的样卷里暂时没有找到同型题。</p>'}
 </section></div>`;
}

function papersPage(){
 let params=[['shape','全部题类',forms.map(t=>t+'题'),shape],['area','全部来源单位',districts,area],['yr','全部年份',uniq(P.map(p=>p.year||'未注明')),yr],['kind',real?'文理卷别':'全部来源',real?['统一卷','理科','文科']:['高考真题','市级调研','调研节选','重点校卷','校卷拓展'],kind]];
 $('#main').innerHTML=`<section class="intro"><div><h1>试卷索引</h1><p>${real?'27 年 · '+strict.length+' 份真题 · '+sum(P,p=>uniq(p.items.map(baseNo)).length)+' 个题号':strict.length+' 套高考真题 · '+city.length+' 套深圳调研整卷 · '+(P.length-regular.length-schoolP.length)+' 份节选 · '+schoolP.length+' 份校卷'} · ${entries} 条题号及小问记录</p></div>
 <div class="search">${I('search',21)}<input type="search" id="paperQuery" aria-label="搜索试卷" placeholder="搜「2026 17」「${real?"2007 理科":"深圳一模"}」或题目线索" value="${esc(pq)}"></div></section>
 <section class="paperGrid"><div class="panel paperMenu"><div class="pickers">${join(params,([id,label,opts,v])=>`<select aria-label="${label}" id="${id}">${option('',label,v)}${join(opts,x=>option(x,x,v))}</select>`)}</div>
 <div id="paperList"></div></div><article class="panel" id="paperView"></article></section>`;
 showPapers();
}
function showPapers(){
 let match=p=>(!area||area===p.district)&&(!yr||yr===String(p.year||'未注明'))&&(!kind||kind===origin(p));
 const terms=pq.trim().split(/\s+/);
 const hits=p=>p.items.filter(r=>(!shape||shape===format(p,r)+'题')&&terms.every(w=>{
   if(/^(?:第)?\d{1,2}(?:[⑴-⒇①-⑳]|\(\d\))?题?$/.test(w)){
      const t=numKey(w),n=numKey(r[0]);return /^\d{1,2}$/.test(t)&&!/[⑴-⒇①-⑳(]/.test(w)?r[0].match(/^\d+/)[0]===t:n===t;
   }
   let v=normalize([p.title,p.short,p.school,p.district,p.kind,origin(p),format(p,r)+'题',p.year,r[0],r[1],...idsOf(r).map(id=>{const c=indexed.get(id);return c.name+c.key+c.topic})].join(''));
   return v.includes(normalize(w));
 }));
 let list=P.filter(p=>match(p)&&hits(p).length);
 if(!list.includes(paper(focusPaper)))focusPaper=list[0]?.id;
 $('#paperList').innerHTML=join(list,p=>`<a href="#papers/${p.id}" class="paperRow ${p.id===focusPaper?'active':''}"><div class="row"><span>${nameOf(p)}</span><small>${origin(p)}</small></div><b>${esc(p.title)}</b><p>${hits(p).length} 条记录 · ${uniq(hits(p).flatMap(idsOf)).length} 种题型</p></a>`)||'<div class="empty">没有匹配的试卷。'+ctrl('clearPaper','','清除筛选','smallBtn')+'</div>';
 let p=paper(focusPaper);
 $('#paperView').innerHTML=p?`<div class="paperHead">${ctrl('backPapers','',I('back')+' 试卷列表','mback')}<div class="row"><span class="badge f2">${origin(p)}</span><span>${p.extraSource?ext(p.extraSource,'补充核对')+'　':''}${p.alt?ext(p.alt,'另一来源')+'　':''}${ext(p.url,'打开原始来源')}</span></div>
 <h2>${esc(p.title)}</h2><p>${esc(p.coverage)}${p.archive?' 原卷链接为公开重排版。':''}</p><p>${sample().includes(p)?'本卷计入当前考频。':'本资料不计入当前考频。'} ${p.kind==='高考真题'?'点开关键步骤看原题思路，':''}点击题型做相关练习。</p>${(p.big||[]).length?'<a class="goBig" href="#big/'+p.id+'">本卷大题拆解 →</a>':''}</div>
 <div class="sheet"><div class="thead"><b>题号</b><b>考法摘要</b><b>对应题型</b></div>
 ${join(hits(p),([no,desc,...ids])=>`<div class="qrow"><b>${esc(no)}<small>${format(p,[no])}题</small>${format(p,[no])==='解答'&&p.big?.some(v=>Number(v[0])===parseInt(no,10))?'<a class="tiny" href="#big/'+p.id+'/'+parseInt(no,10)+'">拆解 ↗</a>':''}</b><span>${esc(desc)}${window.examGuide.link(p.id,no,true)}${rowModels(p,no)}</span><span class="qrefs">${join(ids,id=>`<a href="#card/${id}">${esc(indexed.get(id).name)}</a>`)}</span></div>`)}
</div>`:'<div class="empty">清除筛选或换一个关键词试试。</div>';
 $('#paperView').scrollTop=0;
}
function guide(){
 modal('数据说明',`<div class="read">
 <h3>频率与训练顺序</h3><p>解题模型按完整样本中出现的年数或卷数排序。大题训练另列两套 30 个基础模型，配合推导和逐题切换。统计一题时，要求这道题全部索引记录中标注的模型都在所选范围内。原有的整题和小问粒度不同，覆盖量不能当作得分率。原创题只作练习，草稿不保存。</p><h3>两套题库分开计算</h3>
 <p>「历年真题」收录深圳考生适用的普通高考数学卷。2000–2006 年每年一份，2007–2015 年广东卷、2016–2020 年全国Ⅰ卷均按文、理两份收录，2021–2026 年恢复同卷。共 27 年 41 份，选做题也归入索引。每年只统计一次同一考法，文理卷任一命中即可。可单看文科或理科加同卷年份。导图只从这些真题取材。</p>
 <p>「课改后备考」从 2023 届起算。广东从 2020 年秋季高一开始实施新课程，首届于 2023 年参加高考。新高考于 2021 年实施，数学卷在 2024 年调整为 19 题。默认统计 2023–2026 年 4 份真题和 5 份深圳调研整卷。2023 年二模仅收解答题，2026 年二模部分依据命题说明。两份节选与 9 份校卷供查阅，不计入考频。2023 年一模暂未核齐。</p>
 <p>${ext('https://www.szgm.gov.cn/gmwtjy/gkmlpt/content/8/8982/mpost_8982697.html','广东高中课程实施方案')}　${ext('https://edu.sina.com.cn/exam/2006-08-04/175148985.html','2007 年广东高考方案')}　${ext('https://gzzk.gz.gov.cn/gkck/gkckxx/wjtz/content/post_5085867.html','2016 年起使用全国卷')}　${ext('https://eea.gd.gov.cn/attachment/0/330/330714/2282155.pdf#page=9','广东高考改革说明')}　${ext('https://szeb.sz.gov.cn/attachment/1/1713/1713627/12781791.pdf#page=3','广东 2026 招生规定')}</p>
 <h3>考频怎样读</h3>
 <p>本页为${modeName}，当前选择${scopes[scope][0]}${form?' · '+form+'题':''}，共 ${nTotal()} ${unit}。${join(real?[4,3,2]:[4,3,2,1,0],i=>freqs[i]+' '+C.filter(c=>(!form||picked(c).length)&&c.lv===i).length+' 种　')}</p>
 <p>${real?'同年文理卷按并集合并，分支里依然列明原题出处。点题型卡上的年份可查对应题号。蓝色表示命中，浅灰表示未见该考法，淡色表示不在当前范围。':'每份整卷同一题型最多计一次。只在其余材料出现的列入“其他卷”，没有出处的基础拓展标为“待补样本”。'} 按题类筛选时，只计算设有该类题的${real?'年份':'试卷'}。一道题可对应多种解法。高频占比至少 50%，中频至少 25% 且不足 50%，低频大于 0 且不足 25%。这些比例描述样本，不能预测下一年。</p>
 <h3>从题号到解法</h3>
 <p>试卷索引按原题号检索。大题按整题提供思路，可从考法进入同型例题。题型映射也包含解决原题某一步的方法。所有例题为另编练习，不计入频率。历史专题集中收录旧试卷中的部分考法，备考取舍请参照现行课标。</p>
 <p>2000–2020 年试卷参考 ${ext('https://github.com/deekur/gaokaomath','deekur / gaokaomath')} 的公开重排本（${ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}）。题型、摘要和解法由本项目另行归纳。重排文本可能有符号误差，已识别的差异见单卷说明。${ext('https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html','普通高中课程标准')}</p>
 ${real?'':`
 <h3>名校优先如何排序</h3>
 <p>参考 ${ext('https://www.sz.gov.cn/cn/xxgk/zfxxgj/zwdt/content/post_11470987.html','深圳市 2024 年高中录取标准')} 中列出的四校 AC 类分数线。深圳中学和深圳实验学校高中部为 567 分，深圳外国语学校和深圳市高级中学中心校区为 565 分。这是选样参考，不能代表数学教学水平排名。</p>
 <p>按公开署名选取重点校卷，每份计 2 分。未单列校区的深圳市高级中学按校名选入。另列的高中园、龙华高中部及其他资料每份计 1 分。按所有来源去重计分，仅影响名校排序。校方未逐份确认署名。</p>

 `}
 <h3>方法的失误风险</h3>
 <p>先按解法里需额外留神的环节排序。1 项标低风险，2 项标中风险，3 项及以上标高风险。平级沿用编写顺序。标签来自人工分析，不能换算成百分比。不同方法的难易因人而异。</p>
 <p>本页收藏只在当前页面有效，刷新即清空。无需登录。原卷来源为外部网站，部分只开放预览。</p></div>`);
}

function clearMap(){
 g=-1;topic=key=s=form='';score();level=-1;only=false;cur=null;from='';hide=false;
}
function clearP(){area=yr=kind=shape=pq='';focusPaper=''}
function selectCard(id,savePlace=true){
 const c=indexed.get(id); if(!c)return;
 if(!visible.includes(c)){clearMap();$('#search').value=''}
 cur=c;hide=false;document.body.classList.add('hasCard');
 draw(savePlace);$('#detail').scrollTop=0;
 const active=$('.result.active');
 if(active&&active.offsetParent)active.scrollIntoView({block:'nearest'});
 if(location.hash!=='#card/'+id)history.pushState(null,'','#card/'+id);
 if(innerWidth<=968)window.scrollTo(0,0);
 document.title=c.name+' · 深圳高考数学';
}
function route(){
 const [page,id]=location.hash.slice(1).split('/');
 if(dlg.open)dlg.close();
 if(window.studentPractice.route(page,id,format)){mode='learn';return}
 $('#logo').href='#learn'+(page==='solve'&&modelBy.has(id)?'/'+id:'');
 const ref=page==='big'&&id==='all'?location.hash.split('/')[3]:id;
 if(real&&page==='reduce'&&id==='fresh'){location.replace(otherURL(false,location.hash));return}
 if(real&&page==='train'&&id==='test'){location.replace(otherURL(false,location.hash));return}
 if(!real&&page==='mind'){location.replace(otherURL(true,location.hash));return}
 if(real&&page==='big'&&['practice','quick','city'].includes(id)){location.replace(otherURL(false,location.hash));return}
 if((page==='papers'||page==='big')&&ref&&!paper(ref)&&allPapers.some(p=>p.id===ref)){location.replace(otherURL(!real,location.hash));return}
 if(page==='card'&&id&&!indexed.has(id)&&allCards.some(c=>c.id===id)){location.replace(otherURL(!real,location.hash));return}
 const prev=mode;
 mode=['papers','mind','big','solve','train','reduce'].includes(page)?page:'map';
 document.body.classList.remove('hasCard','hasPaper');top();
 document.title='开卷数学 · '+modeName+' · 深圳高考数学';from='';
 if(mode==='papers'){
   if(id&&paper(id)){if(!document.querySelector('#paperList a[href="#papers/'+id+'"]')&&focusPaper!==id)clearP();focusPaper=id;document.body.classList.add('hasPaper')}
   else clearP();
   papersPage();
   const a=$('.paperRow.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
 }else if(mode==='reduce')compactPage();else if(mode==='train')trainPage();else if(mode==='solve')solvePage(id);else if(mode==='mind')mindPage();else if(mode==='big')bigPage();
 else{
  if(page==='card'&&indexed.has(id)){
   if(real&&prev==='mind'){scope='core';clearMap()}
   if(prev==='mind'&&branchHash.startsWith('#mind/exam/')){form=forms[Number(branchHash.split('/')[2])]||'';score()}
   const link=prev==='papers'?'#papers/'+(focusPaper||''):(prev==='mind'||prev==='big'||prev==='solve')?branchHash:'';
   if(!filtered().includes(indexed.get(id))){clearMap();if(real&&!indexed.get(id).n){scope='core';score()}}
   cur=indexed.get(id);from=link;hide=false;document.body.classList.add('hasCard');renderMap();
   const a=$('.result.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
  }else{clearMap();renderMap()}
 }
 if(mode==='solve'&&id&&id!=='types'&&id!=='common'&&matchMedia('(max-width:960px)').matches)$('#modelDetail')?.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
function refresh(leaf=false){
 const treeY=$('#tree').scrollTop;
 from='';hide=false;cur=null;
 document.body.classList.remove('hasCard');
 if(location.hash!=='#map')history.replaceState(null,'','#map');
 document.title='开卷数学 · '+modeName+' · 深圳高考数学';
 $('#search').value=s;draw();
 if(leaf)$('#tree').scrollTop=treeY;
 const a=$('#tree .leaves .current')||$('#tree .twig .current')||$('#tree .group.current');
 if(leaf&&a&&a.offsetParent&&$('#tree').clientHeight<$('#tree').scrollHeight)a.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]'),anchor=e.target.closest('a');
 if(anchor&&anchor.hash&&anchor.href===location.href&&!anchor.target){e.preventDefault();route();return}
 if(!el)return;
 let v=el.dataset.v,act=el.dataset.do;
 switch(act){
 case 'close':dlg.close();break;
 case 'guide':guide();break;
 case 'form':form=v;score();level=-1;refresh();break;
 case 'reset':clearMap();refresh();break;
 case 'marks':clearMap();only=true;refresh();break;
 case 'group':{
  let to=G.includes(v)?G.indexOf(v):Number(v),same=g===to&&act==='group'&&!G.includes(v)&&!topic;
  const oldForm=form;clearMap();form=oldForm;score();g=same?-1:to;refresh(true);break;
 }
 case 'topic':topic=topic===v?'':v;key=s='';level=-1;refresh(true);break;
 case 'key':key=key===v?'':v;s='';level=-1;refresh(true);break;
 case 'topicJump':case 'keyJump':{
  const c=cur;clearMap();g=c.g;topic=c.topic;if(act==='keyJump')key=c.key;refresh(true);break;
 }
 case 'lv':level=Number(v);refresh();break;
 case 'pick':selectCard(v);break;
 case 'near':{
  const to=indexed.get(v);clearMap();g=to.g;topic=to.topic;key=to.key;$('#search').value='';visible=filtered();selectCard(v,false);break;
 }
 case 'bookmark':{
  const y=$('#detail').scrollTop;
  u.marks=u.marks.includes(v)?u.marks.filter(x=>x!==v):u.marks.concat(v);
  draw(true);if(!cur)document.body.classList.remove('hasCard');$('#detail').scrollTop=y;
  toast(u.marks.includes(v)?'已加入本页收藏':'已取消收藏');break;
 }
 case 'solveAll':{
  let nodes=[...document.querySelectorAll('.original details')],show=nodes.some(d=>!d.open);
  nodes.forEach(d=>{d.open=show});el.textContent=show?'收起解答':'展开全部解答';break;
 }
 case 'print':if(mode==='map'){hide=false;detail()}window.print();break;
 case 'hide':{const box=$('#detail'),pos=box.scrollTop;hide=!hide;detail();box.scrollTop=pos;break;}
 case 'yearRefs':yearDialog(v);break;
 case 'refs':$('#refs').scrollIntoView({behavior:'smooth',block:'start'});break;
 case 'clearPaper':clearP();papersPage();break;
 case 'sourceBack':location.hash=from;break;
 case 'back':document.body.classList.remove('hasCard');history.replaceState(null,'','#map');$('.result.active')?.scrollIntoView({block:'nearest'});break;
 case 'backPapers':document.body.classList.remove('hasPaper');history.replaceState(null,'','#papers');$('.paperRow.active')?.scrollIntoView({block:'nearest'});break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='search'){const val=e.target.value,oldForm=form;clearMap();form=oldForm;score();s=val;refresh()}
 if(e.target.id==='paperQuery'){pq=e.target.value;document.body.classList.remove('hasPaper');showPapers()}
});
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='scope'){scope=value;level=-1;score();if(real&&!filtered().length&&nTotal()){g=-1;topic=key=s='';only=false}refresh()}
 if(id==='sort'){sort=value;refresh()}
 if(id==='bigSelect'){location.hash='#big'+(value?'/'+value:'')}
 if(id==='mindSelect'){location.hash='#mind'+(value?'/'+value:'')}
 if(['area','yr','kind','shape'].includes(id)){
  if(id==='area')area=value;if(id==='yr')yr=value;if(id==='kind')kind=value;if(id==='shape')shape=value;showPapers();
 }
});
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left||e.target===dlg&&e.clientX>dlg.getBoundingClientRect().right)dlg.close()});
document.addEventListener('keydown',e=>{
 if(dlg.open||/INPUT|SELECT/.test(e.target.tagName))return;
 if(e.key==='/'&&$('.search input')){e.preventDefault();$('.search input').focus()}
});
let branchHash='';
const printButton=()=>ctrl('print','',I('print',16)+' 打印本页','smallBtn');
// Model associations on a question are ordered. A type may have other valid approaches.
const {defs,byRow,byCard:methodLinks}=window.SZ.models;
const common=new Set(window.SZ.models.common);
const themes={F:'函数与代数',G:'向量与几何',T:'三角与面积',N:'数列与递推',P:'概率与统计'};
const solveRows=P.flatMap(p=>p.items.filter(r=>format(p,r)==='解答').map(r=>{
 const [ids,hint]=byRow[p.id+':'+r[0]];return {p,r,ids,hint};
}));
const solveCards=uniq(solveRows.flatMap(x=>idsOf(x.r))).map(k=>indexed.get(k));
const byCard=Object.fromEntries(solveCards.map(c=>{
 const uses=solveRows.filter(x=>idsOf(x.r).includes(c.id));
 const ks=uniq(uses.flatMap(x=>x.ids.filter((m,i)=>methodLinks[c.id].includes(m)||(!i&&x.r[2]===c.id))));
 return [c.id,ks];
}));
const sampleN=countP(regular), minUse=Math.ceil(sampleN/5);
const distinct=rows=>countP(uniq(rows.filter(x=>x.p.complete).map(x=>x.p)));
const solveList=uniq(solveRows.flatMap(x=>x.ids)).map(id=>{
 const rows=solveRows.filter(x=>x.ids.includes(id)),first=rows.filter(x=>x.ids[0]===id);
 const cards=solveCards.filter(c=>byCard[c.id].includes(id));
 const [name,cue,expr,how,warn]=defs[id],n=distinct(rows);
 const text=normalize([id,name,cue,expr,how,warn,themes[id[0]],...cards.map(c=>c.name),...rows.map(({p,r,hint})=>p.short+'第'+r[0]+'题 '+r[1]+' '+hint)].join(' '));
 return {id,name,cue,expr,how,warn,rows,first,cards,n,n1:distinct(first),core:n>=minUse,text};
}).sort((a,b)=>b.n-a.n||b.n1-a.n1||a.id.localeCompare(b.id));
const modelBy=new Map(solveList.map(o=>[o.id,o])),mainSet=solveList.filter(o=>o.core);
const countedSolve=solveRows.filter(x=>x.p.complete),starts=countedSolve.filter(x=>modelBy.get(x.ids[0]).core);
const solveLabel=['怎么识别','用什么公式','怎么操作','怎么避免失误'];
const solverMenu=()=>`<div class="actions"><a href="#train">先学路线 →</a>${real?'<a href="#mind/solve">模型导图</a>':''}<a href="#solve/types">考法对照表</a>${printButton()}</div>`;
function learnPath(keys,here='',seq=true){
 return `<span class="mPath">${keys.map((k,i)=>`${i&&seq?'<i>→</i>':''}${k===here?'<b>'+k+' '+esc(defs[k][0])+'</b>':'<a href="#solve/'+k+'">'+k+' '+esc(defs[k][0])+'</a>'}`).join('')}</span>`;
}
const cardModels=k=>solveCards.some(c=>c.id===k)?`<div class="mBridge"><strong>大题解题模型</strong>${learnPath(byCard[k],'',false)}</div>`:'';
function sourceNote(p,no){
 return p.id==='sg'&&[15,16,17,18].includes(parseInt(no,10))?'<small class="caution">该校卷部分公式或图形缺失，按现有题面与解析列式，具体条件请核对原卷。</small>':'';
}
function rowModels(p,no,show=false){
 const key=p.id+':'+no,data=byRow[key],review=window.SZ.review;
 const note=review.notes[p.id+':'+parseInt(no,10)];
 if(!data)return review.tips[key]?`<details class="rv-check"><summary>真题关键步骤</summary><p>${math(review.tips[key])}${note?' '+esc(note):''}</p></details>`:'';
 const [keys,hint]=data;
 return `<details class="mBridge" ${show?'open':''}><summary>${review.tips[key]?'真题关键步骤 · ':''}${keys.length>1?'先后用 '+keys.join(' → '):'套用 '+keys[0]} · ${esc(defs[keys[0]][0])}</summary>
 <span class="mHint">${math(hint)}${note?esc(note):''}${sourceNote(p,no)}</span>${learnPath(keys)}</details>`;
}
function rowSample({p,r,ids,hint},id){
 const deep=p.big?.some(b=>Number(b[0])===baseNo(r)),url=deep?'#big/'+p.id+'/'+baseNo(r):'#papers/'+p.id;
 return `<section class="worked"><div><a href="${url}">${esc(p.short)} · 第 ${esc(r[0])} 题 ↗</a>${p.complete?'':'<small>补充样本</small>'}<a class="checkQ" href="#card/${r[2]}">${esc(indexed.get(r[2]).name)}</a></div>
 <h4>${math(r[1])}</h4>${window.examGuide.link(p.id,r[0],true)}<p><strong>代入</strong>${math(hint)}</p>${sourceNote(p,r[0])}${!id||ids.length>1?learnPath(ids,id):''}</section>`;
}
function priorityNote(){
 return `<details class="mNote"><summary>优先级怎么算</summary><div>在${real?'27 年真题里，同年文理卷合算一年':'4 份真题和 5 份深圳市级调研整卷里，每卷只算一次'}。同一模型在至少五分之一的样本中用过就列入先学，即 ≥ ${minUse} ${unit}。“共同”是两套先学名单的交集，包含在先学组内。先按使用${real?'年份数':'卷数'}排序，再看作为第一步的${real?'年份数':'卷数'}。${real?'历年选做题也算在内，现行备考请切到右侧题库。':'节选与校卷只作例题。'}<br>按所选解法，先学组能给出 ${starts.length} / ${countedSolve.length} 条整卷大题记录的第一步。记录有整题也有小问，后续可能还要接其他模型。这个比例只描述样本，不能换算成得分。</div></details>`;
}
let findModel='',shelf='core',domain='',typeQuery='',typeDomain='',selfTest=false,chosen='';
function modelFilters(){
 return solveList.filter(o=>(!domain||o.id[0]===domain)&&(findModel?o.text.includes(normalize(findModel)):shelf==='all'||(shelf==='shared'?common.has(o.id):(shelf==='core')===o.core)));
}
const domainOptions=v=>option('','全部专题',v)+join(Object.keys(themes),x=>option(x,themes[x],v));
function drawShelf(keep=false){
 const list=modelFilters(),box=$('#modelList'),topY=box.scrollTop;
 box.innerHTML=join(list,o=>`<a class="mItem ${o.id===chosen?'active':''}" href="#solve/${o.id}"><span>${o.id}</span><b>${esc(o.name)}</b><small>${o.n?o.n+' '+unit:'补充'}</small></a>`)||'<div class="empty">未匹配到模型。可换个关键词或清除筛选。</div>';
 $('#mN').textContent=list.length+' 个';
 document.querySelectorAll('.mTabs button').forEach(b=>b.setAttribute('aria-pressed',String(!findModel&&b.dataset.tab===shelf)));
 if(keep)box.scrollTop=topY;
 const current=box.querySelector('.active');
 if(current&&(current.offsetTop<box.scrollTop||current.offsetTop+current.clientHeight>box.scrollTop+box.clientHeight))box.scrollTop=current.offsetTop-box.clientHeight/3;
 return list;
}
function contentFor(o,list){
 const {id,name,cards,rows,first,n,cue,expr,how,warn}=o;
 const examples=[...first,...rows.filter(x=>x.ids[0]!==id)].sort((a,b)=>Number(b.p.complete)-Number(a.p.complete));
 // Start with contrasting prompts where possible. Do not count repeats of a shared paper as new examples.
 const a=examples[0], b=examples.find(x=>x.p!==a.p&&x.r[2]!==a.r[2]&&indexed.get(x.r[2]).g!==indexed.get(a.r[2]).g)
   ||examples.find(x=>x.r[2]!==a.r[2]&&x.p!==a.p)||examples[1];
 const front=[a,b].filter(Boolean),more=examples.filter(x=>!front.includes(x));
 const i=list.indexOf(o);
 const sibling=(j,label)=>list[j]?`<a href="#solve/${list[j].id}">${label} · ${list[j].id}</a>`:'<span></span>';
 return `<div class="mTop"><span>${themes[id[0]]}　/　${common.has(id)?'两套先学':o.core?'先学':'专项'}　·　${n?n+' / '+sampleN+' '+unit:'仅补充卷'}</span><button id="mTest">${selfTest?'显示公式和步骤':'遮住公式和步骤'}</button></div>
 <h2><em>${id}</em>${esc(name)}</h2>
 <div class="mFour">${join([cue,expr,how,warn],(s,i)=>`<section><b>${solveLabel[i]}</b><div>${math(s)}</div></section>`)}</div>
 ${trainingLink(id)}<div class="howLinks"><a href="#reduce/tree/${id}">看选择 ${id} 的判断过程 →</a><a href="#reduce/mini/${id}">独立做一道辨别题 →</a></div><div class="mNav">${sibling(i-1,'← 上一个')}<a href="#solve/types/${id}">对照 ${cards.length} 种考法</a>${sibling(i+1,'下一个 →')}</div>
 <section class="mExamples"><div class="row"><h3>${rows.length>1?'换个问法，怎样代入':'这道题怎样代入'}</h3><small>${rows.length} 条 · ${first.length} 条先用它</small></div>
 ${join(front,x=>rowSample(x,id))}
 ${more.length?`<details class="mMore"><summary>查看其余 ${more.length} 条应用</summary>${join(more,x=>rowSample(x,id))}</details>`:''}</section>`;
}
function openChosen(o,list){
 const t=$('#modelDetail');
 t.classList.toggle('recall',selfTest);
 t.innerHTML=o?contentFor(o,list):'<div class="empty">试试「弦长」「极值点」或「递推」。</div>';
 document.title=(o?o.id+' '+o.name:'解题模型')+' · '+modeName;
 if(!o)return;
 $('#mTest').onclick=()=>{selfTest=!selfTest;t.classList.toggle('recall',selfTest);$('#mTest').textContent=selfTest?'显示公式和步骤':'遮住公式和步骤'};
}
function solvePage(id){
 branchHash=location.hash;
 if(id==='types')return typesPage(branchHash.split('/')[2]);
 if(id&&!modelBy.has(id)&&Object.hasOwn(defs,id)){location.replace(otherURL(!real,location.hash));return}
 if(id==='common'){shelf='shared';findModel=domain='';selfTest=false;id=modelFilters()[0].id}
 if(!id){shelf='core';findModel=domain='';selfTest=false}
 let o=modelBy.get(id)||mainSet[0];chosen=o.id;
 if(!modelFilters().includes(o)){shelf=o.core?'core':'extra';domain=findModel=''}
 branchHash='#solve/'+chosen;
 $('#main').innerHTML=`<section class="intro mIntro"><div><h1>解题模型<span>解答题</span></h1>
 <p>${solveCards.length} 种考法 → ${solveList.length} 个模型　先学 ${mainSet.length} 个，剩下 ${solveList.length-mainSet.length} 个按需查。</p></div>${solverMenu()}</section>
 <section class="mGrid"><aside class="panel mAside"><div class="mFilter">
 <div class="search">${I('search',18)}<input id="mQuery" type="search" value="${esc(findModel)}" placeholder="搜全部模型、题目线索或年份" aria-label="搜索所有模型"></div>
 <div class="mTabs">${join([['core','先学 '+mainSet.length],['shared','共同 '+common.size],['extra','专项 '+(solveList.length-mainSet.length)],['all','全部 '+solveList.length]],([v,t])=>`<button data-tab="${v}">${t}</button>`)}</div>
 <div class="row"><select id="mDomain" aria-label="模型专题">${domainOptions(domain)}</select><small id="mN"></small>${priorityNote()}</div>
 </div><div id="modelList"></div></aside>
 <article class="panel" id="modelDetail"></article></section>`;
 const update=(keep=false)=>{let list=modelFilters();chosen=keep&&list.includes(modelBy.get(chosen))?chosen:list[0]?.id||'';
   drawShelf(keep);openChosen(modelBy.get(chosen),list);branchHash='#solve'+(chosen?'/'+chosen:'');history.replaceState(null,'',branchHash)};
 $('#mQuery').oninput=e=>{findModel=e.target.value;update()};
 $('#mDomain').onchange=e=>{domain=e.target.value;update()};
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{shelf=b.dataset.tab;domain=findModel=$('#mQuery').value=$('#mDomain').value='';update(true);if(shelf==='shared'){history.replaceState(null,'','#solve/common');branchHash='#solve/common'}});
 const l=drawShelf();openChosen(o,l);
}
function typesPage(which){
 if(which&&modelBy.has(which))typeDomain=which;else typeDomain='';
 typeQuery='';
 document.title='考法对照表 · '+modeName;
 $('#main').innerHTML=`<section class="intro mIntro"><div><h1>考法对照表<span>解答题</span></h1><p>${solveRows.length} 条整题与小问记录 · 用考法查模型，再展开逐题对照看代入步骤。</p></div><div class="actions"><a href="#solve">← 解题模型</a>${printButton()}</div></section>
 <section class="panel typePanel"><div class="typeTools"><div class="search">${I('search')}<input type="search" id="typeQuery" placeholder="搜考法、模型或年份" aria-label="查询考法"></div>
 <select id="typeSelect" aria-label="按解题模型筛选">${option('','全部模型',typeDomain)}${join([...solveList].sort((a,b)=>a.id.localeCompare(b.id)),o=>option(o.id,o.id+' '+o.name,typeDomain))}</select><small id="typeCount"></small></div><div id="typeList"></div></section>`;
 function drawTypes(){
  const ls=solveCards.map(c=>({c,rr:solveRows.filter(x=>idsOf(x.r).includes(c.id)&&(!typeDomain||x.ids.includes(typeDomain))),ks:typeDomain?byCard[c.id].filter(k=>k===typeDomain):byCard[c.id]}))
   .filter(({c,rr,ks})=>(!typeDomain||ks.includes(typeDomain))&&rr.length&&normalize([c.name,c.cue,c.key,...ks,...ks.map(k=>defs[k][0]),...rr.map(x=>x.p.short+x.r[1])].join(' ')).includes(normalize(typeQuery)))
   .sort((a,b)=>distinct(b.rr)-distinct(a.rr)||b.rr.length-a.rr.length||a.c.id.localeCompare(b.c.id));
  $('#typeCount').textContent=ls.length+' / '+solveCards.length+' 种考法';
  $('#typeList').innerHTML=join(ls,({c,rr,ks})=>`<div class="typeRow"><div><a href="#card/${c.id}">${esc(c.name)} ↗</a><small>${esc(c.key)}</small></div>${learnPath(ks,'',false)}<details><summary>逐题对照 · ${rr.length} 条</summary>${join(rr,x=>rowSample(x,''))}</details></div>`)||'<div class="empty">没有相符的考法。</div>';
 }
 $('#typeSelect').onchange=e=>{typeDomain=e.target.value;branchHash='#solve/types'+(typeDomain?'/'+typeDomain:'');history.replaceState(null,'',branchHash);drawTypes()};
 $('#typeQuery').oninput=e=>{typeQuery=e.target.value;drawTypes()};
 drawTypes();
}

function solveMind(which){
 const theme=Object.hasOwn(themes,which)?which:'',title=themes[theme]||'真题解题模型';
 const blocks=theme?[['先学',true],['专项',false]].map(([label,core])=>({label,list:solveList.filter(o=>o.id[0]===theme&&o.core===core),link:'#mind/solve',tone:core?1:3})):
 Object.entries(themes).map(([k,label],i)=>({label,list:solveList.filter(o=>o.id[0]===k),link:'#mind/solve/'+k,tone:[1,4,2,3,6][i]}));
 const shown=blocks.filter(b=>b.list.length);
 const split=theme?1:2;
 const wing=(ls,i)=>`<div class="wing w${i}">${join(ls,b=>`<section class="limb tone${b.tone}"><a class="fork" href="${b.link}"><span>${b.label}<small>${b.list.length} 个模型</small></span></a><div class="tips">${join(theme?b.list:b.list.slice(0,3),o=>`<div><a href="#solve/${o.id}">${o.id}　${esc(o.name)}</a></div>`)}${theme?'':'<div><a class="more" href="'+b.link+'">展开全部 '+b.list.length+' 个 →</a></div>'}</div></section>`)}</div>`;
 document.title=title+' · 解题模型导图';
 $('#main').innerHTML=`<section class="intro mIntro"><div><h1>思维导图<span>解题模型</span></h1><p>2000–2026 · 仅高考真题　${theme?'点模型看公式与原题。':'每支先列使用年份最多的三个模型，点分支查看全部。'}</p></div><div class="actions"><a href="#solve">解题模型</a>${printButton()}</div></section><div class="mind panel"><div class="crumb"><div class="pathSwitch"><a href="#mind">按知识点</a><a href="#mind/exam">按卷面题型</a><a href="#mind/solve" class="on">按解题模型</a></div><a href="#mind/solve">模型总览</a>${theme?'<span>'+title+'</span>':''}</div><div class="atlas ${shown.length===1?'one':''}"><div class="hub"><b>${title}</b>${theme?'<a href="#mind/solve">← 返回总览</a>':'<span>'+solveList.length+' 个模型 · 5 个分支</span>'}</div>${wing(shown.slice(0,split),0)}${shown.length>split?wing(shown.slice(split),1):''}</div></div>`;
}

function mindPage(){
 branchHash=location.hash;
 if(branchHash.split('/')[1]==='solve')return solveMind(branchHash.split('/')[2]);
 const exam=branchHash.split('/')[1]==='exam';
 const idx=branchHash.split('/').slice(exam?2:1).map(v=>/^[0-9]+$/.test(v)?Number(v):-1);
 const root={label:exam?'高考卷面题型':'深圳高考数学',path:exam?'#mind/exam':'#mind',list:exam?C.filter(c=>c.sources.length):C,depth:0,group:-1};
 function kids(n){
   if(n.depth===5)return [];
   if(n.depth===4)return n.list[0].methods.map(m=>({label:m.title,path:'#card/'+n.list[0].id,list:n.list,group:n.group,depth:5}));
   if(exam&&!n.depth)return forms.map((f,i)=>({label:f+'题',path:'#mind/exam/'+i,list:n.list.filter(c=>c.sources.some(({p,rows})=>rows.some(r=>format(p,r)===f))),group:[1,0,2,3][i],depth:1}));
   let prop=(exam?['','g','key','name']:['g','topic','key','name'])[n.depth];
   return uniq(n.list.map(c=>c[prop])).map((v,i)=>{
     let list=n.list.filter(c=>c[prop]===v);
     return {label:prop==="g"?G[v]:v,path:n.depth===3?'#card/'+list[0].id:n.path+'/'+i,list,group:list[0].g,depth:n.depth+1}
   });
 }
 let chain=[root],node=root;
 for(let i of idx.slice(0,3)){
  let cur=kids(node)[i];if(!cur)break;
  chain.push(cur);node=cur;
 }
 const branches=kids(node);
 const bySide=[[],[]];
 const estimate=b=>Math.max(2,Math.min(6,kids(b).length));
 let targetLength=Math.ceil(sum(branches,estimate)/2);
 let total=0;
 branches.forEach((b,i)=>{
  const side=total>=targetLength||i===branches.length-1&&i!==0?1:0;total+=estimate(b);
  bySide[side].push(b);
 });
 const branch=b=>{
   const leaves=kids(b),more=node.depth===1&&leaves.length>6;
   return `<section class="limb tone${b.group}"><a href="${b.path}" class="fork">${node.depth===0&&!exam?I('g'+b.group):''}<span>${esc(b.label)}<small>${b.depth===4?b.list[0].methods.length+' 种解法':b.list.length+' 种题型'}</small></span></a>
    <div class="tips">${join(more?leaves.slice(0,5):leaves,t=>`<div><a href="${t.path}">${esc(t.label)}</a></div>`)}${more?'<div><a class="more" href="'+b.path+'">展开全部 '+leaves.length+' 个知识点</a></div>':''}</div></section>`;
 };
 const board=n=>`<div class="wing w${n}">${join(bySide[n],branch)}</div>`;
 const note=['先选一个分支，再逐层点到具体解法。','选择专题或知识点，继续看它会怎么考。','点知识点看全部问法，点题型直接看解法。',node.list[0].note][node.depth];
 document.title=node.label+' · 思维导图';
 $('#main').innerHTML=`<section class="intro"><div><h1>思维导图<span>${['总览','专题','知识点','题型与解法'][node.depth]}</span></h1><p>2000–2026 · 仅高考真题　${exam&&!node.depth?"同一考法可能出现在不同题类。":esc(note)}</p></div>
 <div class="actions"><select id="mindSelect" aria-label="选择分支">${exam?option('exam','全部卷面题型',idx.length?'':'exam')+join(forms,v=>option('exam/'+forms.indexOf(v),v+'题','exam/'+idx[0])):option('','深圳高考数学',node.group<0?'':'x')+join(G,(v)=>option(G.indexOf(v),v,node.group))}</select>${printButton()}</div></section>
 <div class="mind panel">
 <div class="crumb"><div class="pathSwitch"><a href="#mind" class="${exam?'':'on'}">按知识点</a><a href="#mind/exam" class="${exam?'on':''}">按卷面题型</a><a href="#mind/solve">按解题模型</a></div>${join(chain,v=>'<a href="'+v.path+'">'+esc(v.label)+'</a>')}<small>${uniq(node.list.map(v=>v.key)).length} 个知识点 · ${node.list.length} 种题型 · ${sum(node.list,c=>c.methods.length)} 种解法</small></div>
 <div class="atlas ${bySide[1].length?'':'one'}"><div class="hub"><b>${esc(node.label)}</b>${node.depth?'<a href="'+chain[chain.length-2].path+'">← 返回上层</a>':'<span>'+branches.length+' 个分支</span>'}</div>${board(0)}${bySide[1].length?board(1):''}</div></div>`;
}
function switchTab(practice){
 if(real)return '<div class="drillTab"><a class="on" href="#big">历年真题大题</a><a href="#mind/exam/0">解答题导图 ↗</a></div>';
 return `<div class="drillTab"><a class="${practice?'':'on'}" href="#big">试卷大题</a><a class="${practice===true?'on':''}" href="#big/practice/1">原创综合题</a><a class="${practice==='quick'?'on':''}" href="#big/quick/1">选择填空</a></div>`;
}
function originalPage(no){
 const tasks=window.SZ.practice, ix=Number(no)-1, t=tasks[ix]||tasks[0], seq=tasks.indexOf(t)+1;
 document.title=t.title+' · 原创综合题';
 $('#main').innerHTML=`<section class="intro"><div><h1>原创综合题<span>分步练习</span></h1>
 <p>${tasks.length} 道整题 · ${sum(tasks,x=>x.parts.length)} 个小问。先写出解答，再逐问展开核对。原创练习不计入考频。</p></div>
 <div class="actions"><a href="#map">返回题型地图</a>${printButton()}</div></section>
 <section class="paperGrid bigGrid"><div class="panel bigMenu">${switchTab(true)}
 <div class="bigList">${tasks.map((q,i)=>`<a class="paperRow ${q===t?'active':''}" href="#big/practice/${i+1}"><small>${q.topic} · 练习 ${String(i+1).padStart(2,'0')}</small><b>${esc(q.title)}</b></a>`).join('')}</div></div>
 <article class="panel bigView original"><div class="row"><span>${t.topic} · 练习 ${seq} / ${tasks.length}</span>${ctrl('solveAll','','展开全部解答','smallBtn')}</div>
 <h2>${esc(t.title)}</h2>
 <p class="stem">${math(t.stem)}</p>
 ${t.parts.map(([q,a,cid],j)=>`<section class="subtask"><p><b>（${j+1}）</b>${math(q)}</p>
 <details><summary>查看第 ${j+1} 问解答</summary><div>${math(a)}</div><a href="#card/${cid}">相关方法 · ${esc(indexed.get(cid).name)} ↗</a></details></section>`).join('')}
 <details class="alternative"><summary>换一种思路，检查易错点</summary><div>${math(t.alt)}</div><div class="danger"><b>易错点</b> ${math(t.risk)}</div></details>
 <div class="row prevNext">${seq>1?'<a href="#big/practice/'+(seq-1)+'">← 上一题</a>':'<a href="#big">试卷大题</a>'}${seq<tasks.length?'<a href="#big/practice/'+(seq+1)+'">下一题 →</a>':'<a href="#mind/exam">卷面题型导图 →</a>'}</div></article></section>`;
 const active=$('.bigList .active'),list=$('.bigList');
 if(active){list.scrollTop=active.offsetTop-list.offsetTop-list.clientHeight/3;list.scrollLeft=active.offsetLeft-list.offsetLeft-10}
}

function quickPage(no){
 const items=window.SZ.quick, ix=items[Number(no)-1]?Number(no)-1:0;
 const [cid,q,opts,answer,why]=items[ix],typ=i=>i<8?'单选题':i<11?'多选题':'填空题';
 document.title=typ(ix)+' · 第 '+(ix+1)+' 题';
 $('#main').innerHTML=`<section class="intro"><div><h1>选择与填空<span>专项自测</span></h1><p>8 道单选 · 3 道多选 · 3 道填空。均为原创练习，作答结果不保存。</p></div>
 <div class="actions"><a href="#map">返回题型地图</a></div></section>
 <section class="paperGrid bigGrid"><div class="panel bigMenu">${switchTab('quick')}
 <div class="bigList">${items.map(([k],j)=>`<a class="paperRow ${ix===j?'active':''}" href="#big/quick/${j+1}"><small>${typ(j)} · 第 ${j+1} 题</small><b>${esc(indexed.get(k).key)}</b></a>`).join('')}</div></div>
 <article class="panel bigView original"><div class="row"><span>${typ(ix)} · 第 ${ix+1} 题</span><span>${ix<8?'只有一项正确':ix<11?'选出所有正确选项':'填入计算结果'}</span></div>
 <h2 style="font-size:21px">${math(q)}</h2>
 <form id="quiz">
 ${opts.length?opts.map((v,j)=>`<label class="choose"><input type="${ix<8?'radio':'checkbox'}" name="pick" value="${'ABCD'[j]}"><b>${'ABCD'[j]}</b>${math(v)}</label>`).join(''):'<input aria-label="填空答案" class="fill" inputmode="numeric" name="pick" autocomplete="off" placeholder="请填整数">'}
 <button class="primary">核对答案</button></form>
 <div id="feedback" aria-live="polite"></div>
 <div class="row prevNext">${ix>0?'<a href="#big/quick/'+ix+'">← 上一题</a>':'<a href="#map">返回题型地图</a>'}${ix+1<items.length?'<a href="#big/quick/'+(ix+2)+'">下一题 →</a>':'<a href="#big/practice/1">继续练习综合题 →</a>'}</div></article></section>`;
 const active=$('.bigList .active'),list=$('.bigList');
 list.scrollTop=active.offsetTop-list.offsetTop-list.clientHeight/3;list.scrollLeft=active.offsetLeft-list.offsetLeft-10;
 $('#quiz').oninput=()=>{$('#feedback').textContent=''};
 $('#quiz').onsubmit=e=>{
   e.preventDefault();
   const out=$('#feedback'),v=new FormData(e.target).getAll('pick').join('').normalize('NFKC').trim();
   if(!v){out.textContent='请先作答。';return}
   const ok=opts.length?v===answer:/^[+-]?\d+$/.test(v)&&Number(v)===Number(answer);
   out.innerHTML=`<div class="${ok?'check':'danger'}"><b>${ok?'回答正确':'再检查一下'}　答案为 ${answer}</b><div>${math(why)}</div><a href="#card/${cid}">比较解法 · ${esc(indexed.get(cid).name)} ↗</a></div>`;
 };
}

function bigPage(){
 branchHash=location.hash;
 const [_,id,no,pid]=branchHash.split('/');
 if(id==='practice')return originalPage(no);
 if(id==='quick')return quickPage(no);
 const set=P.filter(p=>p.big?.length).sort((a,b)=>(a.kind!==b.kind?Number(b.kind==='高考真题')-Number(a.kind==='高考真题'):b.year-a.year||a.id.localeCompare(b.id)));
 const p=paper(id)?.big?.length?paper(id):null;
 const areas=G.map((n,i)=>'g'+i), area=areas.indexOf(id),selected=p?p.id:area<0?(id==='city'||id==='true'?id:''):id;
 const large=set.flatMap(s=>s.big.map(([n,title,first,next,check])=>({s,n,title,first,next,check,rows:s.items.filter(r=>baseNo(r)===Number(n))})));
 let matches=large.filter(x=>p?x.s===p:area>=0?x.rows.some(r=>idsOf(r).some(k=>indexed.get(k).g===area)):id==='city'?x.s.kind==='市级调研':id==='true'?x.s.kind==='高考真题':true);
 const cur=matches.find(x=>String(x.n)===no&&(!pid||x.s.id===pid))||matches[0];
 if(!cur){$('#main').innerHTML='<div class="empty">暂未选到大题。<a href="#big">查看全部大题</a></div>';return}
 const {s,n,title,first,next,check,rows}=cur;
 document.title=s.short+' · 第'+n+'题 · 大题拆解';
 $('#main').innerHTML=`<section class="intro"><div><h1>解答题<span>整题拆解</span></h1><p>${large.length} 道大题 · 先看整题怎么走，再点进每一问比较方法。</p></div>
 <div class="actions"><a href="#solve">查看解题模型</a>${printButton()}</div></section>
 <section class="paperGrid bigGrid"><div class="panel bigMenu">
 ${switchTab(false)}<div class="bigOption"><select id="bigSelect" aria-label="按试卷或专题筛选大题">
 ${option('','全部大题',selected)}${real?'':option('true','高考真题 · 2023 起',selected)+option('city','全部深圳调研',selected)}
 <optgroup label="按涉及的知识分支">${join(areas,v=>option(v,G[areas.indexOf(v)],selected))}</optgroup>
 <optgroup label="按试卷">${join(set,v=>option(v.id,v.short,selected))}</optgroup></select><small>${matches.length} 道</small></div>
 <div class="bigList">${join(matches,x=>`<a class="paperRow ${x===cur?'active':''}" href="#big/${selected||'all'}/${x.n}/${x.s.id}"><small>${esc(x.s.short)} · 第 ${x.n} 题</small><b>${esc(x.title)}</b></a>`)}</div></div>
 <article class="panel bigView"><div class="row"><span>${esc(s.short)} · 第 ${n} 题</span>${ext(s.url,'看原卷')}</div>
 <h2>${esc(title)}</h2>
 ${s.complete?`<div class="howLinks"><a href="#train/path/${s.id}:${n}">逐问练习模型切换 →</a>${originalAt(s.id+":"+n)?`<a href="${urlTest(originalAt(s.id+":"+n))}">练一道同类原创题 ↗</a>`:""}</div>`:""}
 <div class="steps">${join([['第一步',first],['往下做',next],['检查与换路',check]],([label,copy])=>`<div><b>${label}</b><p>${math(copy)}</p></div>`)}</div>
 <h3>${rows.length>1?'分小问看解法':'这道题用到的方法'}</h3>
 ${join(rows,([name,txt,...keys])=>`<div class="piece"><b>${esc(name)}</b><section><p>${esc(txt)}</p>${window.examGuide.link(s.id,name,true)}${join(keys,k=>`<a href="#card/${k}">${esc(indexed.get(k).name)} <small>${indexed.get(k).methods.length} 种解法</small></a>`)}${rowModels(s,name,true)}</section></div>`)}
 <a class="goBig" href="#papers/${s.id}">查看本卷所有题号 →</a></article></section>`;
 const active=$('.bigList .active'),list=$('.bigList');
 if(active){list.scrollTop=active.offsetTop-list.offsetTop-list.clientHeight/3;list.scrollLeft=active.offsetLeft-list.offsetLeft-10}
}

// Study routes are independent of the frequency filter on the model reference pages.
const training=window.SZ.training, curriculum=training[real?'real':'prep'];
const basics=curriculum.base, buildOn=curriculum.extra, fullPath=[...basics,...buildOn], oldPriority=mainSet.map(o=>o.id);
const mName=id=>defs[id][0], mTag=(k,isRoot=false)=>`<a class="mtag ${isRoot?'org':''}" href="#solve/${k}"><b>${k}</b> ${esc(mName(k))}</a>`;
const derivesOf=k=>buildOn.filter(t=>training.derive[t][0].includes(k));
const routeCases=regular.flatMap(p=>p.big.map(([n,title])=>{
 const key=p.id+':'+n,rows=solveRows.filter(x=>x.p===p&&baseNo(x.r)===Number(n)),ids=rows.flatMap(x=>x.ids),need=uniq(ids);
 const pairs=uniq(ids.slice(1).map((k,i)=>ids[i]+' '+k).filter(k=>k.split(' ')[0]!==k.split(' ')[1]));
 return {p,n,key,title,rows,ids,pairs,need,old:need.filter(k=>!oldPriority.includes(k)),miss:need.filter(k=>!fullPath.includes(k)),uses:need.filter(k=>buildOn.includes(k))};
}));
const originalAt=key=>training.drills.findIndex(t=>t.source===key)+1;
const paired=Object.entries(training.pairs).map(([k,[title,note]])=>({k,title,note,items:routeCases.filter(x=>x.pairs.includes(k))})).filter(v=>v.items.length).sort((a,b)=>b.items.length-a.items.length);
const urlTest=(n=1)=>real?otherURL(false,'#train/test/'+n):'#train/test/'+n;
const qLink=t=>`<a class="qLink" href="#train/path/${t.key}">${esc(t.p.short)} · 第 ${t.n} 题 ↗</a>`;
const trainTab=(view,txt,on)=>`<a class="${view===on?'chosen':''}" href="${view==='test'?urlTest():'#train'+(view?'/'+view:'')}">${txt}</a>`;
function trainHeader(view){
 document.title=({path:'组合切换',test:'原创盲练',derive:'公式推导'}[view]||'大题训练')+' · '+modeName;
 return `<section class="trainHead"><div><h1>大题训练</h1><p>${real?'27 年 · 41 份高考真题':'2023–2026 · 4 份高考真题与 5 份深圳调研整卷'}</p></div>
 <div class="trainTabs">${trainTab('','先学 30',view)}${trainTab('derive','公式推导',view)}${trainTab('path','组合切换',view)}${trainTab('test',real?'原创盲练 ↗':'原创盲练',view)}</div></section>`;
}
function trainingLink(k){
 const targets=derivesOf(k),isBranch=buildOn.includes(k);
 const refs=routeCases.filter(t=>t.need.includes(k));
 if(!refs.length&&!targets.length&&!isBranch)return '';
 return `<div class="howLinks">${isBranch?`<a href="#train/derive/${k}">从 ${training.derive[k][0].join('、')} 推出这一步 →</a>`:''}${join(targets,id=>`<a href="#train/derive/${id}">推导 ${id} · ${esc(mName(id))} →</a>`)}${refs.length?`<a href="#train/path/${refs[0].key}/${k}">看 ${refs.length} 道整题怎么切换 →</a>`:''}</div>`;
}
const countsFor=(list,codes)=>[list.filter(t=>codes.includes(t.ids[0])).length,list.filter(t=>t.rows[0].ids.every(k=>codes.includes(k))).length,list.filter(t=>t.need.every(k=>codes.includes(k))).length];
const planNames=['原先学组 '+oldPriority.length,'只用基础 30','基础 30 ＋ 推导 '+buildOn.length];
const syllabus=[oldPriority,basics,fullPath];
function tableFor(cases){
 const n=cases.length;
 return `<table class="compare"><thead><tr><th>训练范围</th><th>能起手</th><th>覆盖首问</th><th>覆盖整题</th></tr></thead><tbody>${join(syllabus,(s,i)=>`<tr><th>${planNames[i]}</th>${join(countsFor(cases,s),n1=>`<td>${n1}<small>/${n}</small></td>`)}</tr>`)}</tbody></table>`;
}
function mapsFor(cases){
 const gap1=cases.filter(t=>t.old.length===1);
 const use=gap1.filter(t=>!t.miss.length);
 return `<div class="scoreTitle"><h2>能走到哪一步</h2><small>${cases.length} 道整题</small></div>${tableFor(cases)}<div class="scoreText">${gap1.length?`原先学组有 <b>${gap1.length}</b> 道只缺一个模型。练完推导，其中 <b>${use.length}</b> 道的标注步骤全部覆盖。`:''}</div>`;
}
function trialOverview(){
 const gaps=routeCases.filter(t=>t.old.length===1),eligible=gaps.filter(t=>!t.miss.length);
 const exposed=real?eligible.slice().sort((a,b)=>b.p.year-a.p.year):gaps.filter(t=>t.p.kind==='高考真题');
 const featured=real?exposed.slice(0,4):exposed.sort((a,b)=>['n25:16','n24:18','n25:18','n26:17'].indexOf(a.key)-['n25:16','n24:18','n25:18','n26:17'].indexOf(b.key));
 const subs=real?[['全部真题',routeCases],['2021 年起',routeCases.filter(t=>t.p.year>=2021)],['2023 年起',routeCases.filter(t=>t.p.year>=2023)]]:[['全部整卷',routeCases],['高考真题',routeCases.filter(t=>t.p.kind==='高考真题')],['深圳调研',routeCases.filter(t=>t.p.kind!=='高考真题')]];
 const sampleGaps=routeCases.filter(t=>t.old.length===1);
 const lesson=(k,i)=>`<div class="seed"><span>${String(i+1).padStart(2,'0')}</span><div><a class="seedName" href="#solve/${k}">${k}　${esc(mName(k))}</a><p>${math(defs[k][1])}</p>
 ${derivesOf(k).length?`<div class="lessonLinks">${join(derivesOf(k),t=>`<a href="#train/derive/${t}">推到 ${t} · ${esc(mName(t))} ↗</a>`)}</div>`:''}</div></div>`;
 $('#main').innerHTML=trainHeader('')+`<div class="trainWrap"><div class="duo">
 <section class="panel strategy"><div class="eyebrow">${real?'历年真题路线':'深圳备考路线'}</div>
 <h2>先学 30 个模型，<br>再练 ${buildOn.length} 种推导。</h2>
 <p>${real?'从历年真题的 40 个常用模型中，留下 30 个基础模型。用它们推回另 10 个，再学 7 种延伸用法。':'先学 25 个常用模型，再补距离取等、分离参数、换底求体积、不动点和等可能计数。用这 30 个模型推出原先需要记的 9 种做法，再练 5 种延伸用法。'}</p>
 <div class="trainActs"><a class="strongAction" href="#train/derive/N07">从错位相减开始 →</a><a href="${urlTest()}">先试一道盲题 ${real?'↗':'→'}</a><a href="#reduce">查精简路线 →</a></div>
 </section>
 <section class="panel scoreBox"><div class="scopeTabs">${join(subs,([s],i)=>`<button data-sample="${i}" aria-pressed="${i===0}">${s}</button>`)}</div><div id="scoreBody">${mapsFor(routeCases)}</div>
 <details class="scopeExplain"><summary>怎么计算 · 只统计已标注的解题步骤</summary><p>每道题只算一次。能起手指第一条记录的第一个模型在名单内，覆盖首问指第一条记录的全部模型在内，覆盖整题要求每一条都齐。旧卷可能整题只编一条记录。三行使用同一批试题，切换范围时名单不变。</p><p>${real?'按整题核算，含历史选做题，同年文理卷分开。':'节选、校卷和原创题不参与计算。'}名单参考了这批题，结果只说明已收题的覆盖。推导要另练，模型齐全不保证解对或得分。</p></details></section></div>
 <div class="trainHeading"><div><h2>${real?'练一道能补齐的真题':'先补 4 道真题的关键一步'}</h2><p>${real?'按年份从近到远列出实例。':'下面四题都只差一个模型。先看为什么要换方法，再试一道不同题面的新题。'}</p></div><a href="#train/path/gap">查看全部 ${sampleGaps.length} 道只缺一个模型的题 →</a></div>
 <div class="focusCards">${join(featured,t=>{const k=t.old[0],num=originalAt(t.key);return `<article class="panel"><small>${esc(t.p.short)} · ${t.n} 题</small><h3>${esc(mName(k))}</h3><div><a href="#train/path/${t.key}">组合切换</a><a href="${num&&!real?urlTest(num):'#train/derive/'+k}">${num&&!real?'同类盲练':'看推导'} ↗</a></div></article>`})}</div>
 <div class="trainHeading"><div><h2>30 个基础模型</h2><p>点模型看四项解法，点下方推导看它还能用在哪些题。</p></div><a href="#solve">查原来的频率组 →</a></div>
 <section class="panel seeds"><div class="scopeTabs">${join(['',...Object.keys(themes)],k=>`<button data-subject="${k}" aria-pressed="${!k}">${themes[k]||'全部'} ${basics.filter(m=>m.startsWith(k)).length}</button>`)}</div>
 <div class="seedGrid" id="seeds">${join(basics,lesson)}</div></section></div>`;
 document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{pressed('[data-sample]',b);$('#scoreBody').innerHTML=mapsFor(subs[Number(b.dataset.sample)][1])});
 document.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{pressed('[data-subject]',b);$('#seeds').innerHTML=join(basics.filter(k=>k.startsWith(b.dataset.subject)),k=>lesson(k,basics.indexOf(k)))});
}
function pressed(selector,active){document.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===active)))}
function derivation(id){
 const key=buildOn.includes(id)?id:'N07';
 const [parents,cue,step1,step2,q,a]=training.derive[key];
 const refs=routeCases.filter(x=>x.need.includes(key)),num=training.drills.findIndex(t=>t.parts.some(row=>row[1].split(' ').includes(key)))+1;
 const next=buildOn[(buildOn.indexOf(key)+1)%buildOn.length];
 $('#main').innerHTML=trainHeader('derive')+`<section class="dGrid trainWrap"><aside class="panel dIndex"><h2>从已会的公式推出</h2>
 <div class="dIndexList">${join(buildOn,k=>`<a class="${k===key?'on':''}" href="#train/derive/${k}"><small>${training.derive[k][0].join(' ＋ ')} → ${k}</small><b>${esc(mName(k))}</b></a>`)}</div></aside>
 <article class="panel deriveCard"><div class="eyebrow">${key}　/　${themes[key[0]]}</div>
 <h2>${esc(mName(key))}</h2><p class="cue">${math(cue)}</p>
 <div class="deriveFrom"><b>从这里出发</b>${join(parents,k=>mTag(k,true))}</div>
 <div class="derStep"><b>1</b><div><h3>写出已知关系</h3><p>${math(step1)}</p></div></div>
 <div class="derStep"><b>2</b><div><h3>推出要用的式子</h3><p>${math(step2)}</p></div></div>
 <div class="minute"><h3>试着独立算一次</h3><p>${math(q)}</p><details><summary>核对计算与易错点</summary><p>${math(a)}</p></details></div>
 <div class="derRefs"><h3>放回整道题</h3><div>${join(refs.slice(0,4),qLink)}${refs.length>4?`<a href="#train/path/${refs[0].key}/${key}">全部 ${refs.length} 道 →</a>`:''}${!refs.length?'此方法可用于补充练习。':''}</div></div>
 <div class="trainActs"><a href="#solve/${key}">查看模型卡</a>${num?`<a href="${urlTest(num)}">同类盲练 ↗</a>`:''}<a class="strongAction" href="#train/derive/${next}">下一条推导 →</a></div></article></section>`;
 const active=$('.dIndexList .on'),box=$('.dIndexList');
 box.scrollTop=active.offsetTop-box.clientHeight/3;box.scrollLeft=Math.max(0,active.offsetLeft-10);
}

const gapsText=t=>!t.miss.length?'整题覆盖':t.miss.length+' 个专项';
const trainAction=k=>buildOn.includes(k)?`<a href="#train/derive/${k}">${k} 看推导</a>`:`<a href="#solve/${k}">${k} 看模型</a>`;
function caseStudy(key,filter){
 const subset=[
 ['all','全部整题',routeCases],
 ['gap','原来只缺一个模型',routeCases.filter(t=>t.old.length===1)],
 ['gain','新路线能补齐',routeCases.filter(t=>t.old.length&&!t.miss.length)],
 ['missing','还需要专项',routeCases.filter(t=>t.miss.length)],
 ['done','基础与推导已覆盖',routeCases.filter(t=>!t.miss.length)],
 ...(!real?[['gaokao','只看高考真题',routeCases.filter(t=>t.p.kind==='高考真题')],['city','只看深圳调研',routeCases.filter(t=>t.p.kind!=='高考真题')]]:[])];
 const groups=[...subset,...paired.map(({k,title,items})=>[k.replace(' ','-'),title,items]),
 ...solveList.map(o=>[o.id,o.id+' '+o.name,routeCases.filter(t=>t.need.includes(o.id))]).filter(x=>x[2].length),
 ...regular.map(p=>[p.id,p.short,routeCases.filter(t=>t.p===p)])];
 const active=groups.find(v=>v[0]===(filter||key))||groups[0], [label,heading,items]=active;
 const item=items.find(t=>t.key===key)||(label==='all'&&items.find(t=>t.key==='n25:16'))||items[0];
 const n=items.indexOf(item),connect=paired.find(t=>t.k.replace(' ','-')===label);
 const url=(t)=>'#train/path/'+t.key+'/'+label;
 const options=ls=>join(ls,([tag,text,list])=>option(tag,text+' · '+list.length,label));
 const index=groups.length-regular.length;
 const num=originalAt(item.key),cues=training.switches[item.key];
 const status=(s,what)=>`<div><small>${what}</small>${s.length?`<b>还缺 ${s.length} 个</b><div class="lessonLinks">${join(s,trainAction)}</div>`:'<b class="hitDone">模型已齐</b>'}</div>`;
 const line=(x,j)=>`<section class="switchRow"><div class="numDot">${j+1}</div><div><div class="stepCaption">第 ${esc(x.r[0])} 题　·　${j?'接下来':'从哪里开始'}</div>
 <h3>${math(x.r[1])}</h3>${cues?`<p class="switchCue"><strong>${j?'为什么换这一步':'先看条件'}</strong>${math(cues[j])}</p>`:''}
 <details class="showCase"><summary>看选用的模型和第一行</summary>${learnPath(x.ids)}<p>${math(x.hint)}</p>
 <div class="lessonLinks">${join(x.ids.filter(k=>buildOn.includes(k)),k=>`<a href="#train/derive/${k}">${k} 公式怎么推 →</a>`)}</div></details></div></section>`;
 $('#main').innerHTML=trainHeader('path')+`<section class="trainWrap">
 <div class="pairNav"><b>反复出现的组合</b>${join(paired.slice(0,3),v=>`<a href="#train/path/${v.k.replace(' ','-')}">${esc(v.title)}　${v.items.length} 题</a>`)}<small>其余组合在下方筛选</small></div>
 <div class="dGrid"><aside class="panel dIndex"><select id="pathPick" aria-label="筛选整题"><optgroup label="覆盖情况">${options(subset)}</optgroup>
 <optgroup label="相邻步骤">${options(groups.slice(subset.length,subset.length+paired.length))}</optgroup>
 <optgroup label="包含某个模型">${options(groups.slice(subset.length+paired.length,index))}</optgroup>
 <optgroup label="按试卷">${options(groups.slice(index))}</optgroup></select>
 <div class="dIndexList">${join(items,t=>`<a href="${url(t)}" class="${item===t?'on':''}"><small>${esc(t.p.short)} · ${t.n} 题</small><b>${esc(t.title)}</b><small>${gapsText(t)}${t.old.length===1?'　·　原缺 '+t.old[0]:''}</small></a>`)}</div></aside>
 <article class="panel deriveCard pathArticle"><div class="pathTop"><span>${esc(item.p.short)} · 第 ${item.n} 题</span><div>${ext(item.p.url,'看原卷')}　<a href="#big/${item.p.id}/${item.n}">看整题解法 ↗</a></div></div>
 <h2>${esc(item.title)}</h2>
 ${connect?`<div class="chainNote"><b>${esc(connect.title)}</b>　${math(connect.note)}<small>按同一题所列顺序统计相邻步骤，包含跨小问的切换。同题只计一次。</small></div>`:''}
 <div class="routeStatus">${status(item.old,'频率组 '+oldPriority.length)}${status(item.miss,'基础 30 ＋ 推导 '+buildOn.length)}</div>
 <div class="pathTop"><small>${cues?'先想下一行，再点开核对。':'按索引列出所用模型和代入提示。'}　${n+1} / ${items.length}</small><button id="chainShow">展开全部步骤</button></div>
 ${join(item.rows,line)}
 <div class="trainActs">${n>0?`<a href="${url(items[n-1])}">← 上一题</a>`:''}${num?`<a href="${urlTest(num)}">练同类原创题 ${real?'↗':'→'}</a>`:''}${n<items.length-1?`<a class="strongAction" href="${url(items[n+1])}">下一题 →</a>`:'<a href="#train">返回先学路线</a>'}</div></article></div></section>`;
 $('#pathPick').onchange=e=>location.hash='#train/path/'+e.target.value;
 $('#chainShow').onclick=()=>{const opened=!document.querySelector('.showCase:not([open])');document.querySelectorAll('.showCase').forEach(d=>d.open=!opened);$('#chainShow').textContent=opened?'展开全部步骤':'收起全部步骤'};
 const current=$('.dIndexList .on'),box=$('.dIndexList');
 box.scrollTop=current.offsetTop-box.clientHeight/3;box.scrollLeft=Math.max(0,current.offsetLeft-10);
}
function freshTask(current){
 const n=training.drills.length;
 return 1+(current+Math.floor(Math.random()*(n-1)))%n;
}
const alternatives={
 G16:'G01 G14 G18',G07:'G05 T03 G10',G06:'G04 G03 G05',G05:'G06 G02 G04',G10:'G07 G04 G02',G20:'G16 G01 F13',G17:'G14 G15 G18',
 F06:'F14 F02 F08',F09:'F13 F06 F11',N04:'N01 N08 N02',N07:'N02 N08 N09',P06:'P05 P07 P02',P04:'P08 P06 P03',P05:'P02 P06 P07',P07:'P06 P05 P04',P13:'P08 P11 P14',T03:'T01 T02 T05',T01:'T02 T05 T09'
};
function blindTrial(v){
 const all=training.drills;
 let no=Number(v);
 if(!Number.isInteger(no)||no<1||no>all.length)no=1;
 const {stem,parts,source}=all[no-1];
 const pad=n=>String(n).padStart(2,'0');
 const partView=([q,seq,cue,start,solution],i)=>{
  const chain=seq.split(' '),first=chain[0];
  const distract=uniq([...(alternatives[first]||'').split(' '),...solveList.filter(o=>o.id[0]===first[0]).map(o=>o.id)]).filter(k=>k&&modelBy.has(k)&&!chain.includes(k)).slice(0,3);
  const opts=[...distract];opts.splice((i+no*3)%4,0,first);
  return `<section class="blindPart"><h3><span>${i+1}</span><b>${math(q)}</b></h3>
  <label>${i?'前一问能留下什么？写下一行':'先写第一行算式'}<textarea autocomplete="off" autocorrect="off" spellcheck="false" rows="2" placeholder="可以写在纸上，或在这里试算。"></textarea></label>
  <div class="blindTools"><button data-trial="pick">试选起手模型</button><button data-trial="cue">${i?'提示怎么切换':'看识别提示'}</button><button data-trial="start">核对第一行</button><button data-trial="solution">完整解答</button></div>
  <div class="revealPart" data-box="pick" hidden><p>哪一个最适合这份参考解法的第一行？</p><div class="guess">${join(opts,k=>`<button data-guess="${k}">${esc(mName(k))}</button>`)}</div><p class="guessMsg" role="status"></p></div>
  <div class="revealPart" data-box="cue" hidden>${math(cue)}</div>
  <div class="revealPart opening" data-box="start" hidden>${math(start)}</div>
  <div class="revealPart" data-box="solution" hidden>${learnPath(chain)}<p><b>落笔</b>　${math(start)}</p><p>${math(solution)}</p>
   <div class="lessonLinks">${join(chain.filter(k=>buildOn.includes(k)),k=>`<a href="#train/derive/${k}">推导 ${k} ↗</a>`)}</div></div></section>`;
 };
 const t=routeCases.find(t=>t.key===source);
 $('#main').innerHTML=trainHeader('test')+`<section class="trialWrap trainWrap">
 <article class="panel blindCard"><div class="pathTop"><b>原创题 ${pad(no)} / ${all.length}　·　${parts.length} 问</b>
 <div><select id="testPick" aria-label="按编号选择原创题">${join(all,(_,i)=>option(i+1,'第 '+pad(i+1)+' 题',no))}</select> <button id="randomTest">随机换题</button></div></div>
 <p class="plainStem">${math(stem)}</p>
 ${join(parts,partView)}
 <div class="trainActs"><button id="solveTrial">展开整题解答</button>${no>1?`<a href="#train/test/${no-1}">← 上一题</a>`:''}<a class="strongAction" href="#train/test/${no%all.length+1}">${no===all.length?'回到第一题':'下一题'} →</a></div>
 <div id="testSource" hidden><p>查看对应的整题训练　${qLink(t)}</p><small>本题独立编写，用相近方法练习。原卷与练习的题设和答案不同。</small></div>
 </article><aside class="panel blindAside"><h2>先独立做，再核对</h2>
 <ol><li>看完整个题干，圈出已知量和目标。</li><li>每问先写一行算式。换问时，先找上问能用的结果。</li><li>卡住再开提示。核对时检查定义域、漏解和等号条件。</li></ol>
 <p>系统只核对所选模型。合理的解法可能有多种，请把自己的算式与参考步骤对照。</p>
 <p>无学习记录。离开或换题会清空草稿。</p></aside></section>`;
 $('#testPick').onchange=e=>location.hash='#train/test/'+e.target.value;
 $('#randomTest').onclick=()=>location.hash='#train/test/'+freshTask(no);
 const blocks=[...document.querySelectorAll('.blindPart')];
 const update=()=>{const shown=blocks.every(b=>!b.querySelector('[data-box="solution"]').hidden);
  $('#testSource').hidden=!shown;$('#solveTrial').textContent=shown?'收起整题解答':'展开整题解答'};
 function flip(b,k,state){b.querySelector('[data-box="'+k+'"]').hidden=!state;b.querySelector('[data-trial="'+k+'"]').setAttribute('aria-expanded',String(state))}
 blocks.forEach((box,i)=>{
  const first=parts[i][1].split(' ')[0];
  box.querySelectorAll('[data-trial]').forEach(b=>{
   b.setAttribute('aria-expanded','false');b.onclick=()=>{flip(box,b.dataset.trial,b.getAttribute('aria-expanded')!=='true');update()};
  });
  box.querySelectorAll('[data-guess]').forEach(opt=>opt.onclick=()=>{
   const k=opt.dataset.guess,ok=k===first;
   box.querySelectorAll('[data-guess]').forEach(btn=>btn.classList.remove('goodPick','tryPick'));
   opt.classList.add(ok?'goodPick':'tryPick');
   box.querySelector('.guessMsg').textContent=ok?'和参考起手相同。'+parts[i][2]:'你选的模型常用在这种情形。'+defs[k][1]+'　再看看本问的条件。'+parts[i][2];
  });
 });
 $('#solveTrial').onclick=()=>{const show=$('#testSource').hidden;blocks.forEach(b=>flip(b,'solution',show));update()};
}
function trainPage(){
 branchHash=location.hash;
 const [,view,key,filter]=branchHash.split('/');
 if(view==='derive')return derivation(key);
 if(view==='path')return caseStudy(key,filter);
 if(view==='test')return blindTrial(key);
 trialOverview();
}



// Compact study plans, paper witnesses and decision exercises are kept outside the frequency index.
const cut=window.SZ.compact,plans=window.SZ.shortlists[real?'real':'prep'];
const caseByKey=new Map(routeCases.map(q=>[q.key,q]));
const picks=window.SZ.shortlists.prep.balance.practice.list;
const cutLabel={balance:'整题优先',cost:'限时精简',exam:'近年真题',start:'先学起手',full:'保留原覆盖',all:'整卷全覆盖'};
const cutDescriptions={
 balance:real?'保住原路线能起手的 211 道，以及近四年能完整覆盖的 12 道真题。历年整题覆盖目标设为至少 147 道。':'保住原路线能起手的 41 道，以及近四年能完整覆盖的 16 道高考真题。9 份整卷的整题覆盖目标设为至少 32 道。',
 cost:'基础模型最多 20 个、推导最多 10 种。先求能覆盖的最多整题，再优先保留近年高考真题和能起手的题。',
 exam:'只要求保住 2023—2026 年高考真题中，当前路线已经能起手和完整覆盖的所有题。代表题仍从整个题库的整卷选取。',
 start:'只保住原来能起手的题。适合先练写第一行，后续步骤可能需要别的模型。',
 full:'保住原 30 个基础模型和配套推导能起手及能完整覆盖的所有题，去掉这两个目标用不到的内容。',
 all:'覆盖完整试卷中出现的全部解答题模型。原路线以外的专项也要单独学，节选、校卷和原创题不参与计算。'
};
const digits=n=>String(n).padStart(2,'0');
const rLink=(tag,k,title)=>`<a href="#reduce/${tag}/${k}">${title}</a>`;
const frURL=i=>real?otherURL(false,'#reduce/fresh/'+i):'#reduce/fresh/'+i;
const activePlan=k=>Object.hasOwn(plans,k)?k:'balance';
const modelTags=arr=>join(arr,k=>mTag(k));
const listPlan=(tag,active)=>`<select class="modePlan" aria-label="选择训练目标">${join(Object.keys(cutLabel),k=>option(k,cutLabel[k]+' · '+plans[k].practice.bound+' 题',active))}</select>`;
const holder=code=>[...plans[code].base,...plans[code].via];
const truthCase=t=>t.p.year>=2023&&t.p.kind==='高考真题';
function cutTop(view,plan){
 const captions={plan:'模型组合',picks:'代表题',tree:'决策树',mini:'辨别练习',fresh:'迁移练习',check:'共同方法'};
 document.title=captions[view]+' · '+modeName+' · 精简备考';
 return `<section class="trainHead cutHead"><div><h1>精简备考</h1><p>${real?'历年真题 · 41 份试卷':'深圳备考 · 9 份整卷'}　/　${routeCases.length} 道解答题</p></div>
 <div class="trainTabs cutNav">${join(Object.entries(captions),([k,label])=>`<a href="${k==='fresh'?frURL(1):'#reduce/'+k+(['plan','picks'].includes(k)?'/'+plan:'')}" class="${view===k?'chosen':''}">${label}${real&&k==='fresh'?' ↗':''}</a>`)}</div></section>`
}
function pathExplanation(){
 return `<details class="rInfo"><summary>如何证明数量最少？哪些结论不能外推？</summary>
 <p>按现有参考路径计算。一道题的第一条记录用了所需的首个模型，算能起手。第一条记录的模型齐全，算覆盖首问。所有记录的模型都齐全，才算覆盖整题。旧卷可能整题只记一条。</p>
 <p>除“整卷全覆盖”外，只从原路线的 ${basics.length} 个基础模型和 ${buildOn.length} 种推导中选。选用推导必须包含它的全部基础模型。每个模型或推导按 1 项计，学习时间可以不同。先满足所选目标，再最小化项目总数。限时精简先固定上限求最大覆盖。</p>
 <p>模型名单固定后，在当前整卷中选最少的原题号，让每个编号直接出现至少一次。同题多个小问只算一次。先用整数规划求解，再用另一套搜索程序排除少一道的可能。同样少的选法可能有多种。</p>
 <p>题库同时用于选择和核算，结果只描述现有标注。代表题是首次练到所有模型的最低题量，不能据此推算未来分数或熟练所需次数。</p></details>`;
}
function balanceReason(){
 const required=uniq([...holder('start'),...holder('exam')]);
 const covered=q=>q.need.every(k=>required.includes(k));
 const n=routeCases.filter(covered).length;
 const add=holder('balance').find(k=>!required.includes(k));
 const bonus=routeCases.filter(t=>!covered(t)&&t.need.every(k=>required.includes(k)||k===add));
 return `<details class="rInfo rReason"><summary>为什么最少要 ${required.length+1} 项？最后一项能多做哪 ${bonus.length} 道？</summary>
 <p>按现有参考解法，能起手的题必须保留第一个模型，近年已覆盖的高考整题必须保留全部步骤。把这些模型和推导所需的基础合在一起，去重后有 ${required.length} 项，只能覆盖 ${n} 道整题，未达到 ${real?147:32} 道的目标。</p>
 <p>再从已学的差分推出 <a href="#train/derive/${add}">${add} 裂项相消</a>，即可补齐下面 ${bonus.length} 道题。这样就能达到目标，少一项就不够。</p>
 <div class="rMath"><b>只要记住通分可以倒着用</b><p>1/[k(k＋2)] ＝ [1/k − 1/(k＋2)] / 2</p><p>从 k＝1 加到 n，中间隔两项相消，首尾各留两项，和为 [1＋1/2 − 1/(n＋1) − 1/(n＋2)] / 2。</p></div>
 <div class="lessonLinks">${join(bonus,qLink)}</div></details>`;
}

function lossReport(ids){
 const lost=routeCases.filter(q=>q.need.every(id=>fullPath.includes(id))&&q.need.some(id=>!ids.includes(id)));
 if(!lost.length)return '';
 const exams=lost.filter(t=>t.p.kind==='高考真题').length;
 const rows=lost.map(t=>{
  const direct=t.need.filter(id=>!ids.includes(id)),parents=uniq(direct.flatMap(id=>buildOn.includes(id)?training.derive[id][0]:[])).filter(id=>!ids.includes(id)&&!direct.includes(id));
  return {t,direct,parents,size:direct.length+parents.length};
 }).sort((a,b)=>a.size-b.size);
 const gap=uniq(rows.flatMap(r=>[...r.direct,...r.parents]));
 const count=real?'其中 '+lost.filter(truthCase).length+' 道来自 2023—2026 年。':exams?exams+' 道高考真题，'+(lost.length-exams)+' 道深圳调研题。':'全是深圳调研题，近年高考真题覆盖不变。';
 return `<details class="rInfo rLoss"><summary>少覆盖的 ${lost.length} 道整题，各要补什么？</summary><p>${count} 按所缺项目从少到多排列，全部补齐需要加 ${gap.length} 项，已合并重复内容。</p>
 ${join(rows,({t,direct,parents,size})=>`<div class="rGap"><div class="rTitle">${qLink(t)}<small>补 ${size} 项</small></div><div class="tagset">${modelTags(direct)}</div>${parents.length?`<p>推导时还需先学　${modelTags(parents)}</p>`:''}</div>`)}
 </details>`;
}

function compactHome(k){
 const list=plans[k],ids=holder(k),[start,first,all,es,ef]=list.metrics,full=countsFor(routeCases,fullPath),n=routeCases.length;
 const fractions=[['能起手',start,n],['覆盖首问',first,n],['覆盖整题',all,n],['近年高考整题',ef,21]];
 const tail=routeCases.filter(q=>q.need.some(x=>!ids.includes(x))),later=fullPath.filter(x=>!ids.includes(x));

 const modelLink=id=>`<a href="#reduce/tree/${id}"><small>${id}</small>${esc(mName(id))}</a>`;
 $('#main').innerHTML=cutTop('plan',k)+`<section class="trainWrap rWrap"><section class="panel rMain"><div class="rBar"><span>选择目标</span><div class="scopeTabs">${join(Object.entries(cutLabel),([slug,label])=>`<a class="${k===slug?'cur':''}" href="#reduce/plan/${slug}">${label}</a>`)}</div></div>
 <div class="rTwin"><div class="rIntro"><div class="rKicker">${cutLabel[k]}　/　${real?'2000—2026':'2023—2026'}</div>
 <h2>${list.base.length} 个${k==='all'?'独立':'基础'}模型　＋　${list.via.length} 种推导</h2>
 <p>${cutDescriptions[k]}</p><div class="trainActs"><a href="#reduce/picks/${k}" class="strongAction">练 ${list.practice.bound} 道代表题 →</a><a href="#reduce/mini/${k}/${ids[0]}">只练这 ${ids.length} 项的辨别题 →</a></div></div>
 <div class="barChart">${join(fractions,([title,num,den])=>`<div><span>${title}</span><i><em style="width:${100*num/den}%"></em></i><b>${num}<small> / ${den}</small></b></div>`)}<small>近年高考取 2023—2026 年真题。仅统计模型覆盖。</small></div></div>
 <div class="rFoot">${k==='all'?'按全部整卷的题面标注统计。':'原路线 '+fullPath.length+' 项可覆盖 '+full[2]+' 道整题。这份清单共 '+ids.length+' 项，'+(ids.length<fullPath.length?'少学 '+(fullPath.length-ids.length)+' 项':'保留全部项目')+'。'} ${list.practice.list.some(key=>caseByKey.get(key).need.some(id=>!ids.includes(id)))?'部分代表题含名单外步骤，请按标注选问练习。':''}</div>${k==='balance'?balanceReason():''}${lossReport(ids)}</section>
 <div class="rSplit"><div class="panel rPanel"><div class="rTitle"><h2>${list.base.length} 个${k==='all'?'独立':'基础'}模型</h2><a href="#reduce/tree">从题面找方法 →</a></div>
 <p>点一个模型，回看选到它的条件、第一行和例题。</p>
 ${join(Object.keys(themes),g=>{const group=list.base.filter(id=>id[0]===g);return group.length?`<section class="rGroup"><h3>${themes[g]} <small>${group.length}</small></h3><div>${join(group,modelLink)}</div></section>`:''})}
 </div><aside><section class="panel rPanel"><h2>${list.via.length} 种能推出来的做法</h2><p>左边是已学的起点，点开看如何推出右边的结论。</p>
 <div class="rDerive">${join(list.via,id=>`<a href="#train/derive/${id}"><small>${training.derive[id][0].join('＋')} →</small><b>${id}　${esc(mName(id))}</b></a>`)}</div></section>
 <section class="panel rPanel"><h2>还差哪些步骤</h2>
 <details class="rInfo"><summary>原路线中暂缓的 ${later.length} 项</summary><div class="tagset">${modelTags(later)}</div></details>
 <details class="rInfo"><summary>未覆盖全部步骤的 ${tail.length} 道题</summary>${join(tail,t=>`<div class="rGap">${qLink(t)}<div class="tagset">${modelTags(t.need.filter(v=>!ids.includes(v)))}</div></div>`)}</details>
 ${pathExplanation()}</section></aside></div></section>`;
}
function compactPicks(k,idx,only){
 const chosen=plans[k],set=holder(k),clean=only==='clean',sol=chosen[clean?'clean':'practice'];
 const list=sol.list.map(q=>caseByKey.get(q));
 const ix=Number.isInteger(+idx)&&idx>0&&+idx<=list.length?+idx-1:0;
 const q=list[ix],link=i=>'#reduce/picks/'+k+'/'+(i+1)+(clean?'/clean':'');
 const uncovered=q.need.filter(id=>!set.includes(id)),main=q.need.filter(id=>set.includes(id)),exclusive=main.filter(id=>!list.some(v=>v!==q&&v.need.includes(id)));
 const total=uniq(list.flatMap(x=>x.need)).filter(x=>set.includes(x)).length,num=picks.indexOf(q.key)+1;
 const extraQs=chosen.practice.list.filter(key=>caseByKey.get(key).need.some(id=>!set.includes(id)));
 const hot=real?0:num;
 const altPractice=originalAt(q.key);
 const refs=id=>routeCases.filter(v=>!list.includes(v)&&v.need.includes(id)).sort((a,b)=>Number(a.need.some(c=>!set.includes(c)))-Number(b.need.some(c=>!set.includes(c))));
 $('#main').innerHTML=cutTop('picks',k)+`<section class="trainWrap rWrap">
 <div class="panel rSetup"><div class="rTitle">${listPlan('picks',k)}<strong>最少 ${sol.bound} 题　·　覆盖 ${total} / ${set.length} 项</strong>${extraQs.length?`<a href="#reduce/picks/${k}/1${clean?'':'/clean'}">${clean?'返回完整清单':'只选不含额外模型的整题'} →</a>`:`<span>均可用清单内方法练完</span>`}</div>
 <p>${clean&&sol.missing.length?'只用清单内模型做完整题，有 '+sol.missing.length+' 项找不到合适的整题。':!clean&&extraQs.length?'有 '+extraQs.length+' 道题还会用到其他模型，下面按问标明。':'每个所选模型至少在一道题的参考解法中出现。'} 下方会标出每题独有的模型。<a href="#reduce/plan/${k}">返回模型组合</a></p>
 ${sol.missing.length?`<div class="tagset">${modelTags(sol.missing)}</div>`:''}</div>
 <div class="dGrid"><aside class="panel dIndex"><h2>代表题清单　${list.length} 道</h2>
 <div class="dIndexList">${join(list,(v,i)=>`<a class="${i===ix?'on':''}" href="${link(i)}"><small>${digits(i+1)}　${esc(v.p.short)} · 第 ${v.n} 题</small><b>${esc(v.title)}</b><small>${v.need.filter(id=>set.includes(id)).join(' · ')}${v.need.some(id=>!set.includes(id))?'　选问':''}</small></a>`)}</div></aside>
 <article class="panel deriveCard rWitness">
 <div class="pathTop"><span>${esc(q.p.short)}　·　第 ${q.n} 题</span>${ext(q.p.url,'打开原卷')}</div><h2>${esc(q.title)}</h2>
 <div class="coreFlag"><strong>从这份清单删去本题，会漏练</strong><div class="tagset">${modelTags(exclusive)}</div></div>
 ${uncovered.length?`<p class="rAlert">本题还用到清单外的 ${uncovered.join('、')}。优先练已标出的目标步骤。</p>`:''}
 ${join(q.rows,({p,r,ids,hint})=>{const use=ids.filter(v=>set.includes(v));return `<section class="rPart"><div class="stepCaption">第 ${esc(r[0])} 题　·　${!use.length?'可暂缓':use.length===ids.length?'可整问练':'只练 '+use.join('、')}</div><h3>${math(r[1])}</h3>
 <div class="tagset">${join(ids,id=>`<a href="#reduce/tree/${id}" class="mtag ${use.includes(id)?'':'out'}">${id} ${esc(mName(id))}${use.includes(id)?'':' · 额外'}</a>`)}</div>
 <details class="rInfo"><summary>核对这一步怎么代入</summary><p>${math(hint)}</p></details></section>`})}
 <div class="trainActs">${hot?`<a class="strongAction" href="${frURL(hot)}">做配套新题 ${digits(hot)} →</a>`:altPractice?`<a href="${urlTest(altPractice)}">同类盲练 ↗</a>`:''}<a href="#train/path/${q.key}">看各问如何切换</a> <a href="#big/${q.p.id}/${q.n}">核对整题解法</a></div>
 <details class="rInfo"><summary>用别的题面重练相同模型</summary>${join(main,id=>`<div class="rGap"><b>${id}　${esc(mName(id))}</b><div class="lessonLinks">${join(refs(id).slice(0,3),qLink)||'清单外没有同类整题。'} ${rLink('mini',id,'做辨别题 ↗')}</div></div>`)}</details>
 <div class="rTitle rTurn">${ix?`<a href="${link(ix-1)}">← 上一题</a>`:'<span></span>'}<small>${ix+1} / ${list.length}</small>${ix+1<list.length?`<a href="${link(ix+1)}">下一题 →</a>`:'<a href="#reduce/check">检查易错点 →</a>'}</div>
 ${pathExplanation()}</article></div></section>`;
 $('.modePlan').onchange=e=>location.hash='#reduce/picks/'+e.target.value;
 const active=$('.dIndexList .on'),box=$('.dIndexList');box.scrollTop=active.offsetTop-box.clientHeight/3;box.scrollLeft=Math.max(0,active.offsetLeft-9);
}


// Keep branch numbers stable across the two banks, even where a choice is not applicable.
const treePaths=new Map(),topics=Object.keys(themes);
function pruneNode(node,path){
 if(typeof node==='string'){
  if(!modelBy.has(node))return null;
  if(!treePaths.has(node)||node[0]===path[0])treePaths.set(node,path);
  return node;
 }
 const opts=node.opts.map(([label,k],i)=>[label,pruneNode(k,[...path,String(i+1)]),String(i+1)]).filter(v=>v[1]);
 return opts.length?{q:node.q,opts}:null;
}
const branches={q:'先看这一问，最直接能用的是哪类条件？',opts:topics.map(g=>[themes[g],pruneNode(cut.trees[g],[g]),g]).filter(v=>v[1])};
const trialIds=Array.from(modelBy.keys()).sort();
const surprise=(arr,id)=>{const pool=arr.filter(i=>i!==id);return pool[Math.floor(Math.random()*pool.length)]};
const choiceSummary=id=>{
 const [line,caution,question,answer]=cut.cards[id];
 const items=routeCases.filter(q=>q.need.includes(id)).sort((a,b)=>b.p.year-a.p.year||Number(truthCase(b))-Number(truthCase(a)));
 return `<div class="rKicker">${id}　/　${themes[id[0]]}</div><h2 class="solvedModel" data-id="${id}">${esc(mName(id))}</h2>
 <div class="rMath"><b>第一行怎么写</b><p>${math(line)}</p></div>
 <div class="rDiff"><b>什么条件会改变解法</b><p>${math(caution)}</p></div>
 <div class="trainActs"><a href="#solve/${id}">查看完整模型 →</a>${buildOn.includes(id)?`<a href="#train/derive/${id}">看公式怎么推 →</a>`:''}</div>
 <div class="rGap"><b>${items.length?'回到整卷看用法':'这个模型只在补充题目中出现'}</b><div class="lessonLinks">${join(items.slice(0,3),qLink)||`<a href="#solve/${id}">查看对应题目 →</a>`}</div></div>`;
};
function decision(segments,test=false){
 const scopeKey=test&&Object.hasOwn(plans,segments[0])?segments.shift():'';
 const pool=scopeKey?holder(scopeKey):trialIds;
 const target=test?(pool.includes(segments[0])?segments[0]:(pool.includes('P06')?'P06':pool[0])):null;
 const miniLink=v=>'#reduce/mini/'+(scopeKey?scopeKey+'/':'')+v;
 const taskPath=test?segments.slice(1):(treePaths.get(segments[0])||segments);
 const base=test?miniLink(target):'#reduce/tree';
 let stem=branches,trail=[],addr=base;
 for(const i of taskPath){
  const v=stem.opts?.find(x=>x[2]===i);
  if(!v)break;
  trail.push([v[0],addr]);stem=v[1];addr+='/'+v[2];
 }
 const end=typeof stem==='string',card=test?cut.cards[target]:null;
 const position=pool.indexOf(target);
 const chooser=`<select class="miniScope" aria-label="选择辨别练习范围">${option('','全部模型 · '+trialIds.length+' 题',scopeKey)}${join(Object.keys(cutLabel),k=>option(k,cutLabel[k]+' · '+holder(k).length+' 题',scopeKey))}</select>`;
 const task=test?`<section class="rQuiz"><div class="rTitle"><span class="rKicker">${digits(position+1)} / ${pool.length}</span>${chooser}
 <a href="${miniLink(surprise(pool,target))}">随机换题 ↻</a></div><p>${math(card[2])}</p></section>`:'';
 const crumbs=trail.length?`<div class="rCrumbs">${join(trail,([label,url],i)=>`<a href="${url}" title="重新选择这一步"><small>${i+1}</small>${math(label)}</a>`)}</div>`:'';
 const controls=`<div class="rTitle rControl"><span class="rKicker">${end?'判断结果':'第 '+(trail.length+1)+' 步'}</span>${trail.length?`<span><a href="${trail.at(-1)[1]}">← 上一步</a>　<a href="${base}">重选条件</a></span>`:!test?`<a href="#reduce/mini/P06">试一道辨别题 →</a>`:''}</div>`;
 let face='';
 if(end&&test){
  face=`<h2 class="selectedModel" data-id="${stem}">你选了 ${esc(mName(stem))}</h2><p>${math(cut.cards[stem][0])}</p>
  ${stem===target?'<p class="rOK">和参考解法一致。先把式子算完，再核对结果。</p>':`<p class="rAlert">参考解法另有选择。请核对下面这个条件，再判断你选的办法是否也能算通。</p><p>${math(cut.cards[stem][1])}</p>`}`;
 }else if(end){
  const [, ,problem,result]=cut.cards[stem];
  face=choiceSummary(stem)+`<div class="rExample"><span class="rKicker">试算一道</span><p>${math(problem)}</p><details class="rInfo"><summary>核对计算结果</summary><p>${math(result)}</p></details></div>
  <div class="trainActs"><a href="#reduce/mini/${stem}" class="strongAction">遮住解法再选一次 →</a><a href="#reduce/mini/${surprise(trialIds,stem)}">换一道辨别题 →</a></div>`;
 }else{
  face=`<h2>${math(stem.q)}</h2><div class="choices">${join(stem.opts,([label,v,idx],i)=>`<a href="${addr}/${idx}"><small>${digits(i+1)}</small><span>${math(label)}</span>${I('right',17)}</a>`)}</div>`;
 }
 const bottom=test?`<details class="rInfo rAnswer"><summary>核对参考解法与答案</summary>${choiceSummary(target)}<div class="rMath"><b>计算结果</b><p>${math(card[3])}</p></div>
 <a href="#reduce/tree/${target}">回看完整判断过程 →</a></details>
 <div class="rTitle rTurn"><a href="${miniLink(pool[(position+pool.length-1)%pool.length])}">← 上一题</a>
 ${['P05','P06'].includes(target)&&['P05','P06'].every(id=>pool.includes(id))?`<a href="${miniLink(target==='P06'?'P05':'P06')}">换个条件再做</a>`:''}
 <a href="${miniLink(pool[(position+1)%pool.length])}">下一题 →</a></div>`:'';
 $('#main').innerHTML=cutTop(test?'mini':'tree',scopeKey||'balance')+`<section class="trainWrap rWrap rShort"><article class="panel rPanel rDecision">${task}${controls}${crumbs}${face}${bottom}</article>
 <p class="rExplain">${test?'选一条你会用的路，先自己列式，再展开答案。切换题目不保存答题记录。':'每次只判断一个小问。不同条件可能通向同一种方法，一道综合题可以分几次选。点已选条件可退回修改。'}</p></section>`;
 if(test) $('.miniScope').onchange=e=>{
  const k=e.target.value,choices=k?holder(k):trialIds;
  location.hash='#reduce/mini/'+(k?k+'/':'')+(choices.includes(target)?target:choices[0]);
 };
}
function freshExercise(code){
 const i=Number.isInteger(+code)&&+code>0&&+code<=picks.length?+code:1;
 const key=picks[i-1],task=cut.fresh[key],q=caseByKey.get(key),[preferred,backup,...notes]=cut.routes[key];
 const maths=task.parts.map((p,j)=>`<p><b>（${j+1}）</b>${math(p[0])}</p>`).join('');
 const seq=picks.map((v,j)=>j+1);
 $('#main').innerHTML=cutTop('fresh','balance')+`<section class="trainWrap rWrap rShort"><article class="panel rPanel rFresh">
 <div class="rTitle"><h2>迁移练习　${digits(i)} / ${picks.length}</h2><a href="${frURL(surprise(seq,i))}">随机换题 ↻</a></div>
 <div class="rNumbers">${join(seq,j=>`<a class="${j===i?'on':''}" href="${frURL(j)}">${digits(j)}</a>`)}</div>
 <div class="rProblem"><span class="rKicker">原创题　/　先在纸上独立完成</span><p>${math(task.stem)}</p>${maths}</div>
 ${join(task.parts,([prompt,ids,start,result],j)=>`<section class="rPart"><h3>第 ${j+1} 问</h3><details class="rInfo"><summary>只看第一行</summary><p>${math(start)}</p></details>
 <details class="rInfo"><summary>看完整解法与答案</summary><p>${math(start)}</p><p>${math(result)}</p><div class="tagset">${join(ids.split(' '),id=>`<a href="#reduce/tree/${id}" class="mtag">${id} ${esc(mName(id))}</a>`)}</div></details></section>`)}
 <details class="rInfo rAnswer"><summary>做完再看　·　两种思路怎么选，来自哪道代表题</summary>
 <h3>首选　${math(preferred)}</h3><p>另一种做法　${math(backup)}</p><div class="rCompare">${join(notes,(t,j)=>`<div><b>${['计算量','关键判断','分类讨论','适用范围'][j]}</b>${math(t)}</div>`)}</div>
 <p>对应 ${esc(q.p.short)} 第 ${q.n} 题。保留所用模型，改变题目条件，分问方式可能不同。</p><div class="trainActs"><a href="#reduce/picks/balance/${i}">核对代表题 ${digits(i)} →</a>${ext(q.p.url,'打开原卷')}</div></details>
 <div class="rTitle rTurn">${i>1?`<a href="${frURL(i-1)}">← 上一题</a>`:'<span></span>'}<small>12 题 · 30 问</small>${i<12?`<a href="${frURL(i+1)}">下一题 →</a>`:'<a href="#reduce/check">检查易错点 →</a>'}</div>
 </article></section>`;
}
function commonList(code){
 const check=code==='errors';
 const sections=(check?cut.checks:cut.moves).map(row=>{
  const ids=row.at(-1).split(' ').filter(id=>modelBy.has(id));
  return [row.slice(0,-1),ids];
 }).filter(([,ids])=>ids.length);
 $('#main').innerHTML=cutTop('check','balance')+`<section class="trainWrap rWrap">
 <div class="panel rSetup"><div class="rTitle"><h2>${check?'答完再检查':'不同章节里的同一步'}</h2><div class="scopeTabs"><a class="${check?'':'cur'}" href="#reduce/check">共同方法</a><a class="${check?'cur':''}" href="#reduce/check/errors">常见失误</a></div></div>
 <p>${check?'做完每问，挑相关的条件验一遍。展开下方模型，可查看具体怎么检查。':'把相同的运算放在一起比较。先判断要做的那一步，再用题目给的条件确定具体公式。'}</p></div>
 <div class="rCompare rMethods">${join(sections,([[title,line,note],ids],i)=>`<article class="panel rPanel"><span class="rKicker">${digits(i+1)}</span><h3>${esc(title)}</h3><p>${math(line)}</p>${note?`<div class="rMath">${math(note)}</div>`:''}<details class="rInfo"><summary>查看 ${ids.length} 个相关模型</summary><div class="tagset">${modelTags(ids)}</div></details>
 <a href="#reduce/mini/${ids[0]}">做一道辨别题 →</a></article>`)}</div></section>`;
}
function compactPage(){
 branchHash=location.hash;
 const [,view,...parts]=branchHash.split('/'),[code,idx,flag]=parts;
 if(view==='picks')return compactPicks(activePlan(code),idx,flag);
 if(view==='tree'||view==='mini')return decision(parts,view==='mini');
 if(view==='fresh')return freshExercise(code);
 if(view==='check')return commonList(code);
 return compactHome(activePlan(code));
}

window.addEventListener('hashchange',route);
route();

})();
