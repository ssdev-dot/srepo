/* v29.9.12 RC round3 P1 fixes (915x425). Loaded last.
   Creation occlusion, tactics surrender prompt, death pills, connection
   single pill, panel paging/long-scroll drag, ticker tail, all collapse
   handles, touch >=44, daily pill, minimap/nameplates, wk + dungeon music,
   tactics cards, audio title, Lv1 panel content, nav-to-Mio speed,
   reward display = actual (exp bank), one-tap mute.
   Save key/structure unchanged; additive P.mmExpBank only. No formal claim. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.12 RC",items:{}};
window.__mm29912=audit;

/* ================= CSS ================= */
var css=[
/* --- toast above everything incl. tactics board (surrender prompt) --- */
"#toast{z-index:10000!important;top:52px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;max-width:min(620px,88vw)!important;white-space:normal!important;text-align:center!important;font-size:14.5px!important;line-height:1.4!important;padding:10px 18px!important}",
/* --- death: only the death card, no function/connection/daily pills --- */
"body.mmDead911 #game #menuBar,body.mmDead911 #game #topRight,body.mmDead911 #game #topLeft,body.mmDead911 #mmBadgeReason,body.mmDead911 .mmHandle912,body.mmDead911 #mmMute912,body.mmDead911 #game #v25GoalWrap{display:none!important}",
/* --- connection: ONE pill only (v253 merged into connText) --- */
"#v253Pill{display:none!important}",
/* --- ticker: full text, no tail cut (taller, wider, wraps) --- */
"body[data-mm-mode]:not(.chatOpen) #chatTicker.mmShow,body[data-mm-mode]:not(.chatOpen) #chatTicker.v2943Show{max-width:min(336px,46vw)!important;max-height:122px!important;overflow:visible!important}",
/* --- touch targets >=44 --- */
"#raceChips .chip,body:has(#mmTrailerWrap.on) #raceChips .chip{min-height:44px!important;height:44px!important;padding:8px 10px!important}",
"body[data-mm-mode] #quickChatBtn,body[data-mm-mode] #v11EmoteBtn,body[data-mm-mode] #chatToggle,body.chatOpen[data-mm-mode] #quickChatBtn,body.chatOpen[data-mm-mode] #v11EmoteBtn,body[data-mm-mode]:not(.chatOpen) #quickChatBtn,body[data-mm-mode]:not(.chatOpen) #v11EmoteBtn{min-width:44px!important;min-height:44px!important;width:44px!important;height:44px!important;flex:0 0 44px!important}",
".v26HeadBtn{min-height:44px!important;min-width:44px!important}",
"#v26SurrenderBtn{min-height:44px!important;padding:8px 14px!important}",
"#panelClose{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}",
"#navStop{min-height:44px!important}",
"#mmBadgeReason{min-height:44px!important}",
".mmHandle911{width:44px!important;height:44px!important}",
/* --- collapse handles for every HUD group (44 hit area, small visual) --- */
".mmHandle912{display:block;position:fixed;z-index:62;width:44px;height:44px;border:0;background:transparent;color:#dfe5ff;font-size:15px;font-weight:900;padding:0;opacity:.92}",
".mmHandle912::before{content:'';position:absolute;inset:7px 10px;border-radius:9px;border:1.5px solid rgba(170,185,255,.75);background:rgba(13,17,48,.85)}",
".mmHandle912 span{position:relative;z-index:1}",
"body.mmHideTopLeft912 #topLeft,body.mmHideMenu912 #menuBar,body.mmHideChat912 #chatBox,body.mmHideJoy912 #joy,body.mmHideDaily912 #mmBadgeReason,body.mmHideBtns912 #btns,body.mmHideBtns912 #potRow{display:none!important}",
/* --- daily pill: clear words, bottom-centre edge, not over shop signs --- */
"body[data-mm-mode=\"city\"]:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show{left:50%!important;right:auto!important;top:auto!important;bottom:10px!important;transform:translateX(-50%)!important;width:auto!important;max-width:min(340px,52vw)!important;height:auto!important;min-height:44px!important;padding:8px 16px!important;font-size:13px!important;line-height:1.35!important;white-space:normal!important;text-align:center!important}",
/* --- minimap slightly larger, labels drawn bigger in JS --- */
"@media (orientation:landscape) and (max-height:520px){body[data-mm-mode] #topRight{width:140px!important}body[data-mm-mode] #topRight #minimap{width:128px!important;height:96px!important}body[data-mm-mode] #connPill{max-width:140px!important}}",
/* --- tactics skill cards: no overlap, text wraps, panel scrolls --- */
"#v26Panel{overflow-y:auto!important;max-height:calc(100dvh - 86px)!important}",
"#v26Panel .v26Card{min-height:66px!important;height:auto!important}",
"#v26Panel .v26Card .cn{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.25!important}",
"#v26Panel .v26Card .cFx,#v26Panel .v26Card .cReq{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.3!important}",
"#v26SurrenderBtn.mmArmed912{background:linear-gradient(180deg,#ff5d6c,#c81e3a)!important;color:#fff!important;box-shadow:0 0 0 3px #ffd94d!important}",
"#mmSurrenderBanner912{position:absolute;left:50%;top:56px;transform:translateX(-50%);z-index:80;background:rgba(90,16,32,.96);border:2px solid #ffd94d;color:#fff;border-radius:14px;padding:10px 18px;font-size:15px;font-weight:900;text-align:center;box-shadow:0 10px 26px rgba(0,0,0,.5);pointer-events:none;max-width:88vw}",
/* --- panels: full height, drag-scroll anywhere, filter box --- */
"#panel{height:auto!important;max-height:calc(100dvh - 12px)!important;touch-action:pan-y!important}",
"#panelBody,#panelBody *{touch-action:pan-y!important}",
"#panelBody .row{flex-wrap:wrap!important}",
"#mmPanelFilter912{position:sticky;top:0;z-index:6;display:flex;gap:8px;align-items:center;margin:6px 0 10px;padding:7px 8px;background:rgba(13,17,48,.97);border:1.5px solid rgba(150,165,255,.55);border-radius:14px}",
"#mmPanelFilter912 input{flex:1;min-width:0;min-height:44px;border-radius:10px;border:1.5px solid rgba(150,165,255,.6);background:rgba(255,255,255,.08);color:#fff;padding:8px 12px;font-size:14px}",
"#mmPanelFilter912 .mmFilterCount912{font-size:12.5px;font-weight:800;color:#ffe9a8;white-space:nowrap}",
".mmAudioRow{flex-wrap:wrap!important;gap:8px!important}",
".mmAudioRow input[type=range]{width:96px!important}",
/* --- dialogue: accept = primary, next = secondary (no mis-tap) --- */
"#acceptQuestBtn,#v28AcceptLetter,#v29AcceptLetter{background:linear-gradient(180deg,#2ee66b,#14a86b)!important;color:#fff!important;font-size:16px!important;min-height:52px!important}",
".mmNextBtn912{background:rgba(255,255,255,.12)!important;color:#dfe5ff!important;border:1.5px solid rgba(170,185,255,.7)!important;min-height:48px!important}",
/* --- one-tap mute (top edge, beside menu) --- */
"#mmMute912{position:fixed;top:14px;right:284px;z-index:63;width:44px;height:44px;border-radius:12px;border:1.5px solid rgba(170,185,255,.7);background:rgba(13,17,48,.85);color:#fff;font-size:18px;padding:0}",
"@media (orientation:landscape) and (max-height:520px){#mmMute912{right:286px!important;top:16px!important}}",
/* ================= creation screen: everything first screen ================= */
"@media (orientation:landscape) and (max-height:520px){",
"#title{overflow-y:auto!important;padding:4px 8px 10px!important}",
"body:has(#mmTrailerWrap.on) #title .card,body:has(#mmTrailerWrap.on) .card{margin-right:208px!important;max-width:calc(100vw - 224px)!important}",
"#mmTrailerWrap{width:212px!important;max-width:212px!important;top:64px!important;right:6px!important}",
"body:has(#mmTrailerWrap.on) .logo{padding-right:208px!important}",
".logo h1{font-size:24px!important}.logo .sub{display:none!important}",
".card{padding:8px 12px!important;margin-top:4px!important}",
"#createBox:not([style*=\"none\"]),body:has(#mmTrailerWrap.on) #createBox:not([style*=\"none\"]){display:grid!important;grid-template-columns:424px minmax(0,1fr)!important;column-gap:12px!important;align-items:start!important}",
"#createBox>h2{grid-column:1/3!important;margin:0 0 4px!important;font-size:15px!important}",
"#createBox .createTop{grid-column:1!important;grid-row:2/4!important;display:block!important;position:relative!important}",
"#preview{position:absolute!important;right:0!important;top:0!important;width:50px!important;height:58px!important;flex:none!important}",
".createFields{display:grid!important;grid-template-columns:54px minmax(0,1fr)!important;align-items:center!important;column-gap:6px!important;row-gap:5px!important}",
".createFields .lbl{font-size:12px!important;margin:0!important;white-space:nowrap!important}",
"#nameInput{min-height:44px!important;padding:8px 10px!important;font-size:15px!important;width:calc(100% - 66px)!important;box-sizing:border-box!important}",
"#raceChips{flex-wrap:nowrap!important;gap:5px!important}",
"#raceChips .chip,body:has(#mmTrailerWrap.on) #raceChips .chip{padding:8px 7px!important;font-size:12px!important;white-space:nowrap!important;min-height:44px!important;height:44px!important}",
".swatches{flex-wrap:nowrap!important;gap:3px!important}",
".sw{width:44px!important;height:44px!important;min-width:44px!important;flex:0 0 44px!important}",
"#createBox>.lbl{grid-column:2!important;grid-row:2!important;font-size:12px!important;margin:0 0 5px!important;white-space:normal!important;line-height:1.3!important}",
"#classGrid,body:has(#mmTrailerWrap.on) #classGrid{grid-column:2!important;grid-row:3!important;display:grid!important;grid-template-columns:1fr!important;gap:6px!important}",
"#classGrid .cls,body:has(#mmTrailerWrap.on) #classGrid .cls{min-height:52px!important;height:auto!important;width:100%!important;padding:6px 8px!important;font-size:13.5px!important;line-height:1.3!important}",
".cls small{font-size:10.5px!important;line-height:1.3!important;white-space:normal!important}",
"#startBtn{grid-column:1/3!important;grid-row:4!important;margin-top:8px!important;min-height:50px!important;padding:10px!important;font-size:17px!important;position:sticky!important;bottom:0!important;z-index:3!important}",
"#createBox .hint{display:none!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29912Style";st.textContent=css;
document.head.appendChild(st);

/* creation: shorten tendency label so it never breaks mid-phrase */
safe(function(){
  var lbl=document.querySelector("#createBox>.lbl");
  if(lbl)lbl.textContent="職業傾向（Lv10 先揀核心職業）";
});
audit.items.create=true;

/* ================= tactics surrender: visible confirm ================= */
safe(function(){
  var btn=el("v26SurrenderBtn");if(!btn)return;
  var banner=null,restoreT=null;
  function showBanner(txt){
    var wrap=el("v26Wrap");if(!wrap)return;
    if(!banner){banner=document.createElement("div");banner.id="mmSurrenderBanner912";wrap.appendChild(banner)}
    banner.textContent=txt;banner.style.display="block";
    clearTimeout(restoreT);
    restoreT=setTimeout(function(){
      if(banner)banner.style.display="none";
      btn.classList.remove("mmArmed912");
      if(/確認投降/.test(btn.textContent))btn.textContent="🏳️投降";
    },3600);
  }
  btn.addEventListener("click",function(){
    setTimeout(function(){
      safe(function(){
        if(typeof v26!=="undefined"&&v26.battle&&v26.surrenderArmUntil>Date.now()&&
           v26.battle.phase!=="result"){
          btn.textContent="⚠️ 再㩒確認投降";
          btn.classList.add("mmArmed912");
          showBanner("🏳️ 再㩒一次「確認投降」先會投降（唔扣經驗金幣）");
          var t=el("toast");
          if(t){t.style.display="block";t.style.zIndex="10000"}
        }
      });
    },30);
  },true);
  audit.items.surrender=true;
});

/* ================= connection single truth + daily pill + ticker ================= */
var AI_NAMES912=["新手阿夢","路人小芬","小芬","阿夢","波奇粉絲","星塵旅人","冰室茶客"];
setInterval(function(){
  safe(function(){
    /* one connection pill: connText is the only truth */
    var conn=el("connText"),pill=el("v253Pill");
    if(pill&&pill.style.display!=="none")pill.style.setProperty("display","none","important");
    if(conn&&typeof started!=="undefined"&&started){
      var state=(typeof v13!=="undefined"&&v13.enabled)?v13.state:"off";
      var inRoom=(typeof net!=="undefined"&&(net.role==="host"||net.role==="guest"));
      var want=null;
      if(inRoom)want="🟢 房間連線中";
      else if(state==="connecting")want="🟡 連接緊持久世界…";
      else if(state==="paused")want="🌍 家園入面 · 單機中";
      else if(state==="on"){
        var n=safe(function(){
          var m=(pill?pill.textContent:"").match(/(\d+)\s*人/);return m?m[1]:null});
        want="🟢 持久世界已連線"+(n?(" · "+n+" 人在線"):"");
      }else want="⚪ 離線模式 · 㩒我連線";
      if(want&&conn.textContent!==want)conn.textContent=want;
    }
    /* daily pill: say exactly what + where, one tap to daily panel */
    var daily=el("mmBadgeReason");
    if(daily&&daily.classList.contains("show")){
      var t=daily.textContent;
      var m2=t.match(/（(\d+)）/);
      var nt=/獎勵|登入|今日/.test(t)
        ?("🎁 今日獎勵可領"+(m2?("（"+m2[1]+" 份）"):"")+" · 㩒我去領")
        :t.replace(/☰\s*/,"㩒我去「").replace(/清$/,"」清");
      if(daily.textContent!==nt)daily.textContent=nt;
      daily.title="㩒一下直接開每日面板領獎";
    }
    /* ticker: AI residents always labelled; longer text stays longer */
    var tick=el("chatTicker");
    if(tick&&tick.textContent){
      var tt=tick.textContent;
      AI_NAMES912.forEach(function(n){
        if(tt.indexOf(n+"：")===0)tt="AI居民·"+tt;
        tt=tt.replace("路人小芬","AI居民·小芬");
      });
      if(tt!==tick.textContent)tick.textContent=tt;
    }
  });
},220);
safe(function(){
  var daily=el("mmBadgeReason");if(!daily)return;
  daily.addEventListener("click",function(e){
    e.stopPropagation();e.preventDefault();
    safe(function(){
      if(typeof showPanel==="function")showPanel("daily");
      else if(typeof panelDaily==="function")panelDaily();
    });
  },true);
});
audit.items.connDailyTicker=true;

/* ================= collapse handles for ALL HUD groups + mute ================= */
safe(function(){
  var prefs={};
  try{prefs=JSON.parse(localStorage.getItem("mm912handles")||"{}")}catch(e){}
  function savePrefs(){try{localStorage.setItem("mm912handles",JSON.stringify(prefs))}catch(e){}}
  var groups=[
    {key:"topLeft",label:"角色卡",cls:"mmHideTopLeft912",target:"topLeft",side:"left",dy:0},
    {key:"menu",label:"功能掣",cls:"mmHideMenu912",target:"menuBar",side:"right",dy:44},
    {key:"chat",label:"聊天",cls:"mmHideChat912",target:"chatBox",side:"right",dy:0},
    {key:"joy",label:"搖桿",cls:"mmHideJoy912",target:"joy",side:"left",dy:0},
    {key:"btns",label:"戰鬥掣",cls:"mmHideBtns912",target:"btns",side:"right",dy:-48},
    {key:"daily",label:"每日獎勵",cls:"mmHideDaily912",target:"mmBadgeReason",side:"left",dy:0}
  ];
  var handles=groups.map(function(g){
    var b=document.createElement("button");
    b.type="button";b.className="mmHandle912";b.id="mmHandle912_"+g.key;
    b.setAttribute("aria-label","收起"+g.label);
    b.innerHTML="<span>"+(g.side==="left"?"‹":"›")+"</span>";
    b.addEventListener("click",function(){
      prefs[g.key]=!prefs[g.key];savePrefs();sync();
    });
    document.body.appendChild(b);
    g.btn=b;return g;
  });
  function sync(){
    handles.forEach(function(g){
      var hidden=!!prefs[g.key];
      document.body.classList.toggle(g.cls,hidden);
      g.btn.querySelector("span").textContent=
        g.side==="left"?(hidden?"›":"‹"):(hidden?"‹":"›");
      g.btn.title=(hidden?"展開":"收起")+g.label;
      g.btn.setAttribute("aria-label",(hidden?"展開":"收起")+g.label);
    });
  }
  sync();
  function place(){
    var inGame=(typeof started!=="undefined"&&started);
    var dead=safe(function(){return typeof v28!=="undefined"&&v28.dead});
    var tactics=safe(function(){var w=el("v26Wrap");return w&&w.classList.contains("show")});
    var panel=safe(function(){return typeof panelOpen!=="undefined"&&!!panelOpen});
    var busy=!inGame||dead||tactics||panel||
      document.body.classList.contains("menuOpen")||
      document.body.classList.contains("chatOpen");
    /* existing quest/map handles also hide while busy (round3 P1-9) */
    ["mmHandleQuest","mmHandleMap"].forEach(function(id){
      var h=el(id);if(h)h.style.setProperty("display",busy?"none":"block","important");
    });
    handles.forEach(function(g){
      var t=el(g.target);
      var tVis=t&&getComputedStyle(t).display!=="none"&&t.getBoundingClientRect().width>0;
      var show=!busy&&(tVis||prefs[g.key]);
      /* daily handle only when the pill itself is showing */
      if(g.key==="daily"&&!(t&&t.classList.contains("show"))&&!prefs[g.key])show=false;
      if(g.key==="btns"&&document.body.dataset.mmMode!=="combat"&&!prefs[g.key])show=false;
      g.btn.style.setProperty("display",show?"block":"none","important");
      if(!show)return;
      var r=tVis?t.getBoundingClientRect():null;
      var y=r?Math.max(2,Math.min(innerHeight-46,r.top+(g.dy||0))):120;
      if(g.key==="daily")y=innerHeight-54;
      if(g.key==="joy")y=innerHeight-150;
      if(g.key==="chat")y=innerHeight-54;
      g.btn.style.top=y+"px";
      if(g.side==="left")g.btn.style.left="0px",g.btn.style.right="auto";
      else g.btn.style.right="0px",g.btn.style.left="auto";
    });
    var mute=el("mmMute912");
    if(mute)mute.style.display=(!inGame||dead||tactics)?"none":"block";
  }
  setInterval(place,500);place();
  audit.items.handles=true;
});
safe(function(){
  var b=document.createElement("button");
  b.id="mmMute912";b.type="button";b.setAttribute("aria-label","音樂開關");
  function sync(){
    var on=safe(function(){return typeof musicOn==="function"?musicOn():true});
    b.textContent=on?"🔊":"🔇";
    b.title=on?"㩒一下靜音音樂":"㩒一下開返音樂";
  }
  b.addEventListener("click",function(){
    safe(function(){if(typeof musicToggle==="function")musicToggle()});
    setTimeout(sync,80);
  });
  document.body.appendChild(b);sync();setInterval(sync,1500);
  audit.items.mute=true;
});

/* ================= panels: no paging, filter, drag-scroll, Lv1 ================= */
function expCap912(){
  return safe(function(){
    return (typeof P!=="undefined"&&P&&typeof expNeed==="function")
      ?Math.floor(0.6*expNeed(P.lv)):0})||0;
}
function rewardText912(root){
  /* displayed reward = what actually lands now + banked remainder */
  safe(function(){
    var cap=expCap912();if(!cap)return;
    var bank=safe(function(){return P&&P.mmExpBank||0})||0;
    root.querySelectorAll(".dim,.row,button,.note").forEach(function(n){
      if(n.children.length>2)return;
      var t=n.textContent;
      var m=t.match(/(\d+)\s*EXP/);
      if(!m||/先入|經驗銀行/.test(t))return;
      var amt=parseInt(m[1],10);
      if(amt>cap&&amt<=cap*4&&/獎勵|領取|收下/.test(t)){
        n.textContent=t.replace(m[0],amt+" EXP（今級先入 "+cap+
          "，其餘 "+(amt-cap)+" 存經驗銀行，升級後自動入帳）");
      }
    });
    if(bank>0&&!root.querySelector(".mmBankNote912")){
      var note=document.createElement("div");
      note.className="note mmBankNote912";
      note.textContent="⭐ 經驗銀行有 "+bank+" EXP，升級後會自動入帳，唔會浪費。";
      root.insertBefore(note,root.firstChild&&root.firstChild.nextSibling);
    }
  });
}
function lv1Content912(name,body){
  safe(function(){
    var lv=(typeof P!=="undefined"&&P)?P.lv:1;
    if(name==="quest"&&lv<15){
      var hid=0;
      body.querySelectorAll(".lbl").forEach(function(l){
        if(!/香城主線/.test(l.textContent))return;
        l.style.display="none";hid++;
        var n=l.nextElementSibling;
        while(n&&!n.classList.contains("lbl")&&n.tagName!=="H2"&&
              n.tagName!=="DETAILS"){
          var nx=n.nextElementSibling;
          if(/未接|❗/.test(n.textContent)){n.style.display="none";hid++}
          n=nx;
        }
      });
      if(hid&&!body.querySelector(".mmLvLock912")){
        var d=document.createElement("div");d.className="note mmLvLock912";
        d.textContent="🔒 之後嘅主線（Lv15 先開）已收起，升到 Lv15 會自動出現，唔使而家睇。";
        body.appendChild(d);
      }
    }
    if(name==="tree"){
      var locked=[];
      body.querySelectorAll(".row,button").forEach(function(r){
        if(/先學上一招/.test(r.textContent))locked.push(r);
      });
      if(locked.length>2){
        locked.slice(2).forEach(function(r){r.style.display="none"});
        if(!body.querySelector(".mmLvLock912")){
          var d2=document.createElement("div");d2.className="note mmLvLock912";
          d2.textContent="🔒 仲有 "+(locked.length-2)+" 招未解鎖（要先學上一招），學咗前置就會出現。";
          body.appendChild(d2);
        }
      }
    }
    if(name==="codex"){
      var q=[];
      body.querySelectorAll(".row").forEach(function(r){
        if(/？？？/.test(r.textContent))q.push(r);
      });
      if(q.length>3){
        q.slice(3).forEach(function(r){r.style.display="none"});
        if(!body.querySelector(".mmLvLock912")){
          var d3=document.createElement("div");d3.className="note mmLvLock912";
          d3.textContent="❓ 仲有 "+(q.length-3)+" 個未發現，遇到新怪物/地點就會逐個解鎖。";
          body.appendChild(d3);
        }
      }
    }
  });
}
function stripPaging912(name,body){
  safe(function(){
    /* nav: kill prev/next/page-info, show ALL rows, own search filter */
    var tools=el("mmNavTools99");
    if(name==="nav"&&tools){
      tools.querySelectorAll(".mmNavPrev99,.mmNavNext99,.mmNavInfo99")
        .forEach(function(n){n.remove()});
      var items=[].slice.call(body.children).filter(function(c){
        return c.id!=="mmNavTools99"&&c.tagName!=="H2"&&!c.classList.contains("note")});
      items.forEach(function(c){c.style.display=""});
      var input=tools.querySelector("input");
      if(input&&!input.dataset.mm912){
        input.dataset.mm912="1";
        var fresh=input.cloneNode(true);input.parentNode.replaceChild(fresh,input);
        fresh.addEventListener("input",function(){
          var q=(fresh.value||"").trim();
          items.forEach(function(c){
            if(c.dataset&&c.dataset.mmLbl99){c.style.display=q?"none":"";return}
            c.style.display=(!q||c.textContent.indexOf(q)>=0)?"":"none";
          });
        });
        tools.querySelectorAll("[data-sec]").forEach(function(b){
          var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);
          nb.addEventListener("click",function(){
            tools.querySelectorAll("[data-sec]").forEach(function(x){
              x.classList.toggle("on",x===nb)});
            var sec=nb.dataset.sec;
            items.forEach(function(c){
              c.style.display=(sec==="全部"||(c.dataset&&c.dataset.mmSec99===sec))?"":"none";
            });
          });
        });
      }
    }
    /* generic page text/buttons anywhere else */
    body.querySelectorAll("span,div,button").forEach(function(n){
      if(n.children.length===0&&/^第\s*\d+\s*\/\s*\d+\s*頁$/.test(n.textContent.trim())){
        var row=n.parentNode;
        if(row&&row!==body)row.style.display="none";else n.remove();
      }
    });
  });
}
var dgHarvest912=false;
function dungeonAll912(body){
  /* dungeon hall paged 4/page in HTML: harvest every page into one grid */
  safe(function(){
    if(dgHarvest912)return;
    var nextBtn=body.querySelector('[data-dg-page="1"]:not([disabled])');
    var pageTxt=[].slice.call(body.querySelectorAll("span"))
      .filter(function(s){return /第\s*\d+\s*\/\s*\d+\s*頁/.test(s.textContent)})[0];
    if(!nextBtn||!pageTxt)return;
    dgHarvest912=true;
    var cards=[];
    function collect(){
      var grid=[].slice.call(body.querySelectorAll("div")).filter(function(d){
        return /grid-template-columns/.test(d.getAttribute("style")||"")})[0];
      if(grid)[].slice.call(grid.children).forEach(function(c){cards.push(c.outerHTML)});
      return grid;
    }
    collect();
    (function step(){
      var nb=el("panelBody")&&el("panelBody").querySelector('[data-dg-page="1"]:not([disabled])');
      if(!nb){finish();return}
      nb.click();
      setTimeout(function(){collect();step()},90);
    })();
    function finish(){
      safe(function(){
        var b=el("panelBody");if(!b){dgHarvest912=false;return}
        var grid=[].slice.call(b.querySelectorAll("div")).filter(function(d){
          return /grid-template-columns/.test(d.getAttribute("style")||"")})[0];
        if(grid){
          var seen={},uniq=[];
          cards.forEach(function(h){
            var km=h.match(/<b>([^<]+)<\/b>/);
            var k=km?km[1]:h.replace(/<[^>]+>/g,"").slice(0,60);
            if(!seen[k]){seen[k]=1;uniq.push(h)}
          });
          grid.innerHTML=uniq.join("");
          /* rebind harvested card buttons */
          grid.querySelectorAll("[data-dg-start]").forEach(function(btn){
            btn.addEventListener("click",function(){
              var p=btn.dataset.dgStart.split(":");
              if(typeof requestDungeon==="function")requestDungeon(p[0],p[1]);
            });
          });
          grid.querySelectorAll("[data-dg-nav]").forEach(function(btn){
            btn.addEventListener("click",function(){
              var dg=(typeof DUNGEONS!=="undefined")?DUNGEONS[btn.dataset.dgNav]:null;
              if(typeof closePanel==="function")closePanel();
              if(dg&&typeof startNav==="function")
                startNav({label:dg.name+"入口",map:dg.from,x:1120,y:900,kind:"map"});
            });
          });
          grid.querySelectorAll("[data-dg-leave]").forEach(function(btn){
            btn.addEventListener("click",function(){
              if(typeof closePanel==="function")closePanel();
              if(typeof v9LeaveDungeon==="function")v9LeaveDungeon();
            });
          });
        }
        b.querySelectorAll("span,button").forEach(function(n){
          if(/第\s*\d+\s*\/\s*\d+\s*頁|上一頁|下一頁/.test(n.textContent)&&n.children.length===0){
            var row=n.parentNode;if(row&&row!==b)row.style.display="none";
          }
        });
        audit.items.dungeonAll=cards.length;
      });
      dgHarvest912=false;
    }
  });
}
function panelFilter912(name,body){
  safe(function(){
    if(el("mmPanelFilter912")||["nav","tactics","dungeon","quest","audio"].indexOf(name)>=0)return;
    var rows=[].slice.call(body.querySelectorAll(":scope > .row, :scope > div > .row"));
    var btns=body.querySelectorAll("button").length;
    if(rows.length<14&&btns<26)return; /* short panel: no filter needed */
    var bar=document.createElement("div");bar.id="mmPanelFilter912";
    bar.innerHTML='<input type="search" placeholder="🔍 打字即刻搵，唔使捲到尾" aria-label="篩選面板內容">'+
      '<span class="mmFilterCount912"></span>';
    var h2=body.querySelector("h2");
    if(h2&&h2.nextSibling)body.insertBefore(bar,h2.nextSibling);
    else body.insertBefore(bar,body.firstChild);
    var input=bar.querySelector("input"),count=bar.querySelector(".mmFilterCount912");
    var targets=[].slice.call(body.children).filter(function(c){
      return c!==bar&&c.tagName!=="H2"});
    function apply(){
      var q=(input.value||"").trim(),shown=0;
      targets.forEach(function(c){
        var hit=!q||c.textContent.indexOf(q)>=0;
        c.style.display=hit?"":"none";if(hit)shown++;
      });
      count.textContent=q?("搵到 "+shown+" 項"):("共 "+targets.length+" 項 · 可拖捲");
    }
    input.addEventListener("input",apply);apply();
  });
}
function panelEnhance912(name){
  safe(function(){
    var body=el("panelBody");if(!body)return;
    /* audio: one title only */
    if(name==="audio"||body.querySelector(".mmAudioRow")){
      body.querySelectorAll("h2,.lbl").forEach(function(h){
        if(/聲音設定/.test(h.textContent)&&/而家播緊/.test(h.textContent))
          h.textContent=h.textContent.replace(/🎧\s*聲音設定（而家播緊：/,"🎧 而家播緊：").replace(/）$/,"");
      });
      var titles=[].slice.call(body.querySelectorAll("h2"))
        .filter(function(h){return /聲音設定/.test(h.textContent)});
      titles.slice(1).forEach(function(h){h.remove()});
    }
    /* tactics entry: say which modes are untimed */
    if(name==="tactics"){
      body.querySelectorAll("button").forEach(function(b){
        if(b.classList.contains("mmAccHead914")||b.classList.contains("mmAccHead915")||(b.parentElement&&b.parentElement.id==="mmAccChips915"))return;
        if(/同 AI 練習/.test(b.textContent)&&!/唔限時/.test(b.textContent))
          b.textContent="🤖 同 AI 練習（唔限時，即刻開局）";
        if(/打排位賽/.test(b.textContent)&&!/45/.test(b.textContent))
          b.textContent="🏅 打排位賽（每回合限時 45 秒）";
      });
      body.querySelectorAll(".note,.dim").forEach(function(n){
        if(/限時\s*45\s*秒/.test(n.textContent)&&!/AI 練習/.test(n.textContent))
          n.textContent=n.textContent.replace(/限時\s*45\s*秒/g,
            "排位/真人對局每回合限時 45 秒（AI 練習同教學唔限時）");
      });
    }
    stripPaging912(name,body);
    if(name==="dungeon")dungeonAll912(body);
    lv1Content912(name,body);
    rewardText912(body);
    panelFilter912(name,body);
    /* dialogue next-button secondary style */
    body.querySelectorAll("button").forEach(function(b){
      if(/^下一句/.test(b.textContent.trim()))b.classList.add("mmNextBtn912");
    });
  });
}
if(typeof openPanel==="function"){
  var _open912=openPanel;
  openPanel=function(name,html){
    var r=_open912(name,html);
    panelEnhance912(name);
    setTimeout(function(){panelEnhance912(name)},90);
    setTimeout(function(){panelEnhance912(name)},320);
    return r;
  };
}
/* drag-to-scroll starting on buttons/rows too (round3: drag on button row stuck) */
safe(function(){
  ["panel","menuScroll","chatLog","quickChat"].forEach(function(id){
    var sc=el(id);if(!sc||sc.dataset.mmDrag912)return;
    sc.dataset.mmDrag912="1";
    var startY=0,startTop=0,dragging=false,moved=false,movedAt=0;
    sc.addEventListener("pointerdown",function(e){
      startY=e.clientY;startTop=sc.scrollTop;dragging=true;moved=false;
    },{passive:true});
    sc.addEventListener("pointermove",function(e){
      if(!dragging)return;
      var dy=e.clientY-startY;
      if(Math.abs(dy)>9){moved=true;movedAt=Date.now()}
      if(moved)sc.scrollTop=startTop-dy;
    },{passive:true});
    sc.addEventListener("pointerup",function(){dragging=false;setTimeout(function(){moved=false},380)},{passive:true});
    sc.addEventListener("click",function(e){
      if(moved&&Date.now()-movedAt<420){e.stopPropagation();e.preventDefault();moved=false}
    },true);
  });
  audit.items.panels=true;
});

