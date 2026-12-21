"use strict";
// W01–W05. Page numbers use the 201W slide decks, unless noted otherwise.
lecture(String.raw`
1¦向量、坐标与空间曲线¦Vectors, coordinate systems and space curves¦W01 pp. 4–41¦内积 外积 点乘 叉乘 力矩 投影 标量场 向量场 柱坐标 球坐标 切线 弧长 参数化 helix dot cross product
一条螺线上的小球受到恒力。力沿运动方向的分量决定做功，垂直于力臂的分量决定力矩。要把两件事算清，先把空间中的位置、方向和距离分开。
#从两个点得到一条方向¦4–9, 20–21
位置 $P=(1,2,-1)$、$Q=(4,-2,-1)$ 表示两个点。从 $P$ 走向 $Q$ 的位移是终点减起点，$\mathbf a=Q-P=(3,-4,0)$。它的模为 5，除以 5 得到同向单位向量。
=|\mathbf a|=\sqrt{a_1^2+a_2^2+a_3^2},\qquad \widehat{\mathbf a}=\frac{\mathbf a}{|\mathbf a|}\quad(\mathbf a\ne\mathbf 0)
沿三条坐标轴的单位向量记作 $\mathbf i,\mathbf j,\mathbf k$。写成 $3\mathbf i-4\mathbf j$ 与写成 $(3,-4,0)$ 等价。若走到两点的中点，位移为 $\tfrac12\mathbf a$，位置为 $P+\tfrac12\mathbf a$。
一个**标量场**（scalar field）为每个位置指定一个数，例如温度 $T(x,y,z)$。一个**向量场**（vector field）为每个位置指定一个向量，例如速度 $\mathbf v(x,y,z)$。先读清题目要一个数、一根箭头，还是由许多位置组成的轨迹。
#内积把力投到运动方向¦10–14
两个非零向量夹角为 $\alpha\in[0,\pi]$。**内积**（dot product）把分量分别相乘再相加，结果是标量。
=\mathbf a\cdot\mathbf b=\sum_{j=1}^3 a_jb_j=|\mathbf a|\,|\mathbf b|\cos\alpha
沿单位方向 $\mathbf e$ 的带符号长度是 $\mathbf a\cdot\mathbf e$，对应投影向量是 $(\mathbf a\cdot\mathbf e)\mathbf e$。例如沿 $(1,1,0)$ 投影上面的位移，标量分量为 $-1/\sqrt2$，投影向量为 $(-1/2,-1/2,0)$。
~m-projection
一只箱子沿坡面向上移动 $s$，坡角为 $\beta$。重力竖直向下，与位移的夹角为 $90^\circ+\beta$，所以重力做功 $W=-mgs\sin\beta$。检查极限时，把坡放平就应得到零。
>恒力时直接用 $\mathbf F\cdot\Delta\mathbf r$。力随位置变时，把路分成短段相加，极限就是 [W03 的线积分](#l/3)。
#叉积给出法向、面积与力矩¦15–19
**叉积**（cross product）同时垂直于两个向量，方向按右手从第一个转到第二个，交换顺序会变号。分量按 $(x,y,z)$ 循环写，避免第二项符号出错。
=\mathbf a\times\mathbf b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)
=|\mathbf a\times\mathbf b|=|\mathbf a|\,|\mathbf b|\sin\alpha
其模是平行四边形面积，三角形再除以 2。取 $\mathbf a=(1,1,0),\ \mathbf b=(0,1,1)$，得到 $(1,-1,1)$。分别与两边点乘都为零，再除以 $\sqrt3$ 才是单位法向。
~m-torque
扳手的转矩为 $\boldsymbol\tau=\mathbf r\times\mathbf F$。若手握处距转轴 $0.25\,\mathrm m$，施力 $12\,\mathrm N$，夹角 $30^\circ$，则力矩大小为 $1.5\,\mathrm{N\,m}$。同样的力，垂直扳手时力矩最大。
!向量平行时叉积为零。用两条共线边无法唯一确定平面，也不能把零向量单位化。
#用对称性选坐标¦23–30
令 $r$ 为到 $z$ 轴的距离，$\rho$ 为到原点的距离。按 W01 记法，方位角 $\theta$ 在 $xy$ 平面内从正 $x$ 轴量起，极角 $\phi$ 从正 $z$ 轴量起。
|坐标¦直角坐标分量¦便于描述的区域
|柱坐标 $(r,\theta,z)$¦$(r\cos\theta,r\sin\theta,z)$¦圆柱 $r\le a$，圆锥 $z=r$
|球坐标 $(\rho,\phi,\theta)$¦$(\rho\sin\phi\cos\theta,\rho\sin\phi\sin\theta,\rho\cos\phi)$¦球 $\rho\le a$，上锥面 $\phi=\pi/4$
内点通常取 $0\le\theta<2\pi,\ 0\le\phi\le\pi$，轴上方位角不唯一。反算方位角要看 $x,y$ 的符号。例如 $(-1,1,\sqrt2)$ 落在第二象限，$r=\sqrt2,\rho=2,\theta=3\pi/4,\phi=\pi/4$。
~m-sphere
!**旧表已列** · 2024/25 正考附录 p.7 把极角写成 $\theta$、方位角写成 $\phi$。认准 $z$ 坐标中余弦所乘的角，再使用体积元。这里按课件记号。参阅[公式依据](#ref/1)。
#参数化决定起点和走向¦32–40
一条曲线写成 $\mathbf r(t)$ 后，递增的 $t$ 就规定了走向。写完参数式要同时交代区间。
|几何对象¦参数式¦检查
|线段 $P\to Q$¦$(1-t)P+tQ,\ 0\le t\le1$¦代入两端点
|椭圆 $x^2/a^2+y^2/b^2=1$¦$(a\cos t,b\sin t,0),\ 0\le t\le2\pi$，$a,b>0$¦从右端向上，沿正 $z$ 轴俯视为逆时针
|螺线¦$(a\cos t,a\sin t,ct)$¦每圈升高 $2\pi c$
若 $\mathbf r'(t_0)\ne0$，切线是 $\mathbf r(t_0)+s\mathbf r'(t_0)$。例如 $\mathbf r=(3\cos t,2\sin t,0)$ 在 $t=\pi/2$ 的速度为 $(-3,0,0)$，故切线平行 $x$ 轴，经过 $(0,2,0)$。
~m-tangent
#沿曲线量长度¦39–41
微小位移是向量 $d\mathbf r=\mathbf r'(t)\,dt$，弧长元是非负的长度。取 $a<b$ 及分段光滑参数式，有
=ds=|\mathbf r'(t)|\,dt,\qquad \ell=\int_a^b|\mathbf r'(t)|\,dt
半径 $R$ 的螺线 $(R\cos t,R\sin t,ct)$ 速度是 $(-R\sin t,R\cos t,c)$，速率恒为 $\sqrt{R^2+c^2}$。一圈弧长等于展开圆柱后斜线的长度。
=\ell=\sqrt{(2\pi R)^2+(2\pi c)^2}
~m-helix
>曲线倒着走时 $d\mathbf r$ 改向，路程不变。想检查是否区分了两者，试做[空间曲线与力矩](#exam/1)。
?把 $(2,1,0)$ 沿 $(3,4,0)$ 投影，带符号长度是多少？¦1¦$10$¦$2$¦$2/5$¦方向向量长 5，按单位方向投影得 $(6+4)/5=2$。
?$\mathbf i\times\mathbf k$ 等于什么？¦2¦$\mathbf j$¦$\mathbf0$¦$-\mathbf j$¦按右手系有 $\mathbf k\times\mathbf i=\mathbf j$，交换次序会变号。
?采用 W01 的角度记法，球面 $\rho=3$ 与上锥面 $z=r$ 的交线满足什么条件？¦0¦$\phi=\pi/4$¦$\theta=\pi/4$¦$\phi=\pi/2$¦有 $\rho\cos\phi=\rho\sin\phi$。方位角仍可遍历一圈。
?螺线 $(3\cos t,3\sin t,4t)$ 从 0 到 $2\pi$ 的弧长为多少？¦2¦$6\pi$¦$8\pi$¦$10\pi$¦圆周方向速度大小为 3，竖直速度为 4，合成速率为 5。
?把椭圆 $(2\cos t,\sin t)$ 上的 $t$ 改成 $-t$，区间仍为 $[0,2\pi]$。什么发生了变化？¦1¦周长¦运动方向¦长半轴¦起点不变，纵坐标变号，走向颠倒。速度的模积分仍给原周长。
`);

