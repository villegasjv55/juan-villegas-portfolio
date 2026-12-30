{
const views=[...document.querySelectorAll('.view')],links=[...document.querySelectorAll('nav a')];
const show=()=>{const id=location.hash.slice(1)||'home',el=document.getElementById(id),v=el?.closest('.view')||views[0];
  views.forEach(x=>x.hidden=x!==v);links.forEach(a=>a.hash==='#'+(id==='about'?'about':v.id)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(el&&el!==v)el.scrollIntoView();else scrollTo(0,0)};
addEventListener('hashchange',show);show();
const big=document.getElementById('big'),bi=big.querySelector('img'),bc=big.querySelector('span');
document.querySelectorAll('.shots').forEach(s=>{const img=s.querySelector('.shot img'),cap=s.querySelector('figcaption'),all=[...s.querySelectorAll('.thumbs button')];
  all.forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.src;img.alt=b.dataset.cap;cap.textContent=b.dataset.cap;all.forEach(x=>x.setAttribute('aria-pressed',x===b))}));
  s.querySelector('.shot').addEventListener('click',()=>{bi.src=img.src;bi.alt=img.alt;bc.textContent=cap.textContent;big.showModal()})});
big.addEventListener('click',()=>big.close());
}