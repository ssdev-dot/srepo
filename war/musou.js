"use strict";
/* 夢夢戰爭Online Q版無雙測試版:1武將/1地圖/1據點/1敵將,同屏上限60 */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const dist2=(a,b)=>{const dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
let seed=20261222; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
const ART=window.WAR_ART_DATA||{portraits:{},units:{}};
const imgs={};
function loadImg(key,src){const i=new Image();i.src=src||"";imgs[key]=i;return i}
loadImg("heroP",ART.portraits["趙雲"]);loadImg("heroU",ART.units["趙雲"]);
loadImg("bossP",ART.portraits["張角"]);loadImg("bossU",ART.units["張角"]);
$("hero-img").src=ART.portraits["趙雲"]||"";
$("cutin-img").src=ART.portraits["趙雲"]||"";

/* save:新key,舊存檔唔郁,只讀軍資做紀念加成顯示 */
const SAVE_KEY="mengmeng-war-musou-save-v1",OLD_KEY="mengmeng-war-online-save-v1";
let save={best:null,wins:0,plays:0,sound:true,shake:true};
try{const r=localStorage.getItem(SAVE_KEY);if(r)save=Object.assign(save,JSON.parse(r));}catch(e){}
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save));}catch(e){}}
$("sound-btn").textContent="音效："+(save.sound?"開":"關");
$("sound-btn").onclick=()=>{save.sound=!save.sound;persist();$("sound-btn").textContent="音效："+(save.sound?"開":"關");if(!save.sound)Audio.stop();};
async function goLandscape(){const note=$("rotate-note");if(note)note.textContent="正在切換橫向…";
 try{await document.documentElement.requestFullscreen();}catch(e){}
 try{await screen.orientation.lock("landscape");if(note)note.textContent="";}
 catch(e){if(note)note.textContent="呢個瀏覽器唔俾自動轉，請手動橫置手機";}}
$("fs-btn").onclick=goLandscape;
$("rotate-btn").onclick=goLandscape;

/* audio:WebAudio程序化鼓+五聲音階,首次點按啟動 */
const Audio={ctx:null,timer:null,step:0,
 ensure(){if(this.ctx||!save.sound)return;try{this.ctx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return}
  const notes=[262,294,330,392,440,523,587,659];
  this.timer=setInterval(()=>{if(!G.running||G.paused||!save.sound)return;const t=this.ctx.currentTime;
   if(this.step%2===0)this.drum(t,this.step%8===0?90:65,.12);
   if(this.step%2===0)this.pluck(t,notes[(this.step*3)%notes.length]*(G.boss?1.5:1),.07);
   this.step++;},240);},
 drum(t,f,v){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type="sine";
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(38,t+.16);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+.2);},
 pluck(t,f,v){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type="triangle";o.frequency.value=f;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+.34);},
 sfx(kind){if(!this.ctx||!save.sound)return;const now=performance.now();this._last=this._last||{};if(kind==="hit"||kind==="kill"){if(now-(this._last[kind]||0)<70)return;this._last[kind]=now;}const t=this.ctx.currentTime;
  if(kind==="hit")this.pluck(t,180+Math.random()*120,.05);
  else if(kind==="kill")this.drum(t,140,.1);
  else if(kind==="hurt")this.pluck(t,110,.09);
  else if(kind==="musou"){this.drum(t,70,.22);[523,659,784,1046].forEach((f,i)=>this.pluck(t+i*.07,f,.1));}
  else if(kind==="capture"){[392,523,659].forEach((f,i)=>this.pluck(t+i*.09,f,.1));}
  else if(kind==="win"){[523,659,784,1046,1318].forEach((f,i)=>this.pluck(t+i*.13,f,.11));}
  else if(kind==="lose"){[392,330,262,196].forEach((f,i)=>this.pluck(t+i*.16,f,.1));}},
 stop(){if(this.timer){clearInterval(this.timer);this.timer=null;}}};

/* world */
const W=1700,H=1050;
const TYPES={
 blade:{hp:34,spd:96,dmg:5,range:44,cd:1.45,color:"#d8a028",dark:"#8a5f10",label:"刀兵"},
 spear:{hp:46,spd:80,dmg:7,range:62,cd:1.85,color:"#c47b20",dark:"#7a4a0e",label:"槍兵"},
 bow:{hp:26,spd:84,dmg:6,range:300,cd:2.5,color:"#b85c1e",dark:"#6e360d",label:"弓兵"},
 shield:{hp:95,spd:58,dmg:7,range:46,cd:2.0,color:"#9c6b1c",dark:"#5c3f0c",label:"盾兵"}};
const G={running:false,paused:false,over:false,time:0,limit:240,ko:0,combo:0,comboT:0,maxCombo:0,
 enemies:[],parts:[],dmgs:[],projs:[],floaters:[],cap:60,lowPerf:false,spawned:0,budget:210,
 boss:null,bossSpawned:false,baseCaptured:false,shakeT:0,hitstop:0,fps:0,frameMs:16,slowFrames:0,
 cam:{x:0,y:0},dmgTaken:0};
const P={x:260,y:H/2,vx:0,vy:0,r:24,hp:320,maxhp:320,face:0,spd:252,atkStep:0,atkT:0,atkCd:0,
 chargeCd:0,dodgeCd:0,dodgeT:0,musou:0,invuln:0,hurtT:0,moving:false,walkPh:0};
const BASE={x:1180,y:H/2,r:105,prog:0,captured:false,name:"營門據點"};
const keys={};const joy={active:false,dx:0,dy:0,id:null};

function toast(msg,ms){const t=$("toast");t.textContent=msg;t.style.opacity=1;
 clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,ms||2400);}
function objective(){ $("objective").innerHTML=G.bossSpawned?
 "🎯 擊敗敵將 <b>張角</b>！":BASE.captured?"🎯 敵將現身中…":
 `🎯 攻下 <b>${BASE.name}</b>（企入旗圈佔領 ${Math.floor(BASE.prog)}%）`;}

