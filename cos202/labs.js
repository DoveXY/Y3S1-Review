"use strict";

// Re-express the same signal in a rotating frame. See 3b1b/videos,
// _2019/diffyq/part4/fourier_series_scenes.py and _2018/fourier.py.
// Each tuple gives m and the real and imaginary parts of a_m.
const seriesTerms=[[-2,0,.5],[-1,1,0],[1,1,0],[2,0,-.5]];
const harmonicValue=(a,b)=>a?"1":b>0?"j/2":"−j/2";
function harmonicDials(w,k,fraction){
 const cols=w<480?2:4,dx=min(174,w/cols),r=min(46,dx*.32),dy=2*r+80;
 let s="";
 seriesTerms.forEach(([m,a,b],i)=>{
  const turns=m-k,c=turns===0?C:A,angle=u=>TAU*turns*u;
  const x=w/2+(i%cols-(cols-1)/2)*dx,y=Math.floor(i/cols)*dy+47+r;
  const tip=u=>[x+r*(a*cos(angle(u))-b*sin(angle(u))),y-r*(a*sin(angle(u))+b*cos(angle(u)))];
  const [u,v]=tip(fraction),theta=atan2(v-y,u-x);
  const turnsText=turns===0?"静止":(turns<0?"顺时针 ":"逆时针 ")+fmt(abs(turns))+" 圈";
  if(!turns)s+=box(x-dx/2+4,y-r-44,dx-8,dy-6,"var(--sand)",1,10);
  s+=label(x,y-r-26,"m = "+fmt(m),K,"middle",14)+label(x,y-r-8,"初值 "+harmonicValue(a,b));
  s+=line(x-r-7,y,x+r+7,y,"var(--axis)")+line(x,y-r-5,x,y+r+5,"var(--axis)");
  if(turns){
   s+=`<circle cx="${x}" cy="${y}" r="${r*hypot(a,b)}" fill="none" stroke="${G}" stroke-width="2"/>`;
   // A short trail shows which way this component turns, even mid-cycle.
   s+=poly(dots(max(0,fraction-.17/abs(turns)),fraction,24).map(tip),A,2);
  }
  s+=dot(x,y,c,1.7)+line(x,y,u,v,c,2.7);
  const wing=d=>[u-7*cos(theta+d),v-7*sin(theta+d)];
  s+=poly([wing(.5),[u,v],wing(-.5)],c,2.2);
  s+=label(x,y+r+24,turnsText,turns?K:"var(--gold)","middle",13);
 });
 return svg(w,dy*4/cols,s,`试探阶数 k = ${fmt(k)}。一个周期内各箭头转过的圈数为 m − k，正数逆时针，负数顺时针。${seriesTerms.map(([m])=>"m = "+fmt(m)+" 时为 "+fmt(m-k)+" 圈").join("，")}。`);
}

define("project",6,"用复指数投影提取傅里叶级数系数","把 $2\\cos(3t)+\\sin(6t)$ 乘以 $e^{-j3kt}$。橙点表示这个乘积在一个基波周期内的平均值。依次试试 $k=1,2,3$，找出哪些整数阶的系数不为零。",[
 studyView("一周期平均","分量旋转","把信号拆成四个复指数分量。乘以 $e^{-j3kt}$ 后，第 $m$ 项在一个基波周期内转 $m-k$ 圈。选 $k=2$ 再播放，$m=2$ 的箭头保持静止。其余箭头各转完整数圈，方向相反的向量两两抵消，平均值为 0。","BV1vt411N7Ti",1157),
 {...rg("k 与角频率",-4,4,.05,1,x=>fmt(x)+" · "+fmt(x*3)+" rad/s",true),ticks:range(9,-4)},
 whenMode([1],rg("周期内的时间 t",0,1,.01,0,u=>fmt(u)+" T₀",true))
],(w,split,k,fraction)=>{
 // Average each term exactly over 0 ≤ t ≤ T₀, including between integer frequencies.
 let re=0,im=0;
 for(const [m,a,b] of seriesTerms){
  const z=PI*(m-k),scale=sinc(z);
  re+=scale*(a*cos(z)-b*sin(z));
  im+=scale*(a*sin(z)+b*cos(z));
 }
 const mean=`一周期平均点 <b>(${fmt(re,3)}, ${fmt(im,3)})</b>。`;
 if(split){
  const fixed=seriesTerms.find(([m])=>m===k);
  const note=!Number.isInteger(k)?"k 取非整数时，各分量都多出一段未转完的圆弧，平均后通常仍有剩余。级数系数对应整数 k。":
   fixed?`m = ${fmt(k)} 的箭头静止，留下系数 ${harmonicValue(fixed[1],fixed[2])}。其余箭头每转一圈，方向相反的取值两两抵消。`:
   "没有分量的编号等于 k。四支箭头各转非零整数圈，平均值都为零。";
  return harmonicDials(w,k,fraction)+readout(mean+note);
 }
 const xy=t=>{const a=2*cos(t)+sin(2*t);return [a*cos(k*t),-a*sin(k*t)]};
 const ps=dots(0,TAU,720).map(xy);
 const h=w<510?222:245,g=86/2.7,ox=w<510?w/2:w*.29,oy=h/2;
 const map=([a,b])=>[ox+a*g,oy-b*g];
 let s=line(ox-96,oy,ox+96,oy,D)+line(ox,oy-96,ox,oy+96,D)+label(ox+108,oy+4,"Re")+label(ox+6,oy-94,"Im",D,"start");
 for(let i of [-2,-1,1,2])s+=line(ox+i*g,oy-3,ox+i*g,oy+3,D)+label(ox+i*g,oy+15,i)+line(ox-3,oy+i*g,ox+3,oy+i*g,D);
 s+=poly(ps.map(map),A,2);
 const [cx,cy]=map([re,im]);
 s+=line(ox,oy,cx,cy,C,2.5)+dot(cx,cy,C,4.2);
 if(w>=510){
  const px=.57*w,W=.37*w;
  s+=label(px,36,"一周期内的实部（上）与虚部（下）",D,"start",13);
  [[0,A],[1,B]].forEach(([j,col])=>{
   const y=88+j*92;
   s+=line(px,y,px+W,y,G)+line(px,y,px,y-35,G)+poly(ps.map((v,i)=>[px+i/720*W,y-13*v[j]]),col,1.65);
   const mean=j===0?re:im;
   s+=line(px,y-13*mean,px+W,y-13*mean,C,1.8,true);
  });
 }
 const note=Number.isInteger(k)?k<0?["","a₋₁ = 1，与正频率的系数互为共轭。","a₋₂ = j/2，与 a₂ 的虚部符号相反。","第 3 次谐波的正负频系数都为零。","第 4 次谐波的正负频系数都为零。"][-k]:["a₀ = 0，正负面积相消。","a₁ = 1，读到余弦的正频系数。","a₂ = −j/2，读到正弦的正频系数。","没有第 3 次谐波，平均为零。","没有第 4 次谐波，平均为零。"][k]:"只有 k 为整数时，这个平均值才是傅里叶级数系数。";
 return legend(["复平面轨迹",A],["一周期平均",C])+svg(w,h,s,"复平面上加权旋转的轨迹和平均点")+readout(mean+note)
});
// I(T) = c(1 − exp(−(σ−1+jπ)T)). Outside the ROC, c is only a geometric reference.
function integralPath(w,s,t){
 const a=s-1,den=a*a+PI*PI,cr=a/den,ci=-PI/den;
 const distance=u=>exp(-a*u)/sqrt(den);
 const integral=u=>{
  const amplitude=exp(-a*u),x=1-amplitude*cos(PI*u),y=amplitude*sin(PI*u);
  return [cr*x-ci*y,ci*x+cr*y];
 };
 // Fix the scale during playback so that growth cannot be hidden by autoscaling.
 const wide=w>=550,width=wide?250:w,cx=width/2,cy=112,peak=max(distance(0),distance(8)),scale=88/peak;
 const point=u=>{
  const [re,im]=integral(u);
  return [cx+(re-cr)*scale,cy-(im-ci)*scale];
 };
 const [ox,oy]=point(0),[x,y]=point(t);
 let path=line(cx-102,oy,cx+102,oy,"var(--axis)")+line(ox,cy-102,ox,cy+102,"var(--axis)");
 path+=label(cx+104,oy+5,"Re",D,"start")+label(ox+7,cy-98,"Im",D,"start");
 path+=poly(dots(0,t,max(1,Math.ceil(t*65))).map(point),A,2.25);
 path+=line(cx,cy,x,y,B,1.75,true)+dot(cx,cy,B,4,true)+dot(x,y,C,4.6);
 const z=integral(t).map(v=>fmt(v,3)).join(", ");
 const plane=svg(width,223,path,`积分从原点出发，到 T = ${fmt(t)} 秒时位于 (${z})。蓝色空心点为参考点 c。`);
 const q=plot(wide?w-width:w,wide?192:137,[0,8],[0,peak*1.15],[0,2,4,6,8],[0,[peak,fmt(peak,3)]],"T/s","积分值 I(T) 与参考点 c 的距离");
 q.curve(distance,B,2.2,false,0,t);q.dot(t,distance(t),C,4.3);
 const picture=wide?`<div class="split" style="--circle:${width}px">${plane}${q.end()}</div>`:plane+q.end();
 const note=s>1?"距离随 T 指数衰减，积分趋于 c。":s===1?
  "T 为偶数秒时积分回到 0，奇数秒时到达 −2j/π；轨迹一直绕圈，虽保持有界但没有极限。":"距离随 T 指数增长，轨迹不断向外盘旋，积分发散。";
 return legend(["积分轨迹 I(T)",A],["到 c 的距离",B],["当前上限 T 对应的点",C])+picture+
  readout(`I(T) 的坐标为 (${z})，到 c 的距离为 <b>${fmt(distance(t),4)}</b>。${note}`);
}
define("slice",9,"指数加权对拉普拉斯积分收敛性的影响","对 $e^t u(t)$ 乘以 $e^{-\\sigma t}$，正半轴上的信号变成 $e^{(1-\\sigma)t}$。上图的阴影面积就是下图在 $T$ 处的读数。逐渐增大 $T$，观察面积的变化。$\\sigma=0.5$ 或 $1$ 时面积无限增大，$\\sigma=1.5$ 时面积趋近于 2。",[
 studyView("实轴积分","复平面轨迹","固定 $\\omega=\\pi$，橙点是从 0 到 $T$ 的积分值，蓝圈是参考点 $c=1/(\\sigma-1+j\\pi)$。改变 $\\sigma$ 后播放，观察橙点到蓝圈的距离。距离趋于 0，积分才收敛到 $c$。","BV1AfqaB9Ex2",928),
 {...rg("实部 σ",.5,2,.05,1.5),ticks:[.5,1,1.5,2]},{...rg("积分上限 T",0,8,.05,5," s",true),ticks:range(9)}
],(w,complex,s,t)=>{
 if(complex)return integralPath(w,s,t);
 const f=x=>exp((1-s)*x),area=x=>s===1?x:Math.expm1((1-s)*x)/(1-s),M=max(1,f(t));
 const p=plot(w,165,[0,8],[0,M*1.19],[0,2,4,6,8],[0,M],"t");
 p.add(poly([p.F(0,0),...dots(0,t,200).map(x=>p.F(x,f(x))),p.F(t,0)],"none",0,false,"color-mix(in srgb, var(--curve) 17%, transparent)"));
 p.curve(f,A,2.3,false,0,t);p.seg(t,0,t,f(t),C,1.6,true);p.dot(t,f(t),C);
 const height=area(t)||1;
 const q=plot(w,128,[0,8],[0,height*1.24],[0,2,4,6,8],[0,[height,fmt(height,height>99?0:2)]],"T");
 q.curve(area,B,2.3,false,0,t);q.dot(t,area(t),C);
 return legend(["加权波形",A],["累计面积",B])+p.end()+q.end()+readout(`从 0 到 T 的面积为 <b>${fmt(area(t),3)}</b>。${s>1?"随着 T 增大，面积趋于 1/(σ − 1) ≈ "+fmt(1/(s-1),3)+"，积分收敛。":s===1?"加权后的波形恒为 1，所以面积等于 T，随 T 线性增长。":"权重衰减慢于原信号增长，面积继续按指数增长。"}`)
});
define("chain",21,"采样、数字滤波与重建各阶段的频谱","原信号最高频率是 3 kHz。先调采样率，观察上图的频谱副本何时开始重叠。再改变中图蓝色通带的宽度，比较下图的重建频谱与原谱。",[
 rg("采样率 fₛ",4,12,.5,8," kHz"),rg("数字截止 Ωc",.2,1,.05,.5,v=>fmt(v)+"π")
],(w,fs,k)=>{
 const f=x=>max(0,1-abs(x)/3),D=x=>f(x)+f(x-fs)+f(x+fs),fc=fs*k/2;
 const tick=[-6,-3,0,3,6];
 const p=plot(w,105,[-6.5,6.5],[-.08,1.23],tick,[0,1],"kHz");
 p.curve(f,A);p.curve(x=>f(x-fs),C,1.8,true);p.curve(x=>f(x+fs),C,1.8,true);
 const q=plot(w,112,[-PI,PI],[-.08,1.23],piTicks,[0,1],"Ω");
 q.rect(-PI*k,PI*k,0,1.12,B,.13);q.curve(x=>D(x*fs/TAU),B,2.1);
 const r=plot(w,112,[-6.5,6.5],[-.08,1.23],tick,[0,1],"kHz");
 r.curve(f,'var(--muted)',1.6,true);r.curve(D,A,2.2,false,-fc,fc);
 for(const v of [-fc,fc])r.seg(v,0,v,D(v),A,2);
 return legend(["原信号频谱",A],["相邻副本",C,true])+p.end()+legend(["采样后的数字频谱",B])+q.end()+legend(["原信号频谱","var(--muted)",true],["重建信号频谱",A])+r.end()+readout(`各图按原谱峰值归一化，已除去采样增益。数字截止 ${fmt(k)}π 对应模拟截止 ${fmt(fs)} × ${fmt(k)} / 2 = <b>${fmt(fc,3)} kHz</b>。${fs<6?"采样时已发生混叠，即使放宽通带也不能还原。":fc<3?"滤波去掉了原信号的一部分高频。":"无混叠且完整通过，输出与输入重合。"}`);
});

