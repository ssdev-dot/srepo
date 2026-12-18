/* v29.9.14 RC round5 fixes (915x425). Loaded last.
   Joystick centre touch (handle covered knob + knob touch-action auto),
   HUD union incl. daily pill <=12% city, quest tracker no truncation,
   long panels accordion (choose on first screen, no long scroll),
   chat/menu mutual exclusion + no overlap, handles fixed slots (no
   shifting, never over joystick/function/chat/daily controls),
   tactics title/result banner. Save key/structure unchanged.
   Still RC test build: NOT formal release (real-device gates open).
   v29.9.15 round6: HUD geometry/slots/handle-drag patched here so the
   915 layer never fights this guard; city HUD incl. joystick <=12%. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.14 RC",items:{}};
window.__mm29914=audit;

var css=[
/* ===== joystick: knob never eats the gesture ===== */
"#joy,#joyKnob{touch-action:none!important}",
"#joyKnob{pointer-events:none!important}",
/* ===== busy overlays: chat/menu never overlap each other or pill ===== */
"html body.menuOpen[data-mm-mode] #mmBadgeReason,html body.menuOpen[data-mm-mode] #game #joy{visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
"html body.menuOpen[data-mm-mode] #game #chatBox{display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;z-index:30!important}",
"html body.chatOpen[data-mm-mode] #menuGrid,html body.chatOpen[data-mm-mode] #mmBadgeReason{visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
"body.mmDead913 #v26Wrap{visibility:hidden!important;pointer-events:none!important}",
/* ===== panel accordion ===== */
".mmAccHead914{display:flex!important;align-items:center;gap:8px;width:100%;height:48px!important;min-height:48px!important;margin:6px 0 0;padding:8px 12px;border-radius:12px;border:1.5px solid rgba(150,165,255,.55);background:rgba(38,48,110,.85);color:#fff;font-size:14.5px;font-weight:900;text-align:left;box-sizing:border-box}",
".mmAccHead914 .mmAccMeta914{margin-left:auto;font-size:12px;font-weight:800;color:#ffe9a8;white-space:nowrap}",
".mmAccBody914{padding:2px 0 6px}",
"#mmAccChips914{position:sticky;top:52px;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:6px 2px;background:rgba(13,17,48,.97);scrollbar-width:none}",
"#mmAccChips914 button{flex:0 0 auto;min-height:44px;padding:6px 12px;border-radius:999px;border:1.5px solid rgba(150,165,255,.6);background:rgba(255,255,255,.08);color:#fff;font-size:13px;font-weight:800;white-space:nowrap}",
/* tactics cards readable */
"#v26Panel .v26Card .cn,#v26Panel .v273Mini .mName{font-size:13.5px!important}",
"#v26Panel .v26Card .cFx,#v26Panel .v273Mini .mFx{font-size:12px!important}",
"@media (orientation:landscape) and (max-height:520px){",
/* ===== HUD shrink: union incl. daily pill + handles + mute <=12% ===== */
"body[data-mm-mode] #game #topLeft{width:156px!important;min-width:156px!important;max-width:156px!important;height:50px!important;top:8px!important;left:8px!important;padding:4px 5px!important;gap:6px!important;box-sizing:border-box!important;transform:none!important;overflow:hidden!important}",
"body[data-mm-mode] #avatarCv{width:30px!important;height:30px!important;flex:0 0 30px!important}",
"body[data-mm-mode] #topLeft .nm{display:inline-block!important;vertical-align:middle;max-width:50px!important;font-size:12px!important;line-height:1.3!important}",
"body[data-mm-mode] #topLeft .lv{display:inline-block!important;vertical-align:middle;margin-left:3px!important;font-size:10px!important;line-height:1.3!important;white-space:nowrap!important}",
"body[data-mm-mode] #topLeft .bar{width:106px!important;height:10px!important;margin-top:3px!important}",
"body[data-mm-mode] #topLeft .bar span{font-size:8.5px!important;line-height:10px!important}",
"body[data-mm-mode] #game #questTracker{width:206px!important;max-width:206px!important;top:64px!important;left:8px!important;padding:4px 28px 4px 28px!important;box-sizing:border-box!important}",
"body[data-mm-mode]:not(.mmExpanded) #questTracker,body[data-mm-mode] #questTracker:not(.mmExpanded){height:28px!important}",
"body[data-mm-mode=\"combat\"] #questTracker{width:172px!important;max-width:172px!important;top:80px!important}",
"#questTracker .qObj{font-size:12.5px!important;line-height:1.35!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important}",
"body[data-mm-mode] #game #topRight{width:104px!important;max-width:104px!important;height:74px!important;top:8px!important;right:8px!important;padding:0!important;box-sizing:border-box!important;overflow:hidden!important}",
"body[data-mm-mode] #game #topRight #minimap{width:96px!important;height:48px!important;margin-left:auto!important;display:block!important}",
"body[data-mm-mode] #game #mapName{width:84px!important;max-width:84px!important;font-size:11px!important;padding:2px 4px!important}",
"body[data-mm-mode] #game #topRight .mmStatusRow{width:104px!important;max-width:104px!important;margin:2px 0 0 0!important;height:20px!important;font-size:9.5px!important;padding:1px 3px!important;gap:2px!important;box-sizing:border-box!important;overflow:hidden!important}",
"body[data-mm-mode] #joy,body[data-mm-mode=\"combat\"] #joy{width:80px!important;height:80px!important;left:8px!important;bottom:8px!important}",
"body[data-mm-mode] #joyKnob{width:40px!important;height:40px!important}",
"body:not(.chatOpen)[data-mm-mode] #game #chatBox{left:96px!important;bottom:8px!important;padding:0!important;width:132px!important;max-width:132px!important}",
"body:not(.chatOpen)[data-mm-mode] #chatBar{gap:0!important}",
"body:not(.chatOpen)[data-mm-mode] #chatToggle,body:not(.chatOpen)[data-mm-mode] #quickChatBtn,body:not(.chatOpen)[data-mm-mode] #v11EmoteBtn{width:44px!important;min-width:44px!important;max-width:44px!important;height:44px!important;min-height:44px!important;flex:0 0 44px!important;padding:0 2px!important;font-size:11px!important;line-height:1.15!important;white-space:normal!important}",
"html body[data-mm-mode=\"city\"]:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show,html body[data-mm-mode=\"combat\"]:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show{left:300px!important;right:auto!important;transform:none!important;bottom:8px!important;width:124px!important;max-width:124px!important;height:44px!important;min-height:44px!important;padding:4px 6px 4px 35px!important;font-size:11px!important;line-height:1.25!important;white-space:normal!important;box-sizing:border-box!important;text-align:left!important}",
"body[data-mm-mode] #v15Prompt{right:9px!important;bottom:9px!important;min-width:0!important;max-width:132px!important;min-height:44px!important;padding:6px 10px!important;font-size:12px!important}",
/* chat open: compact, input always in frame */
"body.chatOpen[data-mm-mode] #chatBox{left:96px!important;bottom:8px!important;width:min(360px,46vw)!important;max-width:min(360px,46vw)!important;padding:8px!important}",
"body.chatOpen[data-mm-mode] #chatLog{height:48px!important;max-height:48px!important;margin:4px 0!important}",
"body.chatOpen[data-mm-mode] #joy{left:8px!important;bottom:8px!important;width:80px!important;height:80px!important}",
/* menu open: one screen, tabs >=44, never over chat */
"body.menuOpen[data-mm-mode] #menuGrid{top:9px!important;right:9px!important;width:min(640px,calc(100vw - 130px))!important;height:calc(100dvh - 18px)!important;max-height:calc(100dvh - 18px)!important}",
"body[data-mm-mode] #menuTabs button{min-height:44px!important}",
/* workshop editor canvas fits better */
"#panelBody canvas{max-height:300px!important}",
"#panelBody .chips{display:flex!important;flex-wrap:wrap!important;gap:4px!important}",
"#panelBody .chips button{flex:1 1 17%!important;min-height:44px!important;padding:3px 5px!important;font-size:11.5px!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29914Style";st.textContent=css;
document.head.appendChild(st);

