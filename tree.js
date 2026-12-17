{
const KA='https://www.khanacademy.org';
const ERAS=['Pre-K','Kindergarten','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12','College intro','University','Advanced university','Graduate & pro'];
const LANES=[
 ['early','Foundations','#ffd166'],
 ['math','Math','#4f8cff'],
 ['mtrack','Math skill tracks','#8fb1ff'],
 ['stats','Statistics','#a98bff'],
 ['cs','Computing','#35dcc4'],
 ['phys','Physics & engineering','#ff8a3d'],
 ['chem','Chemistry','#ff5d8f'],
 ['bio','Biology & health','#5edb6f'],
 ['earth','Earth, space & environment','#43bfff'],
 ['econ','Economics & finance','#f2c94c'],
 ['hist','History & civics','#d99b6c'],
 ['arts','Arts & music','#e07cff'],
 ['ela','Reading & writing','#ff7b6b'],
 ['life','Life skills','#a6e86f'],
 ['test','Test prep','#c3cbe0']];
const IM='IM v.360 aligned',EU='Eureka Math/EngageNY',E2='Eureka Math Squared',ES='Essentials',GR='Get ready course';
// [id, lane, earliest era, title, path, required, alternative route, other versions]
const D=[
['kids','early',0,'Khan Academy Kids','/kids','','',[]],
['early','early',1,'Early math review','/math/early-math','kids','',[]],
['sci','early',4,'Hands-on science activities','/science/science-activities','ela2','',[]],

['k','math',1,'Kindergarten math','/math/cc-kindergarten-math','kids','',[]],
['g1','math',2,'1st grade math','/math/cc-1st-grade-math','k','',[]],
['g2','math',3,'2nd grade math','/math/cc-2nd-grade-math','g1','',[]],
['g3','math',4,'3rd grade math','/math/cc-third-grade-math','g2','',[[IM,'/math/3rd-grade-illustrative-mathematics'],[EU,'/math/3rd-engage-ny'],[E2,'/math/3rd-grade-math-eureka-squared-aligned'],[ES,'/math/cc-third-grade-math-essentials'],[GR,'/math/get-ready-for-3rd-grade'],['Foundations (Eureka)','/math/3rd-grade-foundations-engageny']]],
['g4','math',5,'4th grade math','/math/cc-fourth-grade-math','g3','',[[IM,'/math/4th-grade-illustrative-mathematics'],[EU,'/math/4th-engage-ny'],[E2,'/math/4th-grade-math-eureka-squared-aligned'],[ES,'/math/cc-fourth-grade-math-essentials'],[GR,'/math/get-ready-for-4th-grade'],['Foundations (Eureka)','/math/4th-grade-foundations-engageny']]],
['g5','math',6,'5th grade math','/math/cc-fifth-grade-math','g4','',[[IM,'/math/5th-grade-illustrative-mathematics'],[EU,'/math/5th-engage-ny'],[E2,'/math/5th-grade-math-eureka-squared-aligned'],[ES,'/math/cc-fifth-grade-math-essentials'],[GR,'/math/get-ready-for-5th-grade'],['Foundations (Eureka)','/math/5th-grade-foundations-engageny']]],
['g6','math',7,'6th grade math','/math/cc-sixth-grade-math','g5','',[[IM,'/math/6th-grade-illustrative-math'],[EU,'/math/6th-engage-ny'],[E2,'/math/6th-grade-math-eureka-squared-aligned'],[ES,'/math/cc-sixth-grade-math-essentials'],[GR,'/math/get-ready-for-6th-grade'],['Foundations (Eureka)','/math/6th-grade-foundations-engageny']]],
['g7','math',8,'7th grade math','/math/cc-seventh-grade-math','g6','',[[IM,'/math/7th-grade-illustrative-math'],[EU,'/math/7th-engage-ny'],[E2,'/math/7th-grade-math-eureka-squared-aligned'],[ES,'/math/cc-seventh-grade-math-essentials'],[GR,'/math/get-ready-for-7th-grade'],['Foundations (Eureka)','/math/7th-grade-foundations-engageny']]],
['g8','math',9,'8th grade math','/math/cc-eighth-grade-math','g7','',[[IM,'/math/8th-grade-illustrative-math'],[EU,'/math/8th-engage-ny'],[E2,'/math/8th-grade-math-eureka-squared-aligned'],[ES,'/math/cc-eighth-grade-math-essentials'],[GR,'/math/get-ready-for-8th-grade'],['Foundations (Eureka)','/math/8th-grade-foundations-engageny']]],
['alg1','math',10,'Algebra 1','/math/algebra','g8','algb',[[IM,'/math/algebra-1-illustrative-math'],[EU,'/math/engageny-alg-1'],[E2,'/math/algebra-1-eureka-squared-aligned'],[ES,'/math/algebra-1-essentials'],[GR,'/math/get-ready-for-algebra-i']]],
['geo','math',11,'High school geometry','/math/geometry','alg1','',[[EU,'/math/engageny-geo'],[ES,'/math/geometry-essentials'],[GR,'/math/get-ready-for-geometry'],['All geometry content','/math/geometry-home']]],
['trig','math',12,'Trigonometry','/math/trigonometry','geo','',[]],
['alg2','math',12,'Algebra 2','/math/algebra2','alg1 geo','im2',[[EU,'/math/engageny-alg2'],[ES,'/math/algebra-2-essentials'],[GR,'/math/get-ready-for-algebra-ii']]],
['precalc','math',13,'Precalculus','/math/precalculus','alg2 trig','im3',[['AP/College Precalculus','/math/ap-precalculus'],[EU,'/math/engageny-precalc'],[ES,'/math/precalculus-essentials'],[GR,'/math/get-ready-for-precalculus']]],
['colalg','math',14,'College algebra','/math/college-algebra','alg2','',[]],
['calc1','math',14,'Calculus 1','/math/calculus-1','precalc','',[['AP/College Calculus AB','/math/ap-calculus-ab'],['Differential calculus','/math/differential-calculus'],['Get ready for AP Calculus','/math/get-ready-for-ap-calc']]],
['calc2','math',15,'Calculus 2','/math/calculus-2','calc1','',[['AP/College Calculus BC','/math/ap-calculus-bc'],['Integral calculus','/math/integral-calculus']]],
['linalg','math',15,'Linear algebra','/math/linear-algebra','precalc','',[]],
['multi','math',16,'Multivariable calculus','/math/multivariable-calculus','calc2 linalg','',[]],
['diffeq','math',16,'Differential equations','/math/differential-equations','calc2 linalg','',[]],

['arith','mtrack',4,'Arithmetic','/math/arithmetic','early','',[['All arithmetic content','/math/arithmetic-home']]],
['bgeo','mtrack',6,'Basic geometry and measurement','/math/basic-geo','arith','',[]],
['prealg','mtrack',7,'Pre-algebra','/math/pre-algebra','arith','',[]],
['algb','mtrack',9,'Algebra basics','/math/algebra-basics','prealg','',[['All algebra content','/math/algebra-home']]],
['im1','mtrack',10,'Integrated math 1','/math/math1','g8','algb',[[IM,'/math/math-1-illustrative-math-aligned']]],
['im2','mtrack',11,'Integrated math 2','/math/math2','im1','',[]],
['im3','mtrack',12,'Integrated math 3','/math/math3','im2','',[]],

['stat','stats',10,'Statistics and probability','/math/statistics-probability','g7 alg1','',[['Statistics essentials','/math/probability']]],
['apstat','stats',13,'AP/College Statistics','/math/ap-statistics','stat','',[[GR,'/math/get-ready-for-ap-statistics']]],

['hoc','cs',5,'Hour of Code','/computing/hour-of-code','g3','',[['Code.org','/computing/code-org']]],
['net','cs',7,'Computers and the Internet','/computing/computers-and-internet','hoc','',[['Computational thinking','/computing/tesda-computational-thinking']]],
['js','cs',9,'Programming: JavaScript and the web','/computing/computer-programming','hoc prealg','',[]],
['py','cs',10,'Intro to computer science: Python','/computing/intro-to-python-fundamentals','hoc g8','',[]],
['ai','cs',10,'AI for education','/college-careers-more/ai-for-education','net safety','',[]],
['pixar','cs',12,'Pixar in a Box','/computing/pixar','js geo','',[]],
['apcsp','cs',12,'AP/College Computer Science Principles','/computing/ap-computer-science-principles','py net','',[]],
['cstheory','cs',14,'Computer science theory','/computing/computer-science','apcsp alg2','',[]],

['msphys','phys',8,'Middle school physics','/science/ms-physics','g6 sci','',[]],
['hsphys','phys',10,'High school physics','/science/highschool-physics','msphys alg1','',[]],
['ap1','phys',13,'AP/College Physics 1','/science/ap-college-physics-1','hsphys trig','',[]],
['ap2','phys',14,'AP/College Physics 2','/science/ap-physics-2','ap1','',[]],
['apc','phys',15,'AP/College Physics C: Mechanics','/science/ap-physics-c-mechanics','ap1 calc1','',[['Physics archive','/science/physics']]],
['ee','phys',15,'Electrical engineering','/science/electrical-engineering','ap2 calc1','',[]],

['mschem','chem',8,'Middle school chemistry','/science/ms-chemistry','g6 sci','',[]],
['hschem','chem',10,'High school chemistry','/science/hs-chemistry','mschem alg1','',[]],
['apchem','chem',13,'AP/College Chemistry','/science/ap-chemistry-beta','hschem alg2','',[['Chemistry archive','/science/chemistry']]],
['orgo','chem',14,'Organic chemistry','/science/organic-chemistry','apchem','',[]],

['msbio','bio',8,'Middle school biology','/science/ms-biology','sci','',[]],
['hsbio','bio',10,'High school biology','/science/hs-bio','msbio mschem','',[['Biology archive','/science/biology']]],
['apbio','bio',13,'AP/College Biology','/science/ap-biology','hsbio hschem stat','',[]],
['health','bio',15,'Health and medicine','/science/health-and-medicine','apbio apchem','',[]],

['mseas','earth',8,'Middle school Earth and space science','/science/middle-school-earth-and-space-science','sci','',[]],
['astro','earth',12,'Cosmology and astronomy','/science/cosmology-and-astronomy','mseas hsphys','',[]],
['climate','earth',11,'OER Project: Climate','/humanities/climate-project','mseas whist','',[]],
['apes','earth',13,'AP/College Environmental Science','/science/ap-college-environmental-science','hsbio hschem mseas','',[]],

['micro','econ',11,'Microeconomics','/economics-finance-domain/microeconomics','alg1','',[]],
['macro','econ',12,'Macroeconomics','/economics-finance-domain/macroeconomics','micro','',[]],
['apmicro','econ',13,'AP/College Microeconomics','/economics-finance-domain/ap-microeconomics','micro','',[]],
['apmacro','econ',13,'AP/College Macroeconomics','/economics-finance-domain/ap-macroeconomics','macro','',[]],
['entre','econ',14,'Entrepreneurship','/college-careers-more/entrepreneurship2','apmicro pfin','',[]],
['fin','econ',15,'Finance and capital markets','/economics-finance-domain/core-finance','apmicro apmacro stat','',[]],

['bighist','hist',8,'Big History (middle school)','/humanities/oer-project-big-history','ela5','',[]],
['whist','hist',10,'World history','/humanities/world-history','bighist','',[]],
['ush','hist',10,'US history','/humanities/us-history','bighist ela7','',[['High school US history (Florida)','/humanities/high-school-us-history-florida']]],
['usgov','hist',11,'US government and civics','/humanities/us-government-and-civics','ush','',[]],
['con','hist',12,'Constitution 101','/humanities/constitution-101','usgov','',[]],
['apush','hist',12,'AP/College US History','/humanities/ap-us-history','ush ela9','',[]],
['apwh','hist',12,'AP/College World History','/humanities/world-history-project-ap','whist ela9','',[['World History Project AP review','/humanities/world-history-project-ap-preview']]],
['apgov','hist',13,'AP/College US Government and Politics','/humanities/ap-us-government-and-politics','usgov','',[]],

['music','arts',5,'Music','/humanities/music','g3','',[]],
['aparth','arts',12,'AP/College Art History','/humanities/ap-art-history','whist','',[]],
['arthist','arts',14,'Special topics in art history','/humanities/special-topics-art-history','aparth','',[]],

['ela2','ela',3,'2nd grade reading and vocabulary','/ela/cc-2nd-reading-vocab','kids','',[]],
['ela3','ela',4,'3rd grade reading and vocabulary','/ela/cc-3rd-reading-vocab','ela2','',[]],
['ela4','ela',5,'4th grade reading and vocab','/ela/4th-grade-reading-and-vocab','ela3','',[]],
['ela5','ela',6,'5th grade reading, grammar and vocab','/ela/5th-grade-reading-and-vocab','ela4','',[]],
['ela6','ela',7,'6th grade reading, grammar and vocab','/ela/new-6th-grade-reading-and-vocabulary','ela5','',[]],
['ela7','ela',8,'7th grade reading, grammar and vocab','/ela/7th-grade-reading-and-vocabulary','ela6','',[]],
['ela8','ela',9,'8th grade reading, grammar and vocab','/ela/8th-grade-reading-and-vocabulary','ela7','',[]],
['ela9','ela',10,'9th grade reading, grammar and vocab','/ela/9th-grade-reading-and-vocabulary','ela8','',[['Indiana version','/ela/9th-grade-reading-vocabulary-indiana']]],
['ela10','ela',11,'10th grade reading, grammar and vocab','/ela/10th-grade-reading-and-vocabulary','ela9','',[['Indiana version','/ela/10th-grade-reading-vocab-indiana']]],
['gram','ela',5,'Grammar overview','/humanities/grammar','ela3','',[]],
['gr56','ela',6,'Grammar: 5th and 6th grade','/ela/5th-and-6th-grade-grammar','gram','',[]],
['gr78','ela',8,'Grammar: 7th and 8th grade','/ela/7th-and-8th-grade-grammar','gr56','',[]],
['gr910','ela',10,'Grammar: 9th and 10th grade','/ela/9th-and-10th-grade-grammar','gr78','',[]],

['grow','life',3,'Growth mindset','/college-careers-more/learnstorm-growth-mindset-activities-us','kids','',[]],
['safety','life',5,'Internet safety','/college-careers-more/internet-safety','ela3','',[]],
['social','life',8,'Social media literacy','/college-careers-more/social-media-challenges-and-opportunities','safety','',[]],
['finlit','life',9,'Financial literacy','/college-careers-more/financial-literacy','g6','',[['Texas (TEKS)','/economics-finance-domain/financial-literacy-tx-teks'],['Virginia','/economics-finance-domain/economics-personal-finance-va'],['Florida (B.E.S.T.)','/economics-finance-domain/personal-finance-and-money-management-fl-b-e-s-t'],['Indiana','/economics-finance-domain/personal-financial-responsibility-in'],['Financial mathematics (TX)','/math/financial-mathematics-tx-teks']]],
['crit','life',10,'Critical thinking with metacognition','/college-careers-more/critical-thinking-metacognition','grow ela8','',[]],
['career','life',10,'Career exploration','/college-careers-more/career-exploration','grow','',[['Careers','/college-careers-more/career-content']]],
['pfin','life',12,'Personal finance','/college-careers-more/personal-finance','finlit alg1','',[]],
['coll','life',12,'College admissions','/college-careers-more/college-admissions','career','',[]],

['pisa','test',10,'PISA practice','/test-prep/oecd-pisa','g8 ela9','',[['About the PISA practice program','/test-prep/about-the-pisa-practice-program']]],
['gsatm','test',12,'Get ready for SAT prep: Math','/test-prep/get-ready-for-sat-prep-math','alg1 geo','',[]],
['gsatr','test',12,'Get ready for SAT prep: Reading and Writing','/test-prep/get-ready-for-sat-prep-reading-and-writing','ela10 gr910','',[]],
['satm','test',13,'SAT Math','/test-prep/v2-sat-math','gsatm alg2','',[]],
['satr','test',13,'SAT Reading and Writing','/test-prep/sat-reading-and-writing','gsatr','',[]],
['lsat','test',16,'LSAT','/test-prep/lsat-prep','crit satr','',[]],
['mcat','test',16,'MCAT','/test-prep/mcat','health orgo ap2 apstat','',[]]
];

// left-to-right placement of subjects as the tree fans out: humanities left, sciences right, math up the middle
const LW={arts:-6,mind:-5.5,hist:-5,ela:-4,life:-3,test:-2,econ:-1.2,early:0,math:0,mtrack:.9,stats:1.6,cs:2.6,phys:3.6,chem:4.6,bio:5.6,earth:6.6};

const sp=s=>s?s.split(' '):[];
const N={};let ORDER=[];
D.forEach(([id,lane,min,title,path,req,alt,also])=>{N[id]={id,lane,min,title,url:KA+path,reqAll:sp(req),req:[],also:also.map(([l,p])=>[l,KA+p]),kids:[],ov:[]}});
const KHAN=D.map(d=>d[0]);
// optional add-on layers from other providers (addons.js), each one switchable
const AD=self.KTT_ADDONS||{providers:[],lanes:[],courses:[]};
const PROV={};AD.providers.forEach(([k,name,short,base,color])=>PROV[k]={k,name,short,base,color,ids:[]});
AD.lanes.forEach(l=>LANES.push(l));
AD.courses.forEach(([id,p,lane,title,path,req,cost,ov,by])=>{N[id]={id,lane,min:p==='cc'?0:14,title,url:PROV[p].base+path,reqAll:sp(req),req:[],also:[],kids:[],prov:p,cost,ovAll:sp(ov),ov:[],by};PROV[p].ids.push(id)});
Object.values(N).forEach(n=>n.reqAll.concat(n.ovAll||[]).forEach(p=>{if(!N[p])throw new Error('missing '+p)}));
// overlaps work both ways
Object.values(N).forEach(n=>n.ovSet=new Set(n.ovAll||[]));
Object.values(N).forEach(n=>n.ovSet.forEach(o=>N[o].ovSet.add(n.id)));
// how each overlap relates (addons.js ranks): REL[a][b] says what b is to a, and COV[a] holds what finishing a also completes
const REL={},COV={};Object.keys(N).forEach(id=>{REL[id]={};COV[id]=new Set()});
(AD.ranks||[]).join(' ').split(/\s+/).filter(Boolean).forEach(r=>{const m=r.match(/^([\w]+)([>=~])([\w]+)$/);
 if(!m||!N[m[1]]||!N[m[3]]||!N[m[1]].ovSet.has(m[3]))throw new Error('bad rank '+r);const [,a,t,b]=m;
 if(t==='>'){REL[a][b]='easier';REL[b][a]='deeper';COV[a].add(b)}
 else if(t==='='){REL[a][b]=REL[b][a]='same';COV[a].add(b);COV[b].add(a)}
 else REL[a][b]=REL[b][a]='loose'});
const relOf=(a,b)=>REL[a][b]||'loose';
let addOn={};try{addOn=JSON.parse(localStorage.getItem('kaTechTree.addons')||'{}')||{}}catch(e){}
const provOn=k=>addOn[k]!==false;
const LC={};LANES.forEach(([k,,c])=>LC[k]=c);
const laneName=k=>LANES.find(l=>l[0]===k)[1];
const eraName=l=>l<ERAS.length?ERAS[l]:'Research level';
const lev=n=>{if(n.lv!=null)return n.lv;let c=n.min;n.req.forEach(p=>{c=Math.max(c,lev(N[p])+1)});return n.lv=c};
// what a course costs, in a short tag for the node and a full sentence for the panel
const COST={
 free:()=>['Free','free','Free and open: lecture notes, videos and problem sets with no sign-up. Materials only, so there is no certificate or grading.'],
 audit:p=>['Free to audit','part',`Free to audit on edX (audit access can be time-limited). The verified certificate is paid${p?`: $${p}`:''}.`],
 flfree:()=>['Free','free','Free on FutureLearn: the university is paying for full access and a digital certificate for everyone who joins.'],
 fllim:(w,p)=>['Free, limited','part',`Free to join with limited access (${w} weeks). Paying $${p} buys the full course and certificate, or it comes with a FutureLearn Unlimited subscription.`],
 flsub:p=>['Paid','paid',`Paid: part of a FutureLearn ExpertTrack at $${p} a month after a short free trial.`],
 ccfree:()=>['Free','free','Free course on Codecademy (needs a free account). The certificate of completion needs a paid Plus or Pro plan.'],
 ccpro:()=>['Paid','paid','Paid: needs a Codecademy Plus or Pro subscription.']};
const costOf=n=>{const [k,...a]=n.cost.split(':');return COST[k](...a)};
// skills: units and exercises per course, loaded from skills.json beside the page
let SK=null;const LVN=['Not started','Attempted','Familiar','Proficient','Mastered'],PTS=[0,0,50,80,100];
let lvl={};try{lvl=JSON.parse(localStorage.getItem('kaTechTree.skills')||'{}')}catch(e){}
const saveLv=()=>{try{localStorage.setItem('kaTechTree.skills',JSON.stringify(lvl))}catch(e){}};
const exInfo=i=>{const e=SK.ex[i];return typeof e==='string'?[e.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),e]:e};
const unitsOf=n=>!n.prov&&SK&&SK.c[n.url.slice(KA.length)]||[];
const skillsOf=n=>unitsOf(n).flatMap(u=>u[2]);
const pct=ids=>{if(!ids.length)return null;let s=0;ids.forEach(i=>{s+=PTS[lvl[exInfo(i)[0]]||0]});return Math.round(s/ids.length)};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wrap=(t,max)=>{const w=t.split(' '),L=[];let cur='';w.forEach(x=>{if((cur+' '+x).trim().length>max&&cur){L.push(cur);cur=x}else cur=(cur+' '+x).trim()});L.push(cur);if(L.length>2){L.length=2;L[1]=L[1].slice(0,max-1)+'…'}return L};

