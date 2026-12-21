"use strict";
// W06–W11. k is thermal diffusivity, κ is conductivity, unless otherwise stated.
lecture(String.raw`
6¦从守恒定律到偏微分方程¦Balance laws and mathematical modelling¦W06 pp. 4–21 · Final Review pp. 3–4¦建模 控制体 连续性方程 热传导 守恒律 泊松 麦克斯韦 质量守恒 通量 balance law conservation Maxwell Poisson
管道里流出的物质比流入的多，管内储量会下降。把这句收支关系写在任意一小段管子上，就能导出偏微分方程。关键在于先认清守恒的量，再确定通量与状态之间的关系。
#固定控制体与局部方程¦10–12, 21
选任意固定区域 $V$。记 $u$ 为每单位体积的储量，$\mathbf F$ 为每单位面积每单位时间的通量，$s$ 为每单位体积每单位时间内部产生的量。表面取外法向，流出为正。
=\frac{d}{dt}\iiint_V u\,dV=-\iint_{\partial V}\mathbf F\cdot\widehat{\mathbf n}\,dS+\iiint_V s\,dV
由 [Gauss 定理](#l/5/s2) 把表面积分改为体积分。区域固定，场足够光滑，可以把时间导数移入积分号。
=\iiint_V(u_t+\nabla\cdot\mathbf F-s)\,dV=0
上式对每个足够小的区域都成立。若连续的被积函数在某一点严格为正，在该点附近取小球，积分也会严格为正，矛盾。负值同理。因此有**局部守恒律**。
=u_t+\nabla\cdot\mathbf F=s
~m-balance
>英文推导可写 “By the divergence theorem, the net outward flux becomes a volume integral. Since the control volume is arbitrary, the continuous integrand vanishes pointwise.”
#质量通量为什么是密度乘速度¦13
密度为 $\rho$ 的流体以速度 $\mathbf v$ 穿过单位面积，法向速度乘密度就是单位时间通过的质量。无质量源时，代入 $u=\rho,\ \mathbf F=\rho\mathbf v$ 得连续性方程。
=\rho_t+\nabla\cdot(\rho\mathbf v)=0
=\rho_t+\mathbf v\cdot\nabla\rho=-\rho\nabla\cdot\mathbf v
左边是跟着一个流体质点看到的密度变化。若速度场无散度，沿质点路径密度保持不变。取一维恒速 $v=c$，可得 [W08 的输运方程](#l/8)。
~m-density
例如一维 $v=ax$ 的速度梯度是 $a$。两个质点的距离变为初值的 $e^{at}$ 倍，沿途密度变为初值的 $e^{-at}$ 倍。把 $(\rho v)_x$ 直接写成 $v\rho_x$ 会遗漏膨胀项。
#热流、热源与稳态¦W06 pp. 14–17 · W10 pp. 4–6
均匀固体中温度为 $T$，单位体积热容为 $\rho c_p$。温度越高，储存的热量越多。Fourier 热传导定律表明，热量沿温度降低方向流动。
=u=\rho c_pT,\qquad \mathbf q=-\kappa\nabla T
=\rho c_p T_t-\nabla\cdot(\kappa\nabla T)=s
若 $\rho,c_p,\kappa$ 均为正常数，记热扩散率 $k=\kappa/(\rho c_p)$，则 $T_t=k\Delta T+s/(\rho c_p)$。导热系数随位置改变时，必须保留散度内的 $\kappa$ 或按乘积法则展开。
~m-source
|额外条件¦方程¦物理检查
|无源 $s=0$¦$T_t=k\Delta T$¦温度峰顶不会继续升温
|稳态 $T_t=0$¦$\Delta T=-s/\kappa$¦正热源使一维曲线凹向下
|稳态且无源¦$\Delta T=0$¦一维解为直线，允许有恒定热流
!在上面固定的约定下，正源项与负梯度通量给出负号。看到 Poisson 方程写成 $\Delta T=f$ 时，先核对 $f$ 是否已经包含 $-1/\kappa$。
若杆的横截面积 $A(x)$ 变化，侧壁绝热，每个截面上的温度近似均匀，要看整张截面每秒流过的热量。在稳态无源的情况下，这个量不随位置改变，所以 $(Aq)'=0$。
例 · 长度与导热系数都取 1，两端温度从左到右为 1 和 0。令 $A=1+ax$，$a>-1$。把 $q=-T'$ 代入 $Aq=Q$ 并积分，得到
=T(x)=1-\frac{\log(1+ax)}{\log(1+a)},¦\quad Q=\frac{a}{\log(1+a)}\quad(a\ne0)
~m-section
若 $a=0$，直接积分得 $T=1-x$ 和 $Q=1$。截面较窄的位置需要更大的热流密度，因此温度曲线更陡。带热源的推导见[变截面杆](#exam/10)。
#为什么弦是时间二阶¦W06 p. 18 · W09 pp. 4–6
弦的横向位移记作 $u(x,t)$，均匀线密度为 $\mu$，张力大小为 $T_0$。守恒量是横向动量，单位长度动量为 $\mu u_t$。小斜率下张力的竖直分量约为 $T_0u_x$。
在 $[a,b]$ 上，右端向右拉，左端向左拉，所以合力是两端斜率之差乘张力。
=\frac{d}{dt}\int_a^b\mu u_t\,dx=T_0[u_x(b,t)-u_x(a,t)]
=\mu u_{tt}=T_0u_{xx},\qquad c=\sqrt{T_0/\mu}
~m-stringforce
若斜率恒定，两端竖直拉力相抵，加速度为零。若弦向上鼓，中心附近 $u_{xx}<0$，有向下的回复加速度。题设的初位移与初速度都要进入[最终解](#l/9)。
#由两个旋度消去磁场¦W06 pp. 4–8, 19–20 · Final Review p. 4
Maxwell 方程的积分形式中，封闭面的通量用 Gauss 定理局部化，闭合回路上的环流用 Stokes 定理局部化。在无自由电荷、无电流的真空内，场足够光滑时
=\nabla\cdot\mathbf E=0,\qquad \nabla\cdot\mathbf B=0
=\nabla\times\mathbf E=-\mathbf B_t,\qquad \nabla\times\mathbf B=\mu_0\varepsilon_0\mathbf E_t
+给电场方程再取一次旋度，交换空间与时间导数。¦$\nabla\times(\nabla\times\mathbf E)=-\partial_t(\nabla\times\mathbf B)$。
+用另一条旋度方程替换右侧。¦右侧变为 $-\mu_0\varepsilon_0\mathbf E_{tt}$。
+用二重旋度恒等式及无散度条件。¦左侧为 $\nabla(\nabla\cdot\mathbf E)-\Delta\mathbf E=-\Delta\mathbf E$。
两个负号相消，得到 $\mathbf E_{tt}=c^2\Delta\mathbf E,\ c=1/\sqrt{\mu_0\varepsilon_0}$。向量的拉普拉斯在直角坐标中逐分量计算。
~m-em
**建议会推** · [题型 04](#exam/4) 从磁场出发，演示如何不依赖二重旋度公式直接验证一项。建模题还可用[物理量与单位表](#ref/4)核对系数。
?同一根稳态细杆侧壁绝热、内部无热源。截面乙的面积是甲的一半，乙处的非零轴向热流密度与甲相比如何变化？¦2¦减半¦不变¦加倍¦同一根杆各截面的总热流率 $Aq$ 一样。截面积越小，热流密度越大。
?把外流定义为正，储量随时间的变化等于什么？¦2¦净流出加内部源¦净流出减内部源¦内部源减净流出¦穿过边界离开的量会使控制体内部储量降低。
?无源质量守恒中 $\nabla\cdot(\rho\mathbf v)$ 如何展开？¦1¦$\rho\nabla\cdot\mathbf v$¦$\mathbf v\cdot\nabla\rho+\rho\nabla\cdot\mathbf v$¦$\nabla\rho\times\mathbf v$¦散度作用于两个因子，结果为标量。
?热流 $\mathbf q=-\kappa\nabla T$，导热系数为常数，稳态有均匀正热源 $s$。应满足哪一式？¦0¦$\Delta T=-s/\kappa$¦$\Delta T=0$¦$\Delta T=s/\kappa$¦稳态给 $\nabla\cdot\mathbf q=s$，带入热流的负号。
?一根弦的张力变为四倍，线密度不变，波速如何变化？¦1¦增至四倍¦增至两倍¦保持不变¦波速是张力与线密度之比的平方根。
?无源真空中把 $\nabla\times(\nabla\times\mathbf E)$ 写成 $-\Delta\mathbf E$，用到了什么条件？¦2¦$\nabla\times\mathbf E=0$¦$\mathbf E_t=0$¦$\nabla\cdot\mathbf E=0$¦二重旋度等于散度的梯度减去向量拉普拉斯。
`);

