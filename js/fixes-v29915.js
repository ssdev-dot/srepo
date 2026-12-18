/* v29.9.15 RC round6 fixes (915x425). Loaded last.
   HP/MP/rage bars visible again (card geometry in 914 layer),
   city HUD incl. joystick <=12% (handles 32-wide edge tabs over
   target edges, smaller joy/minimap/daily), accordion completed for
   the half 914 missed (preamble + small/late sections + single big
   containers, distinct jump chips, no "undefined" goal rows),
   menu->chat one tap (chat row stays visible over menu, 914 layer),
   joystick handle drag is relative to grab point (914 layer).
   Save key/structure unchanged. Still RC: NOT formal release. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
function safe(fn){try{return fn()}catch(e){return null}}
var audit={version:"v29.9.15 RC",items:{}};
window.__mm29915=audit;

var css=[
/* ===== handles: 32-wide edge tabs (44 tall), drag drives joystick ===== */
"body .mmHandle912,body .mmHandle911{width:32px!important;height:44px!important;touch-action:none!important}",
/* menu sets mode=panel (no mmPanelOpen); chat row must survive the
   whole tap, incl. the mode lag after menu closes on pointerdown */
"html body[data-mm-mode=\"panel\"]:not(.mmPanelOpen) #game #chatBox{display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important}",
"body .mmHandle912::before{inset:7px 6px!important}",
"body .mmHandle911{background-size:20px 30px!important}",
/* ===== mute + menu compact, left of minimap ===== */
"@media (orientation:landscape) and (max-height:520px){",
"#mmMute912{top:8px!important;right:200px!important;width:32px!important;min-width:32px!important;height:44px!important;font-size:11px!important;padding:0!important}",
"body[data-mm-mode] #menuBar{top:8px!important;right:144px!important;width:48px!important}",
"body[data-mm-mode] #menuToggleBtn{width:48px!important;height:44px!important;min-height:44px!important;font-size:12px!important;padding:0 2px!important;white-space:nowrap!important}",
/* ===== topLeft: exp strip at card bottom, gauge row in combat ===== */
"body[data-mm-mode] #topLeft>div{font-size:0!important;min-width:0!important}",
"body[data-mm-mode] #topLeft #expBar{position:absolute!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto!important;height:3px!important;margin:0!important;border:none!important;border-radius:0!important}",
"body[data-mm-mode] #topLeft #expBar span{display:none!important}",
"body[data-mm-mode] #gaugeWrap{display:none!important}",
"body[data-mm-mode=\"combat\"] #game #topLeft{height:66px!important}",
"body[data-mm-mode=\"combat\"] #gaugeWrap{display:flex!important;position:absolute!important;left:8px!important;right:8px!important;bottom:6px!important;top:auto!important;width:auto!important;height:14px!important;align-items:center!important;gap:6px!important;font-size:9.5px!important;line-height:1!important;white-space:nowrap!important;background:none!important;border:none!important;border-radius:0!important}",
"body[data-mm-mode=\"combat\"] #gaugeBar{display:block!important;flex:1!important;height:7px!important;margin:0!important}",
/* status row fits inside topRight, no sideways spill */
"body[data-mm-mode] #topRight .mmStatusRow{justify-content:space-between!important}",
"body[data-mm-mode] #connPill{width:12px!important;min-width:12px!important;max-width:12px!important;height:18px!important;min-height:18px!important;padding:0!important;overflow:hidden!important;flex:0 0 12px!important}",
"body[data-mm-mode] #goldBox,body[data-mm-mode] #worldChip{font-size:9.5px!important;white-space:nowrap!important;flex:none!important}",
/* daily pill text clears the handle tab on its left edge */
"#mmBadgeReason.show{overflow:hidden!important}",
"}",
/* ===== panels: compact header so section heads reach first screen ===== */
"#panelBody>h2{margin:2px 0 4px!important;font-size:19px!important;line-height:1.25!important}",
"#mmPanelFilter913,#mmPanelFilter912{margin:4px 0 6px!important;padding:4px 6px!important}",
"#mmPanelFilter913 input,#mmPanelFilter912 input{min-height:44px!important;height:44px!important}",
".mmAccHead914,.mmAccHead915{display:flex!important;align-items:center;gap:8px;width:100%;height:44px!important;min-height:44px!important;margin:4px 0 0;padding:6px 12px;border-radius:12px;border:1.5px solid rgba(150,165,255,.55);background:rgba(38,48,110,.85);color:#fff;font-size:14px;font-weight:900;text-align:left;box-sizing:border-box}",
".mmAccHead915 .mmAccMeta915{margin-left:auto;font-size:12px;font-weight:800;color:#ffe9a8;white-space:nowrap}",
".mmAccHead914>span:first-child,.mmAccHead915>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".mmAccBody915{padding:2px 0 6px;grid-column:1/-1}",
".mmAccHead915{grid-column:1/-1}",
"#mmAccChips915{position:sticky;top:54px;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;background:rgba(13,17,48,.97);scrollbar-width:none}",
"#mmAccChips915 button{flex:0 0 auto;min-height:44px;height:44px;padding:6px 12px;border-radius:999px;border:1.5px solid rgba(150,165,255,.6);background:rgba(255,255,255,.08);color:#fff;font-size:13px;font-weight:800;white-space:nowrap}",
"#mmAccChips914{display:none!important}",
/* workshop theme/tool chips + tab rows: one scrollable row, not 3 rows */
"#panelBody .chips{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:6px!important;padding:2px!important;scrollbar-width:none}",
"#panelBody .chips button{flex:0 0 auto!important;min-width:44px!important;min-height:44px!important;height:44px!important;padding:4px 12px!important;font-size:12.5px!important;white-space:nowrap!important}",
"#panelBody .v10tabs,#panelBody .v17Tabs,#panelBody .v14tabs{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:6px!important;scrollbar-width:none}",
"#panelBody .v10tabs button,#panelBody .v17Tabs button,#panelBody .v14tabs button{flex:0 0 auto!important;min-height:44px!important;height:44px!important;padding:4px 12px!important;white-space:nowrap!important}",
"#panelBody .note{font-size:12px!important;line-height:1.4!important;padding:6px 8px!important;margin:4px 0!important}",
"#panelBody .lbl{margin:8px 0 4px!important;font-size:13px!important}",
"#panelBody .v21Head{padding:8px 10px!important}",
"#panelBody .v21Stat{padding:6px 8px!important;font-size:12px!important}"
].join("\n");
var st=document.createElement("style");st.id="mm29915Style";st.textContent=css;
document.head.appendChild(st);

