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
window.examSketch=(key,n)=>window.examGeo?.(key,n)||window.examPlane?.(key,n)||'';