/* map prerender */
let mapCv=null;
function buildMap(){mapCv=document.createElement("canvas");mapCv.width=W;mapCv.height=H;
 const c=mapCv.getContext("2d");seed=777;
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#7d9b4e");g.addColorStop(.5,"#93a854");g.addColorStop(1,"#6f8f45");
 c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=0;i<260;i++){c.fillStyle=`rgba(${90+rnd()*60|0},${120+rnd()*50|0},50,${.12+rnd()*.18})`;
  c.beginPath();c.ellipse(rnd()*W,rnd()*H,30+rnd()*110,16+rnd()*50,rnd()*3,0,7);c.fill();}
 /* dirt road west->base->east */
 c.strokeStyle="#c2a06b";c.lineCap="round";
 c.lineWidth=120;c.beginPath();c.moveTo(-40,H/2+90);c.quadraticCurveTo(W*.45,H/2-130,BASE.x,BASE.y);c.stroke();
 c.lineWidth=104;c.beginPath();c.moveTo(BASE.x,BASE.y);c.quadraticCurveTo(W*.82,H/2+80,W+40,H/2-40);c.stroke();
 c.strokeStyle="rgba(150,116,70,.5)";c.lineWidth=3;
 for(let i=0;i<90;i++){const x=rnd()*W;c.beginPath();c.moveTo(x,H/2-160+rnd()*320);c.lineTo(x+24+rnd()*50,H/2-160+rnd()*320);c.stroke();}
 /* camp tents east */
 function tent(x,y,s,col){c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(x,y+16*s,44*s,12*s,0,0,7);c.fill();
  c.fillStyle=col;c.beginPath();c.moveTo(x-46*s,y+16*s);c.lineTo(x,y-44*s);c.lineTo(x+46*s,y+16*s);c.closePath();c.fill();
  c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.moveTo(x,y-44*s);c.lineTo(x+46*s,y+16*s);c.lineTo(x+12*s,y+16*s);c.closePath();c.fill();
  c.fillStyle="#3a2410";c.beginPath();c.moveTo(x-11*s,y+16*s);c.lineTo(x,y-16*s);c.lineTo(x+11*s,y+16*s);c.closePath();c.fill();}
 tent(1420,240,1.15,"#d8b25e");tent(1540,430,1,"#cfa855");tent(1400,820,1.1,"#d8b25e");
 tent(1560,700,.9,"#c9a24e");tent(250,180,.9,"#7d9b6e");tent(180,860,.85,"#7d9b6e");
 /* palisade around base */
 c.strokeStyle="#6e4a22";c.lineWidth=9;
 for(let a=0;a<Math.PI*2;a+=.14){if(Math.abs(angDiff(a,Math.PI))<.5)continue;
  const x=BASE.x+Math.cos(a)*150,y=BASE.y+Math.sin(a)*150;
  c.beginPath();c.moveTo(x,y+14);c.lineTo(x,y-20);c.stroke();
  c.fillStyle="#8a5f2c";c.beginPath();c.moveTo(x-6,y-18);c.lineTo(x,y-32);c.lineTo(x+6,y-18);c.closePath();c.fill();}
 /* trees & rocks */
 for(let i=0;i<46;i++){const x=rnd()*W,y=rnd()*H;
  if(Math.hypot(x-BASE.x,y-BASE.y)<210||Math.abs(y-H/2)<105)continue;
  c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(x,y+16,30,9,0,0,7);c.fill();
  c.fillStyle="#5c4020";c.fillRect(x-4,y-6,8,24);
  c.fillStyle=i%3?"#3f6e33":"#4d7d38";
  c.beginPath();c.arc(x,y-26,26,0,7);c.arc(x-20,y-10,19,0,7);c.arc(x+20,y-10,19,0,7);c.fill();
  c.fillStyle="rgba(255,240,180,.18)";c.beginPath();c.arc(x-9,y-34,13,0,7);c.fill();}
 for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H;c.fillStyle="#8d8d84";
  c.beginPath();c.ellipse(x,y,10+rnd()*18,7+rnd()*10,rnd()*3,0,7);c.fill();
  c.fillStyle="rgba(255,255,255,.25)";c.beginPath();c.ellipse(x-4,y-4,7,4,0,0,7);c.fill();}
 /* border */
 c.strokeStyle="rgba(60,40,16,.8)";c.lineWidth=14;c.strokeRect(0,0,W,H);
}

/* spawning */
function spawnEnemy(type,x,y,scale){const t=TYPES[type];scale=scale||1;
 G.enemies.push({type,x,y,vx:0,vy:0,r:type==="shield"?22:19,hp:t.hp*scale,maxhp:t.hp*scale,
  spd:t.spd*(0.88+Math.random()*.24),dmg:t.dmg*scale,range:t.range,cdMax:t.cd,cd:Math.random()*.8,
  face:Math.PI,state:"seek",teleT:0,atkT:0,stun:0,flash:0,walkPh:Math.random()*7,slot:Math.random()*Math.PI*2,
  kbx:0,kby:0,dead:false});G.spawned++;}
function spawnWave(n,aroundBase){for(let i=0;i<n;i++){if(G.enemies.length>=G.cap||G.spawned>=G.budget)return;
 const roll=Math.random(),type=roll<.42?"blade":roll<.68?"spear":roll<.86?"bow":"shield";
 let x,y;if(aroundBase){const a=Math.random()*Math.PI*2,r=190+Math.random()*170;
   x=clamp(BASE.x+Math.cos(a)*r,50,W-50);y=clamp(BASE.y+Math.sin(a)*r,50,H-50);}
 else{const a=Math.random()*Math.PI*2,r=430+Math.random()*260;
   x=clamp(P.x+Math.cos(a)*r,50,W-50);y=clamp(P.y+Math.sin(a)*r,50,H-50);}
 spawnEnemy(type,x,y,1+G.time/420);}}
function spawnBoss(){G.bossSpawned=true;
 G.boss={x:BASE.x+330,y:BASE.y,vx:0,vy:0,r:34,hp:2600,maxhp:2600,spd:118,dmg:22,face:Math.PI,
  cd:1.2,state:"seek",teleT:0,atkKind:"",stun:0,flash:0,walkPh:0,kbx:0,kby:0,enraged:false,dead:false};
 $("boss-wrap").style.display="block";toast("⚔ 敵將張角現身！擊敗佢！",3000);objective();
 for(let i=0;i<10;i++)spawnEnemy(i%3?"blade":"spear",G.boss.x+Math.cos(i)*90,G.boss.y+Math.sin(i)*90,1.15);}

/* combat helpers */
function burst(x,y,n,col,spd,life,size){const capN=G.lowPerf?Math.ceil(n/2):n;
 for(let i=0;i<capN;i++){if(G.parts.length>260)break;const a=Math.random()*Math.PI*2,s=(0.3+Math.random()*.7)*spd;
  G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,t:0,life:life*(0.6+Math.random()*.7),col,size:size*(0.6+Math.random()*.9)});}}