lecture(String.raw`
2¦梯度、散度与旋度¦Gradient, divergence, curl and Laplacian¦W02 pp. 4–33 · Final Review pp. 2–4¦方向导数 等值面 法向 切平面 拉普拉斯算子 乘积法则 向量恒等式 gradient divergence curl
天气图上等温线越密，沿法向走一步的温度变化越大。风场里箭头向外散开、绕圈转动又是另外两件事。它们分别由梯度、散度、旋度定量描述。
#梯度与方向导数¦W02 pp. 4–8 · Final Review p. 2
在直角坐标中把 $\nabla=(\partial_x,\partial_y,\partial_z)$ 作用于可微标量场。先分别固定另外两个变量求导，再代入指定点。
=\nabla f=(f_x,f_y,f_z),\qquad D_{\mathbf a}f(P)=\nabla f(P)\cdot\frac{\mathbf a}{|\mathbf a|}
**旧表已列** · 2024/25 正考附录 p.7 给梯度。**会推** · 方向导数要对单位方向求变化率。沿 $P+s\widehat{\mathbf a}$ 走，复合函数对路程 $s$ 求导就是右式。
取 $f=x^2+2y^2$，在 $(1,1)$ 处梯度为 $(2,4)$。沿 $(3,-4)$ 的方向导数为 $(6-16)/5=-2$。即使向右走，向下的分量也足以让函数值下降。
~m-gradient
柯西不等式给出 $|D_{\mathbf a}f|\le|\nabla f|$。梯度非零时，最大增长率为其模，取得最大值的单位方向为 $\nabla f/|\nabla f|$。若梯度为零，一阶方向导数全为零，无法据此判断极值。
~m-direction
#等值面的法向与切平面¦W02 pp. 9–11 · Tutorial 2 pp. 2–3
沿等值面 $g(\mathbf r(t))=c$ 中的任意曲线走，函数值不变。链式法则给 $\nabla g\cdot\mathbf r'=0$，所以在 $\nabla g(P)\ne0$ 时，梯度垂直于所有切向量。
=\widehat{\mathbf n}=\pm\frac{\nabla g(P)}{|\nabla g(P)|},\qquad \nabla g(P)\cdot(\mathbf r-P)=0
例如 $x^2+2y^2+z^2=4$ 上的点 $P=(1,1,1)$。取左侧为 $g$，梯度为 $(2,4,2)$。向外的单位法向是 $(1,2,1)/\sqrt6$，切平面为 $x+2y+z=4$。把原点代入平面左侧更小，符合向外取正。
~m-plane
!若法向题给的是 $z=h(x,y)$，先移项写成 $g=z-h$，向上的法向为 $(-h_x,-h_y,1)$。方向选错会使 [W04 通量](#l/4) 整体变号。
#散度记录单位体积的净流出¦13–18
给定向量场 $\mathbf F=(P,Q,R)$。小盒子两张垂直于 $x$ 轴的面，外法向相反，合起来的净流出约为
=[P(x+\Delta x/2)-P(x-\Delta x/2)]\Delta y\Delta z\approx P_x\Delta V
加上另外两对面，再除以体积并取极限，得到一个标量。
=\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=P_x+Q_y+R_z
**旧表已列** · 2024/25 正考附录 p.7。正值代表局部净流出，负值代表净流入。均匀平移速度虽大，两个面进出相抵，散度为零。
~m-div
例如 $\mathbf F=(2x,-y,0)$。第一方向的扩张大于第二方向的收缩，散度为 $2-1=1$。若改成 $(y,-x,0)$，两个对应的偏导数都是零，但仍可绕原点转动。
#拉普拉斯算子与调和函数¦19–21
对光滑标量场先取梯度，再求散度，得到 **Laplacian**。
=\Delta f=\nabla^2 f=\nabla\cdot\nabla f=f_{xx}+f_{yy}+f_{zz}
若在区域内 $\Delta f=0$，称 $f$ 为调和函数（harmonic function）。例如 $f=x^2-y^2$ 在两个方向上分别向上和向下弯曲，二阶导正好抵消。它在原点的梯度虽为零，那里是鞍点。
~m-laplace
^球对称场如何省去三次展开
令 $r=\sqrt{x^2+y^2+z^2}>0$，$f=h(r)$。由 $r_x=x/r$ 得 $f_{xx}=h''(r)x^2/r^2+h'(r)(1/r-x^2/r^3)$。对三个分量求和。
=\Delta f=h''(r)+\frac{2}{r}h'(r)
在三维 $h=1/r$ 时两项相消。原点不在定义域中，不能据此声称穿过包围原点的球面通量为零。二维径向公式中 $2/r$ 要改成 $1/r$。
^
令 $d$ 为维数，$h(r)=r^p$。代入上面的公式，得到 $\Delta h=p(p+d-2)r^{p-2}$。当 $p=-1$ 时，换个维数就会改变调和性。
~m-radpower
^怎样少算两轮链式求导 · Tutorial 2 pp. 5–6
三维时若 $h(r)=v(r)/r$，计算 $r^2h'=rv'-v$，再求导得 $rv''$。于是对 $r>0$ 有
=\Delta h=\frac1{r^2}(r^2h')'=\frac{v''}{r}
例如 $v=\sin(kr)$ 时 $v''=-k^2v$，因此 $\Delta h=-k^2h$。指数和余弦也可以用同一方法代入检查。
^
#旋度量的是局部环流¦W02 pp. 23–33 · Final Review p. 2
让一个小矩形按逆时针方向绕一圈，平行于 $x$ 轴的两边合起来贡献 $-P_y\Delta x\Delta y$，另两边贡献 $Q_x\Delta x\Delta y$。除以面积就得到旋度的 $z$ 分量。另两个分量按循环排列。
=\operatorname{curl}\mathbf F=\nabla\times\mathbf F¦=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)
**旧表已列** · 2024/25 正考附录 p.7。对绕 $z$ 轴刚体转动的速度场 $(-\omega y,\omega x,0)$，旋度是 $(0,0,2\omega)$，角速度是旋度的一半。
~m-curl
|平面流场（第三分量为零）¦散度¦旋度的 $z$ 分量
|$(x,y)$¦$2$¦$0$
|$(-y,x)$¦$0$¦$2$
|$(y,0)$¦$0$¦$-1$
|$(x,-y)$¦$0$¦$0$
最后一行同时无源、无旋，场仍会随位置改变。只凭一个算子不足以把原场还原出来。
#向量恒等式怎样检验¦W02 p. 21 · W06 pp. 4–5 · Final Review pp. 3–4
对二阶连续可微场，混合偏导可以交换顺序，所以下列两式各分量两两抵消。
=\nabla\times(\nabla f)=\mathbf0,\qquad \nabla\cdot(\nabla\times\mathbf F)=0
乘积求导时 $\nabla$ 要分别作用于每个因子。先写第一分量，再按 $x\to y\to z\to x$ 循环，能避开把算子随意换序的错误。
=\nabla\cdot(f\mathbf F)=\nabla f\cdot\mathbf F+f\,\nabla\cdot\mathbf F
=\nabla\times(f\mathbf F)=\nabla f\times\mathbf F+f(\nabla\times\mathbf F)
例如 $f=x,\mathbf F=(0,y,0)$，右侧叉积为 $(0,0,y)$，原场旋度为零。直接求 $(0,xy,0)$ 的旋度也得 $(0,0,y)$。交卷前先看结果的类型，散度是数，旋度是向量。
>[叉积散度恒等式的证明](#exam/3) 与 [电磁波方程](#exam/4) 都可逐分量验证。用英文交代换序条件可写 “The mixed partial derivatives agree since the field is twice continuously differentiable.”
?在 $r>0$ 的区域内，$1/r$ 在几维空间是调和函数？¦1¦仅二维¦仅三维¦二维与三维都是¦代入 $p=-1$ 得 $\Delta(1/r)=(3-d)/r^3$。原点处没有定义。
?若 $f=x^2+3y$，在 $(2,1)$ 沿 $(3,4)$ 的方向导数为多少？¦1¦$24$¦$24/5$¦$5$¦梯度 $(4,3)$ 与单位方向 $(3/5,4/5)$ 点乘。5 是最大方向导数。
?曲面 $z=x^2+y^2$ 在 $(1,0,1)$ 的向上单位法向是哪个？¦2¦$(2,0,-1)/\sqrt5$¦$(-2,0,1)$¦$(-2,0,1)/\sqrt5$¦取 $g=z-x^2-y^2$，梯度的第三分量为正，再除以模。
?$\mathbf F=(2x,3z,-y)$ 的散度是多少？¦0¦$2$¦$4$¦$0$¦只取 $P_x,Q_y,R_z$，不把交叉方向的偏导加进去。
?$\mathbf F=(-3y,3x,1)$ 的旋度是多少？¦1¦$(0,0,3)$¦$(0,0,6)$¦$(0,0,0)$¦第三分量为 $Q_x-P_y=3-(-3)=6$。
?对于足够光滑的场，哪一项恒为零向量？¦2¦$\nabla(\nabla\cdot\mathbf F)$¦$\nabla^2\mathbf F$¦$\nabla\times\nabla f$¦混合偏导相等，梯度场无旋。前两项只有在另外的条件下才为零。
?函数 $x^2+y^2-2z^2$ 在三维的拉普拉斯是多少？¦0¦$0$¦$2$¦$-2$¦三个二阶偏导依次为 $2,2,-4$，总和为零。
`);

