(() => {
  "use strict";

  const {el}=AtlasBooks;
  const activities=new Map();
  const example=(label,given,steps,conclusion)=>({label,given,steps,conclusion});
  function add(book,id,title,prompt,...cases) {
    activities.set(book+"/"+id,{title,prompt,cases});
  }

  add("abstract","abstract-def-1-1","检验结合律和单位元","两种加括号方式都按原顺序连接字串，再在两侧试放空字串。",
    example("字串连接","u=\\text{a},\\quad v=\\text{bc},\\quad w=\\text{d},\\quad e=\\varepsilon",[
      ["用左边括号连接","(uv)w=\\text{abc}\\cdot\\text{d}=\\text{abcd}"],
      ["用右边括号连接","u(vw)=\\text{a}\\cdot\\text{bcd}=\\text{abcd}"],
      ["从两边核对单位元","eu=u=ue"]
    ],"字串连接的结合律来自字符的顺序，空字串不增添任何字符。"),
    example("自然数加法","a=2,\\quad b=3,\\quad c=4,\\quad e=0",[
      ["用左边括号计算","(2+3)+4=9"],
      ["用右边括号计算","2+(3+4)=9"],
      ["从两边核对单位元","0+a=a=a+0"]
    ],"含零的自然数在通常加法下构成幺半群。任意两数相加仍为自然数。")
  );

  add("abstract","abstract-def-1-14","比较先运算和先取像",
    "两条路线分别计算。群同态要求它们对任意一对输入都给出同一个结果。",
    example("整数取模五","f:\\mathbb Z\\to\\mathbb Z/5\\mathbb Z,\\quad f(n)=[n]_5",[
      ["先加，再取像","f(a+b)=[a+b]_5"],
      ["先取像，再加","f(a)+f(b)=[a]_5+[b]_5=[a+b]_5"],
      ["比较两条路线","f(a+b)=f(a)+f(b)"]
    ],"两个群的运算都是加法，模五的剩余类加法保留了整数加法。"),
    example("取绝对值","f:(\\mathbb Z,+)\\to(\\mathbb Z,+),\\quad f(n)=|n|",[
      ["选一对相反的输入","a=1,\\quad b=-1"],
      ["先加，再取像","f(1+(-1))=0"],
      ["先取像，再加","f(1)+f(-1)=1+1=2"]
    ],"只要有一对输入让两条路线给出不同的值，就能否定同态性质。")
  );

  add("abstract","abstract-prose-21","逐项检验单位元","将候选值分别放在左侧和右侧，看看输入是否保持原值。",
    example("整数加法","a=-3,\\qquad e=0",[
      ["放在左侧","0+(-3)=-3"],
      ["放在右侧","(-3)+0=-3"],
      ["写出一般式","0+a=a=a+0\\quad(a\\in\\mathbb Z)"]
    ],"零在整数加法中是单位元。"),
    example("有理数乘法","a=\\frac35,\\qquad e=1",[
      ["放在左侧","1\\cdot\\frac35=\\frac35"],
      ["放在右侧","\\frac35\\cdot1=\\frac35"],
      ["写出一般式","1\\cdot a=a=a\\cdot1\\quad(a\\in\\mathbb Q)"]
    ],"一在有理数乘法中是单位元。")
  );

  add("abstract","abstract-prop-1-1","用同一个乘积比较两个候选","假设两个候选都满足单位元的定义。分别使用左、右单位元条件。",
    example("整数加法","u,v\\in\\mathbb Z,\\qquad (\\mathbb Z,+)",[
      ["用左侧条件","u+v=v"],
      ["用右侧条件","u+v=u"],
      ["比较结果","u=v"]
    ],"把两个候选放进同一条等式，就能确定它们相等。"),
    example("矩阵乘法","E,F\\in M_2(\\mathbb R)",[
      ["用左侧条件","EF=F"],
      ["用右侧条件","EF=E"],
      ["比较结果","E=F=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}"]
    ],"这个推理只用两侧单位元的条件，适用于矩阵乘法。")
  );

  add("abstract","abstract-def-1-8","在同一个模乘法中检验可逆性","目标是把乘积化为乘法单位元。",
    example("可以求逆","[3],[7]\\in\\mathbb Z/10\\mathbb Z",[
      ["正向相乘","[3][7]=[21]=[1]"],
      ["交换相乘","[7][3]=[21]=[1]"],
      ["读出逆元","[3]^{-1}=[7]"]
    ],"两个乘积都等于单位元，所以七是三在此模乘法中的逆元。"),
    example("无法求逆","[4]\\in\\mathbb Z/10\\mathbb Z",[
      ["设未知逆","[4][b]=[1]\\ \\Longrightarrow\\ 4b-1=10k"],
      ["移项","4b-10k=1"],
      ["检查奇偶","4b-10k=2(2b-5k)"]
    ],"左侧是偶数，等式无整数解，所以这个元素没有乘法逆元。")
  );

  add("abstract","abstract-prop-1-7","从两侧验算推出唯一的逆元","用一个已验证的左逆，把任意候选右逆化成同一个值。",
    example("模乘法","[3][4]=[4][3]=[1]\\quad(\\bmod\\,11)",[
      ["设一个右逆","[3]z=[1]"],
      ["左乘已知逆","[4]([3]z)=[4]"],
      ["按结合律重组","([4][3])z=[1]z=z=[4]"]
    ],"任何右逆都只能是这个已验证的逆元。"),
    example("矩阵乘法","\\begin{gathered}A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\\quad B=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}\\\\ AC=I\\end{gathered}",[
      ["验证已知左逆","BA=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}=I"],
      ["插入单位矩阵","C=(BA)C"],
      ["按结合律重组","C=B(AC)=BI=B"]
    ],"即使乘法不可交换，结合律也足以完成这个推理。")
  );

  add("abstract","abstract-prop-1-8","再取一次逆","两次计算都用与该元素相乘得到单位元来核对。",
    example("非零分数","a=\\frac25",[
      ["第一次取逆","\\frac25\\cdot\\frac52=1\\quad\\Longrightarrow\\quad a^{-1}=\\frac52"],
      ["第二次取逆","\\frac52\\cdot\\frac25=1\\quad\\Longrightarrow\\quad (a^{-1})^{-1}=\\frac25"]
    ],"第二次取逆回到原分数。"),
    example("模七乘法","a=[2]\\in(\\mathbb Z/7\\mathbb Z)^\\times",[
      ["第一次取逆","[2][4]=[8]=[1]\\quad\\Longrightarrow\\quad a^{-1}=[4]"],
      ["第二次取逆","[4][2]=[1]\\quad\\Longrightarrow\\quad (a^{-1})^{-1}=[2]"]
    ],"这个乘积同时验证了互为逆元的两个方向。")
  );

  add("abstract","abstract-prop-1-23","逐次取幂与合并指数","用同一底数的两种算法算出结果。",
    example("负指数","g=2,\\qquad m=-2,\\qquad n=3",[
      ["先算内层幂","2^{-2}=\\frac14"],
      ["再取外层幂","(2^{-2})^3=\\left(\\frac14\\right)^3=\\frac1{64}"],
      ["合并指数","2^{(-2)\\cdot3}=2^{-6}=\\frac1{64}"]
    ],"负指数通过取逆参与同一条幂运算规则。"),
    example("模乘法","g=[4]\\in(\\mathbb Z/11\\mathbb Z)^\\times,\\qquad m=2,\\ n=3",[
      ["先平方","g^2=[16]=[5]"],
      ["再立方","(g^2)^3=[125]=[4]"],
      ["直接计算六次幂","g^6=[4096]=[4]"]
    ],"合并后指数为六，计算仍在模十一的乘法群中进行。")
  );

  add("abstract","abstract-def-1-36","用整除检验同余","先相减，再检查差是否为模数的整数倍。",
    example("负数也可同余","a=-7,\\qquad b=5,\\qquad m=12",[
      ["算差","a-b=-7-5=-12"],
      ["检查整除","-12=(-1)\\cdot12"],
      ["写成同余式","-7\\equiv 5\\pmod{12}"]
    ],"倍数可以是负的。两个数在余数轮上都落在五的位置。"),
    example("差留下余数","a=18,\\qquad b=4,\\qquad m=12",[
      ["算差","a-b=18-4=14"],
      ["检查整除","14=1\\cdot12+2"],
      ["写出结论","18\\not\\equiv 4\\pmod{12}"]
    ],"两者在余数轮上分别落在六和四的位置。")
  );

  add("abstract","abstract-prop-1-53","用最大公因数找乘法逆元","观察贝祖等式中的系数，能否使乘积在模意义下变成一。",
    example("最大公因数为一","[5]\\in\\mathbb Z/12\\mathbb Z",[
      ["找贝祖等式","5\\cdot5-12\\cdot2=1"],
      ["对模数取余","5\\cdot5\\equiv1\\pmod{12}"],
      ["读出乘法逆","[5]^{-1}=[5]"]
    ],"贝祖等式中乘在五前面的系数就是所需的逆元代表。"),
    example("存在共同因数","[8]\\in\\mathbb Z/12\\mathbb Z",[
      ["计算公因数","\\gcd(8,12)=4"],
      ["写出求逆条件","[8][b]=[1]\\quad\\Longrightarrow\\quad 8b-12k=1"],
      ["提取公因数","8b-12k=4(2b-3k)"]
    ],"左侧始终是四的倍数。所以没有乘法逆。")
  );

  add("abstract","abstract-def-2-18","从一个零乘积认出零因子","逐项确认两个因子自己的值与它们的乘积。",
    example("模十二的反例","[3],[4]\\in\\mathbb Z/12\\mathbb Z",[
      ["检查两个因子","[3]\\ne[0],\\qquad [4]\\ne[0]"],
      ["做乘法","[3][4]=[12]=[0]"],
      ["交换次序再查一遍","[4][3]=[12]=[0]"]
    ],"两个非零因子乘积为零，模十二的环因此无法成为整环。"),
    example("整数中的消去","a,b\\in\\mathbb Z,\\qquad a\\ne0",[
      ["假设乘积为零","ab=0"],
      ["取绝对值","|a|\\,|b|=0"],
      ["利用正因子","|a|>0\\quad\\Longrightarrow\\quad |b|=0"]
    ],"所以另一个因子必须为零。任取非零整数作第一个因子，结论都一样。")
  );

  add("abstract","abstract-def-2-21","看差是否掉进指定理想","在整数和多项式中各验算一次模理想同余。",
    example("整数理想","a=13,\\qquad b=1,\\qquad I=(4)\\subset\\mathbb Z",[
      ["算差","a-b=12"],
      ["写成生成元倍数","12=4\\cdot3\\in(4)"],
      ["比较剩余类","13+(4)=1+(4)"]
    ],"模主理想的同余，在这里就是熟悉的模四同余。"),
    example("多项式理想","\\begin{gathered}p=3X^2+X+1,\\qquad q=X+1\\\\ I=(X^2)\\subset\\mathbb R[X]\\end{gathered}",[
      ["相减消去共项","p-q=3X^2"],
      ["核对理想成员","3X^2\\in(X^2)"],
      ["比较剩余类","p+(X^2)=q+(X^2)"]
    ],"模这个理想时，两个多项式只要常数项和一次项一致，就代表同一个元素。")
  );


  add("linear","lin-d-19-0","先算两条对角线的乘积","把一个二阶行列式拆成两个乘积，再做减法。",
    example("有向面积为正","A=\\begin{pmatrix}2&1\\\\1&1.2\\end{pmatrix}",[
      ["主对角乘积","a_{11}a_{22}=2\\cdot1.2=2.4"],
      ["另一条对角线","a_{12}a_{21}=1\\cdot1=1"],
      ["按定义取差","\\det A=2.4-1=1.4"]
    ],"这个值对应几何图的初始位置。两列向量按逆时针方向张出平行四边形。"),
    example("列向量共线","A=\\begin{pmatrix}2&1\\\\1&0.5\\end{pmatrix}",[
      ["主对角乘积","a_{11}a_{22}=2\\cdot0.5=1"],
      ["另一条对角线","a_{12}a_{21}=1\\cdot1=1"],
      ["按定义取差","\\det A=1-1=0"]
    ],"第二列恰好是第一列的一半，平行四边形压成线段。"),
    example("有向面积为负","A=\\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}",[
      ["主对角乘积","a_{11}a_{22}=2\\cdot(-1)=-2"],
      ["另一条对角线","a_{12}a_{21}=1\\cdot1=1"],
      ["按定义取差","\\det A=-2-1=-3"]
    ],"两列向量按顺时针方向张出平行四边形，普通面积为三。")
  );

  add("linear","lin-d-25-1","按第一列展开三阶行列式",
    "与有向体积图使用相同的三列向量。改变第三列的高度，比较展开中的符号。",
    example("顶面在底面上方","A=\\begin{pmatrix}2&1&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}",[
      ["写出第一列","(a_{11},a_{21},a_{31})=(2,0,0)"],
      ["删去第一行和第一列","M_{11}=\\begin{vmatrix}1&0\\\\0&1\\end{vmatrix}=1"],
      ["沿第一列展开","\\det A=2\\cdot1-0+0=2"]
    ],"底面积为二，高度为一，有向体积为正。"),
    example("顶面在底面下方","A=\\begin{pmatrix}2&1&0\\\\0&1&0\\\\0&0&-1\\end{pmatrix}",[
      ["写出第一列","(a_{11},a_{21},a_{31})=(2,0,0)"],
      ["删去第一行和第一列","M_{11}=\\begin{vmatrix}1&0\\\\0&-1\\end{vmatrix}=-1"],
      ["沿第一列展开","\\det A=2\\cdot(-1)-0+0=-2"]
    ],"改变高度的符号也改变行列式的符号。")
  );

  add("linear","lin-d-1-3-3","删去一行一列，再确定符号","同一矩阵中换一个位置，代数余子式的符号会随下标变化。",
    example("第一行第二列","A=\\begin{pmatrix}2&1&0\\\\3&4&5\\\\1&0&2\\end{pmatrix},\\quad (i,j)=(1,2)",[
      ["删掉选定行列","M_{12}=\\begin{vmatrix}3&5\\\\1&2\\end{vmatrix}"],
      ["计算余子式","M_{12}=3\\cdot2-5\\cdot1=1"],
      ["按下标加符号","C_{12}=(-1)^3M_{12}=-1"]
    ],"下标和是奇数，代数余子式要反号。"),
    example("第一行第三列","A=\\begin{pmatrix}2&1&0\\\\3&4&5\\\\1&0&2\\end{pmatrix},\\quad (i,j)=(1,3)",[
      ["删掉选定行列","M_{13}=\\begin{vmatrix}3&4\\\\1&0\\end{vmatrix}"],
      ["计算余子式","M_{13}=3\\cdot0-4\\cdot1=-4"],
      ["按下标加符号","C_{13}=(-1)^4M_{13}=-4"]
    ],"下标和是偶数，保留余子式原有的负号。")
  );

  add("linear","lin-d-2-2-3","一行乘一列，求出一个元素","先算一个位置，其他位置沿用同一条行列配对规则。",
    example("两个方阵","A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\\qquad B=\\begin{pmatrix}2&1\\\\3&0\\end{pmatrix}",[
      ["取第一行和第一列","(AB)_{11}=1\\cdot2+2\\cdot3=8"],
      ["改用第二列","(AB)_{12}=1\\cdot1+2\\cdot0=1"],
      ["写出整个乘积","AB=\\begin{pmatrix}8&1\\\\3&0\\end{pmatrix}"]
    ],"积的行来自左矩阵，积的列来自右矩阵。"),
    example("行向量乘矩阵","u=\\begin{pmatrix}1&-1&2\\end{pmatrix},\\qquad B=\\begin{pmatrix}1&3\\\\1&0\\\\2&-1\\end{pmatrix}",[
      ["与第一列相乘","(uB)_1=1-1+4=4"],
      ["与第二列相乘","(uB)_2=3+0-2=1"],
      ["写出整个乘积","uB=\\begin{pmatrix}4&1\\end{pmatrix}"]
    ],"共享的内维是三。结果保留左侧的一行与右侧的两列。")
  );

  add("linear","lin-d-2-2-4","由行列互换读出转置","把原矩阵的一行按原顺序排为新矩阵的一列。",
    example("长方形矩阵","A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}",[
      ["写出尺寸变化","2\\times3\\quad\\longrightarrow\\quad3\\times2"],
      ["逐行改为列","A^{\\mathsf T}=\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}"],
      ["核对一个位置","(A^{\\mathsf T})_{31}=A_{13}=3"]
    ],"位置的行列下标交换。"),
    example("对称方阵","A=\\begin{pmatrix}1&4\\\\4&0\\end{pmatrix}",[
      ["看非对角元素","A_{12}=A_{21}=4"],
      ["逐行改为列","A^{\\mathsf T}=\\begin{pmatrix}1&4\\\\4&0\\end{pmatrix}=A"]
    ],"转置时两个非对角元素互换位置，而它们的值相同。")
  );

  add("linear","lin-d-92-295","平方以后再与原矩阵比较","算一次矩阵平方，就能检验幂等条件。",
    example("幂等矩阵","P=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}",[
      ["计算平方","P^2=\\begin{pmatrix}1\\cdot1+2\\cdot0&1\\cdot2+2\\cdot0\\\\0&0\\end{pmatrix}"],
      ["与原矩阵逐项比较","P^2=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}=P"]
    ],"第一次应用已经把向量送到横轴上。再应用一次仍得同一结果。"),
    example("平方为零的例子","N=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}",[
      ["计算平方","N^2=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}"],
      ["与原矩阵逐项比较","N^2=0\\ne N"]
    ],"例如把第二个标准基向量送到第一个，继续应用就会得到零。")
  );

  add("linear","lin-d-129-257","只加主对角线","把参与求和的元素明确写出来。",
    example("二维例子","A=\\begin{pmatrix}5&10\\\\-2&-1\\end{pmatrix}",[
      ["读主对角元素","a_{11}=5,\\qquad a_{22}=-1"],
      ["把它们相加","\\operatorname{tr}(A)=5+(-1)=4"]
    ],"迹的计算只依赖主对角线上的值。"),
    example("迹为零的例子","B=\\begin{pmatrix}2&1&3\\\\0&-4&7\\\\0&0&2\\end{pmatrix}",[
      ["读主对角元素","(b_{11},b_{22},b_{33})=(2,-4,2)"],
      ["把它们相加","\\operatorname{tr}(B)=2-4+2=0"]
    ],"对角线元素可以彼此抵消。此处矩阵本身含有非零项。")
  );

  add("analysis1","analysis1-4-12","把链式法则写成两个因子","先求外层变化率，再乘内层变化率。",
    example("正弦复合平方","h(x)=\\sin(x^2),\\qquad x_0=\\sqrt{\\pi/2}",[
      ["取外层导数","(\\sin u)'=\\cos u,\\qquad u=x^2"],
      ["乘内层导数","h'(x)=\\cos(x^2)\\cdot2x"],
      ["最后代入","h'(x_0)=2x_0\\cos(\\pi/2)=0"]
    ],"外层导数在内层的输出处取值。"),
    example("立方复合二次式","h(x)=(1+x^2)^3,\\qquad x_0=1",[
      ["取外层导数","(u^3)'=3u^2,\\qquad u=1+x^2"],
      ["乘内层导数","h'(x)=3(1+x^2)^2\\cdot 2x"],
      ["最后代入","h'(1)=3\\cdot2^2\\cdot2=24"]
    ],"两个因子分别来自外层立方和内层二次式。")
  );

  add("analysis2","t13-extra-41","展开一形式与自己的楔积","逐项核对自乘为零与交叉项反号。",
    example("两个坐标微分","\\alpha=dx+2dy",[
      ["展开两类项","\\begin{aligned}\\alpha\\wedge\\alpha&=dx\\wedge dx+2dx\\wedge dy\\\\&\\quad+2dy\\wedge dx+4dy\\wedge dy\\end{aligned}"],
      ["消掉同项并换序","2dx\\wedge dy+2dy\\wedge dx=(2-2)dx\\wedge dy"],
      ["合计","\\alpha\\wedge\\alpha=0"]
    ],"两个交叉项只因顺序不同就符号相反。"),
    example("使用第三个坐标","\\alpha=2dx+3dz",[
      ["展开交叉项","\\alpha\\wedge\\alpha=6dx\\wedge dz+6dz\\wedge dx"],
      ["交换输入次序","dz\\wedge dx=-dx\\wedge dz"],
      ["合计","\\alpha\\wedge\\alpha=(6-6)dx\\wedge dz=0"]
    ],"换成其他坐标微分时，成对的交叉项仍会抵消。")
  );

  add("analysis2","t13-extra-42","分别算两项再合并系数","用一组具体的一形式检查楔积的分配律。",
    example("异向的两项","\\alpha=dx+2dy,\\qquad \\beta=dx,\\qquad\\gamma=3dy",[
      ["分别算两项","\\alpha\\wedge\\beta=-2dx\\wedge dy,\\quad\\alpha\\wedge\\gamma=3dx\\wedge dy"],
      ["先合并再求楔积","\\alpha\\wedge(\\beta+\\gamma)=(3-2)dx\\wedge dy"],
      ["对照系数","3-2=(-2)+3=1"]
    ],"两种顺序得到同一个二形式。"),
    example("同向的两项","\\alpha=dy,\\qquad \\beta=2dx,\\qquad\\gamma=5dx",[
      ["先合并输入","\\beta+\\gamma=7dx"],
      ["算一次楔积","dy\\wedge(7dx)=-7dx\\wedge dy"],
      ["分别计算再相加","(-2)dx\\wedge dy+(-5)dx\\wedge dy=-7dx\\wedge dy"]
    ],"负号来自交换两个坐标微分的顺序。")
  );

  add("analysis2","t14-extra-17","核对外微分乘积公式中的负号","先求外微分，再按一形式的次数确定符号。",
    example("两项都出现","\\alpha=x\\,dy,\\qquad b=x+y,\\qquad (x,y)=(1,2)",[
      ["分别求外微分","d\\alpha=dx\\wedge dy,\\qquad db=dx+dy"],
      ["按符号合并","b\\,d\\alpha-\\alpha\\wedge db=(2x+y)\\,dx\\wedge dy"],
      ["代入取样点","d(\\alpha b)\\big|_{(1,2)}=4\\,dx\\wedge dy"]
    ],"负号来自一形式的次数一。"),
    example("有一项归零","\\alpha=y\\,dx,\\qquad b=x^2,\\qquad x=2",[
      ["分别求外微分","d\\alpha=dy\\wedge dx,\\qquad db=2x\\,dx"],
      ["算出零项","\\alpha\\wedge db=2xy\\,dx\\wedge dx=0"],
      ["带回剩下的一项","d(\\alpha b)\\big|_{x=2}=-4\\,dx\\wedge dy"]
    ],"两个相同的坐标微分做楔积为零。")
  );

  add("complex","wirtinger","先求两个实偏导，再按符号组合","换一个具体函数，检查两个复偏导各自读到了什么。",
    example("平方函数","f(z)=z^2=(x+iy)^2",[
      ["沿两个坐标求导","f_x=2z,\\qquad f_y=2iz"],
      ["带负号的一组","\\partial_z f=\\tfrac12(2z-i\\cdot 2iz)=2z"],
      ["带正号的一组","\\partial_{\\bar z}f=\\tfrac12(2z+i\\cdot 2iz)=0"]
    ],"平方函数的共轭方向偏导为零。"),
    example("共轭函数","f(z)=\\bar z=x-iy",[
      ["沿两个坐标求导","f_x=1,\\qquad f_y=-i"],
      ["带负号的一组","\\partial_z f=\\tfrac12(1-i(-i))=0"],
      ["带正号的一组","\\partial_{\\bar z}f=\\tfrac12(1+i(-i))=1"]
    ],"共轭函数保留了共轭方向的偏导。")
  );

  add("complex","complex-plane-laplacian","把两个纯二阶偏导加起来","分别沿两个坐标方向求二阶偏导。",
    example("纵横抵消","u(x,y)=x^2-y^2",[
      ["沿横向求两次导数","u_{xx}=2"],
      ["沿纵向求两次导数","u_{yy}=-2"],
      ["把两个值相加","\\Delta u=2+(-2)=0"]
    ],"两个方向的二阶变化相互抵消。"),
    example("纵横同号","u(x,y)=x^2+y^2",[
      ["沿横向求两次导数","u_{xx}=2"],
      ["沿纵向求两次导数","u_{yy}=2"],
      ["把两个值相加","\\Delta u=2+2=4"]
    ],"单把负号换成加号，拉普拉斯值就从零变成了四。")
  );

  add("complex","complex-multi-index","从同一个指标读出三种结果","总次数、阶乘与幂乘积使用同一组下标。",
    example("二变量","\\alpha=(2,1),\\qquad z=(3,2)",[
      ["把分量相加","|\\alpha|=2+1=3"],
      ["相乘各自的阶乘","\\alpha!=2!\\,1!=2"],
      ["按分量算幂","z^\\alpha=3^2\\cdot2^1=18"]
    ],"多重指标阶乘的每个因子来自一个坐标。"),
    example("某个分量为零","\\alpha=(0,3,2),\\qquad z=(2,-1,3)",[
      ["把分量相加","|\\alpha|=0+3+2=5"],
      ["相乘各自的阶乘","\\alpha!=0!\\,3!\\,2!=12"],
      ["按分量算幂","z^\\alpha=2^0(-1)^3\\cdot3^2=-9"]
    ],"零阶乘与非零底数的零次幂都贡献因子一。")
  );

  add("functional","resolvent-operator","求移位的逆矩阵","用对角算子看清楚参数如何进入预解式。",
    example("正则参数","T=\\operatorname{diag}(2,-1),\\quad\\lambda=3",[
      ["先做移位","\\lambda I-T=\\operatorname{diag}(1,4)"],
      ["逐项取倒数","R(3,T)=\\operatorname{diag}(1,1/4)"],
      ["核对逆映射","(3I-T)R(3,T)=I"]
    ],"这里的两个移位系数均非零，所以每个坐标都能反解。"),
    example("落在谱上","T=\\operatorname{diag}(2,-1),\\quad\\lambda=2",[
      ["先做移位","2I-T=\\operatorname{diag}(0,3)"],
      ["检查第一个方向","(2I-T)\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}0\\\\0\\end{pmatrix}"],
      ["检查核","\\ker(2I-T)\\ne\\{0\\}"]
    ],"这个移位有非零的核。参数二处没有预解算子。")
  );

  add("ode","linear-factor","让左侧成为一个乘积的导数","先找积分因子，然后验证乘积求导得到的两项。",
    example("正的线性系数","y'+2y=4",[
      ["求积分因子","\\mu(x)=e^{2x}"],
      ["写成乘积求导","(e^{2x}y)'=e^{2x}(y'+2y)=4e^{2x}"],
      ["积分并除回","e^{2x}y=2e^{2x}+C\\quad\\Longrightarrow\\quad y=2+Ce^{-2x}"]
    ],"右端的积分给出常值特解二。"),
    example("负的线性系数","y'-y=e^x",[
      ["求积分因子","\\mu(x)=e^{-x}"],
      ["写成乘积求导","(e^{-x}y)'=e^{-x}(y'-y)=1"],
      ["积分并除回","e^{-x}y=x+C\\quad\\Longrightarrow\\quad y=e^x(x+C)"]
    ],"指数因子让右侧的乘积变为常数。")
  );

  add("ode","transition-matrix-ode","先把起点归一，再送到终点","从非零时刻出发时，先用基解矩阵的逆换回系数。",
    example("独立的增长和衰减","\\Phi(t)=\\operatorname{diag}(e^{2t},e^{-t}),\\quad s=1,\\ t=2",[
      ["求起点处的逆","\\Phi(1)^{-1}=\\operatorname{diag}(e^{-2},e)"],
      ["左乘终点矩阵","U(2,1)=\\Phi(2)\\Phi(1)^{-1}=\\operatorname{diag}(e^2,e^{-1})"],
      ["送出一个初值","U(2,1)\\begin{pmatrix}1\\\\2\\end{pmatrix}=\\begin{pmatrix}e^2\\\\2e^{-1}\\end{pmatrix}"]
    ],"两个方向在单位时间内分别乘以增长和衰减的因子。"),
    example("两个坐标耦合","\\Phi(t)=\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix},\\quad s=2,\\ t=5",[
      ["求起点处的逆","\\Phi(2)^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}"],
      ["左乘终点矩阵","\\begin{aligned}U(5,2)&=\\Phi(5)\\Phi(2)^{-1}\\\\&=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}\\end{aligned}"],
      ["送出一个初值","U(5,2)\\begin{pmatrix}1\\\\2\\end{pmatrix}=\\begin{pmatrix}7\\\\2\\end{pmatrix}"]
    ],"第二个坐标保持不变，第一坐标累加了三个时间单位的贡献。")
  );

  function equation(tex) {
    return el("div","\\["+tex+"\\]","formula-equation");
  }
  function board() {
    const element=el("div",null,"formula-board");
    const given=el("div",null,"formula-given");
    const steps=el("ol",null,"formula-steps");
    const result=el("p",null,"formula-result");
    element.append(given,steps,result);
    function fill(data) {
      given.replaceChildren(equation(data.given));
      steps.replaceChildren(...data.steps.map(([label,tex])=>{
        const row=el("li");
        row.append(el("span",label),equation(tex));
        return row;
      }));
      result.textContent=data.conclusion;
    }
    function reveal(count) {
      const rows=Array.from(steps.children);
      rows.forEach((row,i)=>{row.hidden=i>=count;});
      result.hidden=count<rows.length;
    }
    return {element,fill,reveal,steps};
  }
  function create(activity) {
    if(activity.derive)return createLive(activity);
    const element=el("div",null,"formula-activity");
    const controls=el("div",null,"formula-controls");
    const cases=el("fieldset",null,"formula-choices");
    const options=el("div",null,"formula-options tex-options");
    const advance=el("button",null,"formula-next");
    const worked=board();
    let selected=0,shown=1;
    const current=()=>activity.cases[selected];
    cases.append(el("legend","选择算例"),options);
    activity.cases.forEach((data,index)=>{
      const label=el("label");
      const radio=Object.assign(el("input"),{type:"radio",name:"formula-case",checked:index===0});
      radio.addEventListener("change",()=>{
        selected=index;
        shown=1;
        worked.fill(current());
        render();
      });
      label.append(radio,el("span",data.label));
      options.append(label);
    });
    worked.steps.id="formula-steps";
    worked.steps.setAttribute("aria-live","polite");
    advance.type="button";
    advance.setAttribute("aria-controls",worked.steps.id);
    advance.addEventListener("click",()=>{
      shown=shown===current().steps.length?1:shown+1;
      render();
    });
    controls.append(cases,advance);
    element.append(controls,worked.element);
    function render() {
      worked.reveal(shown);
      advance.textContent=shown<current().steps.length?"展开下一步":"从第一步重看";
    }
    worked.fill(current());
    render();
    return {element,current};
  }
  function createLive({parameters,derive}) {
    const element=el("div",null,"formula-activity");
    const form=el("form",null,"formula-parameter-form");
    const controls=el("div",null,"formula-parameter-grid");
    const fields=parameters.map(({label,value,min,max,step=1})=>{
      const wrapper=el("label",label);
      const input=Object.assign(el("input"),{type:"number",required:true,value,min,max,step});
      wrapper.append(input);
      controls.append(wrapper);
      return input;
    });
    const apply=Object.assign(el("button","代入","formula-next"),{type:"submit"});
    const advance=Object.assign(el("button","展开下一步","formula-next"),{type:"button"});
    const worked=board();
    const status=el("p",null,"formula-input-status");
    status.setAttribute("role","status");
    form.append(controls,apply);
    element.append(form,status,worked.element,advance);
    let current,shown;
    function update() {
      current=derive(...fields.map(input=>input.valueAsNumber));
      shown=1;
      worked.fill(current);
      reveal();
    }
    function reveal() {
      worked.reveal(shown);
      advance.textContent=shown<current.steps.length?"展开下一步":"从第一步重看";
    }
    form.onsubmit=event=>{
      event.preventDefault();
      update();
      status.textContent="已用输入值重新推演。";
    };
    advance.onclick=()=>{
      shown=shown<current.steps.length?shown+1:1;
      reveal();
    };
    update();
    return {element,current:()=>current};
  }
  function sample(data) {
    const worked=board();
    worked.fill(data);
    return worked.element;
  }
  window.AtlasFormulaActivities={
    lookup:(book,id)=>activities.get(book+"/"+id),
    register:(route,activity)=>activities.set(route,activity),
    create,sample,equation
  };
})();
