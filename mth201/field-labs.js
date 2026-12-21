"use strict";
// Local drawing helpers. Screen space has y down, mathematical space has y up.
const mthDraw = (() => {
 const round=(x,d=2)=>fmt(abs(x)<.5*10**(-d)?0:x,d);
 const polar=(r,t)=>[r*cos(t),r*sin(t)];
 const arc=(r,s=0,e=TAU,o=[0,0],n=88)=>dots(s,e,n).map(t=>[o[0]+r*cos(t),o[1]+r*sin(t)]);
 const shift=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]);
 const mul=(a,k)=>a.map(x=>x*k);
 function fill(points,color=A,opacity=.15,stroke="none",width=1){
  return '<polygon points="'+points.map(([x,y])=>sn(x)+','+sn(y)).join(" ")+'" fill="'+color+'" fill-opacity="'+opacity+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
 }
 function arrow(p,q,color=A,width=2,head=7,dash=false){
  const [x,y]=p,[xx,yy]=q,len=hypot(xx-x,yy-y);
  if(len<.25)return dot(x,y,color,max(1,width*.6));
  const dx=(xx-x)/len,dy=(yy-y)/len,L=min(head,len*.68),H=L*.51;
  const X=xx-L*dx,Y=yy-L*dy;
  return line(x,y,xx-L*.74*dx,yy-L*.74*dy,color,width,dash)+fill([q,[X-H*dy,Y+H*dx],[X+H*dy,Y-H*dx]],color,1);
 }
 // Isometric maps use a fixed scale so a unit vector stays the same length in x/y.
 function frame(w,title,limits=[-2,2,-1.45,1.45],opts={}){
  const [left,right,bottom,top]=limits, h=opts.h||min(306,Math.round(w*.58+40));
  const u=min((w-36)/(right-left),(h-28)/(top-bottom)), cx=w/2-u*(left+right)/2,cy=h/2+u*(bottom+top)/2;
  const xy=([x,y])=>[cx+u*x,cy-u*y];
  let s="";
  const a={
    w,h,u,xy,
    add:v=>s+=v,
    path:(ps,c=A,n=2,d=false)=>s+=poly(ps.map(xy),c,n,d),
    shape:(ps,...args)=>s+=fill(ps.map(xy),...args),
    point:(p,...args)=>s+=dot(...xy(p),...args),
    arr:(p,q,...args)=>s+=arrow(xy(p),xy(q),...args),
    seg:(p,q,c=G,n=1,d=false)=>s+=line(...xy(p),...xy(q),c,n,d),
    text:(p,str,c=D,dx=0,dy=4,align="middle",size=12)=>{const [x,y]=xy(p);s+=label(x+dx,y+dy,str,c,align,size)},
    done:()=>svg(w,h,s,title)
  };
  if(opts.grid){
   const g=opts.grid;
   for(let x=Math.ceil(left/g)*g;x<right+1e-6;x+=g)a.seg([x,bottom],[x,top]);
   for(let y=Math.ceil(bottom/g)*g;y<top+1e-6;y+=g)a.seg([left,y],[right,y]);
  }
  if(opts.axis){
   const [X,Y]=Array.isArray(opts.axis)?opts.axis:["x","y"];
   a.arr([left,0],[right,0],"var(--axis)",1.1,6);a.text([right,0],X,K,8,4);
   a.arr([0,bottom],[0,top],"var(--axis)",1.1,6);a.text([0,top],Y,K,-10,5);
  }
  return a;
 }
 const proj=([x,y,z])=>[y*.90-x*.53,-y*.26-x*.44+z*.90];
 function ellipse(r,z=0,lo=0,hi=TAU){
  return arc(r,lo,hi).map(([x,y])=>proj([x,y,z]));
 }
 function axes3(f,n=1.4){
  [[n,0,0],[0,n,0],[0,0,n]].forEach((v,i)=>{
   const p=proj(v);f.arr(mul(p,-.27),p,"var(--axis)",1.1,6);f.text(p,"xyz"[i],K,[-9,9,9][i],[4,4,-3][i]);
  });
 }
 const z=[0,0];
 const result=(figure,items,status)=>legend(...items)+figure+readout(status);
 const lab=(id,n,title,guide,controls,draw)=>define("m-"+id,n,title,guide,controls,draw);
 const deg=(name,val=45,lo=0,hi=360,step=5)=>rg(name,lo,hi,step,val,"°",true);
 const angle=d=>d*PI/180;

 const mark=(name,a,b,v)=>rg(name,a,b,1,v,"",true);
 return {round,polar,arc,shift,mul,fill,arrow,frame,proj,ellipse,axes3,z,result,lab,deg,angle,mark};
})();

