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
assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<[/]loc>/g)].map(m=>m[1]),[canonical,...Object.keys(services).map(n=>canonical+n.slice(0,-5)),canonical+'ai-lab',...require('./insights.cjs').routes.map(x=>canonical+x),canonical+'portfolio',...require('./business.cjs').routes.map(s=>canonical+s),...require('./industries.cjs').routes.map(s=>canonical+s),canonical+'innovation',canonical+'studio',canonical+'experience'])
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
const tools=require('node:vm').runInNewContext(code.split('const el=id=>')[0]+';({examples,matchBrief,assess,makeReportPDF,pack,sections})')
assert.equal(tools.matchBrief('wallet checkout with loyalty and gift cards')[0].entry[0],'Wallet checkout')
assert.equal(tools.matchBrief('mortgage loan applications')[0].entry[0],'Credit applications')
assert(tools.examples('paint a mural').includes('How should it work?'))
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
// Check both report paths. Simulate the optional browser API without network access.
const sample=tools.examples('wallet checkout gift card retry payment')
assert.equal(sample.length,36)
assert(sample.includes('FR-01  /  Core workflow'))
assert(sample.includes('AC-02  /  Acceptance criteria for US-02'))
assert.throws(()=>tools.pack('brief',{},'AI'))
const pdf=tools.makeReportPDF('Requirements',sample,'19 Dec 2026')
assert(pdf.startsWith('%PDF-1.4')&&pdf.endsWith('%%EOF\n'))
assert.equal(pdf.slice(parseInt(pdf.split('startxref\n')[1]),-1).slice(0,4),'xref')
assert(!pdf.includes('/JavaScript'))
async function simulateModel(state){
 const elements={}
 const element=()=>({style:{},value:'',append(){},insertBefore(){},setAttribute(){},replaceChildren(){},focus(){},setCustomValidity(){},reportValidity(){return true}})
 const mockDoc={createElement:element,getElementById:id=>elements[id]??=element()}
 let released=0,malformed=false
 const LanguageModel={availability:async()=>state,create:async opts=>({
  prompt:async(text,{responseConstraint})=>{
   assert(text.includes('wallet'))
   if(malformed)return '{}'
   return JSON.stringify(Object.fromEntries(responseConstraint.required.map(k=>[k,'Example '+k])))
  },destroy(){released++}
 })}
 require('node:vm').runInNewContext(code,{LanguageModel,location:{hash:''},document:mockDoc,AbortController,setTimeout,clearTimeout})
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(elements.generative.hidden,false)
 elements.example.onclick()
 await elements.generative.onclick()
 assert(elements.notes.value.includes('Example story1'))
 assert(elements.notes.value.includes('AI draft'))
 malformed=true
 await elements.generative.onclick()
 assert(elements.report.hidden)
 assert(elements.progress.textContent.includes('could not complete'))
 assert.equal(released,2)
}
Promise.all(['available','downloadable'].map(simulateModel)).then(()=>console.log('Passed studio PDF, structured report and simulated model checks.')).catch(error=>{console.error(error);process.exitCode=1})

const guides=require('./insights.cjs'),output=guides.render(page)
assert.equal(Object.keys(output).length,6)
for(const [f] of guides.resources){
 assert.equal(fs.readFileSync(f).toString('ascii',0,2),'PK')
 assert(output['insights.html'].includes('download href="/'+f+'"'))
}
for(const [f,h] of Object.entries({...services,...output,'index.html':page,'ai-lab.html':lab})){
 const body=h.split('<script data-count>')[1].split('</script>')[0]
 assert(h.includes("sha256-"+require('crypto').createHash('sha256').update(body).digest('base64')))
 assert(h.includes('href="/insights"'))
 if(output[f])assert(h.includes('rel="canonical" href="'+canonical+f.slice(0,-5)+'"'))
}
console.log('Passed guide, download and analytics checks.')

