/* v29.9.13 RC round4 fixes (915x425). Loaded last.
   Death menu leak, handles/mute over panel+tactics+result, daily handle,
   HUD counted incl. handles+mute (shrunk HUD, handles on target edges),
   time pill clipped, daily pill one wording everywhere, tactics cards +
   surrender, panel long-scroll drag from buttons, dialogue buttons,
   Lv1 quest chain hidden. Save key/structure unchanged. No formal claim. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.13 RC",items:{}};
window.__mm29913=audit;

var css=[
/* ===== busy / death: handles+mute+function can never show through =====
   (visibility+opacity beat the 90ms inline display:block race in ui-fixes) */
"body.mmBusy913 .mmHandle912,body.mmBusy913 .mmHandle911,body.mmBusy913 #mmMute912{visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
"body.mmDead913 #game #menuBar,body.mmDead913 #game #topRight,body.mmDead913 #game #topLeft,body.mmDead913 #game #chatBox,body.mmDead913 #game #joy,body.mmDead913 #game #btns,body.mmDead913 #game #potRow,body.mmDead913 #game #questTracker,body.mmDead913 #game #v25GoalWrap,body.mmDead913 #game #navBar,body.mmDead913 #game #partyHud,body.mmDead913 #game #bossBar,body.mmDead913 #game #dgBar,body.mmDead913 #mmBadgeReason,body.mmDead913 .mmHandle912,body.mmDead913 .mmHandle911,body.mmDead913 #mmMute912,body.mmDead913 #v25TodayWrap{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
/* ===== collapse-hide classes must beat mode show rules (daily handle) ===== */
"body.mmHideDaily912[data-mm-mode] #mmBadgeReason.show,body.mmHideMenu912[data-mm-mode] #game #menuBar,body.mmHideTopLeft912[data-mm-mode] #game #topLeft,body.mmHideChat912[data-mm-mode] #game #chatBox,body.mmHideJoy912[data-mm-mode] #game #joy,body.mmHideBtns912[data-mm-mode] #game #btns,body.mmHideBtns912[data-mm-mode] #game #potRow,body.mmHideQuest911[data-mm-mode] #game #questTracker,body.mmHideMap911[data-mm-mode] #game #topRight{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
/* handles: 44 hit area, small tab visual, sit on target edge */
".mmHandle912,.mmHandle911{width:44px!important;height:44px!important;z-index:85!important}",
".mmHandle912::before{inset:10px 12px!important;border-radius:8px!important;background:rgba(13,17,48,.78)!important}",
".mmHandle911{background:linear-gradient(rgba(13,17,48,.78),rgba(13,17,48,.78)) center/24px 30px no-repeat!important;border:0!important;border-radius:8px!important;width:44px!important;height:44px!important;box-sizing:border-box!important}",
/* ===== HUD shrink so probe+handles+mute union <=12% city ===== */
"@media (orientation:landscape) and (max-height:520px){",
"body[data-mm-mode] #topLeft{width:168px!important;min-width:168px!important;max-width:168px!important;height:50px!important;top:10px!important;left:10px!important;padding:5px 7px!important;gap:6px!important;box-sizing:border-box!important}",
"body[data-mm-mode] #avatarCv{width:34px!important;height:34px!important;flex:0 0 34px!important}",
"body[data-mm-mode] #topLeft .nm{max-width:104px!important;font-size:13px!important}",
"body[data-mm-mode] #topLeft .bar{width:112px!important;height:10px!important;margin-top:3px!important}",
"body[data-mm-mode] #questTracker{width:200px!important;max-width:200px!important;height:27px!important;top:64px!important;left:10px!important;padding:4px 26px 4px 10px!important;box-sizing:border-box!important}",
"body[data-mm-mode=\"combat\"] #questTracker{width:172px!important;max-width:172px!important}",
"body[data-mm-mode] #topRight{width:118px!important;max-width:118px!important;top:10px!important;right:8px!important;box-sizing:border-box!important}",
"body[data-mm-mode] #topRight #minimap{width:106px!important;height:80px!important;margin-left:auto!important;display:block!important}",
"body[data-mm-mode] #mapName{width:106px!important;max-width:106px!important;font-size:12px!important;padding:3px 5px!important;box-sizing:border-box!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"body[data-mm-mode] #topRight .mmStatusRow{width:118px!important;max-width:118px!important;height:24px!important;margin:3px 0 0 0!important;padding:1px 4px!important;gap:3px!important;font-size:10.5px!important;justify-content:space-between!important;overflow:visible!important;box-sizing:border-box!important;white-space:nowrap!important}",
"body[data-mm-mode] #connPill{width:14px!important;max-width:14px!important;min-width:14px!important;height:20px!important;min-height:20px!important;padding:0!important;overflow:hidden!important;flex:0 0 14px!important}",
"body[data-mm-mode] #goldBox,body[data-mm-mode] #worldChip{font-size:10.5px!important;white-space:nowrap!important;overflow:visible!important;flex:none!important}",
"body[data-mm-mode] #menuBar{top:10px!important;right:136px!important;width:62px!important}",
"body[data-mm-mode] #menuToggleBtn{width:62px!important;height:44px!important;min-height:44px!important;font-size:13px!important;padding:0 4px!important;white-space:nowrap!important}",
"#mmMute912{top:10px!important;right:204px!important;width:44px!important;height:44px!important;font-size:12px!important;font-weight:900!important}",
"body[data-mm-mode] #joy,body[data-mm-mode=\"combat\"] #joy{width:96px!important;height:96px!important;left:12px!important;bottom:12px!important}",
"body[data-mm-mode] #joyKnob{width:44px!important;height:44px!important}",
"body:not(.chatOpen)[data-mm-mode] #chatBox{left:116px!important;bottom:12px!important}",
"body:not(.chatOpen)[data-mm-mode] #chatBar{gap:4px!important}",
"body[data-mm-mode=\"city\"]:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show,body[data-mm-mode=\"combat\"]:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show{left:50%!important;right:auto!important;top:auto!important;bottom:10px!important;transform:translateX(-50%)!important;width:auto!important;max-width:min(250px,44vw)!important;height:auto!important;min-height:44px!important;padding:8px 14px!important;font-size:13px!important;line-height:1.3!important;white-space:normal!important;text-align:center!important;box-sizing:border-box!important}",
"}",
"#mmMute912.mmMuteOn913{background:rgba(16,90,64,.92)!important;border-color:#2ee66b!important}",
"#mmMute912.mmMuteOff913{background:rgba(90,20,40,.92)!important;border-color:#ff8ab5!important}",
/* ===== tactics: head never clips surrender, cards never overlap ===== */
"#v26Head{height:48px!important;min-height:48px!important;padding:2px 8px!important;box-sizing:border-box!important;align-items:center!important;overflow:visible!important}",
"#v26SurrenderBtn{height:44px!important;min-height:44px!important;margin:0!important;align-self:center!important}",
"#v26Panel{overflow-y:auto!important;overflow-x:hidden!important;touch-action:none!important}",
"#v26Panel .v261Cards,#v26Panel .v273PrevGrid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:minmax(104px,auto)!important;align-content:start!important;gap:5px!important}",
"#v26Panel .v273PrevGrid{grid-auto-rows:minmax(86px,auto)!important}",
"#v26Panel .v26Card,#v26Panel .v273Mini{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:3px!important;height:auto!important;min-height:104px!important;padding:6px 7px!important;box-sizing:border-box!important;overflow:visible!important;text-align:left!important}",
"#v26Panel .v26Card .cTop,#v26Panel .v273Mini .mTop{position:static!important;display:flex!important;align-items:center!important;gap:4px!important;padding-right:0!important;min-height:0!important;flex-wrap:nowrap!important}",
"#v26Panel .v26Card .cn,#v26Panel .v273Mini .mName{flex:1 1 auto!important;min-width:0!important;font-size:12.5px!important;line-height:1.25!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important}",
"#v26Panel .v26Card .uses,#v26Panel .v273Mini .mUses{position:static!important;flex:0 0 auto!important;font-size:11.5px!important;padding:1px 6px!important;white-space:nowrap!important}",
"#v26Panel .v26Card .uses b{font-size:14px!important}",
"#v26Panel .v26Card .cFxRow{display:flex!important;align-items:flex-start!important;gap:4px!important}",
"#v26Panel .v26Card .cFx,#v26Panel .v273Mini .mFx{flex:1 1 auto!important;min-width:0!important;font-size:11px!important;line-height:1.3!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important}",
"#v26Panel .v26Card .cBadge{position:static!important;flex:0 0 auto!important;font-size:10.5px!important;padding:1px 5px!important;white-space:nowrap!important}",
"#v26Panel .v26Card .cBot{position:static!important;display:flex!important;align-items:flex-end!important;justify-content:space-between!important;gap:4px!important;padding-bottom:0!important;margin-top:auto!important}",
"#v26Panel .v26Card .cReq{flex:1 1 auto!important;min-width:0!important;font-size:10.5px!important;line-height:1.3!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important}",
"#v26Panel .v26Card .cPrev{position:static!important;flex:0 0 auto!important}",
/* ===== panels: compact rows, full height, drag from anywhere ===== */
"#panel{max-height:calc(100dvh - 12px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:none!important}",
"#panel *:not(input):not(textarea):not(select){touch-action:none!important}",
"#panel input[type=range]{touch-action:pan-x!important}",
"body.mmCompact93 #panel,body.mmAllCompact[data-mm-mode] #panel{height:auto!important;max-height:calc(100dvh - 12px)!important}",
"body.mmTallPanel913.mmDlg93 #panel,body.mmTallPanel913[data-mm-mode] #panel{height:auto!important;max-height:calc(100dvh - 12px)!important;width:min(780px,calc(100vw - 16px))!important}",
"#panelBody .row{padding:6px 8px!important;margin:4px 0!important}",
"#panelBody button{min-height:44px!important}",
"#mmNavTools99 input{min-height:44px!important}",
"#mmNavTools99 button{min-height:44px!important}",
"#mmPanelFilter913{position:sticky;top:0;z-index:6;display:flex;gap:8px;align-items:center;margin:6px 0 10px;padding:7px 8px;background:rgba(13,17,48,.97);border:1.5px solid rgba(150,165,255,.55);border-radius:14px}",
"#mmPanelFilter913 input{flex:1;min-width:0;min-height:44px;border-radius:10px;border:1.5px solid rgba(150,165,255,.6);background:rgba(255,255,255,.08);color:#fff;padding:8px 12px;font-size:14px}",
"#mmPanelFilter913 .mmFilterCount913{font-size:12.5px;font-weight:800;color:#ffe9a8;white-space:nowrap}",
/* ===== dialogue: primary / next / close unmistakable, >=44 ===== */
"body[data-mm-mode] #panelBody button.mmPrimary913,body.mmDlg93 #panelBody>button.mmPrimary913,body.mmAllDialogue[data-mm-mode] #panelBody>button.mmPrimary913{background:linear-gradient(180deg,#2ee66b,#14a86b)!important;color:#fff!important;font-size:16px!important;font-weight:900!important;height:52px!important;min-height:52px!important;border:2px solid #baffd2!important}",
"body[data-mm-mode] #panelBody button.mmNext913,body.mmDlg93 .v291DlgBtns button.mmNext913,body.mmAllDialogue[data-mm-mode] .v291DlgBtns button.mmNext913{background:rgba(255,255,255,.10)!important;color:#dfe5ff!important;border:1.5px solid rgba(170,185,255,.8)!important;font-size:14.5px!important;height:48px!important;min-height:48px!important}",
"body[data-mm-mode] #panelBody button.mmSecondary913,body.mmDlg93 .v291DlgBtns button.mmSecondary913{background:rgba(255,255,255,.10)!important;color:#dfe5ff!important;border:1.5px solid rgba(170,185,255,.8)!important;height:48px!important;min-height:48px!important}",
"body.mmDlg93[data-mm-mode] #panel #panelClose,body.mmAllDialogue[data-mm-mode] #panel #panelClose,body[data-mm-mode] #panel #panelClose{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}",
"#raceChips .chip{min-width:48px!important;min-height:44px!important;height:44px!important}",
"body.chatOpen[data-mm-mode] #chatInput,body.chatOpen[data-mm-mode] #chatSend,body.chatOpen[data-mm-mode] #chatChannel{min-height:44px!important;height:44px!important}"
].join("\n");
var st=document.createElement("style");st.id="mm29913Style";st.textContent=css;
document.head.appendChild(st);

