const stories={
 secure:{
  title:'Secure Enterprise AI Platform',kind:'Case study · Architecture engagement',
  lead:'Two teams can use the same model without giving their agents access to the same documents.',
  sections:[
   ['The problem','A common model endpoint makes onboarding easier. With one caller identity, the platform loses team-level attribution, and a gateway log can’t show which data an agent could read.'],
   ['My thought process','I led three security decisions: put model access and attribution at the gateway, put retrieval permissions at the service holding the data, and make platform and application teams accountable for separate parts of the environment. I scoped the first design to prompt agents and non-regulated data.'],
   ['The solution','I designed private Azure connectivity, shared models behind API Management, and retrieval permissions attached to each published workload identity. Terraform modules defined the platform controls while application teams kept their configuration reviewable in their own repositories.'],
   ['What the design enabled','Reviewers could test whether a model call is approved and attributed correctly, then independently test whether the same agent is denied access to another team’s search data.']
  ],labels:['Published agent','AI gateway','Shared model','Approved data'],diagram:'The agent has separate authorization paths for model use and data retrieval.',
  href:'/work/secure-enterprise-ai-platform'
 },
 identity:{
  title:'Containerizing Enterprise Identity Platforms',kind:'Case study · Development rollout',
  lead:'Moving a stateful SailPoint IdentityIQ deployment onto OpenShift without treating background jobs like web requests.',
  sections:[
   ['The problem','An employee requesting access and a nightly import share the same identity platform and database. Adding import capacity can consume the database connections that interactive requests need.'],
   ['My thought process','I mapped persistent state, sized interactive and background workloads separately, and reviewed the pattern with SailPoint. For predictable peaks, scaling pods in advance still had to fit the database connection budget.'],
   ['The solution','I designed a common runtime with distinct web and task pods, external storage and a separate namespace for data processing. I automated development deployment and wrote a runbook that walks engineers through connectivity, startup and representative requests and tasks.'],
   ['Impact and benefits','The team could reproduce the development environment and pinpoint which stage of a rollout failed. A scheduled peak window doubled the targeted pod count; that was a capacity change, not a measured improvement in latency.']
  ],labels:['Reviewed release','Web pods','Shared database','Task pods'],diagram:'The same revision reaches independently managed web and task pods, with shared database capacity planned explicitly.',
  href:'/work/containerizing-enterprise-identity'
 },
 orchestra:{
  title:'Orchestra',kind:'Current build · Working prototype',
  lead:'Follow an AI use case from the person who proposed it to the agent running in the cloud.',
  sections:[
   ['The problem','A team approves one assistant. Later, an operator discovers a second agent in the same cloud project. The inventory can say it exists; the approval record explains what the team intended. Neither answers the question alone.'],
   ['The design decision','I start with the use case, which can lead to several agents. Owners, approvals and the agreed design stay together so discovery can flag resources that don’t match and operators can investigate.'],
   ['What’s working','I deployed a prototype with single sign-on, Azure integration, inventory, compliance assessments and monitoring. Its demonstration combines cloud data and sample scenarios.'],
   ['What’s next','Connect the approval to a deployment pipeline and record resource identifiers automatically, so an operator can trace a running agent to the exact change that created it.']
  ],labels:['Use case','Approval','Onboarding','Cloud discovery'],diagram:'Cloud discovery is compared with agreed onboarding so an unmatched resource can be investigated.',
  href:'/building#orchestra'
 },
 nexus:{
  title:'Nexus Protocol',kind:'Current build · Architecture concept',
  lead:'An agent can describe the action it wants without holding the credentials needed to perform it.',
  sections:[
   ['The problem','An agent might call a model as itself and read a ticket on behalf of a person. Keeping every provider’s credentials and authentication logic in the agent makes changes harder and blurs the ownership boundary.'],
   ['The design decision','The calling context determines whether the action is agent-owned or delegated. Failed delegation must end the request. Falling back to a more powerful service account could expose data the user cannot see.'],
   ['The proposal','A proxy receives an action and an approved connection reference. Nexus Authority checks the caller, context and action before issuing scoped, short-lived permission. The proxy handles the downstream token.'],
   ['What I want to prove','Prototype an agent-only model call and a delegated ticket read. Verify that a denied user stays denied, tokens stay out of responses and logs, and measure how long revocation takes when the provider token is already active.']
  ],labels:['Agent request','Nexus proxy','Provider API','Nexus Authority'],diagram:'The proxy checks scoped permission with Nexus Authority before calling the provider with the permitted downstream identity.',
  href:'/building#nexus-protocol'
 }
};
export default function mountPortfolio(root) {
  const controller = new AbortController();
  const {signal} = controller;
  const $=(s,scope=root)=>scope.querySelector(s);
  const all=(s,scope=root)=>[...scope.querySelectorAll(s)];
  const dialog=$('#detail'), contents=$('#detail-body');
  let returnFocus;
  function element(tag,value,attrs={}){
   const n=document.createElement(tag);if(value)n.textContent=value;
   for(const [a,v] of Object.entries(attrs))n.setAttribute(a,v);
   return n;
  }
  function diagram(labels,caption,key){
   const f=element('figure','',{class:'diagram'});
   const stage=element('div','',{class:'diagram-view'});
   const ns='http://www.w3.org/2000/svg';
   const svg=(name,attrs={},value='')=>{const n=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(value)n.textContent=value;return n;};
   const image=svg('svg',{viewBox:'0 0 610 170',role:'img','aria-label':caption});
   const defs=svg('defs'),arrow=svg('marker',{id:'d-arrow',markerWidth:'7',markerHeight:'7',refX:'6',refY:'3.5',orient:'auto',markerUnits:'strokeWidth'});
   arrow.append(svg('path',{d:'M0 0 7 3.5 0 7Z',fill:'#78a9b9'}));defs.append(arrow);image.append(defs);
   const lines=key==='identity'
    ? ['M163 49H234','M374 49H445','M93 72v49H233','M374 121h95V73']
    : key==='nexus'
    ? ['M163 49H234','M374 49H445','M304 72v27']
    : key==='orchestra'
    ? ['M163 49H234','M374 49H445','M374 121h140V73']
    : ['M163 49H234','M374 49H445','M93 72v49h140'];
   for(const d of lines)image.append(svg('path',{d,class:'flow','marker-end':'url(#d-arrow)'}));
   const xy=[[23,27],[234,27],[445,27],[234,100]];
   for(const [i,[x,y]] of xy.entries()){
    image.append(svg('rect',{x,y,width:140,height:44,rx:7,class:i===1?'node primary':'node'}));
    image.append(svg('text',{x:x+70,y:y+26},labels[i]));
   }
   stage.append(image);f.append(stage,element('figcaption',caption));
   const expand=element('button','Expand diagram',{class:'diagram-toggle',type:'button','aria-expanded':'false'});
   expand.addEventListener('click',()=>{const open=f.toggleAttribute('data-expanded');expand.setAttribute('aria-expanded',String(open));expand.textContent=open?'Fit diagram':'Expand diagram';if(!open)stage.scrollLeft=0;},{signal});
   f.append(expand);return f;
  }
  function showStory(key,trigger){
   const x=stories[key];if(!x)return;
   returnFocus=trigger;
   $('#detail-kind').textContent=x.kind;
   $('#detail-title').textContent=x.title;
   $('#detail-lead').textContent=x.lead;
   contents.replaceChildren();
   x.sections.forEach(([title,body],i)=>{
    const section=element('section');section.append(element('h3',title),element('p',body));contents.append(section);
    if(i===2)contents.append(diagram(x.labels,x.diagram,key));
   });
   contents.append(element('a','Read the full write-up on EigenBytes',{href:x.href,class:'text-link detail-copy-link'}));
   dialog.showModal();dialog.scrollTop=0;
  }
  all('[data-open]').forEach(b=>b.addEventListener('click',()=>showStory(b.dataset.open,b),{signal}));
  dialog.addEventListener('close',()=>{returnFocus?.focus({preventScroll:true});returnFocus=undefined;},{signal});
  const nav=all('.nav a'), sections=nav.map(a=>$(a.getAttribute('href')));
  let scrollQueued=false, navFrame=0, pointerFrame=0;
  function updateNav(){
   const threshold=Math.min(200,innerHeight*.26);
   let current=0;
   for(let i=0;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=threshold)current=i;
   if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-8)current=sections.length-1;
   for(const [i,link] of nav.entries())if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
   scrollQueued=false;
  }
  function requestNav(){if(!scrollQueued){scrollQueued=true;navFrame=requestAnimationFrame(updateNav);}}
  window.addEventListener('scroll',requestNav,{passive:true,signal});window.addEventListener('resize',requestNav,{signal});window.addEventListener('load',requestNav,{signal});requestNav();
  // Fade sections and rows in as they enter the viewport. Delays stagger the
  // rows inside a section without holding back the whole page.
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = matchMedia('(min-width: 1024px)').matches;
  let revealObserver;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const targets = [];
    for (const section of all('.section')) {
      section.setAttribute('data-reveal', '');
      targets.push(section);
      for (const [index, item] of all('.entry', section).entries()) {
        item.setAttribute('data-reveal', '');
        item.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 50}ms`);
      }
    }
    for (const foot of all('.foot')) {
      foot.setAttribute('data-reveal', '');
      targets.push(foot);
    }
    if (isDesktop) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in');
            for (const item of all('[data-reveal]', entry.target)) item.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        },
        {threshold: 0.08, rootMargin: '0px 0px -6% 0px'},
      );
      for (const target of targets) revealObserver.observe(target);
    } else {
      // Small screens get one quiet load reveal instead of scroll-triggered gaps.
      requestAnimationFrame(() => {
        for (const target of all('[data-reveal]')) target.classList.add('is-in');
      });
    }
  }

  // Ease the pointer glow toward the cursor instead of snapping to it.
  if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
   let targetX=innerWidth*.5,targetY=innerHeight*.2,currentX=targetX,currentY=targetY;
   const moveGlow=()=>{
    currentX+=(targetX-currentX)*.12;currentY+=(targetY-currentY)*.12;
    document.documentElement.style.setProperty('--px',currentX+'px');
    document.documentElement.style.setProperty('--py',currentY+'px');
    pointerFrame=Math.abs(targetX-currentX)>.4||Math.abs(targetY-currentY)>.4?requestAnimationFrame(moveGlow):0;
   };
   window.addEventListener('pointermove',e=>{
    targetX=e.clientX;targetY=e.clientY;
    if(!pointerFrame)pointerFrame=requestAnimationFrame(moveGlow);
   },{passive:true,signal});
  }

  // At high zoom or in a short window, let an oversized rail scroll with the
  // document. Every control remains available without a nested scroll area.
  const identityRail = $('.rail');
  function fitIdentityRail() {
   identityRail.toggleAttribute('data-tall', identityRail.getBoundingClientRect().height > innerHeight + 1);
  }
  const railObserver = 'ResizeObserver' in window ? new ResizeObserver(fitIdentityRail) : null;
  railObserver?.observe(identityRail);
  window.addEventListener('resize', fitIdentityRail, {signal});
  fitIdentityRail();
  return () => {
    controller.abort();
    railObserver?.disconnect();
    revealObserver?.disconnect();
    cancelAnimationFrame(navFrame);
    cancelAnimationFrame(pointerFrame);
    document.documentElement.classList.remove('js-motion');
    document.documentElement.style.removeProperty('--px');
    document.documentElement.style.removeProperty('--py');
    if (dialog.open) dialog.close();
  };
}
