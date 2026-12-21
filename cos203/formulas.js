"use strict";

// Page numbers refer to the seven-page Equation List accompanying this course.
sheet(String.raw`
1¦公式表页码、方向与坐标¦Equation List & vectors¦Equation List pp. 1–7 · L01–L03¦单位 矢量 点积 叉积 面积元 散度 梯度 旋度 坐标变换 数量级
**表列**指七页版 Equation List 有对应关系，**推得**指还要结合几何、初值或代数，**另记**指需要从课堂方法中补上。题面另给常量时采用题面数值。
#按英文关键词找页码¦Equation List · pp. 1–7
|页¦在表上找什么¦动笔前补什么
|1¦Electrostatics、Steady Current¦[高斯面的选择](#ref/2)、[边界法向](#ref/3)、[电容约束](#ref/4)
|2¦Magnetostatics、Electromagnetic Fields¦[磁力与环流](#ref/3)、[回路正向](#ref/5)、[点端约定](#ref/11)
|3¦Maxwell、Uniform Plane Wave、Pulse¦[积分曲面](#ref/5)、[场和能量的方向](#ref/6)
|4¦Propagation、Transmission Line、Transient¦[特性阻抗](#ref/6)、[阻尼与初值](#ref/8)
|5¦Frequency、Two-port、Power、Three-phase¦[输出量](#ref/7)、[端口方向](#ref/9)、[相序与共轭](#ref/10)
|6¦Annular Area、Unit Vectors、Transformation¦方位角象限、圆环与柱面之别
|7¦Gradient、Divergence、Curl¦先认标量还是向量，再选坐标系
#常数与量纲¦表 pp. 1–5 · L01 · p.6
|表列常量¦本课常用近似
|真空介电常数 $\epsilon_0$¦$8.854\times10^{-12}$ F/m
|真空磁导率 $\mu_0$¦$4\pi\times10^{-7}$ H/m
|真空相速与波阻抗¦$3.00\times10^8$ m/s，$120\pi\approx377$ Ω
|电子电荷和质量¦$-1.6\times10^{-19}$ C，表中粗取 $10^{-30}$ kg
**另记** m、μ、n、p 依次表示 $10^{-3},10^{-6},10^{-9},10^{-12}$。面积要平方换算，例如 $1\ {\rm mm^2}=10^{-6}\ {\rm m^2}$。角频率 $\omega=2\pi f$，角频率的单位是 rad/s，频率的单位是 Hz。
|电场一侧¦磁场一侧
|$E$ 用 V/m 或 N/C¦$H$ 用 A/m
|$D$ 用 C/m²¦$B$ 用 T 或 Wb/m²
|$\oint\mathbf D\cdot d\mathbf S$ 用 C¦$\int\mathbf B\cdot d\mathbf S$ 用 Wb
|$\int\mathbf E\cdot d\boldsymbol\ell$ 用 V¦$\oint\mathbf H\cdot d\boldsymbol\ell$ 用 A
#点积、叉积和面积元¦表 pp. 5–7 · L02 · pp. 17–23
点积取沿指定方向的投影，$\mathbf a\cdot\mathbf b=ab\cos\theta$。叉积的模为 $ab\sin\theta$，垂直于两个向量的平面。右手系中，$x\to y\to z\to x$ 或 $r\to\phi\to z\to r$ 顺序的相邻两个基向量叉乘得到下一个，交换次序变号。
|几何对象¦积分元或总量¦使用场景
|圆周¦$d\ell=r\,d\phi$，整圈 $2\pi r$¦求方位 H 或感生 E
|柱侧面¦$2\pi r\ell$¦径向场通量
|平面圆环¦$2\pi r\,dr$¦沿轴的电流、同轴功率
|球面¦$4\pi R^2$¦球对称源
|半径方向的矩形条¦$\ell\,dr$¦同轴外部磁通
**表列** $\int_a^b dr/r=\ln(b/a)$，要求 $b>a>0$。若角向也有变化，不能把 $d\phi$ 提前积成 $2\pi$。
#坐标和基向量要一起换¦表 p.6 · L02 · pp. 17–20
柱坐标用 $r=\sqrt{x^2+y^2}$，球坐标用 $R=\sqrt{r^2+z^2}$。方位角 $\phi$ 从正 x 轴量，球坐标极角 $\theta$ 从正 z 轴量。实际计算可用 $\phi=\operatorname{atan2}(y,x)$ 和 $\theta=\arccos(z/R)$ 保留象限。
=A_r=A_x\cos\phi+A_y\sin\phi,\qquad A_\phi=-A_x\sin\phi+A_y\cos\phi
=A_R=A_r\sin\theta+A_z\cos\theta,\qquad A_\theta=A_r\cos\theta-A_z\sin\theta
反变换可用对应正交矩阵的转置。例，在 $(-1,1,0)$ 处，$\phi=135^\circ$，固定向量 $\hat{\mathbf x}$ 在柱坐标中的两个分量都是 $-1/\sqrt2$。试用[局部坐标演示](#lab/em-basis)复核。
#微分算子按已知量挑选¦表 p.7 · L02 · pp. 24–26 · L03 · pp. 8–11
|已知量与目标¦选用¦常见简化
|标量电势到静电场¦$-\nabla V$¦仅依赖 r 时为 $-V'(r)\hat{\mathbf r}$
|电位移到体自由电荷¦$\nabla\cdot\mathbf D$¦柱径向场为 $(rD_r)'/r$
|检查局部环流¦$\nabla\times\mathbf A$¦轴对称纯方位场的 z 分量为 $(rA_\phi)'/r$
**推得** 球对称 $\mathbf D=D_R(R)\hat{\mathbf R}$ 的散度是 $(R^2D_R)'/R^2$。当 $D_R=k/R^2$ 时，$R>0$ 处散度为零，包住原点的球面通量仍为 $4\pi k$。原点的奇异源要回到积分形式处理。参看[散度与通量练习](#exam/7)。
`);

