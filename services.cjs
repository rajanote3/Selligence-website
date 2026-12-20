const data = [
['business-analysis','Business analysis','Turn a vague request into a rule your team can test.',
'When a customer asks to save an application, what should happen to incomplete documents, expired sessions and joint applicants? We bring the people who own the process together to answer those questions.',
'Process mapping|Requirements workshops|Acceptance criteria',
'Map the current journey with frontline staff and identify exceptions, decision owners and handovers.',
'Translate each decision into a business rule and a test scenario. Trace open questions back to the person who can resolve them.',
'A process map, a decision log and a prioritised set of stories with acceptance criteria.',
'ANZ responsible lending','credit'],
['product-management','Product management','Decide what belongs in the first release.',
'When a new checkout brings payments and loyalty together, every team has a different priority. We help product owners agree on the customer problem and choose what to pilot first.',
'Product discovery|Roadmap planning|Pilot design',
'Compare customer needs with operational constraints and define the smallest journey that delivers value.',
'Plan a pilot with design, engineering and operations. Agree on what to measure and what would justify a wider launch.',
'A release roadmap, prioritised backlog and pilot plan with clear decision points.',
'Coles Pay checkout','coles'],
['payments','Payments consulting','Design for what happens when a payment stalls.',
'A delayed response can leave a shopper wondering whether to pay again. We help retailers and banks define the steps between a payment request, confirmation and recovery.',
'QR checkout|Digital wallets|Virtual cards',
'Follow the transaction across checkout, wallet and payment provider. Identify where each system knows the payment status.',
'Agree on retry rules and customer messages for timeouts, declines and reversals. Walk the scenarios through with support and engineering.',
'Transaction flows, an exception matrix and test scenarios for payment and recovery.',
'NAB single-use virtual cards','nab'],
['banking-and-lending','Banking and lending','Make credit applications easier to follow.',
'Retail borrowers and business applicants need to know which documents to provide and who can see them. We help credit teams translate policy into clear application steps.',
'Credit assessment|Card lifecycle|Business rules',
'Map the evidence required from each applicant and the checks that trigger a referral to a credit specialist.',
'Work through missing documents, shared applications and changes in circumstances with policy, operations and testing teams.',
'A decision table, document checklist and test cases for common and exceptional application paths.',
'ANZ responsible lending','credit'],
['digital-transformation','Digital transformation','Find where customers have to start again.',
'When a customer moves from a website to a support team, missing information can force them to repeat work. We trace that handover and agree on what needs to change.',
'Journey mapping|Accessibility|Change readiness',
'Compare what the customer sees with what the next team receives. Identify duplicate fields and gaps in ownership.',
'Define how the revised journey works across devices and assistive technologies. Plan training and checks with the teams that will run it.',
'Current and proposed journey maps, accessible component requirements and a rollout checklist.',
'ANZ digital banking','digital'],
['ai-and-automation','AI and automation','Explore where AI can help an analyst.',
'We are testing how AI can draft requirements and surface missing questions. Start with a small, repeatable task and fictional examples that a specialist can check.',
'Workflow assessment|Draft evaluation|Human review',
'Choose a task such as drafting an acceptance test. Document the manual steps, sensitive inputs and decisions that must stay with a person.',
'Compare draft outputs against agreed examples. Record missing rules and incorrect assumptions, then decide whether the time saved warrants a pilot.',
'A proposed pilot scope, evaluation checklist and human approval steps. This capability is in development.',
'Assess AI readiness','demo']
]
const root='https://selligence.com.au/'
function render(home){
 const files={}
 for(const [slug,title,headline,description,skills,one,two,deliverable,proof,id] of data){
  const url=root+slug
  const heading=title+' in Melbourne | Selligence'
  const meta=title+' for Australian teams. '+deliverable
  const schema={'@context':'https://schema.org','@type':'Service',name:title,url,description,provider:{'@type':'Organization',name:'Selligence Pty Ltd',url:root},areaServed:'Australia'}
  const head=home.split('<main>')[0].replace(/<title>.*?<\/title>/,'<title>'+heading+'</title>')
   .replace(/(name="description"|property="og:description") content="[^"]*"/g,'$1 content="'+meta+'"')
   .replace(/property="og:title" content="[^"]*"/,'property="og:title" content="'+heading+'"')
   .replaceAll(root+'"',url+'"').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>')
   .replaceAll('href="#','href="/#').replace('href="/#"','href="/"')
  const link=id==='demo'?'/ai-lab#readiness':'/#'+id
  files[slug+'.html']=head+`<main>
<section class="service"><a class="accent" href="/#services">← All services</a> &nbsp; · &nbsp; <a class="accent" href="/industries">Industries →</a>
<h1>${title}</h1><p class="lead">${headline}</p><p>${description}</p>
<div class="row"><a class="button" href="/?service=${slug}#contact">Discuss your project ↗</a><a class="accent" href="${link}">${proof} →</a></div></section>
<section><small>Working together</small><h2>What your team gets</h2><div class="areas">
<article><small>01</small><h3>Discovery</h3><p>${one}</p></article>
<article><small>02</small><h3>Design and review</h3><p>${two}</p></article>
<article><small>03</small><h3>Deliverables</h3><p>${deliverable}</p></article></div>
<p class="accent">${skills.split('|').join(' · ')}</p></section>
</main>`+home.slice(home.indexOf('<footer>'),home.indexOf('<script>')).replace('href="Capabilities','href="/Capabilities')+'</html>'
 }
 return files
}
module.exports={data,render}
