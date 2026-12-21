// Run with a directory of reviewed release files and an empty build destination.
const fs=require('node:fs'),path=require('node:path')
const [src,out]=process.argv.slice(2)
const sql='CREATE TABLE daily_counts (day TEXT NOT NULL, event TEXT NOT NULL, total INTEGER NOT NULL, PRIMARY KEY(day,event));'
const executive=require('./executive.cjs')
const files={},events=["share-linkedin","linkedin-referral","google-referral","linkedin-banking-finance","interest-banking-finance","linkedin-interest-banking-finance","linkedin-payments-fintech","interest-payments-fintech","linkedin-interest-payments-fintech","linkedin-retail-ecommerce","interest-retail-ecommerce","linkedin-interest-retail-ecommerce","linkedin-postal-logistics","interest-postal-logistics","linkedin-interest-postal-logistics","linkedin-enterprise-technology","interest-enterprise-technology","linkedin-interest-enterprise-technology",'case-coles','case-nab','case-credit','case-digital','booking-click','enquiry-click','studio-score','studio-download','studio-generative','studio-analyse']
const base='application/vnd.openxmlformats-officedocument.'
const types={webp:'image/webp',ttf:'font/ttf',html:'text/html; charset=utf-8',xml:'application/xml',txt:'text/plain',png:'image/png',svg:'image/svg+xml',pdf:'application/pdf',docx:base+'wordprocessingml.document',xlsx:base+'spreadsheetml.sheet',pptx:base+'presentationml.presentation'}
const headers=Object.fromEntries(fs.readFileSync(path.join(src,'_headers'),'utf8').trim().split(/\r?\n/).slice(1).map(l=>{const i=l.indexOf(':');return [l.slice(0,i).trim(),l.slice(i+1).trim()]}))
for(const name of fs.readdirSync(src)){
 const ext=name.split('.').pop()
 if(!Object.hasOwn(types,ext))continue
 const file=fs.readFileSync(path.join(src,name))
 const office=['docx','xlsx','pptx'].includes(ext)
 const page=ext==='html'&&!name.startsWith('google')
 const route=page?name.replace(/\.html$/,'').replace(/^index$/,''):name
 if(page)events.push('view-'+(route||'index'))
 if(office||ext==='pdf')events.push('file-'+name)
 files['/'+route]=[types[ext],file.toString('base64'),office]
}
async function handle(request,env){
 const url=new URL(request.url),p=url.pathname
 if(p==='/executive')return executive(request,env)
 if(p.startsWith('/events/')){
  const event=p.slice(8)
  if(request.method!=='POST'||!events.includes(event)||request.headers.get('Origin')!==url.origin||request.headers.get('Sec-Fetch-Site')!=='same-origin')return new Response(null,{status:403})
  const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne'}).format(new Date())
  await env.DB.prepare('INSERT INTO daily_counts(day,event,total) VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET total=total+1').bind(day,event).run()
  return new Response(null,{status:204})
 }
 if(!['HEAD','GET'].includes(request.method))return new Response(null,{status:405})
 if(!files[p]){
  const alias=p.replace(/\.html$|\/$/,'').replace(/^\/index$/,'/')||'/'
  if(files[alias])return Response.redirect(url.origin+alias+url.search,301)
  return new Response('Page not found',{status:404})
 }
 const [type,b64,office]=files[p]
 const h=new Headers(headers)
 h.set('Content-Type',type)
 if(office)h.set('Content-Disposition','attachment; filename="'+p.slice(1)+'"')
 return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),{headers:h})
}
function emit(name,data){
 const f=path.join(out,name)
 fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,data)
}
emit('server/index.js','const executive='+executive.toString()+';\nconst files='+JSON.stringify(files)+',events='+JSON.stringify(events)+',headers='+JSON.stringify(headers)+';\nexport default {fetch:'+handle.toString()+'}')
emit('.openai/hosting.json',JSON.stringify({d1:'DB',r2:null}))
emit('.openai/drizzle/0000_daily_counts.sql',sql)
emit('.openai/drizzle/meta/_journal.json',JSON.stringify({version:'7',dialect:'sqlite',entries:[{idx:0,version:'6',when:1797686400000,tag:'0000_daily_counts',breakpoints:true}]}))