lecture(String.raw`
7¦傅里叶级数与半区间展开¦Fourier series, convergence and half-range expansions¦W07 pp. 4–28 · Final Review pp. 20–22¦正交 周期延拓 正弦级数 余弦级数 傅里叶系数 Gibbs Dirichlet 奇延拓 偶延拓 orthogonality convergence
一根弦可以同时以许多形状振动。给定初始形状，要知道各个模态占多少，就把它分别投影到不同频率的正弦或余弦上。这些投影系数正是后面三类边值问题所需的数据。
#先用正交性挑出一个系数¦4–6
向量的垂直由内积为零判定。对函数 $f,g$，在区间 $[-L,L]$ 上定义内积 $\langle f,g\rangle=\int_{-L}^{L}fg\,dx$。把 $k_n=n\pi/L$ 作为第 $n$ 个波数，$m,n\ge1$。
|相乘的函数¦在 $[-L,L]$ 的积分
|$\sin k_mx,\ \cos k_nx$¦为零，乘积是奇函数
|两个正弦或两个余弦，$m\ne n$¦为零，积化和差后每项覆盖完整周期
|同阶正弦平方或余弦平方¦$L$
|两个常函数 1¦$2L$
~m-orth
若 $f=2+3\cos k_2x-\sin k_3x$，两边乘 $\cos k_2x$ 并积分。常数项和正弦项都消失，内积为 $3L$。除以基函数的平方积分 $L$，得到系数 3。
#任意周期与常数项¦W07 pp. 15–19 · Final Review p. 20
先从完整周期 $T$ 得到半周期 $L=T/2$。用下面的约定，常数项写成 $a_0/2$。
=f(x)\sim\frac{a_0}{2}+\sum_{n=1}^\infty\left(a_n\cos k_nx+b_n\sin k_nx\right)
=a_n=\frac1L\int_{-L}^{L}f(x)\cos k_nx\,dx,\qquad n=0,1,\ldots
=b_n=\frac1L\int_{-L}^{L}f(x)\sin k_nx\,dx,\qquad n=1,2,\ldots
**旧表已列** · 2024/25 正考附录 p.8。令 $n=0$，得到 $a_0/2=(2L)^{-1}\int_{-L}^{L}f$，恰好是一周期平均值。
~m-period
若题目在 $(a,b)$ 上给出**整个周期**，取 $L=(b-a)/2$，令 $\xi=x-(a+b)/2$。在 $[-L,L]$ 上展开 $f(\xi+(a+b)/2)$，最后换回 $x$。若题目给的只是半段，就要先读清延拓方式。
#奇偶性让一半系数自动消失¦7–9, 17
在对称区间上，偶函数乘正弦是奇函数，故偶函数只留常数和余弦。奇函数乘余弦是奇函数，故奇函数只留正弦，平均值也为零。
取 $f(x)=|x|$，$-\pi\le x\le\pi$，周期延拓。平均值是三角形的面积除以底长，得到 $\pi/2$。对 $n\ge1$ 分部积分。
=a_n=\frac2\pi\int_0^\pi x\cos(nx)\,dx=\frac{2[(-1)^n-1]}{\pi n^2}
故只有奇次余弦留下。
=|x|=\frac{\pi}{2}-\frac4\pi\sum_{j=0}^{\infty}\frac{\cos((2j+1)x)}{(2j+1)^2}
~m-series
!区分“函数奇偶性”和“谐波序号奇偶性”。前者决定用正弦还是余弦，后者要从计算出的系数或额外对称性判断。
#跳点、端点与数项级数¦W07 pp. 10–14 · Final Review p. 20
对分段光滑的周期函数，Dirichlet 收敛定理给出级数在点 $x$ 收敛到左右极限的平均。
=S(x)=\frac{f(x-0)+f(x+0)}2
左右极限要在周期延拓后取。若 $f(x)=x$ 定义在 $(-\pi,\pi)$，则在 $x=\pi$ 的左极限为 $\pi$，右极限为 $-\pi$，级数收敛到 0。单独把 $f(\pi)$ 改成 10 不会改变任何一个积分系数。
~m-jump
对上节 $|x|$ 的级数取 $x=0$。此处连续，每个余弦为 1，移项得到 $\sum_{j\ge0}(2j+1)^{-2}=\pi^2/8$。若想求带交错符号的和，先找能让三角函数产生该符号的点。
#半区间的奇延拓和偶延拓¦W07 pp. 20–23, 27–28 · Final Review pp. 21–22
只在 $0<x<L$ 给出数据时，先决定怎样填上负半轴，再作 $2L$ 周期延拓。奇延拓令 $f(-x)=-f(x)$，偶延拓令 $f(-x)=f(x)$。
|目的¦系数¦端点特征
|正弦级数¦$b_n=\frac2L\int_0^L f(x)\sin k_nx\,dx$，$n\ge1$¦基函数在两端为零
|余弦级数¦$a_n=\frac2L\int_0^L f(x)\cos k_nx\,dx$，$n\ge0$¦基函数在两端导数为零
**会推** · 负半段和正半段的贡献相等，于是系数从完整区间的 $1/L$ 变成 $2/L$。余弦级数常数项仍是 $a_0/2$。
~m-extension
例如 $f=x$ 在 $(0,L)$ 的正弦系数为 $2L(-1)^{n+1}/(n\pi)$，余弦系数为 $2L[(-1)^n-1]/(n\pi)^2$（$n\ge1$），余弦展开另有常数 $L/2$。正弦展开在端点 $L$ 取 0，余弦展开取 $L$，两者在开区间内都恢复原函数。
#分段直线在拐点怎样处理¦W07 pp. 24–26 · W09 pp. 15–16
设一根长 $L$ 的弦两端为零，中点拨到高度 $h$，两侧各为直线。斜率在中点由 $2h/L$ 变为 $-2h/L$。正弦系数分两段做分部积分，连续函数在中点产生的第一轮边界项相抵。
=b_n=\frac{2}{Lk_n}\int_0^L f'(x)\cos k_nx\,dx
=b_n=\frac{4h}{L^2k_n^2}\left(2\sin\frac{n\pi}2-\sin n\pi\right)=\frac{8h}{n^2\pi^2}\sin\frac{n\pi}2
~m-triangle
!按 W09 p.15 给定的中点峰高 $h$，两段积分合起来的系数是 $8h$，与 W07 p.26 的单位峰高结果一致。W09 p.16 写成了 $4h$。把 $x=L/2$ 代回级数，用前面的奇数平方倒数和检验，只有 $8h$ 能还原峰高。
>下一步把系数代入 [W09 弦振动](#l/9)、[W10 热传导](#l/10) 或 [W11 稳态边值问题](#l/11)，看同一空间形状如何随另一个变量变化。
?函数的基本周期为 6，用 $[-L,L]$ 记法时基波角频率为多少？¦1¦$\pi/6$¦$\pi/3$¦$2\pi/3$¦半周期为 3，基波角频率是 $\pi/L=2\pi/6$。
?按本讲约定，$f(x)=5$ 的 $a_0$ 是多少？¦2¦0¦5¦10¦常数项 $a_0/2$ 才是平均值。
?偶函数的傅里叶级数必然消失的是哪类项？¦0¦全部正弦项¦全部奇次谐波¦常数项¦偶函数乘正弦得到奇函数。能否消去某些谐波序号需另算。
?分段光滑周期函数的跳点左极限为 5，右极限为 $-1$，该点函数值为 7。级数收敛到哪里？¦1¦7¦2¦3¦取两侧平均 $(5-1)/2=2$。
?在 $[0,L]$ 做正弦级数，系数积分前应乘什么？¦2¦$1/(2L)$¦$1/L$¦$2/L$¦奇延拓后乘正弦为偶函数，半区间贡献乘 2。
?对中点峰高为 1、两端为零的对称三角形，第一正弦系数是多少？¦0¦$8/\pi^2$¦$4/\pi^2$¦$2/\pi$¦正弦的第一模态与两侧线段都同号，两段应相加。
`);

