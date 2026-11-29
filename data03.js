window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:11, title:"节点电压法（上）", sub:"以节点电压为未知量",
    questions:[
      {type:"choice", q:"节点电压法以什么作为未知量？", options:["各支路电流","各节点对参考节点的电压","各回路电流","各电阻值"], answer:1,
       explanation:"节点电压法以各节点相对参考节点（地）的电压为未知量。"},
      {type:"choice", q:"节点电压法列方程所依据的基本定律是？", options:["KCL","KVL","欧姆定律","分压公式"], answer:0,
       explanation:"节点电压法是对每个独立节点列 KCL（电流守恒）方程。"},
      {type:"choice", q:"参考节点（地）的电压规定为？", options:["1V","0V","无穷大","任意正数"], answer:1,
       explanation:"参考节点（接地端）的电压规定为 0V，其他节点的电压都是相对它而言。"},
      {type:"calc", q:"某节点通过 10Ω 电阻接到参考地，另有一个 2A 电流源向该节点流入电流。求该节点电压。", answerText:"20 V",
       explanation:"对节点列 KCL：流入 = 流出。\n2 = V/10，解得 V = 20 V。"},
      {type:"calc", q:"某节点电压为 10V，通过 5Ω 电阻接地，从该节点流出的电流是多少？", answerText:"2 A",
       explanation:"I = V/R = 10/5 = 2 A。"},
      {type:"choice", q:"与支路电流法相比，节点电压法的主要优点是？", options:["未知量（方程）更少","不用 KCL","不用欧姆定律","只能用于直流"], answer:0,
       explanation:"节点电压法的未知量是节点电压，通常比支路电流少，方程更少、更易解。"},
      {type:"calc", q:"节点 A 电压 12V，节点 B 电压 6V，A、B 之间接 3Ω 电阻，流过该电阻的电流是多少、方向如何？", answerText:"2 A，从 A 流向 B",
       explanation:"I = (V_A − V_B)/R = (12 − 6)/3 = 2 A，电流从高电位 A 流向低电位 B。"},
      {type:"choice", q:"含电压源的电路用节点电压法时，常把电压源一端选为参考点，这样做的好处是？", options:["该节点电压直接等于电压源电压","电路变简单","不需要方程","电阻变零"], answer:0,
       explanation:"把电压源一端接地，则另一端节点的电压直接已知（等于电压源电压），可少列一个方程。"}
    ]
  },
  {
    id:12, title:"节点电压法（下）", sub:"列方程求解",
    questions:[
      {type:"calc", q:"电路：12V 电压源，正端接节点 A，负端接地；节点 A 通过 R1=4Ω 接地，又通过 R2=2Ω 接地。用节点电压法求节点 A 的电压。", answerText:"4 V",
       explanation:"对 A 列 KCL（流入=流出）：\n(12 − V_A)/4 = V_A/2\n两边乘 4：12 − V_A = 2V_A → 3V_A = 12 → V_A = 4 V。"},
      {type:"calc", q:"（接上题，V_A=4V）求流过 R2=2Ω 的电流。", answerText:"2 A",
       explanation:"I = V_A/R2 = 4/2 = 2 A。"},
      {type:"calc", q:"（接上题，V_A=4V）求流过 R1=4Ω 的电流。", answerText:"2 A",
       explanation:"I = (12 − V_A)/R1 = (12 − 4)/4 = 2 A。"},
      {type:"choice", q:"节点电压法中，与节点相连的电阻支路的电流，用节点电压如何表示？", options:["(本节点电压 − 另一端电压) / R","电压 × R","电压 / R + 常数","无法表示"], answer:0,
       explanation:"某电阻支路电流 = 两端电压差 ÷ 电阻，即 (V₁ − V₂)/R。"},
      {type:"calc", q:"节点 A 通过 6Ω 接到 18V 源（源另一端接地），又通过 3Ω 接地。求节点 A 电压。", answerText:"6 V",
       explanation:"(18 − V_A)/6 = V_A/3\n18 − V_A = 2V_A → V_A = 6 V。"},
      {type:"choice", q:"节点电压法中，“自电导”是指？", options:["与该节点相连的所有支路电导之和","两节点之间的电导","电源内阻","负载电阻"], answer:0,
       explanation:"自电导 = 连到该节点的所有支路电导（1/R）之和，出现在该节点电压项的系数里。"},
      {type:"calc", q:"节点 A 通过 4Ω、4Ω、2Ω 三个电阻接地，另有一个 3A 电流源流入节点 A。求节点 A 电压。", answerText:"3 V",
       explanation:"先求总电导：1/4 + 1/4 + 1/2 = 1 S。\nKCL：3 = V_A × 1，得 V_A = 3 V。"},
      {type:"choice", q:"用节点电压法解含 N 个节点（含参考节点）的电路，需要列多少个方程？", options:["N − 1","N","N + 1","支路数"], answer:0,
       explanation:"参考节点不列方程，其余 N−1 个节点各列一个 KCL 方程。"}
    ]
  },
  {
    id:13, title:"网孔电流法", sub:"以网孔电流为未知量",
    questions:[
      {type:"choice", q:"网孔电流法以什么作为未知量？", options:["网孔（回路）电流","节点电压","支路电流","电荷量"], answer:0,
       explanation:"网孔电流法以每个网孔中假想的“网孔电流”为未知量。"},
      {type:"choice", q:"网孔电流法列方程所依据的定律是？", options:["KCL","KVL","欧姆定律","分压公式"], answer:1,
       explanation:"网孔电流法是对每个网孔列 KVL（电压守恒）方程。"},
      {type:"choice", q:"网孔电流法的未知量个数等于？", options:["独立网孔数","节点数","支路数","元件数"], answer:0,
       explanation:"一个网孔一个方程，未知量个数 = 独立网孔数。"},
      {type:"calc", q:"单网孔电路：12V 电源与 4Ω、8Ω 电阻串联成回路，网孔电流是多少？", answerText:"1 A",
       explanation:"I = V/(R₁+R₂) = 12/(4+8) = 1 A。"},
      {type:"choice", q:"两个相邻网孔公共电阻上的实际电流等于？", options:["两网孔电流的代数（带方向的）和","两网孔电流的乘积","其中较大的一个","零"], answer:0,
       explanation:"公共支路的电流 = 相邻两网孔电流的代数和（方向相同相加、相反相减）。"},
      {type:"calc", q:"单网孔回路：10V 源与 2Ω、3Ω 电阻串联，网孔电流是多少？", answerText:"2 A",
       explanation:"I = 10/(2+3) = 2 A。"},
      {type:"choice", q:"网孔电流法更适合求解？", options:["网孔较少的电路","节点很少的电路","只有并联的电路","任何电路都最难"], answer:0,
       explanation:"网孔少则方程少，所以网孔电流法适合网孔（回路）较少的电路。"},
      {type:"choice", q:"网孔电流法中，公共支路的电流等于相邻网孔电流的？", options:["代数和","乘积","平均值","较大者"], answer:0,
       explanation:"公共支路电流是相邻两个网孔电流的代数和。"}
    ]
  },
  {
    id:14, title:"叠加定理", sub:"多电源电路",
    questions:[
      {type:"choice", q:"叠加定理适用于？", options:["线性电路","非线性电路","任意电路","只有直流电路"], answer:0,
       explanation:"叠加定理只适用于线性电路（电阻、线性受控源等），不适用于非线性元件。"},
      {type:"choice", q:"用叠加定理时，暂时不作用的电压源应如何处理？", options:["短路","开路","保留不动","更换极性"], answer:0,
       explanation:"电压源置零就是让它电压为 0，即用导线短路代替。"},
      {type:"choice", q:"用叠加定理时，暂时不作用的电流源应如何处理？", options:["开路","短路","保留不动","更换方向"], answer:0,
       explanation:"电流源置零就是让它电流为 0，即断开（开路）。"},
      {type:"calc", q:"线性电路中，仅 6V 电压源作用时流过某电阻的电流为 2A，仅 3A 电流源作用时该电阻电流为 1A（方向相同）。两源同时作用时该电阻电流为？", answerText:"3 A",
       explanation:"叠加：总电流 = 2 + 1 = 3 A。"},
      {type:"calc", q:"线性电路中，某支路在两个电源分别作用下电流为 2A 和 1A（方向相反）。两源同时作用时该支路电流为？", answerText:"1 A",
       explanation:"方向相反则相减：2 − 1 = 1 A，方向取较大者（2A）的方向。"},
      {type:"choice", q:"能否把各电源单独作用时的功率直接相加得到总功率？", options:["不能，功率是二次量不能叠加","可以","只能对直流","只能对交流"], answer:0,
       explanation:"功率与电流（或电压）的平方有关，不是线性关系，所以不能直接叠加。只有电压、电流可以叠加。"},
      {type:"choice", q:"叠加定理中可叠加的“响应”是指？", options:["电压或电流","只能是电流","只能是功率","只能是电阻"], answer:0,
       explanation:"叠加定理适用于电压、电流这类线性响应；功率、能量不能叠加。"},
      {type:"calc", q:"线性电路，电压源单独作用使某支路电流为 4A，电流源单独作用为该支路电流 −1A（反向），总电流为？", answerText:"3 A",
       explanation:"4 + (−1) = 3 A。"}
    ]
  },
  {
    id:15, title:"戴维南定理", sub:"等效电压源",
    questions:[
      {type:"choice", q:"戴维南定理把二端网络等效为？", options:["电压源串联电阻","电流源并联电阻","一个电阻","一个电容"], answer:0,
       explanation:"戴维南定理：任一二端网络等效为电压源 Vth 与电阻 Rth 串联。"},
      {type:"choice", q:"戴维南等效电压 Vth 等于？", options:["端口开路电压","端口短路电流","负载电压","零"], answer:0,
       explanation:"Vth = 二端网络端口开路时的电压（开路电压）。"},
      {type:"choice", q:"戴维南等效电阻 Rth 等于？", options:["独立源置零后从端口看进去的电阻","负载电阻","电压除以电流","无穷大"], answer:0,
       explanation:"Rth = 把网络内独立源置零（电压源短路、电流源开路）后，从端口看进去的等效电阻。"},
      {type:"calc", q:"一个二端网络由 12V 电压源与 6Ω 电阻串联组成，求它的 Vth 和 Rth。", answerText:"Vth=12V，Rth=6Ω",
       explanation:"开路时没有电流，电阻无压降，所以 Vth = 12V。\n源置零后 12V 变短路，从端口看进去就是 6Ω，即 Rth = 6Ω。"},
      {type:"calc", q:"某网络 Vth=12V、Rth=6Ω，接 6Ω 负载，求负载电流。", answerText:"1 A",
       explanation:"I = Vth/(Rth + RL) = 12/(6+6) = 1 A。"},
      {type:"choice", q:"求 Rth 时要把电压源短路、电流源开路，这样做的目的是？", options:["求无源网络的等效电阻","求开路电压","求短路电流","求功率"], answer:0,
       explanation:"源置零后网络变成无源网络，才能求其纯电阻的等效值 Rth。"},
      {type:"calc", q:"10V 电压源串联 4Ω，再接 6Ω 负载。用戴维南定理求负载电压。", answerText:"6 V",
       explanation:"Vth = 10V，Rth = 4Ω。\n负载电压 = 10 × 6/(4+6) = 6 V。"},
      {type:"choice", q:"戴维南定理适用于？", options:["线性二端网络","非线性电路","只有电源的电路","只有电阻的电路"], answer:0,
       explanation:"戴维南定理（以及诺顿定理）适用于线性二端网络。"}
    ]
  }
);