/* ================= busy / death state ================= */
function isDead913(){
  return safe(function(){
    if(typeof v28!=="undefined"&&v28.dead)return true;
    var dv=el("v28Death");return !!(dv&&dv.classList.contains("show"));
  })||false;
}
function isBusy913(){
  return safe(function(){
    if(typeof started==="undefined"||!started)return true;
    if(isDead913())return true;
    if(typeof panelOpen!=="undefined"&&panelOpen)return true;
    var pw=el("panelWrap");
    if(pw&&getComputedStyle(pw).display!=="none"&&pw.getBoundingClientRect().width>0)return true;
    var tw=el("v26Wrap");
    if(tw&&tw.classList.contains("show"))return true;
    if(document.body.classList.contains("menuOpen")||
       document.body.classList.contains("chatOpen"))return true;
    var mode=document.body.dataset.mmMode;
    if(mode==="panel"||mode==="dialogue"||mode==="focus")return true;
    var today=el("v25TodayWrap");
    if(today&&today.classList.contains("show"))return true;
    return false;
  })!==false;
}
function syncBusy913(){
  var dead=isDead913(),busy=isBusy913();
  document.body.classList.toggle("mmDead913",dead);
  document.body.classList.toggle("mmBusy913",busy);
  if(dead){
    ["menuBar","topRight","topLeft","chatBox","joy","btns","potRow",
     "questTracker","v25GoalWrap","navBar","mmBadgeReason","mmMute912"]
    .forEach(function(id){
      var n=el(id);if(n)n.style.setProperty("display","none","important");
    });
    document.body.classList.remove("menuOpen","chatOpen");
  }
  document.querySelectorAll(".mmHandle912,.mmHandle911,#mmMute912")
    .forEach(function(n){
      if(busy){n.style.setProperty("display","none","important");n.dataset.mm913hid="1"}
      else if(n.dataset.mm913hid){n.style.removeProperty("display");delete n.dataset.mm913hid}
    });
  return {dead:dead,busy:busy};
}
setInterval(syncBusy913,70);syncBusy913();
audit.items.deathBusy=true;

