window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:1, title:"第1章·电路变量与功率", sub:"参考方向、能量",
    questions:[
      {type:"solve", q:"关联参考方向下，某元件电压 u=20V、电流 i=−4A，求它吸收的功率，并说明实际是吸收还是发出。", answerText:"−80 W，实际发出 80 W",
       explanation:"解：P = u·i = 20×(−4) = −80 W。\n关联参考方向下 P<0，说明实际不是吸收而是发出 80W 功率。"},
      {type:"solve", q:"某电阻两端电压 24V、流过电流 3A，求消耗功率；若电压不变而电流减半，功率变为多少？", answerText:"72 W；36 W",
       explanation:"解：P = u·i = 24×3 = 72 W。\n电流减半：P = 24×1.5 = 36 W（功率也减半）。"},
      {type:"fill", q:"电流 i=5A 持续流过 8 秒，通过的电荷量是 ____ C。", answers:["40","40C","40库仑"], answerText:"40 C",
       explanation:"q = i·t = 5 × 8 = 40 C。"},
      {type:"solve", q:"一台 2000W 的电热水器，每天使用 1.5 小时，一个月（30 天）共消耗多少度电？", answerText:"90 度",
       explanation:"解：每天 2kW × 1.5h = 3 kWh；一个月 3×30 = 90 度。"},
      {type:"solve", q:"非关联参考方向下，元件电压 u=10V、电流 i=−3A，求它吸收的功率并说明含义。", answerText:"30 W，实际吸收 30 W",
       explanation:"解：非关联参考方向下 P = −u·i = −10×(−3) = 30 W。\nP>0 表示元件实际吸收 30W 功率。"},
      {type:"solve", q:"一个额定 220V/100W 的白炽灯，求额定电流和它的电阻。", answerText:"≈0.45 A，484 Ω",
       explanation:"解：I = P/U = 100/220 ≈ 0.45 A。\nR = U²/P = 220²/100 = 484 Ω。"},
      {type:"fill", q:"1 焦耳 = 1 ____ · 秒（填单位）。", answers:["瓦","瓦特","W"], answerText:"瓦·秒",
       explanation:"能量 = 功率 × 时间，1 J = 1 W·s。"},
      {type:"solve", q:"某元件两端电压恒为 10V，流过电流 i(t)=2e^(−t) A，求 t=0 和 t→∞ 时它吸收的功率。", answerText:"20 W 和 0 W",
       explanation:"解：P = u·i = 10×2e^(−t) = 20e^(−t)。\nt=0：P = 20 W；t→∞：e^(−∞)=0，故 P→0 W。"}
    ]
  },
  {
    id:2, title:"第1章·欧姆定律与电阻", sub:"V=IR",
    questions:[
      {type:"solve", q:"一个 33Ω 电阻接 12V 电源，求流过它的电流（保留 3 位有效数字）。", answerText:"0.364 A",
       explanation:"解：I = V/R = 12/33 ≈ 0.364 A。"},
      {type:"solve", q:"一段导体接 100V 时电流为 4A，求它的电阻；若电压降到 25V，电流为多少？", answerText:"25 Ω；1 A",
       explanation:"解：R = V/I = 100/4 = 25 Ω（电阻不变）。\n电压降到 25V：I = 25/25 = 1 A。"},
      {type:"fill", q:"某电阻通过 0.4A 电流时两端压降为 12V，其阻值是 ____ Ω。", answers:["30","30Ω"], answerText:"30 Ω",
       explanation:"R = V/I = 12/0.4 = 30 Ω。"},
      {type:"solve", q:"一根电阻丝长度不变，把截面积减为原来的一半，它的电阻变为原来的几倍？", answerText:"2 倍",
       explanation:"解：R = ρL/S，截面积 S 减半 → 电阻加倍，即变为原来的 2 倍。"},
      {type:"solve", q:"一个 12V 电池内阻 0.5Ω，外接 5.5Ω 负载，求回路电流和负载两端的电压。", answerText:"2 A；11 V",
       explanation:"解：总电阻 R = 0.5+5.5 = 6Ω，电流 I = 12/6 = 2 A。\n负载电压 U = 2×5.5 = 11 V（有 1V 压降落在内阻上）。"},
      {type:"fill", q:"额定 220V/40W 的灯泡，正常发光时电流约为 ____ A（保留 2 位小数）。", answers:["0.18","0.18A"], answerText:"0.18 A",
       explanation:"I = P/U = 40/220 ≈ 0.18 A。"},
      {type:"solve", q:"4Ω 与 12Ω 电阻串联接 16V 电源，求每个电阻两端的电压。", answerText:"4 V 和 12 V",
       explanation:"解：总电流 I = 16/(4+12) = 1 A。\nU₁ = 1×4 = 4 V，U₂ = 1×12 = 12 V。"},
      {type:"solve", q:"某元件伏安特性为 u=4i+2i²，当 i=1A 时，求电压 u、静态电阻和动态电阻。", answerText:"6 V；静态 6Ω；动态 8Ω",
       explanation:"解：u = 4×1 + 2×1² = 6 V。\n静态电阻 = u/i = 6/1 = 6 Ω。\n动态电阻 = du/di = 4+4i = 4+4 = 8 Ω（在 i=1A 处）。"}
    ]
  },
  {
    id:3, title:"第1章·基尔霍夫电流定律 KCL", sub:"节点电流",
    figs:{
      node:"<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><circle cx='150' cy='90' r='4.5' fill='#333'/><line x1='150' y1='90' x2='150' y2='20' stroke='#333' stroke-width='2'/><line x1='28' y1='90' x2='150' y2='90' stroke='#333' stroke-width='2'/><line x1='150' y1='90' x2='272' y2='90' stroke='#333' stroke-width='2'/><line x1='150' y1='90' x2='150' y2='160' stroke='#333' stroke-width='2'/><text x='162' y='50' font-size='14' fill='#333'>I₁</text><text x='64' y='80' font-size='14' fill='#333'>I₂</text><text x='232' y='80' font-size='14' fill='#333'>I₃</text><text x='162' y='144' font-size='14' fill='#333'>I₄</text></svg>"
    },
    questions:[
      {type:"solve", q:"如图节点，I₁=5A、I₂=3A 流入，I₃=2A 流出，求 I₄（流出）的大小。", fig:"node", answerText:"6 A",
       explanation:"解：由 KCL 流入 = 流出：\n5 + 3 = 2 + I₄，得 I₄ = 6 A。"},
      {type:"solve", q:"如图节点，已知 I₁=8A 流入、I₂=2A 流出、I₃=1A 流出，求 I₄ 的大小和方向。", fig:"node", answerText:"5 A，流出",
       explanation:"解：设 I₄ 流入为正。\n8 = 2 + 1 + I₄ 出 → I₄(出) = 8 − 3 = 5 A，方向流出。"},
      {type:"fill", q:"如图节点，I₁=7A、I₂=4A 流入，I₃=3A 流出，则 I₄（流出）= ____ A。", fig:"node", answers:["8","8A"], answerText:"8 A",
       explanation:"流入 = 流出：7 + 4 = 3 + I₄，得 I₄ = 8 A。"},
      {type:"solve", q:"写出任一节点 KCL 的一般表达式，并说明它的物理依据。", answerText:"Σi=0（或 Σi入=Σi出）；电荷守恒",
       explanation:"解：对任一节点，Σi = 0（流入取正、流出取负），等价于流入之和等于流出之和。\n其物理依据是电荷守恒：电荷不能在节点处凭空产生或消失。"},
      {type:"fill", q:"串联电路中，流过各元件的电流 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"串联只有一条路径，各处电流相等。"},
      {type:"solve", q:"某节点三支路电流数据为：I₁=4A 流入、I₂=1A 流出、I₃=2A 流出，问这组数据是否满足 KCL？", answerText:"不满足",
       explanation:"解：流入 4A，流出 1+2 = 3A，两者不等（4 ≠ 3），所以不满足 KCL。"},
      {type:"solve", q:"说明 KCL 对“广义节点”（闭合面）是否也成立。", answerText:"成立",
       explanation:"解：成立。KCL 对任意闭合面也成立——流入该闭合面的电流之和等于流出的电流之和。"},
      {type:"solve", q:"如图节点，I₁=6A 流入，I₃=3A 流出，求 I₂ + I₄ 的总和及方向。", fig:"node", answerText:"3 A，流出",
       explanation:"解：由 KCL，I₂ + I₄ = I₁ − I₃ = 6 − 3 = 3 A，方向为流出（负值则反向）。"}
    ]
  },
  {
    id:4, title:"第1章·基尔霍夫电压定律 KVL", sub:"回路电压",
    figs:{
      loop:"<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='50' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='50' x2='95' y2='50' stroke='#333' stroke-width='2'/><rect x='95' y='38' width='60' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='155' y1='50' x2='250' y2='50' stroke='#333' stroke-width='2'/><text x='125' y='32' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='250' y1='50' x2='250' y2='82' stroke='#333' stroke-width='2'/><rect x='238' y='82' width='24' height='44' fill='#fff' stroke='#333' stroke-width='2'/><line x1='250' y1='126' x2='250' y2='140' stroke='#333' stroke-width='2'/><text x='272' y='106' font-size='13' fill='#333'>R2</text><line x1='50' y1='140' x2='250' y2='140' stroke='#333' stroke-width='2'/><path d='M143 134 L152 140 L143 146 Z' fill='#333'/><text x='128' y='130' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>"
    },
    questions:[
      {type:"solve", q:"如图单回路，Us=15V，R1 两端降压 9V，求 R2 两端的电压。", fig:"loop", answerText:"6 V",
       explanation:"解：由 KVL，Us = U₁ + U₂，即 15 = 9 + U₂，得 U₂ = 6 V。"},
      {type:"solve", q:"某闭合回路中有 4 个元件，电压（按绕行方向）依次为 U₁=5V、U₂=−3V、U₃=12V，求 U₄。", answerText:"−14 V",
       explanation:"解：KVL：U₁+U₂+U₃+U₄ = 0。\n5 + (−3) + 12 + U₄ = 0，得 U₄ = −14 V（负号表示实际方向与绕行方向相反）。"},
      {type:"fill", q:"沿任一闭合回路绕行一周，各元件电压的代数和等于 ____。", answers:["0","零"], answerText:"0",
       explanation:"KVL：沿闭合回路，电压降的代数和为零（升压 = 降压）。"},
      {type:"solve", q:"如图，Us=24V、R1=8Ω、R2=4Ω 串联，求电流 I 和各电阻电压，并验证 KVL。", fig:"loop", answerText:"I=2A；U1=16V、U2=8V",
       explanation:"解：\nI = 24/(8+4) = 2 A。\nU₁ = 2×8 = 16 V，U₂ = 2×4 = 8 V。\n验证：16 + 8 = 24 V，等于 Us，KVL 成立。"},
      {type:"solve", q:"一个回路含两个电压源（6V、12V，方向相反）和一个 6Ω 电阻，求回路电流的大小和方向。", answerText:"1 A，沿大电压源方向",
       explanation:"解：两电源反向，等效电压 12−6 = 6V，方向同 12V 源。\nI = 6/6 = 1 A，方向与 12V 电源一致。"},
      {type:"fill", q:"并联电路中，各支路两端的电压 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"并联各支路接在同一对节点之间，电压相同。"},
      {type:"solve", q:"用 KVL 求：回路中电源 Us 未知，已知 R1 降压 4V、R2 降压 5V，求 Us。", answerText:"9 V",
       explanation:"解：Us = U₁ + U₂ = 4 + 5 = 9 V（电源电压等于各电阻压降之和）。"},
      {type:"solve", q:"说明 KVL 的物理本质。", answerText:"能量守恒（电势）",
       explanation:"解：KVL 是能量守恒的体现——单位正电荷沿闭合回路绕一圈，电势能变化之和为零，即电势升高等于电势降低。"}
    ]
  }
);