function dmgNum(x,y,val,col,big){if(G.dmgs.length>36)G.dmgs.shift();
 G.dmgs.push({x:x+(Math.random()*24-12),y:y-30,vy:-72,t:0,val:Math.round(val),col:col||"#fff",big:!!big});}
function addCombo(n){G.combo+=n;G.comboT=3;G.maxCombo=Math.max(G.maxCombo,G.combo);
 $("combo").textContent=G.combo>=5?G.combo+" 連擊！":"";}
function gainMusou(v){P.musou=clamp(P.musou+v,0,100);
 $("btn-musou").style.display=P.musou>=100?"block":"none";}
function hitEnemy(e,dmg,ang,kb){if(e.dead)return;
 let blocked=false;
 if(e.type==="shield"&&Math.abs(angDiff(ang,e.face+Math.PI))<1.0&&Math.random()<.75){dmg*=.25;blocked=true;}
 e.hp-=dmg;e.flash=.12;e.kbx+=Math.cos(ang)*kb;e.kby+=Math.sin(ang)*kb;
 dmgNum(e.x,e.y,dmg,blocked?"#bcd6ff":"#ffe9a8",dmg>=60);
 burst(e.x,e.y-14,blocked?3:6,blocked?"#bcd6ff":"#ffd24d",170,.35,3.4);
 addCombo(1);gainMusou(1.1);Audio.sfx("hit");
 if(e.hp<=0)killEnemy(e);}
function killEnemy(e){e.dead=true;G.ko++;gainMusou(2.2);Audio.sfx("kill");
 burst(e.x,e.y-12,16,TYPES[e.type].color,240,.55,4.4);
 burst(e.x,e.y-12,8,"#fff3cf",150,.4,3);
 if(Math.random()<.05&&P.hp<P.maxhp){P.hp=clamp(P.hp+16,0,P.maxhp);
  G.floaters.push({x:e.x,y:e.y-40,t:0,text:"+16 體力",col:"#8dff8a"});}
 $("ko-num").textContent=G.ko;}
function hitBoss(dmg,ang,kb){const b=G.boss;if(!b||b.dead)return;
 b.hp-=dmg;b.flash=.12;b.kbx+=Math.cos(ang)*kb*.25;b.kby+=Math.sin(ang)*kb*.25;
 dmgNum(b.x,b.y,dmg,"#ffd98a",dmg>=60);burst(b.x,b.y-20,7,"#ffb26b",190,.4,4);
 addCombo(1);gainMusou(1.4);Audio.sfx("hit");
 $("boss-fill").style.width=clamp(b.hp/b.maxhp*100,0,100)+"%";
 if(!b.enraged&&b.hp<b.maxhp*.35){b.enraged=true;b.spd=148;b.dmg=28;toast("🔥 張角怒髮衝冠，攻勢加快！");}
 if(b.hp<=0){b.dead=true;G.ko++;$("ko-num").textContent=G.ko;
  burst(b.x,b.y-20,60,"#ffe95e",360,.9,5.5);endBattle(true,"張角敗走，黃巾營寨攻破！");}}
function hurtPlayer(dmg,ang){if(P.invuln>0||P.dodgeT>0||G.over)return;
 P.hp-=dmg;G.dmgTaken+=dmg;P.hurtT=.25;P.invuln=.45;G.combo=0;$("combo").textContent="";
 P.vx+=Math.cos(ang)*190;P.vy+=Math.sin(ang)*190;Audio.sfx("hurt");
 burst(P.x,P.y-18,10,"#ff7a5e",200,.4,4);
 if(save.shake)G.shakeT=Math.max(G.shakeT,.22);
 if(P.hp<=0){P.hp=0;endBattle(false,"趙雲力戰倒下…再整旗鼓！");}}
function nearestEnemy(maxD){let best=null,bd=maxD*maxD;
 for(const e of G.enemies){if(e.dead)continue;const d=dist2(P,e);if(d<bd){bd=d;best=e;}}
 if(G.boss&&!G.boss.dead){const d=dist2(P,G.boss);if(d<bd)best=G.boss;}
 return best;}
function sectorHit(range,arc,dmg,kb){const near=nearestEnemy(300);
 if(near)P.face=Math.atan2(near.y-P.y,near.x-P.x);
 let hits=0;
 for(const e of G.enemies){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);
  if(d<range+e.r&&Math.abs(angDiff(Math.atan2(e.y-P.y,e.x-P.x),P.face))<arc){
   hitEnemy(e,dmg*(0.9+Math.random()*.25),P.face,kb);hits++;}}
 if(G.boss&&!G.boss.dead){const b=G.boss,d=Math.hypot(b.x-P.x,b.y-P.y);
  if(d<range+b.r+14&&Math.abs(angDiff(Math.atan2(b.y-P.y,b.x-P.x),P.face))<arc){
   hitBoss(dmg*(0.9+Math.random()*.25),P.face,kb);hits++;}}
 return hits;}
let slashes=[];
function doAttack(){if(P.atkCd>0||G.paused||G.over)return;
 P.atkStep=(P.atkStep+1)%4;P.atkT=.24;P.atkCd=.30;
 const fin=P.atkStep===3;
 slashes.push({x:P.x,y:P.y,ang:P.face,t:0,life:.22,range:fin?150:118,arc:fin?2.5:1.9,col:fin?"#ffe95e":"#bfe3ff"});
 const hits=sectorHit(fin?150:118,fin?1.25:.95,fin?46:30,fin?340:210);
 if(hits>0)G.hitstop=Math.max(G.hitstop,fin?.055:.03);
 Audio.sfx("hit");}
function doCharge(){if(P.chargeCd>0||G.paused||G.over)return;
 P.chargeCd=5;P.atkT=.4;
 const near=nearestEnemy(360);if(near)P.face=Math.atan2(near.y-P.y,near.x-P.x);
 slashes.push({x:P.x,y:P.y,ang:P.face,t:0,life:.34,range:215,arc:2.4,col:"#7db8ff"});
 sectorHit(215,1.2,78,430);burst(P.x+Math.cos(P.face)*70,P.y+Math.sin(P.face)*70-16,22,"#7db8ff",300,.5,4.6);
 if(save.shake)G.shakeT=Math.max(G.shakeT,.16);Audio.sfx("kill");}
function doDodge(){if(P.dodgeCd>0||G.paused||G.over)return;
 P.dodgeCd=1.6;P.dodgeT=.30;
 const mv=moveVec();const a=(mv.x||mv.y)?Math.atan2(mv.y,mv.x):P.face;
 P.face=a;P.vx=Math.cos(a)*720;P.vy=Math.sin(a)*720;
 burst(P.x,P.y-8,10,"#cfe8ff",140,.35,3.6);}
