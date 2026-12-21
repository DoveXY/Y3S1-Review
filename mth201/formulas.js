"use strict";
sheet(String.raw`
1¦公式附录与复习范围¦旧表对照 · 讲次索引
2026/27 课程手册 p.4 列明，期末笔试时长 3 小时，占课程总评的 70%，覆盖全部学习成果。以下用 2024/25 正考 Appendix pp.7–8 对照公式。未见可用于核对的本届独立公式表，旧表内容仅供练习。
#旧附录上能直接定位的内容
|页码¦附录标题或条目¦复习时还要掌握
|p.7 第 1 项¦Cartesian coordinates 的梯度、散度和旋度¦[方向导数与单位法向](#l/2)，乘积法则及二重旋度
|p.7 第 1 项¦Gradient Theorem、Divergence Theorem、Curl Theorem¦[路径无关的条件](#l/3/s5)，正向边界、补线补面、投影法
|p.7 第 2 项¦球坐标变换、微小位移和体积元¦[辨认角度](#l/1/s3)，把边界写成正确的积分限
|p.7 第 3 项¦三维球坐标 Laplacian¦[二维圆盘](#l/11/s4)的极坐标 Laplacian 要分开推
|p.8 第 4 项¦区间 $[-L,L]$ 上完整实 Fourier 级数与系数¦[半区间积分](#l/7/s4)的 $2/L$、常数项、跳点取平均
**旧表已列**只表示这份旧附录上有原式。下列“会推”是复习建议，不能据此判断本场一定会发或一定不发某条公式。题干若给了定义，始终先按题干记号。
#建议独立推到结果的四条线
+从参数式到定向积分。¦求导后判断要取模、点积还是叉积。闭合边界再考虑 [三条定理](#ref/3)。
+从物理收支到偏微分方程。¦先写储量、通量与源，再用 [守恒模型](#ref/4) 化成局部方程。
+从主部到传播。¦用[特征量与判别式](#ref/6)识别常数沿哪条曲线保持，哪些位置会退化。
+从边界到模态。¦写两条分离后的常微分方程，按 [分离变量对照](#ref/7) 决定是否保留零阶，再用投影定系数。
#怎样按资料页码回看
|本站内容¦课程资料¦集中复习页码
|[向量与微分算子](#ref/2)¦201W1–2¦Final Review pp. 2–4
|[线、面与三条积分定理](#ref/3)¦201W3–5¦Final Review pp. 5–19
|[物理建模](#ref/4)¦201W6¦Final Review p. 4、201W6 pp. 10–21
|[傅里叶级数](#ref/5)¦201W7¦Final Review pp. 20–22
|[特征线与判型](#ref/6)¦201W8¦Final Review pp. 23–25
|[波动](#ref/8)、[热传导](#ref/9)、[拉普拉斯](#ref/10)¦201W9–11¦Final Review pp. 26–32
正文按 201W 课件 PDF 页序，单独标注的 Notes 与 Tutorial 另计。手册 p.3 的 W12 综合应用可配合[三类方程对照](#ref/7)和[英文答题检查](#ref/11)练习。W13 Final Review 已分散到对应主题。
`);

