window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:11, title:"节点电压法", sub:"以节点电位为未知量",
    figs:{
      node:"<svg viewBox='0 0 320 170' xmlns='http://www.w3.org/2000/svg'><line x1='80' y1='40' x2='260' y2='40' stroke='#333' stroke-width='2'/><text x='60' y='44' font-size='13' fill='#333'>A</text><line x1='110' y1='40' x2='110' y2='64' stroke='#333' stroke-width='2'/><circle cx='110' cy='76' r='12' fill='#fff' stroke='#333' stroke-width='2'/><text x='110' y='72' text-anchor='middle' font-size='11' fill='#333'>+</text><text x='110' y='81' text-anchor='middle' font-size='11' fill='#333'>−</text><line x1='110' y1='88' x2='110' y2='102' stroke='#333' stroke-width='2'/><rect x='99' y='102' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='126' x2='110' y2='140' stroke='#333' stroke-width='2'/><text x='88' y='80' text-anchor='middle' font-size='13' fill='#333'>Us1</text><text x='134' y='118' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='64' stroke='#333' stroke-width='2'/><rect x='219' y='64' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='88' x2='230' y2='102' stroke='#333' stroke-width='2'/><circle cx='230' cy='114' r='12' fill='#fff' stroke='#333' stroke-width='2'/><text x='230' y='110' text-anchor='middle' font-size='11' fill='#333'>+</text><text x='230' y='119' text-anchor='middle' font-size='11' fill='#333'>−</text><line x1='230' y1='126' x2='230' y2='140' stroke='#333' stroke-width='2'/><text x='253' y='78' text-anchor='middle' font-size='13' fill='#333'>R2</text><text x='256' y='118' text-anchor='middle' font-size='13' fill='#333'>Us2</text><line x1='80' y1='140' x2='260' y2='140' stroke='#333' stroke-width='2'/><line x1='170' y1='140' x2='170' y2='150' stroke='#333' stroke-width='2'/><line x1='160' y1='150' x2='180' y2='150' stroke='#333' stroke-width='2'/><line x1='164' y1='155' x2='176' y2='155' stroke='#333' stroke-width='2'/></svg>"
    },
    questions:[
      {type:"choice", q:"节点电压法求解时，未知量是各节点的？", options:["对参考节点的电位（电压）","支路电流","网孔电流","电阻"], answer:0,
       explanation:"节点电压法以各独立节点对参考节点的电位为未知量，先求节点电压，再求支路电流。"},
      {type:"fill", q:"节点电压法中，参考节点的电位通常取 ____ V。", answers:["0","零"], answerText:"0",
       explanation:"参考节点（常取接地端）的电位规定为 0，其他节点电压都是相对它而言。"},
      {type:"fill", q:"如图，Us1=8V、R1=4Ω，Us2=4V、R2=4Ω，节点 A 的电压 U = ____ V。", fig:"node", answers:["6","6V"], answerText:"6 V",
       explanation:"用弥尔曼（两节点）公式：\nU = (Us1/R1 + Us2/R2)/(1/R1 + 1/R2)\n  = (8/4 + 4/4)/(1/4 + 1/4) = (2+1)/0.5 = 6 V。"},
      {type:"fill", q:"如图，Us1=6V、R1=2Ω，Us2=3V、R2=1Ω，节点 A 的电压 U = ____ V。", fig:"node", answers:["4","4V"], answerText:"4 V",
       explanation:"U = (6/2 + 3/1)/(1/2 + 1) = (3+3)/1.5 = 4 V。"},
      {type:"solve", q:"如图，Us1=8V、R1=4Ω，Us2=4V、R2=4Ω，用节点电压法求节点 A 的电压。", fig:"node", answerText:"6 V",
       explanation:"解：设节点 A 电压为 U，对节点 A 列 KCL（流出电流之和为 0）：\n(U − Us1)/R1 + (U − Us2)/R2 = 0\n即 U·(1/4 + 1/4) = 8/4 + 4/4 = 3\nU = 3/0.5 = 6 V。"},
      {type:"solve", q:"如图，Us1=6V、R1=2Ω，Us2=3V、R2=1Ω，求节点 A 的电压 U。", fig:"node", answerText:"4 V",
       explanation:"解：\nU = (6/2 + 3/1)/(1/2 + 1) = 6/1.5 = 4 V。"},
      {type:"solve", q:"简述节点电压法解题的一般步骤。", answerText:"选参考节点→列节点电压方程→求解→求支路电流",
       explanation:"解：\n① 选一个节点作参考（电位 0）。\n② 对其余节点列 KCL 方程（用节点电压表示各支路电流）。\n③ 解方程得各节点电压。\n④ 再由节点电压求出各支路电流。"},
      {type:"solve", q:"如图，Us1=8V、R1=4Ω，Us2=4V、R2=4Ω，求流过 R1 的电流。", fig:"node", answerText:"0.5 A",
       explanation:"解：先求节点电压 U = 6 V（见前面）。\n流过 R1 的电流 I = (Us1 − U)/R1 = (8 − 6)/4 = 0.5 A。"}
    ]
  },
  {
    id:12, title:"网孔电流法", sub:"以网孔电流为未知量",
    figs:{
      mesh:"<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='140' x2='300' y2='140' stroke='#333' stroke-width='2'/><line x1='50' y1='30' x2='50' y2='70' stroke='#333' stroke-width='2'/><circle cx='50' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='80' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='94' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='22' y='89' text-anchor='middle' font-size='13' fill='#333'>Us1</text><line x1='50' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='124' y1='30' x2='175' y2='30' stroke='#333' stroke-width='2'/><text x='102' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='175' y1='30' x2='200' y2='30' stroke='#333' stroke-width='2'/><rect x='200' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='244' y1='30' x2='300' y2='30' stroke='#333' stroke-width='2'/><text x='222' y='12' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='175' y1='30' x2='175' y2='72' stroke='#333' stroke-width='2'/><rect x='164' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='175' y1='102' x2='175' y2='140' stroke='#333' stroke-width='2'/><text x='146' y='92' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='300' y1='30' x2='300' y2='70' stroke='#333' stroke-width='2'/><circle cx='300' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='100' x2='300' y2='140' stroke='#333' stroke-width='2'/><text x='300' y='80' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='300' y='94' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='328' y='89' text-anchor='middle' font-size='13' fill='#333'>Us2</text><text x='92' y='116' font-size='14' fill='#333'>I₁</text><text x='252' y='116' font-size='14' fill='#333'>I₂</text></svg>"
    },
    questions:[
      {type:"choice", q:"网孔电流法求解时，未知量是？", options:["各网孔的假想电流","节点电压","支路电压","电阻"], answer:0,
       explanation:"网孔电流法以各网孔的假想环流为未知量，先求网孔电流，再合成支路电流。"},
      {type:"fill", q:"网孔电流法列写方程的依据是 ____ 定律。", answers:["KVL","基尔霍夫电压"], answerText:"KVL",
       explanation:"对每个网孔沿网孔电流方向列 KVL 方程。"},
      {type:"fill", q:"若电路有 3 个网孔，需要列 ____ 个方程。", answers:["3","三个"], answerText:"3",
       explanation:"每个网孔列一个 KVL 方程，网孔数 = 方程数。"},
      {type:"fill", q:"网孔电流是一种 ____ 电流（填“实际”或“假想”）。", answers:["假想","虚构"], answerText:"假想",
       explanation:"网孔电流是为了列方程而假设的环流，实际支路电流由相邻网孔电流合成。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=Us2=3V，用网孔电流法求网孔电流 I₁ 和 I₂。", fig:"mesh", answerText:"I₁=1A，I₂=−1A",
       explanation:"解：设网孔电流顺时针。\n左网孔：3 = (1+1)I₁ − 1·I₂，即 3 = 2I₁ − I₂。\n右网孔：3 = I₁ − 2I₂（因 Us2 极性相反）。\n两式相减得 I₂ = −I₁，代入 3 = 2I₁ − (−I₁) = 3I₁，得 I₁ = 1A、I₂ = −1A。\n负号表示 I₂ 实际方向与假设相反。"},
      {type:"solve", q:"接上题，求流过中间电阻 R3 的电流。", answerText:"2 A",
       explanation:"解：R3 上电流 I = I₁ − I₂ = 1 − (−1) = 2 A，方向自上而下。"},
      {type:"solve", q:"简述网孔电流法解题的一般步骤。", answerText:"设网孔电流→列 KVL→求解→合成支路电流",
       explanation:"解：\n① 标出各网孔电流（一般取同一绕向）。\n② 对每个网孔列 KVL 方程。\n③ 解方程组得网孔电流。\n④ 由网孔电流合成各支路电流。"},
      {type:"solve", q:"如图，R1=R2=2Ω、R3=4Ω，Us1=Us2=10V，用网孔电流法求两网孔电流。", fig:"mesh", answerText:"I₁=1A，I₂=−1A",
       explanation:"解：\n左网孔：10 = (2+4)I₁ − 4I₂，即 10 = 6I₁ − 4I₂。\n右网孔：10 = 4I₁ − 6I₂。\n两式相减：0 = 2I₁ + 2I₂ → I₂ = −I₁。\n代入：10 = 6I₁ − 4(−I₁) = 10I₁ → I₁ = 1A，I₂ = −1A。"}
    ]
  },
  {
    id:13, title:"叠加定理", sub:"多电源分别作用",
    figs:{
      sup:"<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='140' x2='300' y2='140' stroke='#333' stroke-width='2'/><line x1='50' y1='30' x2='50' y2='70' stroke='#333' stroke-width='2'/><circle cx='50' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='80' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='94' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='22' y='89' text-anchor='middle' font-size='13' fill='#333'>Us1</text><line x1='50' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='124' y1='30' x2='175' y2='30' stroke='#333' stroke-width='2'/><text x='102' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='175' y1='30' x2='200' y2='30' stroke='#333' stroke-width='2'/><rect x='200' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='244' y1='30' x2='300' y2='30' stroke='#333' stroke-width='2'/><text x='222' y='12' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='175' y1='30' x2='175' y2='72' stroke='#333' stroke-width='2'/><rect x='164' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='175' y1='102' x2='175' y2='140' stroke='#333' stroke-width='2'/><text x='146' y='92' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='300' y1='30' x2='300' y2='70' stroke='#333' stroke-width='2'/><circle cx='300' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='100' x2='300' y2='140' stroke='#333' stroke-width='2'/><text x='300' y='80' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='300' y='94' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='328' y='89' text-anchor='middle' font-size='13' fill='#333'>Us2</text><text x='92' y='116' font-size='14' fill='#333'>I₁</text><text x='252' y='116' font-size='14' fill='#333'>I₂</text></svg>"
    },
    questions:[
      {type:"choice", q:"叠加定理只适用于？", options:["线性电路","非线性电路","任意电路","含二极管电路"], answer:0,
       explanation:"叠加定理只适用于线性电路（电阻、线性受控源、独立源构成的电路）。"},
      {type:"fill", q:"求某一独立电压源单独作用时，其他独立电压源应 ____（填“短路”或“开路”）。", answers:["短路","置零"], answerText:"短路",
       explanation:"电压源置零就是令其电压为 0，即用一根导线（短路）代替。"},
      {type:"fill", q:"求某一独立电流源单独作用时，其他独立电流源应 ____（填“短路”或“开路”）。", answers:["开路","断开"], answerText:"开路",
       explanation:"电流源置零就是令其电流为 0，即断开（开路）。"},
      {type:"fill", q:"叠加定理中，总响应等于各电源单独作用响应的 ____。", answers:["代数和","相加","叠加"], answerText:"代数和",
       explanation:"把各电源单独作用的结果求代数和（注意方向符号）。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=Us2=3V，用叠加定理求流过 R3 的电流。", fig:"sup", answerText:"2 A",
       explanation:"解：\n① Us1 单独作用（Us2 短路）：R2 被短接，R3 与 R2 并联后串 R1。\n   总电流 I = 3/(1 + 0.5) = 2A，分到 R3 上 I₃′ = 2×(1/2) = 1A。\n② Us2 单独作用（Us1 短路）：同理 I₃″ = 1A。\n③ 叠加：I₃ = 1 + 1 = 2 A。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=3V，求 Us1 单独作用时流过 R3 的电流。", fig:"sup", answerText:"1 A",
       explanation:"解：Us1 单独作用（Us2 短路，R2 被短接）：\n总电流 I = 3/(1 + 1∥1) = 3/1.5 = 2A，\n分到 R3：I₃′ = 2 × (R2/(R2+R3)) = 2 × (1/2) = 1 A。"},
      {type:"solve", q:"简述叠加定理解题的一般步骤。", answerText:"逐源单独作用→求分响应→代数和",
       explanation:"解：\n① 每次只保留一个独立源，其余电压源短路、电流源开路。\n② 分别求出各源单独作用时的响应（如某支路电流）。\n③ 将各分响应按参考方向求代数和。"},
      {type:"solve", q:"如图，R1=R2=2Ω、R3=4Ω，Us1=Us2=10V，用叠加定理求流过 R3 的电流。", fig:"sup", answerText:"2 A",
       explanation:"解：\nUs1 单独作用：R2∥R3 = 2∥4 = 4/3Ω，总电流 I = 10/(2 + 4/3) = 3A，\nI₃′ = 3 × (2/(2+4)) = 1A。\nUs2 单独作用：I₃″ = 1A。\n叠加：I₃ = 1 + 1 = 2 A。"}
    ]
  },
  {
    id:14, title:"戴维南定理", sub:"含源网络的等效",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"choice", q:"戴维南定理把一个含独立源的线性网络等效为？", options:["电压源与电阻串联","电流源与电阻并联","一个电阻","一个电流源"], answer:0,
       explanation:"戴维南定理：含独立源的线性二端网络，对外可等效为一个电压源 Vth 与电阻 Rth 串联。"},
      {type:"fill", q:"戴维南等效电压 Vth 等于端口处的 ____ 电压（填“开路”或“短路”）。", answers:["开路"], answerText:"开路",
       explanation:"Vth 就是外电路断开时，端口 a-b 之间的开路电压。"},
      {type:"fill", q:"求 Rth 时，网络内独立电压源应 ____。", answers:["短路","置零"], answerText:"短路",
       explanation:"求等效电阻时要把独立源置零：电压源短路、电流源开路，再看端口处的入端电阻。"},
      {type:"fill", q:"戴维南等效电阻 Rth 是独立源置零后，从端口看进去的 ____ 电阻。", answers:["入端","等效","输入"], answerText:"入端",
       explanation:"Rth 就是独立源置零后 a-b 端口的入端等效电阻。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求 a-b 端口的戴维南等效电路（Vth 和 Rth）。", fig:"thev", answerText:"Vth=6V，Rth=1Ω",
       explanation:"解：\n① 开路电压（分压）：Vth = Us × R2/(R1+R2) = 12 × 2/4 = 6 V。\n② 源短路后 Rth = R1∥R2 = 2∥2 = 1 Ω。\n故等效为 6V 电压源串 1Ω 电阻。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求开路电压 Vth。", fig:"thev", answerText:"6 V",
       explanation:"解：a-b 开路时，R2 上的分压即为 Vth：\nVth = 12 × 2/(2+2) = 6 V。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求戴维南等效电阻 Rth。", fig:"thev", answerText:"1 Ω",
       explanation:"解：把 Us 短路，R1 与 R2 并联：\nRth = 2∥2 = 1 Ω。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，求戴维南等效电路。", fig:"thev", answerText:"Vth=4V，Rth=2Ω",
       explanation:"解：\nVth = 8 × 4/(4+4) = 4 V。\nRth = 4∥4 = 2 Ω。"}
    ]
  },
  {
    id:15, title:"最大功率传输", sub:"负载匹配",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"choice", q:"最大功率传输定理：负载电阻 RL 等于什么时获得最大功率？", options:["戴维南等效内阻 Rth","零","无穷大","电源电压"], answer:0,
       explanation:"当负载电阻 RL 等于戴维南等效内阻 Rth 时，负载获得最大功率。"},
      {type:"fill", q:"最大功率 Pmax = Vth² / (4·____)。", answers:["Rth","R","内阻"], answerText:"Rth",
       explanation:"Pmax = Vth²/(4·Rth)，其中 Rth 为戴维南等效内阻。"},
      {type:"fill", q:"某网络 Vth=6V、Rth=1Ω，负载获最大功率时 RL = ____ Ω。", answers:["1","1Ω"], answerText:"1 Ω",
       explanation:"最大功率条件：RL = Rth = 1 Ω。"},
      {type:"fill", q:"某网络 Vth=6V、Rth=1Ω，负载能获得的最大功率是 ____ W。", answers:["9","9W"], answerText:"9 W",
       explanation:"Pmax = Vth²/(4Rth) = 36/(4×1) = 9 W。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，a-b 接负载 RL，求 RL 为何值时获得最大功率及该功率值。", fig:"thev", answerText:"RL=1Ω，Pmax=9W",
       explanation:"解：\n先求戴维南等效：Vth = 6V，Rth = 1Ω。\n最大功率条件 RL = Rth = 1Ω。\nPmax = Vth²/(4Rth) = 36/4 = 9 W。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，a-b 接负载 RL，求 RL 获最大功率时的值及 Pmax。", fig:"thev", answerText:"RL=2Ω，Pmax=2W",
       explanation:"解：\nVth = 8×4/8 = 4V，Rth = 4∥4 = 2Ω。\nRL = Rth = 2Ω。\nPmax = 16/(4×2) = 2 W。"},
      {type:"solve", q:"写出最大功率传输的条件，并说明 Pmax 的公式。", answerText:"RL=Rth，Pmax=Vth²/(4Rth)",
       explanation:"解：当 RL = Rth 时负载获得最大功率，\nPmax = Vth²/(4·Rth)。"},
      {type:"solve", q:"某网络 Vth=6V、Rth=1Ω，接 RL=1Ω 的负载，求流过负载的电流。", answerText:"3 A",
       explanation:"解：I = Vth/(Rth + RL) = 6/(1+1) = 3 A。"}
    ]
  }
);
