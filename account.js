/* Log in button and dialog for every page of saebdah.github.io.
   Usage: <script src="/account.js" defer></script>. The button goes at the end of nav.top,
   or inside an element with the attribute data-account.
   Instructor: Voice Listening Lab instructor account. Session in sessionStorage 'vlab:admin',
     shared with /voice-lab/#instructor, swallowing/lab/gate.js and spot/#organizer.
   Student: student number, section code and PIN. Session in localStorage 'vlab:session',
     the one that /voice-lab/ reads.
   This file only signs in and shows links. Every private page checks the account again
   with the database, so a link here never gives access by itself. */
(()=>{
 const host=document.querySelector('[data-account]')||document.querySelector('nav.top .wrap');if(!host)return;
 const AK='vlab:admin',SK='vlab:session',LAB='/voice-lab/';
 /* Pages for the instructor. Add new hidden pages here. */
 const ADMIN=[
  ['/voice-lab/#instructor','Instructor dashboard','Progress, assignments, students and PINs'],
  ['/voice-lab/#production','Voice Production Lab','Hidden from students'],
  ['/swallowing/lab/','Swallowing lab','Hidden from students'],
  ['/swallowing/iddsi/','IDDSI testing simulator','Hidden from students'],
  ['/spot/#organizer','SPOT organizer','Meeting replies and waitlist']];
 /* Pages open to signed-in students. */
 const STUDENT=[['/voice-lab/#home','Voice Listening Lab','Practice, assignments and your progress']];
 /* Student log in from this dialog. false: instructor only, and students use the lab's own page. */
 const STUDENTS=false;
 const read=(s,k)=>{try{return JSON.parse(s.getItem(k))}catch(e){return null}};
 const admin=()=>read(sessionStorage,AK),student=()=>STUDENTS?read(localStorage,SK):null;

 const css=document.createElement('style');
 css.textContent=`
#acct-b{flex:none;position:sticky;right:-12px;margin-left:6px;min-height:40px;padding:0 16px;border:0;border-radius:99px;background:#0b2a55;color:#fff;font:600 14px var(--font,Inter),system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 5px var(--bg,#fff),10px 0 0 5px var(--bg,#fff)}
#acct-b:hover{background:#123a6e}
@media(prefers-color-scheme:dark){#acct-b{background:#8fb8f0;color:#0b1a2e}#acct-b:hover{background:#a9c9f5}}
[data-account]{margin-left:auto}[data-account] #acct-b{position:static;margin:0;box-shadow:none;background:#fff;color:#0b2a55}
@media(max-width:480px){#acct-b{padding:0 13px}}
#acct{box-sizing:border-box;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:26px;border:1px solid var(--line,#e3e8ee);border-radius:20px;background:var(--bg,#fff);color:var(--ink,#14202e);font:16px/1.5 var(--font,Inter),system-ui,sans-serif;box-shadow:0 30px 80px rgba(5,18,40,.35)}
#acct::backdrop{background:rgba(6,20,43,.6)}
#acct *{box-sizing:border-box}#acct [hidden]{display:none!important}
#acct h2{margin:0;padding-right:46px;font:700 30px/1.15 var(--font,Spectral),Georgia,serif;color:var(--ink,#14202e)}
#acct p{margin:0;font-size:14.5px;color:var(--mut,#566170)}
#acct .x{position:absolute;top:18px;right:18px;width:44px;height:44px;border:0;border-radius:50%;background:none;color:inherit;font-size:24px;line-height:1;cursor:pointer}
#acct .x:hover{background:var(--soft,#f2f5f9)}
#acct .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:18px 0;padding:4px;border-radius:12px;background:var(--soft,#f2f5f9)}
#acct .seg button{min-height:44px;border:0;border-radius:9px;background:none;color:var(--mut,#566170);font:600 15px var(--font,Inter),system-ui,sans-serif;cursor:pointer}
#acct .seg button[aria-pressed=true]{background:var(--bg,#fff);color:var(--ink,#14202e);box-shadow:0 1px 4px rgba(5,18,40,.18)}
#acct form,#acct .in{display:grid;gap:14px}#acct .seg[hidden]~form{margin-top:18px}
#acct label{display:grid;gap:5px;font-weight:600;font-size:14.5px}
#acct input{width:100%;min-height:48px;padding:0 13px;border:1.5px solid light-dark(#8693a3,#66758a);border-radius:10px;background:var(--bg,#fff);color:inherit;font:16px var(--font,Inter),system-ui,sans-serif}
#acct .go{min-height:48px;border:0;border-radius:99px;background:#0b2a55;color:#fff;font:600 15.5px var(--font,Inter),system-ui,sans-serif;cursor:pointer}
#acct .go:hover{background:#123a6e}#acct .go:disabled{opacity:.6;cursor:default}
#acct .lnk{justify-self:start;min-height:44px;padding:0;border:0;background:none;color:var(--wine,var(--ink));font:600 14.5px var(--font,Inter),system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#acct .err{color:light-dark(#b00d28,#ff8b9a);font-weight:500}#acct .err:empty{display:none}
#acct .pages{display:grid;margin:0;padding:0;list-style:none}
#acct .pages a{display:grid;grid-template-columns:1fr auto;align-items:center;min-height:60px;padding:9px 4px;border-top:1px solid var(--line,#e3e8ee);color:inherit;text-decoration:none}
#acct .pages a::after{content:"›";grid-area:1/2/3/3;font-size:22px;color:var(--mut,#566170)}
#acct .pages a:hover b{text-decoration:underline;text-underline-offset:3px}
#acct .pages b{font-size:16px}#acct .pages span{grid-column:1;font-size:13.5px;color:var(--mut,#566170)}
#acct :focus-visible,#acct-b:focus-visible{outline:3px solid var(--red,#c8102e);outline-offset:2px}`;
 document.head.append(css);

 const btn=document.createElement('button');btn.id='acct-b';btn.type='button';btn.setAttribute('aria-haspopup','dialog');host.append(btn);
 const d=document.createElement('dialog');d.id='acct';d.setAttribute('aria-labelledby','acct-t');document.body.append(d);
 const list=a=>`<ul class="pages">${a.map(([h,t,n])=>`<li><a href="${h}"><b>${t}</b><span>${n}</span></a></li>`).join('')}</ul>`;
 d.innerHTML=`<button type="button" class="x" aria-label="Close">×</button><h2 id="acct-t"></h2>
<div id="acct-hub" class="in" style="margin-top:4px" hidden><p id="acct-who"></p>${list(ADMIN)}<button type="button" class="lnk" id="acct-out">Sign out</button></div>
<div id="acct-login"><div class="seg" role="group" aria-label="Who is signing in"><button type="button" data-r="s">Student</button><button type="button" data-r="i">Instructor</button></div>
<div id="acct-sin" class="in"><p id="acct-swho"></p>${list(STUDENT)}<p>To sign out or use another student number, open the lab and choose Sign out there.</p></div>
<form id="acct-s1"><label>Student number<input name="no" inputmode="numeric" autocomplete="username" maxlength="6" placeholder="6 digits" required></label><label>Section code<input name="code" autocomplete="off" autocapitalize="off" spellcheck="false" required></label><p class="err" role="alert"></p><button class="go">Continue</button></form>
<form id="acct-s2"><p id="acct-pmsg"></p><label><span id="acct-plab"></span><input name="pin" type="password" inputmode="numeric" maxlength="4" required></label><label id="acct-p2">Type the same PIN again<input name="pin2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="4"></label><p class="err" role="alert"></p><button class="go">Log in</button><button type="button" class="lnk" id="acct-back">Use a different student number</button></form>
<form id="acct-i"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Password<input name="pass" type="password" autocomplete="current-password" required></label><p class="err" role="alert"></p><button class="go">Log in</button>${STUDENTS?'':'<p>Student? <a href="/voice-lab/" style="color:inherit;font-weight:600">Log in from the Voice Listening Lab</a></p>'}</form></div>`;
 const $=i=>d.querySelector('#acct-'+i),f1=$('s1'),f2=$('s2'),fi=$('i');
 let role=!STUDENTS||read(localStorage,'acct:role')==='i'?'i':'s',LG=null; /* opens on Instructor where an instructor logged in before */
 function draw(){
  const a=admin(),s=student();
  btn.textContent=a?'Dashboard':s?'My lab':'Log in';
  $('t').textContent=a?'Your pages':STUDENTS?'Log in':'Instructor log in';
  $('hub').hidden=!a;$('login').hidden=!!a;
  $('who').textContent=a&&a.email?'Signed in as '+a.email:'Signed in as instructor';
  d.querySelector('.seg').hidden=!STUDENTS;
  d.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===role));
  $('sin').hidden=!(role==='s'&&s);$('swho').textContent=s?`Signed in as ${s.student_no} · ${s.section}`:'';
  f1.hidden=!(role==='s'&&!s&&!LG);f2.hidden=!(role==='s'&&!s&&LG);fi.hidden=role!=='i';
 }
 const focus=()=>{const e=d.querySelector('form:not([hidden]) input');if(e&&e.offsetParent)e.focus()};
 btn.onclick=()=>{draw();d.showModal();focus()};
 d.querySelector('.x').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
  if(e.target.closest('.pages a'))d.close()});
 d.querySelector('.seg').onclick=e=>{const b=e.target.closest('[data-r]');if(b){role=b.dataset.r;draw();focus()}};
 $('back').onclick=()=>{LG=null;f2.reset();draw();focus()};
 $('out').onclick=()=>{sessionStorage.removeItem(AK);location.reload()};
 addEventListener('pageshow',draw);addEventListener('storage',draw);
 for(const i of d.querySelectorAll('[inputmode=numeric]'))i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'')});

 let cfg=null;
 async function call(path,body,tok){
  if(!cfg){await new Promise((ok,no)=>{const s=document.createElement('script');s.src=LAB+'config.js';s.onload=ok;s.onerror=()=>no(new Error(NET));document.head.append(s)});cfg=window.VLAB_CONFIG}
  const h={'Content-Type':'application/json',apikey:cfg.supabaseKey};if(tok)h.Authorization='Bearer '+tok;
  let r;try{r=await fetch(cfg.supabaseUrl.replace(/\/+$/,'')+path,{method:'POST',headers:h,body:JSON.stringify(body)})}catch(e){throw new Error(NET)}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error((j&&(j.message||j.msg||j.error_description))||'Error '+r.status);
  return j}
 const NET='Could not connect. Check the internet connection and try again.';
 const sErr=r=>({
  not_on_roster:`This student number is not on the list for ${r.section}. Check it, or ask your instructor to add you.`,
  wrong_pin:r.left>0?`Wrong PIN. ${r.left} more ${r.left>1?'tries':'try'} before a 15-minute lock.`:'Wrong PIN. Sign-in is now locked for 15 minutes.',
  locked:'Too many wrong PINs. Try again in 15 minutes, or ask your instructor to reset your PIN.',
  bad_number:'Your student number must be exactly 6 digits.',bad_code:'That section code is not recognised. Check it with your instructor.',bad_pin_format:'The PIN must be exactly 4 digits.'
 }[r.error]||'Something went wrong: '+r.error);
 const on=(f,fn)=>f.addEventListener('submit',async e=>{e.preventDefault();const b=f.querySelector('.go'),er=f.querySelector('.err'),t=b.textContent;er.textContent='';b.disabled=true;b.textContent='Please wait…';
  try{const m=await fn(f.elements);if(m)er.textContent=m}catch(x){er.textContent=x.message}finally{b.disabled=false;b.textContent=t}});
 const login=(code,no,pin)=>call('/rest/v1/rpc/student_login',{p_code:code,p_no:no,p_pin:pin});
 on(f1,async v=>{const no=v.no.value,code=v.code.value.trim();if(!/^\d{6}$/.test(no))return sErr({error:'bad_number'});
  const r=await login(code,no,null);if(r.error)return sErr(r);
  const first=r.status==='set_pin';LG={no,code,first};f2.reset();
  $('plab').textContent=first?'Choose a 4-digit PIN':'Your 4-digit PIN';$('p2').hidden=!first;f2.elements.pin2.required=first;f2.elements.pin.autocomplete=first?'new-password':'current-password';
  $('pmsg').textContent=first?`First time in ${r.section}. Choose a PIN you will remember: you need it every time you log in.`:`${no} · ${r.section}`;
  draw();focus()});
 on(f2,async v=>{const pin=v.pin.value;if(!/^\d{4}$/.test(pin))return sErr({error:'bad_pin_format'});
  if(LG.first&&pin!==v.pin2.value)return'The two PINs do not match.';
  const r=await login(LG.code,LG.no,pin);if(r.error){v.pin.value='';return sErr(r)}
  localStorage.setItem(SK,JSON.stringify({token:r.token,section:r.section,student_no:r.student_no,name:r.name}));
  location.href=LAB+'#home'});
 on(fi,async v=>{const email=v.email.value.trim();let r;
  try{r=await call('/auth/v1/token?grant_type=password',{email,password:v.pass.value})}catch(x){return/invalid/i.test(x.message)?'Wrong e-mail or password.':x.message}
  if(await call('/rest/v1/rpc/is_instructor',{},r.access_token)!==true)return'This account is not listed as an instructor.';
  v.pass.value='';localStorage.setItem('acct:role','"i"');sessionStorage.setItem(AK,JSON.stringify({at:r.access_token,rt:r.refresh_token,email}));draw();$('hub').querySelector('a').focus()});
 draw();
})();
