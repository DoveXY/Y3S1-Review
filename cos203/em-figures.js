"use strict";
(()=>{
 const {paper,axis,soft,deg,log,log10,round,atan,acos,tan,pow,F,signed,scalar,rect,phase,polar,div,mul,turn,rad,X,R,O,frame,group,stroke,wire,ellipse,ring,tint,solid,arrow,arc,txt,head,badge,normal,axisXY,dial,bars,answer,field,simple,chart,device,node,port,plate,branch,schematic}=cos203Art;
 const e0=8.8541878128e-12,mu0=4*PI*1e-7,eta0=120*PI;
 const plane=(x,y,w,h,c)=>box(x,y,w,h,c,.1,5);
 const charge=(x,y,q,r=12)=>ring(x,y,r,q>0?C:B,1.7,paper)+txt(x,y+5,q>0?"+":"−",q>0?C:B,16);
 const plateRow=(q,y,w=300,x=250)=>plate(x,y,w,q>0?C:B)+range(9).map(i=>txt(x-w*.45+i*w*.1125,y+(q>0?-8:19),q>0?"+":"−",q>0?C:B,15)).join("");
 const lattice=(x0,y0,n,m,dx,dy,sign)=>range(n).map(i=>range(m).map(j=>normal(x0+i*dx,y0+j*dy,sign,D,5.5)).join("")).join("");
 const vlabels=(val,unit,places=2)=>F(val,places)+" "+unit;
 const circleField=(x,y,r,s,c=A)=>arc(x,y,r,-.15*PI,s*1.75*PI-.15*PI,c,1.7,true);
 const timeCtrl=R("相位 ωt",0,360,3,45,"°",true);
 const angleCtrl=X(R("夹角 θ",0,180,5,40,"°",true),0,90,180);

 define("em-scale",1,"一段线上的传播延迟","固定波速为 $2\\times10^8$ m/s。改变线长或频率，比较两端同一个零点到达的时间。",[
  R("线长",.5,5,.5,2," m"),R("频率",1,50,1,25," MHz")],(w,l,f)=>{
  const dt=l*5,T=1000/f,n=dt/T;
  const p=plot(w,205,[0,2.5],[-1.15,1.15],[0,.5,1,1.5,2,2.5],[-1,0,1],"t/T","始端正弦和延迟后的末端波形");
  p.rect(0,n,-1.08,1.08,C,.13);p.curve(t=>sin(TAU*t),A);p.curve(t=>sin(TAU*(t-n)),B,2.15,true);
  p.dot(0,0,A);p.dot(n,0,B);
  return p.end()+legend(["始端",A],["末端",B,true],["单程延迟",C])+answer(field("延迟",F(dt),"ns"),field("线长 / 波长",F(n,4)),field("落后",F(n*360)+"°"));
 });
 define("em-vectors",1,"投影、面积与叉乘顺序","让向量 b 相对正 x 轴转动。观察水平投影和阴影平行四边形的面积，交换顺序后再看叉积符号。",[
  X(R("向量夹角",0,360,5,60,"°",true),0,90,180,270,360),O("运算顺序","a 在前","b 在前")],(w,t,rev)=>{
  const a=t*deg,k=rev?-1:1,x=135,y=121,u=x+81*cos(a),v=y-81*sin(a);
  let s=dial(x,y,81,"x","y")+solid([[x,y],[x+81,y],[u+81,v],[u,v]],C,.18)+line(u,v,u,y,D,1.5,true)+line(u,v,u+81,v,C,1.3,true)+line(x+81,y,u+81,v,C,1.3,true);
  s+=arrow(x,y,x+81,y,K,2.2)+arrow(x,y,u,v,B)+line(x,y+7,u,y+7,A,3.8)+dot(x,y,K,2);
  s+=head(382,45,"单位向量")+txt(382,77,"点积  "+F(cos(a),3),A)+txt(382,106,"叉积 z 分量  "+F(k*sin(a),3),C);
  s+=abs(sin(a))<1e-8?txt(382,158,"无方向",D):normal(382,153,k*sin(a),C,16)+txt(382,198,k*sin(a)>0?"出纸面 +z":"入纸面 −z",C);
  return frame(238,s,"两个单位向量的平行投影与有向面积")+legend(["a",K],["b",B],["投影",A],["面积",C]);
 });
 define("em-basis",1,"柱坐标的两根轴会跟着转","保持向量 A 朝向不变。移动观察点，比较径向和切向投影，留意第二、三象限。",[
  X(R("方位角 φ",0,360,5,35,"°",true),0,90,180,270,360),R("固定向量方向",0,180,15,15,"°")],(w,t,b)=>{
  const a=t*deg,h=b*deg,x=146,y=128,[u,v]=rad(x,y,65,a),p=cos(h-a),q=sin(h-a),P=rad(u,v,46*p,a),Q=rad(u,v,46,h);
  let s=axisXY(x,y,110)+ring(x,y,65,G,1.6,paper,true)+line(x,y,u,v,axis,1.3,true)+arrow(u,v,...rad(u,v,45,a),A)+arrow(u,v,...rad(u,v,45,a+PI/2),B)+line(...P,...Q,C,1.5,true)+arrow(u,v,...Q,K,2.3)+dot(u,v,C,3.4);
  s+=head(377,51,"A 的局部分量")+bars([["Aᵣ",p,A,F(p,3)],["Aφ",q,B,F(q,3)]],{top:100,left:323,right:431,gap:48,lim:1})+txt(378,207,"Aᵣ² + Aφ² = 1",D);
  return frame(255,s,"柱坐标基向量在观察点处转动，固定向量保持方向")+legend(["径向",A],["方位方向",B],["固定向量 A",K]);
 });
 define("em-coulomb",2,"叠加两个点电荷的场","两源位于 $(\\pm1,0)$ m，电量绝对值均为 1 nC。移动观察点，寻找对称性造成的分量抵消。",[
  O("右侧电荷","正","负"),R("场点 x",-1.5,1.5,.1,0," m",true),R("场点 y",.5,1.9,.1,1," m")],(w,m,x,y)=>{
  const px=250+85*x,py=211-85*y;
  const e=(u,s)=>[x-u,y].map(a=>8.99*s*a/hypot(x-u,y)**3),a=e(-1,1),b=e(1,m?-1:1),z=a.map((v,i)=>v+b[i]),k=60/max(...[a,b,z].map(v=>hypot(...v)));
  let s=line(61,211,439,211,axis,1.2)+line(250,230,250,22,G)+line(165,211,px,py,D,1.1,true)+line(335,211,px,py,D,1.1,true)+charge(165,211,1)+charge(335,211,m?-1:1)+txt(165,243,"−1 m",D)+txt(335,243,"+1 m",D);
  for(const [v,c] of [[a,C],[b,B],[z,A]])s+=arrow(px,py,px+k*v[0],py-k*v[1],c,v===z?3:2);
  s+=dot(px,py,K,3);
  return frame(265,group(0,14,s),"两点电荷到场点的位移和电场叠加")+legend(["左侧贡献",C],["右侧贡献",B],["合场 · 箭长按当前图缩放",A])+answer(field("Eₓ",F(z[0]),"V/m"),field("Eᵧ",F(z[1]),"V/m"),field("|E|",F(hypot(...z)),"V/m"));
 });
 define("em-flux",2,"改变面的朝向，通量会反号","水平方向的电位移大小为 4 nC/m²，面积为 2 m²。从面中心伸出的箭头为法向。",[
  angleCtrl],(w,t)=>{
  const a=t*deg,q=cos(a),u=sin(a);
  let s=range(7).map(i=>arrow(39,36+28*i,461,36+28*i,A,1.4)).join("");
  s+=group(250,120,box(-6,-83,12,166,B,.16,3)+line(0,-82,0,82,B,3)+arrow(0,0,90,0,B),-t)+arc(250,120,32,0,a,C,2)+dot(250,120,K,2.6);
  return frame(240,s,"均匀电位移与可旋转开面的横截面")+legend(["D",A],["开面及其法向",B],["法向夹角",C])+answer(field("法向分量",F(4*q),"nC/m²"),field("有向通量",F(8*q),"nC"),abs(u-1)<1e-6?"沿面掠过":q>0?"从正面穿出":"反向穿过");
 });
 define("em-gauss",2,"高斯面该选球、圆柱还是薄盒","虚线代表闭合面。改变离源距离，比较哪些面有通量、通量分布如何改变。",[
  O("源","点电荷","无限长线","无限大平面"),R("距离 r",.5,2,.1,1," m",true)],(w,m,r)=>{
  const x=164,y=124,d=39*r;
  let s="",desc="",v=[1/r**2,1/r,1][m];
  if(!m){
   s=tint(x,y,d,B,.07)+ring(x,y,d,B,1.7,"none",true)+charge(x,y,1);
   for(const t of range(12).map(i=>i*PI/6))s+=arrow(...rad(x,y,15,t),...rad(x,y,d+23,t),A,1.6);
   desc="球面 · 4πr²";
  }else if(m===1){
   s=box(x-d,56,2*d,136,B,.07)+ellipse(x,56,d,14,B,1.5,"none",true)+ellipse(x,192,d,14,B,1.5,"none",true)+line(x,15,x,231,C,4);
   for(const k of [-1,1]){s+=line(x+k*d,56,x+k*d,192,B,1.7,true);for(const t of [79,109,139,169])s+=arrow(x+k*5,t,x+k*(d+24),t,A,1.7)}
   desc="侧面 · 2πrℓ";
  }else{
   s=box(x-75,y-d,150,2*d,B,.08)+line(32,y,302,y,C,4);
   for(const k of [-1,1]){s+=line(x-75,y+k*d,x+75,y+k*d,B,1.8,true)+line(x+75*k,y-d,x+75*k,y+d,B,1.4,true);for(const t of [109,146,183,220])s+=arrow(t,y+k*6,t,y+k*(d+23),A,1.7)}
   desc="两个端面 · 2A";
  }
  s+=head(395,70,desc,B)+txt(395,110,"相对于 r = 1 m",D)+badge(395,148,"E / E₁ = "+F(v),A,136)+txt(395,191,["平方反比","一次反比","不随距离变化"][m],K);
  return frame(248,s,"三种对称电荷分布的高斯面与场方向")+legend(["电荷",C],["高斯面",B,true],["场方向",A]);
 });
 define("em-sphere",2,"球内、球外分别包围多少电荷","总电荷固定，横轴为离球心距离与半径之比。阴影区域是球内部，实线为归一化场强。",[
  O("分布","绝缘实心球","导体球"),X(R("r / a",0,3,.05,.6,"",true),0,1,2,3)],(w,m,r)=>{
  const f=x=>x<1?(m?0:x):1/(x*x),q=x=>x<1?(m?0:x**3):1;
  const p=plot(w,222,[0,3],[-.07,1.13],[0,.5,1,1.5,2,2.5,3],[0,.5,1],"r/a","均匀带电球和导体球的归一化包围电荷及场强");
  p.rect(0,1,0,1.09,D,.09);
  if(m){p.seg(0,0,1,0,A,2.5);p.dot(1,0,A,3.5,true);p.dot(1,1,A,3.5)}
  p.curve(q,B,2,true,m?1:0);p.curve(f,A,2.5,false,m?1:0);p.seg(r,0,r,max(f(r),q(r)),C,1.4,true);p.dot(r,q(r),B,3.5);p.dot(r,f(r),A,3.6);
  return p.end()+legend(["E / E(a⁺)",A],["包围电荷比例",B,true])+answer(field("Q内 / Q",F(q(r),3)),field("E / E(a⁺)",F(f(r),3)),m&&r===1?"取外侧极限":r<1?"球内":"球面或球外");
 });
 define("em-work",3,"移动路径不改变静电功","在 $\\mathbf E=30\\hat{\\mathbf x}$ V/m 中，由 A 走到 B。实线可绕行，虚线直达。",[
  R("水平位移",-.4,.4,.05,.3," m"),R("绕行高度",0,.25,.05,.15," m"),O("电荷","+2 nC","−2 nC")],(w,x,y,q)=>{
  const bx=250+x*455,by=172-y*455;
  let s=range(5).map(i=>arrow(23,33+39*i,476,33+39*i,A,1.2)).join("");
  s+=stroke([[250,172],[250,by],[bx,by],[bx,172]],B,3.2)+line(250,172,bx,172,C,2.5,true)+dot(250,172,K)+dot(bx,172,K)+(abs(x)<.01?txt(250,211,"A = B",K):txt(250,211,"A",K)+txt(bx,211,"B",K));
  return frame(224,s,"电荷沿直线及绕行路径抵达同一终点")+legend(["均匀场",A],["折线",B],["直达",C,true])+answer(field("Vᴮ − Vᴬ",F(-30*x),"V"),field("两条路径的场功",F(60*x*(q?-1:1)),"nJ"),field("折线路程",F(abs(x)+2*y),"m"));
 });
 define("em-gradient",3,"从等势线读负梯度","示例电势为 $V=x^2+k y^2$。改变 k 或观察点，电场始终垂直于该点的等势线。",[
  R("系数 k",.5,3,.5,2),R("横坐标 x",-1.5,1.5,.25,1," m",true),R("纵坐标 y",-1,1,.25,.5," m")],(w,k,x,y)=>{
  const a=150,b=127,h=51,v=x*x+k*y*y,ex=-2*x,ey=-2*k*y,u=a+x*h,z=b-y*h;
  let s=axisXY(a,b,106);
  for(const t of [.2,.6,1,1.6,2.3,3.2,4])if(t/k<4.8)s+=ellipse(a,b,h*sqrt(t),h*sqrt(t/k),G,1.5);
  if(v>1e-7)s+=ellipse(a,b,h*sqrt(v),h*sqrt(v/k),B,2);
  s+=arrow(u,z,u+12*ex,z-12*ey,A,3)+dot(u,z,C,4)+head(390,67,"局部场强")+txt(390,103,"V = "+F(v)+" V",B)+txt(390,139,"Eₓ = "+F(ex)+" V/m",A)+txt(390,172,"Eᵧ = "+F(ey)+" V/m",A);
  return frame(255,s,"椭圆等势线与法向电场箭头")+legend(["等势线",B],["负梯度",A],["观察点",C]);
 });
 define("em-ampere",3,"安培圆穿过导线内部与外部","导线半径 1 cm，电流密度均匀，逆时针为正。截面中深色区域代表实际包围的导体面积。",[
  R("总电流",-8,8,1,4," A"),X(R("半径 r",0,2,.05,.7," cm",true),0,1,2)],(w,i,r)=>{
  const h=r===0?0:i*min(1,r*r)/(TAU*r*.01),s=tint(144,127,46,D,.12)+ring(144,127,46,D)+tint(144,127,46*min(r,1),C,.27)+(r>0?ring(144,127,46*r,B,1.5,"none",true):"")+(i!==0?normal(144,127,i,C):dot(144,127,D))+(r>.12&&i!==0?circleField(144,127,46*r,Math.sign(i)):"")+head(368,66,"截面与环流")+txt(368,106,"I 内 = "+F(i*min(1,r*r))+" A",C)+txt(368,143,"Hφ = "+F(h)+" A/m",A)+txt(368,183,"Bφ = "+F(mu0*h*1e6)+" μT",B);
  return frame(250,s,"均匀电流圆导线内外的安培环路")+legend(["导体半径",D],["积分圆",B,true],["磁场方向",A]);
 });
 define("em-lorentz",3,"带电粒子向哪一侧弯","粒子从图中下方或上方沿正 x 方向进入均匀磁场，图中轨道按相同尺度绘制。切换正负电荷或磁场方向。",[
  O("电荷","正","负"),O("磁场","出纸面","入纸面"),R("速率 v",1,4,.25,3," 单位"),R("磁场大小 B",1,4,.25,2," 单位"),R("转过角",0,360,5,60,"°",true)],(w,q,b,v,f,t)=>{
  const sign=(q===b)?1:-1,r=20*v/f,a=t*deg,x=174+r*sin(a),y=121-sign*r*cos(a);
  let s=lattice(24,22,10,7,33,33,b?-1:1)+ring(174,121,r,A,2.2)+line(x,y,174,121,D,1.2,true)+arrow(x,y,x+11*v*cos(a),y+sign*11*v*sin(a),B,2.7)+arrow(x,y,x-30*sin(a),y+sign*30*cos(a),C,2.7)+charge(x,y,q?-1:1,7.5);
  s+=head(414,64,"轨道半径")+txt(414,103,"r ∝ v / B",K)+badge(414,137,F(v/f,3)+" 倍",A,102)+txt(414,187,sign>0?"顺时针":"逆时针",D);
  return frame(246,s,"正负电荷在垂直磁场中的圆周轨迹")+legend(["速度",B],["磁力方向",C],["轨迹",A])+answer("半径以 v = B = 1 的轨道为基准，磁力不做功。");
 });
 define("em-wires",3,"两根平行导线的相互作用","截面中圆点为电流出纸面，叉号为入纸面。将右侧电流反向，比较中间区域的磁场和导线受力。",[
  O("电流","同向","反向"),R("两线距离",3,12,.5,7," cm"),R("两线电流大小",1,10,1,5," A")],(w,m,d,i)=>{
  const x=250-13*d,y=250+13*d,k=m?-1:1,force=mu0*i*i/(TAU*d*.01)*1e6;
  let s=line(x,198,y,198,axis,1.4,true)+txt(250,218,F(d)+" cm",D);
  for(const [u,z,h] of [[x,1,k],[y,k,-k]]){
   s+=circleField(u,106,34,z,B)+circleField(u,106,61,z,B)+normal(u,106,z,K,14)+arrow(u+16*h,106,u+h*(16+min(50,2.5*i*i/d+14)),106,C,3.2);
  }
  return frame(230,s,"两根长直导线的磁场环向与相互作用力")+legend(["磁场方向",B],["导线受力方向",C])+answer(m?"反向相斥":"同向相吸",field("F / ℓ",F(force,2),"μN/m"),m?"中点磁场相加":"中点磁场抵消");
 });
define("em-dipole",4,"偶极电势的远场近似","电荷量为 ±1 nC，间隔 d = 1 m。调大观察距离，比较两个点电荷电势的精确和与远场表达式。",[
  X(R("R / d",1,8,.25,2),1,4,8),X(R("极角 θ",0,180,5,45,"°",true),0,90,180)],(w,r,t)=>{
  const a=t*deg,E=8.99*(1/sqrt(r*r+.25-r*cos(a))-1/sqrt(r*r+.25+r*cos(a))),U=8.99*cos(a)/(r*r);
  const k=127/r,x=155,y=173,[u,v]=rad(x,y,127,a);
  let s=line(17,y,294,y,axis)+line(x-0.5*k,y,u,v,B,1.4,true)+line(x+0.5*k,y,u,v,C,1.4,true)+arrow(x,y,u,v,A,1.8)+charge(x-0.5*k,y,-1,max(5.5,min(11,k*.33)))+charge(x+0.5*k,y,1,max(5.5,min(11,k*.33)))+dot(u,v,A,3.5)+txt(u,v-12,"P",A)+arrow(108,212,202,212,K)+txt(155,232,"电偶极矩 p",K);
  s+=head(392,56,"电势 V")+txt(392,94,"精确  "+F(E,4)+" V",A)+txt(392,127,"近似  "+F(U,4)+" V",B)+txt(392,176,abs(E)<1e-10?"中垂面 · 都为零":"相对误差 "+F(abs(1-U/E)*100,2)+"%",D,13);
  return frame(244,s,"两个相反点电荷到场点的距离和电势对比");
 });
 define("em-moment",4,"小环磁矩、磁通与力矩","均匀磁场指向右方。改变磁矩与磁场的夹角，观察每匝磁通与力矩谁先达到最大。",[
  angleCtrl,R("匝数 N",10,80,5,30),R("电流",.5,4,.5,1," A")],(w,t,n,i)=>{
  const a=t*deg,m=n*i*.001,flux=.2*.001*cos(a),torque=m*.2*sin(a);
  let s=range(5).map(j=>arrow(18,35+j*42,267,35+j*42,B,1.3)).join("")+group(145,119,ellipse(0,0,14,75,C,2.3)+arrow(0,0,91,0,A,3),-t)+arc(145,119,32,0,a,C);
  s+=bars([["Φ",cos(a),B,F(flux*1e6)+" μWb"],["|τ|",sin(a),C,F(torque*1e3)+" mN·m"]],{top:85,left:307,right:396,gap:65,lim:1});
  return frame(242,s,"磁场和线圈法向的夹角决定磁通和受力矩")+legend(["外磁场 0.2 T",B],["磁矩方向",A],["线圈面 10 cm²",C])+answer(field("磁矩",F(m,3),"A·m²"),"条长按各自最大值归一化");
 });
 define("em-shell",4,"孤立导体球壳的内外壁感应电荷","点电荷位于球心。外圈粗环为金属，金属中的虚线高斯面必须包围零净电荷。",[
  R("中心电荷",-6,6,1,3," nC"),R("壳原有电荷",-5,5,1,-1," nC")],(w,q,h)=>{
  let s=ring(142,119,72,D,38)+tint(142,119,90,D,.08)+ring(142,119,72,paper,1.5,"none",true)+ring(142,119,53,D,1.8,paper)+(q===0?dot(142,119,D,3):charge(142,119,q));
  for(const [z,r] of [[-q,46],[h+q,100]])for(let i=0;i<abs(z);i++)s+=charge(...rad(142,119,r,TAU*i/abs(z)+PI/2),z,8);
  s+=head(369,49,"总电荷分配")+txt(369,88,"中心   "+signed(q)+" nC",K)+txt(369,124,"内壁   "+signed(-q)+" nC",B)+txt(369,160,"外壁   "+signed(h+q)+" nC",C)+txt(369,206,"金属内 E = 0",A);
  return frame(241,s,"空腔内电荷、内壁感应电荷与外壁电荷")+answer(field("内壁 + 外壁",F(h),"nC"),field("球外高斯面净电荷",F(q+h),"nC"));
 });
 define("em-polar",4,"插入介质前，电源断开了吗","各条的细竖线标出原始值。切换固定电荷和固定电压，比较场强、极板电荷与储能。",[
  O("约束","断开电源 · Q 固定","保留电源 · V 固定"),R("相对介电常数",1,6,.25,4)],(w,m,k)=>{
  const e=m?1:1/k,q=m?k:1,v=e,energy=q*v,values=[["C / C₀",k,A],["Q / Q₀",q,B],["E / E₀",e,C],["V / V₀",v,C],["W / W₀",energy,A]];
  let s=bars(values,{left:105,right:397,top:31,gap:39,lim:6})+line(105+292/6,15,105+292/6,204,K,1.2,true);
  return frame(220,s,"填满介质后各电量与原来的比值")+answer(m?"电源补充自由电荷，电压和场强固定。":"自由电荷不变，介质极化使电场减弱。");
 });
 const interfacePlot=(m,x,y,z,t,jn)=>{
  const k=97/max(hypot(x,y),hypot(z,t),1),u=133,v=117;
  let s=plane(15,12,234,103,A)+plane(15,117,234,104,B)+line(15,v,249,v,K,1.6)+arrow(u,18,u,216,D,1.5,true)+txt(239,34,"介质 1",D,13,"end")+txt(239,207,"介质 2",D,13,"end")+txt(119,213,"n",D,13);
  s+=arrow(u-x*k,v-y*k,u,v,A,2.9)+arrow(u,v,u+z*k,v+t*k,B,2.9)+line(u,v,u+z*k,v,C,1.5,true)+line(u+z*k,v,u+z*k,v+t*k,C,1.5,true);
  s+=head(370,39,m?"磁场 H · A/m":"电场 E · V/m")+txt(370,79,"1  (t, n) = ("+F(x)+", "+F(y)+")",A)+txt(370,113,"2  (t, n) = ("+F(z)+", "+F(t)+")",B)+txt(370,160,jn,C,13)+txt(370,198,"法向从 1 指向 2",D,13);
  return frame(236,s,"分界面两侧的切向和法向场分量")+legend(["介质 1",A],["介质 2",B],["投影",C,true]);
 };
 define("em-interface",5,"有面电荷的电场边界","取法向从上向下、切向向右。上层相对介电常数为 2，$E_{1n}=5$ V/m。面电荷用 $\\rho_s/\\epsilon_0$ 表示。",[
  R("下层 εᵣ₂",1,8,.5,4),R("E₁ₜ",0,8,1,3," V/m"),R("ρₛ / ε₀",-8,10,1,0," V/m")],(w,k,x,j)=>{
  const t=(10+j)/k;
  return interfacePlot(false,x,5,x,t,"(D₂ₙ − D₁ₙ) / ε₀ = "+F(j)+" V/m")+answer(field("θ₁",F(phase(5,x),1)+"°"),field("θ₂",F(phase(t,x),1)+"°"),field("面电荷",F(j*e0*1e12),"pC/m²"));
 });
 define("em-magnetic-boundary",5,"面电流怎样改变切向 H","取切向向右、法向向下、纸面向外为面电流正向。上层相对磁导率为 1，$H_1=(3,4)$ A/m。",[
  R("下层 μᵣ₂",1,6,.5,2),R("Jₛ（出纸面为正）",-5,5,.5,0," A/m")],(w,k,j)=>{
  const x=3+j,t=4/k;
  return interfacePlot(true,3,4,x,t,"H₂ₜ − H₁ₜ = "+F(j)+" A/m")+answer(field("B₁ₙ = B₂ₙ",F(4*mu0*1e6),"μT"),field("B₂ₜ",F(k*x*mu0*1e6),"μT"));
 });
 define("em-drift",5,"电子向左，传统电流为何向右","均匀电场沿导线轴向，设载流子浓度 $8.0\\times10^{28}$ m⁻³，电子质量取表中约值。滑动时间观察电子的平均漂移。",[
  R("电场 E",-.1,.1,.01,.04," V/m"),R("平均碰撞时间",5,40,5,25," fs"),R("时间",0,100,1,0," ms",true)],(w,e,t,time)=>{
  const v=-1.6e-19*e*t*1e-15/1e-30,sigma=8e28*1.6e-19**2*t*1e-15/1e-30,j=sigma*e;
  let s=box(35,69,430,96,B,.08,12)+line(35,69,465,69,B)+line(35,165,465,165,B);
  for(let i=0;i<11;i++)for(let k=0;k<3;k++){const x=48+mod(37*i+k*13+v*time*3300,404);s+=charge(x,87+30*k,-1,7.5)}
  s+=arrow(250,40,250+1810*e,40,C,3)+txt(43,44,"E",C)+arrow(250,196,250+j*2e-5,196,A,3)+txt(43,200,"J",A);
  return frame(222,s,"电子平均漂移、外电场和传统电流密度的方向")+answer(field("vᵈ",F(v*1e3,3),"mm/s"),field("σ",F(sigma/1e6),"MS/m"),field("J",F(j/1e6,3),"MA/m²"));
 });
 define("em-density",5,"截面电流密度的环形积分","电流密度为 $J_0[1-(r/a)^2]$。改变取样半径，比较局部电流密度和已包围的总电流。",[
  R("导线半径 a",1,5,.5,2," mm"),R("轴心 J₀",1,8,1,4," A/mm²"),X(R("取样半径 r / a",0,1,.02,.5,"",true),0,.5,1)],(w,a,j,u)=>{
  let s="";
  for(let i=40;i>0;i--)s+=tint(129,118,i*2.36,A,(1-(i/41)**2)*.065);
  s+=ring(129,118,95,G)+ring(129,118,u*95,C,2.3)+line(129,118,129+u*95,118,C,2)+dot(129,118,K,2.7);
  const frac=2*u*u-u**4,p=plot(248,195,[0,1],[0,1.08],[0,.5,1],[0,.5,1],"r/a","电流密度与包围电流");
  p.curve(x=>1-x*x,A);p.curve(x=>2*x*x-x**4,B);p.dot(u,1-u*u,A);p.dot(u,frac,B);
  s+=group(241,24,p.end().replace(/^<svg[^>]*>|<\/svg>$/g,""));
  return frame(232,s,"圆环截取半径和电流分布积分曲线")+legend(["J / J₀",A],["I 内 / I 总",B],["取样圆",C])+answer(field("J(r)",F(j*(1-u*u)),"A/mm²"),field("I 内",F(PI*a*a*j*frac/2),"A"),field("占总电流",F(frac*100)+"%"));
 });
 define("em-coating",6,"芯和镀层怎样分担电流","长 1 m，端电压为 10 mV，芯半径为 1 mm，芯材电导率为 58 MS/m。两端同时接触两种材料。",[
  R("外半径 b",1,2.5,.05,1.5," mm"),R("镀层电导率",1,65,1,35," MS/m")],(w,b,k)=>{
  const g1=58*PI,g2=k*PI*(b*b-1);
  const s=tint(128,118,b*38,B,.25)+ring(128,118,b*38,B,1.8)+ring(128,118,38,C,2,paper)+tint(128,118,38,C,.18)+txt(128,123,"芯",C)+head(363,48,"并行支路电导")+bars([["芯",g1,C,F(g1,1)+" S"],["镀层",g2,B,F(g2,1)+" S"]],{left:284,right:402,top:94,gap:43})+txt(363,189,"端电压相同",D);
  return frame(229,s,"芯和镀层的导电截面积及并联电导")+answer(field("R",F(1000/(g1+g2),3),"mΩ"),field("I",F(.01*(g1+g2)),"A"),field("镀层占比",F(100*g2/(g1+g2),1)+"%"));
 });
 define("em-geocap",6,"三种几何的电容","平行板面积为 100 cm²。同心球与同轴柱内半径为 5 mm，同轴柱长度为 0.5 m。改变相同的介质厚度。",[
  O("几何","平行板","同心球","同轴柱"),R("间距 d",1,10,.5,3," mm"),R("介质 εᵣ",1,6,.5,2)],(w,m,d,k)=>{
  const a=.005,b=a+d*.001,e=k*e0,c=[e*.01/(b-a),4*PI*e*a*b/(b-a),TAU*e*.5/log(b/a)][m];
  let s="",x=151,y=121,r=33+6.3*d;
  if(m===0){
   const g=24+5*d;s=plane(49,y-g,204,2*g,A)+plateRow(1,y-g,204,x)+plateRow(-1,y+g,204,x);
   for(const u of range(7))s+=arrow(70+u*27,y-g+7,70+u*27,y+g-7,A,1.6);
  }else{
   s=tint(x,y,r,A,.09)+ring(x,y,r,B,3)+ring(x,y,33,C,2.5,paper);
   for(let i=0;i<12;i++)s+=arrow(...rad(x,y,35,i*PI/6),...rad(x,y,r-2,i*PI/6),A,1.4);
   if(m===2)s+=normal(x,y,1,D,9);else s+=txt(x,y+5,"Q",C);
  }
  s+=head(381,68,["匀强场","球对称 · 截面","柱对称 · 截面"][m])+txt(381,111,["E 与位置无关","E ∝ 1 / r²","E ∝ 1 / r"][m],A)+badge(381,160,F(c*1e12)+" pF",B,143);
  return frame(243,s,"三种几何电容器内部的电场方向和电容值")+answer(field("电容",F(c*1e12,3),"pF"),field("1 V 时 Q",F(c*1e12,3),"pC"));
 });
 define("em-mixed",6,"相同材料比例，沿厚度还是按面积分层","介质 1 的相对介电常数为 1。切换两层的排列方式，比较等效电容与介质 1 所承担的电压。",[
  O("排列","沿厚度","按面积"),R("介质 2 的 εᵣ",1,8,.5,4),R("介质 1 占比",10,90,5,50,"%")],(w,m,k,p)=>{
  const f=p/100,ratio=m?f+(1-f)*k:1/(f+(1-f)/k),v=m?1:f*ratio;
  let s=plateRow(1,44,334)+plateRow(-1,180,334)+box(83,46,m?334*f:334,m?132:132*f,C,.15)+box(m?83+334*f:83,m?46:46+132*f,m?334*(1-f):334,m?132:132*(1-f),B,.16);
  for(let i=0;i<8;i++)s+=arrow(106+41*i,56,106+41*i,168,A,1.3);
  s+=m?line(83+334*f,44,83+334*f,180,D,1.4,true):line(83,46+132*f,417,46+132*f,D,1.4,true);
  return frame(216,s,"沿电场方向或横向分开的两种平行板介质排列")+legend(["介质 1",C],["介质 2",B],["场方向",A])+answer(field("C / C₀",F(ratio,3)),field("V₁ / V",F(v,3)),m?"两块承受同一电压":"两层法向 D 相同");
 });
 define("em-sharing",6,"并联后电荷守恒，能量去了哪里","两只电容按标定的相同端子相连，初始电压可正可负。先预测最终电压符号，再核对能量差。",[
  R("C₁",1,6,1,2," μF"),R("C₂",1,6,1,2," μF"),R("V₁",-6,6,.5,6," V"),R("V₂",-6,6,.5,0," V")],(w,a,b,u,v)=>{
  const q=a*u+b*v,z=q/(a+b),ei=.5*(a*u*u+b*v*v),ef=.5*(a+b)*z*z;
  const s=bars([["Q₁",a*u,C,F(a*u)+" μC"],["Q₂",b*v,B,F(b*v)+" μC"],["Q₁′",a*z,C,F(a*z)+" μC"],["Q₂′",b*z,B,F(b*z)+" μC"]],{top:31,left:77,right:382,gap:47})+line(44,101,462,101,G,1.3,true)+txt(250,216,"上 · 连接前　　　下 · 连接后",D,13);
  return frame(232,s,"并联前后两只电容的有符号电荷分配")+answer(field("最终电压",F(z,3),"V"),field("初始储能",F(ei),"μJ"),field("最终储能",F(ef),"μJ"),field("耗散",F(ei-ef),"μJ"));
 });
define("em-faraday",7,"穿过线圈的磁通与感应电动势","每匝面积 20 cm²，磁场沿法向作余弦变化，峰值 0.2 T。两条曲线分别按自身峰值归一化。",[
  R("匝数",1,100,1,50),R("频率",10,100,5,50," Hz"),timeCtrl],(w,n,f,t)=>{
  const x=t/360,e=TAU*f*n*.002*.2;
  return simple(w,{title:"每匝磁通和感应电动势相差四分之一周期",unit:"t/T",xt:[0,.25,.5,.75,1],lines:[[u=>cos(TAU*u),B],[u=>sin(TAU*u),A]],marks:[[x,cos(TAU*x),B],[x,sin(TAU*x),A]]})+legend(["Φ / Φₘ",B],["e / eₘ",A])+answer(field("每匝 Φ",F(400*cos(t*deg)),"μWb"),field("磁链",F(n*.4*cos(t*deg)),"mWb·turn"),field("e",F(e*sin(t*deg),3),"V"));
 });
 define("em-rail",7,"滑动杆的极性与机械功率","导轨间距 0.4 m，总电阻 2 Ω。磁场垂直纸面，正速度向右，沿逆时针为正绕向。",[
  O("磁场","出纸面","入纸面"),R("磁场大小",.1,1,.1,.5," T"),R("速度",-5,5,.5,3," m/s")],(w,b,B0,v)=>{
  const e=(b?1:-1)*B0*.4*v,i=e/2,sig=Math.sign(e);
  let s=box(69,57,249,128,B,.08)+lattice(93,77,6,3,39,43,b?-1:1)+wire([449,57],[69,57])+wire([69,185],[449,185])+device(69,57,69,185,"R")+txt(38,126,"2 Ω")+line(318,48,318,194,C,6);
  if(e!==0)s+=txt(318,35,sig>0?"+":"−",C,20)+txt(318,219,sig<0?"+":"−",C,20)+arrow(345,119,345,119-sig*52,A,2.8)+arrow(318,42,318+22*v,42,K,2.5)+txt(318+Math.sign(v)*max(27,11*abs(v)),24,"v",K);
  return frame(231,s,"导轨上的滑杆、电阻和垂直纸面的磁场")+legend(["滑杆",C],["杆中电流",A],["速度",K])+answer(field("有向 e",F(e),"V"),field("I",F(i),"A"),field("外力功率",F(2*i*i,3),"W"));
 });
 define("em-displacement",7,"引线电流与板间位移电流","圆板电容 4 nF，板间场均匀。默认电压在 6 μs 内从 2 V 线性升至 8 V。可改变斜率，虚线为取样圆。",[
  X(R("r / a",0,1.5,.05,.6,"",true),0,.5,1,1.5),R("电压变化率",-.5,2,.1,1," V/μs")],(w,u,k)=>{
  const i=4*k,p=min(1,u*u);
  let s=tint(142,121,70,C,.11)+ring(142,121,70,C,2)+tint(142,121,70*min(u,1),A,.25)+ring(142,121,u*70,B,1.8,"none",true);
  for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(hypot(x,y)<2.8&&i!==0)s+=normal(142+24*x,121+24*y,i,hypot(x,y)*24<=70*u?A:D,5);
  s+=head(375,57,"截取的位移电流")+bars([["总计",i,C,F(i)+" mA"],["圆内",p*i,A,F(p*i)+" mA"]],{left:306,right:406,top:106,gap:51})+txt(375,208,"面积占比  "+F(100*p,1)+"%",D);
  return frame(244,s,"圆形电容板内的位移电流和取样圆的覆盖面积")+answer(field("引线 I",F(i),"mA"),field("环流 ∮H·dℓ",F(p*i,3),"mA"),u>1?"超出板缘，忽略边缘场":"电流随有效面积增加");
 });
 define("em-solenoid",7,"匝数在磁场和磁链中各出现一次","长螺线管长 25 cm，截面积 4 cm²，空气芯，一次电流 1 A。二次绕组链接全部主磁通，图示匝数按比例简化。",[
  R("一次匝数",100,600,50,300),R("二次匝数",50,400,50,100)],(w,n,m)=>{
  const f=mu0*n*.0004/.25;
  let s=box(68,82,365,80,A,.07,24)+ellipse(68,122,17,41,D)+ellipse(433,122,17,41,D)+line(68,81,433,81,G)+line(68,163,433,163,G);
  for(const x of dots(72,430,n/25))s+=ellipse(x,122,14,49,B,1.35);
  for(const x of dots(174,324,m/25))s+=ellipse(x,122,19,63,C,2);
  for(const y of [105,122,139])s+=arrow(30,y,472,y,A,1.95);
  s+=head(250,31,"N₂ = "+m,C)+head(250,214,"N₁ = "+n,B);
  return frame(235,s,"长螺线管主磁通与套在外部的二次绕组")+answer(field("每匝 Φ",F(f*1e6,3),"μWb"),field("L₁",F(n*f*1e6),"μH"),field("M",F(m*f*1e6),"μH"));
 });
 define("em-coax-inductance",7,"同轴线要选哪一个磁通面","轴向长度取 1 m，内半径 1 mm，介质为空气。切换曲面，检查磁场与面法向的夹角。",[
  O("取面","径向 × 轴向","横截面"),R("外半径 b",2,9,.5,4," mm"),R("电流 I",1,8,1,2," A")],(w,m,b,i)=>{
  const r=9*b+10,g=(x,t)=>[x+25*cos(t),122-r*sin(t)],f=mu0/TAU*log(b);
  let s=ellipse(106,122,25,r,D,1.3)+line(106,122-r,398,122-r,D,1.5)+line(106,122+r,398,122+r,D,1.5)+line(106,122,401,122,K,7)+ellipse(398,122,25,r,D,1.3)+arrow(110,122,446,122,B,2.4);
  if(m)s+=ellipse(398,122,25,r,C,2,C)+ellipse(398,122,9,8,K,1,K);
  else s+=box(106,122-r,292,r-4,C,.33)+line(106,122-r,106,118,C,1.7)+line(398,122-r,398,118,C,1.7);
  for(const x of [144,239,335]){const p=dots(.15,5.7,68).map(t=>g(x,t));s+=stroke(p,A,2)+arrow(...p.at(-5),...p.at(-1),A,1.9)}
  return frame(242,s,"沿轴线绕行的磁场与可切换的积分曲面")+legend(["轴向电流",B],["环绕磁场",A],["所选面",C])+answer(field("所选面磁通量大小",F(m?0:f*i*1e6,3),"μWb"),m?"此面不能用来求外电感":field("外电感 L′",F(f*1e6,3),"μH/m"));
 });
 define("em-phasor",8,"相量转一圈，实轴投影走过一个周期","场的峰值为 1。看空间相位如何改变某一点的初相，再播放时间相位。",[
  R("位置 z / λ",0,1,.05,.25),timeCtrl],(w,u,t)=>{
  const th=TAU*(t/360-u),x=126,y=119,a=rad(x,y,82,th),z=cos(th);
  let s=dial(x,y,82)+arrow(x,y,...a,B,2.6)+line(...a,a[0],y,C,1.5,true)+line(x,y,a[0],y,A,3.7)+dot(...a,B);
  const p=plot(249,210,[0,1],[-1.1,1.1],[0,.5,1],[-1,0,1],"t/T","波形");
  p.curve(v=>cos(TAU*(v-u)),A);p.dot(t/360,z,C,4);
  s+=group(247,13,p.end().replace(/^<svg[^>]*>|<\/svg>$/g,""));
  return frame(240,s,"复平面旋转相量与实部时间曲线")+legend(["瞬时旋转向量",B],["实部",A],["当前时刻",C])+answer(field("相位",F(t-360*u)+"°"),field("E / Eₘ",F(z,3)));
 });
 define("em-incidence",8,"把功率密度投影到接收面","功率流向右，正法线从接收面中心伸出。从正入射转到掠射，比较功率读数。",[
  angleCtrl,R("功率密度 S",5,60,5,20," W/m²"),R("接收面积",10,100,5,50," cm²")],(w,t,p,a)=>{
  const c=cos(t*deg),l=8*sqrt(a);
  let s=range(7).map(i=>arrow(32,32+29*i,462,32+29*i,A,1.35)).join("");
  s+=group(259,119,line(0,-l,0,l,K,4)+arrow(0,0,99,0,B,2.7),-t)+arc(259,119,34,0,t*deg,C,1.8)+line(106,119-l*c,106,119+l*c,C,5);
  return frame(238,s,"表面法向和沿能流方向看到的投影面积")+legend(["S",A],["法向",B],["投影范围",C])+answer(field("有向投影",F(a*c),"cm²"),field("有向功率",F(p*a*c/10),"mW"),abs(c)<1e-8?"掠射":c>0?"沿正法向通过":"沿负法向通过");
 });
 define("em-cap-power",8,"线性升压时的输入功率面积","固定 4 nF 电容，在 6 μs 内从初始值线性升至 8 V。移动时刻，对比梯形面积与储能变化。",[
  R("初始电压",0,7,1,2," V"),R("经过时间",0,6,.1,4," μs",true)],(w,u,t)=>{
  const i=4*(8-u)/6,f=x=>i*(u+(8-u)*x/6),y=f(t),e=.5*(f(0)+y)*t;
  const p=plot(w,222,[0,6],[0,47],[0,1,2,3,4,5,6],[0,10,20,30,40],"μs","电容充电功率随时间变化，阴影为累计能量");
  p.add(solid([p.F(0,0),p.F(0,f(0)),p.F(t,y),p.F(t,0)],A,.18));p.curve(f,A);p.seg(t,0,t,y,C,1.6,true);p.dot(t,y,C);
  return p.end()+legend(["输入功率 mW",A],["当前时刻",C])+answer(field("I",F(i,3),"mA"),field("P(t)",F(y),"mW"),field("输入能量",F(e),"nJ"),field("ΔW",F(2*((u+(8-u)*t/6)**2-u*u)),"nJ"));
 });
 define("em-average",8,"瞬时场相乘，平均后留下什么","电场与磁场在空间相互垂直，各取单位峰值。改变两者时间相位差，观察瞬时功率中的两倍频项。",[
  X(R("相位差 δ",0,180,5,30,"°"),0,90,180),timeCtrl],(w,d,t)=>{
  const f=x=>cos(TAU*x),g=x=>cos(TAU*x-d*deg),p=x=>f(x)*g(x),m=cos(d*deg)/2;
  return simple(w,{title:"正弦场、瞬时功率及时间平均功率",unit:"t/T",xt:[0,.25,.5,.75,1],lines:[[f,B,1.4,true],[g,C,1.4,true],[p,A,2.8],[()=>m,K,1.55,true]],marks:[[t/360,p(t/360),C]]})+legend(["E",B,true],["H",C,true],["瞬时 S",A],["平均 S",K,true])+answer(field("S(t)",F(p(t/360),3),"W/m²"),field("平均",F(m,3),"W/m²"));
 });
 define("em-travel",8,"看同一波峰向哪里走","100 MHz 均匀平面波沿 z 传播，电场沿 x，介质无损且非磁性。播放时间，观察 Eₓ 和 ηHᵧ 的相对符号。同一波峰用点标出。",[
  O("传播方向","+z","−z"),R("相对介电常数",1,9,.5,4),timeCtrl],(w,m,e,t)=>{
  const k=m?-1:1,l=3/sqrt(e),v=3e8/sqrt(e),eta=eta0/sqrt(e),f=x=>cos(t*deg-k*TAU*x/l),g=x=>k*f(x);
  return simple(w,{xlim:[0,6],xt:[0,1,2,3,4,5,6],title:"不同传播方向下的电场和磁场瞬时空间分布",unit:"z/m",lines:[[f,A,3.4],[g,B,1.9,true]],marks:[[(m?1-t/360:t/360)*l,1,C,false]],n:380})+legend(["Eₓ",A],["ηHᵧ",B,true],["波峰",C])+answer(field("λ",F(l,3),"m"),field("uₚ",F(v/1e8,3)+" × 10⁸","m/s"),field("η",F(eta,1),"Ω"),m?"Eₓ 与 Hᵧ 分量反号，能流沿 −z":"Eₓ 与 Hᵧ 分量同号，能流沿 +z");
 });
 define("em-pulse",8,"有限脉冲的延迟和能量","真空中传播，接收面积 0.1 m²，脉冲总长 20 ns。切换波形，再改变传播距离。",[
  O("源脉冲","矩形","双极性","三角形"),R("距离",0,12,.3,3," m",true),R("峰值",50,500,25,200," V/m"),whenMode([2],R("峰值时刻",2,18,1,8," ns"))],(w,m,d,v,a)=>{
  const t=d/.3,pv=.1*v*v/eta0,pts=[[[0,0],[0,1],[20,1],[20,0]],[[0,0],[0,1],[10,1],[10,-1],[20,-1],[20,0]],[[0,0],[a,1],[20,0]]][m];
  const p=plot(w,220,[-2,62],[-1.15,1.18],[0,10,20,30,40,50,60],[-1,0,1],"ns","发射和接收电场以及接收瞬时功率");
  let points=m===2?dots(0,20,120).map(x=>[x+t,(x<a?x/a:(20-x)/(20-a))**2]):[[t,0],[t,1],[20+t,1],[20+t,0]];
  p.add(solid(points.map(([x,y])=>p.F(x,y)),C,.22));p.path(points,C,3.3);p.path(pts,D,1.6,true);p.path(pts.map(([x,y])=>[x+t,y]),B,1.8,true);
  return p.end()+legend(["源端 E",D,true],["接收 E",B,true],["接收功率",C])+answer(field("延迟",F(t),"ns"),field("长度",6,"m"),field("峰值功率",F(pv),"W"),field("能量",F(pv*20/(m===2?3:1)),"nJ"),"纵轴按各自峰值归一化");
 });
 define("em-coax-power",9,"同轴横截面中一半功率藏在哪里","内半径 1 mm，线电压 12 V，电流 2 A。选择环带的外边缘，观察累计功率比例曲线。",[
  R("外半径 b",2,10,.5,9," mm"),R("取样点在间隙中的比例",0,100,1,25,"%",true)],(w,b,t)=>{
  const r=1+(b-1)*t/100,u=log(r)/log(b),k=99/b;
  let s=tint(123,119,99,D,.09)+ring(123,119,99,D,2.5)+tint(123,119,k*r,A,.24)+ring(123,119,k*r,A,1.6)+ring(123,119,k,K,1.6,paper)+normal(123,119,1,K,6)+ring(123,119,k*sqrt(b),C,1.7,"none",true);
  const p=plot(252,198,[1,b],[0,1.05],[1,[sqrt(b),"√ab"],b],[0,.5,1],"mm","累计功率曲线");
  p.curve(x=>log(x)/log(b),A);p.seg(1,.5,sqrt(b),.5,C,1.5,true);p.dot(sqrt(b),.5,C);p.dot(r,u,A);
  s+=group(242,19,p.end().replace(/^<svg[^>]*>|<\/svg>$/g,""));
  return frame(240,s,"由内芯起算的环带和累计功率比例")+legend(["所选环带",A],["一半功率半径",C,true])+answer(field("r",F(r),"mm"),field("占比",F(100*u,1)+"%"),field("P 内",F(24*u),"W"),field("半功率半径",F(sqrt(b)),"mm"));
 });
 define("em-segment",9,"把单位长度参数变成一小段电路","每米有 0.2 Ω、250 nH、1 μS 和 100 pF。改变片段长度，检查串联和并联元件的值。",[
  R("片段 Δz",1,30,1,10," cm")],(w,l)=>{
  const s=branch(42,62,161,62,"R","R′ Δz",103,37,C)+branch(161,62,269,62,"L","L′ Δz",214,37,B)+wire([269,62],[460,62])+wire([42,190],[460,190])+branch(313,62,313,190,"R","G′ Δz",272,130,C)+branch(397,62,397,190,"C","C′ Δz",441,130,B)+node(313,62)+node(397,62)+node(313,190)+node(397,190)+port(42,62)+port(42,190)+port(460,62)+port(460,190)+arrow(41,95,110,95,A)+txt(76,119,"I(z)",A)+txt(72,159,"V(z)",D)+txt(426,37,"I(z + Δz)",A,13)+arrow(404,48,458,48,A);
  return frame(218,s,"传输线的单位长度串联阻抗和并联导纳")+answer(field("R",F(2*l),"mΩ"),field("L",F(2.5*l),"nH"),field("G",F(10*l),"nS"),field("C",F(l),"pF"));
 });
 define("em-line",9,"特性阻抗看比值，波速看乘积","选择每米电感、电容和频率。图示 2 m 无损线的相位分布，曲线最大值归一为 1。",[
  R("L′",200,600,10,360," nH/m"),R("C′",60,180,5,100," pF/m"),R("频率",10,200,10,50," MHz"),timeCtrl],(w,l,c,f,t)=>{
  const v=1/sqrt(l*c*1e-21),z=sqrt(l/c*1000),b=TAU*f*1e6/v;
  return simple(w,{xlim:[0,2],xt:[0,.5,1,1.5,2],unit:"z/m",title:"无损线上的正向电压波",lines:[[x=>cos(t*deg-b*x),A]],marks:[[0,cos(t*deg),B,false],[2,cos(t*deg-2*b),C,false]]})+legend(["输入",B],["输出",C])+answer(field("Z₀",F(z),"Ω"),field("uₚ",F(v/1e8,3)+" × 10⁸","m/s"),field("β",F(b,3),"rad/m"),field("单程延迟",F(2e9/v),"ns"));
 });
 define("em-loss",9,"有损线上的幅度与功率衰减","L′ = 250 nH/m，C′ = 100 pF/m，f = 100 MHz。把精确衰减常数与低损耗展开结果并排比较。",[
  R("R′",0,20,.5,5," Ω/m"),R("G′",0,20,.5,2," mS/m"),R("观测距离",0,15,.25,5," m")],(w,r,g,l)=>{
  const x=TAU*1e8*250e-9,y=TAU*1e8*100e-12,h=g*.001,a=r*h-x*y,b=r*y+x*h,m=hypot(a,b),beta=sqrt((m-a)/2),alpha=b/(2*beta),app=.5*(r/50+h*50);
  return simple(w,{xlim:[0,15],xt:[0,3,6,9,12,15],ylim:[-.05,1.06],yt:[0,.5,1],unit:"m",title:"有耗传输线沿程幅度与功率比例",lines:[[x=>exp(-alpha*x),A,2.5],[x=>exp(-2*alpha*x),B,2.5,true]],marks:[[l,exp(-alpha*l),A],[l,exp(-2*alpha*l),B]]})+legend(["幅度比",A],["功率比",B,true])+answer(field("α",F(alpha,5),"Np/m"),field("α 近似",F(app,5),"Np/m"),field("接收功率比",F(100*exp(-2*alpha*l),2)+"%"),field("两损耗比上限",F(max(r/x,h/y),3)));
 });
 define("em-reflection",9,"在负载端合成入射波与反射波","特性阻抗 50 Ω。线的右端是负载，横轴是以波长为单位的有向位置。观察终端电压和驻波包络。",[
  O("负载","纯电阻","短路","开路","匹配"),whenMode([0],X(R("负载电阻",0,200,5,100," Ω"),0,50,100,200)),timeCtrl],(w,m,r,t)=>{
  const g=[(r-50)/(r+50),-1,1,0][m],i=x=>cos(t*deg-TAU*x),b=x=>g*cos(t*deg+TAU*x),p=x=>i(x)+b(x),env=x=>sqrt(max(0,1+g*g+2*g*cos(2*TAU*x)));
  return simple(w,{xlim:[-1,0],xt:[-1,-.75,-.5,-.25,0],ylim:[-2.15,2.15],yt:[-2,-1,0,1,2],unit:"z/λ",title:"入射波和反射波在负载处的叠加",lines:[[env,D,1.3,true],[x=>-env(x),D,1.3,true],[i,B,1.6],[b,C,1.6],[p,A,2.8]],marks:[[0,p(0),K,false]]})+legend(["入射",B],["反射",C],["总电压",A],["包络",D,true])+answer(field("Γ",F(g,3)),field("反射功率",F(100*g*g,2)+"%"),field("负载吸收",F(100*(1-g*g),2)+"%"));
 });
})();
(()=>{
 const {paper,axis,txt,head,arrow,schematic,ring,stroke,tint,wire,normal,plate,device,port,ellipse,rad}=cos203Art;
 const sign=(x,y,t,col)=>ring(x,y,13,col,1.6,paper)+txt(x,y+5,t,col,17);
 const Q=(id,title,h,s,guide)=>schematic(title,h,s,guide,"qem-"+id);
 const measure=(x,y,r,v,c=A)=>arrow(x,y,x+r,y,c,1.6)+txt(x+r/2,y-9,v,c,13);
 Q(1,"两点电荷与中垂线上的观察点",234,
  arrow(57,171,457,171,axis,1.3)+arrow(250,211,250,14,axis,1.3)+txt(461,192,"x",D)+txt(271,24,"y",D)+line(145,171,250,31,D,1.4,true)+line(355,171,250,31,D,1.4,true)+sign(145,171,"−",B)+sign(355,171,"+",C)+dot(250,31,A,4)+txt(267,49,"P",A)+txt(145,211,"−5 nC",B)+txt(355,211,"+5 nC",C)+txt(198,158,"0.3 m",D,12)+txt(304,158,"0.3 m",D,12)+txt(225,108,"0.4 m",D,12),"两电荷均在 x 轴上，P 位于正 y 轴。虚线标出两段源点到场点的距离。");
 Q(2,"均匀带电球与孤立金属壳",244,
  ring(158,121,90,D,20)+ring(158,121,40,C,1.7)+tint(158,121,40,C,.17)+dot(158,121,K)+measure(158,121,40,"a",C)+arrow(158,121,158,41,B,1.5)+txt(146,63,"b",B)+arrow(158,121,87.29,191.71,A,1.5)+txt(108,151,"c",A)+head(374,56,"球心相同")+txt(374,97,"a = 2 cm",C)+txt(374,130,"b = 4 cm",B)+txt(374,163,"c = 5 cm",A)+txt(374,202,"外环 · 金属壳",D,13),"图示为球结构过球心的截面，三个半径均从同一球心量起。");
 Q(3,"沿 z 轴的两条平行电流",214,
  arrow(50,115,461,115,axis,1.4)+txt(457,137,"x",D)+arrow(107,186,107,19,axis,1.4)+txt(125,26,"y",D)+tint(107,115,58,A,.12)+ring(107,115,58,A,1.6)+normal(107,115,1,A,10)+dot(136,115,B,3)+txt(136,96,"P₁",B)+normal(397,115,-1,C,11)+txt(397,90,"P₂",C)+txt(107,201,"8 A",A)+txt(397,159,"3 A",C)+line(107,46,397,46,D,1,true)+txt(252,33,"20 mm",D),"横截面中，圆点代表出纸面，叉号代表入纸面。P₁ 与轴线相距 2 mm。");
 Q(4,"两种介质与法向约定",225,
  box(27,20,446,92,B,.09)+box(27,112,446,92,A,.09)+line(27,112,473,112,K,1.75)+arrow(152,182,152,38,C,2.3)+txt(173,42,"+z",C)+arrow(152,112,316,112,K,2.1)+txt(331,101,"+x",K)+normal(152,112,-1,D,9)+txt(117,104,"+y",D)+head(334,53,"介质 2",B)+txt(334,83,"εᵣ₂ = 5     μᵣ₂ = 4",B)+head(334,151,"介质 1",A)+txt(334,181,"εᵣ₁ = 2     μᵣ₁ = 1",A)+txt(98,163,"n₁₂",C),"截面为 xz 平面，正 y 指入纸面。法向由区域 1 指向区域 2。");
 Q(5,"圆柱导体的横截面",227,
  tint(143,113,98,B,.09)+ring(143,113,98,B,1.8)+ring(143,113,58,C,9)+normal(143,113,1,K,7)+arrow(153,113,196,113,C,2)+txt(176,102,"r",C)+arrow(143,122,143,211,B,1.6)+txt(162,193,"a",B)+head(365,69,"半径 a = 2 mm")+txt(365,111,"电流沿 +z 方向",A)+txt(365,152,"环带的厚度 dr",C),"电导率仅随半径变化，同一圆环上的电流密度大小相同。");
 Q(6,"两层介质沿厚度排列",228,
  box(82,44,336,48,C,.15)+box(82,92,336,96,B,.13)+plate(250,44,336,K)+plate(250,188,336,K)+line(82,92,418,92,D,1.6,true)+txt(249,28,"正极板",K)+txt(249,214,"负极板",K)+txt(250,73,"εᵣ₁ = 2",C,16)+txt(250,148,"εᵣ₂ = 8",B,16)+txt(452,73,"1 mm",C,13)+txt(452,148,"2 mm",B,13),"两层介质与极板面积相同，虚线为两层的界面。");
 let rail=wire([440,55],[71,55])+wire([71,182],[440,182])+device(71,55,71,182,"R")+txt(38,123,"4 Ω")+line(312,46,312,191,C,6)+arrow(328,117,426,117,A,2.5)+txt(376,101,"2 m/s",A);
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)rail+=normal(103+45*i,79+j*39,1,D,5);
 Q(8,"处于时变磁场中的滑动杆",225,rail+txt(190,33,"B(t) · 出纸面",D)+txt(190,211,"x(t)",C)+txt(431,153,"0.2 m",D),"竖直金属杆与导轨保持接触，向右运动。回路的面积随杆的位置改变。");
 let cap=ellipse(239,69,149,32,B,1.9,paper)+ellipse(239,159,149,32,C,1.9,paper)+wire([239,9],[239,69])+wire([239,159],[239,219])+line(90,69,90,159,D,1.25,true)+line(388,69,388,159,D,1.25,true)+ellipse(239,116,74.5,16,A,1.8,"none",true);
 cap+=measure(239,69,149,"a",B)+arrow(437,156,437,72,A,2.2)+txt(459,112,"+z",A)+txt(55,119,"d",D)+txt(221,123,"r = a/2",A,12)+txt(135,71,"−",B,18)+txt(135,165,"+",C,18);
 Q(9,"圆形平行板的侧视示意",230,cap,"板间场沿正 z。中央虚线椭圆为磁场积分路径，两极板边缘之间的虚线为侧面轮廓。");
 const f=plot(480,217,[-2,21],[-80,144],[0,6,12,18],[-60,0,60,120],"ns","源端双极性电场脉冲，纵轴单位 V/m");
 f.path([[-2,0],[0,0],[0,120],[6,120],[6,-60],[18,-60],[18,0],[21,0]],B,2.5);
 staticFig("qem-11","源端电场的分段脉冲","纵轴为电场，单位 V/m。横轴以源端脉冲开始为零时刻。",()=>f.end().replace('class="plot"','class="plot" style="max-width:480px"'));
 Q(12,"同轴线的介质环带",236,
  ring(140,119,96,K,4)+tint(140,119,96,B,.08)+tint(140,119,48,C,.17)+ring(140,119,48,C,1.8,"none",true)+ring(140,119,24,K,2,paper)+normal(140,119,1,K,8)+head(365,48,"内外导体间")+txt(365,87,"a = 1 mm",K)+txt(365,121,"取样半径 = 2 mm",C)+txt(365,155,"b = 4 mm",K)+txt(365,190,"εᵣ = 4     μᵣ = 1",B),"着色圆环从芯线外缘开始，到虚线处为止。电压波沿正 z 入射。");
})();
