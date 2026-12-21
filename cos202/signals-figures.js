"use strict";

(() => {
 // Symbols for system sketches. All dimensions use the containing SVG's viewBox.
 function arrow(x,y,u,v,col=D){
  const a=atan2(v-y,u-x),back=d=>[u-6*cos(a+d),v-6*sin(a+d)];
  return line(x,y,u,v,col,1.5)+poly([back(.48),[u,v],back(-.48)],col,1.5);
 }
 const block=(x,y,width,name,col=A)=>box(x,y-15,width,30,col,.12,6)+label(x+width/2,y+4,name,col,"middle",13);

 define("sig-models",1,"一个系统的输入和输出","中央是要分析的系统。换一个模型，先看左边给它的输入，再看右边的输出比输入晚了多少、形状有什么变化。",[opt("模型",["弹簧与物块","两级水箱","通话链路"])],(w,i)=>{
  const cx=w/2,left=cx-51,right=cx+51,l=left-34;
  const xy=(x,y,f,c)=>line(x,y,x+l,y,G)+line(x,y-32,x,y+32,G)+poly(dots(0,1,200).map(t=>[x+t*l,y-f(t)*26]),c,1.8);
  const leftFn=[t=>sin(TAU*t),t=>t<.32?1:0,t=>(sin(48*t)+.45*cos(110*t))*exp(-4*t)][i];
  const rightFn=[t=>.6*sin(TAU*t-.72),t=>{const r=v=>v<=0?0:1-(1+6*v)*exp(-6*v);return r(t)-r(t-.32)},t=>t<.17?0:.74*leftFn(t-.17)][i];
  const names=[["支点位移 x","物块位移 y"],["进流量 q₀","出流量 q₂"],["说话声","接收的声音"]][i];
  let s=xy(5,80,leftFn,B)+xy(right+29,80,rightFn,A)+arrow(left-23,80,left-3,80)+arrow(right+3,80,right+23,80);
  s+=label(l/2+6,22,names[0],B)+label(w-l/2-6,22,names[1],A);
  if(i===0){
   s+=line(cx-29,26,cx+29,26,K,3)+line(cx,26,cx,38,D,2);
   s+=poly([[cx,38],...range(10).map(j=>[cx+(j%2?12:-12),41+5*j]),[cx,89],[cx,99]],A,2);
   s+=box(cx-16,99,32,22,B,.75,3)+arrow(cx+35,13,cx+35,40,B)+arrow(cx+35,93,cx+35,119,A);
  }else if(i===1){
   const tank=(x,y,hi)=>box(x,y-hi,43,hi,B,.2)+line(x,y-hi,x+43,y-hi,B,1.6)+poly([[x,y-34],[x,y],[x+43,y],[x+43,y-34]],K,1.8);
   s+=tank(cx-48,65,24)+tank(cx+1,121,19);
   s+=arrow(cx-27,13,cx-27,40,B)+line(cx-5,59,cx+18,59,B,2)+arrow(cx+18,59,cx+18,98,B)+label(cx+30,76,"q₁",B)+arrow(cx+44,114,cx+60,114,A);
  }else{
   for(const x of [cx-33,cx+33]){
    s+=box(x-13,45,26,48,K,.82,5)+box(x-10,50,20,31,"var(--paper)",1,2)+dot(x,87,A,1.6);
   }
   s+=arrow(cx-16,68,cx+16,68)+arrow(cx,20,cx,56,C)+label(cx,15,"噪声",C);
  }
  return svg(w,135,s,names.join(" 经系统变为 "))+readout([
   "支点上下振动时，物块因惯性而滞后，振幅也随之改变。图中展示一种稳态振动情形。",
   "停止进水后，水箱中仍有水持续流出，说明当前输出不仅取决于此刻的输入，还取决于过去的输入。",
   "信号在传输中会受到延迟、衰减和噪声的影响。图中只画出了延迟和衰减。"
  ][i]);
 });

 define("sig-dimension",0,"声音、图像与视频信号的维数","确定一个声音样本只需给出时刻 $t$。找一个像素要给出行号 $m$ 和列号 $n$，在视频里还要说明它在哪一帧 $k$。",[],w=>{
  const d=w/3,c=d/2;
  let s="";
  const frame=(x,y,k)=>{
   let g=box(x,y,60,48,"var(--paper)",1)+box(x,y,60,48,B,.05);
   for(let a=0;a<5;a++)for(let b=0;b<4;b++){
    const v=exp(-((a-1-k)**2+(b-2)**2)/2.6);
    g+=box(x+a*12+.5,y+b*12+.5,11,11,B,.08+.9*v);
   }
   return g;
  };
  s+=line(4,48,d-6,48,D)+poly(dots(0,1,120).map(t=>[5+(d-13)*t,48-21*sin(32*t)*sin(PI*t)**2]),A,2);
  s+=frame(3*c-30,24,0);
  for(let i=2;i>=0;i--)s+=frame(5*c-38+9*i,34-9*i,i);
  for(const [i,title] of ["声音 · x(t)","图像 · I[m,n]","视频 · V[m,n,k]"].entries())s+=label(c+i*d,108,title,K);
  return svg(w,119,s,"从一维声音、二维灰度图像到三维视频信号的维数对照");
 });

 // COS202 L02 p. 23. Show both symmetries before introducing decomposition.
 staticFig("sig-symmetry","偶信号与奇信号的对称性","比较 $-a$ 和 $a$ 处的两个标记点。偶信号的两点等高，奇信号的两点与原点在同一直线上，到原点的距离相等。",()=>{
  function panel(odd){
   const col=odd?B:A,cx=122,cy=odd?78:124,a=47;
   const height=u=>(1-u*u)**2*(odd?137*u*(.12+4.3*u*u):92*(.65+3.6*u*u));
   const h=height(a/91);
   const caption=odd?"奇信号的两个标记点关于原点对称，曲线经过原点":"偶信号的两个标记点关于纵轴对称，原点处的信号值可以非零";
   let s=arrow(5,cy,233,cy)+arrow(cx,odd?144:128,cx,5)+label(237,cy+14,"t",K)+label(cx+9,14,"x(t)",K,"start");
   for(const sign of [-1,1]){
    const x=cx+sign*a,y=cy-(odd?sign:1)*h;
    s+=line(x,cy,x,y,D,1.1,true)+label(x,cy+(odd&&sign<0?-8:16),sign<0?"−a":"a",K);
   }
   s+=line(cx-a,cy+(odd?h:-h),cx+a,cy-h,col,1.25,true);
   s+=poly(dots(-1,1,180).map(u=>[cx+91*u,cy-height(u)]),col,2.65);
   s+=dot(cx-a,cy+(odd?h:-h),col,3.7)+dot(cx+a,cy-h,col,3.7);
   if(odd){
    s+='<circle cx="122" cy="78" r="7" fill="none" stroke="'+C+'" stroke-width="1.8"/>';
    s+=dot(cx,cy,C,2.4)+arrow(158,109,cx+6,cy+6,C)+label(157,124,"x(0) = 0","var(--gold)","start",14);
   }else s+=label(cx,cy+16,"0",K);
   return svg(244,151,s,caption);
  }
  return figurePanels(["偶信号 · 关于纵轴对称",panel(false),"$x(-a)=x(a)$，原点取值可非零"],["奇信号 · 关于原点对称",panel(true),"$x(-a)=-x(a)$，且必过原点"]);
 });

 define("sig-window",2,"周期信号在任一完整周期内的积分","锯齿波（sawtooth wave）每 2 秒重复一次。把起点 $a$ 向右移，积分区间仍有 2 秒长。绿色部分减少的面积正好由右侧的橙色部分补上。",[rg("窗口起点 a",0,2,.05,.55," s",true)],(w,a)=>{
  const p=plot(w,158,[-2,6],[-.1,1.19],[-2,0,2,4,6],[0,1],"t/s","周期延拓与跨周期积分");
  const part=(t,u,v,col)=>p.add(poly([p.F(u,0),p.F(u,(u-t)/2),p.F(v,(v-t)/2),p.F(v,0)],"none",0,false,col));
  part(0,a,2,A);part(2,2,2+a,C);
  for(let j=-2;j<6;j+=2){
   p.seg(j,0,j+2,1,B,2);p.dot(j,0,B,2.8);p.dot(j+2,1,B,2.8,true);
  }
  for(const t of [a,a+2])p.seg(t,0,t,1.14,K,1.4,true);
  return legend(["从 a 到 2 秒的面积",A],["从 2 到 a + 2 秒的面积",C])+p.end()+readout("窗口 ["+fmt(a)+", "+fmt(a+2)+"] 内的总面积为 "+fmt(1-a*a/4,6)+" + "+fmt(a*a/4,6)+" = <b>1</b>，与起点位置无关。");
 });

 define("sig-arithmetic",3,"逐点相加与逐点相乘","两幅图的虚线指向同一时刻。把它移到三角脉冲为零的位置，再切换相加与相乘。在这段区间内，相加会保留余弦波，相乘的结果为零。",[
  opt("运算",["相加","相乘"],1),rg("观察时刻 t",-2,2,.05,.5,"",true)
 ],(w,k,t)=>{
  const a=v=>max(0,1-abs(v)),b=v=>cos(2*PI*v),c=v=>k?a(v)*b(v):a(v)+b(v);
  const p=plot(w,148,[-2,2],[-1.2,1.2],[-2,-1,0,1,2],[-1,0,1],"t","两条输入波形");
  const q=plot(w,133,[-2,2],[-1.2,2.3],[-2,-1,0,1,2],[-1,0,1,2],"t","逐点运算结果");
  p.curve(a,A);p.curve(b,B,2,true);q.curve(c,C);
  for(const g of [p,q])g.seg(t,-1.2,t,g===p?1.2:2.3,D,1.3,true);
  p.dot(t,a(t),A,4);p.dot(t,b(t),B);q.dot(t,c(t),C,4);
  return legend(["三角脉冲",A],["余弦",B,true],[k?"积":"和",C])+p.end()+q.end()+readout("t = "+fmt(t)+" 时，"+fmt(a(t))+(k?" × ":" + ")+"("+fmt(b(t),3)+") ≈ <b>"+fmt(c(t),3)+"</b>。");
 });

 define("sig-rate",3,"序列的平移、反转、抽取与扩展","上图是原序列 $x[n]$，下图是变换后的 $y[n]$。颜色跟着原样本移动。试着找到原来 $n=1$ 的橙点，看看哪种操作会把它舍去。",[opt("操作",["右移 2 拍","反转","抽取 2 倍","扩展 2 倍"],2)],(w,k)=>{
  const ns=range(13,-6),f=n=>[1,1,3,2,.5][n+2]||0;
  const axis=name=>plot(w,126,[-6.4,6.4],[-.24,3.25],[-6,-4,-2,0,2,4,6],[0,1,2,3],"n",name);
  const p=axis("原序列 x[n]"),q=axis("变换后的序列 y[n]"),src=n=>[n-2,-n,2*n,n/2][k];
  const color=n=>f(n)?(n%2===0?A:C):D;
  p.stems(ns,f,color);q.stems(ns,n=>f(src(n)),n=>color(src(n)));
  return legend(["原偶数下标",A],["原奇数下标",C])+p.end()+q.end()+readout([
   "把 x[n] 向右移 2 拍得到 y[n] = x[n − 2]，原来 n = 0 处的峰移到 n = 2。",
   "反转后 y[n] = x[−n]。例如，原来下标 1 处的值 2 移到了下标 −1。",
   "抽取后 y[n] = x[2n]。橙色样本都被舍去，绿色样本的下标减半，例如 y[1] = x[2] = 0.5。",
   "扩展后 y[2k] = x[k]，y[2k + 1] = 0。原来的下标都乘以 2，相邻原样本之间多了一个零。"
  ][k]);
 });

 define("sig-gate",0,"用矩形窗截取斜坡信号","把 $x(t)=t$ 乘以上图的矩形窗 $w(t)=u(t-1)-u(t-3)$，就得到下图的蓝线。两端的窗值都是 $1/2$，所以 $t=1$ 和 $t=3$ 处的乘积分别为 0.5 和 1.5。",[],w=>{
  const axis=(h,hi,ys,title)=>plot(w,h,[0,4],[-.2,hi],[0,1,2,3,4],ys,"t",title);
  const p=axis(120,1.22,[0,[.5,"½"],1],"端点取半高的矩形窗"),q=axis(138,4.2,[0,1,2,3,4],"用矩形窗截取斜坡");
  q.seg(0,0,4,4,D,1.5,true);
  for(const [chart,col,right] of [[p,A,1],[q,B,3]]){
   chart.seg(0,0,1,0,col,2.4);chart.seg(1,1,3,right,col,2.4);chart.seg(3,0,4,0,col,2.4);
   for(const [t,y] of [[1,1],[3,right]]){
    chart.dot(t,0,col,3,true);chart.dot(t,y,col,3,true);chart.dot(t,y/2,col,3.5);
   }
  }
  return legend(["w(t)",A],["原信号 t",D,true],["t w(t)",B])+p.end()+q.end();
 });

 staticFig("sig-window-count","从 −2 到 2 的时间跨度与样本数","连续窗从 $-2$ 秒延伸到 2 秒，跨了 4 秒。离散窗从下标 $-2$ 数到 2，两端的橙点和中间的 3 个蓝点都要计入，共有 5 个样本。",()=>{
  const grid=dt=>plot(262,133,[-3.4,3.4],[-.13,1.28],range(7,-3),dt?[0,1]:[0,[.5,"½"],1],dt?"n":"t/s",dt?"离散矩形窗在下标 −2 到 2 处的 5 个样本均取 1":"连续矩形窗从 −2 秒到 2 秒，宽 4 秒，两端点取 1/2");
  const p=grid(false),q=grid(true);
  p.rect(-2,2,0,1,A,.1);
  p.seg(-3.4,0,-2,0,A,2.3);p.seg(-2,1,2,1,A,2.3);p.seg(2,0,3.4,0,A,2.3);
  for(const t of [-2,2]){
   p.dot(t,0,A,3,true);p.dot(t,1,A,3,true);p.dot(t,.5,C,3.5);
  }
  q.stems(range(7,-3),n=>Number(abs(n)<=2),n=>abs(n)===2?C:B,3.5);
  return figurePanels(["连续窗 $\\operatorname{rect}(t/4)$",p.end(),"全宽为 $2-(-2)=4$ 秒。"],["离散窗 $\\operatorname{rect}(n/5)$",q.end(),"样本数为 $2-(-2)+1=5$。"]);
 });

 staticFig("sig-unit-area","从单位面积的矩形脉冲到单位冲激","三个矩形都以原点为中心。宽度每减半一次，高度就加倍，面积始终是 1。冲激箭头旁的 1 就表示集中在原点的这份面积。",()=>{
  const p=plot(260,138,[-.72,.72],[0,4.4],[-.5,0,.5],[0,1,2,4],"t","宽度为 1、1/2、1/4 的三个矩形，高度分别为 1、2、4，面积均为 1");
  for(const [width,col] of [[1,B],[.5,A],[.25,C]]){
   const x=width/2,height=1/width;
   p.rect(-x,x,0,height,col,.12);
   p.path([[-x,0],[-x,height],[x,height],[x,0]],col,2);
  }
  const right=line(30,111,225,111,"var(--axis)",1.2)+label(257,129,"t",K,"end")+
   arrow(128,111,128,24,A)+label(128,129,"0")+label(139,27,"权重 1",A,"start",13);
  return figurePanels(["宽度与高度",p.end(),"$1\\times 1=\\tfrac12\\times 2=\\tfrac14\\times 4=1$"],
   ["单位冲激 $\\delta(t)$",svg(260,138,right,"原点处的单位冲激箭头旁标有权重 1，表示积分为 1"),"箭头旁的 1 表示冲激权重（即面积）。"]);
 });

 staticFig("sig-impulse-scale","把时间轴压缩一半，脉冲的面积也减半","两个矩形的中心都在 $t=2$。把 $t-2$ 换成 $2(t-2)$ 后，高度 $1/\\varepsilon$ 不变，宽度从 $\\varepsilon$ 缩到 $\\varepsilon/2$，所以面积从 1 变成 $1/2$。",()=>{
  const pulse=scaled=>{
   const col=scaled?B:A,half=scaled?.25:.5;
   const p=plot(260,131,[1.32,2.68],[0,1.46],[],[0,[1,"1/ε"]],"t",scaled?"压缩后的脉冲以 2 为中心，宽 ε/2，高 1/ε，面积为 1/2":"原脉冲以 2 为中心，宽 ε，高 1/ε，面积为 1");
   const path=h=>[[2-h,0],[2-h,1],[2+h,1],[2+h,0]];
   if(scaled)p.path(path(.5),D,1.3,true);
   p.rect(2-half,2+half,0,1,col,.17);p.path(path(half),col,2.2);
   p.seg(1.32,0,2-half,0,col,2.2);p.seg(2+half,0,2.68,0,col,2.2);
   p.add(line(p.X(2),p.Y(0),p.X(2),p.Y(0)+5,D)+label(p.X(2),p.Y(0)+18,"2"));
   const x=p.X(2-half),y=p.Y(1.16),u=p.X(2+half);
   p.add(line(x,y,u,y,col,1.3)+line(x,y-4,x,y+4,col,1.3)+line(u,y-4,u,y+4,col,1.3));
   p.text(2,1.29,scaled?"宽 ε/2":"宽 ε",K,"middle",13);
   p.text(2,.43,scaled?"面积 ½":"面积 1",K,"middle",13);
   return p.end();
  };
  return figurePanels(["$p_\\varepsilon(t-2)$",pulse(false),"$|t-2|<\\varepsilon/2$"],
   ["$p_\\varepsilon(2t-4)$",pulse(true),"$|2(t-2)|<\\varepsilon/2$，即 $|t-2|<\\varepsilon/4$"]);
 });

 define("impulse-step",3,"脉冲的累计面积与单位阶跃","拖动积分上限 $t$，看上图虚线左侧的面积怎样决定下图橙点的高度。依次缩小脉宽，观察累计面积从 0 升到 1 要多久。最后选“单位冲激”，把 $t$ 移到 0。",[
  opt("脉冲宽度与极限",["宽度 1","宽度 0.5","宽度 0.25","单位冲激"]),
  {...rg("积分上限 t",-1,1,.025,-.25,v=>fmt(v,3),true),ticks:[-1,-.5,0,.5,1]}
 ],(w,k,t)=>{
  const width=[1,.5,.25,0][k],half=width/2,high=width?1/width:1;
  const covered=min(width,max(0,t+half));
  const area=width?covered/width:t===0?.5:Number(t>0);
  const ticks=[-1,-.5,0,.5,1];
  const p=plot(w,132,[-1.1,1.1],[0,width?4.55:1.38],ticks,width?[0,1,2,4]:[0],"τ",
   width?`矩形从 ${fmt(-half,3)} 到 ${fmt(half,3)}，虚线左边的面积为 ${fmt(area,4)}`:"原点处的单位冲激，权重为 1");
  const q=plot(w,133,[-1.1,1.1],[-.09,1.19],ticks,[0,.5,1],"t",`积分上限为 ${fmt(t,3)}，累计面积为 ${fmt(area,4)}`);
  if(width){
   p.rect(-half,half,0,high,B,.08);
   p.rect(-half,-half+covered,0,high,A,.54);
   p.path([[-1.1,0],[-half,0],[-half,high],[half,high],[half,0],[1.1,0]],B);
   q.path([[-1.1,0],[-half,0],[half,1],[1.1,1]],A);
   for(const x of [-half,half]){
    p.seg(x,high,x,4.25,D,1,true);
    q.seg(x,0,x,1,D,1,true);
   }
  }else{
   p.add(arrow(p.X(0),p.Y(0),p.X(0),p.Y(1),B));
   p.text(-.07,1.08,"权重 1",B,"end");
   q.seg(-1.1,0,0,0,A,2.4);q.seg(0,1,1.1,1,A,2.4);
   for(const y of [0,1])q.dot(0,y,A,3,true);
   q.dot(0,.5,A,3.5);
  }
  if(width || t!==0)p.seg(t,0,t,width?4.55:1.38,C,1.9,true);
  else p.seg(0,1.08,0,1.38,C,1.9,true);
  q.seg(t,0,t,1.19,C,1.9,true);q.dot(t,area,C,4);
  const result=width?
    `虚线左侧的矩形宽 ${fmt(covered,3)}，高 ${high}，累计面积为 <b>${fmt(covered,3)} × ${high} = ${fmt(area,4)}</b>。`:
    t<0?"积分上限还在原点左侧，累计面积为 <b>0</b>。":t>0?"积分范围已经包含整个单位冲激，累计面积为 <b>1</b>。":"矩形无论多窄，原点左侧都占一半面积。按这个对称极限，<b>u(0) = 1/2</b>。";
  return legend([width?"矩形脉冲":"单位冲激",B],["累计面积",A],["积分上限 t",C,true])+p.end()+q.end()+readout(result);
 });

 define("sig-jumps",0,"分段信号求导时的斜率与冲激权重","读上图的跳变量时，比较左右两个空心圆的高度。例如 $t=1$ 处从 1 跳到 $-1$，下图就有一根权重为 $-2$ 的冲激箭头。蓝线表示各段的斜率。",[],w=>{
  const p=plot(w,121,[-1,3],[-1.3,1.3],[-1,0,1,2,3],[-1,0,1],"t","带两处跳变的分段信号（含斜坡与常值段）");
  const q=plot(w,142,[-1,3],[-2.25,1.4],[-1,0,1,2,3],[0,1],"t","分段导数：包含各段斜率与两处跳变产生的冲激");
  p.path([[-1,0],[0,0],[1,1]],A);p.seg(1,-1,2,-1,A,2.3);p.seg(2,0,3,0,A,2.3);
  for(const [x,left,right] of [[1,1,-1],[2,-1,0]]){
   p.seg(x,left,x,right,D,1.1,true);
   p.dot(x,left,A,3,true);p.dot(x,right,A,3,true);p.dot(x,(left+right)/2,A,3);
  }
  q.seg(-1,0,0,0,B,2.3);q.seg(0,1,1,1,B,2.3);q.seg(1,0,3,0,B,2.3);
  for(const x of [0,1]){q.dot(x,0,B,2.6,true);q.dot(x,1,B,2.6,true)}
  for(const [x,y] of [[1,-2],[2,1]]){
   q.add(arrow(q.X(x),q.Y(0),q.X(x),q.Y(y),C));
   q.add(label(q.X(x)+9,q.Y(y)+4,y<0?"−2":"+1",C,"start",13));
  }
  return legend(["原信号",A],["各段斜率",B],["跳变引起的冲激",C])+p.end()+q.end();
 });

 // Compare the same rotating vector and its two projections, as in 3Blue1Brown's
 // https://www.3blue1brown.com/lessons/complex-exponents/
 define("sig-spiral",3,"复指数的旋转、增长与衰减","向量长度是 $e^{\\sigma t}$，蓝点和橙点分别表示实部和虚部。先调 $\\sigma$ 看长度怎样变，再把 $\\omega$ 从 $2\\pi$ 换成 $-2\\pi$。旋转方向改变后，实部曲线保持不变，虚部曲线上下翻转。",[
  opt("时间",["连续","每秒取 8 点"]),opt("角频率 ω（rad/s）",["−2π","0","π","2π"],3),
  rg("增长率 σ",-.9,.45,.15,-.45),whenMode([0],rg("时刻 t",0,2,.025,.375," s",true)),whenMode([1],rg("样本下标 n",0,16,1,3,"",true))
 ],(w,k,speed,s,time,n)=>{
  const omega=[-TAU,0,PI,TAU][speed],t=k?n/8:time;
  const u=exp(max(0,s*2)),r=min(85,.18*w),h=2*r+38,cx=r+10,cy=h/2;
  const f=x=>exp(s*x)*cos(omega*x),g=x=>exp(s*x)*sin(omega*x);
  const xx=x=>cx+x*r/u,yy=y=>cy-y*r/u;
  const times=range(17).map(i=>i/8);
  let v=line(2,cy,cx+r+8,cy,D)+line(cx,cy-r-6,cx,cy+r+6,D)+label(cx+6,15,"Im",D,"start")+label(cx+r+6,cy-7,"Re",D,"end");
  if(!k){
   const trace=a=>[xx(f(a)),yy(g(a))];
   v+=poly(dots(0,2,288).map(trace),"var(--axis)",1.5);
   v+=poly(dots(max(0,t-.2),t,32).map(trace),A,3);
  }
  else for(const a of times)v+=dot(xx(f(a)),yy(g(a)),A,2.7);
  const x=xx(f(t)),y=yy(g(t));
  v+=arrow(cx,cy,x,y,K)+line(x,y,x,cy,B,1.6,true)+line(x,y,cx,y,C,1.6,true)+dot(x,cy,B)+dot(cx,y,C)+dot(x,y,A,3,true);
  const width=2*cx+5;
  const p=plot(w-width,h,[0,2],[-1.13*u,1.13*u],[0,1,2],[-1,0,1],"t/s","实部和虚部随时间的变化",26);
  if(!k){
   p.curve(f,B);p.curve(g,C,1.9,true);
   if(abs(s)>.01)for(const a of [-1,1])p.curve(x=>a*exp(s*x),D,1,true);
  }else{
   p.stems(times,f,B,1.9,-1.9);p.stems(times,g,C,1.9,1.9);
  }
  p.seg(t,-u,t,u,K,1.2,true);
  const together=abs(p.Y(f(t))-p.Y(g(t)))<1;
  p.dot(t,f(t),B,together?5.5:3.7,together);p.dot(t,g(t),C,together?2.5:3.7);
  const turn=["每秒顺时针一圈","不旋转，虚部始终为 0","每秒逆时针半圈","每秒逆时针一圈"][speed];
  return legend([k?"采样点":"刚走过的轨迹",A],["实部",B],["虚部",C,!k])+'<div class="split" style="--circle:'+100*width/w+'%">'+svg(width,h,v,turn+"的复指数及其两个投影")+p.end()+'</div>'+readout(`${turn}。${k?"t = n/8 = ":"t = "}${fmt(t,3)} s 时，向量长 <b>${fmt(exp(s*t),3)}</b>，实部 ${fmt(f(t),3)}，虚部 ${fmt(g(t),3)}。`);
 });

 define("sig-waves",3,"同一种基本波形的连续与离散形式","上图是连续波形，下图是离散序列。图中的 sinc 函数在原点取 1，左右两侧的零点相隔 2 个单位。切换到阶跃或矩形，可以比较连续和离散情形在跳点处的取值。",[
  opt("波形",["阶跃","矩形","符号","斜坡","正弦","sinc","冲激列"],5)
 ],(w,k)=>{
  const grid=name=>plot(w,134,[-6.3,6.3],k===3?[-.5,6.5]:[-1.25,1.25],[-6,-4,-2,0,2,4,6],k===3?[0,2,4,6]:[-1,0,1],name,name==="t"?"连续时间波形":"离散时间序列");
  const fs=[t=>t===0?.5:Number(t>0),t=>Number(abs(t)<2.5),Math.sign,t=>max(0,t),t=>sin(PI*t/2),t=>sinc(PI*t/2),t=>Number(t%3===0)];
  const p=grid("t"),q=grid("n"),f=fs[k];
  if(k===6){
   for(const x of [-6,-3,0,3,6])p.add(arrow(p.X(x),p.Y(0),p.X(x),p.Y(1),A));
  }else if(k===1){
   p.seg(-6.3,0,-2.5,0,A,2.3);p.seg(-2.5,1,2.5,1,A,2.3);p.seg(2.5,0,6.3,0,A,2.3);
   for(const x of [-2.5,2.5]){
    p.dot(x,0,A,3,true);p.dot(x,1,A,3,true);p.dot(x,.5,A,3.5);
   }
  }else if(k===0||k===2){
   p.seg(-6.3,f(-1),0,f(-1),A,2.3);p.seg(0,1,6.3,1,A,2.3);
   p.dot(0,f(-1),A,3,true);p.dot(0,1,A,3,true);p.dot(0,f(0),A,3.5);
  }else p.curve(f,A);
  q.stems(range(13,-6),n=>k===0&&n===0?1:f(n),B);
  return legend(["连续时间",A],["离散时间",B])+p.end()+q.end()+readout([
   "按对称约定，连续阶跃在原点取 1/2；离散阶跃从第 0 拍起取 1。",
   "连续矩形窗 rect(t/5) 的端点在 t = ±2.5（端点取 1/2），离散窗口在 n = −2 到 2 共 5 个整数点取 1。",
   "符号函数 sgn(t) 在负半轴为 −1、正半轴为 1，原点处取 0。",
   "斜坡信号（ramp）在负半轴恒为 0，在正半轴以斜率 1 线性增长。",
   "连续正弦 sin(πt/2) 每 4 秒重复一次，离散正弦 sin(πn/2) 每 4 拍重复一次。",
   "采样函数 sinc(πt/2) 在原点取极限值 1，在所有非零偶整数处过零。",
   "上图每个连续冲激的箭头代表面积权重 1，下图离散冲激列每隔 3 拍出现一个值为 1 的样本。"
  ][k]);
 });


 const additivityRules=["3x","3x + 5","x²"];
 define("sig-linear",4,"用两个输入检验系统的可加性","两条路径的输入都是 $x_1=1$ 和 $x_2=2$。圆圈中的加号表示相加，每个方框都代表同一个系统 $\\mathcal T$。切换系统规则，比较两条路径最右端的输出值。",[
  opt("系统规则",additivityRules,1)
 ],(_,k)=>{
  const rule=additivityRules[k],f=x=>[3*x,3*x+5,x*x][k];
  const u=f(1),v=f(2),a=f(1+2),b=u+v;
  const system=(x,y)=>`<rect x="${x}" y="${y-16}" width="72" height="32" rx="3" fill="var(--pale)" stroke="${A}" stroke-width="1.5"/>`+
   label(x+36,y+5,rule,K,"middle",15);
  const adder=x=>dot(x,62,C,11,true)+line(x-5,62,x+5,62,K,1.7)+line(x,57,x,67,K,1.7);
  const branch=(x,y,junction)=>line(x,y,junction,y,D,1.5)+arrow(junction,y,junction,y<62?50:74);
  const output=(x,n)=>arrow(x,62,237,62)+`<g font-weight="700">${label(253,68,n,K,"middle",17)}</g>`;
  const inputs=label(2,31,"x₁ = 1",K,"start",14)+label(2,103,"x₂ = 2",K,"start",14);
  const first=inputs+branch(48,26,88)+branch(48,98,88)+adder(88)+
   arrow(100,62,146,62)+label(123,54,3,B,"middle",15)+system(147,62)+output(220,a);
  const second=inputs+[26,98].map((y,i)=>arrow(48,y,77,y)+system(78,y)+
   branch(151,y,200)+label(175,y-8,i?v:u,B,"middle",15)).join("")+adder(200)+output(212,b);
  const diagrams=figurePanels(
   ["路径 A · 先相加，再通过系统",svg(268,124,first,`1 和 2 相加得 3，经过系统 ${rule} 后输出 ${a}`),
    `$\\mathcal T\\{x_1+x_2\\}=\\mathcal T\\{3\\}=${a}$`],
   ["路径 B · 先分别通过系统，再相加",svg(268,124,second,`1 和 2 分别经过系统 ${rule} 得到 ${u} 和 ${v}，相加后输出 ${b}`),
    `$\\mathcal T\\{x_1\\}+\\mathcal T\\{x_2\\}=${u}+${v}=${b}$`]
  );
  const reason=[
   "两条路径的输出都是 9。对任意输入，乘法分配律都保证 $3(x_1+x_2)=3x_1+3x_2$，所以这个系统满足可加性。",
   "路径 A 只加一次偏置 5，输出为 14。路径 B 的两条支路各加一次偏置 5，所以相加后的输出比路径 A 多 5，等于 19。两条路径的输出不同，说明系统不满足可加性。",
   "路径 A 先相加再平方，得到 $(1+2)^2=9$。路径 B 先分别平方再相加，得到 $1^2+2^2=5$。两者相差的 4 来自展开 $(x_1+x_2)^2$ 时的交叉项 $2x_1x_2$。这个反例说明系统不满足可加性。"
  ][k];
  return '<div style="container-type:inline-size">'+diagrams+'</div>'+readout(inline(reason));
 });

 define("sig-rl",0,"把 RL 电路的方程画成反馈框图","将上图的方程写成 $i'=(v-Ri)/L$。下图先从输入电压 $v$ 中减去反馈电压 $Ri$，再乘以 $1/L$，得到电流的变化率 $i'$。初始电流为零时，积分器的输出就是电流 $i$。",[],w=>{
  const a=w/2-114,b=a+143;
  let s=line(a,33,a+43,33,K,1.6)+line(a+99,33,b,33,K,1.6)+line(b,33,b,82,K,1.6)+line(b,82,a,82,K,1.6)+line(a,82,a,33,K,1.6);
  s+=dot(a,57,B,13,true)+label(a,54,"+",B)+label(a,67,"−",B)+label(a-24,61,"v",B);
  for(let j=0;j<4;j++)s+=poly(dots(0,PI,16).map(t=>[a+50+14*j-7*cos(t),33-7*sin(t)]),A,2);
  s+=label(a+72,18,"L",A)+box(b-5,42,10,29,"var(--paper)",1)+poly([[b,42],...range(6).map(j=>[b+(j%2?6:-6),45+j*4.4]),[b,71]],A,1.9);
  s+=label(b+18,61,"R",A)+arrow(a+45,57,a+93,57,B)+label(a+69,51,"i",B);
  s+=label(b+64,51,"L i′ + R i",K)+label(b+64,69,"= v",K);
  const left=w*.18,right=w*.81,mid=w*.5;
  s+=line(0,98,w,98)+label(w*.07,141,"v",B)+arrow(w*.1,137,left-12,137)+dot(left,137,K,10,true)+label(left,141,"Σ",K);
  s+=label(left-16,128,"+",D)+label(left-10,163,"−",D);
  s+=arrow(left+11,137,w*.29,137)+block(w*.29,137,w*.18,"1/L")+arrow(w*.47,137,w*.58,137)+label(w*.525,127,"i′",D);
  s+=block(w*.58,137,w*.18,"积分")+arrow(w*.76,137,w*.91,137)+label(w*.94,141,"i",B)+dot(right,137,B,2.5);
  s+=line(right,137,right,184,D,1.5)+arrow(right,184,mid+21,184)+block(mid-21,184,42,"R",C)+line(mid-21,184,left,184,D,1.5)+arrow(left,184,left,149);
  s+=label(w*.33,176,"Ri",C);
  return svg(w,207,s,"串联电阻电感回路、电压方程与带反馈的积分器框图");
 });

 define("sig-time",4,"从取样时刻判断记忆性与因果性","虚线标出当前时刻 $n$，蓝点标出计算 $y[n]$ 所用的输入样本。先比较延迟一拍和超前一拍的系统，再选 $x[-n]$，拖动滑块观察蓝点何时落到未来。",[
  opt("输出 y[n] 等于",["x[n]","x[n − 1]","x[n + 1]","x[−n]"],1),rg("当前时刻 n",-3,3,1,2)
 ],(w,k,n)=>{
  const m=[n,n-1,n+1,-n][k],X=j=>w/2+j*(w-56)/8,now=X(n);
  const at=`y[${fmt(n)}] = x[${fmt(m)}]`;
  let s=box(2,2,now-2,98,A,.07,5)+box(now,2,w-now-2,98,C,.085,5);
  s+=label(now/2,20,"过去",A)+label(now,20,"当前",K)+label((now+w)/2,20,"未来",C);
  s+=line(11,62,w-11,62,D)+line(now,m===n?48:26,now,71,K,1.4,true);
  for(let j=-4;j<=4;j++)s+=dot(X(j),62,j===m?B:D,j===m?5:2)+label(X(j),87,fmt(j),j===m?B:K);
  s+=label(X(m),43,`x[${fmt(m)}]`,B,"middle",14)+line(X(m),48,X(m),56,B,1.7);
  const reason=[
   "每一拍都只用当前输入，所以系统无记忆，也满足因果性。",
   "系统需要上一拍的输入，所以有记忆。它从不使用未来的输入，所以满足因果性。",
   "系统需要下一拍的输入，所以有记忆。下一拍还没有到来，因此系统不满足因果性。",
   n<0?"当前输出依赖未来的输入。仅凭这一拍就能确定系统有记忆，且不满足因果性。":
    (n===0?"这一拍只用当前输入。":"这一拍用的是过去的输入。")+"但在 n = −1 时，y[−1] = x[1]，需要未来的输入，所以系统有记忆，且不满足因果性。"
  ][k];
  return svg(w,102,s,at+"，读取"+(m<n?"过去":m>n?"未来":"当前")+"的输入样本")+readout(`<b>${at}</b>。${reason}`);
 });

 define("sig-echo",5,"多个移位冲激引起的响应叠加","第 0 拍的单位冲激产生绿色响应 $h[n]=0.5^n u[n]$。把第二个冲激放到第 $k$ 拍，权重设为 $b$，蓝色响应就是 $b\\,h[n-k]$。下图把两者逐拍相加。",[
  rg("第二次敲击 k",1,5,1,2),rg("第二次的权重 b",-2,2,.5,2)
 ],(w,k,b)=>{
  const ns=range(9),f=n=>.5**n,g=n=>n>=k?b*.5**(n-k):0;
  const axis=title=>plot(w,138,[-.4,8.4],[-2.3,2.8],ns,[-2,0,2],"n",title);
  const p=axis("两次敲击各自的响应"),q=axis("两段响应在每一拍的和");
  p.stems(ns,f,A,2.9,-3);p.stems(ns,g,B,2.9,3);q.stems(ns,n=>f(n)+g(n),C);
  return legend(["h[n]",A],["b h[n − k]",B],["总响应",C])+p.end()+q.end()+readout("第 "+k+" 拍时，第一次冲激的残余响应为 "+fmt(f(k),5)+"，第二次冲激新贡献 "+fmt(b)+"，叠加后总输出为 <b>"+fmt(f(k)+b,5)+"</b>。");
 });

 define("sig-links",0,"串联做卷积，并联做加法","沿箭头看同一输入怎样到达输出。串联时，前一级的输出送入后一级，总冲激响应是 $h_1*h_2$。并联时，两条支路各自接收原输入，总冲激响应是 $h_1+h_2$。",[],w=>{
  const c=w/2,l=c-.29*w,r=c+.29*w,bw=.22*w;
  let s=label(c,15,"串联 · h₁ ∗ h₂",K,"middle",14);
  s+=label(8,47,"x",D)+arrow(17,43,l-4,43)+block(l,43,bw,"h₁")+arrow(l+bw+4,43,r-bw-4,43)+block(r-bw,43,bw,"h₂",B)+arrow(r+4,43,w-18,43)+label(w-8,47,"y",D);
  s+=line(0,75,w,75)+label(c,96,"并联 · h₁ + h₂",K,"middle",14);
  s+=label(8,158,"x",D)+line(16,154,l,154,D,1.5)+dot(l,154,D,2.2)+line(l,128,l,180,D,1.5);
  for(const y of [128,180]){
   s+=arrow(l,y,c-bw/2-4,y)+block(c-bw/2,y,bw,y===128?"h₁":"h₂",y===128?A:B)+line(c+bw/2+4,y,r,y,D,1.5)+arrow(r,y,r,y===128?141:167);
  }
  s+=dot(r,154,K,10,true)+label(r,159,"+",K,"middle",16)+arrow(r+13,154,w-18,154)+label(w-8,158,"y",D);
  return svg(w,201,s,"两个 LTI 系统的串联和并联");
 });

 staticFig("sig-shift","两个信号的移位量相加","输入 x 向右移 1 个时间单位，冲激响应 h 向右移 2 个时间单位。图中各行都画输出 y，虚线标出原来的峰值时刻。两者同时移位时，输出的峰向右移到 3。",w=>{
  const left= w<470?90:133, right=w-19, X=t=>left+(t+1.5)*(right-left)/6;
  let body=line(X(0),7,X(0),182,D,1,true);
  ["原输出","只移 x","只移 h","两者都移"].forEach((name,d)=>{
   const y=37+45*d,c=[D,B,C,A][d];
   body+=label(0,y-10,name,K,"start",12)+line(left,y,right,y,G);
   body+=poly(dots(-1,1,60).map(t=>[X(t+d),y-23*(1+cos(PI*t))/2]),c,2.5);
   body+=dot(X(d),y-23,c,2.5);
   if(d)body+=arrow(X(0),y+6,X(d),y+6,c)+label(X(d)+6,y+9,"+"+d,c,"start");
  });
  for(let t=0;t<=4;t++)body+=label(X(t),202,t);
  return svg(w,207,body+label(w-4,202,"t",K),"输入 x 延迟 1，冲激响应 h 延迟 2，两者同时延迟时输出峰由 0 移到 3");
 });

 define("sig-repeat",5,"冲激间距与三角脉冲的叠加","上图是输入 $x(t)$，每支箭头代表一个单位冲激。下图中，同色虚线画出这支冲激产生的三角脉冲，绿线是叠加后的输出 $y(t)$。把 $T$ 从 4 减到 1，可以看到相邻脉冲从分离到重叠。",[
  opt("间距",["T = 4","T = 2","T = 1.5","T = 1"],0)
 ],(w,k)=>{
  const T=[4,2,1.5,1][k];
  const xlim=[-5.15,5.15],ticks=range(11,-5);
  const input=plot(w,95,xlim,[0,1.1],ticks,[0,1],"t","单位冲激列，冲激间距为 "+T);
  const p=plot(w,178,xlim,[-.09,1.2],ticks,[0,.5,1],"t","各个移位三角脉冲与总输出");
  const centers=range(11,-5).map(j=>j*T).filter(x=>abs(x)<=5);
  const tri=x=>max(0,1-abs(x));
  const total=x=>centers.reduce((a,c)=>a+tri(x-c),0);
  p.curve(total,A,4,false,-5,5,600);
  centers.forEach(c=>{
   const color=(c/T)%2?B:C;
   input.add(arrow(input.X(c),input.Y(0),input.X(c),input.Y(1),color));
   p.curve(x=>tri(x-c),color,1.6,true,max(-5,c-1),min(5,c+1),120);
  });
  if(k===2){
   p.seg(.75,0,.75,.5,D,1,true);
   p.dot(.75,.25,K,2.7);p.dot(.75,.5,A,3.5);
  }
  return input.end()+legend(["总输出 y(t)",A],["k 为奇数",B,true],["k 为偶数",C,true])+p.end()+readout([
   "间距 T = 4 大于脉冲宽度 2，相邻副本之间留出 2 个时间单位的空隙。",
   "间距 T = 2 恰好等于脉冲宽度，相邻三角脉冲只在底边端点相接，不重叠。",
   "间距 T = 1.5 小于脉冲宽度 2。在 t = 0.75 处，两份三角脉冲的高度都是 0.25（下方圆点），相加得到 0.5（上方圆点）。",
   "间距 T = 1 时，前一个脉冲下降的斜边恰好与后一个上升的斜边互补，叠加后处处恒为 1。"
  ][k]);
 });

 // The same experiment drawn two ways, without interpolation between samples.
 staticFig("sig-sampling","连续波形和采样序列","每隔 0.1 秒量一次电压。两个橙点是同一次读数，在连续波形上对应 $t=0.3$ 秒，在序列中对应 $n=3$。竖线只标出样本的高度。",()=>{
  const v=n=>1.45+.95*sin(PI*(n-1)/3);
  function trace(dt){
   const p=plot(236,128,[-.35,6.35],[0,2.75],[0,1,2,3,4,5,6].map(k=>[k,dt?k:fmt(k/10)]),[0,1,2],dt?"n":"t/s",dt?"离散序列在 n = 3 处的样本值":"连续电压在 t = 0.3 秒处的读数");
   if(dt)p.stems(range(7),v,B);
   else{p.curve(v,A,2.4,false,0,6);p.seg(3,0,3,v(3),C,1.5,true)}
   p.dot(3,v(3),C,4);
   return p.end();
  }
  return figurePanels(["连续时间 · 电压随时间变化",trace(false),"$t=0.3$ 秒"],["离散时间 · 按编号读样本",trace(true),"$x[3]=x(0.3)$"]);
 });

 staticFig("sig-random","确定性信号与随机过程的两次记录","重复观测两次。给定参数的确定性信号在两次记录中重合。随机过程的两次记录是两个不同的实现，同一时刻的读数也可能不同。",()=>{
  function record(random){
   const x=94,f=t=>sin(t*.047),h=(t,k)=>[.4,.29,.27,.24,.21,.18,.16].reduce((v,a,i)=>v+a*sin((.044+.18*i+.002*i*i)*t+(k+1)*(i+1)*2.16),0);
   const y=(t,k)=>78-38*(random?h(t,k):f(t));
   let s=arrow(10,78,235,78)+arrow(16,133,16,10)+label(239,93,"t",K)+line(x,12,x,139,D,1,true);
   for(const k of [0,1]){
    const c=k?B:A;
    s+=poly(dots(16,225,370).map(t=>[t,y(t-16,k)]),c,k?1.8:2.5,k===1)+dot(x,y(x-16,k),c,k?2.4:4);
   }
   return svg(245,151,s,random?"同一噪声过程的两次记录取值不同":"给定振幅、频率和初相位的两条正弦曲线完全重合");
  }
  return legend(["第一次",A],["第二次",B,true])+figurePanels(["给定参数的正弦波",record(false)],["两次录到的底噪",record(true)]);
 });

 staticFig("sig-cycle","从正弦波读出振幅和周期","从平衡位置到波峰的距离是振幅 $A$，相邻波峰之间的时间间隔是基本周期 $T_0$。图中的正弦波在 $t=0$ 时从零向上变化，初相位为 0。",w=>{
  const t0=(w-64)/2.25,x=t=>31+t0*t,px=x(.25),qx=x(1.25),y=101,hi=45;
  let s=box(px,hi,t0,112,B,.05)+arrow(10,y,w-13,y)+arrow(31,170,31,15);
  s+=label(42,18,"x(t)",K,"start")+label(w-8,119,"t",K)+label(22,116,"0",D);
  for(const u of [px,qx])s+=line(u,23,u,y,D,1,true);
  s+=arrow((px+qx)/2,28,px+1,28,B)+arrow((px+qx)/2,28,qx-1,28,B)+label((px+qx)/2,19,"周期 T₀",B);
  s+=line(31,hi,px,hi,D,1,true)+line(31,157,x(.75),157,D,1,true);
  s+=label(22,49,"A",D,"end")+label(22,161,"−A",D,"end");
  s+=poly(dots(0,2.25,220).map(t=>[x(t),y-56*sin(TAU*t)]),A,2.6);
  for(const u of [px,qx])s+=dot(u,hi,B,3.5);
  const b=qx+min(.42*t0,58);
  return svg(w,180,s+arrow(b,y,b,hi,C)+label(b+6,76,"A","var(--gold)","start",14)+line(qx,hi,b+4,hi,D,1,true),"正弦波的振幅 A 与一个完整周期 T₀");
 });

 staticFig("sig-fold","每拍转过的圈数与余弦序列的振荡快慢","比较第一行和最后一行。每拍正转 $15/16$ 圈与反转 $1/16$ 圈到达同一点，而正反转过 $1/16$ 圈的横坐标相同。每拍转 $1/2$ 圈时，样本在 1 与 $-1$ 之间交替。",w=>{
  const dx=(w-97)/16;
  let s=label(30,14,"圈 / 拍",D);
  for(const [j,k] of [1,4,8,15].entries()){
   const y=44+j*47,c=[A,B,C,A][j],r=16/gcd(k,16);
   s+=label(31,y+4,fmt(k*r/16)+"/"+r,c,"middle",14)+line(63,y,w-24,y,"var(--axis)");
   for(let i=0;i<=16;i++){
    const v=cos(TAU*k*i/16),x=67+dx*i;
    s+=line(x,y,x,y-17*v,c,1.7)+dot(x,y-17*v,c,2.3);
    if(j===3&&i%4===0)s+=label(x,222,i,D);
   }
  }
  return svg(w,231,s+label(w-9,222,"n",K),"每拍转 1/16 圈与 15/16 圈的离散余弦样本完全相同，每拍转 1/2 圈时振荡最快");
 });

 // L02 pp. 25–26. A point with a white centre excludes an endpoint.
 staticFig("sig-components","同一个信号的原图、偶部和奇部","每组从上到下依次是原信号、偶部与奇部。选定一个时刻，把后两行相加，就能还原第一行。实心点是实际取值，空心圆是单侧极限。",()=>{
  function parts(dt){
   let s="";
   for(const [row,c] of [D,A,B].entries()){
    const x=137,y=54+row*92,sx=29;
    s+=label(6,y-25,["原信号","偶部","奇部"][row],c,"start",13);
    s+=arrow(24,y,246,y)+arrow(x,y+31,x,y-48)+label(249,y+15,dt?"n":"t");
    s+=label(x+(row===2?9:-9),y+16,"0",D,row===2?"start":"end");
    if(row)s+=label(x+(dt?2*sx:12),y-25,"½",D,dt?"middle":"start");
    if(row===0||dt&&row===1)s+=label(x-9,y-31,"1",D,"end");
    if(dt&&row===2)s+=label(x-2*sx,y+33,"−½",D);
    if(dt){
     for(let n=-3;n<=3;n++){
      const amp=[+(n>=0),n===0?1:.5,Math.sign(n)*.5][row],u=x+sx*n;
      s+=line(u,y,u,y-34*amp,c,2)+dot(u,y-34*amp,c,3);
      if(row===0&&n!==0)s+=label(u,y+16,fmt(n),D);
     }
    }else{
     for(let sign of [-1,1]){
      const m=[+(sign>0),.5,sign*.5][row];
      s+=poly(dots(0,3.45,90).map(t=>[x+sign*sx*t,y-34*m*exp(-t)]),c,2.2);
      if(row!==1)s+=dot(x,y-34*m,c,3,true);
     }
     s+=dot(x,y-[17,17,0][row],c,3.3);
    }
   }
   return svg(262,274,s,dt?"离散阶跃的偶部在原点取 1，其余位置取 1/2，奇部原点为 0":"单边衰减指数的偶部向两侧对称衰减，奇部左右异号");
  }
  return figurePanels(["离散阶跃 $u[n]$",parts(true),"第 0 拍，偶部为 1，奇部为 0。"],["单边指数 $e^{-t}u(t)$",parts(false),"在 $t=0$ 处，偶部为 1/2，奇部为 0。"]);
 });

 staticFig("sig-train","单个脉冲与周期脉冲列","图中画的是瞬时功率。原脉冲高 5，平方后高 25，持续 4 秒，所以每块阴影的面积都是 100。若每 8 秒重复一次，平均功率就是 $100/8=12.5$。",()=>{
  function pulses(rep){
   const p=plot(247,126,[-12,12],[0,32],[-8,0,8],[0,25],"t/s",rep?"周期脉冲每隔 8 秒贡献 100 单位能量":"单个宽 4 秒、功率为 25 的矩形功率脉冲");
   let points=[[-12,0]];
   for(const t of rep?[-8,0,8]:[0]){
    p.rect(t-2,t+2,0,25,A,.18);points.push([t-2,0],[t-2,25],[t+2,25],[t+2,0]);
   }
   p.path([...points,[12,0]],A,2);
   return p.end();
  }
  return figurePanels(["只出现一次",pulses(false),"总能量 $E=100$，平均功率 $P=0$。"],["每 8 秒重复一次",pulses(true),"总能量无穷，平均功率 $P=12.5$。"]);
 });

 staticFig("sig-map","时间反转后，特征点的次序也反转","把原图各点的时刻 $t_*$ 代入 $-2t+2=t_*$。例如，峰值 C 原来在 $t_*=2$，现在移到 $t=0$。负号使四个点的先后次序反转，系数的绝对值 2 使宽度减半。",()=>{
  const points=[[-2,0],[0,1],[2,2],[4,0]];
  function shape(mapped){
   const p=plot(251,155,[-2.5,4.5],[-.15,2.7],[-2,-1,0,1,2,3,4],[0,1,2],"t",mapped?"变换后四点从左到右依次为 D、C、B、A":"原信号四点从左到右依次为 A、B、C、D");
   const pts=points.map(([x,y])=>[mapped?1-x/2:x,y]);
   p.path([[-2.5,0],...(mapped?pts.slice().reverse():pts),[4.5,0]],K,2);
   pts.forEach(([x,y],i)=>{
    const c=[B,C,A,D][i];
    p.dot(x,y,c,3.4);
    p.text(x+[-.16,-.30,mapped?.32:0,-.34][i],y+.25,"ABCD"[i],c,"middle",13);
   });
   return p.end();
  }
  return figurePanels(["原信号 $x(t)$",shape(false),"A、B、C、D 的时刻是 −2、0、2、4。"],["变换后 $x(-2t+2)$",shape(true),"按时间顺序连接 D、C、B、A。"]);
 });

 staticFig("sig-step","连续阶跃和离散阶跃在原点的取值","连续阶跃的两个空心圆表示左右极限，橙色实心点表示按对称约定取的值。离散阶跃在第 0 拍已经取 1。",()=>{
  const grid=dt=>plot(235,123,[-3.45,3.45],[-.15,1.2],[-3,-2,-1,0,1,2,3],dt?[0,1]:[0,[.5,"½"],1],dt?"n":"t",dt?"离散阶跃在 n = 0 处直接取 1":"连续阶跃在 t = 0 处取 1/2");
  const p=grid(false),q=grid(true);
  p.seg(-3.45,0,0,0,A,2.5);p.seg(0,1,3.45,1,A,2.5);
  for(const y of [0,1])p.dot(0,y,A,3.4,true);
  p.dot(0,.5,C,3.8);
  q.stems(range(7,-3),n=>+(n>=0),n=>n===0?C:B,3.4);
  return figurePanels(["连续阶跃 $u(t)$",p.end(),"约定 $u(0)=1/2$"],["离散阶跃 $u[n]$",q.end(),"$u[0]=1$"]);
 });

 staticFig("sig-step-difference","离散阶跃相减得到单位冲激","沿同一列从上往下读，将第一行的样本减去第二行的样本。阴影标出的第 0 拍是两行唯一不同的地方。",w=>{
  const step=(w-116)/6,X=n=>94+(n+3)*step;
  let s=box(X(0)-min(step*.4,22),2,min(step*.8,44),167,C,.09,6);
  [["u[n]",n=>n>=0,A],["u[n−1]",n=>n>=1,B],["δ[n]",n=>n===0,C]].forEach(([name,active,col],i)=>{
   const y=39+53*i;
   s+=label(7,y-10,name,col,"start",14)+label(68,y+4,"0",D,"end")+label(68,y-22,"1",D,"end");
   s+=line(75,y,w-7,y,"var(--axis)")+line(75,y-26,w-7,y-26,G,1,true);
   for(let n=-3;n<=3;n++){
    const x=X(n),top=active(n)?y-26:y;
    if(top!==y)s+=line(x,y,x,top,col,2);
    s+=dot(x,top,col,3.3);
    if(i===2)s+=label(x,y+20,fmt(n),n===0?C:D);
   }
  });
  return svg(w,173,s+label(w-3,165,"n",K,"end"),"第 0 拍上，单位阶跃的值为 1，延迟一拍的阶跃值为 0，差为 1。其余各拍的差均为 0。");
 });

 staticFig("sig-impulses","连续冲激列与离散冲激列","连续冲激列每隔 $T$ 秒出现一根箭头，箭头旁的 1 表示权重。离散冲激列在每个整数下标处都有定义，这里只有 3 的整数倍处的样本为 1。",()=>{
  const p=plot(244,111,[-7,7],[-.08,1.28],[[-6,"−2T"],[-3,"−T"],0,[3,"T"],[6,"2T"]],[0],"t","连续时间内每隔 T 秒出现一个权重为 1 的单位冲激");
  const q=plot(244,111,[-7,7],[-.08,1.28],[-6,-3,0,3,6],[0,1],"n","离散序列中每隔 3 拍出现一个值为 1 的样本");
  for(let i=-6;i<=6;i+=3){
   p.add(arrow(p.X(i),p.Y(0),p.X(i),p.Y(1),A));
   p.text(i,1.09,"1",A);
  }
  q.stems(range(15,-7),n=>+(n%3===0),B,2.5);
  return figurePanels(["连续 · 间隔 $T$ 秒",p.end(),"每个冲激的面积为 1。"],["离散 · 间隔 3 拍",q.end(),"只有 3 的整数倍处取 1。"]);
 });

 staticFig("sig-order","检验时不变性的两条路径","把同一个延迟环节分别放在系统之前和之后。如果对任意输入 $x(t)$ 和任意延迟 $d$，两条路径的输出都相等，系统就具有时不变性。",w=>{
  const s=w-102,m=s*.41,n=s*.45,start=42,mid=42+s-m;
  function route(y,first){
   const c=first?B:A,sys="系统 T",delay="延迟 d 秒";
   return label(4,y+4,"x(t)",K,"start",13)+arrow(29,y,start-2,y)+
    block(start,y,n,first?delay:sys,c)+arrow(start+n,y,mid-2,y)+block(mid,y,m,first?sys:delay,first?A:B)+
    arrow(mid+m,y,w-35,y)+label(w-30,y+4,first?"y₁(t)":"y₂(t)",K,"start",13);
  }
  return svg(w,108,route(27,true)+route(80,false),"一路先延迟输入再通过系统，另一路先通过系统再延迟输出");
 });

 staticFig("sig-inverse","可逆与不可逆的输入输出关系","用 2 和 $-2$ 作为输入。乘以 2 后得到不同的输出，再除以 2 就能还原输入；平方后两者都得到 4，仅凭输出分不清输入的正负。",()=>{
  const x=()=>label(18,32,"2",A,"middle",15)+label(18,93,"−2",B,"middle",15);
  let ok=x(),loss=x();
  for(const [y,c,sg] of [[27,A,""],[88,B,"−"]]){
   ok+=arrow(34,y,90,y,c)+label(62,y-9,"× 2",c)+label(110,y+5,sg+"4",K,"middle",15)+arrow(127,y,188,y,c)+label(157,y-9,"÷ 2",c)+label(206,y+5,sg+"2",c,"middle",15);
   loss+=arrow(34,y,132,58,c)+label(79,y+(sg?10:-4),"平方",c);
  }
  loss+=dot(157,58,C,19,true)+label(157,63,"4",K,"middle",15);
  return figurePanels(["倍乘 · 两条路径分开",svg(226,115,ok,"输入 2 和 −2 乘 2 后分别变为 4 和 −4，再除 2 可恢复原值")],["平方 · 两条路径合并",svg(226,115,loss,"输入 2 和 −2 平方后均合并为 4，无法唯一还原")]);
 });

 staticFig("sig-strips","窄矩形的面积与加权冲激响应","输入波形上橙色小条的面积约为 $x(\\tau)\\Delta$。用这个数作为时刻 $\\tau$ 的冲激权重，它对输出的贡献就是 $x(\\tau)\\Delta\\,h(t-\\tau)$。图中的系统是因果的，所以响应从 $\\tau$ 开始。",()=>{
  const f=u=>.45+.58*sin(.82*u)**2,dx=22,slot=3;
  let left="",right="";
  for(let i=0;i<8;i++){
   const x=25+i*dx,y=f((i+.5)*.5)*81,c=i===slot?C:B;
   left+=box(x+1,111-y,dx-2,y,c,i===slot?.6:.17)+line(x+1,111-y,x+dx-1,111-y,c,1.6);
  }
  const t=25+(slot+.5)*dx;
  left+=poly(dots(0,4,120).map(u=>[25+2*dx*u,111-81*f(u)]),B,1.9)+line(t,111,t,111-f(1.75)*81,C,1.3,true);
  left+=line(t-11,22,t+11,22,D)+label(t,15,"Δ",K)+label(47,17,"x(t)",B);
  right+=line(t,111,t,39,C,2.5)+poly(dots(0,1,100).map(x=>[t+110*x,111-72*exp(-3.5*x)]),C,2.5)+label(139,26,"x(τ) Δ h(t − τ)","var(--gold)","middle",13);
  const axis=arrow(12,111,218,111)+arrow(25,119,25,8)+label(t,129,"τ",K)+label(221,128,"t");
  return figurePanels(["输入的一个小段",svg(231,137,axis+left,"窄矩形面积约为输入值乘以小段宽度"),"小段面积约为 $x(τ)Δ$"],["该小段产生的响应",svg(231,137,axis+right,"一份延迟且缩放的单边指数响应"),"取 $h(t)=e^{-t}u(t)$"]);
 });

 staticFig("sig-flip","指数冲激响应的翻转、平移与重叠区间","先把 $h(\\tau)$ 关于纵轴翻转，再向右移 2，得到 $h(2-\\tau)$。它和输入矩形在 $[0,2]$ 上重叠。矩形在这段区间内高为 1，所以阴影面积就等于卷积输出 $y(2)$。",()=>{
  const p=plot(238,136,[-3.6,3.6],[-.08,1.27],[-3,0,3],[0,1],"τ","原衰减指数 h(τ) 与绕纵轴翻转后的 h(−τ)");
  const q=plot(238,136,[-1.4,4],[-.08,1.27],[-1,0,1,2,3],[0,1],"τ","翻转后的指数右移到 t = 2，与矩形在 0 到 2 之间重叠");
  p.curve(v=>exp(-v),B,2.5,false,0,3.6);p.curve(v=>exp(v),C,2.5,true,-3.6,0);p.seg(0,0,0,1,D,1.25,true);
  p.text(-2,1.08,"h(−τ)","var(--gold)");p.text(2,1.08,"h(τ)",B);
  q.path([[0,0],...dots(0,2,90).map(v=>[v,exp(v-2)]),[2,0]],"none",0,false,"var(--pale)");
  q.path([[-1.4,0],[0,0],[0,1],[3,1],[3,0],[4,0]],A,2);
  q.curve(v=>exp(v-2),C,2.4,false,-1.4,2);q.seg(2,1,2,0,C,1.5,true);
  q.text(1.5,1.09,"x(τ)",A);
  return figurePanels(["绕纵轴翻转",p.end(),"$h(τ)$ 变为 $h(-τ)$"],["右移 2 个时间单位",q.end(),"$y(2)=1-e^{-2}$"]);
 });

 staticFig("sig-causal","用冲激响应判断系统的因果性","第 0 拍才送入单位冲激。看浅橙色的负时间区域，若 $n=-1$ 时已出现非零响应，说明系统在输入到达前就已响应，因而非因果。",()=>{
  function trace(k){
   const p=plot(238,117,[-3.25,3.25],[-.12,1.14],[-3,-2,-1,0,1,2,3],[0,[.5,"½"],1],"n",k?"n = −1 拍已出现非零响应，系统非因果":"负时间响应全部为零，系统因果");
   p.rect(-3.25,0,0,1.14,C,.07);
   p.stems(range(7,-3),n=>n< -k?0:2**(-n-k),n=>n===-1&&k?C:A,3);
   return p.end();
  }
  return figurePanels(["因果系统",trace(0),"第 0 拍才开始响应。"],["非因果系统",trace(1),"第 −1 拍已经响应。"]);
 });

 staticFig("sig-conjugates","复平面上的共轭对称与共轭反对称","比较 $t=\\pi/3$ 和 $t=-\\pi/3$ 对应的两个点。共轭对称时两点关于实轴对称，实部相等。共轭反对称时两点关于虚轴对称，虚部相等。",()=>{
  function plane(ca){
   const x=119,y=83,r=68,dx=r*(ca?sqrt(3):1)/2,dy=r*(ca?1:sqrt(3))/2;
   const u=x+(ca?-dx:dx),v=y+(ca?-dy:dy);
   let s=arrow(8,y,236,y)+arrow(x,156,x,6);
   s+=label(x-6,16,"虚部",D,"end")+label(233,y+17,"实部",D,"end")+label(x-6,y+15,"0",D,"end");
   s+=line(x,y,x+dx,y-dy,A,1.6)+line(x,y,u,v,B,1.6);
   s+=line(x+dx,y-dy,u,v,K,1.2,true)+dot(x+dx,y-dy,A,3.6)+dot(u,v,B,3.6);
   s+=label(x+dx+7,y-dy+4,"x(π/3)",A,"start");
   s+=label(u+(ca?-7:7),v+4,"x(−π/3)",B,ca?"end":"start");
   return svg(242,162,s,ca?"两个点关于虚轴对称，实部变号":"两个点关于实轴对称，虚部变号");
  }
  return figurePanels(
   ["共轭对称 · $\\cos t+j\\sin t$",plane(false),"关于实轴对称。实部相等，虚部互为相反数。"],
   ["共轭反对称 · $\\sin t+j\\cos t$",plane(true),"关于虚轴对称。实部互为相反数，虚部相等。"]
  );
 });

 staticFig("sig-real-exp","增长率决定实指数的变化方向","三条曲线 $x(t)=e^{\\sigma t}$ 都经过 $(0,1)$。从这里向右看，$\\sigma>0$ 时信号增长，$\\sigma=0$ 时保持不变，$\\sigma<0$ 时衰减。",w=>{
  const p=plot(w,186,[-1.25,1.25],[-.08,3.7],[-1,0,1],[0,1,2,3],"t","指数函数的增长、恒定与衰减");
  p.curve(t=>exp(t),A);p.curve(()=>1,D,1.8,true);p.curve(t=>exp(-t),B);
  p.dot(0,1,K,3.4);
  return legend(["σ = 1，增长",A],["σ = 0，恒为 1",D,true],["σ = −1，衰减",B])+p.end();
 });
})();
