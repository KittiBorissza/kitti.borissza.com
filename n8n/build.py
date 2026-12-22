import json,uuid,pathlib
P=pathlib.Path('.')
def load(p): return json.loads(p.read_text())
def save(f,w): (P/f).write_text(json.dumps(w,indent=2,ensure_ascii=False)+'\n')
def n(name,t,params,pos,ver=1,**kw): return dict(name=name,type='n8n-nodes-base.'+t,typeVersion=ver,parameters=params,position=pos,id=str(uuid.uuid5(uuid.NAMESPACE_URL,'pae031/'+name)),**kw)
def wf(name,id,nodes,edges):return dict(name=name,id=id,active=False,settings={'executionOrder':'v1','executionTimeout':120},nodes=nodes,connections={a:{'main':[[{'node':b,'type':'main','index':0}]]} for a,b in edges},pinData={})
eid='PAE031ScoringCore'
engine=(P/'engine.js').read_text()
fixtures=(P/'fixtures.js').read_text()
wrapper=r'''
return $input.all().map(i=>{
 const x=i.json;
 if(x.kind==='tests')return {json:runTests(x.fixtures)};
 if(x.kind==='evidence-test'){
  const p=normalise(x.profile),e=validateEvidence(x.dimension,x.evidenceKind,x.value),before=assess(p),after=assess(p,{}, {[x.dimension]:e});
  return {json:{before,after,precheck:e}};
 }
 const p=normalise(x);const result=assess(p);return {json:{...result,html:renderPlan(result)}};
});'''
core=wf('PAE v0.3.1 — shared scoring engine',eid,[n('Receive request','executeWorkflowTrigger',{'inputSource':'passthrough'},[0,0],1.3),n('Deterministic scoring and pre-checks','code',{'jsCode':engine+'\n'+wrapper},[250,0],2)],[('Receive request','Deterministic scoring and pre-checks')])
save('partner-activation.scoring.workflow.json',core)
def call(name,pos):return n(name,'executeWorkflow',{'source':'database','workflowId':{'__rl':True,'mode':'id','value':eid},'mode':'once','options':{'waitForSubWorkflow':True}},pos,1.3)
def formfield(key,label,values=None,typ='text'):
 d={'fieldName':key,'fieldLabel':label,'fieldType':typ,'requiredField':True}
 if values:d.update(fieldType='dropdown',fieldOptions={'values':[{'option':v} for v in values]})
 return d
segments=['solo consultant','small agency','automation agency','systems integrator','reseller','technology partner']
roles=['founder / practice lead','builder / developer','sales / presales','delivery / trainer']
goals=['launch first offer','deliver first workflow','scale delivery','activate reseller','explore AI agents']
prior=['none','other automation','n8n prototype','n8n production']
fields=[formfield('name','Fictional business name'),formfield('segment','Partner type',segments),formfield('customers','Paying n8n customers',typ='number'),formfield('role','Individual role',roles),formfield('goal','Goal',goals),formfield('prior','Automation experience',prior)]
for d,l in [('technical','Built an integration workflow?'),('commercial','Sold a scoped service?'),('delivery','Delivered a client project?'),('security','Documented credential and data handling?')]:fields.append(formfield(d+'Outcome',l,['yes','no','unknown']))
main=wf('Partner Activation Engine v0.3.1 — diagnostic prototype','PAE031Diagnostic',[n('Partner diagnostic','formTrigger',{'formTitle':'Partner Activation Engine v0.3.1','formDescription':'Fictional data only. Unpublished application prototype.','formFields':{'values':fields},'options':{}},[0,0],2.4,webhookId=str(uuid.uuid5(uuid.NAMESPACE_URL,'pae031/form'))),call('Generate role-specific activation plan',[260,0]),n('Show activation plan','form',{'operation':'completion','respondWith':'showText','responseText':'={{ $json.html }}'},[520,0],2.6),n('Try synthetic evidence lifecycle','manualTrigger',{},[0,300]),n('Fictional technical submission','code',{'jsCode':'''return [{json:{kind:'evidence-test',profile:{name:'Example automation consultant',segment:'solo consultant',role:'builder / developer',goal:'deliver first workflow',prior:'other automation',customers:0},dimension:'technical',evidenceKind:'workflow',value:JSON.stringify({nodes:[{name:'Start',type:'n8n-nodes-base.manualTrigger'},{name:'API',type:'n8n-nodes-base.httpRequest',retryOnFail:true}],connections:{Start:{main:[[{node:'API',type:'main',index:0}]]}}})}}];'''},[260,300],2),call('Pre-check and route synthetic evidence',[520,300])],[('Partner diagnostic','Generate role-specific activation plan'),('Generate role-specific activation plan','Show activation plan'),('Try synthetic evidence lifecycle','Fictional technical submission'),('Fictional technical submission','Pre-check and route synthetic evidence')])
save('partner-activation.workflow.json',main)
test=wf('PAE v0.3.1 — regression tests','PAE031Regression',[n('Run synthetic test suite','manualTrigger',{},[0,0]),n('Load shared profiles','code',{'jsCode':fixtures+'\nreturn [{json:{kind:"tests",fixtures:FIXTURES}}];'},[240,0],2),call('Run canonical test harness',[480,0]),n('Assert all results','code',{'jsCode':'const r=$input.first().json; if(r.passed!==r.total)throw Error(JSON.stringify(r.results.filter(x=>!x.pass))); return [{json:r}];'},[720,0],2)],[('Run synthetic test suite','Load shared profiles'),('Load shared profiles','Run canonical test harness'),('Run canonical test harness','Assert all results')])
save('partner-activation.test.workflow.json',test)