sheet(String.raw`
2¦向量与微分算子¦W01–02 · 几何与局部变化
以下采用右手直角坐标。先分清题目需要标量还是向量。含二阶混合偏导的恒等式按场二阶连续可微使用。
#方向、面积与弧长¦W01 pp. 10–19, 32–41
|要找的量¦公式与条件
|单位向量¦$\widehat{\mathbf a}=\mathbf a/|\mathbf a|$，要求 $\mathbf a\ne0$
|沿 $\mathbf b$ 的带符号投影¦$\mathbf a\cdot\widehat{\mathbf b}$，要投影向量再乘 $\widehat{\mathbf b}$
|夹角与面积¦$\cos\theta=(\mathbf a\cdot\mathbf b)/(|\mathbf a||\mathbf b|)$，平行四边形面积为 $|\mathbf a\times\mathbf b|$
|力矩¦$\boldsymbol\tau=\mathbf r\times\mathbf F$，力臂由参考点指向受力点
|曲线单位切向与弧长¦$\mathbf T=\mathbf r'/|\mathbf r'|$，$\ell=\int_a^b|\mathbf r'(t)|dt$
#坐标与体积元¦W01 pp. 23–30 · 2024/25 正考附录 p.7
柱坐标 $x=r\cos\theta,\ y=r\sin\theta$，故 $dV=r\,dr\,d\theta\,dz$。球坐标以 $\phi$ 为极角，$\theta$ 为方位角。
=(x,y,z)=\rho(\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi)
=dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta
旧附录用 $\theta$ 表示极角。先看哪一个角从正 $z$ 轴开始量，体积元里就乘哪一个角的正弦。
#三种算子的输出类型¦W02 pp. 4–33 · Final Review p. 2
设 $\mathbf F=(P,Q,R)$。直角坐标中的前三条在旧附录 p.7 已列。
|算子¦结果¦几何含义
|$\nabla f$¦$(f_x,f_y,f_z)$¦最速上升方向，非零时垂直于等值面
|$\nabla\cdot\mathbf F$¦$P_x+Q_y+R_z$¦单位体积的净流出
|$\nabla\times\mathbf F$¦$(R_y-Q_z,P_z-R_x,Q_x-P_y)$¦单位面积环流的定向密度
|$\Delta f$¦$f_{xx}+f_{yy}+f_{zz}$¦梯度的散度
|$D_{\mathbf a}f$¦$\nabla f\cdot\widehat{\mathbf a}$¦单位路程的变化率
#乘积法则和常用恒等式¦W06 pp. 4–5, 20 · Final Review pp. 3–4
=\nabla\cdot(f\mathbf F)=\nabla f\cdot\mathbf F+f\nabla\cdot\mathbf F
=\nabla\times(f\mathbf F)=\nabla f\times\mathbf F+f\nabla\times\mathbf F
=\nabla\cdot(\mathbf a\times\mathbf b)=\mathbf b\cdot(\nabla\times\mathbf a)-\mathbf a\cdot(\nabla\times\mathbf b)
=\nabla\times(\nabla f)=\mathbf0,\qquad \nabla\cdot(\nabla\times\mathbf F)=0
=\nabla\times(\nabla\times\mathbf F)=\nabla(\nabla\cdot\mathbf F)-\Delta\mathbf F
推导路径见[题型 03](#exam/3)和[题型 04](#exam/4)。若仅凭 $\nabla\times\mathbf F=0$ 想推回保守场，还要检查定义域。
`);

sheet(String.raw`
3¦线积分、曲面积分与三条定理¦W03–05 · 区域、方向和光滑性
参数明确时可以直接积分。遇到闭合线或闭合面，先检查定理的适用条件，再比较哪种算法更短。
#从积分记号选面积元¦W03 pp. 4–13 · W04 pp. 14–45
|原式¦参数化后¦反向
|$\int_C f\,ds$¦$\int f(\mathbf r(t))|\mathbf r'(t)|\,dt$¦不变
|$\int_C\mathbf F\cdot d\mathbf r$¦$\int\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$¦变号
|$\iint_S f\,dS$¦$\iint f|\mathbf r_u\times\mathbf r_v|\,du\,dv$¦不变
|$\iint_S\mathbf F\cdot d\mathbf S$¦$\iint\mathbf F\cdot(\pm\mathbf r_u\times\mathbf r_v)\,du\,dv$¦变号
若 $\mathbf F=\nabla\Phi$，线积分为 $\Phi(B)-\Phi(A)$。开单连通域内的 $C^1$ 场可用旋度为零判定。对未包含奇点的有孔域，单凭域内无旋不能断定全局保守。
#统一投影法¦Final Review pp. 6–7
|曲面¦朝向¦有向面积元
|$z=h(x,y)$¦$+z$¦$(-h_x,-h_y,1)\,dx\,dy$
|$x=h(y,z)$¦$+x$¦$(1,-h_y,-h_z)\,dy\,dz$
|$y=h(z,x)$¦$+y$¦$(-h_x,1,-h_z)\,dz\,dx$
取标量面积元时，对相应向量系数取模。若某投影下一条投影线与曲面相交多次，应拆成单值片或换投影。圆盘换成极坐标时别忘 $r$。
#闭合、定向与换面¦W05 pp. 4–39 · Final Review pp. 8–19
场在相应区域连同边界的邻域内连续可微，曲线与曲面允许分片光滑。下表的边界与内部方向须一致。
|定理¦替换公式¦方向
|Green¦$\oint_{\partial D}P\,dx+Q\,dy=\iint_D(Q_x-P_y)dA$¦区域在左，内孔顺时针
|Gauss¦$\iint_{\partial V}\mathbf F\cdot d\mathbf S=\iiint_V\operatorname{div}\mathbf F\,dV$¦闭合面朝外
|Stokes¦$\oint_{\partial S}\mathbf F\cdot d\mathbf r=\iint_S\operatorname{curl}\mathbf F\cdot d\mathbf S$¦右手定则
平面正向闭合线还给 $A=\frac12\oint(x\,dy-y\,dx)$。若换面，保持有向边界不变。若补面，先写 $\Phi_{\rm original}+\Phi_{\rm added}=\Phi_{\rm total}$，再扣除新增部分。
!遇到场在内部有奇点，先挖去小球或小圆，再把新增的内边界计入。参阅[涡旋的反例](#l/3/s5)。
`);

