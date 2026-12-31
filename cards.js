/* The moving pictures of the project cards. Put <div class="pic" data-pic="listen|voice|swallow"></div> in a .tile;
   the .discs picture (SPOT) moves too. Each plays once when it comes into view, and again on hover or touch. */
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N='#79bdea',C='#f4725f';
const svg=(l,x)=>`<svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${l}">${x}</svg>`;
const AR=(document.documentElement.lang||'').startsWith('ar'),L=(e,a)=>AR?a:e;
const cl=x=>Math.max(0,Math.min(1,x)),ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,bump=(k,a,b,c,d)=>ease(cl((k-a)/(b-a)))*(1-ease(cl((k-c)/(d-c))));
const sine=t=>.5-.5*Math.cos(Math.PI*t),soft=(k,a,b,c,d)=>sine(cl((k-a)/(b-a)))*(1-sine(cl((k-c)/(d-c)))); /* calmer, for the swallow */
const P={
 /* a wave of sound runs through the recording */
 listen(b){let s='';for(let i=0;i<61;i++){const u=(i-30)/30,h=26+250*Math.abs(Math.sin(i*.33+.6)*Math.cos(i*.11-.2))*(1-.45*u*u)+22*Math.abs(Math.sin(i*1.9)),on=i>20&&i<41;s+=`<rect x="${595+(i-30)*19}" y="${400-h/2}" width="10" height="${h}" rx="5" fill="${on?C:'#fff'}" opacity="${on?1:.34}"/>`}
  b.innerHTML=svg(L('A voice waveform under four expert ratings and one listener’s rating','موجة صوتية فوقها تقييمات أربعة خبراء وتقييم مستمع واحد'),s+'<path d="M400 160H800" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>'+[520,585,628,700].map(x=>`<circle cx="${x}" cy="160" r="17" fill="${N}"/>`).join('')+'<path d="M642 186l22 36h-44z" fill="#fff"/>');
  const r=[...b.querySelectorAll('rect')],m=b.querySelector('[d^="M642"]');r.forEach(e=>e.style.transformOrigin='600px 400px');
  return[2600,k=>{r.forEach((e,i)=>{const d=(k*1.5-.25)*60-i,g=Math.exp(-d*d/170);e.style.transform=`scaleY(${1+g*.5*Math.sin(d*.75+1.4)})`});
   m.style.transform=`translateX(${-150*bump(k,.08,.34,.5,.86)}px)`}]},
 /* breath flows in, the folds vibrate, sound waves leave */
 voice(b){let s='',w='';for(let i=-3;i<=3;i++){const y=338+i*62,g=338+i*7,o=1-Math.abs(i)*.17,d=`M-20 ${y}C200 ${y} 330 ${g} 520 ${g}`;s+=`<path d="${d}" stroke="${N}" stroke-width="9" opacity="${o}"/><path data-f d="${d}" stroke="#fff" stroke-width="9" stroke-dasharray="70 190" opacity="0"/>`}
  [[92,1],[172,.86],[252,.7],[332,.54],[412,.38],[492,.24]].forEach(([r,o])=>{const a=Math.min(.86,Math.asin(Math.min(1,270/r))),x=560+r*Math.cos(a),d=r*Math.sin(a);w+=`<path data-w="${o}" d="M${x} ${338-d}A${r} ${r} 0 0 1 ${x} ${338+d}" stroke="#fff" stroke-width="13" opacity="${o}"/>`});
  b.innerHTML=svg(L('Lines of breath pass through a narrow gap and leave as sound waves','خطوط الهواء تمر من فتحة ضيقة وتخرج موجات صوتية'),`<g fill="none" stroke-linecap="round">${s}</g><rect x="486" y="105" width="68" height="196" rx="34" fill="${C}"/><rect x="486" y="375" width="68" height="196" rx="34" fill="${C}"/><g fill="none" stroke-linecap="round">${w}</g>`);
  const f=[...b.querySelectorAll('[data-f]')],v=b.querySelectorAll('rect'),a=[...b.querySelectorAll('[data-w]')];
  return[3000,k=>{const on=bump(k,0,.12,.82,1),x=bump(k,.1,.22,.8,.95);f.forEach((e,i)=>{e.setAttribute('opacity',.75*on);e.setAttribute('stroke-dashoffset',-k*1040-i%2*60)});
   const y=9*x*Math.sin(k*75);v[0].style.transform=`translateY(${-y}px)`;v[1].style.transform=`translateY(${y}px)`;
   a.forEach((e,i)=>{const o=+e.dataset.w,p=.5+.5*Math.sin(k*26-i*1.1);e.setAttribute('opacity',o+(o*.25+.75*p*(1-i*.1)-o)*x)})}]},
 /* one mouthful goes down; the coral airway lifts and closes as it passes */
 swallow(b){b.innerHTML=svg(L('A head in profile: food enters at the lips and moves down the throat','رأس من الجانب: يدخل الطعام من الشفتين وينزل في الحلق'),`<g transform="translate(300 -75) scale(.54)"><path fill="#2b558f" d="M207 -60C212 150 186 184 160 218C138 250 122 274 108 294C84 326 56 348 44 386C38 412 50 434 96 460C126 476 158 482 164 502C172 530 150 556 154 596C156 622 172 630 210 636Q222 643 210 650C180 650 152 650 150 676C150 702 184 706 182 742C178 790 160 830 174 880C190 930 262 958 370 963C440 964 500 944 526 962C552 988 545 1050 562 1100C584 1160 604 1220 604 1290L598 1500H1090C1050 1340 1016 1180 1016 1010C1016 820 1130 700 1180 520C1230 330 1220 120 1180 -60Z"/>
<path data-q fill="none" d="M-330 643H205C300 600 380 548 480 540C600 532 735 545 790 650C830 730 850 850 862 960C872 1050 885 1130 900 1240L935 1600"/><g data-l><rect x="606" y="1040" width="176" height="64" rx="31" fill="${C}" transform="rotate(14 694 1072)"/></g><g data-d></g><circle data-b r="58" fill="${N}" opacity="0"/></g>`);
  const q=b.querySelector('[data-q]'),n=q.getTotalLength(),l=b.querySelector('[data-l]'),o=b.querySelector('[data-b]'),d=b.querySelector('[data-d]');
  d.innerHTML=[[60,25,.4],[200,30,.5],[360,35,.6],[545,40,.86],[735,44,.86],[925,49,.88],[1130,55,.92],[1355,61,.96],[1600,68,1]].map(([a,r,p])=>{const c=q.getPointAtLength(a);return`<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${N}" opacity="${p}"/>`}).join('');
  return[5600,k=>{d.setAttribute('opacity',1-.7*soft(k,0,.22,.76,1));const c=q.getPointAtLength(n*sine(cl((k-.1)/.78)));o.setAttribute('cx',c.x);o.setAttribute('cy',c.y);o.setAttribute('opacity',soft(k,.02,.16,.78,.9));
   const u=soft(k,.36,.54,.68,.92);l.setAttribute('transform',`translate(${-8*u} ${-62*u}) rotate(${10*u} 694 1072)`)}]},
 /* voice and swallowing part, then overlap again */
 spot(b){return[2200,k=>{const u=bump(k,0,.4,.5,1);b.style.setProperty('--apart',u);b.querySelector('.round').style.transform=`scale(${1-.05*u})`}]}};
const seen='IntersectionObserver'in window&&new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{seen.unobserve(e.target);setTimeout(e.target.play,200+i*320)}),{threshold:.8});
document.querySelectorAll('.tile .pic').forEach(b=>{const m=P[b.dataset.pic||(b.classList.contains('discs')?'spot':'')];if(!m)return;const[ms,f]=m(b);if(still)return;
 let on=0;b.play=()=>{if(on)return;on=1;let t0;const s=t=>{t0??=t;const k=cl((t-t0)/ms);f(k);k<1?requestAnimationFrame(s):on=0};requestAnimationFrame(s)};
 const t=b.closest('.tile');t.addEventListener('pointerenter',b.play);t.addEventListener('pointerdown',b.play);t.addEventListener('focusin',b.play);if(seen)seen.observe(b)});
})();