sheet(String.raw`
2¦静电场、导体与电势¦Electrostatics¦表 pp. 1, 3, 6–7 · L02–L04¦Coulomb 高斯定律 静电场 势能 场功 偶极子 电势 梯度
先辨认源的对称性。少量点电荷逐项相加，充分对称的连续分布用闭合面。要求电势时可以先加标量，再对空间求负梯度。
#点电荷与电势差¦表 p.1 · L02 · pp. 4–9 · L03 · pp. 3–11
**表列** 真空中点电荷的场按源点到观察点的方向给出，电荷符号参与计算。**推得** 在无限均匀线性介质中，记 $\mathbf R_i=\mathbf r-\mathbf r_i$，则
=\mathbf E(\mathbf r)=\sum_i\frac{q_i\mathbf R_i}{4\pi\epsilon|\mathbf R_i|^3},\qquad V(\mathbf r)=\sum_i\frac{q_i}{4\pi\epsilon|\mathbf R_i|}
电势取无穷远为零，适用于有限的局域电荷分布。无限直线或无限平面宜用两有限点之间的电势差。
=V_B-V_A=-\int_A^B\mathbf E\cdot d\boldsymbol\ell,\qquad W_{\rm field}=q(V_A-V_B)
**另记** $\mathbf E=-\nabla V$，$\Delta U=q(V_B-V_A)$。场做正功时电势能下降。若 $q<0$，电荷受力与电场方向相反。
#高斯面的有效面积¦表 pp. 1, 3 · L02 · pp. 10–26
**表列** $\oint \mathbf D\cdot d\mathbf S=Q_{\rm free,enc}$，$\mathbf D=\epsilon\mathbf E$。只有当法向分量在参与积分的部分为常量，才能用场乘面积。
|对称源¦推得的法向分量¦要检验的条件
|球对称¦$D_R=Q_{\rm enc}(R)/(4\pi R^2)$¦逐区重算包围电荷
|无限直线，线密度 $\lambda_q$¦$D_r=\lambda_q/(2\pi r)$¦端面与场平行
|无限面，面密度 $\rho_s$¦两侧各向外 $\rho_s/2$¦两侧介质和场分布镜像对称
|静电导体表面¦向外 $D_n=\rho_s$¦金属内为零，只有外侧贡献
**推得** 均匀带电绝缘球半径 a、总电量 Q，内部包围 $Q(R/a)^3$，所以 $E_R=QR/(4\pi\epsilon a^3)$。外部与点电荷相同。均匀实心导体静电平衡时内部场为零。
#金属壳和介质极化¦L04 · pp. 13–23 · 表 p.1
+金属内部取高斯面，利用 $\mathbf E=0$ 确定内壁总感应电荷。¦腔内净电荷 q 时，内壁为 $-q$。
+利用金属自身的净电荷约束求外壁。¦孤立金属净电荷 $Q_m$ 时，外壁为 $Q_m+q$。接地时需改用电势约束。
+判断表面是否均匀。¦同心球且外界保持球对称才可直接除以 $4\pi R^2$。偏心点电荷仍给出相同内壁总量，局部分布会改变。
**另记** 在线性各向同性介质中，$\mathbf D=\epsilon_0\mathbf E+\mathbf P$，$\mathbf P=\epsilon_0(\epsilon_r-1)\mathbf E$。高斯定律对 D 计入自由电荷。介质束缚面电荷 $\rho_{s,b}=\mathbf P\cdot\hat{\mathbf n}_{\rm out}$。
#电偶极子的远场¦L04 · pp. 3–8 · L03 · pp. 8–11
**另记** 两个等量异号电荷相距 d，$\mathbf p=q\mathbf d$ 从负电荷指向正电荷。令 $\theta$ 为 $\mathbf p$ 与观察方向的夹角，仅在 $R\gg d$ 时用首项近似，
=V\simeq\frac{p\cos\theta}{4\pi\epsilon R^2},\qquad \mathbf E\simeq\frac{p(2\cos\theta\,\hat{\mathbf R}+\sin\theta\,\hat{\boldsymbol\theta})}{4\pi\epsilon R^3}
在中垂面电势为零，场却沿 $-\mathbf p$ 方向。近场回到两个点电荷直接叠加。
>核对 [点电荷与偶极子](#exam/1)、[分区球壳](#exam/2)、[已知电势反求电荷](#exam/7)。界面上有自由面电荷时见[边界与电流](#ref/3)。
`);

sheet(String.raw`
3¦静磁场、界面与稳恒电流¦Magnetostatics & interfaces¦表 pp. 1–3, 6–7 · L03–L05¦安培环路 Biot Savart 洛伦兹力 平行导线 电荷 守恒 连续性 方位向 介质边界
磁通用 B，安培环流用 H。界面先约定法向，导线受力只代入其他源产生的外场。体电流密度与面电流密度相差一个长度量纲。
#磁场的两条路线¦表 p.2 · L03 · pp. 13–17
**表列** 静磁场 $\oint\mathbf H\cdot d\boldsymbol\ell=I_{\rm free,enc}$，$\mathbf B=\mu\mathbf H$。有限电流元在真空中的贡献为
=d\mathbf B=\frac{\mu_0 I}{4\pi}\frac{d\boldsymbol\ell\times\mathbf R}{|\mathbf R|^3}
$\mathbf R$ 从电流元指向场点。若不能凭对称性确定 H 的方向和大小分布，环流值本身通常不足以确定局部场。
|推得结果¦条件
|$H_\phi=I/(2\pi r)$¦无限长直导线外，电流沿正 z
|$H_\phi=Ir/(2\pi a^2)$¦半径 a 的均匀载流圆导线内
|$B_z(0)=\mu NI/(2a)$¦半径 a、N 匝薄圆环中心，正号由右手定则给出
|$H\simeq NI/\ell$¦长螺线管内部，忽略端部效应
#力、轨道与力矩¦表 p.2 · L03 · pp. 19–28 · L04 · pp. 10–11
**表列** $\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)$，均匀外场中直线电流段 $\mathbf F=I\boldsymbol\ell\times\mathbf B$。叉乘先按正电荷判断，再乘带符号的 q。
**推得** 纯均匀磁场中非相对论粒子 $r_c=mv_\perp/(|q|B)$，$T=2\pi m/(|q|B)$。磁力不改变粒子的速率。两根相距 d 的无限长平行线，
=\frac{|F|}{\ell}=\frac{\mu |I_1I_2|}{2\pi d}
同向相吸，反向相斥。**另记** 小线圈磁矩 $\mathbf m=NIA\hat{\mathbf n}$，力矩 $\boldsymbol\tau=\mathbf m\times\mathbf B$，法线按电流右手定则取向。
#四条边界条件¦表 pp. 1–2 · L05-1 · pp. 3–16
全页使用 $\hat{\mathbf n}$ 从介质 1 指向介质 2，$A_n=\hat{\mathbf n}\cdot\mathbf A$。$\rho_s$ 是自由面电荷密度，$\mathbf K$ 是自由面电流密度，单位 A/m。
|分量¦按本页法向重写¦没有相应自由面源时
|电场切向¦$\mathbf E_{2t}=\mathbf E_{1t}$¦切向 E 连续
|电位移法向¦$D_{2n}-D_{1n}=\rho_s$¦$\epsilon_2E_{2n}=\epsilon_1E_{1n}$
|磁通密度法向¦$B_{2n}=B_{1n}$¦法向 B 连续
|磁场切向¦$\hat{\mathbf n}\times(\mathbf H_2-\mathbf H_1)=\mathbf K$¦$\mathbf H_{2t}=\mathbf H_{1t}$
!**表列** p.1 使用 $D_{1n}-D_{2n}$ 的写法，按从 2 指向 1 的法向投影即可与本页一致。p.2 的 H 切向标量式还依赖切向正向。遇到面电流时，先用 $\mathbf H_{2t}-\mathbf H_{1t}=\mathbf K\times\hat{\mathbf n}$ 再投影。
例，$\hat{\mathbf n}=\hat{\mathbf z}$，$\mathbf K=3\hat{\mathbf y}$ A/m 时，切向 H 增加 $3\hat{\mathbf x}$ A/m。检查 $\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}$。
#漂移、电流与电荷守恒¦表 pp. 1–3 · L05-2 · pp. 3–25
**表列** 均匀垂直截面电流 $I=Nqv_d A$，$\mathbf v_d=\mathbf a\tau$，$\sigma=Nq^2\tau/m$。电子速度沿电场反向，负电荷乘负速度给出沿场方向的电流。
**推得** $\mathbf J=Nq\mathbf v_d=\sigma\mathbf E$，$I=\int\mathbf J\cdot d\mathbf S$。电流连续性为
=\nabla\cdot\mathbf J=-\frac{\partial\rho_v}{\partial t},\qquad \oint_{\partial V}\mathbf J\cdot d\mathbf S=-\frac{dQ_{\rm inside}}{dt}
稳恒时净流出为零。局部焦耳热密度 $\mathbf J\cdot\mathbf E=\sigma E^2$，单位 W/m³。对体积积分可与端口输入功率核对。
>练习 [平行线磁力](#exam/3)、[带面源的边界](#exam/4)、[径向变化的电导率](#exam/5)。若电场随时间变化，转到[位移电流](#ref/5)。
`);

