/* Practice cases. All patients are invented for teaching. a = index of the right answer. */
window.SwCases=(()=>{
const P='https://pmc.ncbi.nlm.nih.gov/articles/';
const C=[
{t:'Stroke, day one',who:'Mr. Khaled, 67, left-sided weakness since this morning',steps:[
 ['History','He was admitted six hours ago with a right hemisphere stroke. He is awake and follows simple instructions. The family wants to give him tea and his tablets. Nobody has checked his swallowing.'],
 {q:'What should happen first?',o:['Give the tablets with a little water','Keep him nil by mouth until a swallowing screen is done','Start thickened liquids to be safe','Place a feeding tube today'],a:1,w:'After an acute stroke, nothing goes by mouth, including tablets, until a validated screen is passed. Thickened liquids are a treatment decision that needs an assessment first.'},
 ['Clinical examination','The examiner tests the cranial nerves, listens to the voice and gives small sips of water. The examiner finds left facial droop, slurred speech and a wet voice after the second sip. He does not cough, and he says that everything is fine.'],
 {q:'What does the wet voice without a cough suggest?',o:['Swallowing is safe because he did not cough','He is only tired','Material may be lying in or near the airway without a protective cough','He has a vocal fold polyp'],a:2,w:'A wet voice after swallowing raises concern for material at the larynx. The missing cough does not make it safe: silent aspiration cannot be ruled out at the bedside.'},
 {q:'What is the best next step?',o:['An instrumental study: FEES or videofluoroscopy','Repeat the water test tomorrow and decide then','A normal diet with supervision','Tongue exercises for one week'],a:0,w:'Only an instrumental study shows whether he aspirates, why, and which change helps. FEES can be done at the bedside when he cannot travel.'},
 ['Instrumental study','The examiner gives measured boluses during FEES. With thin liquid, material passes below the vocal folds and he shows no response. With mildly thick liquid, nothing enters the airway.'],
 {q:'What is the Penetration-Aspiration Scale score for the thin liquid?',o:['3','5','7','8'],a:3,w:'It passed below the vocal folds and he made no effort to eject it. That is 8, silent aspiration.'}],
 s:[['ESO and ESSD guideline on post-stroke dysphagia, 2021',P+'PMC8564153'],['Barnes-Jewish Hospital Stroke Dysphagia Screen',P+'PMC4019433']]},
{t:'Parkinson’s disease and slow meals',who:'Mrs. Samira, 72, Parkinson’s disease for nine years',steps:[
 ['History','She says that her swallowing is normal. Her daughter says that meals now take an hour, that tablets get stuck, and that she has lost 5 kg in six months.'],
 {q:'How do you treat her statement that swallowing is normal?',o:['Accept it and close the referral','Keep assessing, because people with Parkinson’s disease often do not notice their dysphagia','Assume that she is depressed','Ask only the daughter from now on'],a:1,w:'Self-report misses many people with dysphagia in Parkinson’s disease. Weight loss, long meals and stuck tablets are strong reasons to go on.'},
 {q:'When is the most useful time to watch a meal?',o:['Any time, it makes no difference','Only in the evening','Only when her medication has worn off','Record when she took her medication, and compare on and off states if you can'],a:3,w:'Swallowing may differ between on and off states. Always write the time of the last dose next to your findings.'},
 ['Instrumental study','The examiner gives liquid, puree and cracker under videofluoroscopy. The examiner sees repeated tongue pumping, a late swallow and residue in the valleculae after the cracker. One trace of thin liquid stays above the vocal folds and is ejected.'],
 {q:'What is the score for that thin liquid?',o:['1','2','4','6'],a:1,w:'It entered the airway, stayed above the vocal folds and was ejected. That is 2. Many healthy adults show it too, so residue and slow oral transit are the main findings here.'},
 {q:'Which plan fits these findings best?',o:['Nil by mouth','Meals timed to the on state, softer textures, alternating bites and sips, and a review of tablet form with the doctor','Honey-thick liquids for life','No change until she complains'],a:1,w:'The plan targets oral transit and residue. Check each strategy on the study. Tablets that stick matter twice in Parkinson’s disease, because late doses make movement and swallowing worse.'}],
 s:[['International consensus on dysphagia in Parkinson’s disease, 2021',P+'PMC8857094/']]},
{t:'Two years after radiotherapy',who:'Mr. Yousef, 58, treated for oropharyngeal cancer',steps:[
 ['History','He finished chemoradiation two years ago. He ate well at first. Now bread and meat stick in his throat, and he had pneumonia last winter. He scored 22 on the EAT-10.'],
 {q:'How do you read an EAT-10 score of 22?',o:['Normal, because it is under 40','Abnormal, because 3 or more suggests a swallowing problem','It proves aspiration','It gives the type of dysphagia'],a:1,w:'A total of 3 or more is abnormal. It tells you how he experiences the problem, not what happens in his pharynx.'},
 ['Clinical examination','The examiner measures mouth opening, feels the neck and looks in the mouth. The examiner finds firm neck tissue, a mouth opening of 28 mm and dry mucosa.'],
 {q:'What explains swallowing that gets worse years after treatment?',o:['Late fibrosis, which stiffens the muscles, and sometimes late nerve damage','The original swelling, which never settled','Poor motivation','Normal ageing only'],a:0,w:'Radiation can cause fibrosis and nerve damage long after treatment ends. New symptoms also need medical review to rule out recurrence or a stricture.'},
 ['Instrumental study','The examiner uses videofluoroscopy with several textures. The examiner sees weak tongue base retraction, poor pharyngeal squeeze, and residue that increases as the food gets thicker. Thin liquid passes below the vocal folds after the swallow. He coughs, but it stays there.'],
 {q:'What is the score for the thin liquid?',o:['5','6','7','8'],a:2,w:'It went below the folds, he made an effort, and it was not ejected. That is 7.'},
 {q:'Why is thickening every liquid a doubtful answer for him?',o:['Thick liquids cost more','It would leave more residue, which could be aspirated after the swallow','Thick liquids are always unsafe','It would cure him too fast'],a:1,w:'His problem is weak clearance. Thicker material needs more force, so residue may increase. Test options such as an effortful swallow or a liquid wash on the study before you recommend them.'}],
 s:[['Pathophysiology of radiation-induced dysphagia, 2016',P+'PMC5340192/'],['Late sequelae after radiotherapy, 2017',P+'PMC5902026']]},
{t:'ALS with changing speech',who:'Mrs. Huda, 54, bulbar-onset ALS for ten months',steps:[
 ['History','Her speech is slurred. She coughs on water, tires during meals and has lost 8% of her weight.'],
 {q:'Which finding needs action now, even before the instrumental study?',o:['Slurred speech','Weight loss, with nutrition and breathing reviewed by the ALS team','Her age','The length of her illness'],a:1,w:'Weight loss is a serious sign in ALS. The dietitian, neurologist and respiratory team should be involved early.'},
 {q:'When should the team talk about a feeding tube?',o:['Only after she can no longer swallow','Never, because it upsets patients','Early, while breathing is still good enough for a safer procedure','Only if the family asks'],a:2,w:'The discussion is early so that she can choose, and because the procedure carries more risk as breathing weakens. A tube does not mean that she must stop eating for pleasure.'},
 {q:'What do you say about hard strengthening exercises?',o:['Exercise to exhaustion three times a day','Avoid exhausting programmes. Save effort for meals and discuss the evidence with the team','They reverse ALS','They replace nutrition support'],a:1,w:'ALS is progressive, and fatigue makes swallowing worse. Compensations, texture changes and energy saving come first. Evidence for exercise is still limited.'}],
 s:[['Swallowing care in ALS, 2023',P+'PMC12352545/']]},
{t:'After the breathing tube',who:'Mr. Omar, 45, extubated yesterday after nine days',steps:[
 ['History','He was ventilated for severe pneumonia. His voice is breathy and weak. The team asks whether he can start eating.'],
 {q:'Which part of the history raises the most concern?',o:['Nine days of intubation','His age','That he is hungry','That he is male'],a:0,w:'Long intubation can injure the larynx and reduce sensation. Dysphagia after extubation is common, and it may be silent.'},
 {q:'Which study answers the most questions at his bedside?',o:['A chest X-ray','FEES','A hearing test','A blood count'],a:1,w:'FEES shows vocal fold movement, swelling, secretions and swallowing without moving him from intensive care.'},
 ['Instrumental study','The examiner first looks without food, then gives ice chips and measured liquids. The examiner sees swelling at the back of the larynx, one vocal fold that does not move, and pooled secretions. Thin liquid reaches the vocal folds and stays there.'],
 {q:'What is the score for the thin liquid?',o:['3','4','5','8'],a:2,w:'It touched the vocal folds and was not ejected, but it did not pass below them. That is 5.'},
 {q:'Who else must know about these findings?',o:['Nobody, they are normal','Only the kitchen','The ENT doctor and the intensive care team','Only the family'],a:2,w:'A vocal fold that does not move needs an ENT opinion. Repeat the swallowing study soon, because many patients improve within days.'}],
 s:[['FEES position paper, RCSLT','https://www.rcslt.org/wp-content/uploads/2020/06/2505_FEES_position_paper_update.pdf']]},
{t:'A baby who coughs on the bottle',who:'Lina, 7 weeks old, born at term',steps:[
 ['History','Lina coughs and sometimes stops breathing for a moment during bottle feeds. She feeds well for two minutes, then milk spills from her mouth. Her weight gain is slow.'],
 {q:'What do you do first?',o:['Add cereal to the bottle','Watch a whole feed: position, nipple flow, breathing, colour and pacing','Wait until she is six months old','Stop all feeding by mouth at home'],a:1,w:'Suck, swallow and breathing must work together. Watching a real feed shows when they fall apart. Pauses in breathing also need a doctor’s review without delay.'},
 ['Feeding observation','The examiner watches a full feed and counts sucks and breaths. The examiner sees long runs of sucking without a breath, spread fingers and milk loss. The nipple is a fast-flow type.'],
 {q:'What is the most reasonable first change to try?',o:['A slower nipple, side-lying position and paced pauses','A faster nipple to finish sooner','Thickener bought from the pharmacy','Laying her flat on her back to feed'],a:0,w:'These changes slow the flow and give her time to breathe. Thickeners in infants carry risks and need a medical decision, usually after an instrumental study.'},
 {q:'She still coughs after these changes. What next?',o:['Accept it as normal','Refer for videofluoroscopy or FEES with a pediatric team','Repeat the same plan for three months','Start solid food'],a:1,w:'Signs that continue call for an instrumental study, which shows whether she aspirates and which flow or position is safe.'}],
 s:[['Feeding assessment tools for children: scoping review, 2024',P+'PMC11764129/']]}];
const el=SwUI.el;
function list(root){root.replaceChildren(el('h2','','Practice cases'),el('p','lead2','Six invented patients. Read each step, answer, and see why. The next step opens after you answer.'));
 const g=el('div','cgrid');C.forEach((c,i)=>{const b=el('button','ccard');b.append(el('h3','',c.t),el('p','',c.who),el('span','meta',c.steps.filter(s=>s.q).length+' questions'));b.onclick=()=>open(root,i);g.append(b)});root.append(g)}
function open(root,n){const c=C[n];let i=0,ok=0,tot=0;root.replaceChildren();
 const back=el('button','btn2','All cases');back.onclick=()=>list(root);const h=el('h2','',c.t);h.tabIndex=-1;root.append(back,h,el('p','lead2',c.who+'. Invented for teaching.'));
 const box=el('div','case');root.append(box);h.focus({preventScroll:true});scrollTo({top:0});
 const go=()=>{while(i<c.steps.length){const s=c.steps[i++];
   if(Array.isArray(s)){const d=el('div','find');d.append(el('h3','',s[0]),el('p','',s[1]));box.append(d);continue}
   tot++;const f=el('div','quiz');f.append(el('h3','',s.q));const fb=el('div');fb.setAttribute('aria-live','polite');
   const ord=s.o.map((o,k)=>[/^\d$/.test(o)?k:Math.random()*9,k]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);ord.forEach(k=>{const o=s.o[k],b=el('button','ans',o);b.onclick=()=>{f.querySelectorAll('.ans').forEach((x,j)=>{x.disabled=true;if(ord[j]===s.a)x.classList.add('right')});if(k===s.a)ok++;else b.classList.add('wrong');
     const p=el('p','whyp');p.append(el('b','',k===s.a?'Correct. ':'Not the best answer. '),s.w);fb.append(p);go()};f.append(b)});
   f.append(fb);box.append(f);return}
  const e=el('div','note');e.append(el('h3','','You answered '+ok+' of '+tot+' correctly'));const p=el('p','','Read more: ');c.s.forEach((x,j)=>{const a=el('a','',x[0]);a.href=x[1];a.target='_blank';a.rel='noopener';p.append(j?', ':'',a)});e.append(p);
  const again=el('button','btn2','Try again'),nx=el('button','btn1','Next case');again.onclick=()=>open(root,n);nx.onclick=()=>open(root,(n+1)%C.length);const r=el('div','ctl');r.append(nx,again);e.append(r);box.append(e)};
 go()}
return{mount:list,leave(){},_data:C}
})();
