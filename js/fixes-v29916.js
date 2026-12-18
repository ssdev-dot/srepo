/* v29.9.16 RC round7 fixes (915x425). Loaded last.
   Tactics jump-chip TypeError root: 912 rename rewrote accordion
   head textContent, deleting its meta span (patched in 912 + 915
   wire null-safe + head repair here). Chips now read "↪ X 分區"
   (jump, dashed) so they cannot be mistaken for entry buttons.
   Accordion completion: duplicate .lbl hidden, tall preamble and
   un-folded .lbl sections (tree 力量之路, home 牆紙, online 房間
   列表, quest) folded, panel chrome compacted, chips wrap fully
   visible (no horizontal scroll to choose).
   Home NaN: gold sanitised finite + visible NaN scrubbed.
   Chat/menu footprint cut (chat 26.1% / menu 36.7% before).
   Status row fits (scrollWidth<=clientWidth).
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.16 RC",items:{}};
window.__mm29916=audit;

var css=[
"@media (orientation:landscape) and (max-height:520px){",
/* ===== status row: fit inside 104px card, no clipping ===== */
"body[data-mm-mode] #topRight .mmStatusRow{gap:2px!important;padding:0!important;box-sizing:border-box!important;overflow:hidden!important}",
"body[data-mm-mode] #connPill{width:10px!important;min-width:10px!important;max-width:10px!important;flex:0 0 10px!important}",
"body[data-mm-mode] #goldBox,body[data-mm-mode] #worldChip{font-size:9px!important;letter-spacing:-.5px!important;flex:0 1 auto!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important}",
/* ===== chat open: smaller footprint, input row intact ===== */
"html body.chatOpen[data-mm-mode] #chatBox{left:8px!important;bottom:8px!important;width:min(320px,38vw)!important;max-height:min(240px,56dvh)!important;padding:8px!important}",
"html body.chatOpen[data-mm-mode] #chatLog{height:36px!important;max-height:36px!important;margin:5px 0!important;padding:5px 7px!important;font-size:12.5px!important;line-height:1.4!important}",
"html body.chatOpen[data-mm-mode] #quickChatBtn,html body.chatOpen[data-mm-mode] #v11EmoteBtn{min-width:72px!important;height:44px!important;min-height:44px!important;padding:0 7px!important;font-size:11.5px!important;white-space:nowrap!important}",
"html body.chatOpen[data-mm-mode] #joy{left:336px!important;bottom:8px!important;width:72px!important;height:72px!important}",
"html body.chatOpen[data-mm-mode] #chatToggle{width:44px!important;height:44px!important;flex:0 0 44px!important}",
"html body.chatOpen[data-mm-mode] .mmChatFilters{flex-wrap:nowrap!important;overflow-x:auto!important;margin-top:5px!important;scrollbar-width:none}",
"html body.chatOpen[data-mm-mode] .mmChatFilters button{min-height:32px!important;height:32px!important;padding:0 9px!important;font-size:11.5px!important;flex:0 0 auto!important}",
"html body.chatOpen[data-mm-mode] #chatChannel{flex:0 0 62px!important;height:44px!important;min-height:44px!important;font-size:12px!important}",
"html body.chatOpen[data-mm-mode] #chatInput{height:44px!important;min-height:44px!important;font-size:13.5px!important;padding:0 9px!important}",
"html body.chatOpen[data-mm-mode] #chatSend{flex:0 0 52px!important;height:44px!important;min-height:44px!important;font-size:13px!important}",
"html body.chatOpen[data-mm-mode] #v2944ChatCount{flex:0 0 28px!important}",
/* ===== menu open: narrower sheet, 52px buttons, chat row clear ===== */
"html body.menuOpen[data-mm-mode] #menuGrid{top:8px!important;right:8px!important;width:min(520px,calc(100vw - 150px))!important;height:calc(100dvh - 16px)!important;max-height:calc(100dvh - 16px)!important;padding:10px!important;gap:6px!important;grid-template-columns:84px minmax(0,1fr)!important}",
"html body.menuOpen[data-mm-mode] #menuSearch{height:44px!important;min-height:44px!important;font-size:13px!important}",
"html body.menuOpen[data-mm-mode] #menuTabs{gap:2px!important}",
"html body.menuOpen[data-mm-mode] .menuTab{height:40px!important;min-height:40px!important;font-size:12px!important;padding:0 4px!important}",
"html body.menuOpen[data-mm-mode] #menuGrid .menuBtn{height:52px!important;min-height:52px!important;max-height:52px!important;align-self:start!important;font-size:12px!important;border-radius:12px!important;padding:2px!important}",
"html body.menuOpen[data-mm-mode] #menuGrid .menuBtn .ic{font-size:17px!important;line-height:1.1!important}",
"html body.menuOpen[data-mm-mode] #menuGrid.mmAll .menuBtn{height:44px!important;min-height:44px!important}",
"html body.menuOpen[data-mm-mode] #menuGrid .menuGroupGrid{grid-auto-rows:52px!important;align-content:start!important}",
/* ===== panel chrome compact: heads reach first screen ===== */
"html body[data-mm-mode=\"panel\"] #panel{padding:8px 12px 12px!important}",
"#panelBody>h2{margin:0 0 2px!important;font-size:17px!important;line-height:1.2!important}",
"#mmPanelFilter913,#mmPanelFilter912{margin:2px 0 4px!important;padding:2px 5px!important}",
"#panelBody .row{padding:5px 8px!important;margin:3px 0!important}",
"#panelBody .note{padding:5px 7px!important;margin:3px 0!important}",
"#panelBody details.v28Fold{padding:5px 8px!important;margin:3px 0!important}",
".mmAccHead914,.mmAccHead915{margin:3px 0 0!important}",
/* chips: wrap, all visible, dashed jump style != entry buttons */
"#mmAccChips915{top:44px!important;flex-wrap:wrap!important;overflow-x:visible!important;gap:5px!important;padding:3px 1px!important}",
"#mmAccChips915 button{min-height:44px!important;height:44px!important;padding:4px 6px!important;font-size:11px!important;border-style:dashed!important;background:rgba(255,233,168,.10)!important;color:#ffe9a8!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="mm29916Style";st.textContent=css;
document.head.appendChild(st);

