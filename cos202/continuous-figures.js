"use strict";
(()=>{
// A vector head is used for impulses as well as signal-flow arrows.
function arrow(x,y,u,v,color=K,size=6,weight=1.8){
 const a=atan2(v-y,u-x),dx=size*cos(a),dy=size*sin(a);
 return line(x,y,u,v,color,weight)+poly([[u-dx-.48*dy,v-dy+.48*dx],[u,v],[u-dx+.48*dy,v-dy-.48*dx]],color,1.15,false,color);
}
function spike(p,x,y,color=A){
 p.add(arrow(p.X(x),p.Y(0),p.X(x),p.Y(y),color,5));
}
function frame(x,y,width,height,content,c=A){
 return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="5" fill="var(--paper)" stroke="${c}" stroke-width="1.55"/>`+label(x+width/2,y+height/2+5,content,c,"middle",15);
}
define("ct-phasor",6,"用反向旋转的复指数合成余弦","把两个单位向量分别转过 $\\theta$ 和 $-\\theta$。它们的虚部互相抵消，平均点落在实轴上。拖动角度，橙点的横坐标就描出了余弦曲线的高度。",[
 rg("转角 θ",0,2,.01,.3,x=>fmt(x)+"π",true)
],(w,u)=>{
 const a=PI*u,v=cos(a),h=sin(a),r=min(82,w*.22),x=r+15,y=109;
 const left=2*r+61,right=w-14,scale=(right-left)/TAU,point=left+a*scale;
 let s=`<circle cx="${x}" cy="${y}" r="${r}" stroke="${G}" fill="none" stroke-width="1.7"/>`;
 s+=line(6,y,x+r+9,y,D)+line(x,y-r-8,x,y+r+8,D)+label(x,13,"Im")+label(x+r+12,y-7,"Re");
 s+=arrow(x,y,x+v*r,y-h*r,A,7,2.2)+arrow(x,y,x+v*r,y+h*r,B,7,2.2);
 s+=line(x+v*r,y-h*r,x+v*r,y+h*r,C,1.5,true)+dot(x+v*r,y,C,4);
 s+=line(left,y,right,y,D)+line(left,y-r,left,y+r,D)+poly(dots(0,TAU,170).map(t=>[left+t*scale,y-r*cos(t)]),C);
 s+=line(point,y,point,y-v*r,C,1.5,true)+dot(point,y-v*r,C,4);
 s+=label((right+left)/2,14,"cos θ",C)+label(left,y+r+19,"0")+label((right+left)/2,y+r+19,"π")+label(right,y+r+19,"2π");
 return legend(["正转",A],["反转",B],["平均值",C])+svg(w,225,s,"共轭单位向量的平均点和对应的余弦曲线")+readout(`两向量的实部都是 <b>${fmt(v,3)}</b>，虚部为 ${fmt(h,3)} 和 ${fmt(-h,3)}，相加后虚部抵消。`);
});

staticFig("ct-sine-io","同一正弦波通过 LTI 系统前后的波形","输入是 $x(t)=\\cos(2t)$，系统在该频率的增益为 $1/2$、相位为 $-\\pi/2$。输出 $y(t)=\\tfrac12\\cos(2t-\\pi/2)$ 的峰值减半，波峰晚到四分之一个周期，两条波形的周期都为 $\\pi$。",w=>{
 const p=plot(w,182,[-.08,TAU+.12],[-1.2,1.42],[0,[PI/2,"π/2"],[PI,"π"],[PI*1.5,"3π/2"],[TAU,"2π"]],[-1,0,.5,1],"t","输入与输出的周期相等，输出的峰值减半并推迟四分之一个周期");
 p.curve(t=>cos(2*t),B,1.9,true,0,TAU);
 p.curve(t=>.5*sin(2*t),A,2.5,false,0,TAU);
 const a=PI,b=PI*1.25,y=p.Y(1.2);
 p.seg(a,1,a,1.2,B,1,true);p.seg(b,.5,b,1.2,A,1,true);
 p.dot(a,1,B,3);p.dot(b,.5,A,3);
 p.add(arrow(p.X(a),y,p.X(b),y,K,4,1.2)+label(p.X(b)+7,y+4,"π/4",K,"start"));
 return legend(["输入 x(t)",B,true],["输出 y(t)",A])+p.end();
});

define("ct-lines",6,"傅里叶级数的双边谱与单边谱","上图是周期波形，下面依次是幅度谱和相位谱。把双边谱（two-sided spectrum）换成单边谱（one-sided spectrum），看正负频率合成一项后，基波振幅和直流分量各有什么变化。",[
 opt("波形",["半占空比矩形","周期指数","锯齿波"]),opt("谱线",["双边谱","单边谱"])
],(w,type,single)=>{
 const tau=type===1?PI:TAU;
 const p=plot(w,110,[-1.25,1.25],[-.1,1.15],[[-1,"−T"],0,[1,"T"]],[0,1],"t","周期波形");
 if(type===0){
  for(let j=-1;j<=1;j++){
   p.path([[j-.25,0],[j-.25,1],[j+.25,1],[j+.25,0]],A);
   if(j<1)p.seg(j+.25,0,j+.75,0,A,2);
  }
 }else{
  for(let j=-2;j<=1;j++){
   const f=x=>type===1?exp(-tau*(x-j)/2):x-j;
   p.curve(f,A,2,false,max(-1.25,j),min(1.25,j+1),65);
   if(j>=-1)p.seg(j,f(j+1),j,f(j),A,1.25,true);
  }
 }
 const ks=single?range(7):range(13,-6),ticks=ks.filter(k=>single||w>480||k%2===0);
 const xlim=single?[-.45,6.45]:[-6.6,6.6];
 const m=plot(w,108,xlim,[0,.75],ticks,[0,.5],"k","各次谐波幅度");
 const q=plot(w,115,xlim,[-PI*1.2,PI*1.2],ticks,[[-PI,"−π"],0,[PI,"π"]],"k","各次谐波相位");
 const coeff=k=>{
  if(type===1)return [(1-exp(-PI/2))/(PI*hypot(.5,2*k)),-atan2(2*k,.5)];
  if(k===0)return [.5,0];
  if(type===2)return [1/(TAU*abs(k)),Math.sign(k)*PI/2];
  const a=k%2?sin(k*PI/2)/(k*PI):0;
  return [abs(a),a<0?PI:0];
 };
 const mag=k=>coeff(k)[0]*(single&&k!==0?2:1);
 m.stems(ks,mag,B);q.stems(ks.filter(k=>mag(k)>0),k=>coeff(k)[1],C);
 const note=["矩形在半个周期内为 1，其余时间为 0，平均值为 0.5。第 3 次谐波的系数为负，相位 π 与 −π 等价。","每隔 π 秒，指数从 1 重新开始衰减。第 k 次谐波的角频率是 2k。","锯齿波每个周期从 0 匀速升到 1 再跳回 0。正频率系数的实部为 0，虚部为正，所以相位为 π/2。"][type];
 return legend(["时域波形",A],[single?"余弦振幅":"系数的模",B],["相位 / rad",C])+p.end()+m.end()+q.end()+readout(`${note} 基波${single?"振幅":"正频系数的模"}为 <b>${fmt(mag(1),3)}</b>。`);
});
define("ct-dirichlet",0,"不满足狄利克雷条件的波形示例","沿横轴从正数向 0 靠近。第一幅中，曲线下的面积无限增大。第二幅的振荡次数无限多，第三幅的跳点无限多。三者都不能直接用这组充分条件判断收敛性。",[],w=>{
 const width=max(355,w),col=width/3,dx=col-20;
 let s="";
 ["1/t","sin(2π/t)","跳点 t = 2⁻ⁿ"].forEach((name,i)=>{
  let x=i*col+11,y=115;
  s+=label(x+dx/2,16,name,K,"middle",13)+line(x,30,x,y,D)+line(x,i===1?73:y,x+dx,i===1?73:y,D)+label(x,y+16,"0")+label(x+dx,y+16,"1");
  if(i===0)s+=poly(dots(.066,1,120).map(t=>[x+t*dx,y-5/t]),C);
  if(i===1)s+=poly(dots(1,14,560).map(u=>[x+dx/u,73-32*sin(TAU*u)]),A,1.6);
  if(i===2)for(let n=0;n<7;n++){
   const x0=x+dx/2**n,x1=x+dx/2**(n+1),level=y-76/(n+1);
   s+=line(x0,level,x1,level,B,2)+line(x1,level,x1,y-76/(n+2),B,1.4,true);
  }
 });
 return svg(width,138,s,"三种不能直接使用狄利克雷判据的波形");
});

define("ct-pairs",7,"常用信号与连续时间傅里叶变换对照","上图是时域信号 $x(t)$，下图是它的频谱 $X(j\\omega)$。切换单位冲激和常数 1，比较哪个信号包含所有频率，哪个只有直流分量。箭头旁的数值表示冲激权重。",[
 opt("波形",["矩形窗","矩形频谱","单位冲激","直流","余弦","正弦"])
],(w,i)=>{
 const ticks=[-6,-3,0,3,6],scale=i===1?3/PI:1,frequency=i===0?2:1;
 const p=plot(w,122,[-7,7],[-1.2,1.38],ticks,[0,1],"t","原信号");
 const q=plot(w,137,[-7,7],[-frequency*1.2,frequency*1.42],ticks,i<3?[0,frequency]:[0],"ω","傅里叶变换");
 const rect=(g,a,c)=>g.path([[-7,0],[-a,0],[-a,1],[a,1],[a,0],[7,0]],c);
 if(i===0){rect(p,1,A);q.curve(x=>2*sinc(x),B)}
 else if(i===1){p.curve(x=>scale*sinc(3*x));rect(q,3,B)}
 else if(i===2){spike(p,0,1);p.text(.55,1.02,"1",A);q.seg(-7,1,7,1,B,2.2)}
 else if(i===3){p.seg(-7,1,7,1,A,2.2);spike(q,0,1,B);q.text(.9,.96,"2π",B)}
 else{
  p.curve(t=>i===4?cos(3*t):sin(3*t),A,2.15);
  for(const k of [-1,1]){
   const y=i===4?1:-k;
   spike(q,k*3,y,B);q.text(k*3+.28,y+.08,i===4?"π":k===1?"−jπ":"jπ",B,"start",13);
  }
 }
 const notes=["矩形高为 1、宽为 2，零频处的谱值等于面积 2。频谱在 π 的非零整数倍处过零。","对 |ω| &lt; 3 内高为 1 的矩形频谱做反变换，得到 sin(3t)/(πt)。在原点取极限，值为 3/π。","单位冲激取出复指数在 t = 0 处的值。对任意频率，这个值都是 1。","常数 1 只含直流分量。做反变换时，冲激的权重 2π 正好抵消前面的 1/(2π)。","由欧拉公式，cos(3t) 有正负两个频率分量，系数各为 1/2，所以两根冲激的权重都是 π。","sin(3t) 的频谱是纯虚数。下图用箭头方向表示虚部的正负，箭头旁标出完整的复权重。"];
 return legend(["时域",A],[i===5?"频谱虚部":"频域",B])+p.end()+q.end()+readout(notes[i]);
});

define("ct-comb",7,"单周期频谱、级数系数与冲激谱","每隔 $\\pi$ 秒重复一次，基波角频率就是 2 rad/s。在上图的 $\\omega=2k$ 处读数，除以 $\\pi$ 得到中图的级数系数 $a_k$。再乘以 $2\\pi$，就得到下图每根冲激的权重。",[
 opt("波形",["半占空比矩形","单位冲激列"])
],(w,i)=>{
 const coeff=k=>i?1/PI:.5*sinc(PI*k/2);
 const ks=range(11,-5),ticks=[-4,-2,0,2,4];
 const p=plot(w,117,[-11,11],[-.55,1.83],ticks.map(x=>2*x),[0,i?1:[PI/2,"π/2"]],"ω","单段信号的连续谱");
 p.curve(x=>PI*coeff(x/2),A);ks.forEach(k=>p.dot(2*k,PI*coeff(k),B,2.7));
 const q=plot(w,115,[-5.5,5.5],[-.18,.6],ticks,[0,i?[1/PI,"1/π"]:.5],"k","傅里叶级数系数");
 q.stems(ks,coeff,B);
 const r=plot(w,120,[-11,11],[-1.1,3.65],ticks.map(x=>2*x),[0,i?2:[PI,"π"]],"ω","周期信号的冲激谱");
 for(const k of ks)if(abs(coeff(k))>.000001)spike(r,2*k,TAU*coeff(k),C);
 return legend(["单段 P",A],["采样点与系数 aₖ",B],["冲激权重 2πaₖ",C])+p.end()+q.end()+r.end()+readout(i?"单个冲激的谱恒为 1，系数均为 1/π，变换后每根冲激的权重都是 2。":"从零频读数，单段面积 π/2，除以周期得到平均值 1/2，再乘 2π 得直流冲激权重 π。");
});
define("ct-exp",0,"衰减指数信号的幅度谱与相位谱","在 $\\omega=1$ 处，$X(j\\omega)=1/(1+j\\omega)$ 的分母是 $1+j$，模为 $\\sqrt2$，相角为 $\\pi/4$。取倒数后，幅度变为 $1/\\sqrt2$，相位变为 $-\\pi/4$。",[],w=>{
 const xt=[-4,-2,0,2,4],p=plot(w,115,[-5,5],[0,1.15],xt,[0,1],"ω","模随频率绝对值增大而减小"),q=plot(w,125,[-5,5],[-1.7,1.7],xt,[[-PI/2,"−π/2"],0,[PI/2,"π/2"]],"ω","相位在零频两侧反号");
 p.curve(x=>1/hypot(1,x));q.curve(x=>-Math.atan(x),B);
 for(const [g,y,v] of [[p,1/sqrt(2),"1/√2"],[q,-PI/4,"−π/4"]]){
  g.seg(1,0,1,y,C,1.5,true);g.dot(1,y,C);g.text(1.2,y+.12,v,C,"start",13);
 }
 return legend(["幅度 1/√(1 + ω²)",A],["相位 −arctan ω",B])+p.end()+q.end();
});

define("ct-rc",0,"RC 低通电路的电容电压与回路电流","输出 $y$ 是电容电压，电阻两端的电压就是 $x-y$。两个元件串联，流过的是同一股电流，所以 $C\\,y'=(x-y)/R$。",[],()=>{
 let s=poly([[42,63],[42,32],[125,32],[132,23],[144,41],[156,23],[168,41],[180,23],[192,41],[198,32],[302,32],[302,73]],K,1.8)
 +poly([[42,103],[42,132],[302,132],[302,88]],K,1.8)
 +line(276,73,328,73,K,2.7)+line(276,88,328,88,K,2.7)
 +dot(42,83,K,20,true)+label(42,79,"+",K,"middle",16)+label(42,99,"−",K,"middle",16)
 +label(17,89,"x",B,"middle",17)+label(161,19,"R",K,"middle",16)+label(259,86,"C",K,"middle",16)
 +line(302,32,368,32,K,1.8)+line(302,132,368,132,K,1.8)
 +dot(302,32,K,2.5)+dot(302,132,K,2.5)+dot(368,32,A,3,true)+dot(368,132,A,3,true)
 +arrow(214,32,266,32,B)+label(240,21,"i",B,"middle",16)
 +label(368,57,"+",A,"middle",16)+label(368,88,"y",A,"middle",17)+label(368,118,"−",A,"middle",16);
 return svg(398,148,s,"串联电阻和电容构成的低通电路，输出取电容两端电压");
});

define("ct-modulation",8,"余弦调制引起的基带频谱搬移","乘以复指数 $e^{j\\omega_c t}$ 时，整个频谱向右移。乘以余弦时，两份半高的频谱分别向左、向右移。选“乘余弦”，降低载波角频率，看两份频谱在零频附近怎样相加。",[
 opt("相乘方式",["乘复指数","乘余弦"],1),rg("载波角频率",0,6,.25,3," rad/s",true)
],(w,i,c)=>{
 const p=plot(w,169,[-8,8],[0,1.12],range(9,-4).map(x=>2*x),[0,.5,1],"ω","调制前后频谱的形状和中心频率");
 const tri=x=>max(0,1-abs(x)/2);
 p.curve(tri,D,1.9,true);
 if(i){
  p.curve(x=>tri(x-c)/2,B,2,true,c-2,c+2);p.curve(x=>tri(x+c)/2,C,2,true,-c-2,2-c);
 }
 p.curve(x=>i?(tri(x-c)+tri(x+c))/2:tri(x-c),A,2.4,false,-8,8,448);
 const note=i?(c===0?"两份半高副本完全重合，恢复原谱。":c<2?"两份副本在零频附近重叠，重叠处逐点相加。":"两份副本分开，峰值都减半。"):"整条曲线向右平移，峰值不变。";
 return legend(["原谱",D,true],...(i?[["右移副本",B,true],["左移副本",C,true]]:[]),["调制后的频谱",A])+p.end()+readout(note);
});

define("ct-energy",8,"对能量谱密度积分求频带能量","曲线表示 $e^{-t}u(t)$ 的能量谱密度 $|X(j\\omega)|^2=1/(1+\\omega^2)$。拖动频带边界 $W$，把阴影面积除以 $2\\pi$，就得到 $[-W,W]$ 内的能量。",[
 rg("对称频带半宽 W",0,10,.1,1," rad/s")
],(w,W)=>{
 const f=x=>1/(1+x*x),p=plot(w,164,[-10,10],[0,1.12],[-10,-5,0,5,10],[0,.5,1],"ω","指数信号能量谱密度与频带内面积");
 p.add(poly([p.F(-W,0),...dots(-W,W,250).map(x=>p.F(x,f(x))),p.F(W,0)],"none",0,false,"color-mix(in srgb, var(--curve) 24%, transparent)"));
 p.curve(f,A,2.15,false,-10,10,400);
 for(const x of [-W,W]){p.seg(x,0,x,f(x),C,1.7);p.dot(x,f(x),C)}
 return p.end()+readout(`时域总能量为 ∫₀∞ e⁻²ᵗ dt = 1/2。阴影面积除以 2π 得 arctan(W)/π ≈ <b>${fmt(Math.atan(W)/PI,3)}</b>，占总能量的 ${fmt(200*Math.atan(W)/PI,1)}%。`);
});

define("ct-window",9,"矩形脉冲的零点与频谱切片","宽度为 1 的矩形脉冲从 $t=0$ 开始。蓝圈标出它的变换零点。移动实部为 $\\sigma$ 的绿线，只有绿线穿过蓝圈时，下图的幅度曲线才会降到 0。",[
 rg("竖线位置 σ",-1.5,1.5,.1,0)
],(w,s)=>{
 const x0=w/2,X=a=>x0+a*(w-68)/4,Y=a=>99-a*14/PI;
 const maxW=5.2*PI;
 let top=line(X(-2),99,X(2),99,D)+line(x0,13,x0,185,D)+label(X(2)+12,104,"σ")+label(x0+6,15,"jω",K,"start")
 +line(X(s),19,X(s),179,A,2.4);
 for(let i=-2;i<=2;i++){
  const y=Y(i*TAU);
  top+=i?dot(x0,y,B,4,true):dot(x0,y,C,4);
  top+=label(x0-11,y-5,i?fmt(i*2)+"πj":"0",i?B:C,"end");
 }
 const ticks=range(5,-2).map(k=>[TAU*k,k?fmt(k*2)+"π":"0"]);
 const p=plot(w,139,[-maxW,maxW],[0,2.6],ticks,[0,1,2],"ω","拉普拉斯变换沿选定竖线的模");
 const mag=t=>s===0?abs(sinc(t/2)):hypot(1-exp(-s)*cos(t),exp(-s)*sin(t))/hypot(s,t);
 p.curve(t=>abs(sinc(t/2)),D,1.7,true,-maxW,maxW,520);p.curve(mag,A,2.2,false,-maxW,maxW,520);
 for(let k=-2;k<=2;k++)p.dot(TAU*k,mag(TAU*k),k?B:C);
 return legend(["虚轴零点对应的频率",B],["零频位置",C],["当前实部 σ",A],["虚轴上的幅度谱",D,true])+svg(w,195,top,"矩形脉冲的 s 平面零点，原点处为可去奇点")+p.end()+readout(s===0?"当前沿虚轴切片，曲线正是傅里叶变换的幅度谱：非零整数 k 对应零点 2πkj，原点处为可去奇点，取极限值 1。":`当前切片相当于先把原信号乘以 e<sup>${fmt(-s)}t</sup> 再做傅里叶变换。零频高度变为 ${fmt(mag(0),3)}，由于竖线没有穿过虚轴上的蓝圈零点，曲线不再落到零。`);
});

define("ct-modes",9,"极点位置与时域响应的包络和振荡频率","叉号标出极点 $\\alpha\\pm j\\beta$。先调实部 $\\alpha$ 看包络增长还是衰减。再调虚部大小 $\\beta$ 看振荡快慢。把 $\\beta$ 调到 0，余弦因子就恒为 1。",[
 rg("实部 α",-.8,.5,.05,-.35),rg("虚部大小 β",0,5,.25,3," rad/s")
],(w,a,b)=>{
 const width=w>=595?196:w,x=width/2,y=97,X=u=>x+u*78,Y=v=>y-v*15;
 let s=box(X(-1),15,78,164,A,.1)+line(X(-1),y,X(1),y,D)+line(x,11,x,185,B,1.55)
 +label(X(1)+9,y+4,"σ")+label(x+8,15,"jω",D,"start");
 for(const v of b?[b,-b]:[0]){
  const xx=X(a),yy=Y(v);
  s+=line(xx-4,yy-4,xx+4,yy+4,C,2.4)+line(xx-4,yy+4,xx+4,yy-4,C,2.4);
 }
 const end=5,m=max(1,exp(a*end)),tick=Number(fmt(m,1));
 const p=plot(w>=595?w-width:w,194,[0,end],[-m*1.1,m*1.1],range(6),[-tick,0,tick],"t","由极点位置决定的因果响应");
 if(b)for(let k of [-1,1])p.curve(t=>k*exp(a*t),C,1.6,true);
 p.curve(t=>exp(a*t)*cos(b*t),A,2.2);
 const graph=svg(width,194,s,"因果系统单个实极点或一对共轭极点")+p.end();
 return (b?legend(["因果响应",A],["指数包络",C,true]):legend(["因果响应",A]))+ (w>=595?`<div class="split" style="--circle:${width}px">${graph}</div>`:graph)+readout(`h(t) = e<sup>${fmt(a)}t</sup>${b?"cos("+fmt(b)+"t)":""}u(t)。${a<0?"包络衰减，绝对可积，系统稳定。":a===0?"极点落在虚轴上，响应不衰减，不满足 BIBO 稳定性。":"包络增长，系统不稳定。"}`);
});

define("ct-factor",10,"零点与极点对幅频和相频响应的影响","橙色箭头从 $s_0=-1+2j$ 指向 $j\\omega$。把 $\\omega$ 从 1 调到 3，箭头从右下方转到右上方。切换零点和极点，比较同一根箭头对幅度和相位的贡献。",[
 opt("因子",["零点","极点"],1),rg("观察频率 ω",-2,6,.25,2," rad/s",true)
],(w,i,t)=>{
 const xlim=[-2,6],xt=[-2,0,2,4,6],m=i?1:4.4;
 const p=plot(w,116,xlim,[0,m*1.12],xt,i?[0,1]:[0,1,4],"ω","单个因子对幅度的贡献");
 const q=plot(w,120,xlim,[-1.65,1.65],xt,[[-PI/2,"−π/2"],0,[PI/2,"π/2"]],"ω","单个因子对相位的贡献");
 const mag=x=>hypot(1,x-2)**(i?-1:1),ang=x=>(i?-1:1)*Math.atan(x-2);
 p.curve(mag,A);q.curve(ang,B);
 for(const [g,f] of [[p,mag],[q,ang]]){g.seg(t,0,t,f(t),C,1.6,true);g.dot(t,f(t),C,3.7)}
 const angle=Math.atan(t-2),radius=hypot(1,t-2);
 // Draw the factor jω − s₀ at equal scale on both axes, so the angle is also measurable.
 const x=max(92,w/2-66),y=93,unit=17,vx=x+unit,vy=y-unit*(t-2);
 const title=i?"极点":"零点";
 let plane=line(vx,9,vx,173,D,1.3)+line(x-46,y+2*unit,vx+26,y+2*unit,D,1.3)
  +line(x-27,y,vx+34,y,G,1.4,true)+label(vx+10,12,"jω",D,"start")
  +label(x-11,y-10,"−1 + 2j",K,"end")+label(x-11,y+7,title,D,"end")
  +arrow(x,y,vx,vy,C,6,2.2)+dot(vx,vy,C,3.5)
  +label(vx+14,vy+4,t===0?"0":fmt(t)+"j",C,"start",13)
  +label(w-10,81,"长度 ≈ "+fmt(radius,3),A,"end",13)
  +label(w-10,104,"θ ≈ "+fmt(angle,3),B,"end",13);
 plane+=i?line(x-4,y-4,x+4,y+4,K,2)+line(x-4,y+4,x+4,y-4,K,2):dot(x,y,K,4,true);
 if(angle!==0)plane+=poly(dots(0,angle,20).map(a=>[x+13*cos(a),y-13*sin(a)]),B,1.7);
 return svg(w,181,plane,`从${title} −1 + 2j 指向虚轴上的观测点，向量为 1 + (${fmt(t-2)})j`)
  +legend(["幅度",A],["相位 / rad",B],["当前频率",C])+p.end()+q.end()+readout(
   `向量为 1 + j(ω − 2)。${i?"极点因子在分母，幅度取长度的倒数，相位取角度的相反数。":"零点因子在分子，幅度等于向量长度，相位就是向量的角度。"}<br>幅度${i?" ≈ 1 / "+fmt(radius,3):""} ≈ <b>${fmt(mag(t),3)}</b>，相位 ${i?"−θ":"θ"} ≈ <b>${fmt(ang(t),3)} rad</b>。`);
});

define("ct-map",10,"时间缩放与指数加权对收敛域的影响","原信号 $e^{-t}u(t)$ 的极点在 $s=-1$。切换时间缩放与指数加权，看极点移到哪里，绿色收敛域在极点的哪一侧。",[
 opt("操作",["原信号","延迟 1 秒","乘 e²ᵗ","反转并压缩"])
],(w,i)=>{
 const pole=[-1,-1,1,2][i],X=x=>w/2+x*(w-66)/6;
 let s=box(X(i===3?-3:pole),12,abs(X(i===3?pole:3)-X(i===3?-3:pole)),107,A,.14)
 +line(X(-3),65,X(3),65,D)+line(X(0),9,X(0),122,B,1.7)
 +line(X(pole),12,X(pole),119,C,1.5,true)+label(X(3)+10,70,"σ")+label(X(0)+9,13,"jω",B,"start");
 for(let a=-2;a<=2;a++)s+=label(X(a),86,fmt(a));
 const x=X(pole);
 s+=line(x-5,60,x+5,70,C,2.4)+line(x-5,70,x+5,60,C,2.4);
 return svg(w,134,s,"指数信号操作后的实极点与收敛域")+readout([
 "X(s) = 1/(s + 1)，要求 σ > −1。",
 "X(s) 乘 e⁻ˢ，原来的极点和有限平面内的 ROC 不变。",
 "用 s − 2 代替 s，得到 1/(s − 1)。极点与 ROC 一起右移 2，要求 σ > 1。",
 "x(−2t) = e²ᵗu(−t)，变换为 1/(2 − s)。−σ/2 > −1 等价于 σ < 2，阴影换到极点左侧。"
 ][i]);
});

define("ct-tank",0,"水箱的流量平衡与水位变化","流入水箱的流量是 $kx$，流出的流量是 $ch$。两者之差决定水位的变化率 $h'=(kx-ch)/A$。进水流量固定时，水位越高，出水越快。流入和流出相等时，水位就不再变化。",[],()=>{
 const s=poly([[119,34],[119,151],[277,151],[277,135],[341,135]],K,1.9)
 +poly([[277,34],[277,121],[341,121]],K,1.9)
 +box(120,75,156,75,B,.17)+box(276,121,65,14,B,.17)+line(120,75,276,75,B,1.8)
 +poly([[22,19],[158,19],[158,39]],K,1.9)+poly([[22,33],[144,33],[144,39]],K,1.9)
 +arrow(151,40,151,67,B)+arrow(285,128,356,128,A)
 +label(69,56,"流入 kx",B,"middle",15)+label(332,109,"流出 ch",A,"middle",15)
 +arrow(98,112,98,75,K)+arrow(98,112,98,150,K)+label(81,117,"h",K,"middle",16)
 +line(90,75,118,75,D,1,true)+line(90,151,118,151,D,1,true)+label(198,118,"V = Ah",B,"middle",17);
 return svg(398,168,s,"水箱进水率为 kx，出水率为 ch，水位 h 决定储水体积");
});

define("ct-series",0,"RLC 串联电路的电阻与电容电压","串联回路中的电流都是 $i=C\\,w'$，其中 $w$ 是电容电压。改测电阻电压时，输出为 $y=Ri=RC\\,w'$，反映的是电容电压变化的快慢。",[],()=>{
 let s=poly([[60,79],[60,30],[134,30]],K,1.8)+poly([[60,119],[60,188],[260,188],[260,161],[252,156],[268,146],[252,136],[268,126],[260,121],[260,109]],K,1.8)
 +dot(60,99,K,20,true)+label(60,95,"+",K,"middle",16)+label(60,115,"−",K,"middle",16)
 +label(24,105,"x",K,"middle",17)+label(162,49,"L",K,"middle",16)+label(228,77,"C",K,"middle",16)+label(228,147,"R",K,"middle",16)
 +line(189,30,260,30,K,1.8)+line(260,30,260,65,K,1.8)+line(260,79,260,109,K,1.8)
 +line(241,65,279,65,K,2.6)+line(241,79,279,79,K,2.6)+arrow(68,30,116,30,B)+label(91,18,"i",B,"middle",16)
 +label(337,76,"w",B,"middle",17)+label(337,153,"y",A,"middle",17);
 for(let k=0;k<4;k++)s+=`<path d="M${134+14*k} 30a7 10 0 0 1 14 0" fill="none" stroke="${K}" stroke-width="1.8"/>`;
 for(const y of [30,109,188])s+=line(260,y,336,y,K,1.75)+dot(260,y,K,2.6)+dot(336,y,K,3.1,true);
 for(const [y,t,c] of [[52,"+",B],[95,"−",B],[131,"+",A],[174,"−",A]])s+=label(337,y,t,c,"middle",15);
 return svg(384,202,s,"串联的电感、电容和电阻中流过同一电流，电容和电阻电压分别为 w 与 y");
});

define("ct-decompose",11,"二阶系统总响应的三种分解方式","绿线是总响应 $w(t)$。切换分解方式时，两条虚线会改变，但在同一时刻把它们的高度相加，总能得到绿线的高度。先比较 $t=0$ 处的三个结果。",[
 opt("拆分依据",["初态与输入","齐次解与特解","瞬态与稳态"])
],(w,i)=>{
 const e=(t,k)=>exp(-k*t),full=t=>2-4*e(t,1)+24*e(t,3)-17*e(t,4);
 const part=[t=>20*e(t,3)-15*e(t,4),t=>24*e(t,3)-17*e(t,4),t=>full(t)-2][i];
 const p=plot(w,226,[0,5],[-2.35,7.45],range(6),[-2,0,2,5,7],"t","二阶系统总响应及其两项分量");
 p.curve(full,A,2.75);p.curve(part,B,2,true);p.curve(t=>full(t)-part(t),C,2,true);
 const [a,b,n]=[["零输入","零状态","5 + 0 = 5。初始电压由原来的储能决定，刚接入的输入还没有改变电容电压。"],["齐次解","特解","7 + (−2) = 5。齐次解含两个衰减项，特解中的 −4e⁻ᵗ 与输入里的指数项按同一速率衰减。"],["瞬态","稳态","3 + 2 = 5。把所有随时间衰减的指数项归入瞬态响应，剩下的常数 2 就是稳态响应。"]][i];
 return legend(["完整输出",A],[a,B,true],[b,C,true])+p.end()+readout("t = 0 时，"+n);
});

function sum(x,y){return dot(x,y,K,12,true)+label(x,y+5,"+",K,"middle",17)}
define("ct-read",0,"积分反馈回路的信号关系","从输出 $Y$ 沿反馈线往回看，经过积分器得到 $V=Y/s$，再乘以 $-1$ 送回加法器。把两路输入相加就得到 $Y=X-Y/s$。",[],()=>{
 let s=label(23,38,"X",K,"middle",17)+arrow(39,33,89,33)+sum(101,33)+arrow(113,33,341,33)
 +dot(289,33,K,2.6)+label(360,38,"Y",K,"middle",17)
 +line(289,33,289,111,C,1.8)+arrow(289,111,256,111,C)
 +frame(198,94,58,34,"1/s",A)+label(167,101,"V",A,"middle",15)
 +arrow(198,111,131,111,A)+frame(71,94,60,34,"−1",C)+arrow(101,94,101,45,C);
 return svg(382,147,s,"输出 Y 经积分器 1/s 得到 V，再乘 −1 返回输入求和点");
});

define("ct-connect",12,"串联、并联与反馈的输入输出关系","切换连接方式，先找到分支点和加法器，再沿箭头写出中间信号与输入、输出的关系。切换正反馈和负反馈时，留意加法器前的符号。",[
 opt("连接",["串联","并联","负反馈","正反馈"],2)
],(w,i)=>{
 const y=i===0?55:i===1?78:36;
 let s=label(17,y+5,"X",K,"middle",17)+label(375,y+5,"Y",K,"middle",17);
 if(i===0){
  s+=arrow(32,y,75,y)+frame(75,y-17,66,34,"H₁")+arrow(141,y,245,y)
   +label(193,y-9,"W",B,"middle",15)+frame(245,y-17,66,34,"H₂",B)+arrow(311,y,358,y);
 }else if(i===1){
  s+=line(32,y,80,y,K,1.8)+dot(80,y,K,2.7)+sum(304,y)+arrow(316,y,358,y);
  for(const [v,name,col] of [[34,"H₁",A],[122,"H₂",B]]){
   s+=line(80,y,80,v,K,1.8)+arrow(80,v,151,v)+frame(151,v-17,66,34,name,col)
   +line(217,v,304,v,col,1.8)+arrow(304,v,304,y+Math.sign(v-y)*12,col);
  }
 }else{
  s+=arrow(32,y,72,y)+sum(84,y)+arrow(96,y,159,y)+label(124,26,"E",B,"middle",15)
   +frame(159,y-17,66,34,"G")+arrow(225,y,358,y)+dot(299,y,K,2.7)
   +line(299,y,299,113,C,1.8)+arrow(299,113,225,113,C)+frame(159,96,66,34,i===2?"−F":"F",C)
   +line(159,113,84,113,C,1.8)+arrow(84,113,84,48,C);
 }
 return svg(395,i===0?103:154,s,["串联两个系统","并联两个系统","负反馈系统","正反馈系统"][i])+readout([
 "W = H₁X，Y = H₂W。把前式代入后，Y = H₂H₁X。",
 "两条支路各自接收完整输入 X，合并得 Y = H₁X + H₂X。",
 "E = X − FY，Y = GE。把含 Y 的项移到左侧，得到 (1 + GF)Y = GX。",
 "E = X + FY，Y = GE。把含 Y 的项移到左侧，得到 (1 − GF)Y = GX。"
 ][i]);
});

define("ct-sides",0,"双边指数信号的收敛域交集","右半段 $e^{-t}u(t)$ 要求 $\\sigma>-1$，左半段 $e^tu(-t)$ 要求 $\\sigma<1$。只有在两个半平面重叠的条带 $-1<\\sigma<1$ 内，两边的积分才都收敛。",[],w=>{
 let s="";
 const left=w*.205,dx=w*.175,right=w*.724,r=w*.174;
 for(let i=0;i<3;i++){
  const y=67+i*90,c=[A,B,C][i];
  s+=label(left,y-48,["右半段","左半段","两段相加"][i],c,"middle",13)
   +line(left-dx,y,left+dx,y,D)+line(left,y-40,left,y+5,D)+label(left+dx+8,y+4,"t")
   +label(left,y+17,"0");
  for(const k of [-1,1]){
   if(k<0&&i===0||k>0&&i===1)s+=line(left,y,left+k*dx,y,c,2.1);
   else s+=poly(dots(0,1,45).map(v=>[left+k*dx*v,y-36*exp(-4*v)]),c);
  }
  if(i!==2)s+=line(left,y,left,y-36,c,1.8,true);
  const a=i===1?-1:-.5,b=i===0?1:.5;
  s+=label(right,y-48,["σ > −1","σ < 1","−1 < σ < 1"][i],c,"middle",13)
   +box(right+a*r,y-39,(b-a)*r,44,c,.17)+line(right-r,y-13,right+r,y-13,D)
   +line(right,y-39,right,y+5,D)+label(right+r+9,y-9,"σ");
  for(const k of [-1,1]){
   const x=right+k*r/2;
   if(k<0&&i!==1||k>0&&i!==0)s+=line(x,y-39,x,y+5,c,1.5,true)+line(x-3,y-16,x+3,y-10,c,2)+line(x-3,y-10,x+3,y-16,c,2);
   s+=label(x,y+17,fmt(k));
  }
 }
 return svg(w,272,s,"双边指数的两条半平面收敛域相交成竖直条带");
});

define("ct-chain",0,"三阶系统的积分链与反馈系数","从中间变量 $W$ 出发，每经过一个积分器就多乘一次 $q=1/s$。上方绿色支路把各项加权求和得到 $Y$，下方橙色支路将信号送回输入加法器。",[],()=>{
 let s=label(12,99,"X",K,"middle",16)+arrow(29,94,50,94)+sum(62,94)+line(74,94,97,94,K,1.8)
  +label(86,80,"W",K,"middle",15)+sum(451,94)+arrow(463,94,493,94)+label(506,99,"Y",K,"middle",16);
 for(let i=0;i<3;i++){
  const x=154+i*103,y=150+i*45;
  s+=arrow(x-57,94,x-41,94)+frame(x-41,78,38,32,"q",K)+line(x-3,94,x+46,94,K,1.8)
   +dot(x+20,94,K,2.7)+label(x+24,121,["qW","q²W","q³W"][i],B,"start",14)
   +line(x+20,94,x+20,y,C,1.7)+arrow(x+20,y,132,y,C)+frame(87,y-14,45,28,["−5","−17","−13"][i],C)
   +(i<2?arrow(87,y,74,y,C,4):line(87,y,62,y,C,1.8))
   +arrow(62,i<2?y-12:y,62,i?y-33:106,C);
  if(i<2)s+=sum(62,y);
 }
 s+=arrow(406,94,439,94,A)
  +line(277,94,277,31,A,1.8)+arrow(277,31,337,31,A)+frame(337,17,45,28,"2",A)
  +line(382,31,451,31,A,1.8)+arrow(451,31,451,82,A);
 return svg(523,268,s,"三阶直接 II 型框图：前馈系数为 0、0、2、1，反馈系数为 −5、−17、−13");
});

// Compare like scales. One index k identifies a harmonic in both drawings.
staticFig("ct-harmonics","从三条正弦波到三条谱线","基波和第 3、5 次谐波的振幅分别为 1、$1/3$、$1/5$。在时域，把三条波逐点相加得到最下方的曲线。在单边幅度谱中，同色竖线的高度就是这条波的振幅。",()=>{
 const components=[[1,A],[3,B],[5,C]];
 let s="",v=arrow(22,161,231,161,D,5,1.2)+arrow(22,161,22,16,D,5,1.2);
 for(const [i,[k,c]] of components.entries()){
  const y=31+i*42,x=31+32*k,h=121/k;
  s+=line(14,y,226,y,G)+label(7,y+4,k,c)+poly(dots(0,1,160).map(t=>[14+212*t,y-17*sin(k*TAU*t)/k]),c,2.2);
  v+=line(x,161,x,161-h,c,3)+dot(x,161-h,c,3.4)+label(x,151-h,k===1?"1":"1/"+k,c);
 }
 for(let i=0;i<=5;i++)v+=label(31+32*i,179,i,D);
 s+=line(14,160,226,160,G)+poly(dots(0,1,220).map(t=>[14+212*t,160-19*components.reduce((z,[k])=>z+sin(k*TAU*t)/k,0)]),K,2.4);
 s+=label(14,198,"0")+label(120,198,"T₀ / 2")+label(225,198,"T₀");
 v+=label(45,16,"振幅",K)+label(230,178,"k",K);
 return figurePanels(["时域 · 逐点相加",svg(244,207,s,"从上往下依次为基波、3 次谐波、5 次谐波及三者叠加的波形"),"最下方的曲线是三项之和。"],["频域 · 按谐波编号排列",svg(244,207,v,"单边幅度谱：谐波编号 1、3、5 处的振幅依次为 1、1/3、1/5"),"横轴 k 表示一个基波周期内转几圈。"]);
});

staticFig("ct-spacing","同一个矩形脉冲，三种重复周期","保持脉宽 1 ms、高度 1 不变，把重复周期 $T$ 从 4 ms 依次加倍到 8、16 ms。每加倍一次，谱线间距就减半。把各组级数系数乘以自己的周期，得到的点仍在同一条曲线上。",w=>{
 const left=84,right=w-19,half=(right-left)/2,mid=left+half;
 let s="";
 for(const [i,T] of [4,8,16].entries()){
  const y=59+72*i,c=[A,B,C][i];
  s+=label(5,y-19,"T = "+T+" ms",K,"start",12)+label(5,y-1,fmt(1000/T,1)+" Hz",c,"start");
  s+=line(left,y,right,y,D)+poly(dots(-1.5,1.5,240).map(f=>[mid+f*half/1.5,y-39*sinc(PI*f)]),D,1.4,true);
  for(let k=-1.5*T;k<=1.5*T;k++){
   const x=mid+half*k/(1.5*T),v=y-39*sinc(PI*k/T);
   s+=line(x,y,x,v,c,1.4)+dot(x,v,c,1.8);
  }
 }
 for(const [f,sig] of [[-1,"−1"],[0,"0"],[1,"1"]])s+=label(mid+half*f/1.5,233,sig);
 return legend(["加权系数 T aₖ 的包络",D,true])+svg(w,244,s+label(w-3,233,"f / kHz",K,"end"),"周期 4、8、16 ms 分别对应 250、125、62.5 Hz 的谱线间距，零点均位于 ±1 kHz");
});

staticFig("ct-duality","矩形与 sinc 的傅里叶对偶","同一编号的两幅图是一对傅里叶变换。把 ① 的频谱 $2\\operatorname{sinc}(\\omega)$ 作为 ② 的时域输入，得到原矩形反转后再放大 $2\\pi$ 倍的频谱。矩形是偶函数，所以反转不改变形状。",()=>{
 function shape(index){
  const rect=index===0||index===3,axis=index%2?"ω":"t",a=rect?1:PI;
  const p=plot(234,110,[-2.5*a,2.5*a],[-.32,1.26],[[-a,rect?"−1":"−π"],0,[a,rect?"1":"π"]],[0,[1,["1","2","2","2π"][index]]],axis,["单位高度时域矩形","峰值为 2 的 sinc 频谱","将该 sinc 作为时域信号","峰值为 2π 的矩形频谱"][index]);
  if(rect){
   p.path([[-2.5,0],[-1,0],[-1,1],[1,1],[1,0],[2.5,0]],A);
   for(const x of [-1,1])p.dot(x,.5,A);
  }else p.curve(sinc,B,2.3);
  return p.end();
 }
 return figurePanels(["① 时域矩形",shape(0),"$x(t)$，全宽为 2"],["① 频域 sinc",shape(1),"$X(ω)=2\\operatorname{sinc}(ω)$"],["② 时域 sinc",shape(2),"$X(t)=2\\operatorname{sinc}(t)$"],["② 频域矩形",shape(3),"$2πx(-ω)$，全宽为 2"]);
});

staticFig("ct-impedance","电阻、电感、电容的电压与电流相位","以向右的电流相量 $I$ 为参考。电阻两端的电压 $RI$ 与电流同相。电感电压 $j\\omega LI$ 超前电流 $90^\\circ$，电容电压 $I/(j\\omega C)$ 则滞后 $90^\\circ$。图中只比较相位。",()=>{
 const a=arrow(35,68,207,68,B,7,2.6)+label(201,87,"I",B)+arrow(35,68,151,68,A,7,4)+label(141,56,"V",A)+dot(35,68,K,3);
 let b=arrow(78,69,200,69,B,7,2.6)+label(205,85,"I",B)+arrow(78,69,78,10,A)+arrow(78,69,78,128,C);
 b+=label(90,19,"电感电压  +90°",A,"start",13)+label(90,125,"电容电压  −90°","var(--gold)","start",13);
 for(const side of [-1,1])b+=poly(dots(0,PI/2,24).map(t=>[78+20*cos(t),69+side*20*sin(t)]),D,1.3);
 return figurePanels(["电阻",svg(235,139,a,"电阻两端电压与电流同相"),"电压与电流同相。"],["电感与电容",svg(235,139,b,"电感电压超前电流 90°，电容电压滞后电流 90°"),"电感电压超前，电容电压滞后。"]);
});

staticFig("ct-stability","因果系统的极点位置与振荡包络","每行的两个极点实部相同、虚部互为相反数。三行保持振荡频率不变，只改变实部 $\\sigma$。沿右图虚线看振幅怎样衰减、保持不变或增长。各行纵轴的刻度不同。",w=>{
 const origin=58,start=w*.43,gap=w-start-14;
 let s=label(origin,15,"s 平面",K)+label(start+gap/2,15,"冲激响应 h(t)",K);
 for(const [i,c] of [A,B,C].entries()){
  const y=67+i*101,sigma=(i-1)*.3,x=origin+25*(i-1);
  s+=arrow(8,y,114,y,D,4,1)+arrow(origin,y+31,origin,y-36,D,4,1)+label(118,y+12,"σ",D)+label(origin+8,y-30,"jω",D,"start",11);
  for(const v of [-14,14])s+=line(x-4,y+v-4,x+4,y+v+4,c,2.4)+line(x-4,y+v+4,x+4,y+v-4,c,2.4);
  s+=label(origin,y+45,["左半平面","虚轴上","右半平面"][i],c);
  s+=line(start,y,start+gap,y,"var(--axis)")+line(start,y-34,start,y+34,G);
  const curve=(fn,dash=false)=>poly(dots(0,6,210).map(t=>[start+gap*t/6,y-fn(t)*31*exp(sigma*(i===2?t-6:t))]),c,dash?1.2:2,dash);
  s+=curve(t=>cos(PI*t))+curve(()=>1,true)+curve(()=>-1,true);
  s+=label(start+gap/2,y+45,["振幅衰减","振幅不变","振幅增长"][i],c);
 }
 return svg(w,322,s,"左半平面的极点对应衰减振荡，虚轴极点对应等幅振荡，右半平面的极点对应增长振荡");
});

staticFig("ct-rocs","用两个收敛域的交集选择左右边信号","条带 $-2<\\sigma<-1$ 位于极点 $-1$ 左侧、极点 $-2$ 右侧，因此 $1/(s+1)$ 对应左边信号，$1/(s+2)$ 对应右边信号。两条虚线都不属于收敛域。",w=>{
 const x=a=>12+(a+3)*(w-24)/4,ys=[49,140,231];
 let s="";
 for(const [i,[a,b,c]] of [[-3,-1,B],[-2,1,A],[-2,-1,C]].entries()){
  const y=ys[i];
  s+=label(12,y-31,["①  1/(s + 1)　选左侧","②  1/(s + 2)　选右侧","两项的交集　−2 < σ < −1"][i],K,"start",13);
  s+=box(x(a),y-22,x(b)-x(a),45,c,.17)+arrow(10,y,w-11,y,D,4,1)+arrow(x(0),y+22,x(0),y-23,D,4,1)+label(x(0)+6,y-13,"jω",D,"start",11)+label(w-12,y+16,"σ",D);
  for(const k of [-2,-1]){
   const X=x(k);
   s+=label(X,y+38,fmt(k),K);
   if(a===k||b===k)s+=line(X,y-22,X,y+23,c,1.35,true)+line(X-4,y-4,X+4,y+4,K,2)+line(X-4,y+4,X+4,y-4,K,2);
  }
 }
 return svg(w,277,s,"极点 −1 取左半平面，极点 −2 取右半平面，两者交集为 −2 < σ < −1 的竖直条带");
});

staticFig("ct-unilateral","同一条波形的双边与单边积分范围","信号 $e^{-(t+1)}u(t+1)$ 从 $t=-1$ 开始。双边变换包含整段信号，单边变换只从 $0^-$ 开始积分。比较阴影就能看出两者相差哪一段。",()=>{
 function windowed(unilateral){
  const x=t=>exp(-t-1),p=plot(234,132,[-1.7,3.2],[-.08,1.18],[-1,0,1,2,3],[0,[exp(-1),"1/e"],1],"t",unilateral?"单边拉普拉斯变换只对非负时间内的指数尾部积分":"双边拉普拉斯变换包含 t = −1 秒以后的全部信号");
  const a=unilateral?0:-1,c=unilateral?B:A;
  p.path([[a,0],...dots(a,3.2,140).map(t=>[t,x(t)]),[3.2,0]],"none",0,false,"color-mix(in srgb, "+c+" 22%, transparent)");
  if(unilateral)p.curve(x,D,1.7,true,-1,0);
  p.curve(x,c,2.4,false,a,3.2);
  p.seg(a,0,a,x(a),c,1.5,true);p.dot(a,x(a),c,3,a<0);
  if(a<0)p.dot(-1,.5,c,2.8);
  return p.end();
 }
 return figurePanels(["双边变换",windowed(false),"$X(s)=e^s/(s+1)$"],["单边变换",windowed(true),"$X_u(s)=e^{-1}/(s+1)$"]);
});

staticFig("ct-primitives","方框图里的四种基本连接","增益块（gain block）把信号乘以常数，加法器（adder）按标注的符号将各路相加。积分器（integrator）累积输入，分支点（pick-off point）把同一个值送往不同支路。",()=>{
 const io=(x,y,end,name,c=D)=>arrow(x,y,end,y,c,5,1.5)+label((x+end)/2,y-9,name,K,"middle",13);
 const top=io(10,48,96,"x")+frame(97,30,48,36,"K",A)+io(145,48,231,"Kx");
 const sum=io(10,46,99,"x")+dot(119,46,K,18,true)+label(111,50,"+",K)+label(119,62,"−",K)+arrow(119,88,119,66,D,5,1.5)+label(107,85,"v",K)+io(137,46,231,"x − v");
 const integ=io(10,48,97,"X(s)")+frame(98,30,48,36,"1/s",B)+io(146,48,231,"X(s)/s");
 const fan=io(10,47,116,"x")+line(118,29,118,76,A,2)+dot(118,47,A,3.5)+io(118,29,231,"x",A)+io(118,76,231,"x",A);
 const cell=(name,drawing,alt)=>[name,svg(240,96,drawing,alt)];
 return figurePanels(cell("常数增益",top,"输入乘以 K"),cell("带符号的加法器",sum,"横向输入 x 减去下方输入 v"),cell("积分器 · 零初态",integ,"零初态下输入变换除以 s"),cell("分支点",fan,"两条输出支路的信号都等于输入 x"));
});
})();
