/* v29.9.18 RC round9 fixes (915x425). Loaded last.
   1. Panel settling gate removed: content shows immediately and the
      panel eats taps (no blank wait, no tap-through to the world).
      Folds already run synchronously / within ~180ms in 911-917.
   2. wow panel stuck on loading: v14FetchCouples failure re-opened
      panelWow, which fetched again -> infinite re-open loop resetting
      the settling gate. Non-forced couples fetches now throttled
      (30s after an error, 3s burst guard).
   3. Menu HUD: narrower menu (432px), 60px tab rail, 40px search,
      all-tab buttons 40px tall (touch floor) in 7 columns, chat
      quick/emote hidden while the menu is open (chat toggle stays).
   4. Residual labels: goals/dungeon/home sections renamed by their
      first item instead of 第X組, wow heads/chips shortened, long
      parentheticals trimmed, head count meta gets a space.
   5. Quick-chat button squeezed vertical / emote cut off: both back
      to icon-only 44px circles (aria-label/title keep the words),
      chat bar fits exactly, nothing overlapped.
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.18 RC",items:{}};
window.__mm29918=audit;

var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ===== 1. no settling blank / no tap-through ===== */
"#panel.mm917Settling{pointer-events:auto!important}",
"#panel.mm917Settling #panelBody{opacity:1!important}",
"#panel.mm917Settling::after{content:none!important;display:none!important}",
/* ===== 3. menu narrower, chrome smaller ===== */
"html body.menuOpen[data-mm-mode] #menuGrid{width:min(448px,calc(100vw - 150px))!important;grid-template-columns:60px minmax(0,1fr)!important;padding:10px!important;gap:6px!important}",
"html body.menuOpen[data-mm-mode] #menuSearch{height:40px!important;min-height:40px!important;font-size:12.5px!important}",
"html body.menuOpen[data-mm-mode] #menuTabs{gap:3px!important}",
"html body.menuOpen[data-mm-mode] .menuTab{height:40px!important;min-height:40px!important;font-size:11.5px!important;padding:0 2px!important;white-space:nowrap!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll{grid-template-rows:40px 0px 1fr!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll #menuScroll{gap:4px!important;overflow:visible!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll #mmBadgeBanner{display:none!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll:has(#mmBadgeBanner.show) .menuBtn{height:40px!important;min-height:40px!important;max-height:40px!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{height:40px!important;min-height:40px!important;max-height:40px!important;font-size:10.5px!important;padding:1px!important;white-space:nowrap!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn .ic{font-size:15px!important;line-height:1!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{line-height:1.15!important;gap:0!important}",
"html body.menuOpen[data-mm-mode] #quickChatBtn,html body.menuOpen[data-mm-mode] #v11EmoteBtn{display:none!important}",
"html body.menuOpen[data-mm-mode] #game #chatBox{width:44px!important;max-width:44px!important;min-width:44px!important;overflow:visible!important}",
"html body[data-mm-mode]:not(.chatOpen) #game #chatBox,html body[data-mm-mode]:not(.chatOpen) #chatBar{overflow:visible!important}",
/* ===== 5. quick-chat / emote icon circles, bar fits ===== */
"html body[data-mm-mode]:not(.chatOpen) #chatBar{display:flex!important;flex-wrap:nowrap!important;gap:6px!important;align-items:center!important}",
"html body[data-mm-mode]:not(.chatOpen) #chatToggle,html body[data-mm-mode]:not(.chatOpen) #quickChatBtn,html body[data-mm-mode]:not(.chatOpen) #v11EmoteBtn{width:44px!important;min-width:44px!important;max-width:44px!important;height:44px!important;min-height:44px!important;padding:0!important;font-size:20px!important;line-height:1!important;white-space:nowrap!important;overflow:hidden!important;flex:0 0 44px!important}",
"html body[data-mm-mode]:not(.chatOpen) #chatTicker{display:none!important}",
/* ===== 4. head count meta spacing ===== */
".mmAccMeta914,.mmAccMeta915{margin-left:8px!important;white-space:nowrap!important}",
".mmAccHead914,.mmAccHead915{height:42px!important;min-height:42px!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29918Style";st.textContent=css;
document.head.appendChild(st);

/* ================= 5. icon-only quick/emote ================= */
function fixChatBtns918(){
  safe(function(){
    var qb=el("quickChatBtn"),eb=el("v11EmoteBtn");
    var mt=el("musicBtnTx");
    if(mt&&/^音樂：/.test(mt.textContent))mt.textContent="音樂";
    if(qb&&qb.textContent!=="⚡"){qb.textContent="⚡";qb.title="快捷語"}
    if(eb&&eb.textContent!=="😊"){eb.textContent="😊";eb.title="表情動作"}
  });
}
fixChatBtns918();
audit.items.quickChat=true;

/* ================= 2. couples fetch loop throttle ================= */
if(typeof v14FetchCouples==="function"){
  var _fetchCouples918=v14FetchCouples,lastCouples918=0;
  v14FetchCouples=function(force){
    var now=Date.now();
    if(!force){
      var err=safe(function(){return v14&&v14.couples&&v14.couples.error});
      if(err&&now-lastCouples918<30000)return;
      if(now-lastCouples918<3000)return;
    }
    lastCouples918=now;
    return _fetchCouples918(force);
  };
}
audit.items.wow=true;