function doMusou(){if(P.musou<100||G.paused||G.over)return;
 P.musou=0;$("btn-musou").style.display="none";
 const ci=$("cutin");ci.classList.add("on");setTimeout(()=>ci.classList.remove("on"),950);
 Audio.sfx("musou");if(save.shake)G.shakeT=.5;G.hitstop=.12;
 setTimeout(()=>{if(!G.running)return;
  slashes.push({x:P.x,y:P.y,ang:P.face,t:0,life:.5,range:330,arc:Math.PI*2,col:"#ffe95e"});
  for(const e of G.enemies){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);
   if(d<330)hitEnemy(e,150,Math.atan2(e.y-P.y,e.x-P.x),560);}
  if(G.boss&&!G.boss.dead&&Math.hypot(G.boss.x-P.x,G.boss.y-P.y)<370)
   hitBoss(260,Math.atan2(G.boss.y-P.y,G.boss.x-P.x),300);
  burst(P.x,P.y-20,70,"#ffe95e",460,.85,5.4);
  burst(P.x,P.y-20,40,"#7db8ff",340,.7,4.4);},420);}
function moveVec(){let x=0,y=0;
 if(keys.a||keys.arrowleft)x-=1;if(keys.d||keys.arrowright)x+=1;
 if(keys.w||keys.arrowup)y-=1;if(keys.s||keys.arrowdown)y+=1;
 if(joy.active&&(joy.dx||joy.dy)){x=joy.dx;y=joy.dy;}
 const m=Math.hypot(x,y);if(m>1){x/=m;y/=m;}
 return{x,y};}

/* update */
function update(dt){G.time+=dt;
 const remain=G.limit-G.time;
 $("timer").textContent=Math.max(0,Math.floor(remain/60))+":"+String(Math.max(0,Math.floor(remain%60))).padStart(2,"0");
 if(remain<=0&&!G.over){endBattle(false,"時限已到，鳴金收兵。");return;}
 /* player */
 P.atkCd-=dt;P.chargeCd-=dt;P.dodgeCd-=dt;P.invuln-=dt;P.hurtT-=dt;P.atkT-=dt;
 if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0){G.combo=0;$("combo").textContent="";}}
 const mv=moveVec();P.moving=!!(mv.x||mv.y);
 if(P.dodgeT>0){P.dodgeT-=dt;}
 else if(P.moving){P.face=Math.atan2(mv.y,mv.x);
  const sp=P.spd*(P.atkT>0?.45:1);
  P.vx=lerp(P.vx,mv.x*sp,1-Math.pow(.0001,dt));P.vy=lerp(P.vy,mv.y*sp,1-Math.pow(.0001,dt));
  P.walkPh+=dt*11;}
 else{P.vx*=Math.pow(.00001,dt);P.vy*=Math.pow(.00001,dt);}
 P.x=clamp(P.x+P.vx*dt,36,W-36);P.y=clamp(P.y+P.vy*dt,46,H-30);
 /* base capture */
 if(!BASE.captured){const inside=Math.hypot(P.x-BASE.x,P.y-BASE.y)<BASE.r;
  const guards=G.enemies.filter(e=>!e.dead&&Math.hypot(e.x-BASE.x,e.y-BASE.y)<BASE.r+30).length;
  if(inside){BASE.prog=clamp(BASE.prog+dt*(guards>4?7.5:13),0,100);
   if(Math.random()<dt*8)burst(BASE.x+(Math.random()*120-60),BASE.y-40,2,"#ffd24d",80,.6,3.4);
   objective();
   if(BASE.prog>=100){BASE.captured=true;G.baseCaptured=true;Audio.sfx("capture");
    toast("🏳 營門據點攻下！",2800);burst(BASE.x,BASE.y-50,46,"#ffd24d",320,.9,5);
    P.hp=clamp(P.hp+50,0,P.maxhp);gainMusou(35);
    setTimeout(()=>{if(G.running&&!G.over)spawnBoss();},1600);objective();}}}
 /* waves:維持壓力,總預算有限 */
 const alive=G.enemies.filter(e=>!e.dead).length;
 const want=BASE.captured?34:Math.min(52,26+G.time*.14);
 if(alive<Math.min(G.cap,want)&&G.spawned<G.budget){
  G._waveT=(G._waveT||0)-dt;
  if(G._waveT<=0){G._waveT=1.1;spawnWave(Math.min(8,Math.ceil(want-alive)),!BASE.captured&&Math.random()<.6);}}
 /* enemies */
 for(const e of G.enemies){if(e.dead)continue;
  e.flash-=dt;e.cd-=dt;
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  e.face=Math.atan2(dy,dx);
  if(e.state==="tele"){e.teleT-=dt;
   if(e.teleT<=0){e.state="seek";e.cd=e.cdMax*(0.85+Math.random()*.4);
    if(e.type==="bow"){G.projs.push({x:e.x,y:e.y-18,vx:dx/d*330,vy:dy/d*330,t:0,dmg:e.dmg});}
    else if(d<e.range+34)hurtPlayer(e.dmg,e.face);}}
  else{
   const wantD=e.type==="bow"?250:e.range*.82;
   let mx=0,my=0;
   if(d>wantD+8){mx=dx/d;my=dy/d;}
   else if(e.type==="bow"&&d<170){mx=-dx/d;my=-dy/d;}
   /* surround slot drift */
   mx+=Math.cos(e.slot+G.time*.25)*.22;my+=Math.sin(e.slot+G.time*.25)*.22;
   const mm=Math.hypot(mx,my)||1;
   e.x+=(mx/mm*e.spd+e.kbx)*dt;e.y+=(my/mm*e.spd+e.kby)*dt;
   e.walkPh+=dt*9;
   if(e.cd<=0&&d<(e.type==="bow"?e.range:e.range+16)){e.state="tele";e.teleT=e.type==="bow"?.5:.42;}}
  e.kbx*=Math.pow(.001,dt);e.kby*=Math.pow(.001,dt);
  e.x=clamp(e.x,30,W-30);e.y=clamp(e.y,42,H-26);}
 /* separation (cheap,cap60) */
 const es=G.enemies;
 for(let i=0;i<es.length;i++){const a=es[i];if(a.dead)continue;
  for(let j=i+1;j<es.length;j++){const b=es[j];if(b.dead)continue;
   const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;
   if(d2>0&&d2<1296){const d=Math.sqrt(d2),push=(36-d)/d*.5;
    a.x-=dx*push;a.y-=dy*push;b.x+=dx*push;b.y+=dy*push;}}}
 G.enemies=G.enemies.filter(e=>!e.dead);
 /* boss */
 const b=G.boss;
 if(b&&!b.dead){b.flash-=dt;b.cd-=dt;
  const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy)||1;b.face=Math.atan2(dy,dx);
  if(b.state==="tele"){b.teleT-=dt;
   if(b.teleT<=0){b.state="seek";b.cd=b.enraged?1.5:2.1;
    if(b.atkKind==="slam"){burst(b.x,b.y,34,"#ffb26b",330,.6,5);
     if(d<175)hurtPlayer(b.dmg+8,b.face);if(save.shake)G.shakeT=Math.max(G.shakeT,.3);}
    else{b.vx=dx/d*640;b.vy=dy/d*640;b.state="charge";b.teleT=.42;}}}
  else if(b.state==="charge"){b.teleT-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
   burst(b.x,b.y-10,2,"#ffd24d",90,.35,3.6);
   if(d<62)hurtPlayer(b.dmg,b.face);
   if(b.teleT<=0)b.state="seek";}
  else{if(d>96){b.x+=dx/d*b.spd*dt;b.y+=dy/d*b.spd*dt;b.walkPh+=dt*8;}
   if(b.cd<=0&&d<330){b.state="tele";b.teleT=.62;b.atkKind=d<180?"slam":"charge";}}
  b.x=clamp(b.x+b.kbx*dt,40,W-40);b.y=clamp(b.y+b.kby*dt,52,H-34);
  b.kbx*=Math.pow(.001,dt);b.kby*=Math.pow(.001,dt);}
 /* projectiles */
 for(const pr of G.projs){pr.t+=dt;pr.x+=pr.vx*dt;pr.y+=pr.vy*dt;
  if(Math.hypot(pr.x-P.x,pr.y-(P.y-18))<26){hurtPlayer(pr.dmg,Math.atan2(pr.vy,pr.vx));pr.t=9;}}
 G.projs=G.projs.filter(p=>p.t<2.2&&p.x>0&&p.x<W&&p.y>0&&p.y<H);
 /* fx */
 for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;}
 G.parts=G.parts.filter(p=>p.t<p.life);
 for(const d of G.dmgs){d.t+=dt;d.y+=d.vy*dt;d.vy*=.92;}
 G.dmgs=G.dmgs.filter(d=>d.t<.75);
 for(const f of G.floaters){f.t+=dt;f.y-=34*dt;}
 G.floaters=G.floaters.filter(f=>f.t<1.2);
 for(const s of slashes)s.t+=dt;
 slashes=slashes.filter(s=>s.t<s.life);
 /* hud (throttled) */
 G._hudT=(G._hudT||0)-dt;
 if(G._hudT<=0){G._hudT=.12;
 $("hp-fill").style.width=clamp(P.hp/P.maxhp*100,0,100)+"%";
 $("hp-num").textContent=Math.ceil(P.hp)+" / "+P.maxhp;
 $("musou-fill").style.width=P.musou+"%";
 cdTag($("btn-charge"),P.chargeCd);cdTag($("btn-dodge"),P.dodgeCd);}
 /* camera */
 const cv=$("cv");
 G.cam.x=clamp(P.x-cv.clientWidth/2,0,Math.max(0,W-cv.clientWidth));
 G.cam.y=clamp(P.y-cv.clientHeight/2,0,Math.max(0,H-cv.clientHeight));}
