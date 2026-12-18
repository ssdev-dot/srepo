/* v29.9.17 RC round8 fixes (915x425). Loaded last.
   Menu buttons overlapped 17px: 999 layer set inline min-height
   76/64px while 916 set grid-auto-rows 52px. Rows now equal button
   height (999 patched + guard here for every tab/search state).
   Panel jump: 911-916 fold timers shortened to <=180ms and 916
   folds fully on open; panel body stays hidden + untappable for
   ~230ms while folding settles, so no button moves under a finger.
   Accordion first screen: section heads in two columns, jump chips
   shortened to one row (still dashed/yellow/↪, distinct from entry
   buttons), compact panel header, tactics quick-entry 4-across,
   tactics note + workshop editor folded, codex/workshop chip rows
   wrap inside the panel (nothing off the right edge).
   Weird labels renamed by section content (bag/fashion/stall chunk
   snippets, audio/char sound section, rank, ui, home, season...);
   chip truncation is codepoint-safe (no broken emoji).
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.17 RC",items:{}};
window.__mm29917=audit;

var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ===== menu: button height == grid row, never overlap ===== */
"html body.menuOpen[data-mm-mode] #menuGrid .menuBtn{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important;overflow:hidden!important;box-sizing:border-box!important}",
"html body.menuOpen[data-mm-mode] #menuGrid .menuBtn .ic{font-size:19px!important;line-height:1.1!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuGroupGrid{grid-auto-rows:44px!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{height:44px!important;min-height:44px!important;max-height:44px!important}",
/* ===== panel header compact: heads reach first screen ===== */
"html body[data-mm-mode=\"panel\"] #panel{padding:6px 12px 10px!important}",
"#panelBody>h2{margin:0!important;font-size:16px!important;line-height:1.2!important}",
"#mmPanelFilter913,#mmPanelFilter912{margin:2px 0 3px!important;padding:1px 5px!important}",
"#mmPanelFilter913 input,#mmPanelFilter912 input{min-height:40px!important;height:40px!important}",
"#mmAccChips915{top:40px!important;gap:4px!important;padding:2px 1px!important;margin:0 0 3px!important}",
"#mmAccChips915 button{min-height:40px!important;height:40px!important;padding:3px 8px!important;font-size:11.5px!important}",
/* ===== accordion heads: two columns, bodies full width ===== */
"#panelBody.mm917Grid{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:6px!important;row-gap:4px!important;align-content:start!important}",
"#panelBody.mm917Grid>*{grid-column:1/-1!important;min-width:0!important}",
"#panelBody.mm917Grid>.mmAccHead914,#panelBody.mm917Grid>.mmAccHead915{grid-column:auto!important;margin:0!important;width:auto!important;font-size:13px!important;padding:5px 9px!important}",
"#panelBody.mm917Grid>.mmAccBody914,#panelBody.mm917Grid>.mmAccBody915{grid-column:1/-1!important}",
"#panelBody .v17Grid{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:6px!important;row-gap:4px!important}",
"#panelBody .v17Grid>*{grid-column:1/-1!important;min-width:0!important}",
"#panelBody .v17Grid>.mmAccHead914,#panelBody .v17Grid>.mmAccHead915{grid-column:auto!important;margin:0!important;width:auto!important;font-size:13px!important;padding:5px 9px!important}",
".mmAccHead914,.mmAccHead915{height:44px!important;min-height:44px!important}",
/* tactics quick entry: 4 across, one row */
"#mmTacticsQuick911{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:5px!important;margin:2px 0!important}",
"#mmTacticsQuick911 button{min-height:50px!important;height:50px!important;font-size:11.5px!important;line-height:1.25!important;padding:3px 4px!important;white-space:normal!important}",
/* chip/tab rows wrap inside panel, never off right edge */
"#panelBody .chips{display:flex!important;flex-wrap:wrap!important;overflow-x:visible!important;gap:4px!important}",
"#panelBody .chips button{flex:1 1 auto!important;min-width:0!important;min-height:40px!important;height:40px!important;padding:3px 7px!important;font-size:11.5px!important;white-space:nowrap!important}",
"#panelBody .v17Tabs,#panelBody .v10tabs,#panelBody .v14tabs{flex-wrap:wrap!important;overflow-x:visible!important}",
"#panelBody .v17Tabs button,#panelBody .v10tabs button,#panelBody .v14tabs button{flex:1 1 auto!important;min-width:0!important}",
"#panelBody .row{max-width:100%!important;box-sizing:border-box!important;flex-wrap:wrap!important}",
"#panelBody button{max-width:100%!important}",
"#panelBody.mm917Grid>h2{grid-column:auto!important;align-self:center!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}",
"#panelBody.mm917Grid>#mmPanelFilter913,#panelBody.mm917Grid>#mmPanelFilter912{grid-column:auto!important;margin:0!important}",
"#mmAccChips915.mm917Many button{font-size:10.5px!important;padding:3px 5px!important}",
"#panelBody.mm917Grid>div:has(>.mmAccHead914),#panelBody.mm917Grid>div:has(>.mmAccHead915){display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:6px!important;row-gap:4px!important}",
"#panelBody.mm917Grid>div:has(>.mmAccHead914)>*,#panelBody.mm917Grid>div:has(>.mmAccHead915)>*{grid-column:1/-1!important;min-width:0!important}",
"#panelBody.mm917Grid>div>.mmAccHead914,#panelBody.mm917Grid>div>.mmAccHead915{grid-column:auto!important;margin:0!important;width:auto!important;font-size:13px!important;padding:5px 9px!important}",
"#panelBody .v17Tabs{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(76px,1fr))!important;gap:4px!important}",
"#panelBody .v17Tabs button{min-height:40px!important;height:40px!important;font-size:11px!important;padding:3px 2px!important;white-space:nowrap!important;overflow:hidden!important}",
"#panelBody .row button{min-height:40px!important}",
/* settling gate: no visible jump, no tap on moving buttons */
"#panel.mm917Settling{pointer-events:none!important}",
"#panel.mm917Settling #panelBody{opacity:0!important}",
"#panel.mm917Settling::after{content:\"載入中…\";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:900;color:#ffe9a8;pointer-events:none}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29917Style";st.textContent=css;
document.head.appendChild(st);