// layout: one row per difficulty level, root at bottom centre, rows fan out upward.
// A crowded level is staggered into several bands so it doesn't get absurdly wide.
const NW=168,NH=58,SPX=184,ROWH=128,BAND=84,MAXROW=34;
const svg=document.getElementById('svg'),world=document.getElementById('world'),lvEl=document.getElementById('levels');
let usedLv=[],rowOf={},lvMid={},MINX=0,MAXX=0,MINY=0,MAXY=0,nodeEl={},edges=[],lvDivs=[],ovG=null;
const edgePath=(a,b)=>{const x1=a.cx,y1=a.y,x2=b.cx,y2=b.y+NH,dy=Math.max(30,(y1-y2)*.5);return`M${x1} ${y1}C${x1} ${y1-dy} ${x2} ${y2+dy} ${x2} ${y2}`};
const build=()=>{
 ORDER=KHAN.concat(...Object.values(PROV).filter(p=>provOn(p.k)).map(p=>p.ids));
 const on=new Set(ORDER);
 // a prerequisite in a switched-off layer is replaced by its own prerequisites
 const eff=id=>N[id].reqAll.flatMap(p=>on.has(p)?[p]:eff(p));
 ORDER.forEach(id=>{const n=N[id];n.req=[...new Set(eff(id))];n.kids=[];n.ov=[...n.ovSet].filter(o=>on.has(o));n.lv=null});
 ORDER.forEach(id=>N[id].req.forEach(p=>N[p].kids.push(id)));
 ORDER.forEach(id=>lev(N[id]));
 usedLv=[...new Set(ORDER.map(id=>N[id].lv))].sort((a,b)=>a-b);
 rowOf={};usedLv.forEach((l,i)=>rowOf[l]=i);
 let base=0;
 usedLv.forEach(l=>{
  const row=ORDER.filter(id=>N[id].lv===l).map(id=>N[id]),nb=Math.ceil(row.length/MAXROW),gap=SPX/nb;
  row.forEach(n=>{const ps=n.req.map(p=>N[p].cx);const bar=ps.length?ps.reduce((a,b)=>a+b,0)/ps.length:0;
   n.tgt=n.req.length?bar*.5+LW[n.lane]*SPX*.62:0});
  row.sort((a,b)=>a.tgt-b.tgt);
  // pack left to right without overlap (bands interleave, so neighbours in one band stay a full slot apart), then recentre
  let x=-1e9;row.forEach(n=>{n.cx=Math.max(n.tgt,x+gap);x=n.cx});
  const shift=row.reduce((s,n)=>s+(n.tgt-n.cx),0)/row.length;row.forEach(n=>{n.cx+=shift});
  row.forEach((n,i)=>{n.y=base-(i%nb)*BAND});
  lvMid[l]=base-(nb-1)*BAND/2+NH/2;
  base-=ROWH+(nb-1)*BAND});
 const xs=ORDER.map(id=>N[id].cx),ys=ORDER.map(id=>N[id].y);
 MINX=Math.min(...xs)-NW/2-40;MAXX=Math.max(...xs)+NW/2+40;MINY=Math.min(...ys)-40;MAXY=NH+40;
 // draw
 let h='';
 usedLv.forEach(l=>{const y=lvMid[l];h+=`<line x1="${MINX-2000}" x2="${MAXX+2000}" y1="${y}" y2="${y}" stroke="#ffffff" stroke-opacity=".045" stroke-dasharray="2 8"/>`});
 ORDER.forEach(id=>{const n=N[id];n.req.forEach(p=>{h+=`<path class="edge" data-a="${p}" data-b="${id}" stroke="${LC[N[p].lane]}" d="${edgePath(N[p],n)}"/>`})});
 h+='<g id="ovg"></g>';
 ORDER.forEach(id=>{const n=N[id],c=LC[n.lane],P=n.prov&&PROV[n.prov],L=wrap(n.title,n.ov.length?18:20),ty=L.length>1?20:27,ct=P&&costOf(n);
  h+=`<g class="node${P?' addon':''}" tabindex="0" role="button" aria-label="${esc(n.title)}${P?`, ${esc(P.name)}, ${esc(ct[0])}`:''}" data-id="${id}" transform="translate(${n.cx-NW/2},${n.y})">
<rect class="ring" x="-4" y="-4" width="${NW+8}" height="${NH+8}" rx="13"/>
<rect class="box" width="${NW}" height="${NH}" rx="10" stroke="${c}"${P?' stroke-dasharray="7 4"':''}/>
<rect x="0" y="0" width="6" height="${NH}" rx="3" fill="${P?P.color:c}"/>
${L.map((l,i)=>`<text class="t" x="14" y="${ty+i*16}">${esc(l)}</text>`).join('')}
<text class="lv" x="14" y="${NH-8}">${P?`${esc(P.short)} · <tspan class="c-${ct[1]}">${esc(ct[0])}</tspan>`:esc(laneName(n.lane))}</text>
${n.ov.length?`<g class="ovb"><title>Overlaps with ${n.ov.length} other course${n.ov.length>1?'s':''}</title><circle cx="${NW-13}" cy="13" r="9"/><path d="M${NW-18} 10.5h9l-2.5-2.5M${NW-8} 15.5h-9l2.5 2.5"/></g>`:''}
<g class="tick" data-tick="${id}"><circle cx="${NW-14}" cy="${NH-15}" r="9"/><path d="M${NW-18.5} ${NH-15}l3 3.2 5.5-6.4"/></g>
<rect class="mbar" x="6" y="${NH-3}" width="0" height="3" data-m="${id}"/>
<path class="lock" d="M${NW-19} ${NH-16}h10v8h-10zM${NW-17} ${NH-16}v-3a3 3 0 0 1 6 0v3"/>
</g>`});
 world.innerHTML=h;
 nodeEl={};world.querySelectorAll('.node').forEach(g=>nodeEl[g.dataset.id]=g);
 edges=[...world.querySelectorAll('.edge')];ovG=document.getElementById('ovg');
 lvEl.innerHTML=usedLv.map((l,i)=>`<div class="lvl"><b>Level ${i+1}</b><span>${esc(eraName(l))}</span></div>`).join('');
 lvDivs=[...lvEl.children]};
