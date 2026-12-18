/* v29.9.11 RC round2 fixes (915x425). Loaded last.
   Death sealed (attack/move/potion/keys/canvas/daily card), wk/dg_wb empty-field
   explanation, half-save dead continue button, tactics entry first screen,
   ticker wrap+clear on map change, HUD over-limit (park/wk), menu search
   overlap, truncation, mount pill, connection contradiction, collapse handles,
   touch targets >=44, panel paging removed (scroll+search instead).
   Save key/structure unchanged; only additive flags on P. No formal claim. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.11 RC",items:{}};
window.__mm29911=audit;

/* ================= CSS ================= */
var css=[
/* --- death: nothing but the death card --- */
"body.mmDead911 #game #btns,body.mmDead911 #game #potRow,body.mmDead911 #game #chatBox,body.mmDead911 #game #menuBar,body.mmDead911 #game #joy,body.mmDead911 #game #questTracker,body.mmDead911 #game #v25GoalWrap,body.mmDead911 #v25TodayWrap,body.mmDead911 #game #v18Pill,body.mmDead911 #game #chatTicker,body.mmDead911 #game #quickChat,body.mmDead911 #game #v25Tut,body.mmDead911 #game #navBar,body.mmDead911 .mmHandle911{display:none!important}",
"#v28Death{z-index:320!important}",
/* --- ticker: wrap fully (max 3 lines), above joystick, never truncated --- */
"body[data-mm-mode]:not(.chatOpen) #chatTicker.mmShow,body[data-mm-mode]:not(.chatOpen) #chatTicker.v2943Show{left:8px!important;bottom:128px!important;max-width:min(304px,42vw)!important;max-height:64px!important;overflow:hidden!important;white-space:normal!important;text-overflow:clip!important;word-break:break-word!important;line-height:1.35!important;font-size:11.5px!important;padding:6px 10px!important;pointer-events:none!important}",
/* --- menu search must not slide under the close button --- */
"body.menuOpen[data-mm-mode] #menuSearch{width:calc(100% - 58px)!important;max-width:calc(100% - 58px)!important;box-sizing:border-box!important;min-height:44px!important}",
"#mm2954MenuClose{width:44px!important;height:44px!important;min-width:44px!important}",
/* --- truncation: quest text + skill names wrap, never clip --- */
"#questTracker .qHead,#questTracker .qObj,#questTracker .qBody{white-space:normal!important;word-break:break-word!important;overflow:visible!important;text-overflow:clip!important}",
"body[data-mm-mode] #questTracker{width:min(232px,32vw)!important;max-width:min(232px,32vw)!important}",
"body[data-mm-mode] .skillBtn{padding:1px!important}body[data-mm-mode] .skillBtn .skName{display:block!important;width:100%!important;white-space:normal!important;word-break:break-all!important;line-height:1.12!important;font-size:11px!important;padding:0!important;overflow:visible!important}",
/* --- touch targets >=44 --- */
".sw{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}",
".chip{min-height:44px!important;padding:8px 14px!important}",
"#mmTrailerSkip,#mmTrailerUnmute{min-height:44px!important;padding:8px 16px!important}",
".cls{min-height:56px!important}",
"body[data-mm-mode] #menuToggleBtn{min-height:44px!important}",
"body[data-mm-mode] #chatBar button{min-width:44px!important;min-height:44px!important}",
"body[data-mm-mode] #hpPotBtn,body[data-mm-mode] #mpPotBtn{min-width:44px!important;width:auto!important;height:44px!important;min-height:44px!important}",
"body[data-mm-mode] #dodgeBtn,body[data-mm-mode] .skillBtn{width:52px!important;height:52px!important}",
"#panelBody button{min-height:44px!important}",
".menuBtn{min-height:48px!important}",
".menuTab{min-height:44px!important}",
/* --- HUD shrink: park/wk/city back under the line --- */
"@media (orientation:landscape) and (max-height:520px){",
"body[data-mm-mode] #topRight{width:134px!important;padding:4px 6px!important}",
"body[data-mm-mode] #topRight #minimap{width:122px!important;height:74px!important}",
"body[data-mm-mode] #topLeft{width:152px!important;padding:4px 7px!important}",
"body[data-mm-mode] #avatarCv{width:32px!important;height:32px!important}",
"body[data-mm-mode] #v25Goal{display:none!important}",
"body[data-mm-mode] .v25RoundBtn{width:36px!important;height:36px!important;min-width:36px!important;min-height:36px!important}",
"body[data-mm-mode] #connPill{max-width:128px!important;white-space:normal!important;line-height:1.25!important}",
"}",
/* combat: quest tracker + goal hidden (dungeon focus, HUD headroom) */
"body[data-mm-mode=\"combat\"] #questTracker{display:none!important}",
/* safe indoor/casino/park/home: no empty combat pill shells */
"body.mmSafe911 #potRow{display:none!important}",
"body.mmNoMount911 #mountBtn,body.mmNoMount911 #v14FlyBtn,body.mmNoMount911 #v14MechaBtn{display:none!important}",
"body.mmEmpty911 #game #btns,body.mmEmpty911 #game #potRow{display:none!important}",
"body.mmPark911 #game #questTracker{display:none!important}",
"body.mmPark911 #v15Prompt,body.mmPark911 #v15Info{font-size:11.5px!important;padding:5px 10px!important;max-width:min(220px,30vw)!important;white-space:normal!important;line-height:1.3!important}",
/* --- collapse handles (Ng rule: everything collapsible, handle stays) --- */
".mmHandle911{display:block!important;position:fixed;z-index:60;width:30px;height:44px;border-radius:10px;border:1.5px solid rgba(170,185,255,.7);background:rgba(13,17,48,.82);color:#dfe5ff;font-size:15px;font-weight:900;padding:0}",
"#mmHandleQuest{left:2px;top:118px}",
"#mmHandleMap{right:2px;top:118px}",
"body.mmHideQuest911 #questTracker{display:none!important}",
"body.mmHideMap911 #topRight{display:none!important}",
/* --- empty-field banner (wk / dg_wb) --- */
"#mmEmpty911{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:55;width:min(420px,66vw);background:rgba(13,17,48,.94);border:2px solid #ffd94d;border-radius:16px;padding:12px 16px;color:#eef1ff;font-size:13.5px;line-height:1.5;text-align:center;box-shadow:0 10px 26px rgba(0,0,0,.5)}",
"#mmEmpty911 b{color:#ffd94d;font-size:15px}",
"#mmEmpty911 .mmEmptyBtns{display:flex;gap:8px;margin-top:10px}",
"#mmEmpty911 button{flex:1;min-height:44px;border-radius:11px;border:0;font-weight:900;font-size:13.5px;background:linear-gradient(180deg,#ffd94d,#ffb03c);color:#5b2d00}",
"#mmEmpty911 button.ghost{background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.45)}",
/* --- panels: full height available, compact rows, no pager --- */
"#panel{max-height:calc(100dvh - 14px)!important}",
"#panelBody .row{padding-top:6px!important;padding-bottom:6px!important}",
"#mmPager98{display:none!important}",
/* tactics quick entry bar pinned at panel top */
"#mmTacticsQuick911{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 12px}",
"#mmTacticsQuick911 button{min-height:52px;border-radius:13px;border:0;font-weight:900;font-size:14.5px;background:linear-gradient(180deg,#ff8ab5,#e83e8c);color:#fff}",
"#mmTacticsQuick911 button.alt{background:linear-gradient(180deg,#5cd6ff,#3c6fe8)}"
].join("\n");
var st=document.createElement("style");st.id="mm29911Style";st.textContent=css;
document.head.appendChild(st);

