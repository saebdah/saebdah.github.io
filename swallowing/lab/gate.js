/* Instructor gate for unfinished Swallowing pages.
   Uses the Voice Listening Lab instructor login (same database, same session).
   Usage: put <html class="gated"> on the page, load this file at the end of
   <body>, and start the page from SwGate.ready.then(start). Nothing of the page
   shows until the database confirms that the account is an instructor.
   To open a page to students later: remove the class and this script, and call start(). */
window.SwGate=(()=>{
 const KEY='vlab:admin';let tok=null,cfg=null;
 const css=document.createElement('style');
 css.textContent='html.gated body>*:not(#swgate){display:none!important}#swgate{min-height:100vh;display:grid;place-items:center;padding:24px;background:#0b2a55;color:#fff;font:17px/1.55 "Hanken Grotesk",system-ui,sans-serif;box-sizing:border-box}#swgate form{display:grid;gap:12px;width:min(100%,380px)}#swgate h1{font:700 36px/1.1 "Hanken Grotesk",system-ui,sans-serif;margin:0;color:#fff}#swgate p{margin:0;color:#e4ecf7}#swgate label{font:600 14px "Hanken Grotesk",system-ui,sans-serif;display:grid;gap:5px}#swgate input{min-height:46px;padding:0 13px;border:0;border-radius:10px;background:#fff;color:#14202e;font:16px "Hanken Grotesk",system-ui,sans-serif;box-sizing:border-box;width:100%}#swgate button{min-height:46px;border:0;border-radius:99px;background:#fff;color:#0b2a55;font:600 15px "Hanken Grotesk",system-ui,sans-serif;cursor:pointer}#swgate a{color:#fff}#swgate .err{color:#ffd0d6;min-height:1.5em}#swgate :focus-visible{outline:3px solid #ff6b7f;outline-offset:2px}';
 document.head.append(css);
 const get=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))}catch(e){return null}};
 const put=v=>{tok=v;try{v?sessionStorage.setItem(KEY,JSON.stringify(v)):sessionStorage.removeItem(KEY)}catch(e){}};
 async function call(path,body){
  const h={'Content-Type':'application/json',apikey:cfg.supabaseKey};if(tok&&!path.startsWith('/auth'))h.Authorization='Bearer '+tok.at;
  let r;try{r=await fetch(cfg.supabaseUrl.replace(/\/+$/,'')+path,{method:'POST',headers:h,body:JSON.stringify(body)})}catch(e){throw Object.assign(new Error('Could not connect. Check the internet connection and try again.'),{status:0})}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw Object.assign(new Error((j&&(j.message||j.msg||j.error_description))||'Error '+r.status),{status:r.status});
  return j}
 async function check(){
  if(!tok)return false;
  try{return await call('/rest/v1/rpc/is_instructor',{})===true}
  catch(e){if(e.status!==401||!tok.rt)throw e;
   const r=await call('/auth/v1/token?grant_type=refresh_token',{refresh_token:tok.rt});put({...tok,at:r.access_token,rt:r.refresh_token});
   return await call('/rest/v1/rpc/is_instructor',{})===true}}
 let open;const ready=new Promise(r=>open=r);
 const pass=()=>{const g=document.getElementById('swgate');if(g)g.remove();document.documentElement.classList.remove('gated');open()};
 function form(msg){
  let g=document.getElementById('swgate');
  if(!g){g=document.createElement('div');g.id='swgate';g.innerHTML='<form><h1>Swallowing</h1><p>This page is under construction. Instructors can sign in with their Voice Listening Lab account.</p><label>E-mail<input type="email" id="swe" autocomplete="username" required></label><label>Password<input type="password" id="swp" autocomplete="current-password" required></label><button>Sign in</button><p class="err" role="alert"></p><p><a href="/swallowing/">Back to the Swallowing page</a></p></form>';
   document.body.append(g);
   g.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();form(' ');const em=g.querySelector('#swe').value.trim(),pw=g.querySelector('#swp');
    try{put(null);const r=await call('/auth/v1/token?grant_type=password',{email:em,password:pw.value});pw.value='';put({at:r.access_token,rt:r.refresh_token,email:em});
     if(await check())pass();else{put(null);form('This account is not listed as an instructor.')}}
    catch(x){put(null);form(/invalid/i.test(x.message)?'Wrong e-mail or password.':x.message)}})}
  g.querySelector('.err').textContent=msg||''}
 (async()=>{
  try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='/voice-lab/config.js';s.onload=ok;s.onerror=no;document.head.append(s)});cfg=window.VLAB_CONFIG;tok=get();
   if(await check())return pass();if(tok)put(null);form()}
  catch(e){if(!cfg)cfg={supabaseUrl:'',supabaseKey:''};if(e.status===400||e.status===401)put(null);form(tok?e.message:'')}
 })();
 return{ready,signOut(){put(null);location.reload()}};
})();