sheet(String.raw`
4¦几何、电阻与电容储能¦Resistance & capacitance¦表 pp. 1, 5–6 · L05–L06¦串联 并联 导电率 电荷共享 介电常数 平行板 同轴 圆柱 球形 电阻率
电阻题沿电流方向累加压降，电容题由试探电荷求电势差。先画通量所穿过的截面，就能看清积分里应出现半径的一次方还是平方。
#相同几何下对照电阻和电容¦L06 · pp. 3–14 · 表 pp. 1, 5–6
设两电极间的材料均匀，电导率 $\sigma$，介电常数 $\epsilon$。a、b 为内外半径，$\ell$ 为同轴有效长度。表 p.1 列出平板 C，其他几何由场积分推得。
|相对电极¦两极之间的电阻 R¦电容 C
|平板，间距 d、面积 A¦$d/(\sigma A)$¦$\epsilon A/d$
|同轴圆柱，径向传导¦$\ln(b/a)/(2\pi\sigma\ell)$¦$2\pi\epsilon\ell/\ln(b/a)$
|同心球，径向传导¦$(1/a-1/b)/(4\pi\sigma)$¦$4\pi\epsilon/(1/a-1/b)$
**推得** 以截面 $A(s)$ 表示对称的一维路径，$R=\int ds/[\sigma A(s)]$，$1/C=\int ds/[\epsilon A(s)]$。同一均匀材料、同一对电极的几何因子互为倒数，故 $RC=\epsilon/\sigma$，单位 s。该等式不适用于随意搭配的一个电阻和一个电容。
#先分清电流沿轴还是沿半径¦L05-2 · pp. 18–25 · L06 · pp. 3–8
沿轴向，导电层同电压，分层并联。若 $\sigma=\sigma(r)$，
=G=\frac{2\pi}{\ell}\int_a^b\sigma(r)r\,dr,\qquad R=\frac1G
沿径向，电流依次穿过圆筒，各层串联。此时
=R=\frac1{2\pi\ell}\int_a^b\frac{dr}{r\sigma(r)}
**推得** 轴向均匀空心管的有效横截面为 $\pi(b^2-a^2)$。焦耳热可由 $P=VI=I^2R=V^2/R$ 计算。若求某一薄层的发热，还要取对应的电流或电压。
#介质与电源的两种约束¦L04 · pp. 21–23 · L06 · pp. 15–19 · 表 p.1
|布局或操作¦不变量¦结果
|沿厚度分层，无自由界面电荷¦$D_n$ 相同¦$1/C=\sum_i d_i/(\epsilon_i A)$
|沿面积分区，同一间距¦电压相同¦$C=\sum_i\epsilon_i A_i/d$
|理想电源一直相连¦电压 V¦$C$ 增为 k 倍，Q 和储能增为 k 倍
|充电后断开且不漏电¦电荷 Q¦$C$ 增为 k 倍，电压和储能变为 $1/k$
**表列** $W_e=CV^2/2=Q^2/(2C)=QV/2$。若电源未断开，电容本身的能量变化与外界交换的全部能量要分开算。
#电荷共享的通式¦表 p.1 · L06 · pp. 10–12
两只电容与外部隔离，按统一极性并联。两上极板相连，V 的正负都按上端减下端定义。**表列** 第二只初始未充电的情况。**推得** 两只均有初始电压时，
=V_f=\frac{C_1V_1+C_2V_2}{C_1+C_2},\qquad W_{\rm loss}=\frac{C_1C_2}{2(C_1+C_2)}(V_1-V_2)^2
若只有电阻损耗，后一式就是最终发热量。两个相同电容，第二只初始电压为零，末电压减半，末态总储能为初态的一半。若两只最初电压相同，损耗为零。
>练习 [导体内部发热](#exam/5)、[两层介质和共享电荷](#exam/6)。想比较同轴结构的储磁区域，见[感应与电感](#ref/5)。
`);
sheet(String.raw`
5¦麦克斯韦方程、感应与电感¦Maxwell & induction¦表 pp. 1–3, 5–7 · L07–L08¦Faraday 楞次定律 Maxwell 位移电流 磁通 感应电动势 运动导体 电感 Poynting
闭合曲面配散度，闭合路径配旋度。先定面积正法向，再用右手给边界曲线定正向。穿过该面的通量和沿该曲线的环流必须使用同一约定。
#四条方程各接哪两个量¦表 p.3 · L02–L03 · L07
**表列** 下表中的曲面与路径固定，电荷、电流指自由源。闭面取外法向，开面以边界环流的正向决定法向。
|问题¦积分形式¦微分形式
|电通量的源¦$\oint\mathbf D\cdot d\mathbf S=Q_{\rm enc}$¦$\nabla\cdot\mathbf D=\rho_v$
|磁通量的源¦$\oint\mathbf B\cdot d\mathbf S=0$¦$\nabla\cdot\mathbf B=0$
|时变磁场激发 E¦$\oint\mathbf E\cdot d\boldsymbol\ell=-d\Phi_B/dt$¦$\nabla\times\mathbf E=-\partial_t\mathbf B$
|传导和位移电流激发 H¦$\oint\mathbf H\cdot d\boldsymbol\ell=I_c+d\Phi_D/dt$¦$\nabla\times\mathbf H=\mathbf J_c+\partial_t\mathbf D$
这里 $\Phi_B=\int\mathbf B\cdot d\mathbf S$，$\Phi_D=\int\mathbf D\cdot d\mathbf S$。右侧第一项的电流方向与面积法向一致时为正。变磁场产生的电场可能具有非零环流，此时无法仅用静电势差描述整圈电动势。
#固定线圈和移动导体¦表 p.2 · L07 · pp. 3–17
**表列** 均匀场下单匝磁通 $\Phi=BA\cos\theta$，$\theta$ 是磁场与面法向的夹角。各匝链同样的磁通时，磁链 $\lambda=N\Phi$。
=e=-N\frac{d\Phi}{dt}
单匝移动回路也可分为时变磁场项和运动项，
=e=-\int_{S(t)}\frac{\partial\mathbf B}{\partial t}\cdot d\mathbf S+\oint_{C(t)}(\mathbf u\times\mathbf B)\cdot d\boldsymbol\ell
**推得** 直杆、速度、磁场两两垂直时，运动项大小为 $B\ell u$。均匀场垂直矩形，选正法向与 B 一致，面积为 $\ell x(t)$，则 $e=-\ell(x\dot B+B\dot x)$。
!整体对磁通求导已包括面积变化，不能再加一次运动项。若只求时间段内的平均电动势，用 $-\Delta\lambda/\Delta t$。瞬时电动势要取导数。
#圆形区域内外的两种环流¦L07 · pp. 8–11, 19–23 · L08 · pp. 17–20
设轴对称场只存在于半径 a 的圆盘内且均匀，取正 z 为法向，忽略边缘效应。令 $A_{\rm enc}=\pi\min(r,a)^2$。
|场景¦由积分定律推得¦在圆内外的变化
|轴向磁场随时间变化¦$E_\phi=-A_{\rm enc}\dot B_z/(2\pi r)$¦内随 r 增长，外随 $1/r$ 衰减
|板间轴向电位移变化¦$H_\phi=A_{\rm enc}\dot D_z/(2\pi r)$¦圆内包围比例为 $r^2/a^2$
对于固定电容，传导电流 $I=dQ/dt=C\,dV/dt$ 与穿过整个板间面的位移电流相等。半径为 a 的边缘，$H_\phi=I/(2\pi a)$。若 $\mathbf E$ 朝正 z 且在增强，$\mathbf E\times\mathbf H$ 朝径向内侧。
=P_{\rm in}=EH_\phi(2\pi ad)=VI=\frac d{dt}\left(\frac12CV^2\right)
最后一式采用电流流入正端的方向。用场法算时先写外向通量，再取其负值得到流入功率。
#由磁通求自感与互感¦表 pp. 2, 5 · L07 · pp. 25–30
**表列** 在线性磁路中，$L_1=N_1\Phi_{11}/i_1$，$M=N_2\Phi_{21}/i_1$。$\Phi_{21}$ 指由一次电流产生、实际穿过二次单匝的磁通。二次开路时磁能 $W_m=L_1i_1^2/2$。
|几何¦推得的自感¦通量面的选择
|长螺线管¦$\mu N^2A/\ell$¦垂直于轴的单匝截面
|薄环形磁芯，平均磁路长 $\ell_m$¦$\mu N^2A/\ell_m$¦磁芯横截面，近似均匀磁场
|同轴线外部电感，每米¦$L'=\mu\ln(b/a)/(2\pi)$¦沿轴展开，积分 $\int_a^bB_\phi\,dr$
>练习 [磁场与面积同时变化](#exam/8)、[充电板间能流](#exam/9)。两侧电流均非零时的交叉储能项，见[互感和变压器](#ref/11)。
`);

