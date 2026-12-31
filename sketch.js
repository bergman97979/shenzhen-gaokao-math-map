/* Parallel projections for the six solid-geometry questions. Points introduced
   in a later part are hidden until that part. The figures use no external fonts. */
window.examGeo = function examGeo(key, n = 1) {
  const ink = '#203a59', back = '#647b93', teal = '#007769';
  const pts = Object.create(null), later = Number(n) > 1;
  let title = '', fills = '', hidden = '', edges = '', dots = '', letters = '';
  function point(name, xy, dx, dy, highlight = false) {
    const [x, y] = pts[name] = xy, color = highlight ? teal : ink;
    const sub = name[1] ? '<tspan font-size="12.5" font-style="normal" dy="4">' + name[1] + '</tspan>' : '';
    if (highlight) dots += '<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="'+color+'" stroke="white" stroke-width="1.1"/>';
    letters += '<text x="'+(x+dx)+'" y="'+(y+dy)+'" fill="'+color+'">'+name[0]+sub+'</text>';
  }
  const mix = (a, b, t = .5) => pts[a].map((v, i) => v + t * (pts[b][i] - v));
  const path = names => names.split(' ').map(k => pts[k].join(',')).join(' ');
  function face(names, fill = '#e2f4f0') {
    fills += '<polygon points="'+path(names)+'" fill="'+fill+'"/>';
  }
  function line(names, dotted = false, emphasis = false) {
    const color = emphasis ? teal : dotted ? back : ink;
    const s = '<polyline points="'+path(names)+'" stroke="'+color+'" stroke-width="'+(emphasis ? 2.1 : 1.8)+'"'+
      (dotted ? ' stroke-dasharray="4.6 4.4"' : '')+'/>';
    if (dotted) hidden += s;
    else edges += s;
  }
  function square(a, c, b, len = 10, dotted = false) {
    const short = k => {
      const v = pts[k].map((z, i) => z - pts[c][i]), h = Math.hypot(...v);
      return v.map(z => len * z / h);
    };
    const u = short(a), v = short(b);
    const p = (i,j) => pts[c].map((z,r) => z + i*u[r] + j*v[r]);
    pts.u = p(1,0); pts.w = p(1,1); pts.v = p(0,1);
    line('u w v', dotted, true);
  }
  switch (key) {
  case 'n21:20':
    title = '三棱锥 A-BCD，O 是 BD 的中点' + (later ? '，E 位于 AD 上，DE 是 EA 的两倍' : '');
    point('A',[178,26],0,-7); point('B',[53,146],-13,6);
    point('C',[207,184],1,19); point('D',[303,146],13,6);
    point('O',mix('B','D'),-13,-5,true);
    face('B C D','#eff4fa');
    line('B D',true); line('A O C',true,!later);
    line('B A D C B'); line('A C');
    if (later) {
      point('E',mix('A','D',1/3),14,-3,true);
      face('B E C'); line('B E',true,true); line('C E',false,true);
    }
    break;
  case 'n22:19':
    title = '直三棱柱 ABC-A₁B₁C₁ 与截面 A₁BC' + (later ? '，D 为 A₁C 的中点' : '');
    point('A',[84,136],-12,9); point('B',[132,184],0,19);
    point('C',[276,136],12,8); point('A1',[84,29],-16,0);
    point('B1',[132,77],14,14); point('C1',[276,29],16,0);
    face('A1 B1 C1','#eff4fa'); face('A1 B C');
    line('A C',true); line('A1 C',true,!later);
    line('A1 A B C C1 A1 B1 C1'); line('B1 B');
    line('A1 B',false,!later); if (!later) line('B C',false,true);
    if (later) {
      point('D',mix('A1','C'),12,-4,true);
      line('A D',true); line('B D',true,true);
    }
    break;
  case 'n23:18':
    title = '正四棱柱的四条侧棱上依次标出 A₂、B₂、C₂、D₂' + (later ? '，P 位于 BB₁ 上，图示为其中一种方位' : '');
    point('D',[92,187],-12,9); point('A',[206,187],0,19);
    point('C',[153,173],-12,-5); point('B',[267,173],13,8);
    point('D1',[92,42],-16,3); point('A1',[206,42],21,12);
    point('C1',[153,28],-6,-9); point('B1',[267,28],16,4);
    point('D2',mix('D','D1'),-17,4,true);
    point('A2',mix('A','A1',.25),-20,12,true);
    point('B2',mix('B','B1'),17,5,true);
    point('C2',mix('C','C1',.75),-16,7,true);
    face('D1 A1 B1 C1','#eff4fa'); face('A2 D2 C2');
    line('D C B',true); line('C C1',true);
    line('D1 D A B B1 C1 D1 A1 B1'); line('A1 A');
    line('D2 C2',true); line('A2 C2',true,later);
    line('B2 C2',true,!later); line('A2 D2',false,!later);
    if (later) {
      point('P',mix('B','B1',.75),13,5,true);
      face('P A2 C2','#edf3fb'); line('C2 P',true,true); line('P A2',false,true);
    }
    break;
  case 'n24:17':
    title = '四棱锥 P-ABCD，PA 垂直底面，' + (later ? 'AD 垂直 DC' : 'AD 垂直 PB');
    point('P',later?[58,25]:[68,25],0,-7); point('A',later?[58,144]:[68,145],-13,9);
    point('B',later?[298,184]:[226,184],-3,19);
    point('C',later?[239,120]:[284,144],13,5);
    // The hypotheses on D are distinct. In part 1, AD and BC project to
    // the same vector. In part 2, D is the reflection of B across AC in space.
    point('D',later?[89.5,68]:[126,105],-14,later?4:-3);
    face('A B C D','#eff4fa'); face(later?'P D C':'P A B');
    line('P D',true); line('A D C',true,later); line('A C',true);
    line('P A B C P'); line('P B',false,!later);
    if (!later) line('A D',true,true);
    if (later) square('A','D','C',11);
    else square('P','A','B',11);
    break;
  case 'n25:17': {
    title = '四棱锥 P-ABCD。PA 垂直底面，AB 垂直 AD，BC 平行 AD';
    const s = 77;
    point('A',[93,141],-14,1); point('B',[54,180],-11,12);
    point('C',[54+2*s,180],5,18); point('D',[93+(1+Math.sqrt(3))*s,141],13,6);
    point('P',[93,141-Math.sqrt(2)*s],0,-8);
    face('A B C D','#eff4fa'); face(later?'P A C':'P A B');
    line('B A D',true); line('P A',true,true); line('A C',true,later);
    line('P B C D P'); line('P C');
    square('P','A','D',10);
    break;
  }
  case 'n26:15':
    title = '直三棱柱 ABC-A₁B₁C₁，D、E 分别是 AB、AC₁ 的中点';
    point('A',[71,181],-6,19); point('B',[287,181],6,19);
    point('C',[192,133],-12,-5); point('A1',[71,74],-16,4);
    point('B1',[287,74],16,4); point('C1',[192,26],0,-8);
    point('D',mix('A','B'),0,19,true); point('E',mix('A','C1'),-14,0,true);
    face('A1 B1 C1','#eff4fa'); face('B C C1 B1');
    line('A C B',true); line('C C1',true); line('A C1',true);
    line('D E',true,true); square('A','C','B',13);
    line('A A1 C1 B1 B A'); line('A1 B1');
    break;
  default:
    return '';
  }
  return '<svg class="exam-geo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 212" role="img" aria-label="'+title+
    '" style="display:block;width:100%;max-width:410px;height:auto;margin:8px auto;break-inside:avoid;background:white">'+
    '<title>'+title+'</title><rect width="360" height="212" fill="#fff"/>'+fills+
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+hidden+edges+'</g>'+dots+
    '<g text-anchor="middle" font-family="Times New Roman,Times,serif" font-size="19" font-style="italic" stroke="white" stroke-width="3" paint-order="stroke" stroke-linejoin="round">'+letters+'</g></svg>';
};
;
/* Sample configurations satisfying the conditions. All conics and triangles
   use the same scale on both axes. A later condition applies only to its part. */
