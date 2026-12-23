/* 《暮色偵探社》垂直切片引擎（黃昏部門）
   美術：高質程序化佔位（SVG），預留水水手繪資產 swap 位：
   將 DETECTIVE_ART.scene / chars[id] / evidenceFrame 填入圖片路徑即自動替換。 */
window.DETECTIVE_ART = window.DETECTIVE_ART || {
  scene: null,
  scenes: { "tutorial-umbrella":null, "case1-lemon-tea":null, "case2-night-key":null, "case3-fake-receipt":null },
  locations: null,
  chars: { jan:null, keung:null, mei:null, ling:null, kit:null, cheung:null, fai:null, min:null, chan:null, yu:null,
           wong:null, may:null, fan:null, ho:null, lan:null, cat:null, hero:null },
  evidenceFrame: null
};
(function(){
"use strict";
const CASES = window.CASES || [window.CASE_DATA];
let C = CASES[0];
const $ = s => document.querySelector(s);
const SAVE_KEY = "mu-se-detective-save-v1";       // 舊教學案存檔（遷移後保留做備份，唔覆寫）
const SAVE2_KEY = "mu-se-detective-save-v2";      // 多案件存檔
const SET_KEY = "mu-se-detective-settings-v1";

/* ---------- 程序化佔位美術（待水水手繪替換） ---------- */
function sceneSVG(){
  const locs = window.DETECTIVE_ART.locations && window.DETECTIVE_ART.locations[C.id];
  const artScene = (locs && locs[S.loc||"front"])
    || (window.DETECTIVE_ART.scenes && window.DETECTIVE_ART.scenes[C.id])
    || (C.id==="tutorial-umbrella" ? window.DETECTIVE_ART.scene : null);
  if (artScene) return `<img src="${artScene}" style="width:100%;height:100%;object-fit:cover">`;
  if (C.id==="case1-lemon-tea") return case1SceneSVG();
  if (C.id==="case2-night-key") return case2SceneSVG();
  if (C.id==="case3-fake-receipt") return case3SceneSVG();
  return `<svg viewBox="0 0 915 340" preserveAspectRatio="xMidYMid slice" aria-label="黃昏茶餐廳門口">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a3578"/><stop offset=".45" stop-color="#d96a3a"/><stop offset="1" stop-color="#ffb35c"/>
    </linearGradient>
    <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3a5e"/><stop offset="1" stop-color="#2c2140"/>
    </linearGradient>
  </defs>
  <rect width="915" height="250" fill="url(#sky)"/>
  <circle cx="790" cy="70" r="34" fill="#ffd9a0" opacity=".9"/>
  <g fill="#3a2358" opacity=".85">
    <rect x="0" y="60" width="120" height="190"/><rect x="700" y="40" width="110" height="210"/><rect x="820" y="90" width="95" height="160"/>
  </g>
  <g fill="#ffd9a0" opacity=".8">
    ${[20,55,90].map(x=>[85,125,165].map(y=>`<rect x="${x}" y="${y}" width="16" height="20"/>`).join("")).join("")}
    ${[720,755].map(x=>[70,115,160].map(y=>`<rect x="${x}" y="${y}" width="16" height="20"/>`).join("")).join("")}
  </g>
  <!-- 茶餐廳 -->
  <rect x="130" y="95" width="430" height="155" fill="#6b3a2e"/>
  <rect x="130" y="95" width="430" height="14" fill="#8a4a38"/>
  <rect x="150" y="125" width="180" height="95" fill="#ffe9c9"/>
  <rect x="150" y="125" width="180" height="95" fill="none" stroke="#4a2a1e" stroke-width="6"/>
  <line x1="240" y1="125" x2="240" y2="220" stroke="#4a2a1e" stroke-width="5"/>
  <g font-family="sans-serif" font-weight="bold">
    <rect x="205" y="48" width="280" height="52" rx="10" fill="#2b1d3a" stroke="#ff7fb0" stroke-width="3"/>
    <text x="345" y="84" text-anchor="middle" font-size="34" fill="#ffd9ec">珍記茶餐廳</text>
    <text x="240" y="168" text-anchor="middle" font-size="19" fill="#8a4a10">凍檸茶・菠蘿油</text>
  </g>
  <circle cx="160" cy="135" r="7" fill="#333"/><circle cx="160" cy="135" r="3" fill="#7fd0ff"/>
  <!-- 簷篷 -->
  <path d="M140 118 L550 118 L575 142 L115 142 Z" fill="#2e7d6b"/>
  <path d="M140 118 L550 118 L558 128 L132 128 Z" fill="#3aa58c"/>
  <!-- 門 -->
  <rect x="360" y="140" width="80" height="110" fill="#4a2a1e"/>
  <rect x="370" y="150" width="60" height="60" fill="#bfe8ff" opacity=".75"/>
  <!-- 後巷 -->
  <rect x="560" y="95" width="150" height="155" fill="#33254d"/>
  <rect x="585" y="120" width="100" height="40" rx="6" fill="#1d5a80" stroke="#7fd0ff" stroke-width="2"/>
  <text x="635" y="147" text-anchor="middle" font-size="20" font-weight="bold" fill="#cfeeff" font-family="sans-serif">後巷</text>
  <!-- 漏水招牌水喉 -->
  <path d="M345 100 q6 26 0 44" stroke="#9fd8ff" stroke-width="4" fill="none" stroke-dasharray="3 7">
    <animate attributeName="stroke-dashoffset" from="20" to="0" dur=".7s" repeatCount="indefinite"/></path>
  <!-- 地面 -->
  <rect y="250" width="915" height="90" fill="url(#road)"/>
  <ellipse cx="345" cy="292" rx="70" ry="10" fill="#7fd0ff" opacity=".35"/>
  <!-- 傘架 -->
  <g><rect x="96" y="252" width="46" height="52" rx="6" fill="#2c4465" stroke="#7fd0ff" stroke-width="2"/>
  <ellipse cx="119" cy="252" rx="23" ry="6" fill="#1c2c44"/>
  <path d="M104 304 q10 6 22 0 M112 316 q10 6 22 0" stroke="#bfe8ff" stroke-width="3" fill="none" opacity=".7"/></g>
  <!-- 花盆 -->
  <g><path d="M182 278 h48 l-7 30 h-34 Z" fill="#b0562f"/><circle cx="196" cy="268" r="13" fill="#3aa58c"/>
  <circle cx="218" cy="264" r="15" fill="#2e7d6b"/><circle cx="206" cy="256" r="5" fill="#ff9ec4"/>
  <rect x="196" y="272" width="20" height="13" fill="#fff7ea" transform="rotate(-12 206 278)"/></g>
  <!-- 電箱 -->
  <g><rect x="404" y="228" width="54" height="72" rx="6" fill="#5a6b80" stroke="#2c3440" stroke-width="3"/>
  <path d="M424 244 l-9 18 h8 l-6 16 16-20 h-9 l7-14 Z" fill="#ffd23c"/>
  <ellipse cx="431" cy="230" rx="20" ry="5" fill="#bfe8ff" opacity=".8"/></g>
  <!-- 工具袋＋靴 -->
  <g><rect x="492" y="272" width="58" height="34" rx="8" fill="#8a5a2b"/>
  <path d="M505 272 q16-16 32 0" stroke="#5a3a1a" stroke-width="6" fill="none"/>
  <path d="M558 306 v-26 h14 v14 h16 v12 Z" fill="#4a3a2a"/></g>
  <!-- 後巷橙傘遮電箱位 -->
  <g><path d="M600 218 a52 40 0 0 1 104 0 Z" fill="#f57c2c"/>
  <path d="M600 218 a52 40 0 0 1 104 0" fill="none" stroke="#c65a10" stroke-width="4"/>
  <line x1="652" y1="182" x2="652" y2="262" stroke="#6b3a1a" stroke-width="5"/>
  <circle cx="628" cy="200" r="7" fill="#2e7dc4" opacity=".85"/><circle cx="676" cy="208" r="5" fill="#2e7dc4" opacity=".85"/></g>
  <!-- 街燈 -->
  <g><rect x="742" y="150" width="7" height="150" fill="#2c2140"/><circle cx="745" cy="142" r="15" fill="#ffd9a0"/>
  <circle cx="745" cy="142" r="30" fill="#ffd9a0" opacity=".22"/></g>
  </svg>`;
}
function charSVG(id, expr){
  const art = window.DETECTIVE_ART.chars[id];
  if (art) return `<img class="char-art" src="${art}" alt="">`;
  const mouth = expr==="tense" ? `<path d="M58 86 q7-5 14 0" stroke="#7a3a2a" stroke-width="3" fill="none"/>`
    : expr==="relief" ? `<path d="M56 84 q9 8 18 0" stroke="#7a3a2a" stroke-width="3" fill="none"/>`
    : `<path d="M58 85 q7 4 14 0" stroke="#7a3a2a" stroke-width="3" fill="none"/>`;
  const eyes = expr==="avoid"
    ? `<circle cx="50" cy="70" r="4" fill="#33241a"/><circle cx="82" cy="70" r="4" fill="#33241a"/>`
    : `<circle cx="52" cy="70" r="4.5" fill="#33241a"/><circle cx="80" cy="70" r="4.5" fill="#33241a"/>`;
  const blush = `<ellipse cx="40" cy="80" rx="8" ry="5" fill="#ffb3a0" opacity=".8"/><ellipse cx="92" cy="80" rx="8" ry="5" fill="#ffb3a0" opacity=".8"/>`;
  const head = `<circle cx="66" cy="66" r="38" fill="#ffd9b8"/>${eyes}${mouth}${blush}`;
  const bodies = {
    jan:`<circle cx="66" cy="24" r="15" fill="#4a2a3a"/><path d="M28 62 a38 38 0 0 1 76 0 l0-14 a38 30 0 0 0-76 0Z" fill="#4a2a3a"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#e8843c"/>
      <path d="M46 170 v-44 h40 v44Z" fill="#fff7ea"/><text x="66" y="152" text-anchor="middle" font-size="17" font-weight="bold" fill="#e06f1f">珍</text>`,
    keung:`<path d="M26 52 a40 34 0 0 1 80 0Z" fill="#2c4465"/><rect x="20" y="50" width="92" height="9" rx="4" fill="#1c2c44"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#3c7de8"/>
      <rect x="34" y="146" width="64" height="13" fill="#6b4a2a"/><rect x="58" y="148" width="16" height="9" fill="#ffd23c"/>
      <path d="M92 118 l14 22" stroke="#ffd9b8" stroke-width="11" stroke-linecap="round"/>
      <path d="M104 136 l10-14" stroke="#c0c8d4" stroke-width="6" stroke-linecap="round"/>`,
    mei:`<path d="M96 34 q26 30 8 66" stroke="#33241a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M28 64 a38 38 0 0 1 76 0 l0-16 a38 30 0 0 0-76 0Z" fill="#33241a"/>${head}
      <circle cx="98" cy="36" r="8" fill="#ff7fb0"/>
      <path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#9b59d0"/>
      <rect x="48" y="124" width="36" height="30" rx="7" fill="#ff9ec4"/>
      <rect x="86" y="112" width="17" height="30" rx="4" fill="#333"/><rect x="89" y="116" width="11" height="19" fill="#bfe8ff"/>`,
    hero:`<path d="M24 50 a42 36 0 0 1 84 0Z" fill="#5a4632"/><rect x="14" y="48" width="104" height="10" rx="5" fill="#3d2f20"/>
      ${head}<path d="M30 170 v-40 a36 28 0 0 1 72 0 v40Z" fill="#7a5c3e"/>
      <path d="M52 112 h28 l-6 58 h-16Z" fill="#f59b4c"/><circle cx="88" cy="130" r="10" fill="none" stroke="#ffd23c" stroke-width="5"/>
      <line x1="95" y1="138" x2="106" y2="152" stroke="#ffd23c" stroke-width="6" stroke-linecap="round"/>`,
    ling:`<path d="M96 30 q30 34 10 74" stroke="#33241a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M28 64 a38 38 0 0 1 76 0 l0-16 a38 30 0 0 0-76 0Z" fill="#33241a"/>${head}
      <circle cx="100" cy="32" r="8" fill="#ffd23c"/>
      <path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#3aa58c"/>
      <path d="M46 170 v-46 h40 v46Z" fill="#fff7ea"/><text x="66" y="152" text-anchor="middle" font-size="17" font-weight="bold" fill="#2e7d6b">玲</text>`,
    kit:`<path d="M24 58 a42 40 0 0 1 84 0Z" fill="#e85a7a"/><rect x="18" y="54" width="96" height="11" rx="5" fill="#b03a56"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#e85a7a"/>
      <rect x="82" y="112" width="40" height="42" rx="9" fill="#f59b4c"/>
      <text x="102" y="140" text-anchor="middle" font-size="17" font-weight="bold" fill="#fff">外賣</text>`,
    cheung:`<path d="M26 52 a40 34 0 0 1 80 0Z" fill="#c9a227"/><rect x="20" y="50" width="92" height="9" rx="4" fill="#8a6d10"/>
      ${head}<path d="M30 170 v-40 a36 28 0 0 1 72 0 v40Z" fill="#c9a227"/>
      <path d="M46 170 v-44 h40 v44Z" fill="#7a6420"/>
      <circle cx="52" cy="132" r="11" fill="#ffd23c"/><circle cx="80" cy="132" r="11" fill="#ffd23c"/>`,
    fai:`<path d="M24 52 a42 36 0 0 1 84 0Z" fill="#2c4465"/><rect x="16" y="50" width="100" height="10" rx="5" fill="#1c2c44"/>
      ${head}<path d="M30 170 v-40 a36 28 0 0 1 72 0 v40Z" fill="#2c4465"/>
      <rect x="30" y="140" width="72" height="12" fill="#ffd23c"/>
      <text x="66" y="132" text-anchor="middle" font-size="16" font-weight="bold" fill="#ffd9a0">保安</text>
      <circle cx="94" cy="118" r="8" fill="none" stroke="#ffd23c" stroke-width="4"/>`,
    min:`<circle cx="66" cy="24" r="14" fill="#33241a"/><path d="M28 64 a38 38 0 0 1 76 0 l0-16 a38 30 0 0 0-76 0Z" fill="#33241a"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#3aa58c"/>
      <path d="M46 170 v-46 h40 v46Z" fill="#7fd0ff"/><text x="66" y="152" text-anchor="middle" font-size="17" font-weight="bold" fill="#1d5a80">敏</text>
      <path d="M96 112 l16 44" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>`,
    chan:`<path d="M26 66 a40 40 0 0 1 80 0 l4 26 h-16 l-2-30 a28 26 0 0 0-52 0 l-2 30 h-16Z" fill="#5a3a4a"/>
      ${head}<circle cx="52" cy="70" r="13" fill="none" stroke="#8a2a4a" stroke-width="3"/><circle cx="80" cy="70" r="13" fill="none" stroke="#8a2a4a" stroke-width="3"/>
      <path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#e85a7a"/>
      <circle cx="66" cy="130" r="9" fill="#ffd23c"/>`,
    yu:`<path d="M24 58 a42 40 0 0 1 84 0Z" fill="#c9a227"/><rect x="18" y="54" width="96" height="11" rx="5" fill="#8a6d10"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#c9a227"/>
      <rect x="84" y="110" width="38" height="42" rx="9" fill="#3aa58c"/>
      <text x="103" y="138" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff">外賣</text>`,
    wong:`<path d="M28 58 a38 34 0 0 1 76 0 l-4-18 a34 24 0 0 0-68 0Z" fill="#c8c8d0"/>
      ${head}<path d="M50 92 q16 10 32 0 l-4 18 h-24Z" fill="#e8e8ee"/>
      <path d="M30 170 v-40 a36 28 0 0 1 72 0 v40Z" fill="#8a6d3a"/>
      <circle cx="66" cy="132" r="11" fill="#ffd23c"/><path d="M66 143 v18" stroke="#2e7d6b" stroke-width="5"/>`,
    may:`<path d="M96 30 q30 34 10 74" stroke="#5a2a3a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M28 64 a38 38 0 0 1 76 0 l0-16 a38 30 0 0 0-76 0Z" fill="#5a2a3a"/>${head}
      <circle cx="100" cy="32" r="9" fill="#ff7fb0"/>
      <path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#e85a7a"/>
      <path d="M46 170 v-46 h40 v46Z" fill="#fff7ea"/><text x="66" y="152" text-anchor="middle" font-size="15" font-weight="bold" fill="#b03a56">May</text>`,
    fan:`<circle cx="66" cy="24" r="15" fill="#2e4a3a"/><path d="M28 62 a38 38 0 0 1 76 0 l0-14 a38 30 0 0 0-76 0Z" fill="#2e4a3a"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#3aa58c"/>
      <path d="M46 170 v-44 h40 v44Z" fill="#e8f7ee"/><text x="66" y="152" text-anchor="middle" font-size="17" font-weight="bold" fill="#2e7d6b">芬</text>
      <circle cx="94" cy="120" r="10" fill="#ff9ec4"/>`,
    ho:`<path d="M24 58 a42 40 0 0 1 84 0Z" fill="#3c7de8"/><rect x="18" y="54" width="96" height="11" rx="5" fill="#2c4465"/>
      ${head}<path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#3c7de8"/>
      <rect x="82" y="110" width="42" height="44" rx="9" fill="#ff9ec4"/>
      <text x="103" y="138" text-anchor="middle" font-size="16" font-weight="bold" fill="#7a1f3d">花束</text>`,
    lan:`<circle cx="66" cy="22" r="14" fill="#c8c8d0"/><path d="M28 64 a38 38 0 0 1 76 0 l0-16 a38 30 0 0 0-76 0Z" fill="#c8c8d0"/>
      ${head}<circle cx="52" cy="70" r="13" fill="none" stroke="#9b59d0" stroke-width="3"/><circle cx="80" cy="70" r="13" fill="none" stroke="#9b59d0" stroke-width="3"/>
      <path d="M34 170 v-38 a32 26 0 0 1 64 0 v38Z" fill="#9b59d0"/>
      <circle cx="66" cy="130" r="11" fill="#ffd23c"/><path d="M66 141 v16" stroke="#2e7d6b" stroke-width="5"/>`,
    cat:`<path d="M30 44 L22 12 L52 30Z" fill="#f2e4d4"/><path d="M102 44 L110 12 L80 30Z" fill="#f2e4d4"/>
      <path d="M33 40 L28 20 L47 31Z" fill="#ffb3c8"/><path d="M99 40 L104 20 L85 31Z" fill="#ffb3c8"/>
      <ellipse cx="66" cy="66" rx="42" ry="36" fill="#f7ecdc"/>
      <path d="M40 36 a30 22 0 0 1 34-6 l-4 16 a26 16 0 0 0-26-2Z" fill="#b08a68"/>
      <circle cx="50" cy="66" r="6" fill="#3c7de8"/><circle cx="82" cy="66" r="6" fill="#3c7de8"/>
      <path d="M62 78 h8 l-4 6Z" fill="#ff7fb0"/><path d="M66 84 q-6 7-13 3 M66 84 q6 7 13 3" stroke="#7a5a4a" stroke-width="3" fill="none"/>
      <ellipse cx="66" cy="122" rx="34" ry="26" fill="#f7ecdc"/>
      <circle cx="66" cy="116" r="10" fill="#ffd23c"/><path d="M66 108 v16 M58 116 h16" stroke="#e06f1f" stroke-width="3"/>`
  };
  return `<svg viewBox="0 0 132 172">${bodies[id]||bodies.hero}</svg>`;
}

function case1SceneSVG(){
  return `<svg viewBox="0 0 915 340" preserveAspectRatio="xMidYMid slice" aria-label="珍記茶餐廳廚房黃昏">
  <defs><linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7a4a3a"/><stop offset="1" stop-color="#4a2c34"/></linearGradient></defs>
  <rect width="915" height="340" fill="url(#wall1)"/>
  <rect y="262" width="915" height="78" fill="#33254d"/>
  <g font-family="sans-serif" font-weight="bold">
    <rect x="250" y="18" width="330" height="46" rx="10" fill="#2b1d3a" stroke="#ff7fb0" stroke-width="3"/>
    <text x="415" y="50" text-anchor="middle" font-size="29" fill="#ffd9ec">珍記茶餐廳・廚房</text>
    <rect x="620" y="24" width="150" height="40" rx="8" fill="#1d1430"/>
    <text x="695" y="52" text-anchor="middle" font-size="25" fill="#7fd0ff">牆鐘 18:14</text>
  </g>
  <!-- 雪櫃 -->
  <g><rect x="88" y="105" width="126" height="178" rx="12" fill="#bfe0ea" stroke="#5a7a8a" stroke-width="5"/>
  <line x1="88" y1="168" x2="214" y2="168" stroke="#5a7a8a" stroke-width="4"/>
  <rect x="108" y="122" width="86" height="34" rx="6" fill="#fff7ea"/>
  <text x="151" y="145" text-anchor="middle" font-size="16" font-weight="bold" fill="#8a4a10" font-family="sans-serif">陳伯・走甜</text>
  <path d="M128 205 h46 l-6 52 h-34Z" fill="#d98a3a" opacity=".55"/><line x1="160" y1="190" x2="150" y2="225" stroke="#e85a7a" stroke-width="6"/>
  <circle cx="196" cy="205" r="6" fill="#5a7a8a"/></g>
  <!-- CCTV 螢幕 -->
  <g><rect x="262" y="72" width="150" height="96" rx="10" fill="#141021" stroke="#7fd0ff" stroke-width="3"/>
  <rect x="272" y="82" width="130" height="62" fill="#2c4465"/>
  <circle cx="310" cy="105" r="13" fill="#ffd9b8"/><path d="M292 144 v-18 a18 14 0 0 1 36 0 v18Z" fill="#3aa58c"/>
  <text x="337" y="162" text-anchor="middle" font-size="18" font-weight="bold" fill="#ffb3a0" font-family="sans-serif">CCTV 18:02</text></g>
  <!-- 櫃檯 -->
  <g><rect x="350" y="205" width="190" height="78" fill="#6b3a2e"/><rect x="340" y="192" width="210" height="18" rx="6" fill="#8a4a38"/>
  <rect x="398" y="168" width="66" height="30" rx="4" fill="#fff7ea" transform="rotate(-5 431 183)"/>
  <text x="431" y="189" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a4a10" font-family="sans-serif">送貨單</text>
  <path d="M470 192 h34 l-5 34 h-24Z" fill="#e8a13a"/><circle cx="487" cy="186" r="9" fill="#ffd23c"/></g>
  <!-- 檸檬箱 -->
  <g><rect x="462" y="248" width="118" height="58" rx="8" fill="#a8742c" stroke="#6b4a1a" stroke-width="4"/>
  ${[488,522,554].map(x=>`<circle cx="${x}" cy="252" r="17" fill="#ffd23c" stroke="#d9a50b" stroke-width="3"/>`).join("")}
  <path d="M506 282 h30 l-4 24 h-22Z" fill="#fff7ea" opacity=".9"/></g>
  <!-- 後門＋圍裙 -->
  <g><rect x="612" y="96" width="104" height="190" fill="#33254d" stroke="#7fd0ff" stroke-width="3"/>
  <rect x="628" y="112" width="72" height="62" fill="#5a3578"/>
  <path d="M640 196 h48 l8 74 h-64Z" fill="#3aa58c"/><circle cx="664" cy="228" r="8" fill="#ffd23c" opacity=".8"/>
  <text x="664" y="92" text-anchor="middle" font-size="17" font-weight="bold" fill="#cfeeff" font-family="sans-serif">後門</text></g>
  <!-- 後巷貨車 -->
  <g><rect x="738" y="190" width="112" height="72" rx="10" fill="#e8e2d4"/><rect x="838" y="212" width="52" height="50" rx="8" fill="#3c7de8"/>
  <circle cx="772" cy="268" r="17" fill="#222"/><circle cx="858" cy="268" r="17" fill="#222"/>
  <text x="794" y="232" text-anchor="middle" font-size="19" font-weight="bold" fill="#8a5a10" font-family="sans-serif">檸檬</text></g>
  <ellipse cx="664" cy="300" rx="60" ry="9" fill="#7fd0ff" opacity=".3"/>
  </svg>`;
}

function case2SceneSVG(){
  return `<svg viewBox="0 0 915 340" preserveAspectRatio="xMidYMid slice" aria-label="舊唐樓大堂黃昏">
  <defs><linearGradient id="wall2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4a3a6b"/><stop offset="1" stop-color="#2c2140"/></linearGradient></defs>
  <rect width="915" height="340" fill="url(#wall2)"/>
  <rect y="262" width="915" height="78" fill="#241839"/>
  <g font-family="sans-serif" font-weight="bold">
    <rect x="300" y="16" width="320" height="46" rx="10" fill="#2b1d3a" stroke="#7fd0ff" stroke-width="3"/>
    <text x="460" y="48" text-anchor="middle" font-size="28" fill="#cfeeff">舊唐樓・大堂</text>
  </g>
  <!-- 更亭 -->
  <g><rect x="62" y="108" width="158" height="176" rx="12" fill="#3d5a80" stroke="#7fd0ff" stroke-width="4"/>
  <rect x="80" y="126" width="122" height="76" fill="#ffe9c9"/>
  <text x="141" y="172" text-anchor="middle" font-size="24" font-weight="bold" fill="#2c4465" font-family="sans-serif">更亭</text>
  <circle cx="141" cy="232" r="9" fill="none" stroke="#ffd23c" stroke-width="4"/>
  <text x="141" y="268" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffd9a0" font-family="sans-serif">後備匙鈎</text></g>
  <!-- 電梯 -->
  <g><rect x="262" y="92" width="118" height="192" rx="8" fill="#5a6b80" stroke="#2c3440" stroke-width="4"/>
  <line x1="321" y1="92" x2="321" y2="284" stroke="#2c3440" stroke-width="5"/>
  <rect x="292" y="104" width="58" height="30" rx="6" fill="#141021"/>
  <text x="321" y="127" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffd23c" font-family="sans-serif">12樓</text>
  <rect x="282" y="238" width="78" height="34" rx="5" fill="#fff7ea"/>
  <text x="321" y="260" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a4a10" font-family="sans-serif">維修單</text></g>
  <!-- 雜物房 -->
  <g><rect x="408" y="92" width="150" height="192" rx="8" fill="#6b4a2a" stroke="#3d2a14" stroke-width="5"/>
  <rect x="428" y="112" width="110" height="62" fill="#4a2f18"/>
  <text x="483" y="152" text-anchor="middle" font-size="25" font-weight="bold" fill="#ffd9a0" font-family="sans-serif">雜物房</text>
  <circle cx="536" cy="206" r="9" fill="#ffd23c"/>
  <path d="M446 252 q8-12 16 0 M470 258 q8-12 16 0" stroke="#fff7ea" stroke-width="4" fill="none"/>
  <ellipse cx="483" cy="292" rx="52" ry="9" fill="#f7ecdc" opacity=".5"/></g>
  <!-- 水桶＋拖把 -->
  <g><path d="M576 248 h72 l-9 58 h-54Z" fill="#3aa58c"/><ellipse cx="612" cy="248" rx="36" ry="9" fill="#7fd0ff"/>
  <path d="M636 150 l-24 104" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
  <path d="M606 254 q6 22-4 34 M618 254 q8 20 0 34" stroke="#e8dcff" stroke-width="6" fill="none"/>
  <circle cx="612" cy="290" r="8" fill="none" stroke="#ffd23c" stroke-width="4"/></g>
  <!-- 後樓梯 -->
  <g><path d="M700 284 h60 v-28 h52 v-28 h52 v-28 h51" fill="none" stroke="#8a7aa8" stroke-width="14"/>
  <text x="800" y="150" text-anchor="middle" font-size="19" font-weight="bold" fill="#cdbfe8" font-family="sans-serif">後樓梯</text>
  <ellipse cx="790" cy="262" rx="34" ry="8" fill="#7fd0ff" opacity=".35"/></g>
  <!-- 貓 -->
  <g><ellipse cx="483" cy="312" rx="26" ry="15" fill="#f7ecdc"/><circle cx="462" cy="300" r="13" fill="#f7ecdc"/>
  <path d="M452 292 l-4-12 12 7 M470 290 l4-12 8 10" fill="#f7ecdc"/>
  <circle cx="458" cy="300" r="2.5" fill="#33241a"/><path d="M506 308 q22-8 16-26" stroke="#f7ecdc" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  </svg>`;
}

function case3SceneSVG(){
  return `<svg viewBox="0 0 915 340" preserveAspectRatio="xMidYMid slice" aria-label="芬芳花店黃昏">
  <defs><linearGradient id="wall3" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#6b3a5e"/><stop offset="1" stop-color="#3a2440"/></linearGradient></defs>
  <rect width="915" height="340" fill="url(#wall3)"/>
  <rect y="262" width="915" height="78" fill="#2c1c34"/>
  <g font-family="sans-serif" font-weight="bold">
    <rect x="292" y="16" width="330" height="46" rx="10" fill="#2b1d3a" stroke="#ff7fb0" stroke-width="3"/>
    <text x="457" y="48" text-anchor="middle" font-size="28" fill="#ffd9ec">芬芳花店・黃昏</text>
    <rect x="672" y="70" width="116" height="52" rx="8" fill="#fff7ea"/>
    <text x="730" y="94" text-anchor="middle" font-size="16" fill="#8a2a4a">逢星期一</text>
    <text x="730" y="114" text-anchor="middle" font-size="16" fill="#8a2a4a">休息</text>
  </g>
  <!-- 櫃檯＋假收據 -->
  <g><rect x="62" y="205" width="190" height="80" fill="#6b3a2e"/><rect x="52" y="192" width="210" height="18" rx="6" fill="#8a4a38"/>
  <rect x="108" y="158" width="76" height="40" rx="4" fill="#fff7ea" transform="rotate(-6 146 178)"/>
  <text x="146" y="183" text-anchor="middle" font-size="16" font-weight="bold" fill="#8a2a4a" font-family="sans-serif">收據 $680</text>
  <circle cx="168" cy="168" r="13" fill="none" stroke="#d23c3c" stroke-width="3"/></g>
  <!-- 收據樣本冊 -->
  <g><rect x="282" y="118" width="92" height="118" rx="8" fill="#fff7ea" stroke="#c9a227" stroke-width="4"/>
  <text x="328" y="152" text-anchor="middle" font-size="17" font-weight="bold" fill="#8a5a10" font-family="sans-serif">真收據</text>
  <text x="328" y="176" text-anchor="middle" font-size="17" font-weight="bold" fill="#8a5a10" font-family="sans-serif">樣本冊</text>
  <circle cx="350" cy="208" r="16" fill="none" stroke="#d23c3c" stroke-width="4"/>
  <path d="M360 220 l8 6" stroke="#fff7ea" stroke-width="7"/></g>
  <!-- 訂單簿 -->
  <g><rect x="410" y="196" width="124" height="76" rx="8" fill="#2e7d6b" stroke="#1d5a4a" stroke-width="4"/>
  <line x1="472" y1="196" x2="472" y2="272" stroke="#1d5a4a" stroke-width="4"/>
  <text x="472" y="232" text-anchor="middle" font-size="19" font-weight="bold" fill="#e8f7ee" font-family="sans-serif">訂單簿</text>
  <text x="472" y="256" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffd9a0" font-family="sans-serif">下星期・黃伯</text></g>
  <!-- 印章 -->
  <g><rect x="566" y="196" width="72" height="34" rx="8" fill="#d23c3c"/>
  <rect x="588" y="160" width="28" height="40" rx="8" fill="#8a2a2a"/>
  <text x="602" y="252" text-anchor="middle" font-size="15" font-weight="bold" fill="#ffd9a0" font-family="sans-serif">真印章</text></g>
  <!-- 黃玫瑰花桶 -->
  <g>${[682,722,762].map(x=>`<circle cx="${x}" cy="190" r="20" fill="#ffd23c" stroke="#d9a50b" stroke-width="3"/><path d="M${x} 210 v48" stroke="#2e7d6b" stroke-width="6"/>`).join("")}
  <path d="M662 252 h122 l-12 42 h-98Z" fill="#3c7de8"/></g>
  <!-- 送貨單 -->
  <g><rect x="756" y="232" width="96" height="52" rx="6" fill="#fff7ea" transform="rotate(4 804 258)"/>
  <text x="804" y="256" text-anchor="middle" font-size="15" font-weight="bold" fill="#8a4a10" font-family="sans-serif">送貨單</text>
  <text x="804" y="276" text-anchor="middle" font-size="13" font-weight="bold" fill="#8a4a10" font-family="sans-serif">隔離士多</text></g>
  </svg>`;
}

/* ---------- 狀態／存檔 ---------- */
function freshState(){ return {
  mode:"search", loc:"front", evidence:[], searched:[], asked:[], statements:[],
  broken:[], timeline:{}, graphEdges:[], appraised:[], hintsUsed:0, hintLevel:{},
  wrongConfront:0, wrongPresent:0, conclusion:{}, finished:false, best:null, startedAt:Date.now()
};}
let S = freshState();
let settings = { mute:false };
try{ settings = Object.assign(settings, JSON.parse(localStorage.getItem(SET_KEY)||"{}")); }catch(e){}
/* 多案件存檔：{version,currentCaseId,cases:{caseId:state}}；舊 v1 教學案存檔自動遷移，原文保留 */
let SAVE = { version:2, currentCaseId:CASES[0].id, cases:{} };
function save(){ SAVE.cases[C.id]=S; SAVE.currentCaseId=C.id;
  try{ localStorage.setItem(SAVE2_KEY, JSON.stringify(SAVE)); }catch(e){} }
function loadAll(){
  try{ const s=JSON.parse(localStorage.getItem(SAVE2_KEY)||"null");
    if(s && s.cases) return s; }catch(e){}
  try{ const old=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");
    if(old && old.evidence) return { version:2, currentCaseId:CASES[0].id,
      cases:{ [CASES[0].id]: Object.assign(freshState(), old) } }; }catch(e){}
  return { version:2, currentCaseId:CASES[0].id, cases:{} };
}
function caseState(id){ return SAVE.cases[id] || null; }
function selectCase(id){
  const c=CASES.find(x=>x.id===id); if(!c) return;
  C=c; S=Object.assign(freshState(), SAVE.cases[id]||{});
  SAVE.currentCaseId=id;
}
function saveSettings(){ try{ localStorage.setItem(SET_KEY, JSON.stringify(settings)); }catch(e){} }

/* ---------- 音效（WebAudio 程序音，靜音可玩） ---------- */
let AC=null;
function beep(f,d,type){ if(settings.mute) return;
  try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    const o=AC.createOscillator(),g=AC.createGain(); o.type=type||"sine"; o.frequency.value=f;
    g.gain.setValueAtTime(.12,AC.currentTime); g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.15));
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime+(d||.15)); }catch(e){}
}
const sfx={ tap:()=>beep(660,.08), found:()=>{beep(880,.12);setTimeout(()=>beep(1320,.18),90);},
  good:()=>{beep(784,.12);setTimeout(()=>beep(1046,.2),100);}, bad:()=>beep(220,.2,"triangle"),
  stamp:()=>beep(160,.3,"square") };

