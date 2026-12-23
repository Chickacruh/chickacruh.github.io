// phone menu: closes after a choice, a tap outside, or Escape
(()=>{const m=document.querySelector('.mm');if(!m)return;const s=m.querySelector('summary');
m.addEventListener('click',e=>{if(e.target.closest('a'))m.open=false});
document.addEventListener('pointerdown',e=>{if(m.open&&!m.contains(e.target))m.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;s.focus()}})})();
