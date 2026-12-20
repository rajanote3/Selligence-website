// Fictional teaching cases. No client inputs, remote model or persistent state.
function lab(){
 const $=id=>document.getElementById(id)
 const views=['analyst','process','product','agents','explorer']
 const names=['Business Analyst','Process optimisation','Product Manager','Agent workflow','Industry use cases']
 const cases=[
 ['Banking','Card application documents','Applicants receive repeated requests for evidence.','Use one checklist and validate document dates at upload.','Suggest missing months with page references.','False gaps could cause unnecessary requests. An analyst checks every flag. No lending decision is automated.','Repeat document requests','Medium',[18,11,7,3]],
 ['Banking','Application handover','Reviewers retype application details into a handover note.','Reuse verified form fields in a standard summary.','Draft a note describing unresolved items.','An omission can mislead the next reviewer. Compare the draft with the original before release.','Incomplete handovers','Medium',[16,8,5,5]],
 ['Payments','Dispute triage','A team reads each dispute twice before assigning a queue.','Route known reason codes directly and keep ambiguous cases for review.','Suggest a queue for ambiguous narratives.','A wrong queue could delay investigation. A specialist confirms routing and deadlines.','Reassigned disputes','High',[20,14,8,4]],
 ['Payments','Wallet reconciliation','Agents search several systems for an unsettled payment.','Match provider references before investigating exceptions.','Summarise unmatched events for review.','A match can be wrong. Operations verifies the ledger before any adjustment.','Unmatched items by age','High',[24,12,8,5]],
 ['Retail','Split tender support','Staff reconstruct gift card and payment events by hand.','Show a single timeline keyed by receipt.','Draft a plain-language explanation of a failed balance payment.','A draft could promise an incorrect refund. Staff verify each amount before replying.','Repeat contacts','Medium',[15,9,4,3]],
 ['Retail','Loyalty feedback','Product teams read duplicate feedback across channels.','Group repeated references and separate account issues.','Cluster comments into themes for backlog review.','Small groups may disappear. A product owner samples outliers before prioritising.','Review time per batch','Low',[32,23,11,6]],
 ['Logistics','Delivery exceptions','Support checks multiple scans before tracing a missing parcel.','Build a chronological scan history and flag missing events.','Draft the investigation summary.','Scans may conflict. A case owner confirms the last reliable event before contacting anyone.','Time to first investigation','Medium',[21,13,6,4]],
 ['Logistics','Depot handover','Teams copy open exceptions into a shift report.','Carry unresolved items forward with their owner and due time.','Draft a summary of changes since the previous shift.','Urgent items may be omitted. A supervisor reconciles the summary with the open register.','Missed handovers','Medium',[25,12,8,6]],
 ['Enterprise','Requirements quality','Ambiguous rules return to analysis during testing.','Require an example and an exception for each rule.','Flag contradictions and draft questions for refinement.','AI may invent policy. A business owner approves rules against the source.','Stories returned for clarification','Low',[30,20,10,6]],
 ['Enterprise','Knowledge retrieval','Staff look through several manuals for one procedure.','Remove obsolete copies and index the approved versions.','Draft an answer with a source and version.','An obsolete source can mislead. Staff check the approved version and escalate conflicting guidance.','Time to a verified answer','High',[14,7,4,4]]
 ]
 const features=[
 ['Payment status','Show the last confirmed outcome and reference.','Shopper','A late approval must produce one receipt.','Duplicate payment attempts',1200,2,.9,4],
 ['Agent lookup','Let verified agents trace an existing instruction.','Support agent','An unrelated reference must reveal no payment details.','Time to resolve a call',600,3,.8,3],
 ['Receipt alerts','Notify a shopper after a confirmed result.','Shopper','A repeated event must not generate a second alert.','Missed confirmations',900,1,.7,3]]
 const state={view:'analyst',scenario:0,exception:0,priority:0,step:0,gate:false,volume:100}
 function rank(){
  return features.map((f,i)=>{
   const [reach,impact,confidence,effort]=f.slice(5)
   const people=state.priority===1&&i===1?900:reach
   const work=state.priority===2&&i===0?7:effort
   return {f,people,impact,confidence,work,score:Math.round(people*impact*confidence/work)}
  }).sort((a,b)=>b.score-a.score)
 }
 const cards=items=>'<div class="tiles">'+items.map(([a,b])=>'<article><small>'+a+'</small><p>'+b+'</p></article>').join('')+'</div>'
 const buttons=(key,labels)=>'<div class="choices">'+labels.map((n,i)=>'<button type="button" data-key="'+key+'" data-index="'+i+'" aria-pressed="'+(state[key]===i)+'">'+n+'</button>').join('')+'</div>'
 const go=(id,label)=>'<a class="accent" href="#'+id+'">'+label+' →</a>'
 function analyst(){
  const missing=state.exception===0
  const [rule,story,check,risk]=missing?['Flag a missing statement month and list it once.','As an applicant, I want to see which month is missing so I can supply the correct record.','Given April and June are present, when I review the checklist, then May appears once. Adding May clears that item.','A repeated upload must not count as a new month.']:['Route unreadable files to review without treating them as absent.','As a reviewer, I want to see unreadable files separately so I can check them before requesting another copy.','Given a blurred scan, when the system cannot confirm its dates, then it marks the file for review and sends no automatic request.','A legible replacement must clear the flag without losing the original history.']
  const id=missing?'01':'02'
  return '<small>01 / Digital credit card application</small><h2>Stop asking for the same document twice.</h2><p>Applicants need a clear checklist. Operations needs evidence it can verify. The policy owner decides what is required. A tester checks both the normal journey and exceptions.</p>'+buttons('exception',['Missing month','Unreadable scan'])+
  '<div class="flow"><div><small>Today</small><p>Upload → Manual inventory → Email request → Repeat upload</p></div><div><small>Proposed</small><p>Upload → Check coverage → Resolve exceptions → Human verification</p></div></div>'+
  '<h3>Follow one rule through delivery</h3>'+cards([['BR-'+id+' · Business requirement','Prevent duplicate evidence requests while preserving human review.'],['FR-'+id+' · Functional rule',rule],['US-'+id+' · User story',story],['AC-'+id+' · Acceptance test',check],['TC-'+id+' · Edge case',risk],['Human approval','The policy owner confirms the evidence period. The reviewer decides whether a document is usable.']])+
  '<p><b>Traceability</b> &nbsp; BR-'+id+' → FR-'+id+' → US-'+id+' → AC-'+id+' → TC-'+id+'</p><p><b>Executive recommendation.</b> Pilot a shared checklist with fictional files. Compare repeat requests and missed gaps before considering an AI assistant. Keep credit decisions outside the pilot.</p><div class="row"><button data-key="analyseProcess">Compare process options →</button><a href="/user-stories.xlsx" download>Download the story template ↓</a></div>'
 }
 function process(){
  const c=cases[state.scenario], [now,rules,ai,review]=c[8],assisted=ai+review,best=Math.min(rules,assisted)
  const rows=[['Current process',now,c[2]],['Simplified process',rules,c[3]],['Simplified + AI review',assisted,c[4]+' Includes '+review+' minutes of human review.']]
  return '<small>02 / Process optimisation</small><h2>'+c[1]+'</h2><p>Compare active handling time for the same work. All timings are invented for this exercise. They exclude queue time and implementation costs.</p><label for="workflow">Choose a workflow</label><select id="workflow">'+cases.map((x,i)=>'<option value="'+i+'" '+(i===state.scenario?'selected':'')+'>'+x[0]+' · '+x[1]+'</option>').join('')+'</select>'+
  '<div class="compare">'+rows.map(([label,n,desc])=>'<div><div class="measure"><b>'+label+'</b><strong>'+n+' min / case</strong></div><div class="track"><i style="width:'+Math.round(100*n/now)+'%"></i></div><p>'+desc+'</p></div>').join('')+'</div>'+
  '<label for="volume">Illustrative volume per month</label><select id="volume">'+[100,500,1000].map(n=>'<option '+(n===state.volume?'selected':'')+' value="'+n+'">'+n+' cases</option>').join('')+'</select>'+
  '<div class="finding"><small>Potential capacity released</small><h3>'+((now-best)*state.volume/60).toFixed(1)+' hours per month</h3><p>'+ (rules<=assisted?'The simpler process is at least as fast. Trial it first.':'AI assistance saves '+(rules-assisted)+' more minutes per case than simplification alone. Check quality before expanding.')+' This estimates staff time, not cash savings.</p><p>Track <b>'+c[6].toLowerCase()+'</b>. '+c[5]+'</p></div>'+go('explorer','Review the use case')
 }
 function product(){
  const ranked=rank(),pick=ranked[0].f
  return '<small>03 / Digital wallet product</small><h2>Which feature should ship first?</h2><p>Give shoppers and support agents a reliable answer after an interrupted payment. A shopper needs to know whether to retry. An agent needs to locate the original instruction without repeating the search across systems.</p>'+buttons('priority',['Base forecast','More support calls','Delayed status integration'])+
  '<p>RICE score = quarterly reach × impact × confidence ÷ effort in person-months. These fictional scores guide discussion. Security and payment controls remain mandatory.</p>'+
  ranked.map(({f,people,impact,confidence,work,score},i)=>'<div class="ranking"><div class="measure"><b>'+['Now','Next','Later'][i]+' · '+f[0]+'</b><strong>'+score+'</strong></div><p>'+f[1]+'<br>'+people+' people × '+impact+' impact × '+Math.round(confidence*100)+'% confidence ÷ '+work+' months</p></div>').join('')+
  '<div class="finding"><small>Proposed minimum viable product</small><h3>'+pick[0]+'</h3><p>'+pick[1]+' '+pick[3]+' Track '+pick[4].toLowerCase()+' against the current journey. Confirm feasibility with engineering and operations.</p></div><div class="row">'+go('agents','Pass the top feature to the agents')+'<a href="/product-roadmap.pptx" download>Download a roadmap ↓</a></div>'
 }
 function agents(){
  const top=rank()[0],f=top.f,i=state.step
  const flows=[
  ['Discovery','Interrupted wallet payment','Identify the affected role. '+f[2]+' needs an answer without starting a second payment.'],
  ['Strategy','User need and product ranking','Start with '+f[0].toLowerCase()+' at '+top.score+' RICE points. Compare manual checks with a shared transaction reference.'],
  ['Business analysis','Selected pilot scope','FR-01 · '+f[1]+' Read only from the existing payment record. Never create another instruction.'],
  ['Product','FR-01 and exception rules','Pilot with one team. Defer the other two features. Measure '+f[4].toLowerCase()+' before and after rollout.'],
  ['Risk','Proposed pilot and dependencies','Require identity checks, an authoritative status and a manual escalation route. Pause if a reference exposes unrelated data.'],
  ['Quality','Approved control checklist','TC-01 · '+f[3]+' Also test a missing reference, a delayed update and a revoked permission.'],
  ['Reporting','Pilot scope and test plan','Recommend a limited '+f[0].toLowerCase()+' pilot for the '+f[2].toLowerCase()+'. Review '+f[4].toLowerCase()+' and failed controls before expanding. No production launch is authorised.']]
  const step=flows[i]
  return '<small>04 / Scripted agent simulation</small><h2>From discovery to a pilot brief</h2><p>Seven simulated roles share a wallet brief. Each step uses the feature selected by the Product Manager. No autonomous agents run or contact external systems.</p><p><b>'+f[0]+'</b> · '+go('product','Change the priority')+'</p>'+
  '<div class="rail">'+flows.map((x,k)=>'<button data-key="step" data-index="'+k+'" aria-pressed="'+(k===i)+'" '+(k>4&&!state.gate?'disabled':'')+'>'+(k+1)+' '+x[0]+'</button>').join('')+'</div>'+
  '<div class="finding"><small>Step '+(i+1)+' of 7 · '+step[0]+'</small><h3>'+step[1]+'</h3><p>'+step[2]+'</p><p><b>'+(i===6?'Decision owner':'Hand over to')+'</b> · '+(i===6?'Product sponsor':flows[i+1][0])+'</p></div>'+
  (i===4&&!state.gate?'<p>Human review required. Accept these controls for this demonstration or revise the scope in Product Manager.</p>':'')+
  '<div class="row"><button data-key="back" '+(!i?'disabled':'')+'>← Back</button><button class="button" data-key="forward">'+(i===6?'Restart simulation':i===4&&!state.gate?'Accept demo controls and continue':'Run next step →')+'</button></div>'
 }
 function explorer(){
  const c=cases[state.scenario]
  return '<small>05 / Industry use cases</small><h2>Where might AI help?</h2>'+buttons('industry',['Banking','Payments','Retail','Logistics','Enterprise'])+
  '<div class="choices">'+cases.map((x,i)=>x[0]===c[0]?'<button data-key="scenario" data-index="'+i+'" aria-pressed="'+(state.scenario===i)+'">'+x[1]+'</button>':'').join('')+'</div><h3>'+c[1]+'</h3>'+
  cards([['Business problem',c[2]],['Simplify first',c[3]],['Possible AI assistance',c[4]],['Risk and oversight',c[5]],['Value to test','Reduce '+c[6].toLowerCase()+'. Compare the current baseline with a pilot.'],['Indicative complexity',c[7]+' · '+({Low:'Start with a small, curated sample.',Medium:'Coordinate data access and reviewer training.',High:'Resolve integration, permissions and escalation paths before testing.'})[c[7]]]])+
  '<div class="row">'+go('process','Compare handling time')+'<a href="/ai-readiness.xlsx" download>AI readiness workbook ↓</a></div>'
 }
 let run=0,controller
 const opts={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]}
 function render(){
  run++;controller?.abort()
  $('critique').textContent='';$('review').disabled=false
  $('panel').innerHTML=({analyst,process,product,agents,explorer})[state.view]()
  $('modes').querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+state.view?'page':'false'))
  $('panel').querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.key,n=Number(b.dataset.index)
   if(k==='analyseProcess'){state.scenario=0;location.hash='process';return}
   if(k==='priority'){state.priority=n;state.step=0;state.gate=false}
   else if(k==='industry')state.scenario=n*2
   else if(k==='back')state.step=Math.max(0,state.step-1)
   else if(k==='forward'){if(state.step===4)state.gate=true;state.step=(state.step+1)%7;if(!state.step)state.gate=false}
   else if(k==='step'&&n>4&&!state.gate)return
   else state[k]=n
   render()
   const target=$('panel').querySelector('[data-key="'+k+'"][aria-pressed="true"]')||$('panel').querySelector('.finding')
   if(target){target.tabIndex=0;target.focus({preventScroll:true});if(k==='forward'||k==='back')target.scrollIntoView({block:'nearest'})}
  })
  for(const id of ['workflow','volume'])if($(id))$(id).onchange=e=>{state[id==='workflow'?'scenario':'volume']=Number(e.target.value);render();$(id).focus({preventScroll:true})}
 }
 function openView(){
  const id=location.hash.slice(1)
  state.view=views.includes(id)?id:'analyst'
  render()
  if(views.includes(id))$('modes').scrollIntoView({block:'start'})
 }
 $('modes').innerHTML=views.map((v,i)=>'<a href="#'+v+'">'+names[i]+'</a>').join('')
 window.addEventListener('hashchange',openView);openView()
 if(typeof LanguageModel!=='undefined')LanguageModel.availability(opts).then(status=>{
  if(status!=='available'&&status!=='downloadable')return
  $('review').hidden=false
  $('support').textContent=status==='available'?'Generate a separate review using your browser’s local model.':'Optional model download may use several GB. Generation runs on your device.'
  $('review').textContent=status==='available'?'Generate AI review':'Download model and review'
 }).catch(()=>{})
 $('review').onclick=async()=>{
  const token=++run
  controller=new AbortController()
  const signal=controller.signal
  $('review').disabled=true;$('critique').textContent='Preparing on-device review…'
  let model
  try{
   model=await LanguageModel.create({...opts,signal})
   const answer=await model.prompt('Review this fictional '+state.view+' exercise in English. Identify one assumption worth challenging, one process simplification and one test for a human reviewer. Keep under 120 words. Do not make a credit decision or invent results. '+$('panel').innerText.slice(0,4200),{signal})
   if(token===run)$('critique').textContent='AI draft · Verify before use\n'+answer
  }catch{if(token===run)$('critique').textContent='Review unavailable. You can still explore the simulation.'}
  finally{model?.destroy();if(token===run)$('review').disabled=false}
 }
}
const code='('+lab.toString().replace(/\r\n/g,'\n')+')()'
const hash='sha256-'+require('crypto').createHash('sha256').update(code).digest('base64')
module.exports={code,hash,lab}