/* ---------- 工具 ---------- */
const evById=id=>C.evidence.find(e=>e.id===id);
const chById=id=>C.characters.find(c=>c.id===id);
const nameOf=id=> id==="cat" ? "小燈🐱" : id==="hero" ? "暮探" : (chById(id)||{}).name||id;
let toastTimer=null;
function toast(html){ const t=$("#toast"); t.innerHTML=html; t.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.add("hidden"),3600); }
function objective(){
  const o=$("#objective");
  if(S.finished) o.textContent="目標：案件已結案，可回顧或重玩";
  else if(C.fakeEvidenceId && S.evidence.includes(C.fakeEvidenceId) && !(S.appraised||[]).includes(C.fakeEvidenceId))
    o.textContent="目標：去證據卡鑑證可疑收據";
  else if(S.broken.length<C.statements.length){
    const mutualEdge = C.mutual && S.graphEdges.some(e=>edgeKey(e[0],e[1])===edgeKey(C.mutual.pair[0],C.mutual.pair[1]));
    if(C.mutual && !mutualEdge && C.mutual.pair.every(id=>S.statements.some(sid=>(C.statements.find(s=>s.id===sid)||{}).speaker===id)))
      o.textContent="目標：連輝哥—敏姐互證邊再對質";
    else o.textContent = S.evidence.length<Math.ceil(C.evidence.length/2) ? "目標：搜證＋盤問，收集證據" : "目標：用證據卡拆穿矛盾（對質）";
  }
  else if(Object.keys(S.timeline).length<C.timeline.length) o.textContent="目標：排好真相時間線"+(C.id==="case1-lemon-tea"?"（時間區間）":"");
  else if(S.graphEdges.length<Math.min(4,C.graphKeyEdges.length)) o.textContent="目標：連起證據圖關鍵鏈";
  else o.textContent="目標：提交結論";
  $("#progress").textContent=`🧾 證據 ${S.evidence.length}/${C.evidence.length}　⚡ 矛盾 ${S.broken.length}/${C.statements.length}`;
}
function giveEvidence(id){
  if(S.evidence.includes(id)) return false;
  S.evidence.push(id); save(); objective(); sfx.found();
  const e=evById(id);
  toast(`🧾 取得證據卡<br><b>${e.icon} ${e.name}</b><br><span class="small">${e.desc}</span>`);
  return true;
}