sheet(String.raw`
4¦守恒建模与单位¦W06 · 质量、动量、热量、电磁
固定控制体内，储量变化等于内部产生减去向外流失。用 Gauss 定理换成体积分，再利用区域任意性得到局部方程。
#统一的控制体方程¦W06 pp. 10–13
=\frac{d}{dt}\iiint_V u\,dV+\iint_{\partial V}\mathbf F\cdot d\mathbf S=\iiint_V s\,dV
=u_t+\nabla\cdot\mathbf F=s
|情境¦单位体积或长度储量¦通量¦局部形式
|无源质量守恒¦$\rho$¦$\rho\mathbf v$¦$\rho_t+\nabla\cdot(\rho\mathbf v)=0$
|恒速输运¦浓度 $u$¦$cu$¦$u_t+cu_x=0$
|杆中热量¦$\rho c_pT$¦$-\kappa T_x$¦$\rho c_pT_t=(\kappa T_x)_x+s$
|小振动弦的横向动量¦$\mu u_t$¦$-T_0u_x$¦$\mu u_{tt}=T_0u_{xx}$，张力恒定
若横截面积变化，把每项换成单位长度上的总量，写成 $(Au)_t+(AF)_x=As$。只有常数因子可以直接移出导数。
#系数的物理量纲¦W09 pp. 4–6 · W10 pp. 4–6
|量¦表达式或单位¦快速判断
|波速 $c$¦$\sqrt{T_0/\mu}$，$\mathrm{m/s}$¦波位移 $ct$ 具有长度单位
|热导率 $\kappa$¦$\mathrm{W/(m\,K)}$¦乘温度梯度给热流密度
|热扩散率 $k$¦$\kappa/(\rho c_p)$，$\mathrm{m^2/s}$¦$k(n\pi/L)^2t$ 无量纲
|体热源 $s$¦$\mathrm{W/m^3}$¦除 $\rho c_p$ 给升温率
#稳态与电磁场¦W06 pp. 15–20 · Final Review p. 4
导热系数为正的常数、热流为 $-\kappa\nabla T$ 时，稳态给 $\Delta T=-s/\kappa$。无源则退化成 Laplace 方程。稳态可以有恒定的非零热流。
无源真空中 $\nabla\cdot\mathbf E=\nabla\cdot\mathbf B=0$，对任一旋度方程再取旋度，用另一式消去另一场。
=\mathbf E_{tt}=c^2\Delta\mathbf E,\qquad \mathbf B_{tt}=c^2\Delta\mathbf B,\qquad c=(\mu_0\varepsilon_0)^{-1/2}
[磁场分量证明](#exam/4) · [非均匀截面建模](#exam/10) · [稳态有源温度图](#lab/m-source)
`);

