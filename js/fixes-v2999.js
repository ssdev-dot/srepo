/* v29.9.9 RC: polish 8 items from v29.9.8 retest. Loaded last. No save changes.
   1 version tag wrapping + trailer PiP right-column empty space
   2 nameplates too small / overlapping (+quest tracker see-through, skill text)
   3 function menu right-bottom empty space
   4 system ticker fighting quick-chat / emote buttons
   5 chat log empty space + redundant system-fold line
   6 damage floaters flying to top of screen, mob hp bar detached
   7 rank panel offline empty bottom
   8 nav pagination 14 pages, only ~2.5 rows visible */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:560px){",
/* 1 version tag: one line, never wraps mid-phrase */
"#title .tag{white-space:nowrap!important;font-size:11.5px!important;padding:5px 12px!important;line-height:1.25!important;display:inline-block!important;max-width:calc(100vw - 300px)!important;overflow:hidden!important;text-overflow:ellipsis!important;vertical-align:middle!important}",
/* 1 trailer PiP: sit mid right-column (fills the empty bottom-right),
   slightly wider so burned-in subtitles are as readable as possible */
"#mmTrailerWrap{width:260px!important;max-width:260px!important;top:92px!important;right:8px!important}",
"body:has(#mmTrailerWrap.on) .logo{padding-right:274px!important}",
"body:has(#mmTrailerWrap.on) #title .card,body:has(#mmTrailerWrap.on) .card{margin-right:274px!important;max-width:calc(100vw - 294px)!important}",
/* 2 quest tracker fully opaque so mob nameplates never show through */
"body[data-mm-mode] #questTracker,#questTracker{background:rgba(10,13,40,.96)!important;z-index:22!important}",
/* 2 skill button text readable */
"body[data-mm-mode] .skillBtn .skName{font-size:12px!important;line-height:1.15!important;white-space:nowrap!important}",
"body[data-mm-mode] .skillBtn .skCost{font-size:10.5px!important}",
/* 3 menu: buttons fill the panel (cols/height set by fitMenu99) */
"body.menuOpen[data-mm-mode] #menuGrid .menuBtn{min-height:64px!important;font-size:13.5px!important}",
"body.menuOpen[data-mm-mode] #menuGrid .menuBtn .ic{font-size:21px!important;line-height:1.15!important}",
"body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{min-height:42px!important;font-size:11.5px!important}",
"body.menuOpen[data-mm-mode] #menuTabs .menuTab{min-height:33px!important;font-size:12.5px!important;padding:5px 8px!important}",
/* 4 ticker: float above the chat button row, never fight quick/emote */
"body[data-mm-mode]:not(.chatOpen) #chatTicker.mmShow,body[data-mm-mode]:not(.chatOpen) #chatTicker.v2943Show{position:fixed!important;left:142px!important;bottom:82px!important;max-width:min(320px,44vw)!important;z-index:21!important;pointer-events:none!important}",
/* 5 chat: log shrinks to content, redundant fold summary hidden */
"body.chatOpen[data-mm-mode] #chatLog{height:auto!important;min-height:42px!important;max-height:118px!important}",
"#mmSysSummary{display:none!important}",
"body.chatOpen[data-mm-mode] .mmChatFilters{gap:6px!important;padding:2px 0!important}",
/* 7 rank footer shortcuts */
"#mmRankFoot99{display:flex!important;gap:8px!important;margin-top:10px!important;grid-column:1/-1!important;width:100%!important;box-sizing:border-box!important}",
"#mmRankFoot99 button{flex:1!important;min-height:42px!important;font-size:13px!important;border-radius:12px!important;white-space:nowrap!important}",
/* 8 nav: compact two-column rows + search/chips/pager */
"#panelBody.mmNav99 .note{display:none!important}",
"#panelBody.mmNav99>h2{display:none!important}",
"#panelBody.mmNav99>.lbl{margin:4px 0 0!important;font-size:12.5px!important}",
"#panelBody.mmNav99 .row{padding:3px 8px!important;margin:2px 0!important;font-size:13px!important;line-height:1.3!important;min-height:44px!important;height:44px!important;box-sizing:border-box!important;align-items:center!important}",
"#panelBody.mmNav99 .row br{display:none!important}",
"#panelBody.mmNav99 .row .dim{display:inline!important;font-size:11px!important;margin-left:6px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:170px!important;vertical-align:bottom!important}",
"#panelBody.mmNav99 .row .miniBtn{min-height:36px!important;padding:5px 10px!important;font-size:12.5px!important}",
"#panelBody.mmNav99 .mmMapRow99 .dim{display:none!important}",
"#mmNavTools99{display:flex!important;gap:6px!important;align-items:center!important;position:sticky!important;top:0!important;margin:6px 0 8px!important;padding:7px 8px!important;background:rgba(13,17,48,.97)!important;border:1.5px solid rgba(150,165,255,.55)!important;border-radius:14px!important;z-index:6!important;flex-wrap:wrap!important}",
"#mmNavTools99 input{flex:1 1 150px!important;min-width:130px!important;min-height:38px!important;font-size:13.5px!important;border-radius:10px!important;padding:6px 10px!important;box-sizing:border-box!important}",
"#mmNavTools99 button{min-height:38px!important;padding:6px 11px!important;font-size:13px!important;border-radius:10px!important}",
"#mmNavTools99 button.on{background:#ffd94d!important;color:#3a2a00!important;font-weight:900!important}",
"#mmNavTools99 .mmNavInfo99{font-size:12.5px!important;font-weight:800!important;color:#ffe9a8!important;min-width:74px!important;text-align:center!important}",
"#panelBody.mmNav99{display:grid!important;grid-template-columns:1fr 1fr!important;gap:0 10px!important;align-content:start!important}",
"#panelBody.mmNav99>h2,#panelBody.mmNav99>.note,#panelBody.mmNav99>#mmNavTools99,#panelBody.mmNav99>.lbl{grid-column:1/-1!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2999Style";st.textContent=css;document.head.appendChild(st);
function safe(fn){try{return fn()}catch(e){return null}}

/* ---------- 2 nameplates: draw 18% larger around the plate centre.
   Claim/dedupe inside still offsets overlapping plates. ---------- */
if(typeof nameplate==="function"){
  var _np99=nameplate;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
    if(ctx!==window.ctx)return _np99(ctx,x,y,name,sub,color,hpFrac,guild);
    ctx.save();
    ctx.translate(x,y-118);ctx.scale(1.18,1.18);ctx.translate(-x,-(y-118));
    try{return _np99(ctx,x,y,name,sub,color,hpFrac,guild)}
    finally{ctx.restore()}
  };
}

