/* 夢夢Online UI 修復層 v29.5.1-v29.5.6 (v29.5.9 由 index.html 尾部依原次序拆出) */
;
/* v29.5.1 mode manager: city/combat/panel/dialogue/focus mutually exclusive. Save key/structure untouched. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function safe(fn,d){try{return fn()}catch(e){return d}}
var toastQueue=[],toastBusy=false,lastMap="",tickerTimer=null,sysShown=false;
/* move potion into attack arc; status row under minimap; menu icon only */
safe(function(){
  var btns=$("btns"),hp=$("hpPotBtn");if(btns&&hp)btns.appendChild(hp);
  var tr=$("topRight");
  if(tr&&!tr.querySelector(".mmStatusRow")){
    var row=document.createElement("div");row.className="mmStatusRow";
    ["connPill","goldBox","worldChip"].forEach(function(id){var n=$(id);if(n)row.appendChild(n)});
    var mm=$("minimap");tr.insertBefore(row,mm?mm.nextSibling:null);
    /* mapName overlay + minimap last visually via order */
    if(mm)tr.appendChild(mm);var mn=$("mapName");if(mn)tr.appendChild(mn);tr.appendChild(row);
  }
  var mt=$("menuToggleBtn");
  if(mt&&!mt.querySelector(".mmMenuTx")){mt.innerHTML="☰<span class=\"mmMenuTx\">功能</span>";var b=document.createElement("span");b.id="menuBadge";mt.appendChild(b)}
  /* chat filters: player/party default, system collapsed */
  var cb=$("chatBox");
  if(cb&&!cb.querySelector(".mmChatFilters")){
    var f=document.createElement("div");f.className="mmChatFilters";
    f.innerHTML="<button type=\"button\" class=\"on\">玩家／隊伍</button><button type=\"button\" id=\"mmSysBtn\">系統（摺疊）</button>";
    var bar=$("chatBar");if(bar)bar.insertAdjacentElement("afterend",f);
    f.querySelector("#mmSysBtn").addEventListener("click",function(){sysShown=!sysShown;this.classList.toggle("on",sysShown);this.textContent=sysShown?"系統（顯示）":"系統（摺疊）";applySys()});
  }
  /* edit entry inside function > settings */
  var sys=document.querySelector('[data-menu-group="sys"] .menuGroupGrid');
  if(sys&&!$("mmEditEntry")){
    var eb=document.createElement("button");eb.className="menuBtn";eb.id="mmEditEntry";eb.innerHTML="<span class=\"ic\">✎</span>介面編輯";
    eb.addEventListener("click",function(){safe(function(){if(typeof setMenuOpen==="function")setMenuOpen(false)});var t=$("v2944EditBtn");if(t)t.click()});
    sys.appendChild(eb);
  }
});
function applySys(){document.querySelectorAll("#chatLog .sys").forEach(function(n){n.classList.toggle("mmSysHidden",!sysShown)})}
safe(function(){var cl=$("chatLog");if(cl)new MutationObserver(function(){applySys()}).observe(cl,{childList:true})});
/* ticker: one line, 3s */
safe(function(){
  var tk=$("chatTicker");if(!tk)return;
  new MutationObserver(function(){
    var t=(tk.textContent||"").trim();
    if(!t||t==="聊天"||document.body.classList.contains("chatOpen")){tk.classList.remove("mmShow");return}
    tk.classList.add("mmShow");clearTimeout(tickerTimer);
    tickerTimer=setTimeout(function(){tk.classList.remove("mmShow")},3000);
  }).observe(tk,{childList:true,characterData:true,subtree:true});
});
/* quest chip: tap expands drawer, nav hint inside navigates (original handler on tracker) */
safe(function(){
  var q=$("questTracker");if(!q)return;
  q.addEventListener("click",function(e){
    if(e.target.closest&&e.target.closest(".navHint"))return; /* let original navigate */
    if(!q.classList.contains("mmExpanded")){e.stopPropagation();e.preventDefault();q.classList.add("mmExpanded")}
    else if(e.target===q||(e.target.closest&&e.target.closest(".qHead"))){e.stopPropagation();q.classList.remove("mmExpanded")}
  },true);
});
/* toast: single, queued, paused in panel/dialogue/focus, 3s (important stays) */
if(typeof toast==="function"){
  var _toast=toast;
  toast=function(t){
    var mode=document.body.dataset.mmMode;
    if(mode==="panel"||mode==="dialogue"||mode==="focus"){toastQueue.push(t);if(toastQueue.length>3)toastQueue.shift();return}
    if(toastBusy){toastQueue.push(t);if(toastQueue.length>3)toastQueue.shift();return}
    showToast(t);
  };
  function showToast(t){
    toastBusy=true;_toast(t);
    var important=/(邀請|斷線|暈咗|死亡|完成|升級|解鎖)/.test(String(t));
    setTimeout(function(){
      var el=$("toast");if(el)el.style.display="none";toastBusy=false;
      var mode=document.body.dataset.mmMode;
      if(toastQueue.length&&mode!=="panel"&&mode!=="dialogue"&&mode!=="focus")showToast(toastQueue.shift());
    },important?6000:3000);
  }
  window.__mmFlushToast=function(){if(!toastBusy&&toastQueue.length)showToast(toastQueue.shift())};
}
/* nameplates cap 6: self + quest NPC + target priority, reserve slots */
if(typeof nameplate==="function"){
  var _np=nameplate,count=0,stamp=0;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
    var now=performance.now();var _gap=now-stamp;stamp=now;if(_gap>4)count=0; /* v29.5.6 per-frame cap reset, was 60ms window flicker */
    var isSelf=safe(function(){return P&&name===P.name},false);
    var questNpc=safe(function(){var q=currentQuest();if(!q)return false;var found=false;Object.keys(MAPS).forEach(function(m){MAPS[m].npcs.forEach(function(n){if(n.id===q.npc&&n.name===name)found=true})});return found},false);
    if(isSelf){count++;return _np(ctx,x,y,name,sub,color,hpFrac,guild)}
    if(safe(function(){return P&&dist(P.x,P.y,x,y)>430},false)&&!questNpc)return; /* v29.5.6 far plates don't eat cap */
    if(questNpc){count++;return _np(ctx,x,y,name,sub,color,hpFrac,guild)} /* v29.5.6 cap removed, nearest budget governs */
    /* v29.5.6 order cap removed: counted plates later dropped by budget, starving near NPCs */
    count++;return _np(ctx,x,y,name,sub,color,hpFrac,guild);
  };
}
/* speech bubbles max 2 */
if(typeof showBubble==="function"){
  var _sb=showBubble;
  showBubble=function(id,text,channel){
    _sb(id,text,channel);
    safe(function(){var ks=Object.keys(bubbles);while(ks.length>2){delete bubbles[ks.shift()]}});
  };
}
function isFocus(){
  var v26=$("v26Wrap"),fs=$("v24Fs");
  if(v26&&getComputedStyle(v26).display!=="none"&&v26.getBoundingClientRect().width>0)return true;
  if(fs&&fs.style.display!=="none"&&fs.childElementCount>0)return true;
  if(document.body.classList.contains("photoMode"))return true;
  if(safe(function(){return panelOpen==="casino"||panelOpen==="park"},false))return true;
  return false;
}
function isDialogue(){
  return safe(function(){
    if(!panelOpen)return false;
    if(typeof isDlgKind==="function")return isDlgKind(panelOpen);
    return /^(npc|shop|dialogue)$/.test(panelOpen)||/^v29/.test(panelOpen);
  },false);
}
function hasMonsters(){
  return safe(function(){
    if(!P)return false;
    return monsters.some(function(m){return m.map===P.map&&!m.dead});
  },false);
}
function tick(){
  var inGame=safe(function(){return started&&$("game").style.display!=="none"},false);
  if(!inGame){document.body.removeAttribute("data-mm-mode");return}
  var mode;
  if(isFocus())mode="focus";
  else if(isDialogue())mode="dialogue";
  else if(safe(function(){return !!panelOpen},false)||document.body.classList.contains("menuOpen"))mode="panel";
  else if(safe(function(){return P&&MAPS[P.map]&&!MAPS[P.map].safe},false)&&hasMonsters())mode="combat";
  else mode="city";
  document.body.classList.toggle("mmPanelOpen",safe(function(){return !!panelOpen},false));
  if(document.body.dataset.mmMode!==mode){
    document.body.dataset.mmMode=mode;
    if(mode==="city"||mode==="combat")safe(function(){window.__mmFlushToast&&window.__mmFlushToast()});
    if(mode==="dialogue"||mode==="panel")safe(function(){
      document.body.classList.remove("chatOpen");
      var qc=$("quickChat");if(qc)qc.classList.remove("open");
      var q=$("questTracker");if(q)q.classList.remove("mmExpanded");
    });
  }
  /* map change closes dialogue (death respawns to niniya -> map change covers it) */
  var map=safe(function(){return P?P.map:""},"");
  if(lastMap&&map&&map!==lastMap&&isDialogue())safe(function(){closePanel()});
  if(map)lastMap=map;
  /* gauge ring + ult ready + energy on skills */
  safe(function(){
    var g=(typeof gauge==="number")?gauge:0;
    document.body.style.setProperty("--mm-gauge",Math.min(100,g));
    var sk4=$("sk4");if(sk4)sk4.classList.toggle("mmUltReady",g>=50);
  });
  /* city context: prompt wins, else mount if owned */
  safe(function(){
    var prompt=$("v15Prompt"),mount=$("mountBtn");
    var promptOn=prompt&&prompt.style.display!=="none"&&getComputedStyle(prompt).display!=="none";
    if(mount)mount.classList.toggle("mmContext",mode==="city"&&!promptOn&&!!(P&&P.mount));
  });
  /* tutorial: first card only, then chip */
  safe(function(){
    var tut=$("v25Tut");if(!tut)return;
    var step=($("v25TutStep")||{}).textContent||"";
    var seen=false;try{seen=localStorage.getItem("mm2951TutSeen")==="1"}catch(e){}
    if(seen||!/第\s*1\s*\//.test(step)){tut.style.display="none"}
    else{try{localStorage.setItem("mm2951TutSeen","1")}catch(e){}}
  });
  /* menu default: common tab */
  safe(function(){
    if(document.body.classList.contains("menuOpen")&&!document.body.dataset.mmMenuInit){
      document.body.dataset.mmMenuInit="1";
      var favGrid=$("menuFavGrid");var tab=(favGrid&&favGrid.children.length)?"fav":"char";var fav=document.querySelector('[data-menu-tab="'+tab+'"]');if(fav)fav.click();
    }
    if(!document.body.classList.contains("menuOpen"))delete document.body.dataset.mmMenuInit;
  });
}
setInterval(tick,250);tick();
/* v29.5.6: old menuBar sizing interval deleted, responsive layer only */
window.__mm2951={mode:function(){return document.body.dataset.mmMode},toastQueue:function(){return toastQueue.slice()}};
})();
;
/* v29.5.2 fixes. Save key/structure untouched; five modes + P0 preserved. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function safe(fn,d){try{return fn()}catch(e){return d}}
window.__mm2952={version:"v29.5.2測試版"};

/* --- chat empty state + system summary + count in row --- */
safe(function(){
  var qb=$("quickChatBtn"),eb=$("v11EmoteBtn");
  if(qb)qb.textContent="⚡ 快捷語";
  if(eb)eb.textContent="😊 表情";
  var log=$("chatLog");
  if(log&&!$("mmChatEmpty")){
    var e=document.createElement("div");e.id="mmChatEmpty";
    e.innerHTML="暫時未有玩家／隊伍訊息<br>喺下面打句招呼，或者㩒 ⚡ 快捷語啦 👋";
    log.appendChild(e);
  }
  var filters=document.querySelector(".mmChatFilters");
  if(filters&&!$("mmSysSummary")){
    var s=document.createElement("span");s.id="mmSysSummary";filters.appendChild(s);
  }
  var row=$("chatRow"),cnt=$("v2944ChatCount"),send=$("chatSend"),inp=$("chatInput");
  if(row&&cnt&&send&&cnt.nextSibling!==send)row.insertBefore(cnt,send);
  function syncChat(){
    if(!log)return;
    var kids=[].slice.call(log.children).filter(function(n){return n.id!=="mmChatEmpty"});
    var sys=kids.filter(function(n){return n.classList.contains("sys")});
    var vis=kids.filter(function(n){return getComputedStyle(n).display!=="none"});
    var empty=$("mmChatEmpty");
    if(empty){
      var showE=vis.length===0;
      if(empty.classList.contains("show")!==showE)empty.classList.toggle("show",showE);
      var eh=showE?(sys.length?("暫時未有玩家訊息 · 系統 ×"+sys.length+" 已摺疊<br>喺下面打句招呼啦 👋"):"暫時未有玩家訊息<br>喺下面打句招呼，或者㩒 ⚡ 快捷語啦 👋"):"";
      if(eh&&empty.innerHTML!==eh)empty.innerHTML=eh;
      if(log.lastChild!==empty)log.appendChild(empty);
    }
    var sum=$("mmSysSummary");
    if(sum){var st=sys.length?("系統 ×"+sys.length+(sys.some(function(n){return getComputedStyle(n).display!=="none"})?" 顯示中":" 已摺疊")):"";if(sum.textContent!==st)sum.textContent=st}
    if(cnt&&inp){var ct=(inp.value||"").length+"/80";if(cnt.textContent!==ct)cnt.textContent=ct}
  }
  /* v29.5.6: chatLog MutationObserver deleted (self-trigger loop); event + guarded interval only */
  if(inp)inp.addEventListener("input",syncChat);
  document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#chatToggle,#mmSysBtn"))setTimeout(syncChat,80)});
  setInterval(syncChat,900);syncChat();
  window.__mm2952.syncChat=syncChat;
});

