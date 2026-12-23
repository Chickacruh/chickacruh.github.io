// More work: a binder of flip cards. Cards found in the card pack show up face up.
(()=>{'use strict';const B=document.getElementById('binder');if(!B)return;
const $=s=>B.querySelector(s),cards=[...B.querySelectorAll('.bc')],KEY='daugherty-binder-v1',calm=matchMedia('(prefers-reduced-motion: reduce)');
const read=k=>{try{const a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const up=new Set(['mind-link-wrist','jbc-fresh',...read(KEY),...read('daugherty-cards-v1')]);
B.classList.add('js');
const segs=[...B.querySelectorAll('.bn-seg i')],all=$('.bn-all');
function paint(){let n=0;const by={};cards.forEach(c=>{const on=up.has(c.dataset.id);c.classList.toggle('up',on);c.querySelector('.bc-back').inert=on;c.querySelector('.bc-face').inert=!on;if(on){n++;by[c.dataset.r]=(by[c.dataset.r]||0)+1}});
 $('.bn-n').textContent=n;segs.forEach((s,i)=>s.classList.toggle('on',i<n));B.querySelectorAll('[data-of]').forEach(e=>{e.textContent=(by[e.dataset.of]||0)+'/'+e.dataset.t});all.textContent=n===cards.length?'Turn all face down':'Flip all'}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...up].filter(x=>cards.some(c=>c.dataset.id===x))))}catch(e){}};
cards.forEach(c=>c.querySelector('.bc-back').addEventListener('click',()=>{up.add(c.dataset.id);save();paint();c.querySelector('.bc-face').focus({preventScroll:true})}));
all.addEventListener('click',()=>{if(cards.every(c=>up.has(c.dataset.id)))cards.forEach(c=>up.delete(c.dataset.id));else cards.forEach((c,i)=>setTimeout(()=>{up.add(c.dataset.id);paint();save()},calm.matches?0:i*55));save();paint()});
const views=[...B.querySelectorAll('[data-view]')];
views.forEach(b=>b.addEventListener('click',()=>{views.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));B.classList.toggle('list',b.dataset.view==='list')}));
const sp=[...B.querySelectorAll('.bn-s')],prev=$('.bn-prev'),next=$('.bn-next');let at=0;
function turn(i,move){i=Math.max(0,Math.min(sp.length-1,i));const d=i-at;at=i;sp.forEach((s,k)=>s.classList.toggle('now',k===i));prev.disabled=!i;next.disabled=i===sp.length-1;$('.bn-at').textContent=`Pages ${i*2+1} and ${i*2+2} of ${sp.length*2}`;
 if(move&&d&&!calm.matches){const p=sp[i].children[d>0?1:0];p.animate([{transform:`perspective(1800px) rotateY(${d>0?70:-70}deg)`,opacity:.3},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'})}}
prev.addEventListener('click',()=>turn(at-1,1));next.addEventListener('click',()=>turn(at+1,1));
let x0=null,y0=0,slid=false;const book=$('.bn-book');
book.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;slid=false});
addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>70&&Math.abs(d)>1.5*Math.abs(e.clientY-y0)&&matchMedia('(min-width:901px)').matches){slid=true;turn(at+(d<0?1:-1),1)}x0=null});
addEventListener('pointercancel',()=>{x0=null});
book.addEventListener('click',e=>{if(slid){e.preventDefault();e.stopPropagation();slid=false}},true);book.addEventListener('dragstart',e=>e.preventDefault());
turn(0);paint()})();