/* ---------- 6 floaters: stacked wrappers each lifted the number
   (-64 -58 -lane*16, then draw rise 52 + lane*37) so -79 HP ended
   up beside the menu button. Clamp the stored entry: lane max 1,
   start no higher than 120px above the target, never above 64px
   from the top of the screen. ---------- */
if(typeof dmgNum==="function"){
  var _dmg99=dmgNum;
  dmgNum=function(x,y,text,color,big,tier){
    var before=(typeof dmgNums!=="undefined")?dmgNums.length:0;
    var r=_dmg99(x,y,text,color,big,tier);
    safe(function(){
      if(typeof dmgNums==="undefined"||dmgNums.length<=before)return;
      var d=dmgNums[dmgNums.length-1];
      d.lane=0;
      if(d.t<0.35)d.t=0.35; /* draw rise is p*52: start part-risen */
      if(d.y<y-120)d.y=y-120;
      if(window.cam){
        var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        /* reserve the remaining rise so it never reaches the top bar */
        var minY=cam.y+100/vz;
        if(d.y<minY)d.y=minY;
      }
    });
    return r;
  };
}

/* ---------- 3 menu fill: few visible buttons -> fewer, taller
   columns so the right side is not half empty; many -> 5 cols. --- */
function fitMenu99(){
  safe(function(){
    var grid=document.getElementById("menuGrid");
    if(!grid||!document.body.classList.contains("menuOpen"))return;
    if(grid.classList.contains("mmAll"))return;
    var vis=[].slice.call(grid.querySelectorAll(".menuGroup:not(.hideGroup) .menuBtn:not(.hideBtn)"))
      .filter(function(b){return getComputedStyle(b).display!=="none"});
    var cols=vis.length<=8?3:(vis.length<=12?4:5);
    grid.querySelectorAll(".menuGroupGrid").forEach(function(g){
      g.style.setProperty("grid-template-columns","repeat("+cols+",minmax(0,1fr))","important");
    });
    var tall=vis.length<=8;
    var bh=52; /* v29.9.17: row=button, less HUD */
    grid.querySelectorAll(".menuGroupGrid").forEach(function(g){
      g.style.setProperty("grid-auto-rows",bh+"px","important");
    });
    vis.forEach(function(b){
      b.style.setProperty("height",bh+"px","important");
      b.style.setProperty("min-height",bh+"px","important");
      b.style.setProperty("max-height",bh+"px","important");
    });
  });
}
document.addEventListener("click",function(e){
  if(e.target.closest&&e.target.closest("#menuToggleBtn,.menuTab,#menuSearch"))
    setTimeout(fitMenu99,90);
});
document.addEventListener("input",function(e){
  if(e.target&&e.target.id==="menuSearch")setTimeout(fitMenu99,90);
});

