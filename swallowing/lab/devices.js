/* Practice with device feedback. All readings are SIMULATED. */
window.SwDevices=(()=>{
const el=SwUI.el,{lerp,ease,bump,cl}=SwModel,cred=(...a)=>SwTreatment.cred(...a);
const dark=()=>matchMedia('(prefers-color-scheme:dark)').matches;
const holdBtn=(b,on)=>{const f=v=>e=>{if(e.type==='keydown'||e.type==='keyup'){if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(e.repeat)return}else if(e.type==='pointerdown')b.setPointerCapture(e.pointerId);b.classList.toggle('down',v);on(v)};b.onpointerdown=f(true);b.onpointerup=b.onpointercancel=b.onlostpointercapture=f(false);b.onkeydown=f(true);b.onkeyup=f(false);b.onblur=f(false);b.oncontextmenu=e=>e.preventDefault()};
const loop=f=>{let raf=0,last=performance.now(),dead=false;const s=n=>{if(dead)return;f(Math.min(.1,(n-last)/1000));last=n;raf=requestAnimationFrame(s)};raf=requestAnimationFrame(s);return()=>{dead=true;cancelAnimationFrame(raf)}};
const fig=(src,alt,w)=>{const f=el('figure','pic'),i=el('img');i.src=src;i.alt=alt;i.loading='lazy';if(w)i.style.maxWidth=w+'px';f.append(i);return f};
const sel=(label,opts,on)=>{const l=el('label','fld',label+' '),s=el('select','q');opts.forEach(([v,n])=>{const o=el('option','',n);o.value=v;s.append(o)});s.onchange=()=>on(s.value);l.append(s);return l};
function iopi(box){
 let P=0,want=false,max=30,who=30,at='front',peak=0,trials=[],target=0,held=0,reps=0,armed=true,eff=1,wob=0;
 const st=el('div','stagebox'),m=SwModel.make(st,{alt:'Side view of the tongue pressing an air bulb against the palate. Simulated.'});
 const S=SwModel.build({bolus:0,t0:99,T:9999,trace:false,press:()=>cl(P/62)});S.pressAt=360;
 S.extra=({g,p,P2})=>{const x=S.pressAt,k=P/62,a=P2(x-42,at==='front'?552:528,p),b=P2(x+48,at==='front'?536:528,p),h=lerp(30,13,k);g.save();g.lineCap='round';g.strokeStyle='rgba(235,245,250,.95)';g.lineWidth=8;const o=[P2(250,628,p),P2(120,628,p),P2(-30,660,p)];g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...P2(300,600,p),...o[0]);g.lineTo(...o[1]);g.lineTo(...o[2]);g.stroke();g.strokeStyle='rgba(11,42,85,.4)';g.lineWidth=1.5;g.stroke();
  g.strokeStyle='#1b6fb5';g.lineWidth=h+4;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.strokeStyle='#5fb7ee';g.lineWidth=h;g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();g.moveTo(a[0],a[1]-h*.25);g.lineTo(b[0],b[1]-h*.25);g.stroke();g.restore()};
 m.set(S);
 const dev=el('div','dev'),num=el('div','num','0'),leds=el('div','leds'),msg=el('p','dmsg'),L=[];for(let i=0;i<10;i++){const s=el('i');leds.append(s);L.push(s)}
 const read=el('div','read');read.append(num,el('span','','kPa'));dev.append(read,leds);msg.setAttribute('aria-live','polite');
 const b=el('button','btn1 hold','Press and hold: tongue up'),row=el('div','ctl'),tr=el('p','dmsg2'),tg=el('div','ctl');
 const say=()=>{tr.textContent=trials.length?'Maximum presses: '+trials.map(v=>v+' kPa').join(', ')+'. Highest: '+Math.max(...trials)+' kPa.':'';if(trials.length<3)msg.textContent='Step 1. Take maximum press '+(trials.length+1)+' of 3. Hold the button for two seconds, then let go.';else if(!target)msg.textContent='Step 2. Choose the training target.';else msg.textContent='Step 3. Reach '+target+' kPa and hold for 3 seconds. All lights go on at the target. Repetitions: '+reps+'.'};
 const T=[60,80].map(v=>{const q=el('button','btn2',v+'% of maximum');q.disabled=true;q.onclick=()=>{target=Math.round(Math.max(...trials)*v/100);reps=0;T.forEach(z=>z.setAttribute('aria-pressed',z===q));say()};tg.append(q);return q});
 const reset=()=>{trials=[];target=0;reps=0;peak=0;T.forEach(z=>{z.disabled=true;z.setAttribute('aria-pressed','false')});say()};
 holdBtn(b,v=>{want=v;if(v){eff=trials.length<3?.88+Math.random()*.14:1;peak=0}else if(peak>5&&trials.length<3){trials.push(Math.round(peak));if(trials.length===3)T.forEach(z=>z.disabled=false);say()}});
 row.append(b,sel('Patient',[[30,'Weak tongue'],[58,'Healthy adult']],v=>{who=+v;reset()}),sel('Bulb',[['front','Front'],['back','Back']],v=>{at=v;S.pressAt=v==='front'?360:520;m.redraw()}));
 const stop=loop(d=>{wob+=d;const goal=want?who*eff*(at==='back'?.92:1)*(1+.02*Math.sin(wob*9)):0;P+=(goal-P)*Math.min(1,d*(want?3.2:7));if(P<.3&&!want)P=0;peak=Math.max(peak,P);num.textContent=Math.round(want||trials.length>=3||P>1?P:peak);const top=target||who*1.05,k=P/top;L.forEach((s,i)=>s.className=k>=(i+1)/10-.005?(target&&k>=1?'on full':'on'):'');
  if(target){if(P>=target-.5){held+=d;if(held>=3&&armed){armed=false;reps++;say()}}else{held=0;if(P<target*.4)armed=true}}
  const q=Math.round(P*2);if(q!==iopi.q){iopi.q=q;m.redraw()}});
 say();box.append(st,dev,row,msg,tr,tg,el('p','meta','Readings are simulated. “Weak tongue” and “Healthy adult” are example values, not norms. Training at 60 to 80% of the maximum comes from Robbins and colleagues, as described by Steele and colleagues. The 3-second hold is an example.'),
  fig('img/iopi.jpg','The Iowa Oral Performance Instrument with its bulb, and the bulb at the front and at the back of the palate'));
 const n=el('p','','The Tongueometer uses the same idea. A bulb connects to a small sensor, and an app on a phone or tablet shows the pressure, the target and the progress. ');const a=el('a','','Tongueometer website');a.href='https://pisceshealth.com/tongueometer';a.target='_blank';a.rel='noopener';n.append(a);box.append(n);
 return{leave(){stop();m.destroy()}}}
function semg(box){
 const c=el('canvas','trace');c.setAttribute('role','img');c.setAttribute('aria-label','Scrolling muscle activity signal, simulated');const W=8,buf=[];let t=0,ev=[],target=0,norm=[],res='';
 const K={normal:['Normal swallow',38,[.35,.55,1.05]],effort:['Effortful swallow',82,[.4,1,1.6]],mend:['Mendelsohn maneuver',58,[.4,2.6,3.2]]};
 const val=s=>{let v=3+Math.random()*2.2;for(const e of ev){const u=s-e.t;if(u>0&&u<4){const k=K[e.k][2];let q=bump(u,0,k[0],k[1],k[2])*e.a;if(e.k==='mend')q*=.86+.14*Math.sin(u*5);v+=q*(1+.05*(Math.random()-.5))}}return v};
 const row=el('div','ctl'),msg=el('p','dmsg'),bs={};msg.setAttribute('aria-live','polite');
 const say=()=>msg.textContent=res+(norm.length<3?'Record '+(3-norm.length)+' more normal swallow'+(norm.length===2?'':'s')+' to set the target.':'The mean normal peak is '+Math.round(mean())+'. The target line is at '+Math.round(target)+'.');const mean=()=>norm.reduce((a,b)=>a+b,0)/norm.length;
 const pct=el('input'),lab=el('label','fld','Target '),out=el('b','','150%');pct.type='range';pct.min=110;pct.max=220;pct.step=5;pct.value=150;pct.oninput=()=>{out.textContent=pct.value+'%';if(norm.length>=3){target=mean()*pct.value/100;res='';say()}};lab.append(out,' of the normal swallow ',pct);
 for(const k in K){const b=el('button',k==='normal'?'btn1':'btn2',K[k][0]);b.onclick=()=>{if(ev.some(e=>t-e.t<K[e.k][2][2]+.2))return;const a=K[k][1]*(.88+Math.random()*.24);ev.push({t,k,a});setTimeout(()=>{if(!c.isConnected)return;const pk=a+4;if(k==='normal'&&norm.length<3){norm.push(pk);res='';if(norm.length===3){target=mean()*pct.value/100;bs.effort.disabled=bs.mend.disabled=false}}else res=(k==='mend'?'The larynx was held up for about 2 seconds. Look at the long plateau. ':pk>=target?'Peak '+Math.round(pk)+'. The swallow passed the target. ':'Peak '+Math.round(pk)+'. The swallow stayed below the target. ');say()},K[k][2][2]*1000)};bs[k]=b;row.append(b)}
 bs.effort.disabled=bs.mend.disabled=true;
 const stop=loop(d=>{const n=Math.max(1,Math.round(d*120));for(let i=0;i<n;i++){t+=d/n;buf.push([t,val(t)])}while(buf.length&&buf[0][0]<t-W)buf.shift();ev=ev.filter(e=>t-e.t<9);const r=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=280;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=h*r}
  const g=c.getContext('2d'),Y=v=>h-34-v*2.05,X=s=>44+(w-54)*(1-(t-s)/W);g.setTransform(r,0,0,r,0,0);g.fillStyle='#0b1622';g.fillRect(0,0,w,h);g.font='500 13px "Hanken Grotesk",system-ui,sans-serif';g.fillStyle='#a9b8c8';g.textBaseline='middle';for(const v of[0,25,50,75,100]){g.fillRect(44,Y(v),w-54,.5);g.fillText(v,12,Y(v))}g.fillText('Muscle activity under the chin (simulated units). The screen shows 8 seconds.',44,h-13,w-54);
  if(target){g.setLineDash([8,6]);g.strokeStyle='#ffd34d';g.lineWidth=2;g.beginPath();g.moveTo(44,Y(target));g.lineTo(w-10,Y(target));g.stroke();g.setLineDash([]);g.fillStyle='#ffd34d';g.fillText('Target',50,Y(target)-11)}
  g.strokeStyle='#6fd0ff';g.lineWidth=2;g.lineJoin='round';g.beginPath();buf.forEach(([s,v],i)=>i?g.lineTo(X(s),Y(v)):g.moveTo(X(s),Y(v)));g.stroke()});
 say();box.append(c,row,msg,lab,el('p','meta','The signal is simulated. The target percentage is an example. Choose it for each patient.'),fig('img/semg.jpg','Two recording electrodes between the chin and the hyoid bone, and one reference electrode at the side',380));
 return{leave:stop}}