/* ---------- 對白 ---------- */
let dlgQueue=[], dlgDone=null;
function say(lines, done){ dlgQueue=lines.slice(); dlgDone=done||null; nextLine(); }
function nextLine(){
  const d=$("#dialogue");
  if(!dlgQueue.length){ d.classList.add("hidden"); $("#stage").classList.remove("dlg-on"); renderActors(); const f=dlgDone; dlgDone=null; if(f)f(); return; }
  const [who,text]=dlgQueue.shift();
  $("#dlg-name").textContent=nameOf(who);
  $("#dlg-name").style.background = who==="cat" ? "#2e7d6b" : (chById(who)||{}).color||"#e06f1f";
  $("#dlg-text").textContent=text;
  d.classList.remove("hidden"); $("#stage").classList.add("dlg-on");
  renderActors(who);
}
$("#dlg-next").addEventListener("click",()=>{ sfx.tap(); nextLine(); });
function renderActors(focus){
  const a=$("#actors");
  if(S.mode==="ask" && currentWitness){
    a.innerHTML=`<div class="actor" style="left:120px">${charSVG(currentWitness, exprOf(currentWitness))}<span class="actor-name">${nameOf(currentWitness)}</span></div>
      <div class="actor cat" style="left:300px">${charSVG("cat")}<span class="actor-name">小燈</span></div>`;
  } else if(focus && focus!=="cat"){
    a.innerHTML=`<div class="actor" style="left:150px">${charSVG(focus, exprOf(focus))}<span class="actor-name">${nameOf(focus)}</span></div>
      <div class="actor cat" style="right:24px;left:auto">${charSVG("cat")}<span class="actor-name">小燈</span></div>`;
  } else {
    a.innerHTML=`<div class="actor" style="left:2px">${charSVG("hero")}<span class="actor-name">暮探</span></div>
      <div class="actor cat" style="right:24px;left:auto">${charSVG("cat")}<span class="actor-name">小燈</span></div>`;
  }
}
function exprOf(id){
  const st=C.statements.find(s=>s.speaker===id);
  if(st && S.broken.includes(st.id)) return "relief";
  if(st && S.statements.includes(st.id)) return "tense";
  return "calm";
}

