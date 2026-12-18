/* v29.9.20 RC round11 fixes (915x425). Loaded last.
   1. Tactics truncation: timer text shortened (唔限時), prediction
      strip wraps to two lines instead of ellipsis.
   2. Step-1 mini cards: 「㩒呢張」 moved out of the fx text into the
      card top row as a badge (it used to spill past the card bottom
      and overlap the next row); fx gets two full lines, step-1
      chrome compacted so the grid rows are tall enough.
   3. Help pop: anchored above the board bottom bar, clear of the
      prompt card and zoom column, scrolls inside; bottom chat bar
      hidden while tactics is on (it sat under the board, unusable,
      and overlapped terrain/view buttons in the DOM).
   4. Panel slide-in removed at landscape <=520px (rect ran off the
      right edge for ~280ms); panel appears in place.
   5. Accordion labels: count meta pushed right with a real gap and
      a space text node (no more 「名稱2 項」 glued), duplicate jump
      chips suffixed distinctly.
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.20 RC",items:{}};
window.__mm29920=audit;

var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ===== 1. tactics truncation ===== */
"#v26Head .v26Timer{max-width:150px!important;text-overflow:clip!important}",
"#v26Panel .v272Strip{max-height:58px!important}",
"#v26Panel .v272Strip .sLine{white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important}",
"#v26Panel .v272Strip .sPred{white-space:normal!important;text-overflow:clip!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}",
"#v26Panel .v272Strip .dt{white-space:normal!important;text-overflow:clip!important}",
/* ===== 2. step-1 mini cards: two full fx lines, badge on top ===== */
"#v26Panel .v261Chip{font-size:10px!important;padding:1px 6px!important}",
"#v26Panel .v273DestRow{max-height:34px!important;padding:3px 8px!important;font-size:10.5px!important;line-height:1.3!important}",
"#v26Panel .v273PrevLabel{font-size:10.5px!important;line-height:1.25!important}",
"#v26Panel .v273LegendHandle{min-height:28px!important;padding:2px 11px!important}",
"#v26Panel .v273Mini{padding:3px 6px!important;gap:1px!important}",
"#v26Panel .v273Mini .mName{font-size:11.5px!important;line-height:1.2!important}",
"#v26Panel .v273Mini .mFx{font-size:9.5px!important;line-height:1.22!important;-webkit-line-clamp:2!important;flex:0 1 auto!important}",
"#v26Panel .v273Mini .mPick{flex:0 0 auto!important;font-size:9.5px!important;line-height:1.2!important;padding:1px 5px!important;border-radius:999px!important;background:rgba(92,214,255,.18)!important;border:1px solid rgba(92,214,255,.55)!important;white-space:nowrap!important}",
"#v26Panel .v273Mini.off .mPick{background:rgba(255,120,150,.14)!important;border-color:rgba(255,157,176,.5)!important}",
/* step-2 card fx also gets its two lines fully */
"#v26Panel .v26Card{padding:3px 6px!important;gap:0!important}",
"#v26Panel .v26Card .cn{font-size:12px!important;line-height:1.15!important}",
"#v26Panel .v26Card .cFx{font-size:9.5px!important;line-height:1.18!important}",
"#v26Panel .v26Card .cReq{font-size:9.5px!important;line-height:1.15!important}",
"#v26Panel .v274AimRow{padding:3px 8px!important;font-size:11px!important;line-height:1.25!important;max-height:34px!important}",
"#v26Panel .v272Strip{padding:3px 8px!important;max-height:54px!important}",
"#v26Panel .v273Mini .mTop{gap:2px!important}",
"#v26Panel .v273Mini .mName{font-size:11px!important}",
"#v26Panel .v273Mini .mUses{font-size:9px!important}",
"#v26Panel .v273Mini .mUses b{font-size:11px!important}",
"#v26Panel .v273Mini .mPick{font-size:9px!important;padding:1px 4px!important}",
/* ===== 3. help pop clear of bottom bar / prompt / zoom ===== */
"#v261Pop{left:8px!important;right:64px!important;width:auto!important;bottom:58px!important;top:auto!important;transform:translateY(8px)!important;max-height:calc(100% - 148px)!important;padding:9px 12px!important}",
"#v261Pop.on{transform:none!important}",
"#v261Pop h3{font-size:14.5px!important;margin:0 48px 4px 0!important}",
"#v261Pop .popBody{font-size:12px!important;line-height:1.5!important}",
/* bottom chat bar unusable under the board: hide in tactics */
"html body.v26TacticsOn[data-mm-mode] #chatBar,html body.v26TacticsOn[data-mm-mode] #game #chatBox,html body.v26TacticsOn #chatBar,html body.v26TacticsOn #chatBox{display:none!important}",
/* ===== 4. panel: no slide-in, never off-screen ===== */
"#panel{animation:none!important;transform:none!important}",
/* ===== 5. accordion label / count spacing ===== */
".mmAccHead914,.mmAccHead915{gap:10px!important}",
".mmAccHead914>span:first-child,.mmAccHead915>span:first-child{flex:1 1 auto!important;min-width:0!important}",
".mmAccMeta914,.mmAccMeta915{margin-left:auto!important;flex:0 0 auto!important;padding-left:2px!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29920Style";st.textContent=css;
document.head.appendChild(st);