define("adc",1,"采样与量化对时间和幅值的影响","空心点标出采样时读到的电压，蓝点标出舍入到最近电平后的电压。提高采样率，看看横轴上的点怎样变化。再增加量化位数，比较同一时刻两点的高度差。",[
 rg("采样率 fₛ",5,32,1,16," Hz"),rg("量化位数",1,6,1,3," bit")
],(w,fs,b)=>{
 const f=t=>.66*sin(4*PI*t-.3)+.29*sin(10*PI*t+.4),L=2**b, q=t=>2*Math.round((f(t)+1)*(L-1)/2)/(L-1)-1;
 const p=plot(w,225,[0,1],[-1.15,1.15],[0,.25,.5,.75,1],[-1,0,1],"t/s");
 if(b<=4)dots(-1,1,L-1).forEach(y=>p.seg(0,y,1,y,B,.65,true));
 const xs=dots(0,1,fs);p.curve(f,A);p.stems(xs,q,B,3.1);xs.forEach(x=>p.dot(x,f(x),A,2,true));
 const error=max(...xs.map(x=>abs(f(x)-q(x))));
 return legend(["原波形与采样电压",A],["量化电压",B])+p.end()+readout(`${L} 个电平从 −1 V 排到 1 V，相邻电平间隔 2/${L-1} V。<br>舍入误差最多为半个间隔，约 <b>${fmt(1/(L-1),4)} V</b>。图中样本的最大误差约为 <b>${fmt(error,4)} V</b>。`)
});
define("period",2,"用单位圆判断离散余弦序列的周期","蓝色向量每拍转过 $\\Omega$ 弧度。橙点的横坐标就是当前样本 $x[n]=\\cos(\\Omega n)$ 的高度。播放样本序列，数一数向量第一次回到最右端要走几拍。",[
 rg("每步转角 Ω",1,15,1,3,v=>fmt(v)+"π/8"),rg("当前样本 n",0,16,1,4,"",true)
],(w,a,n)=>{
 const divisor=gcd(a,16),period=16/divisor,turns=a/divisor,ang=a*PI/8,r=min(68,w*.14),cx=r+12;
 let s=dot(cx,94,A,r,true)+line(2,94,2*cx-2,94,"var(--axis)")+line(cx,94-r-9,cx,94+r+9,"var(--axis)");
 for(const side of [-1,1]){
  const x=cx+side*r;
  s+=line(x,94,x,94+r+6,G,1,true)+label(x,94+r+20,fmt(side),D);
 }
 for(let i=0;i<period;i++)s+=dot(cx+r*cos(i*ang),94-r*sin(i*ang),A,2);
 const u=cx+r*cos(n*ang),v=94-r*sin(n*ang);
 s+=line(cx,94,u,v,B,2.4)+line(u,v,u,94,C,1.6,true)+line(cx,94,u,94,C,2)+dot(u,v,B,4)+dot(u,94,C,3);
 s+=label(cx,94+r+20,"x["+n+"]",C);
 const p=plot(w-2*cx-5,188,[0,16],[-1.18,1.18],[0,4,8,12,16],[-1,0,1],"n","离散余弦序列，当前样本为第 "+n+" 号");
 p.stems(range(17),x=>cos(x*ang),x=>x===n?C:x%period===0?B:A,2.4);
 return `<div class="split" style="--circle:${200*cx/w}%">${svg(cx*2,188,s,"复平面旋转向量")}${p.end()}</div>`+readout(`每步转 ${a}/16 圈${period===16?"":"，约分得 "+turns+"/"+period}。转满 ${turns} 圈后首次回到起点，基本周期为 <b>${period} 拍</b>。<br>${n===0?"此时向量在起点。":n%period===0?"此时向量回到了起点。":""}x[${n}] ${n*a%4===0?"=":"≈"} ${fmt(cos(n*ang),3)}。`)
});
define("parity",2,"用原信号和反转信号求奇部与偶部","在同一时刻，把原信号与反转信号相加再除以 2 得到偶部，相减再除以 2 得到奇部。切换两种结果，比较 $t=-1$ 和 $t=1$ 处的空心标记。",[opt("分解",["偶部 · 半和","奇部 · 半差"])],(w,k)=>{
 const p=plot(w,195,[-3,3],[-1.6,2.1],range(7,-3),[-1,0,1,2]),f=x=>max(0,1.9-abs(1-x)*1.3);
 p.curve(f,D,1.7,true);p.curve(x=>f(-x),C,1.7,true);const part=x=>(f(x)+(k?-1:1)*f(-x))/2;
 p.curve(part,A,3);
 for(const t of [-1,1])p.dot(t,part(t),A,3.5,true);
 return legend(["原信号 x(t)",D,true],["反转信号 x(−t)",C,true],[k?"奇部":"偶部",A])+p.end()+readout(k?"原信号在 1 处为 1.9，在 −1 处为 0。xₒ(1) = (1.9 − 0)/2 = 0.95。交换相减的顺序，xₒ(−1) = −0.95。原点处两项相减为 0。":"原信号在 1 处为 1.9，在 −1 处为 0。xₑ(1) = (1.9 + 0)/2 = 0.95。交换相加的顺序，xₑ(−1) 仍为 0.95。")
});
define("energy",2,"从信号波形计算能量与平均功率","上图画出输入 $x(t)$，下图把每个时刻的读数平方，得到瞬时功率 $p(t)=x^2(t)$。增大半宽 $T$，比较阴影面积（区间能量）和橙线高度（区间平均功率）怎样变化。",[
 opt("输入信号",["矩形脉冲","余弦 cos(πt)","直线 x(t) = t"]),rg("观察区间半宽 T",.5,10,.25,2," s",true)
],(w,k,T)=>{
 const x=t=>k===0?Number(abs(t)<=1):k===1?cos(PI*t):t;
 const power=t=>x(t)**2;
 const half=min(T,1),E=[2*half,T+sin(TAU*T)/TAU,2*T**3/3][k],P=E/(2*T);
 // Use a shared time scale. Leave a short margin outside the integration interval.
 const span=T+(k===2?min(1,T/2):1),lo=-span,hi=span,xt=[-T,0,T];
 const amp=k===2?span:1,peak=amp**2,lim=k===2?T:1;
 const powerTick=fmt(lim**2,4),margin=k===2?max(47,12+7*powerTick.length):38;
 const title=["|t| ≤ 1 时 x(t) = 1，其余时刻为 0","x(t) = cos(πt)","x(t) = t"][k];
 const squared=["p(t) = x²(t) = x(t)","p(t) = cos²(πt)","p(t) = t²"][k];
 const upper=plot(w,117,[lo,hi],[k===0?0:-amp*1.08,amp*1.08],xt,k===0?[0,1]:[-lim,0,lim],"t/s","输入信号，"+title,margin);
 const lower=plot(w,152,[lo,hi],[0,peak*1.08],xt,[0,[lim**2,powerTick]],"t/s","瞬时功率，"+squared+"，阴影面积表示能量",margin);
 const pulse=[[-1,0],[-1,1],[1,1],[1,0]];
 const shape=k?dots(-T,T,600).map(t=>[t,power(t)]):[[-half,0],[-half,1],[half,1],[half,0]];
 lower.add(poly([lower.F(-T,0),...shape.map(([t,y])=>lower.F(t,y)),lower.F(T,0)],"none",0,false,"color-mix(in srgb, var(--curve) 22%, transparent)"));
 for(const [graph,fn,color] of [[upper,x,B],[lower,power,A]]){
  if(k===0)graph.path([[lo,0],...pulse,[hi,0]],color);
  else graph.curve(fn,color,2,false,lo,hi,k===1?900:150);
 }
 for(const t of [-T,T]){
  upper.seg(t,k===0?0:-amp*1.08,t,amp*1.08,D,1.35,true);
  lower.seg(t,0,t,peak*1.08,D,1.35,true);
 }
 lower.seg(-T,P,T,P,C,2.6);
 upper.dot(-T,x(-T),B,3.6);lower.dot(-T,power(-T),A,3.6);
 const tip=[
  T<1?"区间完全在脉冲内，瞬时功率处处为 1，橙线与脉冲顶部重合。":T===1?"区间恰好覆盖整个脉冲。继续增加 T，新增的时间段内功率都是 0。":"区间已覆盖整个脉冲。能量保持为 2，除以越来越长的时间，平均功率 1/T 趋于 0。",
  "余弦平方后每 1 秒重复一次，每个周期的面积是 0.5。"+(Number.isInteger(2*T)?"区间正好包含 "+fmt(2*T)+" 个周期。":"区间还多出半个周期，平均功率会偏离 0.5。"),
  "直线平方后得到抛物线。能量 2T³/3 和区间平均功率 T²/3 都随 T 增大而趋于无穷。"
 ][k];
 const xAt=fmt(x(-T),3),squaredAt=fmt(power(-T),4);
 return legend(["输入信号　"+title,B])+upper.end()
  +legend(["瞬时功率　"+squared,A],["区间平均功率",C],["区间边界",D,true])+lower.end()
  +readout(`在 t = ${fmt(-T)} 秒时，x(t) ${k===1&&!Number.isInteger(2*T)?"≈":"="} ${xAt}，平方后 p(t) = ${squaredAt}。<br>阴影面积对应能量 <b>${fmt(E,3)}</b>。除以区间时长 ${fmt(2*T)} 秒，得到平均功率 <b>${fmt(P,3)}</b>。<br>${tip}`)
});
define("affine",3,"时间平移与缩放后波形特征点的位置","虚线是原信号，绿线是 $B x(at+b)$。跟着橙点看，原来 $t=0$ 的峰移到了 $t=-b/a$，高度变为 $B$。固定 $b$，把 $a$ 从 2 改成 $-2$，对照三个点的先后次序。",[
 opt("缩放 a",["a = −2","a = −1","a = 1","a = 2"],0),rg("平移参数 b",-3,3,.5,1),rg("增益 B",-2,2,.25,1)
],(w,k,b,g)=>{
 const a=[-2,-1,1,2][k],src=[[-1,0],[0,1],[2,0]],dst=src.map(([x,y])=>[(x-b)/a,y*g]);
 const p=plot(w,220,[-5.5,5.5],[-2.25,2.25],[-5,-3,-1,0,1,3,5],[-2,-1,0,1,2]);
 p.path(src,D,2,true);p.path(dst,A,3);dst.forEach(([x,y],i)=>p.dot(x,y,[B,C,A][i],4));
 return legend(["x(t)",D,true],["B x(at + b)",A])+p.end()+readout(`原特征点 −1、0、2 依次移到 <b>${dst.map(pair=>fmt(pair[0])).join("、")}</b>，原峰（橙点）新高度为 <b>${fmt(g)}</b>。`)
});
define("impulse",3,"冲激抽样中的区间平均值与中心值","蓝色阴影表示曲线在采样区间内的积分。绿色虚线框和阴影等宽、等面积，所以矩形的高度就是区间平均值。缩小脉宽 $\\varepsilon$，表示平均值的绿圈就会靠近标出 $f(c)$ 的橙点。",[
 rg("脉冲宽度 ε",0,2,.025,2,e=>e===0?"ε → 0（极限）":fmt(e,3),"decrease"),
 rg("采样中心 c",-2,2,.05,0)
],(w,e,c)=>{
 // The average of 1+cos(2t) over [c−ε/2,c+ε/2] is 1+cos(2c) sin(ε)/ε.
 // At the last frame use the limit, never a zero-width rectangle.
 const f=t=>1+cos(2*t),target=f(c),mean=1+cos(2*c)*sinc(e);
 const left=c-e/2,right=c+e/2,interval=`[${fmt(left,4)}, ${fmt(right,4)}]`;
 const p=plot(w,191,[-3.2,3.2],[-.06,2.23],range(7,-3),[0,1,2],"t",
  e?`区间 ${interval} 内的平均值为 ${fmt(mean,4)}，中心的函数值为 ${fmt(target,4)}`:
   `区间收缩到 t = ${fmt(c)}，平均值趋于 ${fmt(target,4)}`);
 if(e){
  const region=[p.F(left,0),...dots(left,right,120).map(t=>p.F(t,f(t))),p.F(right,0)];
  p.add(poly(region,"none",0,false,"color-mix(in srgb, var(--blue) 21%, transparent)"));
  for(const x of [left,right])p.seg(x,0,x,f(x),B,1.25);
 }
 p.curve(f,B,2.25);
 p.seg(c,0,c,target,C,1.5,true);
 if(e)p.path([[left,0],[left,mean],[right,mean],[right,0]],A,2.1,true);
 p.dot(c,target,C,3.8);
 p.add(`<circle cx="${sn(p.X(c))}" cy="${sn(p.Y(mean))}" r="6.7" stroke="${A}" stroke-width="2.3" fill="none"/>`);
 const start=86,barWidth=w-start-61;
 const bar=(y,value,name,col)=>label(2,y+4,name,K,"start",13)+
  box(start,y-5,barWidth,10,G,1,4)+box(start,y-5,barWidth*value/2,10,col,1,4)+
  label(w-1,y+4,fmt(value,4),K,"end",13);
 const comparison=svg(w,55,bar(14,mean,e?"区间平均值":"平均值极限",A)+bar(40,target,"中心值 f(c)",C),
  `乘积积分 ${fmt(mean,4)} 与函数值 ${fmt(target,4)} 的对比，两条长度的刻度相同`);
 const result=e?
  `阴影面积 ÷ 宽度 = ${fmt(e*mean,6)} ÷ ${fmt(e,3)} ≈ <b>${fmt(mean,4)}</b>。<br>区间平均值与 f(${fmt(c)}) 相差 <b>${fmt(abs(mean-target),5)}</b>。`:
  `当 ε 趋近于 0 时，绿圈与橙点重合。<br>冲激取到的中心值是 <b>f(${fmt(c)}) ${c===0?"=":"≈"} ${fmt(target,4)}</b>。`;
 return legend(["f(t) = 1 + cos(2t)",B],[e?"等面积矩形":"平均值极限",A,!!e],["f(c)",C])+
  p.end()+comparison+readout(result);
});
define("system",4,"用输入与输出的延迟检验时不变性","绿线先延迟输入再通过系统，橙色虚线先通过系统再延迟输出。用同一个三角脉冲作输入，调整延迟 $d$。只要能找到一处两条线不重合，就可以判定系统时变。",[
 opt("系统",["t · x(t)","x(2t)","x²(t)","x(t − 1)"]),rg("延迟 d",0,2,.1,1)
],(w,k,d)=>{
 const f=t=>max(0,1-abs(t)),T=(x,t)=>[t*x(t),x(2*t),x(t)**2,x(t-1)][k];
 const p=plot(w,210,[-2,4.2],[-.55,2.2],range(7,-2),[0,1,2]);
 p.curve(t=>T(u=>f(u-d),t),A,3.5);p.curve(t=>T(f,t-d),C,2,true);
 return legend(["先延迟输入",A],["先通过系统",C,true])+p.end()+readout(d===0?"延迟为 0 时，两条路径都没有改变信号的时刻。增大 d 后再比较。":[
 "两路相差 d · x(t − d)，所以这个线性系统是时变的。","先延迟输入时，波峰出现在 d/2。先压缩再延迟时，波峰出现在 d。两者不同，系统是时变的。","两路输出都是 x²(t − d)。平方改变了幅值，没有改变延迟量，系统是时不变的。","两路输出都是 x(t − 1 − d)。固定延迟 1 秒和外加的延迟 d 秒可以交换顺序，系统是时不变的。"
 ][k])
});
// The same output time moves h(t−τ) and selects y(t). See 3b1b/videos, _2023/convolutions2/continuous.py.
define("conv",5,"连续卷积的重叠区间与乘积面积","绿色矩形固定在 $[0,3]$ 上，蓝色矩形的右端随 $t$ 移动。两者都高 1，所以橙色面积等于重叠长度，也等于下图橙点的高度 $y(t)$。把两个矩形调成等宽，卷积曲线顶部的平台就会缩成一个点。",[
 studyView("两个矩形","矩形与指数","固定 $[0,3]$ 上高为 1 的矩形，换用 $h(t)=e^{-t}u(t)$。翻转平移后，蓝线在 $\\tau<t$ 时为 $e^{\\tau-t}$，在 $\\tau>t$ 时为 0。端点的取值不影响积分。把 $t$ 从 3 调到 4，积分区间仍是 $[0,3]$，但这段区间内的蓝线变低了，橙点也随之下降。","BV1Yk4y1K7Az",929),
 {...rg("输出时刻 t",-1,6,.05,1,"",true),ticks:range(8,-1)},whenMode([0],rg("矩形 h 的宽度",.5,3,.5,2))
],(w,decay,t,b)=>{
 const a=3,L=decay?0:max(0,t-b),R=min(a,t);
 const f=decay?u=>u<=0?0:exp(min(a,u)-u)-exp(-u):u=>max(0,min(u,a)-max(0,u-b));
 const left=decay?-1.4:-4,xt=decay?range(8,-1):[-4,-2,0,1,2,3,4,5,6],peak=decay?1:b;
 const p=plot(w,145,[left,6.4],[-.08,1.26],xt,[0,1],"τ","输入与反转平移后的冲激响应，阴影是两者乘积的积分");
 const h=u=>decay?exp(u-t):1;
 if(L<R){
  const product=dots(L,R,decay?90:1).map(u=>[u,h(u)]);
  p.path([[L,0],...product,[R,0]],"none",0,false,"color-mix(in srgb, var(--orange) 35%, transparent)");
  p.seg(L,0,L,h(L),C,1.6);p.seg(R,0,R,h(R),C,1.6);
 }
 p.path([[0,0],[0,1],[a,1],[a,0]],A,2.6);
 if(decay)p.path([...dots(left,t,180).map(u=>[u,h(u)]),[t,0],[6.4,0]],B,2.2,true);
 else p.path([[t-b,0],[t-b,1],[t,1],[t,0]],B,2.2,true);
 const v=plot(w,135,[left,6.4],[-.08,peak*1.2],xt,[0,peak],"t","橙点的纵坐标等于上图橙色面积");
 if(decay){
  v.curve(f,A,2.5,false,left,0);v.curve(f,A,2.5,false,0,a);v.curve(f,A,2.5,false,a,6.4);
 }else v.path([[left,0],[0,0],[b,b],[a,b],[a+b,0],[6.4,0]],A,2.6);
 v.seg(t,0,t,f(t),C,1.8,true);v.dot(t,f(t),C,4.5);
 const note=R<L?"两段信号没有重叠。":R===L?"两段信号只在一个点相接，面积为 0。":decay?
  (t<a?"积分上限跟着 t 向右移，面积增加。":"从 t = 3 起积分区间固定，t 每增加 1，区间内曲线高度与总面积都缩为原来的 1/e。"):
  `重叠长度为 ${fmt(R)} − ${fmt(L)} = ${fmt(R-L)}。`;
 return legend(["x(τ)",A],["h(t − τ)",B,true],["乘积面积",C])+p.end()+legend(["卷积输出 y(t)",A],["当前输出",C])+v.end()+
  readout(`${R>L?"积分区间 ["+fmt(L)+", "+fmt(R)+"]，":""}<b>y(${fmt(t)}) ${decay&&t>0?"≈":"="} ${fmt(f(t),3)}</b>。${note}`);
});
// Group the pairs by their index sum. See 3b1b/videos, _2022/convolutions/discrete.py, SimpleExample.
function productGrid(w,x,h,n){
 const dx=min(92,(w-82)/x.length),dy=46,left=(w-x.length*dx+74)/2;
 const X=k=>left+(k+.5)*dx,Y=m=>74+m*dy;
 let s=label(left-40,20,"x[k] →",A)+label(left-40,41,"h[m] ↓",B);
 x.forEach((v,k)=>{
  s+=label(X(k),18,"k = "+k)+label(X(k),41,v,A,"middle",16);
 });
 h.forEach((v,m)=>{
  s+=label(left-46,Y(m)+4,"m = "+m,D,"end")+label(left-22,Y(m)+5,fmt(v),B,"middle",16);
  x.forEach((_,k)=>{
   s+=box(X(k)-dx/2+2,Y(m)-dy/2+2,dx-4,dy-4,k+m===n?"var(--sand)":"var(--soft)",1,6);
  });
 });
 const start=max(0,n-h.length+1),end=min(n,x.length-1);
 if(start!==end)s+=line(X(start),Y(n-start),X(end),Y(n-end),C,2.5);
 const terms=[];
 x.forEach((v,k)=>h.forEach((u,m)=>{
  const picked=k+m===n;
  if(picked){
   s+=dot(X(k),Y(m),C,15,true);
   terms.push(fmt(v*u));
  }
  s+=label(X(k),Y(m)+5,fmt(v*u),picked?"var(--gold)":D,"middle",picked?16:14);
 }));
 return svg(w,Y(h.length-1)+25,s,`列为 x 的下标 k，行为 h 的下标 m。k + m = ${n} 的乘积为 ${terms.join("、")}。`);
}
define("sum",5,"离散卷积的逐项乘积与求和","两列样本都从下标 0 开始。上图的绿点 $x[k]$ 与蓝点 $h[n-k]$ 在同一个 $k$ 两侧稍微错开。按下标配对相乘，再把乘积相加，就得到 $y[n]$。",[
 studyView("滑动求和","乘积表","每格是列上的 $x[k]$ 乘以行上的 $h[m]$。求 $y[n]$ 时，把满足 $k+m=n$ 的乘积加起来。橙圈标出了这些格子。沿斜线往右上走，$k$ 加 1，$m=n-k$ 就减 1，所以要倒着读 $h$。","BV1Vd4y1e7pj",335),
 rg("输出下标 n",0,5,1,2,"",true)
],(w,grid,n)=>{
 const x=[1,2,3,1],h=[1,-1,2],f=i=>h[n-i]||0;
 let picture;
 if(grid)picture=productGrid(w,x,h,n);
 else{
  const p=plot(w,182,[-2.5,5.5],[-1.4,3.5],range(8,-2),[-1,0,1,2,3],"k","同一下标 k 上的输入和反转移位后的冲激响应");
  p.stems(range(x.length),i=>x[i],A,3,-4);p.stems(range(h.length,n-h.length+1),f,B,3,4);
  picture=legend(["x[k]",A],["h[n − k]",B])+p.end();
 }
 const out=range(x.length+h.length-1).map(i=>x.reduce((s,v,k)=>s+v*(h[i-k]||0),0));
 const terms=x.flatMap((v,k)=>grid&&h[n-k]===undefined?[]:[v+" × "+(f(k)<0?"("+fmt(f(k))+")":f(k))]);
 return picture+readout(`y[${n}] = ${terms.join(" + ")} = <b>${out[n]}</b>`)+'<div class="diagram-caption">上排是下标 n，下排是卷积值 y[n]</div>'+cells(out,n);
});
function cells(nums,i){
 return '<div class="cells">'+nums.map((v,k)=>`<span class="${k===i?"picked":""}"><small>${k}</small>${v}</span>`).join("")+'</div>'
}

