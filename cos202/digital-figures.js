"use strict";
(() => {
// The same pass bands appear once on the analog axis and periodically on the digital axis.
define("dig-bands",19,"扫频信号与模拟、数字滤波器的通带","上图在 1 秒内从 0 扫到 24 Hz。中图把这些频率对应到模拟频率轴，下图按 48 Hz 采样率换算成数字角频率。三幅图的阴影表示同一组频率。",[
 opt("通带",["低通","高通","带通","带阻"],2)
],(w,k)=>{
 const intervals=[[[0,.32]],[[.68,1]],[[.32,.68]],[[0,.32],[.68,1]]][k];
 const p=plot(w,128,[0,1],[-1.23,1.23],[0,.32,.68,1],[-1,1],"t/s","扫频信号与通过时段");
 const wave=x=>sin(TAU*(12*x*x));
 p.curve(wave,D,1.35,false,0,1,650);
 for(const [a,b] of intervals){p.rect(a,b,-1.19,1.19,A,.12);p.curve(wave,A,2.1,false,a,b)}
 const axes=[false,true].map(dt=>{
  const q=plot(w,110,[-3,3],[-.1,1.28],dt?range(7,-3).map(i=>[i,i?["−3π","−2π","−π","","π","2π","3π"][i+3]:"0"]):[[-1,"−ωᵣ"],0,[1,"ωᵣ"]],[0,1],dt?"Ω":"ω",dt?"数字滤波器每隔 2π 重复":"模拟滤波器在整条频率轴上的响应");
  const band=x=>intervals.some(([a,b])=>x>=a&&(x<=b||b===1));
  const value=x=>+band(abs(dt?mod(x+1,2)-1:x));
  const c=dt?B:A;
  let v=value(-3),s=-3;
  for(let i=1;i<=600;i++){
   const x=i/100-3,y=value(x);
   if(v!==y||i===600){if(v)q.rect(s,x,0,1,c,.12);q.seg(s,v,x,v,c,2);q.seg(x,v,x,y,c,2);s=x;v=y}
  }
  return q.end();
 });
  return legend(["扫频信号落在通带内的时段",A],["数字频响",B])+p.end()+axes.join("")+readout("扫频终点 24 Hz 对应中图的 ωᵣ = 48π rad/s，也对应下图的 Ω = π rad/sample。数字频响每隔 2π 重复一次，所以 Ω = ±2π 都等效于直流。");
});

define("dig-ideal",0,"理想低通的响应延伸到负时间","通带增益为 1，截止角频率为 $\\pi$。对矩形频响做反变换，得到向两侧无限延伸的 sinc 波形。橙色部分表示冲激到达前已有输出，所以理想低通是非因果系统。",[],w=>{
 const p=plot(w,96,[-2,2],[-.12,1.22],[[-1,"−π"],0,[1,"π"]],[0,1],"ω","增益为 1 的理想低通通带");
 p.rect(-1,1,0,1,B,.1);p.path([[-2,0],[-1,0],[-1,1],[1,1],[1,0],[2,0]],B);
 const q=plot(w,128,[-5,5],[-.38,1.12],range(11,-5),[0,1],"t","具有负时间拖尾的 sinc 冲激响应");
 for(const [a,b,c] of [[-5,0,C],[0,5,A]])q.curve(t=>sinc(PI*t),c,2.3,false,a,b);
 q.dot(0,1,A);
 return p.end()+q.end();
});

define("dig-spec",0,"由通带和阻带容差确定过渡带","两幅图的横轴单位都是 $\\pi\\times10^4$ rad/s。上图用线性刻度找出增益降到 0.891 的位置，下图用分贝刻度找出增益降到 $-40$ dB 并保持在其下的位置。中间的橙色区域就是过渡带。",[],w=>{
 const a=3.4,b=4.12;
 const p=plot(w,141,[0,8],[0,1.19],[0,2,[a,"3.4"],6,8],[0,[.8913,"0.891"]],"","通带纹波与边缘");
 const q=plot(w,146,[0,8],[-80,12],[0,2,[b,"4.12"],6,8],[0,-40,-80],"","以 dB 标出的阻带");
 // Sketch the specified envelope, not a fit to the polynomial coefficients.
 const ripple=t=>-.5+.5*cos(TAU*2.5*(t/a)**1.6);
 const db=t=>t<=a?ripple(t):t<=b?-1-39*((t-a)/(b-a))**1.3:
  t<=4.65?-40-36*sin(PI*(t-b)/(4.65-b))**4:
  t<=6?-40-40*((t-4.65)/1.35)**3:-43-37*exp(-4*(t-6));
 for(const [v,h,l] of [[p,1.15,0],[q,9,-80]]){
  v.rect(0,a,l,h,A,.08);v.rect(a,b,l,h,C,.12);v.rect(b,8,l,h,B,.08);
  v.seg(a,l,a,h,D,1,true);v.seg(b,l,b,h,D,1,true);
 }
 p.seg(0,.8913,a,.8913,A,1.6,true);q.seg(b,-40,8,-40,B,1.6,true);
 p.curve(x=>10**(db(x)/20),K,1.9);q.curve(db,K,1.9);
 return legend(["通带",A],["过渡带",C],["阻带",B])+p.end()+q.end()+readout("通带边缘约为 3.4π × 10⁴ rad/s，阻带边缘约为 4.12π × 10⁴ rad/s，两者相差 0.72π × 10⁴ rad/s。");
});

define("dig-rc",19,"RC 电路的输出端与滤波特性","绿色标出测量电压的元件。保持频率不变，切换输出端，比较两路的增益和相移。横轴上的 1 表示当前频率等于截止频率。",[
 opt("测量位置",["测电容电压","测电阻电压"]),rg("相对频率 ω / ωc",.05,4,.05,1,"",true)
],(w,k,u)=>{
 const mid=w/2,x=mid-85,r=mid+82;
 const points=range(11).map(i=>[mid-52+7*i,28+(i>0&&i<10?(i%2?7:-7):0)]);
 let s=poly([[x,67],[x,28],[mid-52,28]],K,1.6)+poly(points,k?A:D,2.3)+poly([[mid+18,28],[r,28],[r,65]],K,1.6);
 s+=line(r-16,65,r+16,65,k?D:A,3)+line(r-16,74,r+16,74,k?D:A,3)+poly([[r,74],[r,113],[x,113],[x,67]],K,1.6);
 s+=dot(x,70,K,16,true)+label(x,75,"∿",K,"middle",18)+label(x-23,75,"输入",D,"end");
 s+=label(mid-18,17,"R",k?A:D)+label(r+24,74,"C",k?D:A);
 s+=k?poly([[mid-54,29],[mid-54,60],[mid+22,60],[mid+22,29]],A,1.5,true)+label(mid-16,78,"输出",A):
 poly([[r,42],[r-49,42],[r-49,94],[r,94]],A,1.5,true)+label(r-57,72,"输出",A,"end");
 const mag=z=>(k?z:1)/hypot(z,1),ph=z=>(k?90:0)-Math.atan(z)*180/PI;
 const p=plot(w,115,[0,4],[-.05,1.13],range(5),[0,1],"ω/ωc","RC 电路幅频曲线");
 const q=plot(w,108,[0,4],k?[-5,100]:[-100,5],range(5),k?[0,[90,"90°"]]:[[-90,"−90°"],0],"ω/ωc","RC 电路的相频曲线");
 for(const [v,f,c] of [[p,mag,A],[q,ph,B]]){
  v.curve(f,c,2.2,false,v===q&&k ? .005 : 0,4);v.seg(u,0,u,f(u),C,1.6,true);v.dot(u,f(u),C,3.5);
 }
 return svg(w,125,s,"串联 RC 分压电路")+legend(["幅值",A],["相位",B],["当前频率",C])+p.end()+q.end()+readout("当前测"+(k?"电阻电压，电路呈高通特性":"电容电压，电路呈低通特性")+"。幅值增益为 <b>"+fmt(mag(u),3)+"</b>，相位为 <b>"+fmt(ph(u),1)+"°</b>。");
});

define("dig-butter",19,"巴特沃斯滤波器的阶数与通阻带指标","通带内要求 $\\omega\\le5$ 时增益至少为 0.8，阻带内要求 $\\omega\\ge20$ 时增益最多为 0.2。先调截止角频率，再增加阶数，看曲线何时能同时穿过两个目标区域。虚线是一阶响应。",[
 rg("阶数 N",1,10,1,2),rg("截止 ωc",3,16,.1,8," rad/s")
],(w,n,c)=>{
 const f=(x,k=n)=>1/sqrt(1+(x/c)**(2*k));
 const p=plot(w,210,[0,25],[-.03,1.1],[0,5,10,15,20,25],[0,.2,.8,1],"ω","不同阶数的 Butterworth 低通幅值");
 p.rect(0,5,.8,1,A,.18);p.rect(20,25,0,.2,B,.17);p.curve(x=>f(x,1),D,1.5,true);p.curve(x=>f(x),A,2.6);
 for(const [x,y,ok] of [[5,.8,f(5)>=.8],[20,.2,f(20)<=.2]]){
  p.seg(x,0,x,1.03,D,1,true);p.dot(x,y,D,3.5,true);p.dot(x,f(x),ok?A:C,3.5)
 }
 p.dot(c,1/sqrt(2),B,3.2);
 return p.end()+readout("ω = 5 rad/s 处增益为 <b>"+fmt(f(5),4)+"</b>，ω = 20 rad/s 处增益为 <b>"+fmt(f(20),4)+"</b>。"+(f(5)<.8?"通带衰减过大，":"通带达标，")+(f(20)>.2?"阻带衰减不足。":"阻带达标。"));
});

const arrow=(x,y,u,v,c=K)=>{
 const t=atan2(v-y,u-x);
 return line(x,y,u,v,c,1.6)+poly([[u-6*cos(t+.46),v-6*sin(t+.46)],[u,v],[u-6*cos(t-.46),v-6*sin(t-.46)]],c,1.6);
};
function block(x,y,width,name,c=A){
 return box(x-width/2,y-14,width,28,c,.1,5)+label(x,y+4.4,name,c,"middle",13);
}
define("dig-memory",19,"FIR 与 IIR 滤波器的冲激响应长度","输入只在第 0 拍为 1，方框 $z^{-1}$ 表示延迟一拍。依次切换三种结构，对照第 1 拍之后的冲激响应和最下方的幅频曲线。",[
 opt("滤波器结构",["两点平均（FIR）","正反馈 +0.6（IIR）","负反馈 −0.6（IIR）"])
],(w,k)=>{
 const a=[0,.6,-.6][k],m=w/2,l=m-77,r=m+77;
 const y=n=>k?a**n:n<=1?.5:0,F=x=>k?1/hypot(1-a*cos(x),a*sin(x)):abs(cos(x/2));
 let s=label(l-49,26,"x[n]",D)+label(r+49,26,"y[n]",D);
 s+=arrow(l-29,22,k?m-12:l,22)+arrow(k?m+12:r,22,r+28,22)+dot(m,22,K,12,true)+label(m,27,"+",K,"middle",16);
 const x=k?r:l;
 s+=dot(x,22,K,2.4)+arrow(x,22,x,51)+block(x,65,46,"z⁻¹",B)+poly([[x,79],[x,98],[m+(k?24:-24),98]],K,1.6)+block(m,98,48,k?fmt(a):"0.5",k?C:A)+arrow(m,84,m,34);
 if(!k)s+=line(l,22,l+13,22,K,1.6)+block(l+35,22,44,"0.5")+arrow(l+57,22,m-12,22)+line(m+12,22,r,22,K,1.6);
 const p=plot(w,119,[-.4,8.4],[-.75,1.15],range(9),[-.5,0,.5,1],"n","单位冲激输入下的前九个输出样本");
 p.rect(.65,1.35,-.75,1.15,C,.10);
 p.stems(range(9),y,n=>n===1?C:A,3.2);
 const q=plot(w,119,[-PI,PI],[-.05,k?2.7:1.15],piTicks,[0,k?2.5:1],"Ω","递归滤波与平均的幅值增益");
 q.curve(F,B);
 const note=[
  "两点平均仍用到上一拍的 1，因此 y[1] = (0 + 1)/2 = 0.5。从第 2 拍起，参加平均的两个数都是 0。",
  "y[1] = 0 + 0.6 × 1 = 0.6。此后每拍把上次的输出乘以 0.6，样本同号并逐渐衰减。下图的增益在低频端更大。",
  "y[1] = 0 − 0.6 × 1 = −0.6。此后每拍把上次的输出乘以 −0.6，样本正负交替并逐渐衰减。下图的增益在高频端更大。"
 ][k];
 return svg(w,122,s,"输入经过延迟器和乘法器到达求和点的路径")+legend(["冲激响应",A],["第 1 拍",C],["幅值增益 |H|",B])+p.end()+q.end()+readout("第 1 拍的输入已回到 0。"+note);
});

define("dig-adc",0,"音频信号的模数转换与数模转换","从左上角沿箭头读。输入端的低通滤波器在采样前消除高频干扰，输出端的低通滤波器滤去数模转换后多出的频谱副本。",[],w=>{
 const names=[["抗混叠低通","采样保持","模数转换"],["数字处理","数模转换","重建低通"]];
 const captions=[["先限带","取值并保持","量化、编码"],["处理序列","输出电平","滤除镜像"]];
 const m=w/2,u=min(w*.315,179),bw=min(120,u-19);
 let s="";
 for(let j=0;j<2;j++){
  const dir=1-2*j,y=24+104*j;
  names[j].forEach((n,i)=>{
   const x=m+dir*(i-1)*u,c=i===0&&j?B:i===2&&j?C:A;
   s+=block(x,y,bw,n,c)+label(x,y+33,captions[j][i]);
   if(i<2)s+=arrow(x+dir*(bw/2+1),y,x+dir*(u-bw/2-2),y);
  });
 }
 s+=arrow(m+u,65,m+u,111,B)+label(m+u-9,92,"x[n]",B,"end",13);
 s+=label(m-u,91,"模拟声音 → 数字 → 模拟声音",K,"start",13);
 return svg(w,171,s,"上排从左到右经过抗混叠低通、采样保持和 ADC，下排从右到左经过 DSP、DAC 和重建低通")+readout("模数转换器（ADC）将每次读到的电压量化并编码。数字信号处理器（DSP）处理这些样本后，数模转换器（DAC）将每个数值转换为相应的电平，形成阶梯状电压。");
});

define("dig-comb",0,"用单位冲激列对连续信号采样","每隔 $T_s=0.25$ 秒放一个单位冲激。下图的虚线保留了上图的原波形，箭头的方向和长度分别表示每个采样值的正负和大小。",[],w=>{
 const f=t=>.9*cos(PI*t)+.2*sin(TAU*t),xs=dots(-1,1,8);
 const view=(title,fn,c)=>{
  const v=plot(w,c===B?79:121,[-1.1,1.1],c===B?[0,1.32]:[-1.2,1.2],[-1,-.5,0,.5,1],c===B?[0,1]:[-1,0,1],"t/s",title);
  if(c!==B)v.curve(f,c===A?A:D,c===A?2.1:1.3,c!==A);
  if(fn)xs.forEach(t=>v.add(abs(fn(t))<1e-8?dot(v.X(t),v.Y(0),c,2.3):arrow(v.X(t),v.Y(0),v.X(t),v.Y(fn(t)),c)));
  return v.end();
 };
 return legend(["原波形",A],["采样时钟",B],["加权冲激",C])+view("连续波形",null,A)+view("等间隔单位冲激",()=>1,B)+view("各时刻的冲激面积等于采样值",f,C)+readout("在 t = 0 s 和 1 s，样本值分别是 0.9 和 −0.9。中图的单位冲激乘以这些数，就得到下图中方向相反、权重大小相等的两根冲激。");
});

define("dig-replicate",20,"采样率过低时的频谱混叠","原信号的最高频率为 3 Hz。把采样率从 8 Hz 逐渐降到 5 Hz，观察中图里相邻频谱副本何时开始重叠。下图把同一结果画在数字角频率轴上。",[
 rg("采样率 fₛ",4,10,.5,8," Hz")
],(w,fs)=>{
 const tri=z=>max(0,1-abs(z)/3),copies=range(9,-4);
 const total=z=>copies.reduce((s,k)=>s+fs*tri(z-k*fs),0);
 const p=plot(w,96,[-12,12],[-.08,1.25],[-9,-3,0,3,9],[0,1],"Hz","带限连续信号的原谱");
 p.curve(tri,A);
 const q=plot(w,128,[-12,12],[-.08*fs,1.21*fs],[[-fs,"−fₛ"],0,[fs,"fₛ"]],[0,fs],"Hz","连续频率轴上的等间距副本及其和");
 const r=plot(w,126,[-3,3],[-.08*fs,1.21*fs],range(7,-3).map((k,i)=>[k,["−3π","−2π","−π","0","π","2π","3π"][i]]),[0,fs],"Ω","每隔 2π 重复的离散时间频谱");
 q.rect(-fs/2,fs/2,0,1.15*fs,B,.08);r.rect(-1,1,0,1.15*fs,B,.08);
 for(const k of copies){
  if(abs(k*fs)>15)continue;
  q.curve(x=>fs*tri(x-k*fs),k?C:A,2.4,true,max(-12,k*fs-3),min(12,k*fs+3));
 }
 q.curve(total,K,1.1);r.curve(x=>total(x*fs/2),B,2.3);
 if(fs<6)for(const t of [-1,1]){
  q.rect(t*fs/2-(6-fs)/2,t*fs/2+(6-fs)/2,0,fs,C,.14);
  r.rect(t-(6-fs)/fs,t+(6-fs)/fs,0,fs,C,.14);
 }
 return legend(["原谱",A],["相邻副本",C,true],["各副本之和",K],["DTFT",B])+p.end()+q.end()+r.end()+readout(`相邻副本的中心相距 <b>${fmt(fs)} Hz</b>，每份副本的峰值都是 ${fmt(fs)}。下图中，原谱的边缘对应 ±${fmt(6/fs,3)}π。<br>${fs>6?"相邻副本之间还有 "+fmt(fs-6)+" Hz 的空隙，没有混叠。":fs===6?"相邻副本恰好在高度为零的边缘接触。":"相邻副本重叠了 "+fmt(6-fs)+" Hz。两条斜边相加形成平顶，已经发生混叠。"}`);
});

define("dig-kernel",21,"三种插值核的频率响应与重建频谱","上图是插值核，中图是它的归一化幅频响应。下图把灰色采样频谱乘以中图的增益，得到绿色重建频谱。切换三种核，比较基带边缘和带外镜像分别还剩多少。",[
 opt("插值核",["矩形 · ZOH","三角形 · FOH","理想 sinc"])
],(w,k)=>{
 const h=x=>[+(x>=0&&x<1),max(0,1-abs(x)),sinc(PI*x)][k];
 const H=x=>[abs(sinc(PI*x)),sinc(PI*x)**2,+(abs(x)<.5)][k];
 const p=plot(w,128,[-3.3,3.3],[-.35,1.2],range(7,-3),[0,1],"t/Tₛ","该方法对一个单位样本的响应");
 if(!k){
  p.path([[-3.3,0],[0,0],[0,1],[1,1],[1,0],[3.3,0]],A);
  p.dot(0,1,A);p.dot(1,1,A,3,true);p.dot(1,0,A);
 }else p.curve(h,A);
 const q=plot(w,135,[-2,2],[-.03,1.21],[-2,-1,-.5,0,.5,1,2],[0,1],"f/fₛ","幅度增益除以采样周期");
 q.rect(-.5,.5,0,1.15,B,.11);
 for(const x of [-1,1])q.seg(x,0,x,1.15,C,1.5,true);
 if(k===2)q.path([[-2,0],[-.5,0],[-.5,1],[.5,1],[.5,0],[2,0]],B);
 else q.curve(H,B);
 const r=plot(w,110,[-2,2],[-.03,1.2],[-2,-1,0,1,2],[0,1],"f/fₛ","三角谱经过插值核之后的剩余镜像");
 const samples=x=>max(0,1-abs(x-Math.round(x))/.4);
 r.curve(samples,D,1.2,true);
 r.curve(x=>samples(x)*H(x),A);
 return legend(["插值核 h(t)",A])+p.end()+legend(["幅值增益 |H| / Tₛ",B],["±fₛ 的位置",C,true])+q.end()+legend(["采样频谱",D,true],["重建频谱",A])+r.end()+readout(["矩形核会压低基带边缘，仍留有带外镜像。","三角核的旁瓣更小，但基带边缘衰减也更强。","理想低通完整保留基带内的三角谱，并消除所有镜像。"][k]);
});

define("dig-sum",21,"各样本的插值波形与叠加结果","三个非零样本分别为 1、0.6 和 $-0.5$。三条虚线各表示一个样本的贡献，绿线是它们的和。把竖线移到第 1 拍，再移到两拍中间，比较哪些项在起作用。",[
 rg("位置 t / Tₛ",-1,3,.05,.5,"",true)
],(w,t)=>{
 const a=[1,.6,-.5],c=[B,C,D];
 const vals=x=>a.map((b,i)=>b*sinc(PI*(x-i))),sum=x=>vals(x).reduce((v,b)=>v+b,0);
 const q=plot(w,214,[-2,4],[-.85,1.35],range(7,-2),[-.5,0,.5,1],"t/Tₛ","三条移位缩放的 sinc 函数之和");
 a.forEach((_,i)=>q.curve(x=>vals(x)[i],c[i],1.5,true));
 q.curve(sum,A,2.9);q.seg(t,-.85,t,1.35,K,1.3,true);
 a.forEach((v,i)=>q.dot(i,v,A,3.6,true));vals(t).forEach((v,i)=>q.dot(t,v,c[i],3));
 q.dot(t,sum(t),A,4);
 const terms=vals(t).map(x=>fmt(x,3)).map((n,i)=>i&&n.startsWith("−")?"("+n+")":n);
 return legend(["x[0] 的贡献",B,true],["x[1] 的贡献",C,true],["x[2] 的贡献",D,true],["叠加结果",A])+q.end()+readout(terms.join(" + ")+" ≈ <b>"+fmt(sum(t),3)+"</b>。"+(Number.isInteger(t)?t<0||t>2?"这个采样时刻的样本值为零，图中的三个核也都取零。":"此时只有对应位置的核取 1，其余核全为零。":"在两拍之间，三项都参与求和。"));
});

define("dig-grid",0,"同一信号的 CTFT、DTFT 与 DFT","左列是时域波形，右列是频谱的模。对三角脉冲每秒采样一次，得到 $[0,0.5,1,0.5]$。它的 DTFT 每隔 $2\\pi$ 重复，4 点 DFT 取其中一个周期的 4 个等距值。",[],w=>{
 const W=w/2-3,rows=[];
 for(let i=0;i<3;i++){
  const p=plot(W,104,[-.45,4.5],[-.04,1.3],[0,2,4],[0,1],i?"n":"t","三角脉冲的时域表示");
  const q=plot(W,104,[-2.05,2.05],[-.08,2.4],[[-2,"−2π"],0,[2,"2π"]],[0,2],["ω","Ω","Ω"][i],"三角脉冲的变换");
  const f=t=>max(0,1-abs(t-2)/2),F=x=>1+cos(PI*x);
  if(!i){p.curve(f,A);q.curve(x=>2*sinc(PI*x)**2,B)}
  else{
   p.stems(range(4),f,A,2.8);
   q.curve(F,i===1?B:D,i===1?2:1.2,i===2);
   if(i===2)q.stems([-1,-.5,0,.5],F,B,3);
  }
  rows.push('<div class="diagram-caption">'+["CTFT · 连续波形","DTFT · 频谱每 2π 重复","DFT · 在一个周期取四点"][i]+'</div><div class="pair-plot">'+p.end()+q.end()+'</div>');
 }
 return rows.join("")+readout("最后一行选在 [−π, π) 显示四个频点。−π 和 −π/2 分别与 π 和 3π/2 等效。");
});
define("dig-wheel",22,"用旋转因子计算八点 DFT","序列 $[1,1,1,1,0,0,0,0]$ 只有前四项参与求和。左图的数字是旋转因子的指数，右图把这四个向量首尾相接。把 $k$ 从 1 改为 2，可以看到终点回到起点，对应的频域样本变为零。",[
 rg("频率下标 k",0,7,1,1,"",true)
],(w,k)=>{
 const u=w*.24,v=104,r=min(69,.155*w);
 let s=dot(u,v,D,r,true)+line(u-r-9,v,u+r+9,v,G)+line(u,v-r-9,u,v+r+9,G);
 const xy=(i,d)=>[d*cos(TAU*i/8),d*sin(TAU*i/8)];
 for(let i=0;i<8;i++){
  const [x,y]=xy(i,r),[a,b]=xy(i,r+15);
  s+=line(u,v,u+x,v+y,G,1.2)+dot(u+x,v+y,D,2.5)+label(u+a,v+b+4,i,K);
 }
 const path=[[0,0]],indices=range(4).map(n=>n*k%8);
 indices.forEach(i=>{
  const [x,y]=xy(i,r),[dx,dy]=xy(i,1),[a,b]=path.at(-1);
  s+=arrow(u,v,u+x,v+y,A)+dot(u+x,v+y,A,3.5);
  path.push([a+dx,b+dy]);
 });
 const [re,im]=path.at(-1);
 const xs=path.map(a=>a[0]),ys=path.map(a=>a[1]),scale=min(47,(.44*w-17)/max(2.5,max(...xs)-min(...xs)),150/max(2,max(...ys)-min(...ys)));
 const X=x=>.752*w+scale*(x-(min(...xs)+max(...xs))/2),Y=y=>v+scale*(y-(min(...ys)+max(...ys))/2);
 s+=line(.5*w,18,.5*w,188,G)+line(w*.53,Y(0),w*.98,Y(0),G)+line(X(0),16,X(0),192,G);
 for(let i=1;i<5;i++)s+=arrow(X(xs[i-1]),Y(ys[i-1]),X(xs[i]),Y(ys[i]),B);
 s+=dot(X(0),Y(0),K,3,true)+line(X(0),Y(0),X(re),Y(im),C,2,true)+dot(X(re),Y(im),C,3.5);
 s+=label(u,210,"指数 kn mod 8",D)+label(.752*w,210,"向量相加",D);
 const val=x=>fmt(abs(x)<1e-8?0:x,3);
 return svg(w,224,s,"单位圆上的八个旋转因子及按顺序相加的向量")+readout("取指数 "+indices.join("、")+"。X["+k+"] ≈ <b>"+val(re)+(im>1e-8?" − ":" + ")+val(abs(im))+"j</b>，模为 "+val(hypot(re,im))+"。"+(k===0?"四项方向相同，直流项就是四个样本的和。":hypot(re,im)<1e-8?"终点回到起点，四项抵消。":"橙点与起点之间的距离就是幅值。"));
});

define("dig-wrap",22,"周期延拓下的循环移位与反转","上图把 $[1,2,3,4]$ 每隔 4 拍重复一次。平移或反转后，读取下图绿色区域中 $n=0$ 到 3 的四个样本，就得到循环运算的结果。",[
 opt("操作",["循环右移","循环左移","循环反转"])
],(w,k)=>{
 const f=n=>mod(n,4)+1,g=n=>f([n-1,n+1,-n][k]),ix=range(12,-4);
 function view(fn,desc){
  const p=plot(w,118,[-4.6,7.6],[0,4.75],[-4,-1,0,1,2,3,4,7],[0,2,4],"n",desc);
  p.rect(-.5,3.5,0,4.6,A,.1);
  p.stems(ix,fn,n=>n>=0&&n<4?A:D,2.7);
  for(let n=0;n<4;n++)p.text(n,fn(n)+.37,fn(n),K);
  return p.end();
 }
 return view(f,"上图为周期原序列")+view(g,"下图为移位或反转后的序列")+readout(["向右移一格，读 x[n−1]。","向左移一格，读 x[n+1]。","反转后读 x[−n]，零号样本保持原位。"][k]+"得到 <b>["+range(4).map(g).join(", ")+"]</b>。");
});

define("dig-matrix",22,"用循环矩阵逐行计算循环卷积","把绿色行和蓝色列中的对应元素相乘，再把四个乘积相加，结果就填到橙色位置。逐行切换 $n$，看上一行末尾的系数怎样移到下一行的开头。",[
 rg("输出下标 n",0,3,1,0,"",true)
],(w,n)=>{
 const a=[1,2,3,1],h=[1,-1,2,0],z=min(39,(w-22)/8.7),m=w/2;
 const r=i=>range(4).map(j=>h[mod(i-j,4)]),prod=i=>r(i).map((c,j)=>c*a[j]),total=i=>prod(i).reduce((s,b)=>s+b,0);
 let s="";
 const lx=m-4*z,xx=m+1.2*z,yy=m+3.5*z;
 const y=i=>50+i*32;
 s+=label(lx+1.5*z,19,"h 的循环矩阵",A)+label(xx,19,"x",B)+label(yy,19,"y",C);
 s+=box(xx-.48*z,34,z,128,B,.09,6)+label(xx-1.25*z,104,"×",D,"middle",17)+label(yy-1.15*z,104,"=",D,"middle",17);
 for(let i=0;i<4;i++){
  if(i===n)s+=box(lx-.42*z,y(i)-14,3.84*z,28,A,.15,6)+box(yy-.48*z,y(i)-14,z,28,C,.13,6);
  r(i).forEach((v,j)=>s+=label(lx+j*z,y(i)+5,fmt(v),i===n?A:D,"middle",15));
  s+=label(xx,y(i)+5,a[i],B,"middle",15)+label(yy,y(i)+5,total(i),i===n?C:D,"middle",15);
 }
 return svg(w,174,s,"四点循环卷积的矩阵乘法")+readout("y["+n+"] = "+r(n).map((v,i)=>(v<0?"(−1)":v)+" × "+a[i]).join(" + ")+" = <b>"+total(n)+"</b>");
});

staticFig("dig-types","四类理想滤波器的通带","阴影是增益为 1 的通带，外面的增益为 0。给带通和带阻滤波器选用同一对边界 $v_1,v_2$，其中一种保留的频率正好是另一种抑制的频率。",()=>{
 function band(name,c,span,cuts){
  const xt=[0,...cuts.flatMap(([edge,suffix])=>[[-edge,"−v"+suffix],[edge,"v"+suffix]])];
  const p=plot(236,98,[-1,1],[0,1.25],xt,[0,1],"v",name+"的幅值增益");
  const parts=span.flatMap(([a,b])=>a===0?[[-b,b]]:[[-b,-a],[a,b]]).sort((a,b)=>a[0]-b[0]);
  let x=-1;
  for(const [a,b] of parts){
   p.rect(a,b,0,1,c,.14);
   if(a>-1){p.seg(x,0,a,0,c,2);p.seg(a,0,a,1,c,2)}
   p.seg(a,1,b,1,c,2.3);
   if(b<1)p.seg(b,1,b,0,c,2);
   x=b;
  }
  if(x<1)p.seg(x,0,1,0,c,2);
  return [name,p.end()];
 }
 const one=[[.43,"꜀"]],two=[[.29,"₁"],[.74,"₂"]];
 return figurePanels(band("低通 LPF",A,[[0,.43]],one),band("高通 HPF",B,[[.43,1]],one),
  band("带通 BPF",A,[[.29,.74]],two),band("带阻 BSF",B,[[0,.29],[.74,1]],two));
});

staticFig("dig-orders","巴特沃斯低通的阶数与衰减速度","用截止角频率作单位，横轴为 $\\omega/\\omega_c$。三条曲线都经过同一个截止点。阶数越高，通带越平，超过截止频率后幅值下降得越快。",w=>{
 const p=plot(w,174,[0,2],[0,1.09],[0,.5,1,1.5,2],[0,[Math.SQRT1_2,"1/√2"],1],"","1 阶、2 阶、6 阶巴特沃斯低通曲线共同经过 ω/ωc = 1、幅值 1/√2 处的截止点");
 for(const [n,c] of [[1,A],[2,B],[6,C]])p.curve(t=>1/sqrt(1+t**(2*n)),c,2.4);
 p.seg(1,0,1,Math.SQRT1_2,D,1.5,true);p.dot(1,Math.SQRT1_2,K,3.6);
 return legend(["N = 1",A],["N = 2",B],["N = 6",C])+p.end();
});

staticFig("dig-nyquist","频谱副本分离、接触和重叠的三种情况","三行都把峰值归一到 1，原信号最高频率为 $B=3$ Hz。采样率从 8 Hz 降到 6 Hz，两份副本之间的空隙刚好消失。再降到 5 Hz，它们便开始重叠。",w=>{
 const X=f=>88+(f+11)*(w-106)/22;
 let s="";
 for(const [k,rate] of [8,6,5].entries()){
  const y=60+k*73;
  s+=label(6,y-24,"采样 "+rate+" Hz",K,"start")+label(6,y-5,["空隙 2 Hz","恰好接触","重叠 1 Hz"][k],k===2?"var(--gold)":D,"start");
  for(const t of [-rate,0,rate]){
   const c=t?B:A;
   s+=poly([[X(t-3),y],[X(t),y-41],[X(t+3),y]],c,2,false,"color-mix(in srgb, "+c+" 10%, transparent)");
  }
  for(const side of [-1,1]){
   const u=X(3*side),v=X((rate-3)*side);
   if(rate===6)s+=dot(u,y,C,3.4);
   else s+=box(min(u,v),y-42,abs(u-v),42,rate<6?C:D,rate<6?.23:.08);
  }
  s+=line(X(-11),y,X(11),y,D);
  for(const x of [-3,0,3])s+=label(X(x),y+17,fmt(x),K);
 }
 return legend(["中央频谱",A],["相邻副本",B])+svg(w,233,s+label(w-5,223,"f / Hz",D,"end"),"从上到下，采样率依次为 8、6、5 Hz，频谱副本由分离变为接触再发生重叠");
});

staticFig("dig-band-fold","带通信号采样前后的谱峰位置","上图横轴为模拟角频率，下图横轴为数字角频率。两种颜色分别跟踪原谱的正频带和负频带。阴影表示理想低通保留的范围。",w=>{
 const p=plot(w,125,[-325,325],[0,1.18],w<390?[-250,-100,0,100,250]:[-300,-200,-100,0,100,200,300],[0,1],"ω","原信号的三角谱，谱峰位于正负 250 rad/s",53);
 const q=plot(w,125,[-2,2],[0,1.18],w<390?[[-2,"−2π"],[-1,"−π"],0,[1,"π"],[2,"2π"]]:[[-2,"−2π"],[-1,"−π"],[-.5,"−π/2"],0,[.5,"π/2"],[1,"π"],[2,"2π"]],[0,[1,"100/π"]],"Ω","样本序列的周期频谱，主频带的峰位于正负 π/2",53);
 p.rect(-100,100,0,1.16,D,.1); q.rect(-1,1,0,1.16,D,.1);
 for(const d of [-1,1]){
  const c=d===1?A:B;
  p.path([[200*d,0],[250*d,1],[300*d,0]],c);
  p.dot(250*d,1,c,2.9);p.text(250*d,1.09,fmt(250*d),c);
  for(const x of [.5*d,-1.5*d]){
   q.path([[x-.5,0],[x,1],[x+.5,0]],c);
   q.dot(x,1,c,2.9);
   if(abs(x)<1)q.text(x,1.09,d===1?"π/2":"−π/2",c);
  }
 }
 return legend(["原正频带",A],["原负频带",B])+p.end()+q.end()+readout("每个原谱的峰高为 1。采样后，峰高乘以 1/Tₛ = 100/π，频谱沿 Ω 轴每隔 2π 重复一次。");
});

staticFig("dig-holds","零阶保持与线性插值的中点值","相邻样本的值分别是 2 和 6。横轴以采样周期为单位，橙点标出半个采样周期后的插值结果。",()=>{
 function interp(linear){
  const p=plot(237,128,[-.1,1.13],[0,6.8],[0,.5,1],[0,2,4,6],"t/Tₛ",linear?"一阶保持用直线连接样本 2 和 6，中点为 4":"零阶保持在采样间隔内维持为 2，直到下一拍才跳变到 6，中点仍为 2");
  const c=linear?B:A;
  p.seg(0,2,1,linear?6:2,c,2.5);
  if(!linear){p.seg(1,2,1,6,D,1.4,true);p.dot(1,2,c,3.6,true);p.seg(1,6,1.13,6,c,2.5)}
  p.dot(0,2,c,3.6);p.dot(1,6,c,3.6);p.dot(.5,linear?4:2,C,4);
  return p.end();
 }
 return figurePanels(["零阶保持 ZOH",interp(false),"中点仍为 2"],["一阶保持 FOH",interp(true),"中点为 $(2+6)/2=4$"]);
});

staticFig("dig-zero","补零前后的 DFT 取样点","两条灰色虚线是同一条 DTFT 幅度谱。将序列 $[1,1,1,1]$ 在末尾补四个零后作 8 点 DFT。原来的绿点保留，每两个相邻频点之间多了一个橙点。",()=>{
 function freq(n){
  const p=plot(240,131,[-.1,TAU+.1],[-.15,4.3],[0,[PI/2,"π/2"],[PI,"π"],[1.5*PI,"3π/2"],[TAU,"2π"]],[0,2,4],"Ω","沿同一条 DTFT 幅度谱每隔 "+(n===4?"π/2":"π/4")+" 采样一个 DFT 频点");
  const X=u=>abs(2*cos(.5*u)+2*cos(1.5*u));
  p.curve(X,D,1.7,true,0,TAU);
  p.stems(range(n).map(i=>TAU*i/n),X,(x,i)=>n===8&&i%2?C:A,3.5);
  return p.end();
 }
 return legend(["原频点",A],["新增频点",C])+figurePanels(["4 点 · 间距 π/2",freq(4)],["8 点 · 间距 π/4",freq(8)]);
});

staticFig("dig-ring","循环移位和循环反转的读数顺序","从最上方开始，把 $[1,2,3,4]$ 顺时针排好。循环右移一拍，末项 4 回到 0 号位。循环反转则让 1 号和 3 号位互换，0 号和 2 号位不动。",()=>{
 function ring(vals,flip){
  const cx=112,cy=81,r=51;
  let s=dot(cx,cy,G,r,true);
  if(flip)s+=line(cx,6,cx,157,C,1.5,true);
  else for(let i=0;i<4;i++){
   const P=t=>[cx+r*sin(t+i*PI/2),cy-r*cos(t+i*PI/2)];
   s+=poly(dots(.38,1.15,24).map(P),B,2)+arrow(...P(1.14),...P(1.25),B);
  }
  for(const [i,v] of vals.entries()){
   const a=i*PI/2,x=cx+r*sin(a),y=cy-r*cos(a),c=[A,B,C,D][v-1];
   s+=dot(x,y,c,14,true)+label(x,y+5,v,K,"middle",15)+label(x+22*sin(a)+(i%2?0:24),y-20*cos(a)+4,"n="+i,D,i===3?"end":"start",11);
  }
  return svg(230,164,s,"从下标 0 起顺时针依次为 "+vals.join("、"));
 }
 return figurePanels(["循环右移 1 拍",ring([4,1,2,3],false),"末项 4 回到第 0 位。"],["循环反转",ring([1,4,3,2],true),"第 0、2 位不动，第 1、3 位互换。"]);
});
})();
