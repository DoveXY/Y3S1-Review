"use strict";
// Diagrams use the same --curve / --blue / --orange palette as the site.
// A viewBox with a maximum width lets the reader magnify small schematics on mobile.
const chipDraw=(()=>{
 const paper="var(--paper)", axis="var(--axis)", soft="var(--soft)";
 const pic=(w,h,s,desc)=>svg(w,h,s,desc).replace('class="plot"',`class="plot" style="max-width:${w}px"`);
 const text=(x,y,t,c=K,size=14,anchor="middle")=>label(x,y,t,c,anchor,size);
 const tile=(x,y,w,h,t,c=A,fill=.11,size=14,r=6)=>box(x,y,w,h,c,fill,r)+text(x+w/2,y+h/2+size*.34,t,c,size);
 const card=(x,y,w,h,c=G,r=5,fill=paper)=>`<rect x="${sn(x)}" y="${sn(y)}" width="${sn(w)}" height="${sn(h)}" stroke="${c}" fill="${fill}" rx="${r}" stroke-width="1.4"/>`;
 const arrow=(x,y,u,v,c=A,width=2,head=6)=>{
  const a=atan2(v-y,u-x);
  return line(x,y,u,v,c,width)+poly([[u-head*cos(a-.49),v-head*sin(a-.49)],[u,v],[u-head*cos(a+.49),v-head*sin(a+.49)]],c,width)
 };
 const bar=(x,y,w,t,f,c=A)=>text(x-7,y+13,t,D,13,"end")+box(x,y,w,17,G,.75,3)+box(x,y,w*max(0,min(f,1)),17,c,.85,3);
 const join=(xs,fn)=>xs.map(fn).join("");
 const row=(n,fn)=>join(range(n),fn);
 const superscript=x=>String(x).split("").map(c=>c==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
 const sci=(x,d=2)=>{
  if(!x)return "0";
  const n=Math.floor(Math.log10(abs(x))+1e-12);
  return `${fmt(x/10**n,d)} × 10${superscript(n)}`
 };
 const lg=(x)=>"10"+superscript(x);
 const sign=(x,d=2)=>(x>0?"+":"")+fmt(x,d);
 const xy=(x,y,s)=>`<g transform="translate(${sn(x)} ${sn(y)})">${s}</g>`;
 const lim=(x,a,b)=>min(b,max(a,x));
 const state=(s,v=0)=>opt(s,["0","1"],v);
 const steps=(s,labels,v=0)=>rg(s,0,labels.length-1,1,v,i=>labels[i],true);
 const path=(x,y,points,c=A,width=2)=>xy(x,y,poly(points,c,width));
 const ring=(x,y,r,c=A,fill=paper)=>`<circle cx="${sn(x)}" cy="${sn(y)}" r="${sn(r)}" stroke="${c}" fill="${fill}" stroke-width="1.6"/>`;
 const axes=(w,h,xlim,ylim,xt,yt,xlab,ylab,desc)=>{
  const W=lim(w,352,680);
  const p=plot(W,h,xlim,ylim,xt,yt,xlab,desc);
  const out=p.end;
  return {...p,end:()=>out().replace('class="plot"',`class="plot" style="max-width:${W}px"`).replace(`0 0 ${W} ${h}"`,`0 -16 ${W} ${h+18}"`).replace("</svg>",label(p.X(xlim[0]),-1,ylab,K,"start",13)+"</svg>")};
 };
 const cursor=(p,x,y,y0=0,c=C)=>{p.seg(x,y0,x,y,c,1.5,true);p.dot(x,y,c,4)};
 const current=(u,v,k=1)=>u<=0?0:v<u?k*v*(u-v/2):k*u*u/2;
 return {paper,axis,soft,pic,text,tile,card,arrow,bar,join,row,superscript,sci,lg,sign,xy,lim,state,steps,path,ring,axes,cursor,current};
})();

(()=>{
 const {paper,axis,soft,pic,text,tile,card,arrow,bar,join,row,sci,lg,sign,xy,lim,state,steps,ring,axes,cursor,current}=chipDraw;
 const q=1.6e-19,eps=1e-12,ox=3.9*8.85e-14;
 const logN=(label,v=16)=>rg(label,14,18,1,v,x=>lg(x)+" cm⁻³");
 const tOx=()=>rg("氧化层厚度",4,24,1,10," nm");
 const pow10=n=>Math.pow(10,n);
 const volt=(name,v,maxV=3.0)=>rg(name,0,maxV,.05,v," V");
 const phiF=log=>.06*(log-10);
 const width=(na,psi)=>sqrt(2*eps*max(0,psi)/(q*na));
 const depletion=(na,psi)=>sqrt(2*eps*q*na*max(0,psi));
 function pn(a,d,vr){
  const na=pow10(a),nd=pow10(d),bi=.06*(a+d-20),w=sqrt(2*eps/q*(1/na+1/nd)*(bi+vr));
  return {na,nd,bi,w,xp:w*nd/(na+nd),xn:w*na/(na+nd),cj:eps/w*1e7};
 }
 // Lecture 1. Architectural quantities and the limits of an area estimate.
 define("ic-bits",1,"从颜色深度估算存储阵列","改变每像素的位数，比较同一图案可用的灰阶数，再看整帧需要多少 SRAM 单元。",[opt("分辨率",["160 × 120","320 × 240","640 × 480"],1),opt("像素位数",["1 bit","2 bit","4 bit","8 bit"],2)],(w,mode,m)=>{
  const bits=2**m,n=2**bits,b=160*120*4**mode*bits;
  let s=card(12,12,216,160,axis,6);
  s+=row(18,j=>row(24,i=>{
   const r=hypot(i-14.5,j-7.5),base=lim(.1+.67*i/23+.2*sin(j/3)+.27*cos(r/2.0),0,1);
   const val=Math.round(base*(n-1))/(n-1),g=Math.round(20+220*val);
   return box(18+i*8.5,18+j*8.2,8.65,8.35,`rgb(${g},${g},${g})`,1)
  }));
  s+=tile(244,12,169,44,n+" 级灰度",B)+tile(244,69,169,44,fmt(b/8192,3)+" KiB",A)+tile(244,126,169,44,"6T × "+b.toLocaleString("en-US"),C);
  return pic(425,184,s,"同一灰度图的量化层次及单帧存储容量")+readout(`每像素 ${bits} bit，整帧 <b>${b.toLocaleString("en-US")} bit</b>。6T 单元共需 ${(6*b).toLocaleString("en-US")} 只晶体管，不含外围电路。`);
 });
 define("ic-wafer",1,"晶圆边缘会切掉多少裸片","图中只保留四角都在圆内的方形裸片。切换中心对准方式，比较面积上界和完整块数。",[opt("直径",["150 mm","200 mm","300 mm"],1),rg("方形边长",6,24,1,14," mm"),opt("圆心对齐",["裸片中心","格线交点"]),rg("预计良率",50,100,1,90,"%")],(w,m,l,off,Y)=>{
  const d=[150,200,300][m],n=Math.ceil(d/l/2),a=210*l/d,cap=Math.floor(PI*(d/2/l)**2);
  let good=0,s=ring(119,119,105,axis,soft);
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
   const x=i-(off?0:.5),y=j-(off?0:.5);
   if(hypot(max(abs(x),abs(x+1)),max(abs(y),abs(y+1)))*l>d/2+1e-8)continue;
   good++; s+=box(119+x*a+.45,119+y*a+.45,a-.9,a-.9,(i+j)%2?B:A,.68,min(1,a/8));
  }
  s+=text(327,43,"面积上界",D)+text(327,68,cap,K,21)+text(327,109,"完整裸片",D)+text(327,134,good,A,21)+text(327,175,"预计合格",D)+text(327,200,fmt(good*Y/100,1),B,21);
  return pic(425,238,s,"圆形晶圆上的方形裸片排列及完整数量")+readout(`完整裸片占圆面积的 <b>${fmt(400*good*l*l/(PI*d*d),1)}%</b>。只作几何估算，未扣划片道、边缘留空与测试结构。`);
 });
 define("ic-adder",1,"把三个输入逐级传到和与进位","拨动三个输入，从 A、B 的异或与相与出发，跟踪进位如何产生。",[state("A",1),state("B",0),state("Cᵢₙ",1)],(w,a,b,c)=>{
  const p=a^b,g=a&b,t=p&c,sum=p^c,co=g|t;
  const node=(x,y,name,value)=>tile(x,y,105,34,name+" = "+value,value?A:D,value?.16:.07);
  let s=tile(10,13,84,36,`A = ${a}`,a?A:D)+tile(10,103,84,36,`B = ${b}`,b?A:D)+tile(10,178,84,36,`Cᵢₙ = ${c}`,c?A:D);
  s+=row(2,i=>row(2,j=>arrow(97,31+i*90,140,31+j*90,i?b?A:D:a?A:D,1.5)));
  s+=node(143,14,"A ⊕ B",p)+node(143,104,"A · B",g)+node(143,179,"P · Cᵢₙ",t);
  s+=arrow(252,31,315,31,p?A:D)+arrow(98,196,140,196,c?A:D)+arrow(252,121,315,154,g?A:D)+arrow(252,196,315,165,t?A:D);
  s+=poly([[53,178],[53,158],[125,158],[125,71],[297,71],[297,41]],D,1.6,true)+arrow(297,41,315,41,c?A:D);
  s+=poly([[257,31],[269,31],[269,170],[212,170]],p?A:D,1.6,true)+arrow(212,170,212,177,p?A:D,1.6,4);
  s+=text(195,63,"P",B,13)+node(318,14,"S",sum)+text(370,69,"XOR",D,13)+node(318,144,"Cₒᵤₜ",co)+text(370,199,"OR",D,13);
  return pic(435,225,s,"一位全加器的传播、生成、和与进位信号")+readout(`算术检查　${a} + ${b} + ${c} = ${a+b+c} = 2 × ${co} + ${sum}。二进制输出 <b>${co}${sum}</b>。`);
 });
 define("ic-scale",1,"等比缩小与面积密度","左右代表相同的可用面积。调节线性缩放因子，观察二维缩放和整行取整的差异。",[rg("长宽比例",.4,1,.05,.7,v=>fmt(v*100,0)+"%")],(w,s)=>{
  const group=(x,f,c)=>{
   const n=Math.floor(5/f+1e-8),step=34*f;
   return card(x,10,170,170,axis,0)+row(n,i=>row(n,j=>box(x+i*step+1,11+j*step,step-2,step-2,c,.22,2)+box(x+i*step+step*.4,12+j*step,step*.2,step-4,c,.75,1)))+text(x+85,204,`${n} × ${n} 个完整单元`,c)
  };
  return pic(415,217,group(15,1,B)+group(230,s,A),"相同面积中缩小前后的单元阵列")+readout(`单元面积变为原值的 <b>${fmt(s*s*100)}%</b>，无边缘损失时的密度约为 ${fmt(1/(s*s))} 倍。`);
 });

 // Lecture 2. Use the same 60 mV/decade convention as the worked examples.
 define("si-mass",2,"由 E–k 曲率比较有效质量","虚线为参考质量，实线为当前质量。横轴从导带谷底计起，纵轴为相对带底的归一化能量。",[rg("质量比 m* / m₀",.25,2,.05,.6),rg("波矢偏移",-.95,.95,.05,.6,"",true)],(w,m,k)=>{
  const p=axes(w,188,[-1,1],[0,4],[-1,-.5,0,.5,1],[0,1,2,3,4],"Δk","相对能量","导带附近的两条抛物线和当前位置的能量");
  p.curve(x=>x*x,B,1.8,true);p.curve(x=>x*x/m,A,2.6);cursor(p,k,k*k/m);
  return p.end()+legend(["当前能带",A],["参考能带",B,true])+readout(`当前 E − E<sub>C</sub> = <b>${fmt(k*k/m,3)}</b>。相对参考曲率为 ${fmt(1/m)} 倍，散射时间相同时迁移率也约为 ${fmt(1/m)} 倍。`);
 });
 define("si-hole",2,"电子填空位，空穴向反方向移动","按播放键，电子（−）每次向右填一个空位，空穴（+）的位置依次向左移。",[rg("已完成跳跃",0,7,1,2," 次",true)],(w,n)=>{
  const at=i=>34+51*i,h=7-n;
  let s=row(8,i=>card(at(i)-21,47,42,52,G)+ring(at(i),73,14,i===h?C:B)+text(at(i),78,i===h?"+":"−",i===h?C:B,19)+text(at(i),124,i,D,13));
  if(h>0)s+=arrow(at(h-1),33,at(h),33,B,2)+arrow(at(h),145,at(h-1),145,C,2);
  s+=text(212,18,n<7?"下一步电子向右":"空穴已到最左端",B)+text(212,170,`空穴位置　${h}`,C);
  return pic(425,184,s,"八个位置上的电子与空穴的相反运动")+readout("从初始状态看，空穴向左移动了 <b>"+n+" 格</b>。这相当于正电荷向左移动。");
 });
 define("si-fermi",2,"费米能级、掺杂与少数载流子","取室温本征浓度 10¹⁰ cm⁻³。改变掺杂类型或浓度，观察 Eꜰ 的位置及两类载流子数量级。",[opt("掺杂",["受主 B","本征硅","施主 P"]),{...logN("杂质浓度"),visible:([m])=>m!==1}],(w,m,N)=>{
  const f=(1-m)*phiF(N),n=m===1?10:m===0?20-N:N,p=20-n,H=222;
  let s=box(23,9,212,33,B,.13,5)+box(23,180,212,33,C,.13,5)+text(129,30,"导带",B)+text(129,202,"价带",C);
  [[42,"E꜀",B],[111,"Eᵢ",D],[180,"Eᵥ",C]].forEach(([y,t,c])=>s+=line(23,y,235,y,c,1.6,y===111)+text(13,y+5,t,c,13));
  const y=111+f*69/.56;
  s+=line(23,y,235,y,A,2.5)+text(241,y+5,"Eꜰ",A,14,"start");
  s+=text(357,32,["p 型","本征","n 型"][m],K,16)+text(357,71,"电子浓度",B,13)+text(357,93,lg(n)+" cm⁻³",B,16)+text(357,134,"空穴浓度",C,13)+text(357,156,lg(p)+" cm⁻³",C,16)+text(357,201,"φꜰ = "+sign(f)+" V",A,14);
  return pic(445,H,s,"体区费米能级相对于本征能级的位置及载流子浓度")+readout(m===1?"本征条件下两类载流子浓度相等，均为 10¹⁰ cm⁻³。":`多子约为 ${lg(N)} cm⁻³，少子约为 <b>${lg(20-N)} cm⁻³</b>。热平衡下乘积保持为 10²⁰ cm⁻⁶。`);
 });
 define("si-comp",2,"施主和受主接近抵消时","下方是净掺杂与平衡载流子浓度。令两边完全相等，观察多子近似在补偿点的失效。",[logN("Nᴅ",16),logN("Nᴀ",15)],(w,d,a)=>{
  const delta=10**d-10**a,major=(abs(delta)+hypot(delta,2e10))/2,minor=1e20/major,n=delta>0?major:minor,p=delta>0?minor:major;
  let s=text(240,18,"横轴取浓度数值（以 cm⁻³ 计）的常用对数",D,13);
  s+=row(5,i=>line(75+72*i,28,75+72*i,174,G)+text(75+72*i,194,5*i,D,12));
  [10**d,10**a,n,p].forEach((v,i)=>{const y=36+35*i,c=i%2?C:B;s+=bar(75,y,288,["Nᴅ","Nᴀ","n₀","p₀"][i],Math.log10(v)/20,c)+text(374,y+13,fmt(Math.log10(v),2),c,13,"start")});
  return pic(436,203,s,"施主浓度、受主浓度、电子和空穴浓度的对数条形图")+readout(`净施主 ${sci(delta)} cm⁻³，<b>${delta===0?"完全补偿":delta>0?"n 型":"p 型"}</b>。n₀ = ${sci(n)}，p₀ = ${sci(p)} cm⁻³。`);
 });
 define("si-drift",2,"粒子漂移与常规电流的方向","电场正值指向右。载流子浓度取单位相同的示例值，重点比较速度方向和电流符号。",[rg("电场",-100,100,5,50," V/cm",true),rg("电子迁移率",500,1500,50,1200," cm²/(V·s)"),rg("空穴迁移率",200,600,25,450," cm²/(V·s)")],(w,E,mn,mp)=>{
  const draw=(y,name,v,c,val)=>text(120,y+5,name,c,14,"end")+line(136,y,390,y,G)+dot(263,y,c,3)+((abs(v)>.001)?arrow(263,y,263+116*v,y,c,2.4,min(6,80*abs(v))):"")+text(405,y+5,val,c,13,"start");
  const vn=-mn*E,vp=mp*E;
  let s=line(263,14,263,210,axis,1,true)+draw(22,"电场 E",E/100,K,sign(E,0))+draw(66,"电子速度",vn/150000,B,sign(vn,0))+draw(106,"电子电流",-(vn/150000),B,sign(-vn*1.6e-4,2))+draw(153,"空穴速度",vp/150000,C,sign(vp,0))+draw(193,"空穴电流",vp/150000,C,sign(vp*1.6e-4,2));
  return pic(489,218,s,"电子速度逆电场，空穴速度顺电场，两种漂移电流同向")+readout("两行分别用 10¹⁵ cm⁻³ 作为该类载流子的浓度示例。速度单位 cm/s，电流密度单位 A/cm²。<b>"+(E===0?"无电场漂移。":"两项漂移电流均向"+(E>0?"右。":"左。"))+"</b>");
 });
 define("si-diff",2,"用电场抵消扩散电流","固定观察点浓度为 10¹⁵ cm⁻³，扩散系数由爱因斯坦关系求得。拖动电场，找出两项电流恰好抵消的位置。",[opt("载流子",["电子","空穴"]),rg("浓度梯度",-4,4,.5,-2," × 10¹⁸ cm⁻⁴"),rg("电场",-100,100,2.5,50," V/cm")],(w,m,g,E)=>{
  const mu=m?450:1200,eq=(m?1:-1)*25*g,d=q*1e15*mu*E,f=-q*1e15*mu*eq;
  let s=text(112,18,"浓度 · 10¹⁵ cm⁻³",D,13)+line(23,166,200,166,axis)+line(23,166,23,32,axis)+line(23,99+13*g,200,99-13*g,m?C:B,2.8)+line(112,168,112,34,G,1,true)+dot(112,99,A,4)+text(112,188,"x = 0",D,13);
  [d,f,d+f].forEach((j,i)=>{
   const c=[B,C,A][i],y=44+i*58;
   s+=text(344,y-8,["漂移","扩散","合计"][i]+"　"+sign(j,2),c,13)+line(247,y+7,441,y+7,G)+dot(344,y+7,c,2);
   if(abs(j)>1e-7)s+=arrow(344,y+7,344+2.4*j,y+7,c,2,min(5,1.2*abs(j)))
  });
  return pic(458,200,s,"浓度斜率和观察点的漂移、扩散及总电流方向")+readout(`取 μ = ${mu} cm²/(V·s)，kT/q = 0.025 V。总电流密度 <b>${sign(d+f,2)} A/cm²</b>，抵消所需电场 ${sign(eq,1)} V/cm。`);
 });


 // Lecture 3. Reverse bias is positive in the depletion approximation.
 define("pn-body",3,"漏端电位会让体二极管导通吗","电源为 1.8 V。改变扩散端电位，从 p 区减去 n 区电位，判断寄生结的偏置。",[opt("器件",["nMOS","pMOS"]),rg("扩散端电位",-1,2.8,.1,1.2," V",true)],(w,m,v)=>{
  const body=m?1.8:0,delta=m?v-body:body-v,dc=m?C:B,bc=m?B:C;
  const bias=abs(delta)<.001?"零偏":delta>0?"正偏":"反偏";
  let s=box(10,72,246,97,bc,.14,5)+box(29,72,83,38,dc,.28,5)+box(157,72,79,38,bc,.27,5);
  s+=text(70,97,m?"p⁺":"n⁺",dc,18)+text(196,97,m?"n⁺":"p⁺",bc,18)+text(133,149,m?"n 阱":"p 型体区",bc);
  s+=line(70,40,70,73,dc,3)+line(196,40,196,73,bc,3)+tile(17,7,106,32,fmt(v,1)+" V",dc)+tile(146,7,100,32,fmt(body,1)+" V",bc);
  s+=tile(280,8,160,31,"阳极 A  "+fmt(m?v:body,1)+" V",C)+tile(280,138,160,31,"阴极 K  "+fmt(m?body:v,1)+" V",B);
  s+=line(360,39,360,138,K,2)+poly([[346,73],[374,73],[360,98],[346,73]],K,2,false,paper)+line(346,98,374,98,K,2.5)+text(401,91,bias,delta>0?C:A,14);
  return pic(450,182,s,"MOS 源漏与体区的结，以及等效寄生二极管")+readout(`V<sub>A</sub> − V<sub>K</sub> = <b>${sign(delta,1)} V</b>，结处于${bias}。${delta>0?"实际电流大小还取决于偏压、温度和器件参数。":"正常工作时允许零偏或反偏。"}`);
 });
 define("pn-field",3,"净电荷、内电场与势垒","左为 p 区，右为 n 区。改变浓度比，阴影的宽度按两侧耗尽长度分配，两块净电荷的大小仍相等。",[opt("Nᴅ / Nᴀ",["1/4","1/2","1","2","4"],3),rg("反向偏置",0,2,.1,.4," V")],(w,i,vr)=>{
  const r=2**(i-2),pnData=pn(16,16+Math.log10(r),vr),W=pnData.w,ratio=r/(1+r),half=184*W/pn(16,16+Math.log10(.25),2).w,l=244-half,right=244+half,z=l+2*half*ratio,peak=2*(pnData.bi+vr)/W;
  const amp=34/max(r,1),fieldHeight=32*peak/6e4,barrierHeight=17*(pnData.bi+vr);
  let s=text((46+z)/2,16,"p 型",C)+text((442+z)/2,16,"n 型",B)+line(z,21,z,239,axis,1,true);
  [63,127,230].forEach((y,i)=>s+=line(46,y,442,y,axis)+text(31,y+4,["ρ","E","ψ"][i],K));
  s+=box(l,63,z-l,amp,C,.35)+box(z,63-r*amp,right-z,r*amp,B,.35);
  s+=poly([[46,63],[l,63],[l,63+amp],[z,63+amp],[z,63-r*amp],[right,63-r*amp],[right,63],[442,63]],K,1.8);
  s+=poly([[46,127],[l,127],[z,127+fieldHeight],[right,127],[442,127]],B,2.5);
  const f=t=>t<=0?0:t>=1?1:t<=ratio?t*t/ratio:1-(1-t)**2/(1-ratio);
  s+=poly(dots(46,442,150).map(x=>[x,230-barrierHeight*f((x-l)/(right-l))]),A,2.5);
  s+=line(l,22,l,239,G,1,true)+line(right,22,right,239,G,1,true)+text(l,255,"−xₚ",C)+text(z,255,"0",D)+text(right,255,"xₙ",B);
  return pic(460,264,s,"耗尽近似下的矩形空间电荷、三角电场与分段二次势垒")+readout(`Nᴀ = 10¹⁶ cm⁻³。p 侧占耗尽层的 <b>${fmt(ratio*100,1)}%</b>，峰值场强 ${sci(peak,2)} V/cm，势垒 ${fmt(pnData.bi+vr,3)} V。横向共用长度刻度，ρ 图按最大电荷密度归一。`);
 });
 define("pn-width",3,"把耗尽宽度拆到 p、n 两侧","室温按每十倍 60 mV、硅介电常数 10⁻¹² F/cm 估算。改变任一侧掺杂，比较两边分到的耗尽宽度。",[logN("受主浓度",16),logN("施主浓度",17),rg("反向电压",0,4,.1,.6," V",true)],(w,a,d,vr)=>{
  const {bi,w:W,xp,xn,cj}=pn(a,d,vr),split=48+336*xp/W;
  let s=box(10,46,split-10,70,C,.10,5)+box(split,46,422-split,70,B,.10,5)+box(48,46,split-48,70,C,.24)+box(split,46,384-split,70,B,.24);
  s+=line(split,38,split,124,K,2)+line(48,46,48,117,C,1.2,true)+line(384,46,384,117,B,1.2,true);
  s+=text(216,24,"W = "+fmt(W*1e4,4)+" μm",K,17);
  if(split-48>24)s+=text((split+48)/2,87,"−",C,20);
  if(384-split>24)s+=text((384+split)/2,87,"+",B,20);
  s+=tile(10,140,203,38,`p 侧 ${fmt(xp*1e7,3)} nm`,C)+tile(220,140,212,38,`n 侧 ${fmt(xn*1e7,3)} nm`,B);
  return pic(442,190,s,"两侧耗尽宽度按电中性条件分配，图中总宽度固定")+readout(`V<sub>bi</sub> = ${fmt(bi,3)} V，C′<sub>j</sub> = <b>${fmt(cj,4)} fF/μm²</b>。图中 W 固定显示宽度，实际大小见上方读数。`);
 });
 define("pn-cv",3,"偏压对结电容和耗尽宽度的影响","只考虑反偏及零偏。比较两条归一化曲线，在反偏等于三倍内建电势处核对突变结的二倍与一半。",[opt("结模型",["突变结","线性缓变结"]),rg("反偏 / 内建电势",0,8,.1,3,"",true)],(w,m,x)=>{
  const f=z=>(1+z)**(m?1/3:.5),p=axes(w,192,[0,8],[0,3.1],[0,2,4,6,8],[0,1,2,3],"Vᵣ/Vᵦᵢ","归一化值","归一化耗尽宽度上升、结电容下降");
  p.curve(f,B);p.curve(t=>1/f(t),A);p.seg(x,0,x,f(x),D,1.3,true);p.dot(x,f(x),B,4);p.dot(x,1/f(x),A,4);
  return p.end()+legend(["W / W₀",B],["C / C₀",A])+readout(`m = ${m?"1/3":"1/2"}，当前耗尽宽度约为零偏的 <b>${fmt(f(x),3)} 倍</b>，单位面积结电容为 ${fmt(1/f(x),3)} 倍。`);
 });
 define("pn-side",3,"底面和侧壁分别贡献多少","改变矩形尺寸与周长约定。设底面每平方微米 0.25 fF，计入的侧壁每微米 0.15 fF。",[rg("扩散长度 Lₛ",.5,6,.25,2," μm"),rg("沟道宽度 W",1,6,.25,4," μm"),opt("侧壁计数",["三边","四边"])],(w,l,b,four)=>{
  const a=22*l,h=22*b,x=105-a/2,y=102-h/2,Ca=.25*l*b,Cs=.15*(2*l+(four?2:1)*b),sum=Ca+Cs;
  let s=box(x,y,a,h,A,.18)+poly([[x+a,y],[x,y],[x,y+h],[x+a,y+h]],C,3)+line(x+a,y,x+a,y+h,four?C:D,four?3:1,!four);
  s+=text(105,y-11,fmt(l)+" μm",K,13)+text(x+a+9,106,"W",D,13,"start")+text(105,199,four?"独立矩形":"虚线边不计入侧壁",D,13);
  s+=text(330,43,"底面 / 侧壁占比",K)+box(224,65,212*Ca/sum,21,A,.8,2)+box(224+212*Ca/sum,65,212*Cs/sum,21,C,.8,2);
  s+=text(330,121,`底面　${fmt(Ca,3)} fF`,A)+text(330,157,`侧壁　${fmt(Cs,3)} fF`,C);
  return pic(449,213,s,"矩形扩散底面积与参与计算的侧壁周长")+readout(`A = ${fmt(l*b,3)} μm²，P = ${fmt(2*l+(four?2:1)*b)} μm。总电容 <b>${fmt(sum,3)} fF</b>。`);
 });

 // Lecture 4. A p-substrate MOS capacitor, with sign reversal shown separately.
 define("mos-flat",4,"栅材料和固定电荷如何移动平带","改变栅功函数、p 型衬底掺杂和界面电荷。把真空能级看作共同参考，比较两个费米能级。",[opt("栅材料",["铝","n⁺ 多晶硅","p⁺ 多晶硅"]),logN("受主浓度",15),rg("界面电荷",-4,4,.25,1," × 10¹¹ q/cm²"),tOx()],(w,m,a,n,t)=>{
  const fm=[4.28,4.03,5.15][m],fs=4.59+phiF(a),charge=n*1e11*q/(ox*1e7/t),v=fm-fs-charge;
  const y=f=>64+90*(f-3.85);
  let s=text(114,17,"孤立栅",K)+text(339,17,"孤立硅",K)+line(24,41,424,41,D,1.4)+text(224,34,"真空能级",D,12);
  [[114,fm,A],[339,fs,B]].forEach(([x,f,c])=>{
   s+=line(x-79,y(f),x+79,y(f),c,2.5)+arrow(x,44,x,y(f)-4,c,1.7)+text(x,y(f)+20,`Φ = ${fmt(f)} eV`,c);
  });
  s+=text(224,245,`Φₘₛ / q = ${sign(fm-fs)} V`,D,14);
  return pic(449,256,s,"栅和硅相对真空能级的功函数对比，纵轴示意")+readout(`−Q′<sub>ss</sub>/C<sub>ox</sub> = ${sign(-charge,3)} V，<b>V<sub>FB</sub> = ${sign(v,3)} V</b>。图中真空能级到费米能级的距离采用截断刻度。`);
 });
 define("mos-band",4,"表面下弯多少才达到强反型","左端为氧化层与硅的界面，右端为 p 型体内。取 φꜰ = 0.30 V，观察表面 Eᵢ 先越过 Eꜰ，随后到达强反型。",[{...rg("表面势 φₛ",-.3,.75,.025,.45," V",true),ticks:[-.3,0,.3,.6]}],(w,u)=>{
  const Y=v=>102-91*v;
  const mode=u<0?"积累":u===0?"平带":u<.3?"耗尽":u===.3?"表面本征":u<.6?"弱反型":"强反型";
  let s=box(16,16,43,212,D,.1,4)+line(59,16,59,229,axis,1.4)+text(36,36,"氧化",D,12)+text(36,53,"层",D,12)+text(59,247,"表面",D,13)+text(378,247,"体内",D,13);
  [[.56,"E꜀",B],[0,"Eᵢ",A],[-.56,"Eᵥ",C]].forEach(([h,t,c])=>{
   s+=poly(dots(0,1,100).map(x=>[59+x*325,Y(h-u*max(0,1-x/.67)**2)]),c,2.4)+text(396,Y(h)+4,t,c,14,"start");
  });
  s+=line(59,Y(-.30),384,Y(-.30),K,1.6,true)+text(396,Y(-.30)+5,"Eꜰ",K,14,"start")+dot(59,Y(-u),A,4);
  const rel=(u-.30)/.06;
  return pic(435,258,s,"p 型硅表面的三条能带与水平费米能级")+readout(`<b>${mode}</b>　表面 Eᵢ − Eꜰ = ${sign(.30-u,3)} eV，nₛ/nᵢ 约为 10<sup>${fmt(rel,2)}</sup>。超过阈值后的比值仅作玻尔兹曼近似。`);
 });
 define("mos-depletion",4,"耗尽宽度怎样随表面势增长","按耗尽近似，表面势从零扫到强反型起点。比较不同掺杂，注意重掺杂时宽度与电荷可能反向变化。",[logN("受主浓度"),rg("达到强反型的比例",0,100,1,70,"%",true)],(w,a,part)=>{
  const na=pow10(a),u=part/100*2*phiF(a),xd=width(na,u),t=xd/width(na,2*phiF(a)),l=t*280;
  let s=box(10,40,55,130,B,.16,4)+box(65,40,32,130,D,.24)+box(97,40,326,130,C,.08,3)+box(97,40,l,130,C,.15);
  s+=text(38,110,"栅",B,16)+text(81,109,"氧",D,14)+line(97+l,35,97+l,174,C,1.5,true)+text(260,20,"p 型硅",C);
  s+=row(4,j=>row(Math.floor(l/22),i=>text(108+22*i,65+27*j,"−",C,17)));
  s+=line(97,187,97+l,187,A,2)+line(97,181,97,193,A,2)+line(97+l,181,97+l,193,A,2)+text(220,211,`xᵈ = ${fmt(xd*1e7,2)} nm`,A);
  return pic(436,222,s,"p 型硅中的耗尽层和带负电的受主离子")+readout(`φₛ = ${fmt(u,3)} V，|Q<sub>dep</sub>| = <b>${sci(depletion(na,u))} C/cm²</b>。阴影宽度按本组掺杂的最大耗尽宽度归一，符号只标电荷极性。`);
 });
 define("mos-vt",4,"阈值电压的三项预算","从零依次叠加平带、表面弯曲与氧化层压降。可独立指定平带电压，再看氧化层厚度和掺杂带来的变化。",[rg("Vꜰʙ",-1,.4,.05,-.4," V"),logN("受主浓度"),tOx()],(w,v,a,t)=>{
  const s=2*phiF(a),drop=depletion(10**a,s)/(ox*1e7/t),vals=[0,v,v+s,v+s+drop],mx=max(1.2,vals[3]+.2),X=x=>107+(x+1)*292/(mx+1);
  let out=line(X(0),17,X(0),189,axis,1.4,true)+text(X(0),204,"0 V",D,12);
  ["平带","2φꜰ","|Q|/Cₒₓ","合计"].forEach((t,i)=>{
   const l=i===3?0:vals[i],r=vals[min(i+1,3)],y=25+i*44,c=[B,A,C,K][i];
   out+=text(90,y+13,t,c,14,"end")+box(X(min(l,r)),y,abs(X(r)-X(l)),17,c,.7,3)+text(415,y+13,sign(r-l,3),c,13,"start");
   if(i<2)out+=line(X(r),y+17,X(r),y+44,D,1,true)
  });
  return pic(476,215,out,"平带、体势和耗尽项对 nMOS 阈值的累加，读数单位 V")+readout(`C<sub>ox</sub> = ${sci(ox*1e7/t)} F/cm²，<b>V<sub>Tn</sub> = ${fmt(vals[3],3)} V</b>。滑块所设的 V<sub>FB</sub> 按独立参数处理。`);
 });
 define("mos-polarity",4,"换成 n 型衬底，哪些符号要反转","固定平带电压为零，栅氧厚度 10 nm。比较两个衬底中费米势、耗尽电荷和阈值的正负号。",[opt("结构",["p 型体 · nMOS","n 型体 · pMOS"]),logN("体区浓度",16)],(w,m,a)=>{
  const sig=m?-1:1,f=sig*phiF(a),Q=-sig*depletion(pow10(a),2*abs(f)),vt=2*f-Q/(ox*1e6);
  let s=box(67,8,300,30,B,.2,4)+box(67,38,300,14,D,.12)+box(67,52,300,115,m?B:C,.11,4);
  s+=text(217,29,"G　"+sign(vt,3)+" V",B)+text(217,148,m?"n 型体区":"p 型体区",m?B:C);
  s+=row(11,i=>text(84+i*26.5,91,m?"+":"−",m?B:C,19)+dot(84+i*26.5,59,m?C:B,3));
  s+=text(217,114,m?"正施主离子":"负受主离子",D,13)+text(217,192,m?"表面形成空穴层":"表面形成电子层",m?C:B);
  return pic(434,203,s,"p 型与 n 型体区达到强反型所需的相反电压和固定离子")+readout(`φꜰ = ${sign(f)} V，Q<sub>dep</sub> = ${sci(Q)} C/cm²，<b>V<sub>T${m?"p":"n"}</sub> = ${sign(vt,3)} V</b>。`);
 });
 define("mos-cv",4,"在同一条 C–V 图上比较高频与低频","采用一维耗尽近似并把平带设为 0 V。低频反型段用平滑回升示意，高频维持最小值。改变衬底掺杂和栅氧厚度。",[logN("受主浓度"),tOx(),rg("直流栅压",-.5,5,.05,1.4," V",true)],(w,a,t,v)=>{
  const na=pow10(a),cox=ox*1e7/t,f=2*phiF(a),g=sqrt(2*q*eps*na)/cox,vt=f+g*sqrt(f);
  const cd=x=>{const s=min(f,((sqrt(g*g+4*max(0,x))-g)/2)**2);return 1/(1+width(na,s)*cox/eps)};
  const lf=x=>1-(1-cd(x))*exp(-max(0,x-vt)*3.8);
  const hi=max(5,Math.ceil(vt+.5)),p=axes(w,196,[-.5,hi],[0,1.08],range(hi+1).filter(i=>hi<=6||i%2===0),[0,.25,.5,.75,1],"Vɢ / V","C / Cₒₓ","高频和低频电容随直流栅压变化");
  p.curve(lf,A,3);p.curve(cd,B,2.1,true);p.seg(vt,0,vt,1.04,D,1.5,true);p.text(vt,.88,"Vᴛ",K,"middle",13);cursor(p,v,lf(v),0,A);p.dot(v,cd(v),B,3.7);
  return p.end()+legend(["低频",A],["高频",B,true])+readout(`V<sub>Tn</sub> = ${fmt(vt,3)} V。当前位置 C/C<sub>ox</sub>　低频 <b>${fmt(lf(v),3)}</b>，高频 <b>${fmt(cd(v),3)}</b>。略去平带附近的德拜长度修正。`);
 });

 // Lecture 5. Voltage magnitudes are referred to the designated source terminal.
 const regime=(u,d)=>u<=1e-8?"截止":d<u-1e-8?"线性":abs(u-d)<1e-8?"饱和边界":"饱和";
 define("fet-pins",5,"先找源，再求控制电压","给定两扩散端和栅极的电位，按几何对称 MOS 管判源漏。忽略体效应，阈值幅值设为 0.5 V。",[opt("器件",["nMOS","pMOS"]),volt("左端",.35),volt("栅极",1.75),volt("右端",1.5)],(w,m,l,g,r)=>{
  const s=m?max(l,r):min(l,r),left=l===s,u=+((m?s-g:g-s)-.5).toFixed(6),v=abs(l-r),dc=m?C:B,bc=m?B:C,y=102;
  let f=box(16,y,396,86,bc,.13,5)+box(36,y,98,38,dc,.36,3)+box(294,y,98,38,dc,.36,3)+box(134,80,160,15,A,.58,2)+box(134,95,160,7,axis,.34);
  f+=line(85,52,85,y,dc,2.8)+line(343,52,343,y,dc,2.8)+line(214,52,214,80,A,2.8);
  f+=tile(28,13,114,39,`${left?"S":"D"}   ${fmt(l)} V`,dc)+tile(157,13,114,39,"G   "+fmt(g)+" V",A)+tile(286,13,114,39,`${left?"D":"S"}   ${fmt(r)} V`,dc);
  f+=text(85,127,m?"p⁺":"n⁺",dc,17)+text(343,127,m?"p⁺":"n⁺",dc,17)+text(214,171,m?"n 型体区":"p 型体区",bc);
  if(u>0)f+=line(134,105,v>=u?278:294,105,dc,6);
  if(v>0&&u>0)f+=(m===Number(left)?arrow(157,129,271,129,dc):arrow(271,129,157,129,dc));
  return pic(428,199,f,"横截面中的源、栅、漏端电位和常规电流方向")+readout(`V<sub>${m?"SG":"GS"}</sub> = ${fmt(u+.5)} V，V<sub>${m?"SD":"DS"}</sub> = ${fmt(v)} V。<b>${regime(u,v)}</b>。${v===0?"两扩散端等电位，图中任选左端作源。":u>0?"箭头表示常规电流方向。":""}`);
 });
 define("fet-channel",5,"把漏电压推过夹断点","固定源、体为 0 V。图中沟道厚薄示意局部反型电荷，改变漏压直到漏端电荷接近零。",[volt("Vɢꜱ",1.8),rg("Vᴅꜱ",0,3,.05,.95," V",true),rg("阈值",.3,.9,.1,.5," V")],(w,g,d,vt)=>{
  const u=g-vt,t=u>0?min(1,d/u):0,extra=u>0?max(0,d-u):0,pinch=341-extra*22;
  let s=box(12,73,402,119,C,.1,4)+box(25,73,60,63,B,.32,4)+box(341,73,60,63,B,.32,4)+box(85,45,256,18,A,.58,2)+box(85,63,256,10,axis,.22);
  s+=text(55,111,"S",B,16)+text(371,111,"D",B,16)+text(213,30,"Vɢꜱ = "+fmt(g)+" V",A)+text(213,179,"p 型体区",C);
  if(u>0){
   const chan=poly([[85,73],...dots(0,1,72).map(z=>[85+(pinch-85)*z,73+20*u*sqrt(max(0,1-z*(2*t-t*t)))]),[pinch,73],[85,73]],B,1,false,B);
   s+=chan;
   if(extra>0)s+=box(pinch,73,341-pinch,47,C,.2)+arrow(pinch-16,94,339,94,C,1.8);
  }
  s+=text(213,149,u<=0?"无强反型沟道":d<u-1e-8?"反型层连接两端":"漏端夹断",K);
  return pic(426,203,s,"漏压增加时反型层在漏端变薄并发生夹断")+readout(`过驱动 ${fmt(u)} V，工作区为 <b>${regime(u,d)}</b>。${u>0?d<u-1e-8?"漏端与源端的反型电荷幅值比为 "+fmt(1-d/u,3)+"。":"夹断处反型电荷趋近零，注入的电子仍会被扫到漏端。":"理想模型忽略亚阈值电流。"}`);
 });
 define("fet-output",5,"固定栅压，读取漏极输出特性","保持阈值 0.5 V，比较不同栅压的 Iᴅ–Vᴅꜱ 曲线。虚线为参考栅压 1.0、1.5、2.0 和 2.5 V。",[volt("Vɢꜱ",1.9,2.5),rg("Vᴅꜱ",0,3,.05,.85," V",true),rg("kₙ",50,300,10,200," μA/V²")],(w,g,d,k)=>{
  const u=g-.5,p=axes(w,204,[0,3],[0,2.1*k],[0,1,2,3],[0,k/2,k,1.5*k,2*k],"Vᴅꜱ / V","Iᴅ / μA","nMOS 输出特性族和当前工作点");
  [.5,1,1.5,2].forEach(v=>p.curve(x=>current(v,x,k),D,1.2,true));
  p.curve(x=>current(u,x,k),A,2.75);if(u>0)p.dot(u,current(u,u,k),B,4,true);
  cursor(p,d,current(u,d,k));
  return p.end()+legend(["所选曲线",A],["夹断起点",B],["工作点",C])+readout(`<b>${regime(u,d)}，I<sub>D</sub> = ${fmt(current(u,d,k),3)} μA</b>。${u>0?`饱和电流 ${fmt(k*u*u/2,3)} μA。`:"栅源电压尚未超过阈值。"}`);
 });
 define("fet-body",5,"体效应会吃掉多少过驱动","固定 Vɢꜱ 为 1.2 V，φꜰ 为 0.36 V，零体偏阈值为 0.5 V。增大源体反偏，比较阈值和剩余过驱动。",[rg("Vꜱʙ",0,3,.05,1.25," V",true),rg("体效应系数 γ",.2,.9,.05,.45," V½")],(w,v,g)=>{
  const vt=x=>.5+g*(sqrt(.72+x)-sqrt(.72));
  const p=axes(w,189,[0,3],[0,1.6],[0,1,2,3],[0,.4,.8,1.2,1.6],"Vꜱʙ / V","电压 / V","体偏压升高时阈值上升而过驱动下降");
  p.curve(vt,A);p.curve(x=>max(0,1.2-vt(x)),B);p.seg(0,1.2,3,1.2,D,1.2,true);cursor(p,v,vt(v),0,A);p.dot(v,max(0,1.2-vt(v)),B,4);
  return p.end()+legend(["Vᴛₙ",A],["正过驱动",B],["Vɢꜱ",D,true])+readout(`新阈值 <b>${fmt(vt(v),3)} V</b>，较零体偏上升 ${fmt((vt(v)-.5)*1000,1)} mV。${vt(v)>=1.2?"已退出强反型。":""}`);
 });
 define("fet-leak",5,"从半对数图读出亚阈值摆幅","把参考点设在栅压 0.50 V、电流 1 μA。栅压每降低一个摆幅，电流就下降一个数量级。",[rg("摆幅 S",60,120,5,90," mV/dec"),rg("Vɢꜱ",0,.5,.005,.32," V",true)],(w,S,v)=>{
  const f=x=>-6+(x-.50)*1000/S;
  const p=axes(w,190,[0,.5],[-15,-5],[[0,"0"],.1,.2,.3,.4,.5],[-15,-12,-9,-6].map(v=>[v,lg(v)]),"Vɢꜱ / V","Iᴅ / A · 对数轴","亚阈值电流对栅压的对数关系");
  p.curve(f,A);p.seg(.5-S/1000,-7,.5,-7,B,1.6,true);p.seg(.5,-7,.5,-6,B,1.6,true);cursor(p,v,f(v),-15,C);
  return p.end()+readout(`I<sub>D</sub> ≈ <b>${sci(10**f(v))} A</b>，比参考点低 ${fmt(-6-f(v),2)} 个数量级。此近似只展示弱反型段。`);
 });
 define("fet-cap",5,"按工作区分配栅电容","设单位面积氧化层电容为 4 fF/μm²，沟道长 0.5 μm。颜色区分本征分量和两侧的重叠分量。",[opt("工作区",["截止","线性","饱和"],1),rg("沟道宽度",1,10,.5,4," μm"),rg("单边重叠",0,.2,.01,.05," μm")],(w,m,b,l)=>{
  const c0=4*b*.5,ov=4*b*l,parts=[[0,0,1],[.5,.5,0],[2/3,0,0]][m].map(v=>c0*v),f=240/c0;
  let s="";
  parts.forEach((c,i)=>{
   const y=19+47*i,o=i===2?0:ov;
   s+=text(56,y+16,["Cɢꜱ","Cɢᴅ","Cɢʙ"][i],K,15,"end")+box(71,y,336,24,G,.6,3)+box(71,y,c*f,24,A,.8,3)+box(71+c*f,y,o*f,24,C,.85,2)+text(418,y+16,fmt(c+o,2),K,14,"start");
  });
  return pic(475,149,s,"三个栅电容的本征和重叠分量条形图，数值单位 fF")+legend(["本征分量",A],["重叠分量",C])+readout(`C₀ = ${fmt(c0)} fF，单边重叠 ${fmt(ov)} fF。栅总电容 <b>${fmt(parts.reduce((x,y)=>x+y,0)+2*ov,3)} fF</b>。`);
 });

 // Lecture 6. The diagrams are sectional sketches, not mask data.
 define("fab-isolation",6,"在截面上区分场氧、栅氧与浅槽","切换两种隔离方法，观察有源区之间的绝缘层形状。栅下的薄介质保留，邻近器件在两侧分开。",[opt("隔离方式",["LOCOS","STI"])],(w,m)=>{
  let s=box(13,77,410,116,C,.15,3)+text(218,177,"p 型衬底",C);
  s+=row(2,i=>{
   const x=i?277:40;
   return box(x,77,42,32,B,.28,3)+box(x+65,77,42,32,B,.28,3)+box(x+42,70,23,7,A,.78)+box(x+42,42,23,28,K,.78,2)+text(x+53,28,"栅",K)
  });
  s+=m?card(177,75,81,68,B,1,paper)+box(178,76,79,66,B,.18)+text(218,114,"STI",B):poly([[151,77],[185,55],[252,55],[285,77],[252,100],[185,100],[151,77]],B,2,false,paper)+text(218,82,"场氧",B);
  return pic(436,207,s,"两个平面器件间的 LOCOS 场氧或 STI 浅槽隔离")+legend(["薄栅氧",A],["隔离介质与源漏轮廓",B])+readout(m?"浅槽隔离先刻蚀出沟槽，再填入绝缘材料并整平。":"局部氧化在未保护区生长较厚场氧，边缘会向保护区下方延伸。");
 });
 const resistSteps=["涂胶","曝光","显影","刻蚀","去胶"];
 define("fab-resist",6,"正胶与负胶留下的图案相反","沿工艺顺序播放。保持同一张掩膜，切换胶种，判断哪一段薄膜最后被保护。",[opt("光刻胶",["正胶","负胶"]),steps("步骤",resistSteps,2)],(w,m,k)=>{
  let s=box(17,155,392,46,D,.22,4)+text(213,183,"硅片",D);
  [[17,127,false],[144,138,true],[282,127,false]].forEach(([x,b,ex])=>{
   const stays=m?ex:!ex;
   if(k<3||stays)s+=box(x,127,b,28,B,.38)+text(x+b/2,146,"薄膜",B,13);
   if(k<4&&(k<2||stays))s+=box(x,96,b,31,k===1&&ex?C:A,.36)+text(x+b/2,117,k===1&&ex?"曝光区":"光刻胶",k===1&&ex?C:A,13);
  });
  if(k===1)s+=box(17,42,127,12,K,.82)+box(282,42,127,12,K,.82)+row(5,i=>arrow(161+i*26,18,161+i*26,89,C,1.8));
  if(k===3)(m?[47,80,113,311,344,377]:[167,197,227,257]).forEach(x=>s+=arrow(x,72,x,143,C,2));
  if(k!==1)s+=text(213,39,resistSteps[k],K,16);
  return pic(426,214,s,"光刻胶曝光显影及刻蚀薄膜的剖面顺序")+readout([ "先覆盖一整层感光材料。","掩膜中间透光，两侧遮光。",m?"负胶在曝光区交联，留下中间。":"正胶在曝光区溶解，留下两侧。","移除没有胶保护的下层薄膜。","清除剩余光刻胶，保留已转移的薄膜图案。"][k]);
 });
 const process=["有源区","薄栅氧","多晶硅栅","源漏注入","层间介质","接触开孔","金属互连"];
 define("fab-flow",6,"逐步搭建自对准 nMOS","沿源、沟道、漏这一截面播放简化流程。先预测下一个步骤会增加还是去掉材料，再拖动滑块。",[steps("工艺步骤",process,3)],(w,k)=>{
  let s=box(12,137,406,77,C,.14,3)+text(215,200,"p 型衬底",C)+box(12,107,59,48,B,.24,4)+box(359,107,59,48,B,.24,4);
  if(k>=1)s+=box(k===1?71:171,130,k===1?288:88,7,A,.65);
  if(k>=2)s+=box(171,96,88,34,K,.78,2)+text(215,118,"poly",paper,14);
  if(k>=3)s+=box(71,137,100,33,B,.34,4)+box(259,137,100,33,B,.34,4)+text(121,159,"n⁺",B,16)+text(309,159,"n⁺",B,16);
  if(k===3)s+=row(3,i=>arrow(85+32*i,56,85+32*i,127,B))+row(3,i=>arrow(277+32*i,56,277+32*i,127,B));
  if(k>=4)s+=box(12,55,406,80,D,.14)+text(215,79,"层间介质",D,13);
  if(k>=5)s+=row(2,i=>card(108+188*i,55,26,81,axis,1,k===5?paper:axis));
  if(k===6)s+=box(35,37,99,19,K,.65,2)+box(296,37,99,19,K,.65,2);
  s+=text(215,22,`${k+1} / 7　${process[k]}`,K,15);
  return pic(430,226,s,"平面 nMOS 从定义有源区到金属接触的简化工艺步骤")+readout(["先在两侧形成隔离区，中间留给器件。","生长薄氧化层，提供栅与硅之间的介质。","沉积并刻出多晶硅，保留栅下薄氧。","栅遮住沟道，两侧接受 n 型注入并经退火激活。","绝缘层覆盖器件，阻止上层金属直接触碰栅和硅。","只在需要接通的源漏位置打开窗口。","接触孔填入导体，上方两段金属分别接出源与漏。"][k]);
 });
 define("fab-taps",6,"体接触应该打在哪种掺杂区","切换要检查的电源轨。高亮部分是体接触，观察它与附近源漏掺杂的区别。",[opt("关注",["衬底接触","n 阱接触"])],(w,m)=>{
  let s=box(10,84,439,132,C,.13,5)+box(238,84,202,101,B,.17,6)+text(124,185,"p 型衬底",C)+text(339,164,"n 阱",B);
  [[25,C,"p⁺"],[91,B,"n⁺"],[166,B,"n⁺"],[251,C,"p⁺"],[326,C,"p⁺"],[392,B,"n⁺"]].forEach(([x,c,t],i)=>{
   const active=i===(m?5:0);
   s+=box(x,84,42,38,c,active?.46:.19,4)+text(x+21,108,t,c,15);
   if(i===0||i===5)s+=line(x+21,40,x+21,84,active?A:axis,active?4:2)+text(x+21,29,i?"VDD":"GND",active?A:D,14)
  });
  s+=row(2,i=>box(133+160*i,58,33,21,K,.65,2)+box(133+160*i,79,33,5,A,.75)+text(149+160*i,48,i?"pMOS":"nMOS",K,14));
  return pic(460,225,s,"p 型衬底与 n 阱中的一对 MOS 管和两个体接触")+readout(m?"<b>n⁺ → n 阱 → VDD</b>。重掺杂 n 型接触井，旁边 p⁺ 是 pMOS 源漏。":"<b>p⁺ → p 型衬底 → GND</b>。接触与体区同型，旁边 n⁺ 是 nMOS 源漏。");
 });
})();