/* --- menu badge reason: why + where to clear --- */
function badgeReasons(){
  var r=[];
  safe(function(){
    if(typeof incomingPartyInvite!=="undefined"&&incomingPartyInvite)r.push({t:"有組隊邀請等你回覆",go:"隊伍",hint:"去「社交 → 隊伍」接受或拒絕"});
    if(typeof incomingDuelInvite!=="undefined"&&incomingDuelInvite)r.push({t:"有決鬥邀請等你回覆",go:"決鬥",hint:"去「社交」處理決鬥邀請"});
    if(window.P&&P.points>0)r.push({t:"有 "+P.points+" 點屬性點未分配",go:"角色",hint:"去「角色」分配屬性點，清咗紅點就消失"});
    if(window.P&&(P.skillPts||0)>0)r.push({t:"有 "+P.skillPts+" 點技能點未用",go:"技能",hint:"去「技能」升級技能"});
    if(window.P&&P.daily&&P.daily.quests.some(function(q){return !q.claimed&&q.prog>=q.target}))r.push({t:"有每日任務獎勵可領",go:"每日",hint:"去「任務 → 每日」領獎"});
    if(typeof v11BadgeCount==="function"&&v11BadgeCount()>0)r.push({t:"有成就／圖鑑獎勵可領（"+v11BadgeCount()+"）",go:"成就",hint:"去「任務／成就」領獎"});
    if(typeof v12BadgeCount==="function"&&v12BadgeCount()>0)r.push({t:"有活動／簽到獎勵可領（"+v12BadgeCount()+"）",go:"活動",hint:"去「活動」領獎或簽到"});
    if(typeof v13Cloud!=="undefined"&&v13Cloud.pending)r.push({t:"雲端存檔同步中／待處理",go:"設定",hint:"去「設定」睇雲端存檔狀態"});
    if(typeof v17ClaimableCount==="function"&&v17ClaimableCount()>0)r.push({t:"有稱號／圖鑑獎勵可領（"+v17ClaimableCount()+"）",go:"成就",hint:"去「任務／成就」領獎"});
    if(typeof v18ClaimableCount==="function"&&v18ClaimableCount()>0)r.push({t:"有登入／今日獎勵可領（"+v18ClaimableCount()+"）",go:"每日",hint:"去「任務 → 每日」領獎"});
    if(typeof v16!=="undefined"&&v16.queue&&v16.queue.length)r.push({t:"有 "+v16.queue.length+" 個邀請排隊等你",go:"社交",hint:"去「社交」處理邀請"});
  });
  return r;
}
safe(function(){
  var reason=document.createElement("button");reason.id="mmBadgeReason";reason.type="button";
  document.body.appendChild(reason);
  reason.addEventListener("click",function(){safe(function(){if(typeof setMenuOpen==="function")setMenuOpen(true)})});
  var grid=$("menuGrid"),banner=document.createElement("div");banner.id="mmBadgeBanner";
  if(grid)grid.insertBefore(banner,grid.firstChild);
  function syncBadge(){
    var badge=$("menuBadge"),rs=badgeReasons();
    if(typeof updateMenuBadge==="function")updateMenuBadge(); /* single count writer */
    var show=rs.length>0&&document.body.dataset.mmMode==="city"&&!document.body.classList.contains("chatOpen");
    var showR=show&&!document.body.classList.contains("menuOpen");
    if(reason.classList.contains("show")!==showR)reason.classList.toggle("show",showR);
    if(rs.length){var rt="🔴 "+rs[0].t+" · ☰"+rs[0].go+"清";if(reason.textContent!==rt)reason.textContent=rt;if(reason.title!==rs[0].hint)reason.title=rs[0].hint}
    if(banner.classList.contains("show")!==(rs.length>0))banner.classList.toggle("show",rs.length>0);
    if(rs.length){
      var html="<b>🔴 紅點原因（清咗就會消失）：</b><br>"+rs.map(function(x){return "• "+x.t+" — "+x.hint}).join("<br>");
      if(banner.dataset.sig!==html){
        banner.dataset.sig=html;banner.innerHTML=html;
        rs.forEach(function(x){
          var b=document.createElement("button");b.type="button";b.textContent="去「"+x.go+"」清";
          b.addEventListener("click",function(){
            var btns=[].slice.call(document.querySelectorAll(".menuBtn"));
            var hit=btns.filter(function(m){return (m.textContent||"").indexOf(x.go)>=0})[0];
            if(hit)hit.click();else if(typeof toast==="function")toast("喺下面功能列表搵「"+x.go+"」啦");
          });
          banner.appendChild(b);
        });
      }
    }else if(banner.dataset.sig)banner.dataset.sig="";
  }
  setInterval(syncBadge,800);syncBadge();
  window.__mm2952.badgeReasons=badgeReasons;
});