/* ---------- 模式切換 ---------- */
let currentWitness=null;
function setMode(m){
  S.mode=m; save();
  document.querySelectorAll(".mode-btn").forEach(b=>b.classList.toggle("on",b.dataset.mode===m));
  $("#sheet").classList.add("hidden");
  $("#hotspots").innerHTML="";
  renderActors();
  if(m==="search") renderSearch();
  else if(m==="ask") renderAsk();
  else if(m==="confront") renderConfront();
  else if(m==="timeline") renderTimeline();
  else if(m==="graph") renderGraph();
  else if(m==="evidence") renderEvidence();
  else if(m==="conclude") renderConclude();
  objective();
}
document.querySelectorAll(".mode-btn").forEach(b=>b.addEventListener("click",()=>{ sfx.tap(); setMode(b.dataset.mode); }));

/* ---------- 搜證 ---------- */
function renderSearch(){
  const wrap=$("#hotspots"); wrap.innerHTML="";
  $("#scene").innerHTML=sceneSVG();
  const stage=$("#stage"), W=stage.clientWidth, H=stage.clientHeight;
  const locs = window.DETECTIVE_ART.locations && window.DETECTIVE_ART.locations[C.id];
  if(locs){
    const bar=document.createElement("div"); bar.className="loc-bar";
    bar.innerHTML=[["front","珍記門口"],["alley","後巷"]].map(([k,label])=>
      `<button class="loc-btn ${(S.loc||"front")===k?"on":""}" data-loc="${k}">${label}</button>`).join("");
    wrap.appendChild(bar);
    bar.querySelectorAll("[data-loc]").forEach(b=>b.addEventListener("click",()=>{
      S.loc=b.dataset.loc; save(); sfx.tap(); renderSearch(); renderActors();
    }));
  }
  C.hotspots.filter(h=>!locs || !h.loc || h.loc===(S.loc||"front")).forEach(h=>{
    const b=document.createElement("button");
    b.className="hotspot"+(S.searched.includes(h.id)?" done":"");
    b.style.left=(h.x/915*W)+"px"; b.style.top=(h.y/340*H)+"px";
    b.innerHTML=`<span class="hs-label">${S.searched.includes(h.id)?"✓ ":"🔎 "}${h.label}</span>`;
    b.dataset.hotspot=h.id;
    b.addEventListener("click",()=>{
      sfx.tap();
      if(!S.searched.includes(h.id)){ S.searched.push(h.id); save(); }
      say([["hero",h.text]],()=>{ giveEvidence(h.gives); renderSearch(); });
    });
    wrap.appendChild(b);
  });
}