/* ===== 1. timer text: short form fits the head ===== */
function fixTimer920(){
  var t=el("v26Timer");if(!t)return;
  var v=t.textContent;
  var next=v.replace("⏱ 呢場唔限時，慢慢諗","⏱ 唔限時")
            .replace("⏱ 㩒第一下開始計時","⏱ 㩒一下開始");
  if(next!==v)t.textContent=next;
}

/* ===== 2. mini card: move 「㩒呢張」 badge into the top row ===== */
function fixMini920(){
  var panel=el("v26Panel");if(!panel)return;
  panel.querySelectorAll(".v273Mini").forEach(function(card){
    var pick=card.querySelector(".mFx .mPick");
    var top=card.querySelector(".mTop");
    if(pick&&top){
      var fx=card.querySelector(".mFx");
      pick.title="㩒呢張";
      pick.textContent="㩒";
      top.appendChild(pick);
      if(fx)fx.textContent=fx.textContent.replace(/\s+$/,"");
      var uses=card.querySelector(".mUses");
      if(uses&&/次$/.test(uses.textContent.trim())){
        uses.title="剩餘次數";
        uses.innerHTML=uses.innerHTML.replace(/次\s*$/,"");
      }
    }
  });
}

/* ===== 5. labels: space node + duplicate chips ===== */
function fixLabels920(){
  var body=el("panelBody");if(!body)return;
  body.querySelectorAll(".mmAccHead914,.mmAccHead915").forEach(function(h){
    var meta=h.querySelector(".mmAccMeta914,.mmAccMeta915");
    if(meta&&meta.previousSibling&&meta.previousSibling.nodeType===1)
      h.insertBefore(document.createTextNode(" "),meta);
  });
  var chips=body.querySelectorAll("#mmAccChips915 button");
  var seen={};
  chips.forEach(function(c){
    var label=c.textContent.trim();
    if(seen[label]){
      seen[label]++;
      c.textContent=label+"（"+seen[label]+"）";
    }else seen[label]=1;
  });
}

var busy920=false;
function fixAll920(){
  if(busy920)return;busy920=true;
  safe(fixTimer920);safe(fixMini920);safe(fixLabels920);
  busy920=false;
}
fixAll920();
var obs920=new MutationObserver(function(){fixAll920()});
["v26Timer","v26Panel","panelBody"].forEach(function(id){
  var n=el(id);
  if(n)obs920.observe(n,{childList:true,subtree:true,characterData:true});
});
setInterval(fixAll920,700);

audit.items.timerText=true;
audit.items.predictionWrap=true;
audit.items.miniCards=true;
audit.items.helpPop=true;
audit.items.bottomBar=true;
audit.items.panelSlide=true;
audit.items.labels=true;
audit.hudPct=function(){
  if(window.__mm29919&&__mm29919.hudPct)return __mm29919.hudPct();
  return null;
};
})();