/* ================= joystick centre touch =================
   Root cause round5: the joy collapse handle sat over the knob and
   912/913 placers fought, so a thumb starting on the knob hit the
   handle. Fix: knob pointer-events none + touch-action none, handle
   moved to a fixed slot clear of the knob, and our own capture-phase
   joystick driver so centre starts always move the character. */
safe(function(){
  var joy=el("joy"),knob=el("joyKnob");if(!joy||!knob)return;
  var pid=null;
  function drive(e){
    var r=joy.getBoundingClientRect();
    var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    var mag=Math.sqrt(dx*dx+dy*dy),max=Math.max(34,r.width*0.38);
    if(mag>max){dx=dx/mag*max;dy=dy/mag*max}
    if(typeof joyVec!=="undefined"){joyVec.x=dx/max;joyVec.y=dy/max}
    knob.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))";
  }
  function reset(){
    pid=null;
    if(typeof joyVec!=="undefined"){joyVec.x=0;joyVec.y=0}
    if(typeof joyId!=="undefined")joyId=null;
    knob.style.transform="translate(-50%,-50%)";
  }
  joy.addEventListener("pointerdown",function(e){
    pid=e.pointerId;
    try{joy.setPointerCapture(e.pointerId)}catch(err){}
    drive(e);e.preventDefault();
  },true);
  joy.addEventListener("pointermove",function(e){
    if(e.pointerId===pid){drive(e);e.preventDefault()}
  },true);
  joy.addEventListener("pointerup",function(e){if(e.pointerId===pid)reset()},true);
  joy.addEventListener("pointercancel",function(e){if(e.pointerId===pid)reset()},true);
  audit.items.joystick=true;
});

