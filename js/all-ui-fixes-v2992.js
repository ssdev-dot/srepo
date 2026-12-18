/* v29.9.2 all-interface size audit fixes, 915x425 landscape.
   Dialogue/shop/chat/function/dungeon/tactics/all panels. No save changes. */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ---------- general panels: use landscape width, never clip viewport ---------- */
"body[data-mm-mode] #panelWrap{padding:10px!important;box-sizing:border-box!important}",
"body.mmPanelOpen[data-mm-mode='panel'] #panelWrap,body.mmPanelOpen[data-mm-mode='focus'] #panelWrap{display:flex!important;align-items:stretch!important;justify-content:flex-end!important;padding:10px!important}",
"body[data-mm-mode='panel'] #panel,body[data-mm-mode='focus'] #panel{width:min(780px,calc(100vw - 20px))!important;height:calc(100dvh - 20px)!important;max-height:calc(100dvh - 20px)!important;margin:0!important;padding:12px 14px!important;border-radius:18px!important;box-sizing:border-box!important;overflow-y:auto!important;overflow-x:hidden!important}",
"body.mmAllCompact[data-mm-mode='panel'] #panel{width:min(580px,calc(100vw - 20px))!important;height:auto!important;max-height:calc(100dvh - 20px)!important;align-self:center!important}",
"body[data-mm-mode] #panelBody{font-size:13.5px!important;line-height:1.45!important;min-width:0!important;overflow-x:hidden!important}",
"body[data-mm-mode] #panel h2{font-size:18px!important;line-height:1.25!important;margin:0 50px 8px 0!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"body[data-mm-mode] #panelClose{width:42px!important;height:42px!important;min-height:42px!important;top:10px!important;right:10px!important;z-index:8!important}",
"body[data-mm-mode] #panelBody .row{padding:8px 10px!important;margin:6px 0!important;gap:10px!important;min-width:0!important;box-sizing:border-box!important}",
"body[data-mm-mode] #panelBody .row>*{min-width:0!important;overflow-wrap:anywhere!important}",
"body[data-mm-mode] #panelBody button{min-height:40px!important;max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"body[data-mm-mode] #panelBody .note{padding:7px 10px!important;margin:6px 0!important;line-height:1.45!important;overflow-wrap:anywhere!important}",
"body[data-mm-mode] #panelBody img{max-width:100%!important}",
/* ---------- dialogue: wide bottom sheet, choices side by side ---------- */
"body.mmAllDialogue[data-mm-mode] #panelWrap{display:flex!important;align-items:flex-end!important;justify-content:center!important;padding:10px!important;background:rgba(6,8,28,.22)!important}",
"body.mmAllDialogue[data-mm-mode] #panel{width:min(820px,calc(100vw - 20px))!important;height:auto!important;max-height:min(264px,calc(100dvh - 20px))!important;margin:0!important;padding:11px 16px 12px!important;border-radius:18px!important;overflow-y:auto!important;overflow-x:hidden!important;box-sizing:border-box!important}",
"body.mmAllDialogue[data-mm-mode] #panel h2{font-size:17px!important;margin:0 50px 7px 0!important;display:flex!important;align-items:center!important;gap:8px!important}",
"body.mmAllDialogue[data-mm-mode] #panel h2 img{width:38px!important;height:38px!important;flex:0 0 38px!important}",
"body.mmAllDialogue[data-mm-mode] #panelBody{font-size:14.5px!important;line-height:1.45!important}",
"body.mmAllDialogue[data-mm-mode] #panelBody .row{font-size:15px!important;line-height:1.5!important;padding:9px 12px!important;margin:5px 0!important}",
"body.mmAllDialogue[data-mm-mode] #panelBody>button.wide{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:calc(50% - 5px)!important;min-height:44px!important;margin:5px 2px 0!important;padding:8px 12px!important;font-size:14.5px!important;vertical-align:top!important;box-sizing:border-box!important}",
"body.mmAllDialogue[data-mm-mode] .v291DlgBtns{display:inline-flex!important;width:calc(50% - 5px)!important;margin:5px 2px 0!important;vertical-align:top!important;box-sizing:border-box!important}",
"body.mmAllDialogue[data-mm-mode] .v291DlgBtns button{flex:1!important;min-height:44px!important;font-size:14.5px!important;padding:8px 12px!important}",
"body.mmAllDialogue[data-mm-mode] #panelBody>button.wide:only-of-type{width:calc(50% - 5px)!important}",
/* ---------- shop is a panel, not dialogue: two-column goods ---------- */
"body.mmAllShop[data-mm-mode] #panelWrap{display:flex!important;align-items:stretch!important;justify-content:flex-end!important;padding:10px!important}",
"body.mmAllShop[data-mm-mode] #panel{width:min(780px,calc(100vw - 20px))!important;height:calc(100dvh - 20px)!important;max-height:calc(100dvh - 20px)!important;margin:0!important;padding:12px 14px!important;overflow-y:auto!important;overflow-x:hidden!important}",
"body.mmAllShop[data-mm-mode] #panelBody{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;align-items:stretch!important}",
"body.mmAllShop[data-mm-mode] #panelBody>h2,body.mmAllShop[data-mm-mode] #panelBody>.note{grid-column:1/-1!important}",
"body.mmAllShop[data-mm-mode] #panelBody>.row{margin:0!important;min-height:70px!important;align-items:center!important}",
"body.mmAllShop[data-mm-mode] #panelBody>.row:first-of-type{grid-column:1/-1!important;min-height:44px!important}",
"body.mmAllShop[data-mm-mode] #panelBody .row button{min-width:88px!important;min-height:44px!important;max-height:54px!important;padding:5px 8px!important}body.mmAllShop[data-mm-mode] #panelBody button{min-width:88px!important;min-height:44px!important;flex:0 0 auto!important}",
"body.mmAllShop[data-mm-mode] #panelBody>button{display:block!important;grid-column:1/-1!important;width:100%!important;min-height:44px!important}",
/* ---------- function menu: wider, less empty space ---------- */
"body.menuOpen[data-mm-mode] #menuGrid{top:10px!important;right:10px!important;width:min(720px,calc(100vw - 20px))!important;height:calc(100dvh - 20px)!important;max-height:calc(100dvh - 20px)!important;padding:10px!important;grid-template-columns:112px minmax(0,1fr)!important;gap:7px!important;box-sizing:border-box!important}",
"body.menuOpen[data-mm-mode] #mmBadgeBanner{max-height:42px!important;overflow-y:auto!important;padding:5px 9px!important;font-size:11.5px!important;line-height:1.35!important}",
"body.menuOpen[data-mm-mode] .menuTab{min-height:36px!important;font-size:13px!important}",
"body.menuOpen[data-mm-mode] #menuGrid .menuGroupGrid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:7px!important}",
"body.menuOpen[data-mm-mode] .menuBtn{height:50px!important;min-height:50px!important;font-size:12.5px!important}",
"body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{height:42px!important;min-height:42px!important}",
/* ---------- chat: readable log, compact controls, smaller quick panel ---------- */
"body.chatOpen[data-mm-mode] #chatBox{left:132px!important;bottom:12px!important;width:344px!important;max-width:344px!important;padding:8px!important;box-sizing:border-box!important}",
"body.chatOpen[data-mm-mode] #chatLog{height:78px!important;max-height:78px!important;overflow-y:auto!important;margin:5px 0!important;padding:5px 7px!important;font-size:13px!important;line-height:1.4!important}",
"body.chatOpen[data-mm-mode] #chatBar{gap:5px!important}",
"body.chatOpen[data-mm-mode] #chatTicker{max-width:150px!important;min-height:34px!important;max-height:38px!important;font-size:12px!important}",
"body.chatOpen[data-mm-mode] #quickChatBtn,body.chatOpen[data-mm-mode] #v11EmoteBtn{min-width:68px!important;height:36px!important;min-height:36px!important;font-size:12px!important;padding:0 7px!important}",
"body.chatOpen[data-mm-mode] .mmChatFilters{gap:4px!important;margin-top:4px!important}",
"body.chatOpen[data-mm-mode] .mmChatFilters button{min-height:27px!important;font-size:11px!important;padding:0 7px!important}",
"body.chatOpen[data-mm-mode] #chatRow{gap:5px!important;margin-top:5px!important}",
"body.chatOpen[data-mm-mode] #chatChannel{flex-basis:58px!important;height:39px!important;min-height:39px!important}",
"body.chatOpen[data-mm-mode] #chatInput{height:39px!important;min-height:39px!important;font-size:13.5px!important}",
"body.chatOpen[data-mm-mode] #chatSend{flex-basis:52px!important;height:39px!important;min-height:39px!important}",
"body[data-mm-mode] #quickChat{width:344px!important;max-width:calc(100vw - 24px)!important;max-height:248px!important;padding:8px!important;box-sizing:border-box!important}",
"body[data-mm-mode] #quickChat .qcGrid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important}",
"body[data-mm-mode] #quickChat .qcBtn{min-height:38px!important;font-size:12px!important;padding:3px 2px!important}",
"body[data-mm-mode] #quickChat .qcBtn.emo{min-height:38px!important;font-size:19px!important}",
/* ---------- dungeon panel: cards wrap, tabs/pagination visible ---------- */
"body.mmAllDungeon[data-mm-mode] #panelBody button{min-height:40px!important}",
"body.mmAllDungeon[data-mm-mode] #panelBody .row,body.mmAllDungeon[data-mm-mode] #panelBody [class*='card'],body.mmAllDungeon[data-mm-mode] #panelBody [class*='Card']{min-width:0!important;overflow:visible!important;white-space:normal!important;overflow-wrap:anywhere!important}",
"body.mmAllDungeon[data-mm-mode] #panelBody *{min-width:0!important}",
"body.mmAllDungeon[data-mm-mode] #panel{padding:10px 14px!important}",
"body.mmAllDungeon[data-mm-mode] #panel h2{margin-bottom:4px!important}",
"body.mmAllDungeon[data-mm-mode] #panelBody .row{padding:6px 9px!important;margin:5px 0!important}",
"body.mmAllDungeon[data-mm-mode] #panelBody button{min-height:38px!important;padding:6px 10px!important}",
/* ---------- tactics board: readable cards, action bar always in frame ---------- */
"#v26Wrap{width:100vw!important;height:100dvh!important;max-width:100vw!important;max-height:100dvh!important;overflow:hidden!important;box-sizing:border-box!important}",
"#v26Head{height:38px!important;min-height:38px!important;padding:3px 8px!important;box-sizing:border-box!important}",
"#v26Versus{height:38px!important;min-height:38px!important;box-sizing:border-box!important}",
"#v26Main{display:flex!important;gap:7px!important;padding:6px 8px 8px!important;box-sizing:border-box!important;min-height:0!important}",
"#v26BoardBox{flex:1 1 auto!important;min-width:0!important;min-height:0!important}",
"#v26Panel{flex:0 0 372px!important;width:372px!important;max-width:372px!important;height:auto!important;max-height:100%!important;padding:6px!important;gap:5px!important;overflow:hidden!important;box-sizing:border-box!important}",
"#v26Panel .v261Deck{gap:5px!important;min-height:0!important}",
"#v26Panel .v26Card{padding:4px 6px!important;min-width:0!important;overflow:hidden!important}",
"#v26Panel .v26Card .cn{font-size:12px!important;line-height:1.18!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important}",
"#v26Panel .v26Card .cFx,#v26Panel .v26Card .cReq{font-size:10.5px!important;line-height:1.22!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important}",
"#v26Panel .v261ActionBar{gap:5px!important}",
"#v26Panel .v261ActionBar button{min-height:42px!important;font-size:13px!important;padding:5px 4px!important;white-space:normal!important}",
"#v261Prompt{max-width:calc(100% - 16px)!important;box-sizing:border-box!important}",
"#v26Panel .v26Card .cTop{position:relative!important;padding-right:36px!important;min-height:17px!important}",
"#v26Panel .v26Card .uses{position:absolute!important;right:0!important;top:0!important}",
"#v26Panel .v26Card .cn{font-size:11.5px!important}",
/* ---------- combat/city HUD guards ---------- */
"body[data-mm-mode='combat'] #btns,body[data-mm-mode='city'] #btns{max-width:calc(100vw - 16px)!important}",
"body[data-mm-mode] #toast{max-width:min(320px,calc(100vw - 24px))!important;box-sizing:border-box!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2992AllUiStyle";st.textContent=css;document.head.appendChild(st);

function sync(){
 try{
  var name=String(window.panelOpen||"");
  var shop=name==="shop";
  var dlg=!shop&&(/^(npc|dialogue)$/.test(name)||/^v29/.test(name)||/talk|dialog/i.test(name));
  var compact=/^(emote|audio|invite|rank|photo)$/.test(name);
  document.body.classList.toggle("mmAllShop",shop);
  document.body.classList.toggle("mmAllDialogue",dlg);
  document.body.classList.toggle("mmAllCompact",compact);
  document.body.classList.toggle("mmAllDungeon",name==="dungeon");
  if(shop&&document.body.dataset.mmMode==="dialogue")document.body.dataset.mmMode="panel";
 }catch(e){}
}
document.addEventListener("click",function(){setTimeout(sync,0);setTimeout(sync,120)},true);
setInterval(sync,250);sync();
window.__mm2992={version:"v29.9.2 RC",audit:"all-interface-915x425"};
})();
