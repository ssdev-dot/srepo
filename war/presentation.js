"use strict";
/* 夢夢戰爭Online 演出層（2027 標準・程序化階段）
   資產替換點：水水手繪資產到位後，只需填 WAR_ART 對應路徑，
   演出邏輯（動畫、轉場、音效、結算）無需重寫。
   WAR_ART.portraits[武將名]=立繪URL; WAR_ART.units[武將名]=戰場單位URL;
   WAR_ART.ui[名稱]=UI資產URL; WAR_ART.map=天下版圖底圖URL */
/* Q版手繪角色（水水，26人）：立繪600x800、戰場240x240透明WebP；冇圖角色行下面程序圖fallback */
window.WAR_ART={portraits:{"曹操":"art/caocao_portrait.webp","夏侯惇":"art/xiahoudun_portrait.webp","張遼":"art/zhangliao_portrait.webp","郭嘉":"art/guojia_portrait.webp","許褚":"art/xuchu_portrait.webp","于禁":"art/yujin_portrait.webp","劉備":"art/liubei_portrait.webp","關羽":"art/guanyu_portrait.webp","張飛":"art/zhangfei_portrait.webp","諸葛亮":"art/zhugeliang_portrait.webp","趙雲":"art/zhaoyun_portrait.webp","黃忠":"art/huangzhong_portrait.webp","孫權":"art/sunquan_portrait.webp","周瑜":"art/zhouyu_portrait.webp","孫策":"art/sunce_portrait.webp","太史慈":"art/taishici_portrait.webp","呂蒙":"art/lvmeng_portrait.webp","陸遜":"art/luxun_portrait.webp","張角":"art/zhangjiao_portrait.webp","張寶":"art/zhangbao_portrait.webp","張梁":"art/zhangliang_portrait.webp","黃巾力士":"art/huangjinlishi_portrait.webp","黃巾騎兵":"art/huangjinqibing_portrait.webp","黃巾弓手":"art/huangjingongshou_portrait.webp","山賊頭目":"art/shanzeitoumu_portrait.webp","流寇騎兵":"art/liukouqibing_portrait.webp"},units:{"曹操":"art/caocao_battle.webp","夏侯惇":"art/xiahoudun_battle.webp","張遼":"art/zhangliao_battle.webp","郭嘉":"art/guojia_battle.webp","許褚":"art/xuchu_battle.webp","于禁":"art/yujin_battle.webp","劉備":"art/liubei_battle.webp","關羽":"art/guanyu_battle.webp","張飛":"art/zhangfei_battle.webp","諸葛亮":"art/zhugeliang_battle.webp","趙雲":"art/zhaoyun_battle.webp","黃忠":"art/huangzhong_battle.webp","孫權":"art/sunquan_battle.webp","周瑜":"art/zhouyu_battle.webp","孫策":"art/sunce_battle.webp","太史慈":"art/taishici_battle.webp","呂蒙":"art/lvmeng_battle.webp","陸遜":"art/luxun_battle.webp","張角":"art/zhangjiao_battle.webp","張寶":"art/zhangbao_battle.webp","張梁":"art/zhangliang_battle.webp","黃巾力士":"art/huangjinlishi_battle.webp","黃巾騎兵":"art/huangjinqibing_battle.webp","黃巾弓手":"art/huangjingongshou_battle.webp","山賊頭目":"art/shanzeitoumu_battle.webp","流寇騎兵":"art/liukouqibing_battle.webp"},ui:{},map:null};
/* 發佈版用 art-data.js 內嵌 base64 圖（優先），本地冇該檔時用 art/ 路徑 */
if(window.WAR_ART_DATA){Object.assign(window.WAR_ART.portraits,window.WAR_ART_DATA.portraits||{});Object.assign(window.WAR_ART.units,window.WAR_ART_DATA.units||{});}
const $p=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function hashStr(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}

