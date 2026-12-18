/* v29.9.1 RC fixes (915x425 self-test 13 items). No save changes.
   1 trailer avoids class cards 2 opening fast/skip 3 quest vs plates
   4 quick/emote vs joystick 5 minimap labels 6 cafe sign
   7 dungeon black bar/exit 8 skill text 9 map edge seam
   10 ticker full text 11 chat compact 12 function panel cut
   13 music unchanged (real-device listening still unverified) */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* 1 trailer PiP smaller; title card/logo reserve right column so class cards + tag fully visible */
"#mmTrailerWrap{width:264px!important;top:6px!important;right:8px!important;left:auto!important;transform:none!important;padding:6px!important}",
"#mmTrailerHead{font-size:12px!important;padding-bottom:4px!important;white-space:nowrap!important;overflow:hidden!important}",
"#mmTrailerSkip{min-height:30px!important;padding:3px 10px!important;font-size:12.5px!important}",
"#mmTrailerUnmute{min-height:30px!important;padding:3px 10px!important;font-size:12.5px!important}",
"body:has(#mmTrailerWrap.on) .logo{justify-content:flex-start!important;padding-right:282px!important}",
"body:has(#mmTrailerWrap.on) .card{margin-left:0!important;margin-right:282px!important;max-width:none!important}",
"body:has(#mmTrailerWrap.on) #createBox:not([style*='none']){grid-template-columns:318px 1fr!important}",
"body:has(#mmTrailerWrap.on) #preview{width:70px!important;height:84px!important;flex-basis:70px!important}",
"body:has(#mmTrailerWrap.on) .cls{min-height:42px!important;font-size:12px!important;padding:4px 2px!important}",
"body:has(#mmTrailerWrap.on) .card{padding:8px 12px!important}",
"body:has(#mmTrailerWrap.on) .card h2{margin-bottom:2px!important;font-size:14px!important}",
"body:has(#mmTrailerWrap.on) .chip{min-height:26px!important;padding:3px 8px!important}",
"body:has(#mmTrailerWrap.on) .sw{width:23px!important;height:23px!important}",
"body:has(#mmTrailerWrap.on) #nameInput{padding:5px 9px!important}",
"body:has(#mmTrailerWrap.on) #startBtn{margin-top:6px!important;padding:9px!important;font-size:16px!important}",
/* 2 opening skip big + fast (JS auto-finish) */
".v20SkipBtn{min-height:48px!important;padding:10px 22px!important;font-size:16px!important;z-index:130!important}",
/* 3 quest opaque above canvas plates; badge reason full width wrap */
"body[data-mm-mode] #questTracker{z-index:20!important;background:rgba(10,13,40,.94)!important;box-shadow:0 4px 14px rgba(0,0,0,.45)!important}",
"body[data-mm-mode='city']:not(.chatOpen):not(.menuOpen) #mmBadgeReason.show{width:264px!important;max-width:264px!important;height:auto!important;min-height:22px!important;white-space:normal!important;line-height:1.35!important;padding:3px 10px!important;font-size:11px!important}",
/* 4 quick/emote: icon-only circles above joystick, no vertical text, no overlap */
"body[data-mm-mode]:not(.chatOpen) #chatBox{left:138px!important;bottom:16px!important;max-width:300px!important}",
"body[data-mm-mode]:not(.chatOpen) #chatBar{display:flex!important;gap:6px!important;align-items:center!important}",
"body[data-mm-mode]:not(.chatOpen) #quickChatBtn,body[data-mm-mode]:not(.chatOpen) #v11EmoteBtn{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:42px!important;min-width:42px!important;height:42px!important;min-height:42px!important;padding:0!important;border-radius:50%!important;font-size:0!important;flex:0 0 42px!important}",
"body[data-mm-mode]:not(.chatOpen) #quickChatBtn::before{content:'⚡';font-size:19px}",
"body[data-mm-mode]:not(.chatOpen) #v11EmoteBtn::before{content:'😊';font-size:19px}",
"body[data-mm-mode]:not(.chatOpen) #chatTicker{max-width:196px!important;font-size:12px!important}",
/* 5 minimap slightly bigger, labels drawn inset in JS; gold/time inside edge */
"body[data-mm-mode] #topRight{right:14px!important;width:196px!important}",
"body[data-mm-mode] #minimap{width:104px!important;height:78px!important}",
"body[data-mm-mode='combat'] #minimap{width:96px!important;height:72px!important}",
"body[data-mm-mode] #mapName{width:104px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"body[data-mm-mode='combat'] #mapName{width:96px!important}",
"body[data-mm-mode] #topRight .mmStatusRow{max-width:190px!important}",
/* 6 cafe: function button below sign area in interiors (JS adds class) */
"body[data-mm-mode].mmIndoor #menuBar{transform:translateY(50px)!important}",
/* 8 skill text clear: bigger buttons, name one line, cost below */
"body[data-mm-mode='combat'] #sk1,body[data-mm-mode='combat'] #sk2,body[data-mm-mode='combat'] #sk3{width:50px!important;height:50px!important}",
"body[data-mm-mode='combat'] #sk4{width:56px!important;height:56px!important}",
"body[data-mm-mode='combat'] .skillBtn .skName{display:block!important;font-size:11px!important;line-height:1.15!important;white-space:nowrap!important;overflow:hidden!important}",
"body[data-mm-mode='combat'] .skillBtn .skCost{display:block!important;font-size:10px!important;line-height:1.15!important;white-space:nowrap!important}",
"body[data-mm-mode='combat'] #dodgeBtn{font-size:12px!important}",
/* 10 ticker full: wider, wrap 2 lines instead of ellipsis cut */
"body[data-mm-mode] #chatTicker{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;height:auto!important;min-height:28px!important;max-height:46px!important;line-height:1.3!important}",
/* 11 chat compact: narrower, log shorter, empty space less */
"body.chatOpen[data-mm-mode] #chatBox{width:282px!important;max-width:282px!important;left:138px!important}",
"body.chatOpen[data-mm-mode] #chatLog{height:46px!important;max-height:46px!important}",
"#mmSysSummary{white-space:normal!important;line-height:1.35!important}",
/* 12 function panel: banner wraps fully, search compact, no cut bottom */
"body.menuOpen[data-mm-mode] #menuGrid{width:min(560px,calc(100vw - 24px))!important}",
"#mmBadgeBanner{white-space:normal!important;height:auto!important;max-height:none!important;overflow:visible!important;line-height:1.45!important;font-size:12.5px!important;padding:7px 10px!important}",
"body.menuOpen[data-mm-mode] #menuSearch{height:36px!important;min-height:36px!important;font-size:13px!important}",
"body.menuOpen[data-mm-mode] #menuScroll{overflow:hidden!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2991Style";st.textContent=css;document.head.appendChild(st);