function cdTag(btn,cd){const el=btn.querySelector(".cd");
 if(cd>0){el.style.display="flex";el.textContent=cd.toFixed(1);}else el.style.display="none";}

/* drawing */
const cv=$("cv"),ctx=cv.getContext("2d"),mm=$("minimap"),mmx=mm.getContext("2d");
function resize(){const dpr=Math.min(devicePixelRatio||1,2);
 cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
addEventListener("resize",resize);resize();
function paintSoldier(c,type,frame,flash,tele){const t=TYPES[type];
 const bob=frame?3:0;
 c.save();
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(0,4,19,7,0,0,7);c.fill();
 c.translate(0,-bob);
 
 /* legs */
 c.strokeStyle=flash?"#fff":t.dark;c.lineWidth=6;c.lineCap="round";
 const lp=frame?8:-8;
 c.beginPath();c.moveTo(0,-16);c.lineTo(lp,-1);c.moveTo(0,-16);c.lineTo(-lp,-1);c.stroke();
 /* body */
 c.fillStyle=flash?"#ffffff":t.color;
 c.beginPath();c.ellipse(0,-28,15,17,0,0,7);c.fill();
 c.fillStyle=flash?"#fff":t.dark;c.fillRect(-15,-24,30,6);
 /* head+helmet */
 c.fillStyle=flash?"#fff":"#ffd9b0";c.beginPath();c.arc(0,-52,12.5,0,7);c.fill();
 c.fillStyle=flash?"#fff":t.dark;c.beginPath();c.arc(0,-56,13,Math.PI,0);c.fill();
 c.fillRect(-13,-58,26,5);
 c.fillStyle="#e8c33c";c.beginPath();c.arc(0,-68,4.5,0,7);c.fill();
 c.fillStyle="#33241a";c.beginPath();c.arc(4.5,-51,1.9,0,7);c.fill();
 /* weapon / telegraph pose */
 
 c.strokeStyle="#5c4020";c.lineWidth=3.4;
 if(type==="blade"){c.save();c.translate(13,-32);c.rotate(tele?-2.1:-.5);
  c.strokeStyle="#dfe6ee";c.lineWidth=4.6;c.beginPath();c.moveTo(0,0);c.lineTo(24,-8);c.stroke();c.restore();}
 else if(type==="spear"){c.save();c.translate(11,-30);c.rotate(tele?.16:-.08);
  c.beginPath();c.moveTo(-14,4);c.lineTo(38,-6);c.stroke();
  c.fillStyle="#dfe6ee";c.beginPath();c.moveTo(38,-6);c.lineTo(50,-9);c.lineTo(40,1);c.closePath();c.fill();c.restore();}
 else if(type==="bow"){c.strokeStyle="#6e4a22";c.lineWidth=3.2;
  c.beginPath();c.arc(16,-34,15,-1.25,1.25);c.stroke();
  c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=1.3;
  c.beginPath();c.moveTo(16+Math.cos(-1.25)*15,-34+Math.sin(-1.25)*15);
  c.lineTo(16+Math.cos(1.25)*15,-34+Math.sin(1.25)*15);c.stroke();}
 else{/* shield front */
  c.fillStyle=flash?"#fff":"#7a5a24";c.beginPath();c.ellipse(17,-30,10,21,0,0,7);c.fill();
  c.strokeStyle="#e8c33c";c.lineWidth=2.4;c.stroke();
  c.fillStyle="#e8c33c";c.beginPath();c.arc(17,-30,4.4,0,7);c.fill();}
 c.restore();
}
const soldierCache={};
function soldierSprite(type,frame,flash,tele){
 const key=type+frame+(flash?1:0)+(tele?1:0);
 if(!soldierCache[key]){const cv2=document.createElement("canvas");cv2.width=120;cv2.height=124;
  const c2=cv2.getContext("2d");c2.translate(48,96);paintSoldier(c2,type,frame,flash,tele);
  soldierCache[key]=cv2;}
 return soldierCache[key];}
function drawSoldier(c,e){
 const frame=Math.sin(e.walkPh)>0?1:0,tele=e.state==="tele";
 const img=soldierSprite(e.type,frame,e.flash>0,tele);
 c.save();c.translate(e.x,e.y);
 if(Math.cos(e.face)<0)c.scale(-1,1);
 c.drawImage(img,-48,-96);c.restore();
 if(tele){c.strokeStyle="rgba(255,70,40,.85)";c.lineWidth=2.6;
  c.beginPath();c.arc(e.x,e.y-30,27+Math.sin(G.time*22)*3,0,7);c.stroke();}
 if(e.hp<e.maxhp){c.fillStyle="rgba(0,0,0,.5)";c.fillRect(e.x-17,e.y-82,34,5);
  c.fillStyle="#ffcf4d";c.fillRect(e.x-17,e.y-82,34*clamp(e.hp/e.maxhp,0,1),5);}}
function drawGeneral(c,x,y,img,face,walkPh,flash,scale,label,col){
 const bob=Math.abs(Math.sin(walkPh))*4,flip=Math.cos(face)<0?-1:1;
 c.save();c.translate(x,y);
 c.fillStyle="rgba(0,0,0,.32)";c.beginPath();c.ellipse(0,5,26*scale,9*scale,0,0,7);c.fill();
 c.scale(flip*scale,scale);c.translate(0,-bob);
 if(img&&img.complete&&img.naturalWidth){
  if(flash)c.filter="brightness(2.4) saturate(.3)";
  c.drawImage(img,-42,-96,84,96);c.filter="none";}
 else{c.fillStyle=col;c.beginPath();c.ellipse(0,-42,24,32,0,0,7);c.fill();
  c.fillStyle="#ffd9b0";c.beginPath();c.arc(0,-86,19,0,7);c.fill();}
 c.restore();
 if(label){c.font="700 13px sans-serif";c.textAlign="center";
  c.fillStyle="rgba(0,0,0,.55)";const w=c.measureText(label).width+14;
  c.beginPath();c.roundRect(x-w/2,y-118*scale,w,19,9);c.fill();
  c.fillStyle="#ffe9bd";c.fillText(label,x,y-104*scale);}}
function draw(){const vw=cv.clientWidth,vh=cv.clientHeight;
 ctx.clearRect(0,0,vw,vh);
 let sx=0,sy=0;
 if(G.shakeT>0){sx=(Math.random()-.5)*14*G.shakeT*3;sy=(Math.random()-.5)*10*G.shakeT*3;}
 ctx.save();ctx.translate(-G.cam.x+sx,-G.cam.y+sy);
 if(mapCv)ctx.drawImage(mapCv,G.cam.x,G.cam.y,vw,vh,G.cam.x,G.cam.y,vw,vh);
 /* base ring + flag */
 ctx.save();ctx.translate(BASE.x,BASE.y);
 ctx.fillStyle=BASE.captured?"rgba(80,200,110,.20)":"rgba(255,190,60,.16)";
 ctx.beginPath();ctx.arc(0,0,BASE.r,0,7);ctx.fill();
 ctx.strokeStyle=BASE.captured?"#57d95e":"#ffd24d";ctx.lineWidth=3.4;
 ctx.setLineDash([12,9]);ctx.lineDashOffset=-G.time*36;
 ctx.beginPath();ctx.arc(0,0,BASE.r,0,7);ctx.stroke();ctx.setLineDash([]);
 if(!BASE.captured&&BASE.prog>0){ctx.strokeStyle="#57d95e";ctx.lineWidth=7;
  ctx.beginPath();ctx.arc(0,0,BASE.r,-Math.PI/2,-Math.PI/2+BASE.prog/100*Math.PI*2);ctx.stroke();}
 ctx.strokeStyle="#4a2f14";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,-104);ctx.stroke();
 const wave=Math.sin(G.time*6)*5;
 ctx.fillStyle=BASE.captured?"#2e9e57":"#d8a028";
 ctx.beginPath();ctx.moveTo(0,-104);ctx.quadraticCurveTo(34,-98+wave,62,-88+wave);
 ctx.quadraticCurveTo(34,-76+wave,0,-70);ctx.closePath();ctx.fill();
 ctx.fillStyle="#fff7e6";ctx.font="900 25px sans-serif";ctx.textAlign="center";
 ctx.fillText(BASE.captured?"蜀":"黃",28,-80+wave*.6);
 ctx.font="700 14px sans-serif";ctx.fillStyle="rgba(0,0,0,.55)";
 const lw=ctx.measureText(BASE.name).width+16;
 ctx.beginPath();ctx.roundRect(-lw/2,BASE.r+8,lw,21,10);ctx.fill();
 ctx.fillStyle="#ffe9bd";ctx.fillText(BASE.captured?BASE.name+"・已佔領":BASE.name,0,BASE.r+23);
 ctx.restore();
 /* boss telegraph */
 const b=G.boss;
 if(b&&!b.dead&&b.state==="tele"){ctx.fillStyle="rgba(255,60,35,.20)";
  ctx.strokeStyle="rgba(255,80,50,.9)";ctx.lineWidth=3;
  if(b.atkKind==="slam"){ctx.beginPath();ctx.arc(b.x,b.y,175,0,7);ctx.fill();ctx.stroke();}
  else{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.face);
   ctx.fillRect(0,-34,330,68);ctx.strokeRect(0,-34,330,68);ctx.restore();}}
 /* entities sorted by y */
 const ents=[];
 for(const e of G.enemies)ents.push({y:e.y,f:()=>drawSoldier(ctx,e)});
 if(b&&!b.dead)ents.push({y:b.y,f:()=>drawGeneral(ctx,b.x,b.y,imgs.bossU,b.face,b.walkPh,b.flash>0,1.28,"張角","#8a5f10")});
 ents.push({y:P.y,f:()=>{
  if(P.invuln>0&&Math.floor(G.time*18)%2===0)ctx.globalAlpha=.45;
  drawGeneral(ctx,P.x,P.y,imgs.heroU,P.face,P.walkPh,P.hurtT>0,1.12,"趙雲","#2e5aa8");
  ctx.globalAlpha=1;}});
 ents.sort((a,b2)=>a.y-b2.y);for(const e of ents)e.f();
 /* slashes */
 for(const s of slashes){const k=s.t/s.life;
  ctx.save();ctx.translate(s.x,s.y-34);ctx.rotate(s.ang);
  ctx.globalAlpha=(1-k)*.85;ctx.strokeStyle=s.col;ctx.lineCap="round";
  ctx.lineWidth=13*(1-k)+3;
  ctx.beginPath();ctx.arc(0,0,s.range*(0.55+k*.5),-s.arc/2+k*.7,s.arc/2+k*.7);ctx.stroke();
  ctx.globalAlpha=(1-k)*.4;ctx.lineWidth=26*(1-k)+5;
  ctx.beginPath();ctx.arc(0,0,s.range*(0.5+k*.5),-s.arc/2+k*.7,s.arc/2+k*.7);ctx.stroke();
  ctx.restore();}
 ctx.globalAlpha=1;
 /* projectiles */
 ctx.strokeStyle="#3a2a18";ctx.lineWidth=3;ctx.lineCap="round";
 for(const p of G.projs){const a=Math.atan2(p.vy,p.vx);
  ctx.beginPath();ctx.moveTo(p.x-Math.cos(a)*13,p.y-Math.sin(a)*13);ctx.lineTo(p.x,p.y);ctx.stroke();
  ctx.fillStyle="#dfe6ee";ctx.beginPath();ctx.arc(p.x,p.y,3,0,7);ctx.fill();}
 /* particles */
 for(const p of G.parts){ctx.globalAlpha=1-p.t/p.life;ctx.fillStyle=p.col;
  ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,7);ctx.fill();}
 ctx.globalAlpha=1;
 /* damage numbers */
 ctx.textAlign="center";
 for(const d of G.dmgs){ctx.globalAlpha=1-d.t/.75;
  ctx.font=(d.big?"900 21px":"800 15px")+" sans-serif";
  ctx.strokeStyle="rgba(0,0,0,.65)";ctx.lineWidth=3.4;
  ctx.strokeText(d.val,d.x,d.y);ctx.fillStyle=d.col;ctx.fillText(d.val,d.x,d.y);}
 for(const f of G.floaters){ctx.globalAlpha=1-f.t/1.2;ctx.font="800 15px sans-serif";
  ctx.strokeStyle="rgba(0,0,0,.65)";ctx.lineWidth=3.4;
  ctx.strokeText(f.text,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.text,f.x,f.y);}
 ctx.globalAlpha=1;
 ctx.restore();
 /* vignette + hurt flash */
 if(!draw._vg||draw._vw!==vw||draw._vh!==vh){draw._vw=vw;draw._vh=vh;
  const vg=ctx.createRadialGradient(vw/2,vh/2,vh*.55,vw/2,vh/2,vw*.72);
  vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(20,8,2,.38)");draw._vg=vg;}
 ctx.fillStyle=draw._vg;ctx.fillRect(0,0,vw,vh);
 if(P.hurtT>0){ctx.fillStyle=`rgba(220,40,20,${P.hurtT*.55})`;ctx.fillRect(0,0,vw,vh);}
 if((G._mmF=(G._mmF||0)+1)%5===0)drawMinimap();}