/* ================= menu overlap guard ================= */
function fitMenu917(){
  safe(function(){
    var grid=el("menuGrid");
    if(!grid||!document.body.classList.contains("menuOpen"))return;
    if(grid.classList.contains("mmAll")){
      grid.querySelectorAll(".menuBtn").forEach(function(b){
        b.style.removeProperty("height");
        b.style.removeProperty("min-height");
        b.style.removeProperty("max-height");
      });
      return;
    }
    var vis=[].slice.call(
      grid.querySelectorAll(".menuGroup:not(.hideGroup) .menuBtn:not(.hideBtn)"))
      .filter(function(b){return getComputedStyle(b).display!=="none"});
    if(!vis.length)return;
    var cols=vis.length<=8?3:(vis.length<=12?4:5);
    var bh=52;
    grid.querySelectorAll(".menuGroupGrid").forEach(function(g){
      g.style.setProperty("grid-template-columns",
        "repeat("+cols+",minmax(0,1fr))","important");
      g.style.setProperty("grid-auto-rows",bh+"px","important");
      g.style.setProperty("align-content","start","important");
    });
    vis.forEach(function(b){
      b.style.setProperty("height",bh+"px","important");
      b.style.setProperty("min-height",bh+"px","important");
      b.style.setProperty("max-height",bh+"px","important");
    });
  });
}
document.addEventListener("click",function(e){
  if(e.target.closest&&e.target.closest("#menuToggleBtn,.menuTab")){
    setTimeout(fitMenu917,0);setTimeout(fitMenu917,100);
    setTimeout(fitMenu917,300);
  }
},true);
document.addEventListener("input",function(e){
  if(e.target&&e.target.id==="menuSearch"){
    setTimeout(fitMenu917,0);setTimeout(fitMenu917,120);
  }
},true);
setInterval(function(){
  if(document.body.classList.contains("menuOpen"))fitMenu917();
},500);
audit.items.menu=true;

