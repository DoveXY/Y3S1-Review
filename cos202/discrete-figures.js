"use strict";

(()=>{
 const inPi=v=>fmt(v,3)+"π";
 const principal=v=>mod(v+PI,TAU)-PI;

 define("dt-harmonics",13,"用 DTFS 系数合成周期序列","把 $1+\\cos(0.2\\pi n)+2\\sin(0.3\\pi n)$ 拆成直流、余弦和正弦三项。分别选中它们，找出各自在下图对应的谱线。再增加延迟 $m$，比较系数的模和相角。",[
  opt("保留分量",["合成","直流","余弦","正弦"]),rg("延迟 m",0,20,1,0," 拍",true)
 ],(w,mode,m)=>{
  const keep=i=>!mode||i===mode, ns=range(20);
  const f=n=>(keep(1)?1:0)+(keep(2)?cos((n-m)*PI/5):0)+(keep(3)?2*sin((n-m)*3*PI/10):0);
  const p=plot(w,155,[-.7,19.7],[-2.4,4.4],[0,5,10,15,19],[-2,0,2,4],"n","一个周期内的时域样本");
  p.stems(ns,f,A,2.5);
  const terms=[[0,1,0,1],[2,.5,0,2],[3,1,-.5,3],[17,1,.5,3],[18,.5,0,2]].filter(t=>keep(t[3]));
  const q=plot(w,116,[-.7,19.7],[-.1,1.18],[0,2,5,10,15,18],[0,.5,1],"k","各谐波系数的幅值");
  q.stems(ns,k=>terms.find(t=>t[0]===k)?.[1]||0,k=>[3,17].includes(k)?C:B,2.5);
  const phases=terms.map(([k,a,v])=>"k = "+k+" → "+inPi(principal((v-k*m/10)*PI)/PI));
  return legend(["时域样本",A],["直流或余弦的系数模",B],["正弦的系数模",C])+p.end()+q.end()+readout("延迟不改变系数的模；各非零系数的相角如下：<br>"+phases.join("　"));
 });

 define("dt-delay",14,"延迟给频谱增加线性相位","把 $a^n u[n]$ 延迟 $m$ 拍，上图第一个非零样本就从 0 移到 $m$。下图将相位连续展开。固定 $a$，增加 $m$，比较新旧相位曲线之间的差随频率怎样变化。",[
  rg("公比 a",-.8,.8,.1,.6),rg("延迟 m",0,4,1,2," 拍")
 ],(w,a,m)=>{
  const p=plot(w,130,[-.7,12.7],[-.9,1.2],[0,2,4,6,8,10,12],[-.8,0,1],"n","延迟前后的指数序列");
  const f=n=>n>=0?a**n:0;
  p.stems(range(13),f,D,2.4,-2);
  p.stems(range(13),n=>f(n-m),A,2.4,2);
  const phi=t=>-atan2(a*sin(t),1-a*cos(t)), hi=max(1,m);
  const q=plot(w,148,[-PI,PI],[-hi-.2,hi+.2],piTicks,[[-hi,fmt(-hi)+"π"],0,[hi,fmt(hi)+"π"]],"Ω","原相位与增加线性项后的相位");
  q.curve(t=>phi(t)/PI,D,1.8,true);
  q.curve(t=>phi(t)/PI-m*t/PI,A);
  return legend(["原序列",D],["延迟后的序列",A])+p.end()+legend(["原相位",D,true],["延迟后的相位",A])+q.end()+readout("在 Ω = π/2 处，相位变化 <b>"+inPi(-m/2)+"</b>，幅值始终为 "+fmt(1/hypot(1,a),3)+"。");
 });

 define("dt-overlap",14,"用重叠长度计算矩形谱的周期卷积","两个矩形谱都高 1，每隔 $2\\pi$ 重复。拖动 $\\Omega$，看绿色频带与蓝色频带在哪些地方重叠。把一个周期内所有橙色区间的宽度相加再除以 $2\\pi$，就得到下图的读数。",[
  rg("位移 Ω", -1,1,.025,.85,inPi,true)
 ],(w,c)=>{
  const intersections=x=>[-2,0,2].map(t=>[max(-.75,x+t-.5),min(.75,x+t+.5)]).filter(([l,r])=>r>l+1e-8);
  const y=x=>intersections(x).reduce((v,[l,r])=>v+(r-l)/2,0);
  const ticks=[-1,-.75,-.25,0,.25,.75,1];
  const p=plot(w,126,[-1,1],[0,2.5],w<480?[-1,-.5,0,.5,1]:ticks,[[.6,"X₂"],[1.8,"X₁"]],"θ/π","两矩形谱在一个周期内的交集");
  p.seg(-.75,1.8,.75,1.8,B,6);
  for(const t of [-2,0,2]){
   const l=max(-1,c+t-.5),r=min(1,c+t+.5);
   if(l<r)p.seg(l,.6,r,.6,A,6);
  }
  for(const [l,r] of intersections(c))p.rect(l,r,.1,2.3,C,.28);
  const q=plot(w,128,[-1,1],[0,.61],w<480?[-1,-.5,0,.5,1]:ticks,[0,.25,.5],"Ω/π","由重叠长度得到的周期卷积");
  q.path(ticks.map(t=>[t,y(t)]),C);
  q.seg(c,0,c,y(c),C,1.5,true);
  q.dot(c,y(c),C,4);
  return legend(["固定频带 X₁",B],["移动频带 X₂",A],["重叠频带",C])+p.end()+legend(["重叠总长度除以 2π",C])+q.end()+readout("重叠长度 "+intersections(c).map(([l,r])=>inPi(r-l)).join(" + ")+"，除以 2π 得 <b>"+fmt(y(c),4)+"</b>。");
 });

 define("dt-lines",15,"正负频率重合时，权重相加","把 $\\Omega_0$ 调到 0 或 $\\pi$，正负频率的两根冲激就会落到同一位置。下图以 $\\pi$ 为权重单位。切换余弦和正弦，看两根冲激的权重是相加还是抵消。",[
  opt("波形",["余弦","正弦"]),rg("频率 Ω₀",0,2,.125,.5,inPi,true)
 ],(w,s,v)=>{
  const p=plot(w,132,[-.6,16.6],[-1.2,1.2],[0,4,8,12,16],[-1,0,1],"n","离散正弦或余弦的样本");
  p.stems(range(17),n=>(s?sin:cos)(PI*v*n),A,2.5);
  const x=mod(v+1,2)-1,z=mod(1-v,2)-1;
  const q=plot(w,140,[-PI,PI],[-1.25,2.3],piTicks,[-1,0,1,2],"Ω","一个周期内的频谱冲激权重");
  const weights=x===z?(s?[]:[[x,2]]):[[x,s?-1:1],[z,1]];
  for(const [t,h] of weights){
   const u=q.X(t*PI),y=q.Y(h),c=h<0?C:B;
   q.seg(t*PI,0,t*PI,h,c,2.4);
   q.add(poly([[u-4,y+Math.sign(h)*7],[u,y],[u+4,y+Math.sign(h)*7]],c,2.2));
  }
  return legend(["时域样本",A],[s?"虚部权重 ÷ π":"实部权重 ÷ π",B],...(s?[["负权重",C]]:[]))+p.end()+q.end()+readout(x===z?(s?"两项的虚部互相抵消，所有样本都是 <b>0</b>。":"两条权重为 π 的冲激合并成一条 <b>2π</b> 的冲激。"):weights.map(([t,h])=>"Ω = "+inPi(t)+" 处权重为 <b>"+(h<0?"−":"")+(s?"j":"")+"π</b>").join("，")+"。");
 });

 define("dt-edge",0,"用差分找图像的边缘","把一行像素的亮度记为 $x[n]$，计算相邻差值 $y[n]=x[n]-x[n-1]$。亮度不变时差值为 0。由暗变亮时差值为 $+0.8$，由亮变暗时为 $-0.8$。",[],w=>{
  const x=n=>n>=4&&n<10?1:.2;
  const p=plot(w,132,[-.6,13.6],[-1,1.05],[0,2,4,6,8,10,12],[-.8,0,.8],"n","亮度相邻两点的差，亮区左边为正右边为负");
  let strip="";
  for(const i of range(14))strip+=box(p.X(i-.5),4,p.X(i+.5)-p.X(i-.5)-1,32,x(i)===1?"#eeeeee":"#454545",1);
  p.stems(range(14),n=>x(n)-x(n-1),n=>n===4?A:n===10?C:D,2.5);
  return legend(["变亮 +0.8",A],["变暗 −0.8",C])+svg(w,38,strip,"暗背景上的亮矩形条带")+p.end();
 });

 const ring=(x,y,r,c,dashed=false,width=1.6)=>'<circle cx="'+sn(x)+'" cy="'+sn(y)+'" r="'+sn(r)+'" stroke="'+c+'" stroke-width="'+width+'" fill="none" '+(dashed?'stroke-dasharray="4 4"':'')+'/>';
 const cross=(x,y,c=C)=>line(x-4,y-4,x+4,y+4,c,2.2)+line(x-4,y+4,x+4,y-4,c,2.2);
 const plane=(x,y,s)=>line(x-s,y,x+s,y,D)+line(x,y-s,x,y+s,D)+label(x+s-3,y-6,"Re",D,"start",11)+label(x+5,y-s+5,"Im",D,"start",11);

 define("dt-radius",16,"双边序列的环形收敛域","实线圆的半径为 $r$，下图画出加权后的幅值 $|x[n]|r^{-n}$。把实线圆移进阴影区域 $0.8<r<1.25$，再分别移到两条边界上，看左右两侧能否同时衰减。",[
  rg("观测半径 r",.5,1.6,.05,1)
 ],(w,r)=>{
  const inside=r>.8&&r<1.25, color=inside?A:C;
  const x=w/2,y=101,S=54;
  let graph='<g opacity=".14">'+ring(x,y,S*1.025,A,false,S*.45)+'</g>'+plane(x,y,92);
  for(const a of [.8,1.25])graph+=ring(x,y,S*a,D,true)+cross(x+a*S,y);
  graph+=ring(x,y,r*S,color,false,2.4);
  const f=n=>n<0?(r/1.25)**(-n):(.8/r)**n;
  const hi=max(1,Math.ceil(max(f(-6),f(6))));
  const p=plot(w,128,[-6.6,6.6],[0,1.15*hi],[-6,-3,0,3,6],hi>=4?[0,hi/2,hi]:hi===1?[0,.5,1]:[0,1,hi],"n","加权后两侧序列样本的绝对值");
  p.stems(range(13,-6),f,n=>n<0?B:A,2.6);
  return legend(["观测圆",color],["极点 ×",C])+svg(w,201,graph,"两条虚线之间是环形收敛域，实线为当前观测圆")+legend(["负下标的加权幅值",B],["非负下标的加权幅值",A])+p.end()+readout("每向左一步乘 "+fmt(r/1.25,3)+"，每向右一步乘 "+fmt(.8/r,3)+"。<b>"+(inside?"两侧公比均小于 1，绝对收敛。":(r<=.8?"右侧":"左侧")+(r===.8||r===1.25?"公比等于 1，幅值不衰减，":"公比大于 1，幅值持续增大，")+"级数发散。")+"</b>");
 });

 define("dt-cancel",0,"四点矩形序列的零极点","把 $1+z^{-1}+z^{-2}+z^{-3}$ 写成 $(1-z^{-4})/(1-z^{-1})$，分子与分母在 $z=1$ 处同时为零。约去公因子后，$z=1$ 成为普通点，代回原四项和可得 $X(1)=4$。",[],w=>{
  const s=min(78,w/6.65),y=s+43;
  let g="";
  for(const i of [0,1]){
   const x=w*(.25+.5*i);
   g+=label(x,16,i?"约分后":"约分前",K)+plane(x,y,s+14)+ring(x,y,s,D,true);
   for(const t of [PI/2,PI,3*PI/2])g+=dot(x+s*cos(t),y-s*sin(t),A,4,true);
   g+=cross(x,y)+label(x+8,y-8,"×3",C,"start");
   if(!i)g+=dot(x+s,y,A,7,true)+cross(x+s,y);
   else g+=dot(x+s,y,B,2.8)+label(x+s,y+18,"X(1)=4",B,"end",11);
  }
  return legend(["零点 ○",A],["极点 ×",C],["普通点",B])+svg(w,y+s+26,g,"约分后留下三个零点和原点的三重极点");
 });

 define("dt-branches",17,"三种收敛域对应的逆 Z 变换","将 $X(z)=z/[(z-1)(z-2)]$ 拆成两个分式，上图用蓝、橙两色画出两项各自的序列。切换收敛域，先看哪一项改变了延伸方向，再看下图逐拍相加的结果。",[
  opt("收敛域",["|z| > 2","1 < |z| < 2","|z| < 1"])
 ],(w,k)=>{
  const term1=n=>k===2?+(n<0):-(n>=0);
  const term2=n=>k===0?(n>=0?2**n:0):(n<0?-(2**n):0);
  const xs=range(10,-5),ticks=[-5,-3,-1,0,2,4];
  const p=plot(w,141,[-5.7,4.7],k?[-1.25,1.25]:[-2.6,17],ticks,k?[-1,0,1]:[-1,4,8,16],"n","分别反演两个单极点的贡献");
  p.stems(xs,term1,B,2.4,-3);p.stems(xs,term2,C,2.4,3);
  const q=plot(w,132,[-5.7,4.7],k?[-1.25,1.25]:[-.5,16.5],ticks,k?[-1,0,1]:[0,7,15],"n","相加得到原序列");
  q.stems(xs,n=>term1(n)+term2(n),A,2.5);
  return legend(["极点 1 对应的项",B],["极点 2 对应的项",C],["两项之和 x[n]",A])+p.end()+q.end()+readout(["两项均向右展开，得因果序列 <b>x[n] = (2ⁿ − 1) u[n]</b>。","极点 1 向右、极点 2 向左，得双边序列 <b>x[n] = −u[n] − 2ⁿ u[−n−1]</b>。","两项均向左展开，得反因果序列 <b>x[n] = (1 − 2ⁿ) u[−n−1]</b>。"][k]);
 });

 define("dt-resonance",18,"共轭极点的位置与频率响应的峰值","叉号标出共轭极点 $re^{\\pm j\\theta}$，原点有二重零点。把半径 $r$ 增大到接近 1，看峰怎样变尖。虚线标出极点角度，蓝点标出实际峰值，二者未必重合。",[
  rg("极点半径 r",.5,.95,.025,.85),rg("极点角度 θ",.1,.9,.05,.35,inPi)
 ],(w,r,t)=>{
  const x=w/2,y=97,S=74,a=t*PI;
  const g=plane(x,y,S+14)+ring(x,y,S,D)+dot(x,y,A,4,true)+label(x-8,y-7,"×2",A,"end")+
   [-a,a].map(b=>line(x,y,x+S*cos(b),y-S*sin(b),C,1.3,true)+cross(x+r*S*cos(b),y-r*S*sin(b))).join("");
  const dist=u=>hypot(1-r*cos(u),r*sin(u));
  const gain=u=>1/(dist(u-a)*dist(u+a));
  const peak=Math.acos(max(-1,min(1,(1+r*r)*cos(a)/(2*r)))), h=gain(peak);
  const q=plot(w,150,[-PI,PI],[0,1.13*h],piTicks,[0,[h/2,fmt(h/2,1)],[h,fmt(h,1)]],"Ω","共轭极点对形成的幅频响应");
  for(const s of [-1,1])q.seg(s*a,0,s*a,1.09*h,C,1.5,true);
  q.curve(gain,B,2.4,false,-PI,PI,800);
  for(const b of [-peak,peak])q.dot(b,h,B,3.4);
  return legend(["二重零点",A],["共轭极点",C],["幅值 |H|",B])+svg(w,195,g,"两个极点和单位圆")+q.end()+readout("正半轴峰值在 Ω = <b>"+inPi(peak/PI)+"</b>，幅值 <b>"+fmt(h,3)+"</b>。单位圆上的点到两个极点的距离乘积越小，增益越大。乘积最小的位置可能偏离虚线。");
 });

 define("dt-networks",0,"级联与并联的信号路径","同一个二阶系统可以拆成两级串联，也可以拆成两条支路并联。串联时，第一级的输出送入第二级。并联时，两条支路接收同一个输入，再把输出相加。",[],w=>{
  const width=min(490,w),cx=width/2;
  const arrow=(x,y,z)=>line(x,y,z,y,D,1.6)+poly([[z-5,y-3],[z,y],[z-5,y+3]],D,1.6);
  const node=(x,y,t,c)=>box(x-29,y-16,58,32,c,.13,5)+label(x,y+4,t,c,"middle",13);
  const io=y=>label(18,y+4,"x[n]",K)+label(width-18,y+4,"y[n]",K);
  const a=width*.35,b=width*.65;
  let g=label(cx,16,"级联",K)+io(42)+arrow(36,42,a-29)+node(a,42,"F₀.₅",B)+arrow(a+29,42,b-29)+node(b,42,"F₀.₂₅",A)+arrow(b+29,42,width-36);
  const j=width*.21,k=width*.77,m=width*.44;
  g+=line(12,72,width-12,72)+label(cx,95,"并联",K)+io(150)+line(35,150,j,150,D,1.6)+dot(j,150,D,2.3);
  for(const [y,t,c,coef] of [[121,"F₀.₅",B,"× 2"],[179,"F₀.₂₅",A,"× (−1)"]]){
   const tip=y<150?138:162;
   g+=line(j,150,j,y,D,1.6)+arrow(j,y,m-29)+node(m,y,t,c)+line(m+29,y,k,y,D,1.6)+label((m+29+k)/2,y-6,coef,c)+line(k,y,k,tip,D,1.6);
   const d=y<150?-5:5;
   g+=poly([[k-3,tip+d],[k,tip],[k+3,tip+d]],D,1.6);
  }
  g+=ring(k,150,11,K)+label(k,155,"+",K,"middle",15)+arrow(k+11,150,width-35);
  return '<div style="max-width:490px;margin:auto">'+svg(width,206,g,"F0.5 与 F0.25 级联等效于两支路分别乘 2 和 −1 后并联相加")+'</div>';
 });
})();

