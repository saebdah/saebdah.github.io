/* Strategies lab: what each strategy changes in the swallow, shown on a moving picture. Movement and readings are SIMULATED. */
window.SwTreatment=(()=>{
const el=SwUI.el,P='https://pmc.ncbi.nlm.nih.gov/articles/',{lerp,ease,bump,cl}=SwModel;
const SRC={
 P08:['Pauloski 2008, Rehabilitation of dysphagia following head and neck cancer',P+'PMC2593402/'],
 G21:['Dziewas and colleagues 2021, Guideline on neurogenic dysphagia (CC BY 4.0)',P+'PMC8094546/'],
 HRM:['Hoffman and colleagues 2012, Manometry of the effortful swallow and Mendelsohn maneuver',P+'PMC3717357/'],
 CT:['Saconato and colleagues 2016, Chin tuck in neurologic dysphagia',P+'PMC4687995/'],
 CT2:['Ko and colleagues 2021, Chin tuck and laryngeal penetration',P+'PMC8578105/'],
 POS:['Solazzo and colleagues 2012, Compensatory postures checked with videofluoromanometry',P+'PMC3380325/'],
 UP:['Chin-up posture and the sequence of swallowing events, 2017',P+'PMC5435481/'],
 ROT:['Seo and Park 2022, Head rotation in unilateral cervical osteophytes',P+'PMC9434682/'],
 SSG:['Kobayashi and colleagues 2025, Super-supraglottic swallow with head flexion',P+'PMC13099868/'],
 SHK:['Shaker exercise after head and neck cancer treatment, randomized trial',P+'PMC9306707/'],
 CTR:['Jensen and colleagues 2022, Chin tuck against resistance, randomized trial',P+'PMC9680398/'],
 IOP:['Franciotti and colleagues 2022, Iowa Oral Performance Instrument review (CC BY 4.0)',P+'PMC9496474/'],
 TPT:['Steele and colleagues 2016, Two tongue-pressure training protocols',P+'PMC4871779/'],
 TGM:['Portable orofacial manometer study, 2025. Reviews Tongueometer and IOPI comparisons',P+'PMC12129413/'],
 EMG:['Archer and colleagues 2020, sEMG biofeedback and the effortful swallow (CC BY 4.0)',P+'PMC8004490/'],
 EMN:['sEMG biofeedback and NMES after stroke, network meta-analysis 2025',P+'PMC12571627/'],
 EM1:['Pitts and colleagues 2009, Expiratory muscle strength training in Parkinson disease',P+'PMC5931232/'],
 EM2:['Troche and colleagues 2010, Randomized trial of expiratory training',P+'PMC2995389/']};
/* the same three disorders are reused, so students can compare strategies */
const EARLY={t0:2.35,T:5.2,head:[[.4,2.4],[1,7.4],[1.5,9.3],[2.35,9.6],[2.75,10],[2.95,12],[3.1,14]],tail:[[0,.5],[.6,.6],[1.2,5],[1.7,7.6],[2.4,7.9],[2.85,9.8],[3.1,12],[3.3,14]],leaks:[{k:[[1.45,.6],[1.9,3],[2.3,5],[2.9,6.6],[4.2,7.9]],r:10}]};
const WEAKTB={tb:.45,pw:.1,vall:[[0,0],[1.9,0],[2.3,1.3],[4.2,1.3]]};
const SHORTUES={ues:.24,hy:.55,hold:.15,pyr:[[0,0],[2.1,0],[2.5,1.4],[4.2,1.4]]};
const LATE={close:[.62,.7],leaks:[{k:[[1.86,1],[2.1,3.4],[2.35,5],[3.2,7.4]],r:9}]};
const TECH=[
{g:'Compensatory: change the food or the pace'},
{id:'bolus',n:'Bolus size, thickness and pace',v:'side',one:'A smaller or thicker bolus moves more slowly, so the airway has time to close.',
 prob:['Thin liquid runs ahead of the swallow and enters the airway.',EARLY],
 tech:['Thicker liquid stays together and arrives after the swallow has started.',{t0:1.9,color:'thick',bolus:.8,T:4.4,head:[[.6,2.4],[1.5,3],[1.9,5],[2.15,7],[2.4,9.6],[2.65,12],[2.9,14]],tail:[[0,.8],[1.55,.9],[1.9,2.6],[2.2,4.6],[2.45,7.2],[2.75,9.8],[2.98,12],[3.2,14]]}],
 say:'“Take one small sip. Keep it in your mouth, then swallow. Swallow again before the next sip.”',
 does:'Changes one thing at a time: the amount, the IDDSI level, the pace, or a second dry swallow after each bite.',see:'The bolus stays on the tongue until the swallow starts. Less food runs over the tongue base.',assess:'Aspiration before, during and after the swallow. Residue, because thicker food can leave more of it.',
 helps:'Poor bolus control, delayed swallow, aspiration of thin liquid.',care:'Choose the level from an instrumental examination. Watch hydration and whether the patient accepts the drink.',src:['G21','P08']},
{g:'Postures'},
{id:'chintuck',n:'Chin tuck (chin down)',v:'side',one:'The chin moves toward the chest. The tongue base moves back and the airway entrance narrows.',
 prob:['Liquid spills early and reaches the open airway before the swallow.',EARLY],
 tech:['With the chin down, the liquid waits in the valleculae until the swallow starts.',{...EARLY,fl:[[0,0],[.35,14],[4.4,14],[4.9,0]],leaks:[],head:[[.5,2.4],[1.1,7.1],[2.35,7.4],[2.6,8.4],[2.8,10],[3,12],[3.15,14]],tail:[[0,.5],[.6,.6],[1.2,5],[2.35,5.4],[2.6,7],[2.9,9.8],[3.12,12],[3.3,14]]}],
 say:'“Hold the sip in your mouth. Bring your chin down to your chest. Swallow. Now lift your head.”',
 does:'Checks that the patient bends the neck and does not only drop the jaw. Keeps the chin down until the swallow ends.',see:'Food stays above the airway while the patient waits for the swallow.',assess:'Whether aspiration stops on videofluoroscopy or FEES. Whether food is lost from the lips.',
 helps:'Delayed swallow, early spill, reduced tongue base movement, reduced airway closure.',care:'It works less well when dysphagia is severe. It can fail when food sits in the pyriform sinuses, because it may spill when the head moves.',src:['CT','CT2','P08','POS']},
{id:'headback',n:'Head back (chin up)',v:'side',one:'Gravity moves the food from the mouth to the throat.',
 prob:['The tongue cannot push. Food stays in the mouth.',{wave:.25,mouth:[[0,0],[1.4,0],[1.8,1.7],[4.2,1.7]],bolus:.45,tb:.8}],
 tech:['With the head back, food slides over the tongue. The airway is closed first.',{t0:2.1,T:4.8,wave:.25,fl:[[0,0],[.9,0],[1.5,-16],[3.6,-16],[4.2,0]],breath:[.5,3.6],head:[[1.3,2.4],[1.75,5],[2.2,7],[2.5,9.6],[2.75,12],[2.95,14]],tail:[[0,.5],[1.3,.5],[1.8,3],[2.2,4.6],[2.6,7.2],[2.88,9.8],[3.1,12],[3.3,14]],air:[[0,.45,1]]}],
 say:'“Take a breath and hold it. Tip your head back. Swallow. Bring your head down and cough.”',
 does:'Uses this posture only after airway protection has been checked. Often adds a breath hold.',see:'Food leaves the mouth faster and reaches the throat sooner.',assess:'Oral residue. Airway closure before the food arrives.',
 helps:'Poor oral transit with a safe pharyngeal swallow, for example after tongue surgery.',care:'Do not use it when airway closure is weak or the swallow is delayed. Food reaches the throat early.',src:['P08','UP','POS']},
{id:'rotation',n:'Head rotation to the weak side',v:'scope',one:'The turn closes the weak side of the throat, so food uses the strong side.',mode:'turn',
 prob:'Food goes down both sides. It stays on the weak side after the swallow and spills toward the airway.',tech:'The patient turns to the weak side. That side closes and food goes down the strong side.',
 say:'“Turn your head to your weak side, as if you look over your shoulder. Keep it there and swallow.”',
 does:'Finds the weak side first. Turns the head fully and keeps it turned during the whole swallow.',see:'The weak pyriform sinus closes. Food passes on the other side.',assess:'Residue on each side. Opening of the upper esophageal sphincter, which is often wider with the turn.',
 helps:'One-sided pharyngeal weakness, one-sided vocal fold weakness, reduced opening of the upper esophageal sphincter.',care:'A turn to the wrong side sends food to the weak side. Check neck pain and neck movement first.',src:['P08','ROT','POS']},
{id:'tilt',n:'Head tilt to the strong side',v:'scope',one:'Gravity takes food down the strong side of the mouth and throat.',mode:'tilt',
 prob:'Food falls on the weak side and stays there.',tech:'The patient tilts the head to the strong side. Food drains along that side.',
 say:'“Bring your strong-side ear toward your shoulder. Keep it there and swallow.”',
 does:'Places the food on the strong side of the mouth, then tilts the head to that side.',see:'Food moves along the lower, stronger side.',assess:'Oral and pharyngeal residue on each side.',
 helps:'Weakness of the mouth and throat on the same side.',care:'Tilt goes to the strong side. Rotation goes to the weak side. Evidence for tilt is limited.',src:['P08']},
{g:'Swallowing maneuvers'},
{id:'supraglottic',n:'Supraglottic swallow',v:'side',one:'The patient closes the vocal folds before the swallow, keeps them closed, and coughs after it.',
 prob:['The airway closes late. Liquid enters during the swallow.',LATE],
 tech:['Breath hold closes the vocal folds first. A cough then clears what is left.',{t0:2.1,T:5.4,breath:[.75,3.35],closeEnd:3.2,air:[[0,.7,1],[3.45,4.1,-1]],leaks:[{k:[[2.45,1],[2.9,2.6],[3.45,2.8],[3.75,-1]],r:6,end:3.75}]}],
 say:'“Breathe in and hold your breath. Keep holding. Swallow. Cough right away. Swallow again.”',
 does:'Teaches the steps with saliva first. Listens for a clean breath hold with no air leak, and a cough before the next breath in.',see:'The vocal folds are closed before the food arrives and stay closed during the swallow.',assess:'On FEES, whether the folds really close. Many patients hold the breath with the folds open.',
 helps:'Late or reduced closure of the vocal folds, delayed swallow.',care:'Breath holding with effort can affect heart rhythm. Ask about heart disease and recent stroke, and check with the physician.',src:['P08','G21']},
{id:'super',n:'Super-supraglottic swallow',v:'side',one:'The patient bears down, so the arytenoids tilt forward and close the airway entrance as well.',
 prob:['The airway entrance stays open. Liquid enters during the swallow.',LATE],
 tech:['Bearing down closes the folds and the airway entrance before the swallow.',{t0:2.1,T:5.4,breath:[.75,3.35],bear:true,closeEnd:3.2,air:[[0,.7,1],[3.45,4.1,-1]]}],
 say:'“Breathe in. Hold your breath very tightly and push down. Keep pushing while you swallow. Cough when you finish.”',
 does:'Asks for more effort than in the supraglottic swallow, for example by pushing down on the chair.',see:'The arytenoids move forward to the base of the epiglottis before the swallow starts.',assess:'Closure of the airway entrance. Larynx movement and tongue base movement.',
 helps:'Reduced closure of the airway entrance, for example after supraglottic laryngectomy or radiotherapy.',care:'The effort is stronger than in the supraglottic swallow, so heart disease and high blood pressure matter more.',src:['P08','SSG']},
{id:'effortful',n:'Effortful swallow',v:'side',one:'The patient swallows hard. The tongue base pushes back with more force.',
 prob:['The tongue base is weak. Food stays in the valleculae.',WEAKTB],
 tech:['A hard swallow gives stronger contact between the tongue base and the throat wall.',{tb:1,tbHold:.4,pw:.6,hold:.65,ues:.65,squeeze:1}],
 say:'“Push your tongue hard against the roof of your mouth. Squeeze all your throat muscles and swallow hard.”',
 does:'Feels the muscles under the chin with a finger, or uses sEMG to show the effort.',see:'Longer and stronger contact at the tongue base. Less food in the valleculae.',assess:'Vallecular residue before and after. Effort on sEMG or tongue pressure.',
 helps:'Reduced tongue base movement, vallecular residue.',care:'Studies of pressure do not all agree. Check the effect for each patient. Watch for fatigue.',src:['P08','HRM','G21']},
{id:'mendelsohn',n:'Mendelsohn maneuver',v:'side',one:'The patient keeps the larynx up for a few seconds, so the upper esophageal sphincter stays open longer.',
 prob:['The larynx rises a little and drops early. Food stays above the sphincter.',SHORTUES],
 tech:['The larynx stays up for about two seconds. The food tube stays open and the food passes.',{hold:2,ues:1.7,T:5.6,closeEnd:3.9}],
 say:'“Put your fingers on your throat and swallow. Feel your voice box go up. Next time, squeeze and keep it up for three counts. Then let go.”',
 does:'Lets the patient feel the larynx rise first. Practices with saliva before food. Uses sEMG or FEES as feedback.',see:'The hyoid and larynx stay high. The food tube stays open longer.',assess:'How long the larynx stays up. Pyriform sinus residue.',
 helps:'Reduced larynx movement, short opening of the upper esophageal sphincter, poor timing.',care:'It is hard to learn. It needs good understanding. Breathing stops during the hold, so be careful with lung disease.',src:['P08','HRM']},
{g:'Exercises, without food'},
{id:'masako',n:'Masako (tongue hold)',v:'side',one:'The tongue is held forward, so the back wall of the throat must move forward more.',
 norm:['Dry swallow without the hold. The back wall moves only a little.',{bolus:0,pw:.35}],
 tech:['With the tongue between the teeth, the back wall bulges forward to meet the tongue base.',{bolus:0,out:1,tb:.45,tbs:0,pw:1.25,T:4.4}],
 say:'“Put the tip of your tongue out between your teeth and hold it gently. Swallow your saliva. Keep your tongue there.”',
 does:'Checks that the tongue stays between the teeth during the whole swallow. Lets the patient rest and wet the mouth.',see:'The back wall of the throat moves toward the tongue base.',assess:'Number of correct repetitions. On videofluoroscopy, whether the wall really moves more.',
 helps:'Weak contact between the tongue base and the back wall of the throat.',care:'Never with food or drink. The hold leaves more residue, shortens airway closure and delays the swallow.',src:['P08']},
{id:'shaker',n:'Shaker (head lift)',v:'side',one:'The patient lies flat and lifts the head to look at the toes. This trains the muscles that open the food tube.',fig:'shaker',
 tech:['Lift the head, keep the shoulders down, then lower it.',{bolus:0,t0:99,T:6,fl:[[0,0],[1,17],[4.6,17],[5.6,0]],trace:false}],
 say:'“Lie flat without a pillow. Lift your head and look at your toes. Keep your shoulders on the bed. Keep breathing.”',
 does:'Three head lifts of 60 seconds with 60 seconds of rest between them. Then 30 head lifts in a row without holding.',see:'The chin moves to the chest. The shoulders stay on the bed.',assess:'How long the patient can hold. Neck pain and fatigue.',
 helps:'Reduced opening of the upper esophageal sphincter from weak suprahyoid muscles, with pyriform residue.',care:'Not for patients with neck disease, and usually not with a tracheostomy tube. In one trial after head and neck cancer, measured swallowing did not improve.',src:['G21','P08','SHK']},
{id:'ctar',n:'Chin tuck against resistance',v:'side',one:'The patient presses the chin on a ball. It trains similar muscles while the patient sits.',fig:'ball',
 tech:['Press the chin on the ball and hold. Then repeat in short presses.',{bolus:0,t0:99,T:6,fl:[[0,3],[.8,12],[2.8,12],[3.2,3],[3.6,12],[4,3],[4.4,12],[4.8,3],[5.2,12],[5.6,3],[6,3]],trace:false}],
 say:'“Sit straight. Hold the ball under your chin. Press down on it and hold. Now press and release many times.”',
 does:'Uses a soft ball, about 12 cm in one trial. One set is a long hold, and one set is 10 to 30 short presses.',see:'The neck bends against the ball. The back stays straight.',assess:'Holding time, number of presses, neck pain.',
 helps:'Weak suprahyoid muscles in patients who cannot do the head lift on a bed.',care:'In that trial, the extra effect over standard care was not significant. Avoid it with neck pain or neck disease.',src:['CTR']},
{g:'Device-based training'},
{id:'iopi',n:'Tongue pressure: IOPI and Tongueometer',v:'iopi',one:'The patient presses an air bulb against the palate and sees the pressure.',src:['IOP','TPT','TGM'],
 say:'“Put the bulb behind your upper front teeth. Press it up with your tongue as hard as you can. Relax.”',does:'Takes three maximum presses and keeps the highest. Sets a target from that value. Repeats the test during therapy to move the target.',see:'The number and the lights on the device follow the press.',assess:'Maximum tongue pressure in kPa, and how long the patient can hold.',helps:'Weak tongue, oral residue, vallecular residue. It is also a measure for progress.',care:'Do not compare a value from one device with a norm from another. In one comparison without a bulb, the Tongueometer read about 7 kPa lower than the IOPI.'},
{id:'semg',n:'Surface EMG biofeedback',v:'semg',one:'Electrodes under the chin show the muscle effort of each swallow on a screen.',src:['EMG','EMN','HRM'],
 say:'“Look at the line. Swallow hard and try to pass the target.”',does:'Cleans the skin. Places two electrodes between the chin and the hyoid, with the reference at the side. Records normal swallows first, then sets the target.',see:'A small peak for a normal swallow, a taller peak for an effortful swallow, a long plateau for the Mendelsohn maneuver.',assess:'Peak height and duration compared with the same patient on the same day.',helps:'Teaching the effortful swallow and the Mendelsohn maneuver.',care:'It shows muscle activity only. It cannot show food, residue or aspiration. Head and tongue movement also make peaks.'},
{id:'emst',n:'Expiratory muscle strength training (EMST)',v:'emst',one:'The patient blows hard through a valve that opens only above a set pressure.',src:['EM1','EM2','G21'],
 say:'“Fill your lungs. Close your lips on the mouthpiece. Blow hard and fast until the air goes through.”',does:'Measures the maximum expiratory pressure. Sets the valve to 75% of it. Uses a nose clip. Resets the valve every week.',see:'The valve opens and air passes with a short, strong breath.',assess:'Maximum expiratory pressure, cough strength, and penetration-aspiration scores after training.',helps:'Parkinson disease, motor neuron disease and stroke, with weak cough or penetration.',care:'Get medical clearance first, for example with uncontrolled blood pressure, recent surgery, hernia or lung disease.'},
{id:'stim',n:'Electrical stimulation: NMES and PES',v:'stim',one:'Current is given on the neck (NMES) or inside the throat (PES), together with swallowing therapy.',src:['G21','EMN','P08'],
 say:'“You will feel tingling, then a pull. Swallow when I tell you.”',does:'Uses it only with training for that device, inside a therapy plan.',see:'With NMES, a muscle contraction at the neck. With PES, no contraction is needed.',assess:'Comfort, skin, and the swallow on an instrumental examination before and after.',helps:'Research is mostly in stroke. The guideline supports PES for stroke patients with a tracheostomy after a supratentorial lesion.',care:'Results are mixed. One large PES trial after stroke found no benefit, and NMES added nothing to therapy in Parkinson disease. Follow the device contraindications.'}];
const T=TECH.filter(x=>x.id);
let root,stage=null,cur=null;
/* ---------- side view player ---------- */
function rows(S){const D=.01,ch=[['Tongue base to throat wall',p=>p.tb>.5],['Nose closed by soft palate',p=>p.vel>.6],['Larynx held up',p=>p.hy>.5],['Airway closed',p=>p.vf>.55],['Food tube open',p=>p.ues>.4]];
 return ch.map(([n,f])=>{const seg=[];let on=null;for(let t=0;t<=S.T;t+=D){const k=f(S.pose(t));if(k&&on===null)on=t;if(!k&&on!==null){seg.push([on,t]);on=null}}if(on!==null)seg.push([on,S.T]);return[n,seg]})}
function strip(box,m){const c=el('canvas','strip');c.setAttribute('role','img');box.append(c);let A=null,N=null,S=null;
 const px=()=>{const r=Math.min(2,devicePixelRatio||1),w=c.clientWidth;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=Math.round(172*r)}return[r,w]};
 const draw=t=>{if(!S)return;const[r,w]=px(),g=c.getContext('2d'),cs=getComputedStyle(root),ink=cs.getPropertyValue('--sw-ink')||'#14202e',L=w<460?118:178,X=v=>L+(w-L-8)*v/S.T;g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,172);g.font=(w<460?'500 11px ':'500 13px ')+'Inter,system-ui,sans-serif';g.textBaseline='middle';
  const dk=matchMedia('(prefers-color-scheme:dark)').matches,I=dk?'#e8edf3':'#14202e',B=dk?'#8fb8f0':'#0b3a75',G=dk?'#3a4756':'#cfd8e3';
  A.forEach(([n,s],i)=>{const y=16+i*28;g.fillStyle=I;let q=n;if(w<460)q=['Tongue base','Soft palate','Larynx up','Airway closed','Food tube open'][i];g.fillText(q,0,y);g.fillStyle=G;g.fillRect(L,y+9,w-L-8,1);if(N&&N[i])for(const[a,b]of N[i][1]){g.strokeStyle=dk?'#a9b4c2':'#566170';g.setLineDash([4,3]);g.lineWidth=1.2;g.strokeRect(X(Math.min(a,S.T)),y-9,Math.max(1,X(Math.min(b,S.T))-X(Math.min(a,S.T))),17);g.setLineDash([])}for(const[a,b]of s){g.fillStyle=B;g.beginPath();g.roundRect(X(a),y-6,Math.max(3,X(b)-X(a)),11,5);g.fill()}});
  g.fillStyle=I;for(let s=0;s<=S.T;s++){g.textAlign='center';g.fillText(s+(s===Math.floor(S.T)?' s':''),X(s),158)}g.textAlign='start';g.fillStyle='#c8102e';g.fillRect(X(t)-1,2,2,146)};
 const seek=e=>{const b=c.getBoundingClientRect(),w=b.width,L=w<460?118:178;m.seek((e.clientX-b.left-L)/(w-L-8)*S.T);};c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);seek(e)};c.onpointermove=e=>{if(e.buttons)seek(e)};
 return{set(s,n){S=s;A=rows(s);N=n?rows(n):null;c.setAttribute('aria-label',A.map(([n,g])=>n+': '+(g.length?g.map(x=>x[0].toFixed(1)+' to '+x[1].toFixed(1)+' s').join(', '):'none')).join('. '))},draw}}