safe(function(){
  ["mmHandle912_joy","mmHandle912_chat"].forEach(function(id){
    var b=el(id),joy=el("joy"),knob=el("joyKnob");
    if(!b||!joy||!knob||b.dataset.mmDrag914)return;
    b.dataset.mmDrag914="1";
    var sx=0,sy=0,dragged=false,pid=null;
    b.addEventListener("pointerdown",function(e){
      sx=e.clientX;sy=e.clientY;dragged=false;pid=e.pointerId;
      try{b.setPointerCapture(e.pointerId)}catch(err){}
    },true);
    b.addEventListener("pointermove",function(e){
      if(e.pointerId!==pid)return;
      if(Math.hypot(e.clientX-sx,e.clientY-sy)>6)dragged=true;
      if(!dragged)return;
      /* relative to grab point: handle sits away from joy centre, an
         absolute vector saturates upward and barely moves (round6) */
      var dx=e.clientX-sx,dy=e.clientY-sy;
      var mag=Math.sqrt(dx*dx+dy*dy),max=34;
      if(mag>max){dx=dx/mag*max;dy=dy/mag*max}
      if(typeof joyVec!=="undefined"){joyVec.x=dx/max;joyVec.y=dy/max}
      knob.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))";
      e.preventDefault();
    },true);
    function end(e){
      if(e.pointerId!==pid)return;
      pid=null;
      if(dragged){
        if(typeof joyVec!=="undefined"){joyVec.x=0;joyVec.y=0}
        knob.style.transform="translate(-50%,-50%)";
        b.dataset.mmSuppress914="1";
        setTimeout(function(){delete b.dataset.mmSuppress914},350);
      }
      dragged=false;
    }
    b.addEventListener("pointerup",end,true);
    b.addEventListener("pointercancel",end,true);
    b.addEventListener("click",function(e){
      if(b.dataset.mmSuppress914){e.stopPropagation();e.preventDefault()}
    },true);
  });
});