sheet(String.raw`
6¦平面波、脉冲与传输线¦Waves & transmission lines¦表 pp. 3–4, 6 · L08–L09¦相量 相速 阻抗 坡印廷矢量 波长 传播常数 特性阻抗 TEM 脉冲 延迟 反射系数
先约定时间因子，再判断空间相位的符号。场的比值给出介质波阻抗，行波电压与电流之比给出传输线特性阻抗，两者的单位都是 Ω。
#由相位恢复一列无损平面波¦表 pp. 3–4 · L08 · pp. 3–14, 24–48
使用 $e^{j\omega t}$。**表列** 无源均匀无损介质中，沿 z 变化的横向电场满足 $\partial_z^2\widetilde E_x+\omega^2\mu\epsilon\widetilde E_x=0$。
|相位¦传播方向¦磁场
|$\omega t-\beta z+\theta$¦$+\hat{\mathbf z}$¦$\mathbf H=\hat{\mathbf z}\times\mathbf E/\eta$
|$\omega t+\beta z+\theta$¦$-\hat{\mathbf z}$¦$\mathbf H=-\hat{\mathbf z}\times\mathbf E/\eta$
=\beta=\omega\sqrt{\mu\epsilon},\qquad \lambda=\frac{2\pi}{\beta},\qquad u_p=\frac\omega\beta=f\lambda=\frac{c_0}{\sqrt{\mu_r\epsilon_r}}
=\eta=\sqrt{\mu/\epsilon}=\eta_0\sqrt{\mu_r/\epsilon_r}
**推得** 若已知速度和阻抗，$\mu=\eta/u_p$，$\epsilon=1/(\eta u_p)$。无损单向行波中 $\mathbf E$、$\mathbf H$ 同相，叉乘方向应与相位传播方向相同。
#能流、功率与能量¦表 pp. 3–4 · L08 · pp. 15–23, 43–45, 49
|已知量¦表列或对应写法¦单位
|瞬时实场¦$\mathbf S(t)=\mathbf E(t)\times\mathbf H(t)$¦W/m²
|峰值相量¦$\langle\mathbf S\rangle=\tfrac12\Re(\widetilde{\mathbf E}\times\widetilde{\mathbf H}^{*})$¦W/m²
|有效值相量¦$\langle\mathbf S\rangle=\Re(\mathbf E_{\rm rms}\times\mathbf H_{\rm rms}^{*})$¦W/m²
|穿过给定有向面的功率¦$P=\int\mathbf S\cdot\hat{\mathbf n}\,dA$¦W
|一段时间输送的能量¦$U=\int P(t)\,dt$¦J
均匀能流与正法线夹角为 $\psi$ 时，$P=SA\cos\psi$。自由空间单向脉冲正入射时，$U=A\int E^2(t)\,dt/\eta_0$。先平方后积分，符号反转的两段仍都贡献能量。
|场的包络，持续 T¦$\int_0^T E^2(t)\,dt$
|恒幅矩形 $E_0$¦$E_0^2T$
|零起零止、峰值 $E_p$ 的线性三角形¦$E_p^2T/3$
|从 a 线性变化到 b 的一段，推得¦$(a^2+ab+b^2)T/3$
无色散时传播距离 d 带来延迟 $d/u_p$，脉冲空间长度为 $u_pT$。正弦稳态用的二分之一因子不适用于任意脉冲。
#每米参数与传播常数¦表 p.4 · L09 · pp. 10–23
以 $R',L'$ 表示每米串联电阻、电感，$G',C'$ 表示每米并联电导、电容。**表列** 传播常数，
=\gamma=\alpha+j\beta=\sqrt{(R'+j\omega L')(G'+j\omega C')}
**另记** 由正向行波的电压、电流关系得
=Z_0=\sqrt{\frac{R'+j\omega L'}{G'+j\omega C'}}
|条件¦传播与衰减¦特性阻抗
|无损 $R'=G'=0$¦$u_p=1/\sqrt{L'C'}$，$\alpha=0$¦$\sqrt{L'/C'}$
|低损耗 $R'\ll\omega L',\,G'\ll\omega C'$¦$\alpha\simeq R'/(2Z_{00})+G'Z_{00}/2$¦可先近似为 $Z_{00}=\sqrt{L'/C'}$
电压幅度随 $e^{-\alpha z}$ 变化，单向波功率随 $e^{-2\alpha z}$ 变化。$\alpha$ 用 Np/m，$\beta$ 用 rad/m。一般有损线应由 $\operatorname{Im}\gamma$ 求 $\beta$，再用 $u_p=\omega/\beta$。
#同轴线的场和功率分配¦表 pp. 3, 6 · L06 · p.14 · L07 · p.27 · L09 · pp. 3–8
**推得** 内半径 a、外导体内表面半径 b，忽略导体内部电感。正向 TEM 波在同一截面的瞬时值满足
=E_r=\frac{V}{r\ln(b/a)},\qquad H_\phi=\frac I{2\pi r},\qquad S_z=\frac{VI}{2\pi r^2\ln(b/a)}
=C'=\frac{2\pi\epsilon}{\ln(b/a)},\qquad L'=\frac{\mu}{2\pi}\ln\frac ba,\qquad Z_0=\frac{\eta}{2\pi}\ln\frac ba
环带功率积分乘 $2\pi r\,dr$。从 a 到 c 的功率占比为 $\ln(c/a)/\ln(b/a)$，取 $c=\sqrt{ab}$ 时恰为一半。
#负载反射的正负号¦表 p.4 · L09 · pp. 19–20
**表列** $\Gamma_L=V_r/V_i=(Z_L-Z_0)/(Z_L+Z_0)$。**推得** $V_L=V_i(1+\Gamma_L)$，$I_L=(V_i/Z_0)(1-\Gamma_L)$，电流的参考正向指向负载。
|终端¦$\Gamma_L$¦端点检查
|匹配 $Z_L=Z_0$¦0¦仅有入射波
|开路¦$+1$¦电流为零，电压加倍
|短路¦$-1$¦电压为零，电流加倍
无损实 $Z_0$ 下入射功率取 $|V_{i,\rm rms}|^2/Z_0$，吸收比例为 $1-|\Gamma_L|^2$。练习 [平面波反演](#exam/10)、[等能脉冲](#exam/11)、[同轴反射](#exam/12)。
`);

