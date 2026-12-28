import {levels,lessonChecks,blockInfo} from './levels.js';
import {simulate,defaultConfig,fmt,pct,pieces,verdict,coach} from './engine.js';
const app=document.getElementById('app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const a=esc;
const sample="Reset the password for svc-orchestra-prod@eigenbytes.com before 2026-01-15T09:30:00Z, then verify checksum 3f9a2b71c4e8 and close the ticket.";
const key='eigenbytes.game-of-tokens.v1.progress';
let saved={stars:{},seen:{}};
try{const item=JSON.parse(localStorage.getItem(key)||'null');if(item&&typeof item==='object')saved={stars:item.stars||{},seen:item.seen||{}};}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
let mode='home',level=null,config=defaultConfig(),result=null,index=0,elapsed=0,paused=false,choice=-1,auto=false,timer=0,lastTick=0,tokenText=sample;
function stop(){clearInterval(timer);timer=0}
function stars(n){return '★'.repeat(Math.min(3,Math.max(0,n)))+'☆'.repeat(3-Math.min(3,Math.max(0,n)))}
function earned(){return levels.reduce((total,l)=>total+Math.min(3,Math.max(0,Number(saved.stars[l.number])||0)),0)}
function unlocked(n){return n===1||(Number(saved.stars[n-1])||0)>0;}
function btn(label,action,cls='primary',extra=''){return '<button type="button" class="'+cls+'" data-action="'+action+'" '+extra+'>'+label+'</button>'}
function backBar(label){return '<div class="flex back-bar">'+btn('← Map','home','link-btn')+'<span class="eyebrow" style="margin:0">'+a(label)+'</span></div>'}
function heading(){return backBar('LEVEL '+level.number+' · '+level.chapter.toUpperCase())+'<h1>'+a(level.title)+'</h1>'}
function stat(name,value){return '<div class="stat"><p class="eyebrow">'+a(name)+'</p><strong>'+a(value)+'</strong></div>'}
function ratio(n,d){return d>0?Math.max(0,Math.min(1,n/d)):0;}
function track(n,d,tone='AMBER'){return '<div class="track tone-'+tone+'"><span style="--fill:'+100*ratio(n,d)+'%"></span></div>'}
function gauge(label,value,limit,tone='AMBER',segmented=false){
 const f=ratio(value,limit),count=limit>=1&&limit<=12?limit:12;
 const meter=segmented?'<div class="segmented tone-'+tone+'" aria-hidden="true">'+Array.from({length:count},(_,i)=>'<div class="cell"><i style="--fill:'+(Math.max(0,Math.min(1,f*count-i))*100)+'%"></i></div>').join('')+'</div>':track(value,limit,tone);
 return '<div class="gauge tone-'+tone+'"><div class="flex gauge-head"><span>'+a(label)+'</span><span>'+fmt(value)+' / '+fmt(limit)+'</span></div>'+meter+'</div>';
}
function meters(r){return '<div class="meters" aria-live="polite">'+gauge('Context window',r.windowUsed,level.window,r.windowUsed>level.window?'RED':'AMBER')+gauge('Budget',r.total,level.budget,r.total>level.budget?'RED':'AMBER')+'</div>'}
function open(n){if(!unlocked(n))return;level=levels[n-1];config=defaultConfig();result=null;index=0;elapsed=0;paused=false;choice=-1;auto=false;show(saved.seen[n]?'brief':'lesson')}
function show(next,{top=true,focus=true}={}){stop();mode=next;render();if(top)window.scrollTo({top:0,behavior:'instant'});if(focus)app.focus({preventScroll:true});startTimer();}
function homeHtml(){
 let content='<section class="hero"><p class="eyebrow amber">THE CONTEXT WINDOW IS THE ARENA</p><h1>Ten levels.<br>One token budget.</h1><p>Learn a concept, predict the outcome, then build a pipeline. Every level is a new challenge in making AI work within its token budget.</p><div class="summary">10 guided missions · ~2-minute lessons · offline simulator</div></section><section class="progress" aria-label="Game progress"><div class="flex mono small"><span>Progress</span><span class="amber">'+earned()+' / 30 stars</span></div>'+track(earned(),30)+'</section>';
 for(const chapter of ['Prompt','Retrieve','Reason','Operate']){
  content+='<section class="chapter"><h2 class="eyebrow">'+chapter+'</h2><div class="level-grid">';
  for(const l of levels.filter(x=>x.chapter===chapter)){
   const enabled=unlocked(l.number),best=Number(saved.stars[l.number])||0;
   content+='<button class="level-card" data-action="open" data-level="'+l.number+'" '+(enabled?'':'disabled')+'><span class="badge">'+String(l.number).padStart(2,'0')+'</span><span class="level-details"><strong>'+a(l.title)+'</strong><small>'+a(l.corpus)+'</small></span><span class="stars" aria-label="'+(enabled?best+' out of 3 stars':'Locked')+'">'+(enabled?stars(best):'LOCKED')+'</span></button>';
  }content+='</div></section>';
 }
 return content+'<button class="card sandbox-card" data-action="sandbox"><span><span class="eyebrow amber">EXPERIMENT</span><h3>Tokenizer sandbox</h3><p>Discover how words, punctuation and identifiers break into tokens.</p></span><span class="amber" aria-hidden="true">→</span></button><footer class="footer-line">An experiment by Anubhab Ghosh · <a href="/">EigenBytes</a> · <a href="https://github.com/anubhab-codes/context-window/releases/latest">Native Android APK</a></footer>';
}
function briefHtml(){
 return heading()+'<p>'+a(level.brief)+'</p><section class="card"><p class="eyebrow amber">THE TASK</p><h3>'+a(level.question)+'</h3><p class="small mono">'+a(level.corpus)+'</p></section><div class="metrics">'+stat('Window',fmt(level.window))+stat('Budget',fmt(level.budget))+stat('Par',fmt(level.par))+'</div><div class="actions">'+btn('Assemble the pipeline','build')+btn('How this works','relesson','secondary')+'</div>';
}
const cfgKeys={RETRIEVE:'retrieve',CHUNK:'chunk',COMPACT:'compact',EXAMPLES:'examples',COT:'cot',TOOL:'tools',SUB_AGENTS:'subAgents',CACHE:'cache'};
function stepper(k,label,min,max){return '<div class="stepper"><button type="button" data-action="dec" data-key="'+k+'" aria-label="Decrease '+a(label)+'" '+(config[k]<=min?'disabled':'')+'>−</button><span aria-live="polite" aria-label="'+a(label)+'">'+config[k]+'</span><button type="button" data-action="inc" data-key="'+k+'" aria-label="Increase '+a(label)+'" '+(config[k]>=max?'disabled':'')+'>+</button></div>'}
function buildHtml(){
 const r=simulate(level,config);
 let blocks='';
 for(const b of Object.keys(blockInfo).filter(b=>level.allowed.includes(b))){
  const info=blockInfo[b], k=cfgKeys[b],on=Boolean(config[k]);
  const control=b==='EXAMPLES'||b==='TOOL'?stepper(k,info.title,0,b==='TOOL'?2:3):'<button type="button" class="switch" role="switch" aria-label="'+a(info.title)+'" aria-checked="'+on+'" data-action="toggle" data-key="'+k+'" '+(b==='CHUNK'&&!config.retrieve?'disabled':'')+'></button>';
  blocks+='<section class="block '+(on?'enabled':'')+'"><div class="flex"><div><h3>'+a(info.title)+'</h3><div class="cost">'+a(info.cost)+'</div></div>'+control+'</div><p>'+a(info.blurb)+'</p>'+(b==='RETRIEVE'&&on?'<div class="topk"><span class="small mono">Top-k</span>'+stepper('k','Top-k',1,12)+'</div>':'')+'</section>';
 }
 return heading()+meters(r)+'<div class="card"><p class="eyebrow amber">WINDOW ≠ BUDGET</p><p>The window is how much input fits in one request. The budget is the projected bill for the whole task. A pipeline must pass both, then meet the quality target.</p></div><h2 class="eyebrow" style="margin-top:25px">PIPELINE</h2><p class="muted small">Try one change at a time. The meters show estimated context and cost; run to test quality.</p><div class="pipeline">'+(blocks||'<p class="muted">This level has no pipeline to build. Run it as it stands.</p>')+'</div><div class="actions">'+btn('Run &amp; explore the simulation →','run')+'</div>';
}
function strip(n,current,progress=1){return '<div class="progress-strip" aria-hidden="true">'+Array.from({length:n},(_,i)=>'<div class="cell"><i '+(i===current?'id="lesson-progress" ':'')+'style="--fill:'+((i<current?1:i===current?progress:0)*100)+'%"></i></div>').join('')+'</div>'}
function lessonHtml(){
 const check=index===level.intro.length, beat=level.intro[index];
 let content='<div class="lesson-top"><span class="eyebrow" style="margin:0">LEVEL '+level.number+' · '+a(level.chapter.toUpperCase())+'</span>'+btn('Skip lesson','lessonDone','link-btn')+'</div><div class="flex"><span class="eyebrow amber" style="margin:0">'+(check?'YOUR PREDICTION':'LESSON '+(index+1)+' / '+level.intro.length)+'</span>'+(check?'':'<span class="small mono" id="countdown">'+Math.ceil((20000-elapsed)/1000)+'s</span>')+'</div>'+strip(level.intro.length,index,elapsed/20000)+'<div class="lesson-content">';
 if(!check){
  content+='<h1>'+a(beat.title)+'</h1><p>'+a(beat.body)+'</p><section class="diagram" id="diagram" aria-label="Concept illustration">'+visual(beat.visual,elapsed/5000)+'</section><p class="small mono">Illustrative diagram · game rules are simplified</p>';
 }else{
  const q=lessonChecks[level.number];
  content+='<h1>Predict the outcome</h1><p>'+a(q.question)+'</p>';
  q.options.forEach((opt,i)=>{const selected=choice===i;content+='<button type="button" class="prediction-choice '+(selected?(i===q.correct?'correct':'wrong'):'')+'" data-action="choose" data-choice="'+i+'" aria-pressed="'+selected+'"><span class="badge">'+(selected?(i===q.correct?'✓':'×'):i+1)+'</span>'+a(opt)+'</button>'});
  if(choice>=0)content+='<div class="card" aria-live="polite"><h3 class="'+(choice===q.correct?'green':'amber')+'">'+(choice===q.correct?'Exactly right':"Good try · here’s why")+'</h3><p>'+a(q.explanation)+'</p></div>';
 }
 return content+'</div><div class="sticky-actions"><div class="flex">'+btn('← Back','lessonPrev','link-btn',index===0?'disabled':'')+(!check?btn('Replay','replayBeat','link-btn')+btn(paused?'Resume':'Pause','pause','link-btn'):'<span class="small">No penalty for guessing</span>')+'</div>'+btn(check?'Start the level':index===level.intro.length-1?'Try a prediction →':'Next →','lessonNext')+'</div>';
}
function dcell(text='',kind=''){return '<span class="diagram-cell '+kind+'">'+a(text)+'</span>'}
function drow(cells){return '<div class="diagram-row">'+cells.join('')+'</div>'}
function dgrid(cells){return '<div class="diagram-grid">'+cells.join('')+'</div>'}
function dlabel(t){return '<p class="eyebrow">'+a(t)+'</p>'}
function dnote(t,cls=''){return '<p class="diagram-note '+cls+'">'+a(t)+'</p>'}
function visual(kind,p){
 p=Math.min(1,Math.max(0,p));const shown=p>.45;
 switch(kind){
 case 'TOKENIZE':return dlabel('TEXT → TOKEN PIECES (ILLUSTRATIVE)')+'<h3>authentication</h3>'+drow(['auth','enti','cation'].map((part,i)=>dcell(part,p>=(i+1)/4?'on':'')))+dnote(p<.75?'Breaking text into smaller units':'3 illustrative pieces · actual tokenizers differ');
 case 'RECALL':{const k=p>.5?6:5;return dlabel('RETRIEVAL RANKS · TOP '+k)+drow(Array.from({length:7},(_,i)=>dcell(i+1,i===5?(k===6?'ok':'bad'):i<k?'on':'')))+dnote(k===5?'Rank 6 omitted · missing evidence':'Rank 6 included · +700 context tokens',k===5?'red':'green');}
 case 'CHUNK_COMPARE':return dlabel('SAME SIX RESULTS · CONTEXT TOKENS')+gauge('Whole documents',4200,4200,'RED')+gauge('Chunks',Math.round(1536*p),4200,'GREEN')+dnote('2,664 fewer context tokens','green');
 case 'WINDOW':{const arriving=Math.round(4+p*12),over=Math.max(0,arriving-10);return dlabel('WINDOW · 10 BLOCKS')+drow(Array.from({length:10},(_,i)=>dcell('',i<arriving?'on':'')))+drow(Array.from({length:6},(_,i)=>dcell('',i<over?'bad':'')))+dnote(over?over+' blocks have nowhere to go':'Everything fits',over?'red':'');}
 case 'RETRIEVE':return dlabel('QUERY → TOP 3 OF 12')+dgrid(Array.from({length:12},(_,i)=>dcell('#'+(i+1),i<3&&shown?'on':'')))+dnote(shown?'3 entered the window, 9 stayed on disk':'Every document is a candidate');
 case 'CHUNK':return dlabel('DOCUMENT → PASSAGES')+drow([dcell('Full document','blue')])+drow(Array.from({length:4},(_,i)=>dcell('Part '+(i+1),i===2&&shown?'on':'')))+dnote(shown?'Only a relevant passage enters the context':'Split the document before retrieval');
 case 'EXAMPLES':{const count=Math.min(2,Math.floor(p*3));return dlabel('QUALITY · BAR AT 80%')+drow([dcell('Evidence','blue'),dcell('Example 1',count>=1?'on':''),dcell('Example 2',count>=2?'on':'')])+gauge('Quality score',72+count*5,100,count===2?'GREEN':'RED')+dnote(count===2?'82% · meets the floor':'Worked examples add cost and consistency');}
 case 'SHRINK':{const n=Math.round(1000-750*p);return dlabel('COMPACTION · 4:1')+gauge('Context kept',n,1000,'BLUE',true)+dnote(shown?'About a quarter of the original text · a small detail can disappear':'Compress earlier material');}
 case 'TOOL':return dlabel('GUESS → LOOKUP')+drow([dcell('Plausible answer',shown?'':'bad'),dcell('Source lookup',shown?'ok':'')])+dnote(shown?'Verified against the source · +48 tokens':'An exact figure needs a check, not confidence');
 case 'THINK':return dlabel('OUTPUT · 384 TOKENS')+drow([dcell('Thinking · 128',shown?'blue':''),dcell('Answer · 256','on')])+dnote(shown?'Worth it on a multi-hop question':'Answer only · reasoning is a separate charge');
 case 'TURNS':return dlabel(shown?'CACHE ON':'CACHE OFF')+dgrid([1,2,3,4].map(i=>dcell('Turn '+i+(shown&&i>1?' · 10%':''),i===1?'blue':shown?'ok':'on')))+dnote(shown?'Repeated eligible context costs 10% · same window size':'The same prefix is sent repeatedly');
 case 'SPLIT':return dlabel(shown?'TWO WINDOWS · 4,096 EACH':'ONE WINDOW · 4,096')+(shown?drow([dcell('2,812 / 4,096','ok'),dcell('2,812 / 4,096','ok')]):drow([dcell('5,624 / 4,096','bad')]))+dnote(shown?'The limit applies per agent':'5,624 tokens · overflow',shown?'green':'red');
 default:return dlabel('TWO PIPELINES · SAME ANSWER')+gauge('Whole documents',Math.round(7492*p),7492,'RED')+gauge('Lean pipeline',Math.round(2984*p),7492,'GREEN')+dnote('2.5× the bill for the same sentence');
 }
}
function ledger(rows,detail=false){return '<div class="ledger">'+rows.filter(s=>s.tokens>0).map(s=>'<div class="ledger-row"><div>'+a(s.label)+(detail?'<p>'+a(s.detail)+'</p>':'')+'</div><span>+'+fmt(s.tokens)+'</span></div>').join('')+'</div>'}
function evidenceMap(selection){
 if(!selection)return '';
 return '<p class="eyebrow">EVIDENCE MAP · RANKED DOCUMENTS</p><div class="evidence">'+selection.tiles.map(t=>{
  const state=t.needed&&t.retained?['GREEN','needed ✓']:t.needed&&!t.retained?['RED','missing']:t.selected?['AMBER','selected']:['NEUTRAL','outside'];
  return '<div class="tile tone-'+state[0]+'"><strong>#'+t.rank+'</strong><small>'+state[1]+'</small></div>';
 }).join('')+'</div><p class="small muted">Showing '+selection.tiles.length+' of '+selection.corpusSize+' ranked documents. Green = required evidence retained; red = missing required evidence.</p>';
}
function simulationHtml(){
 const s=result.steps[index],last=index===result.steps.length-1,subtotal=result.steps.slice(0,index+1).reduce((n,x)=>n+x.tokens,0);
 const type={PROMPT:'01 · PREPARE',RETRIEVAL:'02 · SELECT & PACK',CONTEXT:'02 · SELECT & PACK',COMPRESSION:'02 · SELECT & PACK',TOOL:'03 · GENERATE',REASONING:'03 · GENERATE',COMPLETION:'03 · GENERATE',CHECK:'CHECKPOINT',WARNING:'CHECKPOINT'}[s.kind];
 const active=s.label==='System prompt'?0:['Retrieval','Chunk the documents','Context','Compaction','Sub-agents','Worked examples'].includes(s.label)?1:['Window check','Tool calls','Reasoning','Answer','Re-sent history'].includes(s.label)?2:3;
 const flow='<div class="flow">'+['INSTRUCT','CONTEXT','RUN','CHECK'].map((x,i)=>'<span '+(i===active?'class="active" aria-current="step"':'')+'>'+x+'</span>').join('')+'</div>';
 return '<div class="flex">'+btn('← Pipeline','build','link-btn')+btn('Skip to result','finish','link-btn')+'</div><p class="eyebrow amber">LEVEL '+level.number+' · SIMULATION · '+(index+1)+' / '+result.steps.length+'</p>'+strip(result.steps.length,index)+flow+(result.failure==='OVERFLOW'?'<p class="red small">Projected run only: the request does not fit. No model output would be produced.</p>':'')+'<section class="frame"><div class="flex meta"><span>'+type+'</span><span class="'+(s.kind==='WARNING'?'red':'amber')+'">'+(s.tokens?'+'+fmt(s.tokens)+' TOKENS':'CHECK · +0')+'</span></div><h2>'+a(s.label)+'</h2><p class="'+(s.kind==='WARNING'?'red':'amber')+'">'+a(s.detail)+'</p>'+s.bars.map(b=>gauge(b.label,b.value,b.limit,b.tone,/evidence|docs|window|context|Text sent/i.test(b.label))).join('')+evidenceMap(s.selection)+'<div class="math"><p class="eyebrow">THE MATH</p><div>'+a(s.calculation)+'</div></div><p class="eyebrow">WHY IT MATTERS</p><p>'+a(s.explanation)+'</p>'+gauge('Running projected spend',subtotal,level.budget,subtotal>level.budget?'RED':'AMBER')+'</section><p class="eyebrow">LEDGER SO FAR</p>'+ledger(result.steps.slice(0,index+1))+'<div class="sticky-actions"><div class="flex">'+btn('← Previous','runPrev','link-btn',index===0?'disabled':'')+btn(auto?'Pause autoplay':'Autoplay','runAuto','link-btn')+'</div>'+btn(last?'See your verdict →':'Next step →','runNext')+'</div>';
}
function resultHtml(){
 const r=result, title=r.solved?'Solved':r.failure==='OVERFLOW'?'Overflow':r.failure==='BUDGET'?'Over budget':'Wrong answer';
 return heading()+meters(r)+'<h2 class="eyebrow">'+(r.failure==='OVERFLOW'?'PROJECTED LEDGER · REQUEST BLOCKED':'SIMULATED TOKEN LEDGER')+'</h2>'+ledger(r.steps,true)+'<div class="ledger-total flex"><strong>Total projected spend</strong><span class="mono amber">'+fmt(r.total)+' / '+fmt(level.budget)+'</span></div><p class="small mono">PAR '+fmt(level.par)+' · QUALITY '+pct(r.quality)+'</p><section class="card verdict '+(r.solved?'solved':r.failure==='OVERFLOW'?'overflow':'')+'"><h2>'+title+'</h2><p>'+a(verdict(level,config,r))+'</p>'+(r.solved?'<span class="stars result-star">'+stars(r.stars)+'</span>':'')+'</section><section class="card"><p class="eyebrow amber">'+(r.solved?'TRY ANOTHER DESIGN':'YOUR NEXT MOVE')+'</p><p>'+a(coach(level,config,r))+'</p></section><section class="card"><p class="eyebrow">WHAT THIS TEACHES</p><h3>'+a(level.concept.name)+'</h3><p class="muted">'+a(level.concept.body)+'</p></section><div class="actions">'+btn(r.solved?(level.number===10?'Back to the map':'Next level'):'Rebuild the pipeline',r.solved?'nextLevel':'build')+btn('Replay step-by-step simulation','run','secondary')+btn('Show the par pipeline','par','secondary')+btn('Back to the map','home','secondary')+'</div>';
}
function sandboxHtml(){return backBar('TOKENIZER SANDBOX')+'<h1>What a token looks like</h1><p>Words are not tokens. Punctuation, emails and long identifiers all break apart, and each piece is billed. Edit the text and watch the count move.</p><label for="tokenizer" class="eyebrow">YOUR TEXT</label><textarea id="tokenizer" spellcheck="false">'+a(tokenText)+'</textarea><div id="token-output"></div><section class="card"><p class="small">Production tokenizers use byte-pair encoding over the whole vocabulary, so their counts differ from this one. The shape of the problem is the same: text is not free, and the cost varies by language and content.</p></section>'}
function updateTokens(){const p=pieces(tokenText).filter(t=>t.trim());document.getElementById('token-output').innerHTML='<div class="metrics">'+stat('Tokens',fmt(p.length))+stat('Words',fmt(tokenText.split(/\s+/).filter(Boolean).length))+stat('Characters',fmt(tokenText.length))+'</div><p class="eyebrow">SPLIT</p><div class="token-list" style="margin-bottom:24px" aria-live="polite">'+p.map(x=>'<span class="token-chip">'+a(x)+'</span>').join('')+'</div>'}
function render(){app.classList.toggle('narrow',mode!=='home');app.innerHTML=({home:homeHtml,brief:briefHtml,build:buildHtml,lesson:lessonHtml,run:simulationHtml,result:resultHtml,sandbox:sandboxHtml})[mode]();if(mode==='sandbox')updateTokens();}
function moveLesson(n){index=Math.max(0,Math.min(level.intro.length,n));elapsed=0;choice=-1;show('lesson')}
function lessonDone(){saved.seen[level.number]=true;save();show('brief')}
function runNext(){if(index>=result.steps.length-1){finish();return}index++;show('run')}
function finish(){if(result.solved){saved.stars[level.number]=Math.max(Number(saved.stars[level.number])||0,result.stars);save()}auto=false;show('result')}
function startTimer(){
 if(mode==='lesson'&&!paused&&index<level.intro.length){
  lastTick=performance.now();
  timer=setInterval(()=>{if(document.hidden){lastTick=performance.now();return;}const now=performance.now();elapsed=Math.min(20000,elapsed+now-lastTick);lastTick=now;
   const p=document.getElementById('lesson-progress');if(p){p.style.animation='none';p.style.width=(elapsed/20000*100)+'%'}
   const count=document.getElementById('countdown');if(count)count.textContent=Math.ceil((20000-elapsed)/1000)+'s';
   const d=document.getElementById('diagram');if(d&&elapsed<=5300)d.innerHTML=visual(level.intro[index].visual,elapsed/5000);
   if(elapsed>=20000)moveLesson(index+1);
  },170);
 }else if(mode==='run'&&auto){let ticks=0;timer=setInterval(()=>{if(!document.hidden)ticks+=250;if(ticks>=7500)runNext()},250);}
}
function rerenderControl(button){
 const key=button.dataset.key,action=button.dataset.action;
 render();const next=app.querySelector('[data-action="'+action+'"][data-key="'+key+'"]');
 if(next&&!next.disabled)next.focus({preventScroll:true});
}
app.addEventListener('click',event=>{
 const b=event.target.closest('[data-action]');if(!b||b.disabled)return;
 const action=b.dataset.action;
 switch(action){
 case 'home':show('home');break;
 case 'open':open(Number(b.dataset.level));break;
 case 'sandbox':show('sandbox');break;
 case 'build':auto=false;show('build');break;
 case 'relesson':index=0;elapsed=0;paused=false;choice=-1;show('lesson');break;
 case 'lessonDone':lessonDone();break;
 case 'lessonPrev':moveLesson(index-1);break;
 case 'lessonNext':if(index===level.intro.length)lessonDone();else moveLesson(index+1);break;
 case 'replayBeat':elapsed=0;show('lesson',{top:false,focus:false});break;
 case 'pause':paused=!paused;show('lesson',{top:false,focus:false});break;
 case 'choose':choice=Number(b.dataset.choice);show('lesson',{top:false,focus:false});break;
 case 'toggle':{const k=b.dataset.key;config[k]=!config[k];if(k==='retrieve')config.k=config.retrieve?Math.max(config.k,3):0;rerenderControl(b);break;}
 case 'inc':case 'dec':{const k=b.dataset.key,min=k==='k'?1:0,max=k==='k'?12:k==='tools'?2:3;config[k]=Math.max(min,Math.min(max,config[k]+(action==='inc'?1:-1)));rerenderControl(b);break;}
 case 'run':result=simulate(level,config);index=0;auto=false;show('run');break;
 case 'runNext':runNext();break;
 case 'runPrev':if(index>0){index--;auto=false;show('run')}break;
 case 'runAuto':auto=!auto;show('run',{top:false,focus:false});break;
 case 'finish':finish();break;
 case 'nextLevel':if(level.number<10)open(level.number+1);else show('home');break;
 case 'par':config={...defaultConfig(),...level.solution};show('build');break;
 }
});
app.addEventListener('input',event=>{if(event.target.id==='tokenizer'){tokenText=event.target.value;updateTokens()}});
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();show('home')});
let installPrompt=null;const install=document.getElementById('install'),dialog=document.getElementById('install-dialog');
if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone)install.hidden=true;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;});
window.addEventListener('appinstalled',()=>{installPrompt=null;install.hidden=true;});
install.addEventListener('click',async()=>{if(installPrompt){const prompt=installPrompt;installPrompt=null;await prompt.prompt();await prompt.userChoice;}else dialog.showModal()});
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(e=>console.warn("Offline cache unavailable",e));
render();