/* ================= death sealed ================= */
function isDead911(){
  try{
    if(typeof v28!=="undefined"&&v28.dead)return true;
    var dv=el("v28Death");
    return !!(dv&&dv.classList.contains("show"));
  }catch(e){return false}
}
audit.isDead=isDead911;
function sealInputs911(){
  safe(function(){
    if(typeof keys!=="undefined"){keys.w=keys.a=keys.s=keys.d=keys.atk=false}
    if(typeof joyVec!=="undefined"){joyVec.x=0;joyVec.y=0}
    if(typeof atkHeld!=="undefined")atkHeld=false;
    if(typeof autoMove!=="undefined")autoMove=false;
    if(typeof targetId!=="undefined")targetId=null;
    if(typeof nav!=="undefined"&&nav&&typeof cancelNav==="function")cancelNav("death");
  });
}
function applyDeathUi911(){
  var dead=isDead911();
  document.body.classList.toggle("mmDead911",dead);
  if(dead){
    sealInputs911();
    safe(function(){
      if(P&&P.hp!==0){P.hp=0;if(typeof updateHud==="function")updateHud()}
      ["btns","potRow","chatBox","menuBar","joy","questTracker","v25GoalWrap","navBar"].forEach(function(id){
        var n=el(id);if(n)n.style.setProperty("display","none","important");
      });
    });
    safe(function(){
      var tw=el("v25TodayWrap");if(tw)tw.classList.remove("show");
      var pw=el("panelWrap");if(pw)pw.style.display="none";
      if(typeof panelOpen!=="undefined")panelOpen=null;
      document.body.classList.remove("menuOpen","chatOpen");
      var qc=el("quickChat");if(qc)qc.classList.remove("open");
    });
  }else{
    safe(function(){
      ["btns","potRow","chatBox","menuBar","joy","questTracker","v25GoalWrap","navBar"].forEach(function(id){
        var n=el(id);if(n&&n.style.getPropertyPriority("display")==="important")n.style.removeProperty("display");
      });
    });
  }
  return dead;
}
/* wrap every action entry point */
["doAttack","doDodge"].forEach(function(fn){
  if(typeof window[fn]==="function"){
    var orig=window[fn];
    window[fn]=function(){if(isDead911()){sealInputs911();return}return orig.apply(this,arguments)};
  }
});
if(typeof doSkill==="function"){
  var _skill=doSkill;
  doSkill=function(i){if(isDead911()){sealInputs911();return}return _skill(i)};
}
if(typeof usePotion==="function"){
  var _pot911=usePotion;
  usePotion=function(kind){
    if(isDead911()){sealInputs911();return} /* no wasted potion while dead */
    return _pot911(kind);
  };
}
if(typeof startNav==="function"){
  var _nav=startNav;
  startNav=function(){if(isDead911())return;return _nav.apply(this,arguments)};
}
if(typeof v25ShowEnterCard==="function"){
  var _card=v25ShowEnterCard;
  v25ShowEnterCard=function(){if(isDead911())return;return _card()};
}
/* keyboard + canvas + joystick capture while dead */
document.addEventListener("keydown",function(e){
  if(!isDead911())return;
  var k=(e.key||"").toLowerCase();
  if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","q","e","shift","k","1","2","3","4"].indexOf(k)>=0){
    e.stopPropagation();e.preventDefault();sealInputs911();
  }
},true);
document.addEventListener("pointerdown",function(e){
  if(!isDead911())return;
  var t=e.target;
  if(t&&t.closest&&t.closest("#v28Death"))return; /* revive buttons only */
  e.stopPropagation();e.preventDefault();sealInputs911();
},true);
/* persist death map so reload-in-dungeon revives at the dungeon entrance */
if(typeof v28Die==="function"){
  var _die911=v28Die;
  v28Die=function(){
    _die911();
    safe(function(){
      if(P){P.v29911deadMap=P.map;P.v29910dead=true;
        if(typeof saveGame==="function")saveGame()}
    });
    applyDeathUi911();
  };
}
if(typeof v28ReviveHome==="function"){
  var _rev911=v28ReviveHome;
  v28ReviveHome=function(){
    var dm=safe(function(){return (typeof v28!=="undefined"&&v28.deadMap)||(P&&P.v29911deadMap)||""})||"";
    _rev911();
    safe(function(){
      if(P){P.v29910dead=false;P.v29911deadMap=""}
      if(dm&&dm!=="wk"&&typeof MAPS!=="undefined"&&MAPS[dm]&&MAPS[dm].dungeon&&P&&P.map==="niniya"){
        P.map=dm;P.x=800;P.y=980; /* dungeon entrance, not royal city */
        if(typeof onMapChanged==="function")onMapChanged();
        if(typeof updateHud==="function")updateHud();
        if(typeof toast==="function")toast("🏰 喺副本入口復活，唔扣裝備金幣");
      }
      if(typeof saveGame==="function")saveGame();
    });
    applyDeathUi911();
  };
}
if(typeof v28ReviveByFriend==="function"){
  var _revF=v28ReviveByFriend;
  v28ReviveByFriend=function(){var r=_revF();safe(function(){if(P){P.v29910dead=false;P.v29911deadMap=""}});applyDeathUi911();return r};
}
/* reload while dead: restore death map + modal, daily card never stacks */
if(typeof enterGame==="function"){
  var _enter911=enterGame;
  enterGame=function(){
    var dm=safe(function(){return P&&P.v29910dead?(P.v29911deadMap||P.map):""})||"";
    var r=_enter911();
    safe(function(){
      if(dm&&P&&typeof MAPS!=="undefined"&&MAPS[dm]){
        if(P.map!==dm){P.map=dm;P.x=800;P.y=980}
        P.hp=0;
        if(typeof v28!=="undefined"){v28.dead=false;v28.deadMap=dm}
        if(typeof v28Die==="function")v28Die();
        var home=el("v28DeathHome");
        var inDg=MAPS[dm].dungeon||dm==="wk";
        if(home)home.textContent=inDg?"🏰 返副本入口復活":"🏠 返皇城休息";
        var tw=el("v25TodayWrap");if(tw)tw.classList.remove("show");
        if(typeof onMapChanged==="function")onMapChanged();
        if(typeof updateHud==="function")updateHud();
      }
    });
    applyDeathUi911();
    return r;
  };
}
setInterval(applyDeathUi911,60);
if(typeof updateHud==="function"){
  var _hud911=updateHud;
  updateHud=function(){
    if(isDead911()&&typeof P!=="undefined"&&P)P.hp=0;
    return _hud911();
  };
}
audit.items.deathSealed=true;