/* 2 opening: auto-finish 1.5s, tap anywhere skips */
try{
 if(typeof v20PlayOpening==="function"){
  var _open=v20PlayOpening;
  v20PlayOpening=function(){
   _open();
   var box=document.getElementById("v20Opening");
   if(box&&!box.__mm2991){box.__mm2991=1;box.addEventListener("click",function(){try{v20SkipOpening()}catch(e){}});}
   setTimeout(function(){try{if(typeof v20!=="undefined"&&v20.opening)v20SkipOpening()}catch(e){}},1500);
  };
 }
}catch(e){}

/* 6 indoor class for cafe sign avoidance + 7/9 canvas handled below */
function syncIndoor(){
 try{
  var indoor=!!(window.P&&/^xc_/.test(P.map||""));
  if(document.body.classList.contains("mmIndoor")!==indoor)document.body.classList.toggle("mmIndoor",indoor);
 }catch(e){}
}
document.addEventListener("click",function(){setTimeout(syncIndoor,350)},true);
setTimeout(syncIndoor,800);

/* 5 minimap labels inset: wrap drawMinimap, redraw edge labels inside */
try{
 if(typeof drawMinimap==="function"){
  var _mm=drawMinimap;
  drawMinimap=function(){
   _mm();
   try{
    var mm=document.getElementById("minimap");if(!mm||!window.P||typeof MAPS==="undefined")return;
    var c=mm.getContext("2d"),m=MAPS[P.map];if(!m)return;
    c.save();c.font="900 13px 'Noto Sans TC',sans-serif";c.textAlign="left";c.textBaseline="top";
    var label=String(m.name||"").slice(0,7);
    var w=c.measureText(label).width+12;
    c.fillStyle="rgba(10,13,40,.78)";c.beginPath();c.roundRect(4,4,w,19,8);c.fill();
    c.fillStyle="#fff";c.fillText(label,10,7);
    /* player dot ring clear */
    var sx=208/((typeof WORLD!=="undefined")?WORLD.w:1600),sy=156/((typeof WORLD!=="undefined")?WORLD.h:1200);
    c.strokeStyle="#ffd94d";c.lineWidth=2.5;c.beginPath();c.arc(Math.max(7,Math.min(201,P.x*sx)),Math.max(7,Math.min(149,P.y*sy)),7,0,7);c.stroke();
    c.restore();
   }catch(e){}
  };
 }
}catch(e){}

