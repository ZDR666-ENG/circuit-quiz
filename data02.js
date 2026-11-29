window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:5, title:"第2章·串并联等效电阻", sub:"求等效电阻 Rab",
    figs:{
      series:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='80' y2='40' stroke='#333' stroke-width='2'/><rect x='80' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='130' y1='40' x2='165' y2='40' stroke='#333' stroke-width='2'/><rect x='165' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='105' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><text x='190' y='22' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M128 94 L137 100 L128 106 Z' fill='#333'/><text x='112' y='90' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>",
      parallel:"<svg viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='35' x2='40' y2='55' stroke='#333' stroke-width='2'/><circle cx='40' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='40' y1='85' x2='40' y2='105' stroke='#333' stroke-width='2'/><text x='40' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='40' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='12' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='40' y1='35' x2='110' y2='35' stroke='#333' stroke-width='2'/><rect x='110' y='23' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='35' x2='250' y2='35' stroke='#333' stroke-width='2'/><text x='135' y='17' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='40' y1='105' x2='110' y2='105' stroke='#333' stroke-width='2'/><rect x='110' y='93' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='105' x2='250' y2='105' stroke='#333' stroke-width='2'/><text x='135' y='132' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='35' x2='250' y2='105' stroke='#333' stroke-width='2'/><circle cx='250' cy='35' r='3' fill='#333'/><circle cx='250' cy='105' r='3' fill='#333'/></svg>",
      mix:"<svg viewBox='0 0 320 160' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='30' x2='45' y2='65' stroke='#333' stroke-width='2'/><circle cx='45' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='45' y1='95' x2='45' y2='130' stroke='#333' stroke-width='2'/><text x='45' y='75' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='45' y='89' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='14' y='84' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='45' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='46' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='126' y1='30' x2='160' y2='30' stroke='#333' stroke-width='2'/><text x='103' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='160' y1='30' x2='215' y2='30' stroke='#333' stroke-width='2'/><line x1='160' y1='30' x2='160' y2='62' stroke='#333' stroke-width='2'/><rect x='148' y='62' width='24' height='40' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='102' x2='160' y2='130' stroke='#333' stroke-width='2'/><text x='126' y='84' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='215' y1='30' x2='215' y2='62' stroke='#333' stroke-width='2'/><rect x='203' y='62' width='24' height='40' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='102' x2='215' y2='130' stroke='#333' stroke-width='2'/><text x='247' y='84' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='160' y1='130' x2='215' y2='130' stroke='#333' stroke-width='2'/><line x1='160' y1='130' x2='45' y2='130' stroke='#333' stroke-width='2'/></svg>"
    },
    questions:[
      {type:"solve", q:"求等效电阻 Rab：3Ω 与 6Ω 串联后，再与 18Ω 并联。", answerText:"6 Ω",
       explanation:"解：先串 3+6 = 9 Ω；再并 9∥18 = 9×18/27 = 6 Ω。"},
      {type:"solve", q:"如图（R1 串 R2∥R3），R1=6Ω、R2=R3=12Ω，求总电阻。", fig:"mix", answerText:"12 Ω",
       explanation:"解：R2∥R3 = 12∥12 = 6 Ω；再串 R1：6 + 6 = 12 Ω。"},
      {type:"fill", q:"4Ω、6Ω、8Ω 三个电阻串联，总电阻是 ____ Ω。", answers:["18","18Ω"], answerText:"18 Ω",
       explanation:"串联直接相加：4+6+8 = 18 Ω。"},
      {type:"solve", q:"如图，R1=12Ω、R2=4Ω 并联，求总电阻。", fig:"parallel", answerText:"3 Ω",
       explanation:"解：R = 12×4/(12+4) = 48/16 = 3 Ω。"},
      {type:"fill", q:"三个 30Ω 电阻并联，总电阻是 ____ Ω。", answers:["10","10Ω"], answerText:"10 Ω",
       explanation:"三个相同电阻并联：R = 30/3 = 10 Ω。"},
      {type:"solve", q:"求梯形网络的等效电阻 Rab：5Ω 串联（10Ω∥10Ω）再串联 5Ω。", answerText:"15 Ω",
       explanation:"解：10∥10 = 5 Ω；总 = 5 + 5 + 5 = 15 Ω。"},
      {type:"solve", q:"8Ω 与 8Ω 串联得 16Ω，再与 16Ω 并联，求总电阻。", answerText:"8 Ω",
       explanation:"解：先串 8+8 = 16 Ω；再并 16∥16 = 8 Ω。"},
      {type:"solve", q:"如图，R1=4Ω、R2=R3=8Ω（R1 串 R2∥R3），求总电阻。", fig:"mix", answerText:"8 Ω",
       explanation:"解：R2∥R3 = 8∥8 = 4 Ω；总 = 4 + 4 = 8 Ω。"}
    ]
  },
  {
    id:6, title:"第2章·分压与分流", sub:"串联分压、并联分流",
    figs:{
      series:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='80' y2='40' stroke='#333' stroke-width='2'/><rect x='80' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='130' y1='40' x2='165' y2='40' stroke='#333' stroke-width='2'/><rect x='165' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='105' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><text x='190' y='22' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M128 94 L137 100 L128 106 Z' fill='#333'/><text x='112' y='90' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>",
      curdiv:"<svg viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='35' x2='40' y2='55' stroke='#333' stroke-width='2'/><circle cx='40' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='40' y1='85' x2='40' y2='105' stroke='#333' stroke-width='2'/><line x1='31' y1='70' x2='49' y2='70' stroke='#333' stroke-width='2'/><path d='M45 63 L52 70 L45 77 Z' fill='#333'/><text x='10' y='74' text-anchor='middle' font-size='13' fill='#333'>Is</text><line x1='40' y1='35' x2='110' y2='35' stroke='#333' stroke-width='2'/><rect x='110' y='23' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='35' x2='250' y2='35' stroke='#333' stroke-width='2'/><text x='135' y='17' text-anchor='middle' font-size='13' fill='#333'>R1</text><path d='M120 41 L128 35 L136 41 Z' fill='#333'/><text x='100' y='44' text-anchor='middle' font-size='13' fill='#333'>I₁</text><line x1='40' y1='105' x2='110' y2='105' stroke='#333' stroke-width='2'/><rect x='110' y='93' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='105' x2='250' y2='105' stroke='#333' stroke-width='2'/><text x='135' y='132' text-anchor='middle' font-size='13' fill='#333'>R2</text><path d='M120 111 L128 105 L136 111 Z' fill='#333'/><text x='100' y='120' text-anchor='middle' font-size='13' fill='#333'>I₂</text><line x1='250' y1='35' x2='250' y2='105' stroke='#333' stroke-width='2'/><circle cx='250' cy='35' r='3' fill='#333'/><circle cx='250' cy='105' r='3' fill='#333'/></svg>"
    },
    questions:[
      {type:"solve", q:"如图，R1=3Ω、R2=6Ω 串联接 Us=18V，求 R2 两端的电压。", fig:"series", answerText:"12 V",
       explanation:"解：分压 U₂ = Us×R2/(R1+R2) = 18×6/(3+6) = 12 V。"},
      {type:"solve", q:"如图，R1=100Ω、R2=300Ω 串联接 Us=20V，求 R1 两端的电压。", fig:"series", answerText:"5 V",
       explanation:"解：U₁ = 20×100/(100+300) = 5 V。"},
      {type:"fill", q:"如图，R1=2Ω、R2=8Ω 串联接 Us=30V，R2 两端的电压是 ____ V。", fig:"series", answers:["24","24V"], answerText:"24 V",
       explanation:"U₂ = 30×8/(2+8) = 24 V。"},
      {type:"solve", q:"推导两个电阻串联的分压公式：求 U₂ 的表达式。", answerText:"U₂ = Us·R2/(R1+R2)",
       explanation:"解：串联电流 I = Us/(R1+R2)，U₂ = I·R2 = Us·R2/(R1+R2)。"},
      {type:"solve", q:"如图，R1=3Ω、R2=6Ω 并联，总电流 Is=9A，求流过 R1 的电流 I₁。", fig:"curdiv", answerText:"6 A",
       explanation:"解：I₁ = Is×R2/(R1+R2) = 9×6/(3+6) = 6 A。注意分子是另一支路的电阻。"},
      {type:"solve", q:"如图，R1=4Ω、R2=6Ω 并联，总电流 Is=5A，求流过 R2 的电流 I₂。", fig:"curdiv", answerText:"2 A",
       explanation:"解：I₂ = 5×4/(4+6) = 2 A。"},
      {type:"fill", q:"如图，R1=6Ω、R2=12Ω 并联，总电流 Is=6A，流过 R1 的电流 I₁ = ____ A。", fig:"curdiv", answers:["4","4A"], answerText:"4 A",
       explanation:"I₁ = 6×12/(6+12) = 4 A。"},
      {type:"solve", q:"推导两个电阻并联的分流公式：求 I₁ 的表达式，并说明分子是哪个电阻。", answerText:"I₁ = I·R2/(R1+R2)；分子是另一支路 R2",
       explanation:"解：两支路电压相等，I₁R1 = I₂R2，且 I = I₁+I₂。\n消去 I₂ 得 I₁ = I·R2/(R1+R2)。\n注意：求 R1 支路电流时，分子是另一支路的电阻 R2。"}
    ]
  },
  {
    id:7, title:"第2章·电源等效变换", sub:"电压源串电阻 ↔ 电流源并电阻",
    figs:{
      trans:"<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><text x='12' y='34' font-size='13' fill='#333'>a</text><text x='12' y='124' font-size='13' fill='#333'>b</text><circle cx='30' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='30' cy='120' r='4' fill='#fff' stroke='#333' stroke-width='2'/><line x1='30' y1='40' x2='70' y2='40' stroke='#333' stroke-width='2'/><rect x='70' y='28' width='40' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='40' x2='135' y2='40' stroke='#333' stroke-width='2'/><line x1='135' y1='40' x2='135' y2='65' stroke='#333' stroke-width='2'/><circle cx='135' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='135' y1='95' x2='135' y2='120' stroke='#333' stroke-width='2'/><line x1='30' y1='120' x2='135' y2='120' stroke='#333' stroke-width='2'/><text x='135' y='75' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='135' y='89' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='90' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><text x='135' y='18' text-anchor='middle' font-size='13' fill='#333'>Us</text><text x='176' y='84' text-anchor='middle' font-size='18' fill='#333'>=</text><text x='192' y='34' font-size='13' fill='#333'>a</text><text x='192' y='124' font-size='13' fill='#333'>b</text><circle cx='210' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='210' cy='120' r='4' fill='#fff' stroke='#333' stroke-width='2'/><line x1='210' y1='40' x2='255' y2='40' stroke='#333' stroke-width='2'/><line x1='255' y1='40' x2='255' y2='65' stroke='#333' stroke-width='2'/><circle cx='255' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='255' y1='95' x2='255' y2='120' stroke='#333' stroke-width='2'/><line x1='255' y1='88' x2='255' y2='72' stroke='#333' stroke-width='2'/><path d='M251 76 L255 70 L259 76 Z' fill='#333'/><text x='255' y='18' text-anchor='middle' font-size='13' fill='#333'>Is</text><line x1='255' y1='40' x2='300' y2='40' stroke='#333' stroke-width='2'/><line x1='300' y1='40' x2='300' y2='68' stroke='#333' stroke-width='2'/><rect x='289' y='68' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='92' x2='300' y2='120' stroke='#333' stroke-width='2'/><line x1='210' y1='120' x2='300' y2='120' stroke='#333' stroke-width='2'/><text x='323' y='82' text-anchor='middle' font-size='13' fill='#333'>R</text></svg>"
    },
    questions:[
      {type:"solve", q:"如图，电压源 Us=12V 与 R=4Ω 串联，等效变换为电流源，求 Is 和电阻。", fig:"trans", answerText:"3A 电流源并 4Ω",
       explanation:"解：Is = Us/R = 12/4 = 3 A，电阻仍为 4Ω。故等效为 3A 电流源与 4Ω 电阻并联。"},
      {type:"solve", q:"电流源 6A 与 3Ω 电阻并联，等效为电压源，求 Us 和电阻。", answerText:"18V 串 3Ω",
       explanation:"解：Us = Is·R = 6×3 = 18 V，电阻仍为 3Ω。"},
      {type:"fill", q:"如图，Us=20V、R=5Ω，等效电流源 Is = ____ A。", fig:"trans", answers:["4","4A"], answerText:"4 A",
       explanation:"Is = Us/R = 20/5 = 4 A。"},
      {type:"solve", q:"电压源 12V 串 6Ω，与电流源 6A 并 6Ω（两者方向一致），对外端并联。用等效变换求总的等效电路。", answerText:"24V 串 3Ω",
       explanation:"解：\n① 12V 串 6Ω → 2A 并 6Ω。\n② 与 6A 并 6Ω 合并：电流源相加 2+6 = 8A，电阻 6∥6 = 3Ω。\n③ 变回电压源：8A×3Ω = 24V，串 3Ω。"},
      {type:"solve", q:"两个电压源 8V 串 4Ω 与 12V 串 4Ω（方向一致）并联对外供电，求对外端的戴维南等效。", answerText:"10V 串 2Ω",
       explanation:"解：\n8V 串 4Ω → 2A 并 4Ω；12V 串 4Ω → 3A 并 4Ω。\n并联：电阻 4∥4 = 2Ω，电流 2+3 = 5A。\n变回电压源：Us = 5×2 = 10V，串 2Ω。"},
      {type:"fill", q:"电压源 Us 与电阻 R 串联等效为电流源时，Is = ____（用 Us、R 表示）。", answers:["Us/R","Us÷R"], answerText:"Us/R",
       explanation:"Is = Us/R，这是等效变换的核心公式。"},
      {type:"solve", q:"电流源 Is 与电阻 R 并联等效为电压源时，Us = ____（用 Is、R 表示），并说明电阻值如何变化。", answerText:"Us = Is·R，电阻 R 不变",
       explanation:"解：Us = Is·R，电阻值 R 不变（只是串/并联接法改变）。"},
      {type:"solve", q:"电压源 24V 串 6Ω 接到一个 6Ω 负载，求负载电流（分别用欧姆定律和等效变换两种方法）。", answerText:"2 A",
       explanation:"解：\n法一：总电阻 6+6 = 12Ω，I = 24/12 = 2 A。\n法二：24V 串 6Ω → 4A 并 6Ω；再并 6Ω 负载 = 4A 并 3Ω，负载分到一半 = 2 A。两种方法结果一致。"}
    ]
  },
  {
    id:8, title:"第2章·星三角（Y-Δ）变换", sub:"电桥与等效电阻",
    figs:{
      delta:"<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><line x1='55' y1='140' x2='245' y2='140' stroke='#333' stroke-width='2'/><line x1='245' y1='140' x2='150' y2='40' stroke='#333' stroke-width='2'/><line x1='150' y1='40' x2='55' y2='140' stroke='#333' stroke-width='2'/><circle cx='55' cy='140' r='4' fill='#333'/><circle cx='245' cy='140' r='4' fill='#333'/><circle cx='150' cy='40' r='4' fill='#333'/><text x='150' y='134' text-anchor='middle' font-size='14' fill='#333'>R1</text><text x='218' y='88' text-anchor='middle' font-size='14' fill='#333'>R2</text><text x='82' y='88' text-anchor='middle' font-size='14' fill='#333'>R3</text></svg>"
    },
    questions:[
      {type:"fill", q:"三个阻值均为 R 的电阻作三角形（Δ）连接，等效为星形（Y）连接时，每个臂的电阻是 ____。", answers:["R/3","R÷3"], answerText:"R/3",
       explanation:"对称情况下：R_Y = R_Δ/3。"},
      {type:"solve", q:"三个 6Ω 电阻作 Δ 连接，求等效 Y 连接时每个臂的电阻。", fig:"delta", answerText:"2 Ω",
       explanation:"解：R_Y = R_Δ/3 = 6/3 = 2 Ω。"},
      {type:"solve", q:"三个 6Ω 电阻作 Y 连接，求等效 Δ 连接时每个臂的电阻。", answerText:"18 Ω",
       explanation:"解：R_Δ = 3·R_Y = 3×6 = 18 Ω。"},
      {type:"fill", q:"Y 连接等效为 Δ 连接时（三个电阻相等），R_Δ = ____ × R_Y。", answers:["3","三","3倍"], answerText:"3",
       explanation:"R_Δ = 3·R_Y。"},
      {type:"solve", q:"如图 Δ 连接，R1=R2=R3=9Ω，求等效 Y 连接每个臂的电阻。", fig:"delta", answerText:"3 Ω",
       explanation:"解：对称 Δ→Y，每个臂 = 9/3 = 3 Ω。"},
      {type:"solve", q:"什么情况下需要用 Y-Δ 变换？", answerText:"出现既非纯串联又非纯并联的电阻网络（如电桥）时",
       explanation:"解：当电阻网络既不是纯串联也不是纯并联（如不平衡电桥）时，需要把其中的 Δ 或 Y 结构等效变换，才能继续用串并联化简。"},
      {type:"fill", q:"平衡电桥中（满足 R1/R2 = R3/R4），桥臂（中间支路）上的电流等于 ____。", answers:["0","零"], answerText:"0",
       explanation:"平衡电桥时中间桥臂两端等电位，电流为零，该支路可断开或短接。"},
      {type:"solve", q:"平衡电桥中 R1=R3=4Ω、R2=R4=8Ω（满足 R1/R2=R3/R4），求从电源两端看进去的等效电阻（桥臂电流为零，可去掉）。", answerText:"6 Ω",
       explanation:"解：平衡时桥臂电流为零，可去掉。\n上支路 R1+R2 = 4+8 = 12Ω，下支路 R3+R4 = 4+8 = 12Ω。\n两者并联：12∥12 = 6 Ω。"}
    ]
  }
);
