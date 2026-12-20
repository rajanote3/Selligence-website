// Fictional programme. Costs in AUD thousands, effort in team quarters.
function experience(){
 const $=id=>document.getElementById(id)
 const data=[
 // name, cost, net ROI %, effort, CX, efficiency, alignment, risk, reach, impact, confidence, prerequisite, owner, action
 ['Digital lending',450,185,4,5,4,5,3,8000,2,.8,3,'Lending operations','Check repeat evidence requests.'],
 ['Payments modernisation',600,145,5,4,5,5,4,12000,3,.7,null,'Payments lead','Reconcile delayed payment events.'],
 ['AI-assisted operations',300,210,3,3,5,4,5,6000,3,.6,4,'Operations director','Sample extraction errors with reviewers.'],
 ['Customer onboarding',400,160,3,5,3,4,2,9500,2,.9,null,'Customer lead','Test where applicants leave the form.'],
 ['Fraud operations',250,120,2,2,4,5,2,4000,3,.9,null,'Risk lead','Review the manual escalation queue.']]
 const pillars=[
 ['Accountability','Who can stop the pilot?','Name an operations owner and a deputy with pause authority.',3,4],
 ['Transparency','Can a reviewer explain a flag?','Show the source page, version and reason alongside each suggestion.',3,3],
 ['Fairness','Which groups face more repeat requests?','Compare error patterns across supported document formats and accessibility needs.',4,4],
 ['Privacy','Can unnecessary information reach the assistant?','Limit fields, check permissions and test deletion.',3,5],
 ['Human oversight','Can a wrong label reach a customer?','Require an officer to verify evidence before any request leaves the queue.',4,5],
 ['Monitoring','Would a drop in accuracy be detected?','Compare daily corrections with baseline and assign escalation thresholds.',2,4]]
 const incidents=['A new scan format triggers duplicate evidence requests. Pause automation and route cases to staff.','Preserve event references and identify affected cases. Ask the operations owner to review outstanding drafts.','Correct the mapping and replay representative samples. Compare errors by format and confirm the manual fallback.','The owner has reviewed the replay. Resume a limited pilot with daily monitoring and a rollback plan.']
 const views=['hub','decision','portfolio','governance','benefits']
 const names=['Experience hub','Decision Room','Portfolio','AI governance','Benefits']
 const state={selected:[true,true,true,true,true],budget:2000,capacity:17,method:0,goal:0,pillar:0,checks:pillars.map(()=>false),incident:0,scenario:0}
 const money=n=>'$'+Math.round(n*1000).toLocaleString('en-AU')
 const sum=(a,f)=>a.reduce((v,i)=>v+f(data[i]),0)
 const active=()=>data.map((_,i)=>i).filter(i=>state.selected[i])
 const score=r=>state.method?Math.round(r[8]*r[9]*r[10]/r[3]):Math.round(20*([.3,.55,.15][state.goal]*r[4]+[.3,.15,.55][state.goal]*r[5]+.25*r[6]+.15*(6-r[7])))
 const rank=()=>data.map((_,i)=>i).sort((i,j)=>score(data[j])-score(data[i]))
 const button=(k,n,label)=>'<button data-key="'+k+'" data-n="'+n+'" aria-pressed="'+(state[k]===n)+'">'+label+'</button>'
 const group=(k,a)=>'<div class="choices">'+a.map((x,i)=>button(k,i,x)).join('')+'</div>'
 const tile=(a,b,c)=>'<article><small>'+a+'</small><h3>'+b+'</h3><p>'+c+'</p></article>'
 const note=(a,b,c)=>'<div class="finding"><small>'+a+'</small><h3>'+b+'</h3><p>'+c+'</p></div>'
 const link=(k,l)=>'<a class="accent" href="#'+k+'">'+l+' →</a>'
 function hub(){
  const cards=[['/#method','The Selligence Method','Follow a business case from discovery through delivery.'],['/portfolio','Consulting portfolio','Explore project experience and professional endorsements.'],['/innovation','AI Innovation Lab','Compare process changes and try a simulated agent workflow.'],['/studio','AI Consulting Studio','Build a digital lending business case and test payback.'],['#decision','Executive Decision Room','Allocate a $2 million budget across five initiatives.'],['#portfolio','Portfolio Manager','Rank investments and sequence dependent work.'],['#governance','Responsible AI','Practise handling an incident and review six controls.'],['#benefits','Benefits dashboard','Compare performance against the approved plan.']]
  return '<div class="tiles">'+cards.map(([url,a,b],i)=>'<a class="destination" href="'+url+'">'+tile('0'+(i+1)+' ↗',a,b)+'</a>').join('')+'</div>'
 }
 function choose(k,title,values){
  return '<label>'+title+'<select data-field="'+k+'">'+values.map(v=>'<option value="'+v+'" '+(state[k]===v?'selected':'')+'>'+(k==='budget'?money(v):v)+'</option>').join('')+'</select></label>'
 }
 function totals(){
  const a=active(),cost=sum(a,r=>r[1]),effort=sum(a,r=>r[3]),profit=sum(a,r=>r[1]*r[2]/100)
  const issues=[]
  if(cost>state.budget)issues.push(money(cost-state.budget)+' over budget')
  if(effort>state.capacity)issues.push((effort-state.capacity)+' team-quarters over capacity')
  for(const i of a){const pre=data[i][11];if(pre!==null&&!state.selected[pre])issues.push(data[i][0]+' requires '+data[pre][0])}
  const avg=j=>(sum(a,r=>r[j])/a.length).toFixed(1)
  return note('Selected · '+a.length+' of 5',issues.length?'Revise the plan':'Within budget and capacity',issues.join(' · ')||money(state.budget-cost)+' unallocated · '+(state.capacity-effort)+' team-quarters available')+
   '<div class="tiles">'+tile('Investment',money(cost),effort+' of '+state.capacity+' team-quarters')+tile('Three-year net return',money(profit),(100*profit/cost).toFixed(1)+'% ROI on selected spend')+tile('Mean ratings out of 5','Customer '+avg(4)+' · Efficiency '+avg(5),'Alignment '+avg(6)+' · Risk '+avg(7)+' (higher is worse)')+'</div>'
 }
 function decision(){
  return '<h2>Executive Decision Room</h2><p>Select a proposed investment mix. Fraud operations is mandatory in this exercise. Try reducing the budget and following the constraints into the portfolio.</p><div class="tiles">'+choose('budget','Budget (AUD)',[1000,1500,2000])+choose('capacity','Available team-quarters',[9,12,17])+'</div><div class="picks">'+data.map((r,i)=>'<label><input type="checkbox" data-pick="'+i+'" '+(state.selected[i]?'checked ':'')+(i===4?'disabled':'')+'> '+r[0]+(i===4?' · required':'')+'<span>'+money(r[1])+' · '+r[2]+'% ROI · '+r[3]+' team-quarters</span></label>').join('')+'</div><div id="summary" aria-live="polite"></div>'+link('portfolio','Review priorities and sequencing')
 }
 function portfolio(){
  let queue=rank().filter(i=>state.selected[i]&&i!==4),order=[4]
  while(queue.length){let j=queue.findIndex(i=>data[i][11]===null||order.includes(data[i][11]));if(j<0)break;order.push(queue.splice(j,1)[0])}
  return '<h2>Transformation Portfolio Manager</h2>'+group('method',['Weighted score','RICE'])+(state.method?'<p>Quarterly reach × impact × confidence ÷ team-quarters. The mandatory initiative still comes first.</p>':group('goal',['Balanced','Customer first','Efficiency first'])+'<p>Customer '+[30,55,15][state.goal]+'%, efficiency '+[30,15,55][state.goal]+'%, alignment 25%, inverse risk 15%. Ratings of 1–5 are scaled to 100.</p>')+
   rank().map((i,j)=>{const r=data[i];return '<div class="ranking"><div class="measure"><b>'+(j+1)+' · '+r[0]+'</b><strong>'+score(r)+'</strong></div><p>'+(state.method?r[8]+' × '+r[9]+' × '+r[10]+' ÷ '+r[3]:'Customer '+r[4]+' · Efficiency '+r[5]+' · Alignment '+r[6]+' · Risk '+r[7])+'</p><p>'+money(r[1])+' · '+r[3]+' team-quarters · '+(i===4?'Mandatory':state.selected[i]?'Selected':'Deferred')+(r[11]===null?'':' · Requires '+data[r[11]][0])+'</p></div>'}).join('')+
   note('Proposed delivery sequence',order.map(i=>data[i][0]).join(' → '),queue.length?'Blocked by a missing prerequisite: '+queue.map(i=>data[i][0]).join(', '):'Required work first, then the highest ranked eligible initiative.')+totals()+'<div class="row">'+link('decision','Adjust funding')+link('benefits','Track selected benefits')+'</div>'
 }
 function governance(){
  const p=pillars[state.pillar],checked=state.checks.filter(Boolean).length
  return '<h2>Responsible AI governance</h2><p>Document assistant pilot · Select a risk to inspect its checkpoint. Ratings are fictional likelihood × impact, each from 1 to 5. Mark a check complete to model a one-point reduction in likelihood.</p><div class="heat">'+pillars.map(([name,,,l,i],j)=>{
   const v=(l-Number(state.checks[j]))*i
   return '<div class="'+(v>=15?'high':v>=8?'mid':'low')+'">'+button('pillar',j,name+' · '+v+' '+(v>=15?'High':v>=8?'Medium':'Low')+(state.checks[j]?' ✓':''))+'</div>'}).join('')+'</div>'+
   note(p[0]+' · '+(p[3]-Number(state.checks[state.pillar]))+' × '+p[4],p[1],p[2])+
   button('check',state.pillar,state.checks[state.pillar]?'Reopen checkpoint':'Complete demo checkpoint')+'<p>'+checked+' / 6 reviewed · '+(checked===6?'Submit evidence for owner review.':'Keep the pilot under supervision.')+'</p><h3>Incident exercise</h3>'+note('Step '+(state.incident+1)+' / 4',['Contain','Investigate','Validate','Recover'][state.incident],incidents[state.incident])+button('incident',(state.incident+1)%4,['Pause and escalate','Confirm scope','Record owner approval','Reset incident'][state.incident])
 }
 function benefits(){
  const a=active(),target=sum(a,r=>r[1]*(1+r[2]/100)/3),n=state.scenario
  const metrics=[['Annual cash benefit',money(target),money(target*[1,.62,.91][n]),[100,62,91][n]],['Staff hours released',sum(a,r=>r[3]*200),sum(a,r=>r[3]*[200,120,180][n]),[100,60,90][n]],['Customer satisfaction gain','10 points',[10,4,8][n]+' points',[100,40,80][n]],['Adoption','80%',[82,48,72][n]+'%',[103,60,90][n]],['Reduction in rework','20%',[20,6,16][n]+'%',[100,30,80][n]]]
  return '<h2>Benefits realisation</h2><p>Simulated year one for '+a.length+' selected initiatives, assuming delivery. Cash targets spread the investment plus three-year net return evenly. Hours are tracked separately. Non-financial targets are illustrative.</p>'+group('scenario',['On track','Underperforming','Recovery'])+
   metrics.map(([k,t,v,q])=>'<div class="ranking"><div class="measure"><b>'+k+'</b><strong>'+v+' / '+t+' target</strong></div><div class="track"><i style="width:'+Math.min(q,100)+'%"></i></div><p>'+q+'% of target</p></div>').join('')+
   '<h3>Owner actions</h3>'+a.map(i=>'<p><b>'+data[i][12]+'</b> · '+['Verify results with Finance this quarter.','Start a weekly corrective review.','Retest the fix in 30 days.'][n]+' '+data[i][13]+'</p>').join('')+link('decision','Change the investment mix')
 }
 function render(){
  let i=Math.max(0,views.indexOf(location.hash.slice(1)))
  $('modes').innerHTML=views.map((v,j)=>'<a href="#'+v+'" aria-current="'+(i===j?'page':'false')+'">'+names[j]+'</a>').join('')
  $('panel').innerHTML=[hub,decision,portfolio,governance,benefits][i]()
  if(i===1)$('summary').innerHTML=totals()
 }
 $('panel').onchange=e=>{
  const t=e.target
  if(t.dataset.field)state[t.dataset.field]=Number(t.value)
  else if(Number(t.dataset.pick)<4)state.selected[t.dataset.pick]=t.checked
  $('summary').innerHTML=totals()
 }
 $('panel').onclick=e=>{
  const b=e.target.closest('button[data-key]')
  if(!b)return
  const k=b.dataset.key,n=Number(b.dataset.n)
  if(k==='check')state.checks[n]=!state.checks[n]
  else state[k]=n
  render()
  $('panel').querySelector('[data-key="'+k+'"]'+(k==='incident'?'':'[data-n="'+n+'"]'))?.focus({preventScroll:true})
 }
 function open(){render();if(location.hash)$('modes').scrollIntoView()}
 window.addEventListener('hashchange',open);open()
}