/* ================= daily pill: one wording, every map, instantly ================= */
var DAILY_TXT913="🎁 今日獎勵可領 · 㩒我去領";
function canonicalDaily913(){
  var d=el("mmBadgeReason");if(!d||!d.textContent)return;
  var t=d.textContent;
  if(/獎勵|登入|今日/.test(t)){
    if(t!==DAILY_TXT913)d.textContent=DAILY_TXT913;
    if(d.title!=="㩒一下直接開每日面板領獎")d.title="㩒一下直接開每日面板領獎";
  }else{
    var nt=t.replace(/^🔴\s*/,"🔴 ").replace(/\s*·\s*☰.*清$/," · 㩒我去清")
             .replace(/\s*·\s*㩒我去「.*」清$/," · 㩒我去清");
    if(nt!==t)d.textContent=nt;
  }
}
safe(function(){
  var d=el("mmBadgeReason");if(!d)return;
  new MutationObserver(function(){canonicalDaily913()})
    .observe(d,{childList:true,characterData:true,subtree:true});
  canonicalDaily913();
});
setInterval(canonicalDaily913,160);
/* non-daily reasons open the menu, not the daily panel (capture on document
   runs before the target handlers registered by earlier layers) */
document.addEventListener("click",function(e){
  var d=el("mmBadgeReason");
  if(!d||e.target!==d)return;
  if(/今日獎勵/.test(d.textContent))return; /* daily: earlier handler opens daily */
  e.stopPropagation();e.preventDefault();
  safe(function(){if(typeof setMenuOpen==="function")setMenuOpen(true)});
},true);
audit.items.daily=true;