lecture(String.raw`
8¦特征线、输运与二阶方程分类¦Characteristics, transport and classification of PDEs¦W08 pp. 4–23 · Final Review pp. 23–25¦线性 一阶方程 特征曲线 入流边界 混合偏导 判别式 双曲 抛物 椭圆 算子分解 transport classification
一团染料在恒速水流中平移。要知道某处此刻的浓度，沿着水流反向追踪到最早给出数据的位置。特征线法把这种追踪写成常微分方程。
#读出方程的阶数与数据¦4–8
偏微分方程（PDE）含多元未知函数的偏导，最高阶偏导决定阶数。线性要求 $u$ 及各阶导数只以一次形式出现，系数可依赖自变量。$u_t+xu_x=0$ 线性，$u_t+uu_x=0$ 非线性。
|条件¦典型表达式¦限制的量
|初始条件 IC¦$u(x,0)=f(x)$¦某一时刻的整个状态
|Dirichlet 边界¦$u(0,t)=g(t)$¦端点函数值
|Neumann 边界¦$\partial_{\mathbf n}u=h$¦朝外的法向导数
|Robin 边界¦$\alpha u+\beta\partial_{\mathbf n}u=q$¦函数值与法向导数组合
题目若直接给 $u_x(0,t)$，不用替它换号。若给出的是外法向导数，左端为 $-u_x(0,t)$，右端为 $u_x(L,t)$。
~m-fixtest
检验候选解时，先代回 PDE，再代 IC 与每个边界。例 $u=e^{-at}\sin(3x)$ 代入 $u_t=ku_{xx}$，得到 $a=9k$。在 $[0,\pi]$ 满足零值边界，在 $[0,1]$ 却一般不满足。
#一阶齐次方程的特征曲线¦W08 pp. 10–11 · Lecture 8 Notes pp. 4–5 · Final Review p. 23
设 $A(x,y)u_x+B(x,y)u_y=0$。令 $x'=A,\ y'=B$，沿此曲线用链式法则。
=\frac{d}{ds}u(x(s),y(s))=A u_x+B u_y=0
找到沿曲线不变的一项 $p(x,y)$，各条特征线便可用 $p=C$ 编号。局部通解为 $u=F(p)$。若 $A,B$ 为不同时为零的常数，可取 $p=Bx-Ay$。
~m-character
换成 $xu_x-yu_y=0,\ x>0$，有 $dy/dx=-y/x$，所以 $(xy)'=0$。在 $x=1$ 给定 $u(1,y)=1+y^2$，每条特征线都经过这条直线一次，得到 $u=1+x^2y^2$。
!除以 $A$ 或 $B$ 之前先检查零点。若数据沿同一条特征线给出，冲突的值会导致无解，相同的值通常也只确定那一条线，不能唯一确定整个区域。
#整条实线上的输运¦W08 pp. 12–13 · Final Review p. 24
对 $u_t+cu_x=0$，把 $t$ 当参数。速度为 $dx/dt=c$，所以 $x-ct=\xi$ 沿线保持不变。在初始线 $t=0$ 上，脚点就是 $x=\xi$。
=u(x,0)=g(x)\quad\Longrightarrow\quad u(x,t)=g(x-ct)
~m-transport
当 $c>0$ 时，初始峰值在 $x=x_0$，后来的峰满足 $x-ct=x_0$，所以峰向右移。若 $c<0$，峰向左移。代回可见 $u_t=-cg'$ 与 $cu_x=cg'$ 正好抵消。
#半轴问题先看回溯线撞到哪条轴¦W08 p. 14 · Tutorial 8 p. 2
在 $x,t>0$ 内取 $c>0$。初值为 $u(x,0)=g(x)$，入口给 $u(0,t)=h(t)$。从目标点沿特征线往回走，先到水平轴读 $g$，先到竖轴读 $h$。
=u(x,t)=\begin{cases}g(x-ct),&x\ge ct,\\ h(t-x/c),&0<x<ct.\end{cases}
~m-halfline
例如 $c=2$，要算 $u(1,2)$，水从左端到 $x=1$ 用时 $1/2$，应读入口的 $h(3/2)$。算 $u(5,2)$ 时，应读初值 $g(1)$。两支在 $x=ct$ 处连续需要 $g(0)=h(0)$，要使一阶导连续还需 $h'(0)=-cg'(0)$。
若 $c<0$，左边界是出流端。所有内部点的回溯线都到达初始线，强行再给不匹配的 $h(t)$ 就会矛盾。
#二阶线性方程按主部分类¦W08 pp. 16–20 · Lecture 8 Notes pp. 5–8 · Final Review p. 25
先合并混合偏导，整理成 $Au_{xx}+2Bu_{xy}+Cu_{yy}+Du_x+Eu_y+Fu=G$。只观察二阶主部。若 $(A,B,C)\ne(0,0,0)$，取 $\Delta=B^2-AC$。
|判别式¦类型¦代表
|$\Delta>0$¦双曲型 hyperbolic¦$u_{tt}-c^2u_{xx}=0$
|$\Delta=0$¦抛物型 parabolic¦$u_t-ku_{xx}=0$
|$\Delta<0$¦椭圆型 elliptic¦$u_{xx}+u_{yy}=0$
~m-type
!Lecture 8 Notes 把混合项写成 $Mu_{xy}$，用 $M^2-4AC$。W08 和 Final Review 写 $2Bu_{xy}$，用 $B^2-AC$。二者差正因子 4，判断完全相同。若三个主系数同时为零，该点要单独说明阶数退化。
例 $u_{xx}+4u_{xy}+xu_{yy}+u=0$ 给 $\Delta=4-x$，因此 $x<4$ 双曲，$x=4$ 抛物，$x>4$ 椭圆。不能只在原点附近判断全域类型。
#因式分解得到两列行波¦W08 pp. 22–23 · Tutorial 8 p. 3
常系数且混合偏导可交换时，可像处理多项式一样分解微分算子。
=\partial_t^2-c^2\partial_x^2=(\partial_t+c\partial_x)(\partial_t-c\partial_x)
对 $c>0$，引入独立变量 $\xi=x-ct,\eta=x+ct$，原方程化为 $u_{\xi\eta}=0$。先对 $\eta$ 积分，再对 $\xi$ 积分，得到 $u=F(\xi)+G(\eta)$。这样既验证候选解，也说明为何得到了通解。
~m-waves
重复因子要另处理，例如 $(\partial_t+c\partial_x)^2u=0$ 在 $(\xi,t)$ 坐标中变为沿特征方向的二阶导为零，故 $u=F(x-ct)+tG(x-ct)$。参阅[非对称传播速度](#exam/16)。
?对 $2u_x+3u_y=0$，哪个量沿特征线不变？¦2¦$2x+3y$¦$3x+2y$¦$3x-2y$¦沿 $(2,3)$ 求方向变化，得到 $2\cdot3+3(-2)=0$。
?$u_t-2u_x=0$，初值 $g(x)$，在整条实线上的解是什么？¦0¦$g(x+2t)$¦$g(x-2t)$¦$g(2x+t)$¦速度为 $-2$，特征量为 $x+2t$。
?半轴入口速度为 3，给定入口值 $h(t)$。点 $(x,t)=(3,4)$ 应读什么？¦1¦$h(1)$¦$h(3)$¦$h(4)$¦入口到此处用时 1，回溯到 $4-1=3$。
?$u_{xx}+6u_{xy}+9u_{yy}=0$ 属于哪类？¦1¦双曲型¦抛物型¦椭圆型¦混合项给 $B=3$，所以 $\Delta=9-9=0$。
?当某点三个二阶主系数同时为零，应如何判断？¦2¦一定是抛物型¦一定是椭圆型¦二阶主部退化，单独看剩余项¦三种分类以二阶主部非零为前提。
?一个二阶方程有两个不同的实输运因子，通常需要几个任意函数表示通解？¦1¦一个¦两个¦零个¦在两个独立特征变量下，混合偏导为零，积分得到两个任意函数之和。
`);

