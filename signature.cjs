const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'')
const assets=['architecture','workshop','banking','payments','digital','melbourne'].map(x=>x+'.webp').concat([0,1,2,3,4].map(i=>'signature-'+i+'.ttf'),'FONT-LICENSES.txt')
function palette(css){
 return css.replace(/#([a-f0-9]{8}|[a-f0-9]{6}|[a-f0-9]{4}|[a-f0-9]{3})\b/gi,(x,c)=>{
 if(c.length<5)c=[...c].map(v=>v+v).join('')
 const lum=parseInt(c.slice(0,2),16)*.3+parseInt(c.slice(2,4),16)*.58+parseInt(c.slice(4,6),16)*.12
 return (lum<42?'#f7f5ef':lum<100?'#e1ebe4':lum<165?'#416657':lum<224?'#245944':'#143e33')+c.slice(6)
 })
}
const css=read('type.css')+read('signature.css')
const nav=`<a class="skip117" href="#content">Skip to content</a><header id="mast"><a href="/" class="word" aria-label="Selligence home"><svg aria-hidden="true" viewBox="0 0 100 100"><path fill="currentColor" d="M91 5H45C13 5 0 41 28 54L60 68 19 68 6 95H51C88 95 98 58 71 46L39 32H78Z"/><path fill="#bf9955" d="M81 21Q82 36 96 37Q82 39 81 53Q79 39 66 37Q79 35 81 21Z"/></svg>Selligence</a><button class="menu" aria-controls="navigation" aria-expanded="false">Menu ＋</button><nav id="navigation" aria-label="Main"><a href="/portfolio">Our work</a><a href="/#expertise">Expertise</a><a href="/industries">Industries</a><a href="/#method">Our method</a><a href="/experience">Experience</a><a href="/insights">Insights</a><a href="/work-with-selligence">Let’s talk　↗</a></nav></header>`
const foot=`<footer id="end117"><strong>Selligence Pty Ltd<br>Melbourne · Est. 2007</strong><nav aria-label="Explore"><a href="/#practice">About</a><a href="/portfolio">Portfolio</a><a href="/Capabilities.pdf">Capabilities PDF</a><a href="/ai-lab">AI lab</a><a href="/innovation">Innovation</a><a href="/studio">Studio</a><a href="/#contact">Contact</a></nav><nav aria-label="Policies"><a href="/trust">Trust centre</a><a href="/privacy">Privacy</a><a href="/responsible-ai">Responsible AI</a><a href="/terms">Terms</a><a href="#">Back to top ↑</a></nav></footer>`
const team='<img class="team117" loading="lazy" src="/workshop.webp" alt="Illustration of a consulting team reviewing a customer journey together">'
function home(original){
 const section=id=>original.match(new RegExp('<section[^>]+id="'+id+'"[^]*?</section>'))[0]
 const group=(label,body)=>'<details class="extra117"><summary>'+label+'</summary><div class="retained">'+body+'</div></details>'
 const include=(label,id)=>group(label,section(id).replace('class="tabs"','class="sampleTabs"'))
 const cases=section('about').split('<h3 id="cases">')[1].split('</section>')[0]
 let body=read('landing.tpl').replace('<!-- mast -->',nav).replace('<!-- foot -->',foot+original.match(/<aside[^>]*>[^]*?<\/aside>/)[0])
 .replace('src="/workshop.webp"','loading="lazy" src="/architecture.webp"')
 .replace('<section id="industries">',include('Explore all six consulting services','services')+'<section id="industries">')
 .replace('<!-- simulation -->',group('Digital wallet simulation · Follow all six decisions',section('method').replace('id="method"','id="wallet"')))
 .replace('<!-- exercise archive -->',include('Interactive sample · Turn a request into a testable story','demo'))
 .replace('<section class="practice"',group('Read the detailed case studies','<section id="about"><h3 id="cases">Consulting case studies</h3>'+cases+'</section>')+'<section class="practice"')
 .replace('<!-- contact -->','<section id="together"><div><small>09　/　Working together</small><h2>How would you like <em>to work together?</em></h2><p>Bring a specific decision, a delivery challenge or a product that needs a fresh perspective. We’ll agree on scope, deliverables and timing before work begins.</p><a class="line" href="/work-with-selligence">Compare five ways to engage　↗</a></div>'+team+'</section><div class="retained">'+section('contact').replace('05 &nbsp; /','10 &nbsp; /')+'</div>')
 const scripts=[...original.matchAll(/<script[^>]*>[^]*?<\/script>/g)].map(m=>m[0]).filter(x=>!x.includes('application/ld+json')).join('\n').replaceAll('.tabs button','.sampleTabs button').replace("getElementById('method')","getElementById('wallet')")
 const base=original.match(/<style>([^]*?)<\/style>/)[1].replaceAll('#method','#wallet').replaceAll('.tabs','.sampleTabs')
 return original.split('<style>')[0]+'<style>'+read('landing.css')+'\n@scope (.retained){'+palette(base)+'}\n'+css+'</style>'+body+scripts+'<script>(()=>{'+read('landing.js')+'})()</script></body></html>'
}
const pictures={
 'banking-finance':'banking','banking-and-lending':'banking',payments:'payments','payments-fintech':'payments',
 'retail-ecommerce':'payments','enterprise-technology':'architecture','postal-logistics':'melbourne',
 'digital-transformation':'digital','business-analysis':'workshop','product-management':'workshop',
 'ai-and-automation':'architecture',portfolio:'digital',insights:'architecture',
 experience:'melbourne',studio:'banking',innovation:'architecture'
}
function editorial(name,page){
 const pic=pictures[name.replace('.html','')]
 if(!pic)return page
 const lab=page.includes('class="lab114"')
 const start=page.indexOf('>',page.indexOf(lab?'<main':'<section',page.indexOf('<main')))+1
 const end=lab?page.indexOf('<div id="modes"',start):page.indexOf('</div>',page.indexOf('<div class="row">',start))+6
 if(end<=start||page.slice(start,end).includes('</section>'))return page
 return page.slice(0,start)+'<div class="editorial117"><div>'+page.slice(start,end)+'</div><img alt="" src="/'+pic+'.webp"></div>'+page.slice(end)
}
function render(name,html){
 let page=html.replace(/\r/g,'')
 if(name==='index.html')page=home(page)
 else {
 page=page.replace(/<style>([^]*?)<\/style>/g,(_,s)=>'<style>'+palette(s)+'</style>').replace(/<header>[^]*?<\/header>/,nav).replace(/<footer>[^]*?<\/footer>/,foot).replace('<main','<main id="content"').replace('<header id="mast">','<header id="mast">')
 .replace('<a class="skip117"', '<style>'+css+'</style><a class="skip117"')
 page=editorial(name,page)
 if(name==='work-with-selligence.html')page=page.replace('<div id="options">',team+'<div id="options">')
 }
 return page.replaceAll('#bfc6dc','#40584d').replace('</footer>','</footer><script>'+read('signature.js')+'</script>')
}
const hash=js=>"'sha256-"+crypto.createHash('sha256').update(js).digest('base64')+"'"
function build(dir){
 const file=f=>path.join(dir,f),headers=fs.readFileSync(file('_headers'),'utf8')
 const all=new Set()
 for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html')&&!f.startsWith('google'))){
 let page=render(f,fs.readFileSync(file(f),'utf8'))
 const hashes=[...page.matchAll(/<script[^>]*>([^]*?)<\/script>/g)].map(m=>hash(m[1]))
 hashes.forEach(h=>all.add(h))
 fs.writeFileSync(file(f),page.replace(/script-src [^;]+;/g,"script-src "+hashes.join(' ')+"; font-src 'self';"))
 }
 fs.writeFileSync(file('_headers'),headers.replace(/script-src [^;]+;/,"script-src "+[...all].join(' ')+"; font-src 'self';"))
 for(const f of assets)fs.copyFileSync(path.join(__dirname,f),file(f))
}
module.exports={build,assets}
