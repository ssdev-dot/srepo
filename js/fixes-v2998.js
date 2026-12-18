/* v29.9.8 RC: retest 9 items + user screenshot function-panel items.
   Loaded last. No save changes.
   1 minimap title double-draw 2 trailer covers 3rd tendency card
   3 early combat efficiency 4 speech bubble cut at screen edge
   5 chat covers joystick / mount buttons fight chat
   6 long panels paginated (nav/map/calendar...) instead of endless scroll
   7 citizens gathering on road/zebra 8 function panel left cut indoors
   (transformed ancestor breaks position:fixed) + search/banner cut +
   empty space + duplicate gift icons + fullscreen btn in favourites */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:560px){",
/* 1 minimap: DOM #mapName overlay sat beside the canvas title pill.
   Canvas pill (drawn below) is the single title now. */
"body[data-mm-mode] #mapName,#mapName{display:none!important}",
/* 2 trailer: responsive layer widened PiP to 340px over the card reserve.
   Pin PiP 248px and reserve exactly that column; tendency cards fully clear. */
"#mmTrailerWrap{width:248px!important;max-width:248px!important;top:6px!important;right:8px!important;left:auto!important;transform:none!important}",
"body:has(#mmTrailerWrap.on) .logo{padding-right:262px!important;justify-content:flex-start!important}",
"body:has(#mmTrailerWrap.on) #title .card,body:has(#mmTrailerWrap.on) .card{margin-left:0!important;margin-right:262px!important;width:auto!important;max-width:calc(100vw - 282px)!important}",
"body:has(#mmTrailerWrap.on) .classGrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}",
"body:has(#mmTrailerWrap.on) .cls{min-width:0!important;overflow:hidden!important}",
"body:has(#mmTrailerWrap.on) #mmTrailerBtn{visibility:hidden!important}",
/* 8 function panel: indoor translateY on #menuBar made position:fixed
   #menuGrid anchor to the 68px bar -> panel slid off the left edge.
   Move the bar with top instead of transform. */
"body[data-mm-mode].mmIndoor #menuBar{transform:none!important;top:58px!important}",
"body.menuOpen[data-mm-mode] #menuGrid{position:fixed!important;top:10px!important;right:10px!important;left:auto!important;width:min(680px,calc(100vw - 20px))!important;height:auto!important;max-height:calc(100dvh - 20px)!important;grid-template-columns:104px minmax(0,1fr)!important;grid-template-rows:auto minmax(0,1fr) auto!important;box-sizing:border-box!important;overflow:hidden!important}",
"body.menuOpen[data-mm-mode] #menuHead{min-width:0!important;max-width:100%!important}",
"body.menuOpen[data-mm-mode] #menuSearch{width:100%!important;max-width:100%!important;box-sizing:border-box!important}",
"body.menuOpen[data-mm-mode] #mmBadgeBanner{max-width:100%!important;box-sizing:border-box!important;white-space:normal!important;overflow-wrap:anywhere!important;max-height:64px!important;overflow-y:auto!important}",
"body.menuOpen[data-mm-mode] #menuScroll{min-height:0!important;max-height:calc(100dvh - 168px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important}",
"body.menuOpen[data-mm-mode] #menuTabs{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;min-height:0!important}",
"body.menuOpen[data-mm-mode] .menuGroupGrid{grid-template-columns:repeat(5,minmax(0,1fr))!important}",
"body.menuOpen[data-mm-mode] .menuBtn{min-width:0!important;overflow:hidden!important}",
/* 5 chat: clear of joystick (112px at left:12) and mount/fly buttons */
"body.chatOpen[data-mm-mode] #chatBox{left:140px!important;bottom:10px!important;width:min(372px,calc(100vw - 300px))!important;max-width:min(372px,calc(100vw - 300px))!important;z-index:18!important}",
"body.chatOpen[data-mm-mode] #joy{z-index:19!important}",
"body.chatOpen[data-mm-mode] #potRow{display:none!important}",
/* 6 pager bar for long panels */
"#mmPager98{display:flex!important;gap:8px!important;align-items:center!important;justify-content:center!important;position:sticky!important;top:0!important;margin:6px 0 8px!important;padding:7px 8px!important;background:rgba(13,17,48,.96)!important;border:1.5px solid rgba(150,165,255,.55)!important;border-radius:14px!important;z-index:5!important}",
"#mmPager98 button{min-width:96px!important;min-height:40px!important;padding:6px 14px!important;font-size:14px!important;border-radius:11px!important}",
"#mmPager98 button:disabled{opacity:.38!important}",
"#mmPager98 .mmPageInfo98{font-size:13.5px!important;font-weight:800!important;color:#ffe9a8!important;min-width:86px!important;text-align:center!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2998Style";st.textContent=css;document.head.appendChild(st);
function safe(fn){try{return fn()}catch(e){return null}}

/* ---------- 1 minimap title: three layers each drew a name pill.
   Cover the title strip after all of them and draw exactly one. ---------- */
if(typeof drawMinimap==="function"){
  var _mm98=drawMinimap;
  drawMinimap=function(){
    _mm98();
    safe(function(){
      var mm=document.getElementById("minimap");
      if(!mm||!window.P||!window.MAPS)return;
      var c=mm.getContext("2d"),m=MAPS[P.map];if(!m)return;
      var W=mm.width||208;
      /* wipe every older title pill/label in the top strip */
      var g=c.createLinearGradient(0,0,0,38);
      g.addColorStop(0,"rgba(16,22,54,.97)");g.addColorStop(1,"rgba(16,22,54,.88)");
      c.fillStyle=g;c.fillRect(0,0,W,38);
      c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.6;c.strokeRect(3,3,W-6,150);
      var label=String(m.name||"").replace(/副本$/,"");
      c.font="900 20px 'Noto Sans TC',sans-serif";c.textAlign="left";c.textBaseline="middle";
      var w=Math.min(W-12,c.measureText(label).width+20);
      c.fillStyle="rgba(10,16,44,.92)";
      if(c.roundRect){c.beginPath();c.roundRect(4,4,w,29,13);c.fill();}
      else c.fillRect(4,4,w,29);
      c.strokeStyle="rgba(255,217,77,.75)";c.lineWidth=1.4;
      if(c.roundRect){c.beginPath();c.roundRect(4,4,w,29,13);c.stroke();}
      c.fillStyle="#ffe9a8";c.fillText(label,14,19.5);
      /* player ring stays on top */
      if(window.WORLD){
        var sx=W/WORLD.w,sy=156/WORLD.h;
        c.strokeStyle="#ffd94d";c.lineWidth=3.4;
        c.beginPath();c.arc(P.x*sx,Math.max(44,P.y*sy),10,0,7);c.stroke();
        c.fillStyle="#fff";c.beginPath();c.arc(P.x*sx,Math.max(44,P.y*sy),5,0,7);c.fill();
        c.strokeStyle="#e83e8c";c.lineWidth=2.2;c.stroke();
      }
    });
  };
}

/* ---------- 3 early combat: Lv<=6 basic attacks hit harder so a new
   player kills a Lv2-3 dungeon mob in ~2-3 hits, not 6+ ---------- */
if(typeof dealHit==="function"){
  var _deal98=dealHit;
  dealHit=function(mon,dmg,kind){
    safe(function(){
      if(window.P&&P.lv<=6&&(kind==="atk"||kind==="interrupt")&&mon&&!mon.elite)
        dmg*=1.65;
    });
    return _deal98(mon,dmg,kind);
  };
}
/* attack reach a touch longer for melee so taps connect instead of
   auto-walking past the mob */
if(typeof atkRange==="function"){
  var _range98=atkRange;
  atkRange=function(){
    var r=_range98();
    return (window.P&&P.lv<=6)?r+26:r;
  };
}

/* ---------- 4 speech bubble: keep the whole bubble on screen ---------- */
if(typeof drawBubble==="function"){
  var _bubble98=drawBubble;
  drawBubble=function(c,x,y,b){
    safe(function(){
      if(window.cam){
        var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        var vh=(window.viewH||innerHeight)/vz,vw=(window.viewW||innerWidth)/vz;
        /* bubble sits ~166px above the speaker; cap so it never
           slides past the bottom or top edge */
        y=Math.min(y,cam.y+vh+118);
        y=Math.max(y,cam.y+196);
        x=Math.max(cam.x+96,Math.min(cam.x+vw-96,x));
      }
    });
    return _bubble98(c,x,y,b);
  };
}

/* ---------- 6 long panels: paginate direct rows, 12 per page ----------
   Nav/map/calendar/codex etc. were thousands of px of scroll.
   Dialogue/shop/dungeon panels are left alone. Still scrollable. */
var PAGE98=12,SKIP98={npc:1,shop:1,dungeon:1,dgprompt:1,player:1};
function paginate98(name){
  safe(function(){
    var old=document.getElementById("mmPager98");
    if(old)old.remove();
    if(SKIP98[name])return;
    var body=document.getElementById("panelBody");
    var panel=document.getElementById("panel");
    if(!body||!panel)return;
    var kids=[].slice.call(body.children).filter(function(el){
      return el.id!=="mmPager98";
    });
    /* keep heading + first note/search row pinned, page the rest */
    var head=0;
    while(head<Math.min(2,kids.length)&&
      (kids[head].tagName==="H2"||kids[head].classList.contains("note")||
       kids[head].querySelector&&kids[head].querySelector("input")))
      head++;
    var items=kids.slice(head);
    if(items.length<=PAGE98+2)return;
    var pages=Math.ceil(items.length/PAGE98),page=0;
    var bar=document.createElement("div");bar.id="mmPager98";
    bar.innerHTML='<button type="button" class="mmPrev98">◀ 上一頁</button>'+
      '<span class="mmPageInfo98"></span>'+
      '<button type="button" class="mmNext98">下一頁 ▶</button>';
    body.insertBefore(bar,items[0]);
    var info=bar.querySelector(".mmPageInfo98");
    var prev=bar.querySelector(".mmPrev98"),next=bar.querySelector(".mmNext98");
    function show(p){
      page=Math.max(0,Math.min(pages-1,p));
      items.forEach(function(el,i){
        el.style.display=(i>=page*PAGE98&&i<(page+1)*PAGE98)?"":"none";
      });
      info.textContent="第 "+(page+1)+" / "+pages+" 頁";
      prev.disabled=page<=0;next.disabled=page>=pages-1;
      panel.scrollTop=0;
    }
    prev.addEventListener("click",function(){show(page-1)});
    next.addEventListener("click",function(){show(page+1)});
    show(0);
  });
}
if(typeof openPanel==="function"){
  var _open98=openPanel;
  openPanel=function(name,html){
    var r=_open98(name,html);
    paginate98(name);
    return r;
  };
}

/* ---------- 7 citizens: nobody lives on the road / zebra ----------
   Neon crossing walker paced the zebra and gathered mid-road;
   move that route onto the north sidewalk. Extra walkers that
   crossed the carriageway are nudged to the pavements. */
safe(function(){
  if(typeof V2901_CITIZENS!=="undefined"&&V2901_CITIZENS.neonstreet){
    V2901_CITIZENS.neonstreet.forEach(function(cit){
      if(cit.name==="過路行人"){
        cit.name="行人路街坊";
        cit.line="行人路慢慢行，唔好企馬路呀。";
        /* coords were scaled x1.5 at load: sidewalk y ~909 (606*1.5) */
        cit.x1=840;cit.y1=909;cit.x2=1560;cit.y2=909;
      }
    });
  }
});

/* ---------- 8b menu icons + favourites hygiene ----------
   Daily and Invite both used 🎁; fullscreen toggle is not a
   favourite. Fix icon in place and strip it from recent clones. */
function mailIcon98(el){
  if(!el)return;
  var icons=window.__v292&&window.__v292.icons;
  if(icons&&icons.mail){el.innerHTML=icons.mail;el.dataset.v292ic="1";}
  else el.textContent="💌";
}
safe(function(){
  mailIcon98(document.querySelector('.menuBtn[data-panel="invite"] .ic'));
});
if(typeof v242RenderRecent==="function"){
  var _recent98=v242RenderRecent;
  v242RenderRecent=function(){
    _recent98();
    safe(function(){
      document.querySelectorAll('#menuFavGrid .menuBtn[data-v242-clone="id:v241FsBtn"],#menuFavGrid .menuBtn[data-v242-clone="id:musicBtn"]')
        .forEach(function(b){b.remove()});
      mailIcon98(document.querySelector('#menuFavGrid .menuBtn[data-panel="invite"] .ic'));
    });
  };
}
window.__mm2998={version:"v29.9.8 RC",items:9};
})();