/* ================= half/corrupt save: no dead continue button ================= */
function saveValid911(s){
  return !!(s&&typeof s.name==="string"&&s.name&&
    typeof s.lv==="number"&&isFinite(s.lv)&&s.lv>=1&&
    s.stats&&typeof s.stats.vit==="number"&&typeof s.stats.str==="number");
}
function mapName911(id){
  if(typeof MAPS!=="undefined"&&MAPS[id])return MAPS[id].name;
  if(/^dgx_/.test(id||"")){
    var base=id.slice(4);
    if(typeof MAPS!=="undefined"&&MAPS[base])return MAPS[base].name+"副本";
    return "探險副本";
  }
  if(id==="dg_wb")return "討伐副本場";
  if(id==="wk")return "玩家副本";
  return "尼尼亞皇城";
}
function fixTitle911(){
  safe(function(){
    if(typeof started!=="undefined"&&started)return;
    var raw=null;try{raw=localStorage.getItem("mengmeng-online-v1")}catch(e){}
    if(!raw)return;
    var s=null;try{s=JSON.parse(raw)}catch(e){}
    var cb=el("continueBox"),cr=el("createBox");
    if(!saveValid911(s)){
      /* half save: hide the contradictory continue entry entirely;
         rescue box (v29.9.10) + create character remain */
      if(cb)cb.style.display="none";
      var who=el("continueWho"),mt=el("continueMeta");
      if(who)who.textContent="";if(mt)mt.textContent="";
      if(cr)cr.style.display="block";
      audit.items.halfSaveHidden=true;
      return;
    }
    /* valid save: continue meta must name the real map (incl. dungeon)
       and say so when the character died there */
    var meta=el("continueMeta");
    if(meta){
      var txt="Lv."+s.lv+" "+(typeof raceOf==="function"?raceOf(s.race).name:"")+
        " · "+(typeof classOf==="function"?classOf(s.cls).name:"")+
        " · "+(s.v29910dead?mapName911(s.v29911deadMap||s.map)
          :(/^dgx_/.test(s.map||"")?mapName911(s.map.slice(4))+"（副本入口）":mapName911(s.map)))+
        (s.v29910dead?"（陣亡中，入去㩒復活）":"");
      if(meta.textContent!==txt)meta.textContent=txt;
    }
  });
}
if(typeof showTitle==="function"){
  var _title911=showTitle;
  showTitle=function(){var r=_title911();fixTitle911();return r};
}
setTimeout(fixTitle911,300);setTimeout(fixTitle911,900);
audit.items.halfSave=true;

