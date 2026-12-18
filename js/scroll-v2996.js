/* v29.9.6 RC: every panel really scrolls by touch (leaderboard included).
   Root cause found by 915x425 audit of all 34 function panels:
   #panelBody had overflow-x:hidden, so the browser computed overflow-y:auto.
   That made panelBody a fake scroll container as tall as its full content:
   it captured wheel/touch gestures, could not itself scroll, and
   overscroll-behavior:contain stopped chaining to the outer #panel.
   Fix: #panel is the single scroll container; inner wrappers are visible;
   every descendant (except canvases / range sliders) allows pan-y so a
   drag starting on a row or button still scrolls. Genuine inner lists keep
   scrolling but chain to the panel at their ends. No save changes. */
(function(){
"use strict";
var css=[
"/* single real scroller per surface */",
"#panelWrap,#menuBar,#chatBox,#quickChat,#v26Wrap{touch-action:pan-y!important}",
"#panel{max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:thin!important}",
"#panel::-webkit-scrollbar,#menuScroll::-webkit-scrollbar,#chatLog::-webkit-scrollbar,#quickChat::-webkit-scrollbar,#v26Panel::-webkit-scrollbar{width:8px!important}",
"#panel::-webkit-scrollbar-thumb,#menuScroll::-webkit-scrollbar-thumb,#chatLog::-webkit-scrollbar-thumb,#quickChat::-webkit-scrollbar-thumb,#v26Panel::-webkit-scrollbar-thumb{background:rgba(255,215,106,.8)!important;border-radius:4px!important}",
"#panel::-webkit-scrollbar-track,#menuScroll::-webkit-scrollbar-track,#chatLog::-webkit-scrollbar-track,#quickChat::-webkit-scrollbar-track,#v26Panel::-webkit-scrollbar-track{background:rgba(255,255,255,.08)!important}",
"/* kill the fake inner scroller that ate gestures (leaderboard rows etc.) */",
"#panel .panelInner,#panelBody{overflow:visible!important;height:auto!important;max-height:none!important;touch-action:pan-y!important;overscroll-behavior:auto!important}",
"/* drag starting on rows/buttons/labels must still scroll the panel */",
"#panel *:not(canvas):not(input[type=range]),#menuGrid *:not(canvas):not(input[type=range]),#chatBox *:not(canvas):not(input[type=range]),#quickChat *:not(canvas),#v26Panel *:not(canvas),#title *:not(canvas):not(input[type=range]){touch-action:pan-y!important}",
"#panel canvas,#v26Panel canvas{touch-action:none!important}",
"#panel input[type=range],#title input[type=range]{touch-action:pan-y!important}",
"/* compact panels (rank/emote/audio/invite/photo) also capped + scrollable */",
"body.mmPanel93.mmCompact93 #panel,body.mmAllCompact[data-mm-mode='panel'] #panel{height:auto!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important}",
"#panelClose{position:sticky!important;top:0!important;float:right!important;z-index:20!important}",
"/* menu / chat / quick / tactics / title surfaces */",
"#menuScroll{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;min-height:0!important}",
"#menuTabs{overflow-x:auto!important;overflow-y:hidden!important;touch-action:pan-x pan-y!important;-webkit-overflow-scrolling:touch!important}",
"#chatLog{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#quickChat{max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#chatBox{max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important}",
"#v26Panel{max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#v261LogDrawer,#v261Pop,#v261LogList{overflow-y:auto!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#partyHud{overflow-y:auto!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"#title{overflow-y:auto!important;touch-action:pan-y!important;-webkit-overflow-scrolling:touch!important}",
"#title .card{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}",
"/* genuine inner lists: scroll themselves, then chain to the panel */",
"#panel .v253List,#panel .openRoomList,#panel .v24Ctl,#panel [class*='List'],#panel [class*='list']{overscroll-behavior:auto!important;-webkit-overflow-scrolling:touch!important}"
].join("\n");
var st=document.createElement("style");st.id="v2996ScrollStyle";st.textContent=css;document.head.appendChild(st);

/* Generic guard: any descendant that computes to a scroll container but
   cannot actually scroll (content fits its own box) would trap gestures.
   Demote it to visible so the outer panel receives the drag. Real inner
   lists (scrollHeight > clientHeight) are left alone but chain onwards. */
var KEEP=/v253List|openRoomList|v24Ctl/;
function demoteFakeScrollers(root){
 if(!root)return;
 var els=root.querySelectorAll("*");
 for(var i=0;i<els.length;i++){
  var el=els[i];
  if(el.id==="panel"||el.id==="menuScroll"||el.id==="chatLog"||el.id==="quickChat"||el.id==="v26Panel")continue;
  if(KEEP.test(el.className||"")){el.style.setProperty("overscroll-behavior","auto","important");continue}
  var cs;
  try{cs=getComputedStyle(el)}catch(e){continue}
  if((cs.overflowY==="auto"||cs.overflowY==="scroll")&&el.scrollHeight<=el.clientHeight+2){
   el.style.setProperty("overflow-y","visible","important");
   el.style.setProperty("overscroll-behavior","auto","important");
  }
 }
}
var lastSig="";
function sync(){
 try{
  var panel=document.getElementById("panel");
  var body=document.getElementById("panelBody");
  var sig=String(window.panelOpen||"")+"|"+(body?body.childElementCount:0)+"|"+(body?body.innerHTML.length:0);
  if(sig!==lastSig){
   lastSig=sig;
   if(panel&&window.panelOpen)demoteFakeScrollers(panel);
   demoteFakeScrollers(document.getElementById("menuGrid"));
   demoteFakeScrollers(document.getElementById("quickChat"));
  }
 }catch(e){}
}
document.addEventListener("click",function(){setTimeout(sync,0);setTimeout(sync,200)},true);
setInterval(sync,600);sync();
window.__mm2996={version:"v29.9.6 RC",scroll:"all-panels-touch-drag"};
})();
