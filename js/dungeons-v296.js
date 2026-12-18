/* ================= v29.6 副本遷移（測試版） =================
   日常地圖冇怪、打怪全入副本。13 探險副本承接原野外圖怪種，
   C 三合一入口：原地正門 / 通關後快速入 / 皇城副本大廳（香城分部）。
   舊存檔：殺怪任務進度照計（副本擊殺計入），唔使放棄重接。
   對外名「全新升級 · 香城進場」，v29.6 只係測試版號。 */
(function(){
"use strict";
function safe(fn){try{return fn()}catch(e){return null}}

/* ---- 13 探險副本定義：[日常圖, 副本名, 建議Lv, icon, boss怪種] ---- */
var EXPLORE=[
 ["gelin","格靈森林副本",1,"🌲","pig"],
 ["starlake","星之湖副本",4,"⭐","starbird"],
 ["silan","絲蘭花田副本",5,"🌻","pig"],
 ["meteor","流星之河副本",8,"☄️","turtle"],
 ["ice","冰花山谷副本",12,"❄️","iceknight"],
 ["neonstreet","霓虹後巷副本",15,"🌃","signmon"],
 ["sky","天空島副本",18,"☁️","iceknight"],
 ["sea","海底都市副本",22,"🌊","seaboss"],
 ["volcano","火山地帶副本",26,"🌋","volcboss"],
 ["moon","月亮基地副本",30,"🌕","moonboss"],
 ["isles","星塵浮島副本",35,"🏝️","islegolem"],
 ["seaofclouds","雲海迴廊副本",42,"🌫️","cloudguard"],
 ["temple","星塵神殿副本",48,"🌌","templeguard"]
];
var DGX={}; /* 日常圖 -> 探險副本 id */
EXPLORE.forEach(function(e){DGX[e[0]]="dgx_"+e[0]});

function wavesFrom(spawns,boss){
  var types=spawns.map(function(s){return s[0]});
  if(!types.length)types=[boss];
  var w1=[types[0],types[0],types[types.length>1?1:0]];
  var w2=[types[types.length-1],types[0],types[types.length>1?1:0]];
  return [w1,w2];
}

EXPLORE.forEach(function(e){
  var from=e[0],id=DGX[from],src=MAPS[from];
  if(!src||MAPS[id])return;
  var origSpawns=(src.spawns||[]).slice();
  /* 霓虹街 spawns 已清空（生活街），後巷副本用返原怪種 */
  if(from==="neonstreet"&&!origSpawns.length)
    origSpawns=[["neonmoth",4],["dimsum",4],["signmon",3],["seagull",3]];
  MAPS[id]={name:e[1],ground:src.ground,ground2:src.ground2,accent:src.accent,
    safe:false,decor:src.decor,dungeon:true,recLv:e[2],
    desc:"探險副本（建議 Lv."+e[2]+"+，1–4 人，唔設體力/次數）：清兩波怪打 Boss 通關，"
      +"日常"+src.name+"冇怪，打怪、捕捉、任務擊殺全部喺副本入面計。",
    portals:[[from,800,1090,"離開副本（"+src.name+"）",1200,900]],
    npcs:[{id:"dgexit_"+id,name:"探險隊員（離開副本）",x:660,y:980,role:"dgexit",
      hair:"#ffb03c",outfit:"#ff8a1e"}],
    spawns:origSpawns};
  if(typeof SCENERY!=="undefined"&&SCENERY[from])SCENERY[id]=SCENERY[from];
  if(typeof MUSIC_TRACKS!=="undefined"&&MUSIC_TRACKS[from])MUSIC_TRACKS[id]=MUSIC_TRACKS[from];
  DUNGEONS[id]={id:id,name:e[1],from:from,recLv:e[2],ic:e[3],kind:"explore",
    waves:wavesFrom(origSpawns,e[4]),boss:e[4],mech:null,
    desc:"兩波怪＋Boss，單人同級打得過，組隊血量縮放。通關一次解鎖快速入。"};
  /* 日常圖：清怪、安全區、加入口（正門 NPC + 傳送門） */
  src.spawns=[];
  src.safe=true;
  if(src.desc&&src.desc.indexOf("冇怪")<0)
    src.desc=src.desc+"（日常地圖冇怪：生活、社交、打卡；打怪去「"+e[1]+"」入口。）";
  if(!src.portals.some(function(p){return p[0]===id}))
    src.portals.push([id,1200,980,"🏰 "+e[1]+"入口",800,1000]);
  if(!src.npcs.some(function(n){return n.id==="dgguide_"+id}))
    src.npcs.push({id:"dgguide_"+id,name:e[1]+"守門員",x:1120,y:900,role:"dungeon",dg:id,
      hair:"#ffd94d",outfit:"#2e8b57"});
});

/* ---- Boss 副本補：舊樓天台（Lv24+，霓虹街入口） ---- */
if(!MAPS.dg_rooftop){
  MAPS.dg_rooftop={name:"舊樓天台",ground:"#4a4468",ground2:"#403a5c",accent:"#ff5da2",
    safe:false,decor:"neon",dungeon:true,recLv:24,
    desc:"霓虹街舊樓天台，招牌怪盤踞。建議 Lv.24+ 組隊。",
    portals:[["neonstreet",800,1090,"離開副本（霓虹街）",1200,900]],
    npcs:[{id:"dgexit_rooftop",name:"探險隊員（離開副本）",x:660,y:980,role:"dgexit",
      hair:"#ff5da2",outfit:"#3a3f8f"}],
    spawns:[["neonmoth",3],["dimsum",3],["signmon",2]]};
  if(typeof SCENERY!=="undefined"&&SCENERY.neonstreet)SCENERY.dg_rooftop=SCENERY.neonstreet;
  DUNGEONS.dg_rooftop={id:"dg_rooftop",name:"舊樓天台",from:"neonstreet",recLv:24,ic:"🏙️",
    kind:"boss",waves:[["neonmoth","dimsum","neonmoth"],["signmon","dimsum","seagull"]],
    boss:"signmon",mech:null,desc:"天台招牌怪 Boss，霓虹街後巷入口，通關解鎖快速入。"};
  if(MAPS.neonstreet&&!MAPS.neonstreet.portals.some(function(p){return p[0]==="dg_rooftop"}))
    MAPS.neonstreet.portals.push(["dg_rooftop",1350,980,"🏙️ 舊樓天台入口",800,1000]);
}
["dg_mech","dg_ice","dg_sky","dg_temple"].forEach(function(id){
  if(DUNGEONS[id])DUNGEONS[id].kind="boss";
});

/* ---- 討伐副本場：世界Boss/怪物攻城/巨型Boss/事件怪全部搬入 ---- */
if(!MAPS.dg_wb){
  MAPS.dg_wb={name:"討伐副本場",ground:"#5a4a6e",ground2:"#4c3e5e",accent:"#ff5d6c",
    safe:false,decor:"ruins",dungeon:true,recLv:20,
    desc:"世界Boss、怪物攻城、巨型Boss 討伐專用場，日常地圖唔再刷怪打人。",
    portals:[["niniya",800,1090,"離開討伐場（尼尼亞皇城）",800,760]],
    npcs:[{id:"dgexit_wb",name:"討伐隊員（離開）",x:660,y:980,role:"dgexit",
      hair:"#ff5d6c",outfit:"#3a3f8f"}],
    spawns:[]};
  if(typeof SCENERY!=="undefined"&&SCENERY.dg_sky)SCENERY.dg_wb=SCENERY.dg_sky;
}
safe(function(){ /* 世界Boss 輪換改去討伐場 */
  if(typeof WB_ROTATION!=="undefined")WB_ROTATION.forEach(function(w){w.map="dg_wb"});
});

/* ---- 皇城副本大廳 + 香城分部（組隊集合） ---- */
safe(function(){
  if(MAPS.niniya&&!MAPS.niniya.portals.some(function(p){return p[0]==="dg_wb"}))
    MAPS.niniya.portals.push(["dg_wb",1200,250,"⚔️ 討伐副本場入口",800,1000]);
  if(MAPS.niniya&&!MAPS.niniya.npcs.some(function(n){return n.id==="dghall"}))
    MAPS.niniya.npcs.push({id:"dghall",name:"副本大廳接待員",x:980,y:430,role:"dungeon",
      hair:"#ffd94d",outfit:"#e83e8c"});
  if(MAPS.xiangcheng&&!MAPS.xiangcheng.npcs.some(function(n){return n.id==="dghall_xc"}))
    MAPS.xiangcheng.npcs.push({id:"dghall_xc",name:"副本大廳香城分部",x:1180,y:760,role:"dungeon",
      hair:"#ff5da2",outfit:"#0e9cb8"});
});

/* ---- 舊任務文字遷移（進度唔郁，只改講法） ---- */
safe(function(){
  if(typeof QUESTS!=="undefined")QUESTS.forEach(function(q){
    if(q.type!=="kill")return;
    var note="（日常地圖冇怪：去對應副本入口入副本打，擊殺照計任務進度。）";
    if(q.ask&&q.ask.indexOf("日常地圖冇怪")<0)q.ask+=note;
    if(q.doing&&q.doing.indexOf("日常地圖冇怪")<0)q.doing+=note;
  });
  if(typeof V11_STORY!=="undefined")V11_STORY.forEach(function(ch){
    (ch.steps||[]).forEach(function(st){
      if(st.map&&DGX[st.map])st.map=DGX[st.map];
      if((st.kind==="kill"||st.kind==="boss")&&st.label&&st.label.indexOf("副本")<0)
        st.label+="（入副本打）";
    });
  });
});

/* ---- 安全網：任何系統想喺日常圖刷怪，一律改去副本/討伐場 ---- */
safe(function(){
  if(typeof spawnDyn!=="function")return;
  var _spawn=spawnDyn;
  spawnDyn=function(type,map,x,y,opts){
    var m=MAPS[map];
    if(m&&!m.dungeon&&map!=="wk"&&map!=="home"&&map!=="park"&&map!=="casino"
       &&!/^xc_/.test(map)){
      var dyn=opts&&opts.dyn;
      if(dyn==="night")map=(map==="starlake"?"dgx_starlake":"dgx_gelin");
      else if(DGX[map]&&(dyn==="story"||dyn==="v21quest"||dyn==="v21daily"))map=DGX[map];
      else map="dg_wb";
    }
    return _spawn(type,map,x,y,opts);
  };
});
safe(function(){ /* v14 攻城/巨型Boss 事件改去討伐場 */
  if(typeof v14SpawnInvasionWave==="function"){
    var _inv=v14SpawnInvasionWave;
    v14SpawnInvasionWave=function(ev,wave){if(ev)ev.map="dg_wb";return _inv(ev,wave)};
  }
  if(typeof v14SpawnGiant==="function"){
    var _giant=v14SpawnGiant;
    v14SpawnGiant=function(ev){if(ev)ev.map="dg_wb";return _giant(ev)};
  }
});

/* ---- C 三合一入口規則：原地正門 / 通關快速入 ---- */
function dgCleared(id){
  var c=(typeof P!=="undefined"&&P&&P.dgClears&&P.dgClears[id])||null;
  return !!(c&&(c.n+c.h)>0);
}
function dgCanStart(id){
  var dg=DUNGEONS[id];if(!dg||!P)return false;
  return P.map===dg.from||P.map===id||dgCleared(id);
}
safe(function(){
  if(typeof requestDungeon!=="function")return;
  var _req=requestDungeon;
  requestDungeon=function(dgId,diff){
    if(!dgCanStart(dgId)){
      var dg=DUNGEONS[dgId];
      toast("🔒 未通關過要去原地入口：「"+MAPS[dg.from].name+"」嘅"+dg.name
        +"守門員（通關一次就解鎖快速入）");
      return;
    }
    return _req(dgId,diff);
  };
});

/* ---- 副本面板：分類 探險13 / Boss5 / 討伐，915×425 緊湊卡 ---- */
var dgTab="explore",dgPage=0;
function dgCard(id){
  var dg=DUNGEONS[id],clears=(P.dgClears&&P.dgClears[id])||{n:0,h:0};
  var active=(typeof dungeon!=="undefined"&&dungeon&&dungeon.id===id);
  var can=dgCanStart(id),atGate=P.map===dg.from;
  var status=active?"⚔️ 進行中":atGate?"🚪 你喺入口":dgCleared(id)?"⚡ 快速入已解鎖"
    :"🔒 去"+MAPS[dg.from].name+"入口（通關解鎖快速入）";
  var btns=active
    ?'<button class="pinkBtn" data-dg-leave="1" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px">🚪 離開副本</button>'
    :(can
      ?'<button class="blueBtn" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-start="'+id+':normal">▶ 普通</button>'
       +'<button class="pinkBtn" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-start="'+id+':hard">🔥 困難</button>'
      :'<button class="ghostBtn" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-nav="'+id+'">🧭 導航去入口</button>');
  return '<div style="border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:5px 8px">'
    +'<div style="font-size:13px;white-space:nowrap;overflow:hidden"><b>'+dg.ic+' '+dg.name+'</b> <span class="dim">Lv.'+dg.recLv
    +'+ · '+MAPS[dg.from].name+' · 通關'+(clears.n+clears.h)+'</span></div>'
    +'<div class="dim" style="font-size:11.5px;margin:1px 0 4px;white-space:nowrap;overflow:hidden">'+status+'</div>'
    +'<div class="flexRow" style="gap:6px">'+btns+'</div></div>';
}
function panelDungeonV296(focusDg){
  if(focusDg&&DUNGEONS[focusDg])dgTab=DUNGEONS[focusDg].kind||"explore";
  var tabs=[["explore","🗺️ 探險副本（13）"],["boss","👹 Boss副本（5）"],["raid","⚔️ 討伐"]];
  var html='<h2>🏰 副本大廳</h2>'
    +'<div class="note">日常冇怪，打怪入副本。原地入口／通關解鎖快速入／大廳組隊。1–4 人，唔設體力。</div>'
    +'<div class="flexRow" style="gap:6px;margin:6px 0">'
    +tabs.map(function(t){
      return '<button class="'+(dgTab===t[0]?"pinkBtn":"ghostBtn")+'" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-tab="'
        +t[0]+'">'+t[1]+'</button>'}).join("")+'</div>';
  if(dgTab==="raid"){
    html+='<div class="lbl">👹 世界Boss（討伐副本場）</div>'
      +(typeof wbInfoHtml==="function"?wbInfoHtml():"")
      +'<button class="pinkBtn wide" id="v296RaidBtn">⚔️ 入討伐副本場</button>'
      +'<div class="lbl" style="margin-top:12px">🎉 世界事件</div>'
      +(typeof eventInfoHtml==="function"?eventInfoHtml():"");
  }else{
    var ids=Object.keys(DUNGEONS).filter(function(id){
      return (DUNGEONS[id].kind||"boss")===dgTab});
    ids.sort(function(a,b){return DUNGEONS[a].recLv-DUNGEONS[b].recLv});
    var per=4,pages=Math.max(1,Math.ceil(ids.length/per));
    if(dgPage>=pages)dgPage=pages-1;if(dgPage<0)dgPage=0;
    html+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">'
      +ids.slice(dgPage*per,dgPage*per+per).map(dgCard).join("")+'</div>';
    if(pages>1)html+='<div class="flexRow" style="gap:6px;margin-top:8px;align-items:center">'
      +'<button class="ghostBtn" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-page="-1"'+(dgPage===0?" disabled":"")+'>◀ 上一頁</button>'
      +'<span class="dim" style="font-size:12.5px">第 '+(dgPage+1)+' / '+pages+' 頁</span>'
      +'<button class="ghostBtn" style="flex:1;min-height:34px;padding:4px 8px;font-size:13px" data-dg-page="1"'+(dgPage>=pages-1?" disabled":"")+'>下一頁 ▶</button></div>';
  }
  openPanel("dungeon",html);
  document.querySelectorAll("[data-dg-tab]").forEach(function(b){
    b.addEventListener("click",function(){dgTab=b.dataset.dgTab;dgPage=0;panelDungeonV296()});
  });
  document.querySelectorAll("[data-dg-page]").forEach(function(b){
    b.addEventListener("click",function(){dgPage+=parseInt(b.dataset.dgPage,10)||0;panelDungeonV296()});
  });
  document.querySelectorAll("[data-dg-start]").forEach(function(b){
    b.addEventListener("click",function(){
      var parts=b.dataset.dgStart.split(":");requestDungeon(parts[0],parts[1]);
    });
  });
  document.querySelectorAll("[data-dg-nav]").forEach(function(b){
    b.addEventListener("click",function(){
      var dg=DUNGEONS[b.dataset.dgNav];closePanel();
      startNav({label:dg.name+"入口",map:dg.from,x:1120,y:900,kind:"map"});
    });
  });
  document.querySelectorAll("[data-dg-leave]").forEach(function(b){
    b.addEventListener("click",function(){closePanel();v9LeaveDungeon()});
  });
  var raid=$("v296RaidBtn");
  if(raid)raid.addEventListener("click",function(){
    closePanel();
    P.map="dg_wb";P.x=800;P.y=980;portalCd=1.6;targetId=null;autoMove=false;
    if(typeof petPos!=="undefined"){petPos.x=P.x-40;petPos.y=P.y+10}
    toast("⚔️ 入咗討伐副本場");
    updateHud();saveGame();if(typeof onMapChanged==="function")onMapChanged();
  });
  var wbBtn=$("wbNavBtn");
  if(wbBtn)wbBtn.addEventListener("click",function(){
    closePanel();
    if(world.wb.state==="active")startNav({label:"世界Boss討伐場",map:"dg_wb",x:800,y:600,kind:"map"});
  });
}
safe(function(){ panelDungeon=panelDungeonV296; });

/* ---- 圖鑑出沒地改寫副本名 ---- */
safe(function(){
  if(typeof v17MonWhere!=="function")return;
  var _where=v17MonWhere;
  v17MonWhere=function(type){
    var names=[];
    Object.keys(DUNGEONS).forEach(function(id){
      var dg=DUNGEONS[id];
      var inWaves=dg.waves.some(function(w){return w.indexOf(type)>=0});
      if(inWaves||dg.boss===type)names.push(dg.name);
    });
    if(names.length)return names.join("、")+"（副本）";
    if(type==="shadowcat")return "格靈森林副本（夜晚限定）";
    if(type==="moonfish")return "星之湖副本（夜晚限定）";
    if(type==="wbboss")return "討伐副本場（世界Boss）";
    return _where(type);
  };
});

/* ---- 舊存檔遷移提示（一次）+ QA hook ---- */
safe(function(){
  if(typeof enterGame!=="function")return;
  var _enter=enterGame;
  enterGame=function(){
    _enter();
    safe(function(){
      if(P&&!P.v296){
        P.v296={migrated:Date.now()};
        sysMsg("🏰 全新升級：日常地圖冇怪喇！打怪、捕捉、任務擊殺全部入副本"
          +"（每張日常圖有副本入口，皇城有副本大廳）。進行中殺怪任務進度照計，唔使放棄重接。");
        toast("🏰 日常冇怪，打怪入副本（任務進度保留）");
        saveGame();
      }
    });
  };
});
setInterval(function(){
  safe(function(){
    var daily=Object.keys(MAPS).filter(function(m){
      return !MAPS[m].dungeon&&m!=="wk"});
    window.__MM_QA__={
      version:"v29.8測試版",
      mapId:(typeof P!=="undefined"&&P)?P.map:null,
      dailyMaps:daily,
      dailyWithMonsters:daily.filter(function(m){
        return (typeof monsters!=="undefined"?monsters:[])
          .some(function(x){return x.map===m&&!x.dead})}),
      exploreDungeons:Object.keys(DUNGEONS).filter(function(id){
        return DUNGEONS[id].kind==="explore"}),
      bossDungeons:Object.keys(DUNGEONS).filter(function(id){
        return DUNGEONS[id].kind==="boss"}),
      canStart:(typeof P!=="undefined"&&P)?Object.keys(DUNGEONS)
        .filter(function(id){return dgCanStart(id)}):[]
    };
  });
},800);
})();