/* ================= handles: fixed slots, one authority ================= */
var SLOTS914={
  mmHandle912_topLeft:{x:0,y:8,hide:"mmHideTopLeft912",target:"topLeft"},
  mmHandleQuest:{x:0,y:50,hide:"mmHideQuest911",target:"questTracker"},
  mmHandle912_joy:{x:0,y:324,hide:"mmHideJoy912",target:"joy"},
  mmHandle912_chat:{x:72,y:373,hide:"mmHideChat912",target:"chatBox"},
  mmHandle912_daily:{x:300,y:373,hide:"mmHideDaily912",target:"mmBadgeReason",daily:true},
  mmHandle912_menu:{x:771,y:8,hide:"mmHideMenu912",target:"menuBar"},
  mmHandleMap:{x:875,y:30,hide:"mmHideMap911",target:"topRight"},
  mmHandle912_btns:{x:883,y:176,hide:"mmHideBtns912",target:"btns",combat:true}
};
function smallLand914(){return innerWidth>innerHeight&&innerHeight<=520}
function busy914(){
  return safe(function(){
    if(typeof started==="undefined"||!started)return true;
    if(typeof v28!=="undefined"&&v28.dead)return true;
    var dv=el("v28Death");if(dv&&dv.classList.contains("show"))return true;
    if(typeof panelOpen!=="undefined"&&panelOpen)return true;
    var pw=el("panelWrap");
    if(pw&&getComputedStyle(pw).display!=="none"&&pw.getBoundingClientRect().width>0)return true;
    var tw=el("v26Wrap");if(tw&&tw.classList.contains("show"))return true;
    if(document.body.classList.contains("menuOpen")||
       document.body.classList.contains("chatOpen"))return true;
    var mode=document.body.dataset.mmMode;
    if(mode==="panel"||mode==="dialogue"||mode==="focus")return true;
    var today=el("v25TodayWrap");
    if(today&&today.classList.contains("show"))return true;
    return false;
  })!==false;
}
var guarding914=false;
function guardHandles914(){
  if(guarding914||!smallLand914())return;
  guarding914=true;
  safe(function(){
    var busy=busy914();
    Object.keys(SLOTS914).forEach(function(id){
      var b=el(id);if(!b)return;
      var g=SLOTS914[id];
      var collapsed=document.body.classList.contains(g.hide);
      var t=el(g.target);
      var tVis=t&&getComputedStyle(t).display!=="none"&&
        getComputedStyle(t).visibility!=="hidden"&&
        t.getBoundingClientRect().width>0;
      var show=!busy&&(tVis||collapsed);
      if(g.daily&&!collapsed&&!(t&&t.classList.contains("show")))show=false;
      if(g.combat&&!collapsed&&document.body.dataset.mmMode!=="combat")show=false;
      var wantL=g.x+"px",wantT=g.y+"px",wantD=show?"block":"none";
      if(b.style.left!==wantL)b.style.setProperty("left",wantL,"important");
      if(b.style.top!==wantT)b.style.setProperty("top",wantT,"important");
      if(b.style.right!=="auto")b.style.setProperty("right","auto","important");
      if(b.style.display!==wantD)b.style.setProperty("display",wantD,"important");
    });
    var mute=el("mmMute912");
    if(mute){
      var wantD=busy?"none":"block";
      if(mute.style.display!==wantD)mute.style.setProperty("display",wantD,"important");
    }
    /* quest objective: shrink font until it fits, never truncate */
    var q=el("questTracker");
    if(q&&!q.classList.contains("mmExpanded")&&
       Date.now()-(guardHandles914._qAt||0)>500){
      guardHandles914._qAt=Date.now();
      var obj=q.querySelector(".qObj");
      if(obj&&obj.textContent&&obj.clientWidth>0){
        if(obj.dataset.mmFit914!==obj.textContent){
          obj.dataset.mmFit914=obj.textContent;
          obj.dataset.mmFs914="12.5";
          obj.style.setProperty("font-size","12.5px","important");
        }
        var fs=parseFloat(obj.dataset.mmFs914||"12.5");
        while(obj.scrollWidth>obj.clientWidth+1&&fs>10){
          fs-=0.5;obj.style.setProperty("font-size",fs+"px","important");
        }
        obj.dataset.mmFs914=String(fs);
      }
    }
    /* menu red-dot reason wording = daily pill wording */
    var mg=el("menuGrid");
    if(mg&&document.body.classList.contains("menuOpen")){
      var walker=document.createTreeWalker(mg,NodeFilter.SHOW_TEXT);
      var node;
      while((node=walker.nextNode())){
        if(/有登入／今日獎勵可領/.test(node.nodeValue)){
          node.nodeValue=node.nodeValue
            .replace(/有登入／今日獎勵可領（(\d+)）/,"今日獎勵可領（$1 份）")
            .replace(/有登入／今日獎勵可領/,"今日獎勵可領");
        }
      }
    }
    /* tactics result: surrender banner never lingers on result */
    var m=(typeof v26!=="undefined")?v26.battle:null;
    if(m&&m.phase==="result"){
      var banner=el("mmSurrenderBanner912");
      if(banner)banner.remove();
      var sb=el("v26SurrenderBtn");
      if(sb&&/確認投降/.test(sb.textContent))sb.textContent="🏳️投降";
    }
  });
  guarding914=false;
}
safe(function(){
  var obs=new MutationObserver(function(){guardHandles914()});
  Object.keys(SLOTS914).concat(["mmMute912"]).forEach(function(id){
    var n=el(id);if(n)obs.observe(n,{attributes:true,attributeFilter:["style","class"]});
  });
});
setInterval(guardHandles914,150);guardHandles914();
audit.items.handles=true;

