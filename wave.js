/* Local, exact phase steps of pi/6. Coordinates use pi as the horizontal unit. */
window.drawWave=el=>{
 'use strict';
 const presets=[
  ['原图',[1,1,0,0]],
  ['先移再缩',[1,2,2,0]],
  ['先缩再移',[1,2,4,0]]
 ];
 const fields=[
  ['振幅','A',0.5,2,0.5],
  ['角频率','\\omega',1,3,1],
  ['初相','\\varphi',-6,6,1],
  ['中线','b',-1,1,1]
 ];
 const tex=s=>katex.renderToString(s,{strict:'error',throwOnError:true,trust:false,output:'htmlAndMathml'});
 const gcd=(m,n)=>n?gcd(n,m%n):m;
 const pi=(a,b=1,plain=false)=>{
  if(!a)return '0';
  const g=gcd(Math.abs(a),b),p=Math.abs(a)/g,q=b/g;
  const top=(p===1?'':p)+(plain?'π':'\\pi');
  return (a<0?(plain?'−':'-'):'')+(q===1?top:plain?top+'/'+q:'\\frac{'+top+'}{'+q+'}')
 };
 const plus=x=>x===0?'':x>0?'+'+x:String(x);
 const one=x=>x===1?'':String(x);
 const $=s=>el.querySelector(s);
 el.innerHTML=`<section class="sw-wave" aria-label="可调正弦函数图像">
 <style>
 .sw-wave{--navy:#163e65;--blue:#1264bb;--green:#087862;--red:#ad422e;--mist:#f2f7fd;--edge:#d5e4f2;color:var(--navy);font:inherit;max-width:700px;margin:12px auto}
 .sw-wave *{box-sizing:border-box;min-width:0}
 .sw-wave .sw-tabs{display:grid;grid-template-columns:.73fr 1fr 1fr;gap:5px;padding:4px;background:#edf3fb;border-radius:13px}
 .sw-wave .sw-tabs button{appearance:none;text-align:center;font:inherit;font-size:15px;min-height:40px;border-radius:10px;line-height:1.4;padding:6px 3px;background:none;border:0;color:#405978;font-weight:600;cursor:pointer}
 .sw-wave .sw-tabs button[aria-pressed="true"]{background:white;box-shadow:0 1px 5px #173e6218;color:#135cb4}
 .sw-wave .sw-tabs button:hover{color:#0c4e99}
 .sw-wave :focus-visible{outline:2px solid #125fbc;outline-offset:1px}
 .sw-wave .sw-stage{margin:13px 0;padding:7px 5px 8px;border:1px solid var(--edge);background:linear-gradient(#fff,#f7faff);border-radius:16px}
 .sw-wave .sw-equation{text-align:center;display:flex;justify-content:center;align-items:center;min-height:45px;color:#133a63;font-size:clamp(16px,3vw,20px)}
 .sw-wave .katex{font-size:1.09em}
 .sw-wave .sw-plot svg{display:block;overflow:visible;margin:0 auto;width:100%;height:auto;max-width:550px}
 .sw-wave .sw-read{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5px;font-size:14px;margin:0 3px}
 .sw-wave .sw-read div{padding:5px 0;display:flex;align-items:center;justify-content:center;gap:4px;min-height:43px;background:#ebf2fb;border-radius:8px;line-height:1.25}
 .sw-wave .sw-read b{color:var(--blue);font-weight:600}
 .sw-wave .sw-fields{display:grid;gap:1px 22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,248px),1fr))}
 .sw-wave .sw-slider{display:grid;grid-template-columns:82px minmax(0,1fr) 47px;align-items:center;gap:7px;min-height:42px;font-size:15px}
 .sw-wave .sw-slider output{justify-self:end;color:var(--blue)}
 .sw-wave .sw-slider input[type=range]{display:block;accent-color:var(--blue);cursor:pointer;touch-action:pan-y;background:transparent;width:100%;border:0;padding:0;margin:0;height:35px;line-height:1;}
 .sw-wave .sw-keys{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:4px;padding:4px 0}
 .sw-wave .sw-keys>div{font-size:14px;color:var(--green);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1px 6px;line-height:1.3}
 .sw-wave .sw-keys>div+div{color:var(--red)}
 .sw-wave .sw-keys .katex{display:inline-flex;align-items:center;min-height:33px}
 .sw-wave .sw-keys strong{display:block;text-align:center;align-self:center;font-weight:600;font-size:13px}
 .sw-wave .sw-calc{padding:15px 16px;background:var(--mist);border-radius:12px;font-size:15px;line-height:1.8;margin-top:13px}
 .sw-wave .sw-calc>div+div{margin-top:9px}
 .sw-wave .sw-calc b{color:var(--green);font-weight:630}
 .sw-wave .sw-calc .sw-line{display:flex;gap:4px 9px;flex-wrap:wrap;align-items:center;padding:6px 0 0}
 .sw-wave .sw-note{font-size:14px;color:#526d8b;line-height:1.55;margin:9px 2px 0}

 .sw-wave .sw-line .katex{font-size:1.05em}
 @media(max-width:410px){.sw-wave .sw-tabs button,.sw-wave .sw-slider,.sw-wave .sw-calc{font-size:14px}.sw-wave .sw-calc{padding:12px}.sw-wave .sw-slider{grid-template-columns:75px minmax(0,1fr) 42px}.sw-wave .sw-keys{min-height:54px}.sw-wave .sw-keys>div{display:grid;justify-items:center}}
 </style>
 <div class="sw-tabs" role="group" aria-label="比较先后顺序">${presets.map(a=>`<button type="button">${a[0]}</button>`).join('')}</div>
 <div class="sw-note">试着互换顺序。左移 ${tex('\\pi/3')}，横坐标缩为原来的一半。</div>
 <div class="sw-stage">
  <div class="sw-equation"></div>
  <div class="sw-plot"></div>
  <div class="sw-keys"></div>
  <div class="sw-read" aria-live="polite" aria-atomic="true"></div>
 </div>
 <div class="sw-fields">${fields.map(([label,letter,low,high,step])=>`<label class="sw-slider"><span>${label} ${tex(letter)}</span><input aria-label="${label}" type="range" min="${low}" max="${high}" step="${step}"><output></output></label>`).join('')}</div>
 <div class="sw-note">拖动任一滑条，观察绿点、峰顶和周期。虚线是中线，浅色区域是一个周期。</div>
 <div class="sw-calc"></div>
 </section>`;
 const sliders=[...el.querySelectorAll('.sw-slider input')],tabs=[...el.querySelectorAll('.sw-tabs button')];
 const outputs=[...el.querySelectorAll('.sw-slider output')];
 function plot(A,w,m,b){
  const h=-m/(6*w),T=2/w,pk=h+T/4;
  const x=t=>+(101+73*t).toFixed(3),y=v=>+(92-19*v).toFixed(3);
  const blue='#1264bb',green='#087862',red='#b23d30',line='#91a9c4',navy='#405a76';
  const path=(d,c,k=1.3,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${k}" fill="none" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
  const dot=(t,v,c,empty)=>`<circle cx="${x(t)}" cy="${y(v)}" r="3.5" fill="${empty?'#fff':c}" stroke="${c}" stroke-width="1.9"/>`;
  const text=(u,v,value,c=navy)=>`<text x="${u}" y="${v}" text-anchor="middle" fill="${c}" font-size="14">${value}</text>`;
  const curve=(lo,hi,k,c)=>{
   const pts=[];
   for(let j=0;j<=288;j++){
    const t=lo+(hi-lo)*j/288;
    pts.push((j?'L':'M')+x(t)+','+y(A*Math.sin(Math.PI*(w*t+m/6))+b))
   }
   return path(pts.join(''),c,k)
  };
  let art=`<rect x="${x(h)}" width="${x(h+T)-x(h)}" y="26" height="133" rx="3" fill="#dfedff"/>`;
  for(let j=-3;j<=3;j++)art+=path('M28 '+y(j)+'H320','#d4e1ef',.85);
  for(let j=-1;j<=3;j++){
   art+=path('M'+x(j)+' 26V158','#cddded',1);
   art+=text(x(j),175,pi(j,1,true));
  }
  art+=path('M101 158V24m-3 4 3-4 3 4M28 92H324m-4-3 4 3-4 3',line);
  art+=text(333,96,'x')+text(12,40,'3')+text(12,154,'−3');
  art+=path('M28 '+y(b)+'H321',green,1.45,'4 4')+text(12,y(b)+5,b===-1?'−1':b,green);
  art+=curve(-1,3,1.9,'#84a9d5')+curve(h,h+T,2.8,blue);
  art+=path('M'+x(h)+' 20L'+x(h)+' 14H'+x(h+T)+'V20',blue,1.3);
  art+=text((x(h)+x(h+T))/2,11,'T',blue);
  art+=dot(h,b,green,false)+dot(h+T,b,green,true)+dot(pk,b+A,red,false);
  const info=`中线高度 ${b}，周期 ${pi(2,w,true)}。绿点横坐标 ${pi(-m,6*w,true)}，首个相邻峰值 ${b+A}。`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 182" role="img" aria-label="${info}" font-family="PingFang SC, Microsoft YaHei, sans-serif" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`
 }
 function redraw(){
  const vals=sliders.map(x=>Number(x.value)),[A,w,m,b]=vals;
  const index=presets.findIndex(([,a])=>a.every((v,i)=>vals[i]===v));
  tabs.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
  sliders.forEach((node,i)=>{
   const val=i===2?pi(m,6):String(vals[i]);
   outputs[i].innerHTML=tex(val);
   node.setAttribute('aria-valuetext',i===2?pi(m,6,true):val);
  });
  const u=one(w)+'x'+(m===0?'':(m>0?'+':'')+pi(m,6));
  const arg=m?'\\left('+u+'\\right)':u;
  const eq='y='+one(A)+'\\sin '+arg+plus(b);
  const h=pi(-m,6*w),peak=pi(3-m,6*w),period=pi(2,w);
  $('.sw-equation').innerHTML=tex(eq);
  $('.sw-plot').innerHTML=plot(A,w,m,b);
  $('.sw-keys').innerHTML=`<div><strong>绿点 · 向上过中线</strong>${tex('\\left('+h+','+b+'\\right)')}</div><div><strong>红点 · 下一个峰</strong>${tex('\\left('+peak+','+(b+A)+'\\right)')}</div>`;
  $('.sw-read').innerHTML=`<div>周期 <b>${tex('T='+period)}</b></div><div>${m===0?'不横移':(m>0?'左移':'右移')+' <b>'+tex(pi(Math.abs(m),6*w))+'</b>'}</div>`;
  const steps=[
   ['从原图开始','\\sin x','原点向上穿过中线。右侧第一个最高点在 '+tex('x=\\pi/2')+'。'],
   ['先左移，再压缩','\\sin(x+\\pi/3)\\ \\to\\ \\sin(2x+\\pi/3)','只把前式里的 '+tex('x')+' 换成 '+tex('2x')+'。原点先移到 '+tex('-\\pi/3')+'，再缩到 '+tex('-\\pi/6')+'。'],
   ['先压缩，再左移','\\sin 2x\\ \\to\\ \\sin[2(x+\\pi/3)]','把前式里的 '+tex('x')+' 换成 '+tex('x+\\pi/3')+'。原点压缩后仍在原处，最后移到 '+tex('-\\pi/3')+'。']
  ];
  const summary=index<0?'':`<div><b>${steps[index][0]}</b><div class="sw-line">${tex(steps[index][1])}</div>${steps[index][2]}</div>`;
  $('.sw-calc').innerHTML=summary+`<div><b>用绿点核对横移</b><br>对于 ${tex('y=A\\sin(\\omega x+\\varphi)+b')}，<br>令括号里的角为 ${tex('0')}，得 ${tex('x=-\\varphi/\\omega')}。
   <div class="sw-line">${tex(u+'=0')}${u==='x'?'':tex('\\Rightarrow x='+h)}</div>
   <div class="sw-line">${tex('y='+one(A)+'\\sin 0'+plus(b)+'='+b)}</div></div>
   <div>${tex('T=2\\pi/\\omega='+period)}。从绿点向右走 ${tex('T/4='+pi(1,2*w))}，就到红点。</div>`;
 }
 function choose(i){
  sliders.forEach((node,k)=>node.value=presets[i][1][k]);redraw()
 }
 tabs.forEach((btn,k)=>btn.onclick=()=>choose(k));
 sliders.forEach(node=>node.oninput=redraw);
 choose(1);
};
