// Server only. The hosting layer supplies identity and the account allowlist.
async function executive(request,env){
 const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}
 const html=(s,status=200)=>new Response(request.method==='HEAD'?null:'<!doctype html><html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Selligence | Executive dashboard</title><style>body{background:#080b1d;color:#f5f6ff;font:16px/1.55 Segoe UI,Arial,sans-serif;margin:0}main{width:min(92%,1120px);margin:auto;padding:32px 0}header,nav,.line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}header{border-bottom:1px solid #303652;padding-bottom:20px}small,a{color:#81ecff}a{text-decoration:none}a:hover,a:focus{text-decoration:underline}h1{font-size:clamp(34px,5vw,58px);letter-spacing:-.055em;margin:35px 0 0}h2{font-size:21px;margin:0 0 16px}p,span{color:#c5cbe3}nav{justify-content:start}nav a{border:1px solid #555f8c;border-radius:24px;padding:8px 14px}nav a[aria-current]{color:#071327;background:#81ecff}section{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));margin:24px 0}article{background:#141933;border-radius:16px;padding:21px;border:1px solid #2b3456;min-width:0}strong{font-size:36px;display:block}.line{margin:10px 0 4px;overflow-wrap:anywhere}.bar{height:6px;background:#252c4d;border-radius:6px;margin-bottom:14px}.bar i{height:100%;background:linear-gradient(90deg,#a092ff,#7ae5ff);display:block;border-radius:6px}.wide{grid-template-columns:repeat(auto-fit,minmax(min(100%,365px),1fr))}summary{cursor:pointer}details{margin-top:20px}</style><main><header><b>Selligence &nbsp; / &nbsp; Executive dashboard</b><small>PRIVATE</small></header>'+s+'</main></html>',{status,headers})
 if(!['GET','HEAD'].includes(request.method))return html('Method unavailable',405)
 const id=request.headers.get('oai-authenticated-user-id'),email=request.headers.get('oai-authenticated-user-email')
 const exit='<a href="/signout-with-chatgpt?return_to=%2F" target="_top">Sign out</a>'
 if(!id||!email)return html('<h1>Private access</h1><p>Use the authorised ChatGPT account to continue.</p><a target="_top" href="/signin-with-chatgpt?return_to=%2Fexecutive">Sign in with ChatGPT →</a>',401)
 if(!env.EXECUTIVE_EMAIL||email.trim().toLowerCase()!==env.EXECUTIVE_EMAIL.trim().toLowerCase())return html('<h1>Access restricted</h1><p>This account has no dashboard access.</p>'+exit,403)
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne'}).format(new Date())
 const shift=(day,n)=>new Date(Date.parse(day+'T00:00:00Z')+n*86400000).toISOString().slice(0,10)
 const period=new URL(request.url).searchParams.get('period')
 const days=['7','30','90'].includes(period)?Number(period):30
 const start=shift(now,1-days),past=shift(start,-days)
 const result=await env.DB.prepare('SELECT day,event,total FROM daily_counts WHERE day >= ? AND day <= ? ORDER BY day').bind(shift(now,-179),now).all()
 const rows=result.results,first=rows[0]?.day
 const sum=(a,b,test)=>rows.reduce((n,r)=>n+(r.day>=a&&r.day<=b&&test(r.event)?Number(r.total):0),0)
 const views=e=>e.startsWith('view-')
 const filters=[['Page views',views],['Downloads clicked',e=>e.startsWith('file-')||e==='studio-download'],['Studio actions',e=>e.startsWith('studio-')],['Enquiry clicks',e=>e==='enquiry-click'],['Booking clicks',e=>e==='booking-click']]
 const number=n=>n.toLocaleString('en-AU')
 const cards=filters.map(([label,test])=>{
 const current=sum(start,now,test),previous=sum(past,shift(start,-1),test)
 return '<article><span>'+label+'</span><strong>'+number(current)+'</strong><small>'+(!first||first>past?'Prior period unavailable':'Previous '+days+' days · '+number(previous))+'</small></article>'
 }).join('')
 const bars=(label,items)=>{
 const max=Math.max(1,...items.map(x=>x[1]))
 return '<article><h2>'+label+'</h2>'+items.map(([k,v])=>'<div class="line"><span>'+k+'</span><b>'+number(v)+'</b></div><div class="bar"><i style="width:'+v/max*100+'%"></i></div>').join('')+'</article>'
 }
 const rank=(label,dict)=>bars(label,Object.entries(dict).map(([k,v])=>[v,sum(start,now,e=>e===k)]).sort((a,b)=>b[1]-a[1]))
 const trend=(length,steps)=>Array.from({length:steps},(_,i)=>{
 const end=shift(now,-i*length),from=shift(end,1-length)
 return [from.slice(5)+(length>1?' to '+end.slice(5):''),sum(from,end,views)]
 }).filter((_,i)=>first&&shift(now,-i*length)>=first)
 const monthStart=now.slice(0,8)+'01',lastEnd=shift(monthStart,-1),lastStart=lastEnd.slice(0,8)+'01',elapsed=Math.min(+now.slice(-2),+lastEnd.slice(-2))
 const monthly=first&&first<=lastStart?bars('Same days each month · page views',[[now.slice(0,7)+' · days 1–'+elapsed,sum(monthStart,shift(monthStart,elapsed-1),views)],[lastEnd.slice(0,7)+' · days 1–'+elapsed,sum(lastStart,shift(lastStart,elapsed-1),views)]]):'<article><h2>Monthly comparison</h2><p>Prior month unavailable. Comparisons start once both months have a comparable reporting window.</p></article>'
 const daily=trend(1,Math.min(7,days)),weekly=trend(7,Math.floor(days/7))
 return html('<h1>Website performance</h1><p>'+start+' to '+now+' · Melbourne time · includes today</p><nav>'+[7,30,90].map(n=>'<a href="?period='+n+'" '+(n===days?'aria-current="page"':'')+'>'+n+' days</a>').join('')+'</nav><p>'+(!first?'No recorded activity yet.':first>start?'Partial history. First recorded activity in this view was '+first+'.':'Counts include repeat visits and testing.')+'</p><section>'+cards+'</section><p>Counts include repeat visits and tests. A click does not confirm a submission, booking or completed download. Studio PDF clicks also count under downloads.</p><section class="wide">'+bars('Daily views · latest week',daily)+bars('Views by seven-day period',weekly)+monthly+
 rank('Industry page views',{"view-banking-finance":"Banking and finance","view-payments-fintech":"Payments and fintech","view-retail-ecommerce":"Retail and eCommerce","view-postal-logistics":"Postal and logistics","view-enterprise-technology":"Enterprise technology"})+
 rank('Industry enquiry and booking clicks',{"interest-banking-finance":"Banking and finance","interest-payments-fintech":"Payments and fintech","interest-retail-ecommerce":"Retail and eCommerce","interest-postal-logistics":"Postal and logistics","interest-enterprise-technology":"Enterprise technology"})+
 rank('Tagged LinkedIn arrivals',{"linkedin-banking-finance":"Banking and finance","linkedin-payments-fintech":"Payments and fintech","linkedin-retail-ecommerce":"Retail and eCommerce","linkedin-postal-logistics":"Postal and logistics","linkedin-enterprise-technology":"Enterprise technology"})+
 rank('Contact clicks on tagged arrivals',{"linkedin-interest-banking-finance":"Banking and finance","linkedin-interest-payments-fintech":"Payments and fintech","linkedin-interest-retail-ecommerce":"Retail and eCommerce","linkedin-interest-postal-logistics":"Postal and logistics","linkedin-interest-enterprise-technology":"Enterprise technology"})+
 rank('Referral and sharing activity',{'google-referral':'Google referrals','linkedin-referral':'LinkedIn referrals','share-linkedin':'Share buttons clicked'})+
 '<article><h2>Search and campaign notes</h2><p>Tagged arrivals count loads of toolkit links. Contact clicks count booking or enquiry links followed on the same tagged page. Repeat clicks and forwarded links count.</p><p>Referral totals depend on the referring site and browser. They may overlap with tagged visits. A share click does not confirm a post. These metrics start with v1.13.</p><a target="_blank" rel="noopener noreferrer" href="https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fselligence.com.au%2F">Open Google Search Console for queries, impressions and clicks ↗</a></article>'+
 rank('Service pages',{'view-business-analysis':'Business analysis','view-banking-and-lending':'Banking and lending','view-payments':'Payments','view-product-management':'Product management','view-digital-transformation':'Digital transformation','view-ai-and-automation':'AI and automation'})+
 rank('Case openings · since v1.12',{'case-coles':'Coles Pay','case-nab':'NAB virtual cards','case-credit':'ANZ lending','case-digital':'ANZ digital banking'})+
 rank('Articles',{'view-ai-for-business-analysts':'AI for business analysts','view-payment-status':'Payment status','view-lending-document-review':'Lending documents','view-analyst-to-product-manager':'Product management','view-ai-pilot-readiness':'AI pilot readiness'})+
 rank('Resource clicks',{'file-Capabilities.pdf':'Capability statement','file-business-requirements.docx':'Business requirements','file-product-requirements.docx':'Product requirements','file-product-roadmap.pptx':'Product roadmap','file-ai-readiness.xlsx':'AI readiness','file-user-stories.xlsx':'User stories','file-stakeholder-analysis.xlsx':'Stakeholders'})+
 rank('AI Studio',{'view-ai-lab':'Page views','studio-analyse':'Example requests','studio-generative':'Generation requests','studio-score':'Assessment requests','studio-download':'Report clicks'})+
 rank('Key pages',{'view-index':'Home','view-work-with-selligence':'Work with Selligence','view-portfolio':'Portfolio','view-insights':'Insights','view-trust':'Trust centre','view-privacy':'Privacy','view-terms':'Terms','view-responsible-ai':'Responsible AI'})+'</section><p>Dates in charts use month-day. Weekly groups end today and may include partial history. Each visit refreshes the totals.</p>'+exit)
}
module.exports=executive