function side(box,x){
 const modes=[];if(x.prob)modes.push(['The problem',x.prob]);if(x.norm)modes.push(['Without it',x.norm]);modes.push([x.prob||x.norm?'With the strategy':'The exercise',x.tech]);if(x.prob)modes.unshift(['Normal swallow',['A normal swallow of a small sip of liquid.',{}]]);
 const seg=el('div','seg');seg.setAttribute('role','group');seg.setAttribute('aria-label','What to show');box.append(seg);
 const cap=el('p','cap');cap.setAttribute('aria-live','polite');box.append(cap);const st=el('div','stagebox');box.append(st);const chips=el('div','chips');
 const m=SwModel.make(st,{loop:!!x.fig,alt:'Side view of the head during '+x.n+'. Simulated movement on a medical illustration.',tick(t,p,on){play.textContent=on?'Pause':t>=m.S.T?'Play again':'Play';rng.value=t;tl&&tl.draw(t);state(p)}});
 if(x.fig==='shaker')m.view((a,b)=>[1130-(b-60)*.92-10,(a+0)*.92+90]);
 const C=[['Airway','open','closed'],['Food tube','closed','open']].map(a=>{const s=el('span','chip');chips.append(s);return s});
 const state=p=>{const a=p.vf>.55,b=p.ues>.4;C[0].textContent=a?'Airway closed':'Airway open';C[0].className='chip'+(a?' ok':'');C[1].textContent=b?'Food tube open':'Food tube closed';C[1].className='chip'+(b?' ok':'')};
 const ctl=el('div','ctl'),play=el('button','btn1','Play'),rng=el('input'),lab=el('button','btn2','Show labels');rng.type='range';rng.min=0;rng.step=.02;rng.setAttribute('aria-label','Position in the swallow');rng.oninput=()=>m.seek(+rng.value);play.onclick=()=>m.toggle();
 let L=false;lab.setAttribute('aria-pressed','false');lab.onclick=()=>{L=!L;m.labels(L);lab.setAttribute('aria-pressed',L)};
 const sp=el('select','q');sp.setAttribute('aria-label','Speed');for(const[v,n]of[[.25,'Quarter speed'],[.5,'Half speed'],[1,'Full speed']]){const o=el('option','',n);o.value=v;sp.append(o)}sp.value=.5;sp.onchange=()=>m.rate(+sp.value);
 ctl.append(play,rng,sp);if(!x.fig)ctl.append(lab);if(!x.fig)box.append(chips);box.append(ctl);let tl=null;if(!x.fig){box.append(el('p','meta','What happens when. Solid bars show this swallow. Dashed boxes show a normal swallow. Times are simulated.'));tl=strip(box,m)}
 const N=SwModel.build(x.norm?{bolus:0}:{});
 const show=i=>{[...seg.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const[t,o]=modes[i][1];cap.textContent=t;const S=SwModel.build(o);if(x.fig)S.extra=x.fig==='ball'?ball:bed;rng.max=S.T;tl&&tl.set(S,x.prob&&i===0?null:N);m.set(S);m.play()};
 modes.forEach((q,i)=>{const b=el('button','',q[0]);b.onclick=()=>show(i);seg.append(b)});if(modes.length<2)seg.hidden=true;show(modes.length-1);
 box.append(cred('Illustration: Patrick J. Lynch, medical illustrator, CC BY 2.5. Changed: cut into moving parts. The movement, the vocal folds, the food and the times are simulated.','https://commons.wikimedia.org/wiki/File:Head_lateral_mouth_anatomy.jpg'));
 return{leave:()=>m.destroy(),m,show}}
function ball({g,p}){const y=lerp(1120,1168,cl((p.fl-3)/9)),q=1-.16*cl((p.fl-3)/9);g.save();g.fillStyle='#4f7396';g.beginPath();g.moveTo(0,1210);g.lineTo(0,1196);g.quadraticCurveTo(330,1150,640,1168);g.lineTo(640,1210);g.fill();g.translate(330,y-108);g.scale(1/Math.sqrt(q),q);const f=g.createRadialGradient(-35,-40,10,0,0,125);f.addColorStop(0,'#ffe3a8');f.addColorStop(.5,'#e5a23c');f.addColorStop(1,'#a8641a');g.fillStyle=f;g.beginPath();g.arc(0,0,118,0,7);g.fill();g.restore()}
function bed({g}){g.save();g.fillStyle='#8aa0b8';g.beginPath();g.roundRect(0,1000,1130,44,10);g.fill();g.fillStyle='#5d7590';g.fillRect(0,1044,1130,26);g.restore()}
const cred=(t,u)=>{const p=el('p','credit',t+' ');if(u){const a=el('a','','Source');a.href=u;a.target='_blank';a.rel='noopener';p.append(a)}return p};
/* ---------- endoscopic view for one-sided weakness: real photograph, simulated food ---------- */
function scope(box,x){
 const seg=el('div','seg'),cap=el('p','cap'),st=el('div','stagebox dark'),cv=el('canvas','scv');cv.width=891;cv.height=661;st.append(cv);seg.setAttribute('role','group');seg.setAttribute('aria-label','What to show');cap.setAttribute('aria-live','polite');cv.setAttribute('role','img');cv.setAttribute('aria-label','View of the larynx from above through an endoscope, with simulated food');
 const g=cv.getContext('2d'),im=new Image();im.src='larynx.jpg';im.onload=()=>draw();const W=594,H=441,D=7;let t=0,on=true,last=0,raf=0,dead=false,m=1;
 const q0=x.mode==='tilt'?.8:.95,S=[[250,440],[150,405],[70,330],[38,235],[42,140],[86,72],[180,34],[296,18]].map(([a,b])=>[W/2+(a-W/2)*q0,H/2+(b-H/2)*q0]),K=S.map(([a,b])=>[W-a,b]);
 const at=(P,u)=>{u=cl(u,0,P.length-1.001);const i=Math.floor(u),k=u-i;return[lerp(P[i][0],P[i+1][0],k),lerp(P[i][1],P[i+1][1],k)]};
 /* the weak side is the patient's left, on the right of the picture */
 const wx=(X,c)=>{const u=X/W;if(u<.6)return X;const k=(u-.6)/.4;return W*(.6+.4*k*(1-c*.62)+0)};
 const cat=(P,u)=>{u=cl(u,0,P.length-1.001);const i=Math.floor(u),k=u-i,q=j=>P[cl(j,0,P.length-1)],f=n=>.5*(2*q(i)[n]+(q(i+1)[n]-q(i-1)[n])*k+(2*q(i-1)[n]-5*q(i)[n]+4*q(i+1)[n]-q(i+2)[n])*k*k+(3*q(i)[n]-q(i-1)[n]-3*q(i+1)[n]+q(i+2)[n])*k*k*k);return[f(0),f(1)]};
 /* liquid that pools: an uneven, wet, see-through shape along the side channel */
 const lay=document.createElement('canvas');lay.width=W;lay.height=H;const l2=lay.getContext('2d'),rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
 function food(P,h,q,r,c){if(h<=q+.02)return;l2.clearRect(0,0,W,H);const D=[],n0=Math.ceil(q*22),n1=Math.floor(h*22);
  for(let i=n0;i<=n1;i++){const a=cat(P,i/22),e=Math.min(1,.45+Math.min(i-n0,n1-i)*.08),R=r*.62*e*(.8+.22*Math.sin(i*.31+r)+.2*rnd(i));D.push([wx(a[0]+(rnd(i+40)-.5)*r*.45,c),a[1]+(rnd(i+80)-.5)*r*.45,R])}
  const ring=(k,dx,dy,col,op,m)=>{l2.globalCompositeOperation=op;l2.fillStyle=col;l2.beginPath();for(const[X,Y,R]of D){const z=Math.max(0,R*k-m);l2.moveTo(X+dx+z,Y+dy);l2.arc(X+dx,Y+dy,z,0,7)}l2.fill()};
  ring(1,0,0,'rgb(44,92,42)','source-over',0);for(let i=0;i<6;i++)ring(1,-.4*i,-.7*i,`rgba(${96+i*8},${158+i*7},${74+i*5},.3)`,'source-atop',1.5+i*1.5);
  l2.globalCompositeOperation='source-atop';l2.fillStyle='rgba(255,255,255,.75)';D.forEach(([X,Y,R],i)=>{if(rnd(i+n0+200)>.88&&R>4){l2.beginPath();l2.ellipse(X-R*.25,Y-R*.45,R*.26,R*.12,.4,0,7);l2.fill()}});
  g.save();g.globalAlpha=.93;g.shadowColor='rgba(25,8,5,.6)';g.shadowBlur=9;g.shadowOffsetY=4;g.drawImage(lay,0,0);g.restore()}
 function draw(){if(dead)return;const turn=x.mode==='turn'&&m===1,tilt=x.mode==='tilt'&&m===1,k=bump(t,.2,1,6,6.8),c=turn?k:0;g.setTransform(1.5,0,0,1.5,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();
  g.beginPath();g.arc(W/2,H/2,292,0,7);g.clip();g.translate(W/2,H/2);const z=1.02+(tilt?.26*k:0);g.rotate(tilt?-.3*k:0);g.scale(z,z);g.translate(-W/2,-H/2);
  if(im.complete&&im.naturalWidth){const sx=im.naturalWidth/W,sy=im.naturalHeight/H;if(!c)g.drawImage(im,0,0,W,H);else{g.drawImage(im,0,0,W*.6*sx,H*sy,0,0,W*.6,H);const n=60;for(let i=0;i<n;i++){const a=W*(.6+.4*i/n),b=W*(.6+.4*(i+1)/n);g.drawImage(im,a*sx,0,(b-a)*sx,H*sy,wx(a,c),0,wx(b,c)-wx(a,c)+.7,H)}
   /* the side wall of the throat moves in and closes this side */
   const e=wx(W,c);g.save();g.translate(e,0);g.scale(-1,1);g.drawImage(im,W*.62*sx,H*.1*sy,W*.36*sx,H*.8*sy,-(W-e)-2,0,W-e+2,H);g.restore();const f=g.createLinearGradient(e-26,0,e+30,0);f.addColorStop(0,'rgba(40,8,8,0)');f.addColorStop(.5,'rgba(40,8,8,.75)');f.addColorStop(1,'rgba(60,15,15,.12)');g.fillStyle=f;g.fillRect(e-26,0,60,H)}}
  const h=lerp(0,5,ease((t-1.3)/1.5)),q=lerp(0,3.2,ease((t-1.9)/1.2)),pre=t<3.1,post=t>3.6;
  if(pre&&t>1.3){food(S,h,q,m===1?25:19,c);if(m===0)food(K,h,q,19,0);else if(!turn)food(K,h*.35,0,7,c)}
  if(post){if(m===0){food(K,5.4,2.6,27,0);const j=ease((t-4.3)/2);if(j>0)food([[505,120],[455,124],[400,150],[352,205],[326,250]],3.9*j,0,14,0)}else food(S,4.7,4,8,c)}
  g.restore();
  /* white-out: the throat closes around the camera during the swallow */
  const w=bump(t,2.95,3.15,3.5,3.75);if(w>0){g.save();g.beginPath();g.arc(W/2,H/2,292,0,7);g.clip();g.fillStyle=`rgba(246,190,176,${w*.97})`;g.fillRect(0,0,W,H);g.restore()}
  g.font='600 15px Inter,system-ui,sans-serif';g.textBaseline='middle';const tag=(s,X,Y,col)=>{const w=g.measureText(s).width+20;g.fillStyle=col;g.beginPath();g.roundRect(X,Y,w,27,13);g.fill();g.fillStyle='#fff';g.fillText(s,X+10,Y+14)};tag('Strong side',8,404,'#18453b');const s='Weak side';tag(s,W-g.measureText(s).width-28,404,'#a00d25');if(w>.6)tag('White-out: the swallow',W/2-95,H/2-14,'#0b2a55');
  /* head seen from above */
  g.save();g.translate(50,48);g.fillStyle='rgba(11,42,85,.92)';g.beginPath();g.arc(0,0,40,0,7);g.fill();const f=turn?k*.95:0;g.rotate(tilt?-.35*k:-f);g.strokeStyle='#fff';g.lineWidth=2.5;g.fillStyle='#c9d9ee';g.beginPath();if(tilt||x.mode==='tilt'){g.ellipse(0,0,16,21,0,0,7);g.fill();g.stroke();g.fillStyle='#0b2a55';for(const X of[-6,6]){g.beginPath();g.arc(X,-4,2.2,0,7);g.fill()}g.beginPath();g.moveTo(-6,9);g.lineTo(6,9);g.strokeStyle='#0b2a55';g.stroke()}else{g.ellipse(0,0,18,22,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-6,20);g.lineTo(0,31);g.lineTo(6,20);g.closePath();g.fill();g.stroke()}g.restore()}
 const step=n=>{raf=0;if(dead)return;if(on){t+=Math.min(.1,(n-last)/1000);if(t>=D){t=D;on=false}}last=n;draw();play.textContent=on?'Pause':t>=D?'Play again':'Play';rng.value=t;if(on)raf=requestAnimationFrame(step)},go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
 const ctl=el('div','ctl'),play=el('button','btn1','Play'),rng=el('input');rng.type='range';rng.min=0;rng.max=D;rng.step=.02;rng.setAttribute('aria-label','Position in the clip');rng.oninput=()=>{t=+rng.value;on=false;go()};play.onclick=()=>{if(t>=D)t=0;on=!on;go()};ctl.append(play,rng);
 const show=i=>{m=i;[...seg.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));cap.textContent=i?x.tech:x.prob;t=0;on=true;go()};['The problem','With the strategy'].forEach((n,i)=>{const b=el('button','',n);b.onclick=()=>show(i);seg.append(b)});
 box.append(seg,cap,st,ctl,el('p','meta','The view is from above, through an endoscope. The front of the neck is at the bottom. The patient’s left is on the right of the picture. The small head shows the head position.'+(x.mode==='tilt'?' It is seen from the front.':' It is seen from above.')),cred('Photograph: melvil, CC BY-SA 4.0, turned. The food, the closing of one side and the white-out are simulated.','https://commons.wikimedia.org/wiki/File:Vocal_folds-201611.jpg'));show(1);
 return{leave(){dead=true;cancelAnimationFrame(raf)},seek(i,v){m=i;t=v;on=false;show&&([...seg.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j)));draw()}}}
