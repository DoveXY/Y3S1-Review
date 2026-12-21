"use strict";
// Inverting amplifier, Rf / R = 3. Both traces use the same time and voltage scales.
let disposeHero=()=>{};
function mountHero(){
 const canvas=$("#wave-art"),ctx=canvas.getContext("2d"),btn=$("#motion");
 let phase=.2, last=0,raf=0,paused=matchMedia("(prefers-reduced-motion:reduce)").matches,visible=true;
 function draw(){
  const w=canvas.width,h=canvas.height,small=window.innerWidth<=660;
  const ratio=min(w*(small?.97:window.innerWidth<950?.72:.81)/630,h*.94/275);
  if(!(ratio>0))return;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  ctx.setTransform(ratio,0,0,ratio,small?(w-630*ratio)/2:w-652*ratio,(h-275*ratio)/2);
  const ink="#d4e9ff",mint="#60f6cd",gold="#ffca83",sky="#80c3ff";
  function stroke(path,c=ink,d=2,a=1,fill=false){
   ctx.beginPath();ctx.globalAlpha=a;ctx.moveTo(...path[0]);for(const p of path.slice(1))ctx.lineTo(...p);
   if(fill){ctx.fillStyle=c;ctx.fill()}else{ctx.strokeStyle=c;ctx.lineWidth=d;ctx.stroke()}
  }
  function node(x,y,c,r=4){ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.globalAlpha=1;ctx.fillStyle=c;ctx.fill()}
  function txt(x,y,str,c=ink,sz=19){ctx.globalAlpha=.95;ctx.fillStyle=c;ctx.font="italic "+sz+"px Georgia,serif";ctx.textAlign="center";ctx.fillText(str,x,y)}
  ctx.lineJoin="round";ctx.lineCap="round";
  for(let x=-480;x<720;x+=24)stroke([[x,-180],[x,470]],sky,.85,x%120?.092:.2);
  for(let y=-114;y<490;y+=24)stroke([[-540,y],[790,y]],sky,.85,(y-6)%120?.092:.2);
  function resistor(x,y,c){
   stroke([[x-33,y],[x-27,y],...range(8).map(i=>[x-24.5+i*7,y+(i%2?8:-8)]),[x+28,y],[x+33,y]],c,2.5);
  }
  stroke([[302,90],[302,224],[417,157],[302,90]],sky,1,.12,true);
  stroke([[302,90],[302,224],[417,157],[302,90]],ink,2.6);
  txt(320,140,"−",ink,25);txt(320,188,"+",ink,24);
  stroke([[140,132],[171,132]],mint);resistor(204,132,mint);txt(204,107,"R",mint);
  stroke([[237,132],[302,132]]);stroke([[302,182],[266,182],[266,222]]);
  for(let i=0;i<3;i++)stroke([[249+i*6,222+i*7],[283-i*6,222+i*7]],ink);
  stroke([[264,132],[264,52],[321,52]],sky);resistor(354,52,sky);txt(354,28,"3R",sky);
  stroke([[387,52],[448,52],[448,157]],sky);
  stroke([[417,157],[483,157]],gold);node(448,157,gold);node(264,132,mint);
  for(const [x,y,amp,c,str] of [[4,132,17,mint,"vᵢ"],[483,157,-51,gold,"vₒ = −3vᵢ"]]){
   stroke([[x,y],[x+136,y]],c,1,.48);
   const points=dots(0,136,160).map(t=>[x+t,y-amp*sin(t/136*TAU*1.5-phase*3.2)]);
   ctx.shadowBlur=8*ratio;ctx.shadowColor=c;stroke(points,c,2.85);ctx.shadowBlur=0;
   const [u,v]=points[80];stroke([[u,y],[u,v]],c,1.2,.75);node(u,v,c,4.5);txt(x+68,y+abs(amp)+30,str,c,22)
  }
  ctx.globalAlpha=1;
 }
 function resize(){
  const dpr=min(2,window.devicePixelRatio||1);canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);draw()
 }
 function frame(t){
  if(last&&t-last>=48){phase+=(min(t-last,100)*.00048);draw();last=t}
  if(!last)last=t;
  raf=requestAnimationFrame(frame);
 }
 function update(){
  cancelAnimationFrame(raf);last=0;
  const text=paused?"播放波形":"暂停波形";
  btn.title=text;btn.setAttribute("aria-label",text);btn.innerHTML=icon(paused?"play":"pause",15);
  if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(frame);
 }
 btn.onclick=()=>{paused=!paused;update()};
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 const view=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()});view.observe(canvas);
 document.addEventListener("visibilitychange",update);resize();update();
 disposeHero=()=>{cancelAnimationFrame(raf);observer.disconnect();view.disconnect();document.removeEventListener("visibilitychange",update)};
}
function chapterArt(i){
 const c="currentColor";
 let s="";
 for(let x=6;x<=132;x+=15)s+=line(x,6,x,77,c,.5);
 for(let y=11;y<=75;y+=15)s+=line(6,y,133,y,c,.5);
 s='<g opacity=".18">'+s+'</g>';
 const tr=ps=>poly(ps,c,1.9),point=(x,y)=>dot(x,y,c,2.3);
 if(i===0){
  s+=tr([[12,7],[12,70],[128,70]])+tr([[12,11],[120,70]]);
  for(const y of [24,41,58])s+=poly(dots(12,126,80).map(x=>[x,y+(70-y)*exp(-(x-12)/9)-.032*(x-12)]),c,1.55);
  s+=point(71,39);
 }else if(i===1){
  const gain=x=>46-24*(2/PI)*(Math.atan((x-33)/8)-Math.atan((x-101)/7));
  s+=tr([[9,7],[9,70],[132,70]])+poly(dots(10,132,90).map(x=>[x,gain(x)]),c,2.25);
  for(const x of [33,101])s+=line(x,gain(x),x,70,c,1.2,true)+point(x,gain(x));
  s+=line(11,gain(33),126,gain(33),c,1,true)
 }else if(i===2){
  for(const t of [-1,1]){
   const x=70+t*36;
   s+=tr([[70+t*61,40],[x,40]])+tr([[x,30],[x,50]])+tr([[x-17*t,5],[x-17*t,24],[x,36]])+tr([[x,44],[x-17*t,56],[x-17*t,62],[70,62]])+point(x-17*t,12);
  }
  s+=tr([[70,62],[70,77]])+point(70,62)
 }else if(i===3){
  s+=tr([[6,28],[23,28]])+tr([[39,28],[56,28]])+tr([[56,16],[92,16],[92,40],[56,40],[56,16]])+tr([[92,28],[134,28]]);
  s+='<circle cx="31" cy="28" r="8" stroke="currentColor" stroke-width="1.8" fill="none"/>';
  s+=tr([[111,28],[111,62],[84,62],[84,52],[59,52],[59,72],[84,72],[84,62]])+tr([[59,62],[31,62],[31,36]])+point(111,28);
  s+=tr([[26,43],[31,36],[36,43]])+tr([[99,23],[106,28],[99,33]])+tr([[48,57],[41,62],[48,67]])
 }else if(i===4){
  s+=line(5,41,17,41,c,1.9);
  for(let j=0;j<3;j++){
   const x=16+39*j,y=12+j*5;
   s+=tr([[x,41-y],[x,41+y],[x+26,41],[x,41-y]])+line(x+26,41,x+39,41,c,1.9)+point(x+32,41)
  }
 }else{
  s+=tr([[6,37],[45,37]])+tr([[45,22],[45,72],[91,47],[45,22]])+tr([[91,47],[130,47]])+tr([[45,56],[25,56],[25,72]])+tr([[18,72],[32,72]])+tr([[21,76],[29,76]]);
  s+=tr([[25,37],[25,10],[49,10],[53,5],[59,15],[65,5],[71,15],[77,5],[81,10],[110,10],[110,47]])+point(25,37)+point(110,47);
  s+=tr([[50,37],[59,37]])+tr([[50,56],[59,56]])+tr([[54.5,51.5],[54.5,60.5]]);
 }
 return `<svg aria-hidden="true" class="chapter-art" viewBox="0 0 140 82">${s}</svg>`;
}