/* ================= wk / dg_wb empty field: explain, hide combat ================= */
var emptyBox=null;
function ensureEmptyBox911(){
  if(emptyBox&&document.body.contains(emptyBox))return emptyBox;
  emptyBox=document.createElement("div");emptyBox.id="mmEmpty911";
  emptyBox.style.display="none";
  document.body.appendChild(emptyBox);
  return emptyBox;
}
function fmtSecs911(sec){
  sec=Math.max(0,Math.round(sec));
  var m=Math.floor(sec/60),s=sec%60;
  return m>0?(m+" 分 "+s+" 秒"):(s+" 秒");
}
function emptyFieldTick911(){
  safe(function(){
    var box=ensureEmptyBox911();
    if(typeof started==="undefined"||!started||!P||isDead911()){box.style.display="none";return}
    var mons=(typeof monsters!=="undefined")?monsters.filter(function(m){return m.map===P.map&&!m.dead}).length:0;
    var dyn=(typeof dynMons!=="undefined")?dynMons.filter(function(m){return m.map===P.map&&!m.dead}).length:0;
    var alive=mons+dyn;
    var isWk=P.map==="wk",isWb=P.map==="dg_wb";
    document.body.classList.toggle("mmEmpty911",!!((isWk||isWb)&&alive===0));
    if((isWk||isWb)&&alive===0){
      var html="";
      if(isWb){
        var wb=(typeof world!=="undefined"&&world.wb)?world.wb:null;
        var wait=(wb&&wb.state==="wait"&&wb.nextAt)?fmtSecs911((wb.nextAt-Date.now())/1000):null;
        html="<b>⚔️ 討伐副本場（等緊世界 Boss）</b><br>而家場入面冇怪，唔係壞咗。"+
          (wait?("下一隻世界 Boss 約 <b>"+wait+"</b> 後喺呢度出現，出現前 1 分鐘會全服公告。")
               :"世界 Boss 每約 20 分鐘喺呢度出現，出現前 1 分鐘會全服公告。")+
          "<br>等嘅時候可以先返皇城做任務，Boss 出現再入嚟打。";
      }else{
        html="<b>🛠️ 玩家副本（未開局）</b><br>而家冇開緊嘅玩家副本，所以場入面冇怪，唔係壞咗。"+
          "<br>去「☰ 功能 → 🛠️ 工坊」揀一個玩家副本開始，或者入朋友俾你嘅分享碼先會開局。";
      }
      html+='<div class="mmEmptyBtns"><button type="button" id="mmEmptyLeave911">🏠 返尼尼亞皇城</button>'+
        '<button type="button" class="ghost" id="mmEmptyStay911">留喺度等</button></div>';
      if(box.dataset.mmHtml!==html){box.innerHTML=html;box.dataset.mmHtml=html;
        var lv=el("mmEmptyLeave911"),sy=el("mmEmptyStay911");
        if(lv)lv.addEventListener("click",function(){
          safe(function(){P.map="niniya";P.x=800;P.y=700;
            if(typeof onMapChanged==="function")onMapChanged();
            if(typeof updateHud==="function")updateHud();
            if(typeof saveGame==="function")saveGame()});
        });
        if(sy)sy.addEventListener("click",function(){box.style.display="none";box.dataset.mmStay=P.map});
      }
      if(box.dataset.mmStay!==P.map)box.style.display="block";
      /* empty field is not combat: hide combat group, city HUD rules */
      document.body.dataset.mmMode="city";
      var btns=el("btns");if(btns)btns.style.display="none";
    }else{
      box.style.display="none";box.dataset.mmStay="";
      var b2=el("btns");
      if(b2&&b2.style.display==="none"&&typeof MAPS!=="undefined"&&MAPS[P.map]&&MAPS[P.map].dungeon&&alive>0)
        b2.style.display="";
    }
  });
}
setInterval(emptyFieldTick911,700);
audit.items.emptyField=true;