lecture(String.raw`
3¦线积分与路径无关性¦Line integrals and path independence¦W03 pp. 4–28 · Final Review pp. 5, 12–13¦功 环流 保守场 势函数 单连通 曲线积分 work circulation potential conservative simply connected
沿两条不同的路从地面走到同一处高台，重力做的功相同，摩擦耗能通常不同。什么时候只用两端点就能算出积分？先看被积式怎样记录路程和方向。
#先分清弧长和位移¦4–6, 11–13
沿分段光滑曲线 $C:\mathbf r(t),\ a\le t\le b$ 走。若 $\rho$ 是线密度，一小段的质量为 $\rho\,ds$。若 $\mathbf F$ 是力场，做功取力对位移的投影。
|问题¦线积分¦反向走
|线密度累加¦$\int_C\rho\,ds=\int_a^b\rho(\mathbf r(t))\,|\mathbf r'(t)|\,dt$¦不变
|沿路径做功¦$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$¦变号
闭合曲线上的功积分称为**环流**（circulation）。也可把 $\mathbf F=(P,Q,R)$ 的点积写成 $P\,dx+Q\,dy+R\,dz$。看到 $dx$ 时用 $x'(t)dt$，看到 $ds$ 时才用速率。
~m-work
>英文答题先给出参数式和范围，再写 “As the parameter increases, the curve is traversed in the prescribed direction.” 用起点及该点切向量确认走向。
#把平面曲线和空间曲线代进去¦W03 pp. 7–10 · Final Review pp. 12–13
力场 $\mathbf F=(-y,x,z)$ 沿半径 2 的螺线 $\mathbf r=(2\cos t,2\sin t,t)$ 做功，$0\le t\le\pi$。前两个分量始终推动小球绕轴前进，第三个分量随高度增加。
+把曲线坐标代入力场的三个分量。¦$\mathbf F(\mathbf r(t))=(-2\sin t,2\cos t,t)$。
+对曲线逐项求导。¦$\mathbf r'=(-2\sin t,2\cos t,1)$。
+先点乘，再化简。¦$\mathbf F\cdot\mathbf r'=4\sin^2t+4\cos^2t+t=4+t$。
+按给定区间积分。¦$W=\int_0^\pi(4+t)\,dt=4\pi+\pi^2/2$。
~m-coil
弧长是 $\pi\sqrt5$，与功的结果不同。把参数换成 $t=2s$ 时，区间减半，导数多出因子 2，最终功保持不变。
#分段路径的衔接¦13–16
在平面场 $\mathbf F=(0,x)$ 中，从 $(0,0)$ 到 $(1,1)$ 做功为 $\int_C x\,dy$。分段曲线上应先给每段自己的参数和区间，再把积分相加。
|路径¦计算¦结果
|先沿 $x$ 轴，再竖直向上¦水平段 $dy=0$，竖直段 $x=1$¦$1$
|先竖直，再水平¦竖直段 $x=0$，水平段 $dy=0$¦$0$
|走对角线 $x=y=t$¦$\int_0^1t\,dt$¦$1/2$
~m-path
把第一条路与第二条路的逆向接起来，形成一条逆时针闭合回路。环流为 $1-0=1$，等于单位正方形的面积。到 [W05](#l/5) 可用 Green 定理直接解释。
#势函数把沿途积分变成端点差¦18–23
若存在标量函数 $\Phi$ 使 $\mathbf F=\nabla\Phi$，场称为**保守场**（conservative field）。链式法则给 $\frac{d}{dt}\Phi(\mathbf r(t))=\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)$，所以
=\int_{A}^{B}\nabla\Phi\cdot d\mathbf r=\Phi(B)-\Phi(A)
**旧表已列** · 2024/25 正考附录 p.7 的 Gradient Theorem。若用物理势能 $U$ 定义 $\mathbf F=-\nabla U$，则功是 $U(A)-U(B)$。取决于一开始写下的定义。
~m-potential
路径无关等价于所有闭路积分为零。正向沿 $C_1$、逆向沿 $C_2$ 绕一圈，零环流就给出两条路的积分相等。反过来，闭路的起点和终点相同，路径无关就允许用常值路径替代。
#怎样逐分量找势函数¦W03 pp. 24–26 · Final Review p. 5
取 $\mathbf F=(2xy+z,x^2+2y,x+3z^2)$。场在整个 $\mathbb R^3$ 光滑，检查 $P_y=Q_x,\ P_z=R_x,\ Q_z=R_y$，即旋度为零。再把偏导积回去。
+先对 $x$ 积分，把“常数”写成剩余变量的函数。¦$\Phi=x^2y+xz+h(y,z)$。
+对 $y$ 求偏导，与第二分量比。¦$x^2+h_y=x^2+2y$，故 $h=y^2+k(z)$。
+对 $z$ 求偏导，与第三分量比。¦$x+k'=x+3z^2$，故 $k=z^3+C$。
从原点到 $(1,2,-1)$ 的积分为 $2-1+4-1=4$。如果题目要求沿指定路径直接算，还应把给定路径代进积分，用这个数验算。
#旋度为零为什么还要看定义域¦27–28
在开且单连通的区域内，连续可微场满足 $\nabla\times\mathbf F=0$ 就有势函数。直观上，区域中的每个闭合回路都能在域内连续缩成一点。已有全局势函数时，无须另外验证单连通。
考虑去掉原点的平面上的场 $\mathbf F=(-y,x)/(x^2+y^2)$。在定义域内 $Q_x-P_y=0$。但把圆周 $(R\cos t,R\sin t)$ 代入，点积恒为 1，逆时针走一圈得 $2\pi$。
~m-vortex
!圆心处的场无定义。绕孔一圈的回路不能在域内缩成一点，圆盘内部也不满足 Green 定理要求的光滑性。单连通是便于使用的充分条件，缺了它仍可通过直接构造势函数判断。
?把定向曲线反过来，哪一项一般变号？¦1¦$\int_C f\,ds$¦$\int_C\mathbf F\cdot d\mathbf r$¦曲线长度¦位移带方向，弧长取非负的模。
?在 $\mathbf r=(t,t^2)$ 上，$x\,dy$ 怎样代换？¦2¦$t^2\,dt$¦$2t\,dt$¦$2t^2\,dt$¦有 $x=t$ 及 $dy=2t\,dt$，两者相乘。
?若 $\Phi=xy+z^2$，从 $(1,0,2)$ 到 $(2,3,0)$ 的梯度场功为多少？¦0¦$2$¦$-2$¦$10$¦终点势为 6，起点为 4，故为 2。
?已知 $\Phi_x=2xz$，仅凭这一条能写出什么？¦1¦$\Phi=x^2z+C$，$C$ 只能是常数¦$\Phi=x^2z+h(y,z)$¦$\Phi=2z$¦不含 $x$ 的函数对 $x$ 求偏导都是零。
?在去掉原点的平面上，光滑场旋度处处为零，必然存在全局单值势吗？¦2¦必然存在¦必然不存在¦还需进一步判断¦可能存在，也可能绕孔的环流非零。直接构造势或检查绕孔积分。
`);