/* ---------- 程序化人物（立繪／單位） ---------- */
const SKIN=["#f2c79b","#e8b184","#f6d3ab","#dda173"];
const HAIR=["#1c1410","#2c1c12","#14100c","#3a2818"];
function weaponSVG(troop,x,y,scale,color){
 const s=scale||1;
 if(troop==="騎兵")return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 L3 -22" stroke="#6b4a26" stroke-width="3"/><path d="M3 -30 L7 -18 L0 -19 Z" fill="#dfe6ee" stroke="#8a97a5"/></g>`;
 if(troop==="弓兵")return `<g transform="translate(${x},${y}) scale(${s})"><path d="M6 -24 Q-8 0 6 24" fill="none" stroke="#6b4a26" stroke-width="3.4"/><path d="M6 -24 L6 24" stroke="#e8e0cc" stroke-width="1.4"/><path d="M-10 0 L10 0" stroke="#8a6a3a" stroke-width="2"/><path d="M10 0 L4 -3 L4 3 Z" fill="#dfe6ee"/></g>`;
 if(troop==="謀士")return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 16 L0 -6" stroke="#6b4a26" stroke-width="3"/><path d="M0 -6 L-15 -24 Q0 -32 15 -24 Z" fill="#f3e5c3" stroke="#a07d2c"/><path d="M0 -6 L-8 -25 M0 -6 L0 -29 M0 -6 L8 -25" stroke="#c9a227" stroke-width="1.2"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 14 L8 -18" stroke="#dfe6ee" stroke-width="4"/><path d="M8 -24 L11 -15 L5 -16 Z" fill="#eef3f8"/><rect x="-7" y="8" width="14" height="4" rx="2" fill="#8a6d2f" transform="rotate(-14)"/></g>`;
}
function portraitSVG(name,troop,color,big){
 if(window.WAR_ART.portraits[name])return `<img class="art-img art-portrait" src="${esc(window.WAR_ART.portraits[name])}" alt="${esc(name)}" decoding="async">`;
 const h=hashStr(name),skin=SKIN[h%4],hair=HAIR[h%4],beard=h%3===0,helm=troop!=="謀士";
 return `<svg class="portrait-svg" viewBox="0 0 120 140" aria-hidden="true">
  <defs><linearGradient id="pg${h%97}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#140d05"/></linearGradient></defs>
  <rect width="120" height="140" fill="url(#pg${h%97})"/>
  <circle cx="60" cy="52" r="40" fill="rgba(255,233,184,.16)"/>
  <path d="M14 140 Q20 96 60 92 Q100 96 106 140 Z" fill="${color}" stroke="#0d0904" stroke-width="2"/>
  <path d="M34 104 L60 122 L86 104 L86 140 L34 140 Z" fill="rgba(0,0,0,.34)"/>
  <path d="M42 98 L60 112 L78 98" fill="none" stroke="#ffd977" stroke-width="3"/>
  <circle cx="60" cy="116" r="7" fill="#c9a227" stroke="#571212" stroke-width="2"/>
  ${weaponSVG(troop,102,86,.9,color)}
  <ellipse cx="60" cy="58" rx="21" ry="25" fill="${skin}"/>
  ${beard?`<path d="M44 66 Q60 96 76 66 Q72 88 60 92 Q48 88 44 66Z" fill="${hair}"/>`:""}
  <path d="M39 52 Q42 28 60 27 Q78 28 81 52 Q70 40 60 41 Q50 40 39 52Z" fill="${hair}"/>
  ${helm?`<path d="M36 46 Q60 18 84 46 L78 50 Q60 34 42 50Z" fill="#3a3f47" stroke="#c9a227" stroke-width="1.6"/><path d="M60 22 L60 8" stroke="#c0271c" stroke-width="5" stroke-linecap="round"/>`
        :`<rect x="42" y="24" width="36" height="12" rx="5" fill="#241708" stroke="#c9a227"/><circle cx="60" cy="20" r="6" fill="#241708" stroke="#c9a227"/>`}
  <circle cx="52" cy="58" r="2.4" fill="#1c1410"/><circle cx="68" cy="58" r="2.4" fill="#1c1410"/>
  <path d="M46 51 L57 49 M63 49 L74 51" stroke="#1c1410" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M54 72 Q60 75 66 72" stroke="#8a4a34" stroke-width="2" fill="none" stroke-linecap="round"/>
  <text x="10" y="132" font-size="21" font-weight="900" fill="rgba(255,233,184,.85)">${esc(name[0])}</text></svg>`;
}
function unitSVG(u){
 if(window.WAR_ART.units[u.name])return `<img class="art-img art-unit" src="${esc(window.WAR_ART.units[u.name])}" alt="${esc(u.name)}" decoding="async">`;
 const h=hashStr(u.name),skin=SKIN[h%4];
 const horse=u.troop==="騎兵"?`<path d="M6 44 Q10 32 24 33 L40 34 Q50 30 54 22 L58 26 Q54 34 48 37 L50 48 L44 48 L41 40 L22 40 L18 48 L12 48 L14 39 Q7 40 6 44Z" fill="#4a3220" stroke="#241708"/><circle cx="55" cy="24" r="1.8" fill="#000"/>`:"";
 const baseY=u.troop==="騎兵"?6:14;
 return `<svg class="unit-svg" viewBox="0 0 64 56" aria-hidden="true">
  <ellipse cx="32" cy="52" rx="20" ry="4" fill="rgba(0,0,0,.4)"/>${horse}
  <g transform="translate(0,${baseY-14})">
   <path d="M22 52 L26 34 L38 34 L42 52 L36 52 L32 42 L28 52Z" fill="#2c2118"/>
   <path d="M20 36 Q22 20 32 19 Q42 20 44 36 L40 40 L24 40Z" fill="${u.color}" stroke="#120c07" stroke-width="1.6"/>
   <path d="M24 24 L40 24 M25 30 L39 30" stroke="rgba(255,217,119,.75)" stroke-width="1.6"/>
   <circle cx="32" cy="14" r="8.5" fill="${skin}"/>
   <path d="M23 13 Q32 3 41 13 L38 15 Q32 9 26 15Z" fill="${u.troop==="謀士"?"#241708":"#3a3f47"}" stroke="#c9a227"/>
   ${u.troop!=="謀士"?`<path d="M32 5 L32 -1" stroke="#c0271c" stroke-width="3.4" stroke-linecap="round"/>`:""}
   <circle cx="29" cy="14" r="1.2" fill="#1c1410"/><circle cx="35" cy="14" r="1.2" fill="#1c1410"/>
  </g>${weaponSVG(u.troop,50,26,.62,u.color)}
  ${u.troop==="步兵"?`<path d="M12 24 L20 21 L20 38 Q16 43 12 38Z" fill="#5a4630" stroke="#c9a227"/>`:""}
 </svg>`;
}