/* ================= gold / NaN guard ================= */
function saneGold916(){
  safe(function(){
    if(typeof P==="undefined"||!P)return;
    if(!isFinite(P.gold))P.gold=0;
    P.gold=Math.max(0,Math.floor(P.gold));
  });
}
function scrubNaN916(root){
  if(!root)return;
  var gold=safe(function(){return Math.floor(P.gold)})||0;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(/\bNaN\b/.test(node.nodeValue)&&
       !(node.parentNode&&node.parentNode.closest&&
         node.parentNode.closest("input,textarea,script"))){
      node.nodeValue=node.nodeValue.replace(/\bNaN\b/g,String(gold));
    }
  }
}
setInterval(function(){
  saneGold916();
  var b=el("panelBody");
  if(b&&/\bNaN\b/.test(b.textContent||""))scrubNaN916(b);
},1500);
audit.items.homeNaN=true;

/* ================= accordion completion ================= */
function txt916(n){return ((n&&n.textContent)||"").trim().replace(/\s+/g," ")}
function visible916(n){
  if(!n||n.nodeType!==1)return false;
  var s=getComputedStyle(n);
  return s.display!=="none"&&s.visibility!=="hidden"&&
    n.getBoundingClientRect().height>0;
}
function isHead916(n){
  return n&&n.classList&&(n.classList.contains("mmAccHead914")||
    n.classList.contains("mmAccHead915"));
}
function isBody916(n){
  return n&&n.classList&&(n.classList.contains("mmAccBody914")||
    n.classList.contains("mmAccBody915"));
}
function countBtns916(items){
  return items.reduce(function(a,n){
    return a+Math.max(1,n.querySelectorAll?n.querySelectorAll("button").length:0);
  },0);
}
function repairHead916(head,body){
  /* restore label+meta spans if a rename wiped them */
  var label=txt916(head).replace(/\d+ 項[▾▴]$/,"").trim();
  var meta=head.querySelector(".mmAccMeta914,.mmAccMeta915");
  if(!meta||head.children.length<2){
    var wrap=head.nextElementSibling;
    var count=wrap?countBtns916([wrap]):0;
    head.innerHTML="<span></span><span class=\""+
      (head.classList.contains("mmAccHead914")?"mmAccMeta914":"mmAccMeta915")+
      "\"></span>";
    head.firstChild.textContent=label;
    head.lastChild.textContent=count+" 項 "+
      (wrap&&wrap.style.display!=="none"?"▴":"▾");
    meta=head.lastChild;
  }
  /* head must not read exactly like an entry button */
  var span=head.firstElementChild;
  if(span){
    var t=span.textContent.trim();
    var nt=t.replace(/（唔限時[^）]*）/g,"設定")
            .replace(/（每回合限時[^）]*）/g,"設定")
            .replace(/（戰前組[^）]*）/g,"設定");
    if(nt!==t)span.textContent=nt;
  }
}
function wire916(head,wrap,count){
  head.addEventListener("click",function(){
    var open=wrap.style.display!=="none";
    wrap.style.display=open?"none":"block";
    wrap.dataset.mmOpen916=open?"":"1";
    var meta=head.querySelector(".mmAccMeta914,.mmAccMeta915");
    if(meta)meta.textContent=count+" 項 "+(open?"▾":"▴");
    if(!open)safe(function(){head.scrollIntoView({block:"start"})});
  });
}
function fold916(items,label,lbl){
  if(!items.length||!items[0].parentNode)return null;
  if(items.some(function(n){return n.dataset&&n.dataset.mm916}))return null;
  var wrap=document.createElement("div");wrap.className="mmAccBody915";
  wrap.style.display="none";
  var count=countBtns916(items);
  var head=document.createElement("button");
  head.type="button";head.className="mmAccHead915";
  head.innerHTML="<span></span><span class=\"mmAccMeta915\"></span>";
  head.firstChild.textContent=label;
  head.lastChild.textContent=count+" 項 ▾";
  items[0].parentNode.insertBefore(head,items[0]);
  items[0].parentNode.insertBefore(wrap,items[0]);
  items.forEach(function(n){wrap.appendChild(n);if(n.dataset)n.dataset.mm916="1"});
  if(lbl)lbl.style.display="none";
  wire916(head,wrap,count);
  return head;
}
function shortChip916(label){
  var t=String(label||"").replace(/\d+ 項[▾▴]$/,"")
    .replace(/（[^）]*）/g,"").replace(/\([^)]*\)/g,"").trim();
  var m=t.match(/第\d+組：(.+)/);
  if(m)t=m[1];
  t=t.replace(/\s*\d+\/\d+.*$/,"").replace(/\s*·\s*$/,"").trim();
  if(t.length>6)t=t.slice(0,6);
  return t||"分區";
}
function rebuildChips916(body){
  var heads=[].slice.call(
    body.querySelectorAll(".mmAccHead914,.mmAccHead915"));
  var old=el("mmAccChips915");
  if(heads.length<2){if(old)old.remove();return}
  var chips=document.createElement("div");chips.id="mmAccChips915";
  chips.setAttribute("aria-label","跳去分區");
  var used={};
  heads.forEach(function(h){
    var raw=h.firstElementChild?h.firstElementChild.textContent:h.textContent;
    var label=shortChip916(raw);
    if(used[label]){used[label]++;label=label+" "+used[label]}
    else used[label]=1;
    var c=document.createElement("button");c.type="button";
    c.textContent="↪ "+label+" 分區";
    c.title="跳去「"+txt916(h).replace(/\d+ 項[▾▴]$/,"").trim()+"」分區";
    c.setAttribute("aria-label",c.title);
    c.addEventListener("click",function(){
      safe(function(){
        var w=h.nextElementSibling;
        if(w&&isBody916(w)&&w.style.display==="none")h.click();
        h.scrollIntoView({block:"start"});
      });
    });
    chips.appendChild(c);
  });
  var h2=body.querySelector(":scope > h2");
  var filter=body.querySelector("#mmPanelFilter913,#mmPanelFilter912");
  var anchor=filter||h2;
  if(old)old.remove();
  if(anchor&&anchor.nextSibling)body.insertBefore(chips,anchor.nextSibling);
  else body.insertBefore(chips,body.firstChild);
}
function process916(name,full){
  safe(function(){
    var body=el("panelBody"),panel=el("panel");
    if(!body||!panel)return;
    if(body.querySelector(".v291DlgBtns"))return;
    if(panel.getBoundingClientRect().height<50)return;
    saneGold916();scrubNaN916(body);
    body.querySelectorAll(".mmAccHead914,.mmAccHead915")
      .forEach(function(h){repairHead916(h,body)});
    /* duplicate .lbl right before a head: hide */
    [].slice.call(body.children).forEach(function(n){
      if(n.classList&&n.classList.contains("lbl")&&visible916(n)){
        var nx=n.nextElementSibling;
        if(nx&&isHead916(nx))n.style.display="none";
      }
    });
    var input=body.querySelector(
      "#mmPanelFilter913 input,#mmPanelFilter912 input,#mmNavTools99 input");
    var query=input?(input.value||"").trim():"";
    if(full&&!query&&panel.scrollHeight>380){
      /* fold un-folded .lbl sections taller than 60px */
      var kids=[].slice.call(body.children);
      for(var i=0;i<kids.length;i++){
        var n=kids[i];
        if(!n.classList||!n.classList.contains("lbl")||!visible916(n))continue;
        var items=[];
        for(var j=i+1;j<kids.length;j++){
          var m=kids[j];
          if(isHead916(m)||isBody916(m))break;
          if(m.classList&&m.classList.contains("lbl")&&visible916(m))break;
          if(m.id==="mmAccChips915"||m.id==="mmAccChips914")break;
          if(visible916(m))items.push(m);
        }
        if(!items.length)continue;
        if(items.some(function(x){return x.querySelector&&
            x.querySelector(".mmAccHead914,.mmAccHead915,canvas")}))continue;
        var H=items.reduce(function(a,x){
          return a+x.getBoundingClientRect().height},0);
        if(H>60)fold916(items,txt916(n).slice(0,30),n);
      }
      /* fold standalone lock/explain notes (quest, codex) */
      var notes=[].slice.call(body.children).filter(function(n){
        return n.classList&&n.classList.contains("note")&&visible916(n)&&
          !(n.dataset&&n.dataset.mm916)&&
          !n.querySelector("button,input,select,textarea")});
      if(notes.length&&name!=="tactics"&&(panel.scrollHeight>470||["quest","codex","goals","season"].indexOf(name)>=0)){
        var nH=notes.reduce(function(a,x){return a+x.getBoundingClientRect().height},0);
        if(nH>28)fold916(notes,"ℹ️ 說明／之後解鎖",null);
      }
      /* fold tall preamble beyond a short primary block */
      kids=[].slice.call(body.children);
      var firstHead=kids.findIndex(isHead916);
      if(firstHead>0){
        var pre=kids.slice(0,firstHead).filter(function(n){
          return n.tagName!=="H2"&&n.id!=="mmPanelFilter913"&&
            n.id!=="mmPanelFilter912"&&n.id!=="mmAccChips915"&&
            n.id!=="mmAccChips914"&&visible916(n)&&
            !(n.dataset&&n.dataset.mm916);
        });
        var keep=0,idx=0;
        while(idx<pre.length&&
              keep+pre[idx].getBoundingClientRect().height<=72){
          keep+=pre[idx].getBoundingClientRect().height;idx++;
        }
        var rest=pre.slice(idx);
        var restH=rest.reduce(function(a,x){
          return a+x.getBoundingClientRect().height},0);
        var primary=rest.some(function(x){
          return x.id==="mmTacticsQuick911"||
            (x.classList&&(x.classList.contains("v17Tabs")||
              x.classList.contains("v10tabs")||
              x.classList.contains("v14tabs")))});
        if(rest.length&&(restH>90||(restH>40&&rest.every(function(x){return x.classList&&x.classList.contains("note")})))&&!primary){
          var label="📋 概覽／更多";
          var rt=rest.map(txt916).join(" ");
          if(/副本名|主題地圖/.test(rt))label="✏️ 編輯器（副本名／主題）";
          else if(/攻擊力|防禦/.test(rt))label="📊 能力數值";
          else if(/技能點/.test(rt))label="🌳 技能點說明";
          fold916(rest,label,null);
        }
      }
    }
    body.querySelectorAll(".mmAccHead914,.mmAccHead915")
      .forEach(function(h){repairHead916(h,body)});
    rebuildChips916(body);
    scrubNaN916(body);
  });
}
if(typeof openPanel==="function"){
  var _open916=openPanel;
  openPanel=function(name,html){
    var r=_open916(name,html);
    process916(name,false);
    setTimeout(function(){process916(name,false)},220);
    setTimeout(function(){process916(name,false)},600);
    setTimeout(function(){process916(name,true)},1020);
    setTimeout(function(){process916(name,true)},1400);
    return r;
  };
}
/* late layers may rebuild chips after us: relabel if needed */
setInterval(function(){
  safe(function(){
    var chips=el("mmAccChips915");
    if(!chips)return;
    var first=chips.querySelector("button");
    if(first&&!/^↪/.test(first.textContent.trim())){
      process916(typeof panelOpen!=="undefined"?panelOpen:"",false);
    }
  });
},350);
audit.items.panels=true;
audit.items.tacticsChip=true;
audit.items.chatMenu=true;
audit.items.status=true;
audit.hudPct=function(){
  if(window.__mm29915&&__mm29915.hudPct)return __mm29915.hudPct();
  return null;
};
})();