lecture(String.raw`
4¦曲面积分与有向面积元¦Surface integrals and oriented area elements¦W04 pp. 4–45 · Final Review pp. 6–7¦面积 通量 投影 参数曲面 二重积分 极坐标 质量 柱面 Jacobian surface area flux normals
同一张斜网，算材料用量要量实际面积，算穿过的水量要看水流垂直于网的分量。这一差别决定了用标量面积元还是向量面积元。
#画出投影域再排积分次序¦4–12
若区域的上、下边界都能写成 $x$ 的函数，固定 $x$ 后竖直切一刀，先积 $y$。若水平切更简单，就先积 $x$。内层上下限只允许依赖外层变量或常数。
单位正方形内两条曲线 $y=x^2$ 与 $y=x$ 围成的区域可写成两种形式。
=\int_0^1\int_{x^2}^x f(x,y)\,dy\,dx=\int_0^1\int_y^{\sqrt y}f(x,y)\,dx\,dy
令 $f=1$，两边都得面积 $1/6$。检查上下限时，可任选一个中间值看切片端点是否落在两条曲线上。
~m-slice
圆盘、圆环、扇形常用极坐标。小扇环沿径向长 $dr$，沿圆弧长约 $r\,d\theta$，面积为 $r\,dr\,d\theta$。这个 $r$ 是变换的雅可比因子。
~m-polar
!换元有三件事要一起做。重写区域、把被积函数改成新变量、换掉面积元。例如单位圆盘上 $\iint(x^2+y^2)dA=2\pi\int_0^1r^3dr=\pi/2$。
#第一类曲面积分累加面密度¦W04 pp. 14–20 · Final Review p. 6
曲面是 $z=h(x,y)$ 时，两条参数切向为 $(1,0,h_x)$ 和 $(0,1,h_y)$。叉积 $(-h_x,-h_y,1)$ 的模告诉我们单位投影面积对应多少实际面积。
=dS=\sqrt{1+h_x^2+h_y^2}\,dx\,dy
=\iint_S f\,dS¦=\iint_D f(x,y,h(x,y))\sqrt{1+h_x^2+h_y^2}\,dx\,dy
取 $f=1$ 得面积。若 $f$ 是单位面积质量，结果是总质量。由于这里只用叉积的模，从哪一面看都相同。
~m-board
例取锥面 $z=2\sqrt{x^2+y^2},\ 0\le z\le2$。投影为单位圆盘，除尖点外 $h_x^2+h_y^2=4$。侧面积为 $\sqrt5\pi$，与底半径乘母线长再乘 $\pi$ 一致。尖点可去掉半径 $\varepsilon$ 的小圆再取极限。
#第二类曲面积分计算通量¦W04 pp. 22–32 · Final Review pp. 6–7
若速度场为 $\mathbf F$，单位面积每秒穿过的有向体积是 $\mathbf F\cdot\widehat{\mathbf n}$。切向流对通量无贡献，改用反向法向会让结果变号。
=\iint_S\mathbf F\cdot d\mathbf S=\iint_S\mathbf F\cdot\widehat{\mathbf n}\,dS
对 $z=h(x,y)$ 取向上法向，单位化的分母恰好和实际面积中的根号约去。
=d\mathbf S=(-h_x,-h_y,1)\,dx\,dy
=\mathbf F\cdot d\mathbf S=(-P h_x-Q h_y+R)\,dx\,dy
~m-flux
!**需要推导** · 2024/25 正考附录 p.7 的通量定理使用单位法向。自己构造了带面积因子的叉积以后，不要再乘面积根号。两种写法只能选一种。
#怎样换投影面¦W04 pp. 33–41 · Final Review p. 7
若 $z=h(x,y)$ 难以写成单值函数，或斜率在大片区域很大，改看另外两个坐标平面。下表选定了法向的一个正分量，若题目要反面，整体乘 $-1$。
|表达方式¦指定分量¦有向面积元
|$z=h(x,y)$¦$n_z>0$¦$(-h_x,-h_y,1)\,dx\,dy$
|$x=h(y,z)$¦$n_x>0$¦$(1,-h_y,-h_z)\,dy\,dz$
|$y=h(z,x)$¦$n_y>0$¦$(-h_x,1,-h_z)\,dz\,dx$
例如抛物柱面 $y=x^2$，$-1\le x\le1,\ 0\le z\le2$。取法向朝 $+y$，场 $\mathbf F=(x,3,z)$ 与 $(-2x,1,0)$ 点乘得 $3-2x^2$。
=\int_{-1}^1\int_0^2(3-2x^2)\,dz\,dx=\frac{28}{3}
~m-cylinder
对隐式曲面 $g(x,y,z)=0$，若 $g_z\ne0$ 且局部能把 $z$ 当成单值函数，则朝上的面积元为 $(\nabla g/g_z)\,dx\,dy$。分母带符号，第三分量始终为 1。
#参数曲面与球面朝向¦W04 pp. 42–45 · Final Review pp. 16–17
对参数曲面 $\mathbf r(u,v)$，先算 $\mathbf N=\mathbf r_u\times\mathbf r_v$。面积积分用 $|\mathbf N|$，通量积分用 $\pm\mathbf N$。挑容易代入的一点检验方向，再看是否需要反号。
以半径 $a$ 的球为例，按 W01 极角在前、方位角在后的顺序取参。
=\mathbf r=a(\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi)
=\mathbf r_\phi\times\mathbf r_\theta=a^2\sin\phi\,\widehat{\mathbf r}
在 $\phi=\pi/2,\theta=0$ 处结果朝 $+x$，符合外法向。若 $\mathbf F=(x,y,z)$，它在球面上沿外法向，大小恒为 $a$。故上半球的外通量为 $a\cdot 2\pi a^2=2\pi a^3$。
~m-cap
>若用 $xy$ 投影计算整球，必须分上、下两片。若场在内部光滑，闭合面也可直接用 [Gauss 定理](#l/5/s2)。
#体积分怎样找分段高度¦Lecture 4 Notes p. 4 · Final Review p. 18
沿 $z$ 轴切片时，令 $A(z)$ 为水平截面积，则体积为 $\int A(z)\,dz$。求质量时若每层密度均匀，可先乘该层的密度。若密度还随层内位置变化，则先在截面内积分。
例 · 半径 $R$ 的球内，取与正 $z$ 轴夹角不超过 $\alpha$ 的部分，$0<\alpha<\pi/2$。令 $r$ 表示到 $z$ 轴的距离。圆锥限制 $r\le z\tan\alpha$，球面限制 $r\le\sqrt{R^2-z^2}$，二者在 $z_*=R\cos\alpha$ 交接。
=V=\int_0^{z_*}\pi z^2\tan^2\alpha\,dz¦+\int_{z_*}^R\pi(R^2-z^2)\,dz
~m-volume
同一立体在球坐标中只需一套上下限。用极角 $\phi$ 与球半径 $\rho$ 表示，方位角积分直接给出 $2\pi$。
=V=2\pi\int_0^\alpha\sin\phi\,d\phi\int_0^R\rho^2\,d\rho¦=\frac{2\pi R^3}{3}(1-\cos\alpha)
当 $\alpha$ 靠近 $\pi/2$，体积接近半球体积。若用于 [Gauss 定理](#l/5/s2)，散度为常数时乘上这个体积即可。
?半顶角为 $\pi/3$ 的上圆锥与同心球相交，球半径为 $R$。水平截面的半径在何高度取得最大值？¦2¦$R$¦$R/\sqrt2$¦$R/2$¦交界高度是 $R\cos(\pi/3)$，此前截面由圆锥限制，此后由球限制。
?区域 $0\le x\le1,\ x^2\le y\le x$ 固定 $y$ 后，$x$ 的范围是？¦1¦$y^2\le x\le y$¦$y\le x\le\sqrt y$¦$0\le x\le y$¦由 $x^2\le y$ 得 $x\le\sqrt y$，另一边给 $x\ge y$。
?曲面 $z=2x-y$ 在单位正方形上方的实际面积是多少？¦0¦$\sqrt6$¦$1$¦$\sqrt5$¦面积放大倍数是 $\sqrt{1+2^2+(-1)^2}$。
?对同一曲面，取向上法向，有向面积元的向量系数为多少？¦2¦$(2,-1,-1)$¦$(-2,1,1)/\sqrt6$¦$(-2,1,1)$¦第二项只是单位法向，仍需乘实际面积元。第三项已包含面积缩放。
?曲面 $y=x^2+z$ 的法向朝负 $y$，应选哪一个向量？¦0¦$(2x,-1,1)$¦$(-2x,1,-1)$¦$(2x,1,1)$¦写成 $x^2+z-y=0$，梯度的第二分量为负。
?上半球改成向内法向，面积与通量如何变化？¦1¦都变号¦面积不变，通量变号¦都不变¦第一类取模，第二类保留方向。
?用球面参数 $(\phi,\theta)$，极角从正 $z$ 轴量起。半径 $a$ 的面积元为？¦2¦$a^2\cos\phi\,d\phi\,d\theta$¦$a\,d\phi\,d\theta$¦$a^2\sin\phi\,d\phi\,d\theta$¦纬圈半径为 $a\sin\phi$，沿经线的长度因子为 $a$。
`);

