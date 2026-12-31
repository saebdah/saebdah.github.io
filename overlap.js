/* The side view where voice and swallowing overlap. Used by the home page and Swallowing.
   Put <div class="fig" data-fig></div> in the page. Outlines traced from Patrick J. Lynch,
   Head_lateral_mouth_anatomy.jpg, Wikimedia Commons, CC BY 2.5; folds, epiglottis and soft palate added. */
(()=>{
const box=document.querySelector('[data-fig]');if(!box)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S={x:530,y:640,r:500},V={x:800,y:1130,r:400};
const L=(d,w=7,x='')=>`<path pathLength="1" d="${d}" stroke-width="${w}" ${x}/>`,F='fill="#fff" fill-opacity=".3"';
const FLOW='M812 1500C788 1390 762 1260 757 1150C752 1060 800 1010 812 900C822 780 800 660 735 580C680 522 560 520 470 526C380 530 300 570 245 640L70 652';
const BOL='M205 640C300 585 380 528 480 520C600 512 730 530 790 640C825 720 838 850 846 960C856 1050 885 1130 905 1240L955 1500';
box.innerHTML=`<svg viewBox="0 130 1210 1400" role="img" aria-label="Side view of the head and neck. The blue circle marks swallowing, the coral circle marks voice, and they overlap at the throat and larynx.">
<defs><clipPath id="fS"><circle/></clipPath><clipPath id="fU"><circle/><circle/></clipPath><clipPath id="fL" clip-path="url(#fS)"><circle/></clipPath>
<g id="fA" fill="none" stroke-linecap="round" stroke-linejoin="round">
${L('M207 92C212 150 186 184 160 218C138 250 122 274 108 294C84 326 56 348 44 386C38 412 50 434 96 460C126 476 158 482 164 502C172 530 150 556 154 596C156 622 172 634 236 633',9)}
${L('M236 642C190 634 152 640 150 672C150 700 184 706 182 742C178 790 160 830 174 880C190 930 262 958 370 963C440 964 500 944 526 962C552 988 545 1050 562 1100C584 1160 604 1220 604 1290L598 1476',9)}
${L('M306 496C390 464 520 458 650 468L650 512C560 510 480 508 430 515C384 522 350 546 326 570C304 556 290 516 306 496Z',6,F)}
${L('M112 458C100 380 180 270 262 204C330 160 460 150 560 172C630 190 650 260 676 304C720 338 790 344 834 392C876 440 886 480 884 560C878 700 874 830 886 960C898 1070 928 1170 950 1270L990 1476',7)}
${L('M300 616C312 578 390 552 500 550C610 548 676 580 704 650C730 712 762 760 752 812C744 850 716 872 722 908C680 934 640 922 610 905C520 872 430 860 352 852C362 800 398 772 396 748C374 700 300 670 300 616Z',7,F)}
${L('M318 484C304 540 280 610 256 638C244 610 254 552 288 492Z',5,F)}${L('M276 642C304 690 322 730 318 778C296 768 282 716 276 642Z',5,F)}
${L('M272 776C258 830 276 884 316 902C350 890 364 850 344 790C334 762 290 748 272 776Z',6,F)}
<g data-velum>${L('M650 468C724 474 784 530 790 604C790 634 764 638 754 612C738 562 706 520 650 512',6,F)}</g>
<g data-lar>
${L('M604 926C626 912 652 924 650 950C648 980 616 1000 596 984C584 968 588 940 604 926Z',6,F)}
<g data-epi>${L('M704 1040C708 990 734 930 776 892C790 900 786 930 768 962C750 994 738 1020 728 1046',7,F)}</g>
${L('M640 1010C664 1050 668 1130 690 1196',7)}${L('M704 1040C696 1070 694 1092 694 1112C722 1104 748 1108 762 1116',7)}
${L('M826 1052C814 1078 818 1098 816 1112C800 1106 790 1110 780 1116M826 1052C852 1082 878 1140 898 1230L934 1476',7)}
${L('M694 1136C730 1134 776 1134 818 1136',12,'data-vf')}
${L('M694 1136C690 1170 712 1196 730 1260L776 1476M818 1136C814 1180 832 1230 844 1300L872 1476',7)}
</g></g>
<g id="fB" fill="none" stroke-linecap="round"><path d="${FLOW}" data-flow stroke-width="15" stroke-dasharray="0 44" opacity="0"/></g></defs>
<circle data-s fill="var(--swallow)"/><circle data-v fill="var(--voice)"/><g clip-path="url(#fS)"><circle data-v fill="var(--lens)"/></g>
<use href="#fA" stroke="var(--ink)"/><g clip-path="url(#fU)"><use href="#fA" stroke="#0b2a55"/><use href="#fB" stroke="#fff"/></g>
<g clip-path="url(#fL)"><use href="#fA" stroke="var(--onlens)"/><use href="#fB" stroke="var(--onlens)"/></g>
<g data-waves fill="none" stroke="var(--voice)" stroke-width="13" stroke-linecap="round" opacity="0"><path d="M92 600Q62 648 92 696"/><path d="M52 572Q4 648 52 724"/><path d="M12 544Q-54 648 12 752"/></g>
<path data-path d="${BOL}" fill="none"/><ellipse data-bolus rx="54" ry="33" fill="#fff" stroke="#0b2a55" stroke-width="7" opacity="0"/></svg>
<button type="button" id="fig-swallow" style="left:52%;top:15%">Swallow</button><button type="button" id="fig-voice" style="left:81%;top:84%">Voice</button>`;
const q=s=>box.querySelector(s),all=s=>[...box.querySelectorAll(s)],svg=q('svg');
const set=(c,o)=>{c.setAttribute('cx',o.x);c.setAttribute('cy',o.y);c.setAttribute('r',o.r)};
const cu=q('#fU').children,discs=(k,r=1)=>{/* k: 0 apart, 1 together */const d=(1-k)*300,s={x:S.x-d*.7,y:S.y-d,r:S.r*r},v={x:V.x+d*.7,y:V.y+d,r:V.r*r};
 [q('#fS circle'),cu[0],q('[data-s]')].forEach(c=>set(c,s));[q('#fL circle'),cu[1],...all('[data-v]')].forEach(c=>set(c,v))};
const lines=all('#fA path'),draw=k=>lines.forEach((p,i)=>{const a=Math.max(0,Math.min(1,k*1.6-.6*i/lines.length));p.style.strokeDasharray=k>=1?'none':a+' 2';p.style.opacity=a?1:0;if(p.hasAttribute('fill'))p.style.fillOpacity=.3*Math.max(0,a*3-2)});
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,clamp=x=>Math.max(0,Math.min(1,x));
const run=(ms,f)=>new Promise(r=>{if(still){f(1);return r()}let t0;const s=t=>{t0??=t;const k=clamp((t-t0)/ms);f(k);k<1?requestAnimationFrame(s):r()};requestAnimationFrame(s)});
const flow=q('[data-flow]'),waves=q('[data-waves]'),vf=q('[data-vf]'),bol=q('[data-bolus]'),path=q('[data-path]'),len=path.getTotalLength();
const bump=(k,a,b,c,d)=>ease(clamp((k-a)/(b-a)))*(1-ease(clamp((k-c)/(d-c))));
/* Voice: breath rises, the folds vibrate, sound leaves the lips */
const voice=()=>run(3000,k=>{const on=bump(k,0,.12,.86,1),s=k*3;flow.setAttribute('opacity',on);flow.setAttribute('stroke-dashoffset',-s*230);
 const w=Math.sin(s*42)*9*bump(k,.12,.2,.84,.95);vf.setAttribute('d',`M694 1136C730 ${1134+w} 776 ${1134-w} 818 1136`);
 waves.setAttribute('opacity',bump(k,.25,.35,.84,.98));[...waves.children].forEach((p,i)=>p.style.opacity=.25+.75*Math.max(0,Math.sin(s*7-i*1.1)))});
/* Swallow: soft palate lifts, larynx rises, epiglottis folds over the airway, then all return */
const swallow=()=>run(2700,k=>{const p=ease(clamp((k-.04)/.86)),at=path.getPointAtLength(len*p),n=path.getPointAtLength(len*Math.min(1,p+.01)),a=Math.atan2(n.y-at.y,n.x-at.x)*57.3;
 bol.setAttribute('transform',`translate(${at.x} ${at.y})rotate(${a})`);bol.setAttribute('opacity',still?0:bump(k,0,.06,.84,.9));
 q('[data-velum]').setAttribute('transform',`rotate(${-34*bump(k,.24,.4,.62,.8)} 650 490)`);
 const u=bump(k,.34,.5,.7,.92);q('[data-lar]').setAttribute('transform',`translate(${-20*u} ${-48*u})`);q('[data-epi]').setAttribute('transform',`rotate(${66*u} 712 1044)`)});
const btn=all('button');let busy=0;
const play=async(...f)=>{if(busy)return;busy=1;btn.forEach(b=>b.disabled=true);for(const g of f)await g();btn.forEach(b=>b.disabled=false);busy=0};
q('#fig-voice').onclick=()=>play(voice);q('#fig-swallow').onclick=()=>play(swallow);if(still)btn.forEach(b=>b.hidden=true);
discs(1);
/* Opening, once per visit: the two circles meet as the O of SPOT, then open into the figure */
const o=document.getElementById('opening'),root=document.documentElement;
const finish=()=>{root.classList.remove('opening');root.classList.add('opened')};
async function opening(){
 let stop=false;const skip=()=>{stop=true;an?.finish()};let an;
 const ev=['pointerdown','keydown','wheel','touchmove'];ev.forEach(e=>addEventListener(e,skip,{once:true,passive:true}));
 btn.forEach(b=>b.style.opacity=0);draw(0);discs(0);svg.style.opacity=0;
 await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,700))]);
 const g=o.querySelector('i').getBoundingClientRect(),f=box.getBoundingClientRect(),k=g.width/f.width;
 const from=`translate(${g.left-f.left}px,${g.top+g.height/2-f.top-f.height*k/2}px) scale(${k})`;
 svg.style.transformOrigin='0 0';svg.style.transform=from;o.classList.add('go');
 const until=(ms,fn)=>run(ms,x=>fn(stop?1:x)),wait=ms=>new Promise(r=>{const t0=Date.now(),i=setInterval(()=>{if(stop||Date.now()-t0>ms){clearInterval(i);r()}},30)});
 await until(1000,x=>{svg.style.opacity=clamp(x*4);discs(ease(x))});
 await wait(1000);
 an=svg.animate([{transform:from},{transform:'none'}],{duration:stop?1:1100,easing:'cubic-bezier(.7,0,.15,1)',fill:'forwards'});finish();
 until(1700,draw);await an.finished;an.cancel();svg.style.transform='';
 btn.forEach(b=>{b.style.transition='opacity .5s';b.style.opacity=''});ev.forEach(e=>removeEventListener(e,skip));
 if(!stop){await wait(500);if(!stop)play(voice,swallow)}
}
if(root.classList.contains('opening')&&o)opening().catch(finish);
else if(!still&&box.dataset.fig)setTimeout(()=>play(box.dataset.fig==='swallow'?swallow:voice),700);
})();
