// The page loader's switch (PageLoader.jsx draws it). A plain module: the root
// layout (server) prints PAGE_LOADER_SCRIPT into <head>, so it runs before the
// first paint and before any other JavaScript has loaded.
//
// <html data-page-loading> is the one flag: while it is there the loader covers
// the page, the floating buttons step aside and the page's own animations wait
// (PageLoader.module.css). Without JavaScript the flag is never set, so the
// page simply shows.
//
// For the very first frame its value is "first", which leaves the page itself
// out: laying out a whole page takes a slow phone a second or more, and the
// loader would only appear after that.
//
// It is taken off when the page is ready:
// - all of the page is in: the mark that ends <body> in the layout is there and
//   no part is still to follow (React's `B:` templates). The data behind the
//   page comes after that mark, and a slow phone needs seconds to read it;
// - the fonts are in;
// - every picture in the first screen is in (the ones further down load as the
//   visitor scrolls, as before);
// - nothing on the page says it is still busy (`data-page-busy`: the magazine
//   reader, until its book is open);
// - React has taken over, so the page's buttons work (PageLoaderSignal). Once
//   everything above is in, this is given REACT_MS more, no longer.
// Nobody is kept waiting longer than MAX_MS (MAX_BUSY_MS for a busy page).
//
// Moving between pages: src/instrumentation-client.js calls `leave` when a
// visitor heads for another page, PageLoaderSignal calls `arrive` once it is in
// place. A change of filters (same path) does not bring the loader up. Back to a
// page that is still busy (a magazine opening again) does.

// Sent on window when the loader leaves, for anything timed from the reveal.
export const PAGE_READY_EVENT = "inkarp:page-ready";

const MIN_MS = 400;
const MAX_MS = 10000;
const MAX_BUSY_MS = 25000;
const REACT_MS = 600;
// Back and forward are normally instant: the loader only comes if they are not.
const BACK_DELAY_MS = 200;
const CHECK_MS = 80;

export const PAGE_LOADER_SCRIPT = `(function(){
var d=document,h=d.documentElement,path=location.pathname,live=false,waiting=false,since=0,seen=0,timer=0;
function on(){return h.hasAttribute("data-page-loading")}
function busy(){return !!d.querySelector("[data-page-busy]")}
function whole(){return d.readyState!=="loading"||(!!d.querySelector("[data-page-end]")&&!d.querySelector('template[id^="B:"]'))}
function pictures(){
  for(var i=0,a=d.images;i<a.length;i++){
    if(a[i].complete)continue;
    var b=a[i].getBoundingClientRect();
    if(b.width>1&&b.height>1&&b.bottom>0&&b.right>0&&b.top<innerHeight&&b.left<innerWidth)return true;
  }
  return false;
}
function ready(){
  if(waiting||h.getAttribute("data-page-loading")==="first"||!whole()||busy())return false;
  if((d.fonts&&d.fonts.status==="loading")||pictures()){seen=0;return false}
  if(live)return true;
  seen=seen||performance.now();
  return performance.now()-seen>${REACT_MS};
}
function hide(){
  clearTimeout(timer);waiting=false;
  if(!on())return;
  h.removeAttribute("data-page-loading");
  window.dispatchEvent(new Event("${PAGE_READY_EVENT}"));
}
function check(){
  var shown=performance.now()-since;
  if(shown>=${MIN_MS}&&(ready()||shown>(busy()?${MAX_BUSY_MS}:${MAX_MS})))return hide();
  timer=setTimeout(check,${CHECK_MS});
}
function show(){
  clearTimeout(timer);since=performance.now();seen=0;
  h.setAttribute("data-page-loading","");
  check();
}
window.__pageLoader={
  leave:function(url,type){
    var to;try{to=new URL(url,location.href)}catch(e){return}
    if(to.origin!==location.origin||to.pathname===path)return;
    waiting=true;
    if(type!=="traverse")return show();
    clearTimeout(timer);timer=setTimeout(show,${BACK_DELAY_MS});
  },
  arrive:function(){live=true;waiting=false;path=location.pathname;if(on())return;clearTimeout(timer);if(busy())show()}
};
window.addEventListener("pageshow",function(e){if(e.persisted)hide()});
show();
h.setAttribute("data-page-loading","first");
function rest(){if(h.getAttribute("data-page-loading")==="first")h.setAttribute("data-page-loading","")}
requestAnimationFrame(function(){requestAnimationFrame(rest)});
setTimeout(rest,3000);
})()`;