lecture(String.raw`
5¦Green、Gauss 与 Stokes 定理¦Integral theorems and orientation¦W05 pp. 4–39 · Final Review pp. 8–19¦格林 高斯 散度定理 斯托克斯 环流 补面 补线 单连通 右手定则 divergence theorem circulation
读完题先用笔圈出三个信息。积分沿线还是穿面，边界是否闭合，题目从哪一侧规定正向。三条积分定理都能把边界上的计算改到内部，选对内部区域能大幅减少计算量。
#Green 定理把平面环流化成面积分¦W05 pp. 4–15 · Final Review p. 8
设 $D$ 为有界平面区域，边界分段光滑且取正向，$P,Q$ 在包含 $\overline D$ 的开集内有连续一阶偏导。沿正向行走时区域在左边，外圈逆时针，有孔时内圈顺时针。
=\oint_{\partial D}(P\,dx+Q\,dy)=\iint_D(Q_x-P_y)\,dA
**会推** · 这是平面向上取法向时的 Stokes 定理。切成许多小矩形，相邻小格在公共边上走向相反，内部贡献抵消，最后留下外边界。
~m-green
例如沿椭圆 $x^2/4+y^2=1$ 逆时针计算 $\oint(y^2-y)\,dx+2x\,dy$，内部函数 $3-2y$ 中的奇项在关于 $x$ 轴对称的域上积分为零，结果为 $3\cdot2\pi=6\pi$。
若要反求面积，可令 $P=-y/2,\ Q=x/2$，这样 $Q_x-P_y=1$。取 $x=a\cos t,\ y=b\sin t$，代入得 $\tfrac12\int_0^{2\pi}ab\,dt=\pi ab$。
#开口弧先补一段再扣除¦8–11
半径 $R$ 的上半圆弧从 $(R,0)$ 走到 $(-R,0)$，求 $\int_C(1-y)\,dx+x\,dy$。从左端往右补直径，闭合后方向为逆时针。
+用 Green 算整圈。¦$Q_x-P_y=2$，所以整圈积分是 $\pi R^2$。
+单算补线，沿它走回起点。¦令 $y=0,\ dy=0$，得到 $\int_{-R}^R dx=2R$。
+从闭合结果扣掉这段。¦原弧积分为 $\pi R^2-2R$。
~m-close
!补线上的 $dy=0$ 只会消去一项。把 $P(x,0)$ 写出来再决定补线积分能否忽略。
#Gauss 定理把净通量化成体积分¦W05 pp. 17–25 · Final Review p. 9
令 $V$ 是具有分段光滑闭合边界的立体，$\mathbf F$ 在包含 $\overline V$ 的开集内连续可微。所有面取相对 $V$ 向外的法向，空腔的法向指入空腔。
=\iint_{\partial V}\mathbf F\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf F\,dV
**旧表已列** · 2024/25 正考附录 p.7 的 Divergence Theorem。若散度为常数 $d$，直接乘体积。例 $\mathbf F=(2x,-y,3z)$ 的散度为 4，半径 $R$ 的球面外通量为 $16\pi R^3/3$。
~m-gauss
曲面有开口时，先补成闭合面。上半球 $S$ 加底盘 $D$ 后，底盘的外法向是 $-\mathbf k$。若 $\mathbf F=(x,y,z+b)$，整面通量为 $2\pi R^3$，底盘通量 $-b\pi R^2$，原曲面通量为 $2\pi R^3+b\pi R^2$。
~m-lid
负的补面通量被减掉，原通量会比整面通量大。与其记“加还是减”，不如先写 $\Phi_S+\Phi_D=\Phi_{\partial V}$。
再看一个容易漏掉的前提。记 $\mathbf r=(x,y,z)$、$r=|\mathbf r|$，场 $\mathbf F=\mathbf r/r^3$ 在 $r>0$ 时散度为零。半径 $b$ 的同心球面上，外法向分量为 $1/b^2$，乘以面积 $4\pi b^2$ 得到 $4\pi$。
~m-shell
整个实心球包含奇点，不能在上面套散度定理。改用球壳 $a<r<b$ 后，内球面法向为 $-\widehat{\mathbf r}$，贡献 $-4\pi$，总通量才等于零。即使 $a$ 趋于零，这一项也不会消失。
^怎样从通量推出 Green 第一恒等式 · Tutorial 5 p. 2
给定二阶连续可微的 $\varphi$，选 $\mathbf F=\varphi\nabla\varphi$ 就能在散度中得到一个平方项。
=\nabla\cdot(\varphi\nabla\varphi)=|\nabla\varphi|^2+\varphi\Delta\varphi
=\iiint_V(|\nabla\varphi|^2+\varphi\Delta\varphi)\,dV¦=\iint_{\partial V}\varphi\,\partial_n\varphi\,dS
若 $\Delta\varphi=0$ 且闭合边界上 $\varphi=0$，右侧为零。梯度模平方连续且非负，故区域内梯度处处为零。连通区域上的常数解由边界值确定为零。把 $\varphi$ 取成两个解的差，就能说明同一个 Dirichlet 问题的解至多有一个。
^
#Stokes 定理让曲线选一张方便的面¦W05 pp. 27–37 · Final Review p. 10
令定向光滑曲面 $S$ 以 $C$ 为边界，允许分片光滑，且 $\mathbf F$ 在其邻域内连续可微。右手四指顺着 $C$ 走，大拇指指向正法向。
=\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S
**旧表已列** · 2024/25 正考附录 p.7 的 Curl Theorem。若边界圆周位于水平面，哪怕它来自复杂曲面，也可直接改用圆盘，前提是新面上同样光滑、边界走向一致。
~m-stokes
例取倾斜平面 $z=1+ax+by$ 与柱面 $x^2+y^2=R^2$ 的交线，从 $+z$ 看逆时针。取 $\mathbf F=(z,x,y)$，旋度为 $(1,1,1)$，有向面积元为 $(-a,-b,1)\,dx\,dy$。
=\oint_C\mathbf F\cdot d\mathbf r=(1-a-b)\pi R^2
此处面积因子已包含在有向面积元里，最后乘的是投影圆盘面积。若从负 $z$ 一侧看逆时针，结果取反。
#同一条圆周，两种完全不同的积分¦Final Review pp. 11–19 · W05 pp. 38–39
把上半球与它的底盘合起来。对 $\mathbf F=(x-y,y+x,z)$，散度为 3，旋度为 $(0,0,2)$。若半径为 $a$，沿赤道从上看逆时针的环流，与穿过整个闭合面的通量分别是
=I=2\pi a^2,\qquad \Phi=3\frac{2\pi a^3}{3}=2\pi a^3
~m-pair
做第一问时，圆盘配合逆时针边界要向上。做第二问时，圆盘封住半球要向下。圆盘一样，方向由题意决定。
|题干中的对象¦优先考虑¦动笔前检查
|平面闭合线上的 $P\,dx+Q\,dy$¦Green¦内部是否有孔或奇点
|空间闭合线上的 $\mathbf F\cdot d\mathbf r$¦Stokes¦定向对应哪一个法向
|闭合面上的 $\mathbf F\cdot d\mathbf S$¦Gauss¦是否朝外，内部是否光滑
|某一片开口面的通量¦直接参数化或补面¦补面的积分能否方便地单算
>遇到 “evaluate directly” 就先写参数式。遇到 “verify using the theorem” 再独立计算另一侧。参阅[倾斜边界两种算法](#exam/9)。
?对 $\mathbf F=\mathbf r/r^3$，在球壳 $1<r<3$ 的内边界上，相对于球壳向外的通量是多少？¦0¦$-4\pi$¦0¦$4\pi$¦内表面法向朝向原点，和场反向。外表面通量为正，两者抵消。
?区域带一个孔，Green 定理中两条边界的正向是什么？¦1¦都逆时针¦外逆时针、内顺时针¦外顺时针、内逆时针¦沿每圈走都要让积分区域位于左侧。
?沿半径 2 的圆顺时针计算 $\oint -y\,dx+x\,dy$，结果是多少？¦2¦$4\pi$¦$8\pi$¦$-8\pi$¦平面旋度为 2，圆面积为 $4\pi$，题设方向反号。
?上半球加底盘构成闭合面，底盘正外法向指向哪里？¦0¦负 $z$ 方向¦正 $z$ 方向¦径向向外¦所围体积位于底盘上方，从底盘向下才是离开体积。
?已知闭合面外通量为 12，补面外通量为 $-3$，其余部分外通量是多少？¦2¦9¦12¦15¦其余加补面等于整面，所以用 $12-(-3)$。
?Stokes 定理中可将曲面换成另一个面，最重要的条件是什么？¦1¦面积相同¦同一有向边界且场在新面邻域光滑¦都在同一高度¦两张面的旋度通量都等于同一条有向边界上的环流。
?若 $\mathbf F=(x,y,z)$，球面半径为 2，外通量为多少？¦0¦$32\pi$¦$16\pi$¦$8\pi$¦散度 3 乘体积 $32\pi/3$。也可用法向分量 2 乘面积 $16\pi$。
`);
