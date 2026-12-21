"use strict";
let disposeHero=()=>{};
function mountHero(){
 const canvas=$("#wave-art"),ctx=canvas.getContext("2d"),btn=$("#motion");
 const prefer=matchMedia("(prefers-reduced-motion:reduce)");
 let t=0,raf=0,last=0,visible=true,paused=prefer.matches;
 function draw(){
  const w=canvas.width,h=canvas.height,small=window.innerWidth<=660;
  const scale=min(w*(small?.96:window.innerWidth<950?.76:.81)/340,h*.98/203);
  if(!(scale>0))return;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  const right=small?(w-340*scale)/2:w-363*scale;
  ctx.setTransform(scale,0,0,scale,right,h/2-104*scale);
  ctx.lineJoin="round";ctx.lineCap="round";
  ctx.globalAlpha=.12;ctx.strokeStyle="#e4f5ff";ctx.lineWidth=.65;
  ctx.beginPath();
  for(let x=-480;x<720;x+=16){ctx.moveTo(x,-260);ctx.lineTo(x,510)}
  for(let y=-200;y<430;y+=16){ctx.moveTo(-500,y);ctx.lineTo(780,y)}
  ctx.stroke();
  subjectArt(courseKey,t,ctx);
 }
 function resize(){
  const dpr=min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);draw()
 }
 function frame(now){
  if(last&&now-last>=42){t+=min(now-last,100)*.001;draw();last=now}
  if(!last)last=now;
  raf=requestAnimationFrame(frame);
 }
 function update(){
  cancelAnimationFrame(raf);last=0;
  const title=paused?"播放动画":"暂停动画";
  btn.title=title;btn.setAttribute("aria-label",title);btn.innerHTML=icon(paused?"play":"pause",15);
  if(!paused&&!document.hidden&&visible)raf=requestAnimationFrame(frame);
 }
 btn.onclick=()=>{paused=!paused;update()};
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 const view=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()});view.observe(canvas);
 document.addEventListener("visibilitychange",update);resize();update();
 disposeHero=()=>{cancelAnimationFrame(raf);observer.disconnect();view.disconnect();document.removeEventListener("visibilitychange",update)};
}
function chapterArt(i){
 const c="currentColor",w=1.8;
 let s="";
 for(let x=6;x<=132;x+=15)s+=line(x,6,x,77,c,.5);
 for(let y=11;y<=75;y+=15)s+=line(6,y,133,y,c,.5);
 s='<g opacity=".16">'+s+'</g>';
 const curve=(fn,l=5,r=135,d=w)=>poly(dots(l,r,80).map(x=>[x,fn(x)]),c,d);
 const trace=(...ps)=>poly(ps,c,w),p=(x,y,r=2.6)=>dot(x,y,c,r);
 const arc=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="currentColor" stroke-width="1.45"/>';
 const arrow=(x,y,u,v)=>{const a=atan2(v-y,u-x);return trace([x,y],[u,v])+trace([u-5*cos(a+.56),v-5*sin(a+.56)],[u,v],[u-5*cos(a-.56),v-5*sin(a-.56)])};
 if(courseKey==="eee201"){
  if(i===0){
   for(const y of [28,62])s+=curve(x=>y-19/(1+exp((x-70)/8)));
   s+=line(7,36,134,36,c,1.2,true);
   for(const x of [19,38,57,85,104,123]){
    s+=line(x-3,35,x+3,35,c,1.6);if(x>70)s+=line(x,32,x,38,c,1.6)
   }
  }else if(i===1){
   s+=trace([7,34],[7,69],[133,69],[133,34],[7,34])+box(7,34,126,35,c,.1);
   for(const x of [14,92])s+=box(x,34,34,20,c,.5,3)+trace([x+17,34],[x+17,14]);
   s+=box(45,20,50,10,c,.65)+trace([70,20],[70,5])+line(45,35,95,35,c,3.5);
   for(let x=51;x<93;x+=8)s+=p(x,41,1.25)
  }else if(i===2){
   for(const y of [11,54])s+=box(13,y,112,16,c,.25,2);
   for(const x of [27,63,100])s+=box(x,3,8,75,c,.6);
   s+=trace([9,7],[120,7],[120,60],[85,60],[85,39],[53,39],[53,20]);
   for(const a of [[120,60],[53,20],[120,18],[85,60]])s+=p(...a);
  }else if(i===3){
   s+=trace([9,5],[9,73],[134,73])+line(9,73,132,7,c,1,true)+curve(x=>68-57/(1+exp((x-69)/4.4)),9,131,2.5)+p(69,40);
   for(const x of [56,82])s+=line(x,8,x,73,c,1,true)
  }else{
   for(const x of [22,63,104]){
    s+=trace([x,9],[x,31],[x+12,31],[x+12,54])+line(x+4,54,x+20,54,c,2)+line(x+4,59,x+20,59,c,2)+trace([x+12,59],[x+12,73])+p(x,15);
   }
   s+=trace([5,15],[133,15])+trace([8,73],[133,73])
  }
 }else if(courseKey==="cos203"){
  if(i===0){
   for(const k of [-1,1])for(const scale of [11,20,29])s+=curve(x=>41+k*scale*sqrt(max(0,1-((x-70)/43)**2)),27,113,1.25);
   s+=arrow(19,41,118,41)+p(27,41,5)+p(113,41,5)
  }else if(i===1){
   s+=box(5,40,130,35,c,.12)+line(5,40,135,40,c,2)+line(70,6,70,78,c,1,true)+arrow(30,8,70,40)+arrow(70,40,89,72)+arrow(70,40,110,8)
  }else if(i===2){
   s+=line(3,41,135,41,c,1)+curve(x=>41+29*cos(x*.073))+curve(x=>41-29*cos(x*.073));
   for(let x=5;x<134;x+=9)s+=line(x,41-29*cos(x*.073),x,41+29*cos(x*.073),c,.9)
  }else if(i===3){
   s+=trace([9,7],[9,70],[134,70])+line(9,30,133,30,c,1,true)+curve(x=>30+40*exp(-(x-9)/43)*cos(.16*(x-9)),9,133,2.2)
  }else{
   for(let k=0;k<3;k++)s+='<g opacity="'+(1-.22*k)+'">'+curve(x=>41-29*sin(x*.054+k*TAU/3))+'</g>';
   s+=line(2,41,138,41,c,1)
  }
 }else{
  if(i===0){
   for(const x of [20,45,70,95,120])for(const y of [16,41,66]){
    const a=atan2(y-41,x-70)+PI/2;
    if(x!==70||y!==41)s+=arrow(x-7*cos(a),y-7*sin(a),x+7*cos(a),y+7*sin(a))
   }
   s+=p(70,41)
  }else if(i===1){
   for(let j=0;j<5;j++)s+=arc(70,26+j*8,44,15);
   for(const x of [32,70,108])s+=arrow(x,48,x,5)
  }else if(i===2){
   s+=line(4,41,137,41,c,1);
   for(const n of [1,3,9])s+='<g opacity="'+(n===9?1:n===3?.65:.4)+'">'+curve(x=>41-25*range(n).reduce((v,k)=>v+sin((2*k+1)*(x-5)*TAU/130)/(2*k+1),0))+'</g>'
  }else if(i===3){
   for(let k=1;k<=3;k++)s+=curve(x=>41-(34-4*k)*sin((x-7)*k*PI/125),7,132);
   s+=p(7,41)+p(132,41)
  }else{
   s+=trace([6,6],[6,71],[134,71]);
   for(let k=0;k<5;k++)s+=curve(x=>71-62*exp(-(((x-70)/(14+8*k))**2))/(1+.48*k),7,132,1.6);
  }
 }
 return '<svg class="chapter-art" aria-hidden="true" viewBox="0 0 140 82">'+s+'</svg>';
}
