(() => {
  "use strict";

  const {register}=AtlasFormulaActivities;
  const variable=(label,value,min=-12,max=12,step=1)=>({label,value,min,max,step});
  const positive=(label,value,max=30)=>variable(label,value,1,max);
  const xyz=[variable("a",3),variable("b",4),variable("c",2)];
  const f=(n,d)=>"\\frac{"+n+"}{"+d+"}";
  const num=x=>String(Number(x.toFixed(8)));
  const signed=x=>x<0?"("+x+")":String(x);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const sub=(a,b)=>a+"-"+signed(b);
  const power=(a,b)=>signed(a)+"^{"+b+"}";
  const div=(a,b)=>a+"\\div"+signed(b);

  function series(book, ids, title, fields, evaluate, prompt="改动输入，先估计结果，再逐步核对。") {
    for(const id of ids.split(" "))register(book+"/"+id,{title,prompt,parameters:fields,derive:(...values)=>{
      const [given,steps,conclusion]=evaluate(...values);
      return {given,steps,conclusion};
    }});
  }
  function compare(book,ids,title,fields,left,right,compute,note) {
    series(book,ids,title,fields,(...v)=>{
      const a=left(...v),b=right(...v);
      return [a,[["换一种写法",b],["代入并计算",num(compute(...v))]],note];
    });
  }
  const [a,b,c]=xyz;
  const two=xyz.slice(0,2);
  const count=[positive("原有数量",18),positive("第一次变化",5,9),positive("第二次变化",3,9)];
  for(const [id,s1,s2] of [["chain-addition",1,1],["chain-subtraction",-1,-1],["mixed-plus-minus",1,-1]]) {
    series("p1a",id,"把连续变化写成两步",count,(x,y,z)=>{
      const t=x+s1*y,op1=s1===1?"+":"-",op2=s2===1?"+":"-";
      return [x+op1+y+op2+z,[["先算第一次变化",x+op1+y+"="+t],["从上一步的结果出发",t+op2+z+"="+(t+s2*z)]],
        "从左到右计算。每次变化都以上一步剩下或得到的数量为起点。"];
    });
  }
  compare("p3a","same-rank-order","同级运算从左到右",count,(x,y,z)=>x+"-"+y+"+"+z,(x,y,z)=>"("+x+"-"+y+")+"+z,(x,y,z)=>x-y+z,
    "加法和减法同级。括号标出了实际计算顺序。");
  compare("p3a","multiply-divide-before-plus-minus two-step-word-problems","先求每组的总数",count,(x,y,z)=>x+"+"+y+"\\times "+z,(x,y,z)=>x+"+("+y+"\\times "+z+")",(x,y,z)=>x+y*z,
    "乘积表示若干个相同的组，算出它再与另一个数量合并。");
  compare("p3a","parentheses-order","先算括号中的数量",count,(x,y,z)=>"("+x+"+"+y+")\\times "+z,(x,y,z)=>(x+y)+"\\times "+z,(x,y,z)=>(x+y)*z,
    "括号使先相加的两项成为一个整体，再取它的若干倍。");
  for(const book of ["p3a","p4b"]) compare(book,book==="p3a"?"successive-subtraction-total":"split-consecutive-subtraction","把两次减少合并",count,
    (x,y,z)=>x+"-"+y+"-"+z,(x,y,z)=>x+"-("+y+"+"+z+")",(x,y,z)=>x-y-z,
    "扣除两批的总量等于先扣一批、再扣另一批。");
  function code(x,y,z) {
    const value=String(x).padStart(2,"0")+String(y).padStart(2,"0")+String(z).padStart(2,"0");
    return ["\\text{编号}="+value,[["拆成定长字段",value.slice(0,2)+"\\mid"+value.slice(2,4)+"\\mid"+value.slice(4)],
      ["依次还原数据","("+x+","+y+","+z+")"]],"固定字段长度才能辨认边界。同一组字段总会得到同一编号，编号要唯一还需要字段组合唯一。"];
  }
  series("p3a","numerical-codes code-unique-identification","编码与解码",[positive("班号",3,99),positive("小组",5,99),positive("组内编号",8,99)],code);
  series("p4a","division-distributive-counterexample","比较除号两侧的括号",[positive("a",12),positive("b",4),positive("c",2)],(x,y,z)=>[
    "a="+x+",\\quad b="+y+",\\quad c="+z,
    [["两个被除数合并",f(x+"+"+y,z)+"="+f(x,z)+"+"+f(y,z)],
     ["两个除数可否拆开",f(x,y+"+"+z)+"\\ne "+f(x,y)+"+"+f(x,z)]],
    "同除以一个非零数可以分配。对这组正数，拆分除数后的值总更大。"]);
  series("p4b","operations-with-zero","拿零做四则运算", [a],x=>["a="+x,[["加、减、乘","a+0=a,\\quad a-0=a,\\quad a\\cdot0=0"],
    ["除法要检查除数",x===0?"0/0\\text{ 无定义}":"0/"+signed(x)+"=0,\\quad "+signed(x)+"/0\\text{ 无定义}"]],
    "零可以作被除数，除数必须非零。"]);
  compare("p4b","evaluate-with-brackets","逐层去括号",count,(x,y,z)=>x+"-[("+y+"+"+z+")-"+z+"]",(x,y,z)=>x+"-["+(y+z)+"-"+z+"]", (x,y)=>x-y,
    "从内到外处理括号。");
  compare("p4b","commutativity-addition","交换两个加数",two,(x,y)=>x+"+"+y,(x,y)=>y+"+"+x,(x,y)=>x+y,"交换两份数量的次序，总数相同。");
  compare("p4b","associativity-addition","改变加法的分组",count,(x,y,z)=>"("+x+"+"+y+")+"+z,(x,y,z)=>x+"+("+y+"+"+z+")",(x,y,z)=>x+y+z,"结合律改变分组，三个加数仍各被加一次。");
  compare("p4b","associativity-multiplication","改变乘法的分组",count,(x,y,z)=>"("+x+"\\times"+y+")\\times"+z,(x,y,z)=>x+"\\times("+y+"\\times"+z+")",(x,y,z)=>x*y*z,"分组改变，三个因数各出现一次。");
  compare("p4b","split-consecutive-division","拆开一个乘积除数",count,(x,y,z)=>div(x*y*z,y*z),(x,y,z)=>div(div(x*y*z,y),z),x=>x,
    "连续除以两个非零数，可以换成除以它们的积。");
  const decimalFields=[variable("a",1.2,0,9,.1),variable("b",2.8,0,9,.1),variable("c",3.4,0,9,.1)];
  compare("p4b","decimal-add-laws","先凑出整量再相加",decimalFields,(x,y,z)=>num(x)+"+"+num(y)+"+"+num(z),(x,y,z)=>"("+num(x)+"+"+num(y)+")+"+num(z),(x,y,z)=>x+y+z,
    "两项小数部分互补时，先合并它们容易得到一个整数。");
  series("p4b","meal-constraint-sums","逐项累计并和限额比",count,(x,y,z)=>[
    "a="+x+",\\quad b="+y+",\\quad L="+z,
    [["只加同种营养量","a+b="+(x+y)],["与限额比",(x+y)+(x+y>z?">":"\\le")+" L"]],
    "先统一计量单位。一种营养的克数不能与另一种营养的上限比较。"]);
  for(const book of ["p5a","j7a"]) series(book,book==="p5a"?"letters-for-numbers substitute-an-expression":"algebraic-expression expression-value","把输入代入字母式",two,(x,y)=>[
    "2a+b",[["代入","2\\cdot"+signed(x)+"+"+signed(y)],["先乘后加",num(2*x+y)]],"字母可以换值，运算关系保留。负数代入乘积时把它作为一个整体。"]);
  series("p5b","fraction-addition-with-parentheses","先通分，再比较两种分组",[positive("第一分母",4,12),positive("第二分母",6,12),positive("第三分母",3,12)],(x,y,z)=>{
    const d=x*y/gcd(x,y),l=d*z/gcd(d,z);
    return [f(1,x)+"-("+f(1,y)+"-"+f(1,z)+")",
      [["统一分母","\\operatorname{lcm}("+x+","+y+","+z+")="+l],
       ["逐项换算",f(l/x,l)+"-("+f(l/y,l)+"-"+f(l/z,l)+")"],["核算结果",f(l/x-l/y+l/z,l)]],
    "括号外是减号，括号里的两项去括号后都要变号。"];
  });
  series("px","truth-liar-contradiction-proof","同时检查发言和真假约定",[variable("A 说真话为 1，假话为 0",1,0,1),variable("B 说真话为 1，假话为 0",0,0,1)],(x,y)=>[
    "\\text{A：B在说假话；B：A在说假话。}",[["按假设检查 A 的话","P_A=1-"+y+"="+(1-y)],["按假设检查 B 的话","P_B=1-"+x+"="+(1-x)]],
    x===1-y?"两句话都符合假设。交换两人的身份也符合，所以条件不能唯一确定。":"至少一句话与假设矛盾，排除这一组。"]);
  series("px","check-digit-error-detection-code","构造模十校验位",[variable("第一位",4,0,9),variable("第二位",7,0,9),variable("第三位",8,0,9)],(x,y,z)=>{
    const d=(10-(x+y+z)%10)%10;
    return [x+"+"+y+"+"+z,[["用一位补足整十","c="+d],["复核总和",x+"+"+y+"+"+z+"+"+d+"="+(x+y+z+d)]],
      "单个数字变化会改变模十余数。交换两个位置，总和可能完全不变。"];
  });
  series("j7a","rational-numbers","把分数化为既约形式",two,(x,y)=>{
    if(!y)return [f(x,y),[["检查分母","b=0"]],"分母为零时没有得到有理数。"];
    const d=gcd(x,y);
    return [f(x,y),[["求公因数","\\gcd(|a|,|b|)="+d],["约分并使分母为正",f(x*Math.sign(y)/d,Math.abs(y)/d)]],
      "每个有理数都可用一个分母为正的既约分数表示。"];
  });
  compare("j7a","rational-multiplication","符号与绝对值",two,(x,y)=>signed(x)+"\\cdot"+signed(y),(x,y)=>(x*y<0?"-":"")+Math.abs(x)+"\\cdot"+Math.abs(y),(x,y)=>x*y,"任一因数为零时积为零。其余情况同号得正、异号得负。");
  compare("j7a","multiplication-laws","分配律两路验算",xyz,(x,y,z)=>signed(x)+"("+y+"+"+signed(z)+")",(x,y,z)=>signed(x)+"\\cdot"+signed(y)+"+"+signed(x)+"\\cdot"+signed(z),(x,y,z)=>x*(y+z),"外面的因数分别乘括号内每一项。");
  series("j7a","reciprocal-number rational-division","先检查除数，再乘倒数",two,(x,y)=>[
    div(x,y),[["检查除数",y?"b\\ne 0":"b=0"],...(y?[["乘倒数",signed(x)+"\\cdot"+f(1,y)+"="+f(x,y)]]:[])],
    y?"除法与乘倒数等价。":"零没有倒数，不能作除数。"]);
  compare("j7a","combined-arithmetic","先乘方，再算乘法、加减",xyz,(x,y,z)=>power(x,2)+"-"+signed(y)+"\\cdot"+signed(z),(x,y,z)=>x*x+"-("+y*z+")",(x,y,z)=>x*x-y*z,"负数底数与括号外的负号作用范围不同。");
  series("j7a","integer-power","展开同底数的重复相乘",[a,positive("指数",3,5)],(x,n)=>[
    power(x,n),[["写出 n 个因数",Array(n).fill(signed(x)).join("\\cdot")],["计算乘积",String(x**n)]],"幂的符号由负因数的个数决定。"]);
  series("j7a","scientific-notation","规范小数点的位置",[variable("正数",428,1,100000)],x=>{
    const n=Math.floor(Math.log10(x));
    return ["x="+x,[["确定数量级","10^{"+n+"}\\le x<10^{"+(n+1)+"}"],["移到个位",num(x/10**n)+"\\times10^{"+n+"}"]],
      "科学记数法中，正数的系数应大于等于 1 并且小于 10。"];
  });
  series("j7a","rounded-number","按所选数位取近似值",[variable("原数",3.146,0,100,.001),variable("小数位数",2,0,3)],(x,n)=>[
    "x="+num(x),[["移动小数点","10^{"+n+"}x="+num(x*10**n)],["四舍五入后移回",num(x)+"\\approx "+(Math.round(x*10**n+1e-10)/10**n).toFixed(n)]],
    "要求保留的末位即使是零也写出。近似值的误差至多为所保留数位单位的一半。"]);
  for(const [id,k] of [["substitution-preserves-identities",0],["monomial",1],["polynomial",2],["integer-expression",2],["like-terms",3],["collecting-terms",3],["remove-parentheses",4],["opposite-of-polynomial-sum",4]]) {
    series("j7a",id,"看系数、次数和符号如何变化",xyz,(x,y,z)=>{
      const forms=[
        ["a(x+b)=ax+ab","a("+signed(z)+"+b)=a\\cdot"+signed(z)+"+ab",x*(z+y)],
        [x+"a^2b","2+1=3",x*z*z*y],
        [x+"t^2+"+signed(y)+"t+"+signed(z),"t=2",4*x+2*y+z],
        [x+"t^2+"+signed(y)+"t^2+"+signed(z),"("+x+"+"+signed(y)+")t^2+"+signed(z),4*(x+y)+z],
        ["-("+x+"t+"+signed(y)+")+"+signed(z),"(-"+signed(x)+")t-"+signed(y)+"+"+signed(z),-2*x-y+z]
      ];
      const [given,transformed,value]=forms[k];
      return [given,[["按同次或符号规则整理",transformed],["选具体输入复核",String(value)]],
        k===1?(x===0?"系数为零，原式为零，通常不给零单项式指定次数。":"非零单项式的次数是全部字母指数之和。"):["代入前后的两式在同一个定义域内相等。","","整式的每一项中，字母指数都是非负整数。","只有字母及各自指数都相同才是同类项。","减号后一个整体取相反数，括号中的每一项都变号。"][k]];
    });
  }
  for(const id of ["equation","linear-equation","equation-properties","solve-linear-equation","linear-modeling","parametric-linear-equation"]) {
    series("j7a",id,"两边同时做同一种运算",xyz,(x,y,z)=>[
      signed(x)+"t+"+signed(y)+"="+z,[["两边同时减去 b",signed(x)+"t="+sub(z,y)+"="+(z-y)],
        ["按系数讨论",x?"t="+f(z-y,x):z===y?"0=0":"0\\ne "+(z-y)]],
      x?"除以非零系数，再把所得值代回原式。":z===y?"原等式对任意实数成立。":"没有能满足原等式的值。"]);
  }
  for(const id of ["proposition","definition-and-theorem","theorem"]) series("j7b",id,"把条件与结论分开",two,(x,y)=>[
    "P: "+x+"="+y+"\\quad\\Longrightarrow\\quad Q: "+power(x,2)+"="+power(y,2),
    [["检查条件",x+"\\mathrel{"+(x===y?"=":"\\ne")+"}"+y],["检查结论",x*x+"\\mathrel{"+(x*x===y*y?"=":"\\ne")+"}"+y*y]],
    x===-y&&x!==y?"平方相等但原数不等，这组数给出了逆命题的反例。":"令两个非零数互为相反数，可以检验逆命题。原命题由等式性质证明。"]);
  compare("j7b","real-number-operations","实数上的分配律",xyz,(x,y,z)=>signed(x)+"("+y+"+"+signed(z)+")",(x,y,z)=>signed(x)+"\\cdot"+signed(y)+"+"+signed(x)+"\\cdot"+signed(z),(x,y,z)=>x*(y+z),
    "实数的运算恒等式也适用于由根式或小数组成的数。");
  series("j7b","substitution-elimination addition-elimination two-variable-model","消去同一个未知量",two,(x,y)=>[
    "\\begin{cases}u+v="+(x+y)+"\\\\u-v="+(x-y)+"\\end{cases}",
    [["同类项相消","2u="+2*x],["代回求另一项","(u,v)=("+x+","+y+")"]],"可以将两式相加，也可以从第一式解出一个未知量再代入。"]);
  series("j7b","three-variable-system","先消元，再逐层回代",xyz,(x,y,z)=>[
    "\\begin{cases}u+v+w="+(x+y+z)+"\\\\v+w="+(y+z)+"\\\\w="+z+"\\end{cases}",
    [["用第三式消去 w","v="+sub(y+z,z)+"="+y],["用第二式消去 v+w","u="+sub(x+y+z,y+z)+"="+x]],
    "把已求出的值代入所有原式检验。"]);
  const exponents=[variable("底数",2,-4,4),positive("第一个指数",3,5),positive("第二个指数",2,5)];
  for(const [id,op,k] of [["same-base-product","\\cdot",1],["power-of-power","",2],["same-base-quotient","\\div",-1]]) {
    series("j8a",id,"追踪底数与指数各自怎样变化",exponents,(x,m,n)=>{
      if(k===-1&&x===0)return [power(x,m)+op+power(x,n),[["检查分母","0^n=0"]],"同底数相除要求底数非零。"];
      const given=k===2?power("\\left("+power(x,m)+"\\right)",n):power(x,m)+op+power(x,n);
      const reform=power(x,k===2?m*n:m+k*n);
      return [given,[["按指数法则改写",reform],["代入检验",num(k===2?x**(m*n):x**(m+k*n))]],
        k===-1?"若分子指数较小，可用负指数写成倒数。":k===1?"只有底数相同的两幂相乘才直接把指数相加。":"把外层乘方展开，逐一统计相同因数。"];
    });
  }
  series("j8a","power-of-product","追踪两个底数与公共指数怎样变化",[variable("第一个底数 a",2,-4,4),variable("第二个底数 b",3,-4,4),positive("指数 n",2,5)],(x,y,n)=>[
    power("\\left("+signed(x)+"\\cdot"+signed(y)+"\\right)",n),
    [["把积的乘方拆成各因数的乘方",power(x,n)+"\\cdot"+power(y,n)],["代入检验",num((x*y)**n)]],
    "把外层乘方展开，每个因数各出现 n 次，底数相乘时指数分别作用在两个底数上。"]);
  series("j8a","factorization common-factor factor-with-identities grouping-factorization zero-product-factorization","展开检验因式，再检查零点",two,(x,y)=>[
    "t^2+"+signed(x+y)+"t+"+signed(x*y),
    [["对照一次项与常数项","("+x+")+("+y+")="+(x+y)+",\\quad "+signed(x)+"\\cdot"+signed(y)+"="+x*y],
     ["写成乘积","(t+"+signed(x)+")(t+"+signed(y)+")"],["令乘积为零","t="+(-x)+"\\quad\\text{或}\\quad t="+(-y)]],
    "因式分解必须对整个多项式成立。实数中乘积为零，至少一个因式为零。"]);
  for(const [id,op] of [["rational-expression","reduce"],["rational-expression-equivalence","reduce"],["rational-reduction","reduce"],
    ["rational-common-denominator","sum"],["rational-products","product"],["rational-sums","sum"]]) {
    series("j8a",id,"对照原分式的定义域",xyz,(x,y,z)=>{
      const u=z-x,v=z-y;
      const first=op==="reduce"?f("(t-"+signed(x)+")(t+1)","t-"+signed(x)):
        f(1,"t-"+signed(x))+(op==="sum"?"+":"\\cdot")+f(1,"t-"+signed(y));
      if(!u||(op!=="reduce"&&!v))return [first,[["代入并检查", "t="+z+"\\quad\\text{使原分母为零}"]],"在这个输入处原式无意义。约分或通分不能删除原限制。"];
      return [first,[["保持非零条件",op==="reduce"?"t\\ne "+x:"(t-"+signed(x)+")(t-"+signed(y)+")\\ne0"],
        ["化简并代入",op==="reduce"?"t+1="+(z+1):f(op==="sum"?u+v:1,u*v)]],"先记录原分母的零点，再做等值变形。"];
    });
  }
  series("j8a","integer-exponents","负指数改写为倒数",[a,variable("指数",0,-5,5)],(x,n)=>[
    power(x,n),[["检查底数",x===0&&n<=0?"\\text{此处无定义}":n<0?f(1,power(x,-n)):power(x,n)],
      ...(x===0&&n<=0?[]:[["计算结果",num(x**n)]])],"负指数和零指数要求底数非零。"]);
  series("j8a","rational-equation solve-rational-equation rational-equation-extraneous-vs-no-solution","去分母后检查候选根",two,(x,y)=>[
    f("t-"+signed(y),"t-"+signed(x))+"=0",[["先记定义域","t\\ne "+x],["分子为零，得到候选根","t="+y],
      ["回代原分母",y===x?"t-"+signed(x)+"=0":"t-"+signed(x)+"="+(y-x)+"\\ne0"]],
    x===y?"候选值使原分母为零，排除后原方程无解。":"候选值在定义域中，且代回后分子为零，得到原方程的解。"]);
  for(const [id,k] of [["radical-product-rule",0],["radical-quotient-rule",1],["simplest-radical",2],["radical-sums",3],["rationalizing-denominator",4]]) {
    series("j8b",id,"先检查被开方数与分母",two,(x,y)=>{
      const forms=[
        ["\\sqrt{a}\\sqrt b", "\\sqrt{ab}",x>=0&&y>=0],
        [f("\\sqrt a","\\sqrt b"),"\\sqrt{a/b}",x>=0&&y>0],
        ["\\sqrt{a^2b}","|a|\\sqrt b",y>=0],
        ["a\\sqrt b+2\\sqrt b","(a+2)\\sqrt b",y>=0],
        [f(1,"a+\\sqrt b"),f("a-\\sqrt b","a^2-b"),y>=0&&x*x!==y]
      ];
      const [given,rewrite,ok]=forms[k];
      return [given,[["检查输入","a="+signed(x)+",\\quad b="+signed(y)],["核对变形",ok?rewrite:"\\text{请检查原式与变形的定义条件}"]],
        ok?"在满足条件的范围内比较左右两式。":"这组值不适用上面的变形。可检查根号下是否非负，以及要用的分母是否非零。"];
    });
  }
  series("j9a","zero-product vieta vieta-symmetric-expressions quadratic-equation-model","从两根构造方程，再反查系数",two,(x,y)=>[
    "(t-"+signed(x)+")(t-"+signed(y)+")=0",
    [["展开","t^2-"+signed(x+y)+"t+"+signed(x*y)+"=0"],["核对根与系数","t_1+t_2="+(x+y)+",\\quad t_1t_2="+x*y],
     ["改写对称量","t_1^2+t_2^2=("+signed(x+y)+")^2-2\\cdot"+signed(x*y)+"="+(x*x+y*y)]],
    "交换两个根，和、积及平方和都不变。应用题还需核查根的实际意义。"]);
  series("jx","vertical-base-height-area","用铅垂高求三角形面积",[a,positive("铅垂高距",3)],(x,y)=>[
    "A=(0,0),\\ B=(0,"+y+"),\\ C=("+x+",2)",[["求 C 到竖直底边的距离","h=|"+x+"|"],["代入底乘高的一半","S="+f(y+"\\cdot"+Math.abs(x),2)+"="+num(y*Math.abs(x)/2)]],
    x?"C 的纵坐标可以改动，高由横坐标差决定。":"三点共线，按面积公式得到零。"]);
  series("jx","sum-and-difference-of-cubes parametric-cross-factoring-roots","分解后用乘法验算",two,(x,y)=>[
    "a="+x+",\\quad b="+y,[["和、差各拆成两个因式","a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)"],
      ["代入算和与差","a^3+b^3="+(x**3+y**3)+",\\quad a^3-b^3="+(x**3-y**3)]],
    "展开右边时，交叉项正好两两抵消。"]);
  series("h1","set-representation","从性质逐个筛选元素",[variable("上界",6,-3,10)],n=>[
    "A=\\{x\\in\\mathbb Z\\mid 0\\le x\\le "+n+"\\}",[["找首项与末项",n<0?"\\text{矛盾，集合为空}":"x=0,1,\\ldots,"+n],
      ["写成列举形式",n<0?"A=\\varnothing":"A=\\{"+Array.from({length:n+1},(_,i)=>i).join(",")+"\\}"]],
    "描述法必须包含元素来自哪个范围。若换成实数，集合会变成区间。"]);
  series("h1","inequality-rules","给不等式两边乘同一个数",[a,c],(x,y)=>[
    x+"<"+(x+1),[["两边计算",signed(x)+"\\cdot"+signed(y)+"="+x*y+",\\quad "+signed(x+1)+"\\cdot"+signed(y)+"="+(x+1)*y],
      ["比较结果",x*y+(y<0?">":y>0?"<":"=")+(x+1)*y]],"乘负数变号。乘零会把两边变为同一个数。"]);
  series("h1","function-equality","同时比较定义域和对应法则",[a],x=>[
    "f(t)=\\frac{t^2-a^2}{t-a},\\quad g(t)=t+a",
    [["分解分子","f(t)=t+a\\quad(t\\ne a)"],["核对被排除的输入","a="+x+",\\quad g(a)="+2*x]],
    "表达式化简相同，原定义域仍不同。给 g 同样的定义域限制后才得到同一个函数。"]);
  series("h1","rational-exponent","比较幂和根式",[positive("底数",4,25),positive("分子",3,5),positive("分母",2,5)],(x,m,n)=>[
    power(x,f(m,n)),[["先开方","(\\sqrt["+n+"]{"+x+"})^{"+m+"}"],["数值比较",power(x,f(m,n))+"\\approx"+num(x**(m/n))]],
    "对所选的正底数，分数指数可写成相应的正实根。"]);
  for(const [id,base] of [["logarithm-properties",false],["change-of-base",true]]) series("h1",id,"检查对数的底与真数",[variable("底 a",2,0,12),variable("真数 x",8,0,30),positive(base?"换用底 b":"第二个真数 y",3)],(x,y,z)=>{
    const given="\\log_{"+x+"}"+y;
    const ok=x>0&&x!==1&&y>0&&(!base||z!==1);
    return [given,[["检查定义条件",ok?"a>0,\\quad a\\ne1,\\quad x>0":"\\text{对数或换底式没有定义}"],
      ...(ok?[["对照两种计算",base?f("\\log_{"+z+"}"+y,"\\log_{"+z+"}"+x)+"\\approx"+num(Math.log(y)/Math.log(x)):
        "\\log_{"+x+"}("+y+"\\cdot"+z+")=\\log_{"+x+"}"+y+"+\\log_{"+x+"}"+z]]:[])],
      "对数底要为正且不等于一。积的对数能拆成和，和的对数没有这一规则。"];
  });
  series("h2","complex-division","乘共轭，把分母化为实数",[a,b,c,variable("分母虚部 d",1)],(x,y,z,t)=>[
    f(x+"+"+signed(y)+"i",z+"+"+signed(t)+"i"),[["取分母的共轭","\\bar w="+z+"-"+signed(t)+"i"],
      ["检查并计算",z||t?f(x*z+y*t+"+"+signed(y*z-x*t)+"i",z*z+t*t):"w\\bar w=0"]],
    z||t?"用共轭同时乘分子分母。计算分子时用 i 的平方等于负一。":"分母是零复数，原商无定义。"]);
  series("h2","standardization-affine-scale","比较标准差变化",xyz,(x,y,z)=>[
    "(X_1,X_2)=("+x+","+y+"),\\quad Y="+signed(z)+"X+3",[["先减各自的均值","Y-\\bar Y="+signed(z)+"(X-\\bar X)"],
      ["计算总体标准差","\\sigma_X="+num(Math.abs(x-y)/2)+",\\quad\\sigma_Y="+num(Math.abs(z*(x-y))/2)]],
    "平移不改变散布。乘数为负时标准差仍按乘数的绝对值变化。"]);
  series("hx2","geometric-mean-sequence","区分等比中项的代数候选与公比",[a,b],(x,y)=>[
    "a="+x+",\\quad c="+y,[["等比条件推出","b^2=ac="+x*y],["检查非零与符号",x*y>0?"b=\\pm\\sqrt{"+x*y+"}":"\\text{无非零实数解}"]],
    "两端非零且同号时，两种符号的中项分别产生一个公比。等比数列的各项和公比按通常约定均非零。"]);
  for(const [id,k] of [["basic-derivatives",0],["sum-derivative",1],["quotient-derivative",2],["chain-rule",3]]) {
    series("hx2",id,"标出求导所用的结构",xyz,(x,y,z)=>{
      const rows=[
        ["x^m","m x^{m-1}",x===0?0:x*z**(x-1),z!==0||x>=0],
        ["a x^2+b x","2a x+b",2*x*z+y,true],
        [f("x^2","x+b"),f("2x(x+b)-x^2","(x+b)^2"),z*(z+2*y)/(z+y)**2,z!==-y],
        ["(ax+b)^2","2(ax+b)\\cdot a",2*(x*z+y)*x,true]
      ];
      const [given,rule,result,valid]=rows[k];
      return [given,[["求导",rule],["在该点核对",valid?"f'("+z+")="+num(result):"\\text{该点不在定义域内}"]],
        "输入 a 或 m 为 "+x+"，b 为 "+y+"。应先写通式，再代入求导的点。"];
    });
  }
  series("hx3","binomial-general-term","数清展开式中谁选了 r 次",[positive("幂次 n",6,12),variable("取第二项的次数 r",2,0,12)],(n,r)=>{
    let choose=1;
    for(let j=0;j<r&&r<=n;j++)choose=choose*(n-j)/(j+1);
    return ["(a+b)^{"+n+"}",[["检查下标",r<=n?"0\\le "+r+"\\le "+n:"r>n"],
      ...(r<=n?[["写出第 r+1 项","T_{"+(r+1)+"}="+Math.round(choose)+"a^{"+(n-r)+"}b^{"+r+"}"]]:[])],
      r<=n?"从 n 个因子中选择 r 个取 b，其他取 a。":"下标超出展开式范围。"];
  });
  series("hx4","geometric-tail-bound","用公比控制剩余总量",[variable("公比 r",.5,0,1,.05),positive("已取项数 N",4,15)],(r,n)=>[
    "\\sum_{k="+n+"}^{\\infty}r^k",[["检查收敛",r<1?"0\\le r<1":"r=1"],...(r<1?[["计算剩余总和",f(power(r,n),num(1-r))+"\\approx "+num(r**n/(1-r))]]:[])],
    r<1?"若实际尾项的绝对值逐项不超过这个等比级数，其尾和绝对值也不超过这里的结果。":"各项等于一，尾和发散。"]);
  series("hx4","expectation-indicator-sum","拆出每次事件的指示变量",[variable("第一个事件的概率",.2,0,1,.05),variable("第二个事件的概率",.6,0,1,.05)],(x,y)=>[
    "N=\\mathbf1_A+\\mathbf1_B",[["指示变量的期望","E\\mathbf1_A="+num(x)+",\\quad E\\mathbf1_B="+num(y)],["相加","EN="+num(x+y)]],
    "期望线性性不要求两事件独立。"]);
})();