/* ================= label renaming by content ================= */
function txt917(n){return ((n&&n.textContent)||"").trim().replace(/\s+/g," ")}
function headLabel917(h){
  var s=h.firstElementChild;
  return s?s.textContent.trim():txt917(h).replace(/\d+ 項[▾▴]$/,"").trim();
}
function setLabel917(h,label){
  var s=h.firstElementChild;
  if(s&&s.textContent.trim()!==label)s.textContent=label;
}
function rename917(name,body){
  var heads=[].slice.call(
    body.querySelectorAll(".mmAccHead914,.mmAccHead915"));
  heads.forEach(function(h,idx){
    var label=headLabel917(h);
    var wrap=h.nextElementSibling;
    var content=wrap?txt917(wrap):"";
    var next=null;
    if(/^ℹ️ 說明／之後解鎖/.test(label))next="ℹ️ 說明";
    else if(/屬性分配/.test(label)&&/背景音樂/.test(content)&&/音效/.test(content))
      next="🎧 聲音設定";
    else if(label==="設定"&&/自動攻擊/.test(content))
      next="⚙️ 自動攻擊／音樂";
    else if(name==="bag")
      next=/材料/.test(content)&&/強化石/.test(content)?"🧰 材料":"🎒 藥水／蛋／強化";
    else if(name==="fashion"){
      if(/你嘅金幣|預覽/.test(content))next="👗 預覽／分類／染色";
      else if(/賭神禮帽/.test(content))next="🎩 賭神禮帽／說明";
      else if(/夢夢皇冠|星塵祭髮飾/.test(content))next="👑 高級帽飾";
      else next="🎩 帽飾（製作）";
    }
    else if(name==="stall"){
      if(/開攤/.test(content))next="🧰 材料／開攤";
      else if(/攤檔|睇貨/.test(content))next="🏪 城鎮攤檔";
      else next="🧺 我嘅貨品";
    }
    else if(name==="goals"&&/全部目標/.test(label)){
      var gm=label.match(/第(\d+)組/);
      next="🎯 目標 · 第"+(gm?gm[1]:"?")+"組";
    }
    else if(name==="rank"){
      if(/概覽／更多/.test(label))next="🌍 全服排名說明";
      else if(/連唔到伺服器/.test(label))next="⚠️ 離線提示／重新載入";
    }
    else if(name==="life"&&/概覽／更多/.test(label))next="🎣 釣魚說明";
    else if(name==="ui"){
      if(/角色大小/.test(label))next="🧍 角色大小／視野";
      else if(/社交與資訊（2）/.test(label))next="🌌 開場動畫／清爽畫面";
      else if(label==="畫面顯示")next="🏷️ 名牌／招牌／裝飾";
    }
    else if(name==="home"&&/家園人氣/.test(label)&&/第\d+組/.test(label))
      next="🏠 家園人氣／獎勵";
    else if(name==="season"&&label==="畫面設定")next="🎬 特效／震屏";
    else if(name==="workshop"&&/^工具（/.test(label))next="🧰 放置工具";
    else if(name==="tree"&&/四轉之路/.test(label))next="🌌 四轉之路（Lv.50）";
    else if(name==="audio")next="🎧 音樂／音效／環境聲";
    else if(name==="tactics"&&/概覽／更多/.test(label))next="ℹ️ 玩法說明";
    else if(/人氣 \d+ · 稱號/.test(content)&&!/人氣獎勵（人氣/.test(label))next="🏠 人氣獎勵 · 第2組";
    else if(/^PIN（/.test(label))next="🔐 PIN／帳戶密碼";
    else if(/^第\d+組：/.test(label)){
      var dm=label.match(/^第(\d+)組：(.{0,14})/);
      next=(name==="dungeon"?"🏰 副本":"📋 分區")+" · 第"+dm[1]+"組";
    }
    else if(/ · 第\d+組：/.test(label))
      next=label.replace(/ · 第(\d+)組：.*/," · 第$1組");
    if(next)setLabel917(h,next);
  });
  /* duplicate identical heads get a clear suffix */
  var seen={};
  heads.forEach(function(h){
    var l=headLabel917(h);
    if(seen[l]){seen[l]++;setLabel917(h,l+"（"+seen[l]+"）")}
    else seen[l]=1;
  });
}

