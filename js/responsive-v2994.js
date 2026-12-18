/* v29.9.4 RC responsive layout: whole-game UI.
   Breakpoints audited by real play + screenshots + measurement:
   915x425 / 932x430 / 844x390 / 800x360 / 740x360 / 667x375 landscape,
   425x915 / 390x844 portrait. Loaded last. No save changes. */
(function(){
"use strict";
var css=[
":root{--mm-sat:env(safe-area-inset-top,0px);--mm-sab:env(safe-area-inset-bottom,0px);--mm-sal:env(safe-area-inset-left,0px);--mm-sar:env(safe-area-inset-right,0px)}",
"html,body{width:100%;height:100dvh;overflow:hidden}",
"*,*::before,*::after{box-sizing:border-box}",
"img,canvas,video{max-width:100%}",
"button,input,select,textarea{max-width:100%;min-width:0}",
/* ---------- title / create: never clipped, start always reachable ---------- */
"#title{height:100dvh!important;max-height:100dvh!important;overflow:hidden!important;padding:calc(6px + var(--mm-sat)) calc(10px + var(--mm-sar)) calc(8px + var(--mm-sab)) calc(10px + var(--mm-sal))!important}",
"#title .card{max-height:calc(100dvh - 92px)!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;scrollbar-width:thin!important}",
"#createBox .hint{max-height:88px!important;overflow-y:auto!important}",
"#startBtn{position:sticky!important;bottom:0!important;z-index:3!important}",
"#mmTrailerWrap{max-width:min(520px,calc(100vw - 16px))!important;max-height:calc(100dvh - 16px)!important}",
"#mmTrailerVideo{width:100%!important;height:auto!important;max-height:calc(100dvh - 76px)!important}",
/* ---------- generic panels / menu / chat / dialogue ---------- */
"#panelWrap{padding:calc(8px + var(--mm-sat)) calc(8px + var(--mm-sar)) calc(8px + var(--mm-sab)) calc(8px + var(--mm-sal))!important;box-sizing:border-box!important}",
"#panel{width:min(820px,calc(100vw - 16px))!important;max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y!important}",
"#panelInner,#panelBody{width:auto!important;max-width:100%!important;height:auto!important;min-height:0!important}",
"#panelBody .row,#panelBody [class*='grid'],#panelBody [class*='Grid']{max-width:100%!important;min-width:0!important}",
"#panelBody button{white-space:normal!important;overflow-wrap:anywhere!important}",
"#menuGrid{max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important;overflow:hidden!important}",
"#menuScroll,#menuTabs{min-height:0!important;overflow-y:auto!important;touch-action:pan-y!important}",
"#chatBox{max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important}",
"#chatRow{display:flex!important;gap:6px!important}#chatInput{flex:1 1 auto!important;min-width:0!important}#chatChannel,#chatSend{flex:0 0 auto!important}",
"#quickChat{max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important;overflow-y:auto!important}",
"#toast,#v14Banner,#bossBar,#dgBar,#navBar,#reconnectBar{max-width:calc(100vw - 20px)!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"#v26Wrap{width:100vw!important;height:100dvh!important;max-width:100vw!important;max-height:100dvh!important}",
"#v26Panel{overflow-y:auto!important;touch-action:pan-y!important}",
/* ---------- landscape phones (all heights) ---------- */
"@media (orientation:landscape){",
"#topLeft{left:calc(8px + var(--mm-sal))!important;top:calc(8px + var(--mm-sat))!important;max-width:min(248px,34vw)!important}",
"#topRight{right:calc(8px + var(--mm-sar))!important;top:calc(8px + var(--mm-sat))!important;max-width:min(210px,28vw)!important}",
"#questTracker{max-width:min(248px,34vw)!important}",
"#joy{left:calc(12px + var(--mm-sal))!important;bottom:calc(12px + var(--mm-sab))!important}",
"#btns{right:calc(10px + var(--mm-sar))!important;bottom:calc(10px + var(--mm-sab))!important;max-width:46vw!important}",
"#chatBox{left:calc(8px + var(--mm-sal))!important;bottom:calc(8px + var(--mm-sab))!important}",
"}",
/* short landscape: 844x390 / 800x360 / 740x360 / 667x375 */
"@media (orientation:landscape) and (max-height:430px){",
"#title .logo h1{font-size:30px!important;line-height:1.05!important}#title .logo .sub{font-size:10px!important;letter-spacing:3px!important}",
"#title .card{max-height:calc(100dvh - 84px)!important;padding:8px 12px!important}",
"#createBox h2{font-size:16px!important;margin:2px 0 6px!important}",
"#preview{width:74px!important;height:88px!important}",
".createTop{gap:10px!important}.createFields .lbl,#createBox .lbl{margin:4px 0 3px!important;font-size:12px!important}",
"#nameInput{height:36px!important;padding:6px 10px!important}",
".chips button,.chip{min-height:32px!important;padding:4px 10px!important;font-size:13px!important}",
".swatches button,.swatch{width:26px!important;height:26px!important}",
".classGrid{gap:6px!important}.classGrid .cls{min-height:0!important;padding:6px!important;font-size:12px!important;line-height:1.3!important}",
"#startBtn{min-height:42px!important;margin-top:8px!important;font-size:16px!important}",
"#createBox .hint{display:none!important}",
"#mmTrailerWrap{width:min(340px,44vw)!important}",
"#topLeft{transform:scale(.88);transform-origin:top left}",
"#topRight{transform:scale(.88);transform-origin:top right}",
"#questTracker{transform:scale(.9);transform-origin:top left}",
"#joy{width:96px!important;height:96px!important}#joyKnob{width:44px!important;height:44px!important}",
"#atkBtn{width:72px!important;height:72px!important}",
"#menuGrid{height:calc(100dvh - 16px)!important}",
"#menuTabs{max-height:100%!important}",
"body.mmDlg93 #panel{max-height:min(260px,calc(100dvh - 16px))!important}",
"#chatLog{max-height:64px!important}",
"}",
"@media (orientation:landscape) and (max-width:760px){",
"#title .card{width:calc(100vw - 16px)!important;max-width:calc(100vw - 16px)!important}",
".createTop{grid-template-columns:74px minmax(0,1fr)!important}",
".classGrid{grid-template-columns:repeat(3,minmax(0,1fr))!important}",
"#mmTrailerWrap{width:min(280px,40vw)!important}",
"#topLeft{max-width:210px!important}#questTracker{max-width:210px!important}",
"#minimap{width:96px!important;height:72px!important}",
"#menuGrid{width:calc(100vw - 16px)!important;grid-template-columns:96px minmax(0,1fr)!important}",
".menuGroupGrid{grid-template-columns:repeat(auto-fill,minmax(72px,1fr))!important}",
"body.mmPanel93 #panel,body.mmDlg93 #panel{width:calc(100vw - 16px)!important}",
"#chatBox{width:min(320px,calc(100vw - 140px))!important}",
"}",
/* ---------- portrait phones: 425x915 / 390x844 ---------- */
"@media (orientation:portrait){",
"#title{overflow-y:auto!important;touch-action:pan-y!important}",
"#title .logo h1{font-size:40px!important}",
"#title .card{width:calc(100vw - 20px)!important;max-width:calc(100vw - 20px)!important;max-height:none!important;overflow:visible!important}",
".createTop{grid-template-columns:96px minmax(0,1fr)!important;gap:10px!important}",
"#preview{width:96px!important;height:114px!important}",
".classGrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}",
".classGrid .cls{font-size:12px!important;line-height:1.35!important;padding:7px!important}",
"#createBox .hint{max-height:120px!important}",
"#mmTrailerWrap{left:8px!important;right:8px!important;top:8px!important;width:auto!important;max-width:none!important;transform:none!important}",
"body:has(#mmTrailerWrap.on) .logo{padding-right:0!important;justify-content:center!important;margin-top:250px!important}",
"body:has(#mmTrailerWrap.on) .card{margin:0 auto!important;max-width:calc(100vw - 20px)!important}",
"body.chatOpen[data-mm-mode] #chatBox,body[data-mm-mode] #chatBox{left:8px!important;right:8px!important;width:auto!important;max-width:none!important;bottom:calc(132px + var(--mm-sab))!important}",
"body.menuOpen[data-mm-mode] #menuGrid{position:fixed!important;inset:calc(8px + var(--mm-sat)) 8px calc(8px + var(--mm-sab)) 8px!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;grid-template-columns:104px minmax(0,1fr)!important;z-index:80!important}",
"body[data-mm-mode] #menuBar{right:8px!important}",
"#topLeft{left:8px!important;top:calc(8px + var(--mm-sat))!important;max-width:52vw!important;transform:scale(.9);transform-origin:top left}",
"#topRight{right:8px!important;top:calc(8px + var(--mm-sat))!important;max-width:40vw!important;transform:scale(.86);transform-origin:top right}",
"#questTracker{max-width:56vw!important;transform:scale(.9);transform-origin:top left}",
"#menuBar{top:calc(118px + var(--mm-sat))!important;right:8px!important}",
"#menuGrid{position:fixed!important;inset:calc(8px + var(--mm-sat)) 8px calc(8px + var(--mm-sab)) 8px!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;grid-template-columns:104px minmax(0,1fr)!important;z-index:80!important}",
"#menuSearch{width:100%!important}",
".menuGroupGrid{grid-template-columns:repeat(auto-fill,minmax(68px,1fr))!important}",
"#panel{width:calc(100vw - 16px)!important;height:calc(100dvh - 16px)!important}",
"body.mmDlg93 #panel{height:auto!important;max-height:min(420px,calc(100dvh - 16px))!important}",
"body.mmDlg93 #panelBody>button{width:100%!important}",
"#chatBox{left:8px!important;right:8px!important;width:auto!important;max-width:none!important;bottom:calc(132px + var(--mm-sab))!important}",
"#chatLog{max-height:110px!important}",
"#joy{left:12px!important;bottom:calc(14px + var(--mm-sab))!important;width:104px!important;height:104px!important}",
"#btns{right:8px!important;bottom:calc(14px + var(--mm-sab))!important;max-width:52vw!important}",
"#atkBtn{width:76px!important;height:76px!important}",
"#v26Main{flex-direction:column!important}#v26Panel{flex:0 1 42%!important;width:100%!important;max-width:none!important}",
"#mmInteract{right:10px!important;bottom:calc(150px + var(--mm-sab))!important;max-width:calc(100vw - 150px)!important}",
"}",
"@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}"
].join("\n");
var st=document.createElement("style");st.id="v2994ResponsiveStyle";st.textContent=css;document.head.appendChild(st);
function sync(){
 try{
  var portrait=innerHeight>innerWidth;
  document.body.classList.toggle("mmPortrait94",portrait);
  document.body.classList.toggle("mmShort94",innerHeight<=430);
  document.body.dataset.mmViewport=innerWidth+"x"+innerHeight;
 }catch(e){}
}
addEventListener("resize",sync);addEventListener("orientationchange",function(){setTimeout(sync,120)});
if(window.visualViewport)visualViewport.addEventListener("resize",sync);
sync();
window.__mm2994={version:"v29.9.4 RC",responsive:"915x425/932x430/844x390/800x360/740x360/667x375/425x915/390x844"};
})();