sheet(String.raw`
5¦傅里叶系数、奇偶与收敛¦W07 · 全周期与半区间
令 $k_n=n\pi/L$。若区间长度为完整周期 $2L$，按全周期公式。若 $[0,L]$ 只给半段，按正弦或余弦展开处理。
#旧表原式与手推部分¦2024/25 正考附录 p.8 · Final Review pp. 20–22
=f(x)\sim\frac{a_0}2+\sum_{n\ge1}(a_n\cos k_nx+b_n\sin k_nx)
|已知区间和展开¦常数项¦正阶系数
|全周期 $[-L,L]$¦$\frac1{2L}\int_{-L}^L f$¦$\frac1L\int_{-L}^L f(x)\{\cos k_nx,\sin k_nx\}\,dx$
|半区间正弦¦无¦$\frac2L\int_0^L f(x)\sin k_nx\,dx$
|半区间余弦¦$\frac1L\int_0^L f$¦$\frac2L\int_0^L f(x)\cos k_nx\,dx$
完整周期公式见旧表，半区间系数由奇、偶延拓推得。常数项是 $a_0/2$。若直接把平均值记为 $A_0$，就不要再除一次 2。
#分部积分与筛选项¦W07 pp. 7–17, 24–26
=\int x\sin(kx)\,dx=-\frac{x\cos(kx)}k+\frac{\sin(kx)}{k^2}+C
=\int x\cos(kx)\,dx=\frac{x\sin(kx)}k+\frac{\cos(kx)}{k^2}+C
这里 $k\ne0$。遇分段函数先按拐点拆积分，表中三角函数值可直接用于端点。
|因子¦何时为零¦留下的值
|$1-(-1)^n$¦偶数阶¦奇数阶为 2
|$1+(-1)^n$¦奇数阶¦偶数阶为 2
|$\sin(n\pi/2)$¦偶数阶¦$n=2j+1$ 时为 $(-1)^j$
|$\cos(n\pi/2)$¦奇数阶¦$n=2j$ 时为 $(-1)^j$
#常见初态的结果¦W07 pp. 20–26 · W09 pp. 15–16
以下正弦与余弦系数都在 $[0,L]$ 上计算。中点对称三角形两端为零，峰高为 $h$。
|函数¦正弦系数 $b_n$¦余弦展开的常数项
|常数 $H$¦$2H[1-(-1)^n]/(n\pi)$¦$H$
|$x$¦$2L(-1)^{n+1}/(n\pi)$¦$L/2$
|$x(L-x)$¦$4L^2[1-(-1)^n]/(n\pi)^3$¦$L^2/6$
|对称三角形¦$8h\sin(n\pi/2)/(n\pi)^2$¦$h/2$
分段光滑时，跳点取延拓后的左右极限平均。若要求一个数项级数的和，优先试 $0,L,L/2$。先验明该点收敛到多少，再代入。见[方波求和](#exam/11)和[偏心拨弦](#exam/13)。
`);

sheet(String.raw`
6¦特征线与二阶判型¦W08 · 初始线、入流与混合项
一阶方程看数据沿什么曲线传播。二阶线性方程先把主部写成一致记号，再依据判别式分类。低阶项不参与判型。
#一阶齐次方程¦W08 pp. 10–14 · Lecture 8 Notes pp. 4–5 · Final Review pp. 23–24
=Au_x+Bu_y=0\quad\Rightarrow\quad x'=A,\quad y'=B,\quad \frac{du}{ds}=0
找到沿特征线不变的 $p$，局部通解写 $F(p)$。沿数据曲线求出 $F$，再回代。若需要除以某个变量，先检查其零点有没有被遗漏。
|方程¦不变量¦检查
|$au_x+bu_y=0$¦$bx-ay$¦$a,b$ 为常数且不同时为零
|$xu_x+myu_y=0$¦$y/x^m$¦这里取 $x>0$
|$u_t+cu_x=0$¦$x-ct$¦整轴初值 $g$ 给 $g(x-ct)$
#半轴入口¦W08 p. 14 · Tutorial 8 p. 2
在 $x>0,t>0$，初值 $u(x,0)=g(x)$，入口 $u(0,t)=h(t)$。当 $c>0$，
=u(x,t)=\begin{cases}g(x-ct),&x\ge ct,\\h(t-x/c),&0<x<ct.\end{cases}
连续拼合需 $g(0)=h(0)$，一阶连续还需 $h'(0)=-cg'(0)$。当 $c<0$，左端处于出流方向，边界数据必须与初值推出的 $g(-ct)$ 一致。[沿线回溯](#lab/m-halfline)
#二阶主部¦W08 pp. 16–23 · Final Review p. 25
|记号¦判别式
|$Au_{xx}+2Bu_{xy}+Cu_{yy}$¦$B^2-AC$
|$Au_{xx}+Mu_{xy}+Cu_{yy}$¦$M^2-4AC$
有 $M=2B$。若三项主系数不同时为零，判别式正为双曲，零为抛物，负为椭圆。变系数按点或分区域判断。[两套记号的切换](#lab/m-type)
对常系数 $(\partial_t+a\partial_x)(\partial_t+b\partial_x)u=0$，若 $a\ne b$，通解为 $F(x-at)+G(x-bt)$。若 $a=b$，通解为 $F(x-at)+tG(x-at)$。
!有额外低阶项或变系数时，不能只分解主部便声称解出了整个方程。求解时须代回所有项。
`);