/* ================= chips: one row, codepoint-safe ================= */
var CHIP917={
  "ℹ️ 說明":"說明","ℹ️ 玩法說明":"玩法","📊 能力數值":"能力","⚙️ 自動攻擊／音樂":"自動攻擊",
  "🎧 聲音設定":"聲音","玩家檔案":"檔案","🌟 二次轉職 / 👗 外觀 / 🏠 家園":"轉職外觀",
  "⚡ 能量":"能量","🧭 職業分層":"職業","🧰 放置工具":"工具",
  "怪物種類":"怪物","📥 匯入朋友嘅副本碼":"匯入碼","📥 已匯入副本":"已匯入",
  "✏️ 編輯器（副本名／主題）":"編輯器",
  "🏅 排位賽季（2026年12月賽季）":"排位","2v2組隊戰棋":"2v2",
  "👀 觀戰":"觀戰","戰棋排行榜":"排行","🎓 教學同 AI 練習（即刻玩得）":"教學",
  "🃏 技能牌組設定":"牌組","技能池":"技能","真人戰棋PK":"PK",
  "🎬 戰鬥特效":"特效","🏷️ 名牌／招牌／裝飾":"名牌招牌",
  "🧍 角色大小／視野":"角色大小","收起／展開說明":"收起說明",
  "角色與戰鬥":"角色戰鬥","控制掣":"控制掣","社交與資訊":"社交資訊",
  "🌌 開場動畫／清爽畫面":"開場動畫","🌍 持久世界／連線":"持久世界",
  "自己開房間（做房主）":"開房間","朋友畀咗房號你？輸入 6 位數字入房":"入房間",
  "戰棋PK（兩步回合）":"戰棋PK","組隊":"組隊","房間成員":"房間成員",
  "🛋️ 傢俬商店 / 我嘅傢俬":"傢俬","🪵 地板":"地板",
  "🌱 花園種子（去小屋㩒田地種植，淋水加速，成熟收穫":"花園種子",
  "邀請朋友嚟小屋":"邀請朋友","留言簿（0）":"留言簿","🏠 家園人氣／獎勵":"家園人氣",
  "🎫 賽季通行證（免費）":"通行證","今日賽季任務":"今日任務",
  "祭典小遊戲（皇城廣場都有攤位）":"祭典遊戲","⭐ 星塵兌換（你有 0 粒）":"星塵兌換",
  "賽季排行榜（房間）":"賽季排行","戰團賽季聯賽（房間）":"戰團聯賽",
  "🎬 特效／震屏":"特效震屏","🎒 藥水／蛋／強化":"藥水蛋","🧰 材料":"材料",
  "👗 預覽／分類／染色":"預覽染色","🎩 帽飾（製作）":"帽飾製作",
  "👑 高級帽飾":"高級帽飾","🎩 賭神禮帽／說明":"賭神禮帽",
  "🌍 全服排名說明":"全服說明","⚠️ 離線提示／重新載入":"離線提示",
  "📊 你嘅個人最佳":"個人最佳","🧺 我嘅貨品":"我嘅貨品",
  "🧰 材料／開攤":"材料開攤","🏪 城鎮攤檔":"城鎮攤檔",
  "🎣 釣魚說明":"釣魚說明","🔐 PIN／帳戶密碼":"PIN","拋竿釣魚（要去星之湖/流星之河）":"拋竿釣魚",
  "🐟 魚類圖鑑（釣到 0 條）":"魚類圖鑑"
};
function shortChip917(label){
  if(CHIP917[label])return CHIP917[label];
  var t=String(label||"").replace(/（[^）]*）/g,"").replace(/\([^)]*\)/g,"")
    .replace(/^[^\p{L}\p{N}]+/u,"").trim();
  var m=t.match(/^(目標|副本|分區|圖鑑收集) · 第(\d+)組/);
  if(m)return (t.indexOf("目標")>=0?"目標":t.indexOf("副本")>=0?"副本":
    t.indexOf("圖鑑")>=0?"圖鑑":"分區")+m[2];
  var chars=Array.from(t.replace(/\s+/g,""));
  if(chars.length>5)t=chars.slice(0,5).join("");
  return t||"分區";
}
function rebuildChips917(body){
  var heads=[].slice.call(
    body.querySelectorAll(".mmAccHead914,.mmAccHead915"));
  var old=el("mmAccChips915");
  if(heads.length<2){if(old)old.remove();return}
  var chips=document.createElement("div");chips.id="mmAccChips915";
  if(heads.length>9)chips.className="mm917Many";
  chips.setAttribute("aria-label","跳去分區");
  var used={};
  heads.forEach(function(h){
    var label=shortChip917(headLabel917(h));
    if(used[label]){used[label]++;label=label+used[label]}
    else used[label]=1;
    var c=document.createElement("button");c.type="button";
    c.textContent="↪ "+label;
    c.title="跳去「"+headLabel917(h)+"」分區";
    c.setAttribute("aria-label",c.title);
    c.addEventListener("click",function(){
      safe(function(){
        var w=h.nextElementSibling;
        if(w&&w.style.display==="none")h.click();
        h.scrollIntoView({block:"start"});
      });
    });
    chips.appendChild(c);
  });
  var h2=body.querySelector(":scope > h2");
  var filter=body.querySelector("#mmPanelFilter913,#mmPanelFilter912");
  var anchor=filter||h2;
  if(old)old.remove();
  if(anchor&&anchor.nextSibling)body.insertBefore(chips,anchor.nextSibling);
  else body.insertBefore(chips,body.firstChild);
}

