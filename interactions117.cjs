const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert')
const output=fs.mkdtempSync(require('path').join(require('os').tmpdir(),'signature-interactions-'))
const url='http://127.0.0.1:8317/'
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({deviceScaleFactor:.5,reducedMotion:'reduce',viewport:{width:1280,height:850}})
const issues=[]
p.on('pageerror',e=>issues.push(e.message))
p.setDefaultTimeout(2800)
async function snap(n,selector){if(selector)await p.locator(selector).first().evaluate(e=>e.scrollIntoView());await p.screenshot({path:output+'/qa-'+n+'.jpg'})}
async function check(label){
 const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 if(overflow>1)issues.push([label,overflow])
}
await p.goto(url)
for(let a of ['#controls button:last-child','#work .browse button:last-child','#voices .browse button:last-child','#expertise article button','.method .tabs button:last-child','#choices button','#choices button:last-child'])await p.locator(a).first().click()
await snap('team','#together')
for(const id of ['wallet','demo','services','contact']){
 await p.goto(url+'#'+id)
 if(id==='wallet'){await p.locator('#wallet [data-step]').last().click();assert.equal(await p.locator('#wallet [data-step]').last().getAttribute('aria-pressed'),'true')}
 if(id==='demo')await p.locator('#demo .sampleTabs button').last().click()
 await snap(id,'#'+id)
 await p.setViewportSize({width:360,height:800});await check(id);await p.setViewportSize({width:1280,height:850})
}
await p.goto(url+'ai-lab')
for(const selector of ['#example','#analyse','#readinessTab','#score'])await p.click(selector)
await snap('ready')
for(let r of ['innovation','experience','studio']){
 await p.goto(url+r)
 let links=await p.locator('#modes a').all()
 for(let link of links){
 await link.click();await p.waitForFunction(()=>document.querySelector('#modes a[aria-current=page]')?.hash===location.hash)
 let label=r+(await p.evaluate(()=>location.hash.slice(1)))
 await snap(label,'#modes')
 await p.setViewportSize({width:360,height:800});await check(label);await p.setViewportSize({width:1280,height:850})
 }
}
await p.goto(url);await p.setViewportSize({width:375,height:800});await p.click('#mast .menu');await p.keyboard.press('Escape');assert.equal(await p.getAttribute('#mast .menu','aria-expanded'),'false')
console.log('Interaction checks',issues)
assert(!issues.length)
}finally{await b.close()}
})()
