const projects=[
['Coles Financial Services','Coles Pay','Product Owner','2018–2025','How can a shopper use loyalty, gift cards and payment cards in a single checkout?','Raja mapped the steps online and in store, including how to pay a remaining balance. He worked with accessibility specialists on testing and brought vendors, engineers and testers together to agree how the wallet would exchange data with checkout.','The team had a common customer journey, a defined business case scope and user stories for integration.','Payments|Product management|Digital transformation|Business analysis','Business case, prioritisation, analysis, digital design and delivery'],
['NAB','Corporate virtual cards','Senior Business Analyst','2016–2018','How can a business control what a supplier can charge to a single-use card?','Delivery partners used different methods. Raja ran process workshops, documented spending controls for Visa single-use accounts and checked screen designs against the requirements. He reviewed tests and helped prepare training guides and FAQs.','Partners could trace a spending rule from the process map through to testing and staff training.','Banking|Payments|Business analysis|Delivery readiness','Analysis and delivery'],
['NAB','Mobile wallet','Senior Business Analyst','2015–2016','What must delivery teams check before piloting contactless payments?','Raja walked teams through the functional requirements for near-field communication (NFC) payments. He explained design decisions, listened to feedback and participated in business verification and pilot activities.','The teams could use the functional specifications to check wallet behaviour during the pilot.','Banking|Payments|Digital transformation|Business analysis|Delivery readiness','Analysis, digital design and delivery'],
['ANZ','Digital banking','Business analysis','2014–2015','How should a website component behave across different screen sizes?','Raja translated publishing and accessibility needs into component stories for the anz.com redesign. He reviewed them with architects, developers and testers, using Jira and Confluence to document the work.','The team agreed on acceptance criteria and could estimate the work against a shared definition of the component.','Banking|Digital transformation|Business analysis','Analysis, digital design and delivery'],
['ANZ','Credit assessment','Credit cards portfolio','2007–2014','Where do lending controls apply between a card application and issuance?','During responsible lending work, Raja traced how application data moved between systems. He walked a test analyst through the credit process and showed how to find operating codes in the system guides.','The analyst could investigate questions independently using the guides and the application process.','Banking|Lending|Business analysis|Mentoring','Analysis and delivery']
]
const endorsements=[
['Product leadership','Swetta Desai','2025','Whether navigating ambiguous problems, aligning cross-functional teams, or driving requirements from ideation to implementation, Raja leads with clarity, confidence and purpose.'],
['Delivery','Adeeb Jarrar','2025','Raja led key program streams from requirements all the way through to launch, navigating his way with confidence through challenging situations including stakeholders, vendors, legal and corporate policies.'],
['Business analysis','Danielle Zammit','2016','Raja is a top calibre business analyst, with an ability to understand a situation to its finest detail.'],
['Mentoring','Sasinath Vythilingam','2015','When time permitted he walked me through the guides and manuals so I was self sustained.']]
const skills=['Banking','Lending','Payments','Product management','Business analysis','Digital transformation','Delivery readiness','Mentoring']
const js=`(()=>{
 const buttons=[...document.querySelectorAll('[data-filter]')]
 const records=[...document.querySelectorAll('[data-skills]')]
 function select(skill){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===skill)))
  records.forEach(r=>r.hidden=skill!=='All'&&!r.dataset.skills.split('|').includes(skill))
  const n=records.filter(r=>!r.hidden).length
  document.getElementById('count').textContent=n+' of 5 engagements'+(skill==='All'?'':' · '+skill)
  document.querySelectorAll('[data-matrix]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.matrix===skill)))
 }
 buttons.forEach(b=>b.onclick=()=>select(b.dataset.filter))
 document.querySelectorAll('[data-matrix]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.matrix
  select(b.getAttribute('aria-pressed')==='true'?'All':key)
  document.getElementById('experience').focus()
 })
 select('All')
})()`
const hash='sha256-'+require('crypto').createHash('sha256').update(js).digest('base64')
const css=`
.folio h1{font-size:clamp(42px,6vw,80px)}.folio p{max-width:68ch}.folio section{padding-block:clamp(40px,5vw,74px)}
.folio h2{font-size:clamp(33px,4vw,50px)}.folio h3{letter-spacing:-.035em}
.folio button{font:600 15px/1.4 "Segoe UI",sans-serif;color:#e7ecff;background:transparent;cursor:pointer;border:1px solid var(--line);border-radius:30px;padding:10px 16px}
.folio button:hover,.folio button:focus-visible{border-color:var(--ice)}
.folio button[aria-pressed=true]{color:#080b1d;background:var(--ice)}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0}
.folio [data-skills]:not([hidden]),.voices{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.55fr);gap:6%}
.folio [data-skills]{padding:36px 0;border-top:1px solid var(--line)}
.folio h3{margin:8px 0 15px}.folio h4{margin:0;font-size:21px;line-height:1.35}
.folio article p{margin:10px 0 20px}.folio article .result{padding-left:18px;border-left:2px solid #a390ff;color:#fff}
.folio .matrix{overflow:auto}.folio table{width:100%;border-collapse:collapse;table-layout:fixed;min-width:660px}
.folio th,.folio td{padding:14px 5px;border-bottom:1px solid var(--line);text-align:center;line-height:1.3;font-size:15px}
.folio th:first-child{text-align:left;width:26%}.folio table button{padding:7px 12px;color:var(--ice);text-align:left}
.folio td{color:#707895}.folio td.match{background:#121e39;color:var(--ice);font-size:20px}
.folio .voices{grid-template-columns:1fr 1fr;gap:20px;margin:36px 0}
.folio figure{margin:0;padding:clamp(20px,3vw,36px);border-radius:18px;background:linear-gradient(130deg,#191d42,#10162d);border:1px solid var(--line)}
.folio blockquote{margin:18px 0 25px;font-size:clamp(18px,1.6vw,23px);line-height:1.48}
.folio figcaption{color:#c4cce8}.folio #experience{scroll-margin:24px}
@media(max-width:750px){.folio [data-skills]:not([hidden]),.folio .voices{grid-template-columns:100%;gap:16px}.folio table{min-width:0}.folio thead{display:none}.folio table tr{display:block;padding:12px 0;border-top:1px solid var(--line)}.folio tbody th:first-child{width:100%;display:block}.folio tbody td,.folio tbody th{border:0;padding:4px}.folio tbody td{display:none}.folio tbody td.match{display:inline-block;background:none;font-size:14px}.folio td.match:after{content:attr(data-name);margin-left:5px}.folio .filters button{font-size:14px;padding:9px 12px}}
`
function render(home){
 const title='Consulting portfolio | Selligence',url='https://selligence.com.au/portfolio',desc='Explore Selligence consulting engagements in payments, digital banking and lending, with an experience matrix and colleague recommendations.'
 const head=home.split('<main>')[0].replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace(/(name="description"|property="og:description") content="[^"]*"/g,'$1 content="'+desc+'"').replace(/property="og:title" content="[^"]*"/,'property="og:title" content="'+title+'"').replaceAll('https://selligence.com.au/"',url+'"').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:title,url,description:desc})+'</script>').replaceAll('href="#','href="/#').replace('href="/#"','href="/"').replace('</style>',css+'</style>').replace('script-src ','script-src '+String.fromCharCode(39)+hash+String.fromCharCode(39)+' ')
 return head+`<main class="folio"><section><small>Selligence Pty Ltd &nbsp; / &nbsp; Melbourne · Established 2007</small>
<h1>Consulting <em>portfolio</em></h1>
<p>How does a payment rule become a checkout feature? How does a lending control become a test? Explore five engagements led or supported by Raja Ramalingam, founder and principal consultant at Selligence.</p>
<div class="row"><a class="button" href="#experience">Explore projects ↓</a><a href="#matrix">Experience matrix ↓</a><a href="#voices">Recommendations ↓</a><a class="accent" href="/Capabilities.pdf" download>Capability statement (PDF) ↓</a></div></section>
<section><small>01 / Selected engagements</small><h2 id="experience" tabindex="-1">Find relevant experience</h2>
<div class="filters" role="group" aria-label="Filter engagements">${['All',...skills].map(s=>'<button data-filter="'+s+'">'+s+'</button>').join('')}</div>
<p id="count" role="status">5 of 5 engagements</p>
${projects.map(([client,name,role,years,q,body,result,tags,method],i)=>`<article data-skills="${tags}"><div><small>0${i+1} &nbsp; / &nbsp; ${client}</small><h3>${name}</h3><p>${role} · ${years}</p><a class="accent" href="/#method">Method ↗</a> &nbsp; ${method}</div><div><h4>${q}</h4><p>${body}</p><p class="result">${result}</p></div></article>`).join('')}
<a class="accent" href="/#contact">Discuss a similar project ↗</a></section>
<section id="matrix"><small>02 / Capability and experience matrix</small><h2>Where each skill was applied</h2>
<p>Choose a capability to see matching projects above. A tick marks documented experience in these examples. The matrix always shows the full portfolio.</p>
<div class="matrix"><table aria-label="Capabilities by project"><thead><tr><th scope="col">Capability</th>${projects.map(r=>'<th scope="col">'+r[1]+'</th>').join('')}</tr></thead><tbody>
${skills.map(s=>'<tr><th scope="row"><button data-matrix="'+s+'">'+s+'</button></th>'+projects.map(r=>r[7].split('|').includes(s)?'<td class="match" data-name="'+r[1]+'" aria-label="'+r[1]+' demonstrated">✓</td>':'<td>—</td>').join('')+'</tr>').join('')}</tbody></table></div></section>
<section id="voices"><small>03 / Professional recommendations</small><h2>Working with Raja</h2>
<p>Excerpts from colleagues’ LinkedIn recommendations about Raja’s work. They reflect individual perspectives.</p><div class="voices">
${endorsements.map(([skill,name,year,q])=>'<figure><small>'+skill+'</small><blockquote>“'+q+'”</blockquote><figcaption>'+name+' · '+year+'</figcaption></figure>').join('')}</div>
<div class="row"><a href="https://www.linkedin.com/in/rajasm/" target="_blank" rel="noopener noreferrer">View Raja’s LinkedIn profile ↗</a><a href="/#contact" class="button">Discuss your project ↗</a></div></section></main>`+home.slice(home.indexOf('<footer>'),home.indexOf('<script>'))+'<script data-portfolio>'+js+'</script></html>'
}
module.exports={render,projects,endorsements,skills,hash,js}