sheet(String.raw`
7¦频率响应、滤波与谐振¦Filters & resonance¦表 pp. 4–5 · L10–L11 · L19–L20¦Q3 低通 高通 谐振 带宽 半功率点 品质因数 增益 衰减 转移函数
先写输入、输出与测量端口，再看频率两端的极限。截止点要相对于该电路自己的通带定义。带负载时应重新列分压或分流。
#阻抗、增益和分贝¦L10 · pp. 7–18 · L19 · pp. 3–8
**另记** 取余弦和 $e^{j\omega t}$ 约定。串联分压用 Z，并联分流用 Y。
=Z_R=R,\qquad Z_L=j\omega L,\qquad Z_C=\frac1{j\omega C},\qquad Y_k=\frac1{Z_k}
=H=\frac{\widetilde X_o}{\widetilde X_i},\qquad |X_o|=|H||X_i|,\qquad \angle X_o=\angle X_i+\angle H
电压或电流幅值比用 $20\log_{10}|H|$，功率比用 $10\log_{10}(P_o/P_i)$。角度由实部、虚部和象限共同决定。
**推得** 若通带幅值为 K，截止处幅值为 $K/\sqrt2$，相对下降 3.0103 dB。例如 $K=2$，通带约 6.02 dB，截止约 3.01 dB。
#一阶 RC 与 RL 的输出选择¦表 p.5 · L10 · pp. 19–38 · L19 · pp. 9–13
令 $u=\omega/\omega_c$，**表列** $\omega_{c,RC}=1/(RC)$、$\omega_{c,RL}=R/L$。**推得** 单位通带的一阶低通 $H_L=1/(1+ju)$，高通 $H_H=ju/(1+ju)$。
|网络与激励¦低通输出¦高通输出
|串联 RC，电压输入¦电容电压¦电阻电压
|串联 RL，电压输入¦电阻电压¦电感电压
|并联 RC，电流输入¦电阻电流¦电容电流
|并联 RL，电流输入¦电感电流¦电阻电流
在截止点，低通相角为 $-45^\circ$，高通为 $+45^\circ$，极性反接还需加 180°。若 $R_s$ 串联后接 $R_L\parallel C$，测并联端，
=K=\frac{R_L}{R_s+R_L},\qquad \omega_c=\frac{1}{(R_s\parallel R_L)C},\qquad H=\frac{K}{1+j\omega/\omega_c}
#串联和并联 RLC 对照¦表 pp. 4–5 · L11 · pp. 2–13 · L19 · pp. 14–15
取表中带宽 $\beta$ 为本页的 B，避免与波的相位常数混淆。下面按理想串联或理想并联 RLC 计算，R 已包括同类等效损耗。
|量¦串联 RLC¦并联 RLC
|判断谐振¦$\Im Z=\omega L-1/(\omega C)=0$¦$\Im Y=\omega C-1/(\omega L)=0$
|总阻抗模¦最小，为 R¦最大，为 R
|表列带宽 B¦$R/L$¦$1/(RC)$
|品质因数 $Q=\omega_0/B$¦$\omega_0L/R$¦$\omega_0RC$
|电阻功率形成峰值的激励¦固定幅值电压源¦固定幅值电流源
**表列** $\omega_0=1/\sqrt{LC}=\sqrt{\omega_1\omega_2}$。**推得** $B=2\alpha$，这里 $\alpha$ 是同一标准串联或并联电路的自然响应衰减系数。
#两个半功率点的精确解¦L11 · pp. 6–13 · L20 · pp. 9–13
利用差为 B、积为 $\omega_0^2$，**推得**
=\omega_1=\sqrt{\omega_0^2+(B/2)^2}-\frac B2,\qquad \omega_2=\sqrt{\omega_0^2+(B/2)^2}+\frac B2
两点的几何平均才是 $\omega_0$，算术平均通常更大。只有 B 远小于 $\omega_0$ 时才可近似用 $\omega_0\mp B/2$。频率若换为 Hz，中心频率和带宽都要除以 $2\pi$，Q 不变。
!理想电压源直接跨在并联 RLC 两端时，$P_R=V_{\rm rms}^2/R$ 与频率无关。理想电流源串接串联 RLC 时同理。练习 [带负载低通](#exam/13)、[改变激励的谐振题](#exam/14)。
`);

