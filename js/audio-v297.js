/* 夢夢Online v29.7 音樂 SFX
   三首定案入 game: 主題《清晨出發》(首頁,宣傳片播完/跳過先播,唔同宣傳片撞聲)
   皇城《陽光石板路》、香城《海傍晚風》+四室內變奏(唔跌皇城)。
   旋律/和弦/伴奏逐字移植自已批核試聽 render_theme_v4.py / render_preview_v3.py,
   WebAudio 程序合成,冇外部音檔。其他地圖沿用舊 MUSIC_TRACKS 引擎。
   三 bus 分開開關: 音樂 musicOn/musicVol、音效 sfxOn/sfxVol、環境 ambOn/ambVol,
   全部經 master compressor+limiter;真靜音=三 bus gain 0+停排程,
   結婚鐘改經 sfx bus(唔再自己開 AudioContext 繞過靜音)。
   舊存檔 settings 冇新欄位自動補預設,存檔結構唔改。 */
(function(){
"use strict";
/* ---------- settings ---------- */
function aSet(){
  if(typeof P==="undefined"||!P)return null;
  if(!P.settings)P.settings={autoAtk:false,musicOn:true,musicVol:0.5};
  var s=P.settings;
  if(s.musicOn===undefined)s.musicOn=true;
  if(typeof s.musicVol!=="number")s.musicVol=0.5;
  if(s.sfxOn===undefined)s.sfxOn=true;
  if(typeof s.sfxVol!=="number")s.sfxVol=0.7;
  if(s.ambOn===undefined)s.ambOn=true;
  if(typeof s.ambVol!=="number")s.ambVol=0.6;
  return s;
}
function sfxOn(){var s=aSet();return !s||s.sfxOn!==false}
function ambOn(){var s=aSet();return !s||s.ambOn!==false}
function busVol(kind){
  var s=aSet();if(!s)return 0.6;
  if(kind==="music")return s.musicOn===false?0:clamp(s.musicVol,0,1);
  if(kind==="sfx")return s.sfxOn===false?0:clamp(s.sfxVol,0,1);
  return s.ambOn===false?0:clamp(s.ambVol,0,1);
}
/* ---------- 和弦/樂器(試聽引擎原參數) ---------- */
var CH={C:[48,[55,60,64]],Am:[45,[57,60,64]],F:[41,[53,57,60]],G:[43,[55,59,62]],
 Em:[40,[52,55,59]],D:[50,[57,62,66]],Bm:[47,[59,62,66]],A:[45,[57,61,64]]};
var INST={
 piano:{harm:[1,.45,.18,.07,.03],cut:2600,env:"decay",tau:0.85,atk:0.004},
 glock:{harm:[1,0,.35,0,.12],cut:6000,env:"decay",tau:1.1,atk:0.003},
 harp:{harm:[1,.3,.1],cut:3200,env:"decay",tau:0.8,atk:0.003},
 pizz:{harm:[1,.5,.15],cut:1400,env:"decay",tau:0.16,atk:0.003},
 strings:{harm:[1,.35,.18,.08,.04],cut:1500,env:"pad",atk:0.5,sus:0.85},
 flute:{harm:[1,.22,.05],cut:2400,env:"wind",atk:0.05,sus:0.88,vib:5.3,vibD:0.005},
 oboe:{harm:[1,.5,.28,.12,.05],cut:2100,env:"wind",atk:0.06,sus:0.88,vib:5.0,vibD:0.004},
 clarinet:{harm:[1,.06,.32,0,.1],cut:1700,env:"wind",atk:0.07,sus:0.88,vib:4.6,vibD:0.003},
 cello:{harm:[.9,.55,.2],cut:900,env:"pad",atk:0.22,sus:0.8}
};
/* ---------- 三首定案樂譜(事件:[拍,MIDI,長度拍],拍=四分音符) ---------- */
function layEv(ev,seq,startBeat,inst,vel,pan,rev,transpose){
  var b=startBeat;
  seq.forEach(function(e){
    if(e[0])ev.push({beat:b,midi:e[0]+(transpose||0),dur:e[1]*0.97,inst:inst,vel:vel,pan:pan,rev:rev,role:"lead"});
    b+=e[1];
  });
}
function buildTheme(){
  var ev=[];
  var INTRO=[[72,1],[76,1],[79,2],[76,1],[74,1],[72,2],[69,1],[72,1],[74,2],[67,3],[0,1]];
  var A=[[64,1],[67,1],[72,2],[71,1],[69,1],[67,2],[69,1],[72,1],[74,1],[76,1],[74,3],[0,1],
         [64,1],[67,1],[72,1],[74,1],[76,2],[74,1],[72,1],[71,1],[69,1],[67,1],[69,1],[72,4]];
  var B=[[76,1],[79,1],[76,2],[74,1],[76,1],[79,2],[77,1],[76,1],[74,1],[72,1],[74,3],[0,1],
         [76,1],[79,1],[84,1],[79,1],[81,2],[79,1],[76,1],[77,1],[74,1],[71,1],[74,1],[72,4]];
  var A2=[[64,1],[67,1],[72,2],[71,1],[69,1],[67,2],[69,1],[72,1],[76,1],[74,1],[72,3],[0,1],
          [67,1],[72,1],[76,1],[79,1],[76,2],[74,1],[72,1],[74,1],[71,1],[69,1],[67,1],[72,4]];
  var chords=['C','Am','F','G','C','Am','F','G','C','Am','F','C',
              'Am','Em','F','G','Am','Em','F','C','C','Am','F','G','C','Am','F','C'];
  chords.forEach(function(cn,bar){
    var root=CH[cn][0],tones=CH[cn][1],t0=bar*4;
    var inten=bar<4?0.55:(bar<12?0.82:(bar<20?1.0:0.88));
    ev.push({beat:t0,midi:root+12,dur:1.7,inst:"cello",vel:.14*inten,pan:-.08,rev:.09,role:"cello"});
    ev.push({beat:t0+2,midi:root+19,dur:1.7,inst:"cello",vel:.10*inten,pan:-.08,rev:.09,role:"cello"});
    [0,1,2,1,0,1,2,1].forEach(function(idx,i){
      ev.push({beat:t0+i*.5,midi:tones[idx]+((i===2||i===6)?12:0),dur:.85,inst:"piano",
        vel:.070*inten,pan:-.18,rev:.15,role:"arp",eighth:i});
    });
    if(bar>=4)[1,3].forEach(function(beat){
      ev.push({beat:t0+beat,midi:tones[beat%3]+12,dur:.8,inst:"pizz",vel:.045*inten,pan:.22,rev:.08,role:"pizz"});
    });
    if(bar>=12)tones.forEach(function(mm,i){
      [-5,5].forEach(function(det){
        ev.push({beat:t0,midi:mm,dur:4.08,inst:"strings",vel:.017*inten,pan:-.3+i*.3,rev:.30,role:"strings",det:det});
      });
    });
    if(bar>=4&&bar<20)for(var i=0;i<8;i++)
      ev.push({beat:t0+i*.5,inst:"shaker",vel:(i%2?.012:.020)*inten,pan:.25,rev:.06,role:"shaker"});
  });
  layEv(ev,INTRO,0,"glock",.055,.25,.30);
  layEv(ev,INTRO,0,"piano",.10,-.10,.14);
  layEv(ev,A,16,"piano",.20,-.05,.16);
  layEv(ev,A,16,"flute",.075,.16,.24,12);
  layEv(ev,B,48,"flute",.155,.05,.24);
  layEv(ev,B,48,"piano",.065,-.16,.12,-12);
  layEv(ev,A2,80,"oboe",.14,.08,.23);
  layEv(ev,A2,80,"piano",.13,-.10,.14);
  return {label:"主題曲《清晨出發》",bpm:96,totalBeats:112,events:ev};
}
function buildRoyal(){
  var ev=[];
  var A=[[67,.5],[71,.5],[74,1],[71,1],[74,1],[69,.5],[71,.5],[72,2],[71,1],
         [71,.5],[74,.5],[79,1],[74,1],[76,1],[74,2],[71,1],[69,1],
         [67,.5],[71,.5],[74,1],[71,1],[72,1],[72,.5],[74,.5],[76,2],[74,1],
         [74,1],[72,1],[71,1],[69,1],[71,3],[0,1]];
  var B=[[76,1.5],[74,.5],[72,2],[71,1.5],[72,.5],[74,2],[76,1],[79,1],[76,2],
         [74,1.5],[72,.5],[71,2],[72,1.5],[74,.5],[76,2],[74,1],[72,1],[71,1],[69,1],
         [71,2],[74,2],[67,4]];
  var CA=['G','Em','C','D','G','Em','C','D'],CB=['Em','C','G','D','Em','C','G','G'];
  var chords=CA.concat(CB,CA,CB);
  chords.forEach(function(cn,bar){
    var root=CH[cn][0],tones=CH[cn][1],t0=bar*4;
    var inten=bar<8?0.8:(bar<16?0.9:(bar<24?1.0:0.85));
    for(var beat=0;beat<4;beat++)
      ev.push({beat:t0+beat,midi:tones[beat%3],dur:.9,inst:"pizz",vel:.075*inten,
        pan:-.25+.16*beat,rev:.08,role:"pizz"});
    ev.push({beat:t0,midi:root+12,dur:1.8,inst:"cello",vel:.15*inten,pan:-.05,rev:.08,role:"cello"});
    ev.push({beat:t0+2,midi:root+19,dur:1.8,inst:"cello",vel:.11*inten,pan:-.05,rev:.08,role:"cello"});
    [1,3].forEach(function(beat){
      tones.forEach(function(mm){
        ev.push({beat:t0+beat,midi:mm,dur:.8,inst:"piano",vel:.045*inten,pan:.18,rev:.10,role:"arp",eighth:beat*2});
      });
    });
    for(var i=0;i<8;i++)
      ev.push({beat:t0+i*.5,inst:"shaker",vel:(i%2?.020:.032)*inten,pan:.25,rev:.06,role:"shaker"});
    if(bar>=16)tones.forEach(function(mm,i){
      ev.push({beat:t0,midi:mm+12,dur:4.08,inst:"strings",vel:.016*inten,pan:-.3+i*.3,rev:.30,role:"strings"});
    });
  });
  layEv(ev,A,0,"flute",.16,-.08,.22);
  layEv(ev,B,32,"oboe",.145,.08,.22);
  layEv(ev,A,64,"flute",.16,-.08,.22);
  layEv(ev,A,64,"oboe",.07,.18,.20,-12);
  layEv(ev,B,96,"flute",.15,-.08,.22);
  return {label:"尼尼亞皇城《陽光石板路》",bpm:106,totalBeats:128,events:ev};
}
function buildHarbour(){
  /* 原碼八分音符=0.36s;換算四分拍: bpm=83.33,每小節3拍 */
  var ev=[];
  var A=[[74,3],[73,1],[71,2],[69,3],[66,3],[67,2],[71,1],[74,3],[73,3],[71,1],[69,2],
         [66,3],[69,3],[71,2],[69,1],[67,3],[66,3],[64,3],[69,6]];
  var B=[[71,3],[74,3],[76,3],[74,1],[73,2],[71,3],[69,3],[67,2],[71,1],[69,3],
         [71,3],[74,3],[73,3],[71,1],[69,2],[66,3],[67,3],[69,6]];
  function lay8(seq,startEighth,inst,vel,pan,rev,transpose){
    var b=startEighth;
    seq.forEach(function(e){
      if(e[0])ev.push({beat:b*.5,midi:e[0]+(transpose||0),dur:e[1]*.5*.97,inst:inst,
        vel:vel,pan:pan,rev:rev,role:"lead"});
      b+=e[1];
    });
  }
  var CA=['D','Bm','G','A','D','Bm','Em','A'],CB=['G','A','D','Bm','G','A','Em','A'];
  var chords=CA.concat(CB,CA,CB);
  chords.forEach(function(cn,bar){
    var root=CH[cn][0],tones=CH[cn][1],t0=bar*3;
    var inten=bar<8?0.85:(bar<16?0.95:(bar<24?1.0:0.88));
    ev.push({beat:t0,midi:root+12,dur:2.7,inst:"cello",vel:.14*inten,pan:-.05,rev:.10,role:"cello"});
    [0,1,2,1,2,1].forEach(function(idx,i){
      ev.push({beat:t0+i*.5,midi:tones[idx]+12,dur:1.1,inst:"piano",vel:.062*inten,
        pan:-.2,rev:.16,role:"arp",eighth:i});
    });
    if(bar>=8)ev.push({beat:t0+1.5,midi:tones[2]+24,dur:1.5,inst:"harp",vel:.035*inten,
      pan:.3,rev:.30,role:"harp"});
    tones.forEach(function(mm,i){
      [-5,5].forEach(function(det){
        ev.push({beat:t0,midi:mm,dur:3.06,inst:"strings",vel:.017*inten,pan:-.3+i*.3,rev:.32,role:"strings",det:det});
      });
    });
    for(var i=0;i<6;i++)
      ev.push({beat:t0+i*.5,inst:"shaker",vel:((i===0||i===3)?.030:.014)*inten,
        pan:.25,rev:.06,role:"shaker",shDur:.09,shFreq:6500});
  });
  lay8(A,0,"clarinet",.155,.05,.24);
  lay8(B,48,"clarinet",.155,.05,.24);
  lay8(A,96,"clarinet",.155,.05,.24);
  lay8(A,96,"flute",.065,-.18,.26,12);
  lay8(B,144,"oboe",.13,.1,.24);
  return {label:"香城海傍《海傍晚風》",bpm:83.333,totalBeats:96,events:ev};
}
var SCORES={theme:buildTheme(),royal:buildRoyal(),harbour:buildHarbour()};
Object.keys(SCORES).forEach(function(k){
  SCORES[k].events.sort(function(a,b){return a.beat-b.beat});
});
/* 香城四室內變奏:同一《海傍晚風》旋律,改速度/樂器/增益/低通,唔跌皇城 */
var INDOOR={
 xc_cafe:{label:"金雀冰室《海傍晚風·室內》",tempoMul:.94,gainDb:-4,lowpass:3800,
   mute:{shaker:1,harp:1},muteInst:{flute:1}},
 xc_pharmacy:{label:"阿萍藥房《海傍晚風·室內》",tempoMul:.90,gainDb:-6,lowpass:2800,
   mute:{shaker:1,harp:1,cello:1},muteInst:{flute:1},leadInst:"glock",arpHalf:true},
 xc_grocery:{label:"細蓉雜貨《海傍晚風·室內》",tempoMul:.97,gainDb:-3,lowpass:4500,
   mute:{shaker:1,harp:1}},
 xc_temple:{label:"香城廟《海傍晚風·室內》",tempoMul:.85,gainDb:-7,lowpass:2200,
   mute:{shaker:1,harp:1,arp:1},muteInst:{flute:1},leadOct:-12,revMul:1.6}
};
var SCORE_IDS={theme:1,royal:1,harbour:1,xc_cafe:1,xc_pharmacy:1,xc_grocery:1,xc_temple:1};
/* ---------- audio graph ---------- */
var A={ctx:null,master:null,musicBus:null,sfxBus:null,ambBus:null,verb:null,verbGain:null,
  waves:{},noiseBuf:null,currentId:null,score:null,amb:null,ambType:null,lastSfx:{}};
function trailerBlocking(){
  var w=document.getElementById("mmTrailerWrap"),v=document.getElementById("mmTrailerVideo");
  return !!(w&&v&&w.classList.contains("on")&&!v.paused&&!v.ended);
}
function audioEnsure(){
  if(typeof started!=="undefined"&&!started&&trailerBlocking())return null;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return null;
  if(!A.ctx){
    try{
      A.ctx=new AC();
      var ctx=A.ctx;
      var comp=ctx.createDynamicsCompressor();
      comp.threshold.value=-14;comp.knee.value=18;comp.ratio.value=3;
      comp.attack.value=.010;comp.release.value=.25;
      var lim=ctx.createDynamicsCompressor();
      lim.threshold.value=-1;lim.knee.value=0;lim.ratio.value=20;
      lim.attack.value=.001;lim.release.value=.10;
      comp.connect(lim);lim.connect(ctx.destination);
      A.master=comp;
      function mkBus(){var g=ctx.createGain();g.connect(A.master);return g}
      A.musicBus=mkBus();A.sfxBus=mkBus();A.ambBus=mkBus();
      /* reverb:2.2s 程序 IR */
      var irLen=Math.floor(2.2*ctx.sampleRate),ir=ctx.createBuffer(2,irLen,ctx.sampleRate);
      for(var c=0;c<2;c++){var d=ir.getChannelData(c);
        for(var i=0;i<irLen;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/irLen,2.8);}
      A.verb=ctx.createConvolver();A.verb.buffer=ir;
      A.verbGain=ctx.createGain();A.verbGain.gain.value=0.35;
      A.verb.connect(A.verbGain);A.verbGain.connect(A.musicBus);
      /* 舊引擎 trackGain 駁 musicState.master:指向 musicBus */
      if(typeof musicState!=="undefined"){
        musicState.ctx=ctx;musicState.master=A.musicBus;musicState.started=true;
        if(!musicState.timer)musicState.timer=setInterval(function(){
          if(!A.score&&typeof musicScheduler==="function")musicScheduler();
        },90);
      }
      applyBusGains(true);
    }catch(e){return null}
  }
  if(A.ctx.state==="suspended"){try{A.ctx.resume()}catch(e){}}
  return A.ctx;
}
function applyBusGains(instant){
  if(!A.ctx)return;
  var now=A.ctx.currentTime;
  [["music",A.musicBus,0.9],["sfx",A.sfxBus,0.9],["amb",A.ambBus,0.55]].forEach(function(b){
    if(!b[1])return;
    var target=busVol(b[0])*b[2];
    try{
      b[1].gain.cancelScheduledValues(now);
      if(instant)b[1].gain.setValueAtTime(target,now);
      else{b[1].gain.setValueAtTime(b[1].gain.value,now);
        b[1].gain.linearRampToValueAtTime(target,now+0.12);}
    }catch(e){}
  });
}
function waveFor(inst){
  if(A.waves[inst])return A.waves[inst];
  var spec=INST[inst],n=spec.harm.length;
  var real=new Float32Array(n+1),imag=new Float32Array(n+1);
  spec.harm.forEach(function(a,k){imag[k+1]=a/(k+1)});
  var w=A.ctx.createPeriodicWave(real,imag,{disableNormalization:false});
  A.waves[inst]=w;return w;
}
function noiseBuffer(){
  if(A.noiseBuf)return A.noiseBuf;
  var len=A.ctx.sampleRate*2,buf=A.ctx.createBuffer(1,len,A.ctx.sampleRate),d=buf.getChannelData(0);
  var last=0;
  for(var i=0;i<len;i++){var w=Math.random()*2-1;last=(last+0.02*w)/1.02;d[i]=last*3.2}
  A.noiseBuf=buf;return buf;
}
function playNote(dest,ev,time,beatSec){
  var ctx=A.ctx,spec=INST[ev.inst];if(!spec)return;
  var dur=Math.max(0.05,ev.dur*beatSec);
  var osc=ctx.createOscillator();
  osc.setPeriodicWave(waveFor(ev.inst));
  osc.frequency.value=midiFreq(ev.midi);
  if(ev.det)osc.detune.value=ev.det;
  if(spec.vib){
    var lfo=ctx.createOscillator(),lg=ctx.createGain();
    lfo.frequency.value=spec.vib;
    lg.gain.setValueAtTime(0,time);
    lg.gain.linearRampToValueAtTime(osc.frequency.value*spec.vibD,time+0.58);
    lfo.connect(lg);lg.connect(osc.frequency);
    lfo.start(time);lfo.stop(time+dur+0.1);
  }
  var f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=spec.cut;
  var g=ctx.createGain(),vel=ev.vel;
  var atk=spec.env==="pad"?Math.min(spec.atk,dur*0.35):spec.atk;
  g.gain.setValueAtTime(0.0001,time);
  g.gain.linearRampToValueAtTime(vel,time+atk);
  if(spec.env==="decay"){
    var tau=ev.inst==="piano"?Math.max(0.55,dur*0.85):spec.tau;
    g.gain.setTargetAtTime(0.0001,time+atk,tau/3);
  }else{
    var rel=Math.min(0.4,dur*0.3);
    g.gain.setValueAtTime(vel*spec.sus,time+atk);
    g.gain.setValueAtTime(vel*spec.sus,Math.max(time+atk,time+dur-rel));
    g.gain.linearRampToValueAtTime(0.0001,time+dur);
  }
  var pan=ctx.createStereoPanner?ctx.createStereoPanner():null;
  osc.connect(f);f.connect(g);
  if(pan){pan.pan.value=ev.pan||0;g.connect(pan);pan.connect(dest)}
  else g.connect(dest);
  if(ev.rev&&A.verb){
    var send=ctx.createGain();send.gain.value=ev.rev;
    g.connect(send);send.connect(A.verb);
  }
  osc.start(time);osc.stop(time+dur+1.3);
}
function playShaker(dest,ev,time){
  var ctx=A.ctx,dur=ev.shDur||0.07;
  var src=ctx.createBufferSource();src.buffer=noiseBuffer();src.loop=true;
  var f=ctx.createBiquadFilter();f.type="highpass";f.frequency.value=ev.shFreq||7800;
  var g=ctx.createGain();
  g.gain.setValueAtTime(ev.vel*1.6,time);
  g.gain.exponentialRampToValueAtTime(0.0001,time+dur);
  src.connect(f);f.connect(g);g.connect(dest);
  src.start(time,Math.random());src.stop(time+dur+0.03);
}
/* ---------- score scheduler ---------- */
function stopScore(fade){
  if(!A.score)return;
  var s=A.score;A.score=null;
  clearInterval(s.timer);
  if(A.ctx&&s.gain){
    var now=A.ctx.currentTime;
    try{s.gain.gain.cancelScheduledValues(now);
      s.gain.gain.setValueAtTime(s.gain.gain.value,now);
      s.gain.gain.linearRampToValueAtTime(0.0001,now+(fade||0.9));}catch(e){}
    setTimeout(function(){try{s.gain.disconnect()}catch(e){}},(fade||0.9)*1000+300);
  }
}
function startScore(id){
  var ctx=audioEnsure();if(!ctx)return;
  stopScore(0.9);
  /* 舊引擎淡出 */
  if(typeof musicState!=="undefined"&&musicState.trackGain){
    var og=musicState.trackGain,now0=ctx.currentTime;
    try{og.gain.cancelScheduledValues(now0);
      og.gain.setValueAtTime(og.gain.value,now0);
      og.gain.linearRampToValueAtTime(0.0001,now0+0.9);}catch(e){}
    setTimeout(function(){try{og.disconnect()}catch(e){}},1300);
    musicState.trackGain=null;musicState.trackId=null;
  }
  var indoor=INDOOR[id]||null;
  var def=indoor?SCORES.harbour:SCORES[id];
  var beatSec=60/def.bpm/(indoor?indoor.tempoMul:1);
  var lp=ctx.createBiquadFilter();lp.type="lowpass";
  lp.frequency.value=indoor?indoor.lowpass:16000;
  var gain=ctx.createGain();
  var now=ctx.currentTime;
  var target=indoor?Math.pow(10,indoor.gainDb/20):1;
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.linearRampToValueAtTime(target,now+1.2);
  lp.connect(A.musicBus);gain.connect(lp);
  var s={id:id,def:def,indoor:indoor,beatSec:beatSec,gain:gain,
    startAt:now+0.08,idx:0,loop:0,timer:null};
  A.score=s;A.currentId=id;
  if(typeof musicState!=="undefined"){musicState.desired=id;musicState.trackId=null}
  function tick(){
    if(A.score!==s)return;
    if(!musicOn()){ /* 真靜音:唔排新音符,位置照行,解除即接續 */
      return;
    }
    var horizon=ctx.currentTime+0.35;
    var evs=def.events;
    while(true){
      var ev=evs[s.idx];
      var t=s.startAt+(s.loop*def.totalBeats+ev.beat)*beatSec;
      if(t>horizon)break;
      if(t>=ctx.currentTime-0.05){
        var skip=false;
        if(indoor){
          if(indoor.mute&&indoor.mute[ev.role])skip=true;
          if(indoor.muteInst&&indoor.muteInst[ev.inst])skip=true;
          if(indoor.arpHalf&&ev.role==="arp"&&(ev.eighth%2===1))skip=true;
        }
        if(!skip){
          var e2=ev;
          if(indoor&&(indoor.leadInst&&ev.role==="lead"||indoor.leadOct&&ev.role==="lead"||indoor.revMul)){
            e2={beat:ev.beat,midi:ev.midi+(indoor.leadOct&&ev.role==="lead"?indoor.leadOct:0),
              dur:ev.dur,inst:(indoor.leadInst&&ev.role==="lead")?indoor.leadInst:ev.inst,
              vel:ev.vel,pan:ev.pan,rev:ev.rev*(indoor.revMul||1),role:ev.role,det:ev.det};
          }
          if(e2.inst==="shaker")playShaker(gain,e2,t);
          else playNote(gain,e2,t,beatSec);
        }
      }
      s.idx++;
      if(s.idx>=evs.length){s.idx=0;s.loop++}
    }
  }
  s.timer=setInterval(tick,90);tick();
  if(typeof musicUiSync==="function")musicUiSync();
}
/* ---------- 路由 ---------- */
var _origDesired=(typeof musicDesiredTrack==="function")?musicDesiredTrack:null;
var _origSetTrack=(typeof musicSetTrack==="function")?musicSetTrack:null;
function desiredTrack(){
  if(typeof started!=="undefined"&&!started)return "theme";
  if(typeof P!=="undefined"&&P){
    if(INDOOR[P.map])return P.map;
    if(P.map==="xiangcheng"||P.map==="neonstreet")return "harbour";
    if(P.map==="niniya"){
      if(typeof v15MusicOverride==="function"){var o=v15MusicOverride();if(o)return o}
      if(Date.now()<(typeof musicState!=="undefined"?musicState.battleUntil:0))return "battle";
      return "royal";
    }
  }
  return _origDesired?_origDesired():"royal";
}
window.musicDesiredTrack=desiredTrack;
window.musicSetTrack=function(id){
  if(!id)return;
  if(id===A.currentId&&(A.score||(typeof musicState!=="undefined"&&musicState.trackId===id)))return;
  if(SCORE_IDS[id]){startScore(id);return}
  stopScore(0.9);
  A.currentId=id;
  if(_origSetTrack)_origSetTrack(id);
};
window.musicTrackName=function(){
  var id=A.currentId||desiredTrack();
  if(INDOOR[id])return INDOOR[id].label;
  if(SCORES[id])return SCORES[id].label;
  return (typeof MUSIC_TRACKS!=="undefined"&&MUSIC_TRACKS[id])?MUSIC_TRACKS[id].label:id;
};
window.musicInit=function(){
  if(typeof started!=="undefined"&&!started&&trailerBlocking())return;
  var ctx=audioEnsure();if(!ctx)return;
  var want=desiredTrack();
  if(want!==A.currentId||(!A.score&&!(typeof musicState!=="undefined"&&musicState.trackGain)))
    window.musicSetTrack(want);
  applyBusGains(false);
  if(typeof musicUiSync==="function")musicUiSync();
};
window.musicApplyGain=function(){applyBusGains(false)};
window.musicToggle=function(){
  var s=aSet();if(!s)return;
  s.musicOn=!musicOn();
  if(typeof saveGame==="function")saveGame();
  window.musicInit();applyBusGains(false);
  if(typeof musicUiSync==="function")musicUiSync();
  if(typeof toast==="function")
    toast(s.musicOn?("🎵 背景音樂開咗："+window.musicTrackName()):"🔇 背景音樂靜音（音效/環境照舊）");
};
window.musicSetVolume=function(v){
  var s=aSet();if(!s)return;
  s.musicVol=clamp(v,0,1);
  if(typeof saveGame==="function")saveGame();
  applyBusGains(false);
};
/* ---------- SFX ---------- */
function sfxTone(freq0,freq1,dur,gain,type,delay,lpFreq){
  var ctx=A.ctx,t0=ctx.currentTime+(delay||0);
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||"sine";
  o.frequency.setValueAtTime(freq0,t0);
  if(freq1&&freq1!==freq0)o.frequency.exponentialRampToValueAtTime(Math.max(20,freq1),t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(gain,t0+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  var node=o;
  if(lpFreq){var f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=lpFreq;
    o.connect(f);node=f}
  node.connect(g);g.connect(A.sfxBus);
  o.start(t0);o.stop(t0+dur+0.05);
}
function sfxNoise(dur,gain,fType,f0,f1,delay){
  var ctx=A.ctx,t0=ctx.currentTime+(delay||0);
  var src=ctx.createBufferSource();src.buffer=noiseBuffer();src.loop=true;
  var f=ctx.createBiquadFilter();f.type=fType||"bandpass";f.Q.value=1;
  f.frequency.setValueAtTime(f0,t0);
  if(f1)f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
  var g=ctx.createGain();
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(gain,t0+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  src.connect(f);f.connect(g);g.connect(A.sfxBus);
  src.start(t0,Math.random());src.stop(t0+dur+0.05);
}
window.sfx=function(name){
  if(!sfxOn())return;
  if(typeof started!=="undefined"&&!started&&name!=="click")return;
  var nowMs=Date.now();
  if((name==="hit"||name==="hurt")&&nowMs-(A.lastSfx[name]||0)<160)return;
  A.lastSfx[name]=nowMs;
  var ctx=audioEnsure();if(!ctx||ctx.state!=="running")return;
  switch(name){
    case "click":sfxTone(880,660,.07,.10);break;
    case "open":sfxTone(520,780,.14,.09);sfxTone(1040,1560,.14,.035,"triangle");break;
    case "close":sfxTone(700,460,.12,.08);break;
    case "level":[523.25,659.25,783.99,1046.5].forEach(function(f,i){
      sfxTone(f,f,.38,.15,"triangle",i*.07)});sfxTone(1568,1568,.5,.045,"sine",.28);break;
    case "quest":[783.99,1046.5].forEach(function(f,i){sfxTone(f,f,.3,.14,"triangle",i*.11)});
      [523.25,659.25,783.99].forEach(function(f){sfxTone(f,f,.6,.07,"triangle",.24)});break;
    case "coin":sfxTone(987.77,987.77,.06,.09,"square",0,6000);
      sfxTone(1318.5,1318.5,.18,.09,"square",.06,6000);break;
    case "hit":sfxNoise(.08,.18,"bandpass",1200);sfxTone(180,60,.12,.20);break;
    case "hurt":sfxTone(220,110,.18,.15,"sawtooth",0,800);break;
    case "dodge":sfxNoise(.18,.10,"bandpass",600,2400);break;
    case "skill":sfxTone(300,1200,.35,.11,"sawtooth",0,4000);break;
    case "teleport":sfxTone(400,1600,.35,.12);sfxTone(1600,800,.25,.10,"sine",.35);
      [1046.5,1318.5,1568,2093].forEach(function(f,i){sfxTone(f,f,.3,.05,"sine",i*.05)});break;
    case "fish":sfxNoise(.25,.08,"lowpass",900);sfxTone(600,200,.15,.10);break;
    case "catch":[659.25,783.99,1046.5].forEach(function(f,i){
      sfxTone(f,f,.3,.12,"triangle",i*.08)});sfxNoise(.3,.06,"lowpass",1200);break;
    case "gather":sfxNoise(.12,.05,"highpass",3000);sfxTone(300,180,.08,.11);break;
    case "bell":[0,1.1,2.2].forEach(function(d){
      [[659.25,1],[987.77,.6],[1318.5,.45],[1760,.25],[2637,.12]].forEach(function(p){
        sfxTone(p[0],p[0],2.2,.16*p[1],"sine",d);
      });
    });break;
    case "horn":sfxTone(370,370,.32,.11,"sawtooth",0,2500);
      sfxTone(466.16,466.16,.32,.11,"sawtooth",0,2500);break;
  }
};
/* 結婚鐘改經 sfx bus:跟音效開關,唔再自己開 context 繞過靜音 */
if(typeof v14Bell==="function"){
  window.v14Bell=function(){window.sfx("bell")};
}
/* ---------- 環境聲 ---------- */
function ambTypeFor(){
  if(typeof started==="undefined"||!started||typeof P==="undefined"||!P)return null;
  if(INDOOR[P.map])return "indoor";
  var rain=(typeof weatherOf==="function"&&weatherOf(P.map)==="rain");
  if(P.map==="xiangcheng")return rain?"rain":"sea";
  if(P.map==="neonstreet"||P.map==="niniya")return rain?"rain":"street";
  if(["gelin","silan","sky","isles","seaofclouds","temple","starlake"].indexOf(P.map)>=0)
    return rain?"rain":"forest";
  return rain?"rain":null;
}
function ambBuild(type){
  var ctx=A.ctx;
  var out=ctx.createGain();out.gain.value=0;out.connect(A.ambBus);
  var nodes=[];
  function layer(fType,freq,gain,lfoHz,lfoDepth){
    var src=ctx.createBufferSource();src.buffer=noiseBuffer();src.loop=true;
    var f=ctx.createBiquadFilter();f.type=fType;f.frequency.value=freq;
    var g=ctx.createGain();g.gain.value=gain;
    src.connect(f);f.connect(g);g.connect(out);src.start(0,Math.random()*1.5);
    nodes.push(src);
    if(lfoHz){
      var lfo=ctx.createOscillator(),lg=ctx.createGain();
      lfo.frequency.value=lfoHz;lg.gain.value=lfoDepth;
      lfo.connect(lg);lg.connect(g.gain);lfo.start();nodes.push(lfo);
    }
    return f;
  }
  if(type==="sea"){layer("lowpass",650,.16,.08,.07);layer("lowpass",420,.12,.061,.05)}
  else if(type==="forest"){layer("highpass",2500,.018,.05,.008)}
  else if(type==="street"){layer("lowpass",500,.07);layer("bandpass",1150,.028,.13,.012)}
  else if(type==="indoor"){layer("lowpass",300,.02)}
  else if(type==="rain"){layer("bandpass",2600,.10);layer("lowpass",800,.07)}
  return {type:type,out:out,nodes:nodes};
}
function ambSync(){
  if(!A.ctx||A.ctx.state!=="running")return;
  var want=ambOn()?ambTypeFor():null;
  if(want===(A.amb?A.amb.type:null))return;
  var now=A.ctx.currentTime;
  if(A.amb){
    var old=A.amb;A.amb=null;
    try{old.out.gain.cancelScheduledValues(now);
      old.out.gain.setValueAtTime(old.out.gain.value,now);
      old.out.gain.linearRampToValueAtTime(0.0001,now+1.2);}catch(e){}
    setTimeout(function(){
      old.nodes.forEach(function(n){try{n.stop()}catch(e){}});
      try{old.out.disconnect()}catch(e){}
    },1500);
  }
  if(want){
    A.amb=ambBuild(want);
    A.amb.out.gain.setValueAtTime(0.0001,now);
    A.amb.out.gain.linearRampToValueAtTime(1,now+1.5);
  }
}
function birdChirp(){
  if(!A.ctx||!A.amb||A.amb.type!=="forest"||!ambOn())return;
  var ctx=A.ctx,t0=ctx.currentTime+0.05,n=2+Math.floor(Math.random()*3);
  for(var i=0;i<n;i++){
    var o=ctx.createOscillator(),g=ctx.createGain();
    var f0=2400+Math.random()*1400;
    o.type="sine";
    o.frequency.setValueAtTime(f0,t0+i*.16);
    o.frequency.exponentialRampToValueAtTime(f0*(1.2+Math.random()*.3),t0+i*.16+.07);
    o.frequency.exponentialRampToValueAtTime(f0*.9,t0+i*.16+.13);
    g.gain.setValueAtTime(0.0001,t0+i*.16);
    g.gain.exponentialRampToValueAtTime(.035,t0+i*.16+.03);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+i*.16+.14);
    var pan=ctx.createStereoPanner?ctx.createStereoPanner():null;
    o.connect(g);
    if(pan){pan.pan.value=Math.random()*1.4-.7;g.connect(pan);pan.connect(A.ambBus)}
    else g.connect(A.ambBus);
    o.start(t0+i*.16);o.stop(t0+i*.16+.16);
  }
}
/* ---------- 設定面板:三開關+音量(角色面板內) ---------- */
function audioSettingsHtml(){
  var s=aSet()||{musicOn:true,musicVol:.5,sfxOn:true,sfxVol:.7,ambOn:true,ambVol:.6};
  function row(ic,label,dim,onId,on,volId,vol){
    return '<div class="row mmAudioRow"><span>'+ic+' '+label+
      '<br><span class="dim">'+dim+'</span></span>'+
      '<span style="display:flex;align-items:center;gap:8px">'+
      '<input type="range" class="volSlider" id="'+volId+'" min="0" max="100" value="'+
      Math.round(vol*100)+'" aria-label="'+label+'音量" style="width:110px;height:44px">'+
      '<button class="buyBtn" id="'+onId+'" style="min-height:44px;min-width:92px">'+
      (on?"✅ 已開啟":"🔇 靜音中")+'</button></span></div>';
  }
  return '<div class="lbl">🎧 聲音設定（而家播緊：'+
    (typeof esc==="function"?esc(window.musicTrackName()):window.musicTrackName())+'）</div>'+
    row("🎵","背景音樂","主題《清晨出發》・皇城《陽光石板路》・香城《海傍晚風》",
      "mmMusicOnBtn",s.musicOn!==false,"mmMusicVol",s.musicVol)+
    row("🔊","音效","攻擊/升級/任務/結婚鐘等效果聲",
      "mmSfxOnBtn",s.sfxOn!==false,"mmSfxVol",s.sfxVol)+
    row("🌊","環境聲","海浪/鳥鳴/街市/雨聲",
      "mmAmbOnBtn",s.ambOn!==false,"mmAmbVol",s.ambVol);
}
function bindAudioSettings(rerender){
  var s=aSet();if(!s)return;
  function bind(onId,key,after){
    var b=document.getElementById(onId);
    if(b)b.addEventListener("click",function(){
      s[key]=s[key]===false?true:false;
      if(typeof saveGame==="function")saveGame();
      window.musicInit();applyBusGains(false);ambSync();
      if(after)after();
      if(rerender)rerender();
      else if(typeof panelChar==="function")panelChar();
    });
  }
  bind("mmMusicOnBtn","musicOn",function(){
    if(typeof musicUiSync==="function")musicUiSync();
    if(s.musicOn!==false)window.sfx("click");
  });
  bind("mmSfxOnBtn","sfxOn",function(){if(s.sfxOn!==false)window.sfx("open")});
  bind("mmAmbOnBtn","ambOn");
  [["mmMusicVol","musicVol"],["mmSfxVol","sfxVol"],["mmAmbVol","ambVol"]].forEach(function(p){
    var el=document.getElementById(p[0]);
    if(el)el.addEventListener("input",function(){
      s[p[1]]=clamp(el.value/100,0,1);
      if(typeof saveGame==="function")saveGame();
      applyBusGains(true);
    });
  });
}
if(typeof panelChar==="function"){
  var _panelChar=panelChar;
  window.panelChar=function(){
    _panelChar();
    try{
      var body=document.getElementById("panelBody");
      if(body&&!body.querySelector(".mmAudioRow")){
        var anchor=body.querySelector(".statGrid");
        var wrap=document.createElement("div");
        wrap.innerHTML=audioSettingsHtml();
        if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(wrap,anchor);
        else body.appendChild(wrap);
        bindAudioSettings();
      }
    }catch(e){}
  };
}
/* 專屬聲音設定面板:915×425 一屏三行,唔使捲角色面板 */
window.panelAudio=function(){
  if(typeof openPanel!=="function")return;
  openPanel("audio",'<h2>🎧 聲音設定</h2>'+audioSettingsHtml()+
    '<div class="note">三個開關分開:關音樂唔影響音效/環境,全部關晒先係真靜音(結婚鐘都唔響)。</div>');
  bindAudioSettings(window.panelAudio);
};
if(typeof showPanel==="function"){
  var _showPanel=showPanel;
  window.showPanel=function(name){
    if(name==="audio")return window.panelAudio();
    return _showPanel(name);
  };
}
/* ---------- hooks ---------- */
document.addEventListener("pointerdown",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(t.closest("#atkBtn"))window.sfx("hit");
  else if(t.closest("#dodgeBtn"))window.sfx("dodge");
  else if(t.closest(".skillBtn"))window.sfx("skill");
  else if(t.closest(".menuBtn"))window.sfx("click");
  else if(t.closest("#panelClose"))window.sfx("close");
},true);
document.addEventListener("click",function(){
  /* 跳過/播完宣傳片之後,主題曲先入:唔同宣傳片撞聲 */
  if(typeof started!=="undefined"&&!started&&!trailerBlocking())window.musicInit();
});
/* 路由/環境同步:低頻檢查,唔寫 DOM(防閃爍) */
setInterval(function(){
  try{
    if(typeof started!=="undefined"&&!started){
      if(trailerBlocking()){
        if(A.score&&A.currentId==="theme")stopScore(0.4),A.currentId=null;
        return;
      }
      if(musicOn()&&A.ctx&&A.ctx.state==="running"&&A.currentId!=="theme")
        window.musicSetTrack("theme");
      return;
    }
    if(!A.ctx||A.ctx.state!=="running")return;
    var want=desiredTrack();
    if(want!==A.currentId)window.musicSetTrack(want);
    ambSync();
    if(Math.random()<0.18)birdChirp();
  }catch(e){}
},700);
window.__MM_AUDIO__={version:"v29.7測試版",
  current:function(){return A.currentId},
  desired:desiredTrack,
  trackName:window.musicTrackName,
  ctxState:function(){return A.ctx?A.ctx.state:"none"},
  buses:function(){return A.ctx?{music:A.musicBus.gain.value,sfx:A.sfxBus.gain.value,
    amb:A.ambBus.gain.value}:null},
  scorePlaying:function(){return !!A.score},
  ambType:function(){return A.amb?A.amb.type:null},
  settings:function(){return aSet()},
  sfx:window.sfx};
})();