/* ================= ticker: clear on map change, auto-hide, AI label ================= */
var tickerTimer911=null;
function clearTicker911(){
  safe(function(){
    var t=el("chatTicker");if(!t)return;
    t.classList.remove("mmShow","v2943Show");t.textContent="";
  });
}
if(typeof onMapChanged==="function"){
  var _omc911=onMapChanged;
  onMapChanged=function(){clearTicker911();return _omc911()};
}
if(typeof sysMsg==="function"){
  var _sys911=sysMsg;
  sysMsg=function(t){
    /* no high-level chapter push for new players */
    if(typeof P!=="undefined"&&P&&P.lv<30&&/星塵群島開放|第五章/.test(String(t)))return;
    return _sys911(t);
  };
}
setInterval(function(){
  safe(function(){
    var t=el("chatTicker");if(!t)return;
    if(/路人小芬/.test(t.textContent))t.textContent=t.textContent.replace(/路人小芬/g,"AI居民·小芬");
    var shown=t.classList.contains("mmShow")||t.classList.contains("v2943Show");
    if(shown&&t.textContent&&!tickerTimer911){
      tickerTimer911=setTimeout(function(){clearTicker911();tickerTimer911=null},6500);
    }
  });
},500);
audit.items.ticker=true;

/* ================= mount pill + safe-area shells ================= */
setInterval(function(){
  safe(function(){
    if(typeof started==="undefined"||!started||!P)return;
    var indoor=/^xc_/.test(P.map)||P.map==="casino"||P.map==="home"||P.map==="park";
    document.body.classList.toggle("mmSafe911",indoor);
    document.body.classList.toggle("mmPark911",P.map==="park");
    var noMount=!P.mount||indoor||P.map==="wk"||
      (el("v26Wrap")&&el("v26Wrap").classList.contains("show"));
    document.body.classList.toggle("mmNoMount911",!!noMount);
  });
},600);
audit.items.mountPill=true;