(() => {
 define("dt-equalizer",0,"用三原色混合理解音频均衡","上排的橙色由红、绿、蓝三种分量按给出的比例混合而成。均衡器也能分别调整不同频率的强弱。下图保留 100 和 300 Hz 分量，只把 1200 Hz 分量的振幅降到原来的 20%。",[],w=>{
  let strip="";
  const channels=[["#E50000","R = 229"],["#009200","G = 146"],["#000043","B = 67"],["#E59243","合成色"]];
  channels.forEach(([c,t],i)=>{
   const x=w*(2*i+1)/8;
   strip+=box(x-23,5,46,23,c,1,4)+label(x,46,t,K);
   if(i!==3)strip+=label(w*(i+1)/4,21,i<2?"+":"=",D,"middle",15);
  });
  const p=plot(w,118,[0,10],[-2.15,2.15],[0,2.5,5,7.5,10],[-2,0,2],"t/ms","100、300 和 1200 Hz 的合成波形，均衡后快速起伏减弱");
  const f=(ms,g)=>cos(TAU*.1*ms)+.6*cos(TAU*.3*ms)+.45*g*cos(TAU*1.2*ms);
  p.curve(t=>f(t,1),D,1.65,true);p.curve(t=>f(t,.2),A,2.2);
  return svg(w,55,strip,"显示器的 RGB 三个通道合成橙色")+legend(["原信号",D,true],["降低 1200 Hz 分量后",A])+p.end();
 });

 // A generated, sampled butterfly. Apply both filters to the very same pixel array.
 define("dt-image",0,"在二维图像上看平均与差分","对照同一只蝴蝶的翅膀。$5\\times5$ 的局部平均会减弱细纹，让图像变模糊。把水平和垂直方向的差分合在一起，亮度突变的轮廓就会突出。",[],w=>{
  const N=76,level=(x,y)=>{
   x=abs((x-37.5)/38);y=(y-37.5)/38;
   const wing=((x-.42)/.44)**2+((y+.25+.52*(x-.42))/.36)**2<1;
   const low=((x-.315)/.295)**2+((y-.35+.2*(x-.315))/.365)**2<1;
   if((x<.05&&abs(y)<.56)||(y<-.28&&y>-.74&&abs(x+.49*(y+.28))<.016))return .94;
   if(!(wing||low))return .08;
   const r=hypot(x,y),a=atan2(y,x);
   if((x-.61)**2+(y+.4)**2<.009||(x-.36)**2+(y-.4)**2<.012)return .98;
   return .39+.24*cos(19*a)+.16*cos(19*r);
  };
  const v=range(N).map(j=>range(N).map(i=>level(i,j)));
  const at=(x,y)=>v[y]?.[x]??.08;
  const smooth=(x,y)=>{
   let s=0;
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)s+=at(x+a,y+b);
   return s/25;
  };
  const edges=(x,y)=>min(1,2.5*hypot(at(x+1,y)-at(x,y),at(x,y+1)-at(x,y)));
  let s="";
  const u=min(205,(w-22)/3);
  [at,smooth,edges].forEach((f,i)=>{
   const x=w/2+ (i-1)*(u+8),paths=range(24).map(()=>"");
   for(let b=0;b<N;b++){
    let start=0,prev=Math.round(23*f(0,b));
    for(let a=1;a<=N;a++){
     const next=a<N?Math.round(23*f(a,b)):-1;
     if(next!==prev){
      paths[prev]+="M"+start+" "+b+"h"+(a-start)+"v1H"+start+"Z";
      prev=next;start=a;
     }
    }
   }
   s+='<g transform="translate('+(x-u/2)+' 1) scale('+(u/N)+')" shape-rendering="crispEdges">'+paths.map((d,j)=>d?'<path fill="hsl(200,9%,'+(j*100/23)+'%)" d="'+d+'"/>':"").join("")+'</g>';
   s+=label(x,u+21,["原图","局部平均","差分边缘"][i],K);
  });
  return svg(w,u+30,s,"同一只蝴蝶的灰度原图、平均滤波结果和差分提取的边缘");
 });

 define("dt-map",16,"s 平面竖线到 z 平面圆周的映射","采样间隔为 1 秒时，$z=e^s$。固定 $\\sigma$，改变 $\\omega$，$s$ 平面上的点沿竖线移动，$z$ 平面上的点沿半径为 $e^\\sigma$ 的圆移动。$\\omega$ 每增加 $2\\pi$，圆上的点就转一圈。",[
  rg("实部 σ",-.8,.5,.05,0),rg("角频率 ω",-2,2,.05,.5,v=>fmt(v)+"π rad/s",true)
 ],(w,s,a)=>{
  const span=min(w/4-12,131),l=w/4,r=w*.75,y=span+17;
  const sc=(span-10)/1.75,ang=a*PI,rad=exp(s);
  const u=l+span*s,v=y-a*(span-10)/2;
  const X=r+sc*rad*cos(ang),Y=y-sc*rad*sin(ang);
  const circle=(m,c,wd)=>'<circle cx="'+r+'" cy="'+y+'" r="'+m+'" fill="none" stroke="'+c+'" stroke-width="'+wd+'"/>';
  let g=line(l-span,y,l+span,y,D)+line(l,y-span,l,y+span,B,2.4)+line(r-span,y,r+span,y,D)+line(r,y-span,r,y+span,D);
  g+=circle(sc,B,2)+line(u,y-span,u,y+span,A,1.6,true);
  if(s!==0)g+=circle(sc*rad,A,1.7);
  for(let x=-2;x<=2;x++){
   const j=y-x*(span-10)/2;
   g+=line(l-3,j,l+3,j,B,1.5);
   if(x!==0)g+=label(l+(s>.1?-7:7),j+4,["−2π","−π","","π","2π"][x+2],D,s>.1?"end":"start",11);
  }
  g+=label(l+span-6,y-7,"σ")+label(l,y-span-4,"jω")+label(r+span-6,y-7,"Re")+label(r,y-span-4,"Im");
  g+=line(r,y,X,Y,C,2.2)+dot(X,Y,C,3.7)+dot(u,v,C,3.7);
  g+=label(l,2*y+4,"s 平面",K)+label(r,2*y+4,"z 平面",K);
  return legend(["虚轴与单位圆",B],["当前轨迹",A],["当前点",C])+svg(w,2*y+13,g,"连续复频率 s 与离散复频率 z 的指数映射")+readout("半径 e<sup>σ</sup> ≈ <b>"+fmt(rad,3)+"</b>，z ≈ "+fmt(rad*cos(ang),3)+(sin(ang)<-1e-8?" − ":" + ")+fmt(abs(rad*sin(ang)),3)+"j。"+(s<0?"在单位圆内，逐拍衰减。":s>0?"在单位圆外，逐拍增长。":"在单位圆上，振幅不变。"));
 });

 // DTFS harmonics at k and k+N are the very same discrete signal.
 staticFig("dt-index","相隔 N 个编号的谐波在整数时刻重合","取 $N=4$。第 1 次和第 5 次谐波每拍的转角正好相差一整圈。虚线表示两条连续余弦波，实心点表示整数时刻的样本。比较实心点的高度。",()=>{
  function graph(k,c){
   const p=plot(234,135,[-.15,4.15],[-1.16,1.16],[0,1,2,3,4],[-1,0,1],"n",k+" 次谐波的实部，在整数时刻的样本依次为 1、0、−1、0、1");
   p.curve(t=>cos(PI*k*t/2),D,1.35,true,0,4);
   p.stems(range(5),n=>cos(PI*k*n/2),c,3.6);
   return p.end();
  }
  return figurePanels(["k = 1 · 每拍转 1/4 圈",graph(1,A),"$1,0,-1,0,1$"],["k = 5 · 每拍转 5/4 圈",graph(5,B),"$1,0,-1,0,1$"]);
 });

 staticFig("dt-durations","矩形序列越长，频谱主瓣越窄","把矩形序列的频谱幅值除以长度 $M$，两幅图的中心峰就都为 1。最靠近原点的两个零点是 $\\pm2\\pi/M$，它们之间是主瓣。增大 $M$ 会缩短这段距离。",()=>{
  function draw(m,c){
   const p=plot(238,118,[-PI,PI],[-.06,1.1],[-PI,0,PI].map((x,i)=>[x,["−π",0,"π"][i]]),[0,1],"Ω","长度 "+m+" 的矩形序列的归一化幅度谱");
   const a=TAU/m;
   p.rect(-a,a,0,1.05,c,.07);
   for(const u of [-a,a]){p.seg(u,0,u,1.03,c,1.4,true);p.dot(u,0,c,3)}
   p.curve(u=>abs(sinc(m*u/2)/sinc(u/2)),c,2.3,false,-PI,PI,540);
   return p.end();
  }
  return figurePanels(["M = 5",draw(5,A),"主瓣宽 $4π/5$"],["M = 15",draw(15,B),"主瓣宽 $4π/15$"]);
 });

 staticFig("dt-exponential","同一个右边指数序列的幅度谱与相位谱","取 $x[n]=0.4^nu[n]$。浅色背景标出一个主周期。实序列的幅度谱关于纵轴对称，相位谱关于原点对称。",()=>{
  function spectrum(phase){
   const p=plot(250,139,[-2*PI,2*PI],phase?[-.54,.54]:[0,1.85],[[-TAU,"−2π"],[-PI,"−π"],0,[PI,"π"],[TAU,"2π"]],phase?[-.4,0,.4]:[0,1,[5/3,"5/3"]],"Ω",phase?"相位谱以 2π 为周期且关于原点奇对称，在 Ω = 0 处为零":"幅度谱以 2π 为周期且关于纵轴偶对称，在 0 和 ±2π 处达到峰值 5/3");
   p.rect(-PI,PI,phase?-.54:0,phase?.54:1.85,A,.08);
   p.curve(u=>phase?-atan2(.4*sin(u),1-.4*cos(u)):1/hypot(1-.4*cos(u),.4*sin(u)),phase?B:A);
   return p.end();
  }
  return figurePanels(["幅度 |X|",spectrum(false),"峰值 $1/(1-0.4)=5/3$"],["相位 ∠X · 弧度",spectrum(true),"相反频率处的相位互为相反数。"]);
 });

 staticFig("dt-domain","四种傅里叶表示的频谱形状","连续脉冲取 $x(t)=\\max(1-|t|,0)$，离散脉冲取 $[1/2,1,1/2]$。周期延拓的间隔分别为 8 秒和 8 拍。时域重复会让谱线离散，时域采样会让频谱重复。图中各自用峰值归一化，只比较形状与间隔。",()=>{
  function chart(dt,periodic,title){
   const p=plot(241,119,[-2*PI,2*PI],[-.08,1.1],[[-TAU,"−2π"],[-PI,"−π"],0,[PI,"π"],[TAU,"2π"]],[0,1],dt?"Ω":"ω",title);
   const v=f=>dt?(1+cos(f))/2:sinc(f/2)**2;
   if(dt)p.rect(-PI,PI,0,1.07,B,.065);
   if(periodic)p.stems(range(17,-8).map(k=>k*PI/4),v,dt?B:A,2.6);
   else p.curve(v,dt?B:A);
   return p.end();
  }
  const cases=[["CTFT · 连续非周期",false,false,"连续频率，频谱不重复"],["CTFS · 连续周期",false,true,"离散谱线，系数不重复"],["DTFT · 离散非周期",true,false,"连续频率，每隔 2π 重复"],["DTFS · 离散周期",true,true,"离散谱线，每 8 个编号重复"]];
  return figurePanels(...cases.map(([name,d,p,note])=>[name,chart(d,p,note),note]));
 });

 staticFig("dt-lowpass","矩形频谱与离散 sinc 序列","截止角频率为 $\\pi/2$ 的理想低通只保留一个周期内的中间一半频带。对频谱做反变换，中心样本就是通带面积除以 $2\\pi$，即 $x[0]=1/2$。",()=>{
  const p=plot(236,126,[-PI,PI],[-.08,1.23],piTicks,[0,1],"Ω","理想低通通带从 −π/2 到 π/2");
  p.rect(-PI/2,PI/2,0,1,A,.14);
  p.path([[-PI,0],[-PI/2,0],[-PI/2,1],[PI/2,1],[PI/2,0],[PI,0]],A);
  for(const v of [-PI/2,PI/2])p.dot(v,.5,A,3);
  const q=plot(236,126,[-6.5,6.5],[-.18,.6],[-6,-4,-2,0,2,4,6],[0,[.5,"½"]],"n","以原点为中心的离散 sinc，在非零偶数下标处为零");
  q.stems(range(13,-6),n=>.5*sinc(n*PI/2),n=>n?B:C,2.9);
  return figurePanels(["频域 · 取一个周期",p.end()],["时域 · 逆变换",q.end()]);
 });

 // ROC drawings share an axis scale within each comparison. A dashed circle
 // marks an excluded boundary. Zeros are deliberately omitted from these maps.
 function rocPlane({lo=0,hi=Infinity,scale=32,poles,title,unit=false,contour=0}){
  const x=110,y=85,r=scale;
  const circle=(d,stroke,sw,fill="none",attrs="")=>`<circle cx="${x}" cy="${y}" r="${sn(d*r)}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" ${attrs}/>`;
  let s=Number.isFinite(hi)?circle(hi,"none",0,A,'opacity=".18"'):box(13,6,194,158,A,.16,6);
  if(lo)s+=circle(lo,"none",0,"var(--paper)");
  s+=line(10,y,211,y,D)+line(x,8,x,161,D)+label(213,y+15,"Re",D)+label(x+37,14,"Im",D,"start",12)+label(x-3,y+10,"0",D,"end",11.5);
  for(const d of [lo,hi])if(d>0&&Number.isFinite(d))s+=circle(d,A,1.65,"none",'stroke-dasharray="4 3"');
  if(unit)s+=circle(1,B,2.3);
  for(const d of poles){
   const u=x+r*d;
   s+=line(u-4,y-4,u+4,y+4,K,2.3)+line(u-4,y+4,u+4,y-4,K,2.3);
  }
  if(contour){
   const radius=r*contour;
   s+=circle(contour,C,2.5)+poly([[x+5,y-radius-5],[x-4,y-radius],[x+5,y-radius+5]],C,1.6,false,C);
   s+=line(x,y,x-radius*.707,y-radius*.707,K,1.5)+label(x-radius*.44,y-radius*.49-3,"r",K,"start",13);
  }
  return svg(232,171,s,title);
 }

 staticFig("dt-sides","收敛圆的内侧和外侧对应两种序列","同一个 $X(z)=z/(z-0.7)$，收敛域取圆外对应右边序列，取圆内对应左边序列。蓝线是单位圆，只有圆外收敛域完整包含它。",()=>{
  const opts={scale:61,poles:[.7],unit:true};
  return figurePanels(["右边序列 · $|z|>0.7$",rocPlane({...opts,lo:.7,title:"收敛域在半径 0.7 以外，包含单位圆"}),"$0.7^nu[n]$ 向右衰减。"],["左边序列 · $|z|<0.7$",rocPlane({...opts,hi:.7,title:"收敛域在半径 0.7 以内，排除单位圆"}),"$-0.7^nu[-n-1]$ 向左增长。"]);
 });

 staticFig("dt-contour","逆 Z 变换的积分围线","收敛域是 $0.5<|z|<1.5$。逆变换沿橙色圆周逆时针绕原点一圈。只要整条圆周留在这个圆环内，改变半径就不会改变积分结果。",()=>{
  const opt={lo:.5,hi:1.5,scale:47,poles:[.5,1.5]};
  return figurePanels(["r = 1",rocPlane({...opt,contour:1,title:"单位圆在收敛域内，逆时针积分"}),"这条路径就是单位圆。"],["r = 1.2",rocPlane({...opt,contour:1.2,title:"较大的同心圆也在收敛域内"}),"半径改变，提取的系数不变。"]);
 });

 staticFig("dt-transform","指数加权、时间反转与插零对收敛域的影响","叉号标出极点，阴影表示收敛域。每两个样本之间插入一个零，分母从 $1-\\tfrac12 z^{-1}$ 变成 $1-\\tfrac12 z^{-2}$。令新分母为零可得 $z^2=1/2$，所以最后一幅图有两个极点 $\\pm 1/\\sqrt{2}$。",()=>{
  const m=(lo,hi,poles,title)=>rocPlane({lo,hi,poles,title,scale:33});
  return figurePanels(["原序列 $x[n]$",m(.5,Infinity,[.5],"原序列只有一个极点 0.5"),"$|z|>1/2$"],["乘以 $3^n$",m(1.5,Infinity,[1.5],"收敛半径扩大到 1.5"),"$|z|>3/2$"],["时间反转 $x[-n]$",m(0,2,[2],"反转后收敛域变为半径 2 的圆内"),"$|z|<2$"],["每两点间插一个零",m(Math.SQRT1_2,Infinity,[-Math.SQRT1_2,Math.SQRT1_2],"插零后极点位于 ±1/√2"),"$|z|>1/\\sqrt{2}$"]);
 });

 staticFig("dt-stable","相同的两个极点，稳定性取决于收敛域","两个极点始终在 0.5 和 1.4。若收敛域选两圆之间的圆环，它包含蓝色单位圆，系统稳定但非因果；若选最外侧，系统因果，但单位圆不在收敛域内。",()=>{
  const opts={scale:48,poles:[.5,1.4],unit:true};
  return figurePanels(["双边 · 稳定",rocPlane({...opts,lo:.5,hi:1.4,title:"圆环覆盖整个单位圆"}),"$0.5<|z|<1.4$"],["右边 · 不稳定",rocPlane({...opts,lo:1.4,title:"外部区域不包含单位圆"}),"$|z|>1.4$"]);
 });

 staticFig("dt-dual","DTFT 的样本下标与傅里叶级数的谐波编号","同色竖线表示同一个数值。DTFT 中的指数是 $e^{-j\\Omega n}$，级数合成式用的是 $e^{jk\\Omega}$。要让指数相同，必须有 $k=-n$，因此两组数的排列顺序相反。",()=>{
  const chart=reverse=>{
   const p=plot(230,140,[-2.4,2.4],[-.12,3.35],[-2,-1,0,1,2],[0,1,2,3],reverse?"k":"n",reverse?"级数系数从左到右依次为 3、2、1":"原序列样本从左到右依次为 1、2、3");
   const index=i=>reverse?-i:i;
   p.stems([-1,0,1],n=>2+index(n),n=>[A,D,B][1+index(n)],4);
   return p.end();
  };
  return figurePanels(["原序列 $x[n]$",chart(false),"$1,\\ 2,\\ 3$"],["级数系数 $c_k=x[-k]$",chart(true),"$3,\\ 2,\\ 1$"]);
 });

 staticFig("dt-storage","直接 II 型中的积分器与延迟器","两幅图都只画出了前馈和反馈共用的主链。连续系统每经过一个 $1/s$ 就多积分一次，离散系统每经过一个 $z^{-1}$ 就多延迟一拍。",()=>{
  function chain(dt){
   let s="";
   const col=dt?B:A;
   const states=dt?["w[n]","w[n−1]","w[n−2]"]:["w(t)","一次积分","二次积分"];
   for(let i=0;i<3;i++){
    const x=31+90*i;
    if(i){
     s+=line(x-90,27,x,27,K,1.5)+poly([[x-11,23],[x-4,27],[x-11,31]],K,1.4,false,K);
     s+=box(x-65,10,40,34,"var(--paper)",1,5)+box(x-65,10,40,34,col,.12,5);
     s+=label(x-45,32,dt?"z⁻¹":"1/s",col,"middle",15);
    }
    s+=dot(x,27,K,2.9)+line(x,27,x,48,D,1.35)+label(x,64,states[i],K,"middle",12);
   }
   return svg(242,76,s,dt?"两个延迟器串联，提供当前值、前一拍和前两拍":"两个积分器串联，提供原信号、一次积分和二次积分");
  }
  return figurePanels(["连续时间 · 积分器",chain(false),"零初态下，积分器对应 $1/s$。"],["离散时间 · 延迟器",chain(true),"每个 $z^{-1}$ 存一拍。"]);
 });
})();