lecture(String.raw`
9¦波动方程与弦的振动¦The wave equation and normal modes¦W09 pp. 4–24 · Final Review pp. 26–29¦分离变量 固定端 自由端 本征函数 特征值 零模态 驻波 达朗贝尔公式 Dirichlet Neumann d'Alembert
把同一根弦按住两端或允许两端自由滑动，能出现的振型就变了。空间边界先筛选允许的振型，初位移和初速度再决定每个振型的时间振幅。
#先判断是行波还是驻波问题¦W08 pp. 22–23 · W09 pp. 4–7 · Lecture 9 Notes pp. 5–6
均匀细弦作小幅横振动，忽略阻尼与外力。设张力为 $T_0$，线密度为 $\mu$，则由[弦段受力](#l/6/s3)得
=u_{tt}=c^2u_{xx},\qquad c=\sqrt{T_0/\mu}>0
时间有二阶导，需给 $u(x,0)=f(x)$ 和 $u_t(x,0)=g(x)$。在无限直线上，可把两列行波 $F(x-ct)+G(x+ct)$ 在 $t=0$ 的条件相加、相减，得到 d’Alembert 公式。
=u(x,t)=\frac{f(x-ct)+f(x+ct)}2¦+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds
~m-cone
若 $g=0$，初始形变分成向左右传播的两个半振幅波。若 $f=0$，初速度在整个回溯区间上的积分都会影响该点。有限区间还有端点约束，不能直接把只在 $[0,L]$ 定义的数据当作全轴函数。
如果两端固定为零，可以把 $f,g$ 先向左作奇延拓，再以 $2L$ 为周期延拓。关于 $0,L$ 的奇对称使两个端点始终保持零位移。两端自由时用偶延拓，光滑解在端点处的空间导数为零。
~m-reflect
初始脉冲到达固定端后翻转，撞到自由端时保留原来的符号。可在端点处把两个半波相加检验固定端的位移，或比较两半波的斜率检验自由端。
#分离变量与特征值符号¦W09 pp. 9–12 · Final Review pp. 26–27
在 $0<x<L$ 设非平凡乘积解 $u=X(x)T(t)$。将两边分别整理成只含一个自变量的式子，它们对所有 $x,t$ 都相等，只能同为常数。
=\frac{X''}{X}=\frac{T''}{c^2T}=-\lambda
=X''+\lambda X=0,\qquad T''+c^2\lambda T=0
可在因子非零的开区间内作除法，再用连续性延拓。空间方程要连同两端边界一起解。以两端固定 $X(0)=X(L)=0$ 为例。
|参数¦施加左端后的候选¦右端条件
|$\lambda=-q^2<0$¦$X=D\sinh(qx)$¦$\sinh(qL)\ne0$，只剩零解
|$\lambda=0$¦$X=Dx$¦$DL=0$，只剩零解
|$\lambda=q^2>0$¦$X=D\sin(qx)$¦$qL=n\pi$，$n=1,2,\ldots$
~m-spectrum
**需要推导** · 旧表 p.8 给出傅里叶系数。先用边界推导特征值，才能决定如何投影。英文可写 “A non-trivial solution requires the determinant of the boundary system to vanish.”
#固定端的正弦模态¦W09 pp. 12–14 · Final Review pp. 27–29
令 $k_n=n\pi/L,\ \omega_n=ck_n$。第 $n$ 个模式的波数为 $k_n$，空间特征值为 $k_n^2$，角频率为 $\omega_n$。三者量纲不同。
=u(x,t)=\sum_{n=1}^\infty T_n(t)\sin(k_nx),\quad T_n(t)=A_n\cos(\omega_nt)+B_n\sin(\omega_nt)
代 $t=0$ 得 $A_n$ 是 $f$ 的正弦系数。先求时间导数再代 $t=0$，得到 $\omega_n B_n$ 才是 $g$ 的正弦系数。
=A_n=\frac2L\int_0^L f(x)\sin(k_nx)\,dx
=B_n=\frac{2}{L\omega_n}\int_0^L g(x)\sin(k_nx)\,dx
~m-standing
例如 $L=\pi,\ c=2,\ f=3\sin x,\ g=4\sin 2x$。初位移只激发第一模态，初速度只激发第二模态，且 $\omega_2=4$。
=u=3\cos(2t)\sin x+\sin(4t)\sin(2x)
自检时求 $u_t(x,0)=4\sin(2x)$。若直接把速度系数 4 当成 $B_2$，会得到四倍的初速度。
~m-kick
#中点拨弦与奇数模态¦W09 pp. 15–16 · W07 pp. 24–26
两端固定，中点拨到 $h$ 后静止释放，初位移是关于中点对称的折线。偶数阶正弦关于中点反对称，两半积分相消。静止释放给 $B_n=0$。用 [W07 拐点积分](#l/7/s5) 的结果，
=u(x,t)=\frac{8h}{\pi^2}\sum_{n=1}^\infty\frac{\sin(n\pi/2)}{n^2}\cos(\omega_nt)\sin(k_nx)
~m-pluck
所有奇次模态在 $t=L/(2c)$ 的时间余弦都为零，弦在这一瞬间拉直，但质点仍有速度。到 $t=L/c$ 时形状整体上下翻转。计算用有限项会在尖角附近略有误差。
#自由端保留整体运动¦W09 pp. 18–21 · Final Review pp. 27–29
两端自由时 $X'(0)=X'(L)=0$。正特征值仍为 $k_n^2$，但空间函数改成 $\cos k_nx$。若 $\lambda=0$，常数 $X_0=1$ 合法，时间方程 $T_0''=0$。
=u(x,t)=\bar f+\bar g\,t+\sum_{n=1}^\infty T_n(t)\cos(k_nx),\quad T_n=A_n\cos\omega_nt+B_n\sin\omega_nt
其中 $\bar f=L^{-1}\int_0^L f$，$\bar g=L^{-1}\int_0^L g$。正阶系数把前面两条积分中的正弦换成余弦即可。
~m-free
例 $L=\pi,\ c=1,\ f=1+\cos 2x,\ g=2$。解为 $1+2t+\cos(2t)\cos(2x)$。两端的位移会变，但 $u_x$ 在端点总为零。空间平均位移以速度 2 上升。
!零阶必须单独解。把 $n=0$ 代进含 $1/\omega_n$ 的式子会除以零。常量项的投影系数为 $1/L$，正阶才用 $2/L$。
**一端固定，另一端自由** · Tutorial 9 第 5 题（解答 p. 3）。取 $X(0)=0$ 与 $X'(L)=0$。负特征值和零特征值下只有平凡解。若 $\lambda=k^2>0$，左端条件先留下 $X=A\sin(kx)$，右端要求 $Ak\cos(kL)=0$。对非平凡解有
=k_n=\frac{(n+1/2)\pi}{L},\qquad \omega_n=ck_n,\qquad n=0,1,2,\ldots
~m-mixed
这里从 $n=0$ 开始编号，对应习题中从 1 开始的第 $n+1$ 个模态。基频对应四分之一波长容纳在弦长内，因此周期为 $4L/c$。两端条件互换时保留相同波数，空间部分改为余弦。
#交卷前怎样独立核验¦W09 pp. 23–24 · Final Review p. 29
+查 PDE。¦每个模态的时间二阶导给 $-\omega_n^2$，空间二阶导给 $-k_n^2$，两边应差 $c^2$ 的比例。
+查两端。¦Dirichlet 代入 $u$，Neumann 代入 $u_x$。不能只查 $x=0$。
+查初态。¦把 $t=0$ 分别代入 $u$ 和 $u_t$，检验速度项是否除过 $\omega_n$。
+查物理意义。¦无阻尼驻波随时间振荡。若计算出了随时间单调衰减的指数，应回看时间方程。
?左端固定、右端自由，长度为 $L$。最低角频率是多少？¦1¦$0$¦$c\pi/(2L)$¦$c\pi/L$¦波数满足 $\cos(kL)=0$，最小正根为 $\pi/(2L)$，乘波速得到角频率。
?均匀弦满足 $u_{tt}=9u_{xx}$，波速是多少？¦2¦9¦81¦3¦方程右侧系数为 $c^2$，取正平方根。
?两端固定时，$\lambda=0$ 会留下什么空间解？¦0¦只有零解¦非零常数¦任意一次函数¦$X=A+Bx$ 同时满足两端为零，只能令两个系数均为零。
?$L=2,\ c=3$，第二模态的角频率为多少？¦1¦$\pi$¦$3\pi$¦$9\pi^2$¦用 $\omega_n=cn\pi/L$，注意特征值和频率的区别。
?已知某模态的初速度系数为 6，角频率为 3，时间正弦项系数是多少？¦0¦2¦6¦18¦对 $B\sin\omega t$ 求导得 $\omega B\cos\omega t$，故 $B=6/3$。
?自由端弦的平均初位移为 2，平均初速度为 $-1$。零模态是什么？¦2¦$2e^{-t}$¦$2\cos t-\sin t$¦$2-t$¦零特征值给时间二阶导为零，故平均位移随时间线性变化。
?无限弦只给非零初速度，d’Alembert 公式中影响 $(x,t)$ 的初速度来自哪里？¦1¦只有两个端点¦整个 $[x-ct,x+ct]$¦整条实线¦速度贡献是这个有限区间上的积分，再除以 $2c$。
`);

