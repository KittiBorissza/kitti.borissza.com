// Partner Activation Engine v0.1 — deterministic, no network or AI.
const DIMS = ['technical','commercial','delivery','security'];
const SEGMENTS = ['solo consultant','small agency','automation agency','systems integrator','reseller'];
const CATALOGUE = {
 foundation: {title:'n8n Academy: Foundations / Essentials',url:'https://n8n.io/education/'},
 integrations:{title:'n8n Academy: Integrations and AI in practice',url:'https://n8n.io/education/'},
 templates:{title:'n8n workflow templates',url:'https://n8n.io/workflows/'},
 errors:{title:'Handle errors gracefully',url:'https://docs.n8n.io/flow-logic/error-handling/'},
 audit:{title:'Security audit',url:'https://docs.n8n.io/hosting/securing/security-audit/'},
 partner:{title:'Expert Partner programme',url:'https://n8n.io/expert-partners/'},
 docs:{title:'n8n documentation',url:'https://docs.n8n.io/'}
};
const clean = v => typeof v === 'string' ? v.trim().slice(0,500) : '';
function normalise(raw) {
 const errors=[], warnings=[];
 const name=clean(raw.name), segment=clean(raw.segment).toLowerCase();
 const customerText=String(raw.customers??'').trim();
 const customers=/^\d+$/.test(customerText)?Number(customerText):NaN;
 const prior=clean(raw.prior);
 if(!name)errors.push('Missing business name');
 if(!SEGMENTS.includes(segment))errors.push('Invalid segment');
 if(!Number.isSafeInteger(customers)||customers<0||customers>100000)errors.push('Invalid n8n customer count');
 if(!['none','other automation','n8n prototype','n8n production'].includes(prior))errors.push('Invalid platform experience');
 if(prior!=='n8n production' && customers>0)warnings.push('Customer count conflicts with stated platform experience');
 const claims={}, evidence={};
 for(const d of DIMS){
   const c=String(raw[d+'Claim']??'').trim();
   if(!/^[0-2]$/.test(c))errors.push('Invalid or missing '+d+' claim');
   claims[d]=/^[0-2]$/.test(c)?Number(c):0;
   evidence[d]=clean(raw[d+'Evidence']);
   if(claims[d]===2&&!evidence[d])warnings.push(d+': strong claim without evidence');
 }
 if(prior==='none'&&claims.technical>0)warnings.push('Technical claim conflicts with no automation experience');
 if(prior!=='n8n production'&&claims.technical===2)warnings.push('Production skill claim needs n8n-specific verification');
 return {name,segment,customers:Number.isFinite(customers)?customers:null,prior,claims,evidence,errors,warnings};
}
function assess(p, trustedReview={}, start=new Date().toISOString(), now=new Date().toISOString()) {
 const review = {};
 for(const d of DIMS){
   const r=trustedReview[d];
   // Review data only originates in the protected internal table; never in an intake.
   review[d]=r&&['pass','fail'].includes(r.result)&&clean(r.ref)&&clean(r.reviewer)?{result:r.result,ref:clean(r.ref),reviewer:clean(r.reviewer)}:null;
 }
 const points={}, blockers=[], gaps=[];
 for(const d of DIMS){
   points[d]=review[d]?.result==='pass'?4:review[d]?.result==='fail'?0:p.evidence[d]?2:p.claims[d]>0?1:0;
   if(points[d]<4)gaps.push(d);
 }
 const courseCompletion = clean(trustedReview.courseCompletion) || 'not recorded';
 const score=Math.round(DIMS.reduce((sum,d)=>sum+points[d],0)/16*100);
 const reseller=p.segment==='reseller', enterprise=p.segment==='systems integrator';
 if(p.errors.length)blockers.push('Intake correction required');
 if(p.warnings.length)blockers.push('Resolve conflicting or unsupported claims');
 if(review.security?.result!=='pass')blockers.push('Security/governance evidence not approved');
 if(review.commercial?.result!=='pass')blockers.push('Commercial offer or opportunity evidence not approved');
 if(review.delivery?.result!=='pass')blockers.push(reseller?'Support and handover route not approved':'Delivery evidence not approved');
 if(review.technical?.result!=='pass')blockers.push(reseller?'Technical referral and demo boundary not approved':'n8n practical competency not approved');
 const pathway=p.errors.length?'Intake correction':reseller?'Reseller activation':enterprise?'Enterprise delivery':p.prior==='n8n production'?'Fast-track evidence review':p.prior==='other automation'||p.prior==='n8n prototype'?'Platform bridge':'Foundations';
 const reviewReady=!blockers.length;
 const commercialTrack=review.commercial?.result==='pass'?'verified — no generic training':p.evidence.commercial?'evidence fast-track — adapt existing offer':'offer-building fundamentals';
 const status=p.errors.length?'invalid':reviewReady?(reseller?'reseller-ready candidate':'delivery-ready candidate'):'development';
 const definitions={
 technical:reseller?['Deliver a scoped product demo and name an approved implementation referral.','foundation','partner']:['Build/import a workflow with a webhook or trigger, API call, validation, tests and error path. Attach redacted run evidence.','foundation','integrations','templates','errors'],
 commercial:[p.evidence.commercial?'Adapt existing commercial evidence into one priced n8n-specific offer, target buyer, scope and margin assumptions; reviewer checks transferability rather than assigning generic sales training.':'Show a priced repeatable service offer, ideal customer, discovery checklist and margin assumptions; for resellers show a pipeline and handoff model.','partner'],
 security:['Provide least-privilege credential plan, data-flow diagram, redaction, audit findings and escalation procedure.','audit','errors'],
 delivery:reseller?['Run a mock handoff, support ownership and escalation exercise.','partner','docs']:['Run acceptance tests on a sandbox build, document rollback, monitoring, handover and post-launch owner.','errors','docs']
 };
 if(enterprise){
 definitions.technical[0]+=' Include approved architecture, environments and integration tests.';
 definitions.security[0]+=' Include identity, access reviews, data residency and change control.';
 definitions.delivery[0]+=' Include a train-the-trainer plan, service ownership and incident response.';
 }
 if(reseller){definitions.commercial[0]='Show regional pipeline, local-language demo, deal referral and support handoff; avoid promising implementation without an approved delivery partner.';}
 const order=['technical','commercial','security','delivery'];
 const milestones=order.map((d,i)=>{
   const [task,...ids]=definitions[d]; const due=new Date(new Date(start).getTime()+[7,14,21,30][i]*86400000).toISOString();
   return {id:d,day:[7,14,21,30][i],due,task,resources:ids.map(x=>CATALOGUE[x]),state:review[d]?.result==='pass'?'verified':review[d]?.result==='fail'?'rework':p.evidence[d]?'submitted — review required':'not started',overdue:review[d]?.result!=='pass'&&now>due};
 });
 const nextAction=p.errors.length?'Correct intake before starting':p.warnings.length?'Human review: reconcile claims':reviewReady?'Human decision: eligibility, references and partner approval':milestones.some(m=>m.overdue)?'Escalate overdue milestone to enablement owner':milestones.some(m=>m.state.includes('review')||m.state==='rework')?'Reviewer: inspect evidence or rework':'Partner: complete next unverified milestone';
 return {rubric:'0.1',courseCompletion,commercialTrack,pathway,status,score,points,blockers,gaps,milestones,nextAction,humanReview:reviewReady||p.warnings.length>0||p.errors.length>0||milestones.some(m=>m.overdue||m.state==='rework'||m.state.includes('review')),ai:'not used'};
}