/* ================= nav speed: reach Mio within ~5s ================= */
if(typeof navTick==="function"){
  var _navTick912=navTick;
  navTick=function(dt){
    var v=_navTick912(dt);
    if(!v)return v;
    /* movement code uses vector magnitude as speed scale for nav;
       1.9x while far, ease off near the target so arrival/dialogue fires */
    var d=safe(function(){
      return (typeof nav!=="undefined"&&nav&&typeof P!=="undefined"&&P)
        ?Math.hypot(nav.x-P.x,nav.y-P.y):999})||999;
    var mul=d>260?1.95:(d>130?1.55:1.15);
    return {x:v.x*mul,y:v.y*mul};
  };
  audit.items.navSpeed=true;
}

/* ================= reward actual: exp bank for capped overflow ================= */
if(typeof gainExp==="function"){
  var _gain912=gainExp;
  var releasing912=false;
  function totalExp912(){
    if(typeof P==="undefined"||!P||typeof expNeed!=="function")return 0;
    var t=P.exp||0;
    for(var lv=1;lv<P.lv;lv++)t+=expNeed(lv);
    return t;
  }
  gainExp=function(exp,gold){
    var before=safe(totalExp912)||0;
    var mult=safe(function(){
      var m=1;
      if(typeof v14ExpMult==="function")m*=v14ExpMult();
      if(typeof v10ExpMult==="function")m*=v10ExpMult();
      return m})||1;
    var nominal=(exp>0)?Math.round(exp*mult):0;
    var r=_gain912(exp,gold);
    safe(function(){
      if(!releasing912&&nominal>0&&typeof P!=="undefined"&&P){
        var actual=Math.max(0,(safe(totalExp912)||0)-before);
        var lost=nominal-actual;
        if(lost>0){
          P.mmExpBank=(P.mmExpBank||0)+lost;
          if(typeof sysMsg==="function")
            sysMsg("⭐ 今次入帳 "+actual+" EXP，其餘 "+lost+
              " EXP 已存入經驗銀行，升級後自動入帳（唔會浪費）。");
          if(typeof saveGame==="function")saveGame();
        }
        audit.lastReward={nominal:nominal,actual:actual,bank:P.mmExpBank||0};
      }
    });
    return r;
  };
  /* release banked exp after level-up, up to the per-award cap each time */
  var lastLv912=null;
  setInterval(function(){
    safe(function(){
      if(typeof P==="undefined"||!P||typeof started==="undefined"||!started)return;
      if(lastLv912===null){lastLv912=P.lv;return}
      if(P.lv!==lastLv912){
        lastLv912=P.lv;
        var bank=P.mmExpBank||0;
        if(bank>0&&!releasing912){
          var cap=expCap912()||bank;
          var amt=Math.min(bank,cap);
          P.mmExpBank=bank-amt;
          releasing912=true;
          try{gainExp(amt,0)}finally{releasing912=false}
          if(typeof toast==="function")
            toast("⭐ 經驗銀行入帳 +"+amt+" EXP"+(P.mmExpBank>0?("（仲有 "+P.mmExpBank+" 存住）"):""));
          if(typeof saveGame==="function")saveGame();
        }
      }
    });
  },900);
  audit.items.expBank=true;
}