lecture(String.raw`
10¦热方程、扩散与绝热边界¦Heat equation, diffusion and insulated ends¦W10 pp. 4–23 · Final Review pp. 26–30¦热扩散率 热流 正弦展式 余弦展式 平均温度 稳态 时间常数 heat diffusion insulation transient
把一根温度不均的杆放一段时间，细小的温度起伏会先消失。若两端接冰水，整根杆最终接近零度。若两端绝热，最终温度由初始平均值决定。这两种答案只差一个边界条件。
#在小杆段上列热量收支¦W10 pp. 4–7 · W06 p. 14
设均匀杆截面积 $A$、质量密度 $\rho$、比热容 $c_p$、导热系数 $\kappa$ 为正常数，侧壁绝热，内部无热源。温度为 $u$，沿正 $x$ 方向的热流密度 $q=-\kappa u_x$。对 $[x,x+\Delta x]$，
=\rho c_p A\Delta x\,u_t\approx A[q(x,t)-q(x+\Delta x,t)]
除以体积并取极限，得 $\rho c_pu_t=-q_x=\kappa u_{xx}$。记 $k=\kappa/(\rho c_p)$，单位是 $\mathrm{m^2/s}$。
=u_t=ku_{xx},\qquad 0<x<L,\quad t>0
~m-rod
温度的一阶空间导数决定热流，二阶空间导数决定这里的温度变化率。若温度分布为一条斜直线，流入和流出的热流相同，尽管有热流，温度并不随时间变化。
#分离变量后为什么是衰减指数¦W10 pp. 9–14 · Final Review pp. 26–28
取 $u=XT$ 并把 $X''/X=T'/(kT)$ 置为 $-\lambda$，得到
=X''+\lambda X=0,\qquad T'+k\lambda T=0
空间方程和 [W09](#l/9/s1) 一样，时间方程只有一阶。正特征值 $\lambda_n=(n\pi/L)^2$ 时，时间因子 $e^{-k\lambda_n t}$，时间常数为
=\tau_n=\frac{1}{k\lambda_n}=\frac{L^2}{k n^2\pi^2}
~m-decay
将杆长增加一倍，所有时间常数变为四倍。把模态序号从 1 换成 3，衰减到原来 $1/e$ 所需时间变成原来的 $1/9$。这解释了初始温度中细小起伏消失更快的现象。
#两端保持零温度¦W10 pp. 12–15 · Final Review p. 30
若 $u(0,t)=u(L,t)=0$，空间基函数取 $\sin(k_nx)$，$k_n=n\pi/L$。给定 $u(x,0)=f(x)$，初值用正弦级数展开。
=u(x,t)=\sum_{n=1}^\infty C_n e^{-k k_n^2t}\sin(k_nx)
=C_n=\frac2L\int_0^L f(x)\sin(k_nx)\,dx
例 $L=\pi,\ k=1/2,\ f(x)=2\sin x-\sin 3x$。由正交性直接读出 $C_1=2,\ C_3=-1$，其余全零。
=u=2e^{-t/2}\sin x-e^{-9t/2}\sin3x
~m-smooth
若初温恒为 $H$，而两端在 $t>0$ 才接冰水，得 $C_n=2H[1-(-1)^n]/(n\pi)$。只留奇次项。初温与边界在角点不相容，描述初值时应指明 $0<x<L$。
~m-cooling
#绝热两端与守恒的平均温度¦W10 pp. 17–20 · Final Review pp. 27–30
两端未交换热量，$q=0$，故 $u_x(0,t)=u_x(L,t)=0$。沿杆积分可独立检查总热量。
=\frac{d}{dt}\int_0^Lu\,dx=k[u_x(L,t)-u_x(0,t)]=0
取余弦模态，正阶仍按指数衰减。零阶方程 $T_0'=0$，留下初温平均值。
=u(x,t)=\bar f+\sum_{n=1}^\infty C_n e^{-k k_n^2t}\cos(k_nx)
=\bar f=\frac1L\int_0^L f(x)\,dx,\qquad C_n=\frac2L\int_0^L f(x)\cos(k_nx)\,dx
~m-insulated
取 $L=1,\ f(x)=x(1-x)$。平均值为 $1/6$。两次分部积分给 $C_n=-2[1+(-1)^n]/(n\pi)^2$，只有偶数阶。长时间后每一点温度都趋向 $1/6$。这里初始斜率在端点不为零，绝热条件按 $t>0$ 理解。
!区分三种“零”。边界温度零用正弦，边界热流零用余弦，零模态存在时才有不衰减的常数。不同边界的初温相同，长期结果也可不同。
#两端固定为不同温度时先减稳态¦W10 pp. 22–23 · W06 pp. 15–16 · 方法延伸
若 $u(0,t)=A,\ u(L,t)=B$ 为常数，无热源时稳态满足 $s''=0$。连接两端得到 $s(x)=A+(B-A)x/L$。令 $v=u-s$，则
=v_t=kv_{xx},\quad v(0,t)=v(L,t)=0,\quad v(x,0)=f(x)-s(x)
对 $f-s$ 求正弦系数，最后补回 $s$。若只给 $f$ 做展开，瞬态衰减后将无法还原正确端点。
~m-lift
>自检顺序为边界、初温、长期极限、衰减指数的量纲。指数 $k(n\pi/L)^2t$ 应当无量纲。完整计算见[定温杆](#exam/18)和[绝热杆](#exam/19)。
#全轴上的热核如何保持总量¦Tutorial 10 第 5 题 · W10 pp. 4–7
对整条直线上的无源热方程 $u_t=ku_{xx}$，其中 $k>0$。在 $t>0$ 时，集中在原点的一单位初始热量扩散为
=G(x,t)=\frac{1}{\sqrt{4\pi kt}}\,e^{-x^2/(4kt)}
~m-kernel
取 $s=x/\sqrt{4kt}$，有 $dx=\sqrt{4kt}\,ds$。积分中的时间因子恰好抵消，故 $\int_{\mathbb R}G\,dx=\pi^{-1/2}\int_{\mathbb R}e^{-s^2}\,ds=1$。
在原点，峰高正比于 $t^{-1/2}$。远离原点的固定位置最初可能升温，之后才下降。由 $\partial_tG=G(x^2-2kt)/(4kt^2)$ 可见，位置 $x\ne0$ 的温度在 $t=x^2/(2k)$ 达到峰值。完整求导见[热核检验](#exam/24)。
!公式只对 $t>0$ 使用。初始集中分布不能按普通函数把 $t=0$ 代入。有限杆还需要满足两端条件。
?在无界直线上取单位热核，时间变为原来的 4 倍。峰高和总量怎样变化？¦0¦峰高减半，总量不变¦峰高与总量都减半¦峰高不变，总量加倍¦峰高与 $1/\sqrt t$ 成正比，分布宽度则随 $\sqrt t$ 增大。
?热扩散率 $k$ 的单位是什么？¦1¦$\mathrm{m/s}$¦$\mathrm{m^2/s}$¦$\mathrm{s/m^2}$¦把 $u_t=ku_{xx}$ 两边的时间与长度量纲配平即可。
?一维无源杆内 $u_x<0,\ u_{xx}=0$，此刻怎样？¦2¦热流为零¦温度在下降¦热流向右，局部温度不变¦热流 $-\kappa u_x$ 为正，时间变化率 $ku_{xx}$ 为零。
?同一根杆的第 4 模态衰减率是第 1 模态的多少倍？¦0¦16¦4¦2¦衰减率 $k(n\pi/L)^2$ 正比于 $n^2$。
?两端绝热，无热源，初温 $f(x)=1+\cos(2\pi x/L)$。很久后温度是多少？¦1¦0¦1¦2¦余弦项衰减，初温的平均值 1 留下。
?两端温度固定为零，初态含 $\sin(3\pi x/L)$。其时间因子是哪一个？¦2¦$\cos(3\pi kt/L)$¦$e^{-3\pi kt/L}$¦$e^{-9\pi^2kt/L^2}$¦将空间因子求两次导数，再代入热方程。
?左端 2 度、右端 8 度，无源均匀杆的稳态中点温度为多少？¦1¦3 度¦5 度¦10 度¦稳态温度沿杆线性插值，中点为两端平均值。
`);

