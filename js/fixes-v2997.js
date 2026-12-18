/* v29.9.7 RC: 8 items from 915x425 self-test. Loaded last. No save changes.
   1 xiangcheng lag 2 dungeon spawn 3 nameplate/floater overlap
   4 unlock toast covering screen 5 dialogue too tall 6 chat log too short
   7 rank panel not centred 8 minimap labels too small */
(function(){
"use strict";
var css=[
"@media (orientation:landscape) and (max-height:560px){",
/* 5 dialogue: shorter sheet, less empty space, still scrollable */
"body.mmDlg93 #panel,body.mmAllDialogue[data-mm-mode] #panel{max-height:min(198px,calc(100dvh - 110px))!important;padding:8px 14px 10px!important}",
"body.mmDlg93 #panel h2,body.mmAllDialogue[data-mm-mode] #panel h2{font-size:16px!important;margin:0 46px 4px 0!important}",
"body.mmDlg93 #panelBody .row,body.mmAllDialogue[data-mm-mode] #panelBody .row{font-size:14px!important;line-height:1.42!important;padding:6px 10px!important;margin:4px 0!important}",
"body.mmDlg93 #panelBody>button,body.mmAllDialogue[data-mm-mode] #panelBody>button.wide{min-height:40px!important;margin:4px 2px 0!important;padding:6px 10px!important;font-size:14px!important}",
"body.mmDlg93 .v291DlgBtns button,body.mmAllDialogue[data-mm-mode] .v291DlgBtns button{min-height:40px!important}",
"body.mmDlg93 #panelClose,body.mmAllDialogue[data-mm-mode] #panelClose{width:36px!important;height:36px!important;min-height:36px!important}",
/* 6 chat: taller log so old messages need less dragging */
"body.chatOpen[data-mm-mode] #chatBox{width:min(384px,calc(100vw - 148px))!important;max-width:min(384px,calc(100vw - 148px))!important;padding:7px 8px!important}",
"body.chatOpen[data-mm-mode] #chatLog{height:118px!important;max-height:118px!important;font-size:12.5px!important;line-height:1.38!important;margin:4px 0!important}",
"body.chatOpen[data-mm-mode] .mmChatFilters button{min-height:24px!important;font-size:10.5px!important}",
/* 7 compact panels (rank/emote/audio/invite/photo) centred, not stuck right */
"body.mmPanel93.mmCompact93 #panelWrap,body.mmAllCompact[data-mm-mode='panel'] #panelWrap{display:flex!important;align-items:center!important;justify-content:center!important;padding:8px!important}",
"body.mmPanel93.mmCompact93 #panel{margin:0 auto!important;align-self:center!important}",
/* 4 toast: small right-edge pill, never a big block over the map */
"body[data-mm-mode] #toast,#toast{left:auto!important;right:8px!important;top:172px!important;bottom:auto!important;transform:none!important;width:min(248px,34vw)!important;max-width:min(248px,34vw)!important;max-height:66px!important;overflow:hidden!important;font-size:12px!important;line-height:1.38!important;padding:7px 10px!important;text-align:left!important;pointer-events:none!important;opacity:.94!important}",
/* 8 minimap bigger so labels are readable */
"body[data-mm-mode] #topRight #minimap,#topRight #minimap{width:168px!important;height:126px!important}",
"body[data-mm-mode='combat'] #topRight #minimap{width:150px!important;height:112px!important}",
"#topRight{max-width:172px!important}",
"}"
].join("\n");
var st=document.createElement("style");st.id="v2997Style";st.textContent=css;document.head.appendChild(st);

function safe(fn){try{return fn()}catch(e){return null}}

/* ---------- 1 xiangcheng/neon lag ----------
   Ground was redrawn in full every frame (skyline windows, plaza grid,
   sea, reflections, props) and the items list was built+sorted twice
   per frame (back layer + front layer). Cache both. */
var groundCache={};
function cacheGround(name,mapId){
  if(typeof window[name]!=="function")return;
  var orig=window[name];
  window[name]=function(c,t,nf){
    try{
      if(c!==window.ctx||!window.cam||!window.WORLD)return orig(c,t,nf);
      var rain=(typeof weatherOf==="function"&&weatherOf(mapId)==="rain")?1:0;
      var decor=(typeof prefs!=="undefined"&&prefs&&prefs.decor===false)?0:1;
      var key=mapId+"|"+Math.round((nf||0)*4)+"|"+rain+"|"+decor;
      var rec=groundCache[mapId];
      if(!rec||rec.key!==key){
        var S=0.5,cv2=document.createElement("canvas");
        cv2.width=Math.round(WORLD.w*S);cv2.height=Math.round(WORLD.h*S);
        var g=cv2.getContext("2d");g.scale(S,S);
        orig(g,t,nf);
        rec=groundCache[mapId]={key:key,cv:cv2,S:S};
      }
      var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
      var vw=(window.viewW||innerWidth)/vz,vh=(window.viewH||innerHeight)/vz;
      var x0=Math.max(0,cam.x-8),y0=Math.max(0,cam.y-8);
      var x1=Math.min(WORLD.w,cam.x+vw+8),y1=Math.min(WORLD.h,cam.y+vh+8);
      if(x1<=x0||y1<=y0)return;
      c.drawImage(rec.cv,x0*rec.S,y0*rec.S,(x1-x0)*rec.S,(y1-y0)*rec.S,x0,y0,x1-x0,y1-y0);
    }catch(e){return orig(c,t,nf)}
  };
}
cacheGround("v2901HarbourGround","xiangcheng");
cacheGround("v2901NeonGround","neonstreet");

/* items list: same t for back+front layer in one frame, build once */
["v2901HarbourItems","v2901NeonItems"].forEach(function(name){
  if(typeof window[name]!=="function")return;
  var orig=window[name],lastT=null,lastItems=null;
  window[name]=function(c,t,nf){
    if(t===lastT&&lastItems)return lastItems;
    lastT=t;lastItems=orig(c,t,nf);
    return lastItems;
  };
});

/* minimap redrawn every frame through several wrappers: throttle to ~9fps
   (8 minimap labels: also draw a readable map-name pill + dungeon exit) */
if(typeof drawMinimap==="function"){
  var _mm=drawMinimap,lastMm=0;
  drawMinimap=function(){
    var now=performance.now();
    if(now-lastMm<110)return;
    lastMm=now;
    _mm();
    safe(function(){
      var mm=document.getElementById("minimap");
      if(!mm||!window.P||!window.MAPS)return;
      var c=mm.getContext("2d"),m=MAPS[P.map];if(!m)return;
      var sx=208/WORLD.w,sy=156/WORLD.h;
      c.font="900 20px 'Noto Sans TC',sans-serif";c.textAlign="left";c.textBaseline="middle";
      var label=String(m.name||"").replace(/副本$/,"");
      var w=Math.min(150,c.measureText(label).width+18);
      c.fillStyle="rgba(10,16,44,.85)";rr(c,3,3,w,27,12);c.fill();
      c.strokeStyle="rgba(255,217,77,.7)";c.lineWidth=1.4;rr(c,3,3,w,27,12);c.stroke();
      c.fillStyle="#ffe9a8";c.fillText(label,12,17.5);
      if(m.dungeon&&(m.portals||[]).length){
        var p=m.portals[0];
        var ex=Math.max(34,Math.min(208-34,p[1]*sx)),ey=Math.max(44,Math.min(156-16,p[2]*sy));
        c.font="900 19px 'Noto Sans TC',sans-serif";c.textAlign="center";
        c.fillStyle="rgba(10,60,44,.9)";rr(c,ex-32,ey-14,64,28,13);c.fill();
        c.strokeStyle="#2fd4c4";c.lineWidth=1.6;rr(c,ex-32,ey-14,64,28,13);c.stroke();
        c.fillStyle="#a8ffe8";c.fillText("🚪出口",ex,ey+1);
      }
      /* player ring on very top, bigger */
      c.strokeStyle="#ffd94d";c.lineWidth=3.4;
      c.beginPath();c.arc(P.x*sx,P.y*sy,10,0,7);c.stroke();
      c.fillStyle="#fff";c.beginPath();c.arc(P.x*sx,P.y*sy,5,0,7);c.fill();
      c.strokeStyle="#e83e8c";c.lineWidth=2.2;c.stroke();
    });
  };
}

/* heavy maps: cap DPR at 1.25 (perf layer already caps 1.5 + auto-drop) */
if(typeof resize==="function"){
  var _resize=resize;
  resize=function(){
    _resize();
    try{
      if(window.P&&(P.map==="xiangcheng"||P.map==="neonstreet")&&window.dpr>1.25){
        dpr=1.25;cv.width=Math.round(viewW*dpr);cv.height=Math.round(viewH*dpr);
      }
    }catch(e){}
  };
}

/* ---------- 2 dungeon spawn: clear of exit portal/NPC + brief grace ---------- */
if(typeof enterDungeonLocal==="function"){
  var _ed=enterDungeonLocal;
  enterDungeonLocal=function(id){
    var r=_ed(id);
    safe(function(){
      if(window.P&&MAPS[P.map]&&MAPS[P.map].dungeon){
        P.x=800;P.y=918; /* exit portal 800,1090 / exit NPC 660,980: both clear */
        if(typeof petPos!=="undefined"){petPos.x=P.x-44;petPos.y=P.y+12}
        portalCd=Math.max(portalCd||0,2.5);
        iframeT=Math.max(iframeT||0,1.5); /* 入場保護,唔會即刻俾怪圍 */
      }
    });
    return r;
  };
}

/* ---------- 3 floaters above nameplates, not across them ---------- */
if(typeof dmgNum==="function"){
  var _dmg=dmgNum;
  dmgNum=function(x,y,text,color,big,tier){
    return _dmg(x,y-64,text,color,big,tier);
  };
}
/* player/NPC nameplate: keep clear of right-hand combat buttons */
if(typeof nameplate==="function"){
  var _np=nameplate;
  nameplate=function(ctx,x,y,name,sub,color,hpFrac,guild){
    safe(function(){
      if(ctx===window.ctx&&window.cam){
        var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        var sx=(x-cam.x)*vz,sy=(y-cam.y)*vz;
        if(sx>(window.viewW||innerWidth)-215&&sy>(window.viewH||innerHeight)-205)
          x=cam.x+((window.viewW||innerWidth)-215)/vz;
      }
    });
    return _np(ctx,x,y,name,sub,color,hpFrac,guild);
  };
}

/* ---------- 4 unlock toast: short + small, full text goes to chat ---------- */
if(typeof toast==="function"){
  var _toast=toast;
  toast=function(t){
    var s=String(t||"");
    if(s.indexOf("新功能解鎖")>=0){
      var short=s.replace(/^🔓\s*新功能解鎖：/,"🔓 解鎖：");
      if(short.length>34)short=short.slice(0,33)+"…";
      _toast(short);
      /* 舊層當解鎖係重要通知顯示 6 秒: 見到就 1.6 秒後收起,唔遮畫面 */
      safe(function(){
        var tries=0;
        var iv=setInterval(function(){
          tries++;
          var el=document.getElementById("toast");
          if(el&&el.style.display!=="none"&&el.textContent.indexOf("解鎖")>=0){
            clearInterval(iv);
            setTimeout(function(){
              if(el.textContent.indexOf("解鎖")>=0)el.style.display="none";
            },1600);
          }else if(tries>40)clearInterval(iv);
        },200);
      });
      return;
    }
    return _toast(t);
  };
}

/* citizens/NPCs: chibi path drawing is the biggest per-frame cost in
   xiangcheng (24 calls/frame). Cache idle/walk sprites per appearance. */
if(typeof drawChibi==="function"){
  var _chibi=drawChibi,chibiCache=new Map();
  drawChibi=function(ctx,x,y,s,o){
    try{
      o=o||{};
      var anim=o.anim||(o.moving?"walk":"idle");
      if(ctx!==window.ctx||(anim!=="idle"&&anim!=="walk")||o.mounted||o.mecha||o.emote)
        return _chibi(ctx,x,y,s,o);
      var frame=o.moving?Math.floor((o.t||0)*8)%4:Math.floor((o.t||0)*2)%2;
      var key=[o.race,o.cls,o.hair,o.outfit,o.dir||1,o.moving?1:0,anim,frame,
        Math.round((o.faceY||0)*4),Math.round(s*20),o.job2||"",o.job3?1:0,o.job4?1:0,
        o.fashion?JSON.stringify(o.fashion).slice(0,100):"",o.expr||""].join("|");
      var spr=chibiCache.get(key);
      if(!spr){
        if(chibiCache.size>260)chibiCache.clear();
        spr=document.createElement("canvas");spr.width=124;spr.height=152;
        var g=spr.getContext("2d");
        var o2=Object.assign({},o,{t:o.moving?frame/8:frame/2});
        _chibi(g,62,140,s,o2);
        chibiCache.set(key,spr);
      }
      ctx.drawImage(spr,x-62,y-140);
    }catch(e){return _chibi(ctx,x,y,s,o)}
  };
}
/* portals: gradient ellipse per portal per frame -> one sprite */
if(typeof drawPortal==="function"){
  var _portal=drawPortal,portalSpr=null;
  drawPortal=function(ctx,p,t){
    try{
      if(ctx!==window.ctx)return _portal(ctx,p,t);
      if(!portalSpr){
        portalSpr=document.createElement("canvas");portalSpr.width=96;portalSpr.height=136;
        _portal(portalSpr.getContext("2d"),[null,48,122],0);
      }
      var pulse=1+Math.sin(t*3.4)*0.08;
      ctx.save();ctx.translate(p[1],p[2]);ctx.scale(pulse,pulse);
      ctx.drawImage(portalSpr,-48,-122);
      ctx.restore();
    }catch(e){return _portal(ctx,p,t)}
  };
}

/* xiangcheng/neon: decor ground covers the view, generic tile ground
   underneath is a wasted full-screen fill */
if(typeof drawGround==="function"){
  var _dg=drawGround;
  drawGround=function(ctx,mapId,t){
    if(mapId==="xiangcheng"||mapId==="neonstreet")return;
    return _dg(ctx,mapId,t);
  };
}
/* tighter decor culling than perf layer (margin 120 -> 36) */
if(typeof v2901DrawLayer==="function"){
  v2901DrawLayer=function(c,mapId,t,front){
    var nf=v2901Night();
    if(!front){
      if(mapId==="xiangcheng")v2901HarbourGround(c,t,nf);
      else v2901NeonGround(c,t,nf);
    }
    var items=mapId==="xiangcheng"?v2901HarbourItems(c,t,nf):v2901NeonItems(c,t,nf);
    items.sort(function(a,b){return ((a.fade?a.fade.top+40:a.y)-(b.fade?b.fade.top+40:b.y))});
    var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
    var vw=(window.viewW||innerWidth)/vz,vh=(window.viewH||innerHeight)/vz;
    var x0=cam.x-36,x1=cam.x+vw+36,y0=cam.y-36,y1=cam.y+vh+36;
    items.forEach(function(it){
      var isFront=it.fade?(P.y<it.fade.top):(it.y>P.y+10);
      if(isFront!==front)return;
      if(it.fade){
        if(it.fade.x1<x0||it.fade.x0>x1||it.fade.base<y0||it.fade.top>y1)return;
      }else if(it.y<y0||it.y>y1)return;
      if(it.fade&&front&&P.x>it.fade.x0&&P.x<it.fade.x1&&P.y<it.fade.base&&P.y>it.fade.top-30){
        c.save();c.globalAlpha=0.74;it.f(c);c.restore();
      }else it.f(c);
    });
  };
}
/* props without fade bounds had no x-culling: skip offscreen ones */
["v2901LampPost","v2901Bench","v2901Palm","v2901Planter","v2901BusShelter","v2901StopSign","v2901TramStop"].forEach(function(name){
  if(typeof window[name]!=="function")return;
  var orig=window[name];
  window[name]=function(c,x,y){
    try{
      if(c===window.ctx&&window.cam){
        var vz=(typeof v251ViewZoom==="function")?v251ViewZoom():1;
        var vw=(window.viewW||innerWidth)/vz;
        if(x<cam.x-110||x>cam.x+vw+110)return;
      }
    }catch(e){}
    return orig.apply(this,arguments);
  };
});
window.__mm2997={version:"v29.9.7 RC",items:8};
})();
