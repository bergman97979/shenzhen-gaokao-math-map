window.basePic=id=>{
 const ink='#163e65',blue='#1264bb',green='#087862',red='#b23d30',gray='#91adc7',pale='#ebf3ff',mint='#e3f6ef';
 const t=(x,y,str,color=ink,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}">${str}</text>`;
 const path=(d,c=ink,w=2,f='none',dash=false)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${dash?'stroke-dasharray="4 4"':''}/>`;
 const circle=(x,y,r,c=blue,f='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.6" fill="${f}"/>`;
 const rect=(x,y,w,h,fill=pale,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
 const card=(x,y,w,str,color=ink,fill=pale)=>rect(x-w/2,y-16,w,32,fill)+t(x,y+5,str,color);
 const dot=(x,y,c=green)=>circle(x,y,2.8,c,c);
 const axes=(x,y,r)=>path(`M${x-r} ${y}H${x+r}l-5 -3m5 3-5 3M${x} ${y+r}V${y-r}l-3 5m3-5 3 5`,gray,1.3);
 const polar=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)].map(v=>+v.toFixed(3));
 const arc=(x,y,r,a,b,c=blue,width=2)=>path(`M${polar(x,y,r,a)}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${polar(x,y,r,b)}`,c,width);
 const ray=(x,y,r,a,c=blue)=>path(`M${x} ${y}L${polar(x,y,r,a)}`,c,2.3)+dot(...polar(x,y,r,a),c);
 const ring=(x=84,y=86,r=62)=>circle(x,y,r,gray,'#f8fbff')+axes(x,y,r+13);
 const ladder=(a,b,c)=>card(254,37,153,a,blue)+card(254,86,153,b)+card(254,135,153,c,green,mint)+path('M254 55V66m-4-4 4 4 4-4M254 104V115m-4-4 4 4 4-4',gray,1.5);
 const arrow=(x,y,z,col=gray)=>path(`M${x} ${y}H${z}l-5-4m5 4-5 4`,col,1.7);
 const side=(s1,s2,s3)=>t(253,42,s1,blue)+t(253,83,s2,ink)+card(253,128,153,s3,green,mint);
 let body='',title='';
 switch(id){
 case 'tunit':{
  title='第三象限的纵坐标与第四象限的横坐标相加';
  body=ring()+ray(84,86,62,210,red)+ray(84,86,62,300,green)
   +path('M30.306 117H84M115 139.694V86',gray,1.5,'none',true)
   +path('M84 86V117',red,3.6)+path('M84 86H115',green,3.6)
   +t(23,145,'7π/6',red)+t(132,159,'5π/3',green)+t(117,77,'1/2',green)+t(64,133,'−1/2',red)
   +t(252,42,'正弦读纵坐标',red)+t(252,81,'余弦读横坐标',green)+card(252,128,152,'−1/2 + 1/2 = 0');
  break;
 }
 case 'tterm':{
  title='终边上点的横纵坐标与到原点的距离';
  body=ring(88,90,65)+path('M88 90H49',red,3)+path('M49 90V38',green,3)
   +path('M49 82H57V90',gray,1.4)+ray(88,90,65,126.86989765,blue)
   +t(33,28,'(−3, 4)')+t(67,109,'−3',red)+t(37,68,'4',green)+t(77,58,'5',blue)+t(101,108,'O')
   +side('r = 5','cos α = −3/5','tan α = 4/(−3)');
  break;
 }
 case 'tquad':{
  title='同一条水平线与单位圆交于两点，保留第二象限的交点';
  body=ring(84,90,65)+path('M32 51H136',gray,1.8,'none',true)
   +path('M32 90V51L84 90',green,2.5)+path('M136 51V90',gray,1.5,'none',true)
   +dot(32,51,green)+circle(136,51,3,red,'white')+path('M130 45l12 12m0-12-12 12',red,1.8)
   +t(48,110,'−4/5',green)+t(125,110,'4/5',red)+t(64,44,'3/5',blue)
   +ladder('纵坐标为 3/5','第二象限取左边','cos α = −4/5');
  break;
 }
 case 'tconvert':{
  title='从正横轴逆时针走过半周，再走四十五度';
  body=ring()+arc(84,86,47,0,180,blue,3)+arc(84,86,47,180,225,green,3)+ray(84,86,62,225,green)
   +t(108,70,'π',blue)+path('M21 114L40.58 103.99',green,1.3)+t(16,131,'π/4',green)+t(36,153,'225°',green)
   +ladder('225° = 180° + 45°','π + π/4','5π/4');
  break;
 }
 case 'tsector':{
  title='半径六，弧长四π，圆心角是一整圈的三分之一';
  body=circle(84,89,64,gray,'#f8fbff')+path('M84 89H148A64 64 0 0 0 52 33.574Z',blue,2,pale)
   +arc(84,89,64,0,120,green,3.5)+arc(84,89,17,0,120,blue)
   +t(121,107,'6',blue)+t(103,61,'120°',ink)+t(136,31,'4π',green)
   +side('弧长占整圈 1/3','面积也占 1/3','36π ÷ 3 = 12π');
  break;
 }
 case 'tindu':{
  title='正负角对应的点关于横轴对称，横坐标相同';
  body=ring()+ray(84,86,62,60,blue)+ray(84,86,62,-60,green)
   +path('M115 32.306V139.694',gray,1.6,'none',true)+path('M84 86H115',red,3)
   +t(139,34,'π/3',blue)+t(144,147,'−π/3',green)+t(130,77,'1/2',red)
   +ladder('−13π/3 + 4π','−π/3','cos(−π/3) = 1/2');
  break;
 }
 case 'ttan':{
  title='分子和分母同除以余弦平方，化成正切的式子';
  body=t(170,23,'同除以 cos²x，再代入 tan x = 2')
   +t(34,61,'分子',blue)+card(138,56,134,'(tan x + 1)²')+arrow(211,56,232)+card(280,56,82,'3² = 9',blue)
   +t(34,104,'分母',green)+card(138,99,134,'1 + 2tan²x',green,mint)+arrow(211,99,232)+card(280,99,82,'1 + 8 = 9',green,mint)
   +t(170,151,'分子和分母相等，比值为 1',ink,16);
  break;
 }
 case 'tsym':{
  title='展开和的平方，两个平方项合为一，交叉项就是二倍角正弦';
  body=t(170,23,'(sin x + cos x)² = 1/4',ink,16)
   +card(85,57,145,'sin²x + cos²x',blue)+t(170,62,'+')+card(254,57,145,'2sin x cos x',green,mint)
   +path('M85 76V87m-4-4 4 4 4-4M254 76V87m-4-4 4 4 4-4',gray,1.6)
   +t(85,108,'1',blue,16)+t(170,108,'+')+t(254,108,'sin 2x',green,16)
   +card(170,143,228,'sin 2x = 1/4 − 1 = −3/4',green,mint);
  break;
 }
 case 'tturn':{
  title='把已知锐角逆时针再转六十度得到目标角';
  const a=36.86989765;
  body=ring(84,91,62)+ray(84,91,62,a,blue)+ray(84,91,62,a+60,green)
   +arc(84,91,28,0,a,blue)+arc(84,91,35,a,a+60,green,3)
   +t(126,81,'θ',blue,16)+t(101,49,'π/3',green)+t(54,23,'目标角',green,14)
   +t(248,51,'已知 θ = x − π/6',blue)+t(248,86,'目标角 x + π/6')+card(248,127,149,'= θ + π/3',green,mint);
  break;
 }
 case 'tsumdiff':{
  title='差角变和角时变号项增加两份';
  body=t(170,22,'每格是 1/10，加两格就从差角到和角')
   +t(67,57,'sin(α − β)',blue)+t(67,98,'sin(α + β)',green)
   +t(294,57,'1/5',blue)+t(294,98,'2/5',green);
  for(let i=0;i<4;i++){
   if(i<2)body+=rect(125+32*i,39,29,24,blue,3);
   body+=rect(125+32*i,80,29,24,i<2?blue:green,3);
  }
  body+=path('M189 63V69H250V63',green,1.5)+t(220,55,'+ 2 格',green)
   +card(170,142,264,'1 − 2 × (2/5)² = 17/25',green,mint);
  break;
 }
 case 'tsumprod':{
  title='正弦积是余弦积的三倍，和角用减法，差角用加法';
  body=t(170,21,'cos A cos B = u，sin A sin B = 3u');
  for(const [y,sign,out]of [[55,'−','−2u'],[102,'+','4u']]){
   body+=t(62,y+5,sign==='−'?'cos(A+B)':'cos(A−B)')
    +card(130,y,35,'u',blue)+t(163,y+5,sign,ink,17)+card(207,y,53,'3u',green,mint)
    +t(282,y+5,'= '+out,sign==='−'?blue:green,16)
  }
  body+=t(170,150,'−2u = −1/3，所以 u = 1/6，4u = 2/3');
  break;
 }
 case 'taddtan':{
  title='和角正切的分子与分母均为六分之五';
  body=t(170,22,'先算分子、分母，再相除')
   +t(73,65,'1/2 + 1/3',blue)+t(73,104,'1 − 1/2 × 1/3',green)+path('M11 79H135',ink)
   +t(151,85,'=',ink,17)+t(195,65,'5/6',blue,17)+t(195,104,'5/6',green,17)+path('M170 79H220',ink)
   +t(239,85,'=',ink,17)+card(286,79,54,'1',green,mint)+t(170,147,'分母为 5/6，和角的正切存在',green);
  break;
 }
 case 'tdouble':{
  title='正弦平方占九分之四，余弦平方占九分之五，相差九分之一';
  body=t(170,22,'把 1 分成 9 格，每格为 1/9');
  for(let i=0;i<9;i++)body+=rect(18+i*34,39,31,32,i<5?blue:green,4);
  body+=t(101,96,'cos²x = 5/9',blue)+t(254,96,'sin²x = 4/9',green)
   +card(170,137,268,'cos 2x = 5/9 − 4/9 = 1/9',green,mint);
  break;
 }
 case 'thalf':{
  title='原角在第二象限，半角在第一象限';
  body=ring(84,90,64)+ray(84,90,64,126.86989765,blue)+ray(84,90,64,63.43494882,green)
   +arc(84,90,34,0,126.86989765,blue)+arc(84,90,24,0,63.43494882,green)
   +t(33,30,'A',blue,16)+t(134,31,'A/2',green,16)+side('0 < A/2 < π/2','tan²(A/2) = 4','tan(A/2) = 2');
  break;
 }
 case 'tpower':{
  title='合成正弦波，在八分之三π处取到一个最大值';
  const x=a=>29+284*a, y=a=>119-33*a;
  body=path('M13 119H324l-5-3m5 3-5 3M29 149V12l-3 5m3-5 3 5',gray,1.4)
   +path(`M29 ${y(1)}H313`,gray,1.5,'none',true)
   +path(`M29 ${y(1+Math.SQRT2)}H${x(3/8)}V119`,green,1.5,'none',true)
   +path(Array.from({length:161},(_,i)=>{const u=i/160;return(i?'L':'M')+x(u).toFixed(2)+' '+y(1+Math.SQRT2*Math.sin(2*Math.PI*u-Math.PI/4)).toFixed(2)}).join(' '),blue,2.4)
   +dot(x(3/8),y(1+Math.SQRT2))+t(x(3/8),26,'最大值 1 + √2',green)
   +t(16,90,'1')+t(17,133,'0')+t(x(3/8),139,'3π/8',green)+t(314,142,'π')+t(326,110,'x')+t(170,164,'y = 1 + √2 sin(2x − π/4)',blue,15);
  break;
 }
 case 'tcombine':{
  title='系数向量长为二，方向在第四象限';
  body=ring()+path('M84 86H137.694',blue,3)+path('M137.694 86V117',red,3)
   +ray(84,86,62,330,green)+arc(84,86,38,0,330,green)
   +t(102,78,'√3',blue)+t(157,108,'−1',red)+t(96,111,'2',green)+t(67,41,'φ',green,16)
   +side('R² = 3 + 1 = 4','φ 在第四象限','φ = 11π/6');
  break;
 }
 case 'tid':{
  title='同乘一加余弦，利用平方差得到正弦平方';
  body=t(170,22,'分子、分母同乘 1 + cos x')
   +t(96,58,'(1 − cos x)(1 + cos x)',blue)+t(96,98,'sin x (1 + cos x)')+path('M11 76H180')
   +arrow(187,76,206)+t(267,58,'sin²x',blue)+t(267,98,'sin x (1 + cos x)')+path('M212 76H323')
   +card(170,141,263,'sin x ≠ 0，约去一个 sin x',green,mint);
  break;
 }
 default:return '';
 }
 return `<svg class="comp-visual" viewBox="0 0 340 172" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" font-family="PingFang SC, Microsoft YaHei, sans-serif" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
};
window.graphPic=id=>{
 const navy='#163e65',blue='#1264bb',green='#087862',red='#b23d30',soft='#94aec5',wash='#e2f3ec';
 const {sin,cos,tan,atan,PI:p,SQRT2:r}=Math;
 let s='';
 const n=x=>Number(x.toFixed(3));
 const path=(d,c=navy,w=2,dash=false,fill='none')=>s+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+(dash?'stroke-dasharray="4 4"':'')+'/>';
 const line=(x,y,u,v,c=soft,w=1.2,dash=false)=>path('M'+[x,y].map(n)+'L'+[u,v].map(n),c,w,dash);
 const text=(x,y,v,c=navy,z=14,align='middle')=>s+='<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+z+'" text-anchor="'+align+'" fill="'+c+'">'+v+'</text>';
 const dot=(x,y,c=green,empty=false,radius=3.6)=>s+='<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+radius+'" fill="'+(empty?'#fff':c)+'" stroke="'+c+'" stroke-width="1.8"/>';
 const rect=(x,y,w,h,c=wash)=>s+='<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="4" fill="'+c+'"/>';
 const graph=(lo,hi,xc,yc,c=blue,w=2.5)=>path(Array.from({length:181},(_,i)=>{const u=lo+(hi-lo)*i/180;return (i?'L':'M')+n(xc(u))+','+n(yc(u))}).join(''),c,w);
 const height=(x,y,u,v,c=soft)=>line(x,y,u,v,c,1.15,true);
 const axis=(x,y,name='x',Y=13,B=121)=>{
  line(15,y,318,y);path('M313 '+(y-3)+'l5 3-5 3',soft,1.4);
  line(x,B,x,Y);path('M'+(x-3)+' '+(Y+5)+'l3 -5 3 5',soft,1.4);text(328,y+4,name);
 };
 const caption=(v,c=navy)=>text(170,164,v,c,14);
 const range=(x,u,y,v,c=green)=>{
  line(x,y,u,y,c,1.5);line(x,y-4,x,y+4,c,1.5);line(u,y-4,u,y+4,c,1.5);text((x+u)/2,y-7,v,c);
 };
 const unit=()=>{
  dot(84,77,navy,true,56);
  line(13,77,157,77);line(84,10,84,143);text(70,95,'O',soft);
 };
 const C=a=>[84+56*cos(a),77-56*sin(a)];
 const ray=(a,c=green)=>{const [x,y]=C(a);line(84,77,x,y,c,1.6);dot(x,y,c)};
 switch(id){
 case 'tperiod':{
  const X=u=>36+134*u,Y=u=>115-70*Math.abs(sin(p*u));
  axis(36,115,'x',34);graph(0,2,X,Y);graph(0,1,X,Y,green,3.3);
  range(36,170,27,'最小正周期 π/3');
  ['0','π/3','2π/3'].forEach((t,i)=>{dot(X(i),115,red);text(X(i),136,t)});
  caption('零点之间的每一段都向上，形状相同');break;
 }
 case 'tcenter':{
  const X=u=>172+126*u,Y=u=>78+43*sin(p*u);
  line(X(-5/6),12,X(-5/6),122);height(15,78,316,78,green);
  graph(-1,1,X,Y);dot(172,78,red);height(172,83,172,120);
  dot(X(-.5),35);dot(X(.5),121);text(109,24,'最高 3',green);text(235,139,'最低 1',green);
  text(224,62,'(π/3, 2)',red);text(33,68,'中线 2',green);text(171,139,'π/3',red);
  caption('最高与最低的中点就是对称中心');break;
 }
 case 'ttanc':{
  const Y=u=>77-17*tan(p*u),a=atan(2.53)/p;
  axis(186,77,'x',32);[18,162,306].forEach(x=>height(x,30,x,122));
  [90,234].forEach((x,i)=>{graph(-a,a,u=>x+144*u,Y);dot(x,77,i?green:blue);text(x,136,i?'π/6':'−π/3',i?green:blue);height(x,83,x,117)});
  text(197,70,'0');range(90,234,24,'零点间隔 π/2');
  caption('原点右侧的第一个零点是 π/6');break;
 }
 case 'teven':{
  const X=u=>92+151*u,Y=u=>74+42*cos(p*u);
  rect(92,25,151,97);axis(92,74);graph(-.45,1.44,X,Y);graph(0,1,X,Y,green,3.3);
  height(243,33,243,124);dot(92,116,red);dot(243,32,red);
  text(92,137,'0');text(243,139,'π/3');text(65,137,'−2',red);text(245,18,'2',red);
  caption('完整递增段从谷到峰，横向长度恰为半周期');break;
 }
 case 'tgraph':{
  const X=u=>45+257*u,Y=u=>77-40*sin(2*p*u);
  line(45,36,45,122);height(12,77,312,77,green);graph(0,1,X,Y);
  dot(45,77,red);dot(X(.25),37);dot(X(.75),117);height(X(.25),40,X(.25),125);
  range(45,X(.25),23,'T/4');
  text(26,70,'3');text(125,30,'5',green);text(238,136,'1',green);
  text(45,136,'0');text(X(.25),136,'π/4');text(302,136,'π');height(302,79,302,122);
  caption('从上穿中线到第一个峰，走过四分之一周期');break;
 }
 case 'tshift':{
  const origin=242,X=u=>origin+154*u;
  line(39,118,305,118);line(origin,12,origin,121);
  height(X(-1),55,X(-1),119);height(X(-.5),91,X(-.5),119);
  dot(origin,20,blue);text(261,25,'原点',blue,14,'start');
  path('M242 20L88 56l6-6m-6 6 8 3',blue,2.2);text(126,28,'先左移 π/3',blue);
  dot(88,56);path('M88 56L165 92l-4-7m4 7-8 1',green,2.2);dot(165,92,green);
  text(227,81,'再将横坐标减半',green);
  ['−π/3','−π/6','0'].forEach((v,i)=>text(X(-1+i/2),137,v));
  caption('跟踪同一个点的横坐标，纵坐标始终为 0');break;
 }
 case 'tmodel':{
  const X=t=>39+18.6*t,Y=t=>83-39*cos(p*(t-2)/6);
  line(39,31,39,125);height(15,83,317,83);graph(0,14,X,Y);range(X(2),X(8),24,'相隔 6 小时');
  [2,4,8].forEach(t=>{height(X(t),Y(t),X(t),128);dot(X(t),Y(t),t===4?red:green);text(X(t),142,t+'时')});
  text(59,41,'5',green);text(141,59,'4 米',red);text(188,104,'1 米',green);text(23,75,'3');
  caption('从峰到谷用 6 小时，整个周期为 12 小时');break;
 }
 case 'tmono':{
  const X=u=>168+139*u,Y=u=>77-43*sin(p*u);
  rect(X(-.5),25,139,102);axis(X(-1/3),77,'',13,124);
  graph(-1,1,X,Y);graph(-.5,.5,X,Y,green,3.3);
  height(X(.5),34,X(.5),127);dot(X(-.5),120,green);dot(X(.5),34,green);dot(X(0),77,red);
  text(X(-.5),142,'−π/12');text(X(.5),142,'5π/12');text(X(0)+21,97,'π/6',red);
  caption('图示 k = 0 的递增段，左右每隔 π 重复一次');break;
 }
 case 'tmax':{
  const X=t=>41+254*t,Y=t=>116-79*sin(p*(1/6+2*t/3));
  axis(41,116);height(41,76.5,295,76.5);height(168,37,168,116);height(295,76.5,295,116);
  graph(0,1,X,Y);[0,.5,1].forEach((t,i)=>{dot(X(t),Y(t),i===1?red:green);text(X(t),136,['0','π/6','π/3'][i])});
  text(168,26,'最高 2',red);text(21,81,'1',green);text(295,63,'1',green);
  caption('两端都取最小值，中间还要检查峰顶');break;
 }
 case 'trange':{
  const X=t=>160+127*t,Y=t=>106-42*(t*t-t);
  axis(160,106,'t');graph(-1,1,X,Y);height(X(.5),Y(.5),X(.5),126);
  [-1,.5,1].forEach((t,i)=>{dot(X(t),Y(t),i===1?red:green);text(X(t),141,['−1','1/2','1'][i])});
  text(71,20,'最大 2',green);text(233,87,'最小 −1/4',red);height(227,91,224,110);
  caption('横轴是 t = sin x，只看 −1 到 1 的部分');break;
 }
 case 'tintomega':{
  const X=u=>31+330*u,F=(u,k)=>74+42*cos(k*p*u),R=X(2/3);
  rect(31,29,132,95);axis(31,74,'',23);
  graph(0,.85,X,u=>F(u,1));graph(0,.85,X,u=>F(u,2),green);
  height(R,53,R,122);height(163,28,163,122);dot(R,53,red);
  text(30,137,'0');text(163,137,'2π/5');text(R,137,'2π/3',red);
  text(84,19,'|n| = 2',green);text(286,20,'|n| = 1',blue);text(249,39,'2',red);
  caption('两条曲线都在浅色区间内递增，且在红点相交');break;
 }
 case 'teq':{
  const X=u=>38+262*u,Y=u=>73-45*sin(p*(1/6+2*u));
  axis(38,73,'u',12);height(15,50.5,314,50.5,green);graph(0,1,X,Y);
  [0,1/3,1].forEach((u,i)=>{height(X(u),54,X(u),122);dot(X(u),50.5,i===2?red:green,i===2);text(X(u),140,['π/6','5π/6','13π/6'][i],i===2?red:navy)});
  text(22,43,'1/2',green);text(289,29,'不取',red);
  caption('先筛角 u，空心点对应不取的右端点');break;
 }
 case 'tquadsolve':{
  unit();line(22,49,146,49,green);[p/6,5*p/6].forEach(a=>ray(a));ray(3*p/2,red);
  text(22,39,'5π/6',green);text(143,39,'π/6',green);text(84,155,'3π/2',red);
  text(242,42,'sin x = 1/2',green,16);text(242,64,'同一高度有两个点');
  text(242,101,'sin x = −1',red,16);text(242,124,'最低处只有一个点');break;
 }
 case 'thom':{
  unit();line(77,84,130,31,green,1.5,true);ray(p/2,red);ray(p/4);
  text(40,17,'π/2',red);text(144,26,'π/4',green);text(241,42,'cos x = 0',red,16);
  text(241,65,'先保留竖直方向');text(241,101,'sin x = cos x',green,16);text(241,124,'取第一象限的角');
  break;
 }
 case 'tineq':{
  unit();path('M35.503 49A56 56 0 0 1 132.497 49',green,4,false,wash);
  line(17,49,151,49,blue,1.5,true);ray(p/6);ray(5*p/6);
  text(20,39,'5π/6',green);text(145,39,'π/6',green);
  text(244,50,'sin x ≥ 1/2',green,16);text(244,77,'保留蓝线上方的弧');text(244,103,'两个实心端点都算',blue);
  break;
 }
 case 'tzero':{
  const X=u=>33+270*u,Y=u=>73+41*cos(6*p*u);
  axis(33,73);graph(0,1,X,Y);
  for(let i=0;i<6;i++){const x=X((2*i+1)/12);dot(x,73,red);text(x,139,'①②③④⑤⑥'[i],red,16)}
  text(24,96,'0');text(303,96,'2π');caption('三个完整周期，六次穿过横轴，端点都非零');break;
 }
 case 'tcount':{
  const X=u=>32+90*u,Y=u=>39+36*(1-cos(2*p*u));
  axis(32,39,'u');graph(0,3,X,Y);rect(X(2),120,90,24);[0,1,2,3].forEach(i=>{
   height(X(i),43,X(i),118);dot(X(i),39,i===3?red:green,i===3);
   text(X(i),137,['0','2π','4π','6π'][i],i===3?red:navy);
  });text(167,21,'u = ωx');caption('终点 ωπ 至少到 4π，但还不能到 6π');break;
 }
 case 'tcross':
 case 'tamplitude':{
  const a=id==='tcross',X=u=>34+267*u,A=t=>a?44*sin(3*t):32*sin(2*t),B=t=>a?44*sin(t):32*r*sin(t);
  axis(34,76,'x',26);graph(0,1,X,u=>76-A(2*p*u));graph(0,1,X,u=>76-B(2*p*u),green);
  const m=a?[0,1,3,4,5,7]:[0,1,4,7];
  m.forEach(j=>dot(X(j/8),76-B(j*p/4),red));dot(301,76,red,true);text(29,139,'0');text(167,139,'π');text(300,139,'2π');
  text(91,18,a?'y = sin 3x':'y = 2 sin 2x',blue);text(243,18,a?'y = sin x':'y = 2√2 sin x',green);
  caption('实心点共 '+m.length+' 个，空心点不在区间内');break;
 }
 case 'tharm':{
  const X=u=>35+263*u,Y=u=>117-30*(3*cos(p*u/2)-cos(3*p*u/2));
  axis(35,117);graph(0,1,X,Y);height(X(.5),Y(.5),X(.5),119);
  [0,.5,1].forEach((u,i)=>{dot(X(u),Y(u),i===1?red:green);text(X(u),138,['0','π/4','π/2'][i])});
  text(166,21,'最大 2√2',red);text(20,61,'2',green);text(96,92,'递增',green);text(229,92,'递减',green);
  caption('看导数的正负，先增后减的交界点就是峰顶');break;
 }
 case 'tarc':{
  unit();ray(-p/6,blue);ray(p/2,green);
  path('M132.497 105A56 56 0 0 0 84 21',green,3.3);height(112,15,112,139,red);
  text(44,16,'π/2',green);text(145,124,'−π/6',blue);
  text(244,28,'例  a = π/6',navy,16);text(244,60,'看两端点的横坐标');text(244,84,'红线表示 1/2',red);
  text(244,116,'右端角的余弦是 0',green);caption('图示一种情况，任意 a 的证明见下方');break;
 }
 case 'tphaseopt':{
  text(170,20,'先找离 t 最近的奇数倍 π',navy,16);
  line(26,84,314,84);range(44,156,54,'π');range(156,268,54,'π');
  [44,156,268].forEach((x,i)=>{dot(x,84,i===1?soft:green);text(x,108,['−π','0','π'][i])});
  dot(225,84,red);text(225,75,'t',red);line(225,84,268,84,red,2.4);
  text(170,136,'相邻奇数倍相隔 2π，最近距离至多为 π');
  caption('把这段有向差除以 3，就能让 |x| ≤ π/3',green);break;
 }
 default:return '';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" class="comp-visual" viewBox="0 0 340 172" role="img" aria-label="三角函数例题图解" font-family="PingFang SC, Microsoft YaHei, sans-serif" stroke-linejoin="round" stroke-linecap="round"><rect width="340" height="172" rx="12" fill="#f5f9fd"/>'+s+'</svg>'
};
window.triPic=id=>{
 const ink='#163e65',blue='#1264bb',green='#087862',red='#b23d30',gray='#87a6c5',pale='#eff6ff';
 let s='',alt='';
 const path=(d,c=ink,w=2,f='none',dash=false)=>s+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" '+(dash?'stroke-dasharray="4 4"':'')+'/>';
 const t=(x,y,l,c=ink,k=15)=>s+='<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+k+'">'+l+'</text>';
 const circle=(x,y,r,c=green,f='none')=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="1.7" fill="'+f+'"/>';
 const dot=(x,y,c=green)=>circle(x,y,2.5,c,c);
 const label=(...ls)=>ls.forEach(e=>t(...e));
 const polar=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)].map(n=>+n.toFixed(4));
 const arc=(x,y,r,a,b,c=blue)=>path('M'+polar(x,y,r,a)+'A'+r+' '+r+' 0 0 0 '+polar(x,y,r,b),c,1.8);
 const side=(a,b,c)=>{
  alt=[a,b,c].join('，');
  s+='<rect x="216" y="106" rx="7" width="120" height="36" fill="#e3f6ef"/>';
  t(276,47,a,blue,14);t(276,81,b,ink,14);t(276,129,c,green,15);
 };
 switch(id){
 case 'tsine':
  path('M20 134L127.77755 71.7746L190.00295 134Z',ink,2,pale);
  path('M20 134L127.77755 71.7746',green,2.8);path('M127.77755 71.7746L190.00295 134',blue,2.8);
  arc(20,134,25,0,30);arc(190.00295,134,19,135,180,green);
  label([17,152,'A'],[193,152,'B'],[127,61,'C'],[67,91,'b',green],[172,95,'4',blue],[71,128,'30°',blue,14],[155,128,'45°',green,14]);
  side('对边配对角','4 ÷ sin 30° = 8','b = 8 sin 45°');break;
 case 'tssa':{
  const ax=18,ay=143,r=96,cx=ax+r*Math.SQRT2;
  const b1=polar(ax,ay,r*(Math.sqrt(1.5)+Math.SQRT1_2),30),b2=polar(ax,ay,r*(Math.sqrt(1.5)-Math.SQRT1_2),30);
  path('M18 143L'+b1+'L'+cx+' 143Z',ink,2,pale);
  path('M'+b1+'L'+cx+' 143',blue,2.7);path('M'+b2+'L'+cx+' 143',green,2.7);
  path('M'+polar(cx,ay,r,69)+'A96 96 0 0 0 '+polar(cx,ay,r,182),gray,1.5,'none',true);
  dot(...b1,blue);dot(...b2,green);
  label([15,161,'A'],[154,161,'C'],[189,45,'B₁',blue],[45,113,'B₂',green],[86,161,'3√2'],[181,105,'3',blue],[112,125,'3',green]);
  side('同一射线上','两点到 C 等距','45° 或 135°');break;
 }
 case 'tradius':
  circle(102,86,63,gray,'#f9fcff');
  path('M102 23L47.4404 117.5H156.5596Z',ink,2,pale);
  path('M47.4404 117.5L102 86L156.5596 117.5',green,2.4);
  path('M47.4404 117.5H156.5596',blue,2.6);arc(102,23,19,-120,-60);dot(102,86);
  label([102,17,'A'],[35,129,'B'],[169,129,'C'],[102,80,'O',green],[102,60,'60°',blue,14],[102,136,'6',blue],[130,94,'R',green]);
  side('边长除以正弦','2R = 6 ÷ sin 60°','R = 2√3');break;
 case 'tcos':
  path('M20 137L71 48.6654L190 137Z',ink,2,pale);path('M71 48.6654L190 137',green,2.8);arc(20,137,22,0,60);
  label([17,155,'A'],[191,155,'B'],[70,38,'C'],[34,90,'3'],[105,155,'5'],[142,88,'a',green],[56,123,'60°',blue,14]);
  side('先求对边平方','9 + 25 − 15','a = √19');break;
 case 'tangle':
  path('M34 139L63.586 28.586L174 139Z',ink,2,pale);arc(34,139,23,0,75,green);arc(174,139,21,135,180);arc(63.586,28.586,21,-105,-45,red);
  label([29,157,'A'],[180,157,'B'],[63,19,'C'],[67,117,'75°',green],[134,128,'45°',blue],[74,74,'60°',red]);
  side('A + B = 120°','A − B = 30°','2A = 150°');break;
 case 'tshape':
  path('M36 135H180L36 27Z',ink,2,pale);path('M36 27L180 135',green,2.8);path('M36 122H49V135',red);
  label([36,18,'A'],[190,142,'B'],[29,153,'C'],[108,153,'a'],[22,86,'b'],[119,71,'c',green]);
  side('把正弦换成边','a² + b² = c²','C = 90°');break;
 case 'tarea':
  path('M18 137L108 47L198 137Z',ink,2,pale);path('M18 137H198',green,2.8);path('M99 56L108 65L117 56',red);
  path('M59 87l8 8M149 96l8-8',ink,1.8);
  label([14,155,'A'],[199,155,'B'],[108,37,'C'],[108,156,'c',green],[50,85,'x'],[166,85,'x'],[54,128,'45°',blue],[162,128,'45°',blue]);
  side('两直角边等长','x² = 2 × 9','c² = 2x²');break;
 case 'theight':
  path('M20 133L153.5 55.9237L198 133Z',ink,2,pale);path('M153.5 55.9237V133',green,2.5);
  path('M153.5 123H143.5V133M144.84 60.924l5 8.66 8.66-5',red,1.6);
  label([16,150,'A'],[201,150,'B'],[154,44,'C'],[153.5,151,'H',green],[136,99,'h',green],[83,85,'3√3'],[188,91,'3'],[99,153,'6'],[68,125,'30°',blue,14]);
  side('同一面积','6h = 3 × 3√3','h = 3√3 / 2');break;
 case 'tinradius':
  path('M25 126H205L25 51Z',ink,2,pale);
  path('M25 51L55 96L205 126M25 126L55 96',gray,1.6,'none',true);
  circle(55,96,30,blue);path('M25 96H55V126M55 96L66.5385 68.3077',green,1.8);dot(55,96);
  label([14,92,'5'],[118,146,'12'],[126,79,'13'],[65,117,'r',green],[37,88,'r',green],[73,91,'r',green]);
  side('三块共用同一高','2S = 30r','r = 2');break;
 case 'tcev':
  path('M23 135L104 27L185 135Z',ink,2,pale);path('M104 27V135',blue,1.9,'none',true);path('M104 27L77 135',green,2.6);path('M104 125H114V135',blue,1.5);
  label([104,18,'A'],[19,153,'B'],[189,153,'C'],[77,153,'D',green],[106,153,'M',blue],[49,75,'5'],[156,75,'5'],[51,128,'2'],[91,128,'1'],[116,85,'4',blue]);
  side('中点 M 是垂足','AD² = 4² + 1²','AD = √17');break;
 case 'tcoord':
  path('M26 64H200l-6 -4m6 4-6 4M122 164V9l-4 6m4-6 4 6',gray,1.3);
  path('M56 64H122V152Z',ink,2,pale);path('M122 64H155L122 20Z',ink,2,pale);
  path('M56 64L122 152M122 20L155 64',blue,2.4);path('M122 152V20',green,2.5);
  label([111,57,'A'],[159,81,'B'],[139,23,'C'],[53,54,'D'],[139,158,'E'],[85,57,'6'],[138,82,'3'],[112,41,'4',green],[137,110,'8',green]);
  side('延长 BA 经过 A','E 与 C 分居两侧','CE = 8 + 4');break;
 case 'tmeasure':
  path('M22 137L172 50.3975V137Z',ink,2,pale);path('M122 137L172 50.3975',blue,2.2);path('M172 50.3975V137',green,3);path('M162 137V127H172',ink,1.6);
  arc(22,137,22,0,30,red);arc(122,137,17,0,60);
  label([22,157,'远'],[122,157,'近'],[74,157,'20 米'],[172,39,'塔顶'],[182,100,'h',green],[67,130,'30°',red,14],[148,126,'60°',blue,14]);
  side('同侧走近','远距 − 近距','相差 20 米');break;
 case 'tratio':
  path('M20 127L107 76.7705L194 127Z',ink,2,pale);arc(107,76.7705,21,-150,-30,red);path('M20 127H194',green,2.7);
  label([17,145,'A'],[198,145,'B'],[107,65,'C'],[56,95,'b',blue],[158,95,'a',blue],[107,145,'c',green],[107,116,'120°',red,14],[107,31,'取等情形',blue,14]);
  side('a = b 时取等','c² = 3a²','比值为 2/3');break;
 case 'tmaxarea':
  path('M23 135L104 27L185 135Z',ink,2,pale);path('M104 27V135',green,2.3,'none',true);path('M104 125H114V135',green,1.5);
  label([104,18,'A'],[19,153,'B'],[189,153,'C'],[64,153,'3'],[145,153,'3'],[49,75,'5'],[156,75,'5'],[117,87,'4',green]);
  side('面积最大时','两腰各长 5','S = 6 × 4 ÷ 2');break;
 case 'tcosnext':
  path('M21 133L105 21L196 133Z',ink,2,pale);path('M105 21L196 133',green,2.8);arc(21,133,25,0,53.1301);arc(196,133,25,129.0939,180,red);
  label([13,151,'B',blue],[198,151,'A',red],[105,15,'C'],[49,75,'4'],[108,151,'5'],[169,72,'√17',green]);
  side('先看 B 再看 A','AC² = 17','A 的对边是 BC');break;
 default:return '';
 }
 return '<svg class="comp-visual" viewBox="0 0 340 172" role="img" aria-label="'+alt+'" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC,Microsoft YaHei,sans-serif"><rect width="340" height="172" rx="9" fill="#f8fbff"/>'+s+'</svg>'
};
window.extraPic=id=>{
const ink='#163e65',blue='#1264bb',green='#087862',red='#b23d30',gray='#8da6c4',p=Math.PI;
const L=(d,c=ink,w=2,dash=false,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="5 4"':''}/>`;
const T=(x,y,t,c=ink,b=14)=>`<text x="${x}" y="${y}" fill="${c}" stroke="#f7faff" stroke-width="3.5" paint-order="stroke" text-anchor="middle" font-size="${b}">${t}</text>`;
const C=(x,y,r=3,c=green,f=c)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.7" fill="${f}"/>`;
const G=(x,y,t,c=green,w=85)=>`<rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="6" fill="#fff" stroke="${c}"/>`+T(x,y+5,t,c);
const F=(fn,min,max,col,x0=28,x1=312,y0=85,sy=45)=>L(Array.from({length:201},(_,i)=>{let x=min+(max-min)*i/200;return (i?'L':'M')+(x0+(x1-x0)*i/200).toFixed(1)+' '+(y0-sy*fn(x)).toFixed(1)}).join(' '),col,2.2);
const axis=(x,y)=>L(`M16 ${y}H328M${x} 145V10`,gray,1.3);
let s='';
switch(id){
case 'txend':s=C(92,84,62,blue,'none')+L('M14 84H169M92 12V156',gray,1.3)+L('M92 84L24.45 123',red,2.6)+L('M65 84A27 27 0 0 0 68.62 97.5',green)+C(38.31,115,3,red)+T(247,43,'−17π/6',red,17)+T(247,79,'加两整圈  +4π')+T(247,115,'7π/6',green,18)+T(247,144,'终边仍在第三象限',ink,13);break;
case 'txdomain':s=T(170,32,'分母为零的位置要挖掉')+L('M29 86H311',blue,4)+C(29,86,4,blue)+C(311,86,4,blue)+C(76,86,5,red,'white')+C(217,86,5,red,'white')+T(29,111,'0')+T(311,111,'π')+T(76,67,'π/6',red)+T(217,67,'2π/3',red)+T(170,148,'两处之间相隔 π/2',green);break;
case 'txchord':s=C(91,87,66,gray,'none')+L('M91 21A66 66 0 0 1 157 87Z',green,2,false,'#a4e7da')+L('M91 21V87H157M91 77H101V87',blue)+T(82,18,'A')+T(167,93,'B')+T(80,100,'O')+T(80,55,4)+T(125,104,4)+T(251,56,'弓形 = 扇形 − 三角形',ink,13)+T(251,96,'4π − 8',green,19)+T(251,127,'只取绿色部分',green);break;
case 'txpair':s=T(170,27,'两角围绕 45° 对称')+G(57,80,'15°',blue)+G(170,80,'45°')+G(283,80,'75°',blue)+L('M100 80H127M213 80H240',gray)+T(114,55,'−30°')+T(226,55,'+30°')+T(170,138,'展开后，一正一负的交叉项抵消',green);break;
case 'txelim':s=C(94,85,63,blue,'none')+L('M14 85H174M94 9V161',gray,1.3)+L('M94 85L138.55 40.45V85Z',green,2)+C(138.55,40.45)+T(158,30,'(1,1)')+T(110,55,'√2',green)+T(250,53,'平方相加',blue)+T(250,90,'x² + y² = 2',ink,17)+T(250,125,'还要验证整圆可取',green);break;
case 'txaxis':s=axis(28,118)+L('M20 79H325',gray,1.4,true)+F(x=>Math.sin(2*x-p/3),0,p,blue,28,312,79,43)+L('M146.33 17V143',green,1.7,true)+C(75.33,79,3,red)+C(146.33,36,3,green)+T(107,101,'中心',red)+T(192,26,'对称轴',green)+T(15,74,'1')+T(170,162,'中心在中线上，轴穿过峰或谷');break;
case 'txcos':s=axis(122.67,80)+F(x=>Math.cos(p/3-2*x),-p/3,2*p/3,blue,28,312,80,45)+F(x=>Math.cos(p/3-2*x),-p/3,p/6,green,28,170,80,45)+C(28,125)+C(170,35)+T(39,147,'−π/3')+T(170,22,'π/6')+T(170,166,'绿色这一段递增，每隔 π 重复',green);break;
case 'txmove':s=axis(28,86)+F(x=>Math.sin(2*x+2*p/3),0,p,blue)+F(x=>Math.sin(2*x+p/3),0,p,green)+L('M75.33 35V123',gray,1.6,true)+C(75.33,86,3,blue)+C(75.33,47.03,3,green)+T(83,136,'π/6')+T(100,21,'先伸缩',blue)+T(240,21,'先平移',green)+T(170,163,'同一个横坐标，两个函数值');break;
case 'txread':s=T(88,20,'频率 2',blue)+T(252,20,'频率 4',green)+axis(28,82)+F(x=>Math.cos(2*x),0,p,blue,28,312,82,40)+F(x=>Math.cos(4*x),0,p,green,28,312,82,40)+[28,170,312].map((x,i)=>C(x,42,3,i===1?green:red)+T(x,32,['0','π/2','π'][i])).join('')+T(170,160,'两端都是峰，之间还可能多一个峰');break;
case 'txparam':s=axis(28,94)+F(x=>Math.sin(x),p/6,7*p/6,blue,28,312,94,58)+L('M28 123H312',red,1.5,true)+C(312,123,4,red)+C(28,65)+T(45,54,'1/2',green)+T(280,138,'−1/2',red)+T(170,163,'最低点在右端，再整体上移 1/2');break;
case 'txroots':s=axis(28,86)+F(x=>Math.sin(x),0,2*p,blue)+L('M28 41H312',green,1.5,true)+[28,99,170,312].map((x,i)=>C(x,i===1?41:86,4,i===3?red:green,i===3?'white':green)+T(x,i===1?28:106,['0','π/2','π','2π'][i])).join('')+T(170,160,'水平线 y = 0 和 y = 1 共取到三个点');break;
case 'txmvt':s=axis(33,144)+F(x=>x,0,1.54,ink,33,307,144,61)+F(x=>Math.sin(x),0,1.54,blue,33,307,144,61)+F(x=>Math.tan(x),0,1.11,red,33,230.49,144,61)+T(183,26,'tan x',red)+T(301,41,'x')+T(286,107,'sin x',blue)+T(170,166,'在 0 处相等，向右比较增长速度');break;
case 'txbisect':s=L('M52 146L179.8 33.29L194 146Z',ink)+L('M179.8 33.29L137.2 146',green,2.7)+T(177,21,'A')+T(42,155,'B')+T(204,154,'C')+T(137,164,'D',green)+T(100,83,6)+T(195,91,4)+T(91,135,3)+T(167,135,2)+T(265,60,'共高、等角')+T(269,100,'6∶4 = 3∶2',green);break;
case 'txmedian':s=L('M52 134L122 12.76L276 134Z',ink)+L('M122 12.76L164 134',blue)+C(164,134,3,blue)+T(104,15,'A')+T(43,146,'B')+T(284,146,'C')+T(165,153,'M')+T(77,69,5)+T(211,67,7)+T(109,151,4)+T(221,151,4)+T(154,85,'√21',blue);break;
case 'txkind':s=T(170,30,'先成三角形，再判断最大角')+L('M27 84H310',gray)+L('M39 84H286',blue,3)+L('M121.33 84H286',green,5)+C(39,84,4,blue)+C(121.33,84,4,green,'white')+C(286,84,4,green,'white')+T(39,109,4)+T(121,110,5)+T(286,110,7)+T(77,66,'锐角',blue)+T(121,137,'直角')+T(286,137,'退化')+T(207,65,'钝角',green);break;
case 'txsinA':s=L('M22 143L90 25.22L158 143Z',green,2,false,'#ebfaf7')+T(90,18,'A')+T(15,159,'B')+T(166,159,'C')+T(90,67,'60°')+T(90,161,6)+T(42,84,6)+T(137,84,6)+T(250,52,'36 = (b − c)² + bc')+T(250,88,'b = c 时取等',green)+T(250,122,'最大面积 9√3',blue,16);break;
}
return s?`<svg class="comp-visual" viewBox="0 0 340 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="解法示意" stroke-linejoin="round" stroke-linecap="round" font-family="PingFang SC,Microsoft YaHei,sans-serif">${s}</svg>`:''
};
window.compassPic=id=>window.extraPic(id)||window.basePic(id)||window.graphPic(id)||window.triPic(id)||window.exampleFigure(id)||'';