/* ================= handles on target edges + mute label ================= */
var HANDLE913=[
  {id:"mmHandle912_topLeft",target:"topLeft",hide:"mmHideTopLeft912",side:"left",dx:-8,dy:0,edgeY:8},
  {id:"mmHandleQuest",target:"questTracker",hide:"mmHideQuest911",side:"left",dx:-8,dy:-14,edgeY:50},
  {id:"mmHandle912_joy",target:"joy",hide:"mmHideJoy912",side:"left",dx:-8,dy:-13,edgeY:324},
  {id:"mmHandle912_daily",target:"mmBadgeReason",hide:"mmHideDaily912",side:"left",dx:0,dy:0,edgeY:373},
  {id:"mmHandleMap",target:"topRight",hide:"mmHideMap911",side:"right",dx:-32,dy:22,edgeY:30},
  {id:"mmHandle912_menu",target:"menuBar",hide:"mmHideMenu912",side:"right",dx:0,dy:0,edgeY:8},
  {id:"mmHandle912_chat",target:"chatBox",hide:"mmHideChat912",side:"left",dx:-24,dy:0,edgeY:373},
  {id:"mmHandle912_btns",target:"btns",hide:"mmHideBtns912",side:"right",dx:-30,dy:0,edgeY:300}
];
function placeHandles913(){
  if(isBusy913())return;
  HANDLE913.forEach(function(g){
    var b=el(g.id);if(!b)return;
    var hidden=document.body.classList.contains(g.hide);
    var t=el(g.target);
    var r=(t&&!hidden)?t.getBoundingClientRect():null;
    var x,y;
    if(r&&r.width>0){
      x=(g.side==="left"?r.left:r.right)+g.dx;
      y=r.top+g.dy;
    }else if(hidden){
      x=g.side==="left"?0:innerWidth-32;
      y=g.edgeY;
    }else return; /* target momentarily rect-less: keep last spot, no overlap jump */
    x=Math.max(0,Math.min(innerWidth-32,x));
    y=Math.max(0,Math.min(innerHeight-44,y));
    b.style.setProperty("left",x+"px","important");b.style.setProperty("right","auto","important");b.style.setProperty("top",y+"px","important");
  });
  var mute=el("mmMute912");
  if(mute){
    var on=safe(function(){return typeof musicOn==="function"?musicOn():true});
    var txt=on?"🎵開":"🔇關";
    if(mute.textContent!==txt)mute.textContent=txt;
    mute.classList.toggle("mmMuteOn913",!!on);
    mute.classList.toggle("mmMuteOff913",!on);
    mute.title=on?"音樂開緊 · 㩒一下靜音":"音樂靜音中 · 㩒一下開返";
    mute.setAttribute("aria-label",mute.title);
  }
}
setInterval(placeHandles913,60);placeHandles913();
/* older layers write inline !important width/right every 90ms; win the race
   deterministically with a style observer (guarded, no loop) */
