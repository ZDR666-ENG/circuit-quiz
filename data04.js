window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:16, title:"诺顿定理", sub:"电流源与电阻并联",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"choice", q:"诺顿定理把一个含独立源的线性网络等效为？", options:["电流源与电阻并联","电压源与电阻串联","一个电阻","一个电压源"], answer:0,
       explanation:"诺顿定理：含独立源的线性二端网络，对外可等效为一个电流源 Isc 与电阻 Rth 并联。"},
      {type:"fill", q:"诺顿等效电流 Isc 等于端口处的 ____ 电流（填“开路”或“短路”）。", answers:["短路"], answerText:"短路",
       explanation:"Isc 就是把 a-b 端口短接后，流过短路线的电流。"},
      {type:"fill", q:"如图，Us=12V、R1=R2=2Ω，a-b 短路电流 Isc = ____ A。", fig:"thev", answers:["6","6A"], answerText:"6 A",
       explanation:"a-b 短接后 R2 被短路，Isc = Us/R1 = 12/2 = 6 A。"},
      {type:"fill", q:"诺顿等效电阻 Rth 与同一网络的戴维南等效电阻 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"诺顿电阻和戴维南电阻是同一个 Rth，都用“独立源置零后求入端电阻”的方法得到。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求 a-b 端口的诺顿等效电路（Isc 和 Rth）。", fig:"thev", answerText:"Isc=6A，Rth=1Ω",
       explanation:"解：\n① 短路电流：Isc = Us/R1 = 12/2 = 6 A。\n② Rth = R1∥R2 = 2∥2 = 1 Ω。\n故等效为 6A 电流源与 1Ω 电阻并联。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求短路电流 Isc。", fig:"thev", answerText:"6 A",
       explanation:"解：a-b 短接后，R2 被短路，电流只流经 R1：\nIsc = 12/2 = 6 A。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求诺顿等效电阻 Rth。", fig:"thev", answerText:"1 Ω",
       explanation:"解：把 Us 短路，R1 与 R2 并联：Rth = 2∥2 = 1 Ω。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，求诺顿等效电路。", fig:"thev", answerText:"Isc=2A，Rth=2Ω",
       explanation:"解：\nIsc = 8/4 = 2 A，Rth = 4∥4 = 2 Ω。\n故为 2A 电流源并 2Ω 电阻。"}
    ]
  },
  {
    id:17, title:"电源等效变换", sub:"电压源与电流源的互换",
    figs:{
      trans:"<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><text x='12' y='34' font-size='13' fill='#333'>a</text><text x='12' y='124' font-size='13' fill='#333'>b</text><circle cx='30' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='30' cy='120' r='4' fill='#fff' stroke='#333' stroke-width='2'/><line x1='30' y1='40' x2='70' y2='40' stroke='#333' stroke-width='2'/><rect x='70' y='28' width='40' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='110' y1='40' x2='135' y2='40' stroke='#333' stroke-width='2'/><line x1='135' y1='40' x2='135' y2='65' stroke='#333' stroke-width='2'/><circle cx='135' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='135' y1='95' x2='135' y2='120' stroke='#333' stroke-width='2'/><line x1='30' y1='120' x2='135' y2='120' stroke='#333' stroke-width='2'/><text x='135' y='75' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='135' y='89' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='90' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><text x='135' y='18' text-anchor='middle' font-size='13' fill='#333'>Us</text><text x='176' y='84' text-anchor='middle' font-size='18' fill='#333'>=</text><text x='192' y='34' font-size='13' fill='#333'>a</text><text x='192' y='124' font-size='13' fill='#333'>b</text><circle cx='210' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='210' cy='120' r='4' fill='#fff' stroke='#333' stroke-width='2'/><line x1='210' y1='40' x2='255' y2='40' stroke='#333' stroke-width='2'/><line x1='255' y1='40' x2='255' y2='65' stroke='#333' stroke-width='2'/><circle cx='255' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='255' y1='95' x2='255' y2='120' stroke='#333' stroke-width='2'/><line x1='255' y1='88' x2='255' y2='72' stroke='#333' stroke-width='2'/><path d='M251 76 L255 70 L259 76 Z' fill='#333'/><text x='255' y='18' text-anchor='middle' font-size='13' fill='#333'>Is</text><line x1='255' y1='40' x2='300' y2='40' stroke='#333' stroke-width='2'/><line x1='300' y1='40' x2='300' y2='68' stroke='#333' stroke-width='2'/><rect x='289' y='68' width='22' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='92' x2='300' y2='120' stroke='#333' stroke-width='2'/><line x1='210' y1='120' x2='300' y2='120' stroke='#333' stroke-width='2'/><text x='323' y='82' text-anchor='middle' font-size='13' fill='#333'>R</text></svg>"
    },
    questions:[
      {type:"choice", q:"电压源 Us 与电阻 R 串联，可等效变换为？", options:["电流源 Is=Us/R 与 R 并联","电流源 Us 与 R 串联","电压源 Us/R 与 R 串联","电流源 Is=Us/R 与 R 串联"], answer:0,
       explanation:"电压源串电阻 ↔ 电流源并电阻，其中 Is = Us/R，电阻 R 保持不变。"},
      {type:"fill", q:"电压源 Us 串电阻 R 等效为电流源时，Is = ____。", answers:["Us/R","V/R","Us÷R"], answerText:"Us/R",
       explanation:"Is = Us/R，这是电源等效变换的核心公式。"},
      {type:"fill", q:"如图，Us=12V、R=4Ω，等效电流源 Is = ____ A。", fig:"trans", answers:["3","3A"], answerText:"3 A",
       explanation:"Is = Us/R = 12/4 = 3 A。"},
      {type:"fill", q:"电流源 Is 并电阻 R 等效为电压源时，Us = ____。", answers:["IsR","Is·R","Is*R"], answerText:"Is·R",
       explanation:"Us = Is·R，方向由电流源方向决定。"},
      {type:"solve", q:"如图，Us=12V、R=4Ω，将其等效变换为电流源（求 Is 和电阻）。", fig:"trans", answerText:"3A 电流源并 4Ω 电阻",
       explanation:"解：Is = Us/R = 12/4 = 3 A，电阻仍为 4Ω。\n所以等效为 3A 电流源与 4Ω 电阻并联。"},
      {type:"solve", q:"电流源 6A 与 3Ω 电阻并联，等效为电压源是多少？", answerText:"18V 串 3Ω",
       explanation:"解：Us = Is·R = 6 × 3 = 18 V，电阻仍为 3Ω。\n等效为 18V 电压源与 3Ω 电阻串联。"},
      {type:"solve", q:"电压源 20V 串 5Ω，等效为电流源是多少？", answerText:"4A 并 5Ω",
       explanation:"解：Is = 20/5 = 4 A，并联 5Ω。"},
      {type:"solve", q:"如图，Us=15V、R=3Ω，等效电流源 Is 是多少？", fig:"trans", answerText:"5 A",
       explanation:"解：Is = 15/3 = 5 A。"}
    ]
  },
  {
    id:18, title:"电容元件", sub:"储能与伏安关系",
    figs:{
      cap:"<svg viewBox='0 0 200 110' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='55' x2='82' y2='55' stroke='#333' stroke-width='2'/><line x1='82' y1='42' x2='82' y2='68' stroke='#333' stroke-width='2'/><line x1='94' y1='42' x2='94' y2='68' stroke='#333' stroke-width='2'/><line x1='94' y1='55' x2='150' y2='55' stroke='#333' stroke-width='2'/><text x='75' y='36' text-anchor='middle' font-size='14' fill='#333'>+</text><text x='101' y='36' text-anchor='middle' font-size='14' fill='#333'>−</text><text x='88' y='86' text-anchor='middle' font-size='14' fill='#333'>C</text></svg>"
    },
    questions:[
      {type:"choice", q:"电容元件的单位是？", options:["法拉（F）","亨利（H）","欧姆（Ω）","瓦特（W）"], answer:0,
       explanation:"电容的单位是法拉（F），常用 μF（微法）、pF（皮法）。"},
      {type:"fill", q:"电容 5μF、两端电压 10V，储存的电荷 q = ____ μC。", answers:["50","50μC"], answerText:"50 μC",
       explanation:"q = C·v = 5 × 10 = 50 μC。"},
      {type:"fill", q:"电容 2F、电压 6V，储存的能量是 ____ J。", answers:["36","36J"], answerText:"36 J",
       explanation:"W = ½C·v² = ½ × 2 × 36 = 36 J。"},
      {type:"fill", q:"电容的电流 i = C·(d____/dt)。", answers:["v","电压","u"], answerText:"v（电压）",
       explanation:"电容的伏安关系：i = C·dv/dt，电流正比于电压的变化率。"},
      {type:"solve", q:"电容 5μF、电压 10V，求储存的电荷。", answerText:"50 μC",
       explanation:"解：q = C·v = 5×10⁻⁶ × 10 = 50×10⁻⁶ C = 50 μC。"},
      {type:"solve", q:"电容 4μF、电压 5V，求储存的能量。", answerText:"50 μJ",
       explanation:"解：W = ½C·v² = ½ × 4×10⁻⁶ × 25 = 50×10⁻⁶ J = 50 μJ。"},
      {type:"solve", q:"为什么说电容“隔直”？用伏安关系解释。", answerText:"直流时 dv/dt=0，故 i=0",
       explanation:"解：直流电压恒定，dv/dt = 0，所以 i = C·dv/dt = 0，电容对直流相当于开路，即“隔直”。"},
      {type:"solve", q:"电容两端电压 20V 时储能 200μJ，求电容值。", answerText:"1 μF",
       explanation:"解：W = ½C·v² → C = 2W/v² = 2×200×10⁻⁶ / 400 = 1×10⁻⁶ F = 1 μF。"}
    ]
  },
  {
    id:19, title:"电感元件", sub:"储能与伏安关系",
    figs:{
      ind:"<svg viewBox='0 0 200 110' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='55' x2='75' y2='55' stroke='#333' stroke-width='2'/><path d='M75 55 q5 -14 10 0 q5 14 10 0 q5 -14 10 0 q5 14 10 0' fill='none' stroke='#333' stroke-width='2'/><line x1='115' y1='55' x2='150' y2='55' stroke='#333' stroke-width='2'/><text x='95' y='86' text-anchor='middle' font-size='14' fill='#333'>L</text></svg>"
    },
    questions:[
      {type:"choice", q:"电感元件的单位是？", options:["亨利（H）","法拉（F）","欧姆（Ω）","伏特（V）"], answer:0,
       explanation:"电感的单位是亨利（H），常用 mH、μH。"},
      {type:"fill", q:"电感 3H、电流 2A，储存的能量是 ____ J。", answers:["6","6J"], answerText:"6 J",
       explanation:"W = ½L·i² = ½ × 3 × 4 = 6 J。"},
      {type:"fill", q:"电感的电压 v = L·(d____/dt)。", answers:["i","电流"], answerText:"i（电流）",
       explanation:"电感的伏安关系：v = L·di/dt，电压正比于电流的变化率。"},
      {type:"fill", q:"电感 2H、电流变化率 5A/s，两端电压是 ____ V。", answers:["10","10V"], answerText:"10 V",
       explanation:"v = L·di/dt = 2 × 5 = 10 V。"},
      {type:"solve", q:"电感 0.5H、电流 4A，求储存的能量。", answerText:"4 J",
       explanation:"解：W = ½L·i² = ½ × 0.5 × 16 = 4 J。"},
      {type:"solve", q:"电感 2H，电流在 2s 内从 0 均匀增到 4A，求感应电压。", answerText:"4 V",
       explanation:"解：v = L·di/dt = 2 × (4/2) = 4 V。"},
      {type:"solve", q:"为什么说电感“通直”？用伏安关系解释。", answerText:"直流时 di/dt=0，故 v=0",
       explanation:"解：直流电流恒定，di/dt = 0，所以 v = L·di/dt = 0，电感对直流相当于短路，即“通直”。"},
      {type:"solve", q:"电感 1H 两端加恒定电压 5V，电流将如何变化？", answerText:"匀速增大，di/dt=5A/s",
       explanation:"解：v = L·di/dt 恒定 → di/dt = v/L = 5 A/s，电流随时间匀速增大。"}
    ]
  },
  {
    id:20, title:"直流稳态分析", sub:"电容开路、电感短路",
    figs:{
      dc:"<svg viewBox='0 0 320 160' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='30' x2='45' y2='65' stroke='#333' stroke-width='2'/><circle cx='45' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='45' y1='95' x2='45' y2='130' stroke='#333' stroke-width='2'/><text x='45' y='75' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='45' y='89' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='14' y='84' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='45' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='46' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='126' y1='30' x2='160' y2='30' stroke='#333' stroke-width='2'/><text x='103' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='160' y1='30' x2='215' y2='30' stroke='#333' stroke-width='2'/><line x1='160' y1='30' x2='160' y2='62' stroke='#333' stroke-width='2'/><rect x='148' y='62' width='24' height='40' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='102' x2='160' y2='130' stroke='#333' stroke-width='2'/><text x='126' y='84' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='215' y1='30' x2='215' y2='66' stroke='#333' stroke-width='2'/><line x1='203' y1='66' x2='227' y2='66' stroke='#333' stroke-width='2'/><line x1='203' y1='74' x2='227' y2='74' stroke='#333' stroke-width='2'/><line x1='215' y1='74' x2='215' y2='130' stroke='#333' stroke-width='2'/><text x='247' y='76' text-anchor='middle' font-size='13' fill='#333'>C</text><line x1='160' y1='130' x2='215' y2='130' stroke='#333' stroke-width='2'/><line x1='160' y1='130' x2='45' y2='130' stroke='#333' stroke-width='2'/></svg>"
    },
    questions:[
      {type:"choice", q:"直流稳态时，电容元件相当于？", options:["开路","短路","电阻","电源"], answer:0,
       explanation:"直流稳态时电容电压不变，i = C·dv/dt = 0，相当于开路。"},
      {type:"fill", q:"直流稳态时，流过电容的电流等于 ____ A。", answers:["0","零"], answerText:"0",
       explanation:"稳态时电容电压恒定，电流为 0。"},
      {type:"fill", q:"如图，Us=12V、R1=R2=2Ω，稳态时电容两端电压 = ____ V。", fig:"dc", answers:["6","6V"], answerText:"6 V",
       explanation:"稳态时 C 开路，电容电压等于 R2 的分压：\nUc = 12 × 2/(2+2) = 6 V。"},
      {type:"fill", q:"直流稳态时，电感元件相当于 ____。", answers:["短路"], answerText:"短路",
       explanation:"稳态时电感电流不变，v = L·di/dt = 0，相当于短路。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求稳态时电容的电压和电流。", fig:"dc", answerText:"电压 6V，电流 0A",
       explanation:"解：\n稳态时 C 开路，所以电容电流 = 0。\n电容电压 = R2 分压 = 12×2/4 = 6 V。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，稳态时求流过 R1 的电流。", fig:"dc", answerText:"3 A",
       explanation:"解：稳态时 C 开路，只有 R1、R2 串联：\nI = Us/(R1+R2) = 12/4 = 3 A。"},
      {type:"solve", q:"说明直流稳态下“电容开路、电感短路”的道理。", answerText:"电容 i=C·dv/dt=0 开路；电感 v=L·di/dt=0 短路",
       explanation:"解：稳态时电容电压不再变化，i = C·dv/dt = 0，故开路；\n电感电流不再变化，v = L·di/dt = 0，故短路。"},
      {type:"solve", q:"如图，Us=10V、R1=2Ω、R2=8Ω，求稳态时电容两端电压。", fig:"dc", answerText:"8 V",
       explanation:"解：稳态时 C 开路，Uc = 10 × 8/(2+8) = 8 V。"}
    ]
  }
);