/* ================= connection: one truth, no duplicate pill ================= */
setInterval(function(){
  safe(function(){
    var conn=el("connText"),pill=el("v253Pill");
    if(!conn||!pill)return;
    var state=(typeof v13!=="undefined"&&v13.enabled)?v13.state:"off";
    var inRoom=(typeof net!=="undefined"&&(net.role==="host"||net.role==="guest"));
    if(inRoom)return; /* room text already single-source */
    if(state==="connecting"){
      if(conn.textContent!=="🟡 連接緊持久世界…")conn.textContent="🟡 連接緊持久世界…";
      pill.style.display="none";
    }else if(state==="paused"){
      var pausedTxt="🌍 持久世界暫停（家園入面）· 單機中";
      if(conn.textContent!==pausedTxt)conn.textContent=pausedTxt;
      pill.style.display="none";
    }else if(state!=="on"){
      if(/連接緊|持久世界/.test(conn.textContent)&&!/離線/.test(conn.textContent))
        conn.textContent="⚪ 離線模式 · 㩒我連線";
      if(/離線/.test(conn.textContent))pill.style.display="none";
    }else{
      pill.style.display="";
    }
  });
},800);
audit.items.conn=true;

/* ================= collapse handles ================= */
safe(function(){
  var prefs={};
  try{prefs=JSON.parse(localStorage.getItem("mm911handles")||"{}")}catch(e){}
  function savePrefs(){try{localStorage.setItem("mm911handles",JSON.stringify(prefs))}catch(e){}}
  function makeHandle(id,label,cls,key){
    var b=document.createElement("button");
    b.id=id;b.className="mmHandle911";b.type="button";
    b.setAttribute("aria-label",label);
    function sync(){
      var hidden=!!prefs[key];
      document.body.classList.toggle(cls,hidden);
      b.textContent=hidden?"›":"‹";
      if(id==="mmHandleMap")b.textContent=hidden?"‹":"›";
      b.title=hidden?("展開"+label):("收起"+label);
    }
    b.addEventListener("click",function(){prefs[key]=!prefs[key];savePrefs();sync()});
    document.body.appendChild(b);sync();
    return b;
  }
  makeHandle("mmHandleQuest","任務追蹤","mmHideQuest911","quest");
  makeHandle("mmHandleMap","小地圖","mmHideMap911","map");
  setInterval(function(){
    var show=(typeof started!=="undefined"&&started)&&!isDead911();
    ["mmHandleQuest","mmHandleMap"].forEach(function(id){
      var b=el(id);if(b){b.style.visibility=show?"visible":"hidden";b.style.setProperty("display",show?"block":"none","important")} 
    });
  },600);
});
audit.items.handles=true;