/* ---------- 盤問 ---------- */
function renderAsk(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="auto"; sheet.style.width="430px";
  if(!currentWitness){
    sheet.innerHTML=`<h3>💬 盤問證人</h3><p class="sub">揀一位證人傾下。證人只知自己知嘅事，有人會講大話。</p>
      <div class="wit-row">${C.characters.map(c=>`
        <button class="wit-btn" data-wit="${c.id}">${charSVG(c.id,exprOf(c.id))}
        <div class="wn">${c.name}</div><div class="wr">${c.role}</div></button>`).join("")}</div>
      <p class="sub" style="margin-top:10px">已問話題 ${S.asked.length}/${C.characters.reduce((a,c)=>a+c.topics.length,0)}　已取得證詞 ${S.statements.length}/${C.statements.length}</p>`;
    sheet.querySelectorAll("[data-wit]").forEach(b=>b.addEventListener("click",()=>{
      currentWitness=b.dataset.wit; sfx.tap(); renderActors(); renderAsk();
    }));
    return;
  }
  const c=chById(currentWitness);
  sheet.innerHTML=`<h3>💬 盤問 ${c.name}</h3><p class="sub">${c.desc}</p>
    <div class="grid ask-grid" style="grid-template-columns:1fr;gap:7px">
      ${c.topics.map(t=>`<button class="opt-btn" data-topic="${t.id}">${S.asked.includes(t.id)?"✓ ":""}${t.label}</button>`).join("")}
      <button class="opt-btn" id="present-btn">🧾 出示證據卡</button>
      <button class="opt-btn" id="back-wit">↩ 換一位證人</button>
    </div><div class="feedback" id="ask-fb"></div>`;
  sheet.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>{
    const t=c.topics.find(x=>x.id===b.dataset.topic); sfx.tap();
    if(!S.asked.includes(t.id)) S.asked.push(t.id);
    if(t.statement && !S.statements.includes(t.statement)){
      S.statements.push(t.statement);
      setTimeout(()=>toast("⚡ 記低一句證詞<br>去「對質」用證據卡檢查佢。"),600);
    }
    save(); objective();
    say(t.lines,()=>{ if(t.gives) giveEvidence(t.gives); renderAsk(); });
  }));
  $("#back-wit").addEventListener("click",()=>{ currentWitness=null; renderActors(); renderAsk(); });
  $("#present-btn").addEventListener("click",renderPresent);
}
function renderPresent(){
  const sheet=$("#sheet"); const c=chById(currentWitness);
  if(!S.evidence.length){ $("#ask-fb").textContent="未有證據卡，先去搜證。"; $("#ask-fb").className="feedback bad"; return; }
  sheet.innerHTML=`<h3>🧾 出示證據畀 ${c.name}</h3><p class="sub">揀一張證據卡，睇佢點反應。</p>
    <div class="ev-grid present-grid">${S.evidence.map(id=>{const e=evById(id);
      return `<button class="ev-card" data-ev="${id}"><div class="ic">${e.icon}</div><div class="nm">${e.name}</div><div class="tp">${e.type}</div></button>`;}).join("")}</div>
    <div class="sheet-actions"><button class="big-btn" id="present-back">返回話題</button></div>`;
  sheet.querySelectorAll("[data-ev]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.ev; sfx.tap();
    const st=C.statements.find(s=>s.speaker===currentWitness);
    if(C.fakeEvidenceId && id===C.fakeEvidenceId && !(S.appraised||[]).includes(id)){
      say([[currentWitness,"呢張收據……你驗過未？"],["cat","未鑑證嘅證據可信度未明。去「證據卡」撳🔬鑑證先，唔好用佢指人。"]],renderAsk); return;
    }
    if(st && st.requiresGraphEdge && st.breaks[id] && !S.broken.includes(st.id)
       && !S.graphEdges.some(e=>edgeKey(e[0],e[1])===edgeKey(st.requiresGraphEdge[0],st.requiresGraphEdge[1]))){
      say([["cat","呢句係互證大話。先去證據圖連起「輝哥—敏姐」互證邊，先拆得穿。"]],renderAsk);
    } else if(st && st.breaks[id] && !S.broken.includes(st.id)){
      say([["hero",`（出示${evById(id).name}）`]].concat(st.reveal),()=>{
        S.broken.push(st.id); save(); objective(); sfx.good();
        toast("⚡⚠ 矛盾拆穿！<br>"+c.name+"修正咗證詞。"); renderAsk();
      });
    } else if(st && S.broken.includes(st.id)){
      say([[currentWitness,"我已經講晒真話啦，唔該你信我。"]],renderAsk);
    } else {
      S.wrongPresent++; save(); sfx.bad();
      say([[currentWitness,"呢樣同我講嘅嘢有咩關係？"],["cat","好似唔係呢張。試下同佢證詞直接有關嘅證據。"]],renderAsk);
    }
  }));
  $("#present-back").addEventListener("click",renderAsk);
}