function enforceLayout913(){
  if(!(innerWidth>innerHeight&&innerHeight<=520))return;
  var tl=el("topLeft");
  if(tl&&tl.style.width!=="156px")tl.style.setProperty("width","156px","important"); /* v29.9.15 round6 */
  var mb=el("menuBar");
  if(mb){
    if(mb.style.right!=="144px")mb.style.setProperty("right","144px","important");
    if(mb.style.top!=="8px")mb.style.setProperty("top","8px","important");
    if(mb.style.width!=="48px")mb.style.setProperty("width","48px","important");
  }
  var mute=el("mmMute912");
  if(mute){
    if(mute.style.right!=="200px")mute.style.setProperty("right","200px","important");
    if(mute.style.top!=="8px")mute.style.setProperty("top","8px","important");
  }
  var po=(typeof panelOpen!=="undefined")?panelOpen:"";
  document.body.classList.toggle("mmTallPanel913",po==="park"||po==="wow");
}
safe(function(){
  var obs=new MutationObserver(function(){enforceLayout913()});
  ["topLeft","menuBar","mmMute912"].forEach(function(id){
    var n=el(id);if(n)obs.observe(n,{attributes:true,attributeFilter:["style"]});
  });
});
setInterval(enforceLayout913,300);enforceLayout913();
audit.items.handlesHud=true;

/* HUD probe incl. handles+mute (union area, old probe elements + extras) */
audit.hudPct=function(){
  var vis=function(e){
    if(!e)return false;
    var s=getComputedStyle(e),r=e.getBoundingClientRect();
    return s.display!=="none"&&s.visibility!=="hidden"&&+s.opacity>0.05&&
      r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
  };
  var els=[].slice.call(document.querySelectorAll(
    "#game button,#game input,#topLeft,#topRight,#questTracker,#minimap,#chatBox,#panel,#menuBar,#toast,#connPill,#goldBox,#mapName,#bossBar,#dgBar,#navBar,#partyHud,.mmHandle912,.mmHandle911,#mmMute912"))
    .filter(vis);
  var top=els.filter(function(e){
    return !els.some(function(o){return o!==e&&o.contains(e)})});
  var grid=new Uint8Array(innerWidth*innerHeight),area=0;
  var rects=top.map(function(e){
    var r=e.getBoundingClientRect();
    var x1=Math.max(0,Math.round(r.left)),x2=Math.min(innerWidth,Math.round(r.right));
    var y1=Math.max(0,Math.round(r.top)),y2=Math.min(innerHeight,Math.round(r.bottom));
    for(var y=y1;y<y2;y++)for(var x=x1;x<x2;x++){
      var k=y*innerWidth+x;if(!grid[k]){grid[k]=1;area++}
    }
    return {id:e.id||String(e.className).slice(0,20),l:x1,t:y1,r:x2,b:y2};
  });
  return {area:area,pct:+(100*area/(innerWidth*innerHeight)).toFixed(2),rects:rects};
};