/* --- minimap: single clean draw, labels deduped (map name is DOM overlay only) --- */
safe(function(){
  if(typeof drawMinimap!=="function")return;
  drawMinimap=function(){
    try{
      var mm=$("minimap");if(!mm||!window.P||!window.MAPS)return;
      var c=mm.getContext("2d"),sx=208/WORLD.w,sy=156/WORLD.h,m=MAPS[P.map];
      c.clearRect(0,0,208,156);
      c.fillStyle=m.ground||"#2a3060";c.fillRect(0,0,208,156);
      c.fillStyle="rgba(13,17,48,.18)";c.fillRect(0,0,208,26); /* under map-name overlay */
      (m.portals||[]).forEach(function(p){
        c.save();c.translate(p[1]*sx,p[2]*sy);c.rotate(Math.PI/4);
        c.fillStyle="#5cd6ff";c.fillRect(-4,-4,8,8);c.strokeStyle="#fff";c.lineWidth=1.2;c.strokeRect(-4,-4,8,8);c.restore();
      });
      c.fillStyle="#ffd94d";
      (m.npcs||[]).forEach(function(n){c.beginPath();c.arc(n.x*sx,n.y*sy,3.2,0,7);c.fill()});
      c.fillStyle="#ff5d6c";
      safe(function(){monsters.forEach(function(mon){if(mon.map===P.map&&!mon.dead){c.beginPath();c.arc(mon.x*sx,mon.y*sy,3,0,7);c.fill()}})});
      var LANDS={
        niniya:[["森林入口",800,1080],["娛樂場",520,920]],
        xiangcheng:[["冰室",720,820],["廟",1725,820],["碼頭",1200,1600]],
        neonstreet:[["街市",630,700],["酒樓",1440,700],["電車",1050,1113]],
        gelin:[["入口",800,180],["深處",800,980]]
      };
      var lands=LANDS[P.map]||[],seen={},placed=[];
      c.font="900 15px 'Noto Sans TC',sans-serif";c.textAlign="center";c.textBaseline="middle";
      lands.slice(0,3).forEach(function(L){
        if(seen[L[0]])return;seen[L[0]]=1;
        var x=L[1]*sx,y=Math.max(38,L[2]*sy),w=c.measureText(L[0]).width+10;
        x=Math.max(w/2+2,Math.min(208-w/2-2,x));y=Math.min(156-11,y);
        for(var k=0;k<4;k++){
          var hit=placed.some(function(p){return Math.abs(p[0]-x)<(p[2]+w)/2&&Math.abs(p[1]-y)<19});
          var selfHit=Math.abs(P.x*sx-x)<w/2+10&&Math.abs(P.y*sy-y)<17;
          if(!hit&&!selfHit)break;
          y+=k%2?19:-19;y=Math.max(38,Math.min(156-11,y));
        }
        placed.push([x,y,w]);
        c.fillStyle="rgba(10,16,44,.82)";if(typeof rr==="function"){rr(c,x-w/2,y-9,w,18,8);c.fill()}else c.fillRect(x-w/2,y-9,w,18);
        c.fillStyle="#ffe9a8";c.fillText(L[0],x,y+0.5);
      });
      var px=P.x*sx,py=P.y*sy;
      c.strokeStyle="#ffd94d";c.lineWidth=3;c.beginPath();c.arc(px,py,8,0,7);c.stroke();
      c.fillStyle="#ffd94d";c.beginPath();c.moveTo(px,py-10);c.lineTo(px-5,py-18);c.lineTo(px+5,py-18);c.closePath();c.fill();
      c.fillStyle="#fff";c.beginPath();c.arc(px,py,4.2,0,7);c.fill();
      c.strokeStyle="#e83e8c";c.lineWidth=2;c.stroke();
    }catch(e){}
  };
});

/* --- pet offset + particles cap + stall sign vs self marker --- */
safe(function(){
  if(typeof update==="function"){
    var _upd=update;
    update=function(dt,t){
      _upd(dt,t);
      safe(function(){
        if(window.P&&P.pet&&typeof petPos!=="undefined"){
          var dx=petPos.x-P.x,dy=petPos.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<86){ /* pet sits beside/below, never over player or stall sign */
            var side=(P.dir>=0?-1:1);
            petPos.x=P.x+side*86;petPos.y=P.y+26;
          }
        }
        if(typeof v14!=="undefined"){
          if(v14.snow&&v14.snow.length>16)v14.snow.length=16;
          if(v14.petals&&v14.petals.length>24)v14.petals.length=24;
        }
      });
    };
  }
  if(typeof v10DrawStallSign==="function"){
    var _sign=v10DrawStallSign;
    v10DrawStallSign=function(ctx,x,y,name,n){
      /* if sign would sit on ▼, shift sign sideways/up; self marker drawn last stays on top */
      if(window.P&&Math.abs(x-P.x)<170&&Math.abs((y-135)-(P.y-114))<70){
        x=x+(x>=P.x?150:-150);y=y-46;
      }
      return _sign(ctx,x,y,name,n);
    };
  }
  /* zoom out slightly in city so buildings/signs not cut at top */
  if(typeof v251ViewZoom==="function"){
    var _vz=v251ViewZoom;
    v251ViewZoom=function(){
      var base=_vz();
      try{if(window.P&&window.MAPS&&MAPS[P.map]&&MAPS[P.map].safe)return base*0.90}catch(e){}
      return base;
    };
  }
});
})();
;
/* v29.5.3 fixes. Save key/structure untouched; five modes + v29.5 P0 + v29.5.1/2 preserved. Approved v30 music NOT added. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function safe(fn,d){try{return fn()}catch(e){return d}}
var MM=window.__mm2953={version:"v29.5.6測試版",plates:[],plateStamp:0,petTargetId:null,petTargetName:""};
window.__mm2952=window.__mm2952||{};window.__mm2952.version="v29.5.6測試版";

/* --- 3/10 plate registry: dedupe same name near, shift off ▼ and other plates --- */
MM.claimPlate=function(name,x,y,w,h){
  var now=performance.now();
  var _pgap=now-MM.plateStamp;MM.plateStamp=now;if(_pgap>4)MM.plates=[]; /* v29.5.6 per-frame plate registry, was 70ms flicker */
  var nm=String(name||"").replace(/ Lv\.\d+$/,"");
  for(var i=0;i<MM.plates.length;i++){
    var p=MM.plates[i];
    if(p.name===nm&&Math.abs(p.x-x)<150&&Math.abs(p.y-y)<90)return null; /* duplicate nameplate */
  }
  var yy=y,tries=0;
  function hit(ry){
    if(window.P&&Math.abs(x-P.x)<105&&ry+h>P.y-152&&ry<P.y-108)return true; /* ▼ reserve */
    return MM.plates.some(function(p){return Math.abs(p.x-x)<(p.w+w)/2+4&&Math.abs(p.y-ry)<(p.h+h)/2+3});
  }
  while(hit(yy)&&tries<5){yy-=h+10;tries++}
  MM.plates.push({name:nm,x:x,y:yy,w:w,h:h});
  return yy;
};

