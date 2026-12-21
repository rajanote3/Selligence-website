const fs=require('fs'),path=require('path'),http=require('http')
process.chdir(__dirname)
const dir=path.resolve('../review-117')
fs.mkdirSync(dir,{recursive:true})
const home=fs.readFileSync('index.html','utf8').replace(/\r/g,'')
const pages={'index.html':home,'ai-lab.html':fs.readFileSync('ai-lab.html','utf8')}
for(const key of ['services','insights','portfolio','business','industries','innovation','studio','experience']){
const p=require('./'+key+'.cjs').render(home)
Object.assign(pages,typeof p==='string'?{[key+'.html']:p}:p)
}
for(const [f,data] of Object.entries(pages))fs.writeFileSync(path.join(dir,f),data)
for(const f of fs.readdirSync('.').filter(f=>/\.(pdf|svg|png|docx|pptx|xlsx|xml|txt)$/.test(f)||f==='_headers'))fs.copyFileSync(f,path.join(dir,f))
require('./signature.cjs').build(dir)
fs.copyFileSync('review.tpl',path.join(dir,'review.html'))
console.log(Object.keys(pages).length+' pages')
if(process.argv.includes('--build'))process.exit()
const mime={html:'text/html; charset=utf-8',webp:'image/webp',ttf:'font/ttf',svg:'image/svg+xml',png:'image/png',pdf:'application/pdf',xml:'application/xml',txt:'text/plain'}
http.createServer((req,res)=>{
 let r=new URL(req.url,'http://localhost').pathname.slice(1)||'index'
 if(r==='review')r='review.html'
 if(r.startsWith('events/')){res.writeHead(204);return res.end()}
 if(!r.includes('.'))r+='.html'
 if(!/^[\w-]+\.[a-z0-9]+$/i.test(r)||!fs.existsSync(path.join(dir,r))){res.writeHead(404);return res.end('Unavailable in preview')}
 if(r!=='review.html')for(const line of fs.readFileSync(path.join(dir,'_headers'),'utf8').trim().split(/\r?\n/).slice(1)){
 let i=line.indexOf(':');res.setHeader(line.slice(0,i).trim(),line.slice(i+1).trim())
 }
 res.setHeader('Content-Type',mime[r.split('.').pop()]||'application/octet-stream')
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex')
 fs.createReadStream(path.join(dir,r)).pipe(res)
}).listen(8317,'127.0.0.1')