sheet(String.raw`
7¦三类方程的分离变量对照¦W09–11 · W12 综合复习
同一个空间方程 $X''+\lambda X=0$，配上不同的另一个因子，会给出振荡、衰减或稳态空间延伸。以下按单个正阶模态比较，结论适用于相应的线性齐次方程。
#先由空间边界筛选特征函数¦Final Review pp. 26–27
记区间为 $0<x<L$，$k_n=n\pi/L$。正特征值为 $\lambda_n=k_n^2$。两端边界类型一致时有下表。
|边界¦$n\ge1$¦$n=0$
|Dirichlet · $X(0)=X(L)=0$¦$\sin(k_nx)$¦无
|Neumann · $X'(0)=X'(L)=0$¦$\cos(k_nx)$¦$X_0=1$
可把方程乘 $X$，再在整个区间分部积分。上述边界消去端点项，得到 $\lambda\int_0^L X^2dx=\int_0^L(X')^2dx\ge0$。故非平凡解不能有负特征值。零值要求 $X$ 为常数，仍须检查边界。
^一端固定、另一端导数为零
若 $X(0)=0,\ X'(L)=0$，则 $X=A\sin(kx)$，要求 $\cos(kL)=0$。故 $k=(n+1/2)\pi/L,\ n\ge0$。若左右条件互换，改用相同波数的余弦。这里的 $n=0$ 对应正波数，最低角频率为 $c\pi/(2L)$。[一端固定一端自由](#lab/m-mixed)
^
#再看另一个变量的方程¦Final Review pp. 26, 28–31
|模型¦分离后的第二个方程¦正阶解¦零阶解
|[波动](#l/9)¦$T''+c^2\lambda T=0$¦$A\cos(\omega t)$ $+B\sin(\omega t)$，$\omega=c\sqrt\lambda$¦$A+Bt$
|[热传导](#l/10)¦$T'+k\lambda T=0$¦$C e^{-k\lambda t}$，$k$ 为扩散率¦常数
|[矩形稳态](#l/11)¦$Y''-\lambda Y=0$¦$A\cosh(qy)$ $+B\sinh(qy)$，$q=\sqrt\lambda$¦$A+By$
#由已知数据求振幅
|给定数据¦如何使用¦常见疏漏
|波动的 $f,g$¦分别求初位移、初速度的系数¦正阶速度系数需除 $c\sqrt{\lambda_n}$
|热方程的 $f$¦若端点恒非零，先求稳态再展开差值¦绝热边界下平均温度守恒
|Laplace 的相对两边¦逐边展开，乘归一化双曲函数后相加¦上下边的 $y$ 与 $b-y$ 容易写反
>每道题最后验证 PDE，再验证全部边界与初态。波动方程还要查 $u_t(x,0)$。若算出的时间因子与本表不符，先回看分离时的负号。
`);

