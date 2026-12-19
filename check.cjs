const fs=require('node:fs'),assert=require('node:assert/strict')
const page=fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n')
const script=page.split('<script>')[1].split('</script>')[0]
const hash=require('node:crypto').createHash('sha256').update(script).digest('base64')
for(const file of [page,fs.readFileSync('_headers','utf8')])assert(file.includes('sha256-'+hash))
for(const [,id] of page.matchAll(/href="#([^"]+)"/g))assert(page.includes('id="'+id+'"'))
assert(fs.existsSync('Capabilities.pdf'))
const fields={},buttons=Array.from(page.matchAll(/<button>/g),()=>({setAttribute(k,v){this[k]=v}}))
assert.equal(buttons.length,4)
require('node:vm').runInNewContext(script,{document:{querySelectorAll:()=>buttons,getElementById(id){assert(page.includes('id="'+id+'"'));return fields[id]??={}}}})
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
assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<[/]loc>/g)].map(m=>m[1]),[canonical])
console.log('Passed canonical URL, crawl rules, organisation, website, icon and sitemap checks.')

const cases = page.split('id="cases"')[1].split('Raja’s earlier career')[0]
assert.equal((cases.match(/<details/g)||[]).length,4)
for (const label of ['Coles Pay','NAB · Virtual cards','ANZ · Responsible lending','ANZ · Digital banking']) {
  assert(cases.includes('<summary><small>'+label))
}
assert(page.includes('href="#cases"'))
console.log('Passed case study and navigation checks.')