/* ---------- 天下版圖底圖 ---------- */
function mapArtSVG(cities){
 if(window.WAR_ART.map)return `<img class="art-img map-art-img" src="${esc(window.WAR_ART.map)}" alt="">`;
 const W=915,H=379,P=c=>[c.x/100*W,c.y/100*H];
 const byName={};cities.forEach(c=>byName[c.name]=c);
 const roads=[["鄴城","許昌"],["許昌","洛陽"],["洛陽","宛城"],["宛城","荊州"],["荊州","柴桑"],["柴桑","建業"],["合肥","建業"],["許昌","合肥"],["洛陽","漢中"],["漢中","成都"],["成都","荊州"],["宛城","合肥"]];
 const roadPaths=roads.map(r=>{const a=P(byName[r[0]]),b=P(byName[r[1]]);
   const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-14;
   return `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" class="map-road"/>`;}).join("");
 let mtn="";const mClusters=[[90,60],[180,90],[300,55],[250,150],[120,210],[700,60],[820,120],[640,300],[420,320]];
 mClusters.forEach((c,ci)=>{for(let i=0;i<5;i++){const x=c[0]+i*22-44,y=c[1]+((i*37+ci*13)%22)-8,s=13+((i*7+ci)%10);
   mtn+=`<path d="M${x-s} ${y} L${x} ${y-s*1.25} L${x+s} ${y} Z" class="map-mtn"/><path d="M${x-s*.32} ${y-s*.82} L${x} ${y-s*1.25} L${x+s*.32} ${y-s*.82} L${x} ${y-s*.62}Z" class="map-snow"/>`;}});
 let forest="";for(let i=0;i<46;i++){const x=(i*173)%880+18,y=(i*97)%330+24;if(y>300&&x>560)continue;
   forest+=`<g transform="translate(${x},${y})" opacity=".55"><path d="M0 -9 L6 3 L-6 3Z" fill="#4d6b34"/><rect x="-1.4" y="3" width="2.8" height="5" fill="#5a4028"/></g>`;}
 return `<svg id="map-art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <radialGradient id="terrWei" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(46,90,168,.42)"/><stop offset="1" stop-color="rgba(46,90,168,0)"/></radialGradient>
   <radialGradient id="terrShu" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(30,138,76,.42)"/><stop offset="1" stop-color="rgba(30,138,76,0)"/></radialGradient>
   <radialGradient id="terrWu" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(176,51,39,.40)"/><stop offset="1" stop-color="rgba(176,51,39,0)"/></radialGradient>
   <linearGradient id="landG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d6a6"/><stop offset=".55" stop-color="#dbc08a"/><stop offset="1" stop-color="#c3a065"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#landG)"/>
  <ellipse cx="540" cy="95" rx="330" ry="150" fill="url(#terrWei)"/>
  <ellipse cx="170" cy="250" rx="260" ry="150" fill="url(#terrShu)"/>
  <ellipse cx="700" cy="255" rx="280" ry="145" fill="url(#terrWu)"/>
  <path d="M-10 92 C150 60 260 118 420 96 C580 74 700 118 925 84" class="map-river wide"/>
  <path d="M60 330 C220 286 330 322 470 292 C620 260 760 300 925 262" class="map-river"/>
  <path d="M250 379 C300 300 270 230 330 150" class="map-river thin"/>
  ${forest}${mtn}${roadPaths}
  <g class="map-clouds"><ellipse cx="180" cy="52" rx="90" ry="17"/><ellipse cx="560" cy="34" rx="120" ry="15"/><ellipse cx="820" cy="66" rx="80" ry="14"/></g>
  <g class="map-compass" transform="translate(872,42)"><circle r="21"/><path d="M0 -18 L5 0 L0 18 L-5 0Z"/><text y="-25">北</text></g>
 </svg><div class="map-vignette"></div><div class="map-sun"></div>`;
}

