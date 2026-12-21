/* 夢夢Online 全手繪版（介面參考夢夢傳說Online）
   畫家水彩資產：PAINTER_ART(背景/立繪) + PAINTER_ART2(48張:地面/建築/角色/怪物/UI/特效)
   + PAINTER_EXTRA(香城冰室/電車/渡輪/機甲/原作怪物)。存檔key/雲存檔/持久世界不變。 */
(function(){
"use strict";
var A=window.PAINTER_ART||{},B=window.PAINTER_ART2||{},E=window.PAINTER_EXTRA||{};
var IMG={},loaded=0,total=0;
function reg(k,src){if(!src)return;total++;var i=new Image();i.onload=function(){loaded++};i.src=src;IMG[k]=i}
Object.keys(A).forEach(function(k){reg("a_"+k,A[k])});
["props","chars","mons","tex"].forEach(function(g){var o=B[g]||{};Object.keys(o).forEach(function(k){reg(g+"_"+k,o[k])})});
Object.keys(E).forEach(function(k){reg("e_"+k,E[k])});
window.__handpainted={get loaded(){return loaded},get total(){return total},img:IMG};
function ok(k){var i=IMG[k];return i&&i.complete&&i.naturalWidth>0}
function draw(k,ctx,x,y,w,h,flip){if(!ok(k))return false;ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
 ctx.drawImage(IMG[k],-w/2,-h,w,h);ctx.restore();return true}
/* CSS vars for parchment/city/mvp */
var r=document.documentElement.style;
if(A.city)r.setProperty("--hp-city","url("+A.city+")");
if(A.mvp)r.setProperty("--hp-mvp","url("+A.mvp+")");
if(B.tex&&B.tex.wood)r.setProperty("--hp-wood","url("+B.tex.wood+")");
if(B.tex&&B.tex.scroll)r.setProperty("--hp-scroll","url("+B.tex.scroll+")");
document.title="夢夢Online · 全手繪版";
/* ---- 地面：手繪紋理平鋪（鏡像接縫） ---- */
var TEX={plaza:"tex_stone",castle:"tex_stone",magic:"tex_stone",mechcity:"tex_stone",factory:"tex_dirt",
 forest:"tex_forest",lake:"tex_grass",river:"tex_grass",snow:"tex_stone",sky:"tex_grass",cave:"tex_ruins",
 ruins:"tex_ruins",sea:"tex_grass",volcano:"tex_ruins",moon:"tex_ruins",isles:"tex_grass",clouds:"tex_grass",temple:"tex_stone"};
if(typeof drawGround==="function"){var _dg=drawGround;
 drawGround=function(ctx,mapId,t){
  var m=(typeof MAPS!=="undefined")?MAPS[mapId]:null;
  var key=mapId==="xiangcheng"||mapId==="neonstreet"?"tex_stone":TEX[m&&m.decor]||"tex_grass";
  if(!ok(key)){_dg(ctx,mapId,t);return}
  var tile=320,x0=Math.floor(((typeof cam!=="undefined"?cam.x:0)-tile)/tile)*tile,
      y0=Math.floor(((typeof cam!=="undefined"?cam.y:0)-tile)/tile)*tile;
  var W=(typeof WORLD!=="undefined"?WORLD.w:2400),H=(typeof WORLD!=="undefined"?WORLD.h:1800);
  for(var gx=x0;gx<Math.min(W,x0+1800);gx+=tile)for(var gy=y0;gy<Math.min(H,y0+1200);gy+=tile){
   ctx.save();ctx.translate(gx+tile/2,gy+tile/2);
   ctx.scale(((gx/tile)%2+2)%2?-1:1,((gy/tile)%2+2)%2?-1:1);
   ctx.drawImage(IMG[key],-tile/2,-tile/2,tile,tile);ctx.restore();}
  ctx.save();ctx.globalAlpha=.38;ctx.fillStyle=(m&&m.ground)||"#c9b18c";ctx.fillRect(x0,y0,1800,1200);ctx.restore();
  if(mapId==="xiangcheng"){draw("e_hkcafe",ctx,620,560,300,300);draw("e_tram",ctx,1500,620,320,260);draw("e_ferry",ctx,1050,300,340,260)}
  if(mapId==="neonstreet"){draw("e_hkcafe",ctx,800,620,320,320);draw("e_tram",ctx,1400,600,320,260)}
 };}
/* ---- 建築/道具/植物 ---- */
var PROP={treeRound:"props_tree",treeSakura:"props_tree",treePine:"props_pine",treeSnow:"props_pine",
 bush:"props_tree",house:"props_inn",stall:"props_stall",fountain:"props_fountain",castle:"props_castle",
 lamp:"props_altar",banner:"props_guild",crystal:"props_portal",gear:"props_training",crate:"mons_chest",
 bench:"props_stall",planter:"props_tree",flowers:"props_tree",mushroom:"props_tree",rock:"props_altar"};
if(typeof drawDecorItem==="function"){var _di=drawDecorItem;
 drawDecorItem=function(ctx,m,it,t){var k=PROP[it.kind];
  if(k&&ok(k)){var s=(it.s||1);var big=it.kind==="house"?190:it.kind==="stall"?130:96;
   ctx.fillStyle="rgba(0,0,0,.18)";ctx.beginPath();ctx.ellipse(it.x,it.y+3,big*s*.36,10*s,0,0,7);ctx.fill();
   draw(k,ctx,it.x,it.y+4,big*s,big*s);return}
  _di(ctx,m,it,t)};}
if(typeof drawPortal==="function"){var _dp=drawPortal;
 drawPortal=function(ctx,p,t){if(ok("props_portal")){draw("props_portal",ctx,p[1],p[2]+10,110,130);
  ctx.font="900 13px sans-serif";ctx.textAlign="center";ctx.fillStyle="#fff";
  ctx.strokeStyle="rgba(40,20,0,.8)";ctx.lineWidth=3;ctx.strokeText(p[3]||"",p[1],p[2]+28);ctx.fillText(p[3]||"",p[1],p[2]+28);return}
  _dp(ctx,p,t)};}
/* ---- 角色 sprite（職業對應手繪） ---- */
var CLS={lingdou:"chars_swordsman",modong:"chars_mage",mochong:"chars_archer",chongzhan:"chars_swordsman",
 shengling:"chars_acolyte",shoujian:"chars_swordsman",daoju:"chars_merchant",jingling:"chars_archer",shihun:"chars_thief"};
if(typeof drawChibi==="function"){var _dc=drawChibi;
 drawChibi=function(ctx,x,y,s,o){o=o||{};
  if(o.mecha&&ok("e_mecha")){draw("e_mecha",ctx,x,y+4,150*s,140*s,(o.dir||1)<0);return}
  var k=CLS[o.cls]||"chars_novice";
  if(!ok(k)){_dc(ctx,x,y,s,o);return}
  var bob=o.moving?Math.abs(Math.sin((o.t||0)*10))*5:Math.sin((o.t||0)*2.2)*2;
  var lean=o.anim==="atk"?0.18:o.anim==="hurt"?-0.15:0;
  ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(x,y+2,24*s,7*s,0,0,7);ctx.fill();
  if(o.mounted&&ok("e_mecha"))draw("e_mecha",ctx,x,y+6,120*s,105*s,(o.dir||1)<0);
  ctx.save();ctx.translate(x,y-bob-(o.mounted?52*s:0));ctx.rotate(lean*(o.dir||1));ctx.translate(-x,-(y-bob-(o.mounted?52*s:0)));
  draw(k,ctx,x,y-bob-(o.mounted?52*s:0)+4,86*s,96*s,(o.dir||1)<0);ctx.restore();
  if(o.anim==="atk")draw("mons_fxSlash",ctx,x+(o.dir||1)*44*s,y-52*s,74*s,74*s,(o.dir||1)<0);
  if(o.anim==="cast"||o.anim==="ult")draw("mons_fxMagic",ctx,x,y-6,110*s,110*s);
 };}
/* ---- 怪物 sprite（世界/副本） ---- */
var MON={flower:"mons_fairy",grasscat:"e_grasscat",goldfish:"e_goldfish",pig:"e_pig",sunflower:"e_sunflower",
 turtle:"e_turtle",starbird:"e_starbird",iceknight:"e_iceknight",gearbot:"e_mecha",gearelite:"e_mecha",
 gearboss:"e_dragon",icewisp:"mons_fairy",iceelite:"e_iceknight",iceboss:"e_iceknight",skygolem:"mons_golem",
 skyelite:"e_starbird",skyboss:"mons_mvp",crystal:"props_portal",shadowcat:"e_grasscat",moonfish:"e_goldfish",
 wbboss:"e_dragon",jelly:"mons_poring",seahorse:"e_goldfish",crab:"mons_fabre",seaboss:"mons_mvp",
 ember:"mons_fairy",phoenixbird:"e_starbird",lavagolem:"mons_golem",volcboss:"e_dragon",moonbot:"e_mecha",
 moonrabbit:"mons_lunatic",stargolem:"mons_golem",moonboss:"mons_mvp",cloudbeast:"mons_poring",
 islesprite:"mons_fairy",islegolem:"mons_golem",cloudwisp:"mons_poring",cloudray:"e_starbird",
 cloudguard:"e_iceknight",templefox:"mons_wolf",templeguard:"e_iceknight",templeboss:"mons_mvp",
 islesboss:"e_dragon",stardustboss:"mons_mvp"};
function monKey(m){return MON[m&&m.type]||"mons_poring"}
if(typeof drawMonster==="function"){var _dm=drawMonster;
 drawMonster=function(ctx,m,t){var k=monKey(m);if(!ok(k)){_dm(ctx,m,t);return}
  var type=(typeof MON_TYPES!=="undefined")?MON_TYPES[m.type]:null;
  var sc=m.elite?1.35:(type&&type.beh==="boss"?1.55:1);
  var bob=Math.abs(Math.sin(t*5+(m.id||0)))*4;
  ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(m.x,m.y+2,26*sc,8*sc,0,0,7);ctx.fill();
  if(m.flash>0){ctx.save();ctx.globalAlpha=.75;draw(k,ctx,m.x,m.y-bob,104*sc,104*sc,(m.dir||1)<0);ctx.restore();
   draw("mons_fxCrit",ctx,m.x,m.y-70*sc,60,60);}
  else draw(k,ctx,m.x,m.y-bob+4,100*sc,100*sc,(m.dir||1)<0);
  /* 血條（程序，唔遮面） */
  if(m.hp!=null&&m.maxhp){var w=54*sc;ctx.fillStyle="rgba(0,0,0,.55)";ctx.fillRect(m.x-w/2,m.y-108*sc,w,6);
   ctx.fillStyle="#ff5d6c";ctx.fillRect(m.x-w/2,m.y-108*sc,w*Math.max(0,m.hp/m.maxhp),6)}
 };}
if(typeof drawPetShape==="function"){var _dps=drawPetShape;
 drawPetShape=function(ctx,pet,x,y,t,dir){var k=MON[pet&&(pet.kind||pet.type)]||"mons_poring";
  if(ok(k)){draw(k,ctx,x,y+4,56,56,(dir||1)<0);return}_dps(ctx,pet,x,y,t,dir)};}
if(typeof drawMonsterShapeOnlyAt==="function"){var _dms=drawMonsterShapeOnlyAt;
 drawMonsterShapeOnlyAt=function(c,m,t,sc){var k=monKey(m);
  if(ok(k)){draw(k,c,0,0,90*(sc||1),90*(sc||1));return}_dms(c,m,t,sc)};}
/* ---- 戰棋棋格手繪紋理 ---- */
if(typeof v26DrawDiamond==="function"){var _vd=v26DrawDiamond;
 v26DrawDiamond=function(ctx,g,x,y,fill,stroke,lift,lineWidth){
  var c=(typeof v26CellCenter==="function")?v26CellCenter(g,x,y):{x:0,y:0};
  if(ok("tex_grass")&&typeof v261DiamondPath==="function"){
   ctx.save();v261DiamondPath(ctx,g,x,y,lift||0);ctx.clip();
   ctx.globalAlpha=.92;ctx.drawImage(IMG.tex_grass,c.x-g.tileW/2,c.y-(lift||0)-g.tileH/2,g.tileW,g.tileH);ctx.restore();}
  return _vd(ctx,g,x,y,fill?fill.replace(/[\d.]+\)$/,"0.35)"):fill,stroke,lift,lineWidth)};}
/* ---- 創角預覽 + 頭像 ---- */
function paintPreview(){var cv=document.getElementById("preview");if(!cv)return;
 var k=CLS[(typeof sel!=="undefined"&&sel.cls)]||"chars_novice";if(!ok(k))return;
 var c=cv.getContext("2d");c.clearRect(0,0,cv.width,cv.height);
 if(ok("a_city"))c.drawImage(IMG.a_city,0,0,cv.width,cv.height);
 c.drawImage(IMG[k],cv.width/2-85,cv.height-190,170,185);}
setInterval(function(){var t=document.getElementById("title");
 if(t&&t.offsetParent!==null)paintPreview();
 var av=document.getElementById("avatarCv");
 if(av&&typeof P!=="undefined"&&P){var k=CLS[P.cls]||"chars_novice";
  if(ok(k)){var c=av.getContext("2d");c.clearRect(0,0,av.width,av.height);c.drawImage(IMG[k],6,2,80,88)}}},600);
/* ---- 面板可收起把手（逐組） ---- */
function addHandle(id,label,left,top){var el=document.getElementById(id);if(!el||document.getElementById("hpH_"+id))return;
 var b=document.createElement("button");b.id="hpH_"+id;b.className="hpHandle";b.textContent=label;
 b.style.left=left;b.style.top=top;b.setAttribute("aria-label","收起/展開"+label);
 b.onclick=function(){el.style.display=el.style.display==="none"?"":"none"};document.body.appendChild(b)}
setInterval(function(){var g=document.getElementById("game");var on=g&&g.offsetParent!==null;document.querySelectorAll(".hpHandle").forEach(function(b){b.style.display=on?"":"none"})},500);
addHandle("topLeft","👤","8px","112px");addHandle("questTracker","📜","48px","112px");
addHandle("topRight","🗺️","calc(100vw - 46px)","196px");addHandle("chatBox","💬","8px","calc(100dvh - 46px)");
/* 聊天入口只圖標 */
var ct=document.getElementById("chatTicker");if(ct&&ct.textContent.trim()==="聊天")ct.textContent="";
})();
