/* v29.5.8 trailer: autoplay on title screen. Browsers block autoplay
   with sound, so try with sound first, fall back to muted autoplay and
   show a clear unmute button. Game music stays off on the title screen
   (musicInit gated on started); entering the map stops the trailer and
   starts game music. No intervals, no save changes. */
(function(){
"use strict";
var wrap=document.getElementById("mmTrailerWrap"),
    video=document.getElementById("mmTrailerVideo"),
    openBtn=document.getElementById("mmTrailerBtn"),
    skipBtn=document.getElementById("mmTrailerSkip"),
    unmuteBtn=document.getElementById("mmTrailerUnmute");
if(!wrap||!video||!openBtn||!skipBtn)return;
/* v29.5.9 分檔: 宣傳片數據喺 assets/trailer-data.js (base64), 呢度注入 src/poster */
if(window.MM_TRAILER){if(window.MM_TRAILER.poster)video.poster=window.MM_TRAILER.poster;if(window.MM_TRAILER.src&&!video.getAttribute("src"))video.src=window.MM_TRAILER.src;}

function syncUnmute(){
  if(unmuteBtn)unmuteBtn.style.display=(wrap.classList.contains("on")&&video.muted&&!video.paused)?"":"none";
}
function stopTrailer(reset){
  try{video.pause();if(reset)video.currentTime=0;}catch(e){}
  wrap.classList.remove("on");syncUnmute();
}
function playTrailer(){
  wrap.classList.add("on");
  video.muted=false;video.volume=1;
  var p;
  try{p=video.play();}catch(e){p=null;}
  if(p&&p.catch)p.catch(function(){
    /* autoplay with sound blocked: muted autoplay is allowed */
    video.muted=true;
    var p2;try{p2=video.play();}catch(e){p2=null;}
    if(p2&&p2.then)p2.then(syncUnmute).catch(syncUnmute);else syncUnmute();
  });
  else syncUnmute();
}
openBtn.addEventListener("click",function(){try{video.currentTime=0;}catch(e){}playTrailer();});
if(unmuteBtn)unmuteBtn.addEventListener("click",function(){
  video.muted=false;video.volume=1;
  var p;try{p=video.play();}catch(e){p=null;}
  if(p&&p.catch)p.catch(function(){video.muted=true;var p2;try{p2=video.play();}catch(e){}if(p2&&p2.then)p2.then(syncUnmute).catch(syncUnmute);});
  syncUnmute();
});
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
window.__mm2958={version:"v29.5.8測試版",
  trailerOpen:function(){return wrap.classList.contains("on");},
  trailerPlaying:function(){return !video.paused&&!video.ended;},
  trailerMuted:function(){return !!video.muted;}};
/* default: autoplay as soon as the title screen loads */
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",playTrailer);
else playTrailer();
})();