return{TECH,T,SRC,side,scope,cred,
 mount(r){root=r;r.replaceChildren(el('h2','','Strategies lab'),el('p','lead2','Choose a strategy. Watch the problem, then watch what the strategy changes. The movement is simulated.'));
  const lay=el('div','lay'),nav=el('div','doors'),main=el('div','tech');nav.setAttribute('aria-label','Strategies');lay.append(nav,main);r.append(lay);const bs=[];
  for(const x of TECH){if(!x.id){nav.append(el('p','dg',x.g));continue}const b=el('button','',x.n);b.onclick=()=>open(x,true);nav.append(b);bs.push([x,b])}
  const open=(x,go)=>{if(stage)stage.leave();stage=null;cur=x;for(const[y,b]of bs)y===x?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');main.replaceChildren(el('h3','dt',x.n),el('p','one',x.one));
   const g=el('div','tgrid'),a=el('div'),i=el('div','info');g.append(a,i);main.append(g);
   try{stage=x.v==='side'?side(a,x):x.v==='scope'?scope(a,x):SwDevices[x.v](a,x)}catch(e){a.append(el('p','note','The moving picture could not start. The notes still work.'));console.error(e)}
   const say=el('div','say');say.append(el('h4','','Say to the patient'),el('p','',x.say));i.append(say);
   for(const[k,n]of[['does','What the clinician does'],['see','What you see'],['assess','What you assess'],['helps','Helps with'],['care','Be careful']]){const d=el('div','inf'+(k==='care'?' warn':''));d.append(el('h4','',n),el('p','',x[k]));i.append(d)}
   const s=el('div','inf');s.append(el('h4','','Sources'));for(const k of x.src){const p=el('p','srcp'),A=el('a','',SRC[k][0]);A.href=SRC[k][1];A.target='_blank';A.rel='noopener';p.append(A);s.append(p)}i.append(s);
   if(go)main.scrollIntoView({block:'start'})};
  open(cur||T[1])},
 leave(){if(stage)stage.leave();stage=null},_open(id){cur=T.find(x=>x.id===id);this.leave();this.mount(root)},_stage:()=>stage}})();
