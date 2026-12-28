(()=>{
'use strict';
const {cards:allCards,papers:allPapers}=window.SZ, $=s=>document.querySelector(s);
const real=new URLSearchParams(location.search).get('model')!=='prep';
const P=allPapers.filter(p=>real?p.kind==='高考真题':p.year>=2023);
const mapped=new Set(P.flatMap(p=>p.items.flatMap(r=>r.slice(2))));
const C=allCards.filter(c=>real?mapped.has(c.id):!c.legacy);
const G=window.SZ.groups.slice(0,real?9:8);
const otherURL=(hist,path='#map')=>'?model='+(hist?'real':'prep')+path;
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
const math=s=>esc(s).replace(/([₀-₉₊₋ₙₘₖ]+)/g,'<span class="subnum">$1</span>');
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
 const path=['papers','big'].includes(mode)?'#'+mode:'#map';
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
 <p><span class="summaryName">${real?'广东适用 · 27 年真题':'新课程 · 深圳备考'} <i></i></span> ${keyCount} 个知识点 <i></i> ${C.length} 种题型 <i></i> ${methods} 套解法</p></div>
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
 ${from?ctrl('sourceBack','',I('back',15)+' 返回'+(from.startsWith('#mind')?'思维导图':from.startsWith('#big/quick')?'选择填空':from.startsWith('#big/practice')?'原创综合题':from.startsWith('#big')?'大题拆解':'试卷索引'),'linkBack'):''}
 <div class="heading"><h2>${esc(c.name)}</h2>${rank(c)}</div>
 <div class="keyline">${ctrl('refs','',scopes[scope][0]+(form?' · '+form+'题':'')+' '+c.n+' / '+nTotal()+' '+unit+' · '+refs.length+' 份出处 '+I('down',14))}${'　'+uniq(c.sources.flatMap(({p,rows})=>rows.map(r=>format(p,r)+'题'))).join(' / ')}</div>
 ${calendar(c)}${splitStats(c)}<div class="rule"><b>怎么认</b><span>${math(c.cue)}</span></div>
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
 <h2>${esc(p.title)}</h2><p>${esc(p.coverage)}${p.archive?' 原卷链接为公开重排版。':''}</p><p>${sample().includes(p)?'本卷计入当前考频。':'本资料不计入当前考频。'} 点击题型可查看同型例题和解法。</p>${(p.big||[]).length?'<a class="goBig" href="#big/'+p.id+'">本卷大题拆解 →</a>':''}</div>
 <div class="sheet"><div class="thead"><b>题号</b><b>考法摘要</b><b>对应题型</b></div>
 ${join(hits(p),([no,desc,...ids])=>`<div class="qrow"><b>${esc(no)}<small>${format(p,[no])}题</small>${format(p,[no])==='解答'&&p.big?.some(v=>Number(v[0])===parseInt(no,10))?'<a class="tiny" href="#big/'+p.id+'/'+parseInt(no,10)+'">拆解 ↗</a>':''}</b><span>${esc(desc)}</span><span class="qrefs">${join(ids,id=>`<a href="#card/${id}">${esc(indexed.get(id).name)}</a>`)}</span></div>`)}
</div>`:'<div class="empty">清除筛选或换一个关键词试试。</div>';
 $('#paperView').scrollTop=0;
}
function guide(){
 modal('数据说明',`<div class="read">
 <h3>两套题库分开计算</h3>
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
 const ref=page==='big'&&id==='all'?location.hash.split('/')[3]:id;
 if(!real&&page==='mind'){location.replace(otherURL(true,location.hash));return}
 if(real&&page==='big'&&['practice','quick','city'].includes(id)){location.replace(otherURL(false,location.hash));return}
 if((page==='papers'||page==='big')&&ref&&!paper(ref)&&allPapers.some(p=>p.id===ref)){location.replace(otherURL(!real,location.hash));return}
 if(page==='card'&&id&&!indexed.has(id)&&allCards.some(c=>c.id===id)){location.replace(otherURL(!real,location.hash));return}
 const prev=mode;
 mode=['papers','mind','big'].includes(page)?page:'map';
 document.body.classList.remove('hasCard','hasPaper');top();
 document.title='开卷数学 · '+modeName+' · 深圳高考数学';from='';
 if(mode==='papers'){
   if(id&&paper(id)){if(!document.querySelector('#paperList a[href="#papers/'+id+'"]')&&focusPaper!==id)clearP();focusPaper=id;document.body.classList.add('hasPaper')}
   else clearP();
   papersPage();
   const a=$('.paperRow.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
 }else if(mode==='mind')mindPage();else if(mode==='big')bigPage();
 else{
  if(page==='card'&&indexed.has(id)){
   if(real&&prev==='mind'){scope='core';clearMap()}
   if(prev==='mind'&&branchHash.startsWith('#mind/exam/')){form=forms[Number(branchHash.split('/')[2])]||'';score()}
   const link=prev==='papers'?'#papers/'+(focusPaper||''):(prev==='mind'||prev==='big')?branchHash:'';
   if(!filtered().includes(indexed.get(id))){clearMap();if(real&&!indexed.get(id).n){scope='core';score()}}
   cur=indexed.get(id);from=link;hide=false;document.body.classList.add('hasCard');renderMap();
   const a=$('.result.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
  }else{clearMap();renderMap()}
 }
 window.scrollTo(0,0);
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
function mindPage(){
 branchHash=location.hash;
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
 <div class="crumb"><div class="pathSwitch"><a href="#mind" class="${exam?'':'on'}">按知识点</a><a href="#mind/exam" class="${exam?'on':''}">按卷面题型</a></div>${join(chain,v=>'<a href="'+v.path+'">'+esc(v.label)+'</a>')}<small>${uniq(node.list.map(v=>v.key)).length} 个知识点 · ${node.list.length} 种题型 · ${sum(node.list,c=>c.methods.length)} 种解法</small></div>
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
 <div class="actions"><a href="#map">返回题型地图</a>${printButton()}</div></section>
 <section class="paperGrid bigGrid"><div class="panel bigMenu">
 ${switchTab(false)}<div class="bigOption"><select id="bigSelect" aria-label="按试卷或专题筛选大题">
 ${option('','全部大题',selected)}${real?'':option('true','高考真题 · 2023 起',selected)+option('city','全部深圳调研',selected)}
 <optgroup label="按涉及的知识分支">${join(areas,v=>option(v,G[areas.indexOf(v)],selected))}</optgroup>
 <optgroup label="按试卷">${join(set,v=>option(v.id,v.short,selected))}</optgroup></select><small>${matches.length} 道</small></div>
 <div class="bigList">${join(matches,x=>`<a class="paperRow ${x===cur?'active':''}" href="#big/${selected||'all'}/${x.n}/${x.s.id}"><small>${esc(x.s.short)} · 第 ${x.n} 题</small><b>${esc(x.title)}</b></a>`)}</div></div>
 <article class="panel bigView"><div class="row"><span>${esc(s.short)} · 第 ${n} 题</span>${ext(s.url,'看原卷')}</div>
 <h2>${esc(title)}</h2>
 <div class="steps">${join([['第一步',first],['往下做',next],['检查与换路',check]],([label,copy])=>`<div><b>${label}</b><p>${math(copy)}</p></div>`)}</div>
 <h3>${rows.length>1?'分小问看解法':'这道题用到的方法'}</h3>
 ${join(rows,([name,txt,...keys])=>`<div class="piece"><b>${esc(name)}</b><section><p>${esc(txt)}</p>${join(keys,k=>`<a href="#card/${k}">${esc(indexed.get(k).name)} <small>${indexed.get(k).methods.length} 种解法</small></a>`)}</section></div>`)}
 <a class="goBig" href="#papers/${s.id}">查看本卷所有题号 →</a></article></section>`;
 const active=$('.bigList .active'),list=$('.bigList');
 if(active){list.scrollTop=active.offsetTop-list.offsetTop-list.clientHeight/3;list.scrollLeft=active.offsetLeft-list.offsetLeft-10}
}

window.addEventListener('hashchange',route);
route();

})();
