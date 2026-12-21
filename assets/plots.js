"use strict";
// Small dependency-free plotting primitives. x/y arguments are always in data units.
const PI=Math.PI, TAU=2*PI, {sin,cos,exp,abs,max,min,sqrt,hypot,atan2}=Math;
const sinc=x=>abs(x)<1e-9?1:sin(x)/x;
const mod=(a,n)=>(a%n+n)%n;
const fmt=(v,d=2)=>Number(v.toFixed(d)).toString().replace("-","−");
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const dots=(a,b,n)=>range(n+1).map(i=>a+(b-a)*i/n);
const A="var(--curve)",B="var(--blue)",C="var(--orange)",D="var(--muted)",K="var(--ink)",G="var(--rule)";
const sn=(x)=>Number(x.toFixed(2));
function svg(w,h,body,label=""){
 return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}" class="plot">${body}</svg>`;
}
function line(x,y,u,v,color=G,width=1,dashed=false){
 return `<path d="M${sn(x)} ${sn(y)}L${sn(u)} ${sn(v)}" stroke="${color}" stroke-width="${width}" ${dashed?'stroke-dasharray="5 4"':''} fill="none"/>`;
}
function label(x,y,str,col=D,anchor="middle",size=12){
 return `<text x="${sn(x)}" y="${sn(y)}" fill="${col}" text-anchor="${anchor}" font-size="${size}">${esc(str)}</text>`;
}
function dot(x,y,c=A,r=3,hollow=false){
 return `<circle cx="${sn(x)}" cy="${sn(y)}" r="${r}" fill="${hollow?'var(--paper)':c}" stroke="${c}" stroke-width="1.5"/>`;
}
function box(x,y,w,h,c=A,opacity=.12,r=0){
 return `<rect x="${sn(x)}" y="${sn(y)}" width="${sn(w)}" height="${sn(h)}" rx="${r}" fill="${c}" opacity="${opacity}"/>`;
}
function poly(path,c=A,width=2.25,dash=false,fill="none"){
 return `<path d="${path.map(([x,y],i)=>(i?"L":"M")+sn(x)+" "+sn(y)).join("")}" stroke="${c}" fill="${fill}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="6 4"':''}/>`;
}
const tick=v=>Array.isArray(v)?v:[v,fmt(v)];
const piTicks=[[-PI,"−π"],[-PI/2,"−π/2"],0,[PI/2,"π/2"],[PI,"π"]];
function plot(w,h,xlim,ylim,xt,yt,unit="t",title="",minLeft=38){
 const [l,r]=xlim,[b,t]=ylim, left=max(minLeft,12+7*max(...yt.map(v=>String(tick(v)[1]).length))),top=14,right=w-max(35,12+unit.length*7),bot=h-27;
 const X=x=>left+(right-left)*(x-l)/(r-l),Y=y=>bot-(bot-top)*(y-b)/(t-b);
 const F=(x,y)=>[X(x),Y(y)], path=(ps,...args)=>poly(ps.map(([x,y])=>F(x,y)),...args);
 const zeroY=Y(min(t,max(0,b))),zeroX=X(min(r,max(0,l)));
 let s="";
 xt.map(tick).forEach(([x,u])=>{s+=line(X(x),top,X(x),bot)+label(X(x),bot+18,u)});
 yt.map(tick).forEach(([y,u])=>{s+=line(left,Y(y),right,Y(y))+label(left-8,Y(y)+4,u,D,"end")});
 s+=line(left,zeroY,right,zeroY,"var(--axis)",1.15)+line(zeroX,top,zeroX,bot,"var(--axis)",1.15)+label(w-3,bot+18,unit,K,"end");
 const p={
  X,Y,F,
  add:v=>s+=v,
  curve:(fn,c=A,width=2.3,dash=false,lo=l,hi=r,n=300)=>s+=path(dots(lo,hi,n).map(x=>[x,fn(x)]),c,width,dash),
  path:(ps,...args)=>s+=path(ps,...args),
  dot:(x,y,...args)=>s+=dot(X(x),Y(y),...args),
  rect:(x1,x2,y1,y2,c,o)=>s+=box(X(x1),Y(y2),X(x2)-X(x1),Y(y1)-Y(y2),c,o),
  text:(x,y,str,...args)=>s+=label(X(x),Y(y),str,...args),
  seg:(x,y,u,v,...args)=>s+=line(X(x),Y(y),X(u),Y(v),...args),
  stems:(xs,fn,c=A,rad=3,off=0)=>xs.forEach((x,i)=>{
   const y=fn(x,i),color=typeof c==="function"?c(x,i):c;
   s+=line(X(x)+off,zeroY,X(x)+off,Y(y),color,1.8)+dot(X(x)+off,Y(y),color,rad)
  }),
  end:()=>svg(w,h,s,title||unit+" 轴上的函数图像")
 };
 return p;
}
function legend(...items){
 return '<div class="legend">'+items.map(([name,c,dash])=>`<span style="--swatch:${c}" class="${dash?'dash':''}">${name}</span>`).join("")+'</div>';
}
const readout=s=>`<div class="readout">${s}</div>`;
const rg=(name,min,max,step,val,unit="",play=false)=>({name,min,max,step,val,unit,play});
const opt=(name,values,val=0)=>({name,values,val});
const whenMode=(modes,control)=>({...control,visible:([mode])=>modes.includes(mode)});
// In each pair the original view opens first. Only the optional view links to the relevant clip.
function studyView(main,extra,guide,video,seconds){
 const href=`https://www.bilibili.com/video/${video}/?t=${seconds}`;
 const credit=`3Blue1Brown · ${pad(Math.floor(seconds/60))}:${pad(seconds%60)}`;
 return {...opt("图示",[main,"辅助理解 · "+extra]),alternate:{guide,href,credit}};
}
function define(id,lesson,title,guide,controls,draw){
 labs[id]={id,lesson,title,guide,controls,draw};
}
// A comparison should be readable in full without using the demonstration controls.
const staticFig=(id,title,guide,draw)=>define(id,0,title,guide,[],draw);
function figurePanels(...panels){
 return '<div class="figure-panels">'+panels.map(([name,graphic,note])=>
  '<figure><figcaption>'+inline(name)+'</figcaption>'+graphic+
  (note?'<div class="panel-note">'+inline(note)+'</div>':'')+'</figure>'
 ).join("")+'</div>';
}
const activeLabs=new Set();
function stopLabs(){
 for(const item of activeLabs)item.stop();
 activeLabs.clear();
}
function mountLab(el){
 const {id,lesson,title,guide,controls,draw}=labs[el.dataset.lab];
 const comparison=controls[0]?.comparison;
 if(comparison){
  const {values}=controls[0];
  const link=location.hash.startsWith("#lab/")?"":`<div><a title="单独打开" aria-label="单独打开对照表" href="#lab/${id}">${icon("arrow",17)}</a></div>`;
  el.classList.add("comparisons");
  el.innerHTML=`<div class="lab-head"><span>${esc(title)}</span>${link}</div>
   <div class="guide">${inline(guide)}</div>
   ${comparison.map(([situation,result,why],i)=>`<details class="comparison-row">
    <summary><span class="case-key">${esc(values[i])}</span><span>${esc(situation)}</span><strong>${esc(result)}</strong>${icon("down",16)}</summary>
    <div>${inline(why)}</div>
   </details>`).join("")}`;
  return;
 }
 el.classList.toggle("illustration",!controls.length);
 const vals=controls.map(x=>x.val);
 const base=id+"-"+$$(".lab").indexOf(el);
 el.innerHTML=`<div class="lab-head"><span>${icon("wave",20)} ${title}</span><div><button class="magnify" type="button" aria-label="放大图示" title="放大图示" aria-pressed="false" hidden>${icon("zoomIn",18)}</button>${controls.length?'<button type="button" class="reset" title="重置参数" aria-label="重置参数">'+icon("reset",16)+'</button>':""}${controls.length&&lesson&&!location.hash.startsWith("#lab/")?'<a title="单独打开演示" aria-label="单独打开演示" href="#lab/'+id+'">'+icon("arrow",17)+'</a>':""}</div></div>
 <div class="guide">${inline(guide)}</div>
 <div class="graph"></div>
 <div class="controls">${controls.map(({name,min,max,step,val,values,play,ticks},i)=>{
 const key=base+"-"+i;
 if(values)return `<div class="switch" role="group" aria-label="${esc(name)}"><span class="switch-label">${esc(name)}</span>${values.map((v,j)=>`<button type="button" data-input="${i}" data-option="${j}">${v}</button>`).join("")}</div>`;
 const input=`<input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${val}" data-i="${i}"${ticks?` list="${key}-ticks"`:""}>`;
 // A native datalist supplies snap points. Custom tracks can hide those points, so label them too.
 const track=ticks?`<div class="marked-track">${input}
  <datalist id="${key}-ticks">${ticks.map(t=>`<option value="${t}"></option>`).join("")}</datalist>
  <div class="tick-labels" role="group" aria-labelledby="${key}-label">${ticks.map(t=>
   `<button type="button" data-input="${i}" data-option="${t}" style="left:${100*(t-min)/(max-min)}%">${fmt(t)}</button>`).join("")}</div></div>`:input;
 return `<div class="slider"><div><label id="${key}-label" for="${key}">${name}</label><output for="${key}"></output></div><div>${play?`<button class="play" type="button" aria-label="播放" data-animate="${i}">${icon("play",16)}</button>`:""}${track}</div></div>`;
 }).join("")}</div>`;
 const graph=$(".graph",el);
 // Keep both views on the same sliders. A view change also changes the reading instructions.
 const alternate=controls[0]?.alternate;
 const guideEl=$(".guide",el);
 if(alternate){
  const tabs=$(".switch",el);
  tabs.classList.add("lab-views");
  guideEl.before(tabs);
  const {guide,href,credit}=alternate;
  guideEl.insertAdjacentHTML("afterend",`<div class="guide alt-guide" hidden>${inline(guide)}
   <div class="view-note">补充图示，不作考试要求<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(credit)} ${icon("arrow",14)}</a></div></div>`);
 }
 if(!controls.length){
  el.setAttribute("role","figure");
  el.setAttribute("aria-label",title);
 }
 const magnify=$(".magnify",el);
 let width=0, timer, playing=-1, enlarged=false;
 // Keep large schematics readable on small screens without resizing controls or other plots.
 function scalePlots(previous){
  const plots=$$("svg.plot",graph).filter(s=>s.style.maxWidth);
  magnify.hidden=!enlarged&&!plots.some(s=>s.viewBox.baseVal.width*.94>(s.closest(".pair-plot")?width/2:width)-22);
  if(!enlarged)return;
  for(const [i,s] of plots.entries()){
   const size=Math.ceil(s.viewBox.baseVal.width*1.15);
   if(!size)continue;
   const row=document.createElement("div");
   row.className="diagram-scroll";
   row.tabIndex=0;row.setAttribute("role","region");
   row.setAttribute("aria-label",s.getAttribute("aria-label")||title);
   s.before(row);row.appendChild(s);
   s.style.setProperty("--drawing-width",size+"px");
   row.scrollLeft=previous[i]||0;
  }
 }

 function paint(){
  width=max(315,min(810,Math.round(graph.clientWidth)));
  if(alternate){
   guideEl.hidden=vals[0]===1;
   $(".alt-guide",el).hidden=!guideEl.hidden;
  }
  const previous=enlarged?$$(".diagram-scroll",graph).map(p=>p.scrollLeft):[];
  graph.innerHTML=draw(width,...vals);
  scalePlots(previous);
  $$("[data-input]",el).forEach(b=>b.setAttribute("aria-pressed",vals[+b.dataset.input]===+b.dataset.option));
  $$("input",el).forEach(input=>{
   const k=+input.dataset.i, v=vals[k], {unit,min,max}=controls[k];
   const slider=input.closest(".slider");
   slider.hidden=controls[k].visible?!controls[k].visible(vals):false;
   input.value=v; input.style.setProperty("--pos",(v-min)/(max-min)*100+"%");
   const txt=typeof unit==="function"?unit(v):fmt(v,4)+unit;
   $("output",slider).textContent=txt;
   input.setAttribute("aria-valuetext",txt)
  });
 }
 function pause(){
  clearInterval(timer);playing=-1;
  $$(".play",el).forEach(b=>{b.innerHTML=icon("play",16);b.setAttribute("aria-label","播放")});
 }
 el.addEventListener("input",e=>{if(e.target.matches("input")){pause(); vals[+e.target.dataset.i]=+e.target.value;paint()}});
 el.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  const prev=playing; pause();
  if(b===magnify||(enlarged&&b.matches(".reset"))){
   enlarged=!enlarged;
   magnify.setAttribute("aria-pressed",enlarged);
   magnify.title=enlarged?"还原图示":"放大图示";
   magnify.setAttribute("aria-label",magnify.title);
   magnify.innerHTML=icon(enlarged?"zoomOut":"zoomIn",18);
   graph.classList.toggle("enlarged",enlarged);
  }
  if(b.matches(".reset"))controls.forEach(({val},i)=>vals[i]=val);
  if(b.hasAttribute("data-option"))vals[+b.dataset.input]=+b.dataset.option;
  if(b.matches(".play")){
   const i=+b.dataset.animate;
   if(prev===i)return;
   playing=i;b.innerHTML=icon("pause",16);b.setAttribute("aria-label","暂停");
   const {min:lo,max:hi,step,play}=controls[i];
   const descending=play==="decrease",end=descending?lo:hi;
   if(vals[i]===end)vals[i]=descending?hi:lo;
   timer=setInterval(()=>{
    if(document.hidden||!el.isConnected){pause();return}
    const next=vals[i]+(descending?-step:step);
    vals[i]=max(lo,min(hi,+next.toFixed(6)));paint();if(vals[i]===end)pause();
   },max(45,min(800,5500*step/(hi-lo))));
  }
  paint();
 });
 const observer=new ResizeObserver(()=>{if(max(315,min(810,Math.round(graph.clientWidth)))!==width)paint()});
 observer.observe(graph);activeLabs.add({stop:()=>{pause();observer.disconnect()}});paint();
}