/* ---------- 轉場／橫幅／章節卡 ---------- */
let veilTimer=null;
function screenTransition(label){
 const v=$p("veil");if(!v)return;
 v.querySelector(".veil-label").textContent=label||"";
 v.classList.remove("run");void v.offsetWidth;v.classList.add("run");
 clearTimeout(veilTimer);veilTimer=setTimeout(()=>v.classList.remove("run"),620);
}
function turnBanner(text,sub,enemy){
 const b=$p("turn-banner");if(!b)return;
 b.className="show"+(enemy?" enemy":"");
 b.innerHTML=`<div class="tb-main">${esc(text)}</div>${sub?`<div class="tb-sub">${esc(sub)}</div>`:""}`;
 clearTimeout(b._t);b._t=setTimeout(()=>{b.className="";},1150);
 b.onclick=()=>{b.className="";};
}
function chapterCard(chapter,quest,done){
 const c=$p("chapter-card");if(!c){done&&done();return;}
 c.innerHTML=`<div class="cc-inner"><div class="cc-era">${esc(chapter.era)}</div>
  <div class="cc-ch">${esc(chapter.name)}</div><div class="cc-title">${esc(chapter.title)}</div>
  <div class="cc-quest">${esc(quest.name)}・${esc(quest.type)}・${esc(quest.city)}</div>
  <div class="cc-obj">${esc(quest.obj)}</div><div class="cc-skip">點按繼續</div></div>`;
 c.classList.add("on");sfx("gong");
 let finished=false;const fin=()=>{if(finished)return;finished=true;c.classList.remove("on");c.onclick=null;done&&done();};
 c.onclick=fin;setTimeout(fin,1900);
}

