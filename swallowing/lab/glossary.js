/* English-Arabic glossary: [group, English, Arabic, plain definition] */
window.SwGlossary=(()=>{
const A='Anatomy',Y='Physiology',S='Signs and disorders',E='Assessment',R='Treatment and diet';
const G=[
[A,'Oral cavity','التجويف الفموي','The space from the lips to the back of the mouth.'],
[A,'Tongue base','قاعدة اللسان','The back third of the tongue, which pushes the bolus through the pharynx.'],
[A,'Soft palate (velum)','الحنك الرخو','The muscular back part of the palate. It closes the nose off during the swallow.'],
[A,'Pharynx','البلعوم','The muscular tube behind the nose, mouth and larynx.'],
[A,'Larynx','الحنجرة','The organ that protects the airway and holds the vocal folds.'],
[A,'Epiglottis','لسان المزمار','The leaf-shaped cartilage that folds over the entrance of the larynx.'],
[A,'Valleculae','الوهدتان (الأخدودان اللسانيان المزماريان)','The two spaces between the tongue base and the epiglottis, where residue often collects.'],
[A,'Pyriform sinuses','الجيبان الكمثريان','The two spaces beside the larynx, just above the esophagus.'],
[A,'Laryngeal vestibule','دهليز الحنجرة','The space from the entrance of the larynx down to the vocal folds.'],
[A,'Vocal folds','الطيتان الصوتيتان','The two folds that vibrate for voice and close to protect the airway.'],
[A,'Arytenoid cartilages','الغضروفان الطرجهاليان','The paired cartilages at the back of the larynx that open and close the vocal folds.'],
[A,'Hyoid bone','العظم اللامي','The bone above the larynx that moves up and forward during the swallow.'],
[A,'Trachea','الرغامى (القصبة الهوائية)','The windpipe, which starts below the larynx.'],
[A,'Esophagus','المريء','The muscular tube that carries food to the stomach.'],
[A,'Upper esophageal sphincter (UES)','المصرة المريئية العلوية','The ring of muscle that opens to let the bolus into the esophagus.'],
[A,'Cranial nerves','الأعصاب القحفية','Nerves from the brain. V, VII, IX, X and XII matter most for swallowing.'],
[Y,'Swallowing (deglutition)','البلع','Moving food, liquid or saliva from the mouth to the stomach.'],
[Y,'Bolus','اللقمة (البلعة)','The food or liquid that is ready to be swallowed.'],
[Y,'Mastication','المضغ','Chewing, which breaks food down and mixes it with saliva.'],
[Y,'Oral phase','المرحلة الفموية','The voluntary phase: the tongue prepares the bolus and moves it back.'],
[Y,'Pharyngeal phase','المرحلة البلعومية','The fast phase in which the airway closes and the bolus crosses the pharynx.'],
[Y,'Esophageal phase','المرحلة المريئية','The phase in which waves of muscle carry the bolus to the stomach.'],
[Y,'Hyolaryngeal excursion','حركة العظم اللامي والحنجرة','The up and forward movement that helps to close the airway and open the UES.'],
[Y,'Airway protection','حماية مجرى الهواء','Everything that keeps material out of the lungs, including closure and cough.'],
[Y,'Peristalsis','التمعج (الحركة الدودية)','The wave of muscle contraction that pushes the bolus down the esophagus.'],
[Y,'Swallowing apnea','توقف التنفس أثناء البلع','The short pause in breathing during each swallow.'],
[S,'Dysphagia','عسر البلع','Difficulty in moving food or liquid from the mouth to the stomach.'],
[S,'Oropharyngeal dysphagia','عسر البلع الفموي البلعومي','A swallowing problem in the mouth or pharynx.'],
[S,'Penetration','النفوذ (دخول المادة إلى الحنجرة فوق الطيتين)','Material enters the larynx but does not pass below the vocal folds.'],
[S,'Aspiration','الشفط (الاستنشاق إلى ما دون الطيتين)','Material passes below the vocal folds into the trachea.'],
[S,'Silent aspiration','الشفط الصامت','Aspiration without a cough or any other sign.'],
[S,'Residue','البقايا','Material left in the mouth or pharynx after the swallow.'],
[S,'Premature spillage','الانسكاب المبكر','The bolus falls into the pharynx before the swallow begins.'],
[S,'Delayed swallow','تأخر بدء البلع','The pharyngeal swallow starts later than expected.'],
[S,'Nasal regurgitation','الارتجاع الأنفي','Food or liquid comes back through the nose.'],
[S,'Wet voice','الصوت الرطب (المبلل)','A gurgling voice that may mean material is lying at the larynx.'],
[S,'Choking','الاختناق (الغصة)','Food blocks the airway partly or fully.'],
[S,'Drooling','سيلان اللعاب','Saliva escapes from the mouth.'],
[S,'Odynophagia','ألم البلع','Pain during swallowing.'],
[S,'Trismus','الضزز (تحدد فتح الفم)','Limited mouth opening, common after radiotherapy to the head and neck.'],
[S,'Xerostomia','جفاف الفم','A dry mouth, often from reduced saliva.'],
[S,'Aspiration pneumonia','ذات الرئة الشفطية (الالتهاب الرئوي الشفطي)','A lung infection linked to aspirated saliva, food or stomach contents.'],
[S,'Malnutrition','سوء التغذية','Not getting enough energy, protein or other nutrients.'],
[S,'Dehydration','التجفاف','Not having enough fluid in the body.'],
[E,'Swallowing screening','المسح الأولي للبلع (التحري)','A quick pass or fail check that shows who needs a full evaluation.'],
[E,'Clinical swallowing evaluation','التقييم السريري للبلع','History, oral mechanism examination and trial swallows, without imaging.'],
[E,'Instrumental evaluation','التقييم الأداتي','An examination with equipment that shows the swallow, such as FEES.'],
[E,'FEES','تقييم البلع بالمنظار المرن','Flexible endoscopic evaluation of swallowing, with a scope through the nose.'],
[E,'Videofluoroscopic swallowing study (modified barium swallow)','دراسة البلع بالتنظير الفلوري (الباريوم المعدل)','A moving X-ray of the swallow with barium.'],
[E,'White-out','ابيضاض الصورة','The short moment in FEES when the closing pharynx hides the view.'],
[E,'Oral mechanism examination','فحص آلية الفم','A check of the structure and movement of the face, lips, tongue and palate.'],
[E,'Patient-reported outcome measure (PROM)','مقياس النتائج التي يبلغ عنها المريض','A questionnaire that the patient answers about symptoms or quality of life.'],
[E,'Sensitivity','الحساسية','How well a test finds the people who have the problem.'],
[E,'Specificity','النوعية','How well a test clears the people who do not have the problem.'],
[R,'Compensatory strategy','استراتيجية تعويضية','A change that makes the swallow safer now without changing the muscles.'],
[R,'Chin tuck','خفض الذقن','Swallowing with the chin down. It helps some patients, so test it first.'],
[R,'Head rotation','تدوير الرأس','Turning the head to the weaker side to send the bolus down the stronger side.'],
[R,'Effortful swallow','البلع بجهد','Swallowing hard to improve clearance.'],
[R,'Supraglottic swallow','البلع فوق المزماري','Hold the breath, swallow, then cough before breathing in.'],
[R,'Mendelsohn maneuver','مناورة مندلسون','Holding the larynx up at the top of the swallow.'],
[R,'Masako (tongue-hold) exercise','تمرين ماساكو (تثبيت اللسان)','Swallowing saliva with the tongue held between the teeth. Never use food.'],
[R,'Shaker (head-lift) exercise','تمرين شاكر (رفع الرأس)','Lifting the head while lying flat to help the UES open.'],
[R,'Texture-modified diet','الحمية معدلة القوام','Food changed in softness or size to make it safer or easier to swallow.'],
[R,'Thickened liquids','السوائل المكثفة','Liquids made thicker so that they flow more slowly.'],
[R,'Oral hygiene','نظافة الفم','Cleaning the mouth, which lowers the bacteria that could reach the lungs.'],
[R,'Feeding tube','أنبوب التغذية','A tube that gives nutrition through the nose or directly into the stomach.'],
[R,'Nil by mouth (NPO)','لا شيء عن طريق الفم','No food, drink or tablets by mouth.']];
const el=SwUI.el;
function mount(root){root.replaceChildren(el('h2','','English–Arabic glossary'),el('p','lead2',G.length+' terms with plain definitions. Search in either language, or hide the Arabic and test yourself.'));
 const bar=el('div','ctl'),q=el('input','q');q.type='search';q.placeholder='Search in English or Arabic';q.setAttribute('aria-label','Search the glossary');
 const sel=el('select','q');sel.setAttribute('aria-label','Group');['All groups',A,Y,S,E,R].forEach(x=>sel.append(el('option','',x)));
 const test=el('button','btn2','Hide the Arabic');test.setAttribute('aria-pressed','false');bar.append(q,sel,test);
 const L=el('div','gl'),none=el('p','','No term matches. Try another word.');root.append(bar,L,none);
 const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'');
 let hide=false;const rows=G.map(x=>{const r=el('div','gr'),l=el('div'),ar=el('button','ar',x[2]);l.append(el('h3','',x[1]),el('p','',x[3]),el('span','meta',x[0]));ar.lang='ar';ar.dir='rtl';ar.onclick=()=>{if(hide)ar.classList.toggle('show');lab()};
  const lab=()=>{const c=hide&&!ar.classList.contains('show');ar.textContent=c?'Show':x[2];ar.lang=c?'en':'ar';ar.dir=c?'ltr':'rtl';ar.classList.toggle('cov',c);ar.disabled=!hide};lab();r.append(l,ar);L.append(r);return{r,x,ar,lab,k:norm(x[1]+' '+x[2]+' '+x[3])}});
 const f=()=>{let n=0;const w=norm(q.value.trim());rows.forEach(o=>{const ok=o.k.includes(w)&&(sel.selectedIndex===0||o.x[0]===sel.value);o.r.hidden=!ok;n+=ok});none.hidden=n>0};q.oninput=sel.onchange=f;f();
 test.onclick=()=>{hide=!hide;test.setAttribute('aria-pressed',hide);test.textContent=hide?'Show the Arabic':'Hide the Arabic';rows.forEach(o=>{o.ar.classList.remove('show');o.lab()})}}
return{mount,leave(){},_n:G.length}
})();
