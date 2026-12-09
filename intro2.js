// Yummy Kef — cinematic intro v2: logo -> camera pushes toward the restaurant door -> screen opens onto the menu.
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
try{if(sessionStorage.getItem('introSeen'))return;sessionStorage.setItem('introSeen','1')}catch(e){}
var st=document.createElement('style')
st.textContent='#intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:#050505}'
+'#intro .h{position:absolute;left:0;right:0;height:50.6%;background:#050505;transition:transform 1.1s cubic-bezier(.77,0,.18,1);z-index:1}#intro .t{top:0}#intro .b{bottom:0}'
+'#intro.go .t{transform:translateY(-101%)}#intro.go .b{transform:translateY(101%)}'
+'#intro .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .7s,transform 1.1s;z-index:2}#intro.go .c{opacity:0;transform:scale(1.3)}#intro.next .c{opacity:0}'
+'#intro .ring{width:210px;height:210px;position:relative}#intro svg{position:absolute;inset:0;transform:rotate(-90deg)}'
+'#intro circle{fill:none;stroke:#e0b72f;stroke-width:2;stroke-dasharray:622;stroke-dashoffset:622;animation:dr 1.5s ease-out forwards}@keyframes dr{to{stroke-dashoffset:0}}'
+'#intro .c img{position:absolute;inset:15px;width:180px;height:180px;border-radius:50%;opacity:0;transform:scale(.7);animation:lg 1.3s .5s ease-out forwards;box-shadow:0 0 40px #e0b72f55}@keyframes lg{to{opacity:1;transform:scale(1)}}'
+'#intro .nm{margin-top:28px;color:#e0b72f;font:22px Georgia,serif;letter-spacing:.45em;padding-left:.45em;opacity:0;animation:nm 1.3s 1.3s ease-out forwards}@keyframes nm{from{opacity:0;letter-spacing:1em}to{opacity:1;letter-spacing:.45em}}'
+'#intro .tg{margin-top:12px;color:#cdbb82;font:16px sans-serif;opacity:0;animation:tg 1s 2.2s forwards}@keyframes tg{to{opacity:1}}'
// restaurant scene: widescreen frame, slow push toward the open door, warm light grows
+'#intro .sc{position:absolute;left:50%;top:50%;width:min(100vw,177.7vh);aspect-ratio:16/9;transform:translate(-50%,-50%);overflow:hidden;opacity:0;transition:opacity 1s,transform 1.2s cubic-bezier(.6,0,.3,1);z-index:2;pointer-events:none}'
+'#intro .sc img{width:100%;height:100%;object-fit:cover;display:block;transform-origin:53% 74%}'
+'#intro .sc .gl{position:absolute;inset:0;background:radial-gradient(circle at 53% 74%,rgba(255,196,120,.85),rgba(255,160,70,.25) 14%,transparent 34%);opacity:0;mix-blend-mode:screen}'
+'#intro .sc .vg{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,#000 100%)}'
+'#intro.next .sc{opacity:1}#intro.next .sc img{animation:push 4s cubic-bezier(.5,.05,.35,1) forwards}#intro.next .sc .gl{animation:gl 4s ease-in forwards}'
+'@keyframes push{from{transform:scale(1)}to{transform:scale(2.9)}}@keyframes gl{0%{opacity:0}60%{opacity:.35}100%{opacity:1}}'
+'#intro.go .sc{opacity:0;transform:translate(-50%,-50%) scale(1.6)}'
+'html.cine .hero{animation:hr 1.8s cubic-bezier(.2,.7,.2,1) both}@keyframes hr{from{opacity:0;transform:scale(1.18);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}'
+'html.cine .nav{animation:nv 1.2s .6s both}@keyframes nv{from{opacity:0;transform:translateY(-34px)}to{opacity:1;transform:none}}'
document.head.appendChild(st)
var d=document.createElement('div');d.id='intro'
d.innerHTML='<div class="h t"></div><div class="h b"></div><div class="sc"><img src="restaurant.jpg" alt=""><div class="gl"></div><div class="vg"></div></div><div class="c"><div class="ring"><svg viewBox="0 0 210 210"><circle cx="105" cy="105" r="99"/></svg><img src="logo.jpg" alt=""></div><div class="nm">YUMMY KEF</div><div class="tg">هنا تباع السعادة خلسة</div></div>'
document.body.appendChild(d)
var root=document.documentElement,done=false,t0=Date.now(),scene=false
var pre=new Image();pre.onload=function(){scene=true};pre.src='restaurant.jpg'
root.style.overflow='hidden'
function exit(){if(done)return;done=true;root.classList.add('cine');d.classList.add('go');root.style.overflow=''
 setTimeout(function(){d.remove()},1500);setTimeout(function(){root.classList.remove('cine')},3200)}
function w(){if(done)return;if(!document.querySelector('.hero')&&Date.now()-t0<9000)return setTimeout(w,150);exit()}
d.onclick=exit
setTimeout(function(){if(done)return;if(scene){d.classList.add('next');setTimeout(w,3700)}else w()},2900)
})()
