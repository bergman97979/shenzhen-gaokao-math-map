/* A small worked example for each leaf. All coordinates and plots are local. */
window.nodeGraphic=id=>{
 const ink='#1d476a',red='#af3d30',teal='#057564',faint='#9bb4cb',blue='#165fb2';
 const path=(d,c=ink,w=2,dash=false,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${dash?'stroke-dasharray="5 4"':''}/>`;
 const circ=(x,y,r=3,c=teal,fill=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.6"/>`;
 const txt=(x,y,t,c=ink,size=14)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${c}">${t}</text>`;
 const pill=(x,y,w,s,em=false)=>`<rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="7" fill="${em?'#dcf3ec':'#ebf2fa'}" stroke="${em?'#94cfc3':'#c7dbea'}"/>`+txt(x,y+5,s,em?teal:ink);
 const seq=(a,b,c,v='+',w='=')=>pill(51,48,92,a)+txt(106,53,v)+pill(161,48,88,b)+txt(215,53,w)+pill(269,48,90,c,true);
 const axis=(x,y)=>path(`M16 ${y}H305M${x} 104V10`,faint,1.3)+path(`M300 ${y-3}l5 3-5 3M${x-3} 15l3-5 3 5`,faint,1.3);
 const arrow=(x,y,z,c)=>path(`M${x} ${y}H${z}m-5-4 5 4-5 4`,c);
 const graph=(f,l,h,x,y,sx,sy)=>path(Array.from({length:101},(_,i)=>{const a=l+i*(h-l)/100;return (i===0?'M':'L')+(x+sx*a).toFixed(2)+' '+(y-sy*f(a)).toFixed(2)}).join(' '),blue,2.4);
 const row=(y,v,capt)=>v.map((a,i)=>pill(47+i*75,y,65,a,i===capt)).join('');
 let s='';
 switch(+id){
 case 1:s=path('M43 89L84.5 17.12L153.67 89Z')+path('M84.5 17.12L153.67 89',red,3)+path('M55 68.2A24 24 0 0 1 67 89',teal)+txt(50,48,'3')+txt(99,107,'4')+txt(83,79,'60°',teal)+txt(140,47,'a',red)+txt(241,46,'a² = 9 + 16 − 12')+txt(241,74,'= 13',red,18);break;
 case 2:s=path('M33 91H163V16Z')+path('M153 91V81H163',faint)+path('M33 91L163 16',teal,3)+txt(65,86,'30°',blue)+txt(99,43,'b',teal)+txt(175,58,'5')+txt(246,42,'斜边是短边')+txt(246,71,'的 2 倍',teal,17);break;
 case 3:s=path('M60 22L30 94H180L60 22',ink)+path('M60 22V94',red,2,true)+path('M60 86H68V94',red,1.4)+txt(75,65,'h',red)+txt(102,108,'底')+txt(246,39,'同一块面积')+txt(246,64,'6 × 4 = 8 × h',teal)+txt(246,88,'h = 3',teal);break;
 case 4:s=path('M23 78H153M23 78L55.5 21.71L153 78',ink)+path('M50 78A27 27 0 0 0 36.5 54.6',teal)+txt(58,68,'C',teal)+txt(194,33,'A + B = 2C')+txt(212,60,'2C + C = 180°')+txt(212,87,'C = 60°',teal);break;
 case 5:s=path('M15 93L51 56H161L125 93Z',faint,1.5,false,'#f0f6fc')+path('M80 74H138M80 74L54 88',ink)+path('M80 74V12m-4 6 4-6 4 6',teal)+txt(93,26,'n',teal)+txt(139,65,'u')+txt(43,91,'v')+txt(232,33,'n · u = 0')+txt(232,58,'n · v = 0')+txt(232,85,'两式一起解',teal);break;
 case 6:s=path('M24 28H124V103Z',ink)+path('M24 28V8M24 28H175',faint)+path('M24 28L124 103',blue,3)+path('M124 28V103',red,3)+txt(76,20,'4')+txt(138,68,'3',red)+txt(55,76,'5',blue)+txt(241,44,'线面角的正弦')+txt(241,76,'3 ÷ 5',teal,19);break;
 case 7:s=path('M82 13L19 95H155ZM82 13L78 68L19 95M78 68L155 95',ink)+path('M82 13L85 79',red,2,true)+path('M19 95L78 68L155 95Z',blue,1.5,false,'#e1effd')+txt(99,52,'h',red)+txt(235,36,'3V = 底面积 × 高')+txt(235,64,'60 = 15 × h')+txt(235,90,'h = 4',teal);break;
 case 8:s=circ(80,56,45,blue,'none')+path('M50 22V90M50 56H80',teal)+circ(80,56)+circ(50,22,2,red)+circ(50,90,2,red)+txt(29,26,'7',red)+txt(29,95,'1',red)+txt(94,50,'4',teal)+txt(224,42,'球心在中垂面上')+txt(224,72,'(1 + 7) ÷ 2 = 4',teal);break;
 case 9:s=pill(58,54,100,'全队 30')+arrow(109,54,130,ink)+pill(175,54,86,'女生 12',true)+arrow(220,54,239,ink)+pill(278,54,75,'高三 9',true)+txt(175,90,'分母',teal)+txt(278,90,'分子',teal);break;
 case 10:s=path('M53 56L98 26H212L265 56M53 56L98 86H212L265 56',faint)+txt(33,61,'投币')+pill(156,26,140,'0.5 × 0.9')+pill(156,86,140,'0.5 × 0.5')+txt(156,60,'+',teal)+txt(288,61,'0.7',teal,18);break;
 case 11:s=seq('9 × 1/3','−3 × 2/3','1')+txt(51,87,'得分')+txt(161,87,'扣分',red)+txt(269,87,'平均',teal);break;
 case 12:s=path('M23 17H147V95H23ZM85 17V95M23 56H147',faint)+path('M55 36L116 75',teal,1.5,true)+path('M55 75L116 36',red,1.5,true)+txt(54,41,'30',teal)+txt(116,41,'10',red)+txt(54,81,'15',red)+txt(116,81,'5',teal)+txt(228,39,'30 × 5 = 150',teal)+txt(228,66,'10 × 15 = 150',red)+txt(228,91,'交叉积相等');break;
 case 13:s=path('M16 25H204M16 70H142',blue,10)+path('M142 70H204',teal,10)+path('M142 12V83',faint,1.2,true)+txt(235,31,'30')+txt(79,97,'前 4 项共 20')+txt(213,99,'第 5 项是 10',teal);break;
 case 14:s=row(30,['4','6','10','18'],3)+row(80,['2','4','8','16'],3)+txt(160,59,'每项减 2，下面一行每次翻倍',teal,12);break;
 case 15:s=txt(159,29,'½ − ⅓    +    ⅓ − ¼    +    ¼ − ⅕    +    ⅕ − ⅙',ink,15)+path('M47 38H273',red,1.7)+txt(159,63,'中间的正负项成对抵消')+txt(159,94,'1/2 − 1/6 = 1/3',teal,17);break;
 case 16:s=txt(160,27,'(2n + c)(3n + 1) = 6n² + 14n + 4')+seqAt('c','1','4','×','=',74);break;
 case 17:s=arrow(27,55,293,ink)+path('M45 47V63M188 47V63M272 47V63',ink)+txt(45,81,'0')+txt(188,81,'2')+txt(272,81,'3')+txt(116,35,'导数为负 ↘',red)+txt(237,35,'为正 ↗',teal)+circ(188,55)+txt(187,103,'最小值',teal);break;
 case 18:s=axis(48,92)+graph(x=>7-(x-2)**2,-.8,4.8,48,92,42,10)+path('M48 22H132V92',teal,1.5,true)+circ(132,22)+txt(166,16,'(2, 7)',teal)+txt(260,43,'最高点',teal);break;
 case 19:s=path('M25 96L137 20M25 96H137V20',faint,1.7,true)+circ(25,96,3,blue)+circ(137,20,3,blue)+circ(81,58,4)+txt(112,70,'(3, 5)',teal)+txt(226,38,'横坐标和为 6')+txt(226,65,'纵坐标和为 10')+txt(226,94,'各除以 2',teal);break;
 case 20:s=axis(108,58)+graph(x=>x*x,-2.35,2.35,108,58,23,8.5)+path('M101.1 102.2L174.7 11.4',teal,2.3)+circ(108,92,3,red)+circ(154,24)+txt(66,97,'(0, −4)',red)+txt(125,19,'(2, 4)',teal)+txt(243,44,'过给定点',red)+txt(243,71,'另找切点',teal);break;
 case 21:s='<ellipse cx="91" cy="56" rx="74" ry="44.4" stroke="#165fb2" fill="none" stroke-width="2"/>'+path('M31.8 56H150.2L91 11.6V56',teal)+circ(31.8,56)+circ(150.2,56)+txt(80,39,'3')+txt(117,74,'4')+txt(133,26,'5')+txt(242,46,'焦距 8')+txt(242,74,'9 + 16 = 25',teal);break;
 case 22:s=axis(53,87)+graph(x=>x*x,-1.4,2.55,53,87,36,10.8)+path('M31.4 89.16L144.8 21.12',teal,2.3)+path('M38.09 85.15H139.91V24.05',red,1.5,true)+circ(38.09,85.15)+circ(139.91,24.05)+txt(233,43,'横差的平方是 8')+txt(233,72,'弦长平方还要 × 5',teal);break;
 case 23:s=circ(87,55,44,blue,'none')+path('M43 55H131',teal,2.6)+circ(43,55)+circ(87,55)+circ(131,55)+txt(27,60,'O')+txt(66,45,'3')+txt(109,45,'3')+txt(233,46,'圆心距 + 半径')+txt(233,75,'3 + 3 = 6',teal,17);break;
 case 24:s=path('M19 87H171L76 30Z',blue)+path('M76 30V87M76 78H85V87',red,1.8,true)+txt(62,63,'3',red)+txt(95,104,'8')+txt(241,48,'2 × 12 = 8h')+txt(241,77,'h = 3',teal);break;
 case 25:s=row(30,['−3','−2','−1','1'])+row(84,['−2','−1','0','2'])+txt(160,62,'步长加起点 1，得到终点',teal,12)+path('M20 105H73M247 105H298',teal,3);break;
 case 26:s='<rect x="35" y="12" width="250" height="88" rx="14" fill="#eff6ff" stroke="#a6bdd4"/><rect x="51" y="30" width="145" height="54" rx="11" fill="#daf2eb" stroke="#8bcbb9"/>'+txt(80,61,'D(v)',teal)+txt(146,61,'1，2',teal,16)+txt(243,38,'D(u)',blue)+txt(242,68,'3',blue,16);break;
 case 27:s=row(58,['2','5','8','11'],2)+txt(86,25,'+3',teal)+txt(161,25,'+3',teal)+txt(236,25,'+3',teal)+txt(160,103,'每一步都跨过同样多的下标');break;
 case 28:s=Array.from({length:6},(_,i)=>{let f=[0,2,4,5].includes(i);return circ(35+i*50,47,17,f?teal:faint,f?'#e1f4ee':'white')+txt(35+i*50,52,i+1,f?teal:ink)}).join('')+txt(160,94,'3 在两组中都出现，只数一次',teal);break;
 }
 function seqAt(a,b,c,u,v,y){return pill(51,y,92,a)+txt(106,y+5,u)+pill(161,y,88,b)+txt(215,y+5,v)+pill(269,y,90,c,true)}
 return `<svg class="mx-art" viewBox="0 0 320 114" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="500" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
};

window.hardSketch=k=>{
 const primary='#144a83',orange='#a94020',green='#007564',axis='#98adc1';
 const text=(x,y,t,c=primary,z=13)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="2.8" paint-order="stroke">${t}</text>`;
 const path=(d,c=primary,w=1.9,dash=false)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="4 3"':''}/>`;
 const line=(a,b,c,w=1.8,d=false)=>path('M'+a+'L'+b,c,w,d);
 const circle=(p,r=3,c=green,f=c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${f}" stroke="${c}" stroke-width="1.5"/>`;
 const axes=(x,y)=>path(`M12 ${y}H312m-6-3 6 3-6 3M${x} 162V8m-3 6 3-6 3 6`,axis,1.2)+text(311,y-9,'x',axis)+text(x+11,14,'y',axis);
 const graph=(f,l,h,pt,c=primary)=>path(Array.from({length:181},(_,i)=>{const a=l+i*(h-l)/180;return (i?'L':'M')+pt(a,f(a))}).join(' '),c);
 const pt=(c,r,a)=>[c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)];
 let s='';
 if(k==='n21:22'){
  const p=(x,y)=>[33+x*80,146-y*46];
  s=axes(33,146)+graph(t=>t-Math.log(t),.063,3.3,p)+line(p(0,1.5),p(3.3,1.5),orange)+text(279,68,'y = t',orange);
  for(const [x,y,t] of [[.30170956,1.5,'a'],[1,1,'1'],[2.35767667,1.5,'b']]){
   s+=line(p(x,y),p(x,0),axis,1.3,true)+circle(p(x,y))+text(p(x,0)[0],162,t)
  }
 }else if(k==='n22:22'){
  const p=(x,y)=>[36+x*110,137-y*31];
  s=axes(36,137)+graph(x=>x*x,0,2,p)+graph(x=>2*x-Math.sqrt(x),0,2.4,p,green)+circle(p(0,0),3,primary,'white')+text(226,26,'C₁')+text(288,61,'C₂',green)
 }else if(k==='n23:22'){
  const p=(x,y)=>[44+x*73,148-y*61],t=1.35;
  const A=p(2*t,0),B=p(0,2/t),T=p(t,1/t),M=p(t*.52,1.48/t);
  s=axes(44,148)+graph(x=>1/x,.46,3.5,p)+line(A,B,green)+line(M,p(t*.52,0),axis,1.4,true)+line(M,p(0,1.48/t),axis,1.4,true)+text(32,162,'O');
  for(const [a,dx,dy,name] of [[A,4,15,'A'],[B,-13,-3,'B'],[M,-5,-10,'M'],[T,4,-11,'T']])s+=circle(a)+text(a[0]+dx,a[1]+dy,name,green)
 }else if(k==='n24:19'){
  for(let j=0;j<8;j++){
   const x=24+j*34;s+=text(x+17,41,j+1);
   for(let i=0;i<2;i++){
    const y=51+i*34,f=(j+i)%2?'#fff':'#345275';
    s+=`<rect x="${x}" y="${y}" width="34" height="34" fill="${f}" stroke="#95aabe"/>`;
    if((!i&&j===1)||(i&&j===5))s+=`<rect x="${x+1}" y="${y+1}" width="32" height="32" fill="#ffeedc"/>`+path(`M${x+9} ${y+9}l16 16m0-16-16 16`,orange,2.5)
   }
  }
  s+=text(160,145,'叉号表示第一问删去的格子',orange)
 }else if(k==='n25:19'){
  const o=[158,88];s=circle(o,68,axis,'none')+circle(o,34,axis,'none')+circle(o,2,axis);
  const B=pt(o,68,.51);
  for(let j=0;j<3;j++){
   const p=pt(o,34,j*2*Math.PI/3);
   s+=line(p,B,orange,1.05,true)+circle(p,3,primary)+text(p[0]+(j?-15:12),p[1]+4,'A'+'₀₁₂'[j])
  }
  for(let j=0;j<4;j++){
   const p=pt(o,68,.51+j*Math.PI/2);
   s+=circle(p)+text(p[0]+(p[0]<158?-15:15),p[1]+4,'B'+'₀₁₂₃'[j],green)
  }
 }else if(k==='n26:18'){
  const p=(x,y)=>[160+33*x,85-33*y],u=(20+Math.sqrt(1800))/28,v=(20-Math.sqrt(1800))/28;
  const P=p(u-2,u),Q=p(v-2,v),R=p(2-u,-u),F=p(-2,0);
  s=axes(160,85)+'<ellipse rx="99" ry="73.79024" cx="160" cy="85" fill="none" stroke="#144a83" stroke-width="2"/>'+line(P,Q,green)+line(Q,R,orange)+line(P,R,axis,1.5,true)+text(170,100,'O');
  for(const [a,dx,dy,t] of [[P,10,0,'P'],[Q,-12,7,'Q'],[R,-11,0,'R'],[F,2,-11,'F']])s+=circle(a)+text(a[0]+dx,a[1]+dy,t)
 }else if(k==='n26:19'){
  const o=[160,87];
  for(let j=0;j<12;j++){
   const p=pt(o,65,Math.PI/2-j*Math.PI/6);
   s+=circle(p,13,j===0?green:axis,'white')+text(p[0],p[1]+4,j,j===0?green:primary,12)
  }
  s+=text(160,83,'格子编号')+text(160,103,'顺时针',green,12)+path('M192 48Q206 58 208 72m-5-5 5 5 3-7',green)
 }
 return s?`<svg class="mx-hardart" width="320" height="172" viewBox="0 0 320 172" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="题设示意图" font-family="PingFang SC, Microsoft YaHei, sans-serif" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`:'';
};
window.rvPicture=(id,solved=true)=>{
 id=+id;
 if(id>=5&&id<=8)return window.rvSolid(id,solved);
 if(!solved&&id!==1&&id!==3)return '';
 if(id>=9&&id<=12)return window.rvProb(id);
 if(id>=21&&id<=24)return window.rvConic(id);
 const ink='#183c62',blue='#1a63b7',red='#af3f30',green='#08735e',gray='#98afc8';
 const path=(d,c=ink,w=2,dash=false,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="5 4"':''} fill="${f}"/>`;
 const dot=(x,y,c=blue,r=3,fill=c)=>`<circle cx="${x}" cy="${y}" stroke="${c}" stroke-width="1.7" fill="${fill}" r="${r}"/>`;
 const t=(x,y,v,c=ink,k=14)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${k}">${v}</text>`;
 const row=(y,vs,em=[],redset=[],spacing=68)=>vs.map((v,j)=>{
  const x=160+(j-(vs.length-1)/2)*spacing,f=em.includes(j),r=redset.includes(j);
  return `<rect x="${x-spacing/2+2}" y="${y-15}" width="${spacing-4}" height="30" rx="5" fill="${f?'#d8f3eb':r?'#fbe7df':'#e8f0fb'}"/>`+t(x,y+5,v,f?green:r?red:ink)
 }).join('');
 const axes=(x,y)=>path(`M18 ${y}H302m-5-4 5 4-5 4M${x} 152V9m-4 5 4-5 4 5`,gray,1.3);
 const fn=(a,b,fx,fy,col)=>path(Array.from({length:121},(_,i)=>{const x=a+i*(b-a)/120;return (i?'L':'M')+fx(x).toFixed(2)+' '+fy(x).toFixed(2)}).join(' '),col,2.1);
 let s='';
 switch(id){
 case 1:
  s=path('M45 150L171 24L189 150ZM189 150H261L171 24')+t(171,16,'A')+t(40,168,'B')+t(189,168,'C')+t(267,168,'D')+t(99,80,'7')+t(165,91,'5');
  if(solved)s+=path('M165 150A24 24 0 0 1 185.61 126.24',blue,3)+path('M185.61 126.24A24 24 0 0 1 213 150',red,3)+t(64,25,'邻补角',green)+t(64,44,'余弦互为相反数',green,12);
  break;
 case 2:
  s=path('M52 123L226 22.54L284 123Z')+path('M226 22.54L168 123',red,2.5)+dot(168,123,red)+t(37,127,'A')+t(225,15,'C')+t(168,141,'B₂',red)+t(284,141,'B₁')+t(104,115,'30°',green)+t(217,98,'2',red)+t(268,72,'2')+t(160,169,'B 在同一射线上有两个可行位置',green);
  break;
 case 3:
  s=path('M150 30L25.29 102L243.53 84Z')+t(150,20,'A')+t(14,112,'B')+t(257,92,'C')+dot(150,91.71,blue)+t(152,111,'D')+t(79,55,'8')+t(210,51,'6');
  if(solved)s+=path('M150 30V91.71',blue,1.9)+path('M123.28 45.43L150 91.71L176.72 45.43',red,2,true)+t(120,77,'h',red)+t(179,77,'h',red)+t(160,147,'两块面积用同一个高 h',green);
  break;
 case 4:s=t(160,26,'三个内角恰好拼成平角')+path('M54 137A106 106 0 0 1 266 137',gray,1.5,true)+path('M32 137H288M160 137L107 45.2M160 137V31')+t(95,108,'A = 2B',blue)+t(136,69,'B',green)+t(213,99,'C',red)+t(160,165,'C = π − 3B，故 sin C = sin 3B');break;
 case 13:
  s=t(160,22,'先把两行的相同部分对齐')+row(51,['a₁','2a₂','⋯','2ⁿ⁻¹aₙ'],[3],[],74)+row(89,['a₁','2a₂','⋯','无此项'],[],[],74)+path('M14 114H306',gray,1.4)+t(160,138,'相减只留下最后一项',green)+t(160,164,'首项要回到原式，用 n = 1 算',red);break;
 case 14:
  s=t(160,22,'让倒数到 1 的距离每次缩短到三分之一')+path('M22 98H300',gray,1.5)+path('M40 98H280',blue,3)+path('M200 98H280',green,4)+path('M253.33 98H280',red,4);
  [40,200,253.33,280].forEach((x,j)=>{s+=dot(x,98,[blue,green,red,ink][j])+t(x,j%2?125:83,['1/2','5/6','17/18','1'][j],[blue,green,red,ink][j])});
  s+=t(160,161,'bₙ 越来越大，正数 aₙ = 1/bₙ 越来越小',ink,13);break;
 case 15:
  s=t(160,23,'以 n = 5 为例，对齐下标')+row(56,['','','b₃','b₄','b₅','b₆','b₇'],[5,6],[],43)+row(99,['−b₁','−b₂','−b₃','−b₄','−b₅','',''],[],[0,1],43)+path('M101 114L132 42M144 114L175 42M187 114L218 42',gray,1.5)+t(160,144,'中间抵消，首尾各留下两项',green)+t(160,165,'一般情形用两组相邻差处理，n = 1 也成立',ink,12);break;
 case 16:
  s=t(160,19,'d = 1，e = 3 后再配常数项')+row(46,['u','v','v + 3u','uv'])+row(82,['1','6','9','6'],[0,1])+row(118,['2','3','9','6'],[0,1])+t(160,160,'两组都满足一次项和常数项的要求',green);break;
 case 17:
  s=t(160,23,'看正根 t 在右端点的哪一侧');
  for(const [y,root]of [[71,172],[127,277]]){
   s+=path(`M23 ${y}H303`,gray,1.6)+path(`M49 ${y}H${Math.min(root,234)}`,green,3);
   if(root<234)s+=path(`M${root} ${y}H234`,red,3)+t(204,y-9,'−',red,17);
   s+=dot(49,y,ink,2)+dot(234,y,ink,2)+dot(root,y,blue)+t(49,y+18,'0')+t(234,y+18,'2')+t(root,y+18,'t',blue)+t(111,y-8,'导数为正',green,13)
  }s+=t(160,171,'峰值在区间内取 t，越过右端则取 2',ink,13);break;
 case 18:{
  const a=2*Math.SQRT2-2,X=u=>38+228*u,Y=u=>142-124*u;
  s=axes(38,142)+fn(0,1,X,u=>Y(1-u),blue)+fn(0,1,X,u=>Y(u*u/4),green)+path(`M${X(a)} 142V${Y(1-a)}H38`,red,1.5,true)+t(27,157,'0')+t(266,159,'1')+t(304,158,'a')+t(104,38,'1 − a',blue)+t(258,85,'a²/4',green)+t(160,176,'两条限制中较高的那条，在交点处最低',ink,12)+dot(X(a),Y(1-a),red);break;
 }
 case 19:
  s=path('M27 94H294M86 53V157',gray,1.5)+fn(-.43,2.43,u=>162+76*(u-1),u=>94-57*(1-(u-1)**2),blue)+path('M48 122.5H275M162 20V153',green,1.5,true)+dot(68.92,122.5,red)+dot(255.08,122.5,red)+t(55,114,'x₁',red)+t(267,114,'x₂',red)+t(190,25,'x = 1',green)+t(66,32,'u = 2x − x²',blue)+t(160,173,'示意取 u₀ ∈ (−1, 0)，两根关于 1 对称',ink,13);
  break;
 case 20:{
  const X=u=>208+102*u,Y=u=>65-17*u;
  s=axes(208,65)+fn(-1.45,1,X,u=>Y(2*u**3),blue)+fn(-1.48,1,X,u=>Y(-2.25*u*u),green)+fn(-1.5,-.18,X,u=>Y(6*u+4),red)+path('M44 65H293',red,1.6,true)+dot(208,65,red)+dot(106,99,blue)+dot(72,133,green)+t(140,19,'y = 6x + 4',red)+t(62,56,'y = 0',red)+t(160,173,'原点的水平切线也要保留',ink);break;
 }
 case 25:{
  const p=Math.sqrt(6);
  for(const [top,o,sym] of [[53,0,'终点 y'],[124,-2,'步长 d']]){
   s+=t(160,top-23,sym,ink)+path(`M20 ${top}H300`,gray,1.3);
   for(const [l,h] of [[-4,-p],[-2,2],[p,4]]){
    s+=path(`M${160+32*l} ${top}H${160+32*h}`,blue,3);
    for(const u of [l,h])s+=dot(160+32*u,top,blue,3,Math.abs(u)===4?blue:'white')
   }
   for(let u=-4;u<=4;u++)s+=t(160+32*u,top+19,String(u+o),ink,12)
  }s+=t(160,170,'同一位置的读数减 2，空心端点不取',green,13);break;
 }
 case 26:
  s=t(160,28,'长距离可以拆成若干段相同的小步')+path('M28 99H292',ink,1.6);
  for(let i=0;i<4;i++){
   const x=28+i*66;
   s+=path(`M${x} 99q33-58 66 0l-8-4m8 4-1-8`,green,1.8)+t(x+33,62,'h',green)+dot(x,99)
  }s+=dot(292,99)+t(28,119,'a')+t(292,119,'b')+t(160,156,'示意分成 4 段。实际取 n 使 h ≤ 1',ink,13);break;
 case 27:
  s=t(160,22,'先处理前 8 个下标，再把剩下的按三项一组排好',ink,12);
  for(let i=1;i<=8;i++){
   const x=30+(i-1)*37,ban=[2,7].includes(i);
   s+=dot(x,87,ban?gray:[1,3,5].includes(i)?green:blue,13,'white')+t(x,92,i);
   if(ban)s+=path(`M${x-10} 97l20-20`,red)
  }
  s+=path('M30 72V49H178V72M104 49V72',green)+path('M141 102V125H289V102M215 125V102',blue)+t(160,163,'两组三项的下标公差都是 2',ink);break;
 case 28:
  s=dot(87,87,gray,65,'none')+path('M22 87H152M87 22V152',green,2.2)+path('M22 87L87 22L152 87L87 152Z',blue,1.5,true);
  for(let k=0;k<12;k++)s+=dot(87+65*Math.cos(k*Math.PI/6),87+65*Math.sin(k*Math.PI/6),k%3===0?green:gray,k%3===0?4:2);
  s+=t(237,57,'这 4 点含两条直径')+t(237,85,'先选任一条直径')+t(237,107,'都会数到它们')+t(237,138,'重复的一次要减去',red);break;
 }
 return s?`<svg class="rv-sk" viewBox="0 0 320 180" role="img" aria-label="${solved?'关键关系图解':'题设示意图'}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" font-family="PingFang SC,Microsoft YaHei,sans-serif">${s}</svg>`:''
};
/* Parallel projections for 5–7. Figure 8 is a Euclidean section at equal scales. */
window.rvSolid=(id,solved=false)=>{
 const ink='#1d476a',rear='#627d99',blue='#165fb2',green='#057564',orange='#ad412c';
 const pts={},fixed=n=>Math.round(n*100)/100;
 const mix=(p,q,t=.5)=>pts[p].map((a,i)=>fixed(a+t*(pts[q][i]-a)));
 let title='',shade='',back='',front='',marks='',letters='';
 const line=(d,c,w,dashed=false)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dashed?' stroke-dasharray="4.5 4"':''}/>`;
 const join=keys=>keys.split(' ').map(k=>pts[k].join(',')).join(' ');
 function edge(keys,dash=false,col=dash?rear:ink,w=dash?1.55:1.85){
  const s=line('M'+join(keys),col,w,dash);
  if(dash)back+=s;else front+=s
 }
 function face(keys,fill='#ddf4ee'){shade+=`<polygon fill="${fill}" points="${join(keys)}"/>`}
 function point(k,xy,dx,dy,color=ink,mark=false){
  const [x,y]=pts[k]=xy;
  const name=k.length>1?k[0]+'<tspan font-size="11.5" font-style="normal" dy="3.3">'+k[1]+'</tspan>':k;
  letters+=`<text x="${fixed(x+dx)}" y="${fixed(y+dy)}" fill="${color}">${name}</text>`;
  if(mark)marks+=`<circle cx="${x}" cy="${y}" r="3.2" stroke="white" stroke-width="1" fill="${color}"/>`;
 }
 function right(p,o,q,len=9){
  const axis=k=>{
   const a=pts[k].map((x,i)=>x-pts[o][i]),f=len/Math.hypot(...a);
   return a.map(x=>x*f)
  };
  const u=axis(p),v=axis(q);
  const corner=(a,b)=>pts[o].map((x,i)=>fixed(x+a*u[i]+b*v[i])).join(',');
  marks+=line('M'+[corner(1,0),corner(1,1),corner(0,1)].join(' '),green,1.4)
 }
 switch(+id){
 case 5:{
  title=solved?'补出 AB 中点 O，连接 PO、CO，平面 PCG 与平面 PCO 重合':'三棱锥 P-ABC，M、N 分别为 PA、PB 的中点，G 是底面重心';
  point('A',[48,92],-13,3);point('B',[264,98],13,5);
  point('C',[227,150],3,17);point('P',[161,19],-9,-4);
  point('M',mix('P','A'),-14,1,blue,true);point('N',mix('P','B'),10,-5,blue,true);
  pts.O=mix('A','B');
  point('G',mix('O','C',1/3),-12,7,blue,true);
  face('A C B','#f0f5fb');
  edge('A B',true);edge('M N',true,blue,2.2);
  if(solved){
   face('P C O');point('O',pts.O,-14,-6,green,true);
   edge('P O C',true,green,2.1);
   right('P','O','B');right('A','O','C')
  }
  edge('A P B C A');edge('P C',false,solved?green:ink);
  break
 }
 case 6:{
  title=solved?'阴影为截面 AB₁C₁D，向量 A₁B 指向该面的法向，蓝色虚线是 A₁E':'正方体 ABCD-A₁B₁C₁D₁，E 是 BC₁ 的中点，蓝色虚线是 A₁E';
  // Front face has true shape. The receding edge projects to (56,−28).
  point('A',[80,154],-4,17);point('B',[184,154],5,17);
  point('C',[240,126],13,5);point('D',[136,126],2,17);
  point('A1',[80,50],-15,4);point('B1',[184,50],-4,-8);
  point('C1',[240,22],14,2);point('D1',[136,22],-7,-7);
  point('E',mix('B','C1'),13,6,blue,true);
  face('B C C1 B1','#eff5fb');
  edge('D1 D C',true);edge('A D',true,solved?green:rear);
  if(solved){
   face('A B1 C1 D');
   edge('D C1',true,green);
   edge('A B1',false,green,2);
   edge('A1 B',false,orange,2.15);
   marks+=line('M124,101 L132,102 131,94',orange,2);
   pts.X=mix('A1','B');right('B1','X','B',8);
   letters+=`<text x="119" y="79" fill="${orange}" font-weight="bold">n</text>`
  }
  edge('B C1',false,rear,1.5);edge('A1 E',true,blue,2.3);
  edge('A B C C1 D1 A1 A');edge('A1 B1 B');
  edge('B1 C1',false,solved?green:ink);
  break
 }
 case 7:{
  title=solved?'H 是 BC 的中点，AH、PH 是两个面的高，三角形 MBC 将原锥分成两个小锥':'三棱锥 P-ABC，PA 垂直底面，M 在 PA 上且 PM 为 MA 的两倍';
  point('P',[212,19],-11,-4);point('A',[212,151],0,18);
  point('B',[45,83],-13,5);point('C',[273,83],13,5);
  point('M',mix('P','A',2/3),14,13,blue,true);
  face('P B C','#f0f5fb');edge('B C',true);
  if(solved){
   face('B M C','#dceefa');point('H',mix('B','C'),-13,-6,green,true);
   edge('P H A',true,green,2.15);right('P','H','C');right('B','H','A');
   edge('B M C',false,blue,1.8)
  }
  edge('P B A C P');edge('P A');
  break
 }
 case 8:{
  if(!solved)return '';
  title='含原点 O 和球心 S 的竖直截面。半径 ST 垂直于切平面 z=1，T 是切点';
  // Horizontal section coordinate u satisfies (x,y) = u (2,1)/sqrt(5).
  const ax=fixed(160-21*Math.sqrt(5));
  point('S',[160,88],13,5,green,true);point('T',[160,25],10,-7,orange,true);
  point('O',[ax,46],-13,2,blue,true);
  shade+=`<circle cx="160" cy="88" r="63" fill="#f1f7fd" stroke="${ink}" stroke-width="1.85"/>`;
  front+=line(`M${ax},152V8m-4,6 4,-6 4,6`,rear,1.45);
  front+=line('M42 25H278',orange,2.1);
  edge('O S',false,blue,1.7);edge('S T',false,green,2.2);
  pts.W=[278,25];right('S','T','W',9);
  letters+=`<text x="${ax-12}" y="16" fill="${ink}">z</text><text x="252" y="18" fill="${orange}">z = 1</text>`;
  letters+=`<text x="160" y="172" font-size="13" font-family="PingFang SC,Microsoft YaHei,sans-serif" font-style="normal" fill="${ink}">过原点和球心的竖直截面</text>`;
  break
 }
 default:return ''
 }
 return `<svg class="rv-sk" viewBox="0 0 320 180" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><title>${title}</title>${shade}${back}${front}${marks}<g text-anchor="middle" font-size="15" font-family="Times New Roman,Times,serif" font-style="italic" paint-order="stroke" stroke="white" stroke-width="2.4">${letters}</g></svg>`
};
window.rvProb=id=>{
 const ink='#183c62',blue='#1a63b7',red='#af3f30',green='#08735e',gray='#98afc8',ice='#e8f0fb',rose='#fbe7df',mint='#d8f3eb';
 const t=(x,y,v,c=ink,size=14,w=500)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="middle">${v}</text>`;
 const rect=(x,y,w,h,f,r=5,c='none')=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}"/>`;
 const path=(d,c=gray,w=1.5,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
 let s='',label='';
 switch(+id){
 case 9:{
  label='和为偶数有12对，积是3的倍数有13对，其中6对同时满足。交换条件只改变分母。';
  const oval=(x,c,f='none')=>`<ellipse cx="${x}" cy="76" rx="82" ry="46" stroke="${c}" stroke-width="1.7" fill="${f}"/>`;
  const h=46*Math.sqrt(1-(40/82)**2);
  s=t(84,18,'A 和为偶数 · 12 对',blue,14,600)+t(233,18,'B 积是 3 的倍数 · 13 对',red,13,600)
   +oval(120,'none',ice)+oval(200,'none',rose)
   +path(`M160 ${76-h}A82 46 0 0 1 160 ${76+h}A82 46 0 0 1 160 ${76-h}Z`,'none',0,mint)
   +oval(120,blue)+oval(200,red);
  ['仅 A','共有','仅 B'].forEach((v,j)=>{
   const x=84+76*j,c=[blue,green,red][j];
   s+=t(x,71,v,c)+t(x,93,['6 对','6 对','7 对'][j],c,15,700);
  });
  s+=t(160,141,'全部 28 对，两圈外共 9 对',ink,13)
    +rect(83,164,144,26,ice)+t(83,169,'P(B | A) = 6/12',blue,15,600)
    +rect(237,164,144,26,rose)+t(237,169,'P(A | B) = 6/13',red,15,600);
  break;
 }
 case 10:{
  label='两次移球依次为红红、红白、白红、白白且末次取红的概率分别为18/64、12/64、4/64、9/64，合计43/64。';
  const ball=(x,y,n,isRed)=>rect(x,y,58,24,isRed?rose:'#fff',7,isRed?'#eeb9a6':gray)
     +t(x,y+5,`${isRed?'红':'白'} ${n}/4`,isRed?red:ink,14,600);
  [34,124,199,276].forEach((x,i)=>{s+=t(x,17,['甲 → 乙','乙 → 甲','末次取红','整条路径'][i],ink,13,600)});
  [56,116].forEach((y,j)=>{
   s+=path(`M63 ${y}H71V${y-15}H75M71 ${y}V${y+15}H75`,gray,1.6)+ball(34,y,j?1:3,j===0);
  });
  [[2,3,18],[2,2,12],[1,4,4],[3,3,9]].forEach(([back,last,total],j)=>{
   const y=41+30*j;
   s+=t(84,y+5,'×')+ball(124,y,back,j%2===0)+t(164,y+5,'×')+t(199,y+5,last+'/4',ink,15)
    +t(233,y+5,'=')+rect(276,y,64,24,mint)+t(276,y+5,total+'/64',green,15,600);
  });
  s+=path('M9 150H311','#d5e2f0',1)+t(160,171,'末次取红  (18 + 12 + 4 + 9) ÷ 64 = 43/64',green,14,600);
  break;
 }
 case 11:{
  label='按甲乙丙顺序列出名牌。六种分法中，无人拿对两种，一人拿对三种，三人拿对一种。对应总分为零、二、九。';
  s=t(160,16,'按甲、乙、丙的顺序列名牌，绿色表示拿对',ink,13)
   +path('M109 27V149M211 27V149','#d5e2f0',1.2);
  [['乙丙甲','丙甲乙'],['甲丙乙','丙乙甲','乙甲丙'],['甲乙丙']].forEach((group,j)=>{
   const cx=58+102*j;
   s+=t(cx,40,'拿对 '+[0,1,3][j]+' 人',blue,14,600);
   group.forEach((order,k)=>{
    const y=85+27*(k-(group.length-1)/2);
    [...order].forEach((ch,i)=>{
     const x=cx+28*(i-1),ok=ch==='甲乙丙'[i];
     s+=rect(x,y,25,23,ok?green:ice,4)+t(x,y+5,ch,ok?'#fff':ink,14,ok?700:500);
    });
   });
   s+=t(cx,145,[0,2,9][j]+' 分 · '+group.length+'/6',ink,14,600);
  });
  s+=rect(160,166,302,24,mint)+t(160,171,'E(X) = (0 × 2 + 2 × 3 + 9 × 1) ÷ 6 = 5/2',green,14,600);
  break;
 }
 case 12:{
  label='参加观星者中26人报名，24人未报名。未参加者中14人报名，36人未报名。卡方统计量6介于临界值3.841与6.635之间。';
  [['观星活动','已报名','未报名','合计'],['参加',26,24,50],['未参加',14,36,50],['合计',40,60,100]].forEach((row,i)=>{
   row.forEach((v,j)=>{
    const x=49+74*j,y=13+22*i,hit=i===1&&j===1,total=i===3||j===3,head=i===0||j===0;
    s+=rect(x,y,72,20,hit?mint:head?ice:total?'#f0f5fa':'#f8fafc',3)
     +t(x,y+5,v,hit?green:head?blue:ink,head?13:14,hit||total?700:500);
   });
  });
  s+=path('M19 119H302l-6-4m6 4-6 4',gray,1.7)+path('M71 114V125',blue,2)+path('M251 114V125',red,2)
   +path('M71 119H210',blue,2.7)+path('M210 119H251',red,2)
   +`<circle cx="210" cy="119" r="5" fill="${green}" stroke="#fff" stroke-width="1.3"/>`
   +t(210,109,'χ² = 6',green,15,700)+t(71,142,'3.841',blue,14,600)+t(251,142,'6.635',red,14,600)
   +rect(82,163,144,26,ice)+t(82,168,'0.05 拒绝独立假设',blue,14,600)
   +rect(238,163,144,26,rose)+t(238,168,'0.01 证据不足',red,14,600);
  break;
 }
 }
 return s?`<svg class="rv-sk" viewBox="0 0 320 180" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" font-family="PingFang SC,Microsoft YaHei,sans-serif">${s}</svg>`:'';
};
window.rvConic=id=>{
 const ink='#183c62',blue='#1a63b7',red='#af3f30',green='#08735e',gray='#98afc8';
 const xy=(x0,y0,s)=>(x,y)=>[x0+s*x,y0-s*y];
 const path=(d,c=ink,w=1.8,dash=false,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"${dash?' stroke-dasharray="4 3"':''}/>`;
 const line=(a,b,c,w,dash)=>path('M'+a+'L'+b,c,w,dash);
 const text=(x,y,t,c=ink,z=14)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" fill="${c}" stroke="#fff" stroke-width="2.8" paint-order="stroke">${t}</text>`;
 const dot=([x,y],c=ink)=>`<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="#fff" stroke-width="0.8"/>`;
 const oval=([x,y],rx,ry,c,f='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
 const right=(p,a,b,c=ink,r=7)=>{
  const end=q=>{const x=q[0]-p[0],y=q[1]-p[1],k=r/Math.hypot(x,y);return [p[0]+k*x,p[1]+k*y]};
  const u=end(a),v=end(b);
  return path('M'+u+'L'+[u[0]+v[0]-p[0],u[1]+v[1]-p[1]]+'L'+v,c,1.5);
 };
 const axes=([x,y],l,r)=>line([l,y],[r,y],gray,1.3)+path('M'+[r-5,y-3]+'L'+[r,y]+'L'+[r-5,y+3],gray,1.3)
  +line([x,173],[x,6],gray,1.3)+path('M'+[x-3,11]+'L'+[x,6]+'L'+[x+3,11],gray,1.3)
  +text(r-2,y-8,'x',ink,13)+text(x+11,14,'y',ink,13);
 const svg=(label,d)=>`<svg class="rv-sk" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180" role="img" aria-label="${label}" font-family="PingFang SC, Microsoft YaHei, sans-serif" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
 if(id===21){
  const s=10.5,Q=xy(85,90,s),O=Q(0,0),F=Q(0,5),G=Q(0,-5),P=Q(24/5,7/5);
  return svg('焦点在纵轴上。直角在 P，直角边长为 6 和 8，斜边长为 10。',
   path('M'+F+'L'+P+'L'+G+'Z','none',0,false,'#e3f6f0')+axes(O,12,163)
   +oval(O,s*Math.sqrt(24),s*7,blue)+line(F,G,red,2.3)+line(P,F,green,2.3)+line(P,G,green,2.3)
   +right(P,F,G)+dot(F,red)+dot(G,red)+dot(P,green)
   +text(71,43,'F₁',red)+text(71,147,'F₂',red)+text(147,69,'P',green)+text(74,105,'O')
   +text(240,38,'直角在 P 处',ink,15)+text(240,68,'PF₁ = 6，PF₂ = 8',green)
   +text(240,98,'2c = 10',red)+text(240,128,'2a = 6 + 8 = 14',blue)+text(240,155,'两条直角边可互换',ink,13));
 }
 if(id===22){
  const s=25,Q=xy(77,90,s),O=Q(0,0),T=Q(0,2),M=Q(1/3,1);
  const end=x=>Q(x,2-3*x),A=end((2-Math.sqrt(14))/6),B=end((2+Math.sqrt(14))/6);
  const key=(y,c,t)=>line([163,y-5],[187,y-5],c,2.6)+text(248,y,t,c);
  return svg('过 T 的弦 AB 的中点 M 沿绿色小椭圆运动。竖直弦的中点为 O。',
   axes(O,13,141)+oval(O,s,3*s,blue)+oval(Q(0,1),s/3,s,green,'#e3f6f0',2.2)
   +line(A,B,red,2)+dot(A,red)+dot(B,red)+dot(T)+dot(O,green)+dot(M,green)
   +text(52,21,'A',red)+text(112,119,'B',red)+text(65,106,'O',green)
   +line([81,40],[111,40],ink,1.3)+text(120,45,'T')
   +line([89,65],[111,65],green,1.3)+text(120,70,'M',green)
   +key(39,blue,'原椭圆')+key(68,red,'过 T 的弦 AB')+key(97,green,'中点 M 的轨迹')
   +text(229,129,'弦竖直时，M 在 O 点。',ink,13)+text(229,153,'弦水平时，M 在 T 点。',ink,13));
 }
 if(id===23){
  const s=28,Q=xy(99,76,s),O=Q(0,0),A=Q(-2,0),B=Q(1,0),C=Q(2,0),P=Q(4/5,-8/5),H=Q(1/5,-12/5);
  const end=x=>Q(x,-(3*x+9)/4),L=end(-3.25),R=end(1.45);
  return svg('P 的轨迹是以 C 为圆心的圆。H 是 C 在已知直线上的垂足。最短时 P 位于线段 CH 上。',
   oval(C,2*s,2*s,green,'#edf9f6')+axes(O,5,232)
   +line(A,P,gray,1.5,true)+line(B,P,gray,1.5,true)+line(L,R,blue,2)
   +line(C,P,green,2.3)+line(P,H,red,3.1)+right(H,C,R)
   +dot(A)+dot(B)+dot(C,green)+dot(P,red)+dot(H,blue)
   +text(43,68,'A')+text(127,68,'B')+text(163,68,'C',green)+text(88,92,'O')
   +text(129,141,'P',red)+text(91,157,'H',blue)
   +text(267,38,'垂足为 H',ink,13)+text(267,69,'CH = 3')
   +text(267,99,'CP = 2',green)+text(267,129,'PH = 1',red)
   +text(240,161,'最短距离为 3 − 2 = 1',red,13));
 }
 if(id===24){
  const s=54,Q=xy(52,118,s),A=Q(0,0),B=Q(4,0),P=Q(2,1),M=Q(2,0),r=23,t=r/Math.sqrt(5);
  const arc='M'+[P[0]-2*t,P[1]+t]+'A'+r+','+r+' 0 0 0 '+[P[0]+2*t,P[1]+t];
  return svg('角 APB 最大时，P 位于 AB 中垂线与直线 y 等于 1 的交点，角 APB 为钝角。',
   path('M'+A+'L'+P+'L'+B+'Z',blue,2.1,false,'#edf5ff')
   +line(Q(-.7,1),Q(4.7,1),green,1.9)+line(Q(2,1.85),Q(2,-.22),gray,1.6,true)+right(M,P,B)
   +path(arc,red,2.2)+dot(P,red)+dot(A,blue)+dot(B,blue)
   +text(36,54,'y = 1',green)+text(196,46,'P(2, 1)',red,15)+text(176,100,'θ',red,15)
   +text(52,136,'A(0, 0)')+text(268,136,'B(4, 0)')+text(160,139,'中点',ink,13)
   +text(160,166,'最大角是钝角，cos θ = −3/5',red));
 }
 return '';
};
