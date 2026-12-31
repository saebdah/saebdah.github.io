/* Shell of the Swallowing lab. Loads only after the instructor gate opens. */
window.SwUI={el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}};
SwGate.ready.then(async()=>{
 const V='4',add=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=f+'?v='+V;s.onload=ok;s.onerror=no;document.head.append(s)});
 const view=document.getElementById('view');
 try{for(const f of['library.js','cases.js','pas.js','glossary.js','model.js','treatment.js','devices.js','cranial.js'])await add(f)}catch(e){view.textContent='Could not load the page. Check the connection and reload.';return}
 const M={library:SwLibrary,cases:SwCases,pas:SwPAS,glossary:SwGlossary,treatment:SwTreatment,assessment:SwCranial};let cur=null;
 const route=()=>{const h=location.hash.slice(1),k=M[h]?h:'library';if(cur)M[cur].leave();cur=k;document.querySelectorAll('.tabs a[data-t]').forEach(a=>a.dataset.t===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));M[k].mount(view);scrollTo(0,0);const a=document.querySelector('.tabs [aria-current]'),b=a&&a.closest('.wrap');if(b)b.scrollLeft=a.offsetLeft-(b.clientWidth-a.offsetWidth)/2};
 addEventListener('hashchange',route);route();
 document.getElementById('out').onclick=()=>SwGate.signOut();
 const s=document.getElementById('iddsi');
 fetch('../iddsi/',{method:'HEAD'}).then(r=>{if(!r.ok)throw 0}).catch(()=>{s.removeAttribute('href');s.append(' (in preparation)')});
});
