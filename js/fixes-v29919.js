/* v29.9.19 RC round10 tactics-overlap fixes (915x425). Loaded last.
   Root cause: fixes-v29913 forced skill cards to min-height:104px with
   overflow:visible inside a ~340px-tall right column, so the 3-row card
   grid spilled over the aim row, prediction strip and the
   改移動/防禦/確認出招 action bar (centres hit the cards, not the
   buttons; step-1 rows overlapped 13px and the 7th card ran off-screen).
   This layer gives the right column a true flow layout that fits one
   screen at landscape <=520px tall: fixed-height card rows, compact
   card text (name one line, fx two lines, req one line; the tiny range
   preview grid is hidden at this height - range is in the card text and
   highlighted on the board), aim row + prediction strip + action bar
   stacked after the grid with nothing absolutely positioned over them.
   Also: versus HP text kept inside its bar (compact head/steps so the
   versus column is wide enough), surrender banner kept over the board
   (never over the skill column), log drawer stops short of the zoom
   column and is visibility:hidden while closed.
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
var audit={version:"v29.9.19 RC",items:{}};
window.__mm29919=audit;

var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ===== top row: compact head + steps so versus/HP fits ===== */
"#v26Wrap.on{grid-template-columns:auto minmax(148px,176px) minmax(0,1fr)!important}",
"#v26Head{gap:4px!important;padding:2px 4px 2px 6px!important}",
"#v26Head .v26Title{font-size:13px!important}",
"#v26Head .v26Round{font-size:10.5px!important;padding:2px 6px!important}",
"#v26Head .v26Timer{font-size:11.5px!important;padding:1px 6px!important;max-width:120px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"#v26Head .v26HeadBtn{min-height:40px!important;height:40px!important;padding:4px 7px!important;font-size:12px!important}",
"#v26SurrenderBtn{height:40px!important;min-height:40px!important;padding:4px 9px!important}",
"#v26StepsBar{padding:3px 2px!important;gap:3px!important}",
".v26Step{min-height:34px!important;font-size:11.5px!important;padding:2px 1px!important}",
"#v26Versus{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important;gap:5px!important;padding:3px 8px 3px 2px!important}",
".v26Side{min-width:0!important;min-height:34px!important;padding:2px 6px!important;gap:4px!important;overflow:hidden!important}",
".v261Tag{font-size:10.5px!important;padding:2px 5px!important}",
".v26HpWrap{flex:1 1 auto!important;min-width:0!important}",
".v26Hp{overflow:hidden!important}",
".v26Hp span{left:0!important;right:0!important;top:0!important;bottom:0!important;width:auto!important;max-width:100%!important;overflow:hidden!important;text-overflow:clip!important;font-size:9px!important;line-height:11px!important}",
".v26Vs{font-size:11px!important}",
/* ===== right column: true flow, one screen, nothing spills ===== */
"#v26Panel{overflow:hidden!important;padding:6px!important;gap:5px!important}",
"#v26Panel .v261Deck{flex:1 1 auto!important;min-height:0!important;gap:5px!important;overflow:hidden!important}",
"#v26Panel .v261ActionBar{flex:0 0 auto!important;position:relative!important;z-index:2!important;gap:5px!important}",
"#v26Panel .v261ActionBar button{min-height:44px!important;height:44px!important;font-size:13px!important;padding:4px 3px!important;white-space:nowrap!important;overflow:hidden!important}",
/* step 2 skill cards: 3 fixed rows, compact text */
"#v26Panel .v261Cards{flex:1 1 auto!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(3,minmax(0,1fr))!important;grid-auto-rows:minmax(0,1fr)!important;align-content:stretch!important;gap:5px!important;min-height:0!important}",
"#v26Panel .v26Card{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:1px!important;height:auto!important;min-height:0!important;max-height:none!important;padding:4px 6px!important;box-sizing:border-box!important;overflow:hidden!important;text-align:left!important}",
"#v26Panel .v272Legend{grid-column:span 2!important}",
"#v26Panel .v26Card .cTop{position:static!important;display:flex!important;align-items:center!important;gap:3px!important;min-width:0!important;min-height:0!important;padding-right:0!important;flex:0 0 auto!important}",
"#v26Panel .v26Card .ic{font-size:13px!important;line-height:1.15!important;flex:0 0 auto!important}",
"#v26Panel .v26Card .cn{flex:1 1 auto!important;min-width:0!important;font-size:12.5px!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;word-break:normal!important}",
"#v26Panel .v26Card .uses{position:static!important;flex:0 0 auto!important;font-size:10px!important;padding:0!important;white-space:nowrap!important}",
"#v26Panel .v26Card .uses b{font-size:14px!important}",
"#v26Panel .v26Card .cFxRow{display:flex!important;align-items:flex-start!important;gap:4px!important;flex:0 0 auto!important;min-width:0!important}",
"#v26Panel .v26Card .cFx{flex:1 1 auto!important;min-width:0!important;font-size:10.5px!important;line-height:1.25!important;white-space:normal!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}",
"#v26Panel .v26Card .cBadge{position:static!important;flex:0 0 auto!important;font-size:9.5px!important;padding:1px 5px!important;white-space:nowrap!important}",
"#v26Panel .v26Card .cBot{position:static!important;display:flex!important;align-items:center!important;gap:4px!important;margin-top:auto!important;padding-bottom:0!important;flex:0 0 auto!important;min-width:0!important}",
"#v26Panel .v26Card .cReq{flex:1 1 auto!important;min-width:0!important;font-size:10px!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"#v26Panel .v26Card .cPrev{display:none!important}",
/* aim row + prediction strip: in flow after the grid, compact */
"#v26Panel .v274AimRow{flex:0 0 auto!important;min-height:0!important;max-height:36px!important;padding:4px 8px!important;font-size:11.5px!important;line-height:1.35!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}",
"#v26Panel .v272Strip{flex:0 0 auto!important;max-height:44px!important;padding:4px 8px!important;gap:1px!important;overflow:hidden!important}",
"#v26Panel .v272Strip .sLine{font-size:11px!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important}",
"#v26Panel .v272Strip .dt{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"#v26Panel .v272Strip .sPred{font-size:11px!important;line-height:1.3!important;padding-top:2px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
/* step 1: chips / dest / preview grid / legend all fit, no row overlap */
"#v26Panel .v261Chips{flex:0 0 auto!important;flex-wrap:wrap!important;gap:4px!important;overflow:hidden!important}",
"#v26Panel .v261Chip{flex:0 0 auto!important;max-width:100%!important;min-width:0!important;font-size:10.5px!important;padding:2px 7px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"#v26Panel .v273DestRow{flex:0 0 auto!important;max-height:38px!important;padding:4px 8px!important;font-size:11px!important;line-height:1.35!important;overflow:hidden!important}",
"#v26Panel .v273PrevLabel{flex:0 0 auto!important;font-size:11px!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
"#v26Panel .v273PrevGrid{flex:1 1 auto!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(3,minmax(0,1fr))!important;grid-auto-rows:minmax(0,1fr)!important;align-content:stretch!important;gap:5px!important;min-height:0!important}",
"#v26Panel .v273Mini{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:1px!important;height:auto!important;min-height:0!important;max-height:none!important;padding:4px 6px!important;box-sizing:border-box!important;overflow:hidden!important;text-align:left!important}",
"#v26Panel .v273Mini .mTop{position:static!important;display:flex!important;align-items:center!important;gap:3px!important;min-width:0!important;width:100%!important;flex:0 0 auto!important}",
"#v26Panel .v273Mini .mIc{display:none!important}",
"#v26Panel .v273Mini .mName{flex:1 1 auto!important;min-width:0!important;font-size:12px!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;word-break:normal!important}",
"#v26Panel .v273Mini .mUses{position:static!important;flex:0 0 auto!important;font-size:10px!important;white-space:nowrap!important}",
"#v26Panel .v273Mini .mUses b{font-size:13px!important}",
"#v26Panel .v273Mini .mFx{font-size:10px!important;line-height:1.25!important;white-space:normal!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;width:auto!important}",
"#v26Panel .v273LegendWrap{flex:0 0 auto!important}",
"#v26Panel .v273LegendHandle{min-height:30px!important;font-size:11px!important;padding:3px 11px!important}",
/* other deck states stay in flow */
"#v26Panel .v261SummaryGrid{flex:1 1 auto!important;min-height:0!important}",
"#v26Panel .v261NoteRow{flex:0 0 auto!important;min-height:0!important;padding:5px 8px!important;font-size:11.5px!important}",
"#v26Panel .v26Result,#v26Panel .v261CenterMsg{flex:1 1 auto!important;min-height:0!important;overflow:hidden!important}",
/* ===== surrender banner: over the board only, never the skill column ===== */
"#mmSurrenderBanner912{left:12px!important;right:auto!important;top:124px!important;transform:none!important;max-width:min(492px,calc(100vw - 412px))!important;font-size:13.5px!important;padding:8px 12px!important;box-sizing:border-box!important}",
/* ===== log drawer: stops short of zoom column, hidden while closed ===== */
"#v261LogDrawer{right:58px!important;bottom:58px!important;width:min(280px,calc(100% - 72px))!important;visibility:hidden!important;transition:transform .2s,visibility 0s .2s!important}",
"#v261LogDrawer.on{visibility:visible!important;transition:transform .2s,visibility 0s!important}",
"#v261LogDrawer .logHead button{width:44px!important;height:44px!important;min-width:44px!important}",
"#v261Pop{max-height:calc(100% - 14px)!important}",
"#v261Pop .popClose{width:44px!important;height:44px!important}",
/* executing bar stops short of the zoom column */
"#v292ExecBar{left:12px!important;right:64px!important;max-width:calc(100% - 76px)!important;box-sizing:border-box!important}",
/* toast in tactics stays over the board, clear of the skill column */
"body.v26TacticsOn #toast{left:8px!important;right:auto!important;max-width:min(300px,calc(100vw - 412px))!important;width:auto!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29919Style";st.textContent=css;
document.head.appendChild(st);
audit.items.step2Buttons=true;
audit.items.step1Cards=true;
audit.items.versusHp=true;
audit.items.surrenderBanner=true;
audit.items.logDrawer=true;
audit.hudPct=function(){
  if(window.__mm29918&&__mm29918.hudPct)return __mm29918.hudPct();
  return null;
};
})();