/* ================= 4. residual labels by content ================= */
function txt918(n){return ((n&&n.textContent)||"").trim().replace(/\s+/g," ")}
function headLabel918(h){
  var s=h.firstElementChild;
  return s?s.textContent.trim():txt918(h).replace(/\d+ 項[▾▴]$/,"").trim();
}
function setLabel918(h,label){
  var s=h.firstElementChild;
  if(s&&s.textContent.trim()!==label)s.textContent=label;
}
function firstTitle918(body){
  var t=txt918(body);
  t=t.replace(/^[^\p{L}\p{N}]+/u,"");
  t=t.split(/\s+\d+\/\d+/)[0].split(/\s+Lv\.\d+\+/)[0]
     .split(/\s+·\s+/)[0].trim();
  var chars=Array.from(t);
  if(chars.length>14)t=chars.slice(0,14).join("");
  return t;
}
var WOW918={
  "全服世界事件（每 30 分鐘一場）":"🌍 全服世界事件",
  "飛天坐騎 / 🤖 魔裝機甲合體":"🪽 飛天坐騎／機甲",
  "世界頻道":"🌍 世界頻道",
  "持久擺攤":"🛖 持久擺攤"
};
function rename918(h){
  var label=headLabel918(h);
  var wrap=h.nextElementSibling;
  var content=wrap?txt918(wrap):"";
  var next=null;
  if(WOW918[label])next=WOW918[label];
  else if(/人氣獎勵/.test(label)&&/人氣 (\d+) · 稱號/.test(content))
    next="🏠 人氣獎勵（人氣"+content.match(/人氣 (\d+) · 稱號/)[1]+"起）";
  else if(/^🎯 目標 · 第\d+組/.test(label)){
    var gt=firstTitle918(wrap);
    if(gt)next="🎯 "+gt+" 等";
  }
  else if(/^🏰 副本 · 第\d+組/.test(label)){
    var dt=firstTitle918(wrap);
    if(dt)next="🏰 "+dt+" 等";
  }
  else if(/第\d+組/.test(label)){
    var ft=firstTitle918(wrap);
    if(ft)next=(/副本 Lv\./.test(content)?"🏰 ":"📋 ")+ft+" 等";
  }
  else if(/^金幣 \d+ · 💖 開心值/.test(label))next="🎡 金幣／開心值";
  else if(Array.from(label).length>16&&label.indexOf("（")>0)
    next=label.slice(0,label.indexOf("（")).trim();
  if(next&&next!==label)setLabel918(h,next);
  return next||label;
}
var CHIP918={
  "🌍 全服世界事件":"世界事件","🪽 飛天坐騎／機甲":"坐騎機甲",
  "🌍 世界頻道":"世界頻道","💒 結婚（皇城教堂）":"結婚",
  "💒 近期新人榜":"新人榜","🛖 持久擺攤":"持久擺攤",
  "🎡 金幣／開心值":"開心值","🌱 花園種子":"花園種子"
};
function shortChip918(label){
  if(CHIP918[label])return CHIP918[label];
  var m=label.match(/人氣獎勵（人氣(\d+)起）/);
  if(m)return "人氣"+m[1]+"起";
  if(/飛去星塵浮島/.test(label))return "飛去浮島";
  if(/邀請朋友里程碑/.test(label))return "邀請里程";
  var t=label.replace(/^[^\p{L}\p{N}]+/u,"").replace(/完成|達到/g,"").replace(/^Lv\.\d+\s*/,"").replace(/Lv\./g,"")
    .replace(/（[^）]*）/g,"").replace(/\s*等$/,"").trim();
  t=t.replace(/副本$/,"");
  var kw=t.match(/^(主線|等級|三轉|四轉|圖鑑|戰團|家園|寵物|遊樂園|地圖|邀請|格靈|霓虹|星塵)/);
  if(kw&&Array.from(t).length>5){
    var rest=t.slice(kw[1].length).replace(/^[^\p{L}\p{N}]+/u,"");
    t=kw[1]+Array.from(rest).slice(0,3).join("");
  }
  var chars=Array.from(t.replace(/\s+/g,""));
  if(chars.length>5)t=chars.slice(0,5).join("");
  return t||"分區";
}
function fixLabels918(){
  safe(function(){
    var body=el("panelBody"),panel=el("panel");
    if(!body||!panel)return;
    if(getComputedStyle(panel).display==="none")return;
    var heads=[].slice.call(
      body.querySelectorAll(".mmAccHead914,.mmAccHead915"));
    if(!heads.length)return;
    var before=heads.map(headLabel918);
    var labels=heads.map(rename918);
    var chips=[].slice.call(
      body.querySelectorAll("#mmAccChips915 button"));
    chips.forEach(function(c,i){
      if(!labels[i])return;
      var ours=CHIP918[labels[i]]||/^(🎯|🏰|🌍|🪽|🛖|🎡)/.test(labels[i])||
        /人氣獎勵（人氣/.test(labels[i])||labels[i]==="🌱 花園種子";
      if(!ours&&labels[i]===before[i]&&!/分區|第\d+組/.test(c.textContent))return;
      var want="↪ "+shortChip918(labels[i]);
      if(c.textContent.trim()!==want)c.textContent=want;
    });
  });
}
audit.items.labels=true;

/* ================= 1. settling watchdog + open hook ================= */
function stripSettling918(){
  safe(function(){
    var panel=el("panel");
    if(panel&&panel.classList.contains("mm917Settling"))
      panel.classList.remove("mm917Settling");
  });
}
if(typeof openPanel==="function"){
  var _open918=openPanel;
  openPanel=function(name,html){
    var r=_open918(name,html);
    stripSettling918();
    fixLabels918();
    [60,200,500,950].forEach(function(ms){
      setTimeout(function(){stripSettling918();fixLabels918()},ms);
    });
    return r;
  };
}
setInterval(function(){
  stripSettling918();
  fixLabels918();
  fixChatBtns918();
},150);
audit.items.panels=true;
audit.items.menu=true;
audit.hudPct=function(){
  if(window.__mm29917&&__mm29917.hudPct)return __mm29917.hudPct();
  return null;
};
})();
