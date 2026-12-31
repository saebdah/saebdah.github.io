/* Sections that open: a link to #id opens the section it names, and "Open all" opens every one. */
(()=>{
const go=h=>{let e;try{e=h&&h.length>1&&document.getElementById(decodeURIComponent(h.slice(1)))}catch(_){}if(!e)return;const d=e.closest('details');if(d&&!d.open){d.open=true;setTimeout(()=>e.scrollIntoView(),430)}};
addEventListener('hashchange',()=>go(location.hash));go(location.hash);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)go(a.hash);
 const b=e.target.closest('.open-all');if(b){const f=[...b.closest('section').querySelectorAll('.fold')],o=f.some(d=>!d.open);f.forEach(d=>d.open=o)}});
const name=()=>document.querySelectorAll('.open-all').forEach(b=>b.textContent=[...b.closest('section').querySelectorAll('.fold')].some(d=>!d.open)?'Open all':'Close all');
document.querySelectorAll('.fold').forEach(d=>d.addEventListener('toggle',name));name();
})();
