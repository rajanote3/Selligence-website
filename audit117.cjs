const {chromium}=require('playwright'),fs=require('fs')
const output=fs.mkdtempSync(require('path').join(require('os').tmpdir(),'signature-audit-'))
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8317'
const routes=fs.readdirSync('../review-117').filter(x=>x.endsWith('.html')&&x!=='review.html').map(x=>x.replace('.html','').replace(/^index$/,''))
;(async()=>{
let b=await chromium.launch({channel:'chrome'}),errors=new Set(),seen={},links=[],times=[],sizes=[]
try{
let p=await b.newPage({deviceScaleFactor:.48,reducedMotion:'reduce'})
p.setDefaultTimeout(3000)
p.on('pageerror',e=>errors.add(p.url().split('/').pop()+':'+e.message))
p.on('console',m=>{if(m.type()==='error')errors.add(m.text().slice(0,100))})
p.on('response',r=>{if(r.status()>=400)errors.add(r.url())})
for(const r of routes){
await p.goto(base+'/'+r)
let meta=await p.evaluate(async()=>{
await document.fonts.ready
const ids=[...document.querySelectorAll('[id]')].map(e=>e.id)
return {time:Math.round(performance.now()),size:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),ids,hashes:[...document.querySelectorAll('#modes a')].map(a=>a.hash),links:[...document.links].map(a=>a.href),h:document.querySelectorAll('h1').length,nav:!!document.querySelector('#navigation'),name:document.title,dupes:ids.filter((v,i)=>ids.indexOf(v)!==i)}
})
seen[r]=meta;times.push(meta.time);sizes.push(meta.size)
if(meta.h!==1||!meta.nav||meta.dupes.length)errors.add(r+' structure '+[meta.h,meta.nav,meta.dupes])
for(let w of [1440,768,375,320]){
await p.setViewportSize({width:w,height:920})
let results=await p.evaluate(()=>{let d=document.documentElement;return [d.scrollWidth-innerWidth,...[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+3).slice(0,2).map(e=>e.tagName+'.'+e.className)]})
if(results[0]>1&&!r&&w===375)console.log(await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).map(e=>[e.tagName,e.id,e.className]).slice(0,5)));if(results[0]>1)errors.add(r+' '+w+' overflow '+results)
if([1440,375].includes(w))await p.screenshot({path:output+'/qa-'+(r||'home')+w+'.jpg'})
}
}
for(let [r,m] of Object.entries(seen))for(let l of m.links){if(!l.startsWith(base))continue
 let u=new URL(l),dest=u.pathname.slice(1).replace(/\.html$/,'')
 if(!seen[dest]&&!fs.existsSync('../review-117/'+dest)||u.hash&&seen[dest]&&!seen[dest].ids.includes(u.hash.slice(1))&&!seen[dest].hashes.includes(u.hash))errors.add(r+' link '+dest+u.hash)
}
console.log('pages',routes.length,'max ms',Math.max(...times),'max assets',Math.max(...sizes))
console.log([...errors].slice(0,38))
fs.writeFileSync(output+'/audit117.json',JSON.stringify({seen,errors:[...errors]}))
if(errors.size)process.exitCode=1
}finally{await b.close()}
})()