define("fourier",6,"用奇次谐波合成方波","绿线是奇次谐波之和，橙线是其中阶数最高的一项，下图标出各项的振幅。逐渐增加项数，观察跳点附近的第一个波峰。它会靠近跳点，但高出平台的部分不会消失。",[rg("保留的奇次谐波数",1,30,1,4," 项",true)],(w,m)=>{
 const p=plot(w,222,[-PI,PI],[-1.5,1.5],piTicks,[-1,0,1],"θ");
 p.path([[-PI,-1],[0,-1],[0,1],[PI,1]],B,1.8,true);
 const term=(x,i)=>4*sin((2*i+1)*x)/(PI*(2*i+1)),fn=x=>range(m).reduce((s,i)=>s+term(x,i),0);
 p.curve(x=>term(x,m-1),C,1.7,false,-PI,PI,540);p.curve(fn,A,2.5,false,-PI,PI,700);
 const q=plot(w,104,[.3,16.7],[0,1.4],[1,3,5,7,9,11,13,15],[0,1],"k");
 q.stems(range(min(m,8)).map(i=>i*2+1),k=>4/(PI*k),k=>k===2*m-1?C:A);
 const first=PI/(2*m),peak=fn(first);
 p.dot(first,peak,A,3.7);
 return legend(["目标方波",B,true],["谐波之和",A],["最高阶谐波",C])+p.end()+q.end()+readout(`保留 ${m} 项，最高为第 ${2*m-1} 次谐波。${m>8?"下图只显示前 15 阶。":""}<br>绿点处的峰值约为 ${fmt(peak,4)}。方波从 −1 跳到 1，跳变量为 2。峰值超出 1 的部分约占跳变量的 <b>${fmt((peak-1)*50,2)}%</b>。`)
});
// The time average and the integral have different scales. See
// https://www.3blue1brown.com/lessons/fourier-transforms/ and _2018/fourier.py.
function pulseAverage(w,d,turns){
 const wide=w>=540,width=wide?224:w,cx=width/2,cy=99,r=74;
 const omega=TAU*turns/d,mean=sinc(PI*turns);
 let s=`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${G}" fill="none" stroke-width="2"/>`;
 s+=line(cx-r-11,cy,cx+r+11,cy,"var(--axis)")+line(cx,cy-r-8,cx,cy+r+8,"var(--axis)");
 s+=label(cx+10,16,"Im",D,"start")+label(cx+r+13,cy-7,"Re")+label(cx-r-9,cy+17,"−1",D,"end")+label(cx+r+10,cy+17,"1");
 // Show representative directions at equally spaced times. The orange point uses the exact integral.
 const samples=28;
 for(const i of range(samples)){
  const phase=-TAU*turns*((i+.5)/samples-.5),x=cx+r*cos(phase),y=cy-r*sin(phase);
  s+=line(cx,cy,x,y,"color-mix(in srgb, var(--curve) 32%, transparent)",1.3)+dot(x,y,A,2.4);
 }
 s+=line(cx,cy,cx+r*mean,cy,C,3)+dot(cx+r*mean,cy,C,4.5);
 const circle=svg(width,196,s,`脉冲内转过 ${fmt(turns,3)} 圈，单位向量的时间平均点为 (${fmt(mean,3)}, 0)。`);
 const q=plot(wide?w-width:w,wide?181:146,[0,2.5*TAU/d],[-.34*d,1.12*d],[0,TAU/d,2*TAU/d],[0,d],"ω","单脉冲频谱的实部与当前角频率");
 q.curve(u=>d*sinc(d*u/2),B);
 q.seg(omega,0,omega,d*mean,B,2,true);q.dot(omega,d*mean,B,4.5);
 const picture=wide?`<div class="split" style="--circle:${width}px">${circle}${q.end()}</div>`:circle+q.end();
 const note=turns===0?"所有向量都指向右方，零频值等于脉冲面积。":Number.isInteger(turns)?
  (turns===1?"转满一圈，相反方向的向量两两抵消。首个正零点在 ω = 2π/τ，即 f = 1/τ。":"转满两圈，每一圈的平均值都为零。"):
  mean<0?"平均点落在原点左侧，频谱取负值。":"对称时刻的虚部相消，平均点落在原点右侧。";
 return legend(["单位向量",A],["时间平均点",C],["频谱 P(jω)",B])+picture+
  readout(`ω = ${fmt(omega,3)} rad/s。平均点为 (${fmt(mean,3)}, 0)，乘以 τ 得 <b>P(jω) = ${fmt(d*mean,3)}</b>。${note}`);
}
define("rect",7,"矩形脉冲的频谱与周期延拓的谱线","上图把宽度为 $\\tau$ 的矩形脉冲每隔 $T$ 秒重复一次。下图绿线是单个脉冲的频谱，蓝点是 $Ta_k$。只改变 $T$ 看蓝点的间距，再只改变 $\\tau$ 看绿线的零点。",[
 studyView("周期延拓","频谱零点","脉冲在 $[-\\tau/2,\\tau/2]$ 内取 1，区间外取 0。每隔相同时间，用绿点标出单位向量 $e^{-j\\omega t}$ 的方向。橙点是整段时间的平均位置，乘以脉冲宽度 $\\tau$ 就得到蓝点的纵坐标 $P(j\\omega)$。试试转半圈、一圈和一圈半。","BV1pW411J7s8",393),
 whenMode([0],rg("周期 T",3,15,.5,5," s")),rg("全宽 τ",.5,3,.25,1.5," s"),
 whenMode([1],{...rg("脉冲内的转数 ωτ/(2π)",0,2.5,.025,1,u=>fmt(u,3)+" 圈",true),ticks:[0,.5,1,1.5,2,2.5]})
],(w,winding,T,d,turns)=>{
 if(winding)return pulseAverage(w,d,turns);
 const p=plot(w,112,[-8,8],[-.1,1.2],[-8,-4,0,4,8],[0,1],"t");
 for(let k=-3;k<=3;k++){
  const lo=max(-8,k*T-d/2),hi=min(8,k*T+d/2);
  if(hi<=lo)continue;
  p.rect(lo,hi,0,1,k===0?A:B,.15);p.path([[lo,0],[lo,1],[hi,1],[hi,0]],k===0?A:B,2);
 }
 const q=plot(w,172,[-14,14],[-.35*d,d*1.15],[-12,-6,0,6,12],[0,d],"ω"),f=x=>d*sinc(d*x/2),n=Math.floor(14*T/TAU);
 q.curve(f,A);q.stems(range(2*n+1,-n).map(i=>TAU*i/T),f,B,w<440?1.6:2.4);
 return legend(["单个脉冲 p(t)",A],["周期副本",B])+p.end()+legend(["单脉冲频谱 P(jω)",A],["缩放后的级数系数 T·aₖ",B])+q.end()+readout(`谱线相隔 ${fmt(TAU/T,3)} rad/s，首个正零点 ${fmt(TAU/d,3)} rad/s，直流系数 a₀ = ${fmt(d/T,3)}。`)
});
define("shiftphase",8,"三角脉冲的位置、宽度与频谱","灰色虚线对应中心 $d=0$、半宽 $L=1$ 的三角脉冲。先移动中心，观察幅度谱是否改变。再增大半宽，比较频谱峰值和第一个正零点的位置。",[
 rg("中心 d",-2,2,.1,.8," s",true),rg("半宽 L",.5,2,.1,1," s")
],(w,d,L)=>{
 const p=plot(w,117,[-4.2,4.2],[0,1.2],[-4,-2,0,2,4],[0,1],"t/s","移动前后的三角脉冲");
 const tri=(c,l)=>[[-4.2,0],[c-l,0],[c,1],[c+l,0],[4.2,0]];
 p.path(tri(0,1),D,1.8,true);p.path(tri(d,L),A,2.3);p.dot(d,1,A,3);
 const ticks=[-12,-6,0,6,12],q=plot(w,133,[-14,14],[0,2.2],ticks,[0,1,2],"ω","三角脉冲幅度谱");
 q.curve(x=>sinc(x/2)**2,D,1.7,true);q.curve(x=>L*sinc(x*L/2)**2,B,2.5);
 q.dot(0,L,B,3);for(const a of [-1,1])q.dot(a*TAU/L,0,B,3.3,true);
 const r=plot(w,127,[-14,14],[-30,30],ticks,[[-8*PI,"−8π"],0,[8*PI,"8π"]],"ω","由延迟产生的相位增量，未折回主值");
 r.seg(-14,14*d,14,-14*d,C,2.3);
 return legend(["基准三角脉冲及其谱",D,true],["当前波形",A],["幅度谱",B],["时移相位",C])+p.end()+q.end()+r.end()+readout(`直流 <b>${fmt(L)}</b>，首个正零点 <b>${fmt(TAU/L,3)} rad/s</b>。第三幅图是时移因子的展开相位，斜率为 ${fmt(-d)}。频谱本身在幅值为零处没有确定相位。`);
});
define("ctfreq",8,"RC 低通对正弦信号的衰减和相移","上图把输入 $\\cos(\\omega t)$ 和电容两端的稳态电压画在一起。下图橙点的高度是两者的幅值比。调高 $\\omega$，看它越过截止角频率 $1/(RC)$ 后，输出幅值和相位怎样变。",[rg("角频率 ω",.5,8,.25,3," rad/s"),rg("时间常数 RC",.1,2,.1,.5," s")],(w,a,t)=>{
 const g=1/hypot(1,t*a),ph=-Math.atan(t*a);
 const p=plot(w,180,[0,6.4],[-1.2,1.2],[0,2,4,6],[-1,0,1],"t/s");
 p.curve(x=>cos(a*x),B,1.9,true);p.curve(x=>g*cos(a*x+ph),A,2.7);
 const q=plot(w,119,[0,8.2],[-.05,1.1],[0,2,4,6,8],[0,1],"ω");
 q.curve(x=>1/hypot(1,x*t),A);q.seg(a,0,a,g,C,1.6,true);q.dot(a,g,C);
 return legend(["输入电压",B,true],["稳态输出电压",A])+p.end()+legend(["增益 |H(jω)|",A],["当前频率处的增益",C])+q.end()+readout(`|H| = <b>${fmt(g,3)}</b>，相位 ${fmt(ph,3)} rad，截止角频率 ${fmt(1/t,2)} rad/s。`)
});
// The ROC sketches share equal x and y scaling so the z-plane contours stay circular.
function plane(w,z,ps,zeros,region,theta,mode="roc",rad=2){
 const span=min(274,w*.57),r=span/2-14,h=2*r+42,x0=span/2+max(0,(w-span-158)/2),y0=h/2,sc=r/rad;
 const X=x=>x0+x*sc,Y=y=>y0-y*sc;
 const circle=(v,col,wd,dash="")=>`<circle cx="${x0}" cy="${y0}" r="${v*sc}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-dasharray="${dash}"/>`;
 let s="";
 if(mode==="roc"){
  const [l,b]=region;
  if(z){
   if(b===rad){
    s+=`<path fill="${A}" opacity=".14" fill-rule="evenodd" d="M${X(-rad)} ${Y(rad)}h${2*r}v${2*r}h${-2*r}z M${X(-l)} ${y0}a${l*sc} ${l*sc} 0 1 0 ${2*l*sc} 0a${l*sc} ${l*sc} 0 1 0 ${-2*l*sc} 0"/>`;
   }else s+=`<g opacity=".16">${circle((b+l)/2,A,(b-l)*sc)}</g>`;
   ps.forEach(p=>s+=circle(abs(p),D,1,"3 4"));
  }else{ s+=box(X(l),Y(rad),(b-l)*sc,2*r,A,.15);ps.forEach(p=>s+=line(X(p),Y(-rad),X(p),Y(rad),D,1,true)); }
 }
 s+=line(X(-rad),y0,X(rad),y0,D,1)+line(x0,Y(rad),x0,Y(-rad),z?D:B,z?1:2);
 if(z)s+=circle(1,B,1.8);
 s+=label(X(rad)+4,y0-6,z?"Re":"σ",D,"end")+label(x0+4,Y(rad)-6,z?"Im":"jω",D,"start");
 if(mode==="geo"){
  const u=z?cos(theta):0,v=z?sin(theta):theta;
  for(const [p,c] of [[ps[0],C],[zeros[0],A]])s+=line(X(p),y0,X(u),Y(v),c,2.2);
  s+=dot(X(u),Y(v),B,3.8);
 }
 const size=zeros.length===2&&w<470?2.25:4;
 ps.forEach(x=>{s+=line(X(x)-size,y0-size,X(x)+size,y0+size,C,2)+line(X(x)+size,y0-size,X(x)-size,y0+size,C,2)});
 zeros.forEach(x=>s+=dot(X(x),y0,A,size,true));
 const infoX=x0+span/2+9;
 s+=label(infoX,y0-33,z?"z 平面":"s 平面",K,"start",14)+label(infoX,y0-8,z?"蓝圈 · 单位圆":"蓝轴 · Re s = 0",B,"start")+label(infoX,y0+15,"× 极点  "+ps.map(a=>fmt(a,3)).join(" , "),C,"start");
 if(zeros.length)s+=label(infoX,y0+37,"○ 零点  "+zeros.map(a=>fmt(a,3)).join(" , "),A,"start");
 if(mode==="roc")s+=label(infoX,y0+60,"阴影 · ROC",A,"start");
 return svg(w,h,s,"复平面零极点与"+(mode==="roc"?"收敛域":"观测点"));
}
function roc(z){
 const a=z?.5:-1,b=z?1.4:1,rad=2;
 const expr=z?["|z| < 0.5","0.5 < |z| < 1.4","|z| > 1.4"]:["σ < −1","−1 < σ < 1","σ > 1"];
 define(z?"zroc":"sroc",z?16:9,z?"z 平面的收敛域与单位圆":"s 平面的收敛域与虚轴",z?"$H(z)=1/[(z-0.5)(z-1.4)]$ 的两个极点将平面分成三个区域。中间的圆环包含完整的蓝色单位圆，对应稳定系统。最外侧的区域对应因果系统。":"$H(s)=1/[(s+1)(s-1)]$ 的两个极点 $-1$ 和 $1$ 将 $s$ 平面分成三个区域。若绿色收敛域在某个极点右侧，这一项对应右边信号，反之对应左边信号。只有两个极点之间的区域包含整条蓝色虚轴，对应稳定系统。",[opt("选择区域",z?["内侧","圆环","外侧"]:["左侧","中间","右侧"],1)],(w,i)=>{
  const stable=i===1;
  return plane(w,z,[a,b],[],[[z?0:-rad,a],[a,b],[b,rad]][i],0,"roc",rad)+readout(`<b>${esc(expr[i])}</b>　${["两项都向左，非因果","一右一左，非因果","两项都向右，因果"][i]}。${stable?"包含":"不包含"}${z?"单位圆":"虚轴"}，${stable?"稳定":"不稳定"}。`)
 });
}
roc(false);roc(true);
for(const z of [false,true]){
 define(z?"zgeo":"sgeo",z?18:10,z?"单位圆上的零极点距离与幅频响应":"虚轴上的零极点距离与幅频响应",z?"$H(z)=(z+1)/(z-0.6)$ 的零点在 $-1$、极点在 $0.6$。拖动角频率 $\\Omega$ 使蓝点沿单位圆移动，绿色线段（到零点距离）与橙色线段（到极点距离）的长度之比即下方幅频曲线的增益。当 $\\Omega=\\pi$ 时蓝点与零点重合，增益降为零。":"$H(s)=s/(s+1)$ 的零点在 $0$、极点在 $-1$。拖动角频率 $\\omega$ 使蓝点沿虚轴移动，绿色线段（到零点距离）与橙色线段（到极点距离）的长度之比，正是下方幅频曲线上橙点处的增益。",[
  z?rg("角频率 Ω",0,1,.01,.32,v=>fmt(v)+"π",true):rg("角频率 ω",0,2,.02,1," rad/s",true)
 ],(w,x)=>{
  const a=z?x*PI:x,p=z?.6:-1,zero=z?-1:0,rad=z?1.4:2.15;
  const dist=(x,v)=>z?hypot(cos(x)-v,sin(x)):hypot(v,x),f=x=>dist(x,zero)/dist(x,p);
  const q=plot(w,123,[0,z?PI:2],[-.1,z?5.45:1.1],z?piTicks.slice(2):[0,1,2],[0,z?5:1],z?"Ω":"ω");
  q.curve(f,B);q.dot(a,f(a),C,4);
  const phi=z?atan2(sin(a),cos(a)-zero)-atan2(sin(a),cos(a)-p):atan2(a,0)-atan2(a,-p);
  const phase=f(a)<1e-10?"增益为零，相位无定义。":"相移约为 "+fmt(phi*180/PI,1)+"°。";
  return plane(w,z,[p],[zero],null,a,"geo",rad)+q.end()+readout(`零点距离 ${fmt(dist(a,zero),3)} ÷ 极点距离 ${fmt(dist(a,p),3)}，<b>|H| = ${fmt(f(a),3)}</b>。${phase}`)
 });
}
define("response",11,"零输入响应与零状态响应的叠加","给 $y'+ay=ax$ 输入单位阶跃。先只改变初值 $y(0^-)$，看蓝色零输入响应和橙色零状态响应中哪一条改变了。再调 $a$，比较两条曲线接近稳态的速度。",[
 rg("初始值 y(0⁻)",-2,2,.25,-1),rg("衰减系数 a",.25,4,.25,1)
],(w,y,a)=>{
 const p=plot(w,220,[0,6],[-2.25,2.25],range(7),[-2,-1,0,1,2]);
 p.curve(x=>y*exp(-a*x),B,1.9,true);p.curve(x=>1-exp(-a*x),C,2,true);p.curve(x=>1+(y-1)*exp(-a*x),A,2.8);
 return legend(["零输入",B,true],["零状态",C,true],["总响应",A])+p.end()+readout(`t = 1 时，${fmt(y*exp(-a),3)} + ${fmt(1-exp(-a),3)} ≈ <b>${fmt(1+(y-1)*exp(-a),3)}</b>。长期趋向 1。`)
});

