/* Assessment: cranial nerve examination for swallowing. Photographs are of real patients (credited).
   The moving patient is a drawing and is SIMULATED. */
window.SwCranial=(()=>{
const el=SwUI.el,PM='https://pmc.ncbi.nlm.nih.gov/articles/',K='https://www.kaltura.com/tiny/',UT='https://neurologicexam.med.utah.edu/adult/html/';
const lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const BELL=['Suragimath and colleagues 2024, CC BY 4.0',PM+'PMC11329707/'];
const N=[
{id:'v',n:'V',name:'Trigeminal',job:'Chewing muscles, jaw movement, and feeling in the face, mouth and front of the tongue.',sim:{cmds:['jaw'],les:'V'},
 steps:[['Look','Look at the temples and cheeks for wasting. Look at the jaw at rest.'],['Palpate','Put your fingers on the temples, then on the cheeks. Say: “Bite down hard.”'],['Open','Say: “Open your mouth.” Watch the chin. Then say: “Keep it open,” and push up gently.'],['Move','Say: “Move your jaw to the right. Now to the left.” Give light resistance.'],['Feel','Touch the forehead, cheek and jaw on both sides with cotton. Ask if both sides feel the same. Touch the front of the tongue too.']],
 normal:'Both masseters become firm. The jaw opens in the middle and stays open against light push. Touch feels the same on both sides.',
 abn:'The muscle is soft or thin on the weak side. The jaw moves to the weak side when it opens. Touch is reduced on one side.',
 umn:'Lower motor neuron: wasting and jaw movement to the weak side. Upper motor neuron, both sides: slow jaw movement and a brisk jaw jerk. One-sided upper motor neuron lesions usually give little weakness.',
 sw:'Slow or tiring chewing, food that falls from the mouth or stays in it, poor bolus formation. The mylohyoid and anterior digastric also help to lift the hyoid.',
 vid:[['Motor, normal','a4oh5'],['Motor, abnormal','656xs'],['Sensation, normal','gm0x8'],['Sensation, abnormal','01wt1']],pics:[],more:['Photograph of left jaw muscle wasting: Park and colleagues 2006',PM+'PMC2854964/']},
{id:'vii',n:'VII',name:'Facial',job:'Muscles of facial expression, taste at the front of the tongue, and most saliva.',sim:{cmds:['brow','eyes','teeth','puff'],les:'VII'},
 steps:[['Look','Look at the face at rest. Compare the forehead, the eye, the fold beside the nose, and the corner of the mouth.'],['Forehead','Say: “Raise your eyebrows.”'],['Eyes','Say: “Close your eyes tightly.” Try to open them gently.'],['Lips','Say: “Show me your teeth.” Then: “Round your lips, as if you kiss.”'],['Cheeks','Say: “Fill your cheeks with air and hold it.” Press lightly on each cheek.'],['Taste','If needed, put a sweet or salty solution on each side of the front of the tongue.']],
 normal:'Both sides move the same. The eyes stay closed. No air leaks from the lips.',
 abn:'The corner of the mouth drops and moves less. Air or saliva leaks from the weak side.',
 umn:'Lower motor neuron, such as Bell palsy: the whole half of the face is weak, with the forehead and the eye. Upper motor neuron, such as stroke: the lower face is weak on the side opposite to the lesion, and the forehead still moves.',
 sw:'Food or saliva falls from the lips, food stays in the cheek, low pressure in the mouth, dry mouth, changed taste.',
 vid:[['Motor, normal','dbr5i'],['Motor, abnormal: peripheral, then central','3iypl'],['Taste, normal','14uhu'],['Taste, abnormal','ddp4j']],
 pics:[['img/vii-rest.jpg','Left facial palsy at rest','Left lower motor neuron palsy at rest. The mouth is pulled to the healthy right side.',...BELL],['img/vii-eyes.jpg','Left facial palsy, eyes closed','The same patient closes the eyes. The left eye stays open and turns up (Bell phenomenon).',...BELL],['img/vii-brow.jpg','Right facial palsy, looking up','Right lower motor neuron palsy. The right forehead does not wrinkle, and the mouth is pulled to the left.',...BELL],['img/vii-eyes2.jpg','Right facial palsy, eyes closed','The same patient closes the eyes. The right eye does not close.',...BELL]]},
{id:'ixx',n:'IX and X',name:'Glossopharyngeal and vagus',job:'IX: feeling in the throat and taste at the back of the tongue. X: soft palate, throat wall and larynx, and feeling in the larynx.',sim:{cmds:['ah'],les:'X'},
 steps:[['Listen','Listen to the voice. Is it breathy, wet, hoarse or nasal?'],['Look','Use a light. Look at the soft palate and the uvula at rest.'],['Say “ah”','Say: “Open your mouth and say ah. Now say ah, ah, ah.” Watch the palate rise.'],['Feel','Touch each side of the palate and throat with a cotton swab. Ask if both sides feel the same.'],['Cough','Say: “Cough hard.” Then listen to a dry swallow and to the voice after it.'],['Gag, if needed','Touch each side at the back of the throat. Compare the two sides.']],
 normal:'The palate rises evenly and the uvula stays in the middle. The voice is clear and the cough is strong.',
 abn:'The weak side of the palate stays low. The uvula moves to the strong side, away from the lesion. The voice may be breathy or nasal, and the cough weak.',
 umn:'Lower motor neuron, one side: the uvula moves away from the lesion. Upper motor neuron, both sides (pseudobulbar): slow, stiff palate movement and a brisk gag. One-sided upper motor neuron lesions often give mild signs.',
 sw:'Liquid goes to the nose, residue on the weak side of the throat, poor closure of the vocal folds, aspiration without a cough when feeling is lost.',
 note:'The gag reflex does not tell you if swallowing is safe. Some healthy people have no gag. Use it only to compare the two sides.',
 vid:[['Palate, normal','frop7'],['Palate, abnormal','gavct'],['Gag, normal','4r0cq'],['Gag, abnormal','0d78y']],
 pics:[['img/x-uvula.jpg','Uvula deviated to the left of the picture','Weak left soft palate during “ah”. The uvula moves to the patient’s right, which is the left of the picture. The caption in the paper says left, but the text says right.','Ahmed and colleagues 2017, CC BY-NC-SA 3.0',PM+'PMC5749101/']]},
{id:'xii',n:'XII',name:'Hypoglossal',job:'Movement of the tongue.',sim:{cmds:['tongue'],les:'XII'},
 steps:[['Look','Say: “Open your mouth. Rest your tongue.” Look for wasting, grooves and small twitches at rest.'],['Out','Say: “Put your tongue straight out.” Compare the tip with the middle of the teeth, not with the lips.'],['Side to side','Say: “Touch the right corner of your mouth. Now the left. Go faster.”'],['Strength','Say: “Push your tongue into your cheek.” Push against it from outside. Repeat on the other side.'],['Speech','Say: “Say la-la-la, then ka-ka-ka.”']],
 normal:'The tongue comes out in the middle, moves fast to both sides, and is strong. It has no wasting.',
 abn:'The tongue moves to the weak side when it comes out.',
 umn:'Lower motor neuron: the tongue moves to the side of the lesion, with wasting and twitches. Upper motor neuron: the tongue moves to the side opposite to the lesion, without wasting.',
 sw:'Poor bolus control and slow transport, food left in the mouth and valleculae, weak push of the tongue base.',
 note:'Look for twitches with the tongue at rest in the mouth. A tongue that is held out often shakes in healthy people.',
 vid:[['Tongue, normal','g7nrq'],['Tongue, abnormal','fgmin']],
 pics:[['img/xii-normal.mp4','Tongue comes out in the middle','Normal protrusion. The tongue has no deviation.','Gowda Venkatesha and colleagues 2026, CC BY 4.0',PM+'PMC12992153/'],['img/xii-a.jpg','Tongue deviated to the patient’s left','Left palsy after intubation. The tongue moves to the patient’s left. There is no wasting, because the palsy is new.','Choi and colleagues 2017, CC BY 3.0',PM+'PMC5510143/'],['img/xii-b.jpg','Tongue deviated to the patient’s left','Left palsy with infectious mononucleosis. The tongue moves to the patient’s left.','Scannapiecoro and colleagues 2025, CC BY 4.0',PM+'PMC12502495/']]},
{id:'xi',n:'XI',name:'Accessory',job:'Trapezius and sternocleidomastoid. They control the shoulders and head turning.',sim:{cmds:['shrug'],les:'XI'},
 steps:[['Look','Stand in front, then behind. Compare the height and shape of the shoulders.'],['Shrug','Say: “Lift your shoulders.” Push down on both.'],['Turn','Put your hand on the patient’s cheek. Say: “Turn your head against my hand.” Feel the muscle on the opposite side of the neck.']],
 normal:'Both shoulders rise the same and are strong. The head turns with strength to both sides.',
 abn:'The shoulder is low and weak on the side of the lesion. Turning the head away from the lesion is weak.',
 umn:'Most cases in the clinic are lower motor neuron, for example after neck dissection.',
 sw:'It does not move the throat, but it affects head posture. Check it before you teach head rotation, chin tuck or the head lift exercise.',
 vid:[['Normal','ds2dy'],['Abnormal','4ehn0']],
 pics:[['img/xi-shoulder.jpg','Right shoulder is lower','Right accessory palsy. The right shoulder is lower, and the shoulder blade sits away from the spine.','Charopoulos and colleagues 2010, CC BY 2.0',PM+'PMC2890620/']]}];
/* ---------------- drawn patient ---------------- */
const CMD={rest:'At rest',brow:'Raise your eyebrows',eyes:'Close your eyes',teeth:'Show your teeth',puff:'Fill your cheeks',jaw:'Open your mouth',ah:'Say “ah”',tongue:'Put your tongue out',shrug:'Lift your shoulders'};
/* side: 'R' or 'L' = the patient's weak side. The patient's right is on the left of the picture. */
function draw(L,cmd,k,t){return cmd==='ah'||cmd==='tongue'?mouth(L,cmd,k,t):face(L,cmd,k,t)}
const f1=v=>(+v).toFixed(1);
function face(L,cmd,k,t){
 const is=(n,s)=>L.n===n&&L.side===s,do_=c=>cmd===c?k:0,o=[];
 const W={};for(const s of['R','L']){const p=is('VII',s);W[s]={up:p&&L.type==='LMN'?.04:1,low:p?.12:1,sh:is('XI',s)?.18:1,lmn:p&&L.type==='LMN',v:is('V',s)}}
 const jd=do_('jaw')*(L.n==='V'?(L.side==='R'?-15:15):0),jo=do_('jaw')*34,sgn={R:-1,L:1},X=(s,x)=>210+sgn[s]*x;
 const sh=s=>455-(is('XI',s)?-14:0)-do_('shrug')*34*W[s].sh;
 o.push(`<path d="M${X('R',200)} 540V${f1(sh('R')+34)}Q${X('R',190)} ${f1(sh('R'))} ${X('R',120)} ${f1(sh('R')-12)}Q${X('R',58)} ${f1(sh('R')-26)} ${X('R',52)} 390H${X('L',52)}Q${X('L',58)} ${f1(sh('L')-26)} ${X('L',120)} ${f1(sh('L')-12)}Q${X('L',190)} ${f1(sh('L'))} ${X('L',200)} ${f1(sh('L')+34)}V540Z" fill="url(#cl)"/><path d="M158 372H262V432Q210 470 158 432Z" fill="#c48e6d"/>`);
 for(const s of['R','L'])o.push(`<ellipse cx="${X(s,128)}" cy="232" rx="16" ry="30" fill="#cf9a78"/>`);
 o.push(`<path d="M210 58C120 58 82 128 86 214C89 296 ${f1(118+jd*.6)} ${f1(352+jo*.7)} ${f1(172+jd)} ${f1(396+jo)}Q${f1(210+jd)} ${f1(414+jo)} ${f1(248+jd)} ${f1(396+jo)}C${f1(302+jd*.6)} ${f1(352+jo*.7)} 331 296 334 214C338 128 300 58 210 58Z" fill="url(#sk)"/>`);
 o.push(`<path d="M84 200C70 90 130 30 210 30S350 90 336 200C326 140 300 112 210 108S94 140 84 200Z" fill="#2b2320"/>`);
 for(const s of['R','L']){const w=W[s],g=sgn[s],br=do_('brow')*w.up*15-(w.lmn?6:0),cl=do_('eyes')*w.up,sm=do_('teeth')*w.low;
  /* forehead lines */
  const fo=Math.max(.12*(w.lmn?0:1),do_('brow')*w.up);for(let i=0;i<3;i++)o.push(`<path d="M${X(s,14)} ${137+i*9-br*.3}Q${X(s,52)} ${129+i*9-br*.4} ${X(s,92)} ${140+i*9-br*.3}" stroke="#8a563b" stroke-width="2" fill="none" opacity="${f1(fo*.75)}"/>`);
  o.push(`<path d="M${X(s,24)} ${f1(182-br)}Q${X(s,56)} ${f1(163-br*1.15)} ${X(s,94)} ${f1(181-br)}Q${X(s,56)} ${f1(172-br*1.1)} ${X(s,24)} ${f1(182-br)}Z" fill="#2b2320" stroke="#2b2320" stroke-width="4" stroke-linejoin="round"/>`);
  const h=(w.lmn?14:12)*(1-cl)+(do_('brow')*2*w.up),y=212,bell=w.lmn?do_('eyes')*9:0,id='e'+s;
  if(h>1.2)o.push(`<clipPath id="${id}"><path d="M${X(s,32)} ${y}Q${X(s,58)} ${f1(y-h*1.5)} ${X(s,86)} ${y}Q${X(s,58)} ${f1(y+h*1.15)} ${X(s,32)} ${y}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${X(s,59)-32}" y="190" width="64" height="44" fill="#fbf7f2"/><circle cx="${X(s,59)}" cy="${f1(y-1-bell)}" r="11" fill="#5a3a22"/><circle cx="${X(s,59)}" cy="${f1(y-1-bell)}" r="5" fill="#120b07"/><circle cx="${X(s,59)-4}" cy="${f1(y-5-bell)}" r="2.4" fill="#fff"/></g>`);
  o.push(`<path d="M${X(s,31)} ${y}Q${X(s,58)} ${f1(y-h*1.5+(cl>.9?5:0))} ${X(s,87)} ${y}" stroke="#2b1a12" stroke-width="3.6" fill="none"/><path d="M${X(s,32)} ${y}Q${X(s,58)} ${f1(y+h*1.15+(cl>.9?5:0))} ${X(s,86)} ${y}" stroke="#7d4c34" stroke-width="1.8" fill="none"/>`);
  if(cl>.6)for(const q of[-6,2,10])o.push(`<path d="M${X(s,91)} ${y+q*.7}L${X(s,104)} ${y+q*1.6}" stroke="#8a563b" stroke-width="2" opacity="${f1((cl-.6)*2)}"/>`);
  /* fold beside the nose */
  const fold=(w.low<.5?.1:.55)+sm*.4;o.push(`<path d="M${X(s,27)} 283Q${X(s,52+sm*8)} ${f1(296-sm*4)} ${X(s,58+sm*9)} ${f1(328-sm*8)}" stroke="#8a563b" stroke-width="2.6" fill="none" opacity="${f1(fold)}"/>`);
  const pf=do_('puff')*(L.n==='VII'?(w.low<.5?.25:.75):1);if(pf)o.push(`<ellipse cx="${X(s,84+pf*8)}" cy="308" rx="${f1(38+pf*8)}" ry="${f1(36+pf*6)}" fill="url(#ck)" opacity="${f1(pf)}"/>`)}
 o.push(`<path d="M196 214Q190 256 182 274Q188 290 210 290T238 274Q230 256 224 214" fill="none" stroke="#a86f50" stroke-width="2.6"/><ellipse cx="197" cy="281" rx="6" ry="3.6" fill="#6f3f2a"/><ellipse cx="223" cy="281" rx="6" ry="3.6" fill="#6f3f2a"/>`);
 /* mouth */
 const cor=s=>{const w=W[s],sm=do_('teeth')*w.low,pull=L.n==='VII'?do_('teeth')*(w.low<.5?-7:3):0,b=do_('brow')*0;return[X(s,43+sm*17+pull)+(jd*.5),328+(w.low<.5?11:0)-sm*13+jo*.3+b]},R=cor('R'),Q=cor('L'),mx=(R[0]+Q[0])/2,op=do_('teeth')*9,ps=do_('puff')*5;
 if(cmd==='jaw'&&k>.05){const ox=210+jd*.7;o.push(`<path d="M${f1(R[0]+8)} ${f1(R[1])}Q${f1(ox)} ${f1(310)} ${f1(Q[0]-8)} ${f1(Q[1])}Q${f1(ox+jd*.5)} ${f1(338+jo*1.7)} ${f1(R[0]+8)} ${f1(R[1])}Z" fill="#4a1414" stroke="#b05a50" stroke-width="9" stroke-linejoin="round"/><path d="M180 326Q210 318 240 326L238 335Q210 328 182 335Z" fill="#fbf8f0" opacity="${f1(k)}"/><path d="M${f1(184+jd)} ${f1(326+jo*1.05)}Q${f1(210+jd)} ${f1(336+jo*1.15)} ${f1(236+jd)} ${f1(326+jo*1.05)}L${f1(233+jd)} ${f1(319+jo)}Q${f1(210+jd)} ${f1(326+jo*1.05)} ${f1(187+jd)} ${f1(319+jo)}Z" fill="#fbf8f0" opacity="${f1(k)}"/><path d="M210 312V322M${f1(210+jd)} ${f1(334+jo*1.1)}V${f1(346+jo*1.1)}" stroke="#0b3a75" stroke-width="3" opacity="${f1(k)}"/>`)}
 else{const up=y=>`M${f1(R[0])} ${f1(R[1])}Q${f1(mx-24)} ${f1(y)} ${f1(mx)} ${f1(y+4)}T${f1(Q[0])} ${f1(Q[1])}`;const lowL=op*(W.R.low),lowR=op*(W.L.low);
  o.push(`<path d="M${f1(R[0])} ${f1(R[1])}Q${f1(mx-20)} ${f1(316-op*.4)} ${f1(mx-6)} ${f1(319-op*.4)}Q${f1(mx)} ${f1(322-op*.4)} ${f1(mx+6)} ${f1(319-op*.4)}Q${f1(mx+20)} ${f1(316-op*.4)} ${f1(Q[0])} ${f1(Q[1])}Q${f1(mx+22)} ${f1(352+lowR*1.4)} ${f1(mx)} ${f1(353+(lowL+lowR)*.6)}Q${f1(mx-22)} ${f1(352+lowL*1.4)} ${f1(R[0])} ${f1(R[1])}Z" fill="#b8655a"/>`);
  if(op>1)o.push(`<path d="M${f1(R[0]+7)} ${f1(R[1]+1)}Q${f1(mx)} ${f1(326-op*.5)} ${f1(Q[0]-7)} ${f1(Q[1]+1)}Q${f1(mx+18)} ${f1(334+lowR*1.7)} ${f1(mx)} ${f1(334+(lowL+lowR)*.8)}Q${f1(mx-18)} ${f1(334+lowL*1.7)} ${f1(R[0]+7)} ${f1(R[1]+1)}Z" fill="#fbf8f0" stroke="#5a201c" stroke-width="1.6"/>`+[-24,-12,0,12,24].map(d=>`<path d="M${mx+d} ${f1(327)}v${f1(op*1.1*(d<0?W.R.low:W.L.low)+2)}" stroke="#cfc6b8" stroke-width="1.2"/>`).join(''));
  else o.push(`<path d="M${f1(R[0])} ${f1(R[1])}Q${f1(mx)} ${f1(333+ps*.4)} ${f1(Q[0])} ${f1(Q[1])}" stroke="#6b2a24" stroke-width="2.6" fill="none"/>`);
  if(cmd==='puff'&&L.n==='VII'&&k>.6){const g=sgn[L.side],c=L.side==='R'?R:Q;for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;o.push(`<path d="M${f1(c[0]+g*(10+u*46))} ${f1(c[1]+4+u*8)}q${g*7} -6 ${g*14} 0" stroke="#2f7fc0" stroke-width="3.4" fill="none" opacity="${f1(1-u)}"/>`)}}}
 return o.join('')}
function mouth(L,cmd,k,t){
 const o=[],ah=cmd==='ah'?k:0,to=cmd==='tongue'?k:0,wk=s=>L.n==='X'&&L.side===s,lift=s=>ah*(wk(s)?3:30),dir=L.side==='R'?-1:1,ux=210-(L.n==='X'?dir*ah*26:0);
 o.push(`<rect x="-500" width="1420" height="540" fill="url(#sk)"/><path d="M210 78C300 78 366 150 366 268S300 470 210 470S54 386 54 268S120 78 210 78Z" fill="#b8655a"/><path d="M210 106C284 106 338 168 338 268S284 440 210 440S82 368 82 268S136 106 210 106Z" fill="#6d2222"/><path d="M116 176Q210 86 304 176L298 288Q210 330 122 288Z" fill="#c9736b"/>`);
 /* back wall, arches, uvula */
 const a=s=>232-lift(s)-(wk(s)?-8:0),R=a('R'),Q=a('L');
 o.push(`<path d="M138 372V${f1(R+34)}Q${f1(146)} ${f1(R)} ${f1(ux-14)} ${f1((R+Q)/2-2)}L${f1(ux+14)} ${f1((R+Q)/2-2)}Q274 ${f1(Q)} 282 ${f1(Q+34)}V372Z" fill="#8f3a36"/><path d="M160 372V${f1(R+48)}Q170 ${f1(R+20)} ${f1(ux-12)} ${f1((R+Q)/2+12)}H${f1(ux+12)}Q250 ${f1(Q+20)} 260 ${f1(Q+48)}V372Z" fill="#b25650"/>`);
 o.push(`<path d="M138 378V${f1(R+34)}Q146 ${f1(R)} ${f1(ux-14)} ${f1((R+Q)/2-2)}M${f1(ux+14)} ${f1((R+Q)/2-2)}Q274 ${f1(Q)} 282 ${f1(Q+34)}V378" fill="none" stroke="#e59d95" stroke-width="11" stroke-linecap="round"/><path d="M${f1(ux-15)} ${f1((R+Q)/2-6)}Q${f1(ux-11)} ${f1((R+Q)/2+26)} ${f1(ux-7-(ux-210)*-.1)} ${f1((R+Q)/2+36)}Q${f1(ux)} ${f1((R+Q)/2+46)} ${f1(ux+8)} ${f1((R+Q)/2+36)}Q${f1(ux+11)} ${f1((R+Q)/2+26)} ${f1(ux+15)} ${f1((R+Q)/2-6)}Z" fill="#e08a82" stroke="#a8544d" stroke-width="2"/>`);
 o.push('<path d="M118 150Q210 74 302 150L292 186Q210 116 128 186Z" fill="#fbf8f0" stroke="#cfc6b8" stroke-width="1.5"/>'+[-2,-1,0,1,2].map(i=>`<path d="M${210+i*30} ${102+i*i*6}L${210+i*28} ${142+i*i*5}" stroke="#cfc6b8" stroke-width="2"/>`).join(''));
 /* tongue */
 const x2=L.n==='XII',at=x2&&L.type==='LMN',d=x2?dir*to*62:0,ty=lerp(392,512,to),tw=lerp(92,64,to),wr=at&&L.side==='R'?.72:1,wl=at&&L.side==='L'?.72:1,top=lerp(330,300,to)+ah*22;
 if(!to)o.push('<path d="M124 400Q210 452 296 400L288 372Q210 418 132 372Z" fill="#fbf8f0" stroke="#cfc6b8" stroke-width="1.5"/>');
 o.push(`<path d="M${f1(210-94*wr)} ${f1(top+70)}Q${f1(210-90*wr)} ${f1(top)} 210 ${f1(top-6)}Q${f1(210+90*wl)} ${f1(top)} ${f1(210+94*wl)} ${f1(top+70)}Q${f1(210+tw*wl+d*.75)} ${f1(ty-14)} ${f1(210+d*1.15)} ${f1(ty+10)}Q${f1(210-tw*wr+d*.75)} ${f1(ty-14)} ${f1(210-94*wr)} ${f1(top+70)}Z" fill="url(#tg)" stroke="#9c4640" stroke-width="2.5"/><path d="M210 ${f1(top+8)}Q${f1(210+d*.2)} ${f1((top+ty)/2)} ${f1(210+d*.95)} ${f1(ty-18)}" stroke="#a84e47" stroke-width="3" fill="none" opacity=".75"/>`);
 if(at)for(let i=0;i<4;i++){const y=top+38+i*20*(1+to*.6),j=Math.sin(t*(9+i*2.3)+i*4)*1.8,cx=210+dir*(38-i*2)+d*(i/5);o.push(`<path d="M${f1(cx-14)} ${f1(y+j)}q14 -7 28 ${f1(j)}" stroke="#8f3d38" stroke-width="3" fill="none" opacity=".8"/>`)}
 if(to>.5)o.push(`<path d="M210 88V156" stroke="#0b3a75" stroke-width="3" stroke-dasharray="6 5"/><path d="M210 470V530" stroke="#0b3a75" stroke-width="3" stroke-dasharray="6 5"/>`);
 if(ah>.5)o.push('<path d="M210 156V200" stroke="#0b3a75" stroke-width="3" stroke-dasharray="6 5"/>');
 return o.join('')}
const DEF='<defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc2a1"/><stop offset=".6" stop-color="#dca985"/><stop offset="1" stop-color="#c48e6d"/></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6d95"/><stop offset="1" stop-color="#274a6b"/></linearGradient><radialGradient id="ck"><stop offset="0" stop-color="#f6cfae"/><stop offset=".7" stop-color="#e6b691"/><stop offset="1" stop-color="#e6b691" stop-opacity="0"/></radialGradient><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9665f"/><stop offset="1" stop-color="#e8928a"/></linearGradient></defs>';
let live=[];
function patient(box,cmds,L){
 const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),g=document.createElementNS(NS,'g');s.setAttribute('viewBox','0 0 420 540');s.setAttribute('role','img');s.setAttribute('class','pt');s.innerHTML=DEF;s.append(g);
 const w=el('div','ptbox');w.append(s,el('span','ptl','Patient’s right'),el('span','ptr','Patient’s left'));const row=el('div','ctl cmds');box.append(w,row);
 let les=L,cmd='rest',k=0,t=0,raf=0,last=0,dead=false,tgt=0;const moving=()=>k!==tgt||(cmd!=='rest'&&(les.n==='XII'||les.n==='VII'&&cmd==='puff'));
 const paint=()=>{g.innerHTML=draw(les,cmd,ease(k),t);s.setAttribute('aria-label','Drawing of a patient. '+CMD[cmd])};
 const step=n=>{raf=0;if(dead||!s.isConnected)return;const d=Math.min(.1,(n-last)/1000);last=n;t+=d;k=tgt>k?Math.min(tgt,k+d*2.2):Math.max(tgt,k-d*3);paint();if(moving())raf=requestAnimationFrame(step)},go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
 const run=c=>{cmd=c;k=0;tgt=c==='rest'?0:1;[...row.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));paint();go()};
 for(const c of['rest',...cmds]){const b=el('button','btn2',CMD[c]);b.dataset.c=c;b.onclick=()=>run(c);row.append(b)}run('rest');
 const o={run,set(x){les=x;run(cmd)},stop(){dead=true;cancelAnimationFrame(raf)}};live.push(o);return o}
