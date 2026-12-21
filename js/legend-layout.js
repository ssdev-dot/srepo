/* 夢夢傳說Online 介面擺位/操作/交談移植層：只改擺位同入口，保留原版系統/存檔/連線 */
(function(){
"use strict";
document.body.classList.add("legendLayout");
function $(id){return document.getElementById(id)}
/* 令 legend-layout.css 排喺所有 fixes 注入 style 之後。
   v30.3: 只喺真係有 style/link 排喺佢後面先搬，唔好每800ms搬一次link令成版重繪閃 */
function assertCssLast(){
  if(!document.body)return;
  var link=document.querySelector('link[href*="legend-layout.css"]');
  var rd=document.querySelector('link[href*="redesign-v302.css"]');
  function styleAfter(el){
    if(!el)return false;
    var styles=document.querySelectorAll('link[rel="stylesheet"],style');
    for(var i=0;i<styles.length;i++){
      if(styles[i]!==el&&styles[i]!==link&&styles[i]!==rd&&
         (el.compareDocumentPosition(styles[i])&Node.DOCUMENT_POSITION_FOLLOWING))return true;
    }
    return false;
  }
  if(link&&link.parentNode!==document.body)document.body.appendChild(link);
  if(rd&&styleAfter(rd))document.body.appendChild(rd);
  else if(!rd&&link&&styleAfter(link))document.body.appendChild(link);
}
assertCssLast();setInterval(assertCssLast,800);

/* 左上：摺疊把手＋原版金幣/連線/天氣/線上收入狀態行（傳說 basic 底行 zeny 位置） */
var topLeft=$("topLeft");
if(topLeft&&!$("legendBasicFold")){
  var bf=document.createElement("button");bf.id="legendBasicFold";bf.textContent="−";bf.title="收起/展開角色資訊";
  bf.onclick=function(){var f=document.body.classList.toggle("legendBasicFold");bf.textContent=f?"+":"−";};
  topLeft.appendChild(bf);
  var row=document.createElement("div");row.id="legendStatusRow";topLeft.appendChild(row);
  ["goldBox","connPill","worldChip","v253Pill"].forEach(function(id){var e=$(id);if(e)row.appendChild(e);});
}
/* 右上：小地圖摺疊把手（傳說 miniFold） */
var mapName=$("mapName");
if(mapName&&!$("legendMiniFold")){
  var mf=document.createElement("button");mf.id="legendMiniFold";mf.textContent="−";mf.title="收起/展開小地圖";
  mf.onclick=function(){var f=document.body.classList.toggle("legendMiniFold");mf.textContent=f?"+":"−";};
  mapName.parentNode.appendChild(mf);
}
/* 右側功能掣：傳說 9 個次序跟足，映射原版面板；第10個「功能」開原版完整選單 */
var SIDE=[["狀態","char"],["裝備","gear"],["技能","tree"],["道具","bag"],["組隊","online"],["公會","guild"],["任務","quest"],["地圖","map"],["選項","ui"]];
if(!$("legendSideBtns")){
  var side=document.createElement("div");side.id="legendSideBtns";
  SIDE.forEach(function(pair){
    var b=document.createElement("button");b.textContent=pair[0];b.dataset.legendPanel=pair[1];
    b.onclick=function(){window.__legendPanelFolded=false;var r=$("legendPanelReopen");if(r)r.style.display="none";
      if(typeof setMenuOpen==="function")setMenuOpen(false);
      if(typeof showPanel==="function")showPanel(pair[1]);};
    side.appendChild(b);
  });
  var fb=document.createElement("button");fb.textContent="功能";fb.id="legendMenuBtn";
  var badge=$("menuBadge");if(badge)fb.appendChild(badge);
  fb.onclick=function(){if(typeof setMenuOpen==="function")setMenuOpen(!(typeof uiPrefs!=="undefined"&&uiPrefs.menuOpen));};
  side.appendChild(fb);
  document.body.appendChild(side);
}
/* 聊天頭：💬 聊天＋表情😊❤️⚔️＋快捷語＋摺疊（傳說 chat header） */
var chatBar=$("chatBar");
if(chatBar&&!chatBar.querySelector(".legendChatTitle")){
  var title=document.createElement("b");title.className="legendChatTitle";title.textContent="💬 聊天";
  chatBar.insertBefore(title,chatBar.firstChild);
  ["😊","❤️","⚔️"].forEach(function(emo){
    var b=document.createElement("button");b.className="legendEmo";b.textContent=emo;b.dataset.emote=emo;
    b.onclick=function(){if(typeof deliverChat==="function")deliverChat(emo);};
    chatBar.appendChild(b);
  });
  var quick=$("quickChatBtn");if(quick){quick.textContent="⚡";quick.title="快捷語";chatBar.appendChild(quick);}
  var cf=document.createElement("button");cf.id="legendChatFold";cf.textContent="−";cf.title="收起/展開聊天";
  cf.onclick=function(){var f=document.body.classList.toggle("legendChatFold");cf.textContent=f?"+":"−";};
  chatBar.appendChild(cf);
  var input=$("chatInput");if(input)input.placeholder="輸入訊息，Enter 送出";
}
/* 聊天永遠展開、邊行邊聊；Enter 聚焦/送出後保持聚焦（傳說方式） */
function forceChatOpen(){
  if(typeof uiPrefs!=="undefined"&&!uiPrefs.chatOpen){uiPrefs.chatOpen=true;if(typeof saveUiPrefs==="function")saveUiPrefs();}
  document.body.classList.add("chatOpen");
}
forceChatOpen();setInterval(forceChatOpen,1000);
/* v30.3 修聊天閃：舊層開選單/面板會 closeAllPanels 移除 chatOpen，之前要等 forceChatOpen
   1秒先加返，期間聊天縮細/跳位（真機見閃）。而家入口一開完即刻同步回復，唔等定時器。
   同時守住 chatBox inline display：任何舊定時器寫 display:none（死亡除外）即喺繪製前清除，
   唔俾 ui-fixes 同 fixes-v29911 60-90ms 互搶造成閃爍。 */
function legendDead(){
  try{
    if(typeof v28!=="undefined"&&v28.dead)return true;
    var dv=$("v28Death");return !!(dv&&dv.classList.contains("show"));
  }catch(e){return false}
}
function restoreChatNow(){
  if(legendDead())return;
  forceChatOpen();
  var cb=$("chatBox");
  if(cb&&cb.style.getPropertyValue("display"))cb.style.removeProperty("display");
}
["setMenuOpen","showPanel","openPanel","talkNpc","closePanel"].forEach(function(fn){
  var orig=window[fn];
  if(typeof orig!=="function"||orig.__legendChatGuard)return;
  var wrapped=function(){var r=orig.apply(this,arguments);restoreChatNow();return r};
  wrapped.__legendChatGuard=true;
  window[fn]=wrapped;
});
(function(){
  var cb=$("chatBox");if(!cb||!window.MutationObserver)return;
  new MutationObserver(function(){
    if(!legendDead()&&cb.style.getPropertyValue("display")==="none")cb.style.removeProperty("display");
  }).observe(cb,{attributes:true,attributeFilter:["style"]});
  /* 舊層定時器（ui-fixes mode tick、商店重繪等）會移除 chatOpen，同 forceChatOpen
     每秒互搶令聊天闊度跳。守衛喺 MutationObserver 微任務（繪製前）即刻加返，畫面唔閃。 */
  new MutationObserver(function(){
    if(!legendDead()&&typeof started!=="undefined"&&started&&
       !document.body.classList.contains("chatOpen"))forceChatOpen();
  }).observe(document.body,{attributes:true,attributeFilter:["class"]});
})();
document.addEventListener("keydown",function(e){
  if(e.key==="Enter"&&document.activeElement!==$("chatInput")&&typeof started!=="undefined"&&started){
    var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"))return;
    var ci=$("chatInput");if(ci&&!document.body.classList.contains("legendChatFold"))ci.focus();
  }
});
var chatInput=$("chatInput");
if(chatInput)chatInput.addEventListener("keydown",function(e){
  e.stopPropagation();
  if(e.key==="Enter")setTimeout(function(){chatInput.focus();},30);
});
/* 快捷欄招牌格（傳說 F8 招牌 -> 原版擺攤招牌面板） */
var potRow=$("potRow");
if(potRow&&!$("legendSignBtn")){
  var sb=document.createElement("button");sb.className="potBtn";sb.id="legendSignBtn";sb.textContent="💬 招牌";sb.title="聊天室招牌／擺攤";
  sb.onclick=function(){window.__legendPanelFolded=false;if(typeof showPanel==="function")showPanel("stall");};
  potRow.appendChild(sb);
}
/* 面板收起/展開（傳說 panelFold/panelReopen） */
window.__legendPanelFolded=false;
var panelInner=document.querySelector("#panel .panelInner");
if(panelInner&&!$("legendPanelFold")){
  var pf=document.createElement("button");pf.id="legendPanelFold";pf.textContent="收起";
  pf.onclick=function(){window.__legendPanelFolded=true;$("panelWrap").style.display="none";$("legendPanelReopen").style.display="block";};
  panelInner.appendChild(pf);
  var ro=document.createElement("button");ro.id="legendPanelReopen";ro.textContent="▶ 展開面板";
  ro.onclick=function(){window.__legendPanelFolded=false;ro.style.display="none";$("panelWrap").style.display="flex";};
  document.body.appendChild(ro);
}
document.querySelectorAll(".menuBtn[data-panel]").forEach(function(b){
  b.addEventListener("click",function(){window.__legendPanelFolded=false;var r=$("legendPanelReopen");if(r)r.style.display="none";});
});
/* NPC 對話面板用傳說 dialogue 擺位；其餘面板用右邊 panel 擺位 */
setInterval(function(){
  var w=$("panelWrap");if(!w)return;
  var isDlg=(typeof panelOpen!=="undefined"&&(panelOpen==="npc"||panelOpen==="dialogue"));
  w.classList.toggle("legendDialogue",!!isDlg);
  if(window.__legendPanelFolded&&w.style.display!=="none")w.style.display="none";
},250);
/* 互動掣：行近 NPC/傳送門/怪物先出現，㩒掣互動（傳說 interactBtn 方式） */
var interact=document.createElement("button");interact.id="legendInteractBtn";document.body.appendChild(interact);
var interactTarget=null;
function nearestInteract(){
  if(typeof started==="undefined"||!started||typeof P==="undefined"||!P)return null;
  if(typeof panelOpen!=="undefined"&&panelOpen)return null;
  if(document.body.classList.contains("menuOpen"))return null;
  var best=null,bd=1e9;
  var npcs=(typeof MAPS!=="undefined"&&MAPS[P.map]&&MAPS[P.map].npcs)||[];
  npcs.forEach(function(n){var d=Math.hypot(n.x-P.x,n.y-P.y);if(d<190&&d<bd){bd=d;best={kind:"npc",npc:n,label:"💬 "+n.name};}});
  if(best)return best;
  var portals=(MAPS[P.map]&&MAPS[P.map].portals)||[];
  for(var i=0;i<portals.length;i++){var p=portals[i];var d2=Math.hypot(p[1]-P.x,p[2]-P.y);
    if(d2<170)return{kind:"portal",portal:p,label:"🌀 去"+p[3]};}
  if(typeof monsters!=="undefined")monsters.forEach(function(m){
    if(m.map!==P.map||m.dead)return;var d=Math.hypot(m.x-P.x,m.y-P.y);
    if(d<280&&d<bd){bd=d;best={kind:"monster",mon:m,label:"⚔️ 挑戰 "+(typeof monName==="function"?monName(m):"怪物")};}
  });
  return best;
}
setInterval(function(){
  interactTarget=nearestInteract();
  if(interactTarget){interact.style.display="block";interact.textContent=interactTarget.label;}
  else interact.style.display="none";
},300);
interact.onclick=function(){
  var t=interactTarget;if(!t)return;
  if(t.kind==="npc"&&typeof talkNpc==="function")talkNpc(t.npc);
  else if(t.kind==="portal"){
    var dx=t.portal[1]-P.x,dy=t.portal[2]-P.y,d=Math.hypot(dx,dy)||1;
    if(typeof joyVec!=="undefined"){joyVec.x=dx/d;joyVec.y=dy/d;
      setTimeout(function(){if(typeof joyId!=="undefined"&&joyId===null){joyVec.x=0;joyVec.y=0;}},Math.min(1600,d/215*1000));}
    if(typeof toast==="function")toast("🌀 行入傳送門去"+t.portal[3]);
  }
  else if(t.kind==="monster"){
    if(typeof targetId!=="undefined")targetId=t.mon.id;
    if(typeof autoMove!=="undefined")autoMove=true;
    if(typeof toast==="function")toast("🎯 鎖定 "+(typeof monName==="function"?monName(t.mon):"怪物")+"，行埋去㩒「攻擊」掣開打！");
  }
};
/* 藥水掣俾舊層搬去攻擊區就搬返快捷欄第一格（傳說 F1） */
setInterval(function(){var hp=$("hpPotBtn"),pr=$("potRow");
  if(hp&&pr&&hp.parentNode!==pr)pr.insertBefore(hp,pr.firstChild);},600);
window.__legendLayout={sideButtons:SIDE.map(function(s){return s[0]}),version:"legend-layout-30100"};
})();