const journeyCode=page.split('<script data-method>')[1].split('</script>')[0]
const integrity='sha256-'+require('node:crypto').createHash('sha256').update(journeyCode).digest('base64')
for(const file of [page,fs.readFileSync('_headers','utf8')])assert(file.includes(integrity))
const journey=page.split('<section id="method">')[1].split('</section>')[0]
const steps=[...journey.matchAll(/data-step data-title="([^"]+)"/g)].map(m=>({dataset:{title:m[1]},setAttribute(k,v){this[k]=v},focus(){}}))
const screens=[...journey.matchAll(/<article data-panel[\s\S]*?<\/article>/g)].map(([content])=>({content}))
assert.equal(steps.length,6)
assert.equal(screens.length,6)
const choices=screens.flatMap(()=>[{value:'wallet'},{value:'agent'}])
const forward={},previous={},method={
 querySelectorAll:s=>({'[data-step]':steps,'[data-panel]':screens,input:choices})[s],
 querySelector:s=>({'[data-next]':forward,'[data-back]':previous,'.steps':{scrollIntoView(){}}})[s]
}
require('node:vm').runInNewContext(journeyCode,{document:{getElementById:()=>method}})
for(const value of ['agent','wallet']){
 method.onchange({target:{type:'radio',value}})
 assert.equal(choices.filter(r=>r.checked&&r.value===value).length,6)
 for(const [i,screen] of screens.entries()){
  assert.deepEqual(screens.filter(s=>!s.hidden),[screen])
  assert.equal(steps[i]['aria-pressed'],'true')
  assert(screen.content.includes('class="shop"')&&screen.content.includes('class="agent"'))
  assert(fs.existsSync(screen.content.match(/download href="\/([^"]+)"/)[1]))
  forward.onclick()
 }
 assert(previous.disabled)
}
steps[4].onclick()
previous.onclick()
assert(!screens[3].hidden)
console.log('Passed both six-stage paths, resources, restart, selection and back navigation.')


const portfolio=require('./portfolio.cjs'),folio=portfolio.render(page)
assert(folio.includes('rel="canonical" href="'+canonical+'portfolio"'))
for(const s of [folio,fs.readFileSync('_headers','utf8')])assert(s.includes(portfolio.hash))
assert.equal((folio.match(/<article data-skills/g)||[]).length,5)
assert.equal((folio.match(/<figure>/g)||[]).length,4)
assert.equal((folio.match(/<button data-matrix/g)||[]).length,8)
const newButton=dataset=>({dataset,setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]}})
const filters=['All',...portfolio.skills].map(filter=>newButton({filter}))
const matrix=portfolio.skills.map(matrix=>newButton({matrix}))
const projects=portfolio.projects.map(r=>({dataset:{skills:r[7]}}))
const selection={'[data-filter]':filters,'[data-skills]':projects,'[data-matrix]':matrix}
require('node:vm').runInNewContext(portfolio.js,{document:{querySelectorAll:s=>selection[s],getElementById:()=>({focus(){}})}})
for(const [i,b] of matrix.entries()){
 b.onclick()
 assert.equal(projects.filter(r=>!r.hidden).length,[4,1,3,1,5,3,2,1][i])
 assert.equal(filters[i+1]['aria-pressed'],'true')
 b.onclick()
 assert(projects.every(r=>!r.hidden))
}
assert(fs.readFileSync('Capabilities.pdf').toString('latin1').includes('/Count 5'))
console.log('Passed experience filters, matrix, recommendations and capability statement checks.')


