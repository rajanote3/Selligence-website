const fs=require('node:fs'),assert=require('node:assert/strict')
const page=fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n')
const script=page.split('<script>')[1].split('</script>')[0]
const hash=require('node:crypto').createHash('sha256').update(script).digest('base64')
for(const file of [page,fs.readFileSync('_headers','utf8')])assert(file.includes('sha256-'+hash))
for(const [,id] of page.matchAll(/href="#([^"]+)"/g))assert(page.includes('id="'+id+'"'))
assert(fs.existsSync('Capabilities.pdf'))
const fields={},buttons=Array.from(page.matchAll(/<button>/g),()=>({setAttribute(k,v){this[k]=v}}))
assert.equal(buttons.length,4)
require('node:vm').runInNewContext(script.split('function revealStudy')[0],{document:{querySelectorAll:()=>buttons,getElementById(id){assert(page.includes('id="'+id+'"'));return fields[id]??={}}}})
for(const [i,key] of ['progress','private','twice','access'].entries()){
 buttons[i].onclick()
 assert.equal(buttons[i]['aria-pressed'],'true')
 assert.equal(buttons.filter(b=>b['aria-pressed']==='true').length,1)
 assert(fields.risk.textContent.includes(key))
 for(const id of ['brief','risk','story','test','ask'])assert(fields[id].textContent.length>10)
}
console.log('Passed four scenarios, selection state, links, PDF presence and script policy checks.')

const canonical='https://selligence.com.au/'
assert.deepEqual([...page.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m=>m[1]),[canonical])
assert(!/noindex/i.test(page))
const graph=JSON.parse(page.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph']
assert(graph.some(n=>n['@type']==='Organization' && n.url===canonical && n.legalName==='Selligence Pty Ltd'))
assert(graph.some(n=>n['@type']==='WebSite' && n.url===canonical))
assert(fs.existsSync('selligence.svg'))
const robots=fs.readFileSync('robots.txt','utf8')
assert(robots.includes('Sitemap: '+canonical+'sitemap.xml') && !/Disallow: *\//i.test(robots))
const xml=fs.readFileSync('sitemap.xml','utf8')
const services=require('./services.cjs').render(page)
assert.equal(Object.keys(services).length,6)
for(const [name,html] of Object.entries(services)){
 const route=name.slice(0,-5)
 assert(page.includes('href="/'+route+'"'))
 assert(html.includes('rel="canonical" href="'+canonical+route+'"'))
 assert(html.includes('href="/?service='+name.slice(0,-5)+'#contact"'))
 assert(html.includes('href="/favicon.png"'))
 assert(html.includes('<h1>') && html.includes('Deliverables'))
}
assert.equal(page.match(/class="skills"/g).length,6)
assert(fs.readFileSync('favicon.png').readUInt32BE(16)===192)
assert(page.includes('id="enquiry"'))
assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<[/]loc>/g)].map(m=>m[1]),[canonical,...Object.keys(services).map(n=>canonical+n.slice(0,-5)),canonical+'ai-lab'])
console.log('Passed canonical URL, crawl rules, organisation, website, icon and sitemap checks.')

const cases = page.split('id="cases"')[1].split('Raja’s earlier career')[0]
assert.equal((cases.match(/<details/g)||[]).length,4)
for (const label of ['Coles Pay','NAB · Virtual cards','ANZ · Responsible lending','ANZ · Digital banking']) {
  assert(cases.includes('<summary><small>'+label))
}
assert(page.includes('href="#cases"'))
console.log('Passed service pages, skills explorer, enquiry and favicon checks.')
console.log('Passed case study and navigation checks.')

const titles=['Business Analysis','Product Management','Banking & Finance','Payments','Digital Transformation','Artificial Intelligence']
const slugs=['business-analysis','product-management','banking-and-lending','payments','digital-transformation','ai-and-automation']
const cards=page.split('<div class="areas">')[1].split('</section>')[0].split('</article>')
titles.forEach((title,i)=>{
 assert(cards[i].includes('<h3>'+title+'</h3>'))
 assert(cards[i].includes('href="/'+slugs[i]+'"'))
})
const controls={topic:{options:[{value:'payments'}],selectedOptions:[{textContent:'Payments'}]},message:{value:'Check A & B?'},copytext:{focus(){}},draft:{},compose:{},status:{},copy:{},enquiry:{}}
require('node:vm').runInNewContext(script.slice(script.indexOf('function revealStudy')),{
 window:{addEventListener(){}},location:{hash:'',search:'?service=payments'},URLSearchParams,
 document:{getElementById:id=>controls[id]}
})
assert.equal(controls.topic.value,'payments')
controls.enquiry.onsubmit({preventDefault(){}})
assert.equal(controls.draft.hidden,false)
assert.equal(new URL(controls.compose.href).pathname,'info@selligence.com.au')
assert(new URL(controls.compose.href).searchParams.get('body').includes('Check A & B?'))
console.log('Passed each service card destination and enquiry draft tests.')
const lab=fs.readFileSync('ai-lab.html','utf8').replace(/\r\n/g,'\n')
const code=lab.split('<script>')[1].split('</script>')[0]
const digest=require('node:crypto').createHash('sha256').update(code).digest('base64')
for(const file of [lab,fs.readFileSync('_headers','utf8')])assert(file.includes('sha256-'+digest))
assert(page.includes('href="/ai-lab"'))
assert(lab.includes('href="https://selligence.com.au/ai-lab"'))
assert(!/innerHTML|fetch\(|localStorage|sessionStorage|sendBeacon/.test(code))
new (require('node:vm').Script)(code)
const tools=require('node:vm').runInNewContext(code.split('const el=id=>')[0]+';({draft,matchBrief,assess})')
assert.equal(tools.matchBrief('wallet checkout with loyalty and gift cards')[0].entry[0],'Wallet checkout')
assert.equal(tools.matchBrief('mortgage loan applications')[0].entry[0],'Credit applications')
assert(tools.draft('paint a mural').includes('Discovery needed'))
assert.throws(()=>tools.assess([1,2]))
for(let n=0;n<729;n++){
 const a=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3)
 const r=tools.assess(a)
 assert.equal(r.total,a.reduce((x,y)=>x+y,0))
 assert.equal(r.stage==='Resolve safeguards first',[1,2,5].some(i=>a[i]<2))
 assert.equal(r.stage==='Consider a limited pilot',r.total===12)
}
console.log('Passed local matching, fallback, script policy and all 729 assessment combinations.')

const booking='https://calendar.app.google/YF18xXgqWVNUicjs9',enquiryURL='https://docs.google.com/forms/d/e/1FAIpQLSfUownFWq8yLiOfdDbOZRFPnVYVUM6dcC73oNWSlFunlon_bg/viewform'
for(const html of [page,lab,...Object.values(services)]){
 assert(html.includes('href="'+booking+'" target="_blank" rel="noopener noreferrer">Book a call'))
 assert(!/docs\.google\.com\/(spreadsheets|forms\/d\/(?!e\/))/.test(html))
}
assert(page.includes('href="'+enquiryURL+'" target="_blank" rel="noopener noreferrer"'))
assert(page.includes('Weekdays from 6 to 8 pm Melbourne time'))
assert(page.includes('30-minute Google Meet'))
assert(page.includes('<details class="mail">'))
console.log('Passed public booking links, responder link, email fallback and private link exclusions.')
