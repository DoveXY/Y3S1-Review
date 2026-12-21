"use strict";
// All coordinates are in the local viewBox. Wires crossing without a junction are separate nets.
const paper="var(--paper)";
const par=(...rs)=>rs.includes(0)?0:1/rs.reduce((s,r)=>s+1/r,0);
const db20=x=>20*Math.log10(abs(x)), pow10=x=>10**x;
const eng=(x,unit="Ω",n=2)=>{
 if(!Number.isFinite(x))return "∞";
 const [div,prefix]=[[1e9,"G"],[1e6,"M"],[1e3,"k"],[1,""],[1e-3,"m"],[1e-6,"μ"],[1e-9,"n"],[1e-12,"p"],[1e-15,"f"]].find(([d])=>!x||abs(x)>=d)||[1,""];
 return x===0?"0 "+unit:fmt(x/div,n)+" "+prefix+unit;
};
const schematic=(w,h,name,body,mw=w*1.16)=>svg(w,h,body,name).replace("<svg ",`<svg style="max-width:${Math.round(mw)}px" `);
const panels=(w,...items)=>w<565?items.join(""):'<div class="pair-plot">'+items.join("")+'</div>';
const wire=(...xs)=>poly(range(xs.length/2).map(i=>[xs[2*i],xs[2*i+1]]),K,1.7);
const node=(x,y,c=K)=>dot(x,y,c,2.4);
const term=(x,y,t,c=K,dx=0,dy=-9)=>dot(x,y,c,3.4,true)+label(x+dx,y+dy,t,c,"middle",13);
const txt=(x,y,t,c=K,anchor="middle",size=13)=>t?label(x,y,t,c,anchor,size):"";
const ring=(x,y,r,c=K,f=paper,d=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${d}" fill="${f}"/>`;
function arrow(x,y,u,v,c=A,d=1.7,len=7){
 const t=atan2(v-y,u-x),a=len*cos(t),b=len*sin(t);
 return line(x,y,u-a*.6,v-b*.6,c,d)+poly([[u-a-.48*b,v-b+.48*a],[u,v],[u-a+.48*b,v-b-.48*a],[u-a-.48*b,v-b+.48*a]],c,.8,false,c)
}
function block(x,y,w,h,name,c=A,sz=13){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${paper}" stroke="${c}" stroke-width="1.4"/>`+box(x,y,w,h,c,.075,6)+txt(x+w/2,y+h/2+4.5,name,c,"middle",sz)
}
const gnd=(x,y,c=K)=>line(x,y,x,y+4,c,1.6)+range(3).map(i=>line(x-11+3.6*i,y+4+i*4,x+11-3.6*i,y+4+i*4,c,1.6)).join("");
const rail=(x,y,t,c=K,down=false)=>line(x-11,y,x+11,y,c,2)+txt(x,y+(down?16:-7),t,c);
function zig(x1,y1,x2,y2,c=K){
 const cx=(x1+x2)/2,cy=(y1+y2)/2,len=hypot(y2-y1,x2-x1),u=(x2-x1)/len,v=(y2-y1)/len,a=min(17,len*.4);
 const point=(t,b)=>[cx+t*a*u+b*v,cy+t*a*v-b*u];
 return poly([[x1,y1],point(-1,0),...range(8).map(i=>point((2*i-7)/8,i%2?-5:5)),point(1,0),[x2,y2]],c,1.75);
}
const hR=(x,u,y,t,c=K,dy=-11)=>zig(x,y,u,y,c)+txt((x+u)/2,y+dy,t,c);
const vR=(x,y,v,t,c=K,dx=11)=>zig(x,y,x,v,c)+txt(x+dx,(y+v)/2+4,t,c,dx<0?"end":"start");
function hCap(x,u,y,t,c=B,dy=-16){
 const m=(x+u)/2;
 return line(x,y,m-3,y,c,1.7)+line(m+3,y,u,y,c,1.7)+line(m-3,y-12,m-3,y+12,c,2.2)+line(m+3,y-12,m+3,y+12,c,2.2)+txt(m,y+dy,t,c)
}
function vCap(x,y,v,t,c=B,dx=15){
 const m=(y+v)/2;
 return line(x,y,x,m-3,c,1.7)+line(x,m+3,x,v,c,1.7)+line(x-12,m-3,x+12,m-3,c,2.2)+line(x-12,m+3,x+12,m+3,c,2.2)+txt(x+dx,m+4,t,c,dx<0?"end":"start")
}
function diode(x,u,y,t="",c=A,dy=-17){
 const m=(x+u)/2,s=Math.sign(u-x);
 return line(x,y,u,y,c,1.6)+poly([[m-s*10,y-11],[m+s*10,y],[m-s*10,y+11],[m-s*10,y-11]],c,1.6,false,c)+line(m+s*10,y-12,m+s*10,y+12,c,2)+txt(m,y+dy,t,c)
}
function voltage(x,y,v,t,c=A,dx=-21,ac=false){
 const m=(y+v)/2;
 return line(x,y,x,v,K,1.6)+ring(x,m,15,c)+(ac?poly(dots(-10,10,28).map(z=>[x+z,m+5*sin(z*PI/10)]),c,1.6):line(x-4,m-6,x+4,m-6,c,1.45)+line(x,m-10,x,m-2,c,1.45)+line(x-4,m+6,x+4,m+6,c,1.45))+txt(x+dx,m+4,t,c,dx<0?"end":"start");
}
// Arrow toward the second endpoint. Diamond = controlled source.
function sourceI(x,y,v,t,c=B,dx=21,dependent=false){
 const m=(y+v)/2,s=Math.sign(v-y);
 return line(x,y,x,v,K,1.65)+(dependent?poly([[x,m-19],[x+15,m],[x,m+19],[x-15,m],[x,m-19]],c,1.7,false,paper):ring(x,m,15,c))+arrow(x,m-9*s,x,m+9*s,c,1.7,6)+txt(x+dx,m+4,t,c,dx<0?"end":"start")
}
// B (x−50,y), C (x,y−32), E (x,y+32). PNP swaps top/bottom. mirror moves B to the right.
function bjt(x,y,name="",pnp=false,mirror=false,c=K){
 const u=mirror?-1:1,v=pnp?-1:1,b=x-24*u;
 let s=line(x-50*u,y,b,y,c,1.7)+line(b,y-17,b,y+17,c,3.2)+poly([[x,y-32],[x,y-23],[b,y-6]],c,1.7)+poly([[x,y+32],[x,y+23],[b,y+6]],c,1.7);
 const f=i=>[b+24*i*u,y+(6+17*i)*v];
 return s+arrow(...f(pnp?.92:.1),...f(pnp?.12:.94),c,1.6,9)+txt(x+u*8,y+4,name,c,mirror?"end":"start")
}
// Non-inverting terminal is lower by default. Output at (x+80,y).
function op(x,y,t="",plusTop=false,c=K){
 return poly([[x,y-38],[x+80,y],[x,y+38],[x,y-38]],c,1.8,false,paper)+txt(x+12,y-13,plusTop?"+":"−",c,"middle",17)+txt(x+12,y+23,plusTop?"−":"+",c,"middle",17)+txt(x+38,y+4,t,c);
}
const goPhase=()=>rg("相位",0,360,5,45,"°",true);
function probe(p,x,y,c=C){
 p.seg(x,0,x,y,c,1.25,true);p.seg(0,y,x,y,c,1.25,true);p.dot(x,y,c,3.9)
}
function decadeTicks(lo,hi,step=1){
 const names=["1m","10m","0.1","1","10","100","1k","10k","100k","1M","10M","100M","1G","10G","100G","1T"];
 return range(Math.floor((hi-lo)/step)+1).map(i=>lo+i*step).map(z=>[z,names[z+3]||"10^"+z])
}
const txtAxis=t=>'<div class="axis-title">'+esc(t)+'</div>';
function controlledV(x,y,v,name,dx=-24,c=B){
 const m=(y+v)/2;
 return wire(x,y,x,m-22)+poly([[x,m-22],[x+18,m],[x,m+22],[x-18,m],[x,m-22]],c,1.75,false,paper)+wire(x,m+22,x,v)+txt(x,m-4,"+",c)+txt(x,m+13,"−",c)+txt(x+dx,m+4,name,c,dx>0?"start":"end")
}