/* ================= panel enhance: filter all long, Lv1, dialogue ================= */
function panelFilter913(name,body){
  safe(function(){
    if(el("mmPanelFilter913")||el("mmPanelFilter912"))return;
    if(name==="nav")return; /* nav has its own search + category chips */
    var items=[].slice.call(body.querySelectorAll(
      ":scope > .row, :scope > button, :scope > div > .row, :scope > div > button"));
    if(items.length<10){
      items=[].slice.call(body.querySelectorAll(":scope > div > div"))
        .filter(function(c){return c.textContent.trim().length>2});
    }
    if(items.length<10)return;
    var bar=document.createElement("div");bar.id="mmPanelFilter913";
    bar.innerHTML='<input type="search" placeholder="🔍 打字即刻搵，唔使捲到尾" aria-label="篩選面板內容">'+
      '<span class="mmFilterCount913"></span>';
    var h2=body.querySelector("h2");
    if(h2&&h2.nextSibling)body.insertBefore(bar,h2.nextSibling);
    else body.insertBefore(bar,body.firstChild);
    var input=bar.querySelector("input"),count=bar.querySelector(".mmFilterCount913");
    function apply(){
      var q=(input.value||"").trim(),shown=0;
      items.forEach(function(c){
        var hit=!q||c.textContent.indexOf(q)>=0;
        c.style.display=hit?"":"none";if(hit)shown++;
      });
      count.textContent=q?("搵到 "+shown+" 項"):("共 "+items.length+" 項 · 可拖捲");
    }
    input.addEventListener("input",apply);apply();
  });
}
function lv1Chain913(name,body){
  safe(function(){
    var lv=(typeof P!=="undefined"&&P)?P.lv:1;
    if(name!=="quest"||lv>=10)return;
    var hid=0;
    body.querySelectorAll("[data-v295-quest]").forEach(function(n){
      n.style.display="none";hid++;
      var nx=n.nextElementSibling;
      if(nx&&nx.classList.contains("row")&&/Lv1[0-9]|職業試煉|EXP/.test(nx.textContent)){
        nx.style.display="none";hid++;
      }
    });
    body.querySelectorAll(".lbl,.row").forEach(function(n){
      if(/Lv10–22 任務鏈|Lv10「/.test(n.textContent)&&n.style.display!=="none"){
        n.style.display="none";hid++;
      }
    });
    if(hid&&!body.querySelector(".mmLvChain913")){
      var d=document.createElement("div");d.className="note mmLvChain913";
      d.textContent="🔒 Lv10 先開職業試煉任務鏈，到時會自動出現，唔使而家睇。";
      body.appendChild(d);
    }
  });
}
function dialogueBtns913(body){
  safe(function(){
    body.querySelectorAll("button").forEach(function(b){
      var t=b.textContent.trim();
      if(/^(接受任務|接受|領取獎勵|🎁 領取|收下|確認出招)/.test(t)){
        b.classList.add("mmPrimary913");b.classList.remove("mmNext913","mmSecondary913");
      }else if(/^(下一句|講完)/.test(t)){
        b.classList.add("mmNext913");b.classList.remove("mmPrimary913");
      }else if(/^(知道|拜拜|關閉|多謝|唔使)/.test(t)){
        b.classList.add("mmSecondary913");b.classList.remove("mmPrimary913");
      }
    });
  });
}
function tacticsLobby913(name,body){
  safe(function(){
    if(name!=="tactics")return;
    body.querySelectorAll(".note,.dim").forEach(function(n){
      var t=n.textContent;
      var nt=t.replace(/(排位\/真人對局每回合)+/g,"排位/真人對局每回合")
              .replace(/（AI\s*練習同教學唔限時）\s*（(?:AI\s*練習同教學|教學)唔限時）/g,"（AI練習同教學唔限時）")
              .replace(/（教學唔限時）\s*（AI\s*練習同教學唔限時）/g,"（AI練習同教學唔限時）");
      if(nt!==t)n.textContent=nt;
    });
  });
}
function panelEnhance913(name){
  safe(function(){
    var body=el("panelBody");if(!body)return;
    /* exp-bank note only where it is relevant */
    if(["quest","char","daily"].indexOf(name)<0){
      body.querySelectorAll(".mmBankNote912").forEach(function(n){n.remove()});
    }
    lv1Chain913(name,body);
    dialogueBtns913(body);
    tacticsLobby913(name,body);
    panelFilter913(name,body);
  });
}
if(typeof openPanel==="function"){
  var _open913=openPanel;
  openPanel=function(name,html){
    var r=_open913(name,html);
    panelEnhance913(name);
    setTimeout(function(){panelEnhance913(name)},100);
    setTimeout(function(){panelEnhance913(name)},360);
    return r;
  };
}
audit.items.panels=true;