const code='('+experience.toString().replace(/\r\n/g,'\n')+')()'
const hash='sha256-'+require('crypto').createHash('sha256').update(code).digest('base64')
function render(home){
 const css='.lab114 .destination{display:block;text-decoration:none}.lab114 .destination article{height:100%;margin:0;transition:border-color .2s;background:linear-gradient(130deg,#112343,#191833)}.lab114 .destination:hover article{border-color:#83f5dc}.lab114 .destination h3{color:#fff}.lab114 .picks label{display:block;border-bottom:1px solid #44546b;padding:16px 0;cursor:pointer}.lab114 .picks input{width:20px;height:20px;vertical-align:middle;accent-color:#70edce}.lab114 .picks span{display:block;color:#bad0ec;padding-left:30px;font-size:15px}.lab114 .heat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:10px}.lab114 .heat button{width:100%;min-height:74px;color:white}.lab114 .heat .high button{background:#782f45}.lab114 .heat .mid button{background:#65451b}.lab114 .heat .low button{background:#115148}.lab114 .heat button[aria-pressed=true]{border:3px solid white}.lab114 .tiles{margin-bottom:28px}.lab114 .ranking strong{color:#83f5dc}'
 const head=require('./innovation.cjs').pageHead(home,'Experience Selligence | Executive Decision Room','https://selligence.com.au/experience','Explore Selligence consulting work, prioritise a transformation portfolio, practise AI governance and track benefits in a fictional case.',hash,css)
 return head+'<main class="lab114"><small>Consulting experiences · Melbourne</small><h1>Experience <em>Selligence.</em></h1><p>Explore our work or take a seat on a steering committee. Test a $2 million transformation plan, challenge its risks and track the results.</p><div id="modes" role="navigation" aria-label="Experiences"></div><p>Executive exercises use fictional figures in AUD. Choices stay on this page and reset on reload.</p><div id="panel"></div><div class="row"><a class="accent" href="/work-with-selligence">Discuss a transformation →</a></div></main>'+home.slice(home.indexOf('<footer>'),home.indexOf('<script>'))+'<script data-experience>'+code+'</script></html>'
}
module.exports={render,code,hash}