/* ---------- 戰場特效 ---------- */
function fxLayer(){return $p("fx-layer");}
function tileCenter(x,y){return [ (x+.5)*100/9, (y+.5)*100/6 ];}
function fxEl(html,x,y,cls,ms){
 const L=fxLayer();if(!L)return null;
 const d=document.createElement("div");d.className="fx "+(cls||"");
 const c=tileCenter(x,y);d.style.left=c[0]+"%";d.style.top=c[1]+"%";d.innerHTML=html;
 L.appendChild(d);setTimeout(()=>d.remove(),ms||900);return d;
}
function fxDamage(u,text,color,big){
 fxEl(`<span class="fx-dmg${big?" big":""}" style="color:${color||"#ffe14d"}">${esc(text)}</span>`,u.x,u.y,"",1050);
}
function fxHit(u){
 const el=document.querySelector(`.unit[data-uid="${u.uid}"]`);
 if(el){el.classList.add("hit-flash");setTimeout(()=>el.classList.remove("hit-flash"),380);}
 fxEl(`<span class="fx-burst"></span>`,u.x,u.y,"",520);
}
function fxDeath(u){
 fxEl(`<div class="fx-ghost">${unitSVG(u)}</div><span class="fx-dmg" style="color:#ff9a8a">潰敗</span>`,u.x,u.y,"",1150);
}
function fxMorale(u,delta){
 fxEl(`<span class="fx-morale" style="color:${delta>0?"#8aff9a":"#ffb84d"}">士氣${delta>0?"▲":"▼"}</span>`,u.x,u.y,"",950);
}
function fxAttack(att,def,isSkill){
 const L=fxLayer();if(!L)return;
 const a=tileCenter(att.x,att.y),b=tileCenter(def.x,def.y);
 const dx=b[0]-a[0],dy=b[1]-a[1],distT=Math.abs(att.x-def.x)+Math.abs(att.y-def.y);
 if(isSkill){
  const kind=att.troop==="弓兵"?"arrows":att.troop==="騎兵"?"charge":att.troop==="謀士"?"fire":"shock";
  turnBanner("【"+att.skill+"】",att.name+" 絕技發動",att.side==="enemy");
  fxEl(`<span class="fx-skill fx-${kind}"></span>`,def.x,def.y,"",1000);
  if(kind==="arrows")for(let i=0;i<5;i++)setTimeout(()=>fxProjectile(att,def,"arrow"),i*70);
  sfx(kind==="fire"?"fire":kind==="arrows"?"arrows":"skill");
 }else if(distT>1){
  fxProjectile(att,def,att.troop==="謀士"?"orb":"arrow");sfx(att.troop==="謀士"?"fire":"arrows");
 }else{
  const el=document.querySelector(`.unit[data-uid="${att.uid}"]`);
  if(el){el.style.setProperty("--lx",(dx*4.2)+"px");el.style.setProperty("--ly",(dy*3.4)+"px");
   el.classList.add("lunge");setTimeout(()=>el.classList.remove("lunge"),420);}
  fxEl(`<span class="fx-slash"></span>`,def.x,def.y,"",460);sfx("slash");
 }
 setTimeout(()=>fxHit(def),distT>1?230:170);
}
function fxProjectile(att,def,kind){
 const L=fxLayer();if(!L)return;
 const a=tileCenter(att.x,att.y),b=tileCenter(def.x,def.y);
 const d=document.createElement("div");d.className="fx-proj "+kind;
 d.style.left=a[0]+"%";d.style.top=a[1]+"%";
 const ang=Math.atan2((b[1]-a[1])*0.62,b[0]-a[0])*180/Math.PI;
 d.style.transform=`translate(-50%,-50%) rotate(${ang}deg)`;
 L.appendChild(d);void d.offsetWidth;
 d.style.transition="left .26s ease-in,top .26s ease-in";
 d.style.left=b[0]+"%";d.style.top=b[1]+"%";
 setTimeout(()=>d.remove(),320);
}
function animateMove(u,path,done){
 if(!path||path.length<2){done&&done();return;}
 const L=fxLayer();
 const ghost=document.createElement("div");ghost.className="fx-ghost move-ghost";
 ghost.innerHTML=unitSVG(u);L&&L.appendChild(ghost);
 let i=0;const stepMs=Math.max(70,Math.min(150,420/path.length));
 const place=p=>{const c=tileCenter(p[0],p[1]);ghost.style.left=c[0]+"%";ghost.style.top=c[1]+"%";};
 place(path[0]);sfx("march");
 const iv=setInterval(()=>{i++;
   if(i>=path.length){clearInterval(iv);ghost.remove();done&&done();return;}
   ghost.style.transition=`left ${stepMs}ms linear,top ${stepMs}ms linear`;place(path[i]);
 },stepMs);
 ghost.onclick=()=>{clearInterval(iv);ghost.remove();done&&done();};
}
function bfsPath(B,u,tx,ty){
 const key=(x,y)=>x+","+y,prev={},seen={[key(u.x,u.y)]:0},q=[[u.x,u.y]];
 const occ=(x,y)=>B.units.some(v=>v.hp>0&&v.x===x&&v.y===y&&v.uid!==u.uid);
 while(q.length){const [x,y]=q.shift();
  if(x===tx&&y===ty)break;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;
   if(nx<0||nx>8||ny<0||ny>5||seen[key(nx,ny)]!==undefined)continue;
   if((B.terrain[ny][nx]==="river"&&!u.canRiver)||occ(nx,ny))continue;
   seen[key(nx,ny)]=seen[key(x,y)]+1;prev[key(nx,ny)]=[x,y];q.push([nx,ny]);}}
 if(seen[key(tx,ty)]===undefined)return null;
 const path=[];let cur=[tx,ty];
 while(cur){path.unshift(cur);cur=prev[key(cur[0],cur[1])];}
 return path;
}