function drawMinimap(){const w=mm.width,h=mm.height,sx=w/W,sy=h/H;
 mmx.clearRect(0,0,w,h);mmx.fillStyle="rgba(70,95,45,.85)";mmx.fillRect(0,0,w,h);
 mmx.strokeStyle="#c2a06b";mmx.lineWidth=9;mmx.beginPath();
 mmx.moveTo(0,h*.58);mmx.quadraticCurveTo(w*.45,h*.34,BASE.x*sx,BASE.y*sy);
 mmx.quadraticCurveTo(w*.82,h*.6,w,h*.44);mmx.stroke();
 mmx.fillStyle=BASE.captured?"#57d95e":"#ffd24d";
 mmx.beginPath();mmx.arc(BASE.x*sx,BASE.y*sy,8,0,7);mmx.fill();
 mmx.fillStyle="rgba(255,90,60,.9)";
 for(const e of G.enemies)mmx.fillRect(e.x*sx-2,e.y*sy-2,4,4);
 if(G.boss&&!G.boss.dead){mmx.fillStyle="#ff2e2e";
  mmx.beginPath();mmx.arc(G.boss.x*sx,G.boss.y*sy,8,0,7);mmx.fill();
  mmx.strokeStyle="#fff";mmx.lineWidth=2;mmx.stroke();}
 mmx.fillStyle="#4db2ff";mmx.beginPath();mmx.arc(P.x*sx,P.y*sy,7,0,7);mmx.fill();
 mmx.strokeStyle="#fff";mmx.lineWidth=2.4;mmx.stroke();}

