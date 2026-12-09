// Yummy Kef — effects: gold particles, scroll reveal, glow, and an original ambient melody (tap the ♪ button).
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches
var st=document.createElement('style')
st.textContent='html{scroll-behavior:smooth}#fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}#app{position:relative;z-index:1}'
+'.hero img{animation:glow 3s ease-in-out infinite alternate}@keyframes glow{from{box-shadow:0 0 6px #e0b72f55}to{box-shadow:0 0 34px #e0b72fcc}}'
+'.hero h1{background:linear-gradient(90deg,#b8922a,#fff2b0,#e0b72f,#b8922a);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 5s linear infinite}@keyframes shine{to{background-position:-250% 0}}'
+'.fx-r{opacity:0;transform:translateY(26px);animation:none!important;transition:opacity .6s ease,transform .6s ease}.fx-r.in{opacity:1;transform:none}'
+'.it{transition:transform .2s,box-shadow .2s}.it:active{transform:scale(.98);box-shadow:0 0 14px #e0b72f55}.nav a:active{background:#e0b72f;color:#000}'
+'#mus{position:fixed;bottom:18px;right:18px;width:52px;height:52px;border-radius:50%;border:2px solid #e0b72f;background:#16161a;color:#e0b72f;font-size:24px;z-index:20;cursor:pointer;animation:pulse 2s infinite}#mus.on{animation:none;background:#e0b72f;color:#000}@keyframes pulse{0%{box-shadow:0 0 0 0 #e0b72f88}100%{box-shadow:0 0 0 16px #e0b72f00}}'
document.head.appendChild(st)
// particles
var cv=document.createElement('canvas');cv.id='fx';document.body.prepend(cv)
var g=cv.getContext('2d'),W,H,P=[]
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener('resize',size)
for(var i=0;i<(rm?0:38);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,v:Math.random()*.4+.15,a:Math.random()*.5+.15,d:Math.random()*6.28})
function tick(){g.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.v;p.d+=.01;p.x+=Math.sin(p.d)*.3;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fillStyle='rgba(224,183,47,'+p.a+')';g.fill()});requestAnimationFrame(tick)}
if(P.length)tick()
// scroll reveal
var io=('IntersectionObserver' in window&&!rm)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06}):null
function scan(){if(!io)return;document.querySelectorAll('.it:not(.fx-r),h2:not(.fx-r)').forEach(function(el){el.classList.add('fx-r');io.observe(el)})}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan()
// original ambient melody (no copyrighted music), starts only when the button is tapped
var ctx,master,on=false,timer,step=0
var CH=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]]
function note(f,t,d,type,vol){var o=ctx.createOscillator(),gn=ctx.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.05);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(master);o.start(t);o.stop(t+d+.05)}
function bar(){var c=CH[step%4],t=ctx.currentTime+.05;c.forEach(function(f){note(f,t,2.8,'sine',.09)});note(c[0]/2,t,2.8,'sine',.12);[0,.6,1.2,1.8].forEach(function(o,i){note(c[(i+step)%3]*2,t+o,1.2,'triangle',.07)});step++}
var b=document.createElement('button');b.id='mus';b.textContent='🎵';b.setAttribute('aria-label','Music');document.body.appendChild(b)
b.onclick=function(){
 if(!ctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.6;var lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;master.connect(lp);lp.connect(ctx.destination)}
 on=!on
 if(on){ctx.resume();bar();timer=setInterval(bar,2400)}else{clearInterval(timer);ctx.suspend()}
 b.classList.toggle('on',on);b.textContent=on?'🔊':'🎵'}
})()
