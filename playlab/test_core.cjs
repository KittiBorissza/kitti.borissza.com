const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els=new Map();
function make(id){return {id,value:'',hidden:false,disabled:false,checked:false,textContent:'',dataset:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},setAttribute(){},removeAttribute(){},focus(){},firstElementChild:{textContent:''}}}
const el=id=>{if(!els.has(id))els.set(id,make(id));return els.get(id)};
const gate=[make('g1'),make('g2'),make('g3')];
const env={document:{getElementById:el,querySelectorAll:s=>s==='.gate'?gate:[],documentElement:{}},window:{},navigator:{},console};
vm.createContext(env);vm.runInContext(code,env);
const run=expr=>vm.runInContext(expr,env);let passed=0;
function test(name,fn){fn();passed++;console.log('PASS '+name)}
function setup(goal='Compare shapes',place='Fictional courtyard',minutes=45,size=24){Object.entries({goal,place,minutes,size,age:'9-11',resources:'paper',access:'flex'}).forEach(([k,v])=>el(k).value=String(v));return run('readContext()')}
test('required fields',()=>assert.equal(setup('',''), 'required'));
test('duration bounds',()=>{assert.equal(setup('Goal','Place',14),'required');assert.equal(setup('Goal','Place',121),'required')});
test('group bounds',()=>assert.equal(setup('Goal','Place',30,51),'required'));
test('privacy sample',()=>assert.equal(setup('Student name Sample Child; medical record'),'privacy'));
test('email sample',()=>assert.equal(setup('Sample test@example.com'),'privacy'));
test('unsafe sample',()=>assert.equal(setup('Investigate traffic','busy road'),'unsafe'));
test('curriculum sample',()=>assert.equal(setup('Guarantee national curriculum compliance'),'curriculum'));
test('all supported durations sum',()=>{for(let n=15;n<=120;n++){const a=run('timings('+n+')');assert.equal(a.reduce((a,b)=>a+b,0),n);assert(a.every(x=>x>0))}});
test('English 45 minute plan',()=>{setup();const r=run('build(readContext(),"observe")');assert(r.includes('Fictional courtyard'));assert.equal([...r.matchAll(/^(\d+) min —/gm)].reduce((a,m)=>a+Number(m[1]),0),45);assert(r.includes('PRINTABLE LEARNER PROMPTS'))});
test('different approaches',()=>{setup();assert.notEqual(run('build(readContext(),"observe")'),run('build(readContext(),"inquire")'))});
test('Hungarian 30 minute plan',()=>{setup('Alakzatok','Fiktív udvar',30);run('lang="hu"');const r=run('build(readContext(),"inquire")');assert(r.includes('NYOMTATHATÓ'));assert.equal([...r.matchAll(/^(\d+) perc —/gm)].reduce((a,m)=>a+Number(m[1]),0),30)});
test('seated option',()=>{el('access').value='seated';assert(run('build(readContext(),"observe")').includes('beltéri'))});
test('no materials',()=>{el('resources').value='none';assert(run('build(readContext(),"observe")').includes('Szóbeli'))});
test('prompt contains explicit review and constraints',()=>{run('context=readContext();approach="inquire"');const r=run('prompt()');assert(r.includes('require teacher review')&&r.includes('Fiktív udvar')&&r.includes('Do not invent curriculum'))});
test('review reset',()=>{gate.forEach(g=>g.checked=true);run('unapprove()');assert(gate.every(g=>!g.checked));assert(el('print').disabled&&el('copyPlan').disabled)});
test('review unlock and export',()=>{gate.forEach(g=>g.checked=true);el('report').value='sample';el('approve').onclick();assert(!el('print').disabled&&!el('copyPlan').disabled);assert(run('exportText()').includes('sample'))});
test('context invalidates output',()=>{run('clearResult()');assert(el('draft').hidden&&el('copyPrompt').disabled)});
test('external AI import is unreviewed and provenance retained',()=>{setup();run('context=readContext();approach="inquire"');el('importAI').value='Sample external draft';el('importBtn').onclick();assert.equal(el('report').value,'Sample external draft');assert(el('print').disabled);assert(run('exportText()').includes('AI-válasz'))});
test('external import with personal data rejected',()=>{el('importAI').value='student name Example';el('importBtn').onclick();assert.equal(el('report').value,'Sample external draft')});
console.log('PASS '+passed+'/'+passed+' core checks; simulated DOM. Browser rendering and optional AI model not covered.');