function emst(box){
 const c=el('canvas','trace');c.setAttribute('role','img');c.setAttribute('aria-label','Drawing of an expiratory trainer with a spring valve. Simulated.');let mep=70,pc=75,P=0,want=false,n=0,counted=false,open=0,k=0,eff=1;
 const row=el('div','ctl'),b=el('button','btn1 hold','Press and hold: blow'),msg=el('p','dmsg');msg.setAttribute('aria-live','polite');
 const say=()=>{const s=Math.floor(n/5),r=n%5;msg.textContent=n>=25?'25 breaths are done. This is one training day: 5 sets of 5 breaths.':'Set '+(s+1)+' of 5, breath '+(r+1)+' of 5. '+(n&&!r?'Rest before the next set.':'')};
 const rng=(t,min,max,v,u,f)=>{const l=el('label','fld',t+' '),o=el('b','',v+u),i=el('input');i.type='range';i.min=min;i.max=max;i.step=5;i.value=v;i.oninput=()=>{o.textContent=i.value+u;f(+i.value)};l.append(o,i);return l};
 holdBtn(b,v=>{want=v;if(v){eff=.82+Math.random()*.16;counted=false}});row.append(b);
 const again=el('button','btn2','Start again');again.onclick=()=>{n=0;say()};row.append(again);
 const stop=loop(d=>{k+=d;const th=mep*pc/100;P+=((want?mep*eff:0)-P)*Math.min(1,d*(want?6:9));const o=P>=th?1:0;open+=(o-open)*Math.min(1,d*14);if(o&&!counted&&n<25){counted=true;n++;say()}
  const r=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=300;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=h*r}const g=c.getContext('2d'),z=Math.min(1,w/620);g.setTransform(r*z,0,0,r*z,0,0);const H=h/z,Wd=w/z;g.fillStyle='#0b1622';g.fillRect(0,0,Wd,H);
  g.save();g.translate(Wd/2-310,H/2-150);const F='600 15px "Hanken Grotesk",system-ui,sans-serif';g.font=F;g.textBaseline='middle';
  /* body */
  const tube=g.createLinearGradient(0,95,0,185);tube.addColorStop(0,'#e9f1fa');tube.addColorStop(.5,'#a8bdd6');tube.addColorStop(1,'#6f88a8');g.fillStyle=tube;g.beginPath();g.roundRect(30,118,95,44,8);g.fill();g.beginPath();g.roundRect(120,92,330,96,16);g.fill();g.fillStyle='#132538';g.beginPath();g.roundRect(134,108,302,64,8);g.fill();g.fillRect(36,127,104,26);
  /* seat, plate and spring */
  const x=250+open*42;g.fillStyle='#c9d6e6';g.fillRect(238,108,8,18);g.fillRect(238,154,8,18);g.fillStyle='#ff8a5c';g.fillRect(x,112,9,56);const sp=x+9;g.strokeStyle='#ffd34d';g.lineWidth=3.5;g.beginPath();for(let i=0;i<=14;i++){const X=lerp(sp,428,i/14),Y=140+(i%2?17:-17)*(i&&i<14?1:0);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();
  /* air */
  const q=P/mep;for(let i=0;i<9;i++){const u=((i/9+k*(.25+open*1.4))%1),X=open>.4?lerp(40,560,u):lerp(40,235,u);if(q<.08)break;if(X>428&&open<.4)continue;g.globalAlpha=Math.min(1,q*1.2);g.fillStyle='#8fdcff';const Y=X>240&&X<x+20&&open>.3?(i%2?116:164):140+(i%3-1)*9;g.beginPath();g.moveTo(X+11,Y);g.lineTo(X,Y-5);g.lineTo(X,Y+5);g.fill()}g.globalAlpha=1;
  g.fillStyle='#dfe9f5';g.fillText('Mouthpiece',30,100-12);g.fillText('Spring valve: '+(open>.5?'open, air passes':'closed'),205,212);
  /* pressure bar */
  const B=v=>30+v/145*520;g.fillStyle='#22364b';g.beginPath();g.roundRect(30,244,520,18,9);g.fill();g.fillStyle=P>=th?'#5bd6a2':'#6fd0ff';g.beginPath();g.roundRect(30,244,Math.max(3,B(P)-30),18,9);g.fill();g.fillStyle='#ffd34d';g.fillRect(B(th)-1.5,236,3,34);g.fillText('Valve opens at '+Math.round(th)+' cmH₂O',Math.min(B(th)-30,360),282);g.fillStyle='#dfe9f5';g.fillText(Math.round(P)+' cmH₂O',450,226);g.restore()});
 say();const f=el('div','ctl');f.append(rng('Maximum expiratory pressure',30,140,70,' cmH₂O',v=>mep=v),rng('Valve setting',50,110,75,'%',v=>pc=v));
 box.append(c,row,msg,f,el('p','meta','The device is a drawing and the readings are simulated. The training dose is the one used in the two Parkinson disease studies: 75% of the maximum, 5 sets of 5 breaths, 5 days a week, for 4 weeks.'));return{leave:stop}}
function stim(box){const t=el('table','cmp'),r=(a,h)=>{const q=el('tr');a.forEach((x,i)=>q.append(el(h||!i?'th':'td','',x)));t.append(q)};r(['','NMES','PES'],1);r(['Name','Neuromuscular electrical stimulation','Pharyngeal electrical stimulation']);r(['Where','Electrodes on the skin of the neck or under the chin','Ring electrodes on a thin tube passed through the nose to the throat']);r(['Aim','Contract the swallowing muscles, or give sensory input','Give sensory input that drives change in the brain']);r(['During the session','The patient swallows and does exercises','The patient rests']);r(['Evidence','Moderate effect as an addition to therapy after stroke. No added benefit in Parkinson disease','Mixed after stroke. Better results in stroke patients with a tracheostomy']);const w=el('div','tw');w.append(t);box.append(w,el('p','meta','Summary of the 2021 guideline on neurogenic dysphagia.'));return{leave(){}}}
return{iopi,semg,emst,stim}})();