(() => {
 const {round:r,polar,arc,shift,mul,arrow,frame,proj,ellipse,axes3,z,result,lab,deg,angle,mark}=mthDraw;
 const unit=(a)=>mul(a,1/hypot(...a));
 const along=(f,points,c,i=.6,w=1.8)=>{const k=Math.floor((points.length-1)*i);f.arr(points[max(0,k-3)],points[k+1],c,w,8)};
 const paths=(f,p,c=A,w=2,d=false)=>f.path(p.map(proj),c,w,d);
 const circle3=(f,R,Z,c=A,w=1.8,d=false)=>f.path(ellipse(R,Z),c,w,d);
 const orient=opt("走向",["逆时针","顺时针"]);
 const side=opt("法向",["向上","向下"]);

 lab("projection",1,"把力分解到位移方向","让夹角越过 90°。沿水平轴的投影会掉头，功也会变号。图中水平位移固定为 2 m。",[deg("力与位移的夹角",50,0,180),rg("力的大小",1,5,.25,4," N")],(w,d,F)=>{
  const a=angle(d),p=polar(F,a),q=[p[0],0],f=frame(w,"力向量及其沿水平位移的正交投影",[-5.35,5.35,-1.2,5.5],{grid:1});
  f.seg([-5.2,0],[5.2,0],D,1.1);f.shape([z,p,q],A,.08);
  f.path(arc(.8,0,a),B,1.8);f.seg(p,q,D,1.4,true);f.arr(z,p,A,2.8,10);f.arr(z,q,C,3,10);
  f.arr([0,-.75],[2,-.75],B,2.4,9);f.text([2,-.75],"2 m",B,8,4,"start");
  f.point(z,K,2.4);f.point(p,A,3);
  return result(f.done(),[["力 F",A],["平行分量",C],["位移",B]],'沿位移方向的力 <b>'+r(p[0])+' N</b>　做功 <b>'+r(2*p[0])+' J</b>');
 });
 lab("torque",1,"扳手的力臂与转矩","旋钮固定在左端。虚线是力的作用线，转轴到虚线的垂距就是力臂。转矩以逆时针为正。",[deg("施力方向",65),rg("扳手长度",10,40,1,25," cm"),rg("施力",2,20,1,12," N")],(w,d,L,F)=>{
  const t=angle(d),p=[L,0],v=polar(1,t),q=shift(p,v,-L*cos(t)),f=frame(w,"扳手、力的作用线及垂直力臂",[-12,63,-25,25]);
  const tail=t=>shift(p,v,min(48,24/max(.01,abs(v[1])),(v[0]*t>0?62-L:L+11)/max(.01,abs(v[0])))*t);
  f.seg(tail(-1),tail(1),B,1.35,true);
  f.seg(z,p,D,9);f.seg(z,p,G,4);f.point(z,K,7,true);f.point(z,K,2);f.arr(p,shift(p,v,F),A,3,10);f.point(p,A,3);
  f.seg(z,q,C,2.5);f.point(q,C,3,true);
  if(hypot(...q)>6&&abs(cos(t))>.16){
   const a=mul(unit(q),-2.4),b=mul(v,(cos(t)>0?1:-1)*2.4);f.path([shift(q,a),shift(shift(q,a),b),shift(q,b)],C,1.3);
  }
  const M=L*F*sin(t)/100;
  return result(f.done(),[["施力",A],["作用线",B,true],["力臂",C]],"力臂 "+r(abs(L*sin(t)))+" cm　转矩 <b>"+r(M)+" N·m</b>　"+(abs(M)<1e-6?"没有转动趋势":M>0?"逆时针":"顺时针"));
 });
 lab("sphere",1,"球坐标的两个角从哪里量","半径末端的点在球面上。改变极角 φ，观察水平截圆半径和高度。改变方位角 θ，点沿同一条纬圈移动。",[deg("极角 φ",55,0,180),deg("方位角 θ",40),rg("半径 ρ",1,3,.25,2)],(w,d,b,R)=>{
  const t=angle(d),a=angle(b),u=sin(t),h=cos(t),p=[...polar(u,a),h],q=[p[0],p[1],0],f=frame(w,"球面经纬线、半径及点在水平面上的投影",[-1.47,1.47,-1.14,1.27]);
  for(const v of [-.75,-.5,-.25,0,.25,.5,.75])circle3(f,sqrt(1-v*v),v,v?G:D,1.05,!v);
  for(const v of dots(0,PI,6).slice(1))paths(f,dots(0,TAU,72).map(s=>[...polar(sin(s),v),cos(s)]),G,1);
  axes3(f,1.33);f.path(ellipse(u,h),A,1.9);f.seg(proj(q),proj(p),C,1.9,true);f.seg(z,proj(q),B,2.1);
  f.path(ellipse(.38,0,0,a),B,2.5);paths(f,dots(0,t,40).map(s=>[...polar(.55*sin(s),a),.55*cos(s)]),C,2.3);
  f.arr(z,proj(p),A,2.8,9);f.point(proj(p),A,4.5);f.point(proj(q),B,2.4);
  return result(f.done(),[["球面位置",A],["水平投影与 θ",B],["高度与 φ",C]],"坐标 <b>("+mul(p,R).map(v=>r(v)).join(", ")+")</b>　到 z 轴距离 "+r(R*u)+(abs(u)<1e-7?"　轴上 θ 不唯一":"　图按半径归一化"));
 });
 lab("tangent",1,"同一椭圆可以反向走","沿参数曲线走一圈。实心点标出位置，箭头沿速度方向绘制。切线随点移到左右端时应竖直。",[orient,deg("参数 t",35),rg("水平半轴 a",1,3,.2,2)],(w,m,d,a)=>{
  const s=m?-1:1,t=s*angle(d),p=[a*cos(t),sin(t)],v=[-s*a*sin(t),s*cos(t)],f=frame(w,"椭圆参数化和当前位置的切向量",[-3.4,3.4,-2,2],{axis:true,grid:1});
  f.path(arc(1).map(([x,y])=>[a*x,y]),B,2,true);f.path(dots(0,t,100).map(x=>[a*cos(x),sin(x)]),A,2.7);
  f.seg(shift(p,unit(v),-.98),shift(p,unit(v),.98),D,1.4,true);
  f.arr(p,shift(p,v,.29),C,2.5,8);f.point(p,A,4);
  return result(f.done(),[["已经走过",A],["整条椭圆",B,true],["切向速度",C]],"位置 ("+p.map(v=>r(v)).join(", ")+")　速度 <b>("+v.map(x=>r(x)).join(", ")+")</b>　速率 "+r(hypot(...v)));
 });
 lab("helix",1,"把一圈螺线展开成直角三角形","左图绕圆柱爬升，右图把柱面沿母线展开。已走过的两段实线等长，左右图分别缩放。调到零升距，长度就回到圆周长。",[rg("圆柱半径 R",.5,2,.1,1),rg("一圈升高 H",0,6,.25,4),deg("已走角度",270)],(w,R,H,d)=>{
  const t=angle(d),p=x=>proj([...polar(R,x),H*x/TAU-H/2]),f=frame(w,"螺线及展开后的勾股关系",[-5.8,5.8,-4.1,4.1],{h:min(w*.61,276)});
  const L=[-3.1,0],v=x=>shift(L,p(x)),g=TAU*R,k=min(5/g,5/max(1,H)),a=[.24,-H*k/2],b=shift(a,[g*k,0]),c=shift(b,[0,H*k]);
  for(const h of [-H/2,H/2])f.path(ellipse(R,h).map(q=>shift(q,L)),G,1.5);
  [0,PI/2,PI,3*PI/2].forEach(a=>f.seg(shift(L,proj([...polar(R,a),-H/2])),shift(L,proj([...polar(R,a),H/2])),G,1));
  f.path(dots(0,TAU,100).map(v),D,1.4,true);f.path(dots(0,t,100).map(v),A,2.5);f.point(v(t),C,4);
  f.shape([a,b,c],B,.08);f.seg(a,b,B,2);f.seg(b,c,C,2);f.seg(a,c,D,1.4,true);const q=shift(a,[g*k,H*k],d/360);f.seg(a,q,A,2.6);f.point(q,C,3.8);
  f.text(shift(a,[g*k/2,0]),"2πR",B,0,17);if(H>.5)f.text(shift(b,[0,H*k*.5]),"H",C,10,4);
  return result(f.done(),[["已走弧长",A],["圆周长",B],["升高",C]],"弧长 <b>"+r(hypot(g,H)*d/360)+"</b>　整圈 "+r(hypot(g,H))+"　实际升高 "+r(H*d/360));
 });

 // W02. Show the connection between local partial derivatives and geometry.
 lab("gradient",2,"在等高线上看最速上升方向","标量场 f=x²+2y²。移动取样点，观察过该点的等高线和梯度方向。箭头按固定比例缩短。",[rg("位置 x",-1.5,1.5,.1,1),rg("位置 y",-1,1,.1,.7)],(w,x,y)=>{
  const p=[x,y],v=[2*x,4*y],f=frame(w,"椭圆等高线、切线与法向梯度",[-2.7,2.7,-1.85,1.85],{axis:true,grid:.5});
  const curve=q=>arc(sqrt(q)).map(([x,y])=>[x,y/Math.SQRT2]);
  for(const q of [.25,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,6])f.path(curve(q),G,1.3);
  const val=x*x+2*y*y;
  if(val>0){
   const t=unit([-v[1],v[0]]);
   f.path(curve(val),A,2.3);f.seg(shift(p,t,-.7),shift(p,t,.7),B,1.9,true);f.arr(p,shift(p,v,.19),C,2.8,9);
  }
  f.point(p,K,3.4);
  return result(f.done(),[["过点等高线",A],["切线",B,true],["梯度",C]],"f = "+r(val)+"　∇f = <b>("+r(v[0])+", "+r(v[1])+")</b>　"+(val?"最大变化率 "+r(hypot(...v)):"原点梯度为零，没有唯一最速方向"));
 });
 lab("direction",2,"方向导数是带正负号的投影","令 f=x²+2y²，点固定在 (1,1)，梯度为 (2,4)。角度从正 x 轴逆时针量起。试着找到方向导数接近 0 的两个方向。",[deg("单位方向角",40,0,360,1)],(w,d)=>{
  const u=polar(1,angle(d)),v=[2,4],val=u[0]*2+u[1]*4,p=mul(u,val),f=frame(w,"梯度投影到指定方向以及单位方向箭头",[-5.05,5.05,-4.9,4.9],{axis:true});
  f.path(arc(sqrt(20)),G,1.6);f.seg(mul(u,-4.8),mul(u,4.8),D,1.1,true);f.seg(v,p,C,1.4,true);
  f.arr(z,v,A,2.7,9);f.arr(z,p,C,3.2,8);f.arr(z,u,B,3.3,8);f.point(p,C,2.8);f.point(z,K,2.2);
  return result(f.done(),[["梯度",A],["单位方向",B],["投影",C]],"方向导数 <b>"+r(val,3)+"</b>　最大值 "+r(sqrt(20),3)+"　"+(abs(val)<.05?"接近等值线切向":val>0?"沿此方向上升":"沿此方向下降"));
 });
 lab("plane",2,"切平面的倾斜与法向量","网格平面为 z=ax+by，中心在原点。调节两个斜率，再翻转法向。法向箭头在三维空间中始终为单位长度，在投影图中长度会变。",[side,rg("斜率 a",-1,1,.1,.5),rg("斜率 b",-1,1,.1,-.3)],(w,m,a,b)=>{
  const f=frame(w,"倾斜平面、两条切线和单位法向",[-2.2,2.2,-1.95,1.95]),v=(x,y)=>proj([x,y,a*x+b*y]),n=mul(unit([-a,-b,1]),m?-1:1);
  axes3(f,1.65);
  const R=.75;
  f.shape([v(-R,-R),v(R,-R),v(R,R),v(-R,R)],A,.17,A,1.8);
  for(const s of dots(-R,R,6)){f.seg(v(-R,s),v(R,s),A,.7);f.seg(v(s,-R),v(s,R),A,.7)}
  f.arr(z,v(R,0),B,2.1,7);f.arr(z,v(0,R),B,2.1,7);f.arr(z,proj(n),C,2.8,10);f.point(z,K,2.5);
  return result(f.done(),[["切平面",A],["坐标切向",B],["单位法向",C]],"单位法向 <b>("+n.map(x=>r(x)).join(", ")+")</b>　两次点乘均为 0");
 });
 function gridField(f,fn,scale=.16){
  for(const x of dots(-1.7,1.7,8))for(const y of dots(-1.1,1.1,6)){
   const p=[x,y],v=fn(x,y),d=min(scale,.32/max(.01,hypot(...v)));
   if(hypot(...v)<1e-6)f.point(p,D,1);else f.arr(shift(p,v,-d*.5),shift(p,v,d*.5),B,1.2,4);
  }
 }
 lab("div",2,"四条边的流量相加","平面场 F=(ax,by)。粗箭头表示各边的法向流量，箭头指向盒外为正。改变矩形宽度，检查净流量除以面积后是否仍为 a+b。",[rg("横向系数 a",-2,2,.25,1.5),rg("纵向系数 b",-2,2,.25,-.5),rg("半宽 h",.3,1.2,.1,.8)],(w,a,b,h)=>{
  const f=frame(w,"矩形四条边的外向流量以及平面流场",[-2.2,2.2,-1.45,1.45]);
  gridField(f,(x,y)=>[a*x,b*y]);f.shape([[-h,-.6],[h,-.6],[h,.6],[-h,.6]],A,.065,K,1.7);
  for(const q of [-1,1])for(const v of [-.55,0,.55]){
   const x=q*h,y=q*.6;
   f.arr([x,v*.6],[x*(1+.26*a),v*.6],a>=0?A:C,2.4,7);
   f.arr([v*h,y],[v*h,y*(1+.4*b)],b>=0?A:C,2.4,7);
  }
  return result(f.done(),[["速度方向",B],["向外",A],["向内",C]],"净流量 "+r(2.4*h*(a+b),3)+" ÷ 面积 "+r(2.4*h)+" = <b>"+r(a+b)+"</b>　"+(a+b>0?"源":a+b<0?"汇":"进出相抵"));
 });
 lab("laplace",2,"从两条截线读出拉普拉斯","观察曲面 f=ax²+by² 在原点的两个正交截面。把 b 调为 −a，看看方向曲率相反时会发生什么。",[rg("系数 a",-2,2,.25,1.5),rg("系数 b",-2,2,.25,-1.5)],(w,a,b)=>{
  const p=plot(w,235,[-1.1,1.1],[-2.2,2.2],[-1,-.5,0,.5,1],[-2,-1,0,1,2],"s","两个坐标方向的抛物线截面");
  p.curve(x=>a*x*x,A,2.8,false,-1,1);p.curve(x=>b*x*x,B,2.4,true,-1,1);p.dot(0,0,C,3.8);
  return result(p.end(),[["x 轴截线",A],["y 轴截线",B,true]],"Δf = "+r(2*a)+" + ("+r(2*b)+") = <b>"+r(2*(a+b))+"</b>　"+(a+b===0?"调和函数":a+b>0?"曲率和为正":"曲率和为负"));
 });
 lab("radpower",2,"同一个幂函数在哪一维调和","令 h(r)=rᵖ，r 是到原点的距离。保持 p=−1，切换维数比较拉普拉斯。图中不含奇点，纵轴随函数范围调整。",[opt("维数 d",["二维","三维"],1),rg("指数 p",-2,3,.5,-1),rg("半径 r",.6,2.5,.05,1.1,"",true)],(w,m,n,t)=>{
  const h=x=>x**n,lap=x=>n*(n+m)*x**(n-2),values=[h(.6),h(2.5),lap(.6),lap(2.5)];
  const hi=Math.ceil(max(1,...values)),lo=Math.floor(min(0,...values)),k=.08*(hi-lo);
  const p=plot(w,221,[.6,2.5],[lo-k,hi+k],[.6,1,1.5,2,2.5],lo<0?[lo,0,hi]:[0,hi/2,hi],"r","相同幂函数在不同维数下的拉普拉斯");
  p.seg(t,lo,t,hi,C,1.4,true);p.curve(h,A,2.6);p.curve(lap,B,2.2,true);p.dot(t,h(t),A,3.4);p.dot(t,lap(t),B,3.4);
  return result(p.end(),[["h",A],["Δh",B,true],["取样点",C,true]],"h = "+r(h(t),4)+"　Δh = <b>"+r(lap(t),4)+"</b>　"+(n*(n+m)===0?"在 r &gt; 0 上调和":"不调和"));
 });
 lab("curl",2,"局部旋转与拉伸能分开","观察 F=(ax−ωy,ωx+ay)。转动系数改变小桨的转速，伸缩系数改变净流出。箭头长度为便于辨认做了截断。",[rg("角速度 ω",-2,2,.25,1),rg("伸缩率 a",-1.5,1.5,.25,.25),rg("时间 t",0,6,.05,.6," s",true)],(w,o,a,t)=>{
  const f=frame(w,"绕原点旋转及各向均匀伸缩的小桨",[-2.12,2.12,-1.5,1.5]);gridField(f,(x,y)=>[a*x-o*y,o*x+a*y]);
  const u=o*t;
  f.path(arc(.48),G,1.4);
  for(let i=0;i<4;i++){
   const q=u+i*PI/2;f.shape([polar(.1,q),polar(.34,q+.22),polar(.5,q),polar(.34,q-.22)],i?A:C,.84,i?A:C,1.1);
  }
  f.point(z,K,3);if(o){
   const points=arc(.67,u-.98*Math.sign(o),u,z,20);f.path(points,C,2);f.arr(points[15],points[20],C,1.8,7);
  }
  return result(f.done(),[["流场",B],["小桨",A],["标记叶片",C]],"旋度 z 分量 <b>"+r(2*o)+"</b>　局部角速度 "+r(o)+" rad/s　散度 "+r(2*a));
 });

 // W03. All reported integrals below have a closed form.
 lab("work",3,"弧长与功对反向的不同反应","沿半径 R 的圆弧，在 F=(−y,x) 中行走。切换走向，比较已走路程与积累的功。场的大小沿圆周恒为 R。",[orient,rg("半径 R",.5,1.5,.1,1.1),deg("已走角度",135)],(w,m,R,d)=>{
  const f=frame(w,"圆周上的切向场与指定行进方向",[-2.4,2.4,-1.9,1.9],{axis:true}),t=(m?-1:1)*angle(d),p=polar(R,t),a=polar(1,t+PI/2);
  for(const q of dots(0,TAU,14).slice(1)){
   const s=polar(R,q),v=polar(.23*R,q+PI/2);f.arr(shift(s,v,-.5),shift(s,v,.5),B,1.6,5);
  }
  f.path(arc(R),G,1.2);f.path(arc(R,0,t),A,2.8);f.arr(p,shift(p,a,(m?-1:1)*.62),C,2.8,8);
  f.point([R,0],A,3.2,true);f.point(p,C,3.6);
  return result(f.done(),[["走过的弧",A],["场方向",B],["运动方向",C]],"路程 "+r(abs(t)*R)+"　做功 <b>"+r(t*R*R)+"</b>　"+(m?"逆着力走":"顺着力走"));
 });
 lab("coil",3,"螺线上的功由哪两部分组成","从 (2,0,0) 沿 r=(2 cos t,2 sin t,t) 前进。右侧分别统计绕轴做功与竖直分量做功。改变竖直系数 k。",[rg("竖直系数 k",-2,2,.25,1),deg("参数 t",155,0,180,1)],(w,k,d)=>{
  const t=angle(d),X=w*.245,Y=134,S=min(30,w*.068),P=(a,h=a)=>{const [x,y]=proj([2*cos(a),2*sin(a),h-1.5]);return [X+S*x,Y-S*y]};
  let s=poly(dots(0,TAU,72).map(q=>P(q,0)),G,1.4);
  for(const a of [0,PI*.5,PI])s+=line(...P(a,0),...P(a,PI),G,1);
  s+=poly(dots(0,PI,72).map(x=>P(x)),D,1.5,true)+poly(dots(0,t,72).map(x=>P(x)),A,2.7)+line(...P(t),...P(t,0),C,1.5,true)+dot(...P(t),C,4);
  const x0=w*.65,x1=w-18,h=84,u=(x1-x0)/13;
  [["绕轴",4*t,B],["竖直",k*t*t*.5,C],["总功",4*t+k*t*t*.5,A]].forEach(([name,v,c],i)=>{
   const y=h+47*i,n=v*u*.55;
   s+=label(x0-9,y-11,name,K,"end")+box(min(x0,x0+n),y-6,abs(n),12,c,.72,2)+label(x0,y-12,r(v),c,"start");
  });
  s+=line(x0,81,x0,191,D,1);
  return result(svg(w,236,s,"螺线上的位置与分项做功柱状图"),[["路径",A],["绕轴",B],["竖直",C]],"F=(−y,x,kz)　W = 4t + kt²/2 = <b>"+r(4*t+k*t*t/2)+"</b>");
 });
 lab("path",3,"同一对端点的三条路径","比较从 (0,0) 到 (1,1) 的三条路。选择 x dy 或 y dx，再切换到它们的和，检查是否与路径有关。",[opt("积分形式",["x dy","y dx","x dy + y dx"]),opt("路径",["先水平","对角线","先竖直"],1),rg("进度",0,100,1,70,"%",true)],(w,m,j,t)=>{
  const f=frame(w,"单位正方形内三条不同路线的积分",[-.25,1.3,-.23,1.22],{axis:true,grid:.25});
  const u=t/100,route=[x=>[min(2*x,1),max(0,2*x-1)],x=>[x,x],x=>[max(0,2*x-1),min(2*x,1)]],p=route[j](u);
  const integral=(i,v)=>{const [x,y]=route[i](v);return m===2?x*y:i===1?v*v/2:i===m?max(0,2*v-1):0};
  for(const fn of route)f.path([z,fn(.5),fn(1)],B,1.8,true);
  f.path([z,route[j](min(.5,u)),p],A,3.4);f.point(p,C,4.5);f.point([1,1],B,3.3,true);
  f.text([1,1],"(1, 1)",K,0,-10);f.text(z,"0",D,-9,15);
  return result(f.done(),[["已走",A],["备选路径",B,true],["当前位置",C]],"当前积分 <b>"+r(integral(j,u),3)+"</b>　三条完整路径依次为 "+[0,1,2].map(i=>r(integral(i,1))).join("、"));
 });
 lab("potential",3,"改变路径，势差仍由端点决定","势函数 Φ=x²+y²。沿两段折线经过可移动中间点，观察两段功怎样此消彼长。虚线同心圆为等势线。",[rg("中间点 x",-1.2,1.2,.1,0),rg("中间点 y",-1.2,1.2,.1,1)],(w,x,y)=>{
  const p=[-1,0],q=[1.5,0],a=[x,y],m=x*x+y*y,f=frame(w,"保守场等势线与通过中间点的两段路径",[-2.1,2.1,-1.8,1.8],{axis:true});
  for(const v of [.25,.5,1,1.5,2,2.25,2.75])f.path(arc(sqrt(v)),B,.9,true);
  f.arr(p,a,A,2.8,9);f.arr(a,q,A,2.8,9);f.point(p,K,3.2);f.point(q,K,3.2);f.point(a,C,4.4);
  f.text(p,"起",K,-8,-10,"end");f.text(q,"终",K,8,-10,"start");
  return result(f.done(),[["路径",A],["等势线",B,true],["中间点",C]],"第一段 "+r(m-1)+"　第二段 "+r(2.25-m)+"　总功 <b>1.25</b>");
 });
 lab("vortex",3,"绕过奇点才会留下环流","F=(−y,x)/(x²+y²) 在原点无定义。移动单位圆圆心，直到原点落在圆上，再继续向右。比较同一走向的环流。",[orient,rg("圆心横坐标",0,2,.05,.45,"",true)],(w,m,b)=>{
  const f=frame(w,"平面涡旋及包围或避开原点的定向单位圆",[-1.6,3.4,-1.7,1.7],{axis:true});
  for(const a of [.4,.8,1.2,1.6])for(const t of dots(0,TAU,Math.round(13*a)).slice(1)){
   const p=polar(a,t),d=polar(min(.3,.25/a),t+PI/2);f.arr(shift(p,d,-.5),shift(p,d,.5),B,1.25,4.6);
  }
  const a=arc(1,0,m?-TAU:TAU,[b,0]);
  f.shape(a,A,.07);f.path(a,A,2.4);along(f,a,A,.2,2.5);along(f,a,A,.7,2.5);
  f.point(z,C,5.3,true);f.point([b,0],A,2.4);
  return result(f.done(),[["积分曲线",A],["场方向",B],["奇点",C]],b===1?"曲线穿过奇点，通常意义下的积分<b>无定义</b>":b<1?"曲线包围奇点，环流 <b>"+(m?"−":"")+"2π</b>":"奇点在圆外，环流 <b>0</b>");
 });

 // W04. Distinguish actual area from signed vector area.
 lab("slice",4,"换积分次序时重新读上下限","在 y=x² 与 y=x 之间固定一个坐标。加粗的线段是内层积分区间，其长度就是上限减下限。",[opt("先积",["y","x"]),rg("固定值",0,1,.01,.4,"",true)],(w,m,t)=>{
  const f=frame(w,"由抛物线和直线围成的区间与水平或竖直切片",[-.14,1.27,-.14,1.16],{axis:true,grid:.25});
  const a=dots(0,1,80).map(x=>[x,x*x]),p=m?[t,t]:[t,t*t],q=m?[sqrt(t),t]:[t,t],v=m?[0,t]:[t,0];
  f.shape(a,A,.13);f.path(a,B,2.2);f.seg(z,[1,1],A,2.3);f.seg(v,p,C,1.4,true);f.seg(p,q,C,3.4);
  f.point(p,C,3.2);f.point(q,C,3.2);f.text([1,1],"(1, 1)",K,0,-10);
  return result(f.done(),[["y = x",A],["y = x²",B],["内层范围",C]],(m?"y":"x")+" = "+r(t)+" 时，<b>"+r(p[1-m],3)+" ≤ "+(m?"x":"y")+" ≤ "+r(q[1-m],3)+"</b>　长度 "+r(hypot(q[0]-p[0],q[1]-p[1]),3));
 });
 lab("polar",4,"极坐标中的面积因子 r","比较同一角宽、同一径向厚度的两个小扇环。内半径越大，扇环沿圆周的边越长。近似式取内侧半径。",[rg("内半径 r",.2,2.4,.1,1.5),rg("厚度 Δr",.05,.5,.05,.25),rg("角宽 Δθ",5,60,5,30,"°")],(w,R,h,d)=>{
  const t=angle(d),f=frame(w,"相同径向宽度与角度在不同半径下形成的两块扇环",[-.35,3.25,-.35,2.92],{axis:true});
  for(const a of dots(.5,3,5))f.path(arc(a,0,PI/2),G,1.2);
  for(const a of [0,t])f.seg(z,polar(3,a),D,1.1,true);
  const fan=q=>[...arc(q,0,t),...arc(q+h,t,0)];
  f.shape(fan(.2),B,.2,B,1.4);f.shape(fan(R),A,.22,A,1.6);f.path(arc(R,0,t),C,3.2);
  f.seg(polar(R,0),polar(R+h,0),K,3);f.point(z,K,2.5);
  return result(f.done(),[["所选扇环",A],["r = 0.2 对照",B],["弧长 rΔθ",C]],"近似 rΔrΔθ = "+r(R*h*t,4)+"　精确面积 <b>"+r((R+h/2)*h*t,4)+"</b>　Δθ = "+r(t,3)+" rad");
 });
 lab("board",4,"固定投影下的真实面积","底部正方形面积为 1，斜面 z=1+a(x−1/2) 覆盖同一投影。比较倾斜前后的面积和竖直通量。",[rg("斜率 a",-1.8,1.8,.1,.9)],(w,a)=>{
  const f=frame(w,"单位正方形与其上方的倾斜曲面",[-1.22,1.22,-.68,2.15]),corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],p=corners.map(([x,y])=>proj([x,y,0])),q=corners.map(([x,y])=>proj([x,y,1+a*x]));
  f.shape(p,B,.18,B,1.8);
  for(let i=0;i<4;i++)f.seg(p[i],q[i],D,1.2,true);
  f.shape(q,A,.2,A,1.9);
  for(const y of dots(-.5,.5,5))f.seg(proj([-.5,y,1-a/2]),proj([.5,y,1+a/2]),A,.85);
  f.arr(proj([0,0,1]),proj(shift([0,0,1],unit([-a,0,1]),.75)),C,2.6,8);
  return result(f.done(),[["实际面积",A],["投影面积",B],["向上法向",C]],"实际面积 <b>"+r(hypot(1,a),3)+"</b>　单位竖直场通量 <b>1</b>　法向竖直分量 "+r(1/hypot(1,a),3));
 });
 lab("flux",4,"只有法向分量能穿过曲面","取 z=ax，沿 y 方向宽度固定，投影面积为 1。粗实线是 xz 平面内的截线，虚线箭头为正法向，单位流速的方向从正 x 轴起量。",[side,rg("斜率 a",-1.5,1.5,.1,.6),deg("流向角",95)],(w,m,a,d)=>{
  const f=frame(w,"斜面的横截线、有向单位法向和速度投影",[-1.8,1.8,-1.65,1.65],{axis:["x","z"]});
  const v=polar(1,angle(d)),n=mul(unit([-a,1]),m?-1:1),k=n[0]*v[0]+n[1]*v[1],p=mul(n,k),q=mul(unit([1,a]),1.53);
  f.seg(mul(q,-1),q,A,3.5);f.arr(z,mul(n,1.4),D,2.1,8,true);f.seg(v,p,D,1.3,true);f.arr(z,v,B,2.8,9);f.arr(z,p,C,3,8);f.point(z,K,3);
  return result(f.done(),[["斜面截线",A],["速度",B],["法向分量",C],["正法向",D,true]],"法向速度 "+r(k,3)+" × 面积 "+r(hypot(a,1),3)+" = 通量 <b>"+r(k*hypot(a,1),3)+"</b>");
 });
 lab("cylinder",4,"抛物柱面该投影到哪个平面","从正 z 轴俯视 y=x²，z 的范围为 0 到 2。取 F=(x,3,z)，只画水平分量。改变位置，观察有向面积元的水平法向。",[opt("法向",["朝 +y","朝 −y"]),rg("横坐标 x",-1,1,.05,.55,"",true)],(w,m,x)=>{
  const f=frame(w,"抛物柱面的水平截线与局部法向",[-1.9,1.9,-.8,2.15],{axis:true,grid:.5}),p=[x,x*x],v=[x,3],n=mul([-2*x,1],m?-1:1);
  f.path(dots(-1,1,100).map(u=>[u,u*u]),A,2.8);
  f.seg([-1,0],[1,0],A,1.3,true);f.seg([x,0],p,D,1.3,true);
  f.arr(p,shift(p,v,.31),B,2.7,9);f.arr(p,shift(p,n,.39),C,2.5,9);f.point(p,K,3);
  return result(f.done(),[["柱面截线",A],["水平流场",B],["面积元方向",C]],"N = ("+r(n[0])+", "+r(n[1])+", 0)　F · N = <b>"+r((3-2*x*x)*(m?-1:1),3)+"</b>　总通量 "+(m?"−":"")+"28/3");
 });
 lab("cap",4,"球冠面积随极角如何变化","取单位球，自北极向赤道展开球冠。球面面积按极角累加，投影半径为 sin φ。比较同一球冠上的径向场与竖直场。",[opt("单位场",["球面径向","竖直向上"]),deg("极角上限 φ",55,0,90,1)],(w,m,d)=>{
  const f=frame(w,"球冠经纬线、投影圆及单位场箭头",[-1.6,1.6,-.75,1.65]),t=angle(d),R=sin(t),H=cos(t);
  f.shape(ellipse(R),B,.11,B,1.45);
  for(const q of dots(0,TAU,12).slice(1)){
   const v=s=>[...polar(sin(s),q),cos(s)];
   paths(f,dots(0,PI/2,25).map(v),G,1.1);paths(f,dots(0,t,24).map(v),A,1.25);
   f.seg(proj(v(t)),proj([...polar(R,q),0]),D,.8,true);
  }
  for(const a of dots(0,t,6).slice(1))circle3(f,sin(a),cos(a),A,1.1);
  circle3(f,R,H,A,2.1);
  for(const q of dots(0,TAU,6).slice(1)){
   const p=[...polar(sin(t*.68),q),cos(t*.68)];f.arr(proj(p),proj(shift(p,m?[0,0,1]:p,.38)),C,2.05,6);
  }
  return result(f.done(),[["球冠",A],["投影",B],["单位场",C]],"面积 "+r(2*PI*(1-H),3)+"　投影 "+r(PI*R*R,3)+"　外通量 <b>"+r(m?PI*R*R:2*PI*(1-H),3)+"</b>");
 });

 // W05. Green, divergence and Stokes with explicit signs.
 lab("volume",4,"球内圆锥的截面怎样换界","轴截面绕 z 轴旋转成体积。移动水平线，它在区域内的长度是当层圆盘的直径。注意截面先变大再变小。",[deg("半顶角 α",55,15,75),rg("球半径 R",1,3,.25,2),rg("相对高度 z/R",0,1,.01,.42,"",true)],(w,d,R,t)=>{
  const a=angle(d),h=cos(a),b=sin(a),s=min(t*Math.tan(a),sqrt(1-t*t)),f=frame(w,"球面与圆锥面之间的水平截面",[-1.14,1.14,-.1,1.17],{axis:["x","z"]});
  const band=arc(1,PI/2-a,PI/2+a);
  f.path(arc(1,0,PI),D,1.25,true);f.shape([z,...band],A,.12,A,2.2);
  f.seg([-b,h],[b,h],B,1.7,true);f.point([-b,h],B,2.7);f.point([b,h],B,2.7);
  f.seg([-s,t],[s,t],C,3);f.point([-s,t],C,3);f.point([s,t],C,3);
  return result(f.done(),[["轴截面",A],["换界高度",B,true],["当前层",C]],"z = "+r(t*R)+"　换界 z* = "+r(h*R,3)+"　"+(t<h?"锥面":"球面")+"限制半径<br>截面积 <b>"+r(PI*(s*R)**2,3)+"</b>　总体积 "+r(2*PI*R**3*(1-h)/3,3));
 });
 lab("green",5,"内部边抵消，只留下有向边界","把区域细分成矩形。相邻两格共用一条边，环流的走向相反。这里 F=(−y,x)，每个小格的逆时针环流等于其面积的两倍。",[orient,mark("每边格数",1,7,3),opt("内部边",["显示","相消后"])],(w,m,n,hide)=>{
  const f=frame(w,"各小矩形的有向边及内部抵消",[-.2,2.2,-.17,2.17]),s=2/n;
  f.shape([[0,0],[2,0],[2,2],[0,2]],A,.08);
  for(const x of dots(0,2,n)){f.seg([x,0],[x,2],G,1);f.seg([0,x],[2,x],G,1)}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const q=s*.105,x=s*i,y=s*j;
   const edges=[[[x+q,y+q],[x+s-q,y+q],j===0],[[x+s-q,y+q],[x+s-q,y+s-q],i===n-1],[[x+s-q,y+s-q],[x+q,y+s-q],j===n-1],[[x+q,y+s-q],[x+q,y+q],i===0]];
   for(const [a,b,outer] of edges)if(outer||!hide)f.arr(m?b:a,m?a:b,outer?A:(a[0]<b[0]||a[1]<b[1]?C:B),outer?2.4:1.3,min(7,25/n+1));
  }
  return result(f.done(),[["外边界",A],["内部正向",C],["内部反向",B]],n*n+" 格　每格环流 "+r((m?-8:8)/(n*n),3)+"　整圈环流 <b>"+(m?"−":"")+"8</b>");
 });
 lab("close",5,"给上半圆补直径，别把回程漏掉","沿上半圆从右到左，再沿直径返回。对 (b−y)dx+x dy 积分。常数 b 不改变整圈环流，但会改变每一段的积分。",[rg("半径 R",.5,2,.1,1.2),rg("常数 b",-2,2,.1,1)],(w,R,b)=>{
  const f=frame(w,"上半圆弧与闭合回程的有向积分",[-2.4,2.4,-.65,2.43]),q=arc(R,0,PI);
  f.shape(q,A,.1);f.path(q,A,2.5);along(f,q,A,.28,2.4);along(f,q,A,.73,2.4);f.arr([-R,0],[R,0],C,2.5,10);
  f.point([R,0],A,3.3);f.point([-R,0],A,3.3);f.text([R,0],"起点",K,0,19);f.text([-R,0],"终点",K,0,19);
  if(R>.72)f.text([0,.38*R],"Qₓ − Pᵧ = 2",B);
  return result(f.done(),[["所求弧",A],["补上直径",C]],"整圈 "+r(PI*R*R)+" − 补线 ("+r(2*R*b)+") = 原弧 <b>"+r(PI*R*R-2*R*b,3)+"</b>");
 });
 function sphereGrid(f,R,low=-PI*.5,high=PI*.5){
  for(const a of dots(low,high,9))circle3(f,R*cos(a),R*sin(a),G,1.3);
  for(const t of dots(0,TAU,11).slice(1))paths(f,dots(low,high,43).map(q=>[...polar(R*cos(q),t),R*sin(q)]),G,1.15);
 }
 lab("gauss",5,"看球面外流与内部源强","对 F=a(x,y,z)，比较球面上的法向分量和球内散度。半径翻倍时，通量为何是八倍？",[rg("半径 R",.5,1.5,.1,1),rg("强度 a",-1.5,1.5,.1,.8)],(w,R,a)=>{
  const f=frame(w,"均匀散度场与穿出球面的流线",[-2.4,2.4,-2.3,2.3]);
  sphereGrid(f,R);circle3(f,R,0,B,1.5,true);
  for(const t of [-.8,0,.8])for(const v of dots(0,TAU,9).slice(1)){
   const p=proj([...polar(R*cos(t),v),R*sin(t)]);f.arr(p,mul(p,1+.28*a),a>=0?A:C,1.9,6);
  }
  f.point(z,K,2.4);
  return result(f.done(),[["流出",A],["流入",C],["赤道",B,true]],"法向分量 "+r(a*R)+"　散度 "+r(3*a)+"　两种算法的外通量 <b>"+r(4*PI*a*R**3,3)+"</b>");
 });
 function dome(f,R,show=true,up=false){
  sphereGrid(f,R,0,PI/2);
  for(const q of dots(0,TAU,7).slice(1)){
   const p=proj([...polar(R*.83,q),R*.558]);f.arr(p,mul(p,1.23),A,2,7);
  }
  if(show){f.shape(ellipse(R),B,.13,B,1.8);f.arr(z,proj([0,0,(up?1:-1)*R*.72]),C,2.7,9)}
  else circle3(f,R,0,D,1.3,true);
 }
 lab("lid",5,"用底盘封住上半球","F=(x,y,z+b)。整面通量与 b 无关。切换底盘后检查底盘的外法向，再改变竖直偏置 b，观察补面贡献。",[opt("曲面",["开口半球","补上底盘"],1),rg("球半径 R",.4,1.4,.1,1),rg("偏置 b",-2,2,.25,.75)],(w,m,R,b)=>{
  const f=frame(w,"上半球和取向下外法向的底盘",[-2,2,-1.15,1.95]);dome(f,R,m);
  const total=2*PI*R**3,lid=-b*PI*R*R;
  return result(f.done(),[["半球外法向",A],["补面",B],["底盘外法向",C]],m?"整面 "+r(total,3)+" − 底盘 ("+r(lid,3)+") = 半球 <b>"+r(total-lid,3)+"</b>":"开口半球外通量 <b>"+r(total-lid,3)+"</b>　补面后才能使用 Gauss 定理");
 });
 lab("shell",5,"球壳内外法向为何相反","取 F=r̂/r²，沿球壳中心切开。每根箭头都代表边界相对球壳的单位外法向。缩小内球时，观察面积与法向分量如何相互抵消。",[rg("内半径 a",.25,1,.05,.65),rg("外半径 b",1.25,2,.05,1.6)],(w,a,b)=>{
  const f=frame(w,"球壳截面上的外球面法向和内球面法向",[-2.36,2.36,-2.36,2.36]);
  f.shape(arc(b),B,.08,A,2.2);f.shape(arc(a),"var(--paper)",1,C,2.2);f.point(z,K,2.4);
  for(const angle of dots(0,TAU,10).slice(0,-1)){
   f.arr(polar(b,angle),polar(b+.33,angle),A,1.9,7);
   if(a>.45 || cos(angle*5)>0)f.arr(polar(a,angle),polar(max(.07,a-.31),angle),C,1.9,6);
  }
  return result(f.done(),[["外球面",A],["内球面",C],["奇点",K]],"外面 "+r(4*PI*b*b,3)+" × "+r(1/(b*b),3)+" ≈ 4π<br>内面 "+r(4*PI*a*a,3)+" × ("+r(-1/(a*a),3)+") ≈ −4π　总通量 <b>0</b>");
 });
 lab("stokes",5,"倾斜平面上的环流","对 F=(z,x,y)，交线由平面 z=ax+by 和单位圆柱截出。方向按从正 z 轴看判断。从截面中心伸出的箭头表示正法向，下方圆为水平投影。",[orient,rg("斜率 a",-1,1,.1,-.4),rg("斜率 b",-1,1,.1,.3)],(w,m,a,b)=>{
  const f=frame(w,"单位圆柱的倾斜截面、有向边界及投影",[-2.25,2.25,-2.12,2.12]),v=([x,y])=>[x,y,a*x+b*y],q=arc(1,0,m?-TAU:TAU).map(p=>proj(v(p))),n=mul([-a,-b,1],m?-1:1);
  const base=-1.45;
  f.shape(ellipse(1,base),B,.1,B,1.2);
  for(const t of dots(0,TAU,14).slice(1)){const p=polar(1,t);f.seg(proj([...p,base]),proj(v(p)),D,.85,true)}
  f.shape(q,A,.2,A,2);along(f,q,A,.23,2.5);along(f,q,A,.74,2.5);f.arr(z,proj(n),C,2.8,10);f.point(z,K,2.7);
  return result(f.done(),[["交线",A],["水平投影",B],["有向法向",C]],"旋度 · N = "+r(n.reduce((s,x)=>s+x,0))+"　环流 <b>"+r((1-a-b)*PI*(m?-1:1),3)+"</b>");
 });
 lab("pair",5,"一张圆盘为什么有两个方向","对 F=(x−y,y+x,z)，从上看赤道走向为逆时针。切换任务，留意圆盘的法向。环流按面积缩放，闭合面通量按体积缩放。",[opt("计算对象",["赤道环流","整面外通量"]),rg("半径 a",.5,1.5,.1,1.2)],(w,m,R)=>{
  const f=frame(w,"赤道圆盘的 Stokes 法向或封闭面的底盘法向",[-2,2,-1.26,1.88]);
  if(m)dome(f,R,true);
  else{
   f.shape(ellipse(R),B,.14,B,1.8);const q=ellipse(R);
   for(const k of [.12,.38,.63,.89])along(f,q,A,k,2.5);
   f.arr(z,proj([0,0,1.1*R]),C,2.8,9);
  }
  return result(f.done(),[[m?"外法向":"环流方向",A],["圆盘",B],["圆盘法向",C]],m?"Gauss　散度 3 × 半球体积 = <b>"+r(2*PI*R**3,3)+"</b>":"Stokes　旋度法向分量 2 × 圆盘面积 = <b>"+r(2*PI*R**2,3)+"</b>");
 });
})();

 // Prompt-only figures. They stay visible when the worked solution is folded.
 (() => {
  const {arrow,arc,frame,proj,ellipse,axes3,polar,z,shift,fill}=mthDraw;
  const fig=(id,title,guide,draw)=>staticFig("mq-"+id,title,guide,draw);
  fig("coil","螺线与起始点处的外力","实线为质点走过的半圈，虚线标出水平投影。标有 F 的箭头只表示外力方向。",w=>{
   const f=frame(w,"自平面升高的半圈螺线及起点所受恒力",[-2.8,2.8,-1.65,4.05],{h:244}),p=t=>proj([2*cos(t),2*sin(t),t]),v=p(0);
   axes3(f,2.9);f.path(ellipse(2,0,0,PI),B,1.4,true);f.path(dots(0,PI,130).map(p),A,2.8);
   for(const q of [PI/3,PI*.65,PI])f.seg(proj([2*cos(q),2*sin(q),0]),p(q),D,1.1,true);
   f.arr(p(1.48),p(1.63),A,2.4,8);
   const end=shift(v,proj([1,2,0]),.57);
   f.arr(v,end,C,2.8,9);f.point(v,A,3.4);f.point(p(PI),A,3.4);
   f.text(end,"F",C,11,4);f.text(v,"起点",K,-8,-3,"end");f.text(p(PI),"终点",K,0,-10);
   return f.done();
  });
  fig("plane","第一卦限的三角形截面","三条坐标轴分别截出一个顶点，题设指定向上通量。",w=>{
   const f=frame(w,"与三条坐标轴相交的三角形",[-1.7,2.5,-1.05,2.6],{h:234}),p=proj([1,0,0]),q=proj([0,2,0]),v=proj([0,0,2]);
   axes3(f,2.45);f.shape([p,q,v],A,.18,A,1.9);
   f.point(p,A,3.4);f.point(q,A,3.4);f.point(v,A,3.4);
   f.text(p,"x = 1",K,-9,-4,"end");f.text(q,"y = 2",K,0,19);f.text(v,"z = 2",K,12,3,"start");f.text(z,"O",D,-9,0);
   return f.done();
  });
  fig("arc","上半椭圆的指定走向","实线上的箭头沿曲线由左向右。下方的横轴只用于标记位置。",w=>{
   const f=frame(w,"上半椭圆从左端到右端",[-2.56,2.56,-.59,1.45],{axis:true,h:min(210,w*.45+38)});
   const p=t=>[-2*cos(t),sin(t)];
   f.path(dots(0,PI,90).map(p),A,2.8);
   for(const t of [.96,2.17])f.arr(p(t-.15),p(t),C,2.3,9);
   for(const q of [-2,2]){f.point([q,0],A,3.6);f.text([q,0],q<0?"(−2, 0)":"(2, 0)",K,0,19)}
   f.text([0,1],"1",K,13,-5);return f.done();
  });
  fig("cone","圆锥侧面与顶盘位置","网格表示侧面，虚线表示 z=2 的截口。",w=>{
   const f=frame(w,"圆锥侧面以及不计入积分的顶盘",[-2.7,2.7,-.6,3.35],{h:233}),p=ellipse(2,2);
   f.seg(z,proj([0,0,3.3]),D,1.15,true);f.text(proj([0,0,3.3]),"z",K,10,3);
   for(const t of dots(0,TAU,16).slice(1))f.seg(z,proj([...polar(2,t),2]),A,1);
   for(const r of [.5,1,1.5])f.path(ellipse(r,r),A,1.05);
   f.shape(p,B,.09);f.path(p,B,2,true);f.point(z,K,3.5);f.text(z,"O",K,0,20);f.text([0,1.87],"z = 2",K);
   return f.done();
  });
  fig("tilt","平面与圆柱的交线","倾斜曲线在水平面上的投影是圆。箭头表示题设走向。",w=>{
   // Rotate around z for a clear view of the major axis.
   const f=frame(w,"斜切圆柱后的椭圆与水平圆投影",[-3.45,3.45,-5.9,5.82],{h:286});
   const p=t=>[-2*cos(t),-.52*sin(t)*2+.84*(1+4*cos(t)-2*sin(t))],q=t=>[-2*cos(t),-.52*sin(t)*2-3.55];
   for(const t of dots(0,TAU,14).slice(1))f.seg(q(t),p(t),D,.9,true);
   const path=dots(0,TAU,120);
   f.path(path.map(q),B,1.7);f.shape(path.map(p),A,.15,A,2);
   for(const t of [.52*PI,1.54*PI])f.arr(p(t-.12),p(t),C,2.2,8);
   f.text([0,-4.76],"水平投影",B,0,11);
   return f.done();
  });
  fig("rod","变截面杆的边界与产热","沿杆轴向示意。左端恒温，右端绝热。每单位体积的热源相同。",w=>{
   const a=w*.16,b=w*.84,y=115,h=x=>18+34*(x-a)/(b-a),X=u=>a+u*(b-a),top=x=>[x,y-h(x)],bot=x=>[x,y+h(x)];
   let s=fill([top(a),top(b),bot(b),bot(a)],A,.1,A,1.8);
   for(let i=0;i<11;i++){
    const x=X((i+.5)/11);s+=dot(x,y,C,1.8);
    if(i>3)s+=dot(x,y-16,C,1.8)+dot(x,y+16,C,1.8);
    if(i>7)s+=dot(x,y-32,C,1.8)+dot(x,y+32,C,1.8);
   }
   s+=line(...top(a),...bot(a),B,4)+line(...top(b),...bot(b),K,3);
   for(let i=0;i<9;i++)s+=line(b,y-48+12*i,b+9,y-57+12*i,D,1.2);
   s+=label(a,72,"T₀",B)+label(b,44,"绝热",K)+label(w/2,30,"均匀体热源 s",C)+label(a,193,"0",D)+label(b,193,"L",D);
   s+=arrow([a,177],[b+24,177],D,1.25,6)+label(b+29,193,"x",D);
   return svg(w,209,s,"变截面杆的恒温端、绝热端及体热源分布");
  });
  fig("square","方波的一个基本周期","实心点标出题设在零点的单独赋值。两边的短虚线表示相邻周期。",w=>{
   const p=plot(w,194,[-3,3],[-2.2,9],[-2,0,2],[-1,3,8],"x","两个常值区间和位于零点的独立函数值");
   p.seg(-3,3,-2,3,D,1.6,true);p.seg(-2,-1,0,-1,A,2.8);p.seg(0,3,2,3,A,2.8);p.seg(2,-1,3,-1,D,1.6,true);
   for(const x of [-2,0,2])for(const y of [-1,3])p.dot(x,y,A,3.2,true);p.dot(0,8,C,4);
   return p.end();
  });
  fig("pluck","初始位移的两段直线","弦的峰值在三分之一处，其余部分由两条直线连接两端。",w=>{
   const p=plot(w,194,[0,1],[0,1.2],[0,[1/3,"1/3"],[2/3,"2/3"],1],[0,1],"x","在三分之一处达到单位高度的三角形位移");
   p.seg(1/3,0,1/3,1,C,1.25,true);p.path([[0,0],[1/3,1],[1,0]],A,2.7);p.dot(1/3,1,C,4);return p.end();
  });
  fig("back","两个待求的时空点","横轴为位置，纵轴为时间。横轴和纵轴上的粗线分别表示初值和边界数据。",w=>{
   const p=plot(w,210,[0,6],[0,3],[0,1,2,3,4,5,6],[0,1,2,3],"x","第一象限中的两个待求点及已知数据所在的两条坐标轴");
   p.seg(0,0,6,0,A,3);p.seg(0,0,0,3,B,3);p.dot(1,2,C,4);p.dot(5,1,C,4);p.text(1,2.25,"(1, 2)",K);p.text(5,1.25,"(5, 1)",K);p.text(.25,2.86,"t",B);
   return p.end();
  });
  fig("heat","两端定温的初始分布","端点温度维持不变，曲线为沿杆给定的初温。",w=>{
   const p=plot(w,193,[0,1],[1.6,4.4],[0,.25,.5,.75,1],[2,3,4],"x","初始温度从 2 到 4 的非线性分布");
   p.curve(x=>2+2*x+x*(1-x),A,2.7);p.dot(0,2,C,4);p.dot(1,4,C,4);return p.end();
  });
  function boundary(w,title,ratio,labels,insulated=false){
   const width=min(w-135,305,ratio*175),height=width/ratio,x=(w-width)/2,y=36;
   let s=box(x,y,width,height,A,.045)+line(x,y,x+width,y,A,2.8)+line(x,y+height,x+width,y+height,B,2.8);
   for(const sign of [0,1]){
    const edge=x+sign*width;
    s+=line(edge,y,edge,y+height,sign&&!insulated&&labels[3]!=="0"?C:D,2.3);
    if(insulated)for(const t of dots(7,height-7,10))s+=line(edge,y+t,edge+(sign?7:-7),y+t-5,D,1.2);
   }
   s+=label(w/2,y-13,labels[0],A)+label(w/2,y+height+24,labels[1],B);
   s+=label(x-15,y+height/2+4,labels[2],K,"end")+label(x+width+15,y+height/2+4,labels[3],K,"start");
   return svg(w,height+72,s,title);
  }
  fig("rectangle","上、下温度不同的矩形","矩形宽 π，高 2。图中各边标注温度值。",w=>boundary(w,"左右零温、上下给定温度的矩形",PI/2,["sin(2x)","x(π−x)","0","0"]));
  fig("neumann","绝热侧边与给定温度","宽 2、高 1 的矩形。斜纹表示左右绝热。",w=>boundary(w,"绝热侧边和上下余弦温度数据",2,["3 − 2 cos(πx)","1 + cos(πx/2)","绝热","绝热"],true));
  fig("adjacent","上边和右边给非零温度","矩形宽 2，高 3。下边与左边保持零温。",w=>boundary(w,"两条非零温度边相邻的矩形",2/3,["2 sin(πx)","0","0","−sin(πy/3)"]));
  fig("disk","分段恒温的圆周","以正 x 轴为零角，逆时针增加。实心点为圆心。",w=>{
   const f=frame(w,"上半边界温度为4、下半边界温度为0的圆盘",[-2.8,2.8,-2.56,2.56],{h:240,axis:true});
   f.path(arc(2,0,PI),C,3);f.path(arc(2,PI,TAU),B,3);
   f.point(z,K,3);f.point([2,0],D,3.2,true);f.point([-2,0],D,3.2,true);
   f.text([.28,1.2],"4",C,0,4,"start",15);f.text([.28,-1.2],"0",B,0,4,"start",15);f.text([1.1,0],"r = 2",D,0,-8);return f.done();
  });
 })();