/* ================= music: wk / dungeon / waiting tracks ================= */
safe(function(){
  if(typeof MUSIC_TRACKS==="undefined")return;
  function cloneTrack(from,label,bpmAdd,drum){
    var base=MUSIC_TRACKS[from]||MUSIC_TRACKS.niniya;
    if(!base)return null;
    var t=JSON.parse(JSON.stringify(base));
    t.label=label;t.bpm=Math.max(60,(base.bpm||96)+(bpmAdd||0));
    if(typeof drum==="number")t.drum=drum;
    return t;
  }
  MUSIC_TRACKS.wk=cloneTrack("mech","玩家工坊 · 創作工房",-14,1);
  MUSIC_TRACKS.dg_wb=cloneTrack("starlake","討伐副本場 · 等候 Boss",-6,0);
  MUSIC_TRACKS.dg_rooftop=cloneTrack("mech","舊樓天台副本 · 霓虹夜戰",8,2);
  MUSIC_TRACKS.dg_temple=cloneTrack("sky","星塵神殿副本 · 聖歌戰場",10,2);
  MUSIC_TRACKS.dg_mech=MUSIC_TRACKS.dg_mech||cloneTrack("mech","地下工場副本 · 齒輪轟鳴",6,2);
  var DGX912={gelin:"格靈森林副本 · 林間戰鬥",starlake:"星之湖副本 · 湖光戰鬥",
    silan:"絲蘭花田副本 · 花田戰鬥",meteor:"流星之河副本 · 星塵戰鬥",
    ice:"冰花山谷副本 · 冰晶戰鬥",neonstreet:"霓虹後巷副本 · 霓虹戰鬥",
    sky:"天空島副本 · 雲端戰鬥",sea:"海底都市副本 · 深海戰鬥",
    volcano:"火山地帶副本 · 熔岩戰鬥",moon:"月亮基地副本 · 月面戰鬥",
    isles:"星塵浮島副本 · 浮島戰鬥",seaofclouds:"雲海迴廊副本 · 雲海戰鬥",
    temple:"星塵神殿副本 · 神殿戰鬥"};
  Object.keys(DGX912).forEach(function(base){
    var from=MUSIC_TRACKS[base]?base:(base==="neonstreet"?"mech":
      base==="sea"?"starlake":base==="volcano"?"mech":
      base==="moon"?"sky":base==="isles"?"sky":
      base==="seaofclouds"?"sky":base==="temple"?"sky":"niniya");
    MUSIC_TRACKS["dgx_"+base]=cloneTrack(from,DGX912[base],12,2);
  });
  /* dungeon/wk/empty-raid must not fall back to generic battle/royal:
     clear the battle override while in those maps (raid with live boss
     keeps battle music). */
  setInterval(function(){
    safe(function(){
      if(typeof P==="undefined"||!P||typeof musicState==="undefined")return;
      var m=P.map||"";
      var alive=safe(function(){
        var n=0;
        if(typeof monsters!=="undefined")
          n+=monsters.filter(function(x){return x.map===m&&!x.dead}).length;
        if(typeof dynMons!=="undefined")
          n+=dynMons.filter(function(x){return x.map===m&&!x.dead}).length;
        return n})||0;
      if(m==="wk"||/^dgx_/.test(m)||/^dg_/.test(m)){
        if(m==="dg_wb"&&alive>0)return; /* boss fight: battle track ok */
        if(musicState.battleUntil>Date.now())musicState.battleUntil=0;
      }
    });
  },140);
  /* musicCheckTick sets battleUntil then reads it in the same tick:
     after it runs, dungeon/wk/empty-raid force their own track back */
  if(typeof musicCheckTick==="function"){
    var _mct912=musicCheckTick;
    musicCheckTick=function(dt){
      var r=_mct912(dt);
      safe(function(){
        if(typeof P==="undefined"||!P)return;
        var m=P.map||"";
        if(!(m==="wk"||/^dgx_/.test(m)||/^dg_/.test(m)))return;
        var alive=0;
        if(typeof monsters!=="undefined")
          alive+=monsters.filter(function(x){return x.map===m&&!x.dead}).length;
        if(typeof dynMons!=="undefined")
          alive+=dynMons.filter(function(x){return x.map===m&&!x.dead}).length;
        if(m==="dg_wb"&&alive>0)return;
        if(typeof musicState!=="undefined")musicState.battleUntil=0;
        var cur=safe(function(){return window.__MM_AUDIO__&&window.__MM_AUDIO__.current()});
        if(cur==="battle"&&typeof musicSetTrack==="function"&&MUSIC_TRACKS[m])
          musicSetTrack(m);
      });
      return r;
    };
  }
  audit.items.music=true;
});