/* ================= fold leftovers that eat first screen ======== */
function fold917(items,label){
  if(!items.length||!items[0].parentNode)return null;
  if(items.some(function(n){return n.dataset&&n.dataset.mm917}))return null;
  var wrap=document.createElement("div");wrap.className="mmAccBody915";
  wrap.style.display="none";
  var count=items.reduce(function(a,n){
    return a+Math.max(1,n.querySelectorAll?n.querySelectorAll("button").length:0);
  },0);
  var head=document.createElement("button");
  head.type="button";head.className="mmAccHead915";
  head.innerHTML="<span></span><span class=\"mmAccMeta915\"></span>";
  head.firstChild.textContent=label;
  head.lastChild.textContent=count+" 項 ▾";
  items[0].parentNode.insertBefore(head,items[0]);
  items[0].parentNode.insertBefore(wrap,items[0]);
  items.forEach(function(n){wrap.appendChild(n);if(n.dataset)n.dataset.mm917="1"});
  head.addEventListener("click",function(){
    var open=wrap.style.display!=="none";
    wrap.style.display=open?"none":"block";
    head.lastChild.textContent=count+" 項 "+(open?"▾":"▴");
    if(!open)safe(function(){head.scrollIntoView({block:"start"})});
  });
  return head;
}
function visible917(n){
  if(!n||n.nodeType!==1)return false;
  var s=getComputedStyle(n);
  return s.display!=="none"&&s.visibility!=="hidden"&&
    n.getBoundingClientRect().height>0;
}
function mergeCodex917(body){
  var heads=[].slice.call(body.querySelectorAll(
    ".mmAccHead914,.mmAccHead915")).filter(function(h){
      return /^圖鑑收集 · 第\d+組/.test(headLabel917(h))});
  if(heads.length<2)return;
  var first=heads[0],firstWrap=first.nextElementSibling;
  if(!firstWrap)return;
  var total=0;
  heads.forEach(function(h){
    var meta=h.querySelector(".mmAccMeta914,.mmAccMeta915");
    var m=meta&&meta.textContent.match(/(\d+) 項/);
    if(m)total+=parseInt(m[1],10);
    if(h===first)return;
    var w=h.nextElementSibling;
    if(w){while(w.firstChild)firstWrap.appendChild(w.firstChild);w.remove()}
    h.remove();
  });
  setLabel917(first,"📖 圖鑑收集（全部）");
  var fm=first.querySelector(".mmAccMeta914,.mmAccMeta915");
  if(fm)fm.textContent=total+" 項 "+
    (firstWrap.style.display!=="none"?"▴":"▾");
}
function foldLeftovers917(name,body){
  if(name==="codex")mergeCodex917(body);
  if(name==="ui"){
    var set=el("v2943Settings");
    if(set&&visible917(set)&&!(set.dataset&&set.dataset.mm917))
      fold917([set],"🏷️ 名牌／招牌／裝飾");
  }
  if(name==="season"){
    var kids2=[].slice.call(body.children),items2=[],on=false;
    for(var i2=0;i2<kids2.length;i2++){
      var n2=kids2[i2];
      if(!on&&n2.classList&&n2.classList.contains("lbl")&&/祭典小遊戲/.test(txt917(n2)))on=true;
      if(on){
        if(n2.classList&&(n2.classList.contains("mmAccHead914")||
           n2.classList.contains("mmAccHead915")))break;
        if(visible917(n2)||n2.id==="v12MiniBox")items2.push(n2);
      }
    }
    if(items2.length)fold917(items2,"🎪 祭典小遊戲");
  }
  if(name==="tactics"){
    var notes=[].slice.call(body.children).filter(function(n){
      return n.classList&&n.classList.contains("note")&&visible917(n)&&
        !(n.dataset&&n.dataset.mm917)});
    if(notes.length)fold917(notes,"ℹ️ 玩法說明");
  }
  if(name==="workshop"){
    var kids=[].slice.call(body.children),items=[],started=false;
    for(var i=0;i<kids.length;i++){
      var n=kids[i],t=txt917(n);
      if(!started&&n.classList&&n.classList.contains("lbl")&&/編輯器/.test(t))
        started=true;
      if(started){
        if(n.classList&&(n.classList.contains("mmAccHead914")||
           n.classList.contains("mmAccHead915")))break;
        if(visible917(n))items.push(n);
      }
    }
    if(items.length)fold917(items,"✏️ 編輯器（副本名／主題）");
  }
}

