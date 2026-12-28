/* Illustrations of the original examples. No external assets or dynamic code. */
window.algebraFigure=function(id){
  const ink='#4257bd',green='#087f70',orange='#bf5d16',text='#203866',axis='#90a2c4',guide='#b5c4df',paper='#f7f9ff';
  const q=v=>Math.round(v*100)/100;
  const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const path=(d,c=ink,w=2.35,dash='',f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+f+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
  const line=(a,b,c,d,col,w,dash)=>path('M'+q(a)+' '+q(b)+'L'+q(c)+' '+q(d),col,w,dash);
  const circle=(x,y,r,c=ink,f=c,w=1.7)=>'<circle cx="'+q(x)+'" cy="'+q(y)+'" r="'+q(r)+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const label=(x,y,t,c=text,size=13,a='middle')=>'<text x="'+q(x)+'" y="'+q(y)+'" text-anchor="'+a+'" fill="'+c+'" font-size="'+size+'" font-weight="500" stroke="'+paper+'" stroke-width="3.2" paint-order="stroke">'+safe(t)+'</text>';
  const dot=(x,y,c=green,open=false)=>circle(x,y,3.5,c,open?paper:c,1.9);
  function fig(note,body){return '<svg class="figure algebra-figure" style="width:354px;max-width:100%;height:auto;display:block;margin:12px auto 0" viewBox="0 0 354 201" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+safe(note)+'"><rect x="0" y="0" width="354" height="201" rx="11" fill="'+paper+'"/>'+body+label(177,187,note,text,13)+'</svg>'}
  const arr=(x,y,c,d=1)=>path('M'+(x-6*d)+' '+(y-4)+'L'+x+' '+y+'L'+(x-6*d)+' '+(y+4),c,1.7);
  // An open endpoint is drawn on top of its segment, so the line cannot leak through.
  function intervals(note,lo,hi,ticks,rows){
    const X=x=>70+(x-lo)*251/(hi-lo);
    let s='';
    ticks.forEach(([x,t])=>{s+=line(X(x),23,X(x),134,guide,1.2,'3 5')+label(X(x),155,t)});
    rows.forEach(([name,parts],i)=>{
      const y=rows.length===3?32+46*i:47+64*i,c= i===rows.length-1?green:i===0?ink:orange;
      s+=label(34,y+5,name,c)+line(69,y,325,y,axis,1.2);
      parts.forEach(([a,b,L,R])=>{
        s+=line(X(a),y,X(b),y,c,3.5);
        s+=L==='<'?arr(X(a),y,c,-1):dot(X(a),y,c,L==='(');
        s+=R==='>'?arr(X(b),y,c):dot(X(b),y,c,R===')');
      });
    });
    return fig(note,s);
  }
  switch(id){
    case 'aint':return intervals('重合的范围包含 1，不包含 3',-4,4,[[-3,'−3'],[1,'1'],[3,'3']],[['A',[[-3,3,'(',')']]],['B',[[1,4,'[','>']]],['A∩B',[[1,3,'[',')']]]]);
    case 'aunion':return intervals('在 1 处，集合 B 补上了空点',-3,5,[[-2,'−2'],[1,'1'],[4,'4']],[['A',[[-2,1,'(',')']]],['B',[[1,4,'[',')']]],['A∪B',[[-2,4,'(',')']]]]);
    case 'acond':return intervals('p 的范围全部落在 q 中，反向不成立',-4,4,[[-3,'−3'],[-2,'−2'],[2,'2']],[['p',[[2,4,'(','>']]],['q',[[-4,-2,'<',')'],[2,4,'(','>']]]]);
    case 'adomain':return intervals('三行同时满足。取交集后还要挖掉 2',-2,4,[[-1,'−1'],[2,'2'],[3,'3']],[['根号',[[-1,4,'[','>']]],['真数',[[-2,3,'<',')']]],['x≠2',[[-2,2,'<',')'],[2,4,'(','>']]]]);
    case 'asetincl':return intervals('示例取 u=1、v=2，比较负半轴上的两段',-6,3,[[-4,'−4'],[-2,'−2'],[0,'0']],[['D(1)',[[-6,-2,'<',')'],[0,3,'(','>']]],['D(2)',[[-6,-4,'<',')'],[0,3,'(','>']]]]);
    case 'acomp':{
      let z='';
      [['B',[2,3,5],ink],['∁ᵤA',[1,3,5],orange],['交集',[3,5],green]].forEach(([name,nums,c],i)=>{
        const y=34+i*49;z+=label(37,y+5,name,c);
        for(let n=1;n<=6;n++){let x=44+44*n,p=nums.includes(n);z+=circle(x,y,15,p?c:guide,p?c:paper,1.4)+'<text x="'+x+'" y="'+(y+5)+'" font-size="14" text-anchor="middle" fill="'+(p?'#fff':axis)+'">'+n+'</text>'}
      });
      return fig('同一列中，上面两行都出现的数留下来',z);
    }
    case 'afrustum':case 'aconesphere':{
      const cone=id==='aconesphere',r=cone?48:64,R=cone?96:128,u=cone?0:32,x=177,b=148,t=20;
      let z=path('M'+(x-R)+' '+b+' L'+(x-u)+' '+t+' H'+(x+u)+' L'+(x+R)+' '+b+' Z',ink,2.1,'','#e3e9ff');
      z+=circle(x,b-r,r,green,'#e0f6f1',1.9)+line(x,t-6,x,b+6,axis,1.1,'4 4')+line(x,b-r,x+r,b-r,green,1.6)+dot(x,b-r)+label(x+r/2,b-r-8,cone?'3/2':'2',green);
      z+=label(x+R/2,b+17,cone?'3':'4',ink)+line(x,b,x+R,b,ink,3.1);
      z+=label(x-R/2-(cone?28:43),t+60,'母线 5',ink);
      if(!cone)z+=label(x+53,t+4,'r = 1',ink);
      return fig(cone?'轴截面中，球与圆锥的相切变成圆与边相切':'轴截面的高等于球的直径，两腰都是母线',z);
    }
    case 'adopt':{
      let z=path('M58 18H202V162H58Z',ink,1.8,'','#e4eaff');
      for(const x of [58,178])for(const y of [18,138])z+=path('M'+x+' '+y+'h24v24h-24Z',orange,1.6,'','#ffecd8');
      z+=path('M82 42H178V138H82Z',green,1.8,'5 4','#ddf5f0')+label(130,95,'8 × 8',green,15)+label(70,35,'2',orange,12);
      z+=line(220,18,220,162,ink,1.3)+path('M215 18h10M215 162h10',ink,1.3)+label(249,95,'12 cm',ink);
      return fig('剪掉四角，沿虚线折起。图中取 x=2 cm',z);
    }
  }
  // Each plot has its own viewBox and clip rectangle. Curves never cross into the caption.
  function plot(bounds,note,draw,plane=false){
    const [l,r,b,t]=bounds;
    const X=x=>q(23+304*(x-l)/(r-l)),Y=y=>q(154-134*(y-b)/(t-b));
    const x0=X(0),y0=Y(0);
    let s='',lines='',marks='',words='';
    if(b<=0&&t>=0){
      s+=line(17,y0,334,y0,axis,1.25)+arr(334,y0,axis)+label(339,y0-6,plane?'Re':'x',text,12);
    }
    if(l<=0&&r>=0){
      s+=line(x0,159,x0,13,axis,1.25)+path('M'+(x0-4)+' 19l4 -6 4 6',axis,1.4)+label(x0+10,17,plane?'Im':'y',text,12);
    }
    const curve=(f,c=ink,start=l,end=r,dashed=false,w=2.3)=>{
      let d='',pen=false;
      for(let i=0;i<=220;i++){
        const x=start+(end-start)*i/220,y=f(x);
        if(!Number.isFinite(y)||Math.abs(y)>Math.max(200,Math.abs(t)*60)){pen=false; continue}
        d+=(pen?'L':'M')+X(x)+' '+Y(y);pen=true;
      }
      if(d)lines+=path(d,c,w,dashed?'5 4':'');
    };
    const seg=(x1,y1,x2,y2,c=orange,dashed=false,w=1.8)=>{lines+=line(X(x1),Y(y1),X(x2),Y(y2),c,w,dashed?'4 4':'')};
    const h=(y,c=orange,dashed=false)=>seg(l,y,r,y,c,dashed);
    const v=(x,c=guide)=>seg(x,b,x,t,c,true);
    const write=(x,y,z,dx=0,dy=-10,c=text)=>{words+=label(X(x)+dx,Y(y)+dy,z,c,12.7)};
    const mark=(x,y,z='',dx=0,dy=-10,c=green,open=false)=>{marks+=dot(X(x),Y(y),c,open);if(z)write(x,y,z,dx,dy,c)};
    const ring=(x,y,rad,c=ink)=>{lines+='<ellipse cx="'+X(x)+'" cy="'+Y(y)+'" rx="'+q(304*rad/(r-l))+'" ry="'+q(134*rad/(t-b))+'" fill="none" stroke="'+c+'" stroke-width="2.2"/>'};
    draw({curve,seg,h,v,write,mark,ring});
    const clip='<svg x="22" y="18" width="306" height="138" viewBox="22 18 306 138" overflow="hidden">'+lines+'</svg>';
    return fig(note,s+clip+marks+words);
  }
  const log=Math.log,exp=Math.exp,abs=Math.abs,sqrt=Math.sqrt,E=Math.E,pi=Math.PI;
  const cube=x=>x*x*x-3*x,cost=x=>x-log(x);
  switch(id){
    case 'aconj':case 'azsolve':return plot([-3.8,9.8,-3,3],'实部不动，虚部变号。两点关于实轴对称',({mark,seg})=>{
      seg(3,-2,3,2,guide,true);seg(0,0,3,-2,ink);seg(0,0,3,2,green);mark(3,-2,'3−2i',29,5,ink);mark(3,2,'3+2i',29,5);mark(3,0,'3',12,16,orange)
    },true);
    case 'amod':case 'adiv':case 'amul':case 'ai':case 'areal':{
      const [a,b,w]=({amod:[-0.5,3.5,'(−1+7i)/2'],adiv:[1,2,'1+2i'],amul:[5,5,'5+5i'],ai:[-1,-1,'−1−i'],areal:[0,-2,'−2i']})[id];
      const m=Math.max(abs(a),abs(b)),cx=a/2,cy=b/2;
      return plot([cx-1.95*m,cx+1.95*m,cy-0.86*m,cy+0.86*m],id==='amod'?'复数的模就是点到原点的距离':'横坐标是实部，纵坐标是虚部',({seg,mark,write})=>{
        seg(a,b,a,0,guide,true);seg(a,b,0,b,guide,true);seg(0,0,a,b,ink,false,2.5);
        mark(a,b,w,a>=0?32:-39,4);write(0,0,'O',a>=0?-12:12,b>=0?16:-9)
      },true);
    }
    case 'azgeo':return plot([-4.8,7.9,-2.8,2.8],'动点在圆上，离 4 最近的是实轴上的 3',({ring,seg,mark})=>{
      ring(1,0,2);seg(1,0,3,0,ink);seg(3,0,4,0,orange,false,3.5);mark(1,0,'1',0,-11,ink);mark(3,0,'3',-8,19);mark(4,0,'4',5,19,orange)
    },true);
    case 'aztri':return plot([-3.17,3.17,-1.4,1.4],'单位圆上，辐角从 π/4 变成 3π/2',({ring,seg,mark})=>{
      ring(0,0,1);let u=1/sqrt(2);seg(0,0,u,u,green);seg(0,0,0,-1,orange,false,2.5);mark(u,u,'z',17,-4);mark(0,-1,'z⁶ = −i',-39,4,orange)
    },true);
    case 'atrue':return plot([-.5,3.2,-.4,3.7],'每个 x 取 y=3−x，整条线段满足范围',({seg,mark})=>{
      seg(0,1,2,1,guide,true);seg(2,0,2,1,guide,true);seg(0,3,2,1,ink,false,2.6);mark(0,3,'(0, 3)',29,-5);mark(2,1,'(2, 1)',30,4)
    });
    case 'aquad':return plot([-4,5,-3.5,8],'两个零点之间，抛物线在横轴上方',({curve,mark,seg})=>{
      curve(x=>-x*x+x+6);seg(-2,0,3,0,green,false,3);mark(-2,0,'−2',-12,-12);mark(3,0,'3',11,-12)
    });
    case 'aall':return plot([-1,5,-2,8],'临界情形 a=4，抛物线与横轴相切',({curve,mark})=>{
      curve(x=>(x-2)**2);mark(2,0,'(2, 0)',0,18)
    });
    case 'ainterval':return plot([-2,5,-1,13],'区间内最低在顶点，最高在右端点',({curve,mark})=>{
      curve(x=>(x-1)**2+2,ink,-1,4);mark(-1,6,'(−1, 6)',-5,-12,ink);mark(1,2,'(1, 2)',0,-13);mark(4,11,'(4, 11)',-5,-12,orange)
    });
    case 'afrac':return plot([-6,4,-3.5,4],'分母为零处断开，分子为零处可以取到',({curve,mark,v,write})=>{
      let f=x=>(x-1)/(x+2);v(-2,orange);curve(f,ink,-6,-2.03);curve(f,ink,-1.97,4);mark(1,0,'1',2,-14);write(-2,3,'x=−2',31,0,orange)
    });
    case 'aabs':return plot([-2,6,-1,7],'在 0 到 4 之间，距离之和不超过 4',({curve,h,mark})=>{
      h(4,orange,true);curve(x=>abs(x-1)+abs(x-3));mark(0,4,'(0, 4)',30,-9);mark(4,4,'(4, 4)',-27,-9)
    });
    case 'amean':return plot([-1,11,-4,31],'x 和 10−x 相等时，乘积达到最高点',({curve,mark})=>{
      curve(x=>x*(10-x),ink,0,10);mark(0,0,'0',-11,16,ink,true);mark(10,0,'10',0,17,ink,true);mark(5,25,'(5, 25)')
    });
    case 'arecip':case 'amix':case 'aweight':{
      const [r,t,a,u,m,f]=({arecip:[9,15,0,3,6,x=>x+9/x],amix:[9,22,1,3,10,x=>2*x+8/(x-1)],aweight:[3,11,0,1,3,x=>1/x+4/(3-x)]})[id];
      return plot([-.12*r,r,-.1*t,t],'先减后增，最低点对应函数的最小值',({curve,mark,seg,v})=>{
        if(a)v(a,orange);curve(f,ink,a+.015,r-.005);seg(u,0,u,m,guide,true);mark(u,m,'('+u+', '+m+')',0,20)
      });
    }
    case 'arange':return plot([-6.8,6.8,-3,3],'两条平行线恰好与圆相切时，线性式取到两端',({curve,mark,ring})=>{
      ring(0,0,sqrt(5));curve(x=>(5-x)/2,orange);curve(x=>(-5-x)/2,orange);mark(1,2,'(1, 2)',30,-8);mark(-1,-2,'(−1, −2)',-34,16)
    });
case 'apiece':return plot([-3.5,4.1,-5.8,7.7],'先从 −2 读出 3，第二次到正半轴上找 5',({curve,mark,seg})=>{
      curve(x=>1-x,ink,-3.5,0);curve(x=>x*x-4,green,0,4.1);
      mark(0,1,'',0,0,ink);mark(0,-4,'',0,0,green,true);
      seg(-2,0,-2,3,guide,true);seg(-2,3,3,3,guide,true);seg(3,0,3,5,guide,true);
      mark(-2,3,'(−2, 3)',0,-15,ink);mark(3,5,'(3, 5)',-32,1)
    });
    case 'apieceineq':return plot([-3.2,3.2,-1,7],'横线下方的两段在 (1, 1) 接上',({curve,mark,h})=>{
      h(4,orange,true);curve(x=>x<1?2-x:x*x);mark(-2,4,'(−2, 4)',0,-11);mark(2,4,'(2, 4)',-21,-11);mark(1,1,'(1, 1)',28,11,ink)
    });
    case 'acomb':return plot([-3.4,2.6,-1.4,10],'两条抛物线只在 x=−1/2 时等高',({curve,mark})=>{
      curve(x=>(x+2)**2);curve(x=>x*x+2,orange);mark(-.5,2.25,'(−1/2, 9/4)',-42,-14)
    });
    case 'aodd':return plot([-1.3,1.3,-3.5,3.5],'两个输入互为相反数，对应两点关于原点对称',({curve,mark,seg,v})=>{
      v(-1);v(1);curve(x=>log((1+x)/(1-x)),ink,-.998,.998);let u=log(3);
      seg(-.5,-u,.5,u,orange,true);mark(-.5,-u,'(−1/2, −ln3)',-13,-16);mark(.5,u,'(1/2, ln3)',20,20)
    });
    case 'amono':return plot([-1,5,-2,20],'内层在 2 处最低，复合后的函数在这里最高',({curve,mark})=>{
      const f=x=>2**(4-(x-2)**2);curve(f,green,-1,2);curve(f,ink,2,5);mark(2,16,'(2, 16)');mark(1,8,'(1, 8)',-27,0);mark(3,8,'(3, 8)',28,0,ink)
    });
    case 'aoddineq':return plot([-2,1.7,-.5,4.8],'蓝线低于橙线时，左侧函数值更小',({curve,mark})=>{
      curve(x=>abs(x-1));curve(x=>abs(2*x),orange);mark(-1,2,'−1',-2,-15);mark(1/3,2/3,'1/3',9,-16)
    });
    case 'agraph':return plot([-5,5,-.75,.75],'第一象限的最高点与第三象限的最低点成对',({curve,mark})=>{
      curve(x=>x/(1+x*x));mark(1,.5,'(1, 1/2)',0,-11);mark(-1,-.5,'(−1, −1/2)',0,20)
    });
    case 'avalue':return plot([-5.3,3.3,-2.4,6.8],'竖线 x=−1 处无定义，横线 y=2 处无输出',({curve,h,v,write})=>{
      const f=x=>2+1/(x+1);v(-1,orange);h(2,green,true);curve(f,ink,-5.3,-1.01);curve(f,ink,-.99,3.3);
      write(-1,5.3,'x=−1',-30,0,orange);write(-4,2,'y=2',0,-10,green)
    });
    case 'ainv':return plot([-6.9,10.1,-2,5.5],'交换横纵坐标，图像关于直线 y=x 对称',({curve,mark})=>{
      curve(x=>x,orange,-2,5.5,true,1.6);curve(x=>(x-1)**2+2,ink,-1,1);
      curve(x=>1-sqrt(x-2),green,2,10.1);mark(1,2,'(1, 2)',-27,11,ink);mark(2,1,'(2, 1)',28,-6)
    });
    case 'amaxmin':return plot([-.9,5.4,-.8,9],'每处挑较高的一条线，两线相遇处最低',({curve,mark})=>{
      curve(x=>2*x-1,axis,-.9,2,true,1.4);curve(x=>5-x,axis,2,5.4,true,1.4);
      curve(x=>Math.max(2*x-1,5-x));mark(2,3,'(2, 3)',0,20)
    });
    case 'aexpeq':return plot([-2.2,2.8,-3.5,6],'两个交点分别对应指数方程的两个解',({curve,mark})=>{
      curve(x=>4**x-5*2**x+4);mark(0,0,'0',-13,18);mark(2,0,'2',14,-10)
    });
    case 'alogeq':return plot([-.5,5,-3,6],'只有 x>1 有效，对数和与水平线只相交一次',({curve,mark,v,h})=>{
      v(1,orange);h(3,orange,true);curve(x=>Math.log2(x*x-1),ink,1.002,5);mark(3,3,'(3, 3)',0,-13)
    });
    case 'azero':return plot([-.6,2.6,-7,8],'端点异号夹住零点，严格递增保证只有一个',({curve,mark,seg})=>{
      curve(x=>x**3+x-5);seg(1,0,1,-3,guide,true);seg(2,0,2,5,guide,true);mark(1,-3,'(1, −3)',28,8);mark(2,5,'(2, 5)',-30,-4)
    });
    case 'ahits':case 'aparroot':case 'azerosum':{
      const [p,q0,y]=id==='azerosum'?[3,5,2]:[0,4,id==='ahits'?3:4];
      const caption=id==='azerosum'?'对称轴是 x=3，每一对交点的横坐标和为 6':id==='ahits'?'水平线与折起的抛物线共有四个交点':'中间的相切点只计一次，共三个不同交点';
      return plot([p-3.7,p+3.7,-1,7],caption,({curve,h,v,mark,write})=>{
        if(p)v(p);curve(x=>abs((x-p)**2-q0));h(y,orange);write(p-3.2,y,'y='+y,0,19,orange);
        [...new Set([sqrt(q0-y),-sqrt(q0-y),sqrt(q0+y),-sqrt(q0+y)])].forEach(a=>mark(p+a,y))
      });
    }
    case 'anested':return plot([-2.1,2.1,-1.7,3],'两侧穿过横轴，中间与横轴相切',({curve,mark})=>{
      curve(x=>(x*x-1)**2-1);mark(0,0,'0',13,-9);mark(sqrt(2),0,'√2',18,-9);mark(-sqrt(2),0,'−√2',-20,-9)
    });
    case 'aslope':return plot([-.5,3.2,-5.5,10],'曲线与切线在 (2, 4) 处的斜率相等',({curve,mark})=>{
      curve(x=>x**3-2*x);curve(x=>10*x-16,orange);mark(2,4,'(2, 4)',-35,-8)
    });
    case 'atangpar':return plot([-2.6,2.6,-5,5],'两条切线斜率相同，切点关于原点对称',({curve,mark})=>{
      curve(x=>x**3);curve(x=>3*x+2,orange);curve(x=>3*x-2,orange);mark(-1,-1,'(−1, −1)',-31,-15);mark(1,1,'(1, 1)',28,20)
    });
    case 'aouttan':return plot([-1.8,3.4,-2,7],'过 (1, 0) 的两条切线，只有一条是水平线',({curve,mark,h})=>{
      curve(x=>x*x);h(0,orange);curve(x=>4*x-4,orange);mark(0,0,'(0, 0)',-24,20);mark(1,0,'(1, 0)',25,20,orange);mark(2,4,'(2, 4)',-29,-8)
    });
    case 'acomtan':return plot([-2,4,-1,4.6],'同一条水平切线，对应两处不同的顶点',({curve,mark,h})=>{
      curve(x=>x*x);curve(x=>(x-2)**2,green);h(0,orange);mark(0,0,'(0, 0)',-22,18,ink);mark(2,0,'(2, 0)',12,18)
    });
    case 'adsign':return plot([-3,3.3,-6,5],'导函数只在 2 处变号，经过 −1 时符号不变',({curve,mark})=>{
      curve(x=>(x+1)**2*(x-2));mark(-1,0,'−1',0,-12,orange);mark(2,0,'2',12,19)
    });
    case 'ainc':return plot([-1,7,-.35,4.7],'在 2 左侧递减，右侧递增',({curve,mark,seg})=>{
      let y=2-2*log(2);curve(x=>x-2*log(x),ink,.02,7);seg(2,0,2,y,guide,true);mark(2,y,'x=2',0,-14)
    });
    case 'aext':case 'adcube':return plot([-2.7,2.7,-3.55,3.55],id==='adcube'?'两条虚线之间的任一水平线，都能截出三个交点':'极大值和极小值读纵坐标，极值点读横坐标',({curve,mark,h})=>{
      if(id==='adcube'){h(2,orange,true);h(-2,orange,true)}
      curve(cube);mark(-1,2,'(−1, 2)',0,-12);mark(1,-2,'(1, −2)',0,20)
    });
    case 'amin':return plot([-.55,3.65,-6,22],'驻点取得最小值，右端点取得最大值',({curve,mark})=>{
      curve(cube,ink,0,3);mark(0,0,'(0, 0)',-23,-11,ink);mark(1,-2,'(1, −2)',0,18);mark(3,18,'(3, 18)',-30,-5,orange)
    });
    case 'adext':return plot([-.6,3.1,-1.6,1.6],'在 x=2 处由减转增，函数取得极小值',({curve,mark})=>{
      curve(x=>x**3-15*x*x/4+3*x);mark(.5,11/16,'x=1/2',0,-11,ink);mark(2,-1,'(2, −1)',0,20)
    });
    case 'adexp':case 'adouble':case 'adcommon':{
      const dbl=id==='adouble',common=id==='adcommon';
      return plot([common?-4:-.65,5.2,common?-2:0,common?4.1:4.1],
        dbl?'示例取 a=2，两根分别位于 1 的左右两侧':common?'示例取 a=−2，最低点高度相同，位置不同':'横线低于、等于或高于 1 时，交点数不同',
        ({curve,h,mark})=>{
          if(common){curve(x=>cost(x)-2,green,.01,5.2);curve(x=>(x+2)**2-1);h(-1,orange,true);mark(-2,-1,'(−2, −1)',0,18,ink);mark(1,-1,'(1, −1)',0,18);return}
          curve(cost,ink,.003,5.2);h(2,orange);if(!dbl){h(.5,axis,true);h(1,green,true)}
          mark(1,1,'(1, 1)',6,-14);mark(.15859434,2,dbl?'u':'',14,-10,orange);mark(3.14619322,2,dbl?'v':'',0,-12,orange)
        });
    }
    case 'adproof':case 'ataneq':case 'asep':case 'acmpinverse':{
      const isExp=id==='ataneq'||id==='acmpinverse',t=id==='adproof'?1:id==='ataneq'?1:id==='asep'?E:0,y=id==='adproof'?0:id==='ataneq'?E:1;
      const slope=isExp?exp(t):1/t;
      return plot(isExp?[-1.8,2.7,-1.8,6]:[-.8,5.5,-2.5,3.5],isExp?'指数曲线在切线上方，只有切点取等':'对数曲线在切线下方，只有切点取等',({curve,mark})=>{
        curve(isExp?exp:log,ink,isExp?-1.8:.005,isExp?2.7:5.5);
        curve(x=>slope*(x-t)+y,orange);
        mark(t,y,({adproof:'(1, 0)',ataneq:'(1, e)',asep:'(e, 1)',acmpinverse:'(0, 1)'})[id],-32,-11)
      });
    }
    case 'aexist':return plot([-1,6,-4.1,.8],'最高点的纵坐标为 −1，门槛必须严格低于它',({curve,mark,h})=>{
      curve(x=>-cost(x),ink,.005,6);h(-1,orange,true);mark(1,-1,'(1, −1)',0,-12)
    });
    case 'ahidden':return plot([-1.5,1,.62,1.5],'放大最低点附近，观察两条水平界线',({curve,h,mark,write})=>{
      curve(x=>exp(x)+x*x);h(.75,green,true);h(1,orange,true);write(-1.25,.75,'3/4',0,-7,green);write(-1.25,1,'1',0,-7,orange);
      const z=-.35173371125;mark(z,exp(z)+z*z,'最低点',-2,-15);
    });
    case 'anew':return plot([-1.85,1.85,-1.8,2.4],'当 t=±1 时，水平切线同时接触两处最低点',({curve,h,mark})=>{
      curve(x=>x**4-2*x*x);h(-1,orange);mark(-1,-1,'−1',0,19);mark(1,-1,'1',0,19)
    });
    case 'asetshift':return plot([-2.8,4,-.7,4.8],'从 −1 出发，终点须在 −1 左边或 2 右边',({curve,h,mark})=>{
      curve(x=>x<0?-2*x:x);h(2,orange,true);mark(-1,2,'(−1, 2)',-25,20);mark(2,2,'(2, 2)',13,21)
    });
    case 'amonopiece':return plot([-1.6,2.9,-1.3,6.6],'示例取 a=1，接点处向上跳，仍严格递增',({curve,mark})=>{
      curve(x=>x+1,ink,-1.6,1);curve(x=>2*x+1,green,1,2.9);mark(1,2,'(1, 2)',28,5,ink,true);mark(1,3,'(1, 3)',-29,0)
    });
    case 'adabs':return plot([-.9,6.5,-1.6,4],'最低点是绝对值的分界点，这里没有导数',({curve,mark})=>{
      curve(x=>abs(x-2)-log(x),ink,.03,2);curve(x=>abs(x-2)-log(x),ink,2,6.5);mark(2,-log(2),'(2, −ln2)',0,20)
    });
    case 'atwoexp':return plot([-4.3,2.5,-1,1.65],'橙线高度 a 在 0 与 1 之间时，有两个切点参数',({curve,mark,h,write})=>{
      curve(x=>(1-x)*exp(x));h(.6,orange);mark(0,1,'(0, 1)',-23,-11);mark(1,0,'1',14,16);
      mark(-1.376421342,.6,'',0,0,orange);mark(.70291654,.6,'',0,0,orange);write(-3.8,.6,'a=0.6',0,-10,orange)
    });
    case 'asinratio':return plot([-.3,1.95,-.27,1.23],'在 0 和 π/2 之间，正弦曲线严格高于弦',({curve,mark,seg})=>{
      curve(Math.sin,ink,0,pi/2);seg(0,0,pi/2,1,orange);mark(0,0,'0',-11,17);mark(pi/2,1,'(π/2, 1)',2,-11)
    });
    case 'afloor':return plot([-2.4,4.4,-1.5,1.5],'水平段左闭右开，跳跃处没有竖线',({seg,ring,mark})=>{
      ring(1,0,1,orange);for(let k=-1;k<=1;k++){seg(k,k,k+1,k,ink,false,2.6);mark(k+1,k,'',0,0,ink,true);mark(k,k,'',0,0,ink)}
      mark(0,0,'(0, 0)',-30,-10);mark(1,1,'(1, 1)',0,-11)
    });
    default:return '';
  }
};
/* One self-contained diagram per geometry example. Points use equal scales on the two Cartesian axes. */
window.geoFigure = function(id) {
  const blue='#4257bd',teal='#087f70',gold='#bf5d16',dark='#203866',gray='#879bc1',pale='#e0e8ff',mint='#cef2e9',peach='#ffe5c9',bg='#f7f9ff';
  const q=x=>Math.round(x*100)/100, root=Math.sqrt, s=root(3), pi=Math.PI;
  const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const O=[0,0],mix=(A,B,t=.5)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];
  let lines='',words='',dots='',ox=0,oy=0,scale=1,flip=1;
  const set=(r,x=177,y=89)=>{scale=r;ox=x;oy=y;flip=-1};
  const xy=([x,y])=>[q(ox+x*scale),q(oy+y*scale*flip)],pt=A=>xy(A).join(',');
  function txt(x,y,t,c=dark,n=13){
    return '<text x="'+q(x)+'" y="'+q(y)+'" fill="'+c+'" text-anchor="middle" font-size="'+n+'" font-weight="550" stroke="'+bg+'" stroke-width="3" paint-order="stroke">'+esc(t)+'</text>';
  }
  function label(a,t,dx=0,dy=-9,c=dark,n=13){const [x,y]=xy(a);words+=txt(x+dx,y+dy,t,c,n)}
  function mark(a,t='',dx=0,dy=-10,c=teal){
    const [x,y]=xy(a);dots+='<circle cx="'+x+'" cy="'+y+'" r="3.1" fill="'+c+'" stroke="'+bg+'" stroke-width=".9"/>';
    if(t)label(a,t,dx,dy,c);
  }
  function stroke(ps,c=blue,w=2,dash=false,f='none'){
    lines+='<path d="M'+ps.map(pt).join('L')+(f==='none'?'':'Z')+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="4 4"':'')+'/>';
  }
  const seg=(a,b,c=blue,w=2,d=false)=>stroke([a,b],c,w,d);
  const aux=(a,b,c=gray)=>seg(a,b,c,1.5,true);
  const face=(ps,c=teal,f=mint)=>stroke(ps,c,1.8,false,f);
  function oval(a,r,b=r,c=blue,fill='none',dash=false){
    const [x,y]=xy(a);
    lines+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+q(r*scale)+'" ry="'+q(b*scale)+'" stroke="'+c+'" stroke-width="'+(dash?1.4:2)+'" fill="'+fill+'"'+(dash?' stroke-dasharray="4 4"':'')+'/>';
  }
  function arrow(a,b,c=blue,w=2.25){
    const [x,y]=xy(a),[u,v]=xy(b),z=Math.atan2(v-y,u-x);
    seg(a,b,c,w);
    lines+='<path d="M-8,-4L0,0L-8,4Z" fill="'+c+'" transform="translate('+u+' '+v+') rotate('+q(z*180/pi)+')"/>';
  }
  function curve(fn,a,b,c=blue,w=2.1,d=false){stroke(Array.from({length:85},(_,i)=>fn(a+(b-a)*i/84)),c,w,d)}
  function arc(p,r,lo,hi,c=gold){curve(t=>[p[0]+r*Math.cos(t),p[1]+r*Math.sin(t)],lo,hi,c,1.6)}
  function axes(a,b,h,k){seg([a,0],[b,0],gray,1.2);seg([0,h],[0,k],gray,1.2);label([b,0],'x',10,4,gray);label([0,k],'y',10,1,gray)}
  function corner(v,a,b,r=9){
    const unit=p=>{let x=p[0]-v[0],y=p[1]-v[1],n=Math.hypot(x,y);return [x*r/(n*scale),y*r/(n*scale)]};
    let [x,y]=unit(a),[u,t]=unit(b);
    stroke([[v[0]+x,v[1]+y],[v[0]+x+u,v[1]+y+t],[v[0]+u,v[1]+t]],gold,1.4);
  }
  function done(note){
    return '<svg xmlns="http://www.w3.org/2000/svg" class="figure geo-figure" style="display:block;width:354px;max-width:100%;height:auto;margin:12px auto 0" viewBox="0 0 354 201" role="img" aria-label="'+esc(note)+'"><rect width="354" height="201" rx="11" fill="'+bg+'"/>'+lines+dots+words+txt(177,187,note)+'</svg>';
  }
  switch(id){
    case 'gvsum':{
      let A=[65,136],B=[109,41],C=[284,31],D=[243,126];
      arrow(A,B);arrow(B,C);arrow(C,D);arrow(A,D,gold);
      label(A,'A',-9,13);label(B,'B');label(C,'C',11,1);label(D,'D',9,11);
      return done('蓝色三步的净位移是橙色的 →AD');
    }
    case 'gvbase':{
      set(29,115,143);const A=[1,2],B=[2,4],C=[4,3];
      arrow(O,A);arrow(A,B);arrow(B,C,teal);arrow(O,C,gold);
      label(O,'O',-9,13);label(A,'a',-16,4,blue);label(B,'2a',-9,-7,blue);label(mix(B,C),'b',7,-10,teal);label(C,'(4, 3)',29,4,gold);
      return done('先走两次 a，再沿 b 走一次');
    }
    case 'gvdiv':{
      set(26,111,129);let A=[-2,1],B=[7,4],P=[4,3];
      seg(A,P,blue,3);seg(P,B,teal,3);mark(A,'A(−2, 1)',0,20,blue);mark(P,'P',0,21);mark(B,'B(7, 4)');
      label(mix(A,P),'2 份',0,-10,blue);label(mix(P,B),'1 份',0,22,teal);
      return done('把线段分成三等份，P 位于第二个分点');
    }
    case 'gvcen':{
      set(38,136,143);let A=[-1,0],G=[1,2],B=[2,3];
      seg(A,B);mark(A,'A(−1, 0)',-27,6);mark(G,'G(1, 2)',30,8,gold);mark(B,'B(2, 3)',29,5);
      return done('所谓重心落在边 AB 上，三角形退化');
    }
    case 'gvpar':{
      set(14,192,103);arrow(O,[-4,6]);arrow(O,[2,-3],gold);mark(O,'O',-14,4);label([-4,6],'a = −2b',-34,5,blue);label([2,-3],'b',14,6,gold);
      return done('两个向量方向相反，长度比为 2∶1');
    }
    case 'gvperp':case 'gvunit':{
      set(41,178,117);let a=id==='gvunit'?[.6,.8]:[1/root(5),2/root(5)],n=[-a[1],a[0]];
      const twice=v=>v.map(k=>k*2.27);
      arrow(O,twice(a));arrow(O,id==='gvunit'?n:twice(n),teal);corner(O,a,n);label(twice(a),'a 方向',24,3,blue);
      if(id==='gvunit'){oval(O,1,1,gray,'none',true);let m=n.map(k=>-k);arrow(O,m,gold);label(n,'u',-12,-4,teal);label(m,'−u',20,8,gold);return done('单位圆上有两个互为相反向量的垂直方向')}
      label(twice(n),'a−5b 方向',-40,5,teal);return done('用垂直方向定位 a＋tb，图中只比较方向');
    }
    case 'gvdot':case 'gvmod':{
      const diff=id==='gvmod',a=diff?[4,0]:[3,0],b=diff?[1.5,1.5*s]:[.5,root(15.75)],sum=[a[0]+b[0],b[1]];
      set(diff?44:29,diff?86:119,144);arrow(O,a);arrow(O,b,teal);
      label(a,diff?'2a':'a',10,8,blue);label(b,'b',-13,-1,teal);
      if(diff){arrow(b,a,gold);label(mix(a,b),'2a−b',28,-5,gold);return done('同一起点出发，差向量从 b 的终点指向 2a 的终点')}
      aux(b,sum);aux(a,sum);arrow(O,sum,gold);label(sum,'a＋b',29,3,gold);return done('对角线 a＋b 的长度给出了数量积的信息');
    }
    case 'gvang':{
      set(36,146,86);arrow(O,[1,s]);arrow(O,[1,-s],teal);arc(O,.6,-pi/3,pi/3);label(O,'120°',48,4,gold);label([1,s],'a',13,4);label([1,-s],'b',13,4);aux(O,[2.6,0]);return done('两个方向关于横轴对称，各偏离横轴 60°');
    }
    case 'gvproject':{
      set(34,167,115);let A=[1,3],B=[1.15,-1.15],P=[-1,1];
      arrow(O,A);arrow(O,B,gray);arrow(O,P,teal);aux(A,P);corner(P,A,O);
      label(A,'a',14,4,blue);label(B,'b 方向',31,2);mark(P,'(−1, 1)',-34,3);label(O,'O',12,-4);
      return done('垂足在 b 的反向延长线上，投影数量为负');
    }
    case 'gvmin':{
      set(36,122,139);const P=[1.5,1.5];seg([-.4,3.4],[3.4,-.4],blue);arrow(O,[1,2],gray);arrow(O,P,teal);corner(P,O,[1,2]);mark(P,'垂足',27,3);label([1,2],'a',-18,2);label(O,'O',0,17);return done('向量终点沿直线移动，垂足离原点最近');
    }
    case 'gvtri':{
      set(28,111,142);let A=[.5,root(15.75)],C=[5,0];
      aux(A,[.5,0]);seg(A,C,gray);arrow(A,O);arrow(O,C,teal);label(A,'A',-12,0);label(O,'B',-12,10);label(C,'C',12,7);label(mix(A,C),'6',12,-7);label(mix(O,C),'5',0,18);label(mix(O,A),'4',-15,5);return done('→AB 与 →BC 的夹角和 ∠ABC 互补');
    }
    case 'gvlocus':case 'gvmax':{
      set(id==='gvlocus'?22:66);oval(O,id==='gvlocus'?3:1);mark(O,'O',-7,17);
      if(id==='gvlocus'){let P=[0,3];seg([-2,0],[2,0],gray);arrow(P,[-2,0],teal);arrow(P,[2,0],gold);label(P,'P',12,1);label([-2,0],'A',0,17);label([2,0],'B',0,17);return done('以 AB 的中点为圆心，P 到圆心的距离恒为 3')}
      arrow(O,[.6,-.8],teal);aux([.6,-.8],[.84,-1.12]);mark([.6,-.8],'u',17,2);return done('单位圆上，沿 a 方向的单位向量使数量积最大');
    }
    case 'gvarea':{
      let A=[57,143],B=[292,143],C=[142,23],P=mix(mix(A,B,4/7),C,.25);face([A,B,C],blue,pale);face([B,P,C]);seg(A,P,gold);mark(P,'P',-12,-4);label(A,'A',-12,5);label(B,'B',13,4);label(C,'C',12,1);label([199,102],'5/12',0,0,teal);return done('绿色三角形是扣去另外两块后剩下的部分');
    }
  }
  // Oblique drawings use screen coordinates. Colored lines are constructions, not extra edges.
  switch(id){
    case 'gsjudge':{
      face([[53,146],[240,146],[301,106],[114,106]],blue,pale);
      seg([74,34],[271,79],teal,2.6);seg([99,83],[236,24],gold,2.6);label([74,34],'a',-10,4,teal);label([236,24],'b',12,3,gold);label([104,130],'α',0,4,blue);
      return done('在平面 α 上方的平行平面内画两条相交直线');
    }
    case 'gslpar':case 'gsll':case 'gsppar':{
      const A=[153,24],B=[57,139],C=[224,139],D=[290,85],M=mix(A,B),N=mix(A,C),P=mix(D,C),Q=mix(B,D),R=mix(A,D);
      face([B,C,D],blue,pale);aux(B,D);stroke([B,A,C]);seg(A,D);
      const plane=id==='gsppar',two=id==='gsll';
      if(plane){face([M,N,R]);mark(R,'F',14,-6)}
      if(two){face([M,N,P,Q]);seg(P,Q,gold,2.6);mark(P,'P',14,8,gold);mark(Q,'Q',-3,-10,gold)}
      seg(M,N,teal,2.8);seg(B,C,blue,2.8);
      mark(M,plane?'D':'M',-14,0);mark(N,plane?'E':'N',12,-5);
      label(A,plane?'P':'A',0,-8);label(B,plane?'A':'B',-11,12);label(C,plane?'B':'C',8,16);label(D,plane?'C':'D',13,4);
      return done(plane?'截面上的两条相交线分别平行于底面的两边':two?'MN 和 QP 都是中位线，都与 BC 平行':'先证 MN 与底面内的 BC 平行');
    }
    case 'gslperp':{
      let P=[78,25],A=[78,118],B=[210,118],C=[275,147];
      face([A,B,C],blue,pale);face([P,A,B]);seg(P,C);corner(A,P,B);
      label(A,'A',-12,6);label(B,'B',10,-3);label(C,'C',12,4);label(P,'P',-12,0);
      seg(B,C,gold,3);return done('BC 同时垂直于面 PAB 内的 PA 和 AB');
    }
    case 'gspperp':case 'gsfold':{
      const fold=id==='gsfold',A=[55,108],B=[295,108],P=[175,20],C=[232,148],M=mix(A,B);
      face([A,C,B],blue,pale);face([A,P,B]);seg(M,C,teal);seg(P,M,teal);seg(P,C,gold);aux(A,B);
      mark(M,fold?'O':'M',-13,14);label(P,fold?'B′':'P',12,0);label(C,fold?'D':'C',7,15);label(A,'A',-13,4);label(B,fold?'C':'B',13,4);
      return done(fold?'折痕 AC 不动，折起后 OB′ 和 OD 互相垂直':'连接中点 M，PM 和 CM 都垂直于 AB');
    }
    case 'gsparam':{
      set(40,161,107);axes(-1.5,3.5,-1.25,2.3);seg([.9,-1.1],[3.4,1.4],gold);seg([1,0],[1,2],blue,2.7);seg(O,[1,1],teal,2.6);
      mark(O,'A',-13,17);mark([1,0],'B',12,16,blue);mark([1,2],'C',13,4,blue);mark([1,1],'M',15,4);label([2.7,.7],'y=x−2',31,13,gold);
      return done('在底面中，AM 和给定平面的交线方向相同');
    }
    case 'gsskew':case 'gslineangle':case 'gsdihedral':case 'gssection':case 'gscube':case 'gsregular':case 'gscirc':{
      const circum=id==='gscirc',turned=['gsdihedral','gssection','gsregular'].includes(id);
      const [A,B,C,D]=turned?[[155,150],[264,130],[196,100],[87,120]]:circum?[[81,144],[140,144],[251,108],[192,108]]:[[79,144],[208,144],[274,108],[145,108]];
      const lift=p=>[p[0],p[1]-(turned?82:88)],E=lift(A),F=lift(B),G=lift(C),H=lift(D),M=mix(B,D);
      let note='',letters=true;
      face([E,F,G,H],gray,pale);
      if(id==='gssection'){
        let cut=[mix(E,H),mix(E,F),mix(B,F),mix(B,C),mix(C,D),mix(D,H)];
        face(cut);cut.forEach(p=>mark(p));letters=false;note='截面依次经过六条棱的中点，得到正六边形';
      }
      if(id==='gsdihedral'){face([A,B,D],blue,pale);face([E,B,D]);seg(A,M,gold);seg(E,M,gold);mark(M,'O',5,-10,gold);note='以 BD 的中点 O 为顶点，观察 ∠AOA₁'}
      if(id==='gscube'){face([A,E,G,C]);seg(A,G,gold,2.5);letters=false;label(mix(A,C),'2√2',-1,21,teal);label(mix(A,E),'2',-15,3,teal);note='对角截面容纳矩形，橙线是体对角线'}
      if(id==='gsregular'){face([A,F,H]);stroke([A,C,F],teal,2.2);seg(C,H,teal);[A,C,F,H].forEach(p=>mark(p));letters=false;note='隔点选出四个顶点，每一条连线都是面对角线'}
      if(circum){face([B,D,E]);let T=mix(A,G);seg(A,G,gold,2.6);mark(T,'球心',1,-12,gold);letters=false;label(A,'O',-11,12);label(B,'A',1,17);label(D,'B',-12,2);label(E,'C',-11,-3);note='补成长方体，体对角线的中点到四个顶点等距'}
      if(turned){
        stroke([A,B,F,G,H,D,A,E,F],gray,1.55);seg(E,H,gray,1.55);aux(C,B);aux(C,D);aux(C,G);
      }else{
        stroke([A,B,C,G,H,E,A],gray,1.55);stroke([E,F,G],gray,1.55);seg(F,B,gray,1.55);aux(A,D);aux(D,H);aux(D,C);
      }
      if(id==='gsskew'){seg(A,C,teal,2.5);seg(B,G,gold,2.5);seg(A,H,gold,2.5);aux(C,H);note='把 BC₁ 平移到 AD₁，观察等边三角形 ACD₁'}
      if(id==='gslineangle'){seg(A,G,gold,2.5);seg(A,C,teal,2.5);seg(C,G,blue,2);note='AC 是 AC₁ 在底面内的正投影'}
      if(letters){label(A,'A',-12,11);label(B,'B',7,18);label(C,'C',13,5);label(D,'D',-10,-6);label(E,'A₁',-14,1);label(F,'B₁',3,-9);label(G,'C₁',14,1);label(H,'D₁',-14,1)}
      return done(note);
    }
    case 'gsobtuse':case 'gscross':{
      let large=id==='gsobtuse';set(large?64:54,large?170:75,136);
      let P=[large?1:4,0],Q=large?[-1,s]:[.5,s/2];
      if(!large){aux(O,[1,s]);seg([.5,s/2],[1,s],teal,4);seg([1,0],P,blue,4);label([1,s],'OQ=2',7,-9,teal);mark([1,0],'1',0,19,blue)}
      else aux([-1.65,0],[1.8,0]);
      stroke([P,O,Q]);seg(P,Q,gold);arc(O,.36,0,large?2*pi/3:pi/3);mark(O,large?'A':'O',-9,17);mark(P,'P',12,5);mark(Q,'Q',-15,0);label(O,large?'120°':'60°',large?18:37,large?-33:-14,gold);
      return done(large?'沿 AB 看垂直截面，两条射线夹成钝角':'垂直截面内，图中选取 OP=4、OQ=1');
    }
    case 'gsnormal':case 'gsvol':case 'gsratio':case 'gsinner':case 'gsdis':{
      const S=[114,104],A=[65,149],B=[276,122],C=[114,20],T=mix(mix(A,B),C,1/3);
      face([A,B,C],blue,pale);[A,B,C].forEach(p=>aux(S,p));mark(S,'O',-14,-3);label(A,'A',-12,9);label(B,'B',12,5);label(C,'C',11,0);
      if(id==='gsratio'){
        const D=mix(S,A),E=mix(S,B,2/3),F=mix(S,C,.75);face([D,E,F]);mark(D,'D',-12,-4);mark(E,'E',6,16);mark(F,'F',-12,1);
        return done('三条棱分别缩短，体积比例等于三个比例之积');
      }
      if(id==='gsnormal'){arrow(T,[T[0]+81,T[1]-62],gold);label([T[0]+81,T[1]-62],'n',12,-1,gold);return done('法向量同时垂直于平面内的 AB 和 AC')}
      if(id==='gsdis'){seg(S,T,gold,2.6);mark(T,'垂足',24,2,gold);return done('斜面是等边三角形，垂足恰为它的重心')}
      if(id==='gsinner'){let I=mix(S,T,(3-s)/2);[S,A,B,C].forEach(p=>seg(I,p,teal,1.55));mark(I,'球心',22,-7,gold);return done('球心与四个顶点相连，得到四个同高的棱锥')}
      label(mix(S,A),'2',-15,-3);label(mix(S,B),'3',0,17);label(mix(S,C),'6',-12,4);return done('把直角三角形 OAB 作底，OC 就是高');
    }
    case 'gspointline':{
      set(48,126,144);const A=[root(2),0],P=[root(2),root(6)];
      seg([-1.5,0],[3,0]);aux(O,P);seg(A,P,teal,2.6);corner(A,O,P);mark(O,'O',0,18);mark(A,'A',0,18);mark(P,'P',14,6);label(mix(A,P),'√6',20,4,teal);
      return done('只看 O、A、P 所在平面，A 就是垂足');
    }
    case 'gssurface':case 'gsfrustum':{
      const tank=id==='gsfrustum';
      const rim=(r,y)=>[[177-r*1.37,y+r*.24],[177+r*.63,y+r*.24],[177+1.37*r,y-.24*r],[177-.63*r,y-.24*r]];
      if(tank){
        let B=rim(43,139),M=rim(64.5,89),U=rim(86,39);
        face(B,gray,pale);face(M,teal,mint);face(U,blue,pale);B.forEach((p,i)=>seg(p,U[i],i===0?gold:blue,i===0?2.6:1.8));aux([177,39],[177,139]);label([177,37],'8 m',0,4);label([177,88],'6 m',0,4,teal);label([177,139],'4 m',0,4);label([65,97],'2√11 m',-21,7,gold);
        return done('水深到半高时，水面边长为两底边长的平均值');
      }
      let B=rim(85,132),P=[177,18],H=[177,132],D=mix(B[0],B[1]);
      face(B,blue,pale);B.forEach((p,i)=>seg(P,p,i===3?gray:blue,1.8,i===3));face([P,D,H]);seg(P,D,gold,2.4);label(mix(P,D),'5',-14,0,gold);label(mix(P,H),'4',13,0,teal);label(mix(H,D),'3',4,16,teal);
      return done('绿色截面中，半边长、竖直高和斜高构成直角三角形');
    }
    case 'gscone':case 'gscylinder':case 'gsball':{
      if(id==='gsball'){
        let C=[177,89],H=[177,33],P=[219,33];oval(C,70,70,blue,pale);oval(H,42,9,teal,mint);stroke([C,H,P],teal);seg(C,P,gold);corner(H,C,P,7);label(mix(C,H),'4',-12,4);label(mix(H,P),'3',0,-7);label(mix(C,P),'5',13,7,gold);mark(C,'球心',0,19);
        return done('截面半径、球心距与球半径构成直角三角形');
      }
      if(id==='gscone'){
        let T=[177,19],B=[177,149],P=[223,149];oval(B,46,12,blue,pale);stroke([[131,149],T,P]);stroke([T,B,P],teal);corner(B,T,P);label(mix(T,P),'6',14,4);label(mix(B,P),'2',0,12,teal);label(mix(B,T),'4√2',-20,3,teal);
        return done('展开扇形的半径是母线，弧长等于底面周长');
      }
      let A=[119,32],B=[235,32],C=[235,148],D=[119,148];
      oval([177,148],58,13,blue,pale);face([A,B,C,D]);oval([177,32],58,13,blue);seg(A,C,gold,2.4);label([177,90],'6',13,-4,gold);label([119,90],'高',-18,3);label([177,32],'直径',0,5,teal);
      return done('轴截面是正方形，底面直径等于圆柱的高');
    }
    case 'gspath':{
      let A=[94,22],B=[254,22],C=[254,150],D=[94,150],M=[158,22],N=[158,150];
      face([A,M,N,D],blue,pale);face([M,B,C,N]);aux(M,N);seg(A,C,gold,2.7);label(mix(A,M),'2',0,-7);label(mix(M,B),'3',0,-7);label(mix(B,C),'4',14,4);label(mix(A,C),'√41',16,-8,gold);
      return done('把宽为 2 和 3 的两面摊平，沿对角线直走');
    }
  }
  switch(id){
    case 'glform':{
      set(23,207,150);axes(-5,4,-.55,5.8);seg([-2,-.4],[-2,5.8],teal,2.4);mark([-2,1],'A(−2, 1)',-36,5);mark([-2,5],'B(−2, 5)',-36,5);corner([-2,0],[0,0],[-2,1]);
      return done('两点的横坐标相同，直线平行于纵轴');
    }
    case 'glparallel':case 'glfamily':case 'glperp':{
      const par=id==='glparallel',fam=id==='glfamily';
      set(20,177,99);axes(-6,6,-3.1,3.85);
      if(par){seg([-5,-3],[1.7,3.7],teal);seg([-1,-3],[5.7,3.7]);mark([0,2],'2',-10,-4);mark([0,-2],'−2',15,4,blue);return done('当 m=−2 时，两条直线斜率相等、截距不同')}
      if(fam){seg([-3,-3],[3.7,3.7]);seg([1,-3],[1,3.7],teal);seg([-5,1],[5,1],gold);mark([1,1],'(1, 1)',31,-10);return done('分别取 m=0、1、−1，三线都过同一交点')}
      seg([-6,-8/3],[3.5,11/3]);seg([0,3.5],[4.2,-2.8],teal);mark([1,2],'P(1, 2)',-30,-8);corner([1,2],[3,10/3],[3,-1]);return done('两条直线的斜率分别是 2/3 和 −3/2');
    }
    case 'gldist':case 'gltwodist':{
      if(id==='gldist'){
        set(18,162,54);axes(-6.5,6.5,-5.7,2.3);
        let P=[1,-2],A=[-.2,-3.6],B=[2.2,-.4];seg([-6,.75],[2.2,-5.4]);seg([-1,2],[6,-3.25],teal);seg(A,B,gold);mark(P,'P',-16,5,gold);corner(A,P,[-6,.75]);corner(B,P,[6,-3.25]);label([-4,-.75],'m=15',-20,19,blue);label([4,-1.75],'m=−5',23,-8,teal);
        return done('两条平行线分居 P 的两侧，垂直距离都为 2');
      }
      set(21,177,64);let A=[-.12,.16],B=[1.08,-1.44];seg([-5,-3.5],[3,2.5]);seg([-3,-4.5],[5,1.5],teal);seg(A,B,gold);corner(A,B,[3,2.5]);corner(B,A,[-3,-4.5]);label(mix(A,B),'2',-15,6,gold);return done('沿共同法线量距离，先把两式的同类项系数化齐');
    }
    case 'glreflect':case 'glshort':{
      let refl=id==='glreflect';set(refl?27:20,refl?152:119,refl?89:104);axes(-2.5,6.2,-2.45,refl?2.6:4.4);
      if(refl){
        let P=[3,2],Q=[-1,-2],M=[1,0];seg([-1.5,2.5],[3.5,-2.5]);seg(P,Q,teal);mark(P,'P',12,1);mark(Q,'P′',-14,5);mark(M,'M',17,3,gold);corner(M,P,[-1,2]);return done('对称轴垂直平分 PP′，中点 M 在轴上');
      }
      let A=[0,2],B=[6,4],P=[2,0],D=[0,-2];stroke([A,P,B],teal);aux(A,D);aux(D,P,gold);mark(A,'A',-13,1);mark(D,'A′',-16,7,gold);mark(B,'B',13,6);mark(P,'P',10,18);
      return done('把 A 对称到 A′，折线路程化成 A′B 的长度');
    }
    case 'gcform':case 'gcthree':{
      const tri=id==='gcthree';set(tri?13:20,tri?138:137,tri?141:29);let C=tri?[3,4]:[2,-3],r=tri?5:3;
      axes(tri?-4:-3,tri?10:7,tri?-1.6:-6.6,tri?9.6:.65);oval(C,r);
      if(tri){let A=[6,0],B=[0,8];stroke([B,O,A,B],teal);corner(O,A,B);mark(O,'A',-12,13);mark(A,'B',9,17);mark(B,'C',-14,-6);mark(C,'圆心',21,-3,gold);return done('直角三角形的斜边是外接圆的直径')}
      seg(C,[5,-3],teal);mark(C,'(2, −3)',2,20);label([3.5,-3],'3',0,-7,teal);return done('配方读出圆心，半径等于右边常数的平方根');
    }
    case 'gcpos':{
      set(21);oval(O,root(8));seg([-3.45,-3.45],[3.45,3.45],teal);seg([-5.4,-1.4],[-.6,3.4],gold);seg([.6,-3.4],[5.4,1.4],gold);
      mark([-2,2],'b=4',-29,-4,gold);mark([2,-2],'b=−4',33,8,gold);mark(O,'O',14,4);return done('蓝圆的两条橙色切线给出临界位置，端点不能取');
    }
    case 'gcchord':case 'gctangent':{
      set(13);oval(O,5);const tan=id==='gctangent',H=tan?[3,4]:[1.8,2.4],A=mix(H,[H[0]+.8,H[1]-.6],tan?6:4),B=mix(H,[H[0]-.8,H[1]+.6],tan?2.6:4);
      if(!tan){face([O,H,A]);seg(O,B,gray,1.6);mark(A,'A',11,14);mark(B,'B',-14,0)}
      seg(A,B,gold,2.6);seg(O,H,teal);corner(H,A,O);mark(O,'O',-11,9);mark(H,tan?'P(3, 4)':'H',tan?37:14,tan?-4:-5);
      return done(tan?'切线垂直于过切点 P 的半径 OP':'圆心到弦的垂足 H 把弦平分为两段');
    }
    case 'gcout':case 'gcslope':{
      const out=id==='gcout';set(out?17:62,out?161:146,out?97:89);oval(O,out?3:1);
      let P=out?[3,4]:[2,0],A=out?[3,0]:[.5,s/2],B=out?[-.84,2.88]:[.5,-s/2];
      [A,B].forEach(t=>{seg(t,O,teal);seg(P,mix(P,t,out?1.2:1.15),gold);corner(t,O,P,7);mark(t)});
      aux(P,O);mark(O,'O',-13,5,blue);mark(P,out?'P(3, 4)':'Q(2, 0)',34,4,gold);
      return done(out?'过 P 的两条切线中，有一条竖直线':'两条切线给出 QP 的斜率范围，边界可以取到');
    }
    case 'gctwo':{
      set(15,159,88);oval(O,4);oval([3,0],1,1,teal);oval([5,0],1,1,gold);aux(O,[6.3,0]);mark(O,'O',0,18,blue);mark([3,0],'3',-4,35);mark([5,0],'5',7,35,gold);mark([4,0],'切点',0,-23,blue);
      return done('图示圆心在右侧，向左对称还可得另两种位置');
    }
    case 'gccommon':{
      set(13,138,88);oval(O,5);oval([6,0],5,5,teal);aux(O,[6,0]);seg([3,4],[3,-4],gold,2.6);corner([3,0],O,[3,4]);
      mark(O,'O₁',-12,15,blue);mark([6,0],'O₂',14,15);mark([3,4],'A',0,-12,gold);mark([3,-4],'B',0,19,gold);return done('两圆半径相同，公共弦垂直平分圆心连线');
    }
    case 'gcextreme':{
      set(16,161,120);let C=[1,2],Q=[2,2];oval(C,4);seg([-3,2],Q,gold,2.6);seg(Q,[5,2],teal,2.6);mark(C,'C',-6,19,blue);mark(Q,'Q',2,-11);mark([-3,2],'最远',-24,5,gold);mark([5,2],'最近',24,5);return done('连接圆心 C 和 Q，直线与圆的两个交点给出最值');
    }
    case 'gctwoTan':{
      set(26,112,87);oval(O,2);oval([5,0],2);aux(O,[5,0]);[-1,1].forEach(d=>{seg([-1.5,2*d],[6.5,2*d],teal);seg([.5,8*d/3],[4.5,-8*d/3],gold)});
      mark(O,'O₁',-12,17,blue);mark([5,0],'O₂',12,17,blue);mark([2.5,0],'M',0,24,gold);return done('两条外公切线平行，两条内公切线经过中点 M');
    }
  }
  // Conic sections. Focus positions and intersection points are computed from each example.
  switch(id){
    case 'geform':{
      set(13);axes(-7,7,-5.7,5.7);oval(O,4,5);mark([0,3],'(0, 3)',28,4);mark([0,-3],'(0, −3)',32,4);mark([4,0],'4',10,15,blue);mark([0,5],'5',-13,1,blue);return done('焦点在纵轴上，所以长轴竖直');
    }
    case 'geparameter':{
      set(29);axes(-5,5,-2.5,2.5);oval(O,4,2);let P=[2,s];aux(P,[2,0]);mark(P,'(2, √3)',30,-7);mark([4,0],'(4, 0)',2,18);return done('横轴上的顶点直接给出一个半轴长');
    }
    case 'gefocus':case 'gee':case 'getri':case 'gkexist':{
      set(id==='getri'?18.5:21);let A=[-4,0],B=[4,0],P=id==='getri'?[root(175)/4,2.25]:[0,3];
      if(id==='getri')oval(O,4,4,gray,'none',true);
      face([A,B,P],teal,mint);oval(O,5,3);
      if(id==='gkexist'){oval([0,4/3],4/3,4/3,gold,peach);seg([0,4/3],O,gold);mark([0,4/3]);label([0,2/3],'r',10,4,gold)}
      if(id==='getri'){corner(P,A,B);aux(P,[P[0],0])}
      if(id==='gee'||id==='gefocus'){aux(O,P);label(mix(A,P),'5',-12,-2,teal);label(mix(B,P),'5',12,-2,teal);label(mix(O,P),'3',-11,4);label(mix(O,B),'4',0,17)}
      mark(A,'F₁',-6,19);mark(B,'F₂',6,19);mark(P,'P',id==='getri'?15:0,-9);
      return done(({gefocus:'两条焦半径相等时，定和下的乘积最大',gee:'短轴顶点和任一焦点到原点的连线给出直角边',getri:'直角顶点 P 同时在椭圆和以两焦点为直径端点的圆上',gkexist:'图中取 P(0, 3)，内切圆到三边的距离都为 r'})[id]);
    }
    case 'ghform':case 'ghfocus':case 'ghe':case 'ghdis':case 'ghasym':{
      const upright=id==='ghasym',ab=id==='ghform'||id==='ghfocus',a=ab||upright?3:4,b=ab||upright?4:3;
      set(upright?10:13);
      axes(-9,9,upright?-7:-5.4,upright?7:5.4);
      for(let d of [-1,1]){
        if(!(id==='ghform'&&d===-1)){
          if(upright)curve(x=>[x,d*3*root(1+x*x/16)],-8.8,8.8);
          else curve(y=>[d*a*root(1+y*y/(b*b)),y],-5.1,5.1);
        }
        if(!ab){let edge=upright?9:7.2;aux([-edge,-.75*edge*d],[edge,.75*edge*d],teal)}
      }
      if(upright){mark([0,3],'3',-14,-6);mark([0,-3],'−3',-15,15);label([6,4.5],'y=3x/4',33,12,teal);return done('正项在 y² 上，双曲线向上、下开口')}
      let A=[-5,0],B=[5,0];
      if(ab){let P=[4.2,root(15.36)];seg(A,P,teal);seg(P,B,gold);mark(P,'P',13,-1);label(mix(A,P),'10',-7,-7,teal);label(mix(B,P),'4',12,-1,gold)}
      if(id==='ghdis'){let H=[3.2,2.4];seg(B,H,gold,2.5);corner(H,B,O);mark(H,'H',-8,-9,gold);label(mix(B,H),'3',11,1,gold)}
      mark(A,'F₁',-10,18);mark(B,'F₂',12,18);
      if(id==='ghe'){stroke([O,[4,3],[4,0]],gold);mark([4,3],'(4, 3)',0,-12,gold)}
      return done(({ghform:'左焦距减右焦距为正，轨迹只取右支',ghfocus:'P 在右支，左焦距比右焦距多 6',ghdis:'从右焦点向渐近线作垂线，垂足为 H',ghe:'渐近线上的点 (4, 3) 给出半轴比'})[id]);
    }
    case 'gpform':{
      set(20,155,72);axes(-6,7,-4.2,2.6);curve(x=>[x,-x*x/8],-5.7,5.7);aux([-6,2],[7,2],gold);stroke([[0,-2],[4,-2],[4,2]],teal);
      mark([0,-2],'F',-13,4);mark([4,-2],'(4, −2)',36,5);label([-4,2],'准线 y=2',0,-8,gold);return done('从已知点到焦点、准线的两段距离均为 4');
    }
    case 'gpfocus':case 'gklocus':{
      set(10.7,156,88);axes(-8,10,-6.5,6.5);curve(y=>[y*y/8,y],-6.7,6.7);
      let F=[2,0],P=[4,4*root(2)],H=[-2,P[1]];aux([-2,-6.5],[-2,6.5],gold);stroke([H,P,F],teal);corner(H,P,[-2,0]);mark(F,'F',11,17);mark(P,'P',14,1);label([-2,0],'x=−2',-31,-11,gold);
      if(id==='gpfocus'){let Q=[4,-P[1]];seg(Q,F,teal);mark(Q,'P′',13,5);label(mix(P,H),'6',13,-8,teal)}
      return done(id==='gpfocus'?'到焦点等距的两个解关于横轴对称':'曲线上任一点到 F 和准线的距离相同');
    }
    case 'gpmin':{
      set(23,142,94);axes(-3,5,-2.9,3.4);curve(y=>[y*y/4,y],-2.8,3.4);
      aux([-1,-2.8],[-1,3.3],gold);let P=[1,2],H=[-1,2],A=[3,2],F=[1,0];seg(H,A,teal,2.8);seg(F,P,gold);mark(P,'P',-12,-6);mark(H,'H',-11,-6);mark(A,'A',12,4);mark(F,'F',14,16);label([-1,-1.3],'x=−1',-26,4,gold);
      return done('用 PH 替换 PF，H、P、A 共线时路径最短');
    }
    case 'gpchord':case 'gkarea':case 'gkvalue':case 'gptan':{
      set(20,130,111);let A=[4,4],B=[.25,-1],F=[1,0];
      axes(-2.5,7,-2.35,4.7);
      if(id==='gkarea')face([O,A,B]);
      curve(y=>[y*y/4,y],-2.35,4.7);
      if(id==='gptan'){seg([-2,1],[5.5,4.75],gold);mark(A,'P(4, 4)',33,8,gold);return done('切点 P 在上半支，切线斜率为 1/2')}
      seg(A,B,gold,2.6);mark(A,'A(4, 4)',36,6,gold);mark(B,'B',-12,12,gold);mark(F,'F',12,17);
      if(id==='gkarea'){mark(O,'O',-16,-6,blue);seg(O,F,teal,2.5)}
      if(id==='gkvalue'){aux([-1,-2.3],[-1,4.5],teal);aux([-1,4],A);aux([-1,-1],B);label([-1,2],'准线',-24,3,teal)}
      return done(id==='gkarea'?'用 OF 分割三角形，底相同，两段高分别取绝对值':id==='gkvalue'?'把弦上两段焦半径分别换成到准线的水平距离':'直线 AF 穿过横轴，再交抛物线下半支于 B');
    }
    case 'gkfixed':case 'gkright':{
      set(16,138,88);axes(-3,7,-4.7,4.7);curve(y=>[y*y/4,y],-4.5,4.5);
      if(id==='gkfixed'){
        seg([4,4],[1,-2],teal);seg([4,-4],[1,2],gold);mark([2,0],'(2, 0)',32,5);mark([4,4],'(4, 4)',29,3);mark([4,-4],'(4, −4)',33,5,gold);
        return done('两条不同方向的弦都经过横轴上的 (2, 0)');
      }
      stroke([[4,4],O,[4,-4],[4,4]],teal,2.3);corner(O,[4,4],[4,-4]);mark(O,'O',-14,15);mark([4,4],'A',14,5);mark([4,-4],'B',14,4);return done('两端点关于横轴对称时，两条直角边等长');
    }
    case 'gkcount':{
      set(29);axes(-4,4,-2.42,2.45);[-1,1].forEach(d=>curve(y=>[d*root(1+y*y),y],-2.35,2.35));
      seg([-3.4,-2.4],[1.4,2.4],teal);seg([-.98,1+.98*root(2)],[2.4,1-2.4*root(2)],gold);
      mark([-1,0],'交点',-21,-9);mark([root(2),-1],'切点',27,2,gold);
      return done('绿色直线取 k=1，橙色直线取 k=−√2');
    }
    case 'gkmidpath':{
      set(38,135,88);let P=[0,1],A=[4,0],M=[2,.5];axes(-2.7,4.8,-1.65,1.8);oval(O,2,1);oval([2,0],1,.5,teal);seg(P,A,gold);mark(P,'P',-14,-7,blue);mark(A,'A',0,19,gold);mark(M,'M',1,-11);return done('固定 A，蓝色椭圆上的 P 对应绿色椭圆上的中点 M');
    }
    case 'gklength':case 'gkmid':case 'gktangent':case 'gkmax':case 'gkrange':case 'gkangle':{
      set(54);axes(-2.65,2.65,-1.29,1.3);oval(O,2,1);
      let A=[0,1],B=[2,0];
      if(id==='gktangent'){
        [-1,1].forEach(d=>{let P=[-d*4/root(5),d/root(5)];seg([P[0]-.8,P[1]-.8],[P[0]+.8,P[1]+.8],gold);mark(P)});
        return done('两条切线互相平行，两个切点关于原点对称');
      }
      if(id==='gkangle'){
        let P=[0,1],L=[-2,0];face([L,B,P]);arc(P,.35,pi+Math.atan(.5),2*pi-Math.atan(.5));mark(L,'A',-12,17);mark(B,'B',13,17);mark(P,'P',-15,-6);
        return done('图示取 P(0, 1)，两条射线的内角是钝角');
      }
      if(id==='gkrange'){
        const F=[s,0],M=[s/2,-s/4];seg([-1,(-1-s)/2],[2,(2-s)/2],gray,1.4,true);
        // y = (x−√3)/2. The two x roots are (√3 ± √5)/2.
        const U=[(s-root(5))/2,(-s-root(5))/4],V=[(s+root(5))/2,(-s+root(5))/4];
        seg(U,V,teal,2.4);seg([s,-.5],[s,.5],gray,1.5,true);seg(O,F,gold,2.7);mark(M,'M',3,17);mark(F,'F',1,17,gold);mark(O,'O',-12,-7,blue);return done('中点 M 的横坐标介于原点与右焦点之间');
      }
      if(id==='gkmax'){
        let X=[-root(2),1/root(2)],Y=[root(2),1/root(2)];face([O,X,Y]);aux(O,[0,X[1]],gold);mark(O,'O',-12,15);mark(X,'A',-14,-3);mark(Y,'B',14,-3);return done('图示取 t=√2/2，水平弦为底，竖直虚线为高');
      }
      if(id==='gklength')B=[-1.6,-.6];
      seg(A,B,teal,2.5);mark(A,'A',-12,-5);mark(B,'B',id==='gklength'?-13:12,16);
      if(id==='gkmid'){mark(mix(A,B),'M',3,-11,gold);return done('弦的两个端点关于 M 对称')}
      aux(A,[0,B[1]]);aux(B,[0,B[1]]);return done('横、纵坐标差的绝对值相等，弦长是横差的 √2 倍');
    }
    case 'gkfar':{
      set(22,177,133);let C=[0,4],P=[1.5*s,-.5],Q=mix(C,P,-1/(3*s));oval(O,3,1);oval(C,1,1,teal);
      seg(P,Q,gold,2.4);seg([0,1],[0,3],teal,2.8);mark(P,'P',15,9,gold);mark(Q,'Q',-16,-2,gold);mark(C,'C',-13,6);label([0,2],'最短',-25,4,teal);label(mix(P,C),'最长',26,4,gold);return done('最远时，线段 PQ 穿过圆心 C');
    }
    case 'gsSlideVol':{
      const A=[218,112],B=[62,147],C=[265,147],D=[218,25],E=[62,60],F=[265,60],P=mix(E,F);
      face([D,E,F],blue,pale);face([P,B,C]);stroke([E,B,C,F],blue,1.65);aux(A,B);aux(A,C);aux(A,D);seg(D,P,gold,2.5);
      label(A,'A',-13,-5);label(B,'B',-13,8);label(C,'C',12,7);label(D,'A₁',13,-4);label(E,'B₁',-14,1);label(F,'C₁',14,2);mark(P,'P',-2,19,gold);
      return done('P 沿上棱移动时，绿色三角形的底和高都不变');
    }
    case 'gsAngleVol':{
      set(9.3,169,151);
      const D=[0,0],B=[-4,0],A=[0,8*s],E=[0,4*s];
      face([B,D,A],blue,pale);face([B,D,E]);corner(D,A,B,7);arc(B,1.2,0,pi/3);mark(E,'E',13,2);label(A,'A',1,-8);label(B,'B',-13,5);label(D,'D',11,9);label(E,'60°',-20,50,gold);label(mix(B,D),'4',0,16);label(mix(A,E),'AE = ED',36,5,blue);
      return done('沿 BC 看截面，二面角是 ∠EBD，锥高是 AD');
    }
    case 'gsBallVol':{
      set(22,175,87);let P=[0,3],Q=[0,-3],H=[0,-1],A=[root(8),-1];
      oval(O,3,3,blue,pale);face([P,H,A]);seg(A,Q,blue);seg(P,Q,gray,1.5);seg(P,A,gold,2.4);corner(A,P,Q);corner(H,A,P,7);
      mark(P,'P',-12,-3);mark(Q,'Q',-12,11);mark(A,'A',15,3);mark(H,'H',-13,12);label([0,1],'h',-12,4);label(mix(P,A),'l',13,-2,gold);label(mix(H,A),'r',3,16);
      return done('截面中 PQ 是球的直径，PH 是锥高，AH 是底面外接圆半径');
    }
    case 'gkSecProd':{
      let T=[1,0],k=root(2.85),u=(18-Math.sqrt(1296-432*k*k))/(2*(4*k*k-9)),v=(18+Math.sqrt(1296-432*k*k))/(2*(4*k*k-9));
      set(7.55,154,89);curve(y=>[2*root(1+y*y/9),y],-10.15,10.15);aux([-3,0],[16,0]);mark(T,'T',-12,4,gold);
      for(let sign of [-1,1]){let A=[1+u,sign*k*u],B=[1+v,sign*k*v];seg(T,B,teal);mark(A,sign===1?'A':'P',16,4);mark(B,sign===1?'B':'Q',15,3)}
      return done('两条割线都穿过右支，T 在每条弦的外侧');
    }
    case 'gkParProd':{
      set(6.5,177,130);let T=[0,-4],A=[-2,4],P=[1,1],Q=[4,16];
      axes(-6,8,-5,17);curve(t=>[t,t*t],-4.15,4.15);seg(T,[5,16],gold);seg(T,Q,teal,2.4);mark(T,'T',-12,2);mark(A,'切点 A',34,7,gold);mark(P,'P',-18,1);mark(Q,'Q',-13,2);
      return done('绿色割线有两个交点，橙色切线对应临界斜率');
    }
    case 'gkHypSlope':case 'gkHypAngle':{
      set(7.45,103,51);const A=[5,4],P=[3,0],Q=[41/3,-40/3];
      axes(-4,21,-14.3,5.2);face([P,A,Q]);curve(y=>[root(y*y+9),y],-14.5,5);seg(P,Q,gold,2.5);aux(A,[5,-8]);
      mark(P,'P',-12,15);mark(Q,'Q',17,4);mark(A,'A',11,0);label(mix(A,Q),'−2',17,-2);label(mix(P,A),'2',-13,3);
      return done(id==='gkHypSlope'?'图取两斜率为 2 和 −2，橙线是待求的弦':'过 A 作竖直线，它平分两条向下射线夹成的角');
    }
    case 'gkEllArea':{
      set(55);axes(-2.6,2.6,-1.35,1.27);const A=[1.6,.6],B=[0,-1],T=[1,0];
      face([A,B,O]);oval(O,2,1);seg(A,B,gold,2.4);aux([0,1],[1.6,-.6],teal);
      mark(A,'A',12,-3);mark(B,'B',-12,16);mark(O,'O',-13,-6);mark(T,'T',14,5,gold);
      return done('两条候选弦关于横轴对称，OT 把绿色三角形分成两块');
    }
    case 'gkAreaRatio':{
      set(22);const A=[1.75,-9*root(39)/20],B=[4.75,3*root(39)/20],F=[4,0];
      face([O,A,F],teal,mint);face([O,B,F],gold,peach);oval(O,5,3);seg(A,B,blue,2.4);mark(O,'O',-14,3);mark(F,'F',16,14,gold);mark(A,'A',2,18);mark(B,'B',14,-2);label([2,-1.3],'3',0,2,teal);label([2.7,.3],'1',1,2,gold);
      return done('两块三角形从 O 向 AB 作同一条高，面积比等于底边比');
    }
    case 'gkRect':{
      set(42,164,138);
      const A=[1.5,2.25],B=[.5,.25],C=[-1,1],D=[0,3];
      face([A,B,C,D]);curve(x=>[x,x*x],-1.71,1.71);aux(A,[A[0],0]);aux(C,[C[0],0]);seg([-1,0],[1.5,0],gold,2.7);corner(B,A,C);
      mark(A,'A',14,1);mark(B,'B',12,7);mark(C,'C',-13,5);mark(D,'D',14,4);label([.25,0],'横坐标差',0,20,gold);
      return done('连续三点在抛物线上，用两条邻边的水平投影估计周长');
    }
    default:return '';
  }
};
window.trigFigure=function(id){
 if(!id.startsWith('t'))return '';
 const pi=Math.PI,ink='#4257bd',jade='#08796a',hot='#b44920',light='#a7b5d0',label='#344765';
 const l=(a,b,c,d,col=light,dash='')=>'<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+col+'" stroke-width="1.4" stroke-dasharray="'+dash+'"/>';
 const txt=(x,y,t,c=label,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'" font-size="12">'+t+'</text>';
 const dot=(x,y,c=hot)=>'<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="'+c+'" stroke="white" stroke-width="1.1"/>';
 const fig=(b,alt,h=166)=>'<svg class="figure trig" viewBox="0 0 340 '+h+'" role="img" aria-label="'+alt+'"><title>'+alt+'</title>'+b+'</svg>';
 const poly=(pts,c=ink)=>'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="'+c+'" stroke-width="2.3" stroke-linejoin="round" fill="none"/>';
 const F={
  tamplitude:[x=>2*Math.sin(2*x),x=>2*Math.SQRT2*Math.sin(x),'2sin 2x','2√2 sin x',[0,pi/4,pi,7*pi/4],0,2*Math.SQRT2],
  tintomega:[x=>-4*Math.cos(x),x=>-4*Math.cos(2*x),'｜n｜＝1','｜n｜＝2',[2*pi/3],0,4],
  tquadsolve:[x=>Math.cos(2*x),x=>Math.sin(x),'cos 2x','sin x',[pi/6,5*pi/6,1.5*pi]],
  tcross:[x=>Math.sin(3*x),x=>Math.sin(x),'sin 3x','sin x',[0,pi/4,3*pi/4,pi,5*pi/4,7*pi/4]],
  tineq:[Math.sin,()=>.5,'sin x','1/2',[pi/6,5*pi/6]],
  tperiod:[x=>Math.abs(Math.sin(3*x)),()=>0,'｜sin 3x｜','0',Array.from({length:7},(_,i)=>i*pi/3)],
  tzero:[x=>-Math.cos(3*x),()=>0,'sin(3x−π/2)','0',Array.from({length:6},(_,i)=>pi/6+pi*i/3)],
  tgraph:[x=>3+2*Math.sin(2*x),()=>3,'3+2sin 2x','中线',[pi/4,3*pi/4,5*pi/4,7*pi/4],3,2],
  tmono:[x=>Math.sin(2*x-pi/3),()=>0,'sin(2x−π/3)','0',[5*pi/12,11*pi/12,17*pi/12,23*pi/12]],
  tphaseopt:[x=>2*Math.cos(x)-Math.cos(2*x),()=>1.5,'t＝0','上界 1.5',[pi/3,5*pi/3],0,3],
  teven:[x=>-2*Math.cos(3*x),()=>0,'−2cos 3x','0',[0,pi/3],0,2]
 };
 if(F[id]){
  const [f,g,a,b,marks,mid=0,mag=1]=F[id],X=x=>22+x*296/(2*pi),Y=y=>90-48*(y-mid)/mag;
  let s=l(22,31,22,143)+l(16,90,326,90)+l(22,16,38,16,ink)+txt(44,20,a,ink,'start')+l(206,16,222,16,jade)+txt(228,20,b,jade,'start');
  for(let i=0;i<=4;i++)s+=l(X(i*pi/2),34,X(i*pi/2),141,'#cad4ed','3 4')+txt(X(i*pi/2),157,['0','π/2','π','3π/2','2π'][i]);
  for(let [fn,c] of [[g,jade],[f,ink]])s+=poly(Array.from({length:301},(_,i)=>{let x=2*pi*i/300;return [X(x).toFixed(2),Y(fn(x)).toFixed(2)]}),c);
  return fig(s+marks.map(x=>dot(X(x),Y(f(x)))).join(''),a+' 与 '+b+' 在一个整周内的图像');
 }
 if(['tunit','tterm','tquad','tindu','tconvert'].includes(id)){
  let theta={tunit:7*pi/6,tterm:Math.atan2(4,-3),tquad:Math.atan2(3,-4),tindu:-pi/3,tconvert:5*pi/4}[id];
  const X=t=>142+62*Math.cos(t),Y=t=>85-62*Math.sin(t);
  let s=l(57,85,226,85)+l(142,8,142,159)+'<circle cx="142" cy="85" r="62" fill="none" stroke="'+ink+'" stroke-width="1.8"/>'+txt(235,89,'x')+txt(154,13,'y');
  for(let t of (id==='tunit'?[theta,5*pi/3]:[theta]))s+=l(142,85,X(t),Y(t),jade)+l(X(t),Y(t),X(t),85,hot,'3 3')+dot(X(t),Y(t));
  s+=txt(143,101,'O')+txt(266,54,{tunit:'7π/6 与 5π/3',tterm:'(−3，4)',tquad:'sin α＝3/5',tindu:'5π/3',tconvert:'225°'}[id],jade);
  return fig(s,'终边与坐标投影');
 }
 const tri={tcosnext:[29,141,291,141,165.24,-26.68],tcos:[44,139,284,139,116,14],tsine:[40,142,290,142,198.49,50.49],tarea:[48,143,292,143,170,21],theight:[30,142,310,142,240,20.76],tcev:[74,146,266,146,170,18],tmaxarea:[74,146,266,146,170,18],tmeasure:[42,143,216,143,303,-7.69]};
 if(tri[id]){
  let [ax,ay,bx,by,cx,cy]=tri[id];if(id==="tcosnext"){ax=72;bx=262;cx=170.8;cy=19.4}if(id==='tmeasure'){ax=50;bx=188;cx=257;cy=23.49}
  let p=poly([[ax,ay],[bx,by],[cx,cy],[ax,ay]])+txt(ax-3,ay+16,'A')+txt(bx+4,by+16,'B')+txt(cx+7,cy-3,'C');
  if(['tarea','theight','tmeasure','tcos','tcosnext'].includes(id))p+=l(cx,cy,cx,ay,jade,'4 2')+l(ax,ay,cx,ay,jade,'4 2')+txt(cx,ay+16,'H',jade);
  if(['tcev','tmaxarea'].includes(id))p=poly([[ax,ay],[bx,by],[cx,cy],[ax,ay]])+txt(65,152,'B')+txt(275,152,'C')+txt(170,14,'A')+l(170,18,170,146,jade,'4 2')+txt(170,161,'M',jade)+(id==='tcev'?l(170,18,138,146,hot)+txt(138,161,'D',hot):'');
  return fig(p,'例题边角与辅助线示意');
 }
 return '';
};
window.exampleFigure=id=>window.algebraFigure(id)||window.geoFigure(id)||window.trigFigure(id)||(window.statsFigure?.(id)??'');
window.statsFigure=function(id){
 const ink='#3e55bd',teal='#08796a',orange='#bc541a',gray='#516687';
 const text=(x,y,t,c=gray,size=12)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle">${t}</text>`;
 const line=(x,y,a,b,c=gray,w=1,d='')=>`<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
 const fig=(s,t,h=170)=>`<svg class="figure stats" viewBox="0 0 340 ${h}" role="img" aria-label="${t}"><title>${t}</title>${s}</svg>`;
 const rect=(x,y,w,h,c,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="3"/>`;
 const dot=(x,y,c=ink)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/>`;
 if(['tstopdist','dstoplaw','dtotal','dbayes'].includes(id)){
   let [top,a,b,c,d,u,v,title]={
    tstopdist:['开始','中 · 停止','失','中 · 停止','失 · 再投','1/2','1/2','第二投仍未中，就一定投满三次'],
    dstoplaw:['开始','未过 · 0 分','过关','未过 · 4 分','过关 · 14 分','1/4','1/2','第二关的得分要加上第一关的 4 分'],
    dtotal:['选箱','甲箱','乙箱','抽到白球','抽到白球','1/3','2/3','两条互斥路径的概率相加'],
    dbayes:['来源','甲线','乙线','次品','次品','60%','40%','两条线对总次品概率的贡献相同']
   }[id],parallel=['dtotal','dbayes'].includes(id);
   let s=text(26,75,top,ink)+line(46,71,128,32,ink,1.7)+line(46,71,128,110,teal,1.7)+text(81,38,u)+text(81,115,parallel?v:id==='tstopdist'?'1/2':'3/4')+text(158,36,a,ink)+text(158,114,b,teal);
   s+=line(189,parallel?32:110,259,parallel?32:70,ink,1.7)+line(189,110,259,parallel?110:136,teal,1.7)+text(224,parallel?22:78,parallel?(id==='dtotal'?'3/4':'2%'):v)+text(224,parallel?99:139,parallel?(id==='dtotal'?'1/4':'3%'):v)+text(299,parallel?36:74,c,ink)+text(299,parallel?114:140,d,teal);
   return fig(s+text(170,165,title,gray),title,177)
 }
 if(['dnormal','dz'].includes(id)){
  const Z=i=>-3.6+i*.03,X=z=>170+42*z,Y=z=>121-94*Math.exp(-.5*z*z);
  let curve=Array.from({length:241},(_,i)=>[X(Z(i)),Y(Z(i))].join(',')).join(' ');
  const lo=id==='dz'?1.5:-2,hi=id==='dz'?3.6:2;
  let fill=Array.from({length:151},(_,i)=>{let z=lo+i/150*(hi-lo);return X(z)+','+Y(z)}).join(' ');
  let s=`<polygon fill="#cdd8ff" points="${X(lo)},121 ${fill} ${X(hi)},121"/><polyline fill="none" stroke="${ink}" stroke-width="2" points="${curve}"/>`+line(13,121,327,121);
  for(let z of id==='dz'?[0,1.5]:[-2,0,2])s+=line(X(z),121,X(z),Y(z),teal,1.3,'4 2')+text(X(z),140,id==='dz'?75+8*z:70+5*z);
  return fig(s+text(170,161,id==='dz'?'右尾面积对应超过 87 分的概率':'两侧尾部面积相等，取中间区域',teal),'正态分布与求解区域')
 }
 if(['dmidval','dquant'].includes(id)){
   const a=id==='dmidval'?[46,46,47,48,51,52,53,54]:[2,3,5,6,8,9,10,12],j=id==='dmidval'?3:5;
   let s='';a.forEach((v,i)=>{const x=14+40*i,hit=i===j||i===j+1;s+=text(x+16,22,i+1)+rect(x,33,32,36,hit?'#c7efe7':'#dee6fd')+text(x+16,56,v,hit?teal:ink,15)});
   s+=line(30+40*j,76,50+40*j,90,teal)+line(70+40*j,76,50+40*j,90,teal)+text(50+40*j,107,(a[j]+a[j+1])/2,teal,15);
   return fig(s,'从小到大排序后，标出需取平均的两个数',116)
 }
 if(['dhist','dhmean','dhquant'].includes(id)){
   const wide=id==='dhist',a=wide?[0,10,30,40]:[0,10,20,30],b=wide?[.02,.025,.03]:[.02,.05,.03],X=x=>23+x*294/a[3];
   let s=line(20,126,325,126)+line(22,12,22,126);
   for(let i=0;i<3;i++){
    let h=b[i]*(wide?3150:2000),x=X(a[i]),w=X(a[i+1])-x;
    s+=rect(x+1,126-h,w-2,h,i===1?'#c5eae7':'#ccd7fe')+text(x+w/2,117-h,b[i],ink)+text(x,143,a[i]);
   }
   return fig(s+text(X(a[3]),143,a[3])+text(170,162,'柱高是频率除以组距，面积才是频率',teal),'频率分布直方图')
 }
 if(['dspread','dfit','dres','dgridavg','ddice','dmax'].includes(id)){
   let s='';
   if(id==='dspread'){
    s=line(170,9,170,132,'#9aa9ba',1,'4 3')+text(170,150,'均值 5');
    [[2,4,6,8],[3,4,6,7]].forEach((a,i)=>{let y=42+65*i,c=i?teal:ink;s+=text(22,y+3,i?'乙':'甲')+line(43,y,298,y);for(let v of a)s+=dot(170+(v-5)*38,y,c)+text(170+(v-5)*38,y-10,v,c)});
   }else if(id==='dfit'||id==='dres'){
    const fit=id==='dfit',X=x=>37+x*(fit?81:31),Y=y=>141-y*(fit?18:8);
    s=line(27,141,330,141)+line(37,146,37,10)+line(X(0),Y(fit?-1/3:4),X(fit?3.5:9),Y(fit?7-1/3:17.5),ink,2);
    if(!fit)s+=line(X(8),Y(14),X(8),Y(16),orange,2)+text(229,18,'预测 16')+text(236,43,'实测 14');
    for(let [x,y] of fit?[[1,2],[2,3],[3,6]]:[[8,14]])s+=dot(X(x),Y(y),orange)+text(X(x),157,x);
   }else if(id==='dgridavg'){
    s=line(32,80,304,80)+line(170,9,170,150);
    for(let x=-2;x<=2;x++)for(let y=-1;y<=1;y++)s+=x===2&&y===1?text(278,32,'×',orange,19):dot(170+54*x,80-54*y);
    s+=text(278,52,'移去 (2,1)',orange)
   }else{
    for(let x=1;x<7;x++)for(let y=1;y<7;y++){
     const ok=id==='ddice'?x+y===8:Math.max(x,y)===4;
     s+=rect(74+23*x,23*y,21,21,ok?'#5875d8':'#dce3fa');if(x===1)s+=text(84,23*y+15,y);if(y===1)s+=text(84+23*x,16,x)
    }
   }
   return fig(s,'例题数据示意')
 }
 return '';
};