/* flow */
let raf=0,lastT=0;
function loop(t){raf=requestAnimationFrame(loop);
 const rawDt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;
 G.frameMs=lerp(G.frameMs,rawDt*1000,.06);G.fps=1000/Math.max(1,G.frameMs);
 if(G.frameMs>30&&!G.lowPerf){if(++G.slowFrames>150){G.lowPerf=true;G.cap=40;
  toast("效能模式：同屏敵人上限降至 40");}}
 else if(G.frameMs<20)G.slowFrames=Math.max(0,G.slowFrames-2);
 if(G.shakeT>0)G.shakeT-=rawDt;
 if(G.running&&!G.paused&&!G.over){
  let dt=rawDt;
  if(G.hitstop>0){G.hitstop-=rawDt;dt*=.18;}
  update(dt);}
 if(G.running)draw();
 if((loop._f=(loop._f||0)+1)%20===0)$("fps-tag").textContent=G.running?
  `${Math.round(G.fps)} FPS・敵 ${G.enemies.length}/${G.cap}${G.lowPerf?"・效能模式":""}`:"";}
function startBattle(){Audio.ensure();
 Object.assign(G,{running:true,paused:false,over:false,time:0,ko:0,combo:0,comboT:0,maxCombo:0,
  enemies:[],parts:[],dmgs:[],projs:[],floaters:[],cap:60,lowPerf:false,spawned:0,
  boss:null,bossSpawned:false,baseCaptured:false,shakeT:0,hitstop:0,dmgTaken:0,_waveT:0,slowFrames:0});
 slashes=[];
 Object.assign(P,{x:260,y:H/2,vx:0,vy:0,hp:P.maxhp,face:0,atkStep:0,atkT:0,atkCd:0,
  chargeCd:0,dodgeCd:0,dodgeT:0,musou:0,invuln:0,hurtT:0});
 Object.assign(BASE,{prog:0,captured:false});
 seed=20261222;buildMap();
 $("home").classList.remove("on");$("battle").classList.add("on");
 $("result-ov").classList.remove("on");$("pause-ov").classList.remove("on");
 $("boss-wrap").style.display="none";$("btn-musou").style.display="none";
 $("ko-num").textContent="0";$("combo").textContent="";
 spawnWave(24,true);spawnWave(10,false);
 objective();toast("攻下營門據點，逼張角現身！",3000);
 save.plays++;persist();
 cancelAnimationFrame(raf);lastT=performance.now();raf=requestAnimationFrame(loop);}