lecture(String.raw`
11¦矩形与圆盘上的拉普拉斯方程¦Laplace’s equation in rectangles and disks¦W11 pp. 4–28 · Final Review pp. 26–32¦调和函数 分离变量 双曲正弦 双曲余弦 混合边界 圆盘 极坐标 有界性 拉普拉斯方程 Laplace Fourier harmonic disk bounded
薄板达到无源稳态后，温度仍可随位置变化。矩形的两条平行边决定正弦或余弦，另外两边决定双曲函数的权重。圆盘则由角度的周期性和圆心的有界性筛选解。
#矩形中为什么出现双曲函数¦W11 pp. 4–7 · Final Review pp. 26–28
考虑 $0<x<a,\ 0<y<b$ 内 $u_{xx}+u_{yy}=0$。若左右边为零，先设 $u=X(x)Y(y)$，把齐次条件交给 $X$。
=\frac{X''}{X}=-\frac{Y''}{Y}=-\lambda
=X''+\lambda X=0,\qquad Y''-\lambda Y=0
由 $X(0)=X(a)=0$，非平凡解为 $X_n=\sin(k_nx),\ k_n=n\pi/a$。于是 $Y_n''-k_n^2Y_n=0$，解是 $\cosh(k_ny)$ 与 $\sinh(k_ny)$ 的线性组合。一个空间方向的二阶导给负号，另一个必须给正号才能相消。
~m-hyper
若底边为零、顶边给 $\sin(k_nx)$，希望竖向因子在 $y=0$ 为 0、在 $y=b$ 为 1。符合要求的函数为 $\sinh(k_ny)/\sinh(k_nb)$。分母由顶边归一化产生。
#上下两条边分别处理¦W11 pp. 5–10 · Final Review pp. 31–32
令底边 $u(x,0)=f(x)$，顶边 $u(x,b)=g(x)$，两侧为零。分别作正弦展开，记 $f_n,g_n$ 为对应正阶系数。令
=S_n(y)=\frac{\sinh(k_ny)}{\sinh(k_nb)}
=u(x,y)=\sum_{n=1}^\infty[f_nS_n(b-y)+g_n S_n(y)]\sin(k_nx)
~m-rectangle
底边因子用 $b-y$，顶边因子用 $y$。检查时直接代 $y=0$，应得到 $f_n$。代 $y=b$，应得到 $g_n$。例如 $a=\pi,\ b=2,\ f=3\sin2x,\ g=\sin x$，只需写两项。
=u=3\frac{\sinh(2(2-y))}{\sinh4}\sin2x+\frac{\sinh y}{\sinh2}\sin x
**会推** · 旧表 p.8 可辅助求 Fourier 系数。这里的 $S_n$ 来自边界条件，不能只抄一个 $\sinh(k_n y)$ 就结束。
#两侧绝热时零模态沿高度线性变化¦W11 pp. 11–14 · Final Review pp. 27–31
若 $u_x(0,y)=u_x(a,y)=0$，空间因子换成余弦。正阶仍用 $S_n$，但 $\lambda=0$ 对应 $X_0=1,\ Y_0''=0$，所以两条边的平均值之间要作线性插值。
=u_0(y)=\bar f(1-y/b)+\bar g\,y/b
=u=u_0(y)+\sum_{n=1}^\infty Y_n(y)\cos(k_nx),\quad Y_n(y)=f_n S_n(b-y)+g_n S_n(y)
其中 $f_n=(2/a)\int_0^a f(x)\cos(k_nx)\,dx$，$g_n$ 同理。平均值的系数是 $1/a$。若上下边都是常温，正阶全消失，整板只剩一维的线性温度分布。
~m-rectmean
!不要把零模态直接放进 $S_n$ 形成 $0/0$。可以用 $\sinh z\sim z$ 看出 $k\to0$ 的极限为 $y/b$，与单独解一次函数一致。
#多条非零边界与方向互换¦W11 pp. 15–16 · Tutorial 11 pp. 1–3（解答）
因为方程是线性的，可以令每个子问题只承担一条非零边界，其他边界保持原类型并令数据为零。把各个子解相加时，逐边核对。
|非零数据位置¦其余齐次条件为零值时的选择
|上边 $y=b$¦$\sin(n\pi x/a)$ 乘归一化的 $\sinh(n\pi y/a)$
|下边 $y=0$¦同上，把 $y$ 换成 $b-y$
|右边 $x=a$¦$\sin(n\pi y/b)$ 乘归一化的 $\sinh(n\pi x/b)$
|左边 $x=0$¦同上，把 $x$ 换成 $a-x$
~m-split
若某条齐次条件给导数为零，切勿擅自改成零值。例如 $Y'(0)=0$ 时保留 $\cosh(k_n y)$，而 $Y(0)=0$ 时保留 $\sinh(k_n y)$。若相邻边在角点给出了互不相容的值，要说明边界数据在各开边上理解。
#圆盘的角向周期与径向方程¦18–24
圆盘 $0\le r<a$ 内 $u_{xx}+u_{yy}=0$ 用极坐标写成
=u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}=0,\qquad r>0
用 $x=r\cos\theta,\ y=r\sin\theta$ 的链式法则可得 $\partial_x=\cos\theta\,\partial_r-(\sin\theta/r)\partial_\theta$，$\partial_y=\sin\theta\,\partial_r+(\cos\theta/r)\partial_\theta$。再作用一次时也要对系数求导，才能出现 $u_r/r$。
令 $u=R(r)\Theta(\theta)$，乘以 $r^2$ 再分离。
=\Theta''+\lambda\Theta=0,\qquad r^2R''+rR'-\lambda R=0
角向函数和导数要以 $2\pi$ 为周期，故 $\lambda=n^2$，$n=0,1,\dots$。正阶角向函数为 $\cos n\theta,\sin n\theta$，零阶为常数。
~m-angular
径向方程对 $n\ge1$ 试 $R=r^m$，得到 $m^2=n^2$。对 $n=0$，先积分 $(rR')'=0$。于是
|阶次¦径向通解¦含圆心并要求有界时
|$n=0$¦$A+B\log r$¦只保留常数
|$n\ge1$¦$Ar^n+Br^{-n}$¦只保留 $r^n$
~m-radial
圆环不含原点，不能套用圆盘的有界性删项。球坐标的三维 Laplacian 与这里的二维极坐标公式也不同。
例 · 圆环 $a<r<1$，内圈温度恒为 1，外圈为 0。没有角向变化，只用零阶的 $A+B\log r$。由 $u(1)=0$ 先得 $A=0$，再由 $u(a)=1$ 确定 $B$。
=u(r)=\frac{\log r}{\log a},\qquad r\,u'(r)=\frac1{\log a}
~m-annulus
虽然径向温度梯度随 $r$ 改变，但它乘以圆周长后为常数。对均匀材料，这说明通过每一圈的总热流率都一样，与[变截面杆](#lab/m-section)的收支相同。
#圆周数据如何延伸到圆心¦W11 pp. 25–28 · Tutorial 11 第 5 题
在 $r=a$ 处给 $u(a,\theta)=f(\theta)$。先对角度作完整周期 Fourier 展开，系数记为 $a_n,b_n$，再给每个正阶乘归一化径向因子。
=u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^\infty\left(\frac ra\right)^n(a_n\cos n\theta+b_n\sin n\theta)
~m-disk
若 $a=2,\ f=5+3\cos2\theta-\sin3\theta$，则 $u=5+3(r/2)^2\cos2\theta-(r/2)^3\sin3\theta$。圆心温度为 5，正是边界平均值。在半径减半处，第二阶只剩四分之一，第三阶只剩八分之一。
>最后把三类分离变量并排看。[波动、扩散、稳态对照](#ref/7)中，空间特征值相同，但另一个因子的方程不同。由方程和边界决定写振荡、衰减还是双曲函数。
?稳态圆环内外半径分别为 $1/4$ 和 1，内温 1，外温 0。$r=1/2$ 处温度是多少？¦1¦$1/4$¦$1/2$¦$2/3$¦用 $\log(1/2)/\log(1/4)=1/2$。在半径上直接线性插值会得到 $2/3$，不满足圆环的方程。
?在矩形内有 $X''+\lambda X=0$。Laplace 方程要求哪条竖向方程？¦0¦$Y''-\lambda Y=0$¦$Y''+\lambda Y=0$¦$Y'+\lambda Y=0$¦由于两个二阶导之和为零，竖向方程的符号相反。
?底边为零，顶边在第 $n$ 模态上的系数为 1。该用哪个因子？¦1¦$\sinh(k_n(b-y))/\sinh(k_nb)$¦$\sinh(k_n y)/\sinh(k_nb)$¦$\cosh(k_n y)$¦先令 $y=0$ 检查为零，再代 $y=b$ 检查为 1。
?两侧绝热，底边均值为 1，顶边均值为 7。中间高度的水平均值是多少？¦2¦0¦3¦4¦零模态在两端均值之间线性插值。
?完整圆盘的有界调和解中，正阶径向保留哪项？¦1¦$r^{-n}$¦$r^n$¦$\log r$¦负次幂和对数都会在原点发散。
?当半径缩为边界半径的三分之一，第 2 角模态振幅剩多少？¦0¦$1/9$¦$1/3$¦$1/6$¦第 2 阶振幅正比于 $(r/a)^2$。
?圆周温度为 $7-4\cos\theta+2\sin3\theta$，圆心温度是多少？¦2¦3¦9¦7¦圆心只保留零模态，也就是圆周平均值。
`);