/* ================= drag-scroll from buttons/rows (panel + tactics) ===== */
safe(function(){
  ["panel","v26Panel"].forEach(function(id){
    var sc=el(id);if(!sc||sc.dataset.mmDrag913)return;
    sc.dataset.mmDrag913="1";
    var startY=0,startTop=0,dragging=false,moved=false,movedAt=0,pid=null;
    sc.addEventListener("pointerdown",function(e){
      if(e.target.closest&&e.target.closest("input,textarea,select"))return;
      startY=e.clientY;startTop=sc.scrollTop;dragging=true;moved=false;pid=e.pointerId;
    });
    sc.addEventListener("pointermove",function(e){
      if(!dragging||e.pointerId!==pid)return;
      var dy=e.clientY-startY;
      if(Math.abs(dy)>8){moved=true;movedAt=Date.now()}
      if(moved){sc.scrollTop=startTop-dy;e.preventDefault()}
    });
    function end(e){
      if(e.pointerId!==pid)return;
      dragging=false;pid=null;
      setTimeout(function(){moved=false},420);
    }
    sc.addEventListener("pointerup",end);
    sc.addEventListener("pointercancel",end);
    sc.addEventListener("click",function(e){
      if(moved&&Date.now()-movedAt<460){
        e.stopPropagation();e.preventDefault();moved=false;
      }
    },true);
  });
  audit.items.drag=true;
});

/* ================= tactics surrender result wording (points fixed in
   game.js: forfeit = +0; here fix any stale lose-why text) ================= */
setInterval(function(){
  safe(function(){
    if(typeof panelOpen!=="undefined"&&panelOpen==="tactics"){
      var b=el("panelBody");
      if(b)b.querySelectorAll(".note,.dim,div").forEach(function(n){
        if(n.children.length>0)return;
        var t=n.textContent;
        var nt=t.replace(/(排位\/真人對局每回合)+/g,"排位/真人對局每回合")
                .replace(/（AI\s*練習同教學唔限時）\s*（(?:AI\s*練習同教學|教學)唔限時）/g,"（AI練習同教學唔限時）");
        if(nt!==t)n.textContent=nt;
      });
    }
    var m=(typeof v26!=="undefined")?v26.battle:null;
    if(!m||m.phase!=="result"||!m.result||m.result.reason!=="forfeit")return;
    var panel=el("v26Panel");if(!panel)return;
    var why=panel.querySelector(".v292LoseWhy");
    if(why&&!/主動投降/.test(why.textContent)){
      var hero=safe(function(){return v26MyUnit(m)});
      var hp=hero?Math.max(0,Math.round(hero.hp))+"/"+Math.round(hero.maxHp):"";
      why.innerHTML="<b>點解輸：</b>你主動投降咗呢場戰棋"+
        (hp?("（投降嗰陣血量 "+hp+"，唔係俾人打到零）"):"")+
        "。<br><b>下次建議：</b>紅格危險區唔好企，留一張防禦/護盾俾大招回合。" +
        "投降唔扣經驗金幣，PK積分 +0，唔會俾人刷分。";
    }
    if(m.result.rewardText&&/PK積分 \+[1-9]/.test(m.result.rewardText)){
      m.result.rewardText=m.result.rewardText.replace(/PK積分 \+\d+/,"PK積分 +0");
    }
  });
},400);
audit.items.tactics=true;
})();
