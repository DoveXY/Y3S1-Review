"use strict";

// Drawing primitives shared only by the COS203 experiments and exercise diagrams.
const cos203Art=(()=>{
 const paper="var(--paper)",axis="var(--axis)",soft="var(--soft)",deg=PI/180;
 const {log,log10,round,atan,acos,tan,pow}=Math;
 const F=(v,d=2)=>abs(v)<1e-10?"0":abs(v)>=100000||abs(v)<.001?v.toExponential(2).replace("-","−"):fmt(v,d);
 const signed=(v,d=2)=>(v>1e-10?"+":"")+F(v,d);
 const scalar=(v,d=2)=>v===0?"0":abs(v)>=1e4||abs(v)<.01?v.toExponential(1).replace("-","−"):F(v,d);
 const rect=(x,y,d=2)=>F(x,d)+(y<-1e-10?" − j":" + j")+F(abs(y),d);
 const phase=(x,y)=>atan2(y,x)/deg;
 const polar=(x,y,d=2)=>hypot(x,y)<1e-10?"0":F(hypot(x,y),d)+" ∠ "+F(phase(x,y),1)+"°";
 const div=(a,b,c,d)=>[(a*c+b*d)/(c*c+d*d),(b*c-a*d)/(c*c+d*d)];
 const mul=(a,b,c,d)=>[a*c-b*d,b*c+a*d];
 const turn=(x,y,t)=>[x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)];
 const rad=(x,y,r,t)=>[x+r*cos(t),y-r*sin(t)];
 const X=(ctrl,...ticks)=>({...ctrl,ticks});
 const R=(name,min,max,step,val,unit="",play=false)=>rg(name,min,max,step,val,unit,play);
 const O=(name,...values)=>opt(name,values);
 const frame=(h,s,title,w=500)=>svg(w,h,s,title).replace('class="plot"','class="plot" style="max-width:'+w+'px"');
 const group=(x,y,s,angle=0)=>'<g transform="translate('+sn(x)+' '+sn(y)+') rotate('+sn(angle)+')">'+s+'</g>';
 const stroke=(pts,c=K,d=1.8,dash=false)=>poly(pts,c,d,dash);
 const wire=(...pts)=>stroke(pts,K,1.75);
 const ellipse=(x,y,rx,ry,c=G,d=1.3,fill="none",dash=false)=>'<ellipse cx="'+sn(x)+'" cy="'+sn(y)+'" rx="'+sn(rx)+'" ry="'+sn(ry)+'" stroke="'+c+'" stroke-width="'+d+'" fill="'+fill+'" '+(dash?'stroke-dasharray="4 4"':'')+'/>';
 const ring=(x,y,r,...args)=>ellipse(x,y,r,r,...args);
 const tint=(x,y,r,c,t=.12)=>'<g opacity="'+t+'">'+ring(x,y,r,c,0,c)+'</g>';
 const solid=(pts,c=B,t=.13)=>'<g opacity="'+t+'">'+poly(pts,c,0,false,c)+'</g>';
 const arrow=(x,y,u,v,c=A,d=2.4,dash=false)=>{
  const len=hypot(u-x,v-y);if(len<1.8)return dot(x,y,c,1.65);
  const a=(u-x)/len,b=(v-y)/len,h=min(8,len*.45),r=h*.48;
  return line(x,y,u-.5*h*a,v-.5*h*b,c,d,dash)+poly([[u,v],[u-h*a+r*b,v-h*b-r*a],[u-h*a-r*b,v-h*b+r*a],[u,v]],c,.7,false,c);
 };
 const arc=(x,y,r,t,u,c=A,d=1.6,end=false)=>{
  if(abs(u-t)<.001)return "";
  const ps=dots(t,u,Math.ceil(max(10,abs(t-u)*15))).map(a=>rad(x,y,r,a));
  return stroke(ps,c,d)+(end?arrow(...ps[max(0,ps.length-1-Math.ceil(ps.length*8/(r*abs(t-u))))],...ps.at(-1),c,d):"");
 };
 const txt=(x,y,str,c=K,size=14,align="middle")=>label(x,y,str,c,align,size);
 const head=(x,y,str,c=K)=>'<g font-weight="600">'+txt(x,y,str,c,15)+'</g>';
 const badge=(x,y,s,c=A,w=80)=>box(x-w/2,y-16,w,23,c,.11,6)+txt(x,y,s,c,13);
 const normal=(x,y,sign,c=A,r=9)=>ring(x,y,r,c,1.8,paper)+(sign>0?dot(x,y,c,2.3):line(x-r*.55,y-r*.55,x+r*.55,y+r*.55,c,1.6)+line(x-r*.55,y+r*.55,x+r*.55,y-r*.55,c,1.6));
 const axisXY=(x,y,r=91,xname="x",yname="y")=>arrow(x-r,y,x+r,y,axis,1.1)+arrow(x,y+r,x,y-r,axis,1.1)+txt(x+r+9,y+4,xname,D,12,"start")+txt(x-10,y-r+3,yname,D,12,"end");
 const dial=(x,y,r=85,xname="Re",yname="Im")=>tint(x,y,r,A,.04)+ring(x,y,r,G,1.4)+ring(x,y,r/2,G,1,paper,true)+axisXY(x,y,r+14,xname,yname);
 const bars=(items,{left=110,top=34,right=370,gap=44,height=16,lim=0}={})=>{
  const bound=lim||max(1e-12,...items.map(x=>abs(x[1]))),neg=items.some(x=>x[1]<-1e-10),l=neg?(left+right)/2:left,s=(right-l)/bound;
  return items.map(([name,v,c,str],i)=>{
   const y=top+i*gap;
   return txt(left-12,y+5,name,K,13,"end")+box(left,y-height/2,right-left,height,axis,.09,4)+line(l,y-height*.7,l,y+height*.7,G,1.5)+box(l+s*min(0,v),y-height/2,abs(v*s),height,c,.8,3)+txt(right+10,y+5,str??F(v),c,13,"start");
  }).join("");
 };
 const answer=(...s)=>readout(s.join("　·　"));
 const field=(name,v,unit="")=>name+" <b>"+v+(unit?" "+unit:"")+"</b>";
 const simple=(w,{xlim=[0,1],ylim=[-1.1,1.1],xt=[0,.5,1],yt=[-1,0,1],unit="",title="函数曲线",h=205,lines=[],marks=[],shade=[],n=260,base=0})=>{
  const p=plot(w,h,xlim,ylim,xt,yt,unit,title);
  for(const [x0,x1,y0,y1,c,o] of shade)p.rect(x0,x1,y0,y1,c,o);
  for(const [fn,c=A,d=2.35,dash=false,lo=xlim[0],hi=xlim[1]] of lines)p.curve(fn,c,d,dash,lo,hi,n);
  for(const [x,y,c=C,vert=true] of marks){if(vert)p.seg(x,base,x,y,c,1.3,true);p.dot(x,y,c,3.4)}
  return p.end();
 };
 const chart=(w,{xmax=1,xmin=0,curves=[],markers=[],ys=[],xticks=4,unit="",title="",h=209,n=260,limits,yt,xt,extra})=>{
  const vals=[0,...ys,...markers.map(m=>m[1])];
  for(const [f] of curves)for(const x of dots(xmin,xmax,n))vals.push(f(x));
  let lo=min(...vals),hi=max(...vals);
  if(hi-lo<1e-10){hi=1;lo=-1}
  if(limits){[lo,hi]=limits}
  const ticks=(a,b,k)=>dots(a,b,k).map(v=>[v,scalar(v,2)]),span=hi-lo;
  const p=plot(w,h,[xmin,xmax],[lo-.07*span,hi+.07*span],xt||ticks(xmin,xmax,xticks),yt||ticks(lo,hi,3),unit,title);
  if(extra)extra(p);
  for(const [f,c=A,d=2.3,dash=false] of curves)p.curve(f,c,d,dash,xmin,xmax,n);
  for(const [x,y,c=C] of markers){p.seg(x,0,x,y,c,1.4,true);p.dot(x,y,c,3.4)}
  return p.end();
 };
 // Components take endpoint coordinates, so their symbol, leads and wiring stay connected.
 const device=(x1,y1,x2,y2,kind,c=K)=>{
  const len=hypot(x2-x1,y2-y1),r=min(len*.36,24),w=1.8;
  let s=line(-len/2,0,-r,0,c,w)+line(r,0,len/2,0,c,w);
  if(kind==="R")s+=stroke([[-r,0],...range(8).map(k=>[r*(2*k-7)/8,k%2?7:-7]),[r,0]],c,w);
  if(kind==="Z")s+=stroke([[-r,0],[-r,-9],[r,-9],[r,9],[-r,9],[-r,0]],c,w);
  if(kind==="C")s+=line(-r,0,-4,0,c,w)+line(4,0,r,0,c,w)+line(-4,-13,-4,13,c,2.1)+line(4,-13,4,13,c,2.1);
  if(kind==="L")s+=stroke(dots(0,4*PI,88).map(a=>[-r+2*r*a/(4*PI),-10*abs(sin(a))]),c,w);
  if(kind==="switch"||kind==="closed")s+=dot(-r,0,c,3,true)+dot(r,0,c,3,true)+line(-r,0,r,kind==="closed"?0:-17,c,w);
  if(kind==="V"||kind==="I"){
   s+=line(-r,0,-15,0,c,w)+line(15,0,r,0,c,w)+ring(0,0,15,c,w,paper);
   s+=kind==="I"?arrow(9,0,-9,0,c,1.8):line(-10,0,-4,0,c,1.6)+line(-7,-3,-7,3,c,1.6)+line(7,-3,7,3,c,1.6);
  }
  return group((x1+x2)/2,(y1+y2)/2,s,phase(x2-x1,y2-y1));
 };
 const node=(x,y,c=K)=>dot(x,y,c,2.7);
 const port=(x,y,c=K)=>dot(x,y,c,3.2,true);
 const plate=(x,y,w=120,c=K)=>line(x-w/2,y,x+w/2,y,c,4);
 const branch=(x,y,u,v,kind,name,lx,ly,c=K)=>device(x,y,u,v,kind,c)+txt(lx,ly,name,c,13);
 const schematic=(title,h,s,guide,id)=>staticFig(id,title,guide,()=>frame(h,s,title));
 // Exact response to x'' + 2αx' + ω₀² (x − x∞) = 0 for t ≥ 0.
 const second=(a,w,x0,d0,xf=0)=>{
  const y=x0-xf,det=a*a-w*w,m=sqrt(abs(det)),b=d0+a*y;
  if(abs(det)<1e-9)return {kind:"临界阻尼",roots:F(-a)+"（重根）",x:t=>xf+exp(-a*t)*(y+b*t),v:t=>exp(-a*t)*(d0-a*b*t)};
  if(det>0){
   const u=-a+m,v=-a-m,p=(d0-v*y)/(u-v),q=y-p;
   return {kind:"过阻尼",roots:F(u)+"，"+F(v),x:t=>xf+p*exp(u*t)+q*exp(v*t),v:t=>u*p*exp(u*t)+v*q*exp(v*t)};
  }
  return {kind:a===0?"无阻尼":"欠阻尼",roots:F(-a)+" ± j"+F(m),x:t=>xf+exp(-a*t)*(y*cos(m*t)+b/m*sin(m*t)),v:t=>exp(-a*t)*(d0*cos(m*t)-(m*y+a*b/m)*sin(m*t))};
 };
 return {paper,axis,soft,deg,log,log10,round,atan,acos,tan,pow,F,signed,scalar,rect,phase,polar,div,mul,turn,rad,X,R,O,frame,group,stroke,wire,ellipse,ring,tint,solid,arrow,arc,txt,head,badge,normal,axisXY,dial,bars,answer,field,simple,chart,device,node,port,plate,branch,schematic,second};
})();
