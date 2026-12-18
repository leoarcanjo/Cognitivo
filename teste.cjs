// Simula o fluxo sem navegador. Execute com node teste.cjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let now=100000, tick, saved=null
const appMock={querySelector:name=>name==='.digit'&&!appMock.innerHTML.includes('class="digit"')?null:({focus(){}}),querySelectorAll:()=>[]}
const ctx=vm.createContext({
 document:{querySelector:()=>appMock},window:{scrollTo(){}},
 localStorage:{getItem:()=>saved,setItem:(key,value)=>{saved=value}},
 Date:{now:()=>now},setInterval:f=>{tick=f},clearInterval(){},assert
})
const run=code=>vm.runInContext(code,ctx)
for(const name of ['banco.js','app.js'])run(fs.readFileSync(__dirname+'/'+name,'utf8'))
run('assert.equal(itens.length,60);next()')
for(let i=0;i<60;i++){
 run('if(!s.start)begin()')
 now+=1000
 if(i>=50&&i<55){now+=9000;tick()}
 run(`{
 const q=itens[${i}]
 assert.equal(s.r.length,${i})
 if(q.opts){
 assert.equal(new Set(q.opts.map(o=>JSON.stringify(o))).size,4)
 assert.ok(q.opts[q.ok])
 choose(q.ok)
 }else digits({value:q.ok})
 if(q.b!==6)finish(sel)
 }`)
}
run('assert.ok(result().every(r=>r.acerto));assert.equal(result().length,60)')
assert.match(appMock.innerHTML,/60 de 60 acertos/)
run('s={r:s.r.slice(0,1),start:Date.now()-46000};save();next();assert.equal(s.r[1].v,null);assert.equal(s.r[1].ms,45000)')
run('s={r:[],start:0};begin();choose(0);finish(sel);assert.equal(result()[0].acerto,false)')
console.log('60 itens, alternativas, relatório, expiração e erro verificados.')