/* ================= minimap: bigger labels, indoor not blank ================= */
safe(function(){
  if(typeof drawMinimap!=="function")return;
  drawMinimap=function(){
    try{
      var mm=el("minimap");if(!mm||typeof P==="undefined"||!P||typeof MAPS==="undefined")return;
      var c=mm.getContext("2d"),W=mm.width,H=mm.height;
      var sx=W/WORLD.w,sy=H/WORLD.h,m=MAPS[P.map];if(!m)return;
      c.clearRect(0,0,W,H);
      c.fillStyle=m.ground||"#2a3060";c.fillRect(0,0,W,H);
      c.fillStyle="rgba(13,17,48,.20)";c.fillRect(0,0,W,26);
      (m.portals||[]).forEach(function(p){
        c.save();c.translate(p[1]*sx,p[2]*sy);c.rotate(Math.PI/4);
        c.fillStyle="#5cd6ff";c.fillRect(-5,-5,10,10);
        c.strokeStyle="#fff";c.lineWidth=1.6;c.strokeRect(-5,-5,10,10);c.restore();
      });
      var indoor=/^xc_/.test(P.map)||P.map==="home";
      /* landmark labels: max 3, big font, clamped inside, no overlap */
      var lands=[];
      if(indoor){
        lands.push([m.name,800,300]);
        (m.npcs||[]).slice(0,2).forEach(function(n){
          lands.push([String(n.name).replace(/（.*）/,"").slice(0,5),n.x,n.y])});
        if((m.portals||[])[0])lands.push(["出口",m.portals[0][1],m.portals[0][2]]);
      }else{
        var LANDS={niniya:[["森林入口",800,1080],["娛樂場",520,920]],
          xiangcheng:[["冰室",720,820],["廟",1725,820],["碼頭",1200,1600]],
          neonstreet:[["街市",630,700],["酒樓",1440,700],["電車",1050,1113]],
          gelin:[["入口",800,180],["深處",800,980]]};
        lands=(LANDS[P.map]||[]).slice(0,3);
        if(!lands.length&&(m.npcs||[]).length)
          lands.push([String(m.npcs[0].name).slice(0,5),m.npcs[0].x,m.npcs[0].y]);
      }
      c.font="900 19px 'Noto Sans TC',sans-serif";
      c.textAlign="center";c.textBaseline="middle";
      var placed=[];
      lands.slice(0,3).forEach(function(L){
        var x=L[1]*sx,y=Math.max(40,L[2]*sy);
        var w=c.measureText(L[0]).width+14;
        x=Math.max(w/2+2,Math.min(W-w/2-2,x));
        y=Math.min(H-13,y);
        for(var k=0;k<4;k++){
          var hit=placed.some(function(p){
            return Math.abs(p[0]-x)<(p[2]+w)/2&&Math.abs(p[1]-y)<23});
          if(!hit)break;
          y+=k%2?23:-23;y=Math.max(40,Math.min(H-13,y));
        }
        placed.push([x,y,w]);
        c.fillStyle="rgba(10,16,44,.88)";
        if(typeof rr==="function"){rr(c,x-w/2,y-11,w,22,9);c.fill()}
        else c.fillRect(x-w/2,y-11,w,22);
        c.fillStyle="#ffe9a8";c.fillText(L[0],x,y+0.5);
      });
      c.fillStyle="#ffd94d";
      (m.npcs||[]).forEach(function(n){
        c.beginPath();c.arc(n.x*sx,n.y*sy,4.4,0,7);c.fill()});
      c.fillStyle="#ff5d6c";
      safe(function(){monsters.forEach(function(mon){
        if(mon.map===P.map&&!mon.dead){
          c.beginPath();c.arc(mon.x*sx,mon.y*sy,4,0,7);c.fill()}})});
      var px=P.x*sx,py=P.y*sy;
      c.strokeStyle="#ffd94d";c.lineWidth=3;
      c.beginPath();c.arc(px,py,9,0,7);c.stroke();
      c.fillStyle="#fff";c.beginPath();c.arc(px,py,4.6,0,7);c.fill();
      c.strokeStyle="#e83e8c";c.lineWidth=2;c.stroke();
    }catch(e){}
  };
  audit.items.minimap=true;
});

/* nameplates: indoor density cap + never clipped at screen edge */
safe(function(){
  if(typeof nameplate!=="function")return;
  var _plate912=nameplate;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
    try{
      if(typeof P!=="undefined"&&P&&typeof started!=="undefined"&&started){
        var isMe=(name===P.name||name===P.name+" ✓");
        if(!isMe){
          var d=Math.hypot(P.x-x,P.y-y);
          var indoor=/^xc_/.test(P.map)||P.map==="casino"||P.map==="home";
          if(indoor&&d>270)return; /* tea guests etc: only near plates */
          x=Math.max(P.x-425,Math.min(P.x+425,x));
        }
      }
    }catch(e){}
    return _plate912(ctx,x,y,name,sub,color,hpFrac,guild);
  };
  audit.items.nameplates=true;
});
})();