build();

// overlays
const keyLanes=()=>{document.getElementById('subjects').innerHTML=LANES.filter(([k])=>ORDER.some(id=>N[id].lane===k)).map(([k,name,c])=>`<span><span class="dot" style="background:${c};margin-right:6px"></span>${esc(name)}</span>`).join('')};keyLanes();
const key=document.getElementById('key');if(innerWidth>700)key.open=false;

// state: a course counts as complete only if its prerequisites are complete too
// done holds the courses you ticked. cred holds courses that count as complete because a deeper (or
// same-depth) version is done: they are worked out from done every time, never saved, so your own
// ticks and Khan sync data stay exactly as they were.
const done=new Set();let cred=new Map();
const recred=()=>{cred=new Map();done.forEach(src=>{const st=[src];while(st.length){COV[st.pop()].forEach(c=>{if(!done.has(c)&&!cred.has(c)){cred.set(c,src);st.push(c)}})}})};
const has=id=>done.has(id)||cred.has(id);
const ready=n=>n.req.every(has);
const status=id=>has(id)?'learned':ready(N[id])?'avail':'locked';
// drop ticks whose prerequisites are no longer complete, repeating until nothing else falls away
const prune=()=>{const lost=[];let ch=true;while(ch){ch=false;recred();ORDER.forEach(id=>{if(done.has(id)&&!ready(N[id])){done.delete(id);lost.push(id);ch=true}})}return lost};
// ticks on courses in a switched-off layer are kept, so they come back when the layer does
const restore=list=>{const want=new Set(list),on=new Set(ORDER);list.forEach(id=>{if(N[id]&&!on.has(id))done.add(id)});
 let ch=true;while(ch){ch=false;recred();ORDER.forEach(id=>{if(want.has(id)&&!done.has(id)&&ready(N[id])){done.add(id);ch=true}})}recred()};
