"use strict";
// The still cover and moving lecture header use the same vector geometry.
// In a header, draw directly into a canvas so animation does not rebuild the DOM.
function subjectArt(key,time=0,ctx=null){
 let s="";
 const mint="#80f5d7",blue="#93d9ff",gold="#ffd193",white="#f2f4ff",pink="#ffadc1",violet="#c9c2ff";
 function stroke(pts,c,width=1.65,opacity=1,fill="none"){
  if(!ctx){s+='<g opacity="'+opacity+'">'+poly(pts,c,width,false,fill)+'</g>';return}
  ctx.beginPath();ctx.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);
  ctx.globalAlpha=opacity;
  if(fill!=="none"){ctx.fillStyle=fill;ctx.fill()}
  ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke();
 }
 function circle(x,y,r,c,fill=c){
  if(!ctx){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.7"/>';return}
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.globalAlpha=1;ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.7;ctx.stroke();
 }
 function textAt(x,y,str,c,sz=11){
  if(!ctx){s+=label(x,y,str,c,"middle",sz);return}
  ctx.globalAlpha=1;ctx.fillStyle=c;ctx.font="italic "+sz+"px Georgia,serif";ctx.textAlign="center";ctx.fillText(str,x,y);
 }
 if(key==="eee201"){
  // CMOS inverter: the bubble identifies the p-channel gate.
  const high=sin(time*PI/2+PI/4)>0,up=high?violet:gold,down=high?mint:violet;
  const wave=(x,y,sign,col)=>{
   const samples=dots(0,88,180).map(k=>[x+k,y-sign*15*Math.tanh(11*sin(((k-(sign>0?88:0))/60+time/4)*TAU+PI/4))]);
   stroke([[x,y],[x+88,y]],col,.8,.55);stroke(samples,col,2.15);
  };
  stroke([[80,104],[118,104],[118,61],[139,61]],mint,2);
  stroke([[118,104],[118,147],[143,147]],mint,2);
  for(const [y,c,d] of [[61,up,-1],[147,down,1]]){
   stroke([[144,y-15],[144,y+15]],mint,2.3);
   stroke([[151,y-19],[151,y+19]],c,3.6);
   stroke([[151,y-13],[177,y-13],[177,y-(d===-1?36:43)]],c,2);
   stroke([[151,y+13],[177,y+13],[177,y+(d===1?32:43)]],c,2);
   if((d<0)!==high){
    const f=(time*1.3)%1;
    if(ctx)circle(151,y+13*(2*f-1),2.1,white);
   }
  }
  circle(139,61,4.2,mint,"#272445");circle(118,104,2,mint);
  stroke([[162,25],[192,25]],violet,2.1);
  for(let k=0;k<3;k++)stroke([[161+5*k,179+5*k],[193-5*k,179+5*k]],violet,1.9);
  stroke([[177,104],[244,104]],gold,2);
  circle(177,104,2.7,gold);circle(80,104,2.25,mint);circle(244,104,2.25,gold);
  wave(-13,104,1,mint);wave(249,104,-1,gold);
  if(ctx){
   textAt(177,18,"VDD",white);textAt(44,81,"Vin",mint,13);textAt(292,81,"Vout",gold,13);
   textAt(203,65,"PMOS",up);textAt(203,151,"NMOS",down);
  }
 }else if(key==="cos203"){
  // Orthogonal transverse components of a plane wave with equal phase.
  const base=x=>[x,132-.18*x],f=x=>sin(.043*x-1.9*time-.6);
  const E=x=>[x,base(x)[1]-66*f(x)],H=x=>[x+38*f(x),base(x)[1]+32*f(x)];
  const xs=dots(14,311,200);
  for(const [P,c] of [[H,mint],[E,gold]]){
   for(let i=0;i<xs.length-1;i+=2){
    const a=xs[i],b=xs[i+2];
    stroke([base(a),P(a),P(b),base(b)],c,.36,.095,c);
   }
   for(const x of dots(14,311,38)){
    const [u,v]=P(x),[a,b]=base(x);
    stroke([[a,b],[u,v]],c,1.15,.7);
    if(abs(f(x))>.35){
     const h=atan2(v-b,u-a),dx=4*cos(h),dy=4*sin(h);
     stroke([[u-dx-.48*dy,v-dy+.48*dx],[u,v],[u-dx+.48*dy,v-dy-.48*dx]],c,1.1,.85);
    }
   }
   stroke(xs.map(P),c,2.1);
  }
  stroke([base(-3),base(331)],white,1.2,.86);stroke([[322,70],base(331),[324,80]],white,1.5);
  if(ctx){
   textAt(61,33,"E",gold,15);textAt(240,169,"H",mint,15);textAt(331,65,"z",white,13);
  }
 }else if(key==="mth201"){
  // Fixed edges, two eigenmodes with angular frequencies proportional to sqrt(m²+n²).
  const mode1=55*cos(1.24*time),mode2=19*cos(1.24*sqrt(5/2)*time+.25);
  const point=(u,v,flat=false)=>{
   const z=flat?0:mode1*sin(PI*u)*sin(PI*v)+mode2*sin(2*PI*u)*sin(PI*v);
   return [12+183*u+136*v,112-67*u+65*v-z];
  };
  for(const i of dots(0,1,10)){
   stroke([point(0,i,true),point(1,i,true)],gold,.68,.28);
   stroke([point(i,0,true),point(i,1,true)],gold,.68,.28);
  }
  for(let j=0;j<=27;j++){
   const r=j/27;
   stroke(dots(0,1,61).map(x=>point(x,r)),j%9===0?white:gold,j%9?1:1.65,.58+.31*r);
   stroke(dots(0,1,61).map(y=>point(r,y)),j%9===0?mint:blue,j%9?.95:1.45,.64+.15*r);
  }
  for(const p of [[0,0],[0,1],[1,0],[1,1]])circle(...point(...p),2.6,white);
  if(ctx){
   stroke([point(.5,.5,true),point(.5,.5)],white,.95,.73);
   circle(...point(.5,.5),2.8,white);
   textAt(271,152,"u(x, y, t)",gold,13);
  }
 }else if(key==="practice"){
  // Five study subjects, shown as a set of index cards.
  const rot=(x,y,a,dx,dy)=>[201+x*cos(a)-y*sin(a)+dx,103+x*sin(a)+y*cos(a)+dy];
  for(const [a,dx,dy,ink,fill] of [[-.28,-47,1,mint,"#123c40"],[.24,46,-1,gold,"#44403c"],[.016,0,0,blue,"#1d354c"]]){
   const trace=(pts,c=ink,w=1.9,f="none")=>stroke(pts.map(([x,y])=>rot(x,y,a,dx,dy)),c,w,1,f);
   trace([[-55,-67],[-48,-74],[50,-74],[56,-68],[56,68],[50,74],[-48,74],[-55,67],[-55,-67]],ink,1.75,fill);
   for(let i=0;i<5;i++)trace([[-38,-47+i*24],[37,-47+i*24]],ink,1.35);
  }
  for(let i=0;i<3;i++){
   const y=80+i*32;
   stroke([[160,y-10],[187,y-10],[187,y+9],[160,y+9],[160,y-10]],"#1d354c",2,1,"#1d354c");
   stroke([[158,y],[165,y+6],[177,y-8]],i===2?gold:mint,2.5);
  }
 }
 return s;
}