/* --- 1 chat dedupe + system fold summary --- */
safe(function(){
  if(typeof addChat!=="function")return;
  var _add=addChat,last={key:"",at:0,node:null,count:1};
  addChat=function(cls,html){
    var key=cls+"|"+String(html).replace(/<[^>]+>/g,"").trim();
    var now=Date.now(),log=$("chatLog");
    if(log&&key===last.key&&now-last.at<9000&&last.node&&last.node.parentNode===log){
      last.count++;last.at=now;
      var tag=last.node.querySelector(".mmDupN");
      if(!tag){tag=document.createElement("span");tag.className="mmDupN";tag.style.cssText="margin-left:6px;padding:0 7px;border-radius:999px;background:rgba(255,217,77,.3);color:#ffe9a8;font-size:11px;font-weight:900";last.node.appendChild(tag)}
      tag.textContent="×"+last.count;
      return;
    }
    _add(cls,html);
    var kids=log?[].slice.call(log.children).filter(function(n){return n.id!=="mmChatEmpty"}):[];
    last={key:key,at:now,node:kids[kids.length-1]||null,count:1};
  };
  function dedupeDom(){
    var log=$("chatLog");if(!log)return;
    var seen={},kids=[].slice.call(log.children);
    kids.forEach(function(n){
      if(n.id==="mmChatEmpty")return;
      var txt=(n.textContent||"").replace(/×\d+$/,"").trim();
      var k=n.className+"|"+txt;
      if(seen[k]&&seen[k]!==n){n.remove()}
      else seen[k]=n;
    });
    var sys=kids.filter(function(n){return n.classList&&n.classList.contains("sys")&&n.parentNode===log});
    var shown=sys.some(function(n){return getComputedStyle(n).display!=="none"});
    var sum=$("mmSysSummary");
    if(sum){var st2=sys.length?("系統 ×"+sys.length+(shown?" 顯示中":" 已摺疊")):"";if(sum.textContent!==st2)sum.textContent=st2}
    var empty=$("mmChatEmpty");
    if(empty&&sys.length&&!shown){
      var vis=[].slice.call(log.children).filter(function(n){return n.id!=="mmChatEmpty"&&getComputedStyle(n).display!=="none"});
      var eh2="暫時未有玩家訊息 · 系統 ×"+sys.length+" 已摺疊<br>喺下面打句招呼啦 👋";
      if(!vis.length&&empty.innerHTML!==eh2)empty.innerHTML=eh2;
    }
  }
  setInterval(dedupeDom,700);setTimeout(dedupeDom,300);
  MM.dedupeChat=dedupeDom;
});

/* --- 4 gold/time rows complete; 14 badge reason in city+combat; menu width vs interval --- */
safe(function(){
  var tr=$("topRight"),chip=$("worldChip");
  if(tr&&chip){var srow=tr.querySelector(".mmStatusRow");if(srow&&chip.parentNode!==srow)srow.appendChild(chip);
    var trow=tr.querySelector(".mmTimeRow");if(trow)trow.remove()}
  function sync(){
    var mode=document.body.dataset.mmMode;
    var mb=$("menuBar"); /* v29.5.6: sizing only in responsive layer; worldChip single writer */
    var ct=$("chatToggle");
    if(ct&&/聊天/.test(ct.textContent))ct.textContent="💬";
    var _mode=document.body.dataset.mmMode;
    var _hideHud=_mode==="dialogue"||_mode==="focus"; /* v29.5.6 chat keeps function button; panel: menuGrid lives in menuBar */
    if(mb)mb.style.setProperty("display",_hideHud?"none":"block","important");
    var _cb=$("chatBox");
    if(_cb&&((_mode==="panel"&&(typeof panelOpen!=="undefined"&&panelOpen))||_mode==="dialogue"||_mode==="focus")&&!document.body.classList.contains("menuOpen")&&!document.body.classList.contains("legendLayout"))_cb.style.setProperty("display","none","important"); /* v30.3: legendLayout chat always visible; hiding here fought fixes-v29911 removeProperty every 60-90ms = chat flicker when menu/panel open */
    else if(_cb)_cb.style.removeProperty("display");
    var tl=$("topLeft");if(tl)tl.style.setProperty("width","188px","important");
    if(ct&&!document.body.classList.contains("chatOpen")){
      ct.style.setProperty("width","42px","important");
      ct.style.setProperty("height","42px","important");
    }
    /* v29.5.6: badge reason pill single writer in syncBadge */
  }
  setInterval(sync,450);sync();
});

