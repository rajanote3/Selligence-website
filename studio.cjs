// All assumptions are fictional. No applicant data is collected.
function economics(minutes,volume,rate,realisation,investment,annual){
 const hours=(42-minutes)*volume/60
 const gross=hours*rate*realisation/100
 const net=gross-annual
 return {hours,gross,net,roi:100*(3*net-investment)/investment,months:net>0?12*investment/net:null}
}
function studio(calc){
 const $=id=>document.getElementById(id)
 const modes=['journey','process','value','architecture']
 const paths=['Current','Optimised','AI-assisted']
 const maps=[
 [['Receive',4,'Branch staff log emailed files.'],['Rekey',8,'Operations copies fields into the lending system.'],['Inventory',10,'A reviewer matches pages against a checklist.'],['Chase gaps',14,'Separate teams request the same evidence.'],['Handover',6,'An analyst rewrites the case summary.']],
 [['Guided upload',4,'One checklist explains acceptable evidence.'],['Reuse fields',3,'Validate existing fields with the applicant.'],['Check evidence',8,'An officer matches evidence against one list.'],['Resolve gaps',6,'One owner sends a consolidated request.'],['Handover',3,'A shared record replaces the email summary.']],
 [['Guided upload',4,'Keep the single checklist.'],['Reuse fields',3,'Use confirmed fields without inference.'],['Review extraction',4,'A person compares AI suggestions with source pages.'],['Resolve gaps',3,'A reviewer checks the draft before sending.'],['Handover',2,'An officer confirms the evidence record.']]]
 const stages=[
 ['Frame the problem','A borrower sends the same statement twice. Operations still sees an incomplete file.','Pilot charter','Scope the work from upload to a verified evidence pack. Credit assessment stays with the lender.'],
 ['Map the current state','Follow a file through intake, rekeying, inventory, follow-up and handover.','Baseline','42 staff minutes per file. Separate active work from waiting time.'],
 ['Find the cause','Two queues maintain different document lists. The second team cannot see a resolved request.','Testable hypothesis','Sample repeat requests and check whether a shared status would have prevented each one.'],
 ['Simplify first','Give one owner a single evidence register and consolidate requests.','Future state','Test the 24-minute workflow before introducing AI. Track duplicate requests per 100 files.'],
 ['Bound the automation','Use AI to suggest document labels and draft a missing-item list.','Control plan','Require source checks. Route unclear scans to manual review. Never automate credit decisions.'],
 ['Test the investment','Compare staff capacity with the portion that could actually reduce spend.','Business case','Vary realised savings and include recurring costs. Reject a rollout if the case depends on unproven savings.'],
 ['Sequence delivery','Weeks 1–2 establish the baseline. Weeks 3–6 pilot one shared queue. Weeks 7–10 trial AI in parallel.','Release gate','Operations must sign off on accuracy and the manual fallback before expansion.'],
 ['Measure benefits','Compare pilot and baseline cohorts at 30, 60 and 90 days.','Benefits register','Operations tracks repeat contacts and handling time. Finance verifies avoided spend. Pause if missed evidence increases.']]
 const layers=[
 ['Customer portal','Receives documents and returns a receipt with a case reference.','Reject unsupported files and explain how to resubmit.'],
 ['Workflow coordinator','Checks permissions and routes each unique event once.','Hold duplicate events and retry failed transfers safely.'],
 ['Evidence register','Stores document references, status and version history.','Stop if the source version changes during review.'],
 ['Document assistant','Proposes labels and source references for approved files.','Send uncertain or unavailable results to a manual queue.'],
 ['Checklist rules','Compare verified evidence with required periods.','Flag gaps without inferring affordability or eligibility.'],
 ['Human review','An officer checks the sources and approves any follow-up.','Record overrides and reasons. No automated customer messages.'],
 ['Lending system','Receives the verified pack for separate credit assessment.','Reconcile acknowledgements and log access for audit.']]
 const s={stage:0,path:2,node:0,layer:0,volume:12000,rate:60,investment:120000,annual:48000,share:50}
 const options=[[0,0],[65000,18000],[120000,48000]]
 const money=n=>n.toLocaleString('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:0})
 const minutes=i=>maps[i].reduce((n,x)=>n+x[1],0)
 const button=(key,i,name)=>'<button data-action="'+key+'" data-n="'+i+'" aria-pressed="'+(s[key]===i)+'">'+name+'</button>'
 const group=(key,items)=>'<div class="choices">'+items.map((n,i)=>button(key,i,n)).join('')+'</div>'
 const box=(label,title,copy)=>'<div class="finding"><small>'+label+'</small><h3>'+title+'</h3><p>'+copy+'</p></div>'
 const link=(id,text)=>'<a class="accent" href="#'+id+'">'+text+' →</a>'
 function journey(){
  const i=s.stage,a=stages[i]
  return '<h2>From upload to handover</h2>'+group('stage',['Brief','Baseline','Root cause','Simplify','AI pilot','Value','Roadmap','Benefits'].map((v,j)=>(j+1)+' · '+v))+
   '<progress aria-label="Journey progress" max="8" value="'+(i+1)+'"></progress>'+box('Stage '+(i+1)+' / 8',a[0],a[1])+'<h3>'+a[2]+'</h3><p>'+a[3]+'</p><div class="row">'+button('stage',(i+1)%8,i===7?'Restart journey':'Next stage →')+link(i===5?'value':i===4?'architecture':'process',i===5?'Model returns':i===4?'Inspect controls':'Compare workflows')+'</div>'
 }
 function process(){
  const i=s.path,m=maps[i],max=Math.max(...m.map(x=>x[1]))
  return '<h2>Process Intelligence Studio</h2><p>Choose a workflow, then inspect a step. Minutes show fictional staff effort per file, including human checks. The longest step is highlighted.</p>'+group('path',paths)+
   '<div class="chain">'+m.map(([a,n],j)=>button('node',j,a+'<br>'+n+' min'+(n===max?' ◆':''))).join('')+'</div>'+
   box('Step '+(s.node+1),m[s.node][0],m[s.node][2])+
   paths.map((x,j)=>'<div class="measure"><b>'+x+'</b>'+minutes(j)+' min</div><div class="track"><i style="width:'+100*minutes(j)/42+'%"></i></div>').join('')+
   '<p>'+ (i? (42-minutes(i))+' minutes released per file versus today. Switching designs loads its cost assumptions.':'Select a future workflow to update the business case.')+'</p>'+link('value','Explore the business case')
 }
 const select=(key,label,list)=>'<label>'+label+'<select data-input="'+key+'">'+list.map(n=>'<option '+(s[key]===n?'selected':'')+' value="'+n+'">'+n.toLocaleString('en-AU')+'</option>').join('')+'</select></label>'
 function value(){
  if(!s.path)changePath(1)
  return '<h2>Business value &amp; ROI</h2><p>Compare against today’s 42 minutes per file. All figures are fictional AUD estimates. Choose a design to load its default costs.</p><div class="choices">'+button('path',1,paths[1])+button('path',2,paths[2])+'</div><div class="tiles">'+
   select('volume','Applications per year',[6000,12000,24000])+select('rate','Staff cost per hour ($)',[45,60,90])+select('investment','Implementation ($)',[65000,120000,200000])+select('annual','Annual operating cost ($)',[18000,48000,85000])+select('share','Capacity converted to savings (%)',[0,25,50,75,100])+'</div><div id="results" aria-live="polite"></div><p>Annual hours released × hourly cost × realised share gives gross benefit. Deduct annual operating costs for net benefit. Three-year ROI uses three years of net benefit less implementation, divided by implementation. Simple payback assumes steady benefits from day one. No discounting, tax or ramp-up.</p>'+link('architecture','Explore the design')
 }
 function results(){
  const run=k=>calc(minutes(s.path),s.volume,s.rate,k,s.investment,s.annual)
  const a=run(s.share)
  $('results').innerHTML=box(paths[s.path]+' · '+a.hours.toLocaleString('en-AU')+' hours released annually',money(a.net)+' net per year',money(a.gross)+' gross benefit less '+money(s.annual)+' running cost. Three-year net value '+money(a.net*3-s.investment)+'.')+
   '<div class="tiles">'+['Downside','Expected','Upside'].map((x,i)=>{
    const share=Math.min(100,Math.max(0,s.share+25*(i-1))),v=run(share)
    return '<article><small>'+x+' · '+share+'% realised</small><h3>'+v.roi.toFixed(1)+'% ROI</h3><p>'+(v.months===null?'No payback':v.months.toFixed(1)+' months to payback')+'</p></article>'
   }).join('')+'</div>'
 }
 function architecture(){
  const a=layers[s.layer]
  return '<h2>AI solution architecture</h2><p>Trace the AI-assisted design. Select a component to inspect its role and how it handles exceptions.</p><div class="stack">'+layers.map((x,i)=>button('layer',i,(i+1)+' · '+x[0])).join('')+'</div>'+box('Component '+(s.layer+1)+' / 7',a[0],a[1])+'<p><b>Control</b> · '+a[2]+'</p><p>Across every layer, restrict access by role, minimise retained data and keep an audit trail. This is a conceptual design. No systems are connected.</p>'+link('journey','Return to the journey')
 }
 function changePath(i){s.path=i;s.node=0;[s.investment,s.annual]=options[i]}
 function render(){
  const mode=modes.includes(location.hash.slice(1))?location.hash.slice(1):'journey'
  $('modes').innerHTML=modes.map((x,i)=>'<a href="#'+x+'" aria-current="'+(mode===x?'page':'false')+'">'+['Transformation','Process maps','Business case','Architecture'][i]+'</a>').join('')
  $('panel').innerHTML=({journey,process,value,architecture})[mode]()
  if(mode==='value')results()
 }
 $('panel').onclick=e=>{
  const b=e.target.closest('button[data-action]')
  if(!b)return
  const {action,n}=b.dataset
  if(action==='path')changePath(+n)
  else s[action]=+n
  render()
  const next=$('panel').querySelector('[data-action="'+action+'"][data-n="'+n+'"]')
  next?.focus({preventScroll:true})
  if(action==='stage'||action==='layer'||action==='node')$('panel').querySelector('.finding')?.scrollIntoView({block:'nearest'})
 }
 $('panel').onchange=e=>{if(e.target.dataset.input){s[e.target.dataset.input]=+e.target.value;results()}}
 function open(){render();if(location.hash)$('modes').scrollIntoView()}
 window.addEventListener('hashchange',open);open()
}

const code=('('+studio.toString()+')('+economics.toString()+')').replace(/\r\n/g,'\n')
const hash='sha256-'+require('crypto').createHash('sha256').update(code).digest('base64')
function render(home){
 const title='Digital Lending Transformation | Selligence AI Consulting Studio'
 const desc='Explore a fictional lending transformation through process maps, an interactive business case and AI architecture.'
 const css='.lab114 progress{accent-color:#72f4d6;width:100%}.lab114 .chain,.lab114 .stack{display:flex;gap:6px;align-items:stretch;margin:20px 0}.lab114 .chain button,.lab114 .stack button{flex:1;padding:12px 6px}.lab114 .chain button+button,.lab114 .stack button+button{border-left:3px solid #83f5dc}.lab114 .stack{display:grid;grid-template-columns:1fr 1fr}.lab114 .stack button:nth-child(odd){grid-column:1/-1}.lab114 .stack button:before,.lab114 .chain button:before{content:"→ ";opacity:.8}.lab114 .stack button:before{content:"↓ "}.lab114 .stack{grid-template-columns:1fr;gap:0;max-width:600px;margin:24px auto}.lab114 .stack button{position:relative;margin-bottom:22px}.lab114 .stack button:before{content:none}.lab114 .stack button:not(:last-child):after{content:"↓";position:absolute;top:100%;left:49%;color:#83f5dc}.lab114 .stack button:nth-child(6){border-color:#fed877}.lab114 .tiles label{min-width:0}@media(max-width:720px){.lab114 .chain{flex-direction:column}.lab114 .chain button:before{content:"↓ "}}'
 const head=require('./innovation.cjs').pageHead(home,title,'https://selligence.com.au/studio',desc,hash,css)
 return head+'<main class="lab114"><small>AI Consulting Studio · Digital lending</small><h1>One application.<br><em>Fewer delays.</em></h1><p>Follow a fictional lender as it tackles duplicate document requests. Explore eight stages, compare three workflows and decide whether AI earns its place. No applicant data required.</p><div id="modes" role="navigation" aria-label="Studio"></div><div id="panel"></div><aside><small>Work with Selligence</small><p>Which handover slows your team down?</p><div class="row"><a href="/work-with-selligence">Discuss a process →</a><a href="/innovation">Explore the Innovation Lab →</a></div></aside></main>'+home.slice(home.indexOf('<footer>'),home.indexOf('<script>'))+'<script data-studio>'+code+'</script></html>'
}
module.exports={render,code,hash,economics}
