// Plays serenade.m4a (looped, soft volume) when the visitor taps the music button. Must load AFTER fx.js.
(function(){
var b=document.getElementById('mus');if(!b)return
var a=new Audio('serenade.m4a');a.loop=true;a.volume=.4;a.preload='none'
var on=false
function set(v){on=v;b.classList.toggle('on',v);b.textContent=v?'🔊':'🎵'}
b.onclick=function(){
 if(!on){a.play().then(function(){set(true)}).catch(function(){set(false)})}else{a.pause();set(false)}}
document.addEventListener('visibilitychange',function(){if(document.hidden&&on){a.pause();set(false)}})
})()
