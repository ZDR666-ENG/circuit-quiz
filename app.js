/* 电路原理 30 天闯关 —— 交互逻辑 */
(function(){
  "use strict";

  var STORE_KEY = "circuit30_v2";
  // 状态：{ "dayIdx_qIdx": "correct" | "wrong" }
  var state = {};
  try {
    state = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch(e){ state = {}; }

  var currentDay = 0;   // DAYS 数组下标
  var currentQ = 0;     // 题目下标

  function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  function keyOf(day, q){ return day + "_" + q; }
  function statusOf(day, q){ return state[keyOf(day, q)] || null; }
  function dayMastered(day){
    var c = 0;
    day.questions.forEach(function(_,i){ if(statusOf(day.id, i)==="correct") c++; });
    return c;
  }
  function totalCount(){ return DAYS.reduce(function(s,d){return s+d.questions.length;},0); }
  function totalMastered(){ return DAYS.reduce(function(s,d){return s+dayMastered(d);},0); }

  function typeName(t){
    if(t==="choice") return "选择题";
    if(t==="fill")   return "填空题";
    return "解答题";
  }

  /* ---------- 视图切换 ---------- */
  function switchView(name){
    document.querySelectorAll(".view").forEach(function(v){ v.classList.remove("active"); });
    document.getElementById("view-"+name).classList.add("active");
    document.querySelectorAll(".tab").forEach(function(t){
      t.classList.toggle("active", t.getAttribute("data-view")===name);
    });
    if(name==="home") renderHome();
    if(name==="wrong") renderWrong();
    window.scrollTo(0,0);
  }

  /* ---------- 主页 ---------- */
  function renderHome(){
    var grid = document.getElementById("day-grid");
    grid.innerHTML = "";
    DAYS.forEach(function(day){
      var total = day.questions.length;
      var m = dayMastered(day);
      var pct = total ? Math.round(m/total*100) : 0;
      var done = m===total;
      var card = document.createElement("div");
      card.className = "day-card" + (done?" done":"");
      card.innerHTML =
        '<div class="d-no">第 '+day.id+' 天</div>'+
        '<h3>'+day.title+'</h3>'+
        '<div class="d-sub">'+day.sub+'</div>'+
        '<div class="d-bar"><div class="d-fill" style="width:'+pct+'%"></div></div>'+
        '<div class="d-meta"><span>'+m+'/'+total+' 已掌握</span><span>'+(done?'✅ 完成':'进行中')+'</span></div>';
      card.addEventListener("click", function(){ openDay(day.id); });
      grid.appendChild(card);
    });
    var t = totalCount(), tm = totalMastered();
    var pct = t ? Math.round(tm/t*100) : 0;
    document.getElementById("overall-fill").style.width = pct+"%";
    document.getElementById("overall-text").textContent = "已掌握 "+tm+" / "+t+" 题（"+pct+"%）";
    document.getElementById("wrong-count").textContent = Object.keys(state).filter(function(k){return state[k]==="wrong";}).length;
  }

  /* ---------- 每日练习 ---------- */
  function openDay(dayId){
    for(var i=0;i<DAYS.length;i++) if(DAYS[i].id===dayId) currentDay=i;
    currentQ = 0;
    switchView("day");
    renderDay();
  }

  function renderDay(){
    var day = DAYS[currentDay];
    document.getElementById("day-title").innerHTML = "第 "+day.id+" 天 · "+day.title+'<span class="sub">'+day.sub+"</span>";
    renderQuestion();
  }

  function renderQuestion(){
    var day = DAYS[currentDay];
    var total = day.questions.length;
    var q = day.questions[currentQ];

    var m = 0;
    for(var i=0;i<total;i++) if(statusOf(day.id,i)==="correct") m++;
    document.getElementById("q-progress-fill").style.width = Math.round(m/total*100)+"%";
    document.getElementById("q-counter").textContent =
      "第 "+(currentQ+1)+" / "+total+" 题　·　本日已掌握 "+m+" 题　·　已作对 "+m+"/"+total;

    document.getElementById("btn-prev").disabled = currentQ===0;
    document.getElementById("btn-next").disabled = currentQ===total-1;

    var card = document.getElementById("q-card");
    var html = '<div class="q-tag">'+typeName(q.type)+'</div>';
    var fig = (day.figs && q.fig) ? day.figs[q.fig] : null;
    if(fig){ html += '<div class="q-fig">'+fig+'</div>'; }
    html += '<div class="q-text">'+esc(q.q)+'</div>';

    if(q.type==="choice"){
      html += '<div class="options" id="opts">';
      var labels = ["A","B","C","D","E","F"];
      q.options.forEach(function(o,i){
        html += '<button class="opt" data-i="'+i+'"><b>'+labels[i]+'.</b>　'+esc(o)+'</button>';
      });
      html += '</div>';
      html += '<div class="verdict" id="verdict"></div>';
      html += explainHTML(q);
    } else if(q.type==="fill"){
      html += '<div class="fill-box"><input id="fill-input" type="text" autocomplete="off" placeholder="在这里输入你的答案"></div>';
      html += '<div class="fill-btns"><button class="btn primary" id="btn-fill-check">提交答案</button><button class="btn" id="btn-fill-giveup">我不会 / 看答案</button></div>';
      html += '<div class="verdict" id="verdict"></div>';
      html += explainHTML(q);
      html += '<div class="self-grade" id="selfgrade" style="display:none">'+
              '<button class="btn" id="sg-yes">✅ 其实我做对了</button>'+
              '<button class="btn" id="sg-no">❌ 确实还不会</button></div>';
    } else {
      html += '<div class="reveal"><button class="btn primary" id="btn-reveal">显示答案与解析</button></div>';
      html += '<div class="verdict" id="verdict"></div>';
      html += explainHTML(q);
      html += '<div class="self-grade" id="selfgrade" style="display:none">'+
              '<button class="btn" id="sg-yes">✅ 我做对了</button>'+
              '<button class="btn" id="sg-no">❌ 我还不会</button></div>';
    }
    card.innerHTML = html;

    var st = statusOf(day.id, currentQ);
    if(st){
      restoreResult(q, st);
    } else {
      bindQuestion(q, card);
    }
  }

  function restoreResult(q, st){
    var card = document.getElementById("q-card");
    if(q.type==="choice"){
      card.querySelectorAll(".opt").forEach(function(btn){
        var i = parseInt(btn.getAttribute("data-i"),10);
        btn.disabled = true;
        if(i === q.answer) btn.classList.add("right");
      });
      card.querySelector(".explain").classList.add("show");
      setVerdict(st==="correct" ? "✅ 已记录：回答正确" : "❌ 已记录：回答错误", st==="correct");
    } else if(q.type==="fill"){
      var inp = card.querySelector("#fill-input");
      if(inp){ inp.disabled = true; inp.value = st==="correct" ? (q.answerText||"") : ""; }
      var btns = card.querySelector(".fill-btns"); if(btns) btns.style.display="none";
      card.querySelector(".explain").classList.add("show");
      setVerdict(st==="correct" ? "✅ 已记录：回答正确" : "❌ 已记录：还不会（在错题本）", st==="correct");
    } else {
      var r = card.querySelector("#btn-reveal"); if(r) r.style.display="none";
      card.querySelector(".explain").classList.add("show");
      var sg = card.querySelector(".self-grade"); if(sg) sg.style.display="none";
      setVerdict(st==="correct" ? "✅ 已标记：我做对了" : "❌ 已标记：我还不会（在错题本）", st==="correct");
    }
    addRedoButton(card);
  }

  function bindQuestion(q, card){
    if(q.type==="choice"){
      card.querySelectorAll(".opt").forEach(function(btn){
        btn.addEventListener("click", function(){
          var i = parseInt(btn.getAttribute("data-i"),10);
          var ok = (i===q.answer);
          var st = ok ? "correct":"wrong";
          state[keyOf(DAYS[currentDay].id, currentQ)] = st; save();
          card.querySelectorAll(".opt").forEach(function(b){
            var j = parseInt(b.getAttribute("data-i"),10);
            b.disabled = true;
            if(j===q.answer) b.classList.add("right");
            else if(!ok && j===i) b.classList.add("wrong");
          });
          card.querySelector(".explain").classList.add("show");
          setVerdict(ok ? "✅ 回答正确！" : "❌ 回答错误，看下面的解析吧", ok);
          addRedoButton(card);
        });
      });
    } else if(q.type==="fill"){
      var input = card.querySelector("#fill-input");
      card.querySelector("#btn-fill-check").addEventListener("click", function(){
        var val = input.value;
        if(!val || !val.trim()){ setVerdict("请先输入答案", false); return; }
        if(checkFillAnswer(val, q.answers||[q.answerText])){
          state[keyOf(DAYS[currentDay].id, currentQ)] = "correct"; save();
          input.disabled = true;
          card.querySelector(".fill-btns").style.display="none";
          card.querySelector(".explain").classList.add("show");
          setVerdict("✅ 回答正确！", true);
          addRedoButton(card);
        } else {
          setVerdict("❌ 还不对，再试一次（或点“我不会 / 看答案”）", false);
        }
      });
      card.querySelector("#btn-fill-giveup").addEventListener("click", function(){
        card.querySelector(".fill-btns").style.display="none";
        input.disabled = true;
        card.querySelector(".explain").classList.add("show");
        document.getElementById("selfgrade").style.display="flex";
      });
      card.querySelector("#sg-yes").addEventListener("click", function(){
        state[keyOf(DAYS[currentDay].id, currentQ)] = "correct"; save();
        document.getElementById("selfgrade").style.display="none";
        setVerdict("✅ 已记录：我做对了", true);
        addRedoButton(card);
      });
      card.querySelector("#sg-no").addEventListener("click", function(){
        state[keyOf(DAYS[currentDay].id, currentQ)] = "wrong"; save();
        document.getElementById("selfgrade").style.display="none";
        setVerdict("❌ 已记录：还不会（已加入错题本）", false);
        addRedoButton(card);
      });
      input.addEventListener("keydown", function(e){ if(e.key==="Enter") card.querySelector("#btn-fill-check").click(); });
    } else {
      card.querySelector("#btn-reveal").addEventListener("click", function(){
        this.style.display="none";
        card.querySelector(".explain").classList.add("show");
        document.getElementById("selfgrade").style.display="flex";
      });
      card.querySelector("#sg-yes").addEventListener("click", function(){
        state[keyOf(DAYS[currentDay].id, currentQ)] = "correct"; save();
        document.getElementById("selfgrade").style.display="none";
        setVerdict("✅ 已记录：我做对了", true);
        addRedoButton(card);
      });
      card.querySelector("#sg-no").addEventListener("click", function(){
        state[keyOf(DAYS[currentDay].id, currentQ)] = "wrong"; save();
        document.getElementById("selfgrade").style.display="none";
        setVerdict("❌ 已记录：我还不会（已加入错题本）", false);
        addRedoButton(card);
      });
    }
  }

  /* 填空题答案匹配：规范化后比较；纯数字答案也做数值相等判断 */
  function normFill(s){
    s = String(s).replace(/[！-～]/g, function(c){ return String.fromCharCode(c.charCodeAt(0)-0xfee0); });
    return s.trim().replace(/\s+/g,'').toLowerCase();
  }
  function checkFillAnswer(input, answers){
    var n = normFill(input);
    if(!n) return false;
    var inNum = n.match(/^-?\d+(\.\d+)?$/);
    for(var i=0;i<answers.length;i++){
      var a = normFill(answers[i]);
      if(n === a) return true;
      if(inNum && a.match(/^-?\d+(\.\d+)?$/) && parseFloat(inNum[0]) === parseFloat(a)) return true;
    }
    return false;
  }

  function setVerdict(msg, ok){
    var v = document.getElementById("verdict");
    v.textContent = msg;
    v.className = "verdict " + (ok?"ok":"no");
  }

  function addRedoButton(card){
    if(card.querySelector("#btn-redo")) return;
    var b = document.createElement("button");
    b.id="btn-redo"; b.className="btn ghost redo"; b.textContent="↺ 重做本题";
    b.style.cssText="margin-top:12px;color:#2f6fed;border-color:#2f6fed";
    b.addEventListener("click", function(){
      delete state[keyOf(DAYS[currentDay].id, currentQ)]; save();
      renderQuestion();
    });
    card.appendChild(b);
  }

  function explainHTML(q){
    return '<div class="explain">'+
      '<div class="x-title">📖 解析</div>'+
      (q.answerText ? '<div class="x-ans">答案：'+esc(q.answerText)+'</div>' : '')+
      '<div class="x-body">'+esc(q.explanation)+'</div></div>';
  }

  function esc(s){
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }

  /* ---------- 错题本 ---------- */
  function renderWrong(){
    var list = document.getElementById("wrong-list");
    var items = [];
    DAYS.forEach(function(day){
      day.questions.forEach(function(q,i){
        if(statusOf(day.id,i)==="wrong"){
          items.push({day:day, q:q, i:i});
        }
      });
    });
    if(items.length===0){
      list.innerHTML = '<div class="empty">🎉 暂无错题，继续保持！</div>';
      return;
    }
    list.innerHTML = "";
    items.forEach(function(it){
      var d = document.createElement("div");
      d.className="wrong-item";
      var fig = (it.day.figs && it.q.fig) ? it.day.figs[it.q.fig] : null;
      d.innerHTML =
        '<div class="w-day">第 '+it.day.id+' 天 · '+it.day.title+' · 第 '+(it.i+1)+' 题 · '+typeName(it.q.type)+'</div>'+
        (fig ? '<div class="q-fig">'+fig+'</div>' : '')+
        '<div class="w-q">'+esc(it.q.q)+'</div>'+
        (it.q.answerText ? '<div><b>答案：</b>'+esc(it.q.answerText)+'</div>' : '')+
        '<details style="margin-top:8px"><summary>查看解析</summary><div style="white-space:pre-wrap;margin-top:6px;color:#444">'+esc(it.q.explanation)+'</div></details>'+
        '<button class="btn" style="margin-top:10px" data-day="'+it.day.id+'" data-i="'+it.i+'">去练习这道题</button>';
      list.appendChild(d);
    });
    list.querySelectorAll("button[data-day]").forEach(function(b){
      b.addEventListener("click", function(){
        var dayId = parseInt(b.getAttribute("data-day"),10);
        var qi = parseInt(b.getAttribute("data-i"),10);
        for(var j=0;j<DAYS.length;j++) if(DAYS[j].id===dayId) currentDay=j;
        currentQ = qi;
        switchView("day");
        renderDay();
      });
    });
  }

  /* ---------- 公式速查 ---------- */
  var FORMULAS = [
    {t:"一、基本概念", rows:[
      ["电荷量与电流","Q = I · t　(Q 电荷量C，I 电流A，t 时间s)"],
      ["电压","V = W / Q　(单位电荷的能量，单位伏特 V)"],
      ["电功率","P = V · I = I²R = V²/R　(单位瓦特 W)"],
      ["电能","W = P · t"],
    ]},
    {t:"二、欧姆定律与电阻", rows:[
      ["欧姆定律","V = I · R"],
      ["电阻串联","R = R₁ + R₂ + R₃ + …"],
      ["电阻并联","1/R = 1/R₁ + 1/R₂ + …"],
      ["两个电阻并联","R = R₁·R₂ / (R₁ + R₂)"],
    ]},
    {t:"三、基尔霍夫定律", rows:[
      ["KCL 电流定律","流入节点的电流之和 = 流出节点的电流之和"],
      ["KVL 电压定律","沿任一闭合回路，电压代数和 = 0"],
    ]},
    {t:"四、分压与分流", rows:[
      ["分压公式","V₁ = V · R₁ / (R₁ + R₂)"],
      ["分流公式(两电阻)","I₁ = I · R₂ / (R₁ + R₂)"],
    ]},
    {t:"五、常用定理", rows:[
      ["叠加定理","线性电路：总响应 = 各独立源单独作用时响应之和（电压源→短路，电流源→开路）"],
      ["戴维南定理","任一二端网络 = 电压源 Vth 串联电阻 Rth（Vth=开路电压，Rth=去源后看进去的电阻）"],
      ["诺顿定理","任一二端网络 = 电流源 In 并联电阻 Rn（In=短路电流，Rn=Rth）"],
    ]},
    {t:"六、电容与电感", rows:[
      ["电容","q = C·v，i = C·dv/dt，储能 W = ½CV²，直流稳态相当于开路"],
      ["电感","v = L·di/dt，储能 W = ½LI²，直流稳态相当于短路"],
      ["容抗 / 感抗","X_C = 1/(ωC)，X_L = ωL"],
    ]},
    {t:"七、一阶电路（暂态）", rows:[
      ["RC 时间常数","τ = R · C"],
      ["RL 时间常数","τ = L / R"],
      ["电容充电","v(t) = V(1 − e^(−t/τ))"],
      ["电容放电","v(t) = V₀ · e^(−t/τ)"],
    ]},
    {t:"八、正弦交流电路", rows:[
      ["角频率","ω = 2πf"],
      ["阻抗","Z = R + j(X_L − X_C)"],
      ["谐振频率","ω₀ = 1/√(LC)，f₀ = 1/(2π√(LC))"],
      ["有效值","V_rms = V_m / √2（正弦波）"],
    ]},
  ];
  function renderFormulas(){
    var box = document.getElementById("formula-list");
    box.innerHTML = "";
    FORMULAS.forEach(function(f){
      var blk = document.createElement("div");
      blk.className="formula-block";
      var rows = f.rows.map(function(r){
        return "<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td></tr>";
      }).join("");
      blk.innerHTML = "<h3>"+esc(f.t)+"</h3><table><tbody>"+rows+"</tbody></table>";
      box.appendChild(blk);
    });
  }

  /* ---------- 事件绑定 ---------- */
  document.querySelectorAll(".tab").forEach(function(t){
    t.addEventListener("click", function(){
      switchView(t.getAttribute("data-view"));
      if(t.getAttribute("data-view")==="formulas") renderFormulas();
    });
  });
  document.getElementById("nav-home").addEventListener("click", function(){ switchView("home"); });
  document.getElementById("btn-back").addEventListener("click", function(){ switchView("home"); });
  document.getElementById("btn-prev").addEventListener("click", function(){
    if(currentQ>0){ currentQ--; renderQuestion(); }
  });
  document.getElementById("btn-next").addEventListener("click", function(){
    var day = DAYS[currentDay];
    if(currentQ<day.questions.length-1){ currentQ++; renderQuestion(); }
  });
  document.getElementById("btn-reset").addEventListener("click", function(){
    if(confirm("确定要清除全部进度和错题记录吗？")){
      state = {}; save(); renderHome();
    }
  });

  /* ---------- 启动 ---------- */
  if(!Array.isArray(window.DAYS) || window.DAYS.length===0){
    document.getElementById("day-grid").innerHTML = '<div class="empty">题库加载失败，请检查 data 文件是否齐全。</div>';
  } else {
    renderHome();
  }
})();