/* v29.5.6 worldChip single writer */
/* --- 4 minimap: paths, portals+labels, NPC/monster/quest/player direction --- */
safe(function(){
  if(typeof drawMinimap!=="function")return;
  drawMinimap=function(){
    try{
      var mm=$("minimap");if(!mm||!window.P||!window.MAPS)return;
      var c=mm.getContext("2d"),sx=208/WORLD.w,sy=156/WORLD.h,m=MAPS[P.map];
      c.clearRect(0,0,208,156);
      var g=c.createLinearGradient(0,0,0,156);
      g.addColorStop(0,m.ground||"#2a3060");g.addColorStop(1,"rgba(10,16,44,.55)");
      c.fillStyle=m.ground||"#2a3060";c.fillRect(0,0,208,156);
      c.fillStyle=g;c.globalAlpha=.35;c.fillRect(0,0,208,156);c.globalAlpha=1;
      /* paths centre -> portals */
      c.strokeStyle="rgba(255,240,200,.55)";c.lineWidth=5;c.lineCap="round";
      (m.portals||[]).forEach(function(p){c.beginPath();c.moveTo(800*sx,600*sy);c.lineTo(p[1]*sx,p[2]*sy);c.stroke()});
      c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.6;c.strokeRect(3,3,202,150);
      /* monsters / npcs */
      c.fillStyle="#ff5d6c";
      safe(function(){monsters.forEach(function(mon){if(mon.map===P.map&&!mon.dead){c.beginPath();c.arc(mon.x*sx,mon.y*sy,3,0,7);c.fill()}})});
      c.fillStyle="#ffd94d";c.strokeStyle="rgba(90,50,0,.8)";c.lineWidth=1;
      (m.npcs||[]).forEach(function(n){c.beginPath();c.arc(n.x*sx,n.y*sy,3.4,0,7);c.fill();c.stroke()});
      /* portals diamonds */
      (m.portals||[]).forEach(function(p){
        c.save();c.translate(p[1]*sx,p[2]*sy);c.rotate(Math.PI/4);
        c.fillStyle="#5cd6ff";c.fillRect(-4.5,-4.5,9,9);c.strokeStyle="#fff";c.lineWidth=1.4;c.strokeRect(-4.5,-4.5,9,9);c.restore();
      });
      /* labels: landmarks + portal destinations, deduped, collision-shifted */
      var LANDS={
        niniya:[["教堂",1280,560],["娛樂場",520,920],["森林入口",800,1080],["碼頭",1240,980]],
        xiangcheng:[["冰室",720,820],["廟",1725,820],["碼頭",1200,1600]],
        neonstreet:[["街市",630,700],["酒樓",1440,700],["電車",1050,1113]],
        gelin:[["入口",800,180],["深處",800,980]],
        silan:[["花海",800,600],["深處",800,980]]
      };
      var labels=(LANDS[P.map]||[]).slice();
      if(!labels.length)(m.portals||[]).forEach(function(p){if(p[3])labels.push([String(p[3]).replace(/^(去|往|到)/,"").slice(0,5),p[1],p[2]-70])});
      var seen={},placed=[];
      c.font="900 14px 'Noto Sans TC',sans-serif";c.textAlign="center";c.textBaseline="middle";labels=labels.slice(0,6);
      labels.forEach(function(L){
        if(!L[0]||seen[L[0]]||L[0]===m.name)return;seen[L[0]]=1;
        var x=L[1]*sx,y=Math.max(42,L[2]*sy),w=c.measureText(L[0]).width+11;
        x=Math.max(w/2+2,Math.min(208-w/2-2,x));y=Math.min(156-10,y);
        for(var k=0;k<5;k++){
          var hit=placed.some(function(p){return Math.abs(p[0]-x)<(p[2]+w)/2&&Math.abs(p[1]-y)<18});
          var selfHit=Math.abs(P.x*sx-x)<w/2+11&&Math.abs(P.y*sy-y)<16;
          if(!hit&&!selfHit)break;
          y+=(k%2?18:-18);y=Math.max(36,Math.min(156-10,y));
        }
        placed.push([x,y,w]);
        c.fillStyle="rgba(10,16,44,.85)";if(typeof rr==="function"){rr(c,x-w/2,y-8.5,w,17,8);c.fill()}else c.fillRect(x-w/2,y-8.5,w,17);
        c.fillStyle="#ffe9a8";c.fillText(L[0],x,y+0.5);
      });
      /* quest/nav target */
      safe(function(){
        if(typeof nav!=="undefined"&&nav&&typeof navWaypoint==="function"){
          var wp=navWaypoint();
          if(wp){c.strokeStyle="#ff5da2";c.lineWidth=2.6;c.beginPath();c.arc(wp.x*sx,wp.y*sy,7+Math.sin(performance.now()/240)*1.6,0,7);c.stroke();
            c.fillStyle="#ff5da2";c.font="900 12px sans-serif";c.fillText("!",wp.x*sx,wp.y*sy+0.5)}
        }
      });
      /* pet dot */
      safe(function(){if(P.pet&&typeof petPos!=="undefined"){c.fillStyle="#ff8ad8";c.beginPath();c.arc(petPos.x*sx,petPos.y*sy,3.6,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=1.2;c.stroke()}});
      /* player: gold ring + direction arrow + white core (distinct from red target) */
      var px=P.x*sx,py=P.y*sy,dir=(P.dir>=0?1:-1);
      c.strokeStyle="#ffd94d";c.lineWidth=3;c.beginPath();c.arc(px,py,8,0,7);c.stroke();
      c.fillStyle="#ffd94d";c.beginPath();c.moveTo(px+dir*13,py);c.lineTo(px+dir*5,py-5);c.lineTo(px+dir*5,py+5);c.closePath();c.fill();
      c.fillStyle="#fff";c.beginPath();c.arc(px,py,4.2,0,7);c.fill();
      c.strokeStyle="#b8860b";c.lineWidth=1.8;c.stroke();
      c.fillStyle="rgba(13,17,48,.18)";c.fillRect(0,0,208,26); /* under map-name overlay */
    }catch(e){}
  };
});

/* --- 3 floaters: dedupe identical, lane away from ▼/nameplate --- */
safe(function(){
  if(typeof dmgNum!=="function")return;
  var _dmg=dmgNum,recent={};
  dmgNum=function(x,y,text,color,big,tier){
    var key=Math.round(x/30)+","+Math.round(y/30)+"|"+text,now=performance.now();
    if(recent[key]&&now-recent[key]<450)return;
    recent[key]=now;
    var yy=y,xx=x;
    if(window.P&&Math.abs(x-P.x)<95&&Math.abs(y-P.y)<130){yy=P.y-58;xx=x+(x>=P.x?64:-64)} /* beside, not over ▼ */
    return _dmg(xx,yy,text,color,big,tier);
  };
});

/* --- 6/13 ground layers + forest depth (back/front) --- */
function hashN(a,b,s){var n=Math.sin(a*127.1+b*311.7+s*74.7)*43758.5453;return n-Math.floor(n)}
safe(function(){
  if(typeof drawGround==="function"){
    var _g=drawGround;
    drawGround=function(ctx,mapId,t){
      _g(ctx,mapId,t);
      safe(function(){
        var m=MAPS[mapId];if(!m)return;
        var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        var vw=viewW/vz,vh=viewH/vz,tile=160;
        var x0=Math.floor(cam.x/tile)*tile,y0=Math.floor(cam.y/tile)*tile;
        var forest=(m.decor==="forest"||m.decor==="lake"||m.decor==="river");
        for(var gx=x0;gx<cam.x+vw+tile;gx+=tile)for(var gy=y0;gy<cam.y+vh+tile;gy+=tile){
          var h=hashN(gx/tile,gy/tile,mapId.length*17+5),h2=hashN(gx/tile+31,gy/tile+7,9);
          var cx=gx+40+h*80,cy=gy+40+h2*80;
          /* irregular layered patch: 3 overlapping ellipses, varied size/rotation */
          ctx.save();
          if(h<(forest?.34:.5))continue;
          ctx.fillStyle=forest?(h<.55?"rgba(24,92,44,.045)":"rgba(190,240,150,.04)"):(h<.6?"rgba(20,24,70,.032)":"rgba(255,244,200,.036)");
          for(var k=0;k<3;k++){
            ctx.beginPath();
            ctx.ellipse(cx+(k-1)*(14+h*16),cy+(k%2?8:-6),30+h*30-k*7,12+h2*10,h*2.4+k*.5,0,7);
            ctx.fill();
          }
          if(forest){
            /* dappled light + under-canopy shade + speckles */
            ctx.fillStyle="rgba(255,250,190,.09)";
            ctx.beginPath();ctx.ellipse(cx-24+h*40,cy-14,26+h2*20,9+h*7,h*3,0,7);ctx.fill();
            ctx.fillStyle="rgba(16,70,34,.11)";
            ctx.beginPath();ctx.ellipse(cx+26,cy+18,28,10,h2*3,0,7);ctx.fill();
            ctx.fillStyle="rgba(255,255,255,.5)";
            for(var s=0;s<4;s++){ctx.beginPath();ctx.arc(gx+24+hashN(gx+s,gy,3)*112,gy+24+hashN(gx,gy+s,4)*112,1.8,0,7);ctx.fill()}
          }
          ctx.restore();
        }
        if(weatherOf(mapId)==="rain"){
          /* 12 wet ground: dark sheen + puddles with highlight */
          ctx.fillStyle="rgba(40,80,150,.13)";ctx.fillRect(cam.x,cam.y,vw,vh);
          for(var px2=x0;px2<cam.x+vw+tile;px2+=tile)for(var py2=y0;py2<cam.y+vh+tile;py2+=tile){
            var ph=hashN(px2/tile+9,py2/tile+3,21);if(ph<.58)continue;
            var pcx=px2+50+ph*60,pcy=py2+60+hashN(px2,py2,22)*50,pr=20+ph*20;
            ctx.fillStyle="rgba(120,190,255,.27)";
            ctx.beginPath();ctx.ellipse(pcx,pcy,pr,pr*.34,ph,0,7);ctx.fill();
            ctx.strokeStyle="rgba(220,245,255,.65)";ctx.lineWidth=2;
            ctx.beginPath();ctx.ellipse(pcx,pcy,pr*.72,pr*.24,ph,Math.PI*1.05,Math.PI*1.75);ctx.stroke();
            var rip=(t*.7+ph)%1;
            ctx.strokeStyle="rgba(255,255,255,"+(.55*(1-rip))+")";ctx.lineWidth=1.8;
            ctx.beginPath();ctx.ellipse(pcx,pcy,6+rip*pr*.7,(6+rip*pr*.7)*.34,0,0,7);ctx.stroke();
          }
        }
      });
    };
  }
  /* decor depth: scale/alpha by y, extra stump/fence/bush clusters in forest */
  if(typeof drawDecorItem==="function"){
    var _di=drawDecorItem;
    drawDecorItem=function(ctx,m,it,t){
      if(it._s0==null)it._s0=it.s;
      var depth=0.80+Math.max(0,Math.min(1,it.y/WORLD.h))*0.5; /* far small, near big */
      it.s=it._s0*depth;
      var far=window.P&&it.y<P.y-280;
      if(far){ctx.save();ctx.globalAlpha=.82;_di(ctx,m,it,t);ctx.restore()}
      else _di(ctx,m,it,t);
      it.s=it._s0;
    };
  }
  function forestExtra(c,front,t){
    safe(function(){
      if(!P||!MAPS[P.map]||MAPS[P.map].decor!=="forest")return;
      var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1,vw=viewW/vz,vh=viewH/vz;
      var step=380,x0=Math.floor(cam.x/step)*step,y0=Math.floor(cam.y/step)*step;
      for(var gx=x0;gx<cam.x+vw+step;gx+=step)for(var gy=y0;gy<cam.y+vh+step;gy+=step){
        var h=hashN(gx/step,gy/step,77),h2=hashN(gx/step+5,gy/step+11,78);
        var x=gx+60+h*180,y=gy+70+h2*170;
        if(h<.22)continue;
        if((y>P.y+14)!==front)continue;
        if(Math.abs(x-P.x)<95&&Math.abs(y-P.y)<80)continue;
        var sc=0.75+Math.max(0,Math.min(1,y/WORLD.h))*0.55;
        c.save();c.translate(x,y);c.scale(sc,sc);
        if(front)c.globalAlpha=.94;
        c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(0,4,42,11,0,0,7);c.fill();
        var kind=(h*3)|0;
        if(kind===0){ /* stump with rings + mushroom */
          c.fillStyle="#8a5a34";c.beginPath();c.ellipse(0,-8,24,17,0,0,7);c.fill();
          c.fillStyle="#c99a63";c.beginPath();c.ellipse(0,-18,24,10,0,0,7);c.fill();
          c.strokeStyle="#8a5a34";c.lineWidth=2;
          [15,9,4].forEach(function(r){c.beginPath();c.ellipse(0,-18,r,r*.42,0,0,7);c.stroke()});
          c.fillStyle="#ff8ab5";c.beginPath();c.arc(20,-16,8,Math.PI,0);c.fill();
          c.fillStyle="#fff";c.fillRect(17,-16,6,8);
        }else if(kind===1){ /* fence segment */
          c.fillStyle="#9a6b40";
          for(var f=-1;f<=1;f++){c.fillRect(f*30-5,-42,10,46);c.beginPath();c.moveTo(f*30-6,-42);c.lineTo(f*30,-52);c.lineTo(f*30+6,-42);c.closePath();c.fill()}
          c.fillStyle="#7d5430";c.fillRect(-42,-34,84,8);c.fillRect(-42,-16,84,8);
        }else{ /* layered bush */
          c.fillStyle="#2e7d46";
          c.beginPath();c.arc(-20,-14,22,0,7);c.arc(0,-26,28,0,7);c.arc(22,-14,22,0,7);c.fill();
          c.fillStyle="#46a85e";
          c.beginPath();c.arc(-10,-30,17,0,7);c.arc(14,-24,15,0,7);c.fill();
          c.fillStyle="#ffb3d9";
          [[-16,-34],[6,-42],[20,-26]].forEach(function(p){c.beginPath();c.arc(p[0],p[1],3.4,0,7);c.fill()});
        }
        c.restore();
      }
      if(front){
        /* foreground grass fringe bottom corners, centre kept clear */
        c.save();c.strokeStyle="rgba(30,110,55,.75)";c.lineWidth=4;c.lineCap="round";
        for(var j=0;j<26;j++){
          var side=j<13?0:1,fx=cam.x+(side?vw*(0.80+(j-13)/13*0.20):vw*(j/13*0.20));
          var fy=cam.y+vh+6,fh=34+hashN(j,3,66)*44;
          c.beginPath();c.moveTo(fx,fy);c.quadraticCurveTo(fx+6,fy-fh*.6,fx+Math.sin(t*2+j)*7,fy-fh);c.stroke();
        }
        c.restore();
      }
    });
  }
  if(typeof v12DrawDecorBack==="function"){
    var _back=v12DrawDecorBack;
    v12DrawDecorBack=function(c,mapId,t){forestExtra(c,false,t);_back(c,mapId,t)};
  }
  if(typeof v12DrawDecorFront==="function"){
    var _front=v12DrawDecorFront;
    v12DrawDecorFront=function(c,mapId,t){_front(c,mapId,t);forestExtra(c,true,t)};
  }
  /* portal/forest zoom out a touch so portal top + label not cut */
  if(typeof v251ViewZoom==="function"){
    var _vz=v251ViewZoom;
    v251ViewZoom=function(){
      var base=_vz();
      try{if(window.P&&MAPS[P.map]&&MAPS[P.map].decor==="forest")return base*0.93}catch(e){}
      return base;
    };
  }
});

/* --- 11 pet target + 12 rain streaks/splashes, drawn after render --- */
safe(function(){
  if(typeof update==="function"){
    var _upd=update;
    update=function(dt,t){
      _upd(dt,t);
      safe(function(){
        MM.petTargetId=null;MM.petTargetName="";
        if(!window.P||!P.pet||typeof monsters==="undefined")return;
        var mon=null;
        if(typeof targetId!=="undefined"&&targetId!=null&&typeof monById==="function")mon=monById(targetId);
        if(!mon||mon.dead||mon.map!==P.map){
          mon=null;var bd=300;
          monsters.forEach(function(m2){if(m2.map===P.map&&!m2.dead){var d=dist(P.x,P.y,m2.x,m2.y);if(d<bd){bd=d;mon=m2}}});
        }
        if(mon&&dist(P.x,P.y,mon.x,mon.y)<360){
          MM.petTargetId=mon.id;
          MM.petTargetName=safe(function(){return monName(mon)},MON_TYPES[mon.type].name);
          if(typeof petPos!=="undefined"){
            var side=mon.x>=P.x?1:-1;
            var tx=mon.x-side*62,ty=mon.y+20; /* beside monster, not on top of it/player */
            var dx=tx-petPos.x,dy=ty-petPos.y,d=Math.sqrt(dx*dx+dy*dy);
            if(d>8){var sp=Math.min(d,340*dt);petPos.x+=dx/d*sp;petPos.y+=dy/d*sp;petPos.dir=dx>=0?1:-1}
          }
        }
      });
    };
  }
  if(typeof render==="function"){
    var _render=render;
    render=function(t){
      _render(t);
      safe(function(){
        if(!window.P||typeof started==="undefined"||!started)return;
        var c=ctx,vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        function SX(x){return (x-cam.x)*vz}function SY(y){return (y-cam.y)*vz}
        c.save();c.setTransform(dpr,0,0,dpr,0,0);
        /* 12 rain streaks + splashes (screen space, obvious) */
        if(typeof weatherOf==="function"&&weatherOf(P.map)==="rain"&&!/^xc_/.test(P.map)&&P.map!=="home"){
          c.strokeStyle="rgba(175,220,255,.62)";c.lineWidth=2.2;c.lineCap="round";
          c.beginPath();
          for(var i=0;i<110;i++){
            var rx=(hashN(i,7,3)*viewW+t*340)%(viewW+60)-30;
            var ry=(hashN(i,13,5)*viewH+t*780)%(viewH+60)-30;
            c.moveTo(rx,ry);c.lineTo(rx-7,ry+24);
          }
          c.stroke();
          c.strokeStyle="rgba(220,245,255,.7)";c.lineWidth=1.8;
          for(var j=0;j<26;j++){
            var sx2=hashN(j,21,8)*viewW,sy2=viewH*0.45+hashN(j,29,9)*viewH*0.52;
            var rp=(t*1.6+hashN(j,31,10))%1;
            c.globalAlpha=.75*(1-rp);
            c.beginPath();c.ellipse(sx2,sy2,4+rp*17,(4+rp*17)*.32,0,0,7);c.stroke();
          }
          c.globalAlpha=1;
          c.fillStyle="rgba(70,120,200,.07)";c.fillRect(0,0,viewW,viewH);
        }
        /* 11 pet label + target ring/line/label */
        if(P.pet&&typeof petPos!=="undefined"){
          var px=SX(petPos.x),py=SY(petPos.y);
          c.font="900 12.5px 'Noto Sans TC',sans-serif";c.textAlign="center";c.textBaseline="middle";
          var pl="🐾 "+(P.pet.name||"寵物"),pw=c.measureText(pl).width+16;
          c.fillStyle="rgba(80,20,60,.78)";if(typeof rr==="function"){rr(c,px-pw/2,py-78*vz,pw,21,10);c.fill()}
          c.fillStyle="#ffd9ec";c.fillText(pl,px,py-78*vz+10.5);
          if(MM.petTargetId!=null&&typeof monById==="function"){
            var mon=monById(MM.petTargetId);
            if(mon&&!mon.dead&&mon.map===P.map){
              var mx=SX(mon.x),my=SY(mon.y);
              c.strokeStyle="rgba(255,77,166,.85)";c.lineWidth=2.4;c.setLineDash([7,7]);
              c.beginPath();c.moveTo(px,py-26*vz);c.lineTo(mx,my-26*vz);c.stroke();c.setLineDash([]);
              /* magenta double ring = pet target, distinct from gold self / red player-target */
              c.strokeStyle="#ff4da6";c.lineWidth=3.4;
              c.beginPath();c.ellipse(mx,my+3*vz,42*vz,15*vz,0,0,7);c.stroke();
              c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=1.6;
              c.beginPath();c.ellipse(mx,my+3*vz,49*vz,18*vz,0,0,7);c.stroke();
              var tl="🐾 寵物目標："+MM.petTargetName,tw=c.measureText(tl).width+18;
              var lx=Math.max(tw/2+6,Math.min(viewW-tw/2-6,mx)),ly=Math.max(36,my-172*vz);
              c.fillStyle="rgba(90,16,60,.88)";if(typeof rr==="function"){rr(c,lx-tw/2,ly-12,tw,24,12);c.fill()}
              c.strokeStyle="#ff8ad8";c.lineWidth=1.6;if(typeof rr==="function"){rr(c,lx-tw/2,ly-12,tw,24,12);c.stroke()}
              c.fillStyle="#ffe3f2";c.fillText(tl,lx,ly+0.5);
            }
          }
        }
        c.restore();
      });
    };
  }
});
})();
;
/* v29.5.4 fixes. Save key/structure untouched; five modes + v29.5 P0 preserved.
   Approved v30 music NOT added; music code untouched. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function safe(fn,d){try{return fn()}catch(e){return d}}
window.__mm2954={version:"v29.5.6測試版"};
var small=function(){return innerHeight<=520&&innerWidth>innerHeight};

/* function panel close button inside frame + all/search compact class + lock labels */
safe(function(){
  var grid=$("menuGrid");
  if(grid&&!$("mm2954MenuClose")){
    var c=document.createElement("button");c.id="mm2954MenuClose";c.type="button";
    c.textContent="✕";c.setAttribute("aria-label","關閉功能面板");
    c.addEventListener("click",function(e){e.stopPropagation();safe(function(){setMenuOpen(false)})});
    grid.appendChild(c);
  }
  function syncMenu(){
    if(!grid)return;
    var on=document.querySelector(".menuTab.on");
    var q=safe(function(){return ($("menuSearch").value||"").trim()}, "");
    grid.classList.toggle("mmAll",small()&&((on&&on.dataset.menuTab==="all")||!!q));
    grid.querySelectorAll(".menuBtn").forEach(function(b){
      var locked=b.disabled||/🔒/.test(b.textContent);
      b.classList.toggle("mmLocked",!!locked);
    });
  }
  document.addEventListener("click",function(e){
    if(e.target.closest&&e.target.closest(".menuTab,#menuToggleBtn"))setTimeout(syncMenu,60);
  });
  var s=$("menuSearch");if(s)s.addEventListener("input",function(){setTimeout(syncMenu,30)});
  setInterval(syncMenu,700);syncMenu();
  window.__mm2954.syncMenu=syncMenu;
});

