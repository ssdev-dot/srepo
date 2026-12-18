/* 夢夢Online 背景音樂核心 (v29.5.9 由 game 主 script 拆出; 必須喺 game.js 之前載入,
   之後版本層會 Object.assign(MUSIC_TRACKS) 加曲. P/clamp/saveGame/toast 喺呼叫時先解析.
   三首已批新曲未入, 留正式版「全新升級 香城進場」. */
"use strict";
/* ---------- 背景音樂：WebAudio 程序生成，每張地圖一首，交叉淡入淡出 ---------- */
var MUSIC_TRACKS={
  niniya:{label:"尼尼亞皇城 · 明亮城鎮",bpm:112,root:60,scale:[0,2,4,7,9],prog:[0,9,5,7],minor:[0,1,0,0],wave:"triangle",arp:0,pad:1,drum:1,bright:5200,
    mel:[4,-1,5,4, 2,-1,4,-1, 5,-1,7,5, 4,2,-1,-1, 4,-1,5,4, 7,-1,5,4, 2,4,2,1, 0,-1,-1,-1]},
  knight:{label:"騎士之城 · 英雄進行曲",bpm:100,root:62,scale:[0,2,4,5,7,9,11],prog:[0,7,9,5],minor:[0,0,1,0],wave:"sawtooth",arp:0,pad:1,drum:2,bright:3400,
    mel:[0,-1,2,4, 7,-1,4,-1, 5,-1,4,2, 4,-1,-1,-1, 0,-1,2,4, 9,-1,7,4, 5,4,2,1, 0,-1,-1,-1]},
  magic:{label:"魔法之都 · 神秘星光",bpm:84,root:57,scale:[0,2,3,5,7,9,10],prog:[0,8,3,10],minor:[1,0,0,0],wave:"sine",arp:1,pad:1,drum:0,bright:4200,
    mel:[7,-1,-1,9, -1,7,-1,5, -1,-1,7,-1, 4,-1,-1,-1, 7,-1,-1,9, 11,-1,9,7, 5,-1,4,-1, 2,-1,-1,-1]},
  mech:{label:"機械之城 · 電子節拍",bpm:122,root:50,scale:[0,2,3,5,7,8,10],prog:[0,0,8,10],minor:[1,1,0,0],wave:"square",arp:1,pad:0,drum:2,bright:6000,
    mel:[7,-1,7,-1, 10,-1,7,-1, 5,-1,5,7, 3,-1,-1,-1, 7,-1,7,-1, 12,-1,10,7, 8,7,5,3, 2,-1,-1,-1]},
  gelin:{label:"格靈森林 · 溫柔林間",bpm:92,root:55,scale:[0,2,4,7,9],prog:[0,7,9,4],minor:[0,0,1,0],wave:"triangle",arp:0,pad:1,drum:0,bright:3800,
    mel:[2,-1,4,-1, 5,-1,4,2, 0,-1,2,-1, -1,-1,-1,-1, 2,-1,4,-1, 7,-1,5,4, 2,-1,1,-1, 0,-1,-1,-1]},
  silan:{label:"絲蘭森林 · 陽光草地",bpm:96,root:52,scale:[0,2,4,7,9],prog:[0,5,9,7],minor:[0,0,1,0],wave:"triangle",arp:0,pad:1,drum:1,bright:4000,
    mel:[4,-1,-1,5, 4,2,-1,-1, 2,-1,4,-1, 5,-1,-1,-1, 4,-1,-1,7, 5,4,2,-1, 1,-1,2,-1, 0,-1,-1,-1]},
  starlake:{label:"星之湖 · 夢幻湖光",bpm:76,root:53,scale:[0,2,4,6,7,9,11],prog:[0,9,5,7],minor:[0,1,0,0],wave:"sine",arp:1,pad:1,drum:0,bright:4600,
    mel:[9,-1,-1,-1, 7,-1,9,-1, -1,-1,11,-1, 9,-1,-1,-1, 7,-1,-1,9, -1,7,-1,4, 5,-1,-1,-1, 4,-1,-1,-1]},
  meteor:{label:"流星之河 · 星塵流淌",bpm:80,root:50,scale:[0,2,3,7,9],prog:[0,8,10,7],minor:[1,0,0,0],wave:"sine",arp:1,pad:1,drum:0,bright:4400,
    mel:[7,-1,9,-1, -1,7,-1,5, 3,-1,-1,5, 7,-1,-1,-1, 9,-1,11,-1, 9,7,-1,5, 3,-1,2,-1, 0,-1,-1,-1]},
  ice:{label:"冰花山谷 · 稀疏冬日",bpm:66,root:64,scale:[0,2,4,7,9],prog:[0,9,5,7],minor:[0,1,0,0],wave:"sine",arp:0,pad:1,drum:0,bright:5000,
    mel:[9,-1,-1,-1, -1,-1,7,-1, -1,-1,-1,-1, 5,-1,-1,-1, 7,-1,-1,-1, -1,-1,9,-1, 11,-1,-1,-1, 9,-1,-1,-1]},
  sky:{label:"天空島 · 雲端漫步",bpm:88,root:60,scale:[0,2,4,7,9,11],prog:[0,5,9,7],minor:[0,0,1,0],wave:"triangle",arp:1,pad:1,drum:0,bright:5200,
    mel:[7,-1,9,-1, 11,-1,9,7, 5,-1,7,-1, 9,-1,-1,-1, 7,-1,9,-1, 12,-1,11,9, 7,5,4,2, 4,-1,-1,-1]},
  dg_mech:{label:"地下工場 · 齒輪轟鳴",bpm:126,root:47,scale:[0,2,3,5,7,8,10],prog:[0,0,6,8],minor:[1,1,1,0],wave:"square",arp:1,pad:0,drum:2,bright:5200,
    mel:[7,-1,7,10, -1,7,-1,5, 3,-1,5,-1, 7,-1,-1,-1, 7,-1,7,10, 12,-1,10,7, 8,7,5,3, 2,-1,-1,-1]},
  dg_ice:{label:"冰花洞窟 · 冰晶迴響",bpm:72,root:62,scale:[0,2,4,6,7,9,11],prog:[0,9,5,7],minor:[0,1,0,0],wave:"sine",arp:1,pad:1,drum:0,bright:5600,
    mel:[11,-1,-1,9, -1,-1,7,-1, 9,-1,-1,-1, 7,-1,5,-1, 11,-1,-1,12, -1,11,9,-1, 7,9,7,5, 4,-1,-1,-1]},
  dg_sky:{label:"天空島遺跡 · 星辰聖歌",bpm:92,root:55,scale:[0,2,4,7,9,11],prog:[0,5,9,7],minor:[0,0,1,0],wave:"triangle",arp:1,pad:1,drum:1,bright:5400,
    mel:[7,-1,9,11, -1,9,-1,7, 5,-1,7,9, -1,-1,-1,-1, 7,-1,9,11, 12,-1,11,9, 9,7,5,4, 2,-1,-1,-1]},
  battle:{label:"戰鬥 · 熱血對決",bpm:132,root:50,scale:[0,2,3,5,7,8,11],prog:[0,0,8,7],minor:[1,1,0,0],wave:"sawtooth",arp:1,pad:0,drum:2,bright:3800,
    mel:[7,7,-1,7, 10,-1,7,5, 7,7,-1,8, 7,5,3,-1, 7,7,-1,7, 12,-1,11,8, 10,8,7,5, 3,2,0,-1]}
};
var musicState={ctx:null,master:null,trackGain:null,trackId:null,desired:null,
  step:0,nextTime:0,timer:null,started:false,battleUntil:0,checkT:0,noiseBuf:null};