/* ================= panels: no paging, tactics entry first screen ================= */
function panelEnhance911(name){
  safe(function(){
    var body=el("panelBody");if(!body)return;
    /* remove generic pager + unhide everything it hid: scroll instead */
    var pager=el("mmPager98");var hadPager=!!pager;if(pager)pager.remove();
    if(hadPager||name==="nav"){
      [].slice.call(body.children).forEach(function(c){
        if(c.style&&c.style.display==="none"&&!c.dataset.mmKeepHidden&&
           !c.dataset.mmLbl99)c.style.display="";
      });
    }
    /* duplicate headings (audio panel title x2) */
    var seen={};
    body.querySelectorAll("h2").forEach(function(h){
      var t=h.textContent.trim();
      if(seen[t])h.remove();else seen[t]=1;
    });
    if(name==="tactics"&&!el("mmTacticsQuick911")){
      var quick=document.createElement("div");quick.id="mmTacticsQuick911";
      quick.innerHTML=
        '<button type="button" data-v26-act="startAi">🤖 同 AI 練習（即刻開局）</button>'+
        '<button type="button" class="alt" data-v26-act="tutorial">🎓 戰棋教學（唔限時）</button>'+
        '<button type="button" class="alt" data-v26-act="ranked">🏅 打排位賽</button>'+
        '<button type="button" class="alt" data-v26-act="start2v2">👥 2v2 開打</button>';
      var h2=body.querySelector("h2");
      if(h2&&h2.nextSibling)body.insertBefore(quick,h2.nextSibling);
      else body.insertBefore(quick,body.firstChild);
      /* 2v2 difficulty buttons are not start buttons: say so */
      body.querySelectorAll("[data-v26-diff]").forEach(function(b){
        if(!/難度/.test(b.textContent))b.textContent="2v2 難度："+b.textContent.replace(/^AI\s*/,"");
      });
    }
    var panel=el("panel");if(panel)panel.scrollTop=0;
  });
}
if(typeof openPanel==="function"){
  var _open911=openPanel;
  openPanel=function(name,html){
    var r=_open911(name,html);
    panelEnhance911(name);
    setTimeout(function(){panelEnhance911(name)},60);
    return r;
  };
}
audit.items.panels=true;
audit.items.hud=true;
audit.items.touch=true;
})();
