// Browser port of native Engine.kt / Tokenizer.kt at dbe3749. Deterministic, no API calls.
export const Cost = Object.freeze({SYSTEM:24,EMBED:64,PER_ITEM:96,EXAMPLE:256,COT:128,TOOL:48,COMPACT:32,ANSWER:256,CHUNK:256,COMPACT_RATIO:.25,CACHE_RATIO:.10,SUB_AGENT:88});
export const defaultConfig = () => ({retrieve:false,k:0,chunk:false,compact:false,examples:0,cot:false,tools:0,subAgents:false,cache:false});
export const fmt = n=>new Intl.NumberFormat('en-US').format(n);
export const pct = n=>Math.round(n*100)+'%';
const sum=(xs,fn)=>xs.reduce((a,x)=>a+fn(x),0), bar=(label,value,limit,tone="AMBER")=>({label,value,limit,tone});
export function simulate(level, partial={}) {
 const c={...defaultConfig(),...partial}, C=Cost, steps=[];
 const add=(label,detail,tokens,kind,explanation,calculation,bars=[],selection=null)=>steps.push({label,detail,tokens,kind,explanation,calculation,bars,selection});
 const evidence=level.docs.filter(d=>d.evidence), documentTokens=sum(level.docs,d=>d.tokens);
 const k=c.retrieve?Math.max(1,c.k):level.docs.length;
 const ranked=[...level.docs].sort((a,b)=>b.relevance-a.relevance || a.id.localeCompare(b.id));
 const picked=c.retrieve?ranked.slice(0,k):level.docs, ids=new Set(picked.map(d=>d.id));
 const selection=(afterCompaction=false)=>({tiles:ranked.slice(0,12).map((d,i)=>({rank:i+1,selected:ids.has(d.id),needed:d.evidence,retained:ids.has(d.id)&&!(afterCompaction&&c.compact&&d.evidence&&d.salience<.5)})),corpusSize:level.docs.length});
 let covered=evidence.filter(d=>ids.has(d.id)).length, evidenceTotal=evidence.length, coverage=evidenceTotal===0?1:covered/evidenceTotal;
 const wholeSelected=sum(picked,d=>d.tokens), rawContext=sum(picked,d=>c.retrieve&&c.chunk?Math.min(C.CHUNK,d.tokens):d.tokens); let context=rawContext;
 add("System prompt","Instructions and tool schema",C.SYSTEM,"PROMPT","Before the question is answered, the model receives instructions describing its role and how to respond. Those instructions take up space and count toward the bill.", C.SYSTEM+" tokens of instructions",[bar("Instructions",C.SYSTEM,C.SYSTEM,"BLUE")]);
 if(c.retrieve){
  const charge=C.EMBED+k*C.PER_ITEM;
  add("Retrieval","Searched "+level.docs.length+" documents; selected "+picked.length,charge,"RETRIEVAL","The query is converted to an embedding (a numeric representation). The retriever ranks documents and returns the top k. Only those results can provide evidence to the model. A low cutoff can miss essential facts.",C.EMBED+" embed + "+k+" × "+C.PER_ITEM+" items = "+fmt(charge),[bar("Docs selected",picked.length,level.docs.length,"BLUE"),bar("Required evidence found",covered,evidenceTotal,covered===evidenceTotal?"GREEN":"RED")],selection());
 }
 if(c.retrieve&&c.chunk) add("Chunk the documents","Use passages instead of full documents",0,"CHECK","The same selected documents are represented by smaller passages. That reduces how much text enters the model, but does not change the ranking or recover evidence excluded by top-k.",fmt(wholeSelected)+" whole-document tokens → "+fmt(rawContext)+" chunk tokens",[bar("Whole documents",wholeSelected,wholeSelected,"NEUTRAL"),bar("Selected chunks",rawContext,wholeSelected,"GREEN")]);
 if(c.compact){
  const lost=evidence.filter(d=>ids.has(d.id)&&d.salience<.5).length;
  context=Math.round(rawContext*C.COMPACT_RATIO); covered=Math.max(0,covered-lost);
  if(evidenceTotal) coverage=Math.max(0,coverage-lost/evidenceTotal);
  add("Compaction",lost>0?lost+" low-salience detail(s) lost":"No required detail lost in this run",C.COMPACT,"COMPRESSION","Compaction replaces the selected text with a shorter summary. This simulator keeps one quarter of the text and may drop low-salience evidence. A smaller context can cost less while making an answer less reliable.",fmt(rawContext)+" × 25% = "+fmt(context)+" context tokens; "+C.COMPACT+" token compaction cost",[bar("Before compaction",rawContext,rawContext,"NEUTRAL"),bar("Retained text",context,rawContext,"GREEN"),bar("Required evidence retained",covered,evidenceTotal,lost>0?"RED":"GREEN")],selection(true));
 }
 add("Context",c.retrieve?picked.length+" selected results enter the window":"All "+level.docs.length+" documents enter the window",context,"CONTEXT","Context is the evidence the model actually gets to read. "+(!c.retrieve?"Without retrieval, the entire corpus is included, even irrelevant material.":"With retrieval, excluded documents stay outside the model's view.")+" The game charges for the text that reaches the prompt.",(c.compact?"Compressed context":"Selected text")+" = "+fmt(context)+" tokens",[bar("Corpus before selection",documentTokens,Math.max(documentTokens,context),"NEUTRAL"),bar("Text sent",context,Math.max(documentTokens,context)),bar("Evidence retained",covered,evidenceTotal,covered===evidenceTotal?"GREEN":"RED")],c.retrieve?null:selection(true));
 if(c.subAgents) add("Sub-agents","Split context into two isolated windows",C.SUB_AGENT,"PROMPT","Two agents each process a slice of the material. The bill still includes all the context and a second setup overhead, but the window limit is applied separately to each agent. Real systems must also combine their results.",fmt(context)+" ÷ 2 = "+fmt(Math.floor(context/2))+" context per window; +"+C.SUB_AGENT+" setup",[bar("Agent A context",Math.floor(context/2),context,"BLUE"),bar("Agent B context",context-Math.floor(context/2),context)]);
 const examplesCost=c.examples*C.EXAMPLE;
 if(c.examples>0) add("Worked examples","Show a pattern for the desired output",examplesCost,"CONTEXT","A few-shot prompt includes examples of the answer format or task. They can improve consistency but occupy context space and add cost each time. They cannot restore evidence the retriever missed.",c.examples+" × "+C.EXAMPLE+" = "+fmt(examplesCost),[bar("Example tokens",examplesCost,level.window,"BLUE")]);
 const perWindowContext=c.subAgents?Math.floor(context/2):context, windowUsed=C.SYSTEM+perWindowContext+examplesCost, overflow=windowUsed>level.window;
 add("Window check",overflow?"Request cannot fit":"Input fits in the window",0,overflow?"WARNING":"CHECK",overflow?"The context window is a hard input limit in this game. This request cannot be sent. The later token amounts are only a hypothetical projection, not a completed run.":"The instructions, context and worked examples fit in one model request. That does not mean the full task is affordable: the token budget and quality still need to pass.",C.SYSTEM+" instructions + "+fmt(perWindowContext)+" context + "+fmt(examplesCost)+" examples = "+fmt(windowUsed)+" / "+fmt(level.window),[bar("Input window",windowUsed,level.window,overflow?"RED":"GREEN")]);
 if(c.tools>0){
  const charge=c.tools*C.TOOL*level.turns;
  add("Tool calls",c.tools+" lookup(s) per turn",charge,"TOOL","A tool requests information from a known source rather than generating a plausible guess. In this game, lookup capability can verify exact figures. Tool calls have their own charge, counted once in the ledger.",c.tools+" × "+C.TOOL+" × "+level.turns+" turn(s) = "+fmt(charge),[bar("Tool cost",charge,level.budget,"BLUE")]);
 }
 if(c.cot){
  const charge=C.COT*level.turns;
  add("Reasoning","Additional reasoning output",charge,"REASONING","A complex question may need multiple facts combined. Allocating reasoning tokens can improve that kind of answer, but adds output cost. Reasoning is not a substitute for missing evidence.",C.COT+" × "+level.turns+" turn(s) = "+fmt(charge),[bar("Reasoning",charge,level.budget,"BLUE")]);
 }
 const answerCost=C.ANSWER*level.turns;
 add("Answer",level.turns+" turn(s) of generated output",answerCost,"COMPLETION","The model creates output after reading its prompt. The simulator uses a fixed answer length to isolate architecture choices, so changing the pipeline changes cost and quality even if the answer length stays the same.",C.ANSWER+" output tokens × "+level.turns+" turn(s) = "+fmt(answerCost),[bar("Answer output",answerCost,level.budget)]);
 if(level.turns>1){
  const repeatPlain=(level.turns-1)*context, perRepeat=c.cache?Math.round(context*C.CACHE_RATIO):context,repeat=(level.turns-1)*perRepeat;
  add("Re-sent history",c.cache?"Stable context prefix discounted":"Repeated context billed again",repeat,"CONTEXT","Each follow-up request needs the relevant earlier context. The game models repeated context charges for later turns. Caching discounts an unchanged eligible prefix, but the text still takes up window space.","("+level.turns+" − 1) × "+fmt(perRepeat)+" = "+fmt(repeat),[bar("Without cache",repeatPlain,repeatPlain,"NEUTRAL"),bar("This pipeline",repeat,repeatPlain,c.cache?"GREEN":"AMBER")]);
 }
 const spend=sum(steps,s=>s.tokens),verified=c.tools>=1||(!c.retrieve&&!c.compact);
 let quality=.30+.50*coverage;
 const examplesBonus=Math.min(c.examples,3)*.05; quality+=examplesBonus;
 const reasoningEffect=!level.needsReasoning?0:c.cot?.12:-.20; quality+=reasoningEffect;
 const exactEffect=!level.needsExactFigure?0:verified?.05:-.22; quality+=exactEffect;
 const noiseEffect=-level.noise*.04; quality+=noiseEffect;
 quality=Math.min(1,Math.max(0,quality));
 const failure=overflow?"OVERFLOW":spend>level.budget?"BUDGET":quality<level.threshold?"QUALITY":null;
 const qualityPct=Math.round(quality*100),thresholdPct=Math.round(level.threshold*100);
 let formula="30 base + "+Math.round(coverage*50)+" evidence";
 for(const [value,name] of [[examplesBonus,"examples"],[reasoningEffect,"reasoning"],[exactEffect,"verification"],[noiseEffect,"noise"]]){
  const points=Math.round(value*100); if(points!==0)formula+=" "+(points>0?"+":"−")+" "+Math.abs(points)+" "+name;
 }
 formula+=" = "+qualityPct+"% (clamped 0–100)";
 add("Budget check",spend>level.budget?"Projected spend exceeds budget":"Projected spend is within budget",0,spend>level.budget?"WARNING":"CHECK","Budget is the total token bill across the entire task, not the size of one request. Each charged ledger row contributes once. The game uses one simplified token unit; real providers price input, output and cached input differently.",fmt(spend)+" total / "+fmt(level.budget)+" budget",[bar("Projected spend",spend,level.budget,spend>level.budget?"RED":"GREEN")]);
 add("Quality check",quality<level.threshold?"Evidence or reasoning is insufficient":"Projected quality meets the target",0,quality<level.threshold?"WARNING":"CHECK","The simulator assigns a simple teaching score from evidence coverage, worked examples, reasoning, verification and corpus noise. This is a deterministic game score, not a real LLM confidence or accuracy metric. All three checks must pass.",formula,[bar("Quality score",qualityPct,100,quality<level.threshold?"RED":"GREEN"),bar("Required score",thresholdPct,100,"NEUTRAL")]);
 const stars=failure?0:spend<=Math.round(level.par*.75)?3:spend<=level.par?2:1;
 return {steps,contextTokens:context,windowUsed,total:spend,coverage,quality,stars,failure,solved:failure===null};
}
export function pieces(text){
 const out=[];
 for(const p of text.match(/\s+|[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu)||[]){
  if(!p.trim()||p.length<=4){out.push(p);continue}
  const size=/^\p{Nd}+$/u.test(p)?3:4;
  for(let i=0;i<p.length;i+=size)out.push(p.slice(i,i+size));
 }
 return out;
}
export function verdict(level,c,r){
 if(r.solved){const gap=level.par-r.total;return "Quality "+pct(r.quality)+" against a "+pct(level.threshold)+" bar. "+fmt(r.total)+" tokens spent, "+(gap>=0?fmt(gap)+" tokens under par":fmt(-gap)+" tokens over par — it works, but it is not cheap")+'.'}
 if(r.failure==="OVERFLOW")return "The window filled before the model could answer: "+fmt(r.windowUsed)+" tokens against a "+fmt(level.window)+" window. Nothing was sent.";
 const reasons=[];
 if(r.failure==="BUDGET") reasons.push("It answered, but the run cost "+fmt(r.total)+" against a "+fmt(level.budget)+" budget.");
 if(r.coverage<1) reasons.push("Only "+pct(r.coverage)+" of the evidence reached the window, so the answer was built on part of the story.");
 if(level.needsExactFigure&&c.tools===0&&(c.retrieve||c.compact))reasons.push("Nothing checked the figure, so the model produced a confident guess.");
 if(level.needsReasoning&&!c.cot)reasons.push("The question needed documents combined and no thinking budget was spent.");
 if(level.noise>0&&c.examples===0)reasons.push("The corpus is noisy and nothing anchored the answer.");
 if(!reasons.length)reasons.push("Quality came in at "+pct(r.quality)+" against a "+pct(level.threshold)+" bar.");
 return reasons.join(" ");
}
export function coach(level,c,r){
 const a=level.allowed;
 if(r.failure==="OVERFLOW"){
  if(a.includes("SUB_AGENTS")&&!c.subAgents)return "Explore isolated windows if the documents need to stay whole.";
  if(a.includes("CHUNK")&&c.retrieve&&!c.chunk)return "Try smaller retrieved chunks and compare window usage.";
  if(a.includes("RETRIEVE")&&!c.retrieve)return "Turn on retrieval instead of sending the entire corpus.";
  return "Inspect how much text enters each request. Reduce the selected context carefully without missing evidence.";
 }
 if(r.failure==="BUDGET")return "Find the largest line in the ledger. Can you reduce that cost without removing necessary evidence or lowering quality? Change one block and rerun.";
 if(r.failure==="QUALITY"){
  if(r.coverage<1)return "Check the evidence retained in the context step. Raising top-k may recover missing material; compaction may have removed it.";
  if(level.needsExactFigure&&c.tools===0)return "The task needs a verified number. Consider whether a source lookup could help.";
  if(level.needsReasoning&&!c.cot)return "The task combines several facts. Try reasoning after confirming evidence coverage.";
  if(level.noise>0&&c.examples<3)return "Consider using a worked example to anchor the answer, and check the new bill.";
  return "Review the quality calculation to identify the shortfall. Adjust one setting and compare the score.";
 }
 return r.stars<3?"You met all three constraints. Explore whether another design can use fewer tokens while still passing quality.":"You found an efficient pipeline. Use the ledger to explain why each cost is necessary.";
}