/* ---------------- find the nerve ---------------- */
const CASES=[{n:'VII',side:'R',type:'LMN'},{n:'VII',side:'L',type:'UMN'},{n:'XII',side:'L',type:'LMN'},{n:'XII',side:'R',type:'UMN'},{n:'X',side:'L',type:'LMN'},{n:'X',side:'R',type:'LMN'},{n:'V',side:'R',type:'LMN'},{n:'XI',side:'L',type:'LMN'},{n:'0'},{n:'VII',side:'L',type:'LMN'},{n:'XII',side:'R',type:'LMN'},{n:'VII',side:'R',type:'UMN'}];
const S={R:'right',L:'left'},O={R:'left',L:'right'};
const WHY={V:c=>`The jaw moves to the ${S[c.side]} when it opens. The strong ${O[c.side]} side pushes it to the weak side.`,
 VII:c=>c.type==='LMN'?`The whole ${S[c.side]} half of the face is weak. The forehead and the eye are weak too, so this is a lower motor neuron lesion on the ${S[c.side]}.`:`Only the lower ${S[c.side]} face is weak. The forehead and the eyes work, so this is an upper motor neuron lesion. It is on the ${O[c.side]} side of the brain.`,
 X:c=>`The ${S[c.side]} palate stays low during “ah”. The uvula moves to the strong ${O[c.side]} side.`,
 XII:c=>c.type==='LMN'?`The tongue moves to the ${S[c.side]}. That side is thin and twitches, so this is a lower motor neuron lesion on the ${S[c.side]}.`:`The tongue moves to the ${S[c.side]} and is not wasted. This fits an upper motor neuron lesion on the ${O[c.side]} side of the brain.`,
 XI:c=>`The ${S[c.side]} shoulder is low at rest and does not lift well.`,'0':()=>'Every movement is the same on both sides. This patient has a normal examination.'};
