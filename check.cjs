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