/* ================= chat / menu mutual exclusion ================= */
safe(function(){
  document.addEventListener("click",function(e){
    var t=e.target.closest?e.target.closest("button"):null;if(!t)return;
    if(t.id==="menuToggleBtn"&&document.body.classList.contains("chatOpen")){
      safe(function(){
        if(typeof setChatOpen==="function")setChatOpen(false);
        else{var c=el("chatToggle");if(c)c.click()}
      });
    }
    if(t.id==="chatToggle"&&document.body.classList.contains("menuOpen")){
      safe(function(){if(typeof setMenuOpen==="function")setMenuOpen(false)});
    }
  },true);
  audit.items.chatMenu=true;
});

/* ================= long panels: accordion, choose first screen ===== */
function dedupe914(body){
  var bars=body.querySelectorAll("#mmPanelFilter913,#mmPanelFilter912");
  for(var i=1;i<bars.length;i++)bars[i].remove();
  /* exp-bank note only where relevant (class from 912 layer) */
  var name=(typeof panelOpen!=="undefined")?panelOpen:"";
  if(["quest","char","daily"].indexOf(name)<0){
    body.querySelectorAll(".mmBankNote912").forEach(function(n){n.remove()});
  }
}
function accHead914(label,count){
  var b=document.createElement("button");
  b.type="button";b.className="mmAccHead914";
  b.innerHTML="<span></span><span class=\"mmAccMeta914\"></span>";
  b.firstChild.textContent=label;
  b.lastChild.textContent=count+" 項 ▾";
  return b;
}
function wireAcc914(head,bodyEl,count){
  head.addEventListener("click",function(){
    var open=bodyEl.style.display!=="none";
    bodyEl.dataset.mmOpen914=open?"":"1";
    bodyEl.style.display=open?"none":"block";
    head.querySelector(".mmAccMeta914").textContent=
      count+" 項 "+(open?"▾":"▴");
    if(!open)safe(function(){head.scrollIntoView({block:"start"})});
  });
}
function accordion914(name){
  safe(function(){
    var body=el("panelBody");if(!body)return;
    dedupe914(body);
    if(body.querySelector(".mmAccHead914")){
      var q914="";
      var inp914=body.querySelector("#mmPanelFilter913 input,#mmPanelFilter912 input,#mmNavTools99 input");
      if(inp914)q914=(inp914.value||"").trim();
      body.querySelectorAll(".mmAccBody914").forEach(function(w){
        if(!q914&&!w.dataset.mmOpen914)w.style.display="none";
      });
      /* fall through: later layers append more sections, group those too */
    }
    if(body.querySelector(".v291DlgBtns"))return; /* dialogue sheet */
    var panel=el("panel");
    if(!panel||panel.scrollHeight<850)return;
    if(panel.getBoundingClientRect().height<50)return; /* retry on timeout */
    var kids=[].slice.call(body.children).filter(function(n){
      return n.id!=="mmPanelFilter913"&&n.id!=="mmPanelFilter912"&&
        n.id!=="mmAccChips914"&&n.id!=="mmAccChips915"&&n.tagName!=="H2"&&
        !(n.classList&&(n.classList.contains("mmAccHead914")||
          n.classList.contains("mmAccBody914")||
          n.classList.contains("mmAccHead915")||
          n.classList.contains("mmAccBody915"))); /* v29.9.15: never split 915 head/body */
    });
    if(kids.length<8)return;
    /* segment by .lbl headings; big preamble blocks are own sections */
    var sections=[],cur={label:null,items:[]};
    kids.forEach(function(n){
      if(n.classList&&n.classList.contains("lbl")){
        if(cur.items.length||cur.label)sections.push(cur);
        cur={label:n.textContent.trim().replace(/\s+/g," ").slice(0,26),
             lbl:n,items:[]};
      }else cur.items.push(n);
    });
    if(cur.items.length||cur.label)sections.push(cur);
    function heightOf(items){
      return items.reduce(function(a,n){
        return a+(n.getBoundingClientRect?n.getBoundingClientRect().height:0);
      },0);
    }
    function countOf(items){
      return items.reduce(function(a,n){
        return a+Math.max(1,n.querySelectorAll?n.querySelectorAll("button").length:0);
      },0);
    }
    var big=sections.filter(function(s){var h=heightOf(s.items);return h>150&&(s.label||h>500)});
    if(!big.length)return;
    var groups=[]; /* {label,items,anchor} */
    if(big.length===1){
      /* one long list (goals/season/home): chunk it, headers name
         the first item of each chunk so choice is on first screen */
      var s=big[0],chunk=[],chunkH=0;
      s.items.forEach(function(n){
        var h=n.getBoundingClientRect?n.getBoundingClientRect().height:60;
        if(chunk.length&&(chunkH+h>430||chunk.length>=7)){
          groups.push({label:s.label,items:chunk});chunk=[];chunkH=0;
        }
        chunk.push(n);chunkH+=h;
      });
      if(chunk.length)groups.push({label:s.label,items:chunk});
      groups.forEach(function(g,i){
        var first=(g.items[0].textContent||"").trim().replace(/\s+/g," ").slice(0,18);
        g.label=(s.label?s.label+" · ":"")+"第"+(i+1)+"組："+first+"…";
      });
      if(s.lbl)s.lbl.style.display="none";
    }else{
      sections.forEach(function(s){
        var sh=heightOf(s.items);
        if(sh>150&&(s.label||sh>500)){
          var label=s.label;
          if(!label){
            label=(s.items[0].textContent||"").trim().replace(/\s+/g," ").slice(0,20);
          }
          groups.push({label:label,items:s.items,lbl:s.lbl});
        }
      });
    }
    if(!groups.length)return;
    var heads=[];
    groups.forEach(function(g,gi){
      var first=g.items[0];
      var wrap=document.createElement("div");wrap.className="mmAccBody914";
      wrap.style.display="none";
      var count=countOf(g.items);
      var head=accHead914(g.label,count);
      first.parentNode.insertBefore(head,first);
      first.parentNode.insertBefore(wrap,first);
      g.items.forEach(function(n){wrap.appendChild(n)});
      var cv914=wrap.querySelector("canvas");
      if(cv914&&cv914.parentNode===wrap)wrap.insertBefore(cv914,wrap.firstChild);
      if(g.lbl)g.lbl.style.display="none";
      wireAcc914(head,wrap,count);
      heads.push({head:head,wrap:wrap,label:g.label,count:count});
      /* expand first group only when tiny, or the workshop canvas group */
      if(gi===0&&(count<=3||g.items.some(function(n){
        return n.querySelector&&n.querySelector("canvas")}))) {
        wrap.style.display="block";
        head.querySelector(".mmAccMeta914").textContent=count+" 項 ▴";
      }
    });
    /* sticky jump chips: every section reachable without scrolling */
    if(heads.length>=1&&(heads.length>=2||el("mmAccChips914"))){
      var chips=el("mmAccChips914")||document.createElement("div");
      var newChips=!chips.id;chips.id="mmAccChips914";
      heads.forEach(function(h){
        var c=document.createElement("button");c.type="button";
        c.textContent=h.label.replace(/ · 第\d+組：.*/,"").slice(0,14);
        c.addEventListener("click",function(){
          if(h.wrap.style.display==="none")h.head.click();
          safe(function(){h.head.scrollIntoView({block:"start"})});
        });
        chips.appendChild(c);
      });
      if(newChips){
        var filter=body.querySelector("#mmPanelFilter913,#mmPanelFilter912");
        if(filter&&filter.nextSibling)body.insertBefore(chips,filter.nextSibling);
        else body.insertBefore(chips,body.firstChild);
      }
    }
    /* searching expands everything so matches are never hidden */
    var input=body.querySelector("#mmPanelFilter913 input,#mmPanelFilter912 input,#mmNavTools99 input");
    if(input&&!input.dataset.mmAcc914){
      input.dataset.mmAcc914="1";
      input.addEventListener("input",function(){
        var q=(input.value||"").trim();
        body.querySelectorAll(".mmAccBody914").forEach(function(w){
          w.dataset.mmOpen914=q?"1":"";
          w.style.display=q?"block":"none";
        });
        body.querySelectorAll(".mmAccHead914 .mmAccMeta914").forEach(function(m){
          m.textContent=m.textContent.replace(/[▾▴]$/,q?"▴":"▾");
        });
      });
    }
    safe(function(){panel.scrollTop=0});
  });
}
if(typeof openPanel==="function"){
  var _open914=openPanel;
  openPanel=function(name,html){
    var r=_open914(name,html);
    accordion914(name);
    setTimeout(function(){accordion914(name)},140);
    setTimeout(function(){accordion914(name)},420);
    return r;
  };
}
audit.items.panels=true;

/* ================= HUD probe incl. daily pill ================= */
audit.hudPct=function(){
  var vis=function(e){
    if(!e)return false;
    var s=getComputedStyle(e),r=e.getBoundingClientRect();
    return s.display!=="none"&&s.visibility!=="hidden"&&+s.opacity>0.05&&
      r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight&&
      r.right>0&&r.left<innerWidth;
  };
  function union(sel){
    var els=[].slice.call(document.querySelectorAll(sel)).filter(vis);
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
    return {pct:+(100*area/(innerWidth*innerHeight)).toFixed(2),rects:rects};
  }
  var base="#game button,#game input,#topLeft,#topRight,#questTracker,"+
    "#minimap,#chatBox,#panel,#menuBar,#toast,#connPill,#goldBox,"+
    "#mapName,#bossBar,#dgBar,#navBar,#partyHud,.mmHandle912,"+
    ".mmHandle911,#mmMute912,#mmBadgeReason";
  var a=union(base),b=union(base+",#joy");
  return {pct:a.pct,pctInclJoy:b.pct,rects:a.rects};
};
audit.items.hud=true;
})();
