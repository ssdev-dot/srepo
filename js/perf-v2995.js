/* v29.9.5 RC lag 修復層 (915x425 量度後):
   根源: render 每幀 8-17ms (香城 1842 fill/835 fillRect), update 0.6-1.4ms,
   定時器總共 ~130ms/8s, mutation ~70/8s —— lag 唔係定時器, 係繪製量 + DPR2 全屏 overdraw。
   修: 1) DPR 上限 2->1.5, 持續慢自動降 1.25/1, 快返升返 (像素 -44% 起)
       2) 香城/霓虹街建築市民交通視口裁剪 (以前全圖每幀畫晒, 前後層各一次)
       3) 離屏角色/怪/名牌/傳送門唔畫 (只限主 canvas, 面板預覽唔受影響)
       4) 同值 style.setProperty no-op (52 個定時器輪流寫同一批 style 唔再觸發 recalc) */
(function(){
"use strict";
function viewRect(margin){
  var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
  var w=(window.viewW||innerWidth)/vz,h=(window.viewH||innerHeight)/vz;
  return{x0:cam.x-margin,y0:cam.y-margin,x1:cam.x+w+margin,y1:cam.y+h+margin};
}
function offscreen(x,y,margin){
  if(!window.P||!window.cam)return false;
  var r=viewRect(margin||240);
  return x<r.x0||x>r.x1||y<r.y0||y>r.y1;
}
/* ---------- 1) DPR 上限 + 自動降級 ---------- */
var dprCap=1.5,dprFloor=1;
if(typeof resize==="function"){
  var _resize=resize;
  resize=function(){
    _resize();
    var want=Math.min(dprCap,window.devicePixelRatio||1);
    if(Math.abs(dpr-want)>0.01){dpr=want;cv.width=Math.round(viewW*dpr);cv.height=Math.round(viewH*dpr)}
  };
  try{resize()}catch(e){}
}
/* FPS 監察: 每 2 秒評估, 慢就降 DPR, 快就升返 (唔低過 1, 唔高過 1.5) */
(function(){
  var frames=0,last=performance.now(),slowStreak=0;
  function tick(now){
    frames++;
    if(now-last>=2000){
      var fps=frames*1000/(now-last);frames=0;last=now;
      if(window.started&&fps<42&&dprCap>dprFloor){
        slowStreak++;
        if(slowStreak>=2){dprCap=Math.max(dprFloor,dprCap-0.25);slowStreak=0;try{resize()}catch(e){}}
      }else{
        slowStreak=0;
        if(window.started&&fps>57&&dprCap<1.5){dprCap=Math.min(1.5,dprCap+0.25);try{resize()}catch(e){}}
      }
      window.__mmPerfFps=Math.round(fps);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
/* ---------- 2) 香城/霓虹街視口裁剪 ---------- */
if(typeof v2901DrawLayer==="function"){
  v2901DrawLayer=function(c,mapId,t,front){
    var nf=v2901Night();
    if(!front){
      if(mapId==="xiangcheng")v2901HarbourGround(c,t,nf);
      else v2901NeonGround(c,t,nf);
    }
    var items=mapId==="xiangcheng"?v2901HarbourItems(c,t,nf):v2901NeonItems(c,t,nf);
    items.sort(function(a,b){return ((a.fade?a.fade.top+40:a.y)-(b.fade?b.fade.top+40:b.y))});
    var r=viewRect(120);
    items.forEach(function(it){
      var isFront=it.fade?(P.y<it.fade.top):(it.y>P.y+10);
      if(isFront!==front)return;
      /* 裁剪: 有 fade 邊界用邊界, 冇就用 y (市民/道具 x 未知, 只裁 y) */
      if(it.fade){
        if(it.fade.x1<r.x0||it.fade.x0>r.x1||it.fade.base<r.y0||it.fade.top>r.y1)return;
      }else if(it.y<r.y0||it.y>r.y1)return;
      if(it.fade&&front&&P.x>it.fade.x0&&P.x<it.fade.x1&&P.y<it.fade.base&&P.y>it.fade.top-30){
        c.save();c.globalAlpha=0.74;it.f(c);c.restore();
      }else it.f(c);
    });
  };
}
/* ---------- 3) 離屏實體唔畫 (只限主 canvas) ---------- */
function cullWrap(name,getXY){
  if(typeof window[name]!=="function")return;
  var orig=window[name];
  window[name]=function(c){
    if(c===window.ctx&&window.started){
      var p=getXY.apply(null,arguments);
      if(p&&offscreen(p[0],p[1],170))return;
    }
    return orig.apply(this,arguments);
  };
}
cullWrap("drawChibi",function(c,x,y){return[x,y]});
cullWrap("nameplate",function(c,x,y){return[x,y]});
cullWrap("drawMonster",function(c,m){return m?[m.x,m.y]:null});
cullWrap("drawPortal",function(c,p){return p?[p[1],p[2]]:null});
/* ---------- 4) 同值 style 寫入 no-op ---------- */
try{
  var proto=CSSStyleDeclaration.prototype,_set=proto.setProperty;
  proto.setProperty=function(prop,value,priority){
    try{
      if(this.getPropertyValue(prop)===String(value)&&this.getPropertyPriority(prop)===(priority||""))return;
    }catch(e){}
    return _set.call(this,prop,value,priority);
  };
}catch(e){}
window.__mmPerf={ready:true,get dprCap(){return dprCap}};
})();