/* ---------- 對質 ---------- */
let cfSel={statement:null,evidence:null,type:null};
function renderConfront(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="8px"; sheet.style.width="auto";
  if(!S.statements.length){
    sheet.innerHTML=`<h3>⚡ 證據卡對質</h3><p class="sub">未有證詞。先去「盤問」問三位證人「案發經過」。</p>
      <div class="sheet-actions"><button class="big-btn primary" id="go-ask">去盤問</button></div>`;
    $("#go-ask").addEventListener("click",()=>setMode("ask")); return;
  }
  sheet.innerHTML=`<h3>⚡ 證據卡對質 <span class="small dim">揀證詞 → 揀證據 → 揀矛盾類型</span></h3>
    <div class="grid confront-stmts" style="grid-template-columns:repeat(${C.statements.length},1fr)">
      ${C.statements.map(st=>{const got=S.statements.includes(st.id), done=S.broken.includes(st.id);
        return `<button class="opt-btn ${cfSel.statement===st.id?"sel":""} ${done?"good":""}" data-st="${st.id}" ${got?"":"disabled"}>
        ${done?"✓ 已拆穿":got?nameOf(st.speaker):"未取得證詞"}<br><span class="small">${got?st.text:"去盤問「案發經過」"}</span></button>`;}).join("")}
    </div>
    <div class="ev-row" style="margin-top:10px">
      ${C.evidence.map(e=>{const got=S.evidence.includes(e.id);
        return `<button class="ev-card ${cfSel.evidence===e.id?"sel":""} ${got?"":"locked"}" data-ev="${e.id}" ${got?"":"disabled"}>
        <div class="ic">${got?e.icon:"？"}</div><div class="nm">${got?e.name:"未取得"}</div><div class="tp">${got?e.type:""}</div></button>`;}).join("")}
    </div>
    <div class="type-row">${(C.confrontTypes||["時間","時間區間","地點","人物","物件","動機"]).map(t=>
      `<button class="type-btn ${cfSel.type===t?"sel":""}" data-type="${t}">${t}矛盾</button>`).join("")}</div>
    <div class="sheet-actions"><div class="feedback" id="cf-fb"></div>
    <button class="big-btn primary" id="cf-go">指出矛盾！</button></div>`;
  sheet.querySelectorAll("[data-st]").forEach(b=>b.addEventListener("click",()=>{cfSel.statement=b.dataset.st;sfx.tap();renderConfront();}));
  sheet.querySelectorAll("[data-ev]").forEach(b=>b.addEventListener("click",()=>{cfSel.evidence=b.dataset.ev;sfx.tap();renderConfront();}));
  sheet.querySelectorAll("[data-type]").forEach(b=>b.addEventListener("click",()=>{cfSel.type=b.dataset.type;sfx.tap();renderConfront();}));
  $("#cf-go").addEventListener("click",()=>{
    const fb=$("#cf-fb");
    if(!cfSel.statement||!cfSel.evidence||!cfSel.type){ fb.textContent="三樣都要揀：證詞、證據、矛盾類型（今案留意時間區間）。"; fb.className="feedback bad"; return; }
    const st=C.statements.find(s=>s.id===cfSel.statement);
    if(S.broken.includes(st.id)){ fb.textContent="呢句證詞已經拆穿咗。"; fb.className="feedback ok"; return; }
    if(C.fakeEvidenceId && cfSel.evidence===C.fakeEvidenceId && !(S.appraised||[]).includes(cfSel.evidence)){
      fb.textContent="呢張證據未鑑證，可信度未明。先去「證據卡」撳🔬鑑證，唔好用未驗證據指人。";
      fb.className="feedback bad"; sfx.bad();
    } else if(st.requiresGraphEdge && st.breaks[cfSel.evidence]===cfSel.type
       && !S.graphEdges.some(e=>edgeKey(e[0],e[1])===edgeKey(st.requiresGraphEdge[0],st.requiresGraphEdge[1]))){
      fb.textContent="呢句係互證大話：先去證據圖連起「輝哥—敏姐」互證邊，先拆得穿。";
      fb.className="feedback bad"; sfx.bad();
    } else if(st.breaks[cfSel.evidence]===cfSel.type){
      S.broken.push(st.id); save(); objective(); sfx.good();
      say(st.reveal,()=>{ toast("⚡⚠ 矛盾拆穿！<br>"+nameOf(st.speaker)+"修正咗證詞。"); renderConfront(); });
    } else {
      S.wrongConfront++; save(); sfx.bad();
      fb.textContent = st.breaks[cfSel.evidence]
        ? "證據啱，但矛盾類型唔啱。再諗下係證物可信度、時間、地點、物件定動機。"
        : "呢張證據同句證詞對唔上。"+nameOf(st.speaker)+"反駁咗你，小燈提你睇返證據來源。";
      fb.className="feedback bad";
    }
  });
}

/* ---------- 時間線 ---------- */
let tlSel=null;
function renderTimeline(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="8px"; sheet.style.width="auto";
  const shuffled=(C.timelineShuffle||[2,4,0,3,1]).map(i=>C.timeline[i]);
  sheet.innerHTML=`<h3>🕐 真相時間線 <span class="small dim">點事件卡，再點時間槽放入</span></h3>
    <div class="tl-slots">${C.timeline.map((t,i)=>{
      const placed=Object.keys(S.timeline).find(k=>S.timeline[k]===i);
      const ev=placed?C.timeline.find(x=>x.id===placed):null;
      return `<button class="tl-slot ${ev?"filled":""}" data-slot="${i}"><div class="tm">${t.time}</div>
        <div class="ev">${ev?ev.text:"（空）"}</div></button>`;}).join("")}</div>
    <div class="tl-cards">${shuffled.map(t=>{
      const used=t.id in S.timeline;
      return `<button class="tl-card ${tlSel===t.id?"sel":""} ${used?"used":""}" data-card="${t.id}">${t.text}</button>`;}).join("")}</div>
    <div class="feedback" id="tl-fb"></div>
    <div class="sheet-actions"><button class="big-btn" id="tl-clear">清空重排</button>
    <button class="big-btn primary" id="tl-check">檢查時間線</button></div>`;
  sheet.querySelectorAll("[data-card]").forEach(b=>b.addEventListener("click",()=>{tlSel=b.dataset.card;sfx.tap();renderTimeline();}));
  sheet.querySelectorAll("[data-slot]").forEach(b=>b.addEventListener("click",()=>{
    const slot=+b.dataset.slot;
    if(tlSel){ Object.keys(S.timeline).forEach(k=>{ if(S.timeline[k]===slot) delete S.timeline[k]; });
      S.timeline[tlSel]=slot; tlSel=null; }
    else { Object.keys(S.timeline).forEach(k=>{ if(S.timeline[k]===slot) delete S.timeline[k]; }); }
    save(); sfx.tap(); renderTimeline(); objective();
  }));
  $("#tl-clear").addEventListener("click",()=>{ S.timeline={}; save(); renderTimeline(); });
  $("#tl-check").addEventListener("click",()=>{
    const fb=$("#tl-fb");
    const correct=C.timeline.filter((t,i)=>S.timeline[t.id]===i).length;
    if(correct===C.timeline.length){ fb.textContent="✓ 時間線完全正確，真相次序清楚晒。"; fb.className="feedback ok"; sfx.good(); }
    else { fb.textContent=`啱咗 ${correct}/${C.timeline.length}。留意邊啲事件同證據時間區間衝突，再調整。`; fb.className="feedback bad"; sfx.bad(); }
    objective();
  });
}
function timelineCorrect(){ return C.timeline.filter((t,i)=>S.timeline[t.id]===i).length; }