/* beat older inline interval sizing at phone height; keyboard lift via visualViewport */
safe(function(){
  function sync(){
    if(!small())return;
    var mb=$("menuBar");
    if(mb&&(document.body.dataset.mmMode==="city"||document.body.dataset.mmMode==="combat")
       &&!document.body.classList.contains("chatOpen")){
      mb.style.setProperty("right","214px","important");
      mb.style.setProperty("width","68px","important");
      mb.style.setProperty("top","16px","important");
    }
    var mg=$("menuGrid");
    if(mg&&document.body.classList.contains("menuOpen")){
      mg.style.setProperty("height","calc(100dvh - 24px)","important");
      mg.style.setProperty("top","12px","important");
    }
    var ct=$("chatToggle");
    if(ct&&/聊天/.test(ct.textContent))ct.textContent="💬";
    var _mode=document.body.dataset.mmMode;
    var _hideHud=_mode==="dialogue"||_mode==="focus"; /* v29.5.6 chat keeps function button */
    if(mb)mb.style.setProperty("display",_hideHud?"none":"block","important");
    var _cb=$("chatBox");
    if(_cb&&((_mode==="panel"&&(typeof panelOpen!=="undefined"&&panelOpen))||_mode==="dialogue"||_mode==="focus")&&!document.body.classList.contains("menuOpen")&&!document.body.classList.contains("legendLayout"))_cb.style.setProperty("display","none","important"); /* v30.3: legendLayout chat always visible; hiding here fought fixes-v29911 removeProperty every 60-90ms = chat flicker when menu/panel open */
    else if(_cb)_cb.style.removeProperty("display");
    var tl=$("topLeft");if(tl)tl.style.setProperty("width","188px","important");
    if(ct&&!document.body.classList.contains("chatOpen")){
      ct.style.setProperty("width","42px","important");
      ct.style.setProperty("height","42px","important");
    }
  }
  setInterval(sync,90);sync();
  function kb(){
    var vv=window.visualViewport,kbH=0;
    if(vv)kbH=Math.max(0,innerHeight-vv.height-vv.offsetTop);
    document.documentElement.style.setProperty("--mm-kb",kbH+"px");
    document.body.style.setProperty("--mm-kb",kbH+"px");
  }
  if(window.visualViewport){
    visualViewport.addEventListener("resize",kb);
    visualViewport.addEventListener("scroll",kb);
  }
  var inp=$("chatInput");
  if(inp){inp.addEventListener("focus",function(){setTimeout(kb,80);setTimeout(kb,350)});
          inp.addEventListener("blur",function(){setTimeout(kb,80)})}
  kb();window.__mm2954.kbSync=kb;
});