sheet(String.raw`
8¦波动方程与两组初值¦W09 · 行波、固定端与自由端
在 $u_{tt}=c^2u_{xx}$ 中取 $c>0$，初始位移 $f(x)=u(x,0)$，初始速度 $g(x)=u_t(x,0)$。先读空间范围，再决定使用全轴行波还是有限区间模态。
#无限直线上的 d’Alembert 公式¦W08 pp. 22–23 · Lecture 9 Notes pp. 5–6
=u=F(x-ct)+G(x+ct)
=u(x,t)=\frac{f(x-ct)+f(x+ct)}{2}¦+\frac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds
全轴问题中，左、右两个脚点提供初位移，两点之间的区间提供初速度。有限弦必须另外处理反射或改用分离变量。[依赖区间演示](#lab/m-cone) · [端点反射](#lab/m-reflect)
#长度为 L 的弦¦W09 pp. 12–24 · Final Review p. 29
设 $k_n=n\pi/L,\ \omega_n=ck_n$。对 $n\ge1$，
=u=u_0(t)+\sum_{n\ge1}[A_n\cos\omega_nt+B_n\sin\omega_nt]X_n(x)
=A_n=\frac2L\int_0^L fX_n\,dx,\qquad B_n=\frac{2}{L\omega_n}\int_0^L gX_n\,dx
|边界¦$X_n$¦$u_0$
|两端固定为零¦$\sin k_nx$¦0
|两端自由¦$\cos k_nx$¦$\bar f+t\bar g$
定义 $\bar f=L^{-1}\int_0^Lf(x)dx$，$\bar g$ 同理。第 $n$ 个正弦模态的周期为 $2L/(nc)$，内部固定节点有 $n-1$ 个（固定端正弦）。
#初值常见写法
|题面用语¦应设的条件
|released from rest¦$g=0$，故所有 $B_n=0$，自由端平均速度也为零
|initially straight with zero displacement¦$f=0$，所有 $A_n=0$
|fixed ends¦端点位移固定，若固定在非零高度，先减静态直线
|free ends¦端点斜率为零，允许整体平移
>沿[速度系数演示](#lab/m-kick)把 $t$ 调到零。若给出的 $g$ 含某个振型，不要忘记正弦时间系数中的频率分母。
`);

sheet(String.raw`
9¦热方程的衰减与稳态¦W10 · 定温、绝热与非零端点
令 $u_t=ku_{xx}$，$k>0$，初温 $u(x,0)=f(x)$，$0<x<L$。以下按常系数、无内部热源、侧壁绝热的一维模型。
#同样的空间特征值，一阶时间演化¦W10 pp. 9–20 · Final Review p. 30
设 $k_n=n\pi/L$。对 $n\ge1$，
=u=u_0+\sum_{n=1}^\infty C_n e^{-k k_n^2t}X_n(x),\qquad C_n=\frac2L\int_0^L fX_n\,dx
|端点条件¦$X_n$¦$u_0$¦长期极限
|两端温度零¦$\sin k_nx$¦0¦0
|两端绝热¦$\cos k_nx$¦$L^{-1}\int_0^L f\,dx$¦初始平均温度
时间常数 $\tau_n=1/(k k_n^2)$。正阶模态中，找到使 $C_n\ne0$ 的最小 $n$，这一项衰减最慢。常数模态另外保留。
#两端温度恒为 A、B¦W10 pp. 22–23 · W06 pp. 15–16
=s(x)=A+(B-A)x/L,\qquad v=u-s
用 $f-s$ 做正弦展开来求 $v$，最后 $u=s+v$。若另有与时间无关的热源，先用含源稳态方程求 $s$，它通常不再是直线。
#三种自检
+总量。¦$\frac d{dt}\int_0^Lu\,dx=k(u_x(L,t)-u_x(0,t))$。两端绝热时应为零。
+符号。¦$k>0$ 且 $\lambda_n>0$ 时，时间指数前应有负号。高频衰减更快。
+边界。¦端点给值时看 $u$，绝热看 $u_x$。若分段初值与边界不相容，把条件分别写明在开区间与 $t>0$ 成立。
[非零定温边界](#exam/18) · [绝热与平均值](#exam/19) · [全轴热核](#exam/24) · [观察远处温度](#lab/m-kernel)
`);