function endBattle(win,note){if(G.over)return;G.over=true;
 if(win){Audio.sfx("win");save.wins++;}else Audio.sfx("lose");
 const mins=Math.floor(G.time/60),secs=Math.floor(G.time%60);
 let score=G.ko*2+G.maxCombo+(win?260:0)-Math.floor(G.time*.7)-Math.floor(G.dmgTaken*.35);
 const rank=!win?"—":score>=520?"S":score>=420?"A":score>=320?"B":"C";
 if(win&&(!save.best||"SABC".indexOf(rank)<"SABC".indexOf(save.best)))save.best=rank;
 persist();
 $("result-title").textContent=win?"🏆 勝利！":"敗北";
 $("rank-big").textContent=rank;
 $("result-stats").innerHTML=
  `<div>擊破<b>${G.ko}</b></div><div>最高連擊<b>${G.maxCombo}</b></div>`+
  `<div>用時<b>${mins}:${String(secs).padStart(2,"0")}</b></div>`+
  `<div>據點<b>${BASE.captured?"已攻下":"未攻下"}</b></div>`+
  `<div>受傷<b>${Math.round(G.dmgTaken)}</b></div><div>最佳評級<b>${save.best||"—"}</b></div>`;
 $("result-note").textContent=note+(win?" 趙雲一騎當千，測試版核心完成。":"");
 setTimeout(()=>$("result-ov").classList.add("on"),win?900:500);}
function toHome(){G.running=false;cancelAnimationFrame(raf);
 $("battle").classList.remove("on");$("home").classList.add("on");
 $("result-ov").classList.remove("on");$("pause-ov").classList.remove("on");}
$("start-btn").onclick=startBattle;
$("again-btn").onclick=startBattle;
$("home-btn").onclick=toHome;
$("quit-btn").onclick=toHome;
$("pause-btn").onclick=()=>{if(!G.running||G.over)return;G.paused=true;
 $("pause-info").textContent=`擊破 ${G.ko}・最高連擊 ${G.maxCombo}・${BASE.captured?"據點已攻下":"據點佔領 "+Math.floor(BASE.prog)+"%"}`;
 $("pause-ov").classList.add("on");};
$("resume-btn").onclick=()=>{G.paused=false;$("pause-ov").classList.remove("on");};

/* input */
function bindBtn(id,fn){const el=$(id);
 el.addEventListener("pointerdown",e=>{e.preventDefault();Audio.ensure();fn();});}
bindBtn("btn-atk",doAttack);bindBtn("btn-charge",doCharge);
bindBtn("btn-dodge",doDodge);bindBtn("btn-musou",doMusou);
const joyEl=$("joy"),knob=$("joy-knob");
function joyMove(e){const r=joyEl.getBoundingClientRect();
 let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
 const m=Math.hypot(dx,dy),max=r.width/2-8;
 if(m>max){dx*=max/m;dy*=max/m;}
 joy.dx=dx/max;joy.dy=dy/max;
 if(Math.hypot(joy.dx,joy.dy)<.14){joy.dx=0;joy.dy=0;}
 knob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;}
joyEl.addEventListener("pointerdown",e=>{e.preventDefault();Audio.ensure();
 joy.active=true;joy.id=e.pointerId;joyEl.setPointerCapture(e.pointerId);joyMove(e);});
joyEl.addEventListener("pointermove",e=>{if(joy.active&&e.pointerId===joy.id)joyMove(e);});
function joyEnd(e){if(e.pointerId!==joy.id)return;joy.active=false;joy.dx=0;joy.dy=0;
 knob.style.transform="translate(-50%,-50%)";}
joyEl.addEventListener("pointerup",joyEnd);joyEl.addEventListener("pointercancel",joyEnd);
addEventListener("keydown",e=>{const k=e.key.toLowerCase();keys[k]=true;
 if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault();
 if(!G.running||e.repeat)return;Audio.ensure();
 if(k==="j")doAttack();else if(k==="k")doCharge();
 else if(k==="l"||k===" ")doDodge();else if(k==="u")doMusou();});
addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false;});
document.addEventListener("pointerdown",()=>Audio.ensure(),{once:true});
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))
 navigator.serviceWorker.register("sw.js").catch(()=>{});
/* test hooks (not player-visible) */
window.__MUSOU__={G,P,BASE,start:startBattle,attack:doAttack,charge:doCharge,
 dodge:doDodge,musou:doMusou,spawnWave,spawnBoss,
 state:()=>({running:G.running,over:G.over,ko:G.ko,combo:G.combo,maxCombo:G.maxCombo,
  enemies:G.enemies.length,cap:G.cap,spawned:G.spawned,baseProg:BASE.prog,
  baseCaptured:BASE.captured,boss:!!G.boss,bossHp:G.boss?G.boss.hp:null,
  hp:P.hp,musou:P.musou,fps:Math.round(G.fps),frameMs:+G.frameMs.toFixed(1),
  px:Math.round(P.x),py:Math.round(P.y),time:+G.time.toFixed(1)})};