/* 10 nameplates: total cap 6 incl. self marker (self drawn on top separately),
   non-self plates shifted clear of the self marker; hp bars already at feet. */
safe(function(){
  if(typeof nameplate!=="function")return;
  var _np=nameplate,count=0,stamp=0;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
    var now=performance.now();var _gap=now-stamp;stamp=now;if(_gap>4)count=0; /* v29.5.6 per-frame cap reset */
    var isSelf=safe(function(){return P&&(name===P.name||name===P.name+" ✓"||name==="你")&&dist(P.x,P.y,x,y)<90},false);
    if(isSelf)return; /* ▼ marker is the self plate, drawn last/on top */
    if(safe(function(){return P&&dist(P.x,P.y,x,y)>430},false))return; /* v29.5.6 far plates don't eat cap */
    /* v29.5.6 order cap removed: nearest-budget layers cap at 5 + self */
    count++;
    if(window.P&&Math.abs(x-P.x)<110&&y>P.y-175&&y<P.y-70)y=P.y-182;
    return _np(ctx,x,y,name,sub,color,hpFrac,guild);
  };
});

/* 10 floaters: stagger lanes + sideways offset near self, dedupe identical burst */
safe(function(){
  if(typeof dmgNum!=="function")return;
  var _d=dmgNum,lane=0,lastKey="",lastAt=0;
  dmgNum=function(x,y,text,color,big,tier){
    var key=x+"|"+y+"|"+text,now=Date.now();
    if(key===lastKey&&now-lastAt<260)return;
    lastKey=key;lastAt=now;
    lane=(lane+1)%4;
    var xx=x+((lane%2)?34:-34),yy=y-lane*16;
    if(window.P&&Math.abs(xx-P.x)<70&&yy<P.y-60&&yy>P.y-175)xx=P.x+(xx>=P.x?78:-78);
    return _d(xx,yy,text,color,big,tier);
  };
});

/* 16 ground labels: dedupe per frame, cap, never on bottom edge */
safe(function(){
  if(typeof drawGround!=="function")return;
  var _g=drawGround;
  drawGround=function(ctx,mapId,t){
    if(!small()||!window.P){return _g(ctx,mapId,t)}
    var seen={},n=0,of=ctx.fillText;
    ctx.fillText=function(text,x,y){
      var txt=String(text);
      if(txt.length>=2&&/[一-鿿]/.test(txt)){
        var zoom=safe(function(){return (typeof v251ViewZoom==="function")?v251ViewZoom():1},1);
        var sy=(y-cam.y)*zoom;
        if(sy>innerHeight-34)return;
        if(seen[txt])return;
        if(n>=8)return;
        seen[txt]=1;n++;
      }
      return of.apply(ctx,arguments);
    };
    try{return _g(ctx,mapId,t)}finally{ctx.fillText=of}
  };
});

/* HUD occupancy: sum of visible HUD element boxes (buttons counted singly,
   containers not double-counted) / viewport area. */
window.__mm2954.hudPct=function(){
  var ids=["topLeft","questTracker","menuToggleBtn","minimap","chatToggle","joy","v15Prompt"];
  var area=0,parts={};
  ids.forEach(function(id){
    var e=$(id);if(!e)return;
    var r=e.getBoundingClientRect(),cs=getComputedStyle(e);
    if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity===0||!r.width)return;
    if(id==="v15Prompt"&&e.style.display==="none")return;
    parts[id]=Math.round(r.width*r.height);area+=r.width*r.height;
  });
  var row=document.querySelector("#topRight .mmStatusRow");
  if(row&&getComputedStyle(row).display!=="none"){
    var rr=row.getBoundingClientRect();
    if(rr.width&&document.body.dataset.mmMode!=="panel"&&!document.body.classList.contains("chatOpen")){
      parts.statusRow=Math.round(rr.width*rr.height);area+=rr.width*rr.height;
    }
  }
  ["atkBtn","dodgeBtn","sk1","sk2","sk3","sk4","hpPotBtn"].forEach(function(id){
    var e=$(id);if(!e)return;
    var r=e.getBoundingClientRect(),cs=getComputedStyle(e);
    if(cs.display==="none"||cs.visibility==="hidden"||!r.width)return;
    if(document.body.dataset.mmMode!=="combat")return;
    parts[id]=Math.round(r.width*r.height);area+=r.width*r.height;
  });
  var tk=$("chatTicker");
  if(tk&&tk.classList.contains("mmShow")&&getComputedStyle(tk).display!=="none"&&(document.body.dataset.mmMode==="city"||document.body.dataset.mmMode==="combat")&&!document.body.classList.contains("chatOpen")){
    var tr=tk.getBoundingClientRect();parts.ticker=Math.round(tr.width*tr.height);area+=tr.width*tr.height;
  }
  return {pct:+(100*area/(innerWidth*innerHeight)).toFixed(2),area:Math.round(area),
          viewport:innerWidth+"x"+innerHeight,parts:parts,
          method:"sum of visible HUD element bounding boxes (buttons singly, no container double-count) / viewport area"};
};
})();
;
/* v29.5.6 flicker guards + screenshot fixes. Save key/structure untouched. v30 music NOT added. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function safe(fn,d){try{return fn()}catch(e){return d}}
window.__mm2955={version:"v29.5.6測試版"};

/* global equality guards: identical writes are no-ops (safety net under single writers) */
safe(function(){
  var sa=Element.prototype.setAttribute;
  Element.prototype.setAttribute=function(k,v){v=String(v);if(this.getAttribute(k)===v)return;return sa.call(this,k,v)};
  var sp=CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty=function(k,v,pr){v=String(v);if(this.getPropertyValue(k)===v&&this.getPropertyPriority(k)===(pr||""))return;return sp.call(this,k,v,pr)};
  var nd=Object.getOwnPropertyDescriptor(Node.prototype,"textContent");
  if(nd&&nd.set)Object.defineProperty(Node.prototype,"textContent",{get:nd.get,set:function(v){if(this.textContent===String(v))return;nd.set.call(this,v)},configurable:true,enumerable:true});
  var dt=DOMTokenList.prototype,tg=dt.toggle,ad=dt.add,rm=dt.remove;
  dt.toggle=function(k,f){if(f!==undefined&&this.contains(k)===!!f)return !!f;return tg.call(this,k,f)};
  dt.add=function(){var a=[].filter.call(arguments,function(k){return !this.contains(k)},this);if(a.length)return ad.apply(this,a)};
  dt.remove=function(){var a=[].filter.call(arguments,function(k){return this.contains(k)},this);if(a.length)return rm.apply(this,a)};
  var cn=Object.getOwnPropertyDescriptor(Element.prototype,"className");
  if(cn&&cn.set)Object.defineProperty(Element.prototype,"className",{get:cn.get,set:function(v){if(this.className===String(v))return;cn.set.call(this,v)},configurable:true,enumerable:true});
  var ih=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");
  if(ih&&ih.set)Object.defineProperty(Element.prototype,"innerHTML",{get:ih.get,set:function(v){if(this.innerHTML===String(v))return;ih.set.call(this,v)},configurable:true,enumerable:true});
});

