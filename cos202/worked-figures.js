"use strict";
(()=>{
 function arrow(x,y,u,v,color=K,size=6,weight=1.8){
  const a=atan2(v-y,u-x),dx=size*cos(a),dy=size*sin(a);
  return line(x,y,u,v,color,weight)+poly([[u-dx-.48*dy,v-dy+.48*dx],[u,v],[u-dx+.48*dy,v-dy-.48*dx]],color,1.15,false,color)
 }
 function block(x,y,width,name,c=A){
  return box(x-width/2,y-14,width,28,c,.1,5)+label(x,y+4.4,name,c,"middle",13)
 }
// Each of these figures is available in the relevant lesson and its worked problem.
define("task-train",6,"矩形脉冲列的占空比与谐波","宽度与周期固定为 1 s 与 4 s。移动脉冲中心，观察低通后的信号随之平移。",[
 rg("中心位置",-1,1.5,.05,.5," s",true),opt("保留的谐波",["直流","直流与基波","前五次","前十次"],1)
],(w,m,k)=>{
 const p=plot(w,212,[-6,6],[-.6,2.6],[-6,-4,-2,0,2,4,6],[0,.5,1,2],"s","周期脉冲与有限谐波的叠加");
 const N=[0,1,5,10][k];
 let cur=-6;
 for(const i of [-1,0,1]){
  const lo=m+4*i-.5,hi=lo+1;p.path([[cur,0],[lo,0],[lo,2],[hi,2],[hi,0]],B,1.7);cur=hi
 }
 p.seg(cur,0,6,0,B,1.7);
 p.curve(x=>.5+range(N,1).reduce((a,n)=>a+sinc(n*PI/4)*cos(n*PI*(x-m)/2),0),A,2.25,false,-6,6,540);
 return legend(["原信号",B],["保留谐波的叠加",A])+p.end()+readout("直流分量为 0.5，基波的系数模为 "+fmt(sqrt(2)/PI,4)+"，相位为 "+fmt(-m/2,3)+"π。")
});
define("task-response",11,"二阶系统的初值与冲激跳变","令输入为冲激加单位阶跃，改变冲激面积。初始位置为 1，冲激到来之前导数为 −1。",[
 rg("冲激面积",-2,4,.25,2)
],(w,q)=>{
 const p=plot(w,217,[0,6],[-.75,1.95],range(7),[-.5,0,.5,1,1.5],"s","零输入和零状态叠加成完整的二阶系统响应");
 const zi=t=>exp(-t),zs=t=>.5+(q-1)*exp(-t)+(.5-q)*exp(-2*t);
 p.curve(zi,B,1.8,true);p.curve(zs,C,1.7,true);p.curve(t=>zi(t)+zs(t),A,2.7);
 p.seg(0,1,.22,1+.22*(q-1),K,1.6);p.dot(0,1,A,3.6);
 return legend(["零输入",B,true],["零状态",C,true],["总响应",A])+p.end()+readout("y(0⁺) = 1，y′(0⁺) = "+fmt(q-1)+"。总响应最终回到 0.5。")
});
define("task-annulus",16,"同一对极点的三种收敛域","选择一个区域，先判断单位圆是否完整包含在阴影内，再比较左右两侧的样本。",[
 opt("ROC",["内圆盘","圆环","外部区域"],1)
],(w,i)=>{
 const region=[[0,.5],[.5,2],[2,2.6]][i];
 const one=(a,n,right)=>right?(n>=0?a**n:0):(n<0?-(a**n):0);
 const h=n=>-one(.5,n,i!==0)/3+4*one(2,n,i===2)/3;
 const p=plot(w,163,[-4.5,4.5],i===2?[-2,24]:i===0?[-1,6]:[-.8,.2],[-4,-2,0,2,4],i===2?[0,8,16,24]:i===0?[0,2,4,6]:[-.6,-.3,0],"n","不同 ROC 对应的冲激响应");
 p.stems(range(9,-4),h,A);
 return plane(w,true,[.5,2],[0,0],region,0,"roc",2.6)+p.end()+readout(["全部向左，负下标一侧增长。","两侧都衰减，单位圆在收敛域内。","全部向右，正下标一侧增长。"][i])
});
staticFig("task-direct","共用延迟器的信号流","两个延迟器保存内部序列 w 的前两拍。蓝色通路通向输出，橙色通路回到输入求和点。",()=>{
 const sum=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="12" fill="var(--paper)" stroke="'+K+'" stroke-width="1.6"/>'+label(x,y+5,"+",K,"middle",16);
 let s=sum(105,35)+sum(323,35)+label(10,39,"x[n]",K,"start")+arrow(41,35,92,35)+arrow(117,35,310,35,B)+arrow(335,35,392,35)+label(398,39,"y[n]",K,"start");
 s+=dot(213,35,K,2.3)+label(213,19,"w[n]",K)+line(213,35,213,71,K,1.6);
 for(const [idx,y] of [85,174].entries()){
  const x=idx?46:105;
  s+=block(213,y,55,"z⁻¹",A)+arrow(213,y+14,213,y+43)+dot(213,y+43,K,2.2)+label(226,y+63,idx?"w[n−2]":"w[n−1]",D,"start");
  s+=line(213,y+43,171,y+43,C,1.7)+block(145,y+43,52,idx?"−⅛":"¾",C)+line(119,y+43,x,y+43,C,1.7);
  if(idx)s+=line(x,y+43,x,68,C,1.7)+arrow(x,68,95,43,C);
  else s+=arrow(x,y+43,x,47,C);
 }
 s+=line(213,128,213,160,K,1.7)+line(213,128,247,128,B,1.7)+block(274,128,54,"−1",B)+line(301,128,323,128,B,1.7)+arrow(323,128,323,47,B);
 return svg(443,253,s,"二阶直接 II 型，两拍反馈和一拍前馈").replace("<svg ",'<svg style="max-width:558px" ')
});
define("task-alias",20,"原波、采样点与基带重建","原信号包含 120 Hz 余弦和两倍幅度的 600 Hz 正弦。调整采样率，检查两条曲线是否在每一个样本处相交。",[
 rg("采样率",640,1600,20,800," Hz"),opt("显示",["全部分量","只看 600 Hz"],1)
],(w,fs,k)=>{
 // At the Nyquist boundary a zero-phase sine has identically zero samples.
 const f=mod(600+fs/2,fs)-fs/2;
 const g=(ms,h)=>(k?0:cos(TAU*.12*ms))+2*sin(TAU*h*ms*.001);
 const p=plot(w,217,[0,10],[-3.3,3.3],[0,2,4,6,8,10],[-3,-2,-1,0,1,2,3],"ms","相同离散样本下的输入波形和重建波形");
 p.curve(t=>g(t,600),B,1.8,true);p.curve(t=>g(t,fs===1200?0:f),A,2.25);
 for(let n=0;n<=Math.floor(fs/100);n++){const t=n*1000/fs;p.dot(t,g(t,600),C,3.4)}
 return legend(["采样前",B,true],["低通重建",A],["采样点",C])+p.end()+readout(fs===1200?"恰好每半周期采一次，600 Hz 正弦的样本全为零。":"600 Hz 对应的主值频率为 <b>"+fmt(f)+" Hz</b>。"+(f<0?"写成正频率正弦时需要改符号。":"原正弦没有折回。"))
});
define("task-window",5,"有限脉冲通过指数系统","滑动 t，观察有效区间如何从空集扩大到整个矩形，再看指数核的高度怎样变化。",[
 rg("时移 t",-1,5,.05,1," s",true)
],(w,t)=>{
 const p=plot(w,169,[-1,5],[-.15,1.28],range(7,-1),[0,.5,1],"τ","卷积重叠区域和翻转平移后的指数函数");
 const h=x=>exp(-2*(t-x)),u=max(0,min(t,2));
 if(u>0){
  const shape=[[0,0],...dots(0,u,80).map(x=>[x,h(x)]),[u,0]];
  p.add('<g opacity=".21">'+poly(shape.map(([x,y])=>p.F(x,y)),A,1,false,A)+'</g>');
 }
 p.path([[-1,0],[0,0],[0,1],[2,1],[2,0],[5,0]],B,1.8);
 p.curve(h,C,2,false,-1,t);p.seg(t,0,t,1,C,1.6);
 const y=s=>s<=0?0:(1-exp(-2*min(2,s)))*exp(-2*max(0,s-2))/2;
 const q=plot(w,141,[-1,5],[-.05,.58],range(7,-1),[0,.25,.5],"t","输出随平移量的变化");q.curve(y,A);q.dot(t,y(t),C,4);
 return legend(["矩形",B],["h(t−τ)",C],["积分与输出",A])+p.end()+q.end()+readout((u?"积分区间为 [0, "+fmt(u)+"]":"暂时没有正长度的交集")+"，y(t) ≈ "+fmt(y(t),4)+"。")
});
define("task-mod",8,"频谱搬移与线性相位","指数包络乘余弦后整体延时。实部会随延时改变，幅度谱却始终不变。",[
 rg("调制角频率",0,5,.25,3," rad/s"),rg("延时",0,2,.1,1," s")
],(w,m,d)=>{
 const f=x=>2/(4+(x-m)**2)+2/(4+(x+m)**2),p=plot(w,196,[-10,10],[-1.1,1.1],[-10,-5,0,5,10],[-1,-.5,0,.5,1],"ω","调制频谱的两个副本与相移后的实部");
 p.curve(x=>2/(4+(x-m)**2),C,1.3,true);p.curve(x=>2/(4+(x+m)**2),C,1.3,true);p.curve(f,A);p.curve(x=>f(x)*cos(d*x),B,1.9);
 return legend(["两份半幅谱",C,true],["幅度谱",A],["实部",B])+p.end()+readout("零频值为 "+fmt(f(0),4)+"，只随调制频率改变。")
});
staticFig("task-loop","带动态反馈的求和点","求和点从前向输入扣除反馈支路传回的信号。框内标明对应的传递函数。",()=>{
 let s=label(10,39,"X",K,"start")+arrow(28,35,68,35)+label(81,40,"Σ",K,"middle",16);
 s+='<circle cx="81" cy="35" r="13" fill="none" stroke="'+K+'" stroke-width="1.5"/>'+label(60,25,"+",A)+label(99,61,"−",C);
 s+=arrow(94,35,157,35)+label(123,24,"E",D)+block(208,35,102,"4 / (s+2)",A)+arrow(259,35,391,35,A)+label(403,40,"Y",K);
 s+=dot(332,35,K,2.4)+line(332,35,332,108,B,1.8)+arrow(332,108,259,108,B)+block(208,108,102,"1 / (s+1)",B)+line(157,108,81,108,B,1.8)+arrow(81,108,81,48,B);
 return svg(422,144,s,"前向和反馈支路分别含有一个一阶系统").replace("<svg ",'<svg style="max-width:560px" ')
});
define("task-four",22,"同一段 DTFT 的不同抽样密度","原始的两个非零样本固定为 1 和 −1，分别在第 0、2 拍。增加 DFT 长度只在末尾补零。",[
 opt("变换长度",["4 点","8 点","16 点","32 点"])
],(w,k)=>{
 const N=4*2**k,g=u=>2*abs(sin(u)),p=plot(w,191,[0,TAU],[-.1,2.35],[0,[PI/2,"π/2"],[PI,"π"],[1.5*PI,"3π/2"],[TAU,"2π"]],[0,1,2],"Ω","两点脉冲差的 DTFT 幅度与 DFT 取样值");
 p.curve(g,A,1.9);p.stems(range(N).map(i=>TAU*i/N),g,B,N>16?2:3.5);
 return legend(["DTFT 幅度",A],["DFT 幅度",B])+p.end()+readout("取样间隔为 "+fmt(2/N,4)+"π。周期延拓后，第 1 个谐波的系数模为 "+fmt(g(TAU/N)/N,4)+"。")
});
define("task-filter",19,"RC 的两条幅值约束","电阻固定为 1 kΩ。改变电容，比较 400 Hz 与 4 kHz 处的幅度能否同时满足要求。",[
 rg("电容",.08,.5,.01,.22," μF")
],(w,c)=>{
 const fc=1000/(TAU*c),g=f=>1/sqrt(1+(f/fc)**2),p=plot(w,187,[2,4],[-.05,1.1],[[2,"100"],[Math.log10(400),"400"],[3,"1k"],[Math.log10(4000),"4k"],[4,"10k"]],[0,.2,.5,.8,1],"Hz","RC 幅频曲线，横轴采用对数刻度");
 p.curve(x=>g(10**x));
 for(const [f,y,s] of [[400,.8,B],[4000,.2,C]]){
  const x=Math.log10(f);p.seg(x,0,x,1,s,1,true);p.seg(2,y,x,y,s,1.4,true);p.dot(x,g(f),s,4)
 }
 return legend(["400 Hz ≥ 0.8",B],["4 kHz ≤ 0.2",C])+p.end()+readout("截止频率 "+fmt(fc,1)+" Hz。两处幅度为 "+fmt(g(400),3)+" 和 "+fmt(g(4000),3)+"。<b>"+(g(400)>=.8&&g(4000)<=.2?"两条都满足":g(400)<.8?"通带衰减过大":"阻带衰减不足")+"</b>")
});
define("task-interp",21,"两个非零样本的三种插值","把光标放到相邻样本之间，比较单位高度保持、线性连接和理想带限插值。",[
 rg("时间 t/Tₛ",-1,2,.05,.25,"",true)
],(w,t)=>{
 const p=plot(w,207,[-2,3],[-1.42,1.42],range(6,-2),[-1,0,1],"t/Tₛ","两个非零样本的理想插值、零阶保持和线性插值");
 const z=x=>x<0||x>=2?0:x<1?1:-1,h=x=>max(0,1-abs(x))-max(0,1-abs(x-1)),g=x=>sinc(PI*x)-sinc(PI*(x-1));
 p.path([[-2,0],[0,0],[0,1],[1,1],[1,-1],[2,-1],[2,0],[3,0]],C,1.6);
 p.curve(h,B,1.95,true);p.curve(g,A);p.seg(t,-1.35,t,1.35,D,1,true);
 for(const [f,c] of [[z,C],[h,B],[g,A]])p.dot(t,f(t),c,3.5);
 return legend(["理想",A],["线性",B,true],["保持",C])+p.end()+readout("理想 "+fmt(g(t),4)+"　线性 "+fmt(h(t),4)+"　保持 "+fmt(z(t),4))
});
})();