try{restore(JSON.parse(localStorage.getItem('kaTechTree.learned')||'[]'))}catch(e){}
const hd=window.claude?.hot?.data;if(hd&&Array.isArray(hd.learned)){done.clear();restore(hd.learned)}
window.claude?.hot?.snapshot?.(()=>({learned:[...done]}));
const save=()=>{try{localStorage.setItem('kaTechTree.learned',JSON.stringify([...done]))}catch(e){}};
const paint=()=>{ORDER.forEach(id=>{const g=nodeEl[id];g.classList.remove('learned','avail','locked');g.classList.add(status(id));g.classList.toggle('cred',cred.has(id))});
 edges.forEach(e=>e.classList.toggle('done',has(e.dataset.a)&&has(e.dataset.b)));
 if(SK)world.querySelectorAll('.mbar').forEach(r=>{const p=pct(skillsOf(N[r.dataset.m]));r.setAttribute('width',p?((NW-12)*p/100).toFixed(1):0)});
 const nc=ORDER.filter(i=>cred.has(i)).length;
 document.getElementById('prog').textContent=`${ORDER.filter(has).length} / ${ORDER.length} complete`+(nc?` (${nc} covered)`:'')};
const toastEl=document.getElementById('toast');let tt=0;
const toast=(msg,warn)=>{toastEl.textContent=msg;toastEl.classList.toggle('warn',!!warn);toastEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toastEl.hidden=true,3800)};
const names=ids=>ids.length<=3?ids.map(i=>N[i].title).join(', '):ids.slice(0,3).map(i=>N[i].title).join(', ')+` and ${ids.length-3} more`;
const desc=id=>{const out=new Set(),st=[id];while(st.length){N[st.pop()].kids.forEach(c=>{if(!out.has(c)){out.add(c);st.push(c)}})}return out};
const anc=id=>{const out=new Set(),st=[id];while(st.length){N[st.pop()].req.forEach(p=>{if(!out.has(p)){out.add(p);st.push(p)}})}return out};
const toggle=id=>{const n=N[id];
 if(done.has(id)){const hadCred=new Set(cred.keys());done.delete(id);const lost=prune(),un=[...hadCred].filter(c=>!has(c)&&ORDER.includes(c));
  const bits=[];if(lost.length)bits.push(`${lost.length} ticked course${lost.length>1?'s':''} that built on it`);if(un.length)bits.push(`${un.length} course${un.length>1?'s':''} it covered`);
  toast(`Unticked ${n.title}`+(bits.length?`, plus ${bits.join(' and ')}`:'')+(cred.has(id)?`. It still counts as complete because ${N[cred.get(id)].title} covers it`:''),true)}
 else if(cred.has(id)){toast(`${n.title} already counts as complete because you finished ${N[cred.get(id)].title}`);return}
 else if(!ready(n)){const miss=n.req.filter(p=>!has(p));toast(`Locked. Finish ${names(miss)} first`,true);return}
 else{const before=new Set(ORDER.filter(i=>status(i)==='avail')),hadCred=new Set(cred.keys());done.add(id);recred();
  const cov=ORDER.filter(c=>cred.has(c)&&!hadCred.has(c));
  const fresh=ORDER.filter(k=>!before.has(k)&&status(k)==='avail');
  toast(`${n.title} complete`+(cov.length?`. Also counts for ${names(cov)}`:'')+(fresh.length?`. Unlocked: ${names(fresh)}`:n.kids.length&&!cov.length?`. ${n.kids.length} course${n.kids.length>1?'s':''} still need other prerequisites`:''))}
 save();paint();if(selected)showPanel(selected)};