function process917(name){
  safe(function(){
    var body=el("panelBody"),panel=el("panel");
    if(!body||!panel)return;
    if(body.querySelector(".v291DlgBtns"))return;
    if(panel.getBoundingClientRect().height<50)return;
    var query="";
    var input=body.querySelector(
      "#mmPanelFilter913 input,#mmPanelFilter912 input,#mmNavTools99 input");
    if(input)query=(input.value||"").trim();
    if(!query)foldLeftovers917(name,body);
    rename917(name,body);
    var heads=body.querySelectorAll(".mmAccHead914,.mmAccHead915");
    body.classList.toggle("mm917Grid",heads.length>=2);
    rebuildChips917(body);
  });
}
if(typeof openPanel==="function"){
  var _open917=openPanel;
  var gateSeq=0;
  openPanel=function(name,html){
    var seq=++gateSeq;
    var panel=el("panel");
    if(panel)panel.classList.add("mm917Settling");
    var r=_open917(name,html);
    var body=el("panelBody");
    if(body&&body.querySelector(".v291DlgBtns")){
      if(panel)panel.classList.remove("mm917Settling");
      return r;
    }
    process917(name);
    var snap=function(){
      var b=el("panelBody"),p=el("panel");
      return b&&p?p.scrollHeight+"/"+b.children.length+"/"+
        b.querySelectorAll(".mmAccHead914,.mmAccHead915").length:"";
    };
    var last=snap(),stable=0,elapsed=0;
    var tick=function(){
      if(seq!==gateSeq)return;
      process917(name);
      elapsed+=110;
      var now=snap();
      if(now===last)stable++;else{stable=0;last=now}
      if((stable>=2&&elapsed>=220)||elapsed>=880){
        if(panel)panel.classList.remove("mm917Settling");
        safe(function(){if(panel)panel.scrollTop=0});
      }else setTimeout(tick,110);
    };
    setTimeout(tick,110);
    return r;
  };
}
audit.items.panels=true;
audit.items.labels=true;
audit.hudPct=function(){
  if(window.__mm29915&&__mm29915.hudPct)return __mm29915.hudPct();
  return null;
};
})();