window.examPlane = function examPlane(key, n=1) {
  const ink='#203a59', teal='#007769', gray='#7289a2', pale='#e8f7f4';
  const rt=Math.sqrt, round=x=>Math.round(x*100)/100, sq=x=>x*x, later=+n>1;
  let title='', fills='', edges='', dots='', labels='';
  let xy=(x,y)=>[x,y];
  function plot(x,y,scale) {xy=(a,b)=>[x+a*scale,y-b*scale];}
  function stroke(ps,c=ink,w=3.1,dash=false) {
    edges+='<polyline points="'+ps.map(v=>v.map(round).join(',')).join(' ')+'" stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="7 6"':'')+'/>';
  }
  function face(ps,c=pale) {fills+='<polygon points="'+ps.map(v=>v.map(round).join(',')).join(' ')+'" fill="'+c+'"/>';}
  function label(p,t,dx=0,dy=0,c=ink,size=26) {
    labels+='<text x="'+round(p[0]+dx)+'" y="'+round(p[1]+dy+size*.32)+'" fill="'+c+'" font-size="'+size+'">'+t+'</text>';
  }
  function mark(p,name,dx,dy,c=ink){
    dots+='<circle cx="'+round(p[0])+'" cy="'+round(p[1])+'" r="4.7" fill="'+c+'" stroke="white" stroke-width="1.3"/>';
    label(p,name,dx,dy,c);
  }
  function mix(a,b,t=.5) {return a.map((v,i)=>v+t*(b[i]-v));}
  function corner(a,b,c,len=15) {
    const unit=p=>mix(b,p,len/Math.hypot(p[0]-b[0],p[1]-b[1]));
    const r=unit(a),s=unit(c);
    stroke([r,[r[0]+s[0]-b[0],r[1]+s[1]-b[1]],s],teal,2.3);
  }
  function axes(dx=-18,dy=19) {
    const O=xy(0,0), [x,y]=O;
    stroke([[25,y],[513,y]],gray,1.9);
    stroke([[x,298],[x,16]],gray,1.9);
    stroke([[501,y-5],[513,y],[501,y+5]],gray,2);
    stroke([[x-5,28],[x,16],[x+5,28]],gray,2);
    label([516,y],'x',0,-19,ink,23); label([x,21],'y',-19,0,ink,23);
    label(O,'O',dx,dy,ink,23);
  }
  function curve(fun,a,b,steps=180) {stroke(Array.from({length:steps+1},(_,i)=>fun(a+(b-a)*i/steps)),ink,3.1);}
  function ellipse(a,b) {curve(t=>xy(a*Math.cos(t),b*Math.sin(t)),0,2*Math.PI);}
  function triangle(a,b,c){face([a,b,c],'#f3f7fa');stroke([a,b,c,a]);}
  function sides(a,b,c) {
    label(mix(b,c),'a',17,-12,teal);
    label(mix(a,c),'b',0,20,teal);
    label(mix(a,b),'c',-20,-4,teal);
  }
  switch(key) {
  case 'n21:19': {
    title='三角形 ABC 中，D 在 AC 上，连接 BD'+(later?'，AD 是 DC 的两倍':'');
    plot(133,264,277);
    const A=xy(0,0), C=xy(1,0), D=xy(2/3,0), B=xy(1/12,rt(95)/12);
    triangle(A,B,C); face([B,D,C]); stroke([B,D],teal);
    mark(A,'A',-20,10); mark(B,'B',0,-21); mark(C,'C',21,9); mark(D,'D',0,23,teal);
    sides(A,B,C);
    break;
  }
  case 'n22:18': {
    title=later?'三角形 ABC 的边和对角，示例位置':'三角形 ABC，角 C 为 120°';
    const ta=Math.tan((later?50:30)*Math.PI/180),tb=Math.tan((later?20:30)*Math.PI/180);
    const x=tb/(ta+tb), y=x*ta;
    plot(54,160+218*y,436);
    const A=xy(0,0),B=xy(1,0),C=xy(x,y);
    triangle(A,B,C);
    mark(A,'A',-19,6); mark(B,'B',19,6); mark(C,'C',0,-24);
    label(mix(B,C),'a',7,-21,teal); label(mix(A,C),'b',-12,-20,teal); label(mix(A,B),'c',0,23,teal);
    if(!later) label(C,'120°',0,36,teal,23);
    break;
  }
  case 'n22:21': {
    title='双曲线右支上的 A、P、Q，直线 AP 与 AQ 的斜率互为相反数';
    plot(later?140:124,later?110:103,later?45.8:39.8);axes();
    for(const sign of [-1,1]) curve(y=>xy(sign*rt(2+2*y*y),y),sign<0?-1.49:(later?-4.18:-4.79),sign<0?1.49:1.89);
    const t=later?rt(2):1.27;
    function meet(m) {const d=(2-2*m)/(m*m-.5);return xy(2+d,1+d*m);}
    const A=xy(2,1),P=meet(t),Q=meet(-t);
    face([A,P,Q]);stroke([P,A,Q],teal);
    const end=mix(P,Q,1.12);
    stroke([mix(P,Q,-.19),end],ink,2.6);
    mark(A,'A',-3,-24);mark(P,'P',-31,later?28:38,teal);mark(Q,'Q',23,-5,teal);
    label(mix(P,Q,.65),'ℓ',-23,25,ink);
    break;
  }
  case 'n23:17': {
    title='三角形 ABC'+(later?' 与从 C 引向 AB 的高':'');
    plot(96,267,49);
    // Rotate so that the longest side, BC, is horizontal.
    const L=rt(45),A=xy(15/L,30/L),B=xy(0,0),C=xy(L,0);
    const shift=(544-B[0]-C[0])/2;
    for(const p of [A,B,C])p[0]+=shift;
    triangle(A,B,C);
    mark(A,'A',-4,-23);mark(B,'B',-20,8);mark(C,'C',20,8);
    if(later) {
      const H=mix(A,B,.4);
      stroke([C,H],teal,2.8,true);corner(A,H,C,14);
      label(mix(A,B),'5',-20,-10,teal,25);
    }
    break;
  }
  case 'n23:22': {
    title=later?'矩形 ABCD 中，A、B、C 在轨迹 W 上':'动点 P 到固定点和横轴的距离相等';
    plot(later?290:237,later?273:252,later?93:129);axes(-17,17);
    const on=x=>xy(x,x*x+.25),lim=later?1.56:1.22;
    curve(on,-lim,lim);
    label(on(-lim),'W',-25,0);
    if(!later){
      const P=on(.97),F=xy(0,.5),H=xy(.97,0);
      stroke([F,P,H],teal);
      corner(P,H,xy(0,0));
      mark(F,'(0, ½)',-44,-31,teal);mark(P,'P',23,4,teal);
    }else{
      const A=on(-1.25),B=on(.15),C=on(1/1.1-.15),D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];
      face([A,B,C,D]);stroke([A,B,C,D,A],teal);corner(A,B,C,13);
      mark(A,'A',-21,7,teal);mark(B,'B',19,11,teal);mark(C,'C',24,2,teal);mark(D,'D',0,-22,teal);
    }
    break;
  }
  case 'n24:15': {
    title='三角形 ABC 与内角 A、B、C 对应的三条边';
    plot(98,268,127);
    const C=xy(0,0),A=xy(rt(3),rt(3)),B=xy(1+rt(3),0);
    triangle(A,B,C);
    mark(A,'A',0,-23);mark(B,'B',20,8);mark(C,'C',-20,8);
    label(mix(B,C),'a',0,22,teal);label(mix(A,C),'b',-16,-12,teal);label(mix(A,B),'c',17,-10,teal);
    break;
  }
  case 'n24:16': {
    title='椭圆上的 A、P 两点'+(later?'，直线 ℓ 与椭圆的另一交点为 B，图示为一种位置':'');
    plot(272,163,39);axes(17,20);
    ellipse(rt(12),3);
    const A=xy(0,3),P=xy(3,1.5);
    if(later) {
      const B=xy(-3,-1.5);
      face([A,P,B]);stroke([A,B],teal);stroke([xy(-5.7,-2.85),xy(5.7,2.85)],teal);
      label(xy(5.7,2.85),'ℓ',8,-15,teal);mark(B,'B',-2,25,teal);
    }
    stroke([A,P],ink,2.7);
    mark(A,'A',21,-15);mark(P,'P',28,10);
    break;
  }
  case 'n25:18': {
    title='椭圆的下顶点 A 和右顶点 B'+(n==2?'，同一射线上的 P、R':n==3?'，动点 P、R 与椭圆上的 Q':'');
    plot(247,n==3?105:161,n==3?61:68);axes(-18,-17);ellipse(3,1);
    const A=xy(0,-1), B=xy(3,0);
    if(!later) stroke([A,B],teal);
    if(later){
      const x=n==3?4:2.6,y=n==3?rt(18-x*x)-4:1.55, t=3/(x*x+sq(y+1));
      const P=xy(x,y), R=xy(x*t,-1+(y+1)*t);
      stroke([A,mix(A,P,1.075)],teal);
      if(n==3) {
        const Q=xy(-2.4,.6),O=xy(0,0);
        stroke([P,O,R],teal,2.6,true);
        stroke([P,Q],ink,2.8);
        mark(Q,'Q',-16,-21);
      }
      mark(P,'P',n==3?12:-12,n==3?-22:-18,teal);
      mark(R,'R',n==3?-2:19,n==3?24:14,teal);
    }
    mark(A,'A',-19,16); mark(B,'B',19,-17);
    break;
  }
  case 'n26:16': {
    title='三角形 ABC'+(later?'，D 在 BA 的延长线上，DE 与 BC 平行，AE 与 AC 垂直':'');
    if(later) xy=(x,y)=>[198-47*y,193-47*x];
    else plot(152,267,79);
    const A=xy(0,0), B=xy(1,2*rt(2)), C=xy(3,0);
    triangle(A,B,C);
    if(later){
      const D=xy(-rt(2),-4),E=xy(0,-6);
      stroke([A,D,E,A],teal);stroke([C,E],ink,2.6,true);corner(C,A,E);
      mark(D,'D',1,24,teal);mark(E,'E',18,9,teal);
      label(mix(D,E),'√6',17,17,teal,24);
      label(mix(A,B),'3',-8,20);
      label(mix(B,C),'2√3',-16,-18);
    } else {
      label(mix(A,B),'3',-18,-9);
      label(mix(B,C),'2√3',24,-10);
    }
    mark(A,'A',-18,17); mark(B,'B',later?-20:0,later?1:-22);mark(C,'C',later?1:20,later?-22:6);
    break;
  }
  case 'n26:18': {
    title='椭圆与左焦点 F'+(later?'，过焦点的正斜率直线与椭圆交于 P、Q，直线 PO 还交椭圆于 R':'');
    plot(272,160,65);axes(20,n==2?-14:18);ellipse(2,rt(3));
    const O=xy(0,0),F=xy(-1,0);
    if(later){
      const k=n==2?rt(5)/2:.61;
      const u=s=>(3+s*6*rt(1+k*k))/(3+4*k*k);
      const a=u(1),b=u(-1),P=xy(a-1,k*a),Q=xy(b-1,k*b),R=xy(1-a,-k*a);
      face([P,Q,R]); if(n==2)face([P,F,O],'#c1e8e2');
      stroke([P,R,Q],teal);
      const end=mix(Q,P,1.13);
      stroke([mix(Q,P,-.29),Q,P,end],ink,2.8);
      mark(P,'P',31,n==2?-13:-5,teal); mark(Q,'Q',-27,-9,teal); mark(R,'R',-4,24,teal);
      label(mix(Q,P,-.29),'ℓ',-20,-7,ink,24);
    }
    mark(F,'F',-15,-19);
    break;
  }
  default:return '';
  }
  return '<svg class="exam-plane" viewBox="0 0 544 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+'" style="display:block;width:100%;max-width:480px;height:auto;margin:8px auto;break-inside:avoid;background:white">'+
    '<title>'+title+'</title><rect width="544" height="320" fill="white"/>'+fills+
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+edges+'</g>'+dots+
    '<g text-anchor="middle" font-family="Times New Roman,Times,serif" font-style="italic" stroke="white" stroke-width="3" paint-order="stroke" stroke-linejoin="round">'+labels+'</g></svg>';
};
;
/* Shenzhen practice papers. Later givens are shown only for the corresponding part.
   Solids are parallel projections. All plane drawings use equal x and y scales. */
