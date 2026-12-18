/* v29.9.10 RC release P0/P1 fixes (915x425 real-play audit). Loaded last.
   Player-facing name stays 全新升級 · 香城進場 (測試版); no formal claim.
   Save key/structure unchanged; only additive backup keys. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.10 RC",items:{}};
window.__mm29910=audit;

/* ================= CSS ================= */
var css=[
/* panels: never overflow horizontally; long panels scroll vertically */
"#panel{max-width:calc(100vw - 14px)!important;box-sizing:border-box!important}",
"#panelBody{overflow-x:hidden!important;min-width:0!important}",
"#panelBody>*{min-width:0!important;max-width:100%!important;box-sizing:border-box!important}",
"#panelBody .row{flex-wrap:wrap!important;min-width:0!important}",
"#panelBody .row>*{min-width:0!important;max-width:100%!important;overflow-wrap:anywhere!important}",
"#panelBody button{max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"#panelBody input,#panelBody select,#panelBody textarea{max-width:100%!important;min-width:0!important;box-sizing:border-box!important}",
"#panelBody.mmNav99{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}",
"#panelBody .flexRow{flex-wrap:wrap!important;min-width:0!important}",
"#panelBody .flexRow>*{min-width:0!important}",
/* ticker: left edge, one short line, never over joystick centre */
"body[data-mm-mode]:not(.chatOpen) #chatTicker.mmShow,body[data-mm-mode]:not(.chatOpen) #chatTicker.v2943Show{left:8px!important;bottom:118px!important;max-width:min(240px,38vw)!important;max-height:34px!important;overflow:hidden!important;white-space:nowrap!important;text-overflow:ellipsis!important;font-size:12px!important;padding:6px 10px!important;pointer-events:none!important}",
/* cloud conflict banner: right edge, persistent until resolved */
"#mmCloudConflict{position:fixed;right:8px;top:176px;z-index:96;width:min(252px,52vw);background:rgba(70,26,8,.96);border:2px solid #ffb03c;border-radius:14px;padding:10px 12px;color:#fff3d6;font-size:13px;line-height:1.45;box-shadow:0 10px 26px rgba(0,0,0,.5)}",
"#mmCloudConflict b{color:#ffd94d}",
"#mmCloudConflict button{display:block;width:100%;min-height:42px;margin-top:8px;border-radius:10px;border:0;font-weight:900;font-size:14px;background:linear-gradient(180deg,#ffd94d,#ffb03c);color:#5b2d00}",
/* corrupt-save rescue on title */
"#mmSaveRescue{margin:10px auto;max-width:min(560px,94vw);background:rgba(70,16,32,.96);border:2px solid #ff5d6c;border-radius:16px;padding:14px 16px;color:#ffe3e8;font-size:14px;line-height:1.55;text-align:left;box-shadow:0 12px 30px rgba(0,0,0,.5)}",
"#mmSaveRescue b{color:#ffd94d}",
"#mmSaveRescue .mmRescueBtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}",
"#mmSaveRescue button{flex:1 1 140px;min-height:46px;border-radius:12px;border:0;font-weight:900;font-size:14px;background:linear-gradient(180deg,#ffd94d,#ffb03c);color:#5b2d00}",
"#mmSaveRescue button.ghost{background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.45)}",
/* HUD shrink at phone landscape: city <=12%, combat <=16% */
"@media (orientation:landscape) and (max-height:520px){",
"body[data-mm-mode] #topRight{width:146px!important;padding:5px 7px!important}",
"body[data-mm-mode] #topRight #minimap{width:132px!important;height:84px!important}",
"body[data-mm-mode] #connPill{font-size:11px!important;padding:3px 7px!important;min-height:24px!important}",
"body[data-mm-mode] #goldBox,#worldChip,#v253Pill{font-size:11px!important;padding:2px 7px!important;min-height:22px!important}",
"body[data-mm-mode] #mapName{font-size:12.5px!important}",
"body[data-mm-mode] #topLeft{padding:5px 8px!important;gap:6px!important}",
"body[data-mm-mode] #avatarCv{width:36px!important;height:36px!important}",
"body[data-mm-mode] #topLeft .bar{height:11px!important;margin:2px 0!important}",
"body[data-mm-mode] #hudName{font-size:13px!important}body[data-mm-mode] #hudLv{font-size:11px!important}",
"body[data-mm-mode] #questTracker{width:min(202px,30vw)!important;max-width:min(202px,30vw)!important;padding:5px 9px!important;font-size:12px!important}",
"body[data-mm-mode] #menuToggleBtn{min-height:32px!important;padding:5px 12px!important;font-size:13px!important}",
"body[data-mm-mode] #chatBar button{min-width:38px!important;min-height:38px!important}",
"body[data-mm-mode] #atkBtn{width:64px!important;height:64px!important}",
"body[data-mm-mode] #dodgeBtn,.skillBtn{width:46px!important;height:46px!important}",
"body[data-mm-mode] #hpPotBtn,#mpPotBtn{width:42px!important;height:42px!important;min-height:42px!important}",
"body[data-mm-mode] #v18Pill{font-size:12px!important;padding:5px 10px!important;max-width:min(240px,34vw)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"body[data-mm-mode=\"combat\"] #quickChatBtn,body[data-mm-mode=\"combat\"] #v11EmoteBtn{display:none!important}",
"body[data-mm-mode] #v253Pill{display:none!important}",
"body[data-mm-mode=\"combat\"] #chatBox{width:50px!important}",
"body[data-mm-mode=\"combat\"] #chatBar{width:50px!important;justify-content:center!important}",
"body[data-mm-mode=\"combat\"] #btns #sk1,body[data-mm-mode=\"combat\"] #btns #sk2,body[data-mm-mode=\"combat\"] #btns #sk3,body[data-mm-mode=\"combat\"] #btns #sk4{width:46px!important;height:46px!important}",
"body[data-mm-mode=\"combat\"] #questTracker{width:min(168px,26vw)!important;max-width:min(168px,26vw)!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29910Style";st.textContent=css;
document.head.appendChild(st);

/* ================= dev text: player sees no version numbers ================= */
safe(function(){
  document.title="夢夢Online · 全新升級 香城進場（測試版）";
  if(typeof GAME_VERSION!=="undefined")GAME_VERSION="全新升級 · 香城進場（測試版）";
  document.querySelectorAll(".tag").forEach(function(t){
    if(/v29|RC/.test(t.textContent))t.textContent="✦ 全新升級 · 香城進場（測試版）✦";
  });
});
/* strip version stamps that later panels render */
setInterval(function(){
  safe(function(){
    document.querySelectorAll(".verStamp").forEach(function(v){
      if(/v29|測試版 ·/.test(v.textContent)&&v.dataset.mmClean!=="1"){
        v.dataset.mmClean="1";
        v.textContent="全新升級 · 香城進場（測試版）· 朋友入唔到房？請佢重新整理頁面再試";
      }
    });
    var pb=el("panelBody");
    if(pb&&typeof panelOpen!=="undefined"&&panelOpen==="ui"){
      var walker=document.createTreeWalker(pb,NodeFilter.SHOW_TEXT);
      var tn;while(tn=walker.nextNode()){
        if(/[（(]v29\.[0-9.]+[）)]/.test(tn.nodeValue))
          tn.nodeValue=tn.nodeValue.replace(/\s*[（(]v29\.[0-9.]+[）)]/g,"");
      }
    }
  });
},250);
audit.items.devText=true;

/* ================= panels: mmNav99 must not leak into other panels ================= */
function cleanPanelClasses(name){
  safe(function(){
    var pb=el("panelBody");if(!pb)return;
    if(name!=="nav")pb.classList.remove("mmNav99");
  });
}
if(typeof openPanel==="function"){
  var _openPanel=openPanel;
  openPanel=function(name,html){cleanPanelClasses(name);return _openPanel(name,html)};
}
if(typeof showPanel==="function"){
  var _showPanel=showPanel;
  showPanel=function(name){
    if(isDead910())return;
    cleanPanelClasses(name);
    return _showPanel(name);
  };
}
audit.items.panelOverflow=true;

/* ================= death: one flow, HP 0, panels mutually exclusive ================= */
function isDead910(){
  try{
    if(typeof v28!=="undefined"&&v28.dead)return true;
    var dv=el("v28Death");
    return !!(dv&&dv.classList.contains("show"));
  }catch(e){return false}
}
audit.isDead=isDead910;
function closeEverything910(){
  safe(function(){if(typeof closePanel==="function")closePanel()});
  safe(function(){
    var pw=el("panelWrap");if(pw)pw.style.display="none";
    if(typeof panelOpen!=="undefined")panelOpen=null;
    document.body.classList.remove("menuOpen","chatOpen");
    var qc=el("quickChat");if(qc)qc.classList.remove("open");
    var inp=el("chatInput");if(inp&&document.activeElement===inp)inp.blur();
    ["v14Pop","v10InvitePop","partyInvitePop","duelInvitePop","v28LowHp"].forEach(function(id){
      var n=el(id);if(n){n.classList.remove("show");n.style.display="none"}
    });
  });
}
if(typeof v28Die==="function"){
  var _die=v28Die;
  v28Die=function(){
    closeEverything910();
    _die();
    safe(function(){
      P.hp=0;P.v29910dead=true; /* HP 0 + persisted flag: reload while dead stays dead */
      var home=el("v28DeathHome");
      var inDg=typeof MAPS!=="undefined"&&MAPS[P.map]&&MAPS[P.map].dungeon;
      if(home)home.textContent=inDg?"🏰 返副本入口復活":"🏠 返皇城休息";
      var sub=el("v28DeathSub");
      if(sub&&inDg)sub.textContent="喺副本入口復活，唔扣裝備金幣。隊友頂住呀！";
      if(typeof updateHud==="function")updateHud();
      if(typeof saveGame==="function")saveGame();
    });
    closeEverything910();
    safe(function(){var dv=el("v28Death");if(dv)dv.classList.add("show")});
  };
}
["v28ReviveHome","v28ReviveByFriend"].forEach(function(fn){
  if(typeof window[fn]==="function"){
    var orig=window[fn];
    window[fn]=function(){var r=orig();safe(function(){if(P)P.v29910dead=false});return r};
  }
});
/* revive from dungeon death goes to dungeon entrance, not royal city */
safe(function(){
  var home=el("v28DeathHome");
  if(home)home.addEventListener("click",function(){
    safe(function(){
      if(typeof v28!=="undefined"&&v28.deadMap&&MAPS[v28.deadMap]&&MAPS[v28.deadMap].dungeon){
        setTimeout(function(){
          if(P&&P.map==="niniya"&&v28.deadMap!=="wk"){
            P.map=v28.deadMap;P.x=800;P.y=980;
            if(typeof onMapChanged==="function")onMapChanged();
            if(typeof updateHud==="function")updateHud();
            if(typeof saveGame==="function")saveGame();
          }
        },60);
      }
    });
  },true);
});
/* lethal damage must use the same guards as real damage (shield/fused/flying/safe) */
if(typeof hurtPlayer==="function"){
  var _hurt=hurtPlayer;
  hurtPlayer=function(dmg,fromName){
    try{
      if(isDead910())return "dodged";
      if(started&&P&&P.hp>0&&typeof iframeT!=="undefined"&&iframeT<=0){
        var safeMap=typeof MAPS!=="undefined"&&MAPS[P.map]&&MAPS[P.map].safe&&
          !document.body.classList.contains("duelOn");
        var flying=typeof v14IsFlying==="function"&&v14IsFlying();
        if(safeMap||P.map==="park")return "safe"; /* inner v28 wrapper lacks safe check */
        if(flying)return "dodged";
        if(true){
          var eff=dmg;
          if(typeof v14IsFused==="function"&&v14IsFused())eff=Math.round(eff*0.5);
          else if(typeof v14!=="undefined"&&v14.buff&&v14.buff.kind==="shield"&&
                  Date.now()<v14.buff.until)eff=Math.round(eff*0.45);
          if(typeof buffT!=="undefined"&&buffT>0)eff=Math.round(eff*0.45);
          eff=Math.max(1,eff);
          if(P.hp-eff<=0&&typeof v28Die==="function"){v28Die();return "hit"}
        }
      }
    }catch(e){}
    return _hurt(dmg,fromName);
  };
}
/* watchdog: HP<=0 from any source (lava/duel/reload) enters the same death flow;
   while dead HP stays 0 and no panel may stay open */
setInterval(function(){
  safe(function(){
    if(!started||!P)return;
    if(isDead910()){
      if(P.hp!==0){P.hp=0;if(typeof updateHud==="function")updateHud()}
      var pw=el("panelWrap");
      if(pw&&pw.style.display&&pw.style.display!=="none")closeEverything910();
      if(document.body.classList.contains("menuOpen")||
         document.body.classList.contains("chatOpen"))closeEverything910();
      return;
    }
    if((P.hp<=0||P.v29910dead)&&typeof v28Die==="function")v28Die();
  });
},100);
audit.items.death=true;

/* ================= boss/special dungeons: entering always starts a run =================
   Portal/teleport entry used to land in an empty dungeon with no monsters and
   no attack button. Any dungeon map (except raid field dg_wb / player wk)
   entered without an active run now starts one (normal diff). */
function ensureDungeonRun(){
  safe(function(){
    if(!started||!P||typeof MAPS==="undefined")return;
    var m=MAPS[P.map];
    if(!m||!m.dungeon)return;
    if(P.map==="dg_wb"||P.map==="wk")return;
    if(typeof DUNGEONS==="undefined"||!DUNGEONS[P.map])return;
    if(typeof dungeon!=="undefined"&&dungeon&&dungeon.id===P.map&&
       dungeon.phase!=="cleared")return;
    if(typeof net!=="undefined"&&net.role==="guest")return; /* host authoritative */
    if(typeof hostStartDungeon==="function"){
      if(typeof dungeon!=="undefined"&&dungeon)dungeon=null;
      hostStartDungeon(P.map,"normal",net.myId||"me");
    }
  });
}
audit.ensureDungeonRun=ensureDungeonRun;
if(typeof onMapChanged==="function"){
  var _omc=onMapChanged;
  onMapChanged=function(){
    var r=_omc();
    safe(function(){
      /* walking out of a dungeon solo ends the run, so re-entry / hard mode
         can start fresh instead of being blocked by a stale run */
      if(P&&MAPS[P.map]&&!MAPS[P.map].dungeon&&typeof dungeon!=="undefined"&&dungeon&&
         (!net||net.role!=="guest")){
        var parts=typeof dgParticipants==="function"?dgParticipants():[1];
        if(parts.length<=1){
          ["dgwave","dgelite","dgboss","dgcrystal"].forEach(function(k){
            if(typeof clearDynKind==="function")clearDynKind(k);
          });
          dungeon=null;
        }
      }
    });
    setTimeout(ensureDungeonRun,80);return r;
  };
}
setInterval(ensureDungeonRun,1600);
/* attack button must show in every dungeon map */
setInterval(function(){
  safe(function(){
    if(!started||!P||typeof MAPS==="undefined")return;
    var m=MAPS[P.map];
    if(m&&m.dungeon&&!isDead910()){
      var atk=el("atkBtn");
      if(atk&&getComputedStyle(atk).display==="none")atk.style.display="";
      var btns=el("btns");
      if(btns&&getComputedStyle(btns).display==="none")btns.style.display="";
    }
    /* stage pill / park info never survive outside the park */
    if(P.map!=="park"){
      var pr=el("v15Prompt");if(pr&&pr.style.display!=="none")pr.style.display="none";
      var inf=el("v15Info");if(inf&&inf.style.display!=="none")inf.style.display="none";
      if(typeof v15!=="undefined"){v15.promptKey="";v15.prompt=null;v15.infoKey=""}
    }
  });
},400);
/* dungeon maps always show combat controls, even before monsters spawn
   (raid field dg_wb may be empty between world-boss events) */
function forceDungeonCombatMode(){
  safe(function(){
    if(!started||!P||typeof MAPS==="undefined")return;
    var m=MAPS[P.map];
    if(m&&m.dungeon&&document.body.dataset.mmMode==="city")
      document.body.dataset.mmMode="combat";
  });
}
new MutationObserver(forceDungeonCombatMode).observe(document.body,
  {attributes:true,attributeFilter:["data-mm-mode"]});
setInterval(forceDungeonCombatMode,300);
audit.items.bossDungeon=true;
audit.items.stagePill=true;

/* ================= corrupt save: prompt + rescue, never silent reset ================= */
var SAVE_KEY910="mengmeng-online-v1";
var BACKUP_KEY910="mengmeng-save-rescue-backup";
var CORRUPT_KEY910="mengmeng-save-corrupt-raw";
function parseSave910(raw){
  if(!raw)return null;
  try{var s=JSON.parse(raw);return (s&&s.name&&s.stats)?s:null}catch(e){return null}
}
/* rolling last-good backup (throttled) so rescue has something to restore */
var lastBackupAt=0;
if(typeof saveGame==="function"){
  var _save=saveGame;
  saveGame=function(){
    _save();
    safe(function(){
      var now=Date.now();
      if(now-lastBackupAt<20000||!P||!P.name)return;
      lastBackupAt=now;
      localStorage.setItem(BACKUP_KEY910,JSON.stringify(P));
    });
  };
}
var corruptRaw=null;
safe(function(){
  var raw=localStorage.getItem(SAVE_KEY910);
  if(raw&&!parseSave910(raw)){
    corruptRaw=raw;
    try{localStorage.setItem(CORRUPT_KEY910,raw)}catch(e){}
  }
});
function showRescue910(){
  if(!corruptRaw||el("mmSaveRescue"))return;
  var backup=parseSave910(safe(function(){return localStorage.getItem(BACKUP_KEY910)}));
  var box=document.createElement("div");box.id="mmSaveRescue";
  box.innerHTML="<b>⚠️ 偵測到存檔損壞</b><br>你嘅本地存檔讀唔到，遊戲<b>冇</b>刪走佢，"+
    "已經原封不動備份起嚟。"+
    (backup?("<br>搵到一份完好備份：<b>"+backup.name+"</b>（Lv."+(backup.lv||1)+"），㩒下面可以即刻還原。")
           :"<br>暫時未有完好備份。如果你有雲端帳戶，建立角色入 game 後去「☰ 功能 → 雲端」登入，可以拎返雲端存檔。")+
    '<div class="mmRescueBtns">'+
    (backup?'<button id="mmRescueRestore">🛟 還原備份存檔</button>':"")+
    '<button id="mmRescueCopy" class="ghost">📋 複製損壞存檔備份</button>'+
    '<button id="mmRescueNew" class="ghost">建立新角色（保留備份）</button></div>';
  var anchor=el("createBox")||el("continueBox")||document.body;
  anchor.parentNode.insertBefore(box,anchor);
  var rb=el("mmRescueRestore");
  if(rb)rb.addEventListener("click",function(){
    safe(function(){
      localStorage.setItem(SAVE_KEY910,localStorage.getItem(BACKUP_KEY910));
      corruptRaw=null;box.remove();
      if(typeof showTitle==="function")showTitle();
      var cb=el("continueBtn");if(cb)cb.click();
    });
  });
  var cp=el("mmRescueCopy");
  if(cp)cp.addEventListener("click",function(){
    safe(function(){
      var raw=localStorage.getItem(CORRUPT_KEY910)||corruptRaw||"";
      if(navigator.clipboard)navigator.clipboard.writeText(raw);
      cp.textContent="✅ 已複製（貼去安全地方保存）";
    });
  });
  var nb=el("mmRescueNew");
  if(nb)nb.addEventListener("click",function(){
    corruptRaw=null;box.remove();
    safe(function(){var ni=el("nameInput");if(ni)ni.focus()});
  });
}
if(corruptRaw){
  if(document.readyState==="loading")
    document.addEventListener("DOMContentLoaded",showRescue910);
  else showRescue910();
  setTimeout(showRescue910,600);
  /* creating a character must not silently overwrite the corrupt save */
  document.addEventListener("click",function(e){
    if(corruptRaw&&e.target&&e.target.id==="startBtn"){
      e.stopPropagation();e.preventDefault();
      showRescue910();
      var box=el("mmSaveRescue");
      if(box)box.scrollIntoView({block:"center"});
    }
  },true);
}
audit.items.corruptSave=true;

/* ================= persistent-world relay: fill the `to` field =================
   Server only delivers relay when m.to matches a player id; client only sent
   toName/toId inside data, so targeted relay (propose/tactics invite/etc.)
   never arrived via persistent world. Resolve id from toId or same-map
   player list; broadcast acts (no target) go to every known same-map player. */
if(typeof v14Relay==="function"){
  var _relay=v14Relay;
  v14Relay=function(payload){
    try{
      if(payload&&!payload.to){
        var toId=payload.toId||"";
        if(!toId&&payload.toName&&typeof v13!=="undefined"&&v13.players){
          Object.keys(v13.players).forEach(function(id){
            if(!toId&&v13.players[id]&&v13.players[id].name===payload.toName)toId=id;
          });
        }
        if(toId)payload.to=toId;
      }
    }catch(e){}
    return _relay(payload);
  };
}
audit.items.relayTo=true;

/* ================= cloud save conflict: visible banner + pre-upload check ================= */
function cloudBanner910(){
  safe(function(){
    var pending=typeof v13Cloud!=="undefined"&&v13Cloud.pending;
    var banner=el("mmCloudConflict");
    if(pending&&started){
      if(!banner){
        banner=document.createElement("div");banner.id="mmCloudConflict";
        banner.innerHTML="<b>☁️ 雲端有另一份存檔</b><br>可能係第二部機玩嘅進度。"+
          "未揀之前自動同步已暫停，唔會覆蓋任何一邊。"+
          '<button id="mmCloudConflictBtn">而家揀用邊份存檔</button>';
        document.body.appendChild(banner);
        el("mmCloudConflictBtn").addEventListener("click",function(){
          if(typeof showPanel==="function")showPanel("cloud");
        });
      }
    }else if(banner)banner.remove();
  });
}
setInterval(cloudBanner910,900);
/* before auto-upload, check the cloud has not moved on another device */
var lastCloudCheckAt=0;
if(typeof v13CloudUpload==="function"){
  var _upload=v13CloudUpload;
  v13CloudUpload=function(reason,keepalive){
    try{
      if(v13Cloud.token&&P&&!v13Cloud.pending&&v13Cloud.lastSyncAt&&
         reason!=="choice"&&reason!=="login"&&
         Date.now()-lastCloudCheckAt>25000&&typeof v13Fetch==="function"){
        lastCloudCheckAt=Date.now();
        var tokenAt=v13Cloud.token,lastSync=v13Cloud.lastSyncAt;
        return v13Fetch("/save",{method:"GET",
          headers:{"Authorization":"Bearer "+tokenAt}},10000).then(function(j){
          if(v13Cloud.token!==tokenAt||v13Cloud.pending)return false;
          var summary=j&&(j.summary||j.saveSummary);
          var cloudAt=summary&&+summary.updatedAt?+summary.updatedAt:0;
          var differs=false;
          try{differs=!!(j&&j.save&&JSON.stringify(j.save)!==JSON.stringify(P))}catch(e){}
          if(differs&&cloudAt>lastSync+5000){
            v13Cloud.pending={save:j.save,summary:summary};
            if(typeof sysMsg==="function")
              sysMsg("☁️ 雲端有另一份較新存檔（可能係第二部機玩嘅）。自動同步已暫停，㩒右邊提示揀用邊份，未揀之前唔會覆蓋任何一邊。");
            cloudBanner910();
            if(typeof updateMenuBadge==="function")updateMenuBadge();
            return false;
          }
          return _upload(reason,keepalive);
        }).catch(function(){return _upload(reason,keepalive)});
      }
    }catch(e){}
    return _upload(reason,keepalive);
  };
}
audit.items.cloudConflict=true;

/* ================= exp clamp: multipliers cannot bypass the cap =================
   v29.5 clamp ran before buff/mentor/guild multipliers, so effective exp
   could exceed 60% cap and segment cap. Pre-divide by total multiplier so
   post-multiplier gain lands within cap; segment-full no longer eats a
   whole quest reward silently (minimum drip + explicit message). */
function expMultTotal910(){
  var m=1;
  safe(function(){if(typeof v14ExpMult==="function")m*=v14ExpMult()});
  safe(function(){if(typeof v10ExpMult==="function")m*=v10ExpMult()});
  safe(function(){if(typeof v18ExpMult==="function")m*=v18ExpMult()});
  return m>0?m:1;
}
if(typeof gainExp==="function"){
  var _gain=gainExp;
  gainExp=function(exp,gold){
    try{
      if(P&&exp>0&&typeof expNeed==="function"){
        var need=expNeed(P.lv),cap=Math.floor(0.6*need);
        var mult=expMultTotal910();
        var eff=Math.round(exp*mult);
        if(eff>cap){
          exp=Math.max(1,Math.floor(cap/mult));
          eff=Math.round(exp*mult);
        }
        /* segment cap preview: if this award would be mostly eaten, warn */
        var d=P.v295;
        if(d&&d.segLv===P.lv&&eff>=Math.floor(0.15*need)){
          var segLeft=Math.floor(0.8*need)-(d.segExp||0);
          if(segLeft<eff&&(P.exp||0)+eff>=need){
            /* anti-stuck: segment cap must never strand a player below the
               level line (e.g. Lv1 stuck at 64/80) - let this award level up */
            d.segExp=0;
          }else if(segLeft<eff*0.5&&typeof sysMsg==="function")
            sysMsg("⭐ 呢級嘅任務經驗已接近上限（防卡級保護）：多出嘅部分唔會浪費晒，打怪/副本經驗照計，升級後任務經驗重新計。");
        }
        audit.lastExp={need:need,cap:cap,mult:mult,eff:eff};
      }
    }catch(e){}
    return _gain(exp,gold);
  };
}
audit.items.expClamp=true;

/* ================= advanced passive: 道具使 potion +50% (was not implemented) ================= */
if(typeof usePotion==="function"){
  var _pot=usePotion;
  usePotion=function(kind){
    if(P&&P.cls==="daoju"&&typeof potCds!=="undefined"&&potCds[kind]<=0){
      if(kind==="hp"&&P.inv.hpPot>0&&P.hp<maxHp()){
        P.inv.hpPot--;potCds.hp=5;
        var got=Math.min(180,maxHp()-P.hp);
        P.hp=Math.min(maxHp(),P.hp+180);
        if(typeof dmgNum==="function")dmgNum(P.x,P.y,"+"+Math.round(got)+" HP（道具專家）","#2ee66b",false,"heal");
        if(typeof spawnFx==="function")spawnFx(P.x,P.y,"heal","#ff8ab5");
        if(typeof updateHud==="function")updateHud();
        if(typeof saveGame==="function")saveGame();
        return;
      }
      if(kind==="mp"&&P.inv.mpPot>0&&typeof energy!=="undefined"&&energy<maxEnergy()){
        P.inv.mpPot--;potCds.mp=5;
        energy=Math.min(maxEnergy(),energy+90);
        if(typeof dmgNum==="function")dmgNum(P.x,P.y,"+90 ⚡（道具專家）","#ffe97a");
        if(typeof spawnFx==="function")spawnFx(P.x,P.y,"heal","#ffe97a");
        if(typeof updateHud==="function")updateHud();
        if(typeof saveGame==="function")saveGame();
        return;
      }
    }
    return _pot(kind);
  };
}
audit.items.advPassive=true;

/* ================= hard mode atkMul actually applies to monster damage ================= */
if(typeof hurtTarget==="function"){
  var _hurtTarget=hurtTarget;
  hurtTarget=function(m,target,mult){
    var mul=(m&&m.atkMul&&m.atkMul!==1)?m.atkMul:1;
    return _hurtTarget(m,target,(mult||1)*mul);
  };
}
/* enemy projectiles carry base atk too */
setInterval(function(){
  safe(function(){
    if(typeof enemyProjectiles==="undefined")return;
    enemyProjectiles.forEach(function(p){
      if(p&&!p._mm910&&p.fromMon&&p.fromMon.atkMul){
        p.dmgBase=Math.round(p.dmgBase*p.fromMon.atkMul);p._mm910=true;
      }
    });
  });
},300);
audit.items.hardAtkMul=true;

/* ================= quest tracker: one tap navigates ================= */
safe(function(){
  var q=el("questTracker");if(!q)return;
  q.addEventListener("click",function(e){
    if(e.target.closest&&e.target.closest("#qToggle,button"))return;
    q.classList.remove("mmExpanded");
    if(started&&typeof navigateQuest==="function"){
      e.stopPropagation();
      navigateQuest910();
    }
  },true);
});
function navigateQuest910(){
  safe(function(){
    var quest=typeof currentQuest==="function"?currentQuest():null;
    if(quest&&P.questState==="active"&&quest.type==="kill"&&
       typeof questTargetType==="function"){
      var tt=questTargetType(quest);
      /* kill targets live in dungeons now: navigate to the gate, not into
         an unstarted dungeon; if already inside, go to nearest monster */
      var dgId=null;
      Object.keys(MAPS).forEach(function(mid){
        if(dgId||!MAPS[mid].dungeon||mid==="dg_wb")return;
        if((MAPS[mid].spawns||[]).some(function(sp){return sp[0]===tt}))dgId=mid;
      });
      if(dgId&&P.map===dgId){
        var mon=null,bd=1e18;
        monsters.forEach(function(m){
          if(m.map===P.map&&!m.dead&&m.type===tt){
            var d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;mon=m}
          }
        });
        if(mon&&typeof startNav==="function"){
          startNav({label:MON_TYPES[tt].name,map:P.map,x:mon.x,y:mon.y,
            kind:"monster",monsterType:tt});
          return;
        }
      }
      if(dgId&&typeof DUNGEONS!=="undefined"&&DUNGEONS[dgId]&&
         typeof startNav==="function"){
        var dg=DUNGEONS[dgId];
        startNav({label:dg.name+"入口（入副本打"+MON_TYPES[tt].name+"）",
          map:dg.from,x:1120,y:900,kind:"map"});
        if(typeof toast==="function")
          toast("🧭 導航去「"+dg.name+"」入口，入副本打"+MON_TYPES[tt].name);
        return;
      }
    }
    if(typeof navigateQuest==="function")navigateQuest();
  });
}
audit.items.questNav=true;

/* ================= conn pill: no offline+online contradiction ================= */
setInterval(function(){
  safe(function(){
    var pill=el("v253Pill"),conn=el("connText");
    if(!pill||!conn)return;
    var worldOn=typeof v13!=="undefined"&&v13.state==="on";
    if(!worldOn&&/離線/.test(conn.textContent)&&/線上/.test(pill.textContent)&&
       !/全服/.test(pill.textContent)){
      pill.textContent=pill.textContent.replace(/🟢\s*線上/,"👥 全服").replace(/線上/,"全服玩家");
    }
  });
},1200);
audit.items.connPill=true;
setInterval(function(){
  safe(function(){
    if(window.innerHeight>520)return;
    var tl=el("topLeft");
    if(tl)tl.style.setProperty("width","160px","important");
  });
},500);
})();
