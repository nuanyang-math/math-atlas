(() => {
  "use strict";
  const abs=n=>n<0n?-n:n;
  function gcd(a,b) {
    a=abs(a);b=abs(b);
    while(b)[a,b]=[b,a%b];
    return a;
  }
  function q(n,d=1n) {
    if(!d)throw new RangeError("分母须非零。");
    if(d<0n){n=-n;d=-d;}
    const g=gcd(n,d);
    return {n:n/g,d:d/g};
  }
  const z=q(0n),one=q(1n),two=q(2n);
  function parseRational(value,maxLength) {
    const text=String(value).trim();
    if(text.length>maxLength)throw new RangeError("数字过长。请使用较短的分数、十进制或科学记数法。");
    const fraction=text.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    if(fraction)return q(BigInt(fraction[1]),BigInt(fraction[2]));
    const decimal=text.match(/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/);
    if(!decimal||!(decimal[2]||decimal[3]))throw new TypeError("请输入整数、小数或分数。");
    const exponent=Number(decimal[4]||0)-(decimal[3]?.length||0);
    if(!Number.isSafeInteger(exponent)||Math.abs(exponent)>1000)throw new RangeError("科学记数法的指数超出演示范围。");
    const n=BigInt(decimal[1]+decimal[2]+(decimal[3]||""));
    return exponent<0?q(n,10n**BigInt(-exponent)):q(n*10n**BigInt(exponent));
  }
  const parse=value=>parseRational(value,160);
  const parseSaved=value=>parseRational(value,2400);
  const compare=(a,b)=>{
    const difference=a.n*b.d-b.n*a.d;
    return difference<0n?-1:difference>0n?1:0;
  };
  const add=(a,b)=>q(a.n*b.d+b.n*a.d,a.d*b.d);
  const sub=(a,b)=>q(a.n*b.d-b.n*a.d,a.d*b.d);
  const mul=(a,b)=>q(a.n*b.n,a.d*b.d);
  const div=(a,b)=>q(a.n*b.d,a.d*b.n);
  const square=a=>mul(a,a);
  const negative=a=>q(-a.n,a.d);
  const magnitude=a=>q(abs(a.n),a.d);
  function input(a) {
    if(a.d===1n) {
      const match=String(a.n).match(/^(-?[1-9]\d*?)(0{9,})$/);
      return match?match[1]+"e"+match[2].length:String(a.n);
    }
    const denominator=String(a.d);
    if(denominator.length>10&&/^10+$/.test(denominator))return a.n+"e-"+(denominator.length-1);
    return a.n+"/"+a.d;
  }
  function tex(a) {
    const large=a.d>1n&&String(a.d).length>9;
    const denominator=String(a.d);
    if(large&&/^10+$/.test(denominator))return a.n+"\\cdot10^{-"+(denominator.length-1)+"}";
    if(a.d===1n&&String(abs(a.n)).length>9&&/^10+$/.test(String(abs(a.n))))return (a.n<0n?"-":"")+"10^{"+(String(abs(a.n)).length-1)+"}";
    return a.d===1n?String(a.n):(a.n<0n?"-":"")+"\\frac{"+abs(a.n)+"}{"+a.d+"}";
  }
  function approximate(a) {
    const n=String(abs(a.n)),d=String(a.d);
    const leading=s=>Number(s.slice(0,15))/10**(Math.min(15,s.length)-1);
    return (a.n<0n?-1:1)*(leading(n)/leading(d))*10**(n.length-d.length);
  }
  const limits={
    square:{label:"平方函数",formula:"x^2",rule:"\\delta^2",center:"0"},
    removable:{label:"可去间断",formula:"\\begin{cases}x,&x\\ne0\\\\2,&x=0\\end{cases}",rule:"\\delta",center:"2"},
    jump:{label:"跳跃",formula:"\\begin{cases}-1,&x<0\\\\1,&x>0\\end{cases}"},
    oscillating:{label:"振荡",formula:"\\sin(1/x)"},
    unbounded:{label:"无界",formula:"1/|x|"},
    constant:{label:"去心常值",formula:"\\begin{cases}0,&x\\ne0\\\\2,&x=0\\end{cases}",center:"2"}
  };
  function limitValue(kind,x) {
    if(!x)return limits[kind].center===undefined?null:Number(limits[kind].center);
    return {square:()=>x*x,removable:()=>x,jump:()=>Math.sign(x),
      oscillating:()=>Math.sin(1/x),unbounded:()=>1/Math.abs(x),constant:()=>0}[kind]();
  }
  // Exact certificates for the fixed candidate L=0 at a=0.
  function limitCheck({kind,epsilon,delta,reversed=false,center=false,closed=false}) {
    if(!limits[kind]||compare(epsilon,z)<=0||compare(delta,z)<=0)throw new RangeError("误差与邻域半径必须为正。");
    const half=div(delta,two);
    function fail(x,y,reason,testEpsilon=epsilon) {
      return {ok:false,x,point:approximate(x),xTex:tex(x),y,epsilon:testEpsilon,reason};
    }
    const yes=reason=>({ok:true,reason});
    if(center&&(kind==="removable"||kind==="constant")&&(reversed||compare(epsilon,two)<=0)) {
      return fail(z,two,"把中心纳入后，函数在中心的值使输出误差达到二。",reversed?two:epsilon);
    }
    if(kind==="constant")return yes("去心邻域中每个函数值都为零，同一个半径适用于所有正误差。");
    if(kind==="square"||kind==="removable") {
      const f=kind==="square"?square:x=>x;
      if(reversed)return fail(half,f(half),"先固定半径，再把误差选成该内点的输出误差，严格不等式失败。",f(half));
      const bound=f(delta),order=compare(bound,epsilon);
      if(order<0||order===0&&!closed)return yes("邻域中每个点的输出误差都满足要求。开边界允许上界等于给定误差。");
      const x=order===0?delta:kind==="square"?div(add(delta,div(epsilon,delta)),two):div(add(delta,epsilon),two);
      return fail(x,f(x),order===0?"纳入的端点恰好落在误差带边界，严格小于失败。":"这个内点的输出误差已达到或超过误差要求。");
    }
    if(kind==="jump"||kind==="oscillating") {
      if(!reversed&&compare(epsilon,one)>0)return yes("所有定义域内的输出绝对值至多为一。给定误差严格大于一。");
      const testEpsilon=reversed?one:epsilon;
      if(kind==="jump")return fail(half,one,"正半轴整个邻域的函数值等于一。",testEpsilon);
      const k=(delta.d+delta.n-1n)/delta.n;
      const denominator=4n*k+1n;
      return {ok:false,point:2/(Number(denominator)*Math.PI),xTex:"\\frac{2}{("+denominator+")\\pi}",
        y:one,epsilon:testEpsilon,reason:"选择使正弦等于一的相位。该相位可向无穷增大，对应横坐标可以任意靠近零。"};
    }
    const testEpsilon=reversed?one:epsilon;
    const small=div(one,mul(two,testEpsilon));
    const x=compare(half,small)<0?half:small;
    return fail(x,div(one,x),"在任意正半径内都可取更小的正点，使倒数超过指定误差。",testEpsilon);
  }
  function eigen(matrix,vector) {
    const [a,b,c,d]=matrix,[x,y]=vector;
    const trace=add(a,d),det=sub(mul(a,d),mul(b,c));
    const discriminant=sub(square(trace),mul(q(4n),det));
    const image=[add(mul(a,x),mul(b,y)),add(mul(c,x),mul(d,y))];
    const cross=sub(mul(x,image[1]),mul(y,image[0]));
    const zeroVector=!x.n&&!y.n,scalar=!b.n&&!c.n&&compare(a,d)===0;
    const matches=!zeroVector&&!cross.n;
    const lambda=matches?(x.n?div(image[0],x):div(image[1],y)):null;
    return {trace,det,discriminant,image,cross,zeroVector,scalar,matches,lambda};
  }
  function integerRoot(n) {
    if(n<2n)return n;
    let previous=1n<<BigInt(Math.ceil(n.toString(2).length/2));
    for(let current=(previous+n/previous)/2n;current<previous;current=(previous+n/previous)/2n) {
      previous=current;
    }
    return previous;
  }
  function realEigenvalues({trace,discriminant}) {
    if(discriminant.n<0n)return [];
    if(!discriminant.n)return [{exact:div(trace,two)}];
    const numerator=integerRoot(discriminant.n),denominator=integerRoot(discriminant.d);
    if(numerator*numerator===discriminant.n&&denominator*denominator===discriminant.d) {
      const root=q(numerator,denominator);
      return [{exact:div(sub(trace,root),two)},{exact:div(add(trace,root),two)}];
    }
    return [-1,1].map(sign=>({sign,trace,discriminant}));
  }
  function relation(matrix) {
    const n=matrix.length;
    let reflexive=null,symmetric=null,transitive=null;
    for(let a=0;a<n;a++){
      if(!matrix[a][a]&&!reflexive)reflexive=[a];
      for(let b=0;b<n;b++){
        if(!matrix[a][b])continue;
        if(!matrix[b][a]&&!symmetric)symmetric=[a,b];
        for(let c=0;c<n;c++)if(matrix[b][c]&&!matrix[a][c]&&!transitive)transitive=[a,b,c];
      }
    }
    const failures={reflexive,symmetric,transitive};
    let classes=null;
    if(!Object.values(failures).some(Boolean)){
      const visited=new Set();
      classes=[];
      for(let a=0;a<n;a++)if(!visited.has(a)){
        const block=matrix[a].flatMap((yes,b)=>yes?[b]:[]);
        block.forEach(b=>visited.add(b));classes.push(block);
      }
    }
    return {failures,classes};
  }
  function equivalenceClosure(matrix) {
    const result=matrix.map((row,a)=>row.map((value,b)=>a===b||value||matrix[b][a]));
    for(let k=0;k<result.length;k++)for(let a=0;a<result.length;a++)for(let b=0;b<result.length;b++){
      result[a][b]||=result[a][k]&&result[k][b];
    }
    return result;
  }
  function smallRelationWitness(property) {
    for(let n=1;n<=3;n++)for(let mask=0;mask<2**(n*n);mask++){
      const matrix=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>Boolean(mask&(1<<(a*n+b)))));
      const {failures}=relation(matrix);
      if(failures[property]&&Object.entries(failures).every(([key,fail])=>key===property||!fail))return matrix;
    }
    return null;
  }
  const grid=(n,fn)=>Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>fn(a,b)));
  function group(table) {
    const n=table.length;
    const indices=Array.from({length:n},(_,i)=>i);
    let outside=null,assoc=null,commute=null;
    for(const a of indices)for(const b of indices){
      const mapped=table[a][b];
      if((!Number.isInteger(mapped)||mapped<0||mapped>=n)&&!outside)outside=[a,b];
      if(mapped!==table[b][a]&&!commute)commute=[a,b];
    }
    if(outside)return {outside,assoc:null,commute:null,identity:null,inverses:null,isGroup:false};
    for(const a of indices)for(const b of indices)for(const c of indices){
      const left=table[table[a][b]][c],right=table[a][table[b][c]];
      if(left!==right&&!assoc)assoc={triple:[a,b,c],left,right};
    }
    const identity=indices.find(e=>indices.every(a=>table[e][a]===a&&table[a][e]===a))??null;
    const inverses=identity===null?null:indices.map(a=>indices.find(b=>table[a][b]===identity&&table[b][a]===identity)??null);
    return {outside,assoc,commute,identity,inverses,isGroup:!assoc&&identity!==null&&inverses.every(v=>v!==null)};
  }
  const permutations=["012","021","102","120","201","210"];
  const groupTables={
    cyclic:()=>grid(4,(a,b)=>(a+b)%4),
    klein:()=>grid(4,(a,b)=>a^b),
    symmetry:()=>grid(6,(a,b)=>permutations.indexOf(Array.from(permutations[b],i=>permutations[a][i]).join(""))),
    semigroup:()=>grid(3,a=>a),
    monoid:()=>[[0,1],[1,1]],
    nonassociative:()=>[[0,1,2],[1,0,1],[2,2,0]]
  };
  const api={q,parse,parseSaved,z,one,two,compare,add,sub,mul,div,square,negative,magnitude,input,tex,approximate,
    limits,limitValue,limitCheck,eigen,realEigenvalues,grid,relation,equivalenceClosure,smallRelationWitness,group,groupTables,permutations};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  else window.AtlasLabMath=api;
})();