window.examCity = function examCity(key,n=1) {
  const part=Number(n), later=part>1;
  const ink='#203a59', teal='#007769', rear='#657d96', dim='#8399b1', mint='#dff4ef', ice='#f0f5fb';
  const round=v=>Math.round(v*100)/100, sqrt=Math.sqrt;
  const p=Object.create(null);
  let title='', h=212, fill='', hidden='', edges='', dots='', letters='', plane=false;
  const list=spec=>typeof spec==='string'?spec.split(' ').map(a=>p[a]):spec;
  const coords=spec=>list(spec).map(pt=>pt.map(round).join(',')).join(' ');
  const mix=(a,b,t=.5)=>a.map((v,i)=>v+t*(b[i]-v));
  function text(x,y,t,c=ink,size=18) {
    letters+=`<text x="${round(x)}" y="${round(y)}" fill="${c}" font-size="${size}">${t}</text>`;
  }
  function point(k,xy,dx,dy,mark=false,c=mark?teal:ink) {
    const [x,y]=p[k]=xy;
    if(mark) dots+=`<circle cx="${round(x)}" cy="${round(y)}" r="3.35" fill="${c}" stroke="white" stroke-width="1.1"/>`;
    const sub=k[1]?`<tspan font-size="12.5" font-style="normal" dy="4">${k[1]}</tspan>`:'';
    text(x+dx,y+dy,k[0]+sub,c,19);
    return xy;
  }
  function face(spec,c=mint) {
    fill+=`<polygon points="${coords(spec)}" fill="${c}"/>`;
  }
  function line(spec,c=ink,dash=false,w=c===teal?2.15:1.8) {
    const s=`<polyline points="${coords(spec)}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="4.5 4"':''}/>`;
    if(dash) hidden+=s;
    else edges+=s;
  }
  function corner(a,b,c,d=11) {
    const near=a=>mix(b,a,d/Math.hypot(a[0]-b[0],a[1]-b[1]));
    const u=near(a), v=near(c);
    line([u,u.map((x,i)=>x+v[i]-b[i]),v],teal,false,1.45);
  }
  function curve(f,a,b,count=96) {
    return Array.from({length:count+1},(_,i)=>f(a+(b-a)*i/count));
  }
  if(!Number.isInteger(part)||part<1) return '';
  function axes(x,y,unit,dx=-12,dy=19) {
    p.O=[x,y];
    line([[15,y],[339,y]],dim,false,1.25);
    line([[x,h-13],[x,13]],dim,false,1.25);
    face([[331,y-3.3],[341,y],[331,y+3.3]],dim);
    face([[x-3.3,21],[x,11],[x+3.3,21]],dim);
    text(347,y+5,'x',rear,17);
    text(x+13,21,'y',rear,17);
    text(x+dx,y+dy,'O',rear,17);
    return (a,b)=>[x+unit*a,y-unit*b];
  }
  switch(key) {
    case 's241:16': {
      if(part>2)return '';
      title='四棱锥 P-ABCD 的底面是菱形，M 在 DP 上，DM 为 MP 的两倍'+(later?'，角 ADC 为 60 度':'');
      point('D',[46,180],-13,7);
      point('P',[310,180],13,7);
      point('C',[100,64],-13,-2);
      point('A',[187,136],15,0);
      point('B',[241,20],13,3);
      point('M',mix(p.D,p.P,2/3),1,21,true);
      face('A B P',ice);
      face('A M C');
      line('D A B',rear,true);
      line('P A',rear,true);
      line('D B',later?rear:ink,true);
      line('C A M',teal,true);
      line('P D C B P C');
      line('C M',teal);
      break;
    }
    case 's242:15': {
      if(part>2)return '';
      title='三棱柱 ABC-A₁B₁C₁，AB 与 AC 等长，A₁B 与 A₁C 等长'+(later?'，角 BAC 为直角':'');
      point('A',[103,183],-13,10);
      point('B',[257,183],13,10);
      point('C',[158,137],-14,5);
      point('A1',[103,66],-16,4);
      point('B1',[257,66],16,4);
      point('C1',[158,20],-15,1);
      face('A1 B1 C1',ice);
      face(later?'A1 C1 B':'B C C1 B1',mint);
      if(later) face('A1 B C','#e9f1fb');
      line('A C B',rear,true);
      line('C C1',rear,true);
      line('A1 C',teal,true);
      if(later) {
        line('C1 B',teal,true);
        corner(p.B,p.A,p.C,16);
      }
      line('A B B1 C1 A1 A'); line('A1 B1');
      line('A1 B',teal);
      break;
    }
    case 's251:16': {
      if(part>2)return '';
      title='直三棱柱 ABC-A₁B₁C₁，D、E 分别是 AA₁、BC₁ 的中点'+(later?'，BB₁ 长 6':'');
      point('A',[145,146],10,18);
      point('B',[65,184],-12,7);
      point('C',[295,148],12,7);
      point('A1',[145,25],-8,-7);
      point('B1',[65,63],-16,0);
      point('C1',[295,27],16,3);
      point('D',mix(p.A,p.A1),-14,5,true);
      point('E',mix(p.B,p.C1),11,14,true);
      face('A1 B1 C1',ice); face('B B1 C1 C',later?'#f6f9fc':mint);
      if(later) {
        face('D B C1',mint);
        line('B D C1',rear,true);
        line('A1 B',teal,true);
      }
      line('B A C',rear,true); line('A A1',rear,true);
      line('D E',later?rear:teal,true);
      line('B B1 A1 C1 C B'); line('B1 C1'); line('B C1');
      break;
    }
    case 's252:16': {
      if(part>2)return '';
      title='四棱台 ABCD-A₁B₁C₁D₁，AA₁ 垂直底面，E 是 BC 的中点';
      point('A',[142,109],-25,-3);
      point('B',[36,178],-13,8);
      point('C',[200,178],5,20);
      point('D',[306,109],14,6);
      point('A1',[142,29],-5,-11);
      point('B1',[89,63.5],-16,-2);
      point('C1',[171,63.5],-2,-11);
      point('D1',[224,29],7,-10);
      point('E',mix(p.B,p.C),0,21,true);
      face('B1 C1 D1 A1',ice);
      face('C C1 D1 D','#f4f8fc');
      if(later)face('A1 D1 E',mint);
      face('A D1 E',later?'#d9eaf9':mint);
      line('B A D',rear,true); line('A A1',rear,true);
      line('A D1 E A',teal,true);
      if(later)line('A1 E',teal,true);
      line('B C D D1 A1 B1 B'); line('C C1 D1');line('B1 C1');
      break;
    }
    case 's261:17': {
      if(part>2)return '';
      title='球 O 内接两个共底的正四棱锥 P-ABCD、Q-ABCD，'+(later?'二面角 P-AB-Q 的正切值为负三':'球心 O 在平面 ABCD 内');
      h=246;
      const r=94, x=180,y=h/2,z=later?r/3:0, a=sqrt(r*r-z*z), s=.29, c=sqrt(1-s*s);
      const onCircle=t=>[x+a*Math.cos(t),y-z*c+s*a*Math.sin(t)];
      const phi=-.30, pi=Math.PI;
      fill+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#f7fafc" stroke="${dim}" stroke-width="1.55"/>`;
      point('P',[x,y-r*c],0,-10);
      point('Q',[x,y+r*c],0,22);
      point('O',[x,y],12,14,true);
      point('A',onCircle(phi+pi),-17,4);
      point('B',onCircle(phi+pi/2),14,17);
      point('C',onCircle(phi),17,5);
      point('D',onCircle(phi-pi/2),14,-9);
      face('A B C D',mint);
      line(curve(onCircle,pi,2*pi),dim,true,1.25);
      line(curve(onCircle,0,pi),dim,false,1.25);
      line('P D Q',rear,true); line('A D C',rear,true);line('P Q',rear,true,1.45);
      line('P B Q'); line('P C Q A'); line('B C');
      line('P A',later?ink:teal);line('A B',later?teal:ink);
      break;
    }
    case 's241:19': {
      // The first part asks which curve it is. Only draw it in the later parts.
      if(part!==2&&part!==3)return '';
      plane=true;
      const ell=part===2;
      title='示例位置，M 和 N 在'+(ell?'椭圆':'双曲线')+'上，AM 与 BN 平行，AN 与 BM 相交于 Q';
      h=240;
      const xy=axes(176,ell?124:130,ell?31.5:72,-11,18);
      const a=ell?4:1, f=ell?sqrt(8):sqrt(2), b=sqrt(Math.abs(a*a-f*f));
      const c=ell?.36:.18, s=sqrt(1-c*c), d=(ell?1:-1)*f*c;
      const u=b*b/(a+d),v=b*b/(a-d);
      const A=point('A',xy(f,0),-6,20,true,ink);
      const B=point('B',xy(-f,0),5,20,true,ink);
      point('M',xy(f+c*u,s*u),ell?15:18,ell?-5:2,true);
      const N=point('N',xy(-f+c*v,s*v),ell?-7:13,ell?-12:-8,true);
      const q=mix(A,N,u/(u+v));
      point('Q',q,ell?8:-7,-12,true,ink);
      face('A B Q');
      if(ell)line(curve(t=>xy(a*Math.cos(t),b*Math.sin(t)),0,2*Math.PI));
      else for(const j of [-1,1])line(curve(y=>xy(j*a*sqrt(1+(y/b)**2),y),-1.29,1.55));
      line('A N',ink,false,1.6);line('B M',ink,false,1.6);
      line('A M',teal);line('B N',teal);
      break;
    }
    case 's242:18': {
      if(part>2)return '';
      plane=true;
      title='抛物线的一条弦 AB，OM 垂直于 AB，M 在直线 y = −2 上'+(later?'，过 N 的切线与 AB 平行':'');
      h=260;
      const xy=axes(157,171,24.6,-24,20);
      const k=.7,x=2*k,t=sqrt(x*x+8);
      const onLine=z=>xy(z,k*z+2);
      point('A',onLine(x-t),-24,2,true);
      point('B',onLine(x+t),17,3,true);
      point('M',xy(x,-2),4,21,true,ink);
      line([xy(-5.3,-2),xy(6.2,-2)],dim,true,1.5);
      text(77,p.M[1]+21,'y = −2',rear,16);
      line(curve(t=>xy(t,t*t/4),-4.91,4.91));
      line([onLine(-3.53),onLine(5.18)],teal);
      line('O M',rear,true,1.7);line('A M B',ink,false,1.55);
      if(later) {
        const N=point('N',xy(x,k*k),-18,-8,true);
        face([p.A,p.M,N]);
        line([xy(-2,-2*k-k*k),xy(6.32,6.32*k-k*k)],teal,false,1.85);
        line('M N A',rear,true,1.5);
      }
      break;
    }
    case 's251:15': {
      if(part>2)return '';
      plane=true;h=159;
      title='三角形 ABC，角 A、B、C 的对边分别是 a、b、c'+(later?'，b 等于 1':'');
      const a=276,b=a/(2+sqrt(3)),bottom=112;
      point('B',[39,bottom],-14,6);
      point('C',[39+a,bottom],14,6);
      point('A',[39+a-b/2,bottom-b*sqrt(3)/2],2,-10);
      face('A B C','#f1f7fa');
      line('A B C');line('C A',teal);
      text(177,bottom+21,'a');
      text(155,68,'c');
      text(later?324:311,79,later?'b = 1':'b',teal,18);
      break;
    }
    case 's251:18': {
      if(part>2)return '';
      plane=true;h=264;
      title=later?'过 N 的两条弦倾斜角互补，AC 和 BD 交于 M':'四边形 ACBD 的一种位置，弦 AB 垂直于横轴，另一条弦 CD 过点 N';
      const xy=axes(later?122:95,132,29,-12,later?15:19);
      const onParabola=y=>xy(y*y/2,y);
      const r=later?1.065:1,a=r+sqrt(4+r*r),b=4/a;
      point('N',xy(2,0),later?0:13,20,true,ink);
      point('A',onParabola(later?a:2),-4,-10,true);
      point('B',onParabola(later?-b:-2),later?-7:1,22,true);
      point('C',onParabola(later?b:a),-4,-10,true);
      point('D',onParabola(later?-a:-b),later?0:-11,21,true);
      if(later) {
        point('M',xy(-2,0),-5,22,true,ink);
        face('A B M');
        line('M A');line('M D');
      } else {
        face('A C B D');
        line('A C B D A');
      }
      line(curve(onParabola,-3.63,3.63));
      line('A B',teal);line('C D',teal);
      break;
    }
    case 's252:15': {
      if(part>2)return '';
      plane=true;h=203;
      title='三角形 ABC 的一种位置，角 A 为 60 度，从 A 向直线 BC 作高'+(later?'，BC 长 2':'');
      const a=245,bottom=157;
      const A=point('A',[32+a*(.5+sqrt(5)/4),bottom-a*sqrt(3)/4],0,-10);
      const B=point('B',[32,bottom],-13,7);
      point('C',[32+a,bottom],-4,21);
      const H=[A[0],bottom];
      face('A B C','#edf5fa');
      line('A B C A');
      line([p.C,[H[0]+29,bottom]],rear,true,1.5);
      line([A,H],teal);
      corner(A,H,[H[0]+29,H[1]],10);
      text(H[0]+17,(bottom+A[1])/2+5,'h',teal);
      text(153,bottom+22,later?'a = 2':'a');
      break;
    }
    case 's252:17': {
      if(part>2)return '';
      plane=true;h=239;
      title=later?'过直线 y = 2 上一点 R 的两条椭圆切线，分别与横轴相交于 M、N':'P 在椭圆上，PF 垂直于横轴，R 在直线 y = 2 上运动';
      const xy=axes(180,157,49,-12,20),r=later?.45:.95;
      const R=point('R',xy(r,2),1,-11,true);
      if(later) {
        const t=sqrt(4*r*r+48), x=(-r-t)/3,y=(-r+t)/3;
        const M=point('M',xy(x,0),-8,22,true,ink);
        const N=point('N',xy(y,0),12,21,true,ink);
        face('M R N','#ebf7f5');
        line([M,R,N],teal);
      } else {
        point('F',xy(sqrt(3),0),-10,22,true,ink);
        point('P',xy(sqrt(3),.5),13,-5,true);
        line('P F',teal);
        line('P R',rear,true,1.5);
        corner(p.P,p.F,p.O,9);
      }
      line([xy(-3.13,2),xy(3.05,2)],rear,true,1.6);
      text(64,R[1]-8,'y = 2',rear,16);
      line(curve(t=>xy(2*Math.cos(t),Math.sin(t)),0,2*Math.PI));
      break;
    }
    case 's261:19': {
      if(part>3)return '';
      plane=true;h=253;
      title=later?'椭圆与双曲线共用顶点 A₁、A₂，右焦点为 F₁、F₂，NF₁ 与 MF₂ 交于 P':'两条曲线共用顶点 A₁、A₂，M 在椭圆上，N 在双曲线上';
      const xy=axes(later?137:180,later?154:119,later?59:53,-12,20);
      const a=sqrt(3),b2=later?1.92:1.80,b=sqrt(b2);
      const c=sqrt(3-b2),d=sqrt(3+b2),u=later?b2/3:.60;
      const xM=1/sqrt(1/3+u*u/b2), xN=(later?1:-1)/sqrt(1/3-u*u/b2);
      point('A1',xy(-a,0),16,21,true,ink);
      point('A2',xy(a,0),-17,22,true,ink);
      point('M',xy(xM,xM*u),later?-19:10,later?13:-12,true);
      point('N',xy(xN,xN*u),later?16:4,later?0:22,true);
      line(curve(t=>xy(a*Math.cos(t),b*Math.sin(t)),0,2*Math.PI,132),ink,false,1.65);
      for(const j of [-1,1]){
        const half= j<0&&later?.93:later?2.07:1.93;
        line(curve(y=>xy(j*a*sqrt(1+(y/b)**2),y),-Math.min(half,later?1.4:1.93),half),ink,false,1.65);
      }
      if(later) {
        point('F1',xy(c,0),-11,22,true,ink);
        point('F2',xy(d,0),10,22,true,ink);
        point('P',xy((c+d)/2,(d-c)/2),0,-17,true,ink);
        line('M F2',teal);line('N F1',teal);
        if(part===2){line('M F1',rear,true,1.55);line('N F2',rear,true,1.55);}
        if(part===3)line('A1 P A2',rear,true,1.55);
      } else {
        line('A1 M A2',teal);line('A1 N A2',rear,true,1.8);
      }
      break;
    }
    default: return '';
  }
  return `<svg class="exam-city ${plane?'exam-plane':'exam-geo'}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" role="img" aria-label="${title}" style="display:block;width:100%;max-width:${plane?460:410}px;height:auto;margin:8px auto;break-inside:avoid;background:white"><title>${title}</title><rect width="360" height="${h}" fill="white"/>${fill}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${hidden}${edges}</g>${dots}<g text-anchor="middle" font-family="Times New Roman,Times,serif" font-style="italic" stroke="white" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${letters}</g></svg>`;
};
;
window.examSketch=(key,n)=>window.examGeo(key,n)||window.examPlane(key,n)||window.examCity(key,n)||'';
