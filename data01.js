window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:1, title:"电路基本概念", sub:"单位、电荷与功率",
    questions:[
      {type:"choice", q:"关于电流的方向，下列说法正确的是？", options:["电流方向就是电子定向移动的方向","电流方向规定为正电荷定向移动的方向","电流总是从电源负极流向正极","电路中没有电压也会有电流"], answer:1,
       explanation:"习惯上规定：正电荷定向移动的方向为电流方向。\n电子带负电，实际移动方向与电流方向相反，所以 A 错。"},
      {type:"fill", q:"电流的单位是 ____。", answers:["安培","A"], answerText:"安培（A）",
       explanation:"电流的单位是安培（A）。伏特是电压单位，欧姆是电阻单位，瓦特是功率单位。"},
      {type:"fill", q:"电压的单位是 ____。", answers:["伏特","V"], answerText:"伏特（V）",
       explanation:"电压的单位是伏特（V）。"},
      {type:"fill", q:"2A 的电流持续流过 5 秒，通过的电荷量是 ____ C。", answers:["10","10C","10库仑"], answerText:"10 C",
       explanation:"用公式 Q = I·t = 2 × 5 = 10 C（库仑）。\n电荷量 = 电流 × 时间。"},
      {type:"solve", q:"某电阻两端电压 10V，流过电流 2A，求它消耗的功率。", answerText:"20 W",
       explanation:"解：P = V·I = 10 × 2 = 20 W。\n功率 = 电压 × 电流，这是最基本、用得最多的公式。"},
      {type:"solve", q:"一台 1500W 的电热水器工作 2 小时，消耗多少度电（千瓦时）？", answerText:"3 度",
       explanation:"解：先把瓦换成千瓦：1500W = 1.5 kW。\n电能 W = P·t = 1.5 × 2 = 3 kWh，也就是 3 度电。"},
      {type:"solve", q:"一个灯泡接 220V 电压，电流为 0.5A，求它的功率。", answerText:"110 W",
       explanation:"解：P = V·I = 220 × 0.5 = 110 W。"},
      {type:"solve", q:"1 度电（1 kWh）等于多少焦耳？请写出计算过程。", answerText:"3.6×10⁶ J",
       explanation:"解：1 kWh = 1000 W × 3600 s = 3.6×10⁶ J。\n1 度电 = 1 千瓦的电器工作 1 小时消耗的电能。"}
    ]
  },
  {
    id:2, title:"欧姆定律", sub:"电压、电流、电阻的关系",
    questions:[
      {type:"choice", q:"欧姆定律的表达式是？", options:["V = I·R","V = I/R","R = V·I","I = V·R"], answer:0,
       explanation:"欧姆定律：V = I·R（电压 = 电流 × 电阻）。\n变形：I = V/R，R = V/I。"},
      {type:"fill", q:"电阻 10Ω 两端加 5V 电压，流过它的电流是 ____ A。", answers:["0.5","0.5A"], answerText:"0.5 A",
       explanation:"由欧姆定律 I = V/R = 5 / 10 = 0.5 A。"},
      {type:"fill", q:"12V 电压下流过 3A 电流，该电阻的阻值是 ____ Ω。", answers:["4","4Ω"], answerText:"4 Ω",
       explanation:"R = V/I = 12 / 3 = 4 Ω。"},
      {type:"fill", q:"电阻的单位是 ____。", answers:["欧姆","Ω","欧"], answerText:"欧姆（Ω）",
       explanation:"电阻的单位是欧姆（Ω）。"},
      {type:"solve", q:"通过 20Ω 电阻的电流为 0.3A，求它两端的电压。", answerText:"6 V",
       explanation:"解：V = I·R = 0.3 × 20 = 6 V。"},
      {type:"solve", q:"6Ω 电阻接 12V 电源，求电流；若再串联一个 6Ω，电流变为多少？", answerText:"先 2 A，后 1 A",
       explanation:"解：\n① 只有 6Ω：I = 12/6 = 2 A。\n② 再串 6Ω 后总电阻 R = 6+6 = 12Ω，I = 12/12 = 1 A。\n说明串联后电流变小。"},
      {type:"solve", q:"4Ω 和 6Ω 电阻串联接 10V 电源，求总电阻和总电流。", answerText:"总电阻 10Ω，总电流 1A",
       explanation:"解：\n总电阻 R = 4 + 6 = 10 Ω。\n总电流 I = V/R = 10/10 = 1 A。"},
      {type:"solve", q:"100Ω 电阻两端电压 50V，求电流和功率。", answerText:"0.5 A，25 W",
       explanation:"解：\n电流 I = V/R = 50/100 = 0.5 A。\n功率 P = V·I = 50 × 0.5 = 25 W（也可用 P = V²/R = 2500/100 = 25 W）。"}
    ]
  },
  {
    id:3, title:"参考方向与功率", sub:"关联参考方向",
    questions:[
      {type:"choice", q:"关联参考方向下，P = V·I 为负值表示元件？", options:["吸收功率","发出功率","短路","开路"], answer:1,
       explanation:"P < 0 表示元件向外发出功率，例如电池向外供电时就是发出功率。"},
      {type:"fill", q:"关联参考方向下，P = V·I 为正值，表示元件 ____ 功率。", answers:["吸收","吸收功率"], answerText:"吸收",
       explanation:"关联参考方向下 P > 0，说明元件吸收（消耗）功率，例如电阻就是吸收功率。"},
      {type:"fill", q:"关联参考方向下，元件电压 10V、电流 2A，它吸收的功率是 ____ W。", answers:["20","20W"], answerText:"20 W",
       explanation:"P = V·I = 10 × 2 = 20 W，为正值，表示吸收 20W。"},
      {type:"fill", q:"功率的单位是 ____。", answers:["瓦特","W"], answerText:"瓦特（W）",
       explanation:"功率的单位是瓦特（W）。"},
      {type:"solve", q:"关联参考方向下，元件电压 5V、电流 3A，求它吸收的功率。", answerText:"15 W",
       explanation:"解：P = V·I = 5 × 3 = 15 W。"},
      {type:"solve", q:"关联参考方向下，元件电压为 −10V、电流为 2A，求它吸收的功率，并说明含义。", answerText:"−20 W，实际发出 20W",
       explanation:"解：P = V·I = (−10) × 2 = −20 W。\nP 为负，表示实际不是吸收而是发出 20W 功率。"},
      {type:"solve", q:"一个 100W 的灯泡每天亮 5 小时，一个月（30 天）共耗电多少度？", answerText:"15 度",
       explanation:"解：\n每天耗电 W₁ = 0.1 kW × 5 h = 0.5 kWh。\n一个月 0.5 × 30 = 15 度。"},
      {type:"solve", q:"一个电阻消耗功率 60W，电流为 2A，求它两端的电压。", answerText:"30 V",
       explanation:"解：由 P = V·I，得 V = P/I = 60/2 = 30 V。"}
    ]
  },
  {
    id:4, title:"基尔霍夫电流定律 KCL", sub:"节点电流",
    figs:{
      node:"<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><circle cx='150' cy='90' r='4.5' fill='#333'/><line x1='150' y1='90' x2='150' y2='20' stroke='#333' stroke-width='2'/><line x1='28' y1='90' x2='150' y2='90' stroke='#333' stroke-width='2'/><line x1='150' y1='90' x2='272' y2='90' stroke='#333' stroke-width='2'/><line x1='150' y1='90' x2='150' y2='160' stroke='#333' stroke-width='2'/><text x='162' y='50' font-size='14' fill='#333'>I₁</text><text x='64' y='80' font-size='14' fill='#333'>I₂</text><text x='232' y='80' font-size='14' fill='#333'>I₃</text><text x='162' y='144' font-size='14' fill='#333'>I₄</text></svg>"
    },
    questions:[
      {type:"choice", q:"基尔霍夫电流定律（KCL）的物理本质是？", options:["能量守恒","电荷守恒","动量守恒","质量守恒"], answer:1,
       explanation:"KCL 是电荷守恒定律的体现：电荷不能在节点处凭空产生或消失，所以流入等于流出。"},
      {type:"fill", q:"KCL：流入节点的电流之和 = ____ 节点的电流之和。", answers:["流出"], answerText:"流出",
       explanation:"KCL：在任一节点，流入的电流之和等于流出的电流之和。"},
      {type:"fill", q:"如左图节点，I₁=3A、I₂=4A 流入，I₃=2A 流出，则 I₄（流出）= ____ A。", fig:"node", answers:["5","5A"], answerText:"5 A",
       explanation:"由 KCL：流入 = 流出。\n3 + 4 = 2 + I₄，得 I₄ = 5 A。"},
      {type:"fill", q:"如左图节点，I₁=5A、I₂=2A 流入，I₄=4A 流出，则 I₃（流出）= ____ A。", fig:"node", answers:["3","3A"], answerText:"3 A",
       explanation:"由 KCL：5 + 2 = I₃ + 4，得 I₃ = 3 A。"},
      {type:"fill", q:"串联电路中，各处电流的关系是 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"串联电路只有一条路径，各处电流相等。"},
      {type:"solve", q:"如左图节点，I₁=6A 流入，I₃=2A、I₄=1A 流出，求 I₂ 的大小和方向。", fig:"node", answerText:"3 A，流出",
       explanation:"解：设 I₂ 流入为正。\n6 + I₂ = 2 + 1 = 3，得 I₂ = −3 A。\n负号表示方向与假设相反，即 I₂ 为 3A、方向流出。"},
      {type:"solve", q:"如左图节点，I₁=4A、I₂=3A 流入，I₃=2A 流出，求 I₄。", fig:"node", answerText:"5 A，流出",
       explanation:"解：4 + 3 = 2 + I₄，得 I₄ = 5 A（方向流出）。"},
      {type:"solve", q:"如左图节点，I₁=4A 流入，I₂=1A、I₃=2A 流出，这三个数据满足 KCL 吗？", fig:"node", answerText:"不满足",
       explanation:"解：流入 4A，流出 1 + 2 = 3A，两者不相等（4 ≠ 3），所以不满足 KCL。"},
      {type:"solve", q:"如左图节点，I₁=5A、I₂=2A 流入，求 I₃ + I₄ 的和。", fig:"node", answerText:"7 A",
       explanation:"解：由 KCL，流入 = 流出，即 I₃ + I₄ = I₁ + I₂ = 5 + 2 = 7 A。"}
    ]
  },
  {
    id:5, title:"基尔霍夫电压定律 KVL", sub:"回路电压",
    figs:{
      loop:"<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='50' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='50' x2='95' y2='50' stroke='#333' stroke-width='2'/><rect x='95' y='38' width='60' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='155' y1='50' x2='250' y2='50' stroke='#333' stroke-width='2'/><text x='125' y='32' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='250' y1='50' x2='250' y2='82' stroke='#333' stroke-width='2'/><rect x='238' y='82' width='24' height='44' fill='#fff' stroke='#333' stroke-width='2'/><line x1='250' y1='126' x2='250' y2='140' stroke='#333' stroke-width='2'/><text x='272' y='106' font-size='13' fill='#333'>R2</text><line x1='50' y1='140' x2='250' y2='140' stroke='#333' stroke-width='2'/><path d='M143 134 L152 140 L143 146 Z' fill='#333'/><text x='128' y='130' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>"
    },
    questions:[
      {type:"choice", q:"基尔霍夫电压定律（KVL）的物理本质是？", options:["电荷守恒","能量守恒（电势）","质量守恒","动量守恒"], answer:1,
       explanation:"KVL 是能量守恒的体现：单位电荷沿闭合回路绕一圈，电势升高与降低的总和为零。"},
      {type:"fill", q:"KVL：沿任一闭合回路，电压的代数和等于 ____。", answers:["0","零"], answerText:"0",
       explanation:"KVL：沿任一闭合回路绕行一周，各元件电压的代数和等于零。"},
      {type:"fill", q:"如左图回路，Us=12V，R1 分压 5V，则 R2 分压 ____ V。", fig:"loop", answers:["7","7V"], answerText:"7 V",
       explanation:"由 KVL：Us = U₁ + U₂，即 12 = 5 + U₂，得 U₂ = 7 V。"},
      {type:"fill", q:"串联电路的总电压等于各电阻电压之 ____。", answers:["和"], answerText:"和",
       explanation:"串联电路总电压等于各电阻电压之和，这正是 KVL 的应用。"},
      {type:"solve", q:"如左图回路，Us=9V，R1 分压 4V，求 R2 的分压。", fig:"loop", answerText:"5 V",
       explanation:"解：9 − 4 = 5 V。串联回路中，各电阻电压之和等于电源电压。"},
      {type:"solve", q:"如左图回路，Us=24V，R1=8Ω、R2=4Ω，求电流 I 和各电阻电压，并验证 KVL。", fig:"loop", answerText:"I=2A，16V、8V",
       explanation:"解：\n① 总电流 I = 24/(8+4) = 2 A。\n② U₁ = 2×8 = 16V，U₂ = 2×4 = 8V。\n③ 验证 KVL：16 + 8 = 24V，等于 Us，成立。"},
      {type:"solve", q:"如左图回路，Us=15V，R1 降压 9V，求 R2 的降压。", fig:"loop", answerText:"6 V",
       explanation:"解：15 − 9 = 6 V。升压总量 = 降压总量。"},
      {type:"solve", q:"如左图回路，Us=12V，R1=4Ω、R2=8Ω，求各电阻电压，验证 KVL。", fig:"loop", answerText:"4V 和 8V",
       explanation:"解：\n① 电流 I = 12/(4+8) = 1 A。\n② U₁ = 1×4 = 4V，U₂ = 1×8 = 8V。\n③ 4 + 8 = 12V，等于电源电压，KVL 成立。"}
    ]
  }
);
