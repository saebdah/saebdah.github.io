/* Penetration-Aspiration Scale practice.
   A real larynx photograph with SIMULATED material drawn on it. */
window.SwPAS=(()=>{
const el=SwUI.el,W=594,H=441,T=8;
const SCALE=[null,
 'Material does not enter the airway',
 'Enters the airway, stays above the vocal folds, and is ejected',
 'Enters the airway, stays above the vocal folds, and is not ejected',
 'Contacts the vocal folds, and is ejected',
 'Contacts the vocal folds, and is not ejected',
 'Passes below the vocal folds, and is ejected into the larynx or out of the airway',
 'Passes below the vocal folds, and is not ejected despite effort',
 'Passes below the vocal folds, and no effort is made to eject it'];
const DEPTH=[0,0,1,1,2,2,3,3,3],OUT=[0,0,1,0,1,0,1,0,0];
/* where material can lie on this photograph: x, y, half-length, half-width, angle */
const SPOT={
 out:[[52,92,30,17,-.7],[430,62,34,13,.35],[190,60,32,12,-.2],[538,170,20,15,1.1]],
 above:[[143,262,23,12,1.0],[160,312,25,11,.85],[462,268,22,12,-1.0],[440,318,25,11,-.8]],
 fold:[[226,264,20,8,1.2],[249,312,21,8,1.05],[381,266,20,8,-1.25],[352,320,20,8,-1.05]],
 below:[[292,222,25,14,.1],[306,262,22,15,-.3],[280,280,18,14,.5]]};
const GLOTTIS=[[232,163],[352,163],[368,196],[368,240],[352,284],[326,336],[300,346],[284,338],[256,292],[234,246],[226,200]];
const pick=a=>a[Math.floor(Math.random()*a.length)],lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
let deck=[],c=null,t=0,playing=false,last=0,raf=0,cv,g,img,ui={},done=0,exact=0,labels=false,alive=false;
function next(){
 if(!deck.length){deck=[1,2,3,4,5,6,7,8].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);if(c&&deck[0]===c.pas)deck.push(deck.shift())}
 const pas=deck.shift(),i=Math.floor(Math.random()*4),d=DEPTH[pas];
 /* cough is scored only below the folds, so elsewhere it is present or absent at random */
 const cough=pas===8?false:pas===7||pas===6?true:Math.random()<(OUT[pas]?.75:.4);
 c={pas,cough,size:.8+Math.random()*.45,seed:Math.random()*99,rim:pick(SPOT.out),above:SPOT.above[i],fold:SPOT.fold[i],below:pick(SPOT.below),d};
 t=0;ui.fb.replaceChildren();ui.opts.querySelectorAll('button').forEach(b=>{b.disabled=false;b.className='pasopt'});ui.next.hidden=true;play()}
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
function place(){
 /* returns [spot, isBelow, alpha] for the moment t */
 if(t<2.3)return null;
 if(c.d===0)return[c.rim,false,1];
 const k=(t-2.3)/1.9,path=[c.above,c.fold,c.below].slice(0,c.d);
 let p,b=false;
 if(path.length===1)p=mix([...c.above.slice(0,1),c.above[1]-26,...c.above.slice(2)],c.above,ease(k));
 else{const s=Math.min(.9999,ease(k))*(path.length-1),n=Math.floor(s);p=mix(path[n],path[n+1],s-n);b=c.d===3&&s>1.45}
 if(OUT[c.pas]&&t>5.4){const q=(t-5.4)/.5;if(q<.5)return[p,b,1-q*2];return[c.rim,false,Math.min(1,(q-.5)*2)]}
 if(c.cough&&t>4.9)p=[p[0]+3,p[1]-4,...p.slice(2)];
 return[p,b,1]}
function blob(p,below,al){
 const[x,y,a,b,r]=p,z=c.size;g.save();g.globalAlpha=al;
 if(below){g.beginPath();GLOTTIS.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.clip()}
 g.translate(x,y);g.rotate(r);
 const path=k=>{g.beginPath();for(let i=0;i<=40;i++){const w=i/40*Math.PI*2,n=1+.13*Math.sin(w*3+c.seed)+.08*Math.sin(w*5+c.seed*2.3)+.05*Math.sin(w*8+c.seed*.7);const X=Math.cos(w)*a*z*n*k,Y=Math.sin(w)*b*z*n*k;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath()};
 g.translate(1.5,3);path(1.06);g.fillStyle='rgba(20,10,5,.35)';g.fill();g.translate(-1.5,-3);
 const f=g.createRadialGradient(-a*.25,-b*.3,1,0,0,a*1.25*z);
 if(below){f.addColorStop(0,'rgba(74,130,66,.95)');f.addColorStop(1,'rgba(26,62,30,.9)')}else{f.addColorStop(0,'rgba(134,196,98,.95)');f.addColorStop(.6,'rgba(74,148,66,.93)');f.addColorStop(1,'rgba(40,98,46,.88)')}
 path(1);g.fillStyle=f;g.fill();
 g.fillStyle=below?'rgba(220,240,210,.35)':'rgba(255,255,255,.75)';
 for(const[u,v,s]of[[-.38,-.36,2.6],[-.12,-.46,1.6],[.36,-.2,1.9]]){g.beginPath();g.ellipse(u*a*z,v*b*z,s*1.5,s*.8,.2,0,7);g.fill()}
 g.restore()}
function draw(){
 const k=cv.width/W;g.setTransform(k,0,0,k,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();
 const cough=c.cough&&t>4.7&&t<5.7,s=1.012+.01*Math.sin(t*1.7);
 let dx=0,dy=0;if(cough){const q=Math.sin((t-4.7)*Math.PI)*7;dx=Math.sin(t*47)*q;dy=Math.cos(t*39)*q}
 g.translate(W/2+dx,H/2+dy);g.scale(s+(cough?.02:0),s+(cough?.02:0));g.translate(-W/2,-H/2);
 if(img.complete&&img.naturalWidth)g.drawImage(img,0,0,W,H);
 const p=place();if(p)blob(...p);
 if(labels)marks();g.restore();
 const w=t>1.3&&t<2.5?Math.sin((t-1.3)/1.2*Math.PI):0;
 if(w>0){g.fillStyle='rgba(255,226,214,'+Math.min(1,w*1.6)+')';g.fillRect(0,0,W,H)}
 ui.range.value=t;ui.phase.textContent=t<1.3?'Before the swallow':t<2.5?'Swallow: white-out, nothing can be seen':t<4.7?'After the swallow':t<5.9?(c.cough?'Response: the patient coughs':'Response: no cough and no throat clear'):'End: '+(c.cough?'after the cough':'no response was seen')}
function marks(){
 g.lineWidth=2;g.strokeStyle='#fff';g.setLineDash([6,4]);g.beginPath();GLOTTIS.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke();g.setLineDash([]);
 g.font='600 15px Inter,system-ui,sans-serif';g.textAlign='center';
 for(const[s,x,y,X,Y]of[['Below the folds',298,198],['Vocal fold',160,205,216,232],['Vocal fold',446,205,384,240],['Vestibule (above the folds)',150,362,158,318],['Outside the airway',300,48]]){
  if(X){g.beginPath();g.moveTo(x,y+(Y>y?5:-14));g.lineTo(X,Y);g.stroke()}
  const w=g.measureText(s).width;g.fillStyle='rgba(8,20,40,.82)';g.fillRect(x-w/2-6,y-15,w+12,21);g.fillStyle='#fff';g.fillText(s,x,y)}}
function loop(n){if(!alive)return;if(playing){t=Math.min(T,t+(n-last)/1000);if(t>=T){playing=false;ui.play.textContent='Play again'}}last=n;draw();raf=playing?requestAnimationFrame(loop):0}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function play(){if(t>=T)t=0;playing=true;ui.play.textContent='Pause';kick()}
function answer(v,b){
 ui.opts.querySelectorAll('button').forEach((x,i)=>{x.disabled=true;if(i+1===c.pas)x.classList.add('right')});if(v!==c.pas)b.classList.add('wrong');
 done++;if(v===c.pas)exact++;ui.score.textContent=exact+' of '+done+' scored exactly';
 const d=['It stayed outside the airway.','It entered the vestibule and stayed above the vocal folds.','It reached the vocal folds and did not pass below them.','It passed below the vocal folds.'][c.d];
 const e=c.d===0?'Nothing entered the airway, so there is nothing to eject. The score is 1.':OUT[c.pas]?'Yes. At the end it lies outside the airway.':'No. At the end it is still there.';
 const r=c.d===3?(c.pas===8?'No effort was seen. This is silent aspiration.':c.pas===7?'Yes, the patient coughed, but the material stayed below the folds.':'Yes, and the cough cleared it.'):'Not part of the score at this depth.'+(c.d?(c.cough?' The patient coughed, but only the final position counts.':' There was no cough, but only the final position counts. Still, write it in your report.'):'');
 const dl=el('dl','why');[['How deep did it go?',d],['Was it ejected?',e],['Was there an effort?',r]].forEach(([a,b])=>dl.append(el('dt','',a),el('dd','',b)));
 ui.fb.replaceChildren(el('h3','',v===c.pas?'Correct: '+c.pas:'The score is '+c.pas+', you chose '+v),dl);ui.next.hidden=false;ui.next.focus({preventScroll:true})}
function mount(root){
 alive=true;root.replaceChildren();
 root.append(el('h2','','Penetration-Aspiration Scale practice'),el('p','lead2','You are watching FEES. The patient swallows a green-dyed liquid. Find the deepest point it reached, see whether it was ejected, then give the score.'));
 const grid=el('div','pas'),L=el('div'),R=el('div');cv=el('canvas');cv.width=W*2;cv.height=H*2;cv.setAttribute('role','img');cv.setAttribute('aria-label','Endoscopic view of a larynx with simulated green material');g=cv.getContext('2d');
 img=new Image;img.onload=()=>kick();img.src='larynx.jpg';
 ui.phase=el('p','phase');ui.phase.setAttribute('aria-live','polite');ui.play=el('button','btn2','Pause');ui.play.onclick=()=>{if(playing){playing=false;ui.play.textContent='Play'}else play()};
 ui.range=el('input');Object.assign(ui.range,{type:'range',min:0,max:T,step:.02,value:0});ui.range.setAttribute('aria-label','Position in the clip');ui.range.oninput=()=>{t=+ui.range.value;playing=false;ui.play.textContent='Play';kick()};
 const lb=el('button','btn2','Show landmarks');lb.setAttribute('aria-pressed','false');lb.onclick=()=>{labels=!labels;lb.setAttribute('aria-pressed',labels);lb.textContent=labels?'Hide landmarks':'Show landmarks';kick()};
 const ctl=el('div','ctl');ctl.append(ui.play,ui.range,lb);
 const cr=el('p','credit','Real larynx photograph with SIMULATED material and movement. Photo: melvil, ');const a=el('a','','Wikimedia Commons');a.href='https://commons.wikimedia.org/wiki/File:Vocal_folds-201611.jpg';a.target='_blank';a.rel='noopener';cr.append(a,', CC BY-SA 4.0, turned 180 degrees. The front of the larynx is at the bottom.');
 L.append(cv,ui.phase,ctl,cr);
 ui.opts=el('div','opts');for(let i=1;i<9;i++){const b=el('button','pasopt');b.append(el('b','',i),el('span','',SCALE[i]));b.onclick=()=>answer(i,b);ui.opts.append(b)}
 ui.score=el('p','meta','No clips scored yet');ui.fb=el('div','fb');ui.fb.setAttribute('aria-live','polite');ui.next=el('button','btn1','Next clip');ui.next.onclick=next;
 R.append(el('h3','','What is the score?'),ui.opts,ui.fb,ui.next,ui.score);grid.append(L,R);root.append(grid);
 const n=el('div','note');n.append(el('p','','What the examiner does: keeps the scope above the larynx, gives a measured bolus, and watches before and after the white-out. What the examiner sees: where the material lies and whether it moves. What the examiner assesses: depth, ejection, and the patient’s response.'),
  el('p','','The numbers rank events. They are not measurements, so an 8 is not twice as bad as a 4. The score says nothing about how much was aspirated. It was developed for videofluoroscopy and is also used with FEES.'));
 const s=el('p','meta','Scale: Rosenbek et al., 1996. Wording shortened from the table in ');const sa=el('a','','Steele and Grace-Martin, 2017');sa.href='https://pmc.ncbi.nlm.nih.gov/articles/PMC5608795';sa.target='_blank';sa.rel='noopener';s.append(sa,'.');n.append(s);root.append(n);
 done=exact=0;deck=[];c=null;next()}
return{mount,leave(){alive=false;playing=false;cancelAnimationFrame(raf);raf=0},_test:{set(p,x){deck=[p];next();playing=false;t=x;draw()}}}
})();