// Direct-form diagrams use the same state equations for an integrator and a delay.
function diagram(type,ct){
 let s="";const w=512,h=280;
 function wire(x,y,u,v,c=K,arr=false){
  s+=line(x,y,u,v,c,1.75);
  if(arr){
   const dx=Math.sign(u-x),dy=Math.sign(v-y);
   s+=poly([[u-7*dx+3.3*dy,v-7*dy-3.3*dx],[u,v],[u-7*dx-3.3*dy,v-7*dy+3.3*dx]],c,1.6,false,c);
  }
 }
 function node(x,y){s+=dot(x,y,K,14,true)+label(x,y+5,"+",K,"middle",17)}
 function stage(x,y,text,c=K){
  s+=`<rect x="${x-23}" y="${y-15}" width="46" height="30" rx="5" fill="var(--paper)" stroke="${c}" stroke-width="1.6"/>`+label(x,y+5,text,c,"middle",16);
 }
 function gain(x,y,u,num,c){
  const m=(x+u)/2;wire(x,y,m-23*Math.sign(u-x),y,c);stage(m,y,num,c);wire(m+23*Math.sign(u-x),y,u,y,c,true);
 }
 function chain(x,y){
  wire(x,y,x,y+35,K,true);stage(x,y+50,ct?"1/s":"z⁻¹");wire(x,y+65,x,y+100);s+=dot(x,y+100,K,2.8)
 }
 const fb=ct?["−5","−6"]:["0.9","−0.2"],ff=ct?["1","4"]:["0.4","0.3"];
 if(type==="parallel"){
  wire(29,116,62,116);s+=dot(62,116,K,2.6)+label(12,121,"x",K,"start",17);
  [42,184].forEach((y,i)=>{
   wire(62,116,62,y);wire(62,y,106,y,K,true);node(120,y);wire(134,y,202,y,K,true);stage(225,y,"1/s");wire(248,y,287,y);s+=dot(287,y,K,2.6);
   wire(287,y,287,y+62,C);gain(287,y+62,120,i?"−3":"−2",C);wire(120,y+62,120,y+14,C,true);
   gain(287,y,425,i?"−1":"2",A);wire(425,y,425,i?130:102,A,true);
  });
  node(425,116);wire(439,116,482,116,K,true);s+=label(492,121,"y",K,"middle",17);
 }else if(type===0){
  s+=label(15,46,"x",K,"start",17)+label(493,46,"y",K,"middle",17);
  wire(31,40,90,40);s+=dot(90,40,K,2.6);
  if(!ct)gain(90,40,242,"1",A);
  wire(270,40,480,40,K,true);s+=dot(422,40,K,2.6);
  [0,1].forEach(i=>{
   const y=40+100*i;
   chain(90,y);chain(422,y);
   gain(90,y+100,242,ff[i],A);gain(422,y+100,270,fb[i],C);node(256,y+100);wire(256,y+86,256,y+14,K,true)
  });
  if(!ct)node(256,40);
  else {wire(256,54,256,40,A);wire(256,40,270,40,A)}
 }else{
  s+=label(9,47,"x",K,"start",17)+label(500,47,"y",K,"middle",17);
  wire(26,41,104,41,K,true);node(118,41);wire(132,41,254,41);s+=dot(254,41,K,2.5)+label(254,22,"w",K,"middle",16);
  {
   if(!ct)gain(254,41,393,"1",A);
   if(!ct)node(407,41);
   else {wire(407,55,407,41,A);wire(407,41,421,41,A)}
   wire(421,41,482,41,K,true)
  }
  [0,1].forEach(i=>{
   const y=41+100*i;
   chain(254,y);gain(254,y+100,i?118:132,fb[i],C);
   if(!i)node(118,y+100);
   wire(118,y+(i?100:86),118,y+14,C,true);
    gain(254,y+100,i?407:393,ff[i],A);
    if(!i)node(407,y+100);
    wire(407,y+(i?100:86),407,y+14,A,true)
  });
 }
 return svg(w,h,s,"增益、加法器和"+(ct?"积分器":"延迟器")+"方框图");
}
for(const ct of [true,false]){
 define(ct?"blockct":"blockdt",ct?12:18,ct?"两种直接型的积分器数量与连接方式":"两种直接型的延迟器数量与连接方式",ct?"两张框图均实现 $H(s)=(s+4)/(s^2+5s+6)$，每个 $1/s$ 方框代表一个积分器。把分母系数 $5$ 和 $6$ 移至等式右边后，橙色反馈增益变为 $-5$ 和 $-6$。切换直接 I 型（Direct Form I）与直接 II 型（Direct Form II），对比所需积分器数量。":"两张框图均实现 $H=(1+0.4q+0.3q^2)/(1-0.9q+0.2q^2)$（$q=z^{-1}$ 表示延迟一拍）。把分母中的 $-0.9$ 和 $0.2$ 移到等式右边后，橙色反馈增益变为 $0.9$ 和 $-0.2$。切换直接 I 型与直接 II 型，对比所需延迟器数量。",[opt("实现结构",["直接 I 型","直接 II 型"],1)],(w,k)=>
  legend(["前馈",A],["反馈",C])+diagram(k,ct)+readout(ct?
   (k?"两条支路共用 w 的两次积分。反馈计算 w = x − 5qw − 6q²w，前馈计算 y = qw + 4q²w，共需 <b>2 个积分器</b>。":"左侧对 x 积分，右侧对 y 积分。各项相加得到 y = qx + 4q²x − 5qy − 6q²y，共需 <b>4 个积分器</b>。"):
   (k?"两条支路共用 w 的延迟样本。反馈计算 w = x + 0.9qw − 0.2q²w，前馈计算 y = w + 0.4qw + 0.3q²w，共需 <b>2 个延迟器</b>。":"两条链分别延迟 x 和 y。各项相加得到 y = x + 0.4qx + 0.3q²x + 0.9qy − 0.2q²y，共需 <b>4 个延迟器</b>。")))
}
define("circuit",0,"RLC 电路的节点电流守恒","电流 $i_R$ 经过电阻后分成两路。按图中箭头有 $i_R=i_L+i_C$。电感与电容并联，所以写这两条支路的电流时，用的是同一个电压 $y(t)$。",[],()=>{
 let s="";
 const wire=(x,y,X,Y)=>{s+=line(x,y,X,Y,K,1.8)};
 const arrow=(x,y,u,v,c)=>{
  const a=Math.sign(u-x),b=Math.sign(v-y);
  s+=line(x,y,u,v,c,1.9)+poly([[u-a*6-b*3,v-b*6+a*3],[u,v],[u-a*6+b*3,v-b*6-a*3]],c,1.4,false,c);
 };
 wire(66,39,147,39);wire(66,39,66,88);wire(66,130,66,174);wire(66,174,376,174);
 s+=dot(66,109,K,21,true)+label(66,105,"+",K,"middle",17)+label(66,124,"−",K,"middle",17)+label(32,114,"v(t)",K,"middle",16);
 s+=poly([[147,39],[152,31],[162,47],[172,31],[182,47],[192,31],[202,47],[207,39]],K,1.8)+label(177,23,"R",K,"middle",16);
 wire(207,39,376,39);wire(246,39,246,85);wire(246,141,246,174);
 for(let i=0;i<4;i++)s+=`<path d="M246 ${85+14*i} a10 7 0 0 1 0 14" fill="none" stroke="${K}" stroke-width="1.8"/>`;
 s+=label(270,119,"L",K,"middle",16);
 wire(329,39,329,102);wire(329,116,329,174);wire(311,102,347,102);wire(311,116,347,116);
 s+=label(353,114,"C",K,"start",16);
 for(const x of [246,329])for(const y of [39,174])s+=dot(x,y,K,2.7);
 for(const y of [39,174])s+=dot(376,y,A,3.3,true);
 s+=label(376,69,"+",A,"middle",18)+label(376,155,"−",A,"middle",18)+label(386,114,"y(t)",A,"middle",17);
 arrow(86,39,129,39,B);arrow(246,47,246,76,C);arrow(329,47,329,76,A);
 const currentLabel=(x,y,v,c)=>label(x-3,y,"i",c,"middle",16)+label(x+4,y+4,v,c,"middle",11);
 s+=currentLabel(108,27,"R",B)+currentLabel(230,67,"L",C)+currentLabel(311,67,"C",A);
 return svg(416,196,s,"输入电压经电阻连接并联的电感和电容，测量两支路的共同电压");
});
define("sexam",0,"用零极点图与幅频响应判断带通特性","上图的收敛域包含整条虚轴。切换四个测试频率，观察下图的增益。系统抑制直流和高频分量，在 $\\omega=\\sqrt{6}$ rad/s 处增益最大。",[
 opt("检查频率",["直流","√6 rad/s","10 rad/s","30 rad/s"],1)
],(w,i)=>{
 const freq=[0,sqrt(6),10,30][i],mag=x=>15*x/(hypot(x,3)*hypot(x,2));
 const p=plot(w,162,[0,30],[-.12,3.35],[0,[sqrt(6),"√6"],10,20,30],[0,1,2,3],"ω","带通系统幅频响应");
 p.curve(mag,A,2.5,false,0,30,450);p.seg(freq,0,freq,mag(freq),C,1.5,true);p.dot(freq,mag(freq),C,4.2);
 return plane(w,false,[-3,1,2],[0,-1],[-3,1],0,"roc",4)+p.end()+readout(`|H| = <b>${fmt(mag(freq),4)}</b>。${["原点的零点消去了直流。","当 ω² = 6 时，分母中的 ω² 和 36/ω² 相等，增益达到最大值。","此时 ω 已超过峰值频率，频率越高，增益越小。","当 ω 继续增大，增益约为 15/ω，趋于 0。"][i]}`)
});
define("branches",0,"串并联系统的信号路径与支路增益","上支路经过 $H_1$。下支路先经过 $H_2$，再经过 $H_3$，两级增益相乘。最后两路输出相加，得到 $H=H_1+H_2H_3$。",[],()=>{
 let s=line(31,80,69,80,K,1.8)+line(69,37,69,123,K,1.8)+dot(69,80,K,2.5)+label(17,85,"X",K,"middle",16);
 const stage=(x,y,c,t)=>box(x,y-20,73,40,c,.14,6)+label(x+36.5,y+6,t,c,"middle",17);
 const arrow=(x,y,u,c)=>line(x,y,u,y,c,1.9)+poly([[u-7,y-4],[u,y],[u-7,y+4]],c);
 s+=stage(187,37,A,"H₁")+stage(121,123,B,"H₂")+stage(251,123,B,"H₃");
 s+=arrow(69,37,187,A)+line(260,37,380,37,A,1.9)+arrow(69,123,121,B)+arrow(194,123,251,B)+line(324,123,380,123,B,1.9);
 s+=line(380,37,380,65,A,1.9)+line(380,123,380,95,B,1.9)+poly([[376,58],[380,65],[384,58]],A)+poly([[376,102],[380,95],[384,102]],B);
 s+=dot(380,80,K,15,true)+label(380,85,"+",K,"middle",16)+arrow(395,80,430,K)+label(443,85,"Y",K,"middle",16);
 return svg(460,160,s,"输入依次经 H₂ 与 H₃，另一路经 H₁，输出相加")
});
define("dtfs",13,"周期矩形序列的系数与单个脉冲的频谱","上图按编号 $k$ 画出一个周期的系数 $a_k$。下图把每个系数乘以周期 $N$，再按频率 $2\\pi k/N$ 标出。超过或等于 $\\pi$ 的频率减去 $2\\pi$，就落回图中的一个周期。",[
 {...rg("重复周期 N",16,60,1,40," 拍"),ticks:[20,35,60]},
 {...rg("半宽 L",1,7,1,3," 拍"),ticks:[3,5,7]}
],(w,N,L)=>{
 const M=2*L+1,d=TAU/N;
 const f=x=>abs(x)<1e-8?M:sin((L+.5)*x)/sin(x/2);
 const a=plot(w,129,[-.5,N-.5],[-.28*M/N,1.12*M/N],[0,Math.floor(N/2),N-1],[0,[M/N,fmt(M/N,3)]],"k","从直流到第 N−1 次谐波的 DTFS 系数");
 const p=plot(w,187,[-PI,PI],[-max(1.6,.28*M),M*1.08],piTicks,[-max(1,Math.floor(M/5)),0,M],"Ω","单个脉冲的 DTFT 以及按谐波频率取得的采样值");
 const r=min(2.8,.39*(w-74)/N);
 a.stems(range(N),k=>f(k*d)/N,B,r);
 p.curve(f,A);p.stems(range(N,-Math.floor(N/2)).map(k=>k*d),f,B,r);
 return legend(["DTFS 系数 aₖ",B])+a.end()+legend(["单个脉冲的 DTFT",A],["N · aₖ",B])+p.end()+readout("每 "+N+" 拍中有 "+M+" 拍取 1，直流系数 a₀ = "+M+"/"+N+" ≈ <b>"+fmt(M/N,3)+"</b>。下图每隔 2π/"+N+" 取一个点，零频处的高度为 "+M+"。")
});
define("modulate",14,"DTFT 频移与频谱的周期性","给序列乘以 $e^{j\\Omega_0 n}$，频谱就向右平移 $\\Omega_0$。图中只显示一个周期。当峰越过 $\\pi$ 时，超出的部分会从 $-\\pi$ 处重新出现。",[rg("调制频率 Ω₀",0,2,.05,1.8,v=>fmt(v)+"π",true)],(w,s)=>{
 const p=plot(w,192,[-PI,PI],[-.08,1.25],piTicks,[0,.5,1],"Ω");
 const f=x=>max(0,1-abs(mod(x+PI,TAU)-PI)/(.38*PI));
 p.curve(f,D,2,true);p.curve(x=>f(x-s*PI),A,2.7);
 return legend(["原谱",D,true],["移动后的谱",A])+p.end()+readout(`主值区间的峰在 <b>${fmt(mod(s+1,2)-1)}π</b>。移过 2π 恢复原谱。`)
});
define("dtfreq",15,"一阶离散系统的增益与相移","给 $y[n]=a\\,y[n-1]+x[n]$ 输入离散余弦。上图橙点标出当前频率的增益，下图对照输入和稳态输出。改变 $a$ 的正负，比较系统对低频和高频的放大倍数。",[
 rg("反馈系数 a",-.8,.8,.1,.5),rg("输入频率 Ω",0,1,.05,.5,v=>fmt(v)+"π",true)
],(w,a,t)=>{
 const u=t*PI,mag=x=>1/hypot(1-a*cos(x),a*sin(x)),f=mag(u),ph=-atan2(a*sin(u),1-a*cos(u)),hi=1/(1-abs(a)),h=max(1,f);
 const p=plot(w,152,[0,PI],[0,hi*1.13],piTicks.slice(2),[0,hi],"Ω");
 p.curve(mag,A);p.seg(u,0,u,f,C,1.5,true);p.dot(u,f,C,4);
 const q=plot(w,150,[-.3,12.3],[-1.15*h,1.15*h],[0,3,6,9,12],[-h,0,h],"n");
 q.stems(range(13),x=>cos(u*x),B,2,-3);q.stems(range(13),x=>f*cos(u*x+ph),A,2.6,3);
 return legend(["增益 |H|",A],["输入频率处的增益",C])+p.end()+legend(["输入 x[n]",B],["稳态输出 y[n]",A])+q.end()+readout(`|H| = <b>${fmt(f,3)}</b>，相移 ∠H = ${fmt(ph,3)} rad。${a===0?"无反馈，所有频率增益恒为 1。":a>0?"a > 0，系统呈低通特性（低频增强）。":"a < 0，系统呈高通特性（高频增强）。"}`)
});
define("zseries",17,"收敛域决定 Z 变换的幂级数展开方向","同一个 $X(z)=1/(1-az^{-1})$ 可以对应两条序列。切换极点内外的收敛域，看非零样本从第 0 拍向右延伸，还是从第 $-1$ 拍向左延伸。",[opt("收敛域",["外部 |z| > a","内部 |z| < a"]),rg("极点 a",.5,1.5,.1,.8)],(w,k,a)=>{
 const f=x=>k?(x<0?-Math.pow(a,x):0):x>=0?a**x:0;
 const hi=max(1,...range(11,-5).map(x=>abs(f(x))));
 const p=plot(w,202,[-5.4,5.4],k?[-hi*1.14,.2*hi]:[-.2*hi,hi*1.14],[-5,-3,-1,0,1,3,5],[0,k?-hi:hi],"n");
 p.stems(range(11,-5),f,k?C:A);
 return p.end()+readout(k?`按 z 的正幂从 n = −1 向左展开：x[−1] = ${fmt(-1/a,3)}，x[0] = 0。${a>1?"极点在单位圆外，向左衰减且绝对可和。":"极点不在单位圆外，向左不衰减。"}`:`按 z⁻¹ 的幂从 n = 0 向右展开：x[0] = 1，x[1] = ${a}。${a<1?"极点在单位圆内，向右衰减且绝对可和。":"极点不在单位圆内，向右不衰减。"}`)
});