const engagement=require('./business.cjs'),publicPages=engagement.render(page)
assert.equal(Object.keys(publicPages).length,5)
for(const [filename,html] of Object.entries(publicPages)){
 assert(html.includes('rel="canonical" href="'+canonical+filename.slice(0,-5)+'"'))
 assert(!html.includes('/executive'))
 assert(html.includes('href="/trust"')&&html.includes('href="/privacy"'))
}
const pathways=publicPages['work-with-selligence.html']
for(const [name] of engagement.offers)assert(pathways.includes('<b>'+name+'</b>'))
assert(pathways.includes(enquiryURL)&&pathways.includes(booking))
assert(!xml.includes('/executive'))
const countCode=fs.readFileSync('metrics.js','utf8').replace(/\r\n/g,'\n')
for(const html of [page,lab,...Object.values(publicPages)]){
 assert(html.includes('<script data-count>'+countCode+'</script>'))
 assert(html.includes('sha256-'+require('node:crypto').createHash('sha256').update(countCode).digest('base64')))
}
async function checkExecutive(){
 const execPage=require('./executive.cjs')
 const url='https://example.org/executive'
 const request=(email,id)=>new Request(url,{headers:{'oai-authenticated-user-email':email,'oai-authenticated-user-id':id}})
 const owner='owner@example.org',env={EXECUTIVE_EMAIL:owner}
 for(const [req,config,status] of [[new Request(url),env,401],[request(owner,''),env,401],[request('other@example.org','other'),env,403],[request(owner,'one'),{},403]]){
  const res=await execPage(req,config)
  assert.equal(res.status,status)
  assert(res.headers.get('Cache-Control').includes('no-store'))
  assert(!(await res.text()).includes('Page views'))
 }
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne'}).format(new Date())
 const rows=[{day:today,event:'view-index',total:13},{day:today,event:'case-credit',total:4}]
 env.DB={prepare:()=>({bind:()=>({all:async()=>({results:rows})})})}
 const res=await execPage(request(owner,'one'),env),body=await res.text()
 assert.equal(res.status,200)
 assert(body.includes('Page views</span><strong>13</strong>'))
 assert(body.includes('ANZ lending</span><b>4</b>'))
 assert(!body.includes(owner))
 assert(body.includes('Prior period unavailable'))
 console.log('Passed engagement pages, analytics script and owner-only dashboard checks.')
}
checkExecutive().catch(error=>{console.error(error);process.exitCode=1})