// view
const stage=document.getElementById('stage');
let k=.85,tx=0,ty=0;
// The view is kept on the tree: you can't zoom out past the whole tree, and you can't pan
// past its edges. When the tree is narrower (or shorter) than the screen it stays centred.
const box=()=>{const W=stage.clientWidth,H=stage.clientHeight,m=W<=700,open=!panel.hidden;
 return{W,H,L:m?78:116,R:W-10,T:10,B:H-10,pr:open&&!m?402:0,pb:open&&m?H*.58:0}};
const fitK=()=>{const b=box();return Math.min(2.2,(b.R-b.L)/(MAXX-MINX),(b.B-b.T)/(MAXY-MINY))};
const clampAxis=(t,lo,hi,a,z,slack)=>{const w=(hi-lo)*z;if(w<=a.hi-a.lo)return (a.lo+a.hi)/2-(lo+hi)/2*z;
 return Math.min(a.lo-lo*z,Math.max(a.hi-slack-hi*z,t))};
const clampT=(z,x,y)=>{const b=box();return[clampAxis(x,MINX,MAXX,{lo:b.L,hi:b.R},z,b.pr),clampAxis(y,MINY,MAXY,{lo:b.T,hi:b.B},z,b.pb)]};
const apply=()=>{[tx,ty]=clampT(k,tx,ty);world.setAttribute('transform',`translate(${tx},${ty}) scale(${k})`);
 usedLv.forEach((l,i)=>{lvDivs[i].style.top=(ty+lvMid[l]*k)+'px'})};
