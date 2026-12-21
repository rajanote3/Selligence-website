<!doctype html><html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Selligence · Review v1.17.0</title>
<style>
@font-face{font-family:DM;src:url(/signature-0.ttf)}@font-face{font-family:S;src:url(/signature-4.ttf)}
*{box-sizing:border-box}body{margin:0;background:#f7f5ef;color:#103b32;font:16px/1.55 DM,Arial}header{padding:54px 7vw;background:linear-gradient(90deg,#0a302bf9,#0a302bc9 46%,#0a302b30),url(/melbourne.webp) center 55%/cover;color:white}small{font:12px DM,Arial;letter-spacing:.15em;text-transform:uppercase;color:#ebd4a6}h1,h2{font:400 clamp(34px,4.3vw,68px)/1.06 S,Georgia;letter-spacing:-.04em;margin:18px 0}header p{max-width:54ch}a{color:inherit;text-underline-offset:4px}header a{display:inline-block;margin-top:14px;background:#f7f5ef;color:#103b32;text-decoration:none;padding:13px 22px}main{padding:30px 7vw 80px}section{break-inside:avoid;margin-bottom:36px}h2{font-size:30px}article{columns:2 345px;column-gap:6vw}label{border-top:1px solid #b5c2b5;padding:13px 0;display:flex;align-items:center;gap:15px;break-inside:avoid}label a{text-decoration:none;flex:1}label a:hover{text-decoration:underline}label a:after{content:'↗';float:right}input{width:19px;height:19px;accent-color:#123c32}label:has(:checked){background:#e3ebdf}output{font-weight:bold}main>p{max-width:80ch}*:focus-visible{outline:3px solid #bd882d}
</style><header><small>Selligence　 /　 v1.17.0　 /　 Local preview</small><h1>Review the new experience</h1><p>Explore the homepage first, then use this checklist to visit each public page. Links open in a new tab.</p><a href="/" target="_blank" rel="noopener">Open homepage　↗</a></header>
<main><output aria-live="polite">0 of 29 reviewed</output><p>Check off pages as you go. Progress stays in this browser. For feedback, copy the page URL and mention the section and device. The booking and enquiry links lead to real services.</p><div id="pages"></div></main>
<script>
const groups={
'01　Start here':['','portfolio','work-with-selligence'],
'02　Consulting services':['banking-and-lending','payments','business-analysis','product-management','digital-transformation','ai-and-automation'],
'03　Industries':['industries','banking-finance','payments-fintech','retail-ecommerce','postal-logistics','enterprise-technology'],
'04　Try the demonstrations':['experience','innovation','studio','ai-lab'],
'05　Insights and resources':['insights','payment-status','lending-document-review','analyst-to-product-manager','ai-for-business-analysts','ai-pilot-readiness'],
'06　Trust and policies':['trust','responsible-ai','privacy','terms']}
const names={'':'Homepage','work-with-selligence':'Work with Selligence','studio':'Digital lending studio','ai-lab':'AI Business Analyst & Readiness','innovation':'AI Innovation Lab','experience':'Experience Selligence','portfolio':'Consulting portfolio','insights':'Insights and downloads'}
const title=s=>names[s]||s.replaceAll('-',' ').replace(/^./,m=>m.toUpperCase()).replace(/\bai\b/gi,'AI').replace('selligence','Selligence')
document.querySelector('#pages').innerHTML=Object.entries(groups).map(([name,items])=>'<section><h2>'+name+'</h2><article>'+items.map(k=>'<label><input type="checkbox" value="'+k+'" aria-label="Reviewed '+title(k)+'"><a target="_blank" rel="noopener" href="/'+k+'">'+title(k)+'</a></label>').join('')+'</article></section>').join('')
const checks=Array.from(document.querySelectorAll('input'))
function update(){document.querySelector('output').textContent=checks.filter(x=>x.checked).length+' of '+checks.length+' reviewed'}
for(const c of checks){const key='Selligence117-'+c.value;try{c.checked=localStorage.getItem(key)==='1'}catch{}c.onchange=()=>{update();try{localStorage.setItem(key,c.checked?'1':'0')}catch{}}}update()
</script></html>