function musicOn(){return !P||!P.settings||P.settings.musicOn!==false}
function musicVol(){return (P&&P.settings&&typeof P.settings.musicVol==="number")?clamp(P.settings.musicVol,0,1):0.6}
function musicDesiredTrack(){
  if(typeof v15MusicOverride==="function"){var _v15m=v15MusicOverride();if(_v15m&&MUSIC_TRACKS[_v15m])return _v15m}
  if(Date.now()<musicState.battleUntil)return "battle";
  if(P&&P.map==="niniya"&&MUSIC_TRACKS.festival&&dist(P.x,P.y,800,600)<560)return "festival";
  return (P&&MUSIC_TRACKS[P.map])?P.map:"niniya";
}
function musicTrackName(){
  var id=musicState.trackId||musicDesiredTrack();
  return MUSIC_TRACKS[id]?MUSIC_TRACKS[id].label:id;
}
function midiFreq(m){return 440*Math.pow(2,(m-69)/12)}
function musicNote(dest,type,freq,start,dur,gain){
  var ctx=musicState.ctx;
  var osc=ctx.createOscillator(),g=ctx.createGain();
  osc.type=type;osc.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,start);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002,gain),start+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,start+dur);
  osc.connect(g);g.connect(dest);
  osc.start(start);osc.stop(start+dur+0.05);
}
function musicNoise(dest,start,dur,gain,highpass){
  var ctx=musicState.ctx;
  if(!musicState.noiseBuf){
    var len=ctx.sampleRate*0.5,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    musicState.noiseBuf=buf;
  }
  var src=ctx.createBufferSource();src.buffer=musicState.noiseBuf;
  src.loop=true;
  var f=ctx.createBiquadFilter();f.type=highpass?"highpass":"bandpass";
  f.frequency.value=highpass?6500:1800;
  var g=ctx.createGain();
  g.gain.setValueAtTime(gain,start);
  g.gain.exponentialRampToValueAtTime(0.0001,start+dur);
  src.connect(f);f.connect(g);g.connect(dest);
  src.start(start);src.stop(start+dur+0.03);
}
function musicScheduleStep(step,time){
  var tr=MUSIC_TRACKS[musicState.trackId];
  if(!tr||!musicState.trackGain)return;
  var dest=musicState.trackGain;
  var bar=Math.floor(step/16)%4,beat=step%16;
  var chordRoot=tr.root+tr.prog[bar];
  var third=tr.minor[bar]?3:4;
  var stepDur=60/tr.bpm/4,barDur=stepDur*16;
  if(tr.pad&&beat===0){
    [0,third,7].forEach(function(iv){
      musicNote(dest,"triangle",midiFreq(chordRoot+iv),time,barDur*1.05,0.075);
    });
  }
  if(beat===0||beat===8||(tr.drum===2&&(beat===4||beat===12)))
    musicNote(dest,tr.wave==="square"?"square":"sine",midiFreq(chordRoot-12),time,stepDur*3.2,0.22);
  if(tr.arp&&beat%2===0){
    var arpNotes=[0,third,7,12,7,third];
    var iv2=arpNotes[Math.floor(beat/2)%arpNotes.length];
    musicNote(dest,"sine",midiFreq(chordRoot+12+iv2),time,stepDur*1.7,0.07);
  }
  var deg=tr.mel[step%32];
  if(deg>=0){
    var oct=Math.floor(deg/tr.scale.length);
    var note=tr.root+12+tr.scale[deg%tr.scale.length]+12*oct;
    musicNote(dest,tr.wave,midiFreq(note),time,stepDur*2.6,tr.wave==="sawtooth"?0.09:0.15);
  }
  if(tr.drum>=1&&beat%4===2)musicNoise(dest,time,0.05,0.045,true);
  if(tr.drum===2){
    if(beat===0||beat===8){
      var ctx=musicState.ctx,osc=ctx.createOscillator(),g=ctx.createGain();
      osc.type="sine";
      osc.frequency.setValueAtTime(130,time);
      osc.frequency.exponentialRampToValueAtTime(48,time+0.13);
      g.gain.setValueAtTime(0.3,time);
      g.gain.exponentialRampToValueAtTime(0.0001,time+0.16);
      osc.connect(g);g.connect(dest);osc.start(time);osc.stop(time+0.2);
    }
    if(beat===4||beat===12)musicNoise(dest,time,0.11,0.1,false);
  }
}
function musicScheduler(){
  var ctx=musicState.ctx;
  if(!ctx)return;
  var tr=MUSIC_TRACKS[musicState.trackId];
  if(!tr)return;
  var stepDur=60/tr.bpm/4;
  while(musicState.nextTime<ctx.currentTime+0.28){
    if(musicOn())musicScheduleStep(musicState.step,musicState.nextTime);
    musicState.step=(musicState.step+1)%64;
    musicState.nextTime+=stepDur;
  }
}
function musicSetTrack(id){
  musicState.desired=id;
  if(!musicState.ctx||!MUSIC_TRACKS[id])return;
  if(musicState.trackId===id&&musicState.trackGain)return;
  var ctx=musicState.ctx,now=ctx.currentTime;
  var oldGain=musicState.trackGain;
  if(oldGain){
    try{
      oldGain.gain.cancelScheduledValues(now);
      oldGain.gain.setValueAtTime(oldGain.gain.value,now);
      oldGain.gain.linearRampToValueAtTime(0.0001,now+0.9);
    }catch(e){}
    setTimeout(function(){try{oldGain.disconnect()}catch(e){}},1300);
  }
  var filter=ctx.createBiquadFilter();
  filter.type="lowpass";filter.frequency.value=MUSIC_TRACKS[id].bright;
  var gain=ctx.createGain();
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.linearRampToValueAtTime(1,now+0.9);
  filter.connect(musicState.master);
  gain.connect(filter);
  musicState.trackGain=gain;
  musicState.trackId=id;
  musicState.step=0;
  musicState.nextTime=now+0.07;
  musicUiSync();
}
function musicInit(){
  if(typeof started!=="undefined"&&!started)return; /* v29.5.8: 首頁唔播game音樂，入地圖先播 */
  /* v9 音樂修復：舊版只喺第一次 pointerdown 試 resume 一次，Android 上
     AudioContext 好易停喺 suspended（切換 app/鎖屏/手勢時機），之後永遠冇聲；
     而且主音量 0.16*0.5 再乘音符增益 0.03-0.05，手機喇叭幾乎聽唔到。
     而家：每次互動都試 resume 直到 running，resume 成功先重啟排程（由
     currentTime 之後排），音量提升到聽得清。 */
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!musicState.ctx){
    try{
      musicState.ctx=new AC();
      musicState.master=musicState.ctx.createGain();
      musicState.master.gain.value=musicOn()?0.85*musicVol():0;
      musicState.master.connect(musicState.ctx.destination);
      musicState.started=true;
    }catch(e){return}
  }
  var ctx=musicState.ctx;
  function startScheduler(){
    if(ctx.state!=="running")return;
    if(!musicState.trackGain||musicState.trackId!==musicDesiredTrack())
      musicSetTrack(musicDesiredTrack());
    /* 由而家開始排，唔好排喺過去 */
    musicState.nextTime=Math.max(musicState.nextTime||0,ctx.currentTime+0.06);
    if(musicState.nextTime>ctx.currentTime+0.6)
      musicState.nextTime=ctx.currentTime+0.06;
    if(!musicState.timer)musicState.timer=setInterval(musicScheduler,90);
    musicScheduler();
    musicApplyGain();
    musicUiSync();
  }
  if(ctx.state==="running"){startScheduler();return}
  try{
    var p=ctx.resume();
    if(p&&p.then)p.then(startScheduler).catch(function(){musicUiSync()});
    else setTimeout(startScheduler,60);
  }catch(e){}
  musicUiSync();
}
function musicMapChanged(){
  if(musicState.ctx)musicSetTrack(musicDesiredTrack());
  musicUiSync();
}
function onMapChanged(){
  musicMapChanged();
  if(typeof v14OnMapChanged==="function")v14OnMapChanged();
  if(typeof v15OnMapChanged==="function")v15OnMapChanged();
  if(typeof v13MapChanged==="function")v13MapChanged();
  if(typeof saveSession==="function")saveSession();
  if(typeof v11OnMapChanged==="function")v11OnMapChanged();
  if(typeof v21OnMapChanged==="function")v21OnMapChanged();
}
function musicCheckTick(dt){
  musicState.checkT-=dt;
  if(musicState.checkT>0)return;
  musicState.checkT=0.6;
  if(!P)return;
  var battle=false;
  if(typeof duel!=="undefined"&&duel&&duel.phase==="fighting"&&duelMine())battle=true;
  if(!battle){
    for(var i=0;i<monsters.length;i++){
      var m=monsters[i];
      if(m.map!==P.map||m.dead||!(m.elite||MON_TYPES[m.type].beh==="boss"))continue;
      if(dist(P.x,P.y,m.x,m.y)<470&&
         (m.aggroId===(net.myId||"me")||targetId===m.id)){battle=true;break}
    }
  }
  if(battle)musicState.battleUntil=Date.now()+4500;
  if(musicState.ctx){
    var want=musicDesiredTrack();
    if(want!==musicState.trackId)musicSetTrack(want);
  }
}
function musicUiSync(){
  var ic=$("musicBtnIc"),tx=$("musicBtnTx");
  var on=musicOn();
  var running=musicState.ctx&&musicState.ctx.state==="running";
  if(ic)ic.textContent=on?"🎵":"🔇";
  if(tx)tx.textContent=on?("音樂：開"+(running?"":"（㩒一下播）")):"音樂：關";
  var btn=document.getElementById("musicBtn");
  if(btn)btn.title=on?("而家播緊："+musicTrackName()):"背景音樂已靜音";
  var prompt=$("musicPrompt");
  if(prompt){
    var show=started&&on&&!running;
    prompt.style.display=show?"block":"none";
    if(show)prompt.textContent="🎵 㩒一下開音樂（"+musicTrackName()+"）";
  }
}
function musicApplyGain(){
  if(!musicState.ctx||!musicState.master)return;
  var now=musicState.ctx.currentTime;
  musicState.master.gain.cancelScheduledValues(now);
  musicState.master.gain.setValueAtTime(musicState.master.gain.value,now);
  musicState.master.gain.linearRampToValueAtTime(musicOn()?0.85*musicVol():0,now+0.25);
}
function musicToggle(){
  if(!P)return;
  if(!P.settings)P.settings={autoAtk:false,musicOn:true,musicVol:0.5};
  P.settings.musicOn=!musicOn();
  saveGame();musicInit();musicUiSync();
  if(P.settings.musicOn){
    musicInit();musicApplyGain();musicMapChanged();
    toast("🎵 背景音樂開咗："+musicTrackName());
  }else{
    musicApplyGain();
    toast("🔇 背景音樂靜音");
  }
}
function musicSetVolume(v){
  if(!P)return;
  if(!P.settings)P.settings={autoAtk:false,musicOn:true,musicVol:0.5};
  P.settings.musicVol=clamp(v,0,1);
  saveGame();musicApplyGain();
}
document.getElementById("musicBtn").addEventListener("click",function(){musicToggle()});
["pointerdown","touchend","click","keydown"].forEach(function(ev){
  document.addEventListener(ev,function(){
    if(!musicState.ctx||musicState.ctx.state!=="running")musicInit();
  },true);
});
document.addEventListener("visibilitychange",function(){
  if(!musicState.ctx)return;
  if(document.hidden){try{musicState.ctx.suspend()}catch(e){}}
  else musicInit(); /* 返嚟前景即刻試 resume，唔得就顯示「㩒一下開音樂」 */
});
var _mp=document.getElementById("musicPrompt");
if(_mp)_mp.addEventListener("click",function(){
  if(P&&!musicOn()){musicToggle();return}
  musicInit();
  setTimeout(musicUiSync,250);
});
