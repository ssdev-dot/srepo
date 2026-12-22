/* 夢夢Online 一屏顯示 v304：所有介面唔使下拉，雙欄+分頁掣（dense：每頁填滿） */
(function(){
"use strict";
function $(id){return document.getElementById(id)}
var audit={version:"onepage-v304-dense",pages:{},density:{}};
window.__onepage=audit;

function isContents(el){
  return el.classList&&(el.classList.contains("mmAccBody915")||el.classList.contains("mmAccBody914")||
    el.classList.contains("v17Grid")||el.classList.contains("qcGrid")||el.classList.contains("chips")||el.classList.contains("v10tabs")||el.classList.contains("v17Tabs")||el.classList.contains("v14tabs")||el.classList.contains("swatches")||el.classList.contains("menuGroupGrid")||el.classList.contains("menuGroup")||el.classList.contains("opContents"));
}
function hasClass(el,names){return el.classList&&names.some(function(n){return el.classList.contains(n)})}
/* 邊啲要全闊：標籤/說明/頁籤/搜尋列/畫布/長文；其餘（行、掣、卡）半欄密排 */
function spanOf(el,cols,kind){
  if(kind==="menu")return hasClass(el,["menuBtn"])?1:4;
  var par=el.parentElement;
  if(el.tagName==="BUTTON"&&par&&hasClass(par,["chips","v10tabs","v17Tabs","v14tabs","swatches"]))return 1;
  var tag=el.tagName;
  if(tag==="CANVAS"){var m=/^(\d+)px$/.exec((el.style&&el.style.width)||"");return(m&&Number(m[1])<=240)?2:4}
  if(tag==="H2"||tag==="H3"||tag==="HR"||tag==="TEXTAREA"||tag==="TABLE")return 4;
  if(hasClass(el,["note","lbl","chips","v10tabs","v17Tabs","v14tabs","v21Head","menuGroupHead"]))return 4;
  var id=el.id||"";
  if(/Filter|Tools|Search|Tabs|tabs|Chips|chips/.test(id))return 4;
  if(el.querySelector&&el.querySelector(":scope > canvas,:scope > table,:scope > textarea"))return 4;
  if(hasClass(el,["wide"])&&el.textContent.trim().length>16)return 4;
  if(!el.querySelector("button,input,select")&&el.textContent.trim().length>220)return 4;
  return 2;
}
function markSpan(el,cols,kind){
  var s=spanOf(el,cols,kind);
  el.classList.toggle("opFull",s>=cols);
  el.classList.toggle("opHalf",s<cols&&s>cols/2||s===cols/2);
  el.classList.toggle("opQuarter",s<cols/2);
  return s;
}
function collect(container,avail,cols,kind){
  var units=[];
  function add(el,depth){
    if(el.nodeType!==1)return;
    if(el.classList&&el.classList.contains("opPager"))return;
    var cs=getComputedStyle(el);
    if(cs.display==="none"&&!el.classList.contains("opHide"))return; /* 被搜尋/分類收埋 */
    if(el.classList.contains("rdMovedTitle"))return;
    if(isContents(el)){
      if(cs.display==="none")return;
      [].forEach.call(el.children,function(c){add(c,depth+1)});
      return;
    }
    var h=el.getBoundingClientRect().height;
    /* 高容器拆子項分頁：唔拆行/掣/卡（保持一格完整），除非高到一頁都放唔落 */
    var blockKids=[].filter.call(el.children,function(c){return /^(DIV|BUTTON|SECTION|ARTICLE|LI|P|LABEL|H2|H3|UL|FORM)$/.test(c.tagName)}).length;
    var splittable=blockKids>=2&&(el.tagName==="DIV"||el.tagName==="SECTION"||el.tagName==="UL"||el.tagName==="FORM"||el.tagName==="FIELDSET")&&
      !hasClass(el,["row","card","note","lbl","chips","v10tabs","v17Tabs","v14tabs"])&&!/Card|card|Row|Item|item|Tile|Cell/.test(el.className||"")&&el.children.length>=2&&depth<5;
    if(splittable&&(h>96||h>avail*0.92)){
      var before=units.length;
      el.classList.add("opContents");
      [].forEach.call(el.children,function(c){add(c,depth+1)});
      if(units.length>before)return;
      el.classList.remove("opContents");
    }
    if(h===0&&!el.textContent.trim()&&!el.querySelector("button,input,select,canvas"))return;
    var s=markSpan(el,cols,kind);
    h=el.getBoundingClientRect().height; /* 套用半/全闊後先量，真高唔乘大 */
    if(h===0)h=Math.min(el.scrollHeight||0,avail);
    var ecs=getComputedStyle(el);h+=parseFloat(ecs.marginTop||0)+parseFloat(ecs.marginBottom||0);
    units.push({el:el,h:Math.min(Math.max(h,1),avail),span:s});
  }
  [].forEach.call(container.children,function(c){add(c,0)});
  return units;
}
function pack(units,cols,limit,gap){
  var pages=[[]],usedList=[],used=0,col=0,rowH=0;
  function closeRow(){if(rowH>0)used+=rowH+gap;rowH=0;col=0}
  function newPage(){closeRow();usedList.push(Math.max(0,used-gap));pages.push([]);used=0}
  units.forEach(function(u,i){
    var s=Math.min(u.span,cols),h=u.h;
    var keepNext=hasClass(u.el,["mmAccHead915","mmAccHead914","lbl","menuGroupHead"])||u.el.tagName==="H3";
    var reserve=keepNext&&units[i+1]?Math.min(units[i+1].h,44)+gap:0;
    if(s>=cols){
      closeRow();
      if(used>0&&used+h+reserve>limit)newPage();
      pages[pages.length-1].push(u);used+=h+gap;
    }else{
      if(col+s>cols)closeRow();
      var need=Math.max(rowH,h);
      if(used+need+reserve>limit&&pages[pages.length-1].length){newPage();need=h}
      pages[pages.length-1].push(u);
      rowH=need;col+=s;
      if(col>=cols)closeRow();
    }
  });
  closeRow();usedList.push(Math.max(0,used-gap));
  return{pages:pages,used:usedList};
}
function paginate(container,cols,pager,state,kind,availOverride,depth){
  if(!container||!pager)return;
  container.querySelectorAll(".opHide").forEach(function(e){e.classList.remove("opHide")});
  var cs=getComputedStyle(container);
  var avail=availOverride||(container.clientHeight-parseFloat(cs.paddingTop||0)-parseFloat(cs.paddingBottom||0)-2);
  if(avail<60)return;
  var units=collect(container,avail,cols,kind);
  if(!units.length){pager.style.display="none";return}
  var gap=4;
  var packed=pack(units,cols,avail,gap);
  /* 尾頁太疏就平均分：總量啱啱過一頁嗰陣，兩頁各填六成好過一頁滿一頁得兩格 */
  if(packed.pages.length>1){
    var total=packed.used.reduce(function(a,b){return a+b},0);
    var lastFill=packed.used[packed.used.length-1]/avail;
    if(lastFill<0.5){
      var target=Math.ceil(total/packed.pages.length);
      for(var extra=gap;extra<=60;extra+=8){
        var trial=pack(units,cols,Math.min(avail,target+extra),gap);
        if(trial.pages.length===packed.pages.length&&Math.min.apply(null,trial.used)>Math.min.apply(null,packed.used)){packed=trial;break}
      }
    }
  }
  var pages=packed.pages;
  state.pages=pages.length;
  if(state.page>=pages.length)state.page=pages.length-1;
  if(state.page<0)state.page=0;
  pages.forEach(function(pg,pi){
    pg.forEach(function(u){
      var hide=pi!==state.page;
      if(hide&&!u.el.classList.contains("opHide"))u.el.classList.add("opHide");
      if(!hide&&u.el.classList.contains("opHide"))u.el.classList.remove("opHide");
      u.el.dataset.opPage=pi;
    });
  });
  pager.style.display="flex";
  pager.querySelector(".opPageInfo").textContent="第 "+(state.page+1)+" / "+pages.length+" 頁（一屏顯示，唔使下拉）";
  pager.querySelector(".opPrev").disabled=state.page<=0;
  pager.querySelector(".opNext").disabled=state.page>=pages.length-1;
  audit.pages[state.key]=pages.length;
  audit.last={key:state.key,avail:Math.round(avail),units:units.map(function(u){return Math.round(u.h)}),pageSizes:pages.map(function(p){return p.length}),used:packed.used.map(Math.round)};
  audit.density[state.key]=audit.last;
  /* 量度同實際有出入（圖示注入/字體）就收窄可用高重排，唔好俾內容溢出裁切 */
  if((depth||0)<3&&pages[state.page]){
    var cRect=container.getBoundingClientRect();
    var maxBottom=0;
    pages[state.page].forEach(function(u){var r=u.el.getBoundingClientRect();if(r.height>0)maxBottom=Math.max(maxBottom,r.bottom)});
    var overflow=maxBottom-(cRect.bottom-parseFloat(cs.paddingBottom||0));
    if(overflow>4&&avail-overflow-4>=80)paginate(container,cols,pager,state,kind,avail-overflow-4,(depth||0)+1);
  }
}
function makePager(parent,afterEl,state,rerun){
  var pager=document.createElement("div");pager.className="opPager";
  pager.innerHTML='<button type="button" class="opPrev">◀ 上一頁</button><div class="opPageInfo"></div><button type="button" class="opNext">下一頁 ▶</button>';
  pager.querySelector(".opPrev").onclick=function(){state.page--;rerun()};
  pager.querySelector(".opNext").onclick=function(){state.page++;rerun()};
  if(afterEl&&afterEl.nextSibling)parent.insertBefore(pager,afterEl.nextSibling);
  else parent.appendChild(pager);
  return pager;
}

/* ===== 面板 ===== */
var panelBody=$("panelBody"),panelInner=document.querySelector("#panel .panelInner");
var pState={key:"panel",page:0,pages:1,lastName:null};
var pPager=null,busy=false,queued=false;
function runPanel(){
  if(busy){queued=true;return}
  busy=true;
  requestAnimationFrame(function(){
    try{
      var name=(typeof panelOpen!=="undefined"&&panelOpen)||null;
      if(name!==pState.lastName){pState.lastName=name;pState.page=0;pState.key=name||"panel"}
      if(name&&panelBody&&getComputedStyle($("panelWrap")).display!=="none"){
        paginate(panelBody,4,pPager,pState,"panel");
      }
    }catch(e){}
    busy=false;
    if(queued){queued=false;runPanel()}
  });
}
if(panelBody&&panelInner){
  pPager=makePager(panelInner,panelBody,pState,runPanel);
  new MutationObserver(function(){runPanel()}).observe(panelBody,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});
  setInterval(function(){if(panelBody&&panelBody.scrollHeight>panelBody.clientHeight+12)runPanel()},350);
}

/* ===== 功能選單 ===== */
var menuScroll=$("menuScroll"),menuGrid=$("menuGrid");
var mState={key:"menu",page:0,pages:1};
var mPager=null,mBusy=false;
function runMenu(){
  if(mBusy)return;mBusy=true;
  requestAnimationFrame(function(){
    try{
      if(document.body.classList.contains("menuOpen")&&menuScroll){
        paginate(menuScroll,4,mPager,mState,"menu");
      }
    }catch(e){}
    mBusy=false;
  });
}
if(menuScroll&&menuGrid){
  mPager=makePager(menuGrid,menuScroll,mState,runMenu);
  new MutationObserver(function(){runMenu()}).observe(menuScroll,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});
  document.addEventListener("click",function(e){
    if(e.target.closest&&e.target.closest("#legendMenuBtn,.menuTab")){mState.page=0;setTimeout(runMenu,60);setTimeout(runMenu,250)}
  },true);
  var ms=$("menuSearch");
  if(ms)ms.addEventListener("input",function(){mState.page=0;setTimeout(runMenu,60)});
  setInterval(function(){if(menuScroll&&document.body.classList.contains("menuOpen")&&menuScroll.scrollHeight>menuScroll.clientHeight+12)runMenu()},350);
}
document.addEventListener("click",function(e){
  var h=e.target.closest&&e.target.closest("#panelBody .mmAccHead915,#panelBody .mmAccHead914");
  if(h&&h.dataset.opPage!=null){pState.page=Number(h.dataset.opPage);setTimeout(runPanel,30)}
},true);
window.__onepageRun={panel:runPanel,menu:runMenu,pState:pState,mState:mState};
})();