const clampK=v=>Math.min(2.2,Math.max(fitK(),v));
const zoomAt=(mx,my,nk)=>{nk=clampK(nk);tx=mx-(mx-tx)*nk/k;ty=my-(my-ty)*nk/k;k=nk;apply()};
let anim=0;
const glide=(nk,gx,gy)=>{nk=clampK(nk);[gx,gy]=clampT(nk,gx,gy);const s={k,tx,ty},t0=performance.now();cancelAnimationFrame(anim);
 const step=t=>{const p=Math.min(1,(t-t0)/300),e=1-(1-p)**3;k=s.k+(nk-s.k)*e;tx=s.tx+(gx-s.tx)*e;ty=s.ty+(gy-s.ty)*e;apply();if(p<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)};
const fitAll=()=>glide(fitK(),0,0); // clampT centres the whole tree at fit scale
const home=()=>{const W=stage.clientWidth,H=stage.clientHeight,nk=W<=700?.62:.85;glide(nk,W/2,H-24-(NH+14)*nk)};
const centerOn=id=>{const n=N[id],W=stage.clientWidth,H=stage.clientHeight,pw=W>700&&!panel.hidden?360:0,oy=W<=700&&!panel.hidden?H*.28:0,nk=Math.max(k,.85);
 glide(nk,(W-pw)/2-n.cx*nk,(H/2-oy)-(n.y+NH/2)*nk)};

// highlight: a clicked course locks its route; hovering only previews when nothing is locked
let selected=null,hovered=null;
const focus=id=>{ORDER.forEach(i=>nodeEl[i].classList.remove('anc','desc','me','ovl'));edges.forEach(e=>e.classList.remove('anc','desc'));ovG.innerHTML='';
 if(!id){svg.classList.remove('focus');return}
 // dashed amber links to courses that cover much the same material
 const n=N[id];n.ov.forEach(o=>{nodeEl[o].classList.add('ovl');const m=N[o];ovG.insertAdjacentHTML('beforeend',`<line class="ovline" x1="${n.cx}" y1="${n.y+NH/2}" x2="${m.cx}" y2="${m.y+NH/2}"/>`)});
 svg.classList.add('focus');const A=anc(id),Dd=desc(id);
 A.forEach(i=>nodeEl[i].classList.add('anc'));Dd.forEach(i=>nodeEl[i].classList.add('desc'));nodeEl[id].classList.add('me');
 edges.forEach(e=>{const a=e.dataset.a,b=e.dataset.b;if(A.has(a)&&(A.has(b)||b===id))e.classList.add('anc');else if((Dd.has(a)||a===id)&&Dd.has(b))e.classList.add('desc')})};

// panel
const panel=document.getElementById('panel');
const chip=(id,cls)=>{const P=N[id].prov&&PROV[N[id].prov];return `<button class="chip ${has(id)?'ok':cls}" data-go="${id}">${has(id)?'✓ ':''}${esc(N[id].title)}<small>${P?esc(P.short):'Khan'}${cred.has(id)?' · covered':''}</small></button>`};
// overlaps grouped by how they compare, so it's clear which one to pick and which counts for which
const OVG=[['deeper','Goes deeper','Harder and covers more. Finishing it also completes this course. Good if you already know the basics.'],
 ['same','About the same depth','Finishing either one completes the other, so you only need one.'],
 ['easier','Easier version','A gentler start that covers less. Finishing this course also completes it, but it does not count towards this one.'],
 ['loose','Related, counted separately','Same subject from a different angle. Some material is shared, but each is ticked on its own.']];
const ovHtml=n=>{if(!n.ov.length)return '';
 return `<h3>Overlaps with</h3><div class="need" style="margin:0 0 4px">These cover much of the same material. New to the subject? Start with an easier one. Already know it? Go straight to a deeper one.</div>`+
 OVG.map(([r,h,t])=>{const ids=n.ov.filter(o=>relOf(n.id,o)===r);return ids.length?`<div class="ovgrp r-${r}"><b>${h}</b><span>${t}</span><div class="chips">${ids.map(o=>chip(o,'ov')).join('')}</div></div>`:''}).join('')};
const showPanel=id=>{const openU=[...panel.querySelectorAll('details.unit[open] .uh span')].map(x=>x.textContent),sc=panel.scrollTop;const n=N[id],st=status(id),A=anc(id),miss=n.req.filter(p=>!has(p)),P=n.prov&&PROV[n.prov],ct=P&&costOf(n);
 panel.innerHTML=`<button class="close" data-close aria-label="Close">✕</button>
${P?`<div class="meta"><span class="dot" style="background:${P.color}"></span><b style="color:var(--ink)">${esc(P.name)}</b>${n.by?` · ${esc(n.by)}`:''}</div>`:''}
<div class="meta"><span class="dot" style="background:${LC[n.lane]}"></span>${esc(laneName(n.lane))} · Level ${rowOf[n.lv]+1} (${esc(eraName(n.lv))})</div>
<h2>${esc(n.title)}</h2>
<div class="meta"><span class="status" style="color:${st==='learned'?'var(--ok)':st==='avail'?'var(--cyan)':'var(--mut)'}">${cred.has(id)?'Complete (covered)':st==='learned'?'Complete':st==='avail'?'Ready to start':'Locked'}</span>${A.size?`<span>${A.size} course${A.size>1?'s':''} in its full prerequisite chain</span>`:'<span>The starting point</span>'}</div>
${P?`<div class="cost c-${ct[1]}"><b>${esc(ct[0])}</b> ${esc(ct[2])}</div>`:''}
<div class="acts"><a class="btn go" href="${n.url}" target="_blank" rel="noopener">Open on ${P?esc(P.name):'Khan Academy'} ↗</a><button class="btn learn ${has(id)?'on':''}" data-learn="${id}" ${st==='locked'||cred.has(id)?'disabled':''}>${done.has(id)?'✓ Complete':cred.has(id)?'✓ Covered':'Mark complete'}</button></div>
${cred.has(id)?`<div class="covd">Counts as complete because you finished <button class="lnk" data-go="${cred.get(id)}">${esc(N[cred.get(id)].title)}</button>, which covers this course. Untick that one and this goes back to how it was.</div>`:''}
${st==='locked'?`<div class="need">Unlocks after you complete ${miss.length} more prerequisite${miss.length>1?'s':''}.</div>`:''}
${n.req.length?`<h3>Requires (${n.req.length-miss.length} of ${n.req.length} complete)</h3><div class="chips">${n.req.map(p=>chip(p,'gold')).join('')}</div>`:''}
${n.kids.length?`<h3>Unlocks</h3><div class="chips">${n.kids.map(c=>chip(c,'cy')).join('')}</div>`:''}
${ovHtml(n)}
${skillsHtml(n)}
${n.also.length?`<h3>Other versions of this course</h3><div class="links">${n.also.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>`:''}`;
 panel.hidden=false;panel.querySelectorAll('details.unit').forEach(d=>{if(openU.includes(d.querySelector('.uh span').textContent))d.open=true});panel.scrollTop=sc};
const sqs=ids=>ids.map(i=>`<i class="q l${lvl[exInfo(i)[0]]||0}"></i>`).join('');
const crs=n=>n.url.slice(KA.length);
const qtOf=(n,u)=>{const t=SK.t&&SK.t[crs(n)];return t&&t.u[u]||[]};
const qkey=(n,u,rel)=>'q:'+crs(n)+'/'+u+'/'+rel;
const row=(key,title,href,tag)=>{const l=lvl[key]||0;return `<div class="row"><button class="q l${l}${tag?' t':''}" data-sk="${esc(key)}" title="${LVN[l]}. Click to change" aria-label="${esc(title)}: ${LVN[l]}">${tag||''}</button><a href="${href}" target="_blank" rel="noopener">${esc(title)}</a><span>${LVN[l]}</span></div>`};
const skillsHtml=n=>{if(!SK)return '';const us=unitsOf(n);if(!us.length)return '';
 const all=us.flatMap(u=>u[2]),p=pct(all),t=SK.t&&SK.t[crs(n)],cc=t&&t.cc;
 return `<h3>Skills${all.length?` · ${p}% course mastery`:''}</h3>${all.length?`<div class="bar"><i style="width:${p}%"></i></div>`:''}
${cc?`<div class="unit cc"><div class="rows" style="padding-top:8px">${row('q:'+crs(n)+'/'+cc[0],'Course challenge: '+n.title,n.url+'/'+cc[0],'C')}</div></div>`:''}
<div class="sk">${us.map(([us_,ut,ids])=>{const up=pct(ids),qt=qtOf(n,us_);
  return `<details class="unit"><summary><div class="uh"><span>${esc(ut)}</span><small>${ids.length?`${up}% · ${ids.length} skills`:'videos & articles'}${qt.length?` · ${qt.length} quiz${qt.length>1?'zes & tests':'/test'}`:''}</small></div>${ids.length||qt.length?`<div class="sq">${sqs(ids)}${qt.length?'<i class="gap"></i>':''}${qt.map(([r,,ty])=>`<i class="q l${lvl[qkey(n,us_,r)]||0} t">${ty===2?'T':'Q'}</i>`).join('')}</div>`:''}</summary><div class="rows"><a class="ulink" href="${n.url}/${us_}" target="_blank" rel="noopener">Open unit on Khan Academy ↗</a>${ids.map(i=>{const [sl,tt]=exInfo(i);return row(sl,tt,`${KA}/e/${encodeURIComponent(sl)}`)}).join('')}${qt.length?`<div class="qh">Quizzes and unit test</div>${qt.map(([r,tt,ty])=>row(qkey(n,us_,r),tt,`${n.url}/${us_}/${r}`,ty===2?'T':'Q')).join('')}`:''}</div></details>`}).join('')}</div>`};
const select=(id,center)=>{selected=id;if(!id){const was=!panel.hidden;panel.hidden=true;focus(null);if(was)glide(k,tx,ty);return}focus(id);showPanel(id);if(center)centerOn(id)};
panel.addEventListener('click',e=>{const g=e.target.closest('[data-go]'),l=e.target.closest('[data-learn]');
 if(e.target.closest('[data-close]'))select(null);
 else if(g)select(g.dataset.go,true);
 else if(l)toggle(l.dataset.learn);
 else{const q=e.target.closest('[data-sk]');if(q){const sl=q.dataset.sk;lvl[sl]=((lvl[sl]||0)+1)%5;if(!lvl[sl])delete lvl[sl];saveLv();paint();showPanel(selected)}}});

// pointer: pan, pinch, click, tick
const pts=new Map();let start=null,moved=0,downNode=null,downTick=null,pinch=null;
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.panel,.zoom,.key,.toast'))return;
 e.preventDefault();window.getSelection?.()?.removeAllRanges();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});stage.setPointerCapture(e.pointerId);
 if(pts.size===1){start={x:e.clientX,y:e.clientY,tx,ty};moved=0;downNode=e.target.closest('.node')?.dataset.id||null;downTick=e.target.closest('.tick')?.dataset.tick||null}
 if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),k};moved=99}});
stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){if(e.pointerType==='mouse'){const id=e.target.closest('.node')?.dataset.id||null;if(id!==hovered){hovered=id;if(!selected)focus(id)}}return}
 pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=stage.getBoundingClientRect();
 if(pts.size===2&&pinch){const[a,b]=[...pts.values()];zoomAt((a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,pinch.k*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d);return}
 if(start){const dx=e.clientX-start.x,dy=e.clientY-start.y;moved=Math.max(moved,Math.hypot(dx,dy));if(moved>5){stage.classList.add('drag');cancelAnimationFrame(anim);tx=start.tx+dx;ty=start.ty+dy;apply()}}});
const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
 if(pts.size===0){if(moved<6&&start){if(downTick)toggle(downTick);else select(downNode&&downNode===selected?null:downNode,false)}start=null;pinch=null;stage.classList.remove('drag')}
 else if(pts.size===1){const p=[...pts.values()][0];start={x:p.x,y:p.y,tx,ty};pinch=null}};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pts.size){hovered=null;if(!selected)focus(null)}});
stage.addEventListener('wheel',e=>{if(e.target.closest('.panel,.key,.modal'))return;e.preventDefault();cancelAnimationFrame(anim);const r=stage.getBoundingClientRect();
 if(!e.ctrlKey&&(e.deltaX!==0||e.shiftKey)){tx-=e.shiftKey?e.deltaY:e.deltaX;if(!e.shiftKey)ty-=e.deltaY;apply()}
 else zoomAt(e.clientX-r.left,e.clientY-r.top,k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0022)))},{passive:false});
world.addEventListener('keydown',e=>{const g=e.target.closest('.node');if(!g)return;
 if(e.key==='Enter'){e.preventDefault();select(g.dataset.id,true)}
 if(e.key===' '){e.preventDefault();toggle(g.dataset.id)}});