/* B1 name fit: full guild+name, shrink font instead of ellipsis */
safe(function(){
  if(typeof updateHud!=="function")return;
  var _uh=updateHud;
  updateHud=function(){_uh();safe(function(){
    var n=$("hudName");if(!n)return;
    var len=(n.textContent||"").length;
    var fs=len<=9?"13px":len<=13?"11.5px":len<=17?"10px":"9px";
    if(n.style.fontSize!==fs)n.style.fontSize=fs;
    if(n.title!==n.textContent)n.title=n.textContent;
  })};
});

/* B2 quest chip never empty: fill qObj fallback once */
function ensureQuest(){
  safe(function(){
    var qt=$("questTracker");if(!qt||!window.P||!window.started)return;
    if(document.body.dataset.mmMode==="panel"||document.body.dataset.mmMode==="dialogue")return;
    var obj=qt.querySelector(".qObj");
    var txt=obj?(obj.textContent||"").trim():"";
    if(txt)return;
    var body=qt.querySelector(".qBody");
    var raw=body?(body.textContent||"").replace(/🧭.*$/,"").trim():"";
    if(raw&&body){ /* text exists but hidden structure: wrap it */
      if(!obj){var d=document.createElement("div");d.className="qObj";d.textContent=raw;body.insertBefore(d,body.firstChild)}
      return;
    }
    var label="📜 去搵任務 NPC 接任務";
    safe(function(){var q=(typeof currentQuest==="function")?currentQuest():null;
      if(q)label="📜 "+q.title;});
    qt.innerHTML='<div class="qHead"><b>📜 任務</b></div><div class="qBody"><div class="qObj"></div></div>';
    qt.querySelector(".qObj").textContent=label;
  });
}
setInterval(ensureQuest,900);

/* B4 portal: one plate only, near = 行入去·dest, far = dest, dedupe close portals */
safe(function(){
  if(typeof drawPortal!=="function")return;
  var _dp=drawPortal;
  drawPortal=function(ctx,p,t){
    var of=ctx.fillText;
    ctx.fillText=function(){}; /* suppress stacked labels from older layers */
    try{_dp(ctx,p,t)}finally{ctx.fillText=of}
    safe(function(){
      if(!window.P)return;
      var m=MAPS[P.map],dest=MAPS[p[0]];if(!dest)return;
      var d=dist(P.x,P.y,p[1],p[2]);
      var nearer=(m.portals||[]).some(function(q){return q!==p&&dist(p[1],p[2],q[1],q[2])<180&&dist(P.x,P.y,q[1],q[2])<d});
      if(nearer)return;
      var need=dest.recLv||1,locked=P.lv<need;
      var near=d<240;
      var label=locked?("🔒 "+p[3]+" · Lv."+need):near?("▶ 行入去 · "+p[3]):("✦ "+p[3]);
      ctx.save();
      ctx.font="900 13px 'Noto Sans TC',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
      var w=ctx.measureText(label).width+20;
      var zoom=safe(function(){return (typeof v251ViewZoom==="function")?v251ViewZoom():1},1);
      var y=near?p[2]+24:p[2]-102;
      var sy=(y-cam.y)*zoom;
      if(sy>innerHeight-36)y=p[2]-102;
      if((y-cam.y)*zoom<30)y=p[2]+24;
      var x=Math.max(cam.x+w/2+4,Math.min(cam.x+innerWidth/zoom-w/2-4,p[1]));
      ctx.fillStyle=locked?"rgba(60,62,80,.92)":near?"rgba(6,59,52,.94)":"rgba(13,17,48,.86)";
      ctx.strokeStyle=locked?"#9aa0b8":near?"#7ef0d4":"#5cd6ff";ctx.lineWidth=1.6;
      rr(ctx,x-w/2,y-12,w,24,12);ctx.fill();ctx.stroke();
      ctx.fillStyle=locked?"#cfd4e8":near?"#b8fff0":"#a8ecff";
      ctx.fillText(label,x,y+0.5);
      ctx.restore();
    });
  };
});

/* B10 context interact button near portal; B8 joy clear of it in chat */
var interactPortal=null;
safe(function(){
  var b=document.createElement("button");b.id="mmInteract";b.type="button";
  document.body.appendChild(b);
  b.addEventListener("click",function(){
    if(!interactPortal)return;
    var p=interactPortal;
    if(typeof startNav==="function")startNav({label:p[3],map:p[0],x:p[4],y:p[5],kind:"map"});
  });
  function syncInteract(){
    var show=false;
    safe(function(){
      if(!window.P||!window.started)return;
      var mode=document.body.dataset.mmMode;
      if(mode!=="city"||document.body.classList.contains("menuOpen"))return; /* v29.5.6 interact while chat */
      var m=MAPS[P.map];if(!m||!m.portals)return;
      var best=null,bd=1e9;
      m.portals.forEach(function(p){var d=dist(P.x,P.y,p[1],p[2]);if(d<bd){bd=d;best=p}});
      if(best&&bd>=56&&bd<250){
        var dest=MAPS[best[0]],locked=dest&&(dest.recLv||1)>P.lv;
        interactPortal=locked?null:best;
        var txt=locked?("🔒 Lv."+(dest.recLv||1)+" 先入得"):("▶ 行入去 · "+best[3]);
        if(b.textContent!==txt)b.textContent=txt;
        show=true;
      }
    });
    if(document.body.classList.contains("mmInteractOn")!==show)
      document.body.classList.toggle("mmInteractOn",show);
    if(!show)interactPortal=null;
  }
  setInterval(syncInteract,300);syncInteract();
  window.__mm2955.syncInteract=syncInteract;
});

/* B9 citizens never on tree/church; stall keeper grounded */
setInterval(function(){
  safe(function(){
    if(!window.P||P.map!=="niniya"||typeof AMBIENT==="undefined")return;
    AMBIENT.forEach(function(a){
      if(a.name==="擺攤阿強"){a.x=1150;a.y=880;a.tx=1150;a.ty=880;return}
      var dx=(a.x-800)/150,dy=(a.y-622)/105;
      if(dx*dx+dy*dy<1){a.x=800+(dx>=0?165:-165);a.y=700;a.tx=a.x;a.ty=760}
      if(a.x>1100&&a.x<1390&&a.y>400&&a.y<560){a.y=590;a.ty=640}
    });
  });
},500);

/* HUD pct includes reason pill + interact honestly */
safe(function(){
  if(window.__mm2954&&typeof window.__mm2954.hudPct==="function"){
    var _hp=window.__mm2954.hudPct;
    window.__mm2954.hudPct=function(){
      var r=_hp(),extra=0;
      ["mmBadgeReason","mmInteract"].forEach(function(id){
        var e=$(id);if(!e)return;
        var b=e.getBoundingClientRect(),cs=getComputedStyle(e);
        if(cs.display==="none"||cs.visibility==="hidden"||!b.width)return;
        if(id==="mmBadgeReason"&&!e.classList.contains("show"))return;
        r.parts[id]=Math.round(b.width*b.height);extra+=b.width*b.height;
      });
      r.area=Math.round(r.area+extra);
      r.pct=+(100*r.area/(innerWidth*innerHeight)).toFixed(2);
      return r;
    };
  }
});
})();
;
/* v29.5.6: plate flicker root fixes are in the cap/budget layers;
   this layer only exposes a stability probe + chat state for QA. */
(function(){
"use strict";
window.__mm2956={version:"v29.5.6測試版",
 chatKeepsHud:function(){
  var ids=["topLeft","questTracker","menuBar","topRight","joy"];
  var o={chatOpen:document.body.classList.contains("chatOpen")};
  ids.forEach(function(id){var e=document.getElementById(id);
   o[id]=e?getComputedStyle(e).display!=="none"&&e.getBoundingClientRect().width>0:false});
  var j=document.getElementById("joy");
  o.joySize=j?Math.round(j.getBoundingClientRect().width):0;
  return o}};
})();