sheet(String.raw`
8¦一阶换路与二阶响应¦Transient response¦表 pp. 4–5 · L11–L13 · L19–L20¦Q3 换路 自然响应 时间常数 二阶 特征方程 临界阻尼 欠阻尼 过阻尼 初值 戴维南 阶跃
先画换路前稳态、换路后瞬间和新稳态三张图。二阶题须再用换路后的原始方程求初始斜率。求终值时保留独立源，求自然响应参数时按需要置零独立源。
#三个时刻与两个状态量¦表 p.5 · L11 · pp. 17–34 · L12 · pp. 3–10
|时刻¦理想电容¦理想电感
|长期直流稳态 $0^-$¦开路，求端电压¦短路，求支路电流
|切换瞬间 $0^+$¦按初始电压等效为电压源¦按初始电流等效为电流源
|新直流稳态 $\infty$¦开路，求新终值¦短路，求新终值
**另记** 无冲激电流通过电容时 $v_C(0^+)=v_C(0^-)$，无冲激电压施加于电感时 $i_L(0^+)=i_L(0^-)$。其他量可跳变。若电流进入电压正端，
=i_C=C\dot v_C,\qquad v_L=L\dot i_L,\qquad W_C=\tfrac12 Cv_C^2,\qquad W_L=\tfrac12 Li_L^2
#一阶响应与阈值¦表 p.4 · L11 · pp. 21–43 · L20 · pp. 14–18
把唯一的储能元件取下，从它的端口看进**换路后**的电路。独立电压源短路、独立电流源开路。受控源保留，可加测试源求 $R_{\rm th}=V_t/I_t$。
**表列** $\tau_{RC}=R_{\rm th}C$，$\tau_{RL}=L/R_{\rm th}$。稳定、直流激励的一段从 $t_0$ 开始，令 $u=t-t_0$，
=x(t)=x_\infty+(x_0-x_\infty)e^{-u/\tau},\qquad x_0=x(t_0^+)
**推得** 若 $x_0\ne x_\infty$，到达阈值 $x_*$ 时有 $u=-\tau\ln[(x_*-x_\infty)/(x_0-x_\infty)]$。比值须在 $(0,1]$ 内，求得时刻还须落在本段有效区间。
>一个时间常数后剩余初始偏差的 36.8%，五个时间常数后约剩 0.67%。再次换路时将前段的末状态带入下一段，时间原点也更新。
#求初始导数与特征根¦表 p.4 · L12 · pp. 7–34 · L13 · pp. 3–25
串联顺着电流方向取电压降，并联取各支路向下为正、源向节点注入电流。令 $v_0=v_C(0^+)$，$i_0=i_L(0^+)$。
|标准电路¦由原方程推得的初始斜率¦表列 $\alpha$
|串联，电压源 $V_s$¦$\dot i(0^+)=(V_s-Ri_0-v_0)/L$¦$R/(2L)$
|并联，电流源 $I_s$¦$\dot v(0^+)=(I_s-v_0/R-i_0)/C$¦$1/(2RC)$
标准电路均有 $\omega_0=1/\sqrt{LC}$。无源时令相应激励为零。若目标量是串联电容电压或并联电感电流，初始斜率直接从元件关系求。
=s^2+2\alpha s+\omega_0^2=0,\qquad s_{1,2}=-\alpha\pm\sqrt{\alpha^2-\omega_0^2}
#两项系数如何一次确定¦表 p.4 · L19 · pp. 22–29 · L20 · pp. 19–28
设常值特解为 $x_p$，$y=x-x_p$，$y_0=x(0^+)-x_p$，$d_0=\dot x(0^+)$。稳定的直流阶跃有 $x_p=x_\infty$。表上给出波形，系数由 $y(0)$ 和 $\dot y(0)$ 推得。
|判别¦$y(t)$¦系数
|过阻尼 $\alpha>\omega_0$¦$Ae^{s_1t}+Be^{s_2t}$¦$A=(d_0-s_2y_0)/(s_1-s_2)$，$B=y_0-A$
|临界 $\alpha=\omega_0$¦$(A+Bt)e^{-\alpha t}$¦$A=y_0$，$B=d_0+\alpha y_0$
|欠阻尼 $0<\alpha<\omega_0$¦$e^{-\alpha t}(A\cos\omega_dt+B\sin\omega_dt)$¦$A=y_0$，$B=(d_0+\alpha y_0)/\omega_d$
|无阻尼 $\alpha=0$¦$A\cos\omega_0t+B\sin\omega_0t$¦$A=y_0$，$B=d_0/\omega_0$
$\omega_d=\sqrt{\omega_0^2-\alpha^2}$。无阻尼时通常没有收敛终值，应使用常值特解。临界式把乘 t 的系数写作 B，若沿用公式表的字母顺序，须按 t 的幂次一一对应。
#混合网络从方程读参数¦L13 · pp. 27–33 · L19 · p.30 · L20 · pp. 25–28
串联 $R_s,L$ 驱动并联 $R_p,C$ 的节点 v。取串联电流 i 流向节点，由 $i=C\dot v+v/R_p$ 与 $V_s=R_si+L\dot i+v$ 消元，
=LC\ddot v+(R_sC+L/R_p)\dot v+(1+R_s/R_p)v=V_s
将最高次系数化成 1，此时一阶项系数为 $2\alpha$，常数项系数为 $\omega_0^2$。所以这里的 $\omega_0$ 为 $\sqrt{(1+R_s/R_p)/(LC)}$。求完 v，代回 KCL 恢复 i。
>检查初值、初始导数、长期极限和原电路方程。练习 [两段 RC](#exam/15)、[RL 与能量分配](#exam/16)、[并联自然响应](#exam/17)、[混合阶跃](#exam/18)。
`);
sheet(String.raw`
9¦双端口测试、带载与级联¦Two-port networks¦表 p.5 · L14 · L19–L20¦Q4 Z 参数 Y 参数 ABCD 互易 对称 级联 T 形 π 形 开路 短路
先令 $I_1,I_2$ 分别流入网络，$V_1,V_2$ 对应正端一致。Z 和 Y 按这个约定测试，传输矩阵的输出列改用沿传输方向的 $-I_2$。
#选择实验与对应列¦表 p.5 · L14 · pp. 3–13, 21–30
**表列** 在线性、内部无独立激励且参数存在时，$\mathbf V=\mathbf Z\mathbf I$，$\mathbf I=\mathbf Y\mathbf V$。第一个下标是读数端，第二个下标是独立激励端。
|目标¦固定条件¦得到的整列
|Z 第一列¦开路 2，$I_2=0$¦$(V_1,V_2)^T/I_1$
|Z 第二列¦开路 1，$I_1=0$¦$(V_1,V_2)^T/I_2$
|Y 第一列¦短路 2，$V_2=0$¦$(I_1,I_2)^T/V_1$
|Y 第二列¦短路 1，$V_1=0$¦$(I_1,I_2)^T/V_2$
若 $\Delta_Z=z_{11}z_{22}-z_{12}z_{21}\ne0$，表 p.5 直接给出
=\mathbf Y=\mathbf Z^{-1}=\frac1{\Delta_Z}\begin{bmatrix}z_{22}&-z_{12}\\-z_{21}&z_{11}\end{bmatrix}
Z 的单位是 Ω，Y 的单位是 S。电压除以 mA 的数值对应 kΩ，电流以 mA 除以 V 对应 mS。
#由电路直接填矩阵¦L14 · pp. 14–19, 21–30 · L19 · pp. 32–34
**推得** T 形左右为串联臂 $Z_a,Z_b$，中间臂 $Z_c$ 对地。π 形左右为接地导纳 $Y_a,Y_b$，桥接导纳 $Y_c$ 横跨两端。
=\mathbf Z_{\rm T}=\begin{bmatrix}Z_a+Z_c&Z_c\\Z_c&Z_b+Z_c\end{bmatrix},\qquad \mathbf Y_{\pi}=\begin{bmatrix}Y_a+Y_c&-Y_c\\-Y_c&Y_b+Y_c\end{bmatrix}
T 的公共臂电流为 $I_1+I_2$，π 的桥电流为 $Y_c(V_1-V_2)$。这两条支路关系决定非对角元符号。
**另记** 互易性检查 $z_{12}=z_{21}$ 或 $y_{12}=y_{21}$。对互易网络，再有两个对角元相同则端口对称。含受控源时应保留受控源，分别计算两个转移参数。
#带载后从第二行消元¦L19 · pp. 35, 38–39 · L20 · p.30
负载电流流出端口 2，$I_L=-I_2$，$V_2=-Z_LI_2$。由第二行 $V_2=z_{21}I_1+z_{22}I_2$ **推得**
=I_L=\frac{z_{21}I_1}{z_{22}+Z_L},\qquad Z_{\rm in}=z_{11}-\frac{z_{12}z_{21}}{z_{22}+Z_L}
若输入接串联 $Z_s$ 的电压源 $V_s$，则 $I_1=V_s/(Z_s+Z_{\rm in})$。检查 $Z_L\to\infty$ 时 $I_L\to0$、$Z_{\rm in}\to z_{11}$。若 $Z_L=0$，输出电压应为零。
#串并联与级联的顺序¦L14 · pp. 31–45 · L19 · pp. 36–37
**另记** 连接后仍满足端口条件时，对应端口串联加 Z，端口并联加 Y，前后级联按从输入到输出的顺序乘传输矩阵。
=\begin{bmatrix}V_1\\ I_1\end{bmatrix}=\begin{bmatrix}A&B\\C&D\end{bmatrix}\begin{bmatrix}V_2\\-I_2\end{bmatrix},\qquad Z_{\rm in}=\frac{AZ_L+B}{CZ_L+D}
|单元¦传输矩阵
|串联阻抗 Z¦$\left[\begin{smallmatrix}1&Z\\0&1\end{smallmatrix}\right]$
|并联导纳 Y¦$\left[\begin{smallmatrix}1&0\\Y&1\end{smallmatrix}\right]$
|一般 Z 网络，$z_{21}\ne0$¦$\frac1{z_{21}}\left[\begin{smallmatrix}z_{11}&\Delta_Z\\1&z_{22}\end{smallmatrix}\right]$
A、D 无量纲，B 为 Ω，C 为 S。互易时 $AD-BC=1$。例，先串 10 Ω 再并 20 mS 得 $A=1.2,D=1$，交换顺序得 $A=1,D=1.2$。借助[级联演示](#lab/ec-cascade)检查两种输入阻抗，再做[双端口综合题](#exam/19)。
`);