const HIT={V:'Watch chewing and food left in the mouth. Start with softer food if chewing is slow.',VII:'Watch for food in the weak cheek and leaks from the lips. Food can go on the strong side.',X:'Check the voice, the cough and signs of silent aspiration. Ask for FEES or videofluoroscopy. Head rotation to the weak side may help.',XII:'Watch bolus control and residue in the mouth. Measure tongue pressure.',XI:'Check neck movement before you teach head rotation or the head lift exercise.','0':'Look for another cause of the complaint.'};
let deck=[];
function practice(v){
 if(!deck.length)deck=CASES.map(c=>[Math.random(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const c=deck.shift(),wrap=el('div','tgrid'),a=el('div'),b=el('div');wrap.append(a,b);v.replaceChildren(el('h3','dt','Find the nerve'),el('p','one','Examine this patient. Try every instruction, then answer.'),wrap);
 patient(a,['brow','eyes','teeth','puff','jaw','ah','tongue','shrug'],c);a.append(el('p','meta','This patient is a drawing. The signs are simulated and clearer than in many real patients.'));
 const ask=(q,opts,right,then)=>{const d=el('div','quiz');d.append(el('h4','',q));const fb=el('p','whyp');fb.setAttribute('aria-live','polite');opts.forEach(([val,txt])=>{const o=el('button','ans',txt);o.onclick=()=>{d.querySelectorAll('button').forEach(z=>{z.disabled=true;if(z._v===right)z.classList.add('right')});if(val!==right)o.classList.add('wrong');fb.textContent=val===right?'Correct.':'Not this one. Look at the marked answer.';then()};o._v=val;d.append(o)});d.append(fb);b.append(d)};
 const end=()=>{const n=el('div','note');n.append(el('h3','','What this examination shows'),el('p','',WHY[c.n](c)),el('p','','For swallowing: '+HIT[c.n]));const x=el('button','btn1','Next patient');x.onclick=()=>{halt();practice(v);v.scrollIntoView({block:'start'})};n.append(x);b.append(n)};
 ask('Which nerve is affected?',[['V','V, trigeminal'],['VII','VII, facial'],['X','IX and X, glossopharyngeal and vagus'],['XI','XI, accessory'],['XII','XII, hypoglossal'],['0','None. The examination is normal']],c.n,()=>{if(c.n==='0')return end();ask('Which side of the patient is weak?',[['R','The patient’s right'],['L','The patient’s left']],c.side,()=>{if(c.n!=='VII'&&c.n!=='XII')return end();ask('Which type of lesion fits?',[['LMN','Lower motor neuron'],['UMN','Upper motor neuron']],c.type,end)})});
 return c}
const halt=()=>{live.forEach(x=>x.stop());live=[]};
const LES={V:[['V','LMN','weak']],VII:[['VII','LMN','lower motor neuron'],['VII','UMN','upper motor neuron']],X:[['X','LMN','weak']],XII:[['XII','LMN','lower motor neuron'],['XII','UMN','upper motor neuron']],XI:[['XI','LMN','weak']]};
function nerve(v,x){
 const h=el('h3','dt',x.n+'. '+x.name),g=el('div','tgrid'),a=el('div'),i=el('div','info');g.append(a,i);v.replaceChildren(h,el('p','one',x.job),g);
 const ls=[['0','','Normal']];for(const[n,ty,tx]of LES[x.sim.les])for(const s of['R','L'])ls.push([n,s+ty,(s==='R'?'Right side weak':'Left side weak')+(LES[x.sim.les].length>1?', '+tx:'')]);
 const l=el('label','fld','Show '),q=el('select','q');ls.forEach(([n,k,t],j)=>{const o=el('option','',t);o.value=j;q.append(o)});l.append(q);a.append(l);
 const p=patient(a,x.sim.cmds,{n:'0'});q.onchange=()=>{const[n,k]=ls[q.value];p.set(n==='0'?{n}:{n,side:k[0],type:k.slice(1)});p.run(x.sim.cmds[0])};q.value=1;q.onchange();
 a.append(el('p','meta','This patient is a drawing. The movement is simulated.'));
 if(x.pics.length){const w=el('div','pics');a.append(el('h4','ph4','Real patients'));for(const[src,alt,cap,cr,u]of x.pics){const f=el('figure','pic'),m=src.endsWith('mp4')?el('video'):el('img');m.src=src;if(m.tagName==='VIDEO'){m.controls=m.muted=m.playsInline=m.loop=true;m.preload='metadata';m.poster=src.replace('mp4','jpg');m.setAttribute('aria-label',alt)}else{m.alt=alt;m.loading='lazy'}const c=el('figcaption','',cap+' '),A=el('a','credit',cr);A.href=u;A.target='_blank';A.rel='noopener';c.append(A);f.append(m,c);w.append(f)}a.append(w)}
 const ol=el('ol','steps');for(const[t,d]of x.steps){const li=el('li');li.append(el('b','',t+'. '),d);ol.append(li)}const s=el('div','say');s.append(el('h4','','What the examiner does'),ol);i.append(s);
 for(const[n,t,c]of[['Normal',x.normal],['Abnormal',x.abn],['Upper or lower motor neuron',x.umn],['What it means for swallowing',x.sw],['Be careful',x.note,1]])if(t){const d=el('div','inf'+(c?' warn':''));d.append(el('h4','',n),el('p','',t));i.append(d)}
 const vd=el('div','inf');vd.append(el('h4','','Watch a real examination'));const r=el('div','ctl');for(const[t,k]of x.vid){const A=el('a','btn2',t);A.href=K+k;A.target='_blank';A.rel='noopener';r.append(A)}vd.append(r);const pp=el('p','srcp','Videos: NeuroLogic Exam, University of Utah, CC BY-NC-SA. ');const pa=el('a','','All cranial nerve videos');pa.href=UT+'cranialnerve_abnormal.html';pa.target='_blank';pa.rel='noopener';pp.append(pa);vd.append(pp);i.append(vd);
 const so=el('div','inf');so.append(el('h4','','Sources'));for(const[t,u]of[['NeuroLogic Exam, cranial nerves, University of Utah',UT+'cranialnerve_normal.html'],['OpenStax, Anatomy and Physiology 2e, The cranial nerve exam','https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam'],...(x.more?[x.more]:[])]){const p=el('p','srcp'),A=el('a','',t);A.href=u;A.target='_blank';A.rel='noopener';p.append(A);so.append(p)}i.append(so)}
let cur='v';
return{N,CASES,draw,_deck:c=>{deck=c.slice()},
 mount(r){r.replaceChildren(el('h2','','Cranial nerve examination'),el('p','lead2','Examine the nerves that control swallowing. For each nerve: what you do, what you see, and what it means for swallowing.'));
  const o=el('p','meta','Other assessment practice: ');[['#pas','Penetration-Aspiration Scale'],['../iddsi/','IDDSI testing simulator'],['#cases','Practice cases']].forEach(([h,t],i)=>{const a=el('a','',t);a.href=h;o.append(i?' · ':'',a)});r.append(o);
  const lay=el('div','lay'),nav=el('div','doors'),v=el('div','tech');lay.append(nav,v);r.append(lay);nav.append(el('p','dg','Nerves'));const bs=[];
  const open=(id,go)=>{halt();cur=id;for(const[k,b]of bs)k===id?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');id==='practice'?practice(v):nerve(v,N.find(x=>x.id===id));if(go)v.scrollIntoView({block:'start'})};
  const add=(id,t)=>{const b=el('button','',t);b.onclick=()=>open(id,true);nav.append(b);bs.push([id,b])};for(const x of N)add(x.id,x.n+'. '+x.name);nav.append(el('p','dg','Practice'));add('practice','Find the nerve');open(cur)},
 leave:halt,_open(id,r){cur=id;halt();this.mount(r||document.getElementById('view'))}}})();
