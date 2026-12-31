/* Moving side view of a swallow. The picture is a real medical illustration (Patrick J. Lynch, CC BY 2.5).
   The movement, the bolus, the vocal folds and the timing are SIMULATED for teaching. */
window.SwModel=(()=>{
const cl=(k,a=0,b=1)=>k<a?a:k>b?b:k,lerp=(a,b,k)=>a+(b-a)*k,ease=k=>{k=cl(k);return k*k*(3-2*k)};
const curve=p=>v=>{let i=0;while(i<p.length-2&&v>p[i+1][0])i++;return lerp(p[i][1],p[i+1][1],cl((v-p[i][0])/(p[i+1][0]-p[i][0])))};
const bump=(t,a,b,c,d)=>t<b?ease((t-a)/(b-a)):ease(1-(t-c)/(d-c));
/* contours measured on the picture, in its own 1000 x 1284 pixels */
const dorsum=curve([[298,632],[320,597],[360,573],[420,561],[500,551],[560,548],[620,556],[660,576],[690,607],[715,652],[735,700],[750,745]]);
const palate=curve([[298,582],[340,537],[400,516],[470,509],[560,509],[640,514],[700,512],[750,512]]);
const tback=curve([[560,625],[600,686],[650,716],[700,737],[750,752],[790,756],[830,745],[860,727],[900,722],[935,755],[1000,748],[1060,705]]);
const wall=curve([[440,888],[500,882],[900,879],[950,886],[1000,893],[1050,905],[1100,920],[1150,932],[1200,943],[1250,953],[1284,960]]);
const sepA=curve([[1050,817],[1100,815],[1150,826],[1200,835],[1284,845]]),sepP=curve([[1050,834],[1100,857],[1150,879],[1200,900],[1250,912],[1284,919]]);
const PIV=[925,800];
/* ---- pose -> displacement of any point of the picture ---- */
function warp(x,y,p){
 let dx=0,dy=0;
 /* tongue lifts to the palate, column by column */
 if(p.tw&&x>300&&x<752&&y>500){const P=palate(x),D=dorsum(x),L=p.tw(x)*(D-P);if(y<D)dy-=L*cl((y-P)/(D-P));else dy-=L*(1-ease((y-D)/230))}
 /* tongue base and throat wall, row by row */
 if(y>560&&y<940){const X=tback(y),Z=wall(y),r=p.tb*bump(y,580,700,800,935)*(Z-X-5)+p.tbs*bump(y,560,700,840,935),w=p.pw*34*bump(y,540,690,800,960);
  if(x<X)dx+=r*ease((x-430)/(X-430));else if(x<Z)dx+=lerp(r,-Math.min(w,Math.max(0,Z-X-5-r)),(x-X)/(Z-X));else dx-=w*(1-ease((x-Z)/60))}
 /* hyoid and larynx rise and move forward */
 if(p.hy&&y>805){const Z=wall(y),k=p.hy*ease((y-805)/150)*(1-.35*ease((y-1120)/170))*(x<830?1:1-ease((x-830)/(Z-830)))*ease((x-420)/150);dx-=26*k;dy-=66*k}
 /* tissue between airway and food tube rests against the back wall when the sphincter is closed */
 if(y>1052){const A=sepA(y),B=sepP(y),Z=wall(y);if(x>A&&x<Z){const c=1-p.eo(y),sh=c*(Z-B-7)*ease((y-1052)/75),wd=(1-c)*4;dx+=x<B?(sh-wd)*(x-A)/(B-A):(sh-wd)*(1-(x-B)/(Z-B))}}
 /* arytenoids tilt forward to the base of the epiglottis */
 if(p.ar){const g=Math.exp(-(((x-822)/46)**2)-((y-1062)/40)**2);dx-=62*p.ar*g;dy-=10*p.ar*g;const h=Math.exp(-(((x-712)/34)**2)-((y-1050)/42)**2);dx+=20*p.ar*h}
 /* jaw and lips */
 if(p.jaw){const f=1-ease((x-330)/130);if(y>637)dy+=p.jaw*38*f*(1-ease((y-900)/60));else if(y>560&&x<245)dy-=p.jaw*9*ease((y-560)/60)}
 return turn(x+dx,y+dy,p)}
function turn(X,Y,p){if(!p.fl)return[X,Y];const a=p.fl*Math.PI/180*(1-ease((Y-840)/420)),c=Math.cos(a),s=Math.sin(a),u=X-PIV[0],v=Y-PIV[1];return[PIV[0]+u*c+v*s,PIV[1]-u*s+v*c]}
/* ---- soft palate and epiglottis: strips that bend ---- */
function strip(rest,turnBy){
 const n=rest.length,ang=[],len=[];for(let i=0;i<n-1;i++){const a=rest[i],b=rest[i+1];ang.push(Math.atan2(b[1]-a[1],b[0]-a[0]));len.push(Math.hypot(b[0]-a[0],b[1]-a[1]))}
 const bind=(x,y)=>{let best=null;for(let i=0;i<n-1;i++){const c=Math.cos(ang[i]),s=Math.sin(ang[i]),u=x-rest[i][0],v=y-rest[i][1];let q=u*c+v*s;const k=q<0&&i>0?0:q>len[i]&&i<n-2?len[i]:q,d=Math.hypot(u-k*c,v-k*s);if(!best||d<best.d-1e-6)best={d,i,q:k,o:-(u-k*c)*s+(v-k*s)*c,e:(u-k*c)*c+(v-k*s)*s}}return best};
 const pose=k=>{const P=[rest[0].slice()],A=[];for(let i=0;i<n-1;i++){const a=ang[i]+k*turnBy(i/(n-2))*Math.PI/180;A.push(a);P.push([P[i][0]+len[i]*Math.cos(a),P[i][1]+len[i]*Math.sin(a)])}
  return b=>{const L=len[b.i],k=cl(b.q/L),m=b.i;/* blend the direction near the joints so that the strip stays smooth */let a=A[m];if(k>.5&&m<n-2)a=lerp(A[m],A[m+1],(k-.5));else if(k<.5&&m>0)a=lerp(A[m],A[m-1],(.5-k));
   return[P[m][0]+b.q*Math.cos(A[m])-b.o*Math.sin(a)+b.e*Math.cos(a),P[m][1]+b.q*Math.sin(A[m])+b.o*Math.cos(a)+b.e*Math.sin(a)]}};
 return{bind,pose}}
const VEL=strip([[640,486],[672,487],[702,495],[730,509],[755,530],[777,555],[795,582],[806,606]],curve([[0,-6],[.17,-18],[.33,-30],[.5,-40],[.67,-46],[.83,-50],[1,-58]]));
const EPI=strip([[752,938],[760,915],[767,892],[774,868],[780,846],[785,829]],curve([[0,26],[.25,48],[.5,70],[.75,90],[1,104]]));
/* ---- where food travels ---- */
const FOOD=[[330,588],[420,540],[520,530],[620,534],[698,575],[762,650],[803,740],[826,830],[838,920],[850,1000],[872,1062],[897,1125],[919,1200],[936,1270],[952,1345]],FW=[9,19,21,21,21,22,22,21,18,16,13,12,12,13,13];
const AIR=[[826,830],[806,930],[785,1010],[766,1075],[758,1118],[758,1150],[768,1200],[784,1262],[798,1330]];
const at=(P,u)=>{const i=cl(Math.floor(u),0,P.length-2),k=cl(u-i,0,1),a=P[cl(i-1,0,P.length-1)],b=P[i],c=P[i+1],d=P[cl(i+2,0,P.length-1)],f=j=>.5*(2*b[j]+(c[j]-a[j])*k+(2*a[j]-5*b[j]+4*c[j]-d[j])*k*k+(3*b[j]-a[j]-3*c[j]+d[j])*k*k*k);return[f(0),f(1)]};
const keys=K=>t=>{if(!K||!K.length)return 0;let i=0;if(t<=K[0][0])return K[0][1];while(i<K.length-2&&t>K[i+1][0])i++;return lerp(K[i][1],K[i+1][1],cl((t-K[i][0])/(K[i+1][0]-K[i][0])))};
/* ---- a scenario becomes a moving pose ----
   t0 swallow starts; rise, hold, fall of the larynx; ues = seconds open; tb = tongue base strength 0-1; etc. */
const DEF={t0:1.6,T:4.2,hy:1,hold:.45,ues:.5,uesAt:.38,tb:1,tbHold:.12,pw:.35,vel:1,fl:0,close:[.12,.2],closeEnd:null,breath:null,bear:false,out:0,head:null,tail:null,bolus:1,leaks:[],vall:null,pyr:null,wave:1,air:[],mouth:null,color:'thin',say:[]};
function build(o){
 const s={...DEF,...o},a=s.t0,down=a+.35+s.hold;s.down=down;
 const head=keys(s.head||[[a-.35,2.4],[a,5],[a+.2,7],[a+.4,9.6],[a+.6,12],[a+.78,14]]),tail=keys(s.tail||[[a-.35,.5],[a,2.5],[a+.25,4.6],[a+.5,7.2],[a+.75,9.8],[a+.95,12],[a+1.12,14]]);
 const fl=typeof s.fl==='number'?()=>s.fl:keys(s.fl),vall=keys(s.vall),pyr=keys(s.pyr),mouth=keys(s.mouth);
 const uo=a+s.uesAt,uc=uo+s.ues,ce=s.closeEnd??down+.12;
 s.pose=t=>{const h=s.bolus?head(t):14,q=s.bolus?tail(t):14,p={fl:fl(t)};
  p.hy=s.hy*bump(t,a,a+.33,down,down+.4);p.vel=s.vel*bump(t,a-.28,a+.02,a+.8,a+1.15);
  p.tb=s.tb*.98*bump(t,a+.12,a+.42,a+.42+s.tbHold,a+.85+s.tbHold);p.tbs=p.fl>0?p.fl*1.9:p.fl*.7;
  p.pw=s.pw*bump(t,a+.12,a+.45,a+.6,a+1);
  /* closure of the airway, from below upwards */
  const b=s.breath?bump(t,s.breath[0],s.breath[0]+.25,s.breath[1]-.2,s.breath[1]):0,c=bump(t,a+s.close[0],a+s.close[0]+.16,ce-.1,ce+.12)*(s.shut??1);
  p.vf=Math.max(b,c);p.ar=Math.max(s.bear?b:b*.15,bump(t,a+s.close[1],a+s.close[1]+.2,ce-.15,ce+.15)*(s.shut??1));
  p.ep=(s.inv??1)*bump(t,a+.18,a+.46,down-.02,down+.35);
  const g=bump(t,uo,uo+.08,uc-.06,uc+.08);p.ues=g;
  const U=p.uy=[at(FOOD,Math.max(q,0))[1],at(FOOD,h)[1]];
  p.eo=y=>Math.max(g*(s.uesW??1)*(1-ease((y-1195)/60)),y>1120?cl(bump(y,U[0]-45,U[0]-5,U[1]+5,U[1]+45)*(h>10.4&&q<14?1:0)):0);
  /* the tongue seals behind the food and pushes it back */
  if(s.bolus&&t<a+1.2){const X=at(FOOD,cl(q,0,5))[0]-18,k=s.wave*ease((t-(a-.6))/.25)*(1-ease((t-a-.75)/.4));p.tw=x=>k*(1-ease((x-X)/45))}
  else if(!s.bolus&&!s.out){const k=s.wave*bump(t,a-.4,a,a+.6,a+1);p.tw=x=>k*(1-ease((x-560)/160))}
  if(s.press){const k=s.press(t);p.tw=x=>k*bump(x,300,345,s.pressAt||430,(s.pressAt||430)+190)}
  p.out=s.out*(s.out?bump(t,.15,.6,s.T-.5,s.T-.1):0);p.jaw=Math.max(p.out,s.jaw||0);p.cons=s.squeeze||0;
  p.h=h;p.q=q;p.vall=vall(t);p.pyr=pyr(t);p.mouth=mouth(t);p.air=0;for(const[x,y,v]of s.air)if(t>x&&t<y)p.air=v;
  return p};
 return s}
/* ---- drawing ---- */
const COL={thin:['#d9f1ff','#6fc3ee','#2c86bd'],thick:['#fff3cf','#efc25d','#b8801e']};
function make(box,opt={}){
 const el=SwUI.el,wrap=el('div','mdl'),gc=el('canvas'),oc=el('canvas');gc.className='mgl';oc.className='mov';wrap.append(gc,oc);box.append(wrap);
 oc.setAttribute('role','img');oc.setAttribute('aria-label',opt.alt||'Side view of the mouth, throat and larynx during a swallow, simulated');
 const VW=1130,VH=1210,OX=-60,OY=85,K=.72;gc.width=oc.width=Math.round(VW*K);gc.height=oc.height=Math.round(VH*K);
 const g=oc.getContext('2d'),gl=gc.getContext('webgl',{premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:true});
 let S=null,t=0,play=false,rate=.5,last=0,raf=0,dead=false,labels=false,view=null,ready=0;
 const toC=q=>view?view(q[0],q[1]):[q[0]-OX,q[1]-OY];
 let prog,lp,lu,base,parts;
 if(gl){
  const sh=(k,c)=>{const s=gl.createShader(k);gl.shaderSource(s,c);gl.compileShader(s);return s};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;void main(){v=u;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,v);}'));
  gl.linkProgram(prog);gl.useProgram(prog);lp=gl.getAttribLocation(prog,'p');lu=gl.getAttribLocation(prog,'u');gl.enableVertexAttribArray(lp);gl.enableVertexAttribArray(lu);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const mesh=(src,x0,y0,x1,y1,nx,ny,tx)=>{const P=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=lerp(x0,x1,i/nx),y=lerp(y0,y1,j/ny);P.push([x,y]);U.push((x-tx[0])/tx[2],(y-tx[1])/tx[3])}
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;I.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}
   const m={P,out:new Float32Array(P.length*2),n:I.length,vb:gl.createBuffer(),ub:gl.createBuffer(),ib:gl.createBuffer(),tex:src};
   gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(U),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return m};
  const tex=f=>{const o=gl.createTexture(),im=new Image();im.onload=()=>{if(dead)return;gl.bindTexture(gl.TEXTURE_2D,o);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);ready++;draw()};im.src=f;return o};
  base=mesh(tex('swallow-base.webp'),0,0,1000,1284,120,154,[0,0,1000,1284]);const pt=tex('swallow-parts.webp'),B=[630,440,200,520];
  parts=[mesh(pt,630,440,830,628,24,24,B),mesh(pt,720,815,805,960,14,20,B)];parts[0].b=parts[0].P.map(q=>VEL.bind(...q));parts[1].b=parts[1].P.map(q=>EPI.bind(...q))
 }else wrap.append(el('p','note','This browser cannot draw the moving picture (WebGL is off). The steps and notes on this page still work.'));
 const put=(m,f)=>{for(let i=0;i<m.P.length;i++){const q=toC(f(i));m.out[2*i]=q[0]/VW*2-1;m.out[2*i+1]=1-q[1]/VH*2}
  gl.bindTexture(gl.TEXTURE_2D,m.tex);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,m.out,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.vertexAttribPointer(lu,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)};
 const P2=(x,y,p)=>toC(warp(x,y,p));
 function blob(pts,col,al=1){ /* smooth closed outline */
  g.save();g.globalAlpha=al;g.beginPath();const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?g.quadraticCurveTo(a[0],a[1],m[0],m[1]):g.moveTo(m[0],m[1])}const a=pts[0],b=pts[1];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
  const f=g.createLinearGradient(x0,y0,x0+(x1-x0)*.3,y1);f.addColorStop(0,col[0]);f.addColorStop(.35,col[1]);f.addColorStop(1,col[2]);g.fillStyle=f;g.shadowColor='rgba(5,25,45,.55)';g.shadowBlur=7;g.fill();g.shadowBlur=0;g.lineWidth=1.6;g.strokeStyle='rgba(255,255,255,.65)';g.stroke();g.restore()}
 function drop(c,r,col,ang=0,st=1,al=1){const pts=[];for(let i=0;i<12;i++){const w=i/12*Math.PI*2,x=Math.cos(w)*r*st,y=Math.sin(w)*r/Math.sqrt(st);pts.push([c[0]+x*Math.cos(ang)-y*Math.sin(ang),c[1]+x*Math.sin(ang)+y*Math.cos(ang)])}blob(pts,col,al)}
 function draw(){
  if(dead||!S)return;const p=S.pose(t),col=COL[S.color];
  if(gl){gl.viewport(0,0,gc.width,gc.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   if(ready>1){put(base,i=>warp(...base.P[i],p));const v=VEL.pose(p.vel),e=EPI.pose(p.ep),d=warp(752,938,{...p,fl:0});
    put(parts[1],i=>{const q=e(parts[1].b[i]);return turn(q[0]+d[0]-752+p.tb*10,q[1]+d[1]-938,p)});
    /* the tip of the soft palate hangs freely; the head turn moves it with the face */
    put(parts[0],i=>turn(...v(parts[0].b[i]),p))}}
  g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,VW,VH);
  /* vocal folds and false folds (added; not in the original picture) */
  const A=P2(692,1136,p),B=P2(818,1130,p),FA=P2(690,1104,p),FB=P2(816,1100,p),c=p.vf,line=(a,b,w,cs,al)=>{const h=w/2;g.globalAlpha=al;const f=g.createLinearGradient(0,Math.min(a[1],b[1])-h,0,Math.max(a[1],b[1])+h);f.addColorStop(0,cs[0]);f.addColorStop(1,cs[1]);g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0]+3,a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-4,b[0]-3,b[1]);g.stroke();g.globalAlpha=1};
  if(!view||1){line(FA,FB,19,['#e9a8a0','#a34b47'],.28+.72*Math.max(p.ar,c*.4));line(A,B,20,['#fffaf4','#dba595'],.4+.6*c)}
  /* food left in the throat */
  if(p.vall>.02){const[a,b]=P2(742,886,p);drop([a,b],22*Math.sqrt(p.vall),col,-1.1,1.45)}
  if(p.pyr>.02){const[a,b]=P2(857,1048,p);drop([a,b],24*Math.sqrt(p.pyr),col,1.15,1.7)}
  if(p.mouth>.02){const[a,b]=P2(470,533,p);drop([a,b],17*Math.sqrt(p.mouth),col,.02,2.6)}
  /* the bolus */
  if(S.bolus&&p.q<13.9&&p.h>p.q){const L=[],R=[],n=18,sz=Math.sqrt(S.bolus)*(1-.12*(p.vall+p.pyr));for(let i=0;i<=n;i++){const u=lerp(p.q,p.h,i/n),a=at(FOOD,u),b=at(FOOD,u+.05),c=P2(a[0],a[1],p),d=P2(b[0],b[1],p),m=Math.hypot(d[0]-c[0],d[1]-c[1])||1,k=Math.sin(Math.PI*Math.min(1,(i/n)*.94+.03)),w=lerp(FW[cl(Math.floor(u),0,13)],FW[cl(Math.floor(u)+1,0,14)],u%1)*sz*Math.pow(k,.45),nx=-(d[1]-c[1])/m,ny=(d[0]-c[0])/m;L.push([c[0]+nx*w,c[1]+ny*w]);R.unshift([c[0]-nx*w,c[1]-ny*w])}blob([...L,...R],col,.96)}
  for(const l of S.leaks){const u=keys(l.k)(t);if(t<l.k[0][0]||(l.end&&t>l.end))continue;const a=at(AIR,u),b=at(AIR,u+.1),c=P2(a[0],a[1],p),d=P2(b[0],b[1],p);drop(c,1.45*(l.r||9)*Math.min(1,(t-l.k[0][0])/.15+.3),col,Math.atan2(d[1]-c[1],d[0]-c[0]),1.7)}
  /* tongue tip held between the teeth */
  if(p.out>.02){const o=p.out,q=(x,y)=>P2(x,y,p),lift=y=>y-38*p.jaw,b=q(400,569),b2=q(372,lift(706)),m=q(292,lift(636)),m2=q(292,lift(681)),e=[lerp(m[0]-6,q(112,640)[0],o),q(112,lift(662))[1]];
   g.save();g.globalAlpha=Math.min(1,o*2.5);const f=g.createLinearGradient(b[0]-10,0,b[0]-95,0),L=(c,a)=>c+a+')';
   const paint=(cs,inset)=>{const f=g.createLinearGradient(b[0],0,b[0]-80,0);f.addColorStop(0,L(cs,0));f.addColorStop(1,L(cs,1));g.fillStyle=f;g.beginPath();g.moveTo(b[0],b[1]+inset);g.bezierCurveTo(b[0]-50,b[1]+4+inset,m[0]+30,m[1]-16+inset,m[0],m[1]+inset);g.bezierCurveTo(m[0]-60,m[1]+6+inset,e[0]+70,e[1]-27+inset,e[0]+24,e[1]-20+inset);g.bezierCurveTo(e[0]-6+inset,e[1]-14,e[0]-6+inset,e[1]+22,e[0]+24,e[1]+25-inset*.6);g.bezierCurveTo(e[0]+80,e[1]+24-inset*.6,m2[0]-50,m2[1]-inset*.6,m2[0],m2[1]-inset*.6);g.quadraticCurveTo(b2[0]-30,b2[1]-6,b2[0],b2[1]);g.closePath();g.fill()};
   paint('rgba(205,150,96,',0);paint('rgba(208,84,70,',7);g.restore()}
  if(S.extra)S.extra({g,t,p,P2,drop,ease,lerp,toC});
  /* how far the hyoid has travelled */
  if(S.trace!==false){const r=toC(turn(620,955,p)),n=P2(620,955,p);if(Math.hypot(r[0]-n[0],r[1]-n[1])>4){g.setLineDash([5,5]);g.strokeStyle='#0b3a75';g.lineWidth=2.5;g.beginPath();g.arc(r[0],r[1],26,0,7);g.stroke();g.setLineDash([]);arrow(r,n,'#0b3a75')}}
  if(p.air){const up=p.air<0,k=(t*2.2)%1;for(let i=0;i<3;i++){const u=((i+k)/3)*(up?-1:1)+(up?1:0),a=P2(...at(AIR,2.2+u*5.4),p),b=P2(...at(AIR,2.2+u*5.4+(up?-.75:.75)),p);arrow(a,b,up?'#ffd34d':'#ffffff',up?9:6)}}
  if(labels)tag(p)}
 function arrow(a,b,c,w=4){const r=Math.atan2(b[1]-a[1],b[0]-a[0]);g.strokeStyle=g.fillStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(...a);g.lineTo(b[0]-10*Math.cos(r),b[1]-10*Math.sin(r));g.stroke();g.beginPath();g.moveTo(...b);for(const k of[2.6,-2.6])g.lineTo(b[0]+(12+w)*Math.cos(r+k),b[1]+(12+w)*Math.sin(r+k));g.fill()}
 const TAGS=[['Tongue',520,700,520,820],['Soft palate',735,505,560,300],['Hyoid bone',618,955,300,1040],['Epiglottis',745,955,300,1105],['Vocal folds',720,1135,300,1200],['Tongue base',745,760,330,560],['Food tube (closed at rest)',905,1140,890,1262]];
 function tag(p){g.font='600 25px "Hanken Grotesk",system-ui,sans-serif';g.textBaseline='middle';for(const[n,x,y,lx,ly]of TAGS){const a=n==='Soft palate'?toC(turn(x,y-20*p.vel,p)):P2(x,y,p),b=[lx-OX,ly-OY],w=g.measureText(n).width;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.strokeStyle='#0b2a55';g.lineWidth=2;g.stroke();g.fillStyle='#0b2a55';g.beginPath();g.arc(a[0],a[1],5,0,7);g.fill();g.beginPath();g.roundRect(b[0]-w/2-12,b[1]-19,w+24,38,19);g.fill();g.fillStyle='#fff';g.fillText(n,b[0]-w/2,b[1]+1)}}
 const step=n=>{if(dead)return;raf=0;if(play){t+=Math.min(.1,(n-last)/1000)*rate;if(t>=S.T){if(opt.loop){t=0}else{t=S.T;play=false}}}last=n;draw();opt.tick&&opt.tick(t,S.pose(t),play);if(play)raf=requestAnimationFrame(step)};
 const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
 return{wrap,set(o,keep){S=o.pose?o:build(o);if(!keep)t=0;go()},play(v=true){if(v&&t>=S.T)t=0;play=v;go()},toggle(){this.play(!play)},seek(v){t=cl(v,0,S.T);play=false;go()},rate(v){rate=v},labels(v){labels=v;draw()},view(f){view=f;draw()},redraw:()=>go(),get t(){return t},get playing(){return play},get S(){return S},destroy(){dead=true;cancelAnimationFrame(raf);if(gl){const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext()}wrap.remove()}}}
return{make,build,cl,lerp,ease,bump,keys,VW:1130,VH:1210}})();
