/* Light and dark for every page, voice-lab included. Load it in <head>, before the page is drawn.
   The site follows the visitor's device until they press the button; then it keeps their choice.
   The colours themselves are the light-dark() pairs in theme.css. Pages that draw on a canvas
   ask isDark() and listen for the "themechange" event. */
(()=>{
const R=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)'),K='theme';
const saved=()=>{try{const t=localStorage.getItem(K);return t==='dark'||t==='light'?t:''}catch(e){return ''}};
const dark=window.isDark=()=>R.dataset.theme?R.dataset.theme==='dark':mq.matches;
const T=(R.lang||'').startsWith('ar')?['الوضع الليلي','الوضع النهاري']:['Dark mode','Light mode'];
let b;
const show=()=>{if(b){const d=dark();b.classList.toggle('moon',d);b.title=T[+d];b.setAttribute('aria-label',T[+d])}dispatchEvent(new Event('themechange'))};
const sync=()=>{const t=saved();if(t)R.dataset.theme=t;else delete R.dataset.theme;show()};
sync();mq.addEventListener('change',show);
addEventListener('storage',e=>{if(e.key===K)sync()});addEventListener('pageshow',e=>{if(e.persisted)sync()});
const flip=()=>{const t=dark()?'light':'dark',go=()=>{R.dataset.theme=t;show()};
 try{t===(mq.matches?'dark':'light')?localStorage.removeItem(K):localStorage.setItem(K,t)}catch(e){}
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return go();
 R.classList.add('flip');document.startViewTransition(go).finished.finally(()=>R.classList.remove('flip'))};
const css=document.createElement('style');
css.textContent=`#mode{flex:none;display:grid;place-items:center;width:44px;height:44px;min-height:0;padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
#mode:hover{background:color-mix(in srgb,currentColor 12%,transparent)}
#mode svg{width:22px;height:22px;overflow:visible;stroke:none}#mode .cut{transition:transform .45s cubic-bezier(.3,.7,.2,1)}
#mode .disc{transition:transform .45s cubic-bezier(.3,.7,.2,1);transform-origin:12px 12px;transform:scale(.56)}#mode.moon .disc{transform:none}
#mode .cut{transform:translate(12px,-12px)}#mode.moon .cut{transform:none}
#mode .rays{transform-origin:12px 12px;transition:transform .45s,opacity .3s}#mode.moon .rays{transform:rotate(50deg) scale(.5);opacity:0}
.way #mode{margin-inline-start:auto}@media(max-width:380px){nav.top #mode{width:40px}}`;
document.head.append(css);
const put=()=>{const h=document.querySelector('nav.top .wrap,.way .wrap,.back .wrap');if(!h||b)return;
 b=document.createElement('button');b.id='mode';b.type='button';b.onclick=flip;
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><mask id="mode-m"><path fill="#fff" d="M0 0h24v24H0z"/><circle class="cut" fill="#000" cx="17" cy="7.5" r="7.5"/></mask><g class="disc"><circle cx="12" cy="12" r="9" fill="currentColor" mask="url(#mode-m)"/></g><path class="rays" d="M12 1v2.4M12 20.6V23M1 12h2.4M20.6 12H23M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 const a=document.getElementById('acct-b');a&&a.parentNode===h?a.before(b):h.append(b);show()};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',put):put();
/* A project card that is opened grows into the coloured heading of its page (theme.css, "page to page") */
document.addEventListener('click',e=>{const c=e.target.closest?.('.tile a[href]')?.closest('.tile');if(!c)return;
 document.querySelectorAll('.tile').forEach(t=>t.style.viewTransitionName='');c.style.viewTransitionName='hero'},true);
})();
