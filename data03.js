window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:11, title:"节点电压法（上）", sub:"以节点电压为未知量",
    questions:[
      {type:"choice", q:"节点电压法列方程所依据的基本定律是？", options:["KCL","KVL","欧姆定律","分压公式"], answer:0,
       explanation:"节点电压法是对每个独立节点列 KCL（电流守恒）方程。"},
      {type:"fill", q:"节点电压法以各节点对参考节点的 ____ 作为未知量。", answers:["电压"], answerText:"电压",
       explanation:"节点电压法以各节点相对参考节点（地）的电压为未知量。"},
      {type:"fill", q:"参考节点（地）的电压规定为 ____ V。", answers:["0","零"], answerText:"0 V",
       explanation:"参考节点（接地端）的电压规定为 0V，其他节点的电压都是相对它而言。"},
      {type:"fill", q:"某节点电压为 10V，通过 5Ω 电阻接地，从该节点流出的电流是 ____ A。", answers:["2","2A"], answerText:"2 A",
       explanation:"I = V/R = 10/5 = 2 A。"},
      {type:"solve", q:"某节点通过 10Ω 电阻接到参考地，另有一个 2A 电流源向该节点流入电流，求该节点电压。", answerText:"20 V",
       explanation:"解：对节点列 KCL：流入 = 流出。\n2 = V/10，解得 V = 20 V。"},
      {type:"solve", q:"节点 A 电压 12V，节点 B 电压 6V，A、B 之间接 3Ω 电阻，求流过该电阻的电流及方向。", answerText:"2 A，从 A 流向 B",
       explanation:"解：I = (V_A − V_B)/R = (12 − 6)/3 = 2 A，电流从高电位 A 流向低电位 B。"},
      {type:"solve", q:"节点 A 通过 4Ω、4Ω、2Ω 三个电阻接地，另有一个 3A 电流源流入节点 A，求节点 A 电压。", answerText:"3 V",
       explanation:"解：\n先求总电导：1/4 + 1/4 + 1/2 = 1 S。\nKCL：3 = V_A × 1，得 V_A = 3 V。"},
      {type:"solve", q:"用节点电压法解含 N 个节点（含参考节点）的电路，需要列多少个方程？", answerText:"N − 1 个",
       explanation:"解：参考节点不列方程，其余 N−1 个节点各列一个 KCL 方程，所以共 N−1 个。"}
    ]
  },
  {
    id:12, title:"节点电压法（下）", sub:"列方程求解",
    questions:[
      {type:"choice", q:"含电压源的电路用节点电压法时，常把电压源一端选为参考点，好处是？", options:["该节点电压直接等于电压源电压","电路变简单","不需要方程","电阻变零"], answer:0,
       explanation:"把电压源一端接地，则另一端节点的电压直接已知（等于电压源电压），可少列一个方程。"},
      {type:"fill", q:"节点电压法中，“自电导”是连到该节点的所有支路 ____ 之和。", answers:["电导"], answerText:"电导",
       explanation:"自电导 = 连到该节点的所有支路电导（1/R）之和。"},
      {type:"fill", q:"节点电压法中，某支路电流 =（本节点电压 − 另一端电压）÷ ____。", answers:["电阻","R"], answerText:"电阻（R）",
       explanation:"某电阻支路电流 = 两端电压差 ÷ 电阻，即 (V₁ − V₂)/R。"},
      {type:"fill", q:"12V 源正端接节点 A、负端接地，A 通过 R1=4Ω 接地、又通过 R2=2Ω 接地，节点 A 电压 VA = ____ V。", answers:["4","4V"], answerText:"4 V",
       explanation:"对 A 列 KCL：(12 − V_A)/4 = V_A/2，解得 V_A = 4 V。"},
      {type:"solve", q:"（接上题，VA=4V）求流过 R2=2Ω 的电流。", answerText:"2 A",
       explanation:"解：I = V_A/R2 = 4/2 = 2 A。"},
      {type:"solve", q:"（接上题，VA=4V）求流过 R1=4Ω 的电流。", answerText:"2 A",
       explanation:"解：I = (12 − V_A)/R1 = (12 − 4)/4 = 2 A。"},
      {type:"solve", q:"节点 A 通过 6Ω 接到 18V 源（源另一端接地），又通过 3Ω 接地，求节点 A 电压。", answerText:"6 V",
       explanation:"解：(18 − V_A)/6 = V_A/3\n两边乘 6：18 − V_A = 2V_A → V_A = 6 V。"},
      {type:"solve", q:"节点 A 通过 6Ω 接 18V 源（另一端接地）、通过 3Ω 接地，求流过 3Ω 的电流。", answerText:"2 A",
       explanation:"解：先求 V_A = 6V（上一题），再 I = V_A/3 = 6/3 = 2 A。"}
    ]
  },
  {
    id:13, title:"网孔电流法", sub:"以网孔电流为未知量",
    questions:[
      {type:"choice", q:"网孔电流法列方程所依据的定律是？", options:["KCL","KVL","欧姆定律","分压公式"], answer:1,
       explanation:"网孔电流法是对每个网孔列 KVL（电压守恒）方程。"},
      {type:"fill", q:"网孔电流法以 ____ 作为未知量。", answers:["网孔电流","回路电流"], answerText:"网孔电流",
       explanation:"网孔电流法以每个网孔中假想的“网孔电流”为未知量。"},
      {type:"fill", q:"网孔电流法的未知量个数等于 ____ 数。", answers:["独立网孔","网孔"], answerText:"独立网孔数",
       explanation:"一个网孔一个方程，未知量个数 = 独立网孔数。"},
      {type:"fill", q:"单网孔电路：12V 电源与 4Ω、8Ω 电阻串联，网孔电流是 ____ A。", answers:["1","1A"], answerText:"1 A",
       explanation:"I = V/(R₁+R₂) = 12/(4+8) = 1 A。"},
      {type:"solve", q:"单网孔回路：10V 源与 2Ω、3Ω 电阻串联，求网孔电流。", answerText:"2 A",
       explanation:"解：I = 10/(2+3) = 2 A。"},
      {type:"solve", q:"两个相邻网孔的电流分别为 3A 和 1A，方向相反地通过公共电阻，求公共电阻上的实际电流。", answerText:"2 A",
       explanation:"解：公共支路电流 = 两网孔电流的代数和，方向相反则相减：3 − 1 = 2 A，方向取较大者（3A）的方向。"},
      {type:"solve", q:"单网孔电路：24V 源与两个 6Ω 电阻串联，求网孔电流。", answerText:"2 A",
       explanation:"解：I = 24/(6+6) = 24/12 = 2 A。"},
      {type:"solve", q:"12V 电源与 R1=4Ω、R2=8Ω 串联成回路，用网孔电流法求电流和各电阻电压。", answerText:"1 A，4V、8V",
       explanation:"解：\n网孔电流 I = 12/(4+8) = 1 A。\nV1 = 1×4 = 4V，V2 = 1×8 = 8V。"}
    ]
  },
  {
    id:14, title:"叠加定理", sub:"多电源电路",
    questions:[
      {type:"choice", q:"叠加定理适用于？", options:["线性电路","非线性电路","任意电路","只有直流电路"], answer:0,
       explanation:"叠加定理只适用于线性电路，不适用于非线性元件。"},
      {type:"fill", q:"用叠加定理时，暂时不作用的电压源应 ____ 处理。", answers:["短路"], answerText:"短路",
       explanation:"电压源置零就是让它电压为 0，即用导线短路代替。"},
      {type:"fill", q:"用叠加定理时，暂时不作用的电流源应 ____ 处理。", answers:["开路","断开"], answerText:"开路",
       explanation:"电流源置零就是让它电流为 0，即断开（开路）。"},
      {type:"fill", q:"线性电路中，6V 源单独作用电流 2A，3A 源单独作用电流 1A（方向相同），总电流是 ____ A。", answers:["3","3A"], answerText:"3 A",
       explanation:"叠加：总电流 = 2 + 1 = 3 A。"},
      {type:"solve", q:"线性电路中，某支路在两个电源分别作用下电流为 2A 和 1A（方向相反），求两源同时作用时该支路的电流。", answerText:"1 A",
       explanation:"解：方向相反则相减：2 − 1 = 1 A，方向取较大者（2A）的方向。"},
      {type:"solve", q:"能否把各电源单独作用时的功率直接相加得到总功率？为什么？", answerText:"不能，功率是二次量",
       explanation:"解：不能。功率与电流（或电压）的平方有关，不是线性关系，所以不能叠加。只有电压、电流可以叠加。"},
      {type:"solve", q:"线性电路，电压源单独作用使某支路电流为 4A，电流源单独作用为该支路电流 −1A（反向），求总电流。", answerText:"3 A",
       explanation:"解：4 + (−1) = 3 A。"},
      {type:"solve", q:"线性电路中，8V 源单独作用时某支路电流 2A，另一 2V 源单独作用时该支路电流 −0.5A，求总电流。", answerText:"1.5 A",
       explanation:"解：2 + (−0.5) = 1.5 A。"}
    ]
  },
  {
    id:15, title:"戴维南定理", sub:"等效电压源",
    questions:[
      {type:"choice", q:"戴维南定理把二端网络等效为？", options:["电压源串联电阻","电流源并联电阻","一个电阻","一个电容"], answer:0,
       explanation:"戴维南定理：任一二端网络等效为电压源 Vth 与电阻 Rth 串联。"},
      {type:"fill", q:"戴维南等效电压 Vth 等于端口 ____ 电压。", answers:["开路"], answerText:"开路电压",
       explanation:"Vth = 二端网络端口开路时的电压（开路电压）。"},
      {type:"fill", q:"戴维南等效电阻 Rth 等于独立源置零后从端口看进去的 ____。", answers:["电阻","等效电阻"], answerText:"电阻",
       explanation:"Rth = 把网络内独立源置零后，从端口看进去的等效电阻。"},
      {type:"fill", q:"一个二端网络由 12V 电压源与 6Ω 电阻串联组成，它的 Vth = ____ V。", answers:["12","12V"], answerText:"12 V",
       explanation:"开路时没有电流，电阻无压降，所以 Vth = 12V。"},
      {type:"solve", q:"一个二端网络由 12V 电压源与 6Ω 电阻串联组成，求它的 Rth。", answerText:"6 Ω",
       explanation:"解：把 12V 源置零（短路）后，从端口看进去就只剩 6Ω，即 Rth = 6 Ω。"},
      {type:"solve", q:"某网络 Vth=12V、Rth=6Ω，接 6Ω 负载，求负载电流。", answerText:"1 A",
       explanation:"解：I = Vth/(Rth + RL) = 12/(6+6) = 1 A。"},
      {type:"solve", q:"10V 电压源串联 4Ω，再接 6Ω 负载，用戴维南定理求负载电压。", answerText:"6 V",
       explanation:"解：Vth = 10V，Rth = 4Ω。\n负载电压 = 10 × 6/(4+6) = 6 V。"},
      {type:"solve", q:"24V 电压源串联 4Ω，接 4Ω 负载，求负载电流和负载功率。", answerText:"3 A，36 W",
       explanation:"解：Vth=24V、Rth=4Ω。\n负载电流 I = 24/(4+4) = 3 A。\n负载功率 P = I²R = 9×4 = 36 W。"}
    ]
  }
);
