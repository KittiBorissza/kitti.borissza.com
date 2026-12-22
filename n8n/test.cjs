const fs=require('node:fs'),vm=require('node:vm');const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('engine.js','utf8')+'\n'+fs.readFileSync('fixtures.js','utf8')+'\nthis.report=runTests(FIXTURES);',ctx);
console.log(JSON.stringify(ctx.report,null,2));if(ctx.report.passed!==ctx.report.total)process.exitCode=1;
