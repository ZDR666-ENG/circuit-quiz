window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:1, title:"电路基本概念", sub:"单位、电荷与功率",
    questions:[
      {type:"choice", q:"电流的单位是？", options:["伏特","安培","欧姆","瓦特"], answer:1,
       explanation:"电流的单位是安培（A）。\n伏特（V）是电压的单位，欧姆（Ω）是电阻的单位，瓦特（W）是功率的单位。"},
      {type:"choice", q:"电压的单位是？", options:["安培","欧姆","伏特","库仑"], answer:2,
       explanation:"电压的单位是伏特（V）。安培是电流单位，欧姆是电阻单位，库仑是电荷量单位。"},
      {type:"choice", q:"电阻的单位是？", options:["安培","伏特","欧姆","瓦特"], answer:2,
       explanation:"电阻的单位是欧姆（Ω）。这是最基础的一个单位，一定要记住。"},
      {type:"calc", q:"2A 的电流持续流过 5 秒，通过的电荷量是多少？", answerText:"10 C",
       explanation:"用公式 Q = I·t = 2 × 5 = 10 C（库仑）。\n电荷量 = 电流 × 时间。"},
      {type:"calc", q:"某电阻两端电压 10V，流过电流 2A，它消耗的功率是多少？", answerText:"20 W",
       explanation:"功率 P = V·I = 10 × 2 = 20 W。\n功率 = 电压 × 电流，这是最基本、用得最多的公式。"},
      {type:"choice", q:"功率的单位“瓦特”用符号表示是？", options:["W","V","A","Ω"], answer:0,
       explanation:"瓦特的符号是 W。V 是伏特，A 是安培，Ω 是欧姆。"},
      {type:"calc", q:"一台 1500W 的电热水器工作 2 小时，消耗多少度电（千瓦时）？", answerText:"3 度",
       explanation:"先把瓦换成千瓦：1500W = 1.5 kW。\n电能 W = P·t = 1.5 × 2 = 3 kWh，也就是 3 度电。"},
      {type:"choice", q:"关于电流方向，下列说法正确的是？", options:["电流方向就是电子定向移动的方向","电流方向规定为正电荷定向移动的方向","电流总是从电源负极流向正极","电路中没有电压也会有电流"], answer:1,
       explanation:"习惯上规定：正电荷定向移动的方向为电流方向。\n电子带负电，实际移动方向与电流方向相反，所以 A 错。"}
    ]
  },
  {
    id:2, title:"欧姆定律", sub:"电压、电流、电阻的关系",
    questions:[
      {type:"choice", q:"欧姆定律的表达式是？", options:["V = I·R","V = I/R","R = V·I","I = V·R"], answer:0,
       explanation:"欧姆定律：V = I·R（电压 = 电流 × 电阻）。\n变形：I = V/R，R = V/I。"},
      {type:"calc", q:"电阻 10Ω 两端加 5V 电压，流过它的电流是多少？", answerText:"0.5 A",
       explanation:"由欧姆定律 I = V/R = 5 / 10 = 0.5 A。"},
      {type:"calc", q:"通过 20Ω 电阻的电流为 0.3A，它两端的电压是多少？", answerText:"6 V",
       explanation:"V = I·R = 0.3 × 20 = 6 V。"},
      {type:"calc", q:"12V 电压下流过 3A 电流，该电阻的阻值是多少？", answerText:"4 Ω",
       explanation:"R = V/I = 12 / 3 = 4 Ω。"},
      {type:"choice", q:"导体的电阻大小与下列哪个因素无关？", options:["材料","长度","横截面积","两端电压"], answer:3,
       explanation:"电阻由材料、长度、横截面积决定（R = ρ·L/S），与加在它两端的电压和流过的电流无关。"},
      {type:"choice", q:"电阻串联后，总电阻会怎样变化？", options:["减小","增大","不变","无法判断"], answer:1,
       explanation:"电阻串联相当于导体的长度变长，总电阻增大：R = R₁ + R₂ + …。"},
      {type:"calc", q:"两个电阻 4Ω 和 6Ω 串联，总电阻是多少？", answerText:"10 Ω",
       explanation:"串联直接相加：R = 4 + 6 = 10 Ω。"},
      {type:"choice", q:"某些材料在温度降到很低时电阻突然变为零，这种现象叫？", options:["超导现象","短路现象","击穿现象","极化现象"], answer:0,
       explanation:"超导现象：温度降低到临界温度以下，电阻突然变为零。"}
    ]
  },
  {
    id:3, title:"参考方向与功率", sub:"关联参考方向",
    questions:[
      {type:"choice", q:"关联参考方向是指：电流从元件的哪个端流入？", options:["“+”端","“−”端","任意一端","不流入"], answer:0,
       explanation:"关联参考方向：电流的参考方向从元件的“+”端流入、“−”端流出。这时 P = V·I 表示吸收的功率。"},
      {type:"choice", q:"关联参考方向下，P = V·I 为正值表示元件？", options:["吸收功率","发出功率","电阻为零","无法判断"], answer:0,
       explanation:"关联参考方向下 P > 0，说明元件吸收（消耗）功率，例如电阻就是吸收功率。"},
      {type:"choice", q:"关联参考方向下，P = V·I 为负值表示元件？", options:["吸收功率","发出功率","短路","开路"], answer:1,
       explanation:"P < 0 表示元件向外发出功率，例如电池向外供电时就是发出功率。"},
      {type:"calc", q:"关联参考方向下，元件电压 10V、电流 2A，它吸收的功率是多少？", answerText:"20 W",
       explanation:"P = V·I = 10 × 2 = 20 W，为正值，表示吸收 20W。"},
      {type:"calc", q:"关联参考方向下，元件电压 5V、电流 3A，它吸收的功率是多少？", answerText:"15 W",
       explanation:"P = V·I = 5 × 3 = 15 W。"},
      {type:"choice", q:"电池在向外供电时，它是在？", options:["发出功率","吸收功率","不涉及功率","无法判断"], answer:0,
       explanation:"电池向外供电是把化学能转化为电能，属于发出功率。"},
      {type:"calc", q:"一个灯泡接 220V 电压，电流为 0.5A，它的功率是多少？", answerText:"110 W",
       explanation:"P = V·I = 220 × 0.5 = 110 W。"},
      {type:"choice", q:"1 度电（1 kWh）等于多少焦耳？", options:["1 J","1000 J","3.6×10⁶ J","360 J"], answer:2,
       explanation:"1 kWh = 1000 W × 3600 s = 3.6×10⁶ J。这个换算要记住。"}
    ]
  },
  {
    id:4, title:"基尔霍夫电流定律 KCL", sub:"节点电流",
    questions:[
      {type:"choice", q:"基尔霍夫电流定律（KCL）的内容是？", options:["回路电压代数和为零","流入节点的电流之和 = 流出节点的电流之和","电阻电流与电压成正比","功率守恒"], answer:1,
       explanation:"KCL：在任一节点，流入的电流之和等于流出的电流之和。"},
      {type:"calc", q:"某节点，两条支路流入 2A 和 3A，一条支路流出 5A。KCL 成立吗？", answerText:"成立",
       explanation:"流入 = 2 + 3 = 5A，流出 = 5A，两者相等，KCL 成立。"},
      {type:"calc", q:"某节点流入 6A，流出 2A 和 1A，第三条支路的电流多大、方向如何？", answerText:"3 A，流出",
       explanation:"设第三支路电流为 I（流出）。\n6 = 2 + 1 + I，得 I = 3A，方向为流出。"},
      {type:"calc", q:"某节点：支路1流入 4A，支路2流出 1A，支路3流出 2A。这三个数据满足 KCL 吗？", answerText:"不满足",
       explanation:"流入 4A，流出 1+2=3A，两者不相等（4≠3），所以不满足 KCL。"},
      {type:"choice", q:"KCL 的物理本质是？", options:["能量守恒","电荷守恒","动量守恒","质量守恒"], answer:1,
       explanation:"KCL 是电荷守恒定律的体现：电荷不能在节点处凭空产生或消失，所以流入等于流出。"},
      {type:"choice", q:"KCL 适用于？", options:["仅线性电路","仅直流电路","集中参数电路的任意时刻","仅电阻电路"], answer:2,
       explanation:"KCL 对任何集中参数电路、任意时刻都成立，与元件性质和电流类型无关。"},
      {type:"calc", q:"某节点，I1 = 5A 流入，I2 = 2A 流入，要使 KCL 成立，第三条支路的电流为多少（方向如何）？", answerText:"7 A，流出",
       explanation:"流入合计 5 + 2 = 7A，所以第三条支路必须流出 7A，KCL 才成立。"},
      {type:"choice", q:"串联电路中，各处电流的关系是？", options:["相等","不同","越靠后越小","无法判断"], answer:0,
       explanation:"串联电路只有一条路径，各处电流相等。这也是 KCL 的直接推论。"}
    ]
  },
  {
    id:5, title:"基尔霍夫电压定律 KVL", sub:"回路电压",
    questions:[
      {type:"choice", q:"基尔霍夫电压定律（KVL）的内容是？", options:["节点电流和为零","沿闭合回路电压的代数和为零","电阻电压正比电流","功率守恒"], answer:1,
       explanation:"KVL：沿任一闭合回路绕行一周，各元件电压的代数和等于零。"},
      {type:"calc", q:"一个回路中，电源电压 12V，两个电阻分别分压 5V 和 7V。KVL 成立吗？", answerText:"成立",
       explanation:"12 = 5 + 7，电源提供的电压全部被两个电阻分掉，KVL 成立。"},
      {type:"calc", q:"回路中电源 9V，一个电阻分压 4V，另一个电阻分压应为多少？", answerText:"5 V",
       explanation:"9 − 4 = 5V。串联回路中，各电阻电压之和等于电源电压。"},
      {type:"choice", q:"KVL 的物理本质是？", options:["电荷守恒","能量守恒（电势）","质量守恒","动量守恒"], answer:1,
       explanation:"KVL 是能量守恒的体现：单位电荷沿闭合回路绕一圈，电势升高与降低的总和为零。"},
      {type:"calc", q:"串联电路中，电源 24V，三个电阻分压分别为 8V、10V 和第三个，第三个电阻分压多少？", answerText:"6 V",
       explanation:"24 − 8 − 10 = 6V。"},
      {type:"choice", q:"沿闭合回路绕行一周，各元件电压降的代数和为？", options:["总电阻","零","电源电压","无穷大"], answer:1,
       explanation:"KVL 规定：沿闭合回路电压代数和为零。"},
      {type:"calc", q:"回路中电压源升压 15V，电阻 R1 降压 6V，R2 降压 4V，R3 降压应为多少？", answerText:"5 V",
       explanation:"15 − 6 − 4 = 5V。升压总量 = 降压总量。"},
      {type:"choice", q:"关于 KVL，下列说法错误的是？", options:["与元件性质无关","在约定符号规则后与绕行方向无关","只适用于直流电路","是能量守恒的体现"], answer:2,
       explanation:"KVL 对直流、交流都成立，不只适用于直流，所以 C 错误。"}
    ]
  }
);