/* ---------- 證據圖 ---------- */
let gSel=null;
function edgeKey(a,b){ return [a,b].sort().join("|"); }
function renderGraph(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="8px"; sheet.style.width="auto";
  const keySet=new Set(C.graphKeyEdges.map(e=>edgeKey(e[0],e[1])));
  const found=S.graphEdges.filter(e=>keySet.has(edgeKey(e[0],e[1]))).length;
  sheet.innerHTML=`<h3>🕸 證據圖 <span class="small dim">點兩個節點連線・關鍵鏈 ${found}/${C.graphKeyEdges.length}${C.graphNote?"・"+C.graphNote:""}${gSel?"・已揀「"+C.graphNodes.find(n=>n.id===gSel).label+"」再點另一個":""}</span>
    <button class="chip-btn" id="g-clear" style="float:right">清除連線</button></h3>
    <div id="graph-wrap">
      <svg viewBox="0 0 880 290" preserveAspectRatio="none">
      ${S.graphEdges.map(e=>{const a=C.graphNodes.find(n=>n.id===e[0]),b=C.graphNodes.find(n=>n.id===e[1]);
        const key=keySet.has(edgeKey(e[0],e[1]));
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${key?"#5fd08a":"#8a7aa8"}" stroke-width="${key?5:3}" stroke-dasharray="${key?"":"6 5"}"/>
        <text x="${(a.x+b.x)/2}" y="${a.y===b.y?a.y-34:(a.y+b.y)/2-6}" text-anchor="middle" font-size="14" font-weight="bold" fill="${key?"#9fe8bb":"#cdbfe8"}">${e[2]||""}</text>`;}).join("")}
      </svg>
      ${C.graphNodes.map(n=>`<button class="gnode ${gSel===n.id?"sel":""}" data-node="${n.id}"
        style="left:${n.x/880*100}%;top:${n.y/290*100}%">${n.label}<small>${n.kind}</small></button>`).join("")}
    </div>
`;
  sheet.querySelectorAll("[data-node]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.node; sfx.tap();
    if(!gSel){ gSel=id; renderGraph(); return; }
    if(gSel===id){ gSel=null; renderGraph(); return; }
    const a=gSel; gSel=null;
    if(S.graphEdges.some(e=>edgeKey(e[0],e[1])===edgeKey(a,id))){
      S.graphEdges=S.graphEdges.filter(e=>edgeKey(e[0],e[1])!==edgeKey(a,id));
    } else {
      const key=C.graphKeyEdges.find(e=>edgeKey(e[0],e[1])===edgeKey(a,id));
      S.graphEdges.push([a,id,key?key[2]:"有關"]);
      if(key) sfx.good();
      if(C.mutual && edgeKey(a,id)===edgeKey(C.mutual.pair[0],C.mutual.pair[1]))
        setTimeout(()=>toast("🕸 互證邊成立！<br>而家可以用證據拆輝哥同敏姐嘅互證大話。"),80);
    }
    save(); renderGraph(); objective();
  }));
  $("#g-clear").addEventListener("click",()=>{ S.graphEdges=[]; gSel=null; save(); renderGraph(); });
}
function graphFound(){
  const keySet=new Set(C.graphKeyEdges.map(e=>edgeKey(e[0],e[1])));
  return S.graphEdges.filter(e=>keySet.has(edgeKey(e[0],e[1]))).length;
}

/* ---------- 證據卡 ---------- */
let evSel=null;
function renderEvidence(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="8px"; sheet.style.width="auto";
  S.appraised=S.appraised||[];
  sheet.innerHTML=`<h3>🧾 證據卡 ${S.evidence.length}/${C.evidence.length}${C.fakeEvidenceId?" <span class=\"small dim\">可疑證物可🔬鑑證，假證據揀入結論會扣分</span>":""}</h3>
    <div class="ev-grid ev-big">${C.evidence.map(e=>{const got=S.evidence.includes(e.id);
      const fr=window.DETECTIVE_ART.evidenceFrame;
      const done=S.appraised.includes(e.id);
      return `<div class="ev-card ${got?"":"locked"} ${fr?"framed":""} ${evSel===e.id?"sel":""}" data-evcard="${e.id}" ${fr?`style="background-image:url(${fr})"`:""}><div class="ic">${got?e.icon:"？"}</div>
      <div class="nm">${got?e.name:"未取得"}</div><div class="tp">${got?(done?e.appraisal.verdict:e.type):""}</div></div>`;}).join("")}</div>
    <div class="sheet-actions"><div class="feedback" id="ev-fb">點一張已取得嘅證據卡睇詳情${C.fakeEvidenceId?"；可疑證物可以鑑證":""}。</div>
    <button class="big-btn primary hidden" id="ev-appraise">🔬 鑑證呢張證據</button></div>`;
  const showDetail=id=>{
    const e=evById(id); if(!e||!S.evidence.includes(id)) return;
    evSel=id;
    sheet.querySelectorAll("[data-evcard]").forEach(el=>el.classList.toggle("sel",el.dataset.evcard===id));
    const done=S.appraised.includes(id);
    $("#ev-fb").innerHTML=`${e.icon} <b>${e.name}</b>（${e.source}）：${done?e.appraisal.text:e.desc}`;
    $("#ev-fb").className="feedback "+(done&&e.fake?"bad":"ok");
    const btn=$("#ev-appraise");
    btn.classList.toggle("hidden",!(e.appraisal&&!done));
    btn.onclick=()=>{
      if(S.appraised.includes(id)) return;
      S.appraised.push(id); save(); sfx.good();
      const gives=e.appraisal.gives;
      toast(`🔬 鑑證結果<br><b>${e.appraisal.verdict}</b><br><span class="small">${e.appraisal.text}</span>`);
      if(gives && !S.evidence.includes(gives)) setTimeout(()=>giveEvidence(gives),500);
      renderEvidence(); showDetail(id); objective();
    };
  };
  sheet.querySelectorAll(".ev-card").forEach(el=>el.addEventListener("click",()=>{
    sfx.tap(); showDetail(el.dataset.evcard);
  }));
  if(evSel && S.evidence.includes(evSel)) showDetail(evSel);
}

/* ---------- 結論 ---------- */
function renderConclude(){
  const sheet=$("#sheet"); sheet.classList.remove("hidden");
  sheet.style.left="8px"; sheet.style.width="auto";
  const cc=S.conclusion; cc.evidence=cc.evidence||[];
  const group=(title,key,opts)=>`<div><h4>${title}</h4><div class="concl-opts">
    ${opts.map(o=>`<button class="opt-btn ${cc[key]===o[0]?"sel":""}" data-k="${key}" data-v="${o[0]}">${o[1]}</button>`).join("")}</div></div>`;
  const ce=C.conclusionEvidence||{min:2,max:4};
  sheet.innerHTML=`<div class="sheet-head"><h3>📋 提交結論 <span class="small dim">揀${ce.min===ce.max?ce.min:ce.min+"–"+ce.max}張關鍵證據</span></h3>
    <div class="feedback" id="cc-fb"></div>
    <button class="big-btn primary" id="cc-submit">確認提交結案</button></div>
    <div class="concl-grid">
      ${group("邊個係關鍵人物？","who",C.conclusion.who)}
      ${group("佢做咗乜？","method",C.conclusion.method)}
      ${group("點解咁做？","motive",C.conclusion.motive)}
      ${group("點樣同委託人交代？","human",C.conclusion.human)}
    </div>
    <div class="ev-chip-row">
      ${C.evidence.map(e=>{const got=S.evidence.includes(e.id);
        return `<button class="ev-chip ${cc.evidence.includes(e.id)?"sel":""} ${got?"":"locked"}" data-cev="${e.id}" ${got?"":"disabled"}>
        ${got?e.icon+" "+e.name+((S.appraised||[]).includes(e.id)&&e.fake?" ⚠假":""):"？ 未取得"}</button>`;}).join("")}
    </div>