/* ---------- 7 rank footer + 8 nav search/pagination ---------- */
function rankFoot99(){
  safe(function(){
    var body=document.getElementById("panelBody");
    if(!body||document.getElementById("mmRankFoot99"))return;
    var foot=document.createElement("div");foot.id="mmRankFoot99";
    foot.innerHTML='<button type="button" data-mm99="room">🏠 房間排名</button>'+
      '<button type="button" data-mm99="daily">🎁 每日獎勵</button>'+
      '<button type="button" data-mm99="invite">💌 邀請朋友</button>';
    body.appendChild(foot);
    foot.addEventListener("click",function(e){
      var b=e.target.closest?e.target.closest("[data-mm99]"):null;if(!b)return;
      var k=b.dataset.mm99;
      if(k==="room"){
        var t=document.querySelector('[data-v13-rank-scope="room"]');
        if(t)t.click();
      }else if(typeof showPanel==="function")showPanel(k);
    });
  });
}

var NAV_PAGE99=20;
function navEnhance99(){
  safe(function(){
    var body=document.getElementById("panelBody");
    var panel=document.getElementById("panel");
    if(!body||!panel)return;
    /* replace the generic 12/page pager with search + 20/page */
    var old=document.getElementById("mmPager98");
    if(old)old.remove();
    body.classList.add("mmNav99");
    var kids=[].slice.call(body.children).filter(function(el){
      return el.id!=="mmNavTools99"&&el.id!=="mmPager98";
    });
    var head=0;
    while(head<Math.min(2,kids.length)&&
      (kids[head].tagName==="H2"||kids[head].classList.contains("note")))head++;
    var items=kids.slice(head),section="任務";
    items.forEach(function(el){
      if(el.classList.contains("lbl")){
        var t=el.textContent;
        section=/NPC/.test(t)?"NPC":/地圖/.test(t)?"地圖":"任務";
        el.dataset.mmSec99=section;el.dataset.mmLbl99="1";
      }else{el.dataset.mmSec99=section;
        if(section==="地圖")el.classList.add("mmMapRow99");}
      el.style.display="";
    });
    var tools=document.createElement("div");tools.id="mmNavTools99";
    tools.innerHTML='<input type="search" placeholder="🔍 搜尋目的地／NPC" aria-label="搜尋導航目的地">'+
      '<button type="button" data-sec="全部" class="on">全部</button>'+
      '<button type="button" data-sec="地圖">🗺️ 地圖</button>'+
      '<button type="button" data-sec="NPC">💬 NPC</button>'+
      '<button type="button" class="mmNavPrev99">◀</button>'+
      '<span class="mmNavInfo99"></span>'+
      '<button type="button" class="mmNavNext99">▶</button>';
    body.insertBefore(tools,items[0]||null);
    var input=tools.querySelector("input"),info=tools.querySelector(".mmNavInfo99");
    var prev=tools.querySelector(".mmNavPrev99"),next=tools.querySelector(".mmNavNext99");
    var sec="全部",page=0;
    function filtered(){
      var q=(input.value||"").trim();
      return items.filter(function(el){
        if(el.dataset.mmLbl99)return false;
        if(sec!=="全部"&&el.dataset.mmSec99!==sec)return false;
        if(q&&el.textContent.indexOf(q)<0)return false;
        return true;
      });
    }
    function show(p){
      var list=filtered(),pages=Math.max(1,Math.ceil(list.length/NAV_PAGE99));
      page=Math.max(0,Math.min(pages-1,p||0));
      var vis=list.slice(page*NAV_PAGE99,(page+1)*NAV_PAGE99);
      items.forEach(function(el){
        if(el.dataset.mmLbl99){
          /* section label only when its section has visible rows */
          el.style.display=vis.some(function(v){
            return v.dataset.mmSec99===el.dataset.mmSec99})?"":"none";
        }else el.style.display=vis.indexOf(el)>=0?"":"none";
      });
      info.textContent="第 "+(page+1)+" / "+pages+" 頁";
      prev.disabled=page<=0;next.disabled=page>=pages-1;
      panel.scrollTop=0;
    }
    input.addEventListener("input",function(){show(0)});
    tools.addEventListener("click",function(e){
      var b=e.target.closest?e.target.closest("button"):null;if(!b)return;
      if(b.dataset.sec){
        sec=b.dataset.sec;
        tools.querySelectorAll("[data-sec]").forEach(function(x){
          x.classList.toggle("on",x===b)});
        show(0);
      }else if(b===prev)show(page-1);
      else if(b===next)show(page+1);
    });
    show(0);
  });
}

if(typeof openPanel==="function"){
  var _open99=openPanel;
  openPanel=function(name,html){
    var r=_open99(name,html);
    if(name==="rank")rankFoot99();
    if(name==="nav")navEnhance99();
    return r;
  };
}
window.__mm2999={version:"v29.9.9 RC",items:8,fitMenu:fitMenu99};
})();
