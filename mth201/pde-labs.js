"use strict";
(() => {
 const {round:r,polar,arc,shift,mul,fill,arrow,frame,proj,z,result,lab,deg,angle,mark}=mthDraw;
 const sum=(N,fn)=>{let total=0;for(let n=1;n<=N;n++)total+=fn(n);return total};
 const time=(end,v,step=.025)=>rg("时间 t",0,end,step,v,"",true);
 const count=(n,v)=>mark("最高阶 N",1,n,v);
 const axis=(w,title,lo=-1.25,hi=1.25,L=1,xt=[0,.25,.5,.75,1],yt=[-1,0,1],x="x",h=216)=>plot(w,h,[0,L],[lo,hi],xt,yt,x,title);
 const piX=[[0,"0"],[PI/4,"π/4"],[PI/2,"π/2"],[PI*.75,"3π/4"],[PI,"π"]];
 const tri=x=>1-abs(2*x-1);
 const triangle=(N,x,t=0)=>sum(N,n=>(n%2?8*sin(n*PI/2)*sin(n*PI*x)*cos(n*PI*t)/(n*PI)**2:0));
 const oddSum=(N,fn)=>sum(Math.ceil(N/2),j=>fn(2*j-1));
 const sincStep=(N,x)=>oddSum(N,n=>4*sin(n*x)/(n*PI));
 const ratio=(k,y,b=1)=>Math.sinh(k*y)/Math.sinh(k*b);
 const interval=(v,l=0,h=1)=>min(h,max(l,v));

 lab("balance",6,"控制体里的储量怎样变化","设各项以每秒的量计。把内部源设为负数表示消耗。观察左右边界的箭头，再让总储量保持不变。",[rg("流入 I",0,10,.5,6),rg("流出 O",0,10,.5,4),rg("内部源 S",-5,5,.5,1)],(w,i,o,s)=>{
  const a=w*.29,b=w*.71,h=218,q=i+s-o;
  let g=box(a,48,b-a,118,B,.06,8)+poly([[a,48],[b,48],[b,166],[a,166],[a,48]],D,1.35,true);
  const mid=(a+b)/2;
  g+=label(mid,26,"固定控制体",K);
  g+=arrow([a-12-i*(a-26)/10,105],[a+5,105],A,1.5+i*.31,9)+label(a/2,83,"I = "+r(i),A);
  g+=arrow([b-5,105],[b+12+o*(a-26)/10,105],C,1.5+o*.31,9)+label((b+w)/2,83,"O = "+r(o),C);
  g+=label(mid,81,"S = "+r(s),B)+label(mid,132,(q>0?"+":"")+r(q)+" / s",K,"middle",19);
  const end=mid+(w*.42)*q/15;
  g+=line(w*.08,194,w*.92,194,G,8)+box(min(mid,end),190,abs(end-mid),8,q<0?C:A,.9,3)+line(mid,183,mid,204,K,1.2)+label(6,199,"−",C,"start")+label(w-6,199,"+",A,"end");
  return result(svg(w,h,g,"边界流入、流出和内部源构成的储量变化"),[["流入",A],["流出",C],["内部源",B]],"I − O + S = <b>"+r(q)+"</b>　"+(q===0?"储量不变":q>0?"储量增加":"储量减少"));
 });
 lab("density",6,"跟随一段流体看质量守恒","在速度场 v=ax 中追踪一段初始长度为 1、密度为 1 的流体。每颗点代表相同质量，横向宽度随流体伸缩。",[rg("速度梯度 a",-.8,.8,.1,.5),time(2,.9)],(w,a,t)=>{
  const L=exp(a*t),d=exp(-a*t),mid=w/2,k=(w-42)/5;
  let g="";
  for(const [i,l,c] of [[0,1,B],[1,L,A]]){
   const y=55+103*i,x=mid-k*l/2;
   g+=label(mid,y-28,(i?"当前":"初始")+"长度 "+r(l,3),c)+box(x,y-19,k*l,38,c,.11,3)+line(12,y,w-12,y,G);
   for(let j=0;j<11;j++)g+=dot(x+k*l*j/10,y,c,min(3.2,k*l/32));
   for(const sign of [-1,1])g+=line(mid+sign*k*l/2,y-20,mid+sign*k*l/2,y+20,c,1.6);
  }
  for(const sign of [-1,1])g+=arrow([mid+sign*k/2,78],[mid+sign*k*L/2,122],C,1.6,6,true);
  return result(svg(w,196,g,"流体质点的伸缩与密度变化"),[["初始",B],["当前",A],["边界轨迹",C,true]],"长度 "+r(L,3)+" × 密度 "+r(d,3)+" = 质量 <b>"+r(L*d)+"</b>");
 });
 lab("source",6,"稳态有源时温度向哪边弯","长 2 的均匀杆，两端温度均为零，体热源为 s。比较曲线在中点的弯曲和两端的热流方向。",[rg("热源 s",-2,2,.1,1.5),rg("导热系数 κ",.5,2,.1,1)],(w,s,k)=>{
  const p=axis(w,"稳态温度曲线与端点热流",-2.2,2.2,2,[0,.5,1,1.5,2],[-2,-1,0,1,2]),U=x=>s*x*(2-x)/(2*k);
  p.curve(U,A,2.8);p.dot(1,U(1),A,3.8);
  for(const x of [.25,.5,1.5,1.75]){
   const flow=s*(x-1);
   p.add(arrow(p.F(x,U(x)),p.F(x+flow*.15,U(x)),C,2.4,7));
  }
  return result(p.end(),[["稳态温度 T",A],["热流 q",C]],"T″ = "+r(-s/k,3)+"　中点温度 <b>"+r(U(1),3)+"</b>　总净流出 "+r(2*s));
 });
 lab("section",6,"窄处为何会有更大的温度梯度","取 A(x)=1+ax，侧壁绝热。稳态时从左到右传热，图上短线是取样位置的切线。改变 a 后，沿杆移动取样点，比较 q 和 Aq。",[rg("截面变化 a",-.75,2,.05,1.4),rg("位置 x",0,1,.02,.4,"",true)],(w,a,x)=>{
  const q=a?a/Math.log1p(a):1,area=1+a*x,T=t=>a?1-Math.log1p(a*t)/Math.log1p(a):1-t;
  const p=axis(w,"变截面杆的温度和取样位置的斜率",-.15,1.15,1,[0,.25,.5,.75,1],[0,.5,1]);
  p.curve(t=>1-t,B,1.6,true);p.curve(T,A,2.6);p.seg(x,0,x,T(x),C,1.2,true);
  const span=min(.16,.22*area/q);
  p.curve(t=>T(x)-q/area*(t-x),C,1.9,false,max(0,x-span),min(1,x+span),2);p.dot(x,T(x),C,3.7);
  return result(p.end(),[["当前 T",A],["等截面 T",B,true],["切线",C]],"T = "+r(T(x),3)+"　A = "+r(area,3)+"　q = "+r(q/area,3)+"　Aq = <b>"+r(q,3)+"</b>");
 });
 lab("stringforce",6,"两端张力的竖直分量怎样相减","抛物线近似弦的形状。两端箭头沿切线向外，中间箭头表示竖直合力的方向和相对大小。计算使用小斜率近似。",[rg("曲率参数 uₓₓ",-.4,.4,.025,-.25),rg("中点斜率",-.2,.2,.025,.05),rg("张力",2,12,1,8," N")],(w,a,v,T)=>{
  const f=frame(w,"小弦段的端点斜率与竖直合力",[-1.9,1.9,-1.05,1.05],{axis:["x","u"]}),U=x=>v*x+a*x*x/2;
  f.path(dots(-1.35,1.35,90).map(x=>[x,U(x)]),A,2.5);
  for(const x of [-.5,.5]){
   const p=[x,U(x)],d=x*T/6;
   f.arr(p,shift(p,[d,d*(v+a*x)]),B,2.6,9);f.point(p,B,3.3);f.seg(p,[x,-.8],D,1,true);
  }
  f.seg([-.5,-.8],[.5,-.8],D,1.2);f.text([0,-.8],"Δx = 1",D,0,15);f.arr(z,[0,.138*a*T],C,3,9);
  return result(f.done(),[["弦段",A],["端点张力",B],["竖直合力",C]],"斜率差 "+r(a,3)+"　合力约 <b>"+r(a*T,3)+" N</b>　"+(a===0?"两端相抵":a>0?"向上":"向下"));
 });
 lab("em",6,"电场、磁场与传播方向","设电场沿 y，磁场沿 z。横轴为空间 x。两者按各自峰值归一化，可同时看出同相或反相。反转波向时磁场也须反向。",[opt("传播方向",["沿 +x","沿 −x"]),rg("介质中相对波速",.5,1.5,.1,1),time(3,.35)],(w,m,c,t)=>{
  const s=m?-1:1,phi=x=>sin(TAU*(x-s*c*t)),p=axis(w,"传播中的归一化电场和磁场分量",-1.3,1.3,2,[0,.5,1,1.5,2],[-1,0,1]);
  p.curve(phi,A,3.6);p.curve(x=>s*phi(x),B,1.8,true);
  for(const x of dots(.125,1.875,7))p.seg(x,0,x,phi(x),A,1.2);
  p.add(arrow(p.F(m?1.24:.76,1.17),p.F(m?.76:1.24,1.17),C,2.6,9));
  return result(p.end(),[["Eᵧ / E₀",A],["Bz / B₀",B,true],["波向",C]],"相速大小 "+r(c)+"　E × B 指向 <b>"+(m?"−x":"+x")+"</b>　两场峰值之比 E₀/B₀ = "+r(c));
 });

 // W07. Exact Fourier coefficients, sampled only for plotting.
 lab("orth",7,"看正交积分里的正负面积","在 [−π,π] 画出两基函数的乘积。横轴上、下方的色块分别表示正、负贡献。把 m 调成 n，再比较同类和异类的结果。",[opt("基函数",["sin × sin","cos × cos","sin × cos"]),mark("阶数 m",1,6,2),mark("阶数 n",1,6,3)],(w,mode,m,n)=>{
  const p=plot(w,225,[-PI,PI],[-1.13,1.13],piTicks,[-1,0,1],"x","三角函数乘积的有向面积"),v=x=>(mode===1?cos:sin)(m*x)*(mode===0?sin:cos)(n*x);
  const xx=dots(-PI,PI,320);
  for(const k of [1,-1]){
   const pts=xx.map(x=>p.F(x,k*max(0,k*v(x))));
   p.add(fill([p.F(-PI,0),...pts,p.F(PI,0)],k>0?A:C,.26));
  }
  p.curve(v,B,2);const same=m===n&&mode!==2;
  return result(p.end(),[["乘积",B],["正贡献",A],["负贡献",C]],"内积 <b>"+(same?"π":"0")+"</b>　"+(same?"同一基函数的平方积分":"两函数正交"));
 });
 lab("period",7,"周期、半周期与谐波阶数","虚线为基本余弦，实线为第 n 次谐波。背景标出一个基本周期。保持 n 不变，将半周期 L 增至两倍。",[rg("半周期 L",1,4,.25,2),mark("谐波序号 n",1,6,3)],(w,L,n)=>{
  const p=plot(w,215,[-4,4],[-1.2,1.2],[-4,-2,0,2,4],[-1,0,1],"x","固定坐标下的基波及高次谐波");
  p.rect(-L,L,-1.15,1.15,A,.07);p.seg(-L,-1.15,-L,1.15,C,1.5,true);p.seg(L,-1.15,L,1.15,C,1.5,true);
  p.curve(x=>cos(n*PI*x/L),A,2.4,false,-4,4,520);p.curve(x=>cos(PI*x/L),B,1.6,true);
  return result(p.end(),[["第 n 次谐波",A],["基波",B,true],["周期边界",C,true]],"基本周期 "+r(2*L)+"　第 n 次谐波的周期 <b>"+r(2*L/n,3)+"</b>　波数 "+r(n*PI/L,3));
 });
 lab("series",7,"逐项叠加绝对值函数的余弦级数","先看常数项 π/2，再逐阶提高截断阶数。为什么从奇数阶切到紧随的偶数阶时图形不动？",[count(35,3),rg("取样位置 x/π",-1,1,.01,.12)],(w,N,q)=>{
  const p=plot(w,224,[-PI,PI],[-.25,3.5],piTicks,[0,1,2,3],"x","绝对值函数与奇次余弦部分和"),S=x=>PI/2-oddSum(N,n=>4*cos(n*x)/(PI*n*n)),x=q*PI;
  p.curve(abs,B,1.8,true);p.curve(S,A,2.5);p.seg(x,0,x,S(x),C,1.4,true);p.dot(x,S(x),C,3.3);
  return result(p.end(),[["|x|",B,true],["部分和",A],["取样",C]],"非零谐波 "+Math.ceil(N/2)+" 项　部分和 <b>"+r(S(x),4)+"</b>　绝对误差 "+r(abs(S(x)-abs(x)),4));
 });
 lab("jump",7,"跳点上收敛，跳点旁仍有过冲","方波在 0 左侧为 −1，右侧为 1。切换局部视图，区分跳点本身的值和旁边第一个峰值。",[opt("视野",["一个周期","放大跳点"]),count(59,11)],(w,m,N)=>{
  const edge=m?PI*.16:PI,p=plot(w,218,[-edge,edge],[-1.45,1.45],m?[[-edge,"−0.16π"],0,[edge,"0.16π"]]:piTicks,[-1,0,1],"x","方波傅里叶部分和及跳点邻域"),j=Math.ceil(N/2),x=PI/(2*j),S=q=>sincStep(N,q);
  p.seg(-edge,-1,0,-1,B,1.8,true);p.seg(0,1,edge,1,B,1.8,true);
  p.dot(0,-1,B,3,true);p.dot(0,1,B,3,true);p.curve(S,A,2.1,false,-edge,edge,560);p.dot(0,0,C,3.5);
  if(x<edge)p.dot(x,S(x),C,3.4);
  return result(p.end(),[["方波",B,true],["部分和",A],["跳点与首峰",C]],"S(0) = <b>0</b>　首峰 "+r(S(x),4)+"　位置 "+r(x/PI,4)+"π"+(x>=edge?"（视野外）":""));
 });
 lab("extension",7,"同一条斜线的奇延拓与偶延拓","在 (0,1) 给定 f=x。从 (0,0) 到 (1,1) 的直线段是原始数据，虚线是延拓后的其余部分。观察正弦和余弦部分和在 x=1 处的区别。",[opt("延拓",["奇延拓 · 正弦","偶延拓 · 余弦"]),count(35,9)],(w,m,N)=>{
  const p=plot(w,223,[-2,2],[-1.28,1.28],[-2,-1,0,1,2],[-1,0,1],"x","斜线的奇偶延拓和半区间 Fourier 展开");
  for(const b of [-2,0,2])for(const d of [-1,1]){
   if(b+d< -2||b+d>2)continue;
   const original=b===0&&d===1;p.seg(b,0,b+d,m?1:d,original?B:C,original?3:2,!original);
  }
  const S=x=>m?.5-oddSum(N,n=>4*cos(n*PI*x)/(n*PI)**2):sum(N,n=>2*(-1)**(n+1)*sin(n*PI*x)/(n*PI));
  p.curve(S,A,2.15,false,-2,2,490);p.dot(1,S(1),A,4);
  return result(p.end(),[["原数据",B],["延拓",C,true],["部分和",A]],"当前 S(1) = "+r(S(1),4)+"　无限级数在 x=1 收敛到 <b>"+m+"</b>");
 });
 lab("triangle",7,"用中点峰高校验三角形系数","把峰高固定为 1，切换系数后增大 N。每个奇数阶在中点的贡献均为正，少算一半时无法靠增加项数补回来。",[opt("分子系数",["8 · 两段相加","4 · 仅计一半"]),count(51,9)],(w,m,N)=>{
  const p=axis(w,"三角形与两种归一化系数下的 Fourier 重建",-.08,1.12,1,[0,.25,.5,.75,1],[0,.5,1]),q=m?.5:1,S=x=>q*triangle(N,x);
  p.path([[0,0],[.5,1],[1,0]],B,2,true);p.curve(S,A,2.65,false,0,1,360);p.dot(.5,S(.5),C,3.8);p.seg(.5,S(.5),.5,1,C,2,true);
  return result(p.end(),[["峰高 1 的初始形状",B,true],["重建",A],["中点",C]],"当前中点 "+r(S(.5),4)+"　极限 <b>"+r(q)+"</b>　"+(m?"漏掉一段积分":"两段积分均计入"));
 });

 // W08. Follow the characteristic back to its unique data point when possible.
 lab("fixtest",8,"试一个函数，看它是否满足热方程","固定 k=1，取候选 u=e⁻ᵃᵗ sin(nx)。两条线为 t=0 时的 uₜ 与 uₓₓ。调节 a 使两者处处重合，再选合适的区间满足右端零值。",[opt("区间",["[0, π]","[0, 1]"]),mark("频率 n",1,4,3),rg("衰减参数 a",0,16,.5,5)],(w,m,n,a)=>{
  const k=max(1,a,n*n),L=m?1:PI,p=axis(w,"候选函数的时间导数与空间二阶导数",-1.15*k,1.15*k,L,m?[0,.25,.5,.75,1]:piX,[-k,0,k]);
  p.curve(x=>-a*sin(n*x),A,3.5);p.curve(x=>-n*n*sin(n*x),B,1.8,true);
  return result(p.end(),[["uₜ",A],["uₓₓ",B,true]],"PDE "+(a===n*n?"<b>成立</b>":"不成立")+"　右端初值 "+r(sin(n*L),3)+"　零值边界"+(m?"未满足":"满足"));
 });
 lab("character",8,"沿双曲线回溯到数据线","对 xuₓ−yuᵧ=0，射线 x=1 给定 u(1,y)=1+y²。移动目标点，看 xy 怎样标记不同特征线。图中取 x,y 为正。",[rg("目标 x",.5,2,.05,1.65),rg("目标 y",.15,1,.05,.6)],(w,x,y)=>{
  const c=x*y,p=axis(w,"一阶变系数方程的特征双曲线和数据线",0,2.2,2.3,[0,.5,1,1.5,2],[0,.5,1,1.5,2]);
  for(const q of [.2,.4,.6,.8,1,1.2,1.4,1.6,1.8,2])p.curve(a=>q/a,G,1.3,false,q/2.2,2.3,120);
  p.seg(1,0,1,2.2,B,1.8,true);p.curve(a=>c/a,A,2.5,false,c/2.2,2.3,230);
  if(abs(x-1)>.14){const a=1+(x-1)*.48,b=1+(x-1)*.38;p.add(arrow(p.F(a,c/a),p.F(b,c/b),A,2.2,8))}
  p.dot(1,c,B,4.2,true);p.dot(x,y,C,3.8);
  return result(p.end(),[["特征线",A],["数据线",B,true],["目标点",C]],"脚点 (1, "+r(c,4)+")　u = 1 + (xy)² = <b>"+r(1+c*c,4)+"</b>");
 });
 lab("transport",8,"速度的符号决定平移方向","高斯脉冲在整条实线上按 uₜ+cuₓ=0 传播。把 c 翻转，看初始位置相同的峰值向哪边移动。",[rg("速度 c",-2,2,.1,1.2),time(2,1)],(w,c,t)=>{
  const p=plot(w,217,[-5,5],[-.13,1.25],[-4,-2,0,2,4],[0,.5,1],"x","高斯脉冲按特征方向平移"),u=x=>exp(-2*x*x),x=c*t;
  p.curve(u,B,1.7,true);p.curve(q=>u(q-x),A,2.65);p.add(arrow(p.F(0,1.12),p.F(x,1.12),C,2,8));p.dot(x,1,C,3.6);
  return result(p.end(),[["初始",B,true],["当前",A],["位移",C]],"峰值位置 <b>"+r(x,3)+"</b>　峰高 1　"+(c<0?"向左":c>0?"向右":"静止"));
 });
 lab("halfline",8,"初始线还是入流边界","在 xt 平面上从实心点沿特征线回溯。取 g(x)=x²，h(t)=t²，速度 c>0。阴影内的数据来自左端入口，另一侧来自初始线。",[rg("速度 c",.5,2,.25,1.25),rg("位置 x",0,4,.1,1.5),rg("时刻 t",0,3,.1,2,"",true)],(w,c,x,t)=>{
  const p=axis(w,"半轴输运方程的特征线与初边值分区",0,3.2,4.2,[0,1,2,3,4],[0,1,2,3],"x"),bound=min(3.2,4.2/c),s=x-c*t,a=max(0,s),b=max(0,t-x/c);
  p.add(fill([p.F(0,0),p.F(c*bound,bound),p.F(c*bound,3.2),p.F(0,3.2)],B,.10));
  for(const v of [.5,1,1.5,2,2.5,3]){
   const d=min(3.2-v,4.2/c);p.seg(0,v,c*d,v+d,G,1.05);
   const h=min(3.2,(4.2-v)/c);p.seg(v,0,v+c*h,h,G,1.05);
  }
  p.seg(0,0,c*bound,bound,B,1.8,true);p.seg(x,t,a,b,A,2.8);p.add(arrow(p.F((x+a)/2,(t+b)/2),p.F(a,b),A,2,8));
  p.dot(a,b,A,3.9,true);p.dot(x,t,C,4);p.text(.1,2.98,"t",K,"start");
  return result(p.end(),[["回溯线",A],["x = ct",B,true],["目标点",C]],"脚点 ("+r(a,3)+", "+r(b,3)+")　读 "+(abs(s)<1e-8?"相容角点":s>0?"初值 g":"入口 h")+"　u = <b>"+r(a*a+b*b,4)+"</b>");
 });
 lab("type",8,"混合项的系数要不要除以二","方程为 uₓₓ + M uₓᵧ + x uᵧᵧ = 0。横轴给位置 x，曲线是判别式。移动 M 看类型分界点，再切换两套记号。",[opt("判别式",["B² − AC","M² − 4AC"]),rg("混合项系数 M",-4,4,.25,2),rg("位置 x",-1,5,.25,1.5)],(w,m,M,x)=>{
  const b=M*M/4,k=m?4:1,p=plot(w,226,[-1,5],[-5.4*k,5.4*k],[-1,0,1,2,3,4,5],[-5*k,0,5*k],"x","混合系数与变系数二阶方程的类型分界");
  p.rect(-1,b,-5.2*k,5.2*k,A,.09);p.rect(b,5,-5.2*k,5.2*k,B,.08);p.curve(t=>(b-t)*k,A,2.4,false,-1,b);p.curve(t=>(b-t)*k,B,2.4,false,b,5);
  p.seg(b,-5.2*k,b,5.2*k,D,1.3,true);p.dot(b,0,D,3.2,true);p.seg(x,0,x,k*(b-x),C,1.3,true);p.dot(x,k*(b-x),C,4.1);
  return result(p.end(),[["双曲",A],["椭圆",B],["待判点",C]],"分界 x = "+r(b,4)+"　判别式 "+r((b-x)*k,4)+"　<b>"+(x===b?"抛物型":x<b?"双曲型":"椭圆型")+"</b>");
 });
 lab("waves",8,"两列行波相遇以后会怎样","两列形状相同的脉冲一左一右。选反相后观察相遇瞬间的合成位移，再继续播放，看脉冲离开时形状是否恢复。",[opt("相位",["同相","反相"]),rg("波速 c",.5,1.5,.1,1),time(4,1.6)],(w,m,c,t)=>{
  const p=plot(w,230,[-5,5],[-1.2,2.2],[-4,-2,0,2,4],[-1,0,1,2],"x","左右行波及叠加后的合成波"),a=x=>exp(-2*(x+2-c*t)**2),b=x=>(m?-1:1)*exp(-2*(x-2+c*t)**2);
  p.curve(x=>a(x)+b(x),A,3);p.curve(a,B,1.7,true);p.curve(b,C,1.7,true);
  return result(p.end(),[["合成波",A],["右行",B,true],["左行",C,true]],"两峰相遇时刻 "+r(2/c,3)+"　当前中心位移 <b>"+r(a(0)+b(0),4)+"</b>");
 });

 // W09. Geometry of the characteristics and exact separated solutions.
 lab("cone",9,"d’Alembert 解的依赖区间","对无限弦取初位移为零、初速度 g(s)=1/(1+s²)。两条特征线夹出参与积分的区间。移动时间，比较区间长度与位移。",[rg("位置 x",-1,1,.1,.6),rg("波速 c",.5,1.5,.1,1),time(2,1.4)],(w,x,c,t)=>{
  const p=plot(w,225,[-4.2,4.2],[0,2.3],[-4,-2,0,2,4],[0,1,2],"x","位置时间平面中的回溯特征锥及初始速度曲线"),a=x-c*t,b=x+c*t;
  p.add(fill([p.F(a,0),p.F(x,t),p.F(b,0)],B,.09));
  const g=s=>1/(1+s*s);
  p.add(fill([p.F(a,0),...dots(a,b,110).map(q=>p.F(q,g(q))),p.F(b,0)],A,.22));p.curve(g,A,2.1);
  p.seg(a,0,x,t,B,2.2);p.seg(b,0,x,t,B,2.2);p.dot(x,t,C,3.8);p.dot(a,0,A,3);p.dot(b,0,A,3);
  return result(p.end(),[["初速度与积分面积",A],["特征线",B],["目标点 (x,t)",C]],"依赖区间 ["+r(a,3)+", "+r(b,3)+"]　位移 <b>"+r((Math.atan(b)-Math.atan(a))/(2*c),4)+"</b>");
 });
 lab("reflect",9,"固定端与自由端怎样反射脉冲","取 L=c=1，初速度为零。播放时间后在 t≈0.3 暂停，切换两端条件。观察左端处的相消与叠加，再看到 t=1 时整个脉冲的位置。",[opt("边界",["两端固定","两端自由"]),time(2,.35,.01)],(w,m,t)=>{
  const pulse=x=>max(0,1-((x-.3)/.19)**2)**3;
  const ext=x=>{const v=mod(x,2);return v>1?(m?1:-1)*pulse(2-v):pulse(v)};
  const u=x=>.5*ext(x-t),v=x=>.5*ext(x+t),sum=x=>u(x)+v(x);
  const p=axis(w,"行波相加形成的有限弦反射脉冲",-1.08,1.08,1,[0,.25,.5,.75,1],[-1,-.5,0,.5,1]);
  p.curve(sum,A,3.1);p.curve(u,B,1.6,true);p.curve(v,C,1.6,true);[0,1].forEach(x=>p.dot(x,sum(x),A,3.4));
  return result(p.end(),[["位移",A],["向右分量",B,true],["向左分量",C,true]],"u(0,t) = "+r(sum(0),3)+"　u(1,t) = "+r(sum(1),3)+"<br><b>"+(m?"偶延拓，端点斜率始终为零":"奇延拓，端点位移始终为零")+"</b>");
 });
 lab("spectrum",9,"两端边界怎样筛出特征值","令 X″+λX=0、长度为 1。用 q 表示带符号参数，λ=sgn(q)(qπ)²。左端条件已满足，检查右端的值或斜率何时也为零。",[opt("端点",["固定端","自由端"]),rg("参数 q",-1,4,.05,1.65)],(w,m,q)=>{
  const a=PI*abs(q);
  const X=x=>q<0?(m?Math.cosh(a*x)/Math.cosh(a):Math.sinh(a*x)/Math.sinh(a)):q===0?(m?1:x):(m?cos(a*x):sin(a*x));
  const v=m?(q<0?a*Math.tanh(a):q===0?0:-a*sin(a)):X(1),p=axis(w,"已满足左端条件的特征函数与右端误差",-1.35,1.35,1,[0,.25,.5,.75,1],[-1,0,1]);
  p.curve(X,A,2.6);p.seg(0,-1.23,0,1.23,B,2,true);p.seg(1,-1.23,1,1.23,B,2,true);
  if(m){const step=min(.22,.32/max(1e-6,abs(v)));p.seg(1-step,X(1)-v*step,1,X(1),C,2.8)}
  else p.seg(1,0,1,v,C,2.8);
  p.dot(1,X(1),C,3.8);
  return result(p.end(),[["候选 X",A],["两端",B,true],["右端检查",C]],"λ = "+r(q*abs(q),4)+"π²　"+(m?"X′":"X")+"(1) = "+r(v,4)+"　<b>"+(abs(v)<1e-8?"允许的模态":"未满足右端")+"</b>");
 });
 lab("standing",9,"固定端驻波的节点与周期","取 L=1，初位移是第 n 正弦模态，初速度为零。改变阶数，数一数内部节点。再增大波速，观察空间节点是否改变。",[mark("阶数 n",1,6,3),rg("波速 c",.5,2,.25,1),time(2,.2,.01)],(w,n,c,t)=>{
  const p=axis(w,"固定端正弦模态、静止节点与振幅包络"),f=x=>sin(n*PI*x),T=cos(c*n*PI*t);
  p.curve(f,B,1.45,true);p.curve(x=>-f(x),B,1.45,true);p.curve(x=>T*f(x),A,2.8);
  for(const q of dots(0,1,n))p.dot(q,0,C,3.2);
  return result(p.end(),[["当前振型",A],["极限位置",B,true],["节点",C]],"内部节点 "+(n-1)+"　ω = "+r(c*n)+"π　周期 <b>"+r(2/(n*c),4)+"</b>");
 });
 lab("kick",9,"初速度系数为什么要除以角频率","令 L=π，初位移为零，初速度为 G sin(nx)。分别画当前模态的位移与速度。改变频率，在 t=0 处速度振幅应一直等于 G。",[mark("阶数 n",1,6,2),rg("波速 c",1,3,.25,2),rg("初速度系数 G",1,4,.5,3),time(2,.35,.01)],(w,n,c,g,t)=>{
  const om=c*n,p=axis(w,"初速度激发的弦位移与速度分布",-1.15*g,1.15*g,PI,piX,[-g,0,g]);
  p.curve(x=>g/om*sin(om*t)*sin(n*x),A,2.8);p.curve(x=>g*cos(om*t)*sin(n*x),B,1.7,true);
  return result(p.end(),[["位移 u",A],["速度 uₜ",B,true]],"ω = "+r(om)+"　位移正弦系数 B = G/ω = <b>"+r(g/om,4)+"</b>");
 });
 lab("pluck",9,"拨到中点后静止释放","长度和波速均取 1。提高 N，观察如何恢复三角形尖角。特别检查 t=0.5 和 t=1 时的弦形。",[count(39,13),time(2,.2,.01)],(w,N,t)=>{
  const p=axis(w,"中点拨弦的奇次模态叠加"),U=x=>triangle(N,x,t);
  p.curve(tri,B,1.5,true);p.curve(U,A,2.6,false,0,1,350);p.dot(.5,U(.5),C,3.6);
  return result(p.end(),[["初始折线",B,true],["当前弦形",A],["中点",C]],"保留 "+Math.ceil(N/2)+" 个奇次模态　中点位移 <b>"+r(U(.5),4)+"</b>　周期 2");
 });
 lab("free",9,"自由端弦可以整体漂移","取 L=1、c=1，仅保留常数模态与一个余弦模态。虚线是当前平均位移，水平短线显示端点斜率为零。",[rg("平均初位移",-1,1,.1,.3),rg("平均初速度",-1,1,.1,.5),mark("余弦阶数 n",1,4,2),time(2,.4,.01)],(w,a,b,n,t)=>{
  const avg=a+b*t,U=x=>avg+cos(n*PI*t)*cos(n*PI*x),q=max(1.5,Math.ceil(abs(a)+2*abs(b)+1)),p=axis(w,"自由端弦的平均漂移及余弦振动",-q-.2,q+.2,1,[0,.25,.5,.75,1],[-q,0,q]);
  p.seg(0,avg,1,avg,B,1.7,true);p.curve(U,A,2.7);p.seg(0,U(0),.08,U(0),C,2.4);p.seg(.92,U(1),1,U(1),C,2.4);
  p.dot(0,U(0),C,3.2);p.dot(1,U(1),C,3.2);
  return result(p.end(),[["自由端弦",A],["平均位移",B,true],["端点切线",C]],"零模态 "+r(a)+" + ("+r(b)+")t = <b>"+r(avg,3)+"</b>　两端斜率始终为 0");
 });

 // W10. The coloured strip uses the same values as the accompanying line plot.
 function tone(q) {
  const a=interval(q)*2,RGB=a<1?[52+155*a,91+133*a,188+39*a]:[207+11*(a-1),224-127*(a-1),227-187*(a-1)];
  return "rgb("+RGB.map(Math.round).join(",")+")";
 }
 function strip(w,U,lo=0,hi=1){
  const cells=86,W=w-74,x0=38,y=4;let s="";
  for(let i=0;i<cells;i++)s+=box(x0+W*i/cells,y,W/cells+.33,18,tone((U((i+.5)/cells)-lo)/(hi-lo)),1);
  s+=label(x0-5,y+13,"冷",D,"end",11)+label(w-29,y+13,"热",D,"start",11);
  return svg(w,26,s,"沿杆由低温蓝色到高温橙色的温度分布");
 }
 const diffusivity=rg("扩散率 k",.1,1,.1,.5);
 lab("mixed",9,"左端固定、右端自由的驻波","单位弦取波速 1。虚线为初始形状，实线为当前位置。右侧短线表示自由端的切线，它在波动中始终水平。",[mark("模态编号 n",0,4,1),time(4,.15,.025)],(w,n,t)=>{
  const k=PI*(n+.5),X=x=>sin(k*x),T=cos(k*t),p=axis(w,"固定和自由边界组合下的半整数波数模态",-1.15,1.15,1,[0,.25,.5,.75,1],[-1,0,1]);
  p.curve(X,B,1.8,true);p.curve(x=>T*X(x),A,2.7);p.seg(.88,T*X(1),1.035,T*X(1),C,2.2);p.dot(1,T*X(1),C,3.2);p.dot(0,0,K,3.2);
  for(let j=1;j<=n;j++)p.dot(j/(n+.5),0,K,2.5);
  return result(p.end(),[["位移",A],["初始形状",B,true],["自由端切线",C],["节点",K]],"波数 "+(2*n+1)+"π/2　周期 <b>"+r(TAU/k,3)+"</b>　右端位移 "+r(T*X(1),3));
 });
 lab("rod",10,"热流由斜率决定，升温由曲率决定","取单位材料参数，温度 u=1+b(x−½)+a(x−½)²。虚线标出中点切线，箭头表示中点热流。试着构造有热流但不升温的情形。",[rg("斜率 b",-1,1,.1,-.6),rg("弯曲参数 a",-2,2,.1,-1.4)],(w,b,a)=>{
  const U=x=>1+b*(x-.5)+a*(x-.5)**2,p=axis(w,"初温、切线与反向热流",-.1,2.1,1,[0,.25,.5,.75,1],[0,1,2]);
  p.curve(U,A,2.7);p.seg(.16,1-.34*b,.84,1+.34*b,B,1.7,true);p.dot(.5,1,A,4);p.add(arrow(p.F(.5,1.75),p.F(.5-.4*b,1.75),C,2.5,9));
  return result(p.end()+strip(w,U,0,2),[["温度",A],["局部切线",B,true],["热流",C]],"中点热流 "+r(-b)+"　温度变化率 <b>"+r(2*a)+"</b>　"+(a>0?"升温":a<0?"降温":"不变"));
 });
 lab("decay",10,"同一根杆的高阶模态先消失","令第 1 阶和第 n 阶的初始系数都为 1。横轴用第 1 阶的时间常数归一化，因此同一图可用于不同长度与材料。",[mark("对比阶数 n",2,7,3),rg("杆长 L",1,5,.25,2),diffusivity,rg("t / τ₁",0,2,.01,.2,"",true)],(w,n,L,k,v)=>{
  const p=axis(w,"低阶和高阶温度模态的指数衰减",-.06,1.09,2,[0,.5,1,1.5,2],[0,.5,1],"t/τ₁"),t=L*L/(PI*PI*k);
  p.curve(x=>exp(-x),A,2.5);p.curve(x=>exp(-x*n*n),B,2.4);p.seg(v,0,v,1,C,1.3,true);
  p.dot(v,exp(-v),A,3.5);p.dot(v,exp(-v*n*n),B,3.5);
  return result(p.end(),[["第 1 阶",A],["第 "+n+" 阶",B],["当前时刻",C,true]],"τ₁ = "+r(t,4)+"　τ"+n+" = "+r(t/n**2,4)+"　高阶剩余 <b>"+r(exp(-v*n*n)*100,2)+"%</b>");
 });
 lab("smooth",10,"细小温度起伏先被抹平","取 L=π，初温 2 sin x−sin 3x。比较每个正弦项随时间的变化，先把 k 固定，再播放时间。",[diffusivity,time(4,.35,.025)],(w,k,t)=>{
  const a=2*exp(-k*t),b=exp(-9*k*t),p=axis(w,"两个不同阶次温度分量和总温度",-1.2,3.3,PI,piX,[-1,0,1,2,3]),U=x=>a*sin(x)-b*sin(3*x);
  p.curve(U,A,2.8);p.curve(x=>a*sin(x),B,1.7,true);p.curve(x=>-b*sin(3*x),C,1.7,true);
  return result(p.end()+strip(w,x=>U(PI*x),-.25,3),[["总温度",A],["第一模态",B,true],["第三模态",C,true]],"第一阶振幅 "+r(a,4)+"　第三阶振幅 <b>"+r(b,4)+"</b>　中心温度 "+r(a+b,4));
 });
 lab("cooling",10,"均匀热杆的两端突然降到零","令 L=1，内点初温为 1，端点从 t>0 开始维持 0。截断 Fourier 级数在 t=0 附近会过冲，升高 N 并稍微增大时间比较。",[count(45,15),diffusivity,time(.9,.055,.005)],(w,N,k,t)=>{
  const U=x=>oddSum(N,n=>4*sin(n*PI*x)*exp(-k*(n*PI)**2*t)/(n*PI)),p=axis(w,"均匀热杆在两端零温边界下逐步冷却",-.08,1.34,1,[0,.25,.5,.75,1],[0,.5,1]);
  p.seg(0,1,1,1,B,1.7,true);p.dot(0,1,B,3,true);p.dot(1,1,B,3,true);p.curve(U,A,2.55,false,0,1,350);p.dot(0,0,C,3.7);p.dot(1,0,C,3.7);
  return result(p.end()+strip(w,U),[["初始内点",B,true],["当前部分和",A],["定温端",C]],"中心温度 <b>"+r(U(.5),4)+"</b>　保留 "+Math.ceil(N/2)+" 个奇次模态　长期极限 0");
 });
 lab("insulated",10,"绝热杆的温度曲线下面积为何不变","初温取 f=x(1−x)，长度为 1。每个正阶余弦项在全杆上的积分都为零，水平虚线标出守恒的平均值。",[diffusivity,time(.4,.025,.0025),mark("偶次模态数",1,24,10)],(w,k,t,N)=>{
  const U=x=>1/6-sum(N,n=>cos(2*n*PI*x)*exp(-k*(2*n*PI)**2*t)/(n*PI)**2),p=axis(w,"绝热杆的温度和不变的空间平均值",-.02,.275,1,[0,.25,.5,.75,1],[0,[.125,"1/8"],[1/6,"1/6"],.25]);
  p.curve(x=>x*(1-x),D,1.65,true);p.seg(0,1/6,1,1/6,B,1.8,true);p.curve(U,A,2.7);p.dot(0,U(0),C,3);p.dot(1,U(1),C,3);
  return result(p.end()+strip(w,U,0,.25),[["初温",D,true],["平均值",B,true],["当前温度",A]],"平均值 <b>1/6</b>　中心 "+r(U(.5),4)+"　左端 "+r(U(0),4)+"　端点热流为 0");
 });
 lab("lift",10,"先减一条直线，把边界变成零","杆长 1，热扩散率 0.2。初温是在稳态直线上增加 3 sin(πx)。改变端点温度，观察总温度曲线是否始终穿过两个端点。",[rg("左端 A",0,6,.25,2),rg("右端 B",0,6,.25,5),time(3,.35)],(w,a,b,t)=>{
  const p=axis(w,"非零端点温度下的稳态、瞬态和总温度",-.3,9.4,1,[0,.25,.5,.75,1],[0,3,6,9]),S=x=>a+(b-a)*x,V=x=>3*sin(PI*x)*exp(-.2*PI*PI*t),U=x=>S(x)+V(x);
  p.curve(U,A,2.8);p.curve(S,B,1.8,true);p.curve(V,C,1.7,true);p.dot(0,a,B,3.2);p.dot(1,b,B,3.2);
  return result(p.end()+strip(w,U,0,9),[["总温度",A],["直线稳态",B,true],["零边界瞬态",C,true]],"中点 "+r(U(.5),4)+"　长期中点 <b>"+r(S(.5),3)+"</b>　瞬态峰值 "+r(V(.5),4));
 });

 // W11. Group equal colours in one SVG path per level, keeping heatmaps light.
 function temperatureMap(w,fn,lo,hi,title,extra=null,disk=false){
  const n=68,levels=54,paths=range(levels).map(()=>""),S=min(w-100,264),q=S/n,x0=(w-S-48)/2,y0=25;
  const xy=(x,y)=>[x0+x*S,y0+(1-y)*S],p=(x,y)=>disk?xy(.5+.5*x,.5+.5*y):xy(x,y);
  for(let i=0;i<n;i++){
   let old=-1,start=0;
   for(let j=0;j<=n;j++){
    let x=(j+.5)/n,y=(i+.5)/n;
    if(disk){x=2*x-1;y=2*y-1}
    const col=j===n||disk&&hypot(x,y)>1?-1:Math.round(interval((fn(x,y)-lo)/(hi-lo))*(levels-1));
    if(col===old)continue;
    if(old>=0)paths[old]+="M"+sn(x0+start*q)+" "+sn(y0+S-(i+1)*q)+"h"+sn((j-start)*q+.18)+"v"+sn(q+.18)+"H"+sn(x0+start*q)+"z";
    old=col;start=j;
   }
  }
  let g=paths.map((d,i)=>d?'<path d="'+d+'" fill="'+tone(i/(levels-1))+'" shape-rendering="crispEdges"/>':"").join("");
  if(disk)g+=poly(arc(1,0,TAU,z,170).map(([x,y])=>p(x,y)),D,1.25);
  else g+=poly([xy(0,0),xy(0,1),xy(1,1),xy(1,0),xy(0,0)],D,1.15);
  for(let i=0;i<levels;i++)g+=box(x0+S+19,y0+S*(levels-i-1)/levels,10,S/levels+.28,tone(i/(levels-1)),1);
  for(const t of [0,.5,1])g+=label(x0+S+35,y0+S*(1-t)+4,r(lo+t*(hi-lo)),D,"start",11);
  if(!disk)g+=label(x0-9,y0+4,"1",D,"end")+label(x0-10,y0+S/2,"y",K,"end")+label(x0-8,y0+S+4,"0",D,"end")+label(x0+S/2,y0+S+18,"x",K)+label(x0+S,y0+S+18,"1",D);
  if(extra)g+=extra(p,S);
  return svg(w,S+55,g,title);
 }
 const mapCurve=(U,y,x=.5)=>p=>line(...p(0,y),...p(1,y),"#ffffff",2.7)+line(...p(0,y),...p(1,y),"#203442",1.25,true)+dot(...p(x,y),"#203442",4,true);
 const sampleY=rg("截面高度 y",0,1,.01,.62,"",true);
 lab("kernel",10,"扩散时远处何时开始降温","整条直线上的单位热核。虚线为相同扩散率在 t=0.2 时的分布。选定观察位置，播放时间，检查该点温度的变化方向。",[rg("扩散率 k",.25,1,.05,.5),rg("观察点 x",0,2,.05,.85),rg("时间 t",.1,3,.025,.6,"",true)],(w,k,x,t)=>{
  const U=(s,a)=>exp(-s*s/(4*k*a))/sqrt(4*PI*k*a),p=plot(w,226,[-4,4],[-.08,1.9],[-4,-2,0,2,4],[0,.5,1,1.5],"x","全轴单位热核随时间的展宽和峰值衰减");
  const t0=x*x/(2*k);
  p.curve(s=>U(s,.2),B,1.7,true);p.curve(s=>U(s,t),A,2.6);p.seg(x,0,x,U(x,t),C,1.7,true);p.dot(x,U(x,t),C,3.8);
  const state=!x?"原点始终降温":(abs(t-t0)<1e-8?"达到峰值":t<t0?"正在升温":"正在降温")+"，峰值时刻 "+r(t0,3);
  return result(p.end(),[["当前热核",A],["t = 0.2",B,true],["观察位置",C]],"峰高 "+r(U(0,t),4)+"　全轴积分 1<br>G(x,t) = <b>"+r(U(x,t),5)+"</b>　"+state);
 });
 lab("hyper",11,"归一化双曲正弦如何选边","把矩形宽度固定为 1。右端对应顶边 y=b。增加模态阶数，比较高频边界数据向内部渗透的距离。",[mark("阶数 n",1,7,2),rg("矩形高度 b",.5,2,.1,1),rg("相对位置 y/b",0,1,.01,.66,"",true)],(w,n,b,t)=>{
  const k=n*PI,U=q=>ratio(k,q*b,b),p=axis(w,"顶边和底边对内部解的双曲正弦权重",-.07,1.08,1,[0,.25,.5,.75,1],[0,.5,1],"y/b");
  p.curve(U,A,2.6);p.curve(x=>U(1-x),B,2.4);p.seg(t,0,t,1,C,1.5,true);p.dot(t,U(t),A,3.7);p.dot(t,U(1-t),B,3.7);
  return result(p.end(),[["顶边权重",A],["底边权重",B],["位置",C,true]],"顶边 "+r(U(t),5)+"　底边 "+r(U(1-t),5)+"　中线单边权重 <b>"+r(U(.5),5)+"</b>");
 });
 lab("rectangle",11,"矩形温度图中的上下边叠加","单位正方形左右边为零，底边 f=sin(πx)，顶边 g=sin(nπx)。切换边界组合，沿虚线移动截面。颜色从低温蓝色过渡到高温橙色。",[opt("非零边界",["底边","顶边","同时给定"],2),mark("顶边阶数 n",1,5,3),sampleY],(w,m,n,y)=>{
  const U=(x,v)=>(m===1?0:sin(PI*x)*ratio(PI,1-v))+(m===0?0:sin(n*PI*x)*ratio(n*PI,v));
  const x=.5,p=axis(w,"指定高度处的温度截线",-1.1,1.1,1,[0,.25,.5,.75,1],[-1,0,1],"x",134);
  p.curve(a=>U(a,y),A,2.3);p.dot(x,U(x,y),C,3.1);
  return temperatureMap(w,U,-1,1,"单位正方形内的调和温度和固定高度截线",mapCurve(U,y))+p.end()+readout("截面 y = "+r(y)+"　中点 u(½,y) = <b>"+r(U(x,y),5)+"</b>");
 });
 lab("rectmean",11,"绝热侧边的零模态","单位正方形两侧绝热。底边恒为 A，顶边为 B+cos(2πx)。沿截面读出局部温度，再与截面平均值比较。",[rg("底边均值 A",0,2,.1,.4),rg("顶边均值 B",0,2,.1,1.6),sampleY],(w,a,b,y)=>{
  const mu=y=>a*(1-y)+b*y,U=(x,y)=>mu(y)+cos(TAU*x)*ratio(TAU,y);
  const p=axis(w,"截面温度和水平方向平均值",-1.1,3.1,1,[0,.25,.5,.75,1],[-1,0,1,2,3],"x",145);
  p.seg(0,mu(y),1,mu(y),B,1.6,true);p.curve(x=>U(x,y),A,2.5);p.dot(.5,U(.5,y),C,3.3);
  return temperatureMap(w,U,-1,3,"绝热两侧中零模态的线性变化和余弦扰动",mapCurve(U,y))+p.end()+readout("水平虚线为平均值 <b>"+r(mu(y),4)+"</b>　中点值 "+r(U(.5,y),4)+"　两侧横向导数为零");
 });
 lab("split",11,"同一块板分两次加热","顶边给 sin(πx)，右边给 c sin(2πy)，其余两边为零。先观察各自贡献，再叠加。移动取样点检验每条边。",[opt("边界",["仅顶边","仅右边","叠加"],2),rg("右边系数 c",-1,1,.1,.9),rg("横坐标 x",0,1,.05,.85),rg("纵坐标 y",0,1,.05,.7)],(w,m,c,x,y)=>{
  const upper=(x,y)=>sin(PI*x)*ratio(PI,y),right=(x,y)=>c*sin(TAU*y)*ratio(TAU,x),U=(x,y)=>(m===1?0:upper(x,y))+(m===0?0:right(x,y));
  return temperatureMap(w,U,-1,1,"顶边和右边加热产生的二维稳态温度图",p=>dot(...p(x,y),"#173342",4,true))+readout("顶边贡献 "+r(m===1?0:upper(x,y),4)+"　右边贡献 "+r(m===0?0:right(x,y),4)+"　总值 <b>"+r(U(x,y),4)+"</b>");
 });
 lab("angular",11,"绕圆一周为何只留整数阶","环上每个角度的函数值沿径向画成偏移，虚线为零基准圆。切换正弦与余弦，观察首尾的值及导数能否同时接上。",[opt("角向函数",["cos(νθ)","sin(νθ)"]),rg("频率 ν",0,5,.25,2.5)],(w,m,n)=>{
  const f=frame(w,"角向函数在零角和二倍圆周率处的接合情况",[-1.68,1.68,-1.53,1.53]),g=m?sin:cos,v=t=>g(n*t),p=t=>polar(1+.34*v(t),t);
  f.path(arc(1),B,1.4,true);f.seg(z,[1.48,0],D,1.2,true);f.path(dots(0,TAU,320).map(p),A,2.5);f.point(p(0),K,5,true);f.point(p(TAU),C,3.2);
  const d=m?n*cos(n*TAU)-n:-n*sin(n*TAU);
  return result(f.done(),[["角向偏移",A],["基准圆",B,true],["终点",C]],"值差 "+r(v(TAU)-v(0),3)+"　导数差 "+r(d,3)+"　<b>"+(m&&n===0?"恒为零，非独立模态":Number.isInteger(n)?"首尾相接":"不满足周期条件")+"</b>");
 });
 lab("radial",11,"圆心有界条件如何筛选径向解","单位圆盘内，对比正阶的 rⁿ 与 r⁻ⁿ，或切换到零阶的常数与 log r。发散支超出画幅的部分没有绘出。",[mark("阶数 n",0,5,2),rg("到圆心距离 r",.05,1,.01,.5,"",true)],(w,n,t)=>{
  const p=axis(w,"径向基解中的有界支与发散支",n?-.2:-4.2,n?4.2:1.4,1,[0,.25,.5,.75,1],n?[0,1,2,3,4]:[-4,-3,-2,-1,0,1],"r");
  const v=x=>n?x**n:1,g=x=>n?x**(-n):Math.log(x),a=n?4**(-1/n):exp(-4);
  p.curve(v,A,2.6);p.curve(g,C,2.2,true,a,1,200);p.seg(t,n?0:-4,t,n?4:1,B,1.35,true);p.dot(t,v(t),A,3.6);if(t>=a)p.dot(t,g(t),C,3.5);
  return result(p.end(),[["有界支",A],["发散支",C,true],["取样",B,true]],"保留 <b>"+r(v(t),5)+"</b>　发散支在该点为 "+r(g(t),4)+"　"+(n?"舍去负幂":"舍去对数"));
 });
 lab("annulus",11,"圆环中为何不能去掉对数项","内圈温度为 1，外圈为 0。虚线按半径直接插值，实线满足 Laplace 方程。观察两条线在中间的差异，以及 r 乘斜率的值。",[rg("内半径 a",.05,.7,.05,.25),rg("相对位置",0,1,.01,.45,"",true)],(w,a,s)=>{
  const x=a+(1-a)*s,U=t=>Math.log(t)/Math.log(a),p=axis(w,"圆环上的对数温度与线性插值",-.08,1.08,1,[0,.25,.5,.75,1],[0,.5,1],"r");
  p.rect(0,a,0,1,D,.1);p.seg(a,1,1,0,B,1.7,true);p.curve(U,A,2.6,false,a,1);p.seg(x,U(x),x,1-s,C,1.8);p.dot(x,U(x),A,3.6);p.dot(x,1-s,B,3,true);
  return result(p.end(),[["对数解",A],["线性插值",B,true],["内孔",D]],"r = "+r(x,3)+"　u = <b>"+r(U(x),4)+"</b>　线性插值 "+r(1-s,3)+"　r u′ = "+r(1/Math.log(a),4));
 });
 lab("disk",11,"从圆周边界向圆心衰减","取单位圆盘，边界给 f=2+cos(nθ)。移动取样半径或转动角度，再改变阶数。注意圆心始终保持同一个平均值。",[mark("阶数 n",1,7,3),rg("半径 r",0,1,.01,.8),deg("方位角 θ",40)],(w,n,t,d)=>{
  const a=angle(d),U=(x,y)=>2+hypot(x,y)**n*cos(n*atan2(y,x)),v=polar(t,a);
  const layer=p=>poly(arc(t).map(v=>p(...v)),"#ffffff",1.4,true)+line(...p(0,0),...p(...v),"#203442",1.3)+dot(...p(...v),"#203442",4,true);
  return temperatureMap(w,U,1,3,"角向谐波在单位圆盘内的强度和取样点",layer,true)+readout("温度 <b>"+r(U(...v),4)+"</b>　该半径上的扰动振幅 "+r(t**n,5)+"　圆心温度 2");
 });
})();