/* ================= goals: v20 rows used icon/cur/max/go =================
   panelGoals reads ic/got/total/act, so those rows printed
   "undefined". Normalise at the source, save data untouched. */
safe(function(){
  if(typeof v17Goals!=="function")return;
  var _goals=v17Goals;
  v17Goals=function(){
    var list=_goals()||[];
    list.forEach(function(g){
      if(!g)return;
      if(g.ic==null)g.ic=g.icon||"🎯";
      if(g.got==null)g.got=(g.cur!=null?g.cur:0);
      if(g.total==null)g.total=(g.max!=null?g.max:1);
      if(g.act==null&&g.go)g.act=g.go;
      if(!g.id)g.id="goal-"+String(g.name||"").slice(0,24);
    });
    return list;
  };
  audit.items.goals=true;
});

/* ================= accordion completion ================= */
function txt915(n){return ((n&&n.textContent)||"").trim().replace(/\s+/g," ")}
function snippet915(n,max){
  var t=txt915(n).replace(/undefined\s*/g,"");
  return t.slice(0,max||16);
}
function shortLabel915(label){
  var t=String(label||"").replace(/undefined\s*/g,"").trim();
  var m=t.match(/第\d+組：(.+)/);
  if(m)t=m[1];
  t=t.replace(/（[^）]*）/g,"").replace(/\([^)]*\)/g,"")
     .replace(/\s*·\s*$/,"").trim();
  if(t.length>14)t=t.slice(0,14);
  return t||"分區";
}
function fixLabels915(body){
  var seen={};
  body.querySelectorAll(".mmAccHead914,.mmAccHead915").forEach(function(h){
    var span=h.firstElementChild;if(!span)return;
    var t=span.textContent.replace(/undefined\s*/g,"").trim();
    if(/而家播緊/.test(t))t="屬性分配";
    if(/📍你喺度/.test(t))t="🗺️ 地圖地點";
    if(/^畫面顯示/.test(t)&&t.length>10)t="畫面顯示";
    if(/^所有畫面元素都可以收起/.test(t))t="收起／展開說明";
    if(/^全新升級/.test(t))t="🌍 持久世界／連線";
    t=t.replace(/\d+ 項[▾▴]…?$/,"").trim();
    if(t.length>34)t=t.slice(0,34);
    if(seen[t]){seen[t]++;t=t+"（"+seen[t]+"）"}else seen[t]=1;
    if(span.textContent!==t)span.textContent=t;
  });
  /* scrub any remaining literal undefined in visible text */
  var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(/undefined/.test(node.nodeValue)&&
       !node.parentNode.closest("input,textarea,script")){
      node.nodeValue=node.nodeValue.replace(/undefined\s*/g,"");
    }
  }
}
function head915(label,count){
  var b=document.createElement("button");
  b.type="button";b.className="mmAccHead915";
  b.innerHTML="<span></span><span class=\"mmAccMeta915\"></span>";
  b.firstChild.textContent=label;
  b.lastChild.textContent=count+" 項 ▾";
  return b;
}
function wire915(head,wrap,count){
  head.addEventListener("click",function(){
    var open=wrap.style.display!=="none";
    wrap.dataset.mmOpen915=open?"":"1";
    wrap.style.display=open?"none":"block";
    var meta915=head.querySelector(".mmAccMeta915");
    if(!meta915){meta915=document.createElement("span");meta915.className="mmAccMeta915";head.appendChild(meta915)}
    meta915.textContent=count+" 項 "+(open?"▾":"▴");
    if(!open)safe(function(){head.scrollIntoView({block:"start"})});
  });
}
function countBtns915(items){
  return items.reduce(function(a,n){
    return a+Math.max(1,n.querySelectorAll?n.querySelectorAll("button").length:0);
  },0);
}
function wrap915(items,label,lbl){
  if(!items.length||!items[0].parentNode)return null;
  var wrap=document.createElement("div");wrap.className="mmAccBody915";
  wrap.style.display="none";
  var count=countBtns915(items);
  var head=head915(label,count);
  items[0].parentNode.insertBefore(head,items[0]);
  items[0].parentNode.insertBefore(wrap,items[0]);
  items.forEach(function(n){wrap.appendChild(n)});
  if(lbl)lbl.style.display="none";
  wire915(head,wrap,count);
  return head;
}
function labelFor915(items,lbl,panelName){
  if(lbl)return txt915(lbl).slice(0,30);
  var has=function(sel){return items.some(function(n){
    return (n.matches&&n.matches(sel))||
      (n.querySelector&&n.querySelector(sel))})};
  if(has("#autoJoinBtn"))return "⚡ 自動加入開放房間";
  if(has("#v13OpenCloudBtn"))return "☁️ 雲端帳戶";
  if(has("#v13WorldSection"))return "🌍 持久世界";
  if(has("#v13CloudSummary"))return "☁️ 雲端帳戶";
  if(items.some(function(n){return n.classList&&
      (n.classList.contains("v21Head")||n.classList.contains("v21Stat"))}))
    return "🎰 娛樂場概覽";
  return snippet915(items[0],18)||"更多";
}
function isHidden915(n){
  if(!n||n.nodeType!==1)return true;
  var s=getComputedStyle(n);
  return s.display==="none"||s.visibility==="hidden";
}
function process915(name){
  safe(function(){
    var body=el("panelBody"),panel=el("panel");
    if(!body||!panel)return;
    if(body.querySelector(".v291DlgBtns"))return; /* dialogue sheet */
    if(panel.getBoundingClientRect().height<50)return;
    fixLabels915(body);
    /* filter first, right under the title (ui panel had it mid-page) */
    var h2=body.querySelector(":scope > h2");
    var filter=body.querySelector("#mmPanelFilter913,#mmPanelFilter912");
    if(h2&&filter&&filter.previousElementSibling!==h2){
      body.insertBefore(filter,h2.nextSibling);
    }
    var input=body.querySelector(
      "#mmPanelFilter913 input,#mmPanelFilter912 input,#mmNavTools99 input");
    var query=input?(input.value||"").trim():"";
    /* collapse 914 groups that auto-expanded, so choice is first screen */
    if(!query&&panel.scrollHeight>425){
      body.querySelectorAll(".mmAccBody915").forEach(function(w){
        if(w.style.display!=="none"&&!w.dataset.mmOpen915){
          w.style.display="none";
          var h=w.previousElementSibling;
          var meta=h&&h.querySelector(".mmAccMeta915");
          if(meta)meta.textContent=meta.textContent.replace(/▴$/,"▾");
        }
      });
      body.querySelectorAll(".mmAccBody914").forEach(function(w){
        if(w.style.display!=="none"){
          w.style.display="none";w.dataset.mmOpen914="";
          var h=w.previousElementSibling;
          var meta=h&&h.querySelector(".mmAccMeta914");
          if(meta)meta.textContent=meta.textContent.replace(/▴$/,"▾");
        }
      });
    }
    /* iterative: wrap late/big segments until first screen holds choice */
    for(var pass=0;pass<3&&panel.scrollHeight>425;pass++){
      /* chunk any single huge container (dungeon cards, codex grid)
         in place, even inside a preamble segment */
      [].slice.call(body.children).forEach(function(box){
        if(!box||box.dataset.mmDone915||box.children.length<6)return;
        if(box.classList&&(box.classList.contains("mmAccBody914")||
           box.classList.contains("mmAccBody915")))return;
        var bh=box.getBoundingClientRect().height;
        if(bh<=420||box.querySelector("canvas"))return;
        var cells=[].slice.call(box.children).filter(function(c){
          return !isHidden915(c)});
        if(cells.length<6)return;
        var per=Math.max(4,Math.ceil(cells.length/Math.ceil(bh/360)));
        for(var ci=0;ci<cells.length;ci+=per){
          var chunk=cells.slice(ci,ci+per);
          var inner=document.createElement("div");
          inner.className=box.className;
          box.insertBefore(inner,chunk[0]);
          chunk.forEach(function(c){inner.appendChild(c)});
          var sn915=snippet915(chunk[0],14);wrap915([inner],/？？？/.test(sn915)?"圖鑑收集 · 第"+(ci/per+1)+"組":"第"+(ci/per+1)+"組："+sn915+"…",null);
        }
        box.dataset.mmDone915="1";
      });
      var kids=[].slice.call(body.children).filter(function(n){
        return n.tagName!=="H2"&&n.id!=="mmPanelFilter913"&&
          n.id!=="mmPanelFilter912"&&n.id!=="mmAccChips914"&&
          n.id!=="mmAccChips915"&&
          !(n.classList&&(n.classList.contains("mmAccHead914")||
            n.classList.contains("mmAccBody914")||
            n.classList.contains("mmAccHead915")||
            n.classList.contains("mmAccBody915")));
      });
      /* segment by .lbl headings */
      var segs=[],cur={lbl:null,items:[]};
      kids.forEach(function(n){
        if(n.classList&&n.classList.contains("lbl")&&!isHidden915(n)){
          if(cur.items.length||cur.lbl)segs.push(cur);
          cur={lbl:n,items:[]};
        }else if(!isHidden915(n))cur.items.push(n);
      });
      if(cur.items.length||cur.lbl)segs.push(cur);
      var changed=false;
      for(var si=0;si<segs.length;si++){
        var seg=segs[si];
        if(!seg.items.length)continue;
        if(seg.items.some(function(n){return n.dataset&&n.dataset.mmDone915}))
          continue;
        var heights=seg.items.map(function(n){
          return n.getBoundingClientRect().height});
        var H=heights.reduce(function(a,b){return a+b},0);
        var top=seg.items[0].getBoundingClientRect().top;
        /* single big container (dungeon cards / codex grid): chunk inside */
        if(seg.items.length===1&&H>420&&
           seg.items[0].children.length>=6&&
           !seg.items[0].querySelector("canvas")){
          var box=seg.items[0];
          var cells=[].slice.call(box.children).filter(function(c){
            return !isHidden915(c)});
          if(cells.length>=6){
            var per=Math.max(4,Math.ceil(cells.length/
              Math.ceil(H/360)));
            for(var ci=0;ci<cells.length;ci+=per){
              var chunk=cells.slice(ci,ci+per);
              var lbl915=(seg.lbl?txt915(seg.lbl).slice(0,14)+" · ":"")+
                "第"+(ci/per+1)+"組："+snippet915(chunk[0],14)+"…";
              if(wrap915(chunk,lbl915,null))changed=true;
            }
            if(seg.lbl)seg.lbl.style.display="none";
            box.dataset.mmDone915="1";
            continue;
          }
        }
        var isPreamble=!seg.lbl&&si===0;
        var keepH=isPreamble?96:0;
        if(H<=150&&top<=350)continue;
        if(isPreamble&&H<=170)continue;
        /* keep a short primary preamble visible, fold the rest */
        var idx=0,acc=0;
        if(isPreamble){
          while(idx<seg.items.length&&acc+heights[idx]<=keepH){
            acc+=heights[idx];idx++;
          }
          if(idx===0)idx=0; /* first block itself is tall: fold all */
        }
        var rest=seg.items.slice(idx).filter(function(n){return !(n.dataset&&n.dataset.mmDone915)});
        if(!rest.length)continue;
        var restH=heights.slice(idx).reduce(function(a,b){return a+b},0);
        if(restH>430&&rest.length>3){
          var groups=[],g=[],gh=0;
          rest.forEach(function(n,i){
            var h=heights[idx+i];
            if(g.length&&(gh+h>380||g.length>=7)){
              groups.push(g);g=[];gh=0;
            }
            g.push(n);gh+=h;
          });
          if(g.length)groups.push(g);
          var base=labelFor915(rest,seg.lbl,name);
          groups.forEach(function(gr,gi){
            var l=base+" · 第"+(gi+1)+"組："+snippet915(gr[0],14)+"…";
            if(wrap915(gr,l,gi===0?seg.lbl:null))changed=true;
          });
        }else{
          if(wrap915(rest,labelFor915(rest,seg.lbl,name),seg.lbl))
            changed=true;
        }
        rest.forEach(function(n){if(n.dataset)n.dataset.mmDone915="1"});
      }
      if(!changed)break;
    }
    fixLabels915(body);
    /* rebuild jump chips: distinct short labels, sticky under filter */
    var heads=[].slice.call(
      body.querySelectorAll(".mmAccHead914,.mmAccHead915"));
    var old=el("mmAccChips915");if(old)old.remove();
    if(heads.length>=2){
      var chips=document.createElement("div");chips.id="mmAccChips915";
      var used={};
      heads.forEach(function(h){
        var label=shortLabel915(h.firstElementChild?
          h.firstElementChild.textContent:h.textContent);
        if(used[label]){used[label]++;label=label+" "+used[label]}
        else used[label]=1;
        var c=document.createElement("button");c.type="button";
        c.textContent=label;
        c.addEventListener("click",function(){
          var w=h.nextElementSibling;
          if(w&&w.style.display==="none")h.click();
          safe(function(){h.scrollIntoView({block:"start"})});
        });
        chips.appendChild(c);
      });
      var anchor=filter||h2;
      if(anchor&&anchor.nextSibling)body.insertBefore(chips,anchor.nextSibling);
      else body.insertBefore(chips,body.firstChild);
    }
    /* searching expands every group so matches are never hidden */
    if(input&&!input.dataset.mmAcc915){
      input.dataset.mmAcc915="1";
      input.addEventListener("input",function(){
        var q=(input.value||"").trim();
        body.querySelectorAll(".mmAccBody914,.mmAccBody915")
          .forEach(function(w){
            w.style.display=q?"block":"none";
            if(w.dataset.mmOpen914!=null)w.dataset.mmOpen914=q?"1":"";
            if(w.dataset.mmOpen915!=null)w.dataset.mmOpen915=q?"1":"";
          });
      });
    }
    safe(function(){if(!query)panel.scrollTop=0});
  });
}
if(typeof openPanel==="function"){
  var _open915=openPanel;
  openPanel=function(name,html){
    var r=_open915(name,html);
    process915(name);
    setTimeout(function(){process915(name)},200);
    setTimeout(function(){process915(name)},520);
    setTimeout(function(){process915(name)},980);
    return r;
  };
}
audit.items.panels=true;

/* ================= menu -> chat one tap =================
   Chat row stays visible while menu is open (914 CSS); tapping it
   closes the menu on pointerdown and the click opens chat. */
safe(function(){
  document.addEventListener("pointerdown",function(e){
    var t=e.target.closest?e.target.closest("#chatToggle"):null;
    if(t&&document.body.classList.contains("menuOpen")){
      safe(function(){if(typeof setMenuOpen==="function")setMenuOpen(false)});
    }
  },true);
  audit.items.chatMenu=true;
});

/* ================= HUD probe: incl. joystick is the headline ===== */
audit.hudPct=function(){
  if(window.__mm29914&&__mm29914.hudPct){
    var r=__mm29914.hudPct();
    return {pct:r.pctInclJoy,pctExclJoy:r.pct,rects:r.rects};
  }
  return null;
};
audit.items.hud=true;
audit.items.handles=true;
})();