sheet(String.raw`
10¦拉普拉斯方程的矩形与圆盘解¦W11 · 非零边界、双曲函数与幂次
在无源稳态模型中有 $\Delta u=0$。矩形先找一对齐次边界，圆盘先处理角向周期。后一变量的取舍由其余边界或有界条件决定。
#矩形两侧同类齐次边界¦W11 pp. 4–14 · Final Review pp. 26–32
矩形 $0<x<a,\ 0<y<b$。底边给 $f(x)$，顶边给 $g(x)$。令 $k_n=n\pi/a$，$S_n(y)=\sinh(k_ny)/\sinh(k_nb)$，对 $n\ge1$，
=u(x,y)=u_0(y)+\sum_{n=1}^\infty Y_n(y)X_n(x),\quad Y_n=f_nS_n(b-y)+g_nS_n(y)
=f_n=\frac2a\int_0^a f(x)X_n(x)\,dx,\qquad g_n=\frac2a\int_0^a g(x)X_n(x)\,dx
|侧边¦$X_n(x)$¦零阶
|$u(0,y)=u(a,y)=0$¦$\sin k_nx$¦无
|$u_x(0,y)=u_x(a,y)=0$¦$\cos k_nx$¦$(1-y/b)\bar f+(y/b)\bar g$
零阶用平均值 $\bar f=a^{-1}\int_0^a f(x)dx$。若另有左右非零边界，拆分后交换 $x,y$ 和 $a,b$。不要把“导数齐次”换成“函数值齐次”。
#从单条零边界选择双曲函数¦W11 pp. 6–16
|条件¦满足条件的因子，$k>0$
|$Y(0)=0$¦$\sinh(ky)$
|$Y(b)=0$¦$\sinh(k(b-y))$
|$Y'(0)=0$¦$\cosh(ky)$
|$Y'(b)=0$¦$\cosh(k(b-y))$
通过另一端数据定倍数。若另一端给导数，求导时别漏 $k$ 和 $b-y$ 引入的负号。零阶单独解 $Y''=0$。
#圆心有界的圆盘¦W11 pp. 18–28
=u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}=0,\qquad 0<r<a
=\Theta''+n^2\Theta=0,\qquad r^2R''+rR'-n^2R=0
若 $u(a,\theta)=f(\theta)$，用 $2\pi$ 周期系数 $a_n,b_n$，则
=u=\frac{a_0}{2}+\sum_{n=1}^\infty(r/a)^n(a_n\cos n\theta+b_n\sin n\theta)
有界性排除 $\log r$ 和 $r^{-n}$。圆心温度等于边界平均值。若域为圆环，上述排除理由不成立。[圆盘题解](#exam/23) · [径向分支](#lab/m-radial) · [圆环内的对数解](#lab/m-annulus)
`);

sheet(String.raw`
11¦英文推导与独立验算¦题意识别 · 条件说明 · 收尾
下列语句供书写解题过程时参考。先根据题设确认假设成立，再把相应数学式放在句子后面。每一行都应让阅卷人看清用了什么条件。
#先把英文指令译成具体动作
|常见指令¦卷面要交付的内容
|parameterise the curve¦位置向量、参数区间、起点和走向
|evaluate directly¦从参数式或原积分定义出发完成积分
|verify using a theorem¦明确条件与方向，独立计算定理的另一边
|derive from a balance law¦定义储量、通量与源，先列积分收支，再推局部式
|find all eigenvalues¦说明负、零、正三种情况，排除平凡解
|determine the value of the series¦先判定周期延拓的左右极限，再代点
|verify the solution¦代回 PDE、所有边界及每条初态
#可用于证明或解释的句子
|适用情形¦示例
|无旋场的路径无关性¦The field is continuously differentiable on a simply connected domain and its curl vanishes. Hence it is conservative.
|补面求通量¦We close the surface with a disk and orient both pieces outwards. The required flux equals the total flux minus the flux through the disk.
|利用奇偶性¦The integrand is odd and the interval is symmetric about the origin. Its integral therefore vanishes.
|跳点收敛¦At the jump, the Fourier series converges to the mean of the two one-sided limits of the periodic extension.
|分离变量¦One side depends only on position and the other only on time. Both must be constant.
|用正交性定系数¦Multiplying by the corresponding eigenfunction and integrating over the interval isolates its coefficient.
|圆心有界¦Boundedness at the origin excludes the logarithmic term and all negative powers of the radius.
#最后一轮检查更容易漏掉的步骤
+向量题。¦是否把方向向量单位化，方向是终点减起点还是相反，点积与叉积的结果类型是否正确。
+积分题。¦检查每条边界的方向、投影域、换元因子及补线补面的贡献。
+建模题。¦先核对外流符号和单位，再确认哪些系数真的是常数。
+级数题。¦完整周期还是半段，常数是否已除以 2，跳点是否按延拓处理。
+偏微分方程。¦检查混合项系数、零模态、初速度的频率因子、双曲函数的归一化位置。
>先不看解答做一题，检查从哪一行开始与结果不符。定位到条件、计算或方向后，再回到同一节的演示改变一个参数验证。
`);
