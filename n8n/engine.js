// Partner Activation Engine v0.2 — no credentials or external calls required.
const DIMS=['technical','commercial','delivery','security'];
const SEGMENTS=['solo consultant','small agency','automation agency','systems integrator','reseller'];
const ROLES=['founder / practice lead','builder / developer','sales / presales','delivery / trainer'];
const GOALS=['launch first offer','deliver first workflow','scale delivery','activate reseller','explore AI agents'];
const CATALOGUE={
 quick:{title:'QS101 · n8n Quickstart',url:'https://learn.n8n.io/courses/course-v1:n8n%2BQS101%2B2026H2/about',kind:'existing Academy'},
 essentials:{title:'N8N101 · Essentials',url:'https://learn.n8n.io/courses/course-v1:n8n%2BN8N101%2B2026H2/about',kind:'existing Academy'},
 integrations:{title:'N8N102 · APIs & Connected Workflows',url:'https://learn.n8n.io/courses/course-v1:n8n%2BN8N102%2B2026H2/about',kind:'existing Academy'},
 practice:{title:'N8N103 · AI, Testing & Best Practices',url:'https://learn.n8n.io/courses/course-v1:n8n%2BN8N103%2B2026H2/about',kind:'existing Academy'},
 agents:{title:'AI201 · Introduction to Agents',url:'https://learn.n8n.io/courses/course-v1:n8n%2BAI201%2B2026/about',kind:'existing Academy'},
 templates:{title:'n8n workflow templates',url:'https://n8n.io/workflows/',kind:'existing library'},
 errors:{title:'Handle errors gracefully',url:'https://docs.n8n.io/build/flow-logic/handle-errors-gracefully.md',kind:'existing docs'},
 audit:{title:'Security audit',url:'https://docs.n8n.io/hosting/securing/security-audit/',kind:'existing docs'},
 partner:{title:'Expert Partner programme',url:'https://n8n.io/expert-partners/',kind:'existing programme'},
 docs:{title:'n8n documentation',url:'https://docs.n8n.io/',kind:'existing docs'}
};
const clean=v=>typeof v==='string'?v.trim().slice(0,500):'';
const finiteDate=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
function normalise(raw){
 const errors=[],warnings=[],name=clean(raw.name),segment=clean(raw.segment).toLowerCase(),prior=clean(raw.prior);
 const role=clean(raw.role)|| (segment==='reseller'?'sales / presales':'founder / practice lead');
 const goal=clean(raw.goal)|| (segment==='reseller'?'activate reseller':'launch first offer');
 const customerText=String(raw.customers??'').trim(),customers=/^\d+$/.test(customerText)?Number(customerText):NaN;
 if(!name)errors.push('Missing business name');
 if(!SEGMENTS.includes(segment))errors.push('Invalid business type');
 if(!ROLES.includes(role))errors.push('Invalid role');
 if(!GOALS.includes(goal))errors.push('Invalid goal');
 if(!Number.isSafeInteger(customers)||customers<0||customers>100000)errors.push('Invalid n8n customer count');
 if(!['none','other automation','n8n prototype','n8n production'].includes(prior))errors.push('Invalid platform experience');
 if(prior!=='n8n production'&&customers>0)warnings.push('Customer count conflicts with stated platform experience');
 const claims={},evidence={};
 for(const d of DIMS){
   const c=String(raw[d+'Claim']??'').trim();
   if(!/^[0-2]$/.test(c))errors.push('Invalid or missing '+d+' claim');
   claims[d]=/^[0-2]$/.test(c)?Number(c):0;
   evidence[d]=clean(raw[d+'Evidence']);
   if(claims[d]===2&&!evidence[d])warnings.push(d+': strong claim without evidence');
 }
 if(prior==='none'&&claims.technical>0)warnings.push('Technical claim conflicts with no automation experience');
 if(prior!=='n8n production'&&claims.technical===2)warnings.push('Production skill claim needs n8n-specific verification');
 return {name,segment,role,goal,customers:Number.isFinite(customers)?customers:null,prior,claims,evidence,errors,warnings};
}
function verifiedRecord(r){return r&&['pass','fail'].includes(r.result)&&clean(r.ref)&&clean(r.reviewer)?{result:r.result,ref:clean(r.ref),reviewer:clean(r.reviewer)}:null;}
function assess(p,trusted={},start=new Date().toISOString(),now=new Date().toISOString()){
 const review={},points={},blockers=[],gaps=[];
 for(const d of DIMS){
   review[d]=verifiedRecord(trusted[d]);
   points[d]=review[d]?.result==='pass'?4:review[d]?.result==='fail'?0:p.evidence[d]?2:p.claims[d]>0?1:0;
   if(review[d]?.result!=='pass')gaps.push(d);
 }
 const reseller=p.segment==='reseller',enterprise=p.segment==='systems integrator';
 const reconciliation=verifiedRecord(trusted.claimsReconciled)?.result==='pass';
 if(p.errors.length)blockers.push('Intake correction required');
 if(p.warnings.length&&!reconciliation)blockers.push('Resolve conflicting or unsupported claims');
 for(const d of DIMS)if(review[d]?.result!=='pass')blockers.push(d+' evidence not approved');
 const pathway=p.errors.length?'Intake correction':reseller?'Reseller activation':enterprise?'Enterprise delivery':p.prior==='n8n production'?'Fast-track evidence review':p.prior==='other automation'||p.prior==='n8n prototype'?'Platform bridge':'Foundations';
 const ready=blockers.length===0;
 const verifiedReadiness=Math.round((4-gaps.length)/4*100);
 const diagnosticSignal=Math.round(DIMS.reduce((s,d)=>s+points[d],0)/16*100);
 const order=reseller||p.role==='sales / presales'?['commercial','technical','security','delivery']:enterprise?['technical','security','delivery','commercial']:p.role==='delivery / trainer'?['delivery','technical','security','commercial']:['technical','commercial','security','delivery'];
 const techIds=p.prior==='none'?['quick','essentials','templates']:p.prior==='other automation'?['integrations','templates','errors']:p.prior==='n8n prototype'?['practice','errors']:['practice','errors'];
 if(p.goal==='explore AI agents')techIds.push('agents');
 const definitions={
 technical:reseller?{task:'Record a local-language product demo, explain technical boundaries, and identify an implementation partner.',ids:['quick','partner'],proof:'Demo recording + implementation referral'}:{task:'Build or adapt a workflow for your chosen client use case. Include a trigger, API call, validation, tests and error path.',ids:techIds,proof:'Redacted workflow JSON + success and failure run evidence'},
 commercial:{task:p.evidence.commercial?'Adapt your existing offer into one priced n8n-specific package; define buyer, scope, margin and exclusions.':'Create a one-page service offer, discovery checklist, price and delivery assumptions.',ids:['partner'],proof:'Offer, scope and commercial assumptions'},
 security:{task:'Document data flow, least-privilege credentials, redaction, audit findings and escalation.',ids:['audit','errors'],proof:'Security checklist and redacted audit evidence'},
 delivery:{task:'Run acceptance tests; document monitoring, rollback, handover and the support owner.',ids:['practice','errors'],proof:'Acceptance tests + runbook and handover'}
 };
 if(reseller){definitions.commercial={task:'Build a regional opportunity pipeline, offer positioning and a deal referral route.',ids:['partner'],proof:'Regional opportunity map + referral and handoff rules'};definitions.delivery={task:'Rehearse a sales-to-delivery handoff and train a second local seller using the same materials.',ids:['partner','docs'],proof:'Train-the-trainer recording + support ownership map'};}
 if(enterprise){definitions.technical.task+=' Include architecture, environments and integration tests.';definitions.security.task+=' Include identity, access reviews, residency and change control.';definitions.delivery.task+=' Include train-the-trainer and incident ownership.';}
 const milestones=order.map((d,i)=>{
   const def=definitions[d],day=[7,14,21,30][i],due=new Date(Date.parse(start)+day*86400000).toISOString();
   const done=review[d]?.result==='pass',failed=review[d]?.result==='fail',submitted=!!p.evidence[d];
   const state=done?'verified':failed?'rework':submitted?'submitted — review required':'not started';
   const mode=done?'skip verified':failed?'targeted rework':submitted?'review transferable evidence':'learn and demonstrate';
   return {id:d,day,due,task:done?'Already verified — no repeat training.':def.task,proof:def.proof,resources:done?[]:def.ids.map(x=>CATALOGUE[x]),state,mode,overdue:!done&&Date.parse(now)>Date.parse(due)};
 });
 const status=p.errors.length?'invalid':ready?(reseller?'reseller-ready candidate':'delivery-ready candidate'):'development';
 const next=milestones.find(m=>m.state!=='verified');
 const nextAction=p.errors.length?'Correct intake before starting':p.warnings.length&&!reconciliation?'Human review: reconcile claims':ready?'Human decision: eligibility, references and partner approval':milestones.some(m=>m.overdue)?'Escalate overdue milestone to enablement owner':milestones.some(m=>m.state.includes('review')||m.state==='rework')?'Reviewer: inspect evidence or rework':'Partner: complete next unverified milestone';
 return {rubric:'0.2',pathway,role:p.role,goal:p.goal,status,score:diagnosticSignal,diagnosticSignal,verifiedReadiness,points,blockers,gaps,milestones,nextAction,nextMilestone:next?.id||'complete',humanReview:ready||p.errors.length>0||(p.warnings.length>0&&!reconciliation)||milestones.some(m=>m.overdue||m.state==='rework'||m.state.includes('review')),courseCompletion:clean(trusted.courseCompletion)||'not recorded',ai:'not used'};
}
function row(caseId,p,review,start,now,previous={}){
 const r=assess(p,review,start,now),ready=r.status.endsWith('ready candidate');
 const readyAt=ready?(finiteDate(previous.readyAt)?previous.readyAt:now):'';
 return {caseId,profileJson:JSON.stringify(p),reviewJson:JSON.stringify(review),resultJson:JSON.stringify(r),status:r.status,pathway:r.pathway,role:p.role,nextAction:r.nextAction,startedAt:start,checkedAt:now,readyAt,diagnosticSignal:r.diagnosticSignal,verifiedReadiness:r.verifiedReadiness,reviewNeeded:r.humanReview};
}
function metrics(rows){
 const valid=rows.filter(x=>x.status!=='invalid'&&x.status!=='review-data-error');
 const ready=valid.filter(x=>x.status.endsWith('ready candidate'));
 const times=ready.filter(x=>finiteDate(x.readyAt)&&finiteDate(x.startedAt)).map(x=>(Date.parse(x.readyAt)-Date.parse(x.startedAt))/86400000);
 const byPathway={};
 for(const x of valid){const g=byPathway[x.pathway]??={cases:0,readyCandidates:0,reviewQueue:0,verifiedTotal:0};g.cases++;g.readyCandidates+=Number(x.status.endsWith('ready candidate'));g.reviewQueue+=Number(x.reviewNeeded===true);g.verifiedTotal+=Number(x.verifiedReadiness||0);}
 return {cases:rows.length,validCases:valid.length,invalidCases:rows.filter(x=>x.status==='invalid').length,reviewDataErrors:rows.filter(x=>x.status==='review-data-error').length,readyCandidates:ready.length,reviewQueue:rows.filter(x=>x.reviewNeeded===true).length,meanVerifiedReadiness:valid.length?Math.round(valid.reduce((s,x)=>s+Number(x.verifiedReadiness||0),0)/valid.length):null,meanDaysToCurrentReadiness:times.length?Math.round(times.reduce((s,x)=>s+x,0)/times.length*10)/10:null,byPathway,certificationCompletions:'not integrated; use LMS records'};
}
function renderPlan(r){
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 if(r.status==='invalid')return '<h1>Intake correction required</h1><p>Please correct your intake before starting.</p>';
 const cards=r.milestones.map(m=>'<section><h2>Day '+m.day+' · '+esc(m.id)+'</h2><p><strong>'+esc(m.mode)+'</strong></p><p>'+esc(m.task)+'</p><p>Evidence: '+esc(m.proof)+'</p><ul>'+m.resources.map(x=>'<li><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a></li>').join('')+'</ul></section>').join('');
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Your activation sprint</title><style>body{font:16px system-ui;max-width:760px;margin:36px auto;padding:0 20px;color:#242028}h1{font-size:32px}section{border:1px solid #ddd;border-radius:10px;padding:12px 20px;margin:14px 0}a{color:#a73552}small{color:#666}</style><h1>Your 30-day activation sprint</h1><p>'+esc(r.pathway)+' · '+esc(r.role)+'</p><p><strong>'+r.verifiedReadiness+'% verified readiness</strong> · '+r.diagnosticSignal+'% indicative diagnostic signal</p><p>'+esc(r.nextAction)+'</p>'+cards+'<small>Prototype: recommendations are not certification or partner approval. Existing course links are public; commercial evidence tasks are proposed, not official n8n certifications.</small></html>';
}
