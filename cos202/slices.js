"use strict";
// Height is magnitude. Each colored section is calculated from the same function as its 2D plot.
(() => {
 function surface(w,dt,c){
  const size=min(1.12,w/540),h=225*size,mid=w/2;
  const bounds=dt?[.8,1.45]:[-.3,1.3],base=dt?1:0;
  const lim=dt?PI:4;
  const gain=dt?(r,t)=>r/hypot(r*cos(t)-.6,r*sin(t)):
   (s,u)=>2/(hypot(s+.5,u+2)*hypot(s+.5,u-2));
  const map=(r,t,z)=>{
   if(dt){
    const x=r*cos(t),y=r*sin(t);
    return [mid+size*144*x,size*(159-34*y-30*z)];
   }
   return [mid+size*(48*t+45*(r-.5)),size*(195-42*(r+.3)-29*z)];
  };
  let g="";
  const section=(r,ground=false)=>dots(-lim,lim,160).map(t=>map(r,t,ground?0:gain(r,t)));
  const plane=(ps,col,width=1,dash=false)=>poly(ps,col,width,dash);
  const boundsLine=(u,v,text,dx,dy)=>line(...u,...v,D,1.25)+label(v[0]+dx,v[1]+dy,text,K);
  if(dt){
   g+=boundsLine([mid-220*size,159*size],[mid+222*size,159*size],"Re",12,4);
   g+=boundsLine([mid,215*size],[mid,88*size],"Im",12,2);
  }else{
   g+=boundsLine(map(bounds[0],-4,0),map(bounds[0],4.4,0),"ω",9,4);
   g+=boundsLine(map(bounds[0],-4,0),map(bounds[1]+.3,-4,0),"σ",0,-7);
  }
  g+=plane(section(base,true),B,1.35,true)+plane(section(c,true),A,1.7);
  const rings=dots(...bounds,16);
  g+='<g opacity=".46">';
  for(const r of rings)g+=plane(section(r),"var(--axis)",1);
  for(const t of dots(-lim,lim,dt?44:40))g+=plane(rings.map(r=>map(r,t,gain(r,t))),"var(--axis)",.9);
  g+='</g>';
  for(const t of dt?[-PI,-PI/2,0,PI/2]:[-4,-2,0,2,4]){
   const u=map(c,t,0),v=map(c,t,gain(c,t));
   g+=line(...u,...v,A,1.2,true)+dot(...u,A,2);
  }
  if(c!==base)g+=plane(section(base),B,1.6,true);
  g+=plane(section(c),A,2.5);
  const pt=dt?0:2;
  g+=dot(...map(c,pt,gain(c,pt)),C,3.5);
  const p=plot(w,141,[-lim,lim],[0,dt?4.4:5.4],dt?piTicks:[-4,-2,0,2,4],dt?[0,2,4]:[0,2,5],dt?"Ω":"ω","沿选定路径读取的幅度谱");
  p.curve(t=>gain(base,t),B,1.75,true);
  p.curve(t=>gain(c,t),A,2.45);
  p.dot(pt,gain(c,pt),C,3.5);
  return legend(["当前切片",A],[dt?"单位圆 r = 1":"虚轴 σ = 0",B,true],["同一观测点",C])
   +svg(w,h,g,dt?"Z 变换幅值曲面与圆周截线":"拉普拉斯变换幅值曲面与固定实部的截线")
   +p.end()+readout((dt?"Ω = 0":"ω = 2")+" 处，曲面高度为 <b>"+fmt(gain(c,pt),3)+"</b>。"+(c===base?(dt?"半径为 1 时，截线落在单位圆上，下图就是原序列的 DTFT 幅度谱。":"实部为 0 时，截线落在虚轴上，下图就是原信号的 CTFT 幅度谱。"):(dt?"半径越接近 0.6，圆周离极点 z = 0.6 越近，正实轴附近的峰就越高。":"实部越接近 −0.5，截线就越靠近两个极点，两个峰也越高。")));
 }
 define("ct-surface",9,"拉普拉斯变换在虚轴上的傅里叶频谱","对 $x(t)=e^{-0.5t}\\sin(2t)u(t)$ 做拉普拉斯变换，用曲面高度表示变换结果的模。移动实部为 $\\sigma$ 的截线，下图会画出这条线上的高度。把 $\\sigma$ 调到 0，沿虚轴读出的就是傅里叶幅度谱。",[
  rg("切片实部 σ",-.3,1.3,.05,0)
 ],(w,s)=>surface(w,false,s));
 define("dt-surface",16,"Z 变换在单位圆上的 DTFT","曲面的高度表示 $x[n]=0.6^n u[n]$ 的 Z 变换的模。用半径为 $r$ 的圆筒截取曲面，再把截线按角度 $\\Omega$ 展开，就得到下图。把 $r$ 调到 1，沿单位圆读出的就是 DTFT 幅度谱。",[
  rg("圆筒半径 r",.8,1.45,.05,1)
 ],(w,r)=>surface(w,true,r));
})();