define("filter",19,"滤波器的通带与输出谱线","上图的三条谱线分别代表 1、3、5 Hz 的余弦分量，阴影标出通带。初始的带通滤波器只让 3 Hz 分量通过。切换到带阻滤波器，对照下图，看输出中还剩下哪些频率。",[
 opt("滤波器",["低通","高通","带通","带阻"],2),rg("截止或中心频率",1,5,.5,3," Hz")
],(w,k,fc)=>{
 const f=[1,3,5],g=[1,.7,.5],pass=v=>[v<=fc,v>=fc,abs(v-fc)<=.75,abs(v-fc)>.75][k];
 const p=plot(w,139,[0,6],[0,1.21],range(7),[0,1],"Hz");
 for(const [a,b] of [[[0,fc]],[[fc,6]],[[fc-.75,fc+.75]],[[0,fc-.75],[fc+.75,6]]][k]){
  p.rect(a,b,0,1,A,.12);p.path([[a,0],[a,1],[b,1],[b,0]],A,1.7);
 }
 p.stems(f,(x,i)=>g[i],x=>pass(x)?A:C,4);
 const q=plot(w,153,[0,1],[-2.35,2.35],[0,.25,.5,.75,1],[-2,0,2],"t/s");
 const wave=(t,filter)=>f.reduce((s,v,i)=>s+(!filter||pass(v)?g[i]*cos(TAU*v*t):0),0);
 q.curve(t=>wave(t,false),D,1.8,true);q.curve(t=>wave(t,true),A,2.7);
 return legend(["通过的分量",A],["被滤掉的分量",C])+p.end()+legend(["输入波形",D,true],["输出波形",A])+q.end()+readout(`${k>1?`${k===2?"通带":"阻带"}从 ${fmt(fc-.75)} 到 ${fmt(fc+.75)} Hz。`:`截止频率为 ${fmt(fc)} Hz，边界上的分量通过。`}${f.some(pass)?"保留 "+f.filter(pass).join("、")+" Hz。":"没有分量通过。"}`);
});
define("alias",20,"余弦信号的采样与频率折回","初始采样率是 7 Hz。蓝色的 5 Hz 波形和橙色的 2 Hz 波形都经过绿色采样点。把采样率提高到 11 Hz，比较两条曲线和下方的主频带 $[-f_s/2,f_s/2]$。",[
 rg("原信号频率",1,10,.5,5," Hz"),rg("采样率",3,25,1,7," Hz")
],(w,f,fs)=>{
 const k=Math.floor(f/fs+.5-1e-10),folded=f-k*fs,alias=abs(folded),orig=t=>cos(TAU*f*t);
 const p=plot(w,212,[0,1],[-1.25,1.25],[0,.25,.5,.75,1],[-1,0,1],"t/s");
 p.curve(orig,B,2,false,0,1,470);p.curve(x=>cos(TAU*alias*x),C,2.4,true,0,1,470);
 p.stems(dots(0,1,fs),orig,A,3.7);
 const q=plot(w,106,[-15,15],[-.05,1.18],[-15,-10,-5,0,5,10,15],[0,1],"Hz");
 q.rect(-fs/2,fs/2,0,1.13,A,.12);
 const peaks=[...new Set(range(19,-9).flatMap(i=>[i*fs+f,i*fs-f]).filter(x=>abs(x)<=15))];
 q.stems(peaks,()=>1,x=>abs(x)===alias?C:B,2.6);
 const state=fs>2*f?"采样率大于原频率的两倍，两条曲线重合。":fs===2*f?"每周期采两次，余弦恰好采到峰谷。同频率的正弦在这些时刻都为零。":`发生混叠。${fmt(f)} − ${k} × ${fs} = ${fmt(folded)} Hz。每拍转过 ${fmt(2*f/fs,3)}π，减去 ${k} 个整圈后等效为 ${folded?fmt(2*folded/fs,3)+"π":"0"} 弧度。${folded<0?"零相位余弦是偶函数，负频率取绝对值后波形相同。":""}`;
 return legend(["原余弦波",B],["主频带内的等效余弦波",C,true],["采样值",A])+p.end()+legend(["主频带内的谱线",C],["其他频谱副本",B])+q.end()+readout(`${state}主频带内的余弦频率为 <b>${fmt(alias)} Hz</b>。`);
});
define("reconstruct",21,"零阶保持、线性插值与 sinc 插值对比","对 2 Hz 的余弦波采样。切换三种方法，对照绿线与原波形在相邻样本之间的差别。再把采样率降到 3 Hz，观察混叠对重建的影响。",[
 opt("插值方法",["零阶保持","一阶保持","sinc 插值"],1),rg("采样率",3,16,1,7," Hz")
],(w,k,fs)=>{
 const f=t=>cos(4*PI*t+.42),x=i=>f(i/fs);
 const p=plot(w,220,[0,1],[-1.35,1.35],[0,.25,.5,.75,1],[-1,0,1],"t/s");
 p.curve(f,D,2.2,true);
 if(k===0)p.path(range(fs).flatMap(i=>[[i/fs,x(i)],[(i+1)/fs,x(i)]]).concat([[1,x(fs)]]),A,2.3);
 else if(k===1)p.path(range(fs+1).map(i=>[i/fs,x(i)]),A,2.3);
 else {
  const xs=range(161,-80).map(i=>[i,x(i)]);
  p.curve(t=>xs.reduce((s,[i,v])=>s+v*sinc(PI*(fs*t-i)),0),A,2.3);
 }
 dots(0,1,fs).forEach(t=>p.dot(t,f(t),B,3.3));
 return legend(["2 Hz 余弦",D,true],["重建波形",A],["样本",B])+p.end()+readout(["在每个采样间隔保持左端读数。","相邻样本之间用直线连接。","用 n = −80 至 80 的有限和近似理想插值。"][k]+(fs<4?" 输入已混叠，无法唯一恢复。":fs===4?" 处在临界频率，无法唯一确定相位。":" 采样率高于两倍原频率。"))
});
define("dft",22,"补零对 DFT 频点间距的影响","在四个连续的 1 后面补零，把 DFT 点数从 4 增加到 32。蓝点在同一条绿色幅度谱上越来越密。第一个正零点始终位于 $\\Omega=\\pi/2$，对应的下标从 $k=1$ 增至 $k=8$。",[
 opt("DFT 点数",["4 点","8 点","16 点","32 点"],1)
],(w,k)=>{
 const N=4*2**k,f=u=>hypot(1+cos(u)+cos(2*u)+cos(3*u),sin(u)+sin(2*u)+sin(3*u));
 const p=plot(w,205,[0,TAU],[-.2,4.5],[0,[PI/2,"π/2"],[PI,"π"],[1.5*PI,"3π/2"],[TAU,"2π"]],[0,2,4],"Ω");
 p.curve(f,A);p.stems(range(N).map(i=>i*TAU/N),f,B,3);
 return legend(["原序列 DTFT 的模",A],["DFT 样本",B])+p.end()+readout(`间隔为 ${fmt(2/N,4)}π，共 ${N} 点。第一个正零点仍在 π/2，落在 k = ${N/4}。`)
});
define("circular",22,"将线性卷积按周期折叠为循环卷积","上图的线性卷积有 6 个样本。下图按周期 $N$ 把下标相差 $N$ 的项加在一起。先取 $N<6$，追踪橙色项加到了哪里，再把 $N$ 增至 6。",[
 opt("循环长度",["N = 4","N = 5","N = 6"])
],(w,k)=>{
 const N=4+k,y=[1,1,3,2,5,2],out=range(N).map(i=>y[i]+(y[i+N]||0));
 const p=plot(w,145,[-.5,5.5],[0,7.4],range(6),[0,3,6],"n");
 y.forEach((v,i)=>{p.stems([i],()=>v,i<N?B:C,3);p.text(i,v+.56,v,K)});
 const q=plot(w,145,[-.5,5.5],[0,7.4],range(N),[0,3,6],"r");
 out.forEach((v,i)=>{q.stems([i],()=>v,i+N<6?C:A,3);q.text(i,v+.56,i+N<6?y[i]+"+"+y[i+N]:v,K)});
 return legend(["上图 · 线性卷积",B],["折回项",C],["下图 · 循环卷积",A])+p.end()+q.end()+readout(`y${["₄","₅","₆"][k]} = <b>[${out.join(", ")}]</b>。${k===2?"一个周期正好能放下线性卷积的全部 6 项，所以这次两个结果相同。":`从下标 ${N} 开始，超出一周期的值要加回开头。下标 0 处的结果是 ${y[0]} + ${y[N]} = ${out[0]}。`}`)
});
staticFig("exam-shifted-ramps","三段移位斜坡与第一级输出","上图把三个加数画在同一时间轴上，阴影标出后两段斜坡重叠的区间 $[2,3]$。下图逐点相加，实心点表示跳变处的取值。",w=>{
 const times=[-13,-7,-3,0,3,8],view=title=>plot(w,143,[-14,9],[-.27,3.91],times,[0,1.5,3],"t",title);
 const p=view("三段斜坡分别从 −13、−3、2 开始"),q=view("三段相加，后两段在 2 到 3 之间重叠");
 for(const v of [p,q])v.rect(2,3,0,3.7,C,.14);
 for(const [a,c] of [[-13,B],[-3,A],[2,C]]){
  p.seg(a,0,a+6,3,c,2.5);p.dot(a+6,3,c,3,true);p.dot(a+6,1.5,c,3);
 }
 for(const ps of [[[-14,0],[-13,0],[-7,3]],[[-7,0],[-3,0],[2,2.5],[3,3.5]],[[3,.5],[8,3]],[[8,0],[9,0]]])q.path(ps,A);
 for(const [t,low] of [[-7,0],[3,.5],[8,0]]){
  q.dot(t,low,A,3,true);q.dot(t,low+3,A,3,true);q.dot(t,low+1.5,C,3);
 }
 return legend(["r(t + 10)",B],["r(t)",A],["r(t − 5)",C])+p.end()+legend(["第一级输出 y₁(t)",A])+q.end()+readout("在 t = 3 时，原斜坡取 1.5，延迟 5 的斜坡取 0.5，因此 y₁(3) = 2。");
});
define("ramp",0,"斜坡信号的时间变换与周期延拓","追踪原斜坡在 $t=3$ 秒处的跳变。切换到偶部、奇部、时间变换或周期延拓，看看跳点移到哪里。空心圆标出左右极限，橙色实心点取两者的平均值。",[opt("显示波形",["原信号","偶部","奇部","x(3 − 3t)","周期延拓"],3)],(w,k)=>{
 const periodic=k===4, odd=k===2;
 const name=["原信号 x(t)","偶部 xₑ(t)","奇部 xₒ(t)","时间变换后 x(3 − 3t)","延拓后的周期信号"][k];
 const p=plot(w,174,periodic?[-11,13]:[-4,4],odd?[-1.9,1.9]:[-.2,3.5],periodic?[-10,-8,0,2,10,12]:[-3,0,1,2,3],odd?[-1.5,0,1.5]:[0,1.5,3],"t/s",name);
 const jump=(t,y)=>{
  p.dot(t,0,A,3.5,true);p.dot(t,y,A,3.5,true);p.dot(t,y/2,C,3.6);
 };
 if(k<3){
  const left=k===0?0:odd?-1.5:1.5,right=k===0?3:1.5;
  p.seg(-4,0,-3,0,A,2.3);p.seg(-3,left,3,right,A,2.3);p.seg(3,0,4,0,A,2.3);
  if(left)jump(-3,left);
  jump(3,right);
 }else{
  let start=periodic?-11:-4;
  for(const t of periodic?[-10,0,10]:[0]){
   p.seg(start,0,t,0,A,2.3);p.seg(t,3,t+2,0,A,2.3);jump(t,3);start=t+2;
  }
  p.seg(start,0,periodic?13:4,0,A,2.3);
 }
 const note=["斜坡在跳变前趋近 3，按半高约定取 x(3) = 3/2。","两个方向的斜坡相加再除以 2，区间内高度为 3/2，两个端点都取 3/4。","原波形减去镜像再除以 2，区间内得到 t/2。左端点取 −3/4，右端点取 3/4。","令 3 − 3t = 3，得到 t = 0。跳点移到了 0 秒，取值仍为 3/2。","每段持续 2 秒，接下来 8 秒内信号为零。每隔 10 秒，跳点和斜坡一起重复。"][k];
 return legend([name,A])+p.end()+readout(note);
});
