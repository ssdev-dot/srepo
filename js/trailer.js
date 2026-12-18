/* v29.9 RC trailer: title-screen autoplay WITH SOUND by default.
   Browsers may still block audible autoplay before any user gesture
   (Chrome/Android/iOS policy) — that cannot be bypassed in code.
   Strategy to get sound as early as the browser allows:
   1. video element has NO muted attribute; first play() is unmuted.
   2. If blocked, muted autoplay fallback so the film still runs, with a
      clear unmute button.
   3. The FIRST tap/click/keypress anywhere on the title screen (not
      just the unmute button) unmutes immediately — no extra step.
   4. Retry audible play on pageshow / visibility return / window focus
      (installed-app / high-engagement browsers may allow it then).
   Game music stays off on the title screen; entering the map stops the
   trailer and starts game music. No intervals, no save changes. */
(function(){
"use strict";
var wrap=document.getElementById("mmTrailerWrap"),
    video=document.getElementById("mmTrailerVideo"),
    openBtn=document.getElementById("mmTrailerBtn"),
    skipBtn=document.getElementById("mmTrailerSkip"),
    unmuteBtn=document.getElementById("mmTrailerUnmute");
if(!wrap||!video||!openBtn||!skipBtn)return;
if(window.MM_TRAILER){if(window.MM_TRAILER.poster)video.poster=window.MM_TRAILER.poster;if(window.MM_TRAILER.src&&!video.getAttribute("src"))video.src=window.MM_TRAILER.src;}
video.defaultMuted=false;video.muted=false;video.volume=1;
video.removeAttribute("muted");

function syncUnmute(){
  if(unmuteBtn)unmuteBtn.style.display=(wrap.classList.contains("on")&&video.muted&&!video.paused)?"":"none";
}
function stopTrailer(reset){
  try{video.pause();if(reset)video.currentTime=0;}catch(e){}
  wrap.classList.remove("on");syncUnmute();
}
function tryAudible(){
  video.muted=false;video.volume=1;
  var p;try{p=video.play();}catch(e){p=null;}
  if(p&&p.then)return p.then(function(){syncUnmute();return true;}).catch(function(){return false;});
  syncUnmute();return Promise.resolve(!video.paused);
}
function playTrailer(){
  if(typeof started!=="undefined"&&started)return; /* v29.9 RC: 入咗地圖唔好蓋宣傳片 */
  var _t=document.getElementById("title");if(_t&&_t.style.display==="none")return;
  wrap.classList.add("on");
  tryAudible().then(function(ok){
    if(ok||!wrap.classList.contains("on"))return;
    /* audible autoplay blocked by browser policy: muted fallback */
    video.muted=true;
    var p2;try{p2=video.play();}catch(e){p2=null;}
    if(p2&&p2.then)p2.then(syncUnmute).catch(syncUnmute);else syncUnmute();
  });
}
function unmuteNow(){
  if(!wrap.classList.contains("on")||!video.muted)return;
  tryAudible().then(function(ok){
    if(!ok){video.muted=true;var p;try{p=video.play();}catch(e){}if(p&&p.then)p.then(syncUnmute).catch(syncUnmute);}
  });
}
openBtn.addEventListener("click",function(){try{video.currentTime=0;}catch(e){}playTrailer();});
if(unmuteBtn)unmuteBtn.addEventListener("click",unmuteNow);
/* first interaction anywhere unmutes (skip/enter handle themselves) */
["pointerdown","touchend","keydown"].forEach(function(ev){
  document.addEventListener(ev,function(e){
    if(e.target===skipBtn)return;
    unmuteNow();
  },true);
});
document.addEventListener("visibilitychange",function(){if(!document.hidden)unmuteNow();});
window.addEventListener("pageshow",unmuteNow);
window.addEventListener("focus",unmuteNow);
video.addEventListener("volumechange",syncUnmute);
video.addEventListener("playing",syncUnmute);
skipBtn.addEventListener("click",function(){stopTrailer(true);});
video.addEventListener("ended",function(){stopTrailer(true);});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&wrap.classList.contains("on"))stopTrailer(true);
});
["startBtn","continueBtn"].forEach(function(id){
  var b=document.getElementById(id);
  if(b)b.addEventListener("click",function(){stopTrailer(true);},true);
});
window.__mmTrailer={version:"v29.9 RC",
  trailerOpen:function(){return wrap.classList.contains("on");},
  trailerPlaying:function(){return !video.paused&&!video.ended;},
  trailerMuted:function(){return !!video.muted;},
  trailerVolume:function(){return video.volume;}};
window.__mm2958=window.__mmTrailer;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",playTrailer);
else playTrailer();
})();