/* 3/7/9 canvas: nameplate under quest shifts down; dungeon exit plate offset;
   map-edge seam softened by drawing ground-colour fade at camera edge in draw loop hook */
try{
 if(typeof nameplate==="function"){
  var _np=nameplate;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
   try{
    /* screen approx: canvas transform already applied by caller via cam/zoom globals if present */
    if(typeof cam!=="undefined"&&cam&&typeof viewW!=="undefined"){
     var z=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
     var sx=(x-cam.x)*z,sy=(y-118-cam.y)*z;
     if(sx<230&&sy<118)y+= (118-sy)/Math.max(z,0.5); /* push below quest/status */
     if(sx>viewW-210&&sy<130)y+=(130-sy)/Math.max(z,0.5); /* below minimap */
    }
   }catch(e){}
   return _np(ctx,x,y,name,sub,color,hpFrac,guild);
  };
 }
}catch(e){}

/* 7 dungeon black bar: it is the exit portal shadow/platform at spawn.
   Shift dungeon exit NPC/portal label away from spawn when entering (guarded, once per map). */
function fixDungeonExit(){
 try{
  if(!window.P||typeof MAPS==="undefined")return;
  var m=MAPS[P.map];if(!m||!m.dungeon)return;
  (m.npcs||[]).forEach(function(n){
   if(/離開|出口/.test(n.name||"")&&Math.abs(n.x-P.x)<90&&Math.abs(n.y-P.y)<90){n.x+=150;n.y+=40;}
  });
 }catch(e){}
}
document.addEventListener("click",function(){setTimeout(fixDungeonExit,600)},true);

/* 9 map edge seam: overlay soft fade via CSS on canvas container edges (visual only) */
try{
 var fade=document.createElement("div");fade.id="mmEdgeFade";
 fade.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:3;background:radial-gradient(120% 100% at 50% 50%,transparent 72%,rgba(20,40,24,.18) 100%)";
 document.body.appendChild(fade);
}catch(e){}

try{if(typeof v14ChestTick==="function"){var _ct=v14ChestTick;v14ChestTick=function(){try{if(!window.P||typeof MAPS==="undefined"||!MAPS[P.map])return;return _ct()}catch(e){}};}}catch(e){}
try{if(typeof enterDungeonLocal==="function"){var _ed=enterDungeonLocal;enterDungeonLocal=function(id){var r=_ed(id);try{if(window.P&&MAPS[P.map]&&MAPS[P.map].dungeon){P.y=Math.max(160,P.y-150);}}catch(e){}return r};}}catch(e){}
window.__mm2991={version:"v29.9.1 RC",fixes:13};
})();
