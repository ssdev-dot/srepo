/* v29.9.3 RC: 18 screenshot items + every panel scrollable, 915x425.
   Loaded last. No save-structure changes. Selectors do not depend on
   data-mm-mode (that attribute can lag on real phones). */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:560px){",
/* ===== all panels scrollable: never trapped by lack of space ===== */
"#panel,#menuGrid,#menuScroll,#chatLog,#quickChat,#v26Panel,#v261LogDrawer,#panelBody{overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#panel{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;scrollbar-width:thin!important}",
"#panel::-webkit-scrollbar,#menuScroll::-webkit-scrollbar,#chatLog::-webkit-scrollbar,#quickChat::-webkit-scrollbar{width:6px!important}",
"#panel::-webkit-scrollbar-thumb,#menuScroll::-webkit-scrollbar-thumb,#chatLog::-webkit-scrollbar-thumb{background:rgba(255,215,106,.65)!important;border-radius:3px!important}",
"#menuGrid{overflow:hidden!important}body.menuOpen[data-mm-mode] #menuScroll,body[data-mm-mode] #menuScroll{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;min-height:0!important}",
"#chatLog{overflow-y:auto!important;touch-action:pan-y!important}",
"#quickChat{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;max-height:calc(100dvh - 16px)!important}",
"#v26Panel{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important}",
"#v261LogDrawer{overflow-y:auto!important;touch-action:pan-y!important;max-height:calc(100dvh - 16px)!important}",
"body.mmPanel93 #panelWrap{display:flex!important;align-items:stretch!important;justify-content:flex-end!important;padding:8px!important;box-sizing:border-box!important}",
"body.mmPanel93 #panel{width:min(780px,calc(100vw - 16px))!important;height:calc(100dvh - 16px)!important;max-height:calc(100dvh - 16px)!important;margin:0!important;padding:12px 14px!important;border-radius:18px!important;box-sizing:border-box!important}",
"body.mmPanel93.mmCompact93 #panel{width:min(580px,calc(100vw - 16px))!important;height:auto!important;align-self:center!important}",
/* ===== dialogue: 820 wide bottom sheet, choices side by side ===== */
"body.mmDlg93 #panelWrap{display:flex!important;align-items:flex-end!important;justify-content:center!important;padding:8px!important;background:rgba(6,8,28,.22)!important;box-sizing:border-box!important}",
"body.mmDlg93 #panel{width:min(820px,calc(100vw - 16px))!important;height:auto!important;max-height:min(300px,calc(100dvh - 16px))!important;margin:0!important;padding:10px 16px 12px!important;border-radius:18px!important;box-sizing:border-box!important}",
"body.mmDlg93 #panel h2{font-size:17px!important;margin:0 50px 6px 0!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"body.mmDlg93 #panelBody{font-size:14.5px!important;line-height:1.45!important}",
"body.mmDlg93 #panelBody .row{padding:8px 12px!important;margin:5px 0!important}",
"body.mmDlg93 #panelBody>button{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:calc(50% - 5px)!important;min-height:44px!important;margin:5px 2px 0!important;padding:8px 12px!important;font-size:14.5px!important;vertical-align:top!important;box-sizing:border-box!important;white-space:normal!important}",
"body.mmDlg93 #panelBody>button:only-of-type{width:100%!important}",
"body.mmDlg93 .v291DlgBtns{display:inline-flex!important;width:calc(50% - 5px)!important;margin:5px 2px 0!important;vertical-align:top!important}",
"body.mmDlg93 .v291DlgBtns button{flex:1!important;min-height:44px!important}",
/* ===== red dot: dot only, no number; reason pill readable ===== */
"body[data-mm-mode] #menuBadge,#menuBadge{font-size:0!important;color:transparent!important;min-width:12px!important;width:12px!important;height:12px!important;padding:0!important;border-radius:50%!important;line-height:12px!important}",
"#mmBadgeReason.show{max-width:280px!important;white-space:normal!important;line-height:1.35!important;font-size:11.5px!important}",
/* ===== status / task / minimap / gold-time compact, in frame ===== */
"#topLeft{max-width:248px!important}",
"#hudName{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:168px!important}",
"#hpText{font-size:11px!important;white-space:nowrap!important}",
"#questTracker{max-width:248px!important}",
"#questTracker.mmEmpty93{display:none!important}",
"#topRight{right:8px!important;top:8px!important}",
"#minimap{width:118px!important;height:88px!important}",
"#goldBox,#worldChip{max-width:190px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
/* ===== joystick normal + quick buttons not cramped ===== */
"#joy{width:112px!important;height:112px!important;opacity:.92!important}",
"#chatToggle,#quickChatBtn,#v11EmoteBtn{margin:0 3px!important}",
/* ===== interact pill smaller, one clear action ===== */
"#mmInteract{max-width:240px!important;min-height:44px!important;padding:8px 16px!important;font-size:15px!important;right:12px!important;bottom:12px!important}",
/* ===== function button clear of minimap/buildings ===== */
"#menuBar{top:8px!important}",
"#menuToggleBtn{min-height:44px!important;white-space:nowrap!important}",
/* ===== chat / toast / ticker complete ===== */
"#chatBox{max-width:calc(100vw - 150px)!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;touch-action:pan-y!important}",
"#toast{max-width:min(340px,calc(100vw - 24px))!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2993Style";st.textContent=css;document.head.appendChild(st);

var DLG=/^(npc|wow|v28ferry|v29|park(Treat|Ticket|Station|Snack|Picnic|Photo|Booth|Shop)?$)/;
function sync(){
 try{
  var name=String(window.panelOpen||"");
  var open=!!name&&document.getElementById("panelWrap")&&document.getElementById("panelWrap").style.display!=="none";
  var dlg=open&&DLG.test(name);
  document.body.classList.toggle("mmDlg93",dlg);
  document.body.classList.toggle("mmPanel93",open&&!dlg);
  document.body.classList.toggle("mmCompact93",/^(emote|audio|invite|rank|photo)$/.test(name));
  var q=document.getElementById("questTracker");
  if(q)q.classList.toggle("mmEmpty93",!q.textContent.trim());
  var b=document.getElementById("menuBadge");
  if(b&&b.textContent)b.textContent="";
 }catch(e){}
}
document.addEventListener("click",function(){setTimeout(sync,0);setTimeout(sync,150)},true);
setInterval(sync,400);sync();

/* canvas place labels: skip ones overlapping an already-drawn label
   in the same frame (stage/photo/ticket signs stacking). */
try{
 if(typeof window.v15Label==="function"&&!window.v15Label.__mm93){
  var orig=window.v15Label,drawn=[],lastReset=0;
  var wrapped=function(c,x,y,text,bg,fg,size){
   var now=performance.now();
   if(now-lastReset>45){drawn=[];lastReset=now}
   var w=String(text||"").length*((size||14)*0.95)+20;
   for(var i=0;i<drawn.length;i++){var d=drawn[i];
    if(Math.abs(d.y-y)<24&&Math.abs(d.x-x)<(d.w+w)/2-6)return;}
   drawn.push({x:x,y:y,w:w});
   return orig.apply(this,arguments);
  };
  wrapped.__mm93=true;window.v15Label=wrapped;
 }
}catch(e){}
window.__mm2993={version:"v29.9.3 RC"};
})();
