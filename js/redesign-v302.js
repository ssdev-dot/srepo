/* 夢夢Online 全面重新設計 v302：面板頭/選單頭/創角說明/狀態同步，保留原版系統存檔連線 */
(function(){
"use strict";
document.body.classList.add("redesign");
function $(id){return document.getElementById(id)}
function assertCssLast(){/* v30.3: 只喺有style/link排後面先搬，避免定時搬link重繪閃 */var l=document.querySelector('link[href*="redesign-v302.css"]');if(!l||!document.body)return;var ss=document.querySelectorAll('link[rel="stylesheet"],style');for(var i=0;i<ss.length;i++){if(ss[i]!==l&&!/(legend-layout|redesign-v302)\.css/.test(ss[i].href||"")&&(l.compareDocumentPosition(ss[i])&Node.DOCUMENT_POSITION_FOLLOWING)){document.body.appendChild(l);return}}}
assertCssLast();setInterval(assertCssLast,900);
/* 入game先顯示側掣 */
setInterval(function(){
  var inGame=(typeof started!=="undefined"&&started)||($("game")&&getComputedStyle($("game")).display!=="none"&&$("title")&&getComputedStyle($("title")).display==="none");
  document.body.classList.toggle("rdInGame",!!inGame);
},400);
/* 創角玩法說明收起，唔阻入game掣 */
var createBox=$("createBox");
if(createBox&&!$("rdHintBtn")){
  var hint=createBox.querySelector(".hint");
  var hb=document.createElement("button");hb.id="rdHintBtn";hb.type="button";hb.textContent="玩法說明 ⌄";
  hb.onclick=function(){var o=createBox.classList.toggle("rdHintOpen");hb.textContent=o?"玩法說明 ⌃":"玩法說明 ⌄";};
  if(hint)createBox.insertBefore(hb,hint);else createBox.appendChild(hb);
}
/* 面板固定頭：標題+收起+關閉，身體獨立捲動 */
var panelInner=document.querySelector("#panel .panelInner"),panelBody=$("panelBody"),panelWrap=$("panelWrap"),panel=$("panel");
var rdTitle=null;
if(panelInner&&panelBody&&!$("rdPanelHead")){
  var head=document.createElement("div");head.id="rdPanelHead";
  rdTitle=document.createElement("div");rdTitle.id="rdPanelTitle";rdTitle.textContent="面板";
  var fold=document.createElement("button");fold.id="rdPanelFold";fold.type="button";fold.textContent="收起";
  fold.onclick=function(){window.__legendPanelFolded=true;panelWrap.style.display="none";var r=$("legendPanelReopen");if(r){r.style.display="block";r.textContent="▶ 展開面板";}};
  head.appendChild(rdTitle);head.appendChild(fold);
  var close=$("panelClose");if(close)head.appendChild(close);
  panelInner.insertBefore(head,panelBody);
  var sh=document.createElement("div");sh.id="rdScrollHint";sh.textContent="⌄ 向下捲睇更多";
  panelInner.appendChild(sh);
  panelBody.addEventListener("scroll",function(){
    var nearEnd=panelBody.scrollTop+panelBody.clientHeight>=panelBody.scrollHeight-8;
    sh.style.visibility=nearEnd?"hidden":"visible";
  },{passive:true});
}
var lastPanel=null,lastHtmlLen=0;
function syncPanel(){
  if(!panelBody||!panelWrap)return;
  var name=(typeof panelOpen!=="undefined"&&panelOpen)||null;
  var h2=panelBody.querySelector(":scope > h2");
  if(h2){h2.classList.add("rdMovedTitle");}
  if(rdTitle&&name){var map={char:"🧑 角色",bag:"🎒 背包",gear:"⚔️ 裝備",tree:"🌳 技能樹",quest:"📜 任務",map:"🗺️ 地圖",online:"🌐 連線／組隊",guild:"🏰 戰團",ui:"🧩 介面設定",npc:"💬 對話",shop:"🛒 商店",tactics:"♟️ 戰棋PK",casino:"🎰 娛樂場",dungeon:"🏰 副本",rank:"🏆 排行榜"};rdTitle.textContent=map[name]||(h2&&h2.textContent.trim())||name;}
  panelWrap.classList.toggle("rdSheet",name==="shop");
  if(panel)panel.dataset.rdPanel=name||"";
  if(name!==lastPanel){lastPanel=name;panelBody.scrollTop=0;}
  if(panel)requestAnimationFrame(function(){panel.classList.toggle("rdScrollable",panelBody.scrollHeight>panelBody.clientHeight+12);});
  /* 右側功能掣高亮當前面板 */
  document.querySelectorAll("#legendSideBtns button[data-legend-panel]").forEach(function(b){
    b.classList.toggle("rdActive",!!name&&b.dataset.legendPanel===name);
  });
}
if(panelBody)new MutationObserver(syncPanel).observe(panelBody,{childList:true});
setInterval(syncPanel,600);
/* 功能選單頭 */
var menuHead=$("menuHead");
if(menuHead&&!$("rdMenuTitle")){
  var mt=document.createElement("div");mt.id="rdMenuTitle";mt.textContent="☰ 功能選單";
  menuHead.insertBefore(mt,menuHead.firstChild);
}
/* 任務追蹤㩒一下導航（配合新擺位操作） */
var qt=$("questTracker");
if(qt&&!qt.dataset.rdBound){qt.dataset.rdBound="1";qt.title="㩒一下自動導航去任務";
  qt.addEventListener("click",function(){if(typeof navigateQuest==="function")navigateQuest();});}
/* 聊天輸入唔觸發遊戲快捷鍵、送出保持聚焦已由legend層做；補Esc收面板/選單 */
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;
  if(typeof panelOpen!=="undefined"&&panelOpen&&typeof closePanel==="function")closePanel();
  else if(document.body.classList.contains("menuOpen")&&typeof setMenuOpen==="function")setMenuOpen(false);
});
window.__redesign={version:"redesign-v302",panels:34};
})();