world.addEventListener('focusin',e=>{const g=e.target.closest('.node');if(g&&!selected)focus(g.dataset.id)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')select(null)});

// controls
const zc=f=>zoomAt(stage.clientWidth/2,stage.clientHeight/2,k*f);
document.getElementById('zin').onclick=()=>zc(1.25);
document.getElementById('zout').onclick=()=>zc(.8);
document.getElementById('fit').onclick=fitAll;
document.getElementById('home').onclick=home;
const rb=document.getElementById('reset');let rt=0;
rb.onclick=()=>{if(rb.dataset.arm){done.clear();recred();save();paint();if(selected)showPanel(selected);delete rb.dataset.arm;rb.textContent='Reset';clearTimeout(rt)}
 else{rb.dataset.arm=1;rb.textContent='Clear all progress?';rt=setTimeout(()=>{delete rb.dataset.arm;rb.textContent='Reset'},3500)}};
const q=document.getElementById('q');
const runSearch=()=>{const s=q.value.trim().toLowerCase();ORDER.forEach(id=>nodeEl[id].classList.remove('hit'));
 if(!s){svg.classList.remove('searching');return[]}
 const hits=ORDER.filter(id=>{const n=N[id];return n.title.toLowerCase().includes(s)||n.also.some(a=>a[0].toLowerCase().includes(s))||laneName(n.lane).toLowerCase().includes(s)||(n.prov&&(PROV[n.prov].name+' '+n.by).toLowerCase().includes(s))});
 svg.classList.add('searching');hits.forEach(id=>nodeEl[id].classList.add('hit'));return hits};
q.addEventListener('input',runSearch);
q.addEventListener('keydown',e=>{if(e.key==='Enter'){const r=runSearch();if(r[0])select(r[0],true)}if(e.key==='Escape'){q.value='';runSearch()}});
new ResizeObserver(apply).observe(stage);

// add-on layers: switch providers on and off, then rebuild the tree
const amodal=document.getElementById('amodal'),alist=document.getElementById('alist');
const addonLabel=()=>{const n=Object.values(PROV).filter(p=>provOn(p.k)).length;document.getElementById('addons').textContent=`Add-ons · ${n}/${Object.keys(PROV).length}`};
const COSTNOTE={ocw:'Everything free (open course materials, no certificate)',edx:'Free to audit; certificates cost extra',fl:'Mix of free, free-with-limits and paid',cc:'Mix of free courses and Plus/Pro-only courses and paths'};
const listAddons=()=>{alist.innerHTML=Object.values(PROV).map(p=>`<label class="prov"><input type="checkbox" data-prov="${p.k}" ${provOn(p.k)?'checked':''}><span class="sw" style="background:${p.color}"></span><span><b>${esc(p.name)}</b><small>${p.ids.length} courses · ${esc(COSTNOTE[p.k]||'')}</small></span></label>`).join('')};
const rebuild=()=>{const keep=selected;hovered=null;build();
 // drop ticks whose prerequisites changed (lowest level first, so knock-ons are caught)
 prune();
 save();keyLanes();addonLabel();paint();apply();runSearch();
 if(keep&&N[keep]&&ORDER.includes(keep))select(keep,false);else select(null)};
document.getElementById('addons').onclick=()=>{listAddons();amodal.hidden=false};
document.getElementById('aclose').onclick=()=>amodal.hidden=true;
amodal.addEventListener('pointerdown',e=>e.stopPropagation());
amodal.addEventListener('click',e=>{if(e.target===amodal)amodal.hidden=true});
alist.addEventListener('change',e=>{const k=e.target.dataset.prov;if(!k)return;addOn[k]=e.target.checked;try{localStorage.setItem('kaTechTree.addons',JSON.stringify(addOn))}catch(_){}rebuild();
 toast(`${PROV[k].name} ${e.target.checked?`added: ${PROV[k].ids.length} courses`:'hidden'}`)});
addonLabel();

// sync from Khan (extension)
const modal=document.getElementById('modal'),mres=document.getElementById('mres'),sstat=document.getElementById('sstat');
const hasExt=typeof chrome!=='undefined'&&chrome.storage&&chrome.runtime&&chrome.runtime.id;
const ago=t=>{if(!t)return 'never';const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?`${m} min ago`:m<1440?`${Math.round(m/60)} h ago`:`${Math.round(m/1440)} days ago`};
let qIndex=null;
const buildIndex=()=>{qIndex={};if(!SK||!SK.t)return;for(const [c,t] of Object.entries(SK.t)){for(const [u,list] of Object.entries(t.u))list.forEach(([rel])=>{qIndex[rel.split('/').pop()]='q:'+c+'/'+u+'/'+rel});if(t.cc)qIndex[t.cc[0].split('/').pop()]='q:'+c+'/'+t.cc[0]}};
let lastRemote={};
const applyRemote=(levels,quiet)=>{if(!levels)return;if(!qIndex)buildIndex();let n=0;
 for(const [k,v] of Object.entries(levels)){let key=k;const m=k.match(/^(quiz|test):(.+)$/);if(m){key=qIndex[m[2]];if(!key)continue}
  const l=Math.max(0,Math.min(4,+v||0));if((lvl[key]||0)!==l){if(l)lvl[key]=l;else delete lvl[key];n++}}
 saveLv();const ticked=[];
 if(document.getElementById('autodone').checked&&SK){usedLv.forEach(L=>ORDER.filter(id=>N[id].lv===L).forEach(id=>{const sk=skillsOf(N[id]);if(sk.length&&!done.has(id)&&ready(N[id])&&sk.every(i=>(lvl[exInfo(i)[0]]||0)>=3)){done.add(id);recred();ticked.push(id)}}));save()}
 paint();if(selected)showPanel(selected);
 if(n&&!quiet)toast(`Khan sync: ${n} update${n>1?'s':''}`+(ticked.length?`. Completed: ${names(ticked)}`:''))};
const showStatus=st=>{st=st||{};const c=Object.keys(st.levels||{}).length;
 sstat.innerHTML=hasExt?`Last update from Khan: <b>${ago(st.updated)}</b><br>${c} skills, quizzes and tests read so far${st.full&&st.full.running?`<br>Refreshing all courses: ${st.full.done} of ${st.full.total}`:st.full&&st.full.finished?`<br>Last full refresh: ${ago(st.full.finished)}`:''}${st.signedOut?'<br><b style="color:var(--gold)">Khan says you are signed out. Sign in at khanacademy.org in this browser.</b>':''}`:'Open this page from the Free Learning Tech Tree extension to sync automatically.';
 document.getElementById('sync').textContent=st.full&&st.full.running?`Syncing ${st.full.done}/${st.full.total}`:'Khan sync · '+ago(st.updated)};
document.getElementById('sync').onclick=()=>{modal.hidden=false;mres.textContent=''};
document.getElementById('mclose').onclick=()=>modal.hidden=true;
modal.addEventListener('pointerdown',e=>e.stopPropagation());
modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
if(hasExt){
 chrome.storage.local.get(['levels','updated','full','signedOut','settings'],st=>{applyRemote(st.levels,true);showStatus(st);document.getElementById('autorefresh').checked=!!(st.settings&&st.settings.autoRefresh===true);document.getElementById('quietfb').checked=!(st.settings&&st.settings.quietFeedback===false)});
 chrome.storage.onChanged.addListener((ch,area)=>{if(area!=='local')return;chrome.storage.local.get(['levels','updated','full','signedOut'],st=>{if(ch.levels)applyRemote(st.levels);showStatus(st)})});
 document.getElementById('refreshall').onclick=()=>{chrome.runtime.sendMessage({type:'fullRefresh'});mres.textContent='Started. It runs in a minimised window; you can keep using the tree.'};
 document.getElementById('quietfb').onchange=e=>chrome.storage.local.get('settings',st=>chrome.storage.local.set({settings:Object.assign({},st.settings,{quietFeedback:e.target.checked})}));
 document.getElementById('autorefresh').onchange=e=>chrome.storage.local.get('settings',st=>chrome.storage.local.set({settings:Object.assign({},st.settings,{autoRefresh:e.target.checked})}));
 document.getElementById('diag').onclick=()=>chrome.storage.local.get(['diag','updated','levels'],async st=>{const t=JSON.stringify({v:chrome.runtime.getManifest().version,updated:st.updated,count:Object.keys(st.levels||{}).length,diag:st.diag}).slice(0,60000);try{await navigator.clipboard.writeText(t);mres.textContent='Diagnostics copied. Paste them to Claude.'}catch(e){mres.textContent='Could not copy.'}});
}else{showStatus();document.getElementById('refreshall').disabled=true}
try{SK=JSON.parse(document.getElementById('skdata').textContent);paint()}catch(e){console.error('skills data',e)}

// boot with the whole tree fitted and centred
paint();
k=fitK();apply();
window.addEventListener('resize',()=>{cancelAnimationFrame(anim);k=clampK(k);apply()});
if(!done.size)toast('Tick Khan Academy Kids to begin. Each course unlocks once all of its prerequisites are complete.');
}