sheet(String.raw`
10¦三相、功率、补偿与匹配¦Three-phase AC power¦表 p.5 · L15–L16 · L19–L20¦Q4 复功率 三相 电流 电压 线量 相量 星形 三角形 瓦特表 功率因数 最大功率
本页使用 RMS 相量和负载吸收功率的约定。写完数值还需注明功率因数超前或滞后，并区别每支、每相、每根线和三相总量。
#交流功率的符号与振幅¦表 p.5 · L16 · pp. 3–23
**表列** 对正弦稳态阻抗负载，$\phi=\arg V-\arg I$，电流流入电压正端。
=S=VI^*=|I|^2Z=P+jQ,\qquad |S|=\sqrt{P^2+Q^2},\qquad \mathrm{pf}=\frac P{|S|}=\cos\phi
**推得** $S=|V|^2/Z^*$，故已知端电压与复功率时 $Z=|V|^2/S^*$。用 $P+jQ$ 先相加再取模。直接相加各支的视在功率可能高估源容量。
|已知量¦应做的转换
|正弦峰峰值¦先除以 2，再除以 $\sqrt2$ 得 RMS
|电压、电流均为峰值相量¦$S=\widetilde V_m\widetilde I_m^*/2$
|纯电阻、纯电感、纯电容¦依次为 $Q=0$、$Q>0$、$Q<0$
|负载 $Q>0$ 或 $Q<0$¦依次写 lagging 或 leading
#线量、相量与相序¦表 p.5 · L15 · pp. 3–33 · L19 · pp. 41–42
**表列** 平衡系统 $Z_Y=Z_\Delta/3$，Y 接线电流等于相电流，Δ 接线电流幅值是支路的 $\sqrt3$ 倍。**推得** 正序 abc 时，
=V_{ab}=V_{an}-V_{bn}=\sqrt3e^{j30^\circ}V_{an}
=I_A=I_{AB}-I_{CA}=\sqrt3e^{-j30^\circ}I_{AB}
分别由电压下标和节点电流参考方向决定。第二式采用 AB、BC、CA 环向的支路箭头，A 线电流指向负载。负序时上两式的 30° 符号互换。
|从题干到每相图¦操作
|已知正序源端 $V_{ab}$¦幅度除 $\sqrt3$，相角减 30°，得到 $V_{an}$
|已知 Δ 负载和每线 $Z_\ell$¦每相负载折为 $Z_Y=Z_\Delta/3$，加一根 $Z_\ell$
|求线电流与负载相电压¦$I_a=V_{an}/(Z_\ell+Z_Y)$，$V_{AN}=I_aZ_Y$
|还原真实 Δ 支路¦由 $V_{AN}$ 得 $V_{AB}$，再除以原 $Z_\Delta$
#三相总量与线路压降¦L16 · pp. 24–33 · L19 · pp. 44, 46–47 · L20 · pp. 31–35
**推得** 平衡三相时取同一位置的电压、电流。$\phi$ 是单支负载的电压与电流相角差。
=S_{3\phi}=3V_\phi I_\phi^*,\qquad P_{3\phi}=\sqrt3|V_L||I_L|\cos\phi,\qquad Q_{3\phi}=\sqrt3|V_L||I_L|\sin\phi
每根输电线 $Z_\ell=R_\ell+jX_\ell$ 时，线路总复功率 $S_{\rm line}=3|I_L|^2Z_\ell$，有功损耗 $3|I_L|^2R_\ell$。电源送出等于线路吸收加负载吸收。若不平衡，逐相使用实际支路电压和电流计算后相加。
!$V_{ab}$ 与 $I_a$ 的角差通常还含 30°。不能直接把这两个复数代入 $\sqrt3 V_{ab}I_a^*$ 充当总复功率。
#两瓦特表与补偿电容¦L16 · pp. 34–40 · L19 · pp. 45, 48 · L20 · p.32
**另记** 三相三线，表 1 使用 $V_{ab},I_a$，表 2 使用 $V_{cb},I_c$。两表保留读数符号，$P=W_1+W_2$。下列读数和无功差式要求平衡正序，电流向负载。
=W_1=|V_L||I_L|\cos(30^\circ+\phi),\qquad W_2=|V_L||I_L|\cos(30^\circ-\phi)
=Q=\sqrt3(W_2-W_1),\qquad \tan\phi=\frac QP
$\phi=0$ 时两表相等，$\phi=60^\circ$ 时第一只表为零，$\phi>60^\circ$ 时第一只表为负。交换表号或接线时重新核查差的顺序。
**推得** 对感性负载补偿到较高的滞后功率因数，令总有功为 P，$\phi_1,\phi_2$ 为补偿前后的功率因数角。电容组总无功的大小为 $Q_c=P(\tan\phi_1-\tan\phi_2)$。
=C_\Delta=\frac{Q_c}{3\omega |V_L|^2},\qquad C_Y=\frac{Q_c}{\omega |V_L|^2}=3C_\Delta
结果均指每只电容。补偿后供电线电流大小为 $P/(\sqrt3|V_L|\cos\phi_2)$。保持端电压不变时，原负载支路的电流不变。
#最大平均功率的两种约束¦L16 · pp. 41–44 · L19 · p.55
**推得** 戴维南开路电压为 RMS，$Z_{\rm th}=R_{\rm th}+jX_{\rm th}$ 且 $R_{\rm th}>0$，由负载平均功率 $|I|^2R_L$ 最大化得到
|负载限制¦最优取值¦最大平均功率
|电阻、电抗均可调¦$Z_L=Z_{\rm th}^*$¦$|V_{\rm th}|^2/(4R_{\rm th})$
|仅纯电阻¦$R_L=|Z_{\rm th}|$¦$|V_{\rm th}|^2/[2(R_{\rm th}+|Z_{\rm th}|)]$
源内电抗为零时两行给出同一结果。L19 p.55 以峰值写式，分母比本页多一个 2。练习 [Δ 负载与线路](#exam/20)、[两瓦特表与补偿](#exam/21)、[共轭和纯阻匹配](#exam/22)。
`);