const industry=require('./industries.cjs'),sectors=industry.render(page)
assert.equal(Object.keys(sectors).length,6)
const known=new Set([...xml.matchAll(/<loc>https:\/\/selligence.com.au([^<]+)/g)].map(m=>m[1]))
for(const slug of industry.routes){
 const html=sectors[slug+'.html']
 assert(html.includes('rel="canonical" href="'+canonical+slug+'"'))
 assert(html.includes('property="og:image" content="'+canonical+slug+'.png"'))
 const image=fs.readFileSync(slug+'.png')
 assert.equal(image.readUInt32BE(16),1200)
 assert.equal(image.readUInt32BE(20),630)
 for(const [,path] of html.matchAll(/href="(\/[^"#?]*)/g))assert(known.has(path)||fs.existsSync(path.slice(1)),path)
 const graph=JSON.parse(html.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph']
 if(slug!=='industries'){
  assert.equal(graph[2].mainEntity.length,2)
  for(const q of graph[2].mainEntity)assert(html.includes('<summary>'+q.name+'</summary><p>'+q.acceptedAnswer.text+'</p>'))
 }
}
for(const [slug] of industry.sectors){
 const seen=[],handlers={}
 require('node:vm').runInNewContext(countCode,{navigator:{},URL,URLSearchParams,location:{pathname:'/'+slug,search:'?utm_source=linkedin&utm_medium=organic_social&utm_campaign=industry_'+slug+'&unknown=private'},fetch:url=>{seen.push(url);return Promise.resolve()},document:{referrer:'https://www.google.com/search?q=private',addEventListener:(name,fn)=>handlers[name]=fn}})
 handlers.click({target:{closest:q=>q==='summary'?null:{hostname:'calendar.app.google',tagName:'A'}}})
 assert.deepEqual(seen,['/events/view-'+slug,'/events/linkedin-'+slug,'/events/google-referral','/events/interest-'+slug,'/events/linkedin-interest-'+slug,'/events/booking-click'])
}
console.log('Passed industry links, image dimensions, metadata, FAQ and campaign checks.')


{
 const mod=require('./innovation.cjs'),nodes={},location={hash:''}
 const el=id=>nodes[id]??={focus(){},querySelectorAll:()=>[],querySelector:()=>null,scrollIntoView(){}}
 let refresh
 require('vm').runInNewContext(mod.code,{location,document:{getElementById:el},window:{addEventListener:(n,fn)=>refresh=fn}})
 const read=()=>nodes.panel.innerHTML
 assert(read().includes('TC-01'))
 for(const view of ['process','product','agents','explorer']){
  location.hash='#'+view
  refresh()
  assert(!read().includes('undefined')&&read().length>400)
  if(view==='process')for(let i=0;i<10;i++){
   nodes.workflow.onchange({target:{value:String(i)}})
   assert(read().includes('hours per month')&&!read().includes('NaN'))
  }
 }
 assert(require('fs').readFileSync('_headers','utf8').includes(mod.hash))
 console.log('Innovation Lab simulations and ten process comparisons passed')
}

{
 const mod=require('./studio.cjs'),nodes={},location={hash:''}
 const el=id=>nodes[id]??={scrollIntoView(){},querySelector:()=>null}
 let open
 require('vm').runInNewContext(mod.code,{location,document:{getElementById:el},window:{addEventListener:(n,f)=>open=f}})
 const hit=(action,n)=>nodes.panel.onclick({target:{closest:()=>({dataset:{action,n}})}})
 for(let i=0;i<8;i++){hit('stage',i);assert(nodes.panel.innerHTML.includes('Stage '+(i+1)))}
 location.hash='#process';open()
 for(let i=0;i<3;i++){hit('path',i);hit('node',4);assert(nodes.panel.innerHTML.includes('Step 5'))}
 location.hash='#value';open()
 assert(nodes.results.innerHTML.includes('170.0% ROI'))
 nodes.panel.onchange({target:{dataset:{input:'share'},value:'0'}})
 assert(nodes.results.innerHTML.includes('No payback'))
 location.hash='#architecture';open()
 for(let i=0;i<7;i++){hit('layer',i);assert(nodes.panel.innerHTML.includes('Component '+(i+1)))}
 const fs=require('fs')
 assert(mod.render(fs.readFileSync('index.html','utf8')).includes(mod.hash)&&fs.readFileSync('_headers','utf8').includes(mod.hash))
 console.log('Digital lending studio passed')
}

{
 const mod=require('./experience.cjs'),nodes={},location={hash:''}
 const el=id=>nodes[id]??={scrollIntoView(){},querySelector:()=>null}
 let open
 require('vm').runInNewContext(mod.code,{location,document:{getElementById:el},window:{addEventListener:(n,f)=>open=f}})
 const hit=(key,n)=>nodes.panel.onclick({target:{closest:()=>({dataset:{key,n}})}})
 const visit=name=>{location.hash='#'+name;open()}
 assert(nodes.panel.innerHTML.includes('/studio'))
 visit('decision')
 assert(nodes.summary.innerHTML.includes('$2,000,000'))
 nodes.panel.onchange({target:{dataset:{field:'budget'},value:'1000'}})
 assert(nodes.summary.innerHTML.includes('$1,000,000 over budget'))
 nodes.panel.onchange({target:{dataset:{pick:3},checked:false}})
 assert(nodes.summary.innerHTML.includes('requires Customer onboarding'))
 visit('portfolio');hit('method',1)
 assert(nodes.panel.innerHTML.includes('Blocked by a missing prerequisite'))
 visit('benefits');hit('scenario',1)
 assert(nodes.panel.innerHTML.includes('4 selected')&&nodes.panel.innerHTML.includes('62% of target'))
 hit('scenario',2);assert(nodes.panel.innerHTML.includes('91% of target'))
 visit('governance')
 for(let i=0;i<6;i++){hit('pillar',i);hit('check',i)}
 hit('incident',3)
 assert(nodes.panel.innerHTML.includes('6 / 6 reviewed')&&nodes.panel.innerHTML.includes('Recover'))
 const fs=require('fs')
 assert(mod.render(fs.readFileSync('index.html','utf8')).includes(mod.hash)&&fs.readFileSync('_headers','utf8').includes(mod.hash))
 console.log('Experience hub and executive exercises passed')
}