module.exports.render=function(home){
 const title='AI Innovation Lab | Selligence',url='https://selligence.com.au/innovation',desc='Explore business analysis, process optimisation, product priorities and AI agent simulations using ten fictional industry cases.'
 const head=pageHead(home,title,url,desc,hash,"")
 return head+'<main class="lab114"><small>Selligence · Interactive demonstrations</small><h1>AI Innovation <em>Lab.</em></h1><p>What should a team simplify, automate or leave to human judgement? Try five interactive simulations with fictional data. No client information required.</p><p><a href="/studio" class="accent">AI Consulting Studio · Explore digital lending →</a></p><div id="modes" aria-label="Demonstrations" role="navigation"></div><div id="panel"></div><aside><small>Optional AI review</small><p id="support">Local AI review is unavailable in this browser. All five simulations work independently.</p><button id="review" hidden></button><p id="critique" aria-live="polite"></p></aside><div class="row"><a class="accent" href="/work-with-selligence">Discuss a process with Selligence →</a><a href="/ai-lab">Open AI Studio →</a></div></main>'+home.slice(home.indexOf('<footer>'),home.indexOf('<script>'))+'<script data-innovation>'+code+'</script></html>'
}


function pageHead(home,title,url,desc,hash,extra){
 const css='.lab114{max-width:1080px;margin:auto;padding:clamp(28px,5vw,72px) 5% 70px;overflow-wrap:anywhere}.lab114 h1{font-size:clamp(42px,7vw,84px);line-height:1.06;margin:20px 0}.lab114 h2{font-size:clamp(28px,4vw,48px);line-height:1.12;margin:14px 0}.lab114 h3{font-size:22px;margin:16px 0 8px}.lab114 p{font-size:17px;line-height:1.6;margin:12px 0 20px}.lab114 :is(#modes,.row,.rail,.choices,.measure){display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0}.lab114 #modes{scroll-margin-top:96px;padding-top:14px}.lab114 :is(button,#modes a,select){background:#131c35;border:1px solid #526183;color:#f5faff;font:600 15px/1.4 inherit;font-family:inherit;font-size:15px;cursor:pointer;border-radius:16px;padding:12px 15px;min-height:46px;text-decoration:none;max-width:100%;white-space:normal}.lab114 select{display:block;width:100%;margin:8px 0 24px}.lab114 :is([aria-current=page],[aria-pressed=true],button.button){background:#7df2d9;color:#071529}.lab114 button:disabled{opacity:.5;cursor:default}.lab114 button[hidden]{display:none}.lab114 :is(a,button,select):focus-visible{outline:3px solid #fed877;outline-offset:3px}.lab114 :is(.flow,.tiles){display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:14px;margin:24px 0}.lab114 :is(article,.flow>div,.ranking,.finding,aside){background:#111c35;color:white;border:1px solid #344365;border-radius:20px;margin:10px 0;padding:clamp(16px,3vw,30px)}.lab114 :is(article,.flow>div,.ranking,.finding,aside) p{color:#d6e2fa;margin-bottom:0}.lab114 .finding{background:linear-gradient(125deg,#103c43,#1c204c);margin:22px 0}.lab114 .measure{justify-content:space-between;margin:6px 0}.lab114 .track{background:#33405c;border-radius:12px;overflow:hidden}.lab114 .track i{display:block;height:10px;background:linear-gradient(90deg,#998aff,#72f4d6)}.lab114 #critique{white-space:pre-wrap}.lab114 #panel{padding:24px 0}.lab114 aside a,.lab114 small{color:#83f5dc}.lab114 .row{gap:20px;justify-content:flex-start}'
 const head=home.split('<main>')[0].replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace(/(name="description"|property="og:description") content="[^"]*"/g,'$1 content="'+desc+'"').replace(/property="og:title" content="[^"]*"/,'property="og:title" content="'+title+'"').replaceAll('https://selligence.com.au/"',url+'"').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title,url,description:desc})+'</script>').replaceAll('href="#','href="/#').replace('href="/#"','href="/"').replace('</style>',css+extra+'</style>').replace("script-src ","script-src '"+hash+"' ")
 return head
}
module.exports.pageHead=pageHead