// Exam sketches retain only the labelled givens when the worked solution is collapsed.
(()=>{
 const {pic,text,card,arrow,tile,axes}=chipDraw;
 staticFig("case-pn","突变结与矩形底面","左图的 p 端相对 n 端为负。右图按四条边统计侧壁。",()=>{
  let s=box(8,79,108,71,C,.18,3)+box(116,79,108,71,B,.18,3)+line(116,70,116,160,K,1.8)+text(62,107,"p",C,17)+text(170,107,"n",B,17)+text(62,132,"10¹⁵ cm⁻³",C,13)+text(170,132,"10¹⁶ cm⁻³",B,13);
  s+=line(62,79,62,48,C,2)+line(170,79,170,48,B,2)+text(62,38,"−",C,17)+text(170,38,"+",B,17)+text(116,38,"0.94 V",K);
  s+=box(282,45,136,102,A,.15,3)+card(282,45,136,102,A,1,"none")+text(350,32,"8 μm",A)+text(273,102,"6 μm",A,13,"end")+text(350,102,"底面",A);
  return pic(438,177,s,"p 侧和 n 侧的掺杂、反向电压与矩形结底面几何数据");
 });
 staticFig("case-cv","给定 C–V 特征","横轴只表示扫描方向，图中甲、乙两条曲线使用相同的直流偏置范围。",w=>{
  const p=axes(w,184,[-1,4],[0,66],[[-1,"负"],0,[4,"正"]],[0,12,36,60],"Vɢ","总电容 / fF","由相同积累端降到相同最小值后，甲回升而乙维持不变");
  const base=x=>60-48*(.5-.5*cos(PI*max(0,min(1,(x+.25)/1.7))));
  p.curve(x=>base(x)+48*(.5-.5*cos(PI*max(0,min(1,(x-1.45)/1.9)))),A,2.5);
  p.curve(base,B,2.1,true);p.text(3.67,51,"甲",A);p.text(3.67,19,"乙",B);
  return p.end()
 });
 staticFig("case-geometry","平面 nMOS 的沟道与漏区","长度标注按题中约定，栅与源漏各有 0.10 μm 的重叠。图形不按比例。",()=>{
  let s=box(45,55,342,112,A,.17,3)+box(161,25,107,171,C,.28,3)+box(161,55,19,112,C,.46)+box(249,55,19,112,C,.46);
  s+=line(180,50,180,179,D,1.4,true)+line(249,50,249,179,D,1.4,true)+text(106,117,"源",A,17)+text(214,117,"沟道",K,13)+text(328,117,"漏",A,17);
  s+=text(214,17,"栅",C)+text(214,218,"0.6 μm",K)+text(319,40,"1.5 μm",A)+text(398,116,"4 μm",D,13,"start");
  s+=line(180,185,249,185,K,1.3)+line(180,180,180,190,K,1.3)+line(249,180,249,190,K,1.3)+line(249,49,387,49,A,1.3);
  return pic(450,229,s,"沟道长度、漏区长度以及源漏与栅重叠的顶视图")
 });
})();
