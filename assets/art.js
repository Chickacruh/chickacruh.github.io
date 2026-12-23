(()=>{
const stage=document.querySelector('.fl-stage'),calm=document.getElementById('calm');if(!stage)return;
const its=[...stage.querySelectorAll('.fl')].map((el,i)=>({el,d:+el.dataset.d,p:i*1.7,s:.35+(i%4)*.07,x:0,y:0,k:1,rx:0,ry:0,on:0,vid:el.querySelector('video'),cx:0,cy:0,w:1,h:1}));
let still=matchMedia('(prefers-reduced-motion: reduce)').matches,seen=false,raf=0,px=-1e4,py=-1e4,act=null;
const wide=matchMedia('(min-width:900px)');
// centers are measured without the movement, so the push never feeds back on itself
const measure=()=>{const o=stage.getBoundingClientRect();its.forEach(t=>{t.w=t.el.offsetWidth;t.h=t.el.offsetHeight;t.cx=t.el.offsetLeft+t.w/2;t.cy=t.el.offsetTop+t.h/2})};
const frame=now=>{raf=0;if(still||!seen)return;const T=now/1000,o=stage.getBoundingClientRect(),mx=px-o.left,my=py-o.top,big=wide.matches,a=big?1:.4;
for(const t of its){let X=Math.sin(T*t.s+t.p)*7*t.d*a,Y=Math.cos(T*t.s*.83+t.p)*9*t.d*a,K=1,RX=0,RY=0;
if(big&&px>-9e3){const dx=t.cx-mx,dy=t.cy-my,r=Math.hypot(dx,dy)||1;
if(t===act){K=1.06;RY=Math.max(-1,Math.min(1,-dx/(t.w/2)))*9;RX=Math.max(-1,Math.min(1,dy/(t.h/2)))*9;X*=.2;Y*=.2}
else{const R=460,f=Math.max(0,1-r/R);X+=dx/r*f*f*46*t.d;Y+=dy/r*f*f*46*t.d;if(act)K=.98}}
else if(t===act)K=1.04;
t.x+=(X-t.x)*.09;t.y+=(Y-t.y)*.09;t.k+=(K-t.k)*.12;t.rx+=(RX-t.rx)*.12;t.ry+=(RY-t.ry)*.12;
t.el.style.transform=`perspective(900px) translate3d(${t.x.toFixed(2)}px,${t.y.toFixed(2)}px,0) rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg) scale(${t.k.toFixed(3)})`}
raf=requestAnimationFrame(frame)};
const go=()=>{if(!raf&&!still&&seen)raf=requestAnimationFrame(frame)};
const film=t=>{if(!t.vid)return;if(t.on&&!still)t.vid.play().catch(()=>{});else t.vid.pause()};
const label=()=>{calm.textContent=still?'Start motion':'Pause motion'};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===stage){seen=e.isIntersecting;go();return}const t=its.find(t=>t.el===e.target);t.on=e.isIntersecting;film(t)}),{rootMargin:'80px'});
io.observe(stage);its.forEach(t=>{if(t.vid)io.observe(t.el);const lift=()=>{act=t;t.el.style.zIndex=5;go()},drop=()=>{if(act===t)act=null;t.el.style.zIndex=''};
t.el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')lift()});t.el.addEventListener('pointerleave',drop);t.el.addEventListener('focusin',()=>{if(t.el.querySelector(':focus-visible'))lift()});t.el.addEventListener('focusout',drop)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX;py=e.clientY}},{passive:true});document.documentElement.addEventListener('pointerleave',()=>{px=py=-1e4});
new ResizeObserver(measure).observe(stage);measure();
calm.onclick=()=>{still=!still;label();if(still)its.forEach(t=>{t.el.style.transform='';t.x=t.y=t.rx=t.ry=0;t.k=1});its.forEach(film);go()};calm.removeAttribute('aria-pressed');label();
const d=document.getElementById('zoom'),box=document.getElementById('zoom-in');
stage.querySelectorAll('button.fl-b').forEach(b=>b.onclick=()=>{const m=b.querySelector('img,video'),c=m.cloneNode();c.removeAttribute('loading');if(c.tagName==='VIDEO'){c.controls=true;c.muted=true;c.autoplay=!still}box.replaceChildren(c);d.showModal()});
d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||e.target===box)d.close()};d.onclose=()=>box.replaceChildren();
})();