`;
  sheet.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>{
    cc[b.dataset.k]=b.dataset.v; save(); sfx.tap(); renderConclude(); }));
  sheet.querySelectorAll("[data-cev]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.cev, i=cc.evidence.indexOf(id);
    if(i>=0) cc.evidence.splice(i,1);
    else if(cc.evidence.length<(C.conclusionEvidence||{max:4}).max){ cc.evidence.push(id);
      if(C.fakeEvidenceId && id===C.fakeEvidenceId){ save(); sfx.bad(); renderConclude();
        $("#cc-fb").textContent="⚠ 呢張係假證據，揀入結論會扣證據鏈分。建議用鑑證報告代替。";
        $("#cc-fb").className="feedback bad"; return; } }
    else { $("#cc-fb").textContent="最多揀"+(C.conclusionEvidence||{max:4}).max+"張關鍵證據。"; $("#cc-fb").className="feedback bad"; return; }
    save(); sfx.tap(); renderConclude(); }));
  $("#cc-submit").addEventListener("click",()=>{
    const fb=$("#cc-fb");
    if(!cc.who||!cc.method||!cc.motive||!cc.human){ fb.textContent="四部分都要揀齊先提交得。"; fb.className="feedback bad"; return; }
    if(cc.evidence.length<(C.conclusionEvidence||{min:2}).min){ fb.textContent="要揀"+(C.conclusionEvidence||{min:2}).min+"張關鍵證據支持結論。"; fb.className="feedback bad"; return; }
    finishCase();
  });
}
function scoreCase(){
  const cc=S.conclusion;
  const truth = (cc.who===C.truth.culpritId?16:0)+(cc.method===C.truth.methodId?14:0)+(cc.motive===C.truth.motiveId?10:0);
  const keyEv=C.evidence.filter(e=>e.key).map(e=>e.id);
  const pickedKey=(cc.evidence||[]).filter(id=>keyEv.includes(id)).length;
  let chain=Math.round(15*pickedKey/Math.min(keyEv.length,(C.conclusionEvidence||{max:4}).max)
    + 10*graphFound()/C.graphKeyEdges.length);
  const fakePicked=!!(C.fakeEvidenceId && (cc.evidence||[]).includes(C.fakeEvidenceId));
  if(fakePicked) chain=Math.max(0,chain-8);
  const fakeExposed=!C.fakeEvidenceId || (S.appraised||[]).includes(C.fakeEvidenceId);
  const tl=Math.round(15*timelineCorrect()/C.timeline.length);
  const eff=Math.max(0,10 - S.hintsUsed*1 - S.wrongConfront*1 - Math.floor(S.wrongPresent/2));
  const human=cc.human===(C.humanCorrect||"private")?10:cc.human==="silent"?5:2;
  const total=truth+chain+tl+eff+human;
  let grade=total>=90?"S":total>=75?"A":total>=55?"B":"C";
  if(C.fakeEvidenceId && grade==="S" && (!fakeExposed || S.hintsUsed>1 || fakePicked)) grade="A";
  return {truth,chain,tl,eff,human,total,grade,pickedKey,fakePicked,fakeExposed};
}
function finishCase(){
  const sc=scoreCase();
  S.finished=true; S.lastScore=sc;
  if(!S.best || sc.total>S.best.total) S.best={total:sc.total,grade:sc.grade};
  save(); sfx.stamp(); setTimeout(()=>sfx.good(),250);
  showResult(false);
}
function nextCase(){ const i=CASES.findIndex(c=>c.id===C.id); return CASES[i+1]||null; }
function showResult(review){
  const sc=S.lastScore||scoreCase();
  const missed=C.evidence.filter(e=>!S.evidence.includes(e.id));
  $("#game").classList.add("hidden"); $("#home").classList.add("hidden");
  const r=$("#result"); r.classList.remove("hidden");
  r.innerHTML=`<div class="result-panel">
    <div class="result-head"><h2>${review?"📁 案件回顧":"🌆 結案"}《${C.title}》</h2>
    <div class="grade">${sc.grade}</div></div>
    <div style="font-weight:800">總分 ${sc.total}/100　最佳 ${S.best?S.best.grade+"（"+S.best.total+"）":"—"}</div>
    <div class="score-row">
      <div class="score-box"><b>${sc.truth}/40</b><span>真相正確</span></div>
      <div class="score-box"><b>${sc.chain}/25</b><span>證據鏈</span></div>
      <div class="score-box"><b>${sc.tl}/15</b><span>時間線</span></div>
      <div class="score-box"><b>${sc.eff}/10</b><span>調查效率</span></div>
      <div class="score-box"><b>${sc.human}/10</b><span>人情處理</span></div>
    </div>
    <div class="truth"><b>真相：</b>${C.truth.summary}<br>
      <b>時間線：</b>${C.timeline.map(t=>t.time+" "+t.text).join(" → ")}<br>
      <b>證據：</b>${S.evidence.length}/${C.evidence.length}${missed.length?"，未取得："+missed.map(e=>e.name).join("、"):"，全齊！"}
           　<b>矛盾拆穿：</b>${S.broken.length}/${C.statements.length}　<b>證據圖關鍵鏈：</b>${graphFound()}/${C.graphKeyEdges.length}　<b>提示：</b>${S.hintsUsed}次${C.fakeEvidenceId?`　<b>假證據：</b>${(S.appraised||[]).includes(C.fakeEvidenceId)?"已鑑證識破":"未鑑證"}`:""}</div>
    <p class="epi">${C.epilogue}</p>
    <div class="home-btns">
      <button class="big-btn primary" id="res-home">返偵探社</button>
      ${nextCase()?`<button class="big-btn" id="res-next">下一案《${nextCase().title}》▸</button>`:""}
      <button class="big-btn" id="res-replay">重玩刷評級</button>
    </div></div>`;
  $("#res-home").addEventListener("click",showHome);
  const nb=$("#res-next"); if(nb) nb.addEventListener("click",()=>{ selectCase(nextCase().id); startGame(false); });
  $("#res-replay").addEventListener("click",()=>{ const best=S.best; S=freshState(); S.best=best; save(); startGame(true); });
}

/* ---------- 提示 ---------- */
$("#btn-hint").addEventListener("click",()=>{
  const mode=(S.mode==="evidence"&&!C.hints.evidence)?"search":S.mode;
  const lv=Math.min(2,(S.hintLevel[mode]||0));
  S.hintLevel[mode]=lv+1; S.hintsUsed++; save(); sfx.tap();
  toast(`💡 小燈提示 ${lv+1}/3<br>${C.hints[mode][lv]}`);
  objective();
});

/* ---------- 主畫面／流程 ---------- */
function showHome(){
  $("#result").classList.add("hidden"); $("#game").classList.add("hidden");
  $("#credits").classList.add("hidden");
  $("#home").classList.remove("hidden");
  $("#home-bg").innerHTML=sceneSVG();
  $("#case-tabs").innerHTML=CASES.map((c,ci)=>{
    const st=caseState(c.id);
    const tag=st&&st.finished?("✓ "+(st.best?st.best.grade:"完成"))
      : st&&(st.evidence.length||st.asked.length)?"進行中":"未開始";
    return `<button class="case-tab ${c.id===C.id?"sel":""}" data-case="${c.id}">
      <b>${c.tabLabel||["教學案","正式案 1","正式案 2","正式案 3"][ci]||("案件 "+(ci+1))}</b><span>《${c.title}》・${tag}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>{
    sfx.tap(); selectCase(b.dataset.case); save(); showHome(); }));
  $("#case-chapter").textContent=C.chapter+(C.difficulty?"　"+C.difficulty:"");
  $("#case-minutes").textContent="⏱ "+C.minutes;
  $("#case-title").textContent="《"+C.title+"》";
  $("#case-brief").textContent=C.brief;
  $("#case-place").textContent="委託人："+C.client+"　地點："+C.place;
  const saved=caseState(C.id);
  const hasProgress=saved && (saved.evidence.length||saved.asked.length) && !saved.finished;
  $("#btn-continue").classList.toggle("hidden",!hasProgress);
  $("#btn-start").textContent=hasProgress?"重新開始":"開始調查";
  const best=(saved&&saved.best)||S.best;
  $("#case-best").textContent=best?("最佳評級 "+best.grade):"未完成";
  $("#btn-review").classList.toggle("hidden",!(saved&&saved.finished));
}
function startGame(fresh){
  if(fresh){ const best=S.best; S=freshState(); S.best=best; }
  currentWitness=null; cfSel={statement:null,evidence:null,type:null}; tlSel=null; gSel=null; evSel=null;
  $("#home").classList.add("hidden"); $("#result").classList.add("hidden");
  $("#game").classList.remove("hidden");
  $("#scene").innerHTML=sceneSVG();
  save(); setMode(S.mode&&S.mode!=="evidence"?S.mode:"search");
  if(fresh) say(C.opening||[["cat","暮探，珍姐把黃昏傘唔見咗。"],["hero","先搜證，再盤問。證據唔會講大話。"]]);
}
$("#btn-start").addEventListener("click",()=>{ sfx.tap(); startGame(true); });
$("#btn-continue").addEventListener("click",()=>{ selectCase(C.id); sfx.tap(); startGame(false); });
$("#btn-review").addEventListener("click",()=>{ selectCase(C.id); showResult(true); });
$("#btn-home").addEventListener("click",()=>{ save(); showHome(); });
$("#btn-credits").addEventListener("click",()=>{ sfx.tap();
  $("#home").classList.add("hidden"); $("#credits").classList.remove("hidden"); });
$("#btn-credits-back").addEventListener("click",()=>{ sfx.tap(); showHome(); });
/* 開頭「暮水流工作室作品」:自動入主頁,可㩒跳過,唔阻存檔繼續 */
let splashDone=false;
function dismissSplash(){
  if(splashDone) return; splashDone=true;
  const sp=$("#splash"); sp.classList.add("fade");
  setTimeout(()=>sp.classList.add("hidden"),380);
}
$("#splash").addEventListener("click",dismissSplash);
setTimeout(dismissSplash,1800);
$("#btn-mute").addEventListener("click",e=>{
  settings.mute=!settings.mute; saveSettings();
  e.currentTarget.textContent=settings.mute?"🔇":"🔊";
  toast(settings.mute?"已靜音":"音效開啟");
});

/* ---------- 全屏橫向 ---------- */
async function goLandscape(){
  try{ await document.documentElement.requestFullscreen(); }catch(e){}
  try{ if(screen.orientation&&screen.orientation.lock) await screen.orientation.lock("landscape"); }catch(e){
    toast("瀏覽器唔畀自動橫向，請手動旋轉手機。"); }
}
$("#auto-landscape").addEventListener("click",goLandscape);
$("#btn-fs").addEventListener("click",goLandscape);
$("#btn-home-fs").addEventListener("click",goLandscape);
function checkOrientation(){
  const portrait=window.innerHeight>window.innerWidth;
  $("#rotate").classList.toggle("hidden",!portrait);
  if(S.mode==="search" && !$("#game").classList.contains("hidden")) renderSearch();
}
window.addEventListener("resize",checkOrientation);
window.addEventListener("orientationchange",()=>setTimeout(checkOrientation,200));

/* ---------- 初始化 ---------- */
$("#btn-mute").textContent=settings.mute?"🔇":"🔊";
SAVE=loadAll(); selectCase(SAVE.currentCaseId||CASES[0].id);
showHome(); checkOrientation();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
/* 測試鈎（唔顯示畀玩家） */
window.__DETECTIVE__={ state:()=>JSON.parse(JSON.stringify(S)), score:scoreCase,
  timelineCorrect, graphFound, caseId:()=>C.id,
  saveAll:()=>JSON.parse(JSON.stringify(SAVE)), version:"case3-fake-receipt-1" };
})();