define("task-overlap",8,"错位矩形之差的能量","两个矩形的高度都为 1，宽度都为 2。拖动第二个矩形。实线显示相减结果，阴影标出互相抵消的范围。",[
 rg("右移量",0,3,.05,1," s",true)
],(w,d)=>{
 const p=plot(w,203,[-1.5,4.5],[-1.3,1.55],range(6,-1),[-1,0,1],"s","两个错位矩形相减，重叠处抵消");
 if(d<2)p.rect(d-1,1,-1.2,1.4,B,.12);
 const r=(t)=>[[t-1,0],[t-1,1],[t+1,1],[t+1,0]];
 p.path(r(0),B,1.6,true);p.path(r(d),C,1.6,true);
 const a=min(1,d-1),b=max(1,d-1);
 if(d>0)p.path([[-1.5,0],[-1,0],[-1,1],[a,1],[a,0],[b,0],[b,-1],[d+1,-1],[d+1,0],[4.5,0]],A,2.55);
 else p.seg(-1.5,0,4.5,0,A,2.5);
 return legend(["相减结果",A],["原矩形",B,true],["平移副本",C,true])+p.end()+readout("重叠长度 "+fmt(max(0,2-d),2)+"，剩余能量 <b>"+fmt(2*min(2,d),2)+"</b>。"+(d<2?"将右移量加倍试试。":"此后两者不再重叠，能量保持为 4。"))
});
define("task-average",15,"移动平均能消去哪条谱线","移动数字频率，或改变参与平均的样本个数。各根箭头代表一个延迟抽头对频率响应的贡献，依次首尾相接。",[
 rg("平均点数",2,8,1,4),opt("取样位置",["手动","首个零点"]),{...rg("角频率 Ω / π",0,1,.01,.5,"",true),visible:values=>!values[1]}
],(w,m,k,u)=>{
 const f=k?2/m:u;
 const gain=x=>abs(x)<1e-8?1:abs(sin(m*x/2)/(m*sin(x/2)));
 const p=plot(w,163,[0,PI],[-.08,1.13],[0,[PI/4,"π/4"],[PI/2,"π/2"],[3*PI/4,"3π/4"],[PI,"π"]],[0,.5,1],"Ω","移动平均滤波器的幅频曲线和当前增益");
 p.curve(gain,A);p.seg(f*PI,0,f*PI,1,C,1.5,true);p.dot(f*PI,gain(f*PI),C,4);
 const x0=w/2-31,y0=77,S=67;
 let s=line(x0-78,y0,x0+91,y0,G)+line(x0,4,x0,150,G)+label(x0+93,y0+4,"Re",D,"start")+label(x0-8,14,"Im",D,"end");
 let x=x0,y=y0;
 for(const i of range(m)){
  const a=i*f*PI,c=cos(a),d=sin(a),u=x+S*c/m,v=y+S*d/m;
  s+=line(x,y,u,v,B,1.75)+poly([[u-4*c-2*d,v-4*d+2*c],[u,v],[u-4*c+2*d,v-4*d-2*c]],B,1.4);
  x=u;y=v
 }
 s+=line(x0,y0,x,y,C,2.3,true)+dot(x,y,C,2.8);
 const g=gain(f*PI);
 return p.end()+legend(["延迟项",B],["合成响应",C,true])+svg(w,152,s,"复平面的延迟项首尾相接，端点表示合成响应")+readout("首个零点在 Ω/π = 2/"+m+"。当前幅值 <b>"+fmt(g,4)+"</b>，"+(g<1e-7?"各项刚好相消，此处相位无定义。":"相位约为 "+fmt(atan2(y0-y,x-x0)/PI,3)+"π。"))
});
define("task-idtft",15,"频带宽度与反演后的样本","矩形频带的截止角频率为 W。比较频带内权重恒为 1 和乘上 $1+2\\cos\\Omega$ 的两组反演结果。",[
 rg("截止频率 W / π",.05,1,.05,.5)
],(w,u)=>{
 const W=PI*u,d=n=>n===0?u:sin(W*n)/(PI*n),x=n=>d(n)+d(n-1)+d(n+1);
 const ps=plot(w,164,[-PI,PI],[-1.25,3.3],piTicks,[-1,0,1,2,3],"Ω","截取一个周期内的余弦加直流频谱");
 ps.path([[-PI,0],[-W,0],[-W,1],[W,1],[W,0],[PI,0]],B,1.7,true);
 ps.curve(t=>1+2*cos(t),A,2.2,false,-W,W);
 for(const s of [-1,1])ps.path([[s*W,1+2*cos(W)],[s*W,0],[s*PI,0]],A,2.2);
 const p=plot(w,176,[-8.6,8.6],[-.5,1.55],[-8,-4,0,4,8],[-.5,0,.5,1,1.5],"n","矩形与加权频带两种反演样本");
 p.stems(range(17,-8),d,B,2.15,-2.1);p.stems(range(17,-8),x,A,2.35,2.1);
 return legend(["矩形频带",B,true],["加权频带",A])+ps.end()+p.end()+readout("加权后 x[0] = "+fmt(x(0),4)+"，x[1] = "+fmt(x(1),4)+"。频域计算的总能量为 <b>"+fmt((3*W+4*sin(W)+sin(2*W))/PI,4)+"</b>。")
});
define("task-inverse",17,"同一零点下的两种逆系统","原系统将前一拍乘以 a 后从当前输入中减去。选择逆系统的收敛域，再将 a 从单位圆内移到外面。幅度轴用二进对数显示，空缺的半轴上样本为零。",[
 rg("零点 a",.5,2,.05,2),opt("收敛域",["外侧 · 因果","内侧 · 反因果"],1)
],(w,a,left)=>{
 const p=plot(w,201,[-7.5,7.5],[-8,8],[-7,-4,0,4,7],[[-7,"1/128"],[-3,"1/8"],[0,"1"],[3,"8"],[7,"128"]],"n","逆系统冲激响应的非零样本幅值，采用对数刻度");
 const ns=left?range(7,-7):range(8);
 const floor=-8;
 for(const n of ns){
  const y=n*Math.log2(a);
  p.seg(n,floor,n,y,left?C:B,1.4);p.dot(n,y,left?C:B,3)
 }
 const stable=left?a>1:a<1;
 return legend([left?"负样本的绝对值":"正样本的绝对值",left?C:B])+p.end()+readout("g["+(left?"−1":"0")+"] = "+fmt(left?-1/a:1,4)+"。"+(stable?"<b>稳定</b>，绝对和为 "+fmt(1/abs(1-a),4)+"。":a===1?"极点落在单位圆上，两种逆系统均不稳定。":"<b>不稳定</b>，远离原点后幅度持续增大。"))
});