/* ---------- 音樂與音效（WebAudio 程序化） ---------- */
const AudioEngine={ctx:null,master:null,muted:false,mood:null,timer:null,step:0,
 init(){if(this.ctx)return true;
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
   this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=this.muted?0:.9;
   const comp=this.ctx.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ctx.destination);
   return true;}catch(e){return false;}},
 resume(){if(this.init()&&this.ctx.state==="suspended")this.ctx.resume();},
 setMuted(m){this.muted=m;try{localStorage.setItem("mengmeng-war-audio-muted",m?"1":"0");}catch(e){}
  if(this.master)this.master.gain.value=m?0:.9;updateAudioBtn();},
 note(freq,t,dur,type,vol,slideTo){if(!this.ctx)return;
  const o=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createBiquadFilter();
  o.type=type||"triangle";o.frequency.setValueAtTime(freq,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  f.type="lowpass";f.frequency.value=type==="sawtooth"?1400:4200;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.16,t+.015);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(f);f.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.05);},
 drum(t,vol,deep){if(!this.ctx)return;this.note(deep?62:88,t,.34,"sine",vol||.5,38);
  const len=this.ctx.sampleRate*.08,buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=this.ctx.createBufferSource();src.buffer=buf;
  const f=this.ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=900;
  const g=this.ctx.createGain();g.gain.value=(vol||.5)*.5;
  src.connect(f);f.connect(g);g.connect(this.master);src.start(t);},
 pluck(freq,t,vol){this.note(freq,t,1.15,"triangle",vol||.15);this.note(freq*2,t,.5,"sine",(vol||.15)*.35);},
 setMood(mood){if(this.mood===mood&&this.timer)return;this.mood=mood;this.step=0;
  clearInterval(this.timer);if(!mood)return;
  const tick=()=>{if(!this.ctx||this.muted)return;const t=this.ctx.currentTime+.06,s=this.step++;
   if(this.mood==="map"){
    const scale=[293.66,349.23,392,440,523.25,587.33,698.46];
    const mel=[0,-1,2,3,-1,4,3,2,1,-1,2,0,-1,-1,1,2];
    const bass=[73.42,87.31,98,110];
    if(s%8===0)this.note(bass[(s/8)%4|0],t,3.4,"sine",.13);
    const m=mel[s%16];if(m>=0)this.pluck(scale[m],t,.115);
    if(s%16===8)this.drum(t,.16,true);
   }else if(this.mood==="battle"){
    const scale=[293.66,349.23,440,523.25,587.33,698.46,880];
    const mel=[0,2,3,4,3,2,4,5,4,3,2,3,1,2,0,-1];
    if(s%2===0)this.drum(t,s%8===0?.42:.24,s%8===0);
    const m=mel[s%16];if(m>=0)this.note(scale[m],t,.62,"sawtooth",.045);
    if(s%4===2)this.pluck(scale[(s/4)%7|0]*.5,t,.07);
   }else if(this.mood==="faction"){
    const scale=[293.66,392,440,587.33,783.99];
    const mel=[0,-1,1,2,-1,3,2,1];
    if(s%8===0)this.drum(t,.3,true);
    const m=mel[s%8];if(m>=0)this.pluck(scale[m],t,.12);
   }};
  tick();this.timer=setInterval(tick,mood==="battle"?300:460);}
};
try{AudioEngine.muted=localStorage.getItem("mengmeng-war-audio-muted")==="1";}catch(e){}
function sfx(kind){
 if(AudioEngine.muted)return;AudioEngine.resume();if(!AudioEngine.ctx)return;
 const t=AudioEngine.ctx.currentTime+.01;
 if(kind==="click")AudioEngine.pluck(660,t,.07);
 else if(kind==="select")AudioEngine.pluck(523.25,t,.09);
 else if(kind==="march"){AudioEngine.drum(t,.14);AudioEngine.drum(t+.13,.11);}
 else if(kind==="slash"){AudioEngine.note(900,t,.16,"sawtooth",.06,180);AudioEngine.drum(t+.05,.2);}
 else if(kind==="arrows"){for(let i=0;i<3;i++)AudioEngine.note(1500,t+i*.06,.12,"sine",.05,700);}
 else if(kind==="fire"){AudioEngine.note(180,t,.55,"sawtooth",.09,60);AudioEngine.drum(t,.3,true);}
 else if(kind==="skill"){AudioEngine.pluck(587.33,t,.14);AudioEngine.pluck(880,t+.1,.14);AudioEngine.drum(t,.34,true);}
 else if(kind==="gong"){AudioEngine.note(98,t,1.8,"sine",.4,92);AudioEngine.note(147,t,1.2,"triangle",.14);}
 else if(kind==="victory"){[523.25,659.25,783.99,1046.5].forEach((f,i)=>AudioEngine.pluck(f,t+i*.16,.16));AudioEngine.drum(t,.4,true);}
 else if(kind==="defeat"){[392,349.23,293.66,220].forEach((f,i)=>AudioEngine.note(f,t+i*.22,.8,"triangle",.13));}
 else if(kind==="levelup"){[659.25,783.99,1046.5].forEach((f,i)=>AudioEngine.pluck(f,t+i*.11,.15));}
 else if(kind==="reward")AudioEngine.pluck(1046.5,t,.12);
}
function updateAudioBtn(){
 document.querySelectorAll(".audio-btn").forEach(b=>{
  b.textContent=AudioEngine.muted?"🔇 靜音":"🔊 音樂";
  b.classList.toggle("muted",AudioEngine.muted);});
 const st=$p("audio-state");if(st)st.textContent=AudioEngine.muted?"音樂：關":"音樂：開";
}
document.addEventListener("pointerdown",()=>{AudioEngine.resume();
 if(AudioEngine.mood&&!AudioEngine.timer)AudioEngine.setMood(AudioEngine.mood);},{passive:true});
