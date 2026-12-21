"use strict";
// Course illustration: oblique slices of a wave packet, with a sampled profile.
let disposeHero=()=>{};
function mountHero(){
 const canvas=$("#wave-art"),ctx=canvas.getContext("2d"),btn=$("#motion");
 let phase=.2, last=0,raf=0,paused=matchMedia("(prefers-reduced-motion:reduce)").matches,visible=true;
 function draw(){
  const scale=canvas.width/820;
  ctx.setTransform(scale,0,0,canvas.height/320,0,0);
  ctx.clearRect(0,0,820,320);
  function trace(points,stroke,width=1,alpha=1,fill=false){
   ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
   if(fill){ctx.fillStyle=stroke;ctx.fill()}else{ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
  }
  for(let j=-8;j<22;j++)trace([[j*52,320],[j*52+240,0]],"#78dad9",.75,.105);
  for(let j=0;j<18;j++)trace([[0,65+j*23],[820,-60+j*23]],"#78dad9",.65,.13);
  const base=(x,z)=>224-.105*x+z*83;
  const point=(x,z)=>{
   const u=x-455-112*z;
   const env=exp(-u*u/71000);
   const a=(.58+.38*cos(3.45*z-.35))*sin(.022*u+.86*phase+2.5*z)+.33*sin(.038*u-1.04-2.6*z+.72*phase);
   return [x,base(x,z)-env*(93*a+17*cos(.011*u+1.6*z+phase))];
  };
  const xs=range(291).map(i=>i*3-22);
  const gradient=ctx.createLinearGradient(88,0,823,0);
  gradient.addColorStop(0,"#17857c");gradient.addColorStop(.36,"#44ffca");gradient.addColorStop(.61,"#70e6fa");gradient.addColorStop(.91,"#6098ff");gradient.addColorStop(1,"#9388ff");
  for(let i=0;i<=66;i++){
   const z=(i-33)/37,points=xs.map(x=>point(x,z));
   trace(points,gradient,i%11===0?1.55:.88,.26+.39*(1-abs(z)));
  }
  // Draw a bright central profile and true samples at a regular spacing.
  const z=-.02;
  const cpoints=xs.map(x=>point(x,z));
  trace([[10,base(10,z)],[820,base(820,z)]],"#bffbf7",1,.45);
  ctx.shadowBlur=10*scale;ctx.shadowColor="#37eed0";trace(cpoints,"#acffdf",2.5,.95);
  ctx.shadowBlur=0;
  for(let i=0;i<18;i++){
   const x=132+i*39,[,y]=point(x,z),h=base(x,z);
   trace([[x,h],[x,y]],"#b5fff2",1.35,.62);
   ctx.beginPath();ctx.arc(x,y,3.7,0,TAU);ctx.fillStyle="#082f36";ctx.globalAlpha=1;ctx.fill();ctx.strokeStyle="#d4fff5";ctx.lineWidth=1.9;ctx.stroke();
  }
  ctx.globalAlpha=.95;
  ctx.fillStyle="#d9fff5";ctx.font="italic 20px Georgia,serif";
  for(const [x,y,txt,off] of [[327,46,"x(t)",-16],[678,280,"x[n]",10]]){
   ctx.shadowBlur=5;ctx.shadowColor="#041829";ctx.fillText(txt,x+off,y+6);ctx.shadowBlur=0;const v=point(x,z)[1];
   ctx.setLineDash([3,4]);trace([[x,y+(off>0?-5:13)],[x,v]],"#b7f8ec",1,.56);ctx.setLineDash([]);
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
 let s="",c="currentColor";
 for(let x=6;x<=132;x+=15)s+=line(x,6,x,77,c,.45);
 for(let y=11;y<=75;y+=15)s+=line(6,y,133,y,c,.45);
 s='<g opacity=".2">'+s+'</g>';
 const wave=(f,start=1,end=136,width=2.1)=>poly(dots(start,end,120).map(x=>[x,f(x)]),c,width);
 const opacity=(a,inner)=>'<g opacity="'+a+'">'+inner+'</g>';
 const stem=(x,y,b=41,r=2.4)=>line(x,b,x,y,c,1.4)+dot(x,y,c,r);
 if(i===0){
  const f=x=>41-26*sin(x*.083-.9);
  s+=opacity(.62,line(0,41,139,41,c))+wave(f);for(let x=12;x<136;x+=12)s+=stem(x,f(x),41,2.2);
 }else if(i===1){
  for(let k=0;k<4;k++)s+=opacity(.35+k*.2,wave(x=>22+10*k-(9+3*k)*sin(.076*x+k*.85)-5*sin(.154*x+.54*k),5+k*3,128+k*3,1.75));
 }else if(i===2){
  s+=opacity(.13,box(38,9,44,63,c,1))+line(7,41,134,41,c,1.25)+line(83,3,83,78,c,1.25);
  s+=line(38,8,38,75,c,1,true)+line(114,8,114,75,c,1,true);
  s+=dot(64,41,c,4.5,true)+dot(96,41,c,4.5,true);
  for(const [x,y] of [[38,19],[38,63],[114,41]])s+=line(x-4,y-4,x+4,y+4,c,2)+line(x+4,y-4,x-4,y+4,c,2);
  s+=line(79,8,83,3,c)+line(83,3,87,8,c)+line(129,37,134,41,c)+line(129,45,134,41,c);
 }else if(i===3){
  const f=x=>64-50*abs(sinc((x-70)*.109));
  s+=line(3,64,136,64,c)+opacity(.6,wave(f));
  for(let x=7;x<137;x+=9)s+=stem(x,f(x),64,2);
 }else if(i===4){
  s+=line(9,41,131,41,c)+line(70,6,70,76,c)+`<circle cx="70" cy="41" r="30" stroke="currentColor" stroke-width="1.7" fill="none"/>`+dot(40,41,c,4,true)+dot(89,18,c,3)+line(70,41,89,18,c,1.6);
  for(const y of [27,55])s+=line(78,y-3.5,85,y+3.5,c,2)+line(85,y-3.5,78,y+3.5,c,2)
 }else{
  const f=x=>41-21*cos(x*.085-.1)-8*sin(x*.16);
  s+=wave(f)+line(0,41,139,41,c);
  for(let x=8;x<135;x+=13)s+=stem(x,f(x));
 }
 return `<svg aria-hidden="true" class="chapter-art" viewBox="0 0 140 82">${s}</svg>`;
}
