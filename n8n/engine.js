// Canonical v0.3.1 deterministic decision engine. Data in, data out; no external calls.
const DIMS=['technical','commercial','delivery','security'];
const SEGMENTS=['solo consultant','small agency','automation agency','systems integrator','reseller','technology partner'];
const ROLES=['founder / practice lead','builder / developer','sales / presales','delivery / trainer'];
const GOALS=['launch first offer','deliver first workflow','scale delivery','activate reseller','explore AI agents'];
const PRIOR=['none','other automation','n8n prototype','n8n production'];
const CATALOGUE={
 academy:{title:'n8n Academy · find current courses',url:'https://learn.n8n.io/',kind:'Existing learning'},
 docs:{title:'n8n documentation',url:'https://docs.n8n.io/',kind:'Existing learning'},
 templates:{title:'n8n workflow templates',url:'https://n8n.io/workflows/',kind:'Existing learning'},
 security:{title:'n8n security guidance',url:'https://docs.n8n.io/deploy/host-n8n/configure-n8n/security',kind:'Existing learning'},
 commercial:{title:'Draft commercial practice kit',url:'playbooks.html',kind:'Candidate-created example'},
};
const clean=v=>typeof v==='string'?v.trim().slice(0,500):'';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function normalise(raw){
 const errors=[],warnings=[],name=clean(raw.name),segment=clean(raw.segment),role=clean(raw.role)||ROLES[0],goal=clean(raw.goal)||GOALS[0],prior=clean(raw.prior);
 const ct=String(raw.customers??'').trim(),customers=/^\d+$/.test(ct)?Number(ct):NaN;
 if(!name)errors.push('Enter a fictional business name.');
 if(!SEGMENTS.includes(segment))errors.push('Choose a valid partner type.');
 if(!ROLES.includes(role))errors.push('Choose a valid role.');
 if(!GOALS.includes(goal))errors.push('Choose a valid goal.');
 if(!PRIOR.includes(prior))errors.push('Choose platform experience.');
 if(!Number.isSafeInteger(customers)||customers<0||customers>100000)errors.push('Enter a valid whole number of paying n8n customers.');
 if(prior!=='n8n production'&&customers>0)warnings.push('Clarify paying n8n customers versus stated platform experience.');
 const behaviours={};for(const d of DIMS){const v=raw[d+'Outcome']; behaviours[d]=v==='yes'||v==='no' ? v:'unknown';}
 return {name,segment,role,goal,prior,customers:Number.isSafeInteger(customers)?customers:null,behaviours,errors,warnings};
}
function verifiedRecord(r){return r&&['pass','fail'].includes(r.result)&&clean(r.ref)&&clean(r.reviewer)?{result:r.result,ref:clean(r.ref),reviewer:clean(r.reviewer)}:null;}
// Static checks are deliberately limited: they never execute arbitrary uploads or certify security.
const BASE='n8n-nodes-base.', AI='@n8n/n8n-nodes-langchain.';
const TRIGGERS=new Set(['manualTrigger','webhook','formTrigger','scheduleTrigger','executeWorkflowTrigger','chatTrigger','emailReadImap','gmailTrigger','slackTrigger','googleSheetsTrigger','hubspotTrigger','salesforceTrigger','telegramTrigger'].map(t=>BASE+t).concat(AI+'chatTrigger'));
const INTEGRATIONS=new Set(['httpRequest','googleSheets','hubspot','slack','postgres','salesforce','openAi','gmail','notion','airtable','microsoftTeams','microsoftOutlook','mysql','telegram','redis','s3','stripe','github','gitlab','jira','zendesk','googleDrive','googleCalendar','twilio','awsLambda'].map(t=>BASE+t).concat(['openAi','lmChatOpenAi','lmChatAnthropic','lmChatGoogleGemini','agent','vectorStorePinecone','embeddingsOpenAi'].map(t=>AI+t)));
const secretKey=k=>/^(?:api[-_ ]?key|x[-_ ]?api[-_ ]?key|access[-_ ]?token|refresh[-_ ]?token|token|password|passwd|client[-_ ]?secret|authorization|proxy[-_ ]?authorization|secret|secret[-_ ]?key|private[-_ ]?key|cookie|set[-_ ]?cookie)$/i.test(k);
const redacted=v=>typeof v==='string'&&(/^(?:=?\{\{[\s\S]+\}\}|<REDACTED>|REDACTED|\*{3,})$/i.test(v.trim()));
function hasSecret(x){
 if(typeof x==='string')return !redacted(x)&&/(?:sk-(?:proj-)?[A-Za-z0-9_-]{12,}|AKIA[A-Z0-9]{16}|Bearer\s+[A-Za-z0-9._~+/-]{8,}|Basic\s+[A-Za-z0-9+/=]{8,}|gh[pousr]_[A-Za-z0-9_]{12,}|xox[baprs]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|[?&](?:api[_-]?key|access[_-]?token|token|password|secret|client[_-]?secret)=(?!REDACTED(?:&|$))[^&\s]+|https?:\/\/[^/\s]+:[^/\s]+@)/i.test(x);
 if(!x||typeof x!=='object')return false;
 if(typeof x.name==='string'&&secretKey(x.name)&&typeof x.value==='string'&&x.value.trim()&&!redacted(x.value))return true;
 return Object.entries(x).some(([k,v])=>(secretKey(k)&&typeof v==='string'&&v.trim()&&!redacted(v))||hasSecret(v));
}
function lintWorkflow(input){
 let w;const issues=[];if(typeof input!=='string'||input.length>150000)return {pass:false,issues:['Provide a workflow JSON under 150 KB.']};
 try{w=JSON.parse(input)}catch{return {pass:false,issues:['Invalid JSON.']}}
 if(!w||!Array.isArray(w.nodes)||!w.nodes.length||w.nodes.length>100||!w.connections||typeof w.connections!=='object'||Array.isArray(w.connections))return {pass:false,issues:['Expected an n8n workflow with 1–100 nodes and a connections object.']};
 if(w.nodes.some(n=>!n||typeof n.type!=='string'||typeof n.name!=='string'||!n.name.trim()||!/^(@[a-z0-9-]+\/)?n8n[-a-z0-9]+\.[a-z][a-z0-9]*$/i.test(n.type)))return {pass:false,issues:['Malformed node metadata.']};
 const names=new Set(w.nodes.map(n=>n.name));if(names.size!==w.nodes.length)issues.push('Use unique node names.');
 const triggers=w.nodes.filter(n=>TRIGGERS.has(n.type)&&!n.disabled);
 if(!triggers.length)issues.push('Include a recognised, enabled trigger.');
 const edges=new Map([...names].map(n=>[n,new Set()]));
 const active=new Set(w.nodes.filter(n=>!n.disabled).map(n=>n.name));
 for(const [from,branches] of Object.entries(w.connections)){
  if(!names.has(from)||!branches||typeof branches!=='object'||Array.isArray(branches)){issues.push('Invalid source connection.');continue;}
  for(const [kind,ports] of Object.entries(branches)){
   if(!Array.isArray(ports)||!(/^(main|ai_[a-zA-Z0-9_]+)$/.test(kind))){issues.push('Malformed connections.');continue;}
   for(const port of ports){if(!Array.isArray(port)){issues.push('Malformed connection port.');continue;}
    for(const c of port){if(!c||!names.has(c.node)||c.type!==kind||!Number.isInteger(c.index)||c.index<0){issues.push('Invalid destination connection.');continue;}
     if(active.has(from)&&active.has(c.node)){if(kind==='main')edges.get(from).add(c.node);else edges.get(c.node).add(from);}
    }
   }
  }
 }
 const reachable=new Set(triggers.map(n=>n.name)),queue=[...reachable];while(queue.length){for(const dest of edges.get(queue.shift())||[])if(!reachable.has(dest)){reachable.add(dest);queue.push(dest);}}
 if(w.nodes.some(n=>!n.disabled&&!reachable.has(n.name)))issues.push('Connect enabled nodes to a recognised trigger.');
 if(!w.nodes.some(n=>INTEGRATIONS.has(n.type)&&reachable.has(n.name)&&!n.disabled))issues.push('Include a connected, recognised integration or API node; other integrations need manual inspection.');
 if(!w.nodes.some(n=>reachable.has(n.name)&&!TRIGGERS.has(n.type)&&(n.retryOnFail===true||(n.onError==='continueErrorOutput'&&(w.connections[n.name]?.main||[]).slice(1).some(port=>Array.isArray(port)&&port.length)))))issues.push('Show a connected error output or explicit retry strategy.');
 if(hasSecret(w))issues.push('Potential plaintext secret: redact before submission.');
 return {pass:issues.length===0,issues:[...new Set(issues)],note:'Static structure and common secret patterns only; not a runtime or security audit.'};
}
function validReference(v){
 // Conservative public DNS-shaped HTTPS links only. No DNS, redirects or network access.
 if(v.length>500||/[\s\\\x00-\x1f\x7f]/.test(v))return false;
 const m=v.match(/^https:\/\/([a-z0-9.-]+)(?::443)?(?:[/?#][^\s]*)?$/i);
 if(!m)return false;
 const host=m[1].toLowerCase(),parts=host.split('.');
 return parts.length>=2&&parts.every(x=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(x))&&/^[a-z]{2,63}$/.test(parts.at(-1))&&!/^(?:localhost|local|internal|lan|home|test|onion|arpa|example)$/.test(parts.at(-1))&&!/(?:^|\.)localhost(?:\.|$)/.test(host)&&!hasSecret(v);
}
function validateEvidence(d,kind,value){
 const v=typeof value==='string'?value.trim():'';
 if(!DIMS.includes(d))return {pass:false,issues:['Unknown milestone.']};
 if(kind==='workflow'&&d==='technical')return lintWorkflow(v);
 if(kind==='reference'&&validReference(v))return {pass:true,issues:[],note:'Public HTTPS reference format only; not fetched or verified.'};
 return {pass:false,issues:['Provide a public HTTPS reference or a redacted technical workflow JSON; private addresses, credentials and placeholder text are not evidence.']};
}
function assess(p,trusted={},evidence={},start='2026-12-22T00:00:00Z',now=start){
 const reseller=p.segment==='reseller',enterprise=p.segment==='systems integrator',tech=p.segment==='technology partner',founder=p.role===ROLES[0],builder=p.role===ROLES[1],sales=p.role===ROLES[2],trainer=p.role===ROLES[3],solo=p.segment==='solo consultant';
 const path=p.errors.length?'Intake correction':tech?'Technology integration':reseller?'Reseller activation':enterprise?'Enterprise delivery':p.prior==='n8n production'?'Fast-track evidence review':p.prior==='none'?'Foundations':'Platform bridge';
 const order=founder||sales||reseller?['commercial','technical','delivery','security']:trainer?['delivery','technical','security','commercial']:['technical','delivery','security','commercial'];
 const owned=solo?DIMS:founder?['commercial','delivery']:sales?['commercial','technical']:trainer?['delivery','security']:['technical','security','delivery'];
 const defs={
 technical:{task:p.prior==='none'?'Complete QS101 / N8N101 and adapt a simple workflow template.':p.prior==='other automation'?'Translate a familiar automation into n8n; practise API and error handling (N8N102).':p.customers>0?'Prepare a redacted production workflow and success/failure run evidence.':'Complete an n8n workflow with an integration and an error path (N8N103).',ids:['academy','templates'],proof:'Redacted workflow JSON + run evidence'},
 commercial:{task:'Define buyer, discovery questions, scope, price and delivery assumptions.',ids:['commercial'],proof:'One-page offer and scoped proposal'},
 delivery:{task:'Define acceptance tests, monitoring, handover and the support owner.',ids:['docs'],proof:'Acceptance test and handover plan'},
 security:{task:'Map data flow, credential boundaries, redaction and escalation.',ids:['security'],proof:'Security checklist and redacted evidence'}
 };
 if(p.goal===GOALS[1])defs.delivery.task='Deliver a first scoped workflow; agree acceptance tests and handover.';
 if(p.goal===GOALS[2])defs.delivery.task='Standardise repeatable delivery, monitoring and incident ownership across projects.';
 
 if(p.goal===GOALS[3])defs.commercial.task='Map regional buyers, referral criteria and handoff ownership.';
 if(reseller){defs.technical={task:'Record a local-language product demo and explain implementation boundaries.',ids:['academy'],proof:'Demo recording and implementation referral'};defs.commercial.task='Build a regional opportunity map and referral route.';defs.delivery.task='Train a second local seller using the same materials; rehearse a handoff.';defs.security.task='Identify customer-data boundaries and route technical security questions to delivery partners.';}
 if(enterprise){defs.delivery.task+=' Define train-the-trainer ownership and operational acceptance.';defs.security.task+=' Include identity, access reviews, residency and change control.';}
 if(tech){defs.technical.task='Build a joint integration example and document node/API behaviour and limitations.';defs.commercial.task='Define joint solution positioning, customer fit and co-marketing ownership.';defs.delivery.task='Publish a reference workflow and maintain a support escalation route.';defs.security.task='Document integration auth scopes and data boundaries.';}
 if(!solo&&(founder||sales)&&!reseller)defs.technical.task='Agree the use case and invite a technical teammate to demonstrate implementation; you own discovery and scope.';
 if(sales&&!reseller)defs.technical.task='Demonstrate the use case and explain technical boundaries; escalate implementation to a builder.';
 if(p.goal===GOALS[4])defs.technical.task+=' Once foundations are complete, explore AI201 and test an agent with a human fallback.';
 for(const d of DIMS)if(p.behaviours[d]==='yes')defs[d].task+=' Reuse your existing work rather than starting from scratch; submit evidence when ready.';
 const used=new Set(),reconciled=verifiedRecord(trusted.claimsReconciled)?.result==='pass';
 const conflict=p.warnings.length>0&&!reconciled,blockers=[...p.errors,...(conflict?p.warnings:[])],reviewQueue=[];
 const milestones=order.map((d,i)=>{const def=defs[d],review=verifiedRecord(trusted[d]),ev=evidence[d],day=[7,14,21,30][i],due=new Date(Date.parse(start)+day*86400000).toISOString(),delegated=!owned.includes(d);
 let state=review?.result==='pass'?'verified':review?.result==='fail'?'rework':ev?.pass?'submitted — review required':ev?'rework':delegated?'team-owned':'not started';
 if(state==='submitted — review required'&&!conflict&&!p.errors.length)reviewQueue.push({dimension:d,owner:enterprise&&['technical','security'].includes(d)?'Solutions Engineering':'Partner Enablement'});
 const resources=state==='verified'?[]:def.ids.filter(id=>!used.has(id)&&(used.add(id),true)).map(id=>CATALOGUE[id]);
 return {id:d,day,due,task:state==='verified'?'Already verified — no repeat training.':delegated?'Assign to the appropriate teammate. '+def.task:def.task,proof:def.proof,state,delegated,resources,overdue:state!=='verified'&&Date.parse(now)>Date.parse(due),issues:ev?.issues||[]};});
 const done=milestones.filter(m=>m.state==='verified').length,personal=milestones.filter(m=>!m.delegated),personalDone=personal.filter(m=>m.state==='verified').length;
 const ready=done===DIMS.length&&!blockers.length;
 const next=milestones.find(m=>!m.delegated&&m.state!=='verified')||milestones.find(m=>m.state!=='verified');
 const nextAction=p.errors.length?'Correct intake before starting':conflict?'Partner: clarify inconsistent answers':ready?'Human decision: eligibility and partner approval':next?.state==='rework'?'Partner: correct evidence and resubmit':reviewQueue.length?'Reviewer: inspect pre-checked evidence':next?.delegated?'Invite the responsible teammate':next?.overdue?'Partner: resume overdue milestone':'Partner: complete '+(next?.id||'next milestone');
 return {rubric:'0.3.1',pathway:path,role:p.role,goal:p.goal,status:p.errors.length?'invalid':ready?'ready candidate':done?'in progress':'development',verifiedReadiness:done*25,verifiedCount:done,personalDone,personalTotal:personal.length,milestones,blockers,nextAction,reviewQueue,humanReview:ready||reviewQueue.length>0,courseCompletion:'not integrated'};
}
function fixtureReview(f){const r={};for(const d of DIMS)if(f.reviewAll||(f.reviewExceptSecurity&&d!=='security'))r[d]={result:'pass',ref:'synthetic reference '+d,reviewer:'synthetic reviewer'};if(f.reconciled)r.claimsReconciled={result:'pass',ref:'synthetic clarification',reviewer:'synthetic reviewer'};return r;}
function renderPlan(r,caseId=''){return '<h1>Your 30-day activation sprint</h1><p>Case: '+esc(caseId||'browser simulation')+'</p><p>'+esc(r.pathway)+' · '+esc(r.role)+'</p><p>'+r.verifiedCount+'/4 organisation milestones verified. '+esc(r.nextAction)+'</p>'+r.blockers.map(b=>'<p>'+esc(b)+'</p>').join('')+r.milestones.map(m=>'<section><h2>Day '+m.day+' · '+esc(m.id)+'</h2><p>'+esc(m.state)+' — '+esc(m.task)+'</p><p>Evidence: '+esc(m.proof)+'</p>'+m.resources.map(x=>'<p><a href="'+esc(x.url.startsWith('http')?x.url:'https://kitti.borissza.com/n8n/'+x.url)+'">'+esc(x.title)+'</a></p>').join('')+'</section>').join('')+'<p>Fictional prototype. Not partner approval or certification.</p>';}
// The same fixture harness is executed by Node and the n8n scoring sub-workflow.
function runTests(fixtures){
 const results=[],check=(id,fn)=>{try{if(!fn())throw Error('assertion false');results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:e.message})}};
 const get=id=>fixtures.find(f=>f.id===id),evalF=(id,review=false,ev={})=>{const f=get(id);return assess(normalise(f),review?fixtureReview(f):{},ev,'2026-12-22T00:00:00Z',f.overdue?'2027-02-01T00:00:00Z':'2026-12-22T00:00:00Z')};
 for(const f of fixtures)check('profile:'+f.id,()=>{const r=evalF(f.id,!!(f.reviewAll||f.reviewExceptSecurity));return (!f.expected||r.pathway===f.expected)&&(!f.expectedReady||r.status==='ready candidate')&&r.milestones.length===4});
 for(const f of fixtures)check('day0:no-review:'+f.id,()=>!evalF(f.id).humanReview);
 check('junk rejected',()=>['N/A','TBD','.','none yet'].every(v=>!validateEvidence('technical','reference',v).pass));
 check('founder role',()=>evalF('founder').milestones[0].id==='commercial'&&evalF('founder').milestones.find(m=>m.id==='technical').delegated);
 check('veteran no conflict',()=>!evalF('veteran').blockers.length);
 check('builder no conflict',()=>!evalF('n8n-builder').blockers.length);
 check('genuine conflict',()=>evalF('contradiction').blockers.length===1&&!evalF('contradiction').humanReview);
 check('reconciliation parity',()=>evalF('reconciled',true).status==='ready candidate');
 check('no untrusted approvals',()=>evalF('injection').verifiedCount===0);
 check('enterprise trainer starts delivery',()=>evalF('enterprise-trainer').milestones[0].id==='delivery');
 check('tech partner distinct',()=>evalF('tech-partner').milestones[0].task.includes('joint integration'));
 check('reseller trainer',()=>evalF('reseller').milestones.find(x=>x.id==='delivery').task.includes('Train a second'));
 check('no repeated resources',()=>fixtures.every(f=>{const ids=evalF(f.id).milestones.flatMap(m=>m.resources.map(x=>x.url));return ids.length===new Set(ids).size}));
 check('goal changes content',()=>GOALS.every(g=>JSON.stringify(assess(normalise({...get('founder'),goal:g})).milestones)!==JSON.stringify(assess(normalise({...get('founder'),goal:g===GOALS[0]?GOALS[1]:GOALS[0]})).milestones)));
 check('customer count affects production plan',()=>[0,5].map(customers=>assess(normalise({...get('established'),customers,role:ROLES[1]})).milestones[0].task).reduce((a,b)=>a!==b));
 const good=JSON.stringify({nodes:[{name:'Start',type:'n8n-nodes-base.manualTrigger'},{name:'API',type:'n8n-nodes-base.httpRequest',retryOnFail:true}],connections:{Start:{main:[[{node:'API',type:'main',index:0}]]}}});
 check('valid workflow static precheck',()=>lintWorkflow(good).pass);
 check('malformed workflow rejected',()=>!lintWorkflow('{bad').pass);
 check('missing trigger rejected',()=>!lintWorkflow(JSON.stringify({nodes:[{name:'API',type:'n8n-nodes-base.httpRequest',retryOnFail:true}],connections:{}})).pass);
 check('plaintext secret rejected',()=>!lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"parameters":{"apiKey":"secret12345"}')).pass);
 check('workflow rework self service',()=>{const r=evalF('n8n-builder',false,{technical:lintWorkflow('bad')});return !r.humanReview&&r.milestones[0].state==='rework'});
 check('validated submission queued not verified',()=>{const r=evalF('n8n-builder',false,{technical:lintWorkflow(good)});return r.humanReview&&r.verifiedCount===0&&r.reviewQueue[0].owner==='Partner Enablement'});
 check('enterprise technical goes to SE',()=>evalF('enterprise-trainer',false,{technical:lintWorkflow(good)}).reviewQueue[0].owner==='Solutions Engineering');
 check('review fail not queued again',()=>{const p=normalise(get('n8n-builder')),r=assess(p,{technical:{result:'fail',ref:'x',reviewer:'test'}},{technical:lintWorkflow(good)});return !r.humanReview&&r.milestones[0].state==='rework'});
 check('security has unique resource at Day 0',()=>fixtures.filter(f=>f.expected!=='Intake correction').every(f=>evalF(f.id).milestones.find(m=>m.id==='security').resources.some(x=>x.url.includes('/configure-n8n/security'))));
 check('experienced builder reports technical outcome',()=>get('n8n-builder').technicalOutcome==='yes'&&evalF('n8n-builder').milestones[0].task.includes('Reuse your existing work'));
 check('recognised Salesforce integration',()=>lintWorkflow(good.replace('httpRequest','salesforce')).pass);
 check('recognised OpenAI integration',()=>lintWorkflow(good.replace('n8n-nodes-base.httpRequest','@n8n/n8n-nodes-langchain.openAi')).pass);
 check('fake trigger rejected',()=>!lintWorkflow(good.replace('manualTrigger','fakeTrigger')).pass);
 check('fake integration rejected',()=>!lintWorkflow(good.replace('httpRequest','fakeHttpRequest')).pass);
 check('disconnected nodes rejected',()=>{const w=JSON.parse(good);w.connections={};return !lintWorkflow(JSON.stringify(w)).pass});
 check('unreachable extra node rejected',()=>{const w=JSON.parse(good);w.nodes.push({name:'Other',type:'n8n-nodes-base.set'});return !lintWorkflow(JSON.stringify(w)).pass});
 check('disabled integration rejected',()=>!lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"disabled":true')).pass);
 check('invalid destination port rejected',()=>!lintWorkflow(good.replace('"index":0','"index":-1')).pass);
 check('header secret rejected',()=>!lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"parameters":{"headerParameters":{"parameters":[{"name":"X-API-Key","value":"synthetic-secret"}]}}')).pass);
 check('query secret rejected',()=>!lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"parameters":{"url":"https://example.com/?token=synthetic-secret"}')).pass);
 check('redacted header accepted',()=>lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"parameters":{"headerParameters":{"parameters":[{"name":"Authorization","value":"REDACTED"}]}}')).pass);
 check('credential reference accepted',()=>lintWorkflow(good.replace('"retryOnFail":true','"retryOnFail":true,"credentials":{"httpHeaderAuth":{"id":"reference-id","name":"Demo Credential"}}')).pass);
 check('private or ambiguous URLs rejected',()=>['https://127.0.0.1/admin','https://[::1]/','https://10.1.2.3/','https://2130706433/','https://0x7f000001/','https://localhost/','https://host.internal/','https://user:pass@example.com/','https://example.com\\@127.0.0.1/','https://%31%32%37.0.0.1/','https://example.com/?token=secret'].every(v=>!validateEvidence('technical','reference',v).pass));
 check('public HTTPS format accepted',()=>validateEvidence('commercial','reference','https://example.invalid/redacted-evidence').pass&&validateEvidence('security','reference','https://docs.n8n.io/deploy/host-n8n/configure-n8n/security').pass);
 check('render safely',()=>!renderPlan(assess(normalise(get('xss'))),'<script>').includes('<script>'));
 return {version:'0.3.1',total:results.length,passed:results.filter(x=>x.pass).length,results};
}