sheet(String.raw`
11¦耦合线圈与变压器¦Coupling & transformers¦表 pp. 2, 5 · L07 · L17 · L19¦Q4 互感 点端 同名端 线圈 储能 耦合系数 阻抗折算 自耦变压器 变比
先看题中给的是 $L_1,L_2,M$，还是理想匝数比。前者保留自感和互感方程，后者用每匝电压相同、安匝平衡与理想功率守恒。
#先定点端和被动符号¦表 p.2 · L07 · pp. 25–30 · L17 · pp. 3–14
**表列** 当二次开路、M 固定时，互感电动势大小 $|e_2|=M|di_1/dt|$。**另记** 以下将 M 取作非负大小，电流均从自身电压正端流入，符号 s 单独确定。
|两电流参考箭头相对于点端¦s
|同入点端，或同出点端¦$+1$
|一入点端，一出点端¦$-1$
=v_1=L_1\dot i_1+sM\dot i_2,\qquad v_2=L_2\dot i_2+sM\dot i_1
若将某侧电压标法反向而电流箭头不动，则该侧整行变号。实际某一时刻 $i_2<0$ 时，把负数直接代入。点端符号只跟参考定义有关。
#互感上限与储能¦表 pp. 2, 5 · L17 · pp. 15–25 · L19 · pp. 51, 56
**另记** $M=k\sqrt{L_1L_2}$，无源线性系统满足 $0\le k\le1$。**推得** 对两个同时载流的线圈，瞬时磁能为
=W=\frac12 L_1i_1^2+\frac12 L_2i_2^2+sMi_1i_2
表 p.2 给出的二次开路式是 $i_2=0$ 的特例。储能单位为 J，交叉项没有额外的二分之一。若 $L_1,L_2,M$ 都用 mH，电流用 A，算出的能量为 mJ。
|串并联测量¦推得的等效电感
|串联增强¦$L_+=L_1+L_2+2M$
|串联抵消¦$L_-=L_1+L_2-2M$
|已知两次串联测量¦$M=(L_+-L_-)/4$
|并联，参考电流同向流入两支路正端¦$L_p=(L_1L_2-M^2)/(L_1+L_2-2sM)$
并联公式用于非退化可逆情形。令 $M=0$ 应还原普通串联或并联电感公式。完全耦合时优先回到原方程检查是否存在独立约束。
#有限耦合，消去二次电流¦L17 · pp. 27–30 · L19 · p.57
若二次回路只有绕组阻抗和负载，$Z_2=R_2+j\omega L_2+Z_L$。将导数换为 $j\omega$，两个回路的电压方程为
=V_1=(R_1+j\omega L_1)I_1+sj\omega MI_2,\qquad 0=sj\omega MI_1+Z_2I_2
**推得** 当 $Z_2\ne0$，
=I_2=-\frac{sj\omega M}{Z_2}I_1,\qquad Z_{\rm in}=R_1+j\omega L_1+\frac{\omega^2M^2}{Z_2}
若 $Z_2=R+jX$，反射附加项为 $\omega^2M^2(R-jX)/(R^2+X^2)$。当 $R>0$ 时反射电阻应为正。反转一个绕组点端时，二次电流相位反转，反射项不变。
#理想双绕组，按匝比折算¦L17 · pp. 31–36, 40 · L19 · pp. 52–54
**另记** $n=N_2/N_1$，两侧电压均以点端为正，电流均取流入点端，负载电流 $I_L$ 按二次侧向外。
=V_2=nV_1,\qquad I_2=-I_1/n,\qquad I_L=-I_2,\qquad Z_{\rm in}=\frac{Z_L}{n^2}
用 $V_1I_1^*+V_2I_2^*=0$ 验算理想功率守恒。有源内阻时，先折算阻抗，再从源电压扣除内阻压降。若只需将纯电阻 $R_L$ 匹配到纯电阻 $R_s$，取 $n=\sqrt{R_L/R_s}$。
#自耦结构，数清抽头两端的匝数¦L17 · pp. 37–39 · L19 · pp. 58–59
**推得** 对同向串接的理想结构，令公共段为 $N_c$，串联段为 $N_s$，全段 $N_t=N_c+N_s$。若绕组反向串接，先按点端重新写有向电压和。
|输入与输出所跨区段¦$V_o/V_i$¦$|I_i|/|I_o|$
|输入公共段，输出全段¦$N_t/N_c$¦$N_t/N_c$
|输入全段，输出公共段¦$N_c/N_t$¦$N_c/N_t$
同向结构中，公共段电流为抽头处输入和输出的电流之差。自耦变压器有直接导电路径。例，输入跨 80 匝，输出跨 100 匝，输出 4 A，则输入 5 A，公共段为 1 A。
>练习 [有限互感与瞬时储能](#exam/23)、[匹配与抽头](#exam/24)。若需从空间磁场求出 L 或 M，参见[磁通与电感](#ref/5)。
`);
