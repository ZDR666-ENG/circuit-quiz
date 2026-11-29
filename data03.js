window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:9, title:"第3章·支路电流法", sub:"以支路电流为未知量",
    figs:{
      branch:"<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='40' x2='320' y2='40' stroke='#333' stroke-width='2'/><line x1='40' y1='140' x2='320' y2='140' stroke='#333' stroke-width='2'/><line x1='110' y1='40' x2='110' y2='55' stroke='#333' stroke-width='2'/><rect x='98' y='55' width='24' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='85' x2='110' y2='98' stroke='#333' stroke-width='2'/><circle cx='110' cy='113' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='128' x2='110' y2='140' stroke='#333' stroke-width='2'/><text x='110' y='108' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='110' y='122' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='78' y='88' text-anchor='middle' font-size='13' fill='#333'>R1</text><text x='142' y='118' text-anchor='middle' font-size='13' fill='#333'>Us1</text><line x1='215' y1='40' x2='215' y2='72' stroke='#333' stroke-width='2'/><rect x='203' y='72' width='24' height='36' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='108' x2='215' y2='140' stroke='#333' stroke-width='2'/><text x='236' y='94' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='305' y1='40' x2='305' y2='55' stroke='#333' stroke-width='2'/><rect x='293' y='55' width='24' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='305' y1='85' x2='305' y2='98' stroke='#333' stroke-width='2'/><circle cx='305' cy='113' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='305' y1='128' x2='305' y2='140' stroke='#333' stroke-width='2'/><text x='305' y='108' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='305' y='122' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='273' y='88' text-anchor='middle' font-size='13' fill='#333'>R3</text><text x='324' y='118' text-anchor='middle' font-size='13' fill='#333'>Us2</text><circle cx='110' cy='40' r='4' fill='#333'/><circle cx='215' cy='40' r='4' fill='#333'/><circle cx='305' cy='40' r='4' fill='#333'/><circle cx='110' cy='140' r='4' fill='#333'/><circle cx='215' cy='140' r='4' fill='#333'/><circle cx='305' cy='140' r='4' fill='#333'/></svg>"
    },
    questions:[
      {type:"fill", q:"支路电流法以各支路的 ____ 为未知量。", answers:["电流"], answerText:"电流",
       explanation:"支路电流法直接以 b 条支路的电流为未知量，列 b 个独立方程求解。"},
      {type:"fill", q:"含 b 条支路、n 个节点的电路，独立 KCL 方程数为 ____ 个（用 n 表示）。", answers:["n-1","n−1"], answerText:"n−1",
       explanation:"独立 KCL 方程数 = n−1 个（对除参考节点外的每个节点列）。"},
      {type:"fill", q:"独立 KVL 方程数为 ____ 个（用 b、n 表示）。", answers:["b-n+1","b−n+1"], answerText:"b−n+1",
       explanation:"独立 KVL 方程数 = 网孔数 = b−n+1 个。"},
      {type:"solve", q:"某电路有 6 条支路、4 个节点，用支路电流法总共需要列多少个独立方程？其中 KCL、KVL 各几个？", answerText:"6 个；KCL 3 个、KVL 3 个",
       explanation:"解：总方程数 = b = 6。\nKCL 方程 = n−1 = 3；KVL 方程 = b−n+1 = 3。\n3 + 3 = 6 = b。"},
      {type:"solve", q:"如图，Us1=12V 串 R1=2Ω，Us2=4V 串 R3=4Ω，中间 R2=8Ω，用支路电流法求各支路电流（设方向均自上而下）。", fig:"branch", answerText:"I₁=−2A（实际向上）、I₂=1A、I₃=1A",
       explanation:"解：设节点 A（上）电位为 U，下节点为 0。\nI₁=(U−Us1)/R1=(U−12)/2，I₂=U/8，I₃=(U−4)/4。\nKCL：I₁+I₂+I₃=0 → (U−12)/2 + U/8 + (U−4)/4 = 0\n通分：4(U−12)+U+2(U−4)=0 → 7U−56=0 → U=8V。\n代入：I₁=(8−12)/2=−2A（实际向上），I₂=8/8=1A，I₃=(8−4)/4=1A。"},
      {type:"solve", q:"写出支路电流法解题的一般步骤。", answerText:"标支路电流→列 n−1 个 KCL→列 b−n+1 个 KVL→联立求解",
       explanation:"解：\n① 标出各支路电流及其参考方向。\n② 对 n−1 个独立节点列 KCL 方程。\n③ 对 b−n+1 个独立回路列 KVL 方程。\n④ 联立解出各支路电流。"},
      {type:"fill", q:"如图（同前题数据），中间支路 R2 上的电流 I₂ = ____ A。", fig:"branch", answers:["1","1A"], answerText:"1 A",
       explanation:"由节点电压法 U=8V，I₂ = U/R2 = 8/8 = 1 A。"},
      {type:"solve", q:"为什么支路电流法总共恰好列 b 个独立方程就够？", answerText:"n−1 个 KCL + b−n+1 个 KVL = b 个，正好等于未知支路电流数",
       explanation:"解：KCL 给 n−1 个，KVL 给 b−n+1 个，两者相加正好 b 个独立方程，与 b 条支路电流（未知量）数目相等，故可唯一求解。"}
    ]
  },
  {
    id:10, title:"第3章·网孔电流法", sub:"以网孔电流为未知量",
    figs:{
      mesh:"<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='140' x2='300' y2='140' stroke='#333' stroke-width='2'/><line x1='50' y1='30' x2='50' y2='70' stroke='#333' stroke-width='2'/><circle cx='50' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='80' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='94' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='22' y='89' text-anchor='middle' font-size='13' fill='#333'>Us1</text><line x1='50' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='124' y1='30' x2='175' y2='30' stroke='#333' stroke-width='2'/><text x='102' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='175' y1='30' x2='200' y2='30' stroke='#333' stroke-width='2'/><rect x='200' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='244' y1='30' x2='300' y2='30' stroke='#333' stroke-width='2'/><text x='222' y='12' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='175' y1='30' x2='175' y2='72' stroke='#333' stroke-width='2'/><rect x='164' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='175' y1='102' x2='175' y2='140' stroke='#333' stroke-width='2'/><text x='146' y='92' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='300' y1='30' x2='300' y2='70' stroke='#333' stroke-width='2'/><circle cx='300' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='100' x2='300' y2='140' stroke='#333' stroke-width='2'/><text x='300' y='80' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='300' y='94' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='328' y='89' text-anchor='middle' font-size='13' fill='#333'>Us2</text><text x='92' y='116' font-size='14' fill='#333'>I₁</text><text x='252' y='116' font-size='14' fill='#333'>I₂</text></svg>"
    },
    questions:[
      {type:"fill", q:"网孔电流法以各网孔的 ____ 电流为未知量。", answers:["网孔","假想","环流"], answerText:"网孔（假想环流）",
       explanation:"网孔电流法以各网孔的假想环流为未知量，支路电流由相邻网孔电流合成。"},
      {type:"fill", q:"网孔电流法列写方程的依据是 ____ 定律。", answers:["KVL","基尔霍夫电压"], answerText:"KVL",
       explanation:"对每个网孔沿网孔电流绕行方向列 KVL 方程。"},
      {type:"fill", q:"若电路有 3 个网孔，需要列 ____ 个方程。", answers:["3","三个"], answerText:"3",
       explanation:"每个网孔列一个 KVL 方程，网孔数 = 方程数。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=Us2=3V，用网孔电流法求网孔电流 I₁ 和 I₂。", fig:"mesh", answerText:"I₁=1A，I₂=−1A",
       explanation:"解：设网孔电流顺时针。\n左网孔：3 = (1+1)I₁ − 1·I₂，即 3 = 2I₁ − I₂。\n右网孔：3 = I₁ − 2I₂（Us2 极性相反）。\n两式相减：0 = I₁ + I₂ → I₂ = −I₁，代入 3 = 2I₁ −(−I₁) = 3I₁，得 I₁=1A、I₂=−1A。"},
      {type:"solve", q:"接上题（R1=R2=R3=1Ω，Us1=Us2=3V），求流过中间电阻 R3 的电流。", fig:"mesh", answerText:"2 A",
       explanation:"解：R3 上电流 I = I₁ − I₂ = 1 − (−1) = 2 A，方向自上而下。"},
      {type:"solve", q:"如图，R1=R2=2Ω、R3=4Ω，Us1=Us2=10V，用网孔电流法求两网孔电流。", fig:"mesh", answerText:"I₁=1A，I₂=−1A",
       explanation:"解：\n左网孔：10 = (2+4)I₁ − 4I₂，即 10 = 6I₁ − 4I₂。\n右网孔：10 = 4I₁ − 6I₂。\n相减：0 = 2I₁ + 2I₂ → I₂ = −I₁。\n代入：10 = 6I₁ − 4(−I₁) = 10I₁ → I₁=1A，I₂=−1A。"},
      {type:"solve", q:"网孔电流法方程中，自阻、互阻的含义和符号分别是什么？", answerText:"自阻=本网孔电阻之和(恒正)；互阻=相邻网孔公共电阻(同向取负、反向取正)",
       explanation:"解：自阻 = 本网孔所有电阻之和，恒为正；\n互阻 = 相邻两网孔公共支路电阻，当两网孔电流方向相同时取负号、相反时取正号。"},
      {type:"solve", q:"若某理想电流源恰好在两个网孔的公共支路上（非边界），网孔电流法应如何处理？", answerText:"设电流源两端电压为未知量，并补充电流源电流=相邻网孔电流差",
       explanation:"解：在电流源支路两端设一个未知电压 Ux 列入 KVL 方程，同时补充方程：电流源电流 = 相邻两网孔电流之差。这样方程数仍与未知数相等。"}
    ]
  },
  {
    id:11, title:"第3章·节点电压法", sub:"以节点电位为未知量",
    figs:{
      node:"<svg viewBox='0 0 320 170' xmlns='http://www.w3.org/2000/svg'><line x1='80' y1='40' x2='260' y2='40' stroke='#333' stroke-width='2'/><text x='60' y='44' font-size='13' fill='#333'>A</text><line x1='110' y1='40' x2='110' y2='64' stroke='#333' stroke-width='2'/><circle cx='110' cy='76' r='12' fill='#fff' stroke='#333' stroke-width='2'/><text x='110' y='72' text-anchor='middle' font-size='11' fill='#333'>+</text><text x='110' y='81' text-anchor='middle' font-size='11' fill='#333'>−</text><line x1='110' y1='88' x2='110' y2='102' stroke='#333' stroke-width='2'/><rect x='99' y='102' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='126' x2='110' y2='140' stroke='#333' stroke-width='2'/><text x='88' y='80' text-anchor='middle' font-size='13' fill='#333'>Us1</text><text x='134' y='118' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='64' stroke='#333' stroke-width='2'/><rect x='219' y='64' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='88' x2='230' y2='102' stroke='#333' stroke-width='2'/><circle cx='230' cy='114' r='12' fill='#fff' stroke='#333' stroke-width='2'/><text x='230' y='110' text-anchor='middle' font-size='11' fill='#333'>+</text><text x='230' y='119' text-anchor='middle' font-size='11' fill='#333'>−</text><line x1='230' y1='126' x2='230' y2='140' stroke='#333' stroke-width='2'/><text x='253' y='78' text-anchor='middle' font-size='13' fill='#333'>R2</text><text x='256' y='118' text-anchor='middle' font-size='13' fill='#333'>Us2</text><line x1='80' y1='140' x2='260' y2='140' stroke='#333' stroke-width='2'/><line x1='170' y1='140' x2='170' y2='150' stroke='#333' stroke-width='2'/><line x1='160' y1='150' x2='180' y2='150' stroke='#333' stroke-width='2'/><line x1='164' y1='155' x2='176' y2='155' stroke='#333' stroke-width='2'/></svg>"
    },
    questions:[
      {type:"fill", q:"节点电压法以各独立节点对参考节点的 ____ 为未知量。", answers:["电压","电位"], answerText:"电压（电位）",
       explanation:"节点电压法以各独立节点对参考节点的电压为未知量，先求节点电压再求支路电流。"},
      {type:"fill", q:"n 个节点的电路，独立节点电压方程数为 ____ 个（用 n 表示）。", answers:["n-1","n−1"], answerText:"n−1",
       explanation:"n 个节点中选一个作参考（电位 0），对其余 n−1 个节点各列一个方程。"},
      {type:"fill", q:"节点电压法中，参考节点的电位取 ____ V。", answers:["0","零"], answerText:"0",
       explanation:"参考节点（常取接地端）电位规定为 0。"},
      {type:"solve", q:"如图，Us1=8V、R1=4Ω，Us2=4V、R2=4Ω，用节点电压法求节点 A 的电压。", fig:"node", answerText:"6 V",
       explanation:"解：设节点 A 电压为 U，对 A 列 KCL（流出电流和为 0）：\n(U−Us1)/R1 + (U−Us2)/R2 = 0\n即 U(1/4+1/4) = 8/4 + 4/4 = 3，U = 3/0.5 = 6 V。"},
      {type:"solve", q:"如图，Us1=6V、R1=2Ω，Us2=3V、R2=1Ω，求节点 A 的电压 U。", fig:"node", answerText:"4 V",
       explanation:"解：弥尔曼公式 U = (6/2 + 3/1)/(1/2 + 1) = (3+3)/1.5 = 4 V。"},
      {type:"solve", q:"节点电压法方程中，自导、互导的含义和符号分别是什么？", answerText:"自导=连到本节点所有电导之和(正)；互导=相邻节点间电导之和(负)",
       explanation:"解：自导 = 与某节点相连的所有支路电导之和，恒为正；\n互导 = 两相邻节点之间所有电导之和，在方程中恒取负号。"},
      {type:"solve", q:"含理想电压源（无串联电阻）的支路，用节点电压法如何处理？", answerText:"取电压源一端为参考节点，或把电压源电流设为未知量补充方程",
       explanation:"解：常用两种办法：\n① 把理想电压源的一端选为参考节点，则另一端节点电压已知，少列一个方程；\n② 设电压源支路电流为未知量，并补充“两端节点电压差 = 电压源电压”的方程。"},
      {type:"solve", q:"如图，Us1=8V、R1=4Ω，Us2=4V、R2=4Ω，求流过 R1 的电流。", fig:"node", answerText:"0.5 A",
       explanation:"解：先求 U=6V（见前）。\n流过 R1 的电流 I = (Us1 − U)/R1 = (8 − 6)/4 = 0.5 A。"}
    ]
  },
  {
    id:12, title:"第3章·回路电流法与受控源", sub:"含受控源电路的分析",
    figs:{},
    questions:[
      {type:"fill", q:"回路电流法以各 ____ 的电流为未知量。", answers:["独立回路","回路"], answerText:"独立回路",
       explanation:"回路电流法以一组独立回路的假想环流为未知量，列 KVL 方程求解。"},
      {type:"fill", q:"回路电流法独立方程数 = ____（用 b、n 表示）。", answers:["b-n+1","b−n+1"], answerText:"b−n+1",
       explanation:"独立回路数 = b−n+1，正好是独立 KVL 方程数。"},
      {type:"solve", q:"网孔电流法与回路电流法是什么关系？", answerText:"网孔电流法是回路电流法的特例",
       explanation:"解：网孔是一组特殊的独立回路，所以网孔电流法是回路电流法的一种特例。一般回路电流法可自由选择独立回路，更灵活。"},
      {type:"fill", q:"受控源有哪四种类型（写出英文缩写）？", answers:["VCVS VCCS CCVS CCCS","VCVS、VCCS、CCVS、CCCS"], answerText:"VCVS、VCCS、CCVS、CCCS",
       explanation:"按控制量（电压/电流）与被控量（电压/电流）组合，共四种：\nVCVS 电压控制电压源、VCCS 电压控制电流源、CCVS 电流控制电压源、CCCS 电流控制电流源。"},
      {type:"solve", q:"受控电压源 3u（u 为某电阻两端电压），当 u=2V 时，该受控源电压为多少？", answerText:"6 V",
       explanation:"解：受控源电压 = 3·u = 3×2 = 6 V。"},
      {type:"solve", q:"含受控源电路列方程时，应如何处理受控源？", answerText:"先把受控源当独立源列方程，再用控制量表示受控量并整理",
       explanation:"解：列方程时先把受控源当作独立源处理，然后将其受控量用控制量（支路电流或节点电压）表示出来，移项整理成标准形式。"},
      {type:"solve", q:"用叠加定理分析含受控源电路时，受控源能否像独立源那样“置零”？", answerText:"不能，受控源必须保留",
       explanation:"解：叠加定理只对各独立源单独作用求和；受控源不能置零，必须始终保留在电路中（它的值由当前工作状态决定）。"},
      {type:"solve", q:"回路中 Us=12V、R1=1Ω、R2=2Ω 串联一个受控电压源 3u（u 为 R1 两端电压），求回路电流 i。", answerText:"2 A",
       explanation:"解：u = i·R1 = i。\nKVL：Us = R1·i + 3u + R2·i = i + 3i + 2i = 6i。\n12 = 6i → i = 2 A。（此时 u=2V，受控源=6V）"}
    ]
  }
);
