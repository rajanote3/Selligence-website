
const motion=matchMedia('(prefers-reduced-motion: reduce)')
for(const b of document.querySelectorAll('#expertise article button')) b.onclick=()=>{
 const panel=document.getElementById(b.getAttribute('aria-controls'))
 b.setAttribute('aria-expanded',panel.inert);panel.inert=!panel.inert
}
const watcher=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');watcher.unobserve(e.target)}}))
document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');watcher.observe(el)}})
const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s)),frames=qa('#scenes img'),options=qa('[data-view]'),pause=q('#pause'),labels=['Melbourne  /  Australia','Architecture  /  Detail','Banking','Payments','Digital transformation']
let stage=0,timer,view,playing
function frame(n){
const hybrid=view==="D", count=hybrid?4:3;stage=(n+count)%count
const k=hybrid?[0,1,2,3][stage]:view==='A'?0:view==='B'?1:stage+2
q("#top").dataset.scene=stage;frames.forEach((el,i)=>el.classList.toggle('active',i===k))
q('#sceneTitle').textContent = hybrid ? ["Melbourne, Australia","Banking","Payments","Digital transformation"][stage] : (k>1?'0'+(stage+1)+' / 03　':'')+labels[k]
}
function play(flag){
clearInterval(timer);playing=flag
pause.textContent=flag?'Pause':'Play'
if(flag)timer=setInterval(()=>frame(stage+1),8000)
}
function change(v){
view=document.body.dataset.mode=v
options.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v))
frame(0);play((view==='C'||view==='D')&&!motion.matches)
q('#lead').getAnimations().forEach(a=>{a.cancel();a.play()})
}
options.forEach(b=>b.onclick=()=>change(b.dataset.view))
qa('#controls button').forEach((b,i)=>b.onclick=()=>{if(i===1)return play(!playing);play(false);frame(stage+i-1)})
change('D')

document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)play(false)})

function paint(){
let y=Math.max(0,scrollY)
q('#progress').style.transform='scaleX('+y/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
q('#scenes').style.transform=motion.matches||view==='B'?'none':'translateY('+Math.min(110,y*.14)+'px)'
}
motion.onchange=()=>{play(false);paint()}
addEventListener('scroll',paint,{passive:true});paint()
q('#choices').onclick=e=>{
if(!e.target.matches('button'))return
const n=+e.target.dataset.next
const [label,msg,buttons]=[
['01 / 03　·　Checkout','The basket totals $84.50. The shopper is ready to pay.',[['Pay $84.50',1]]],
['02 / 03　·　No confirmation','The bank has not replied. A timeout tells us the reply is missing. Was the payment approved?',[['Try another payment',2],['Check original payment',3]]],
['03 / 03　·　Duplicate risk','In this example the first payment succeeded. A fresh payment could charge the shopper twice. Test that repeat taps cannot create another order while the original payment is pending.',[['Compare the other choice',3],['Restart',0]]],
['03 / 03　·　Payment confirmed','The original payment reference shows approval. Display one receipt for $84.50. If the result is still unknown, keep the order pending and explain when the shopper will receive an update.',[['Compare the other choice',2],['Restart',0]]]
][n]
q('#step').textContent=label;q('#msg').textContent=msg
q('#choices').innerHTML=buttons.map(([txt,id])=>'<button data-next="'+id+'">'+txt+'</button>').join('')
q('#choices button').focus({preventScroll:true})
}


for(const deck of document.querySelectorAll('.deck')){
 const btn=Array.from(deck.querySelectorAll('.tabs button'))
 for(const b of btn)b.onclick=()=>{for(const el of btn){
 el.setAttribute('aria-pressed',el===b)
 document.getElementById(el.getAttribute('aria-controls')).hidden=el!==b
 }}
}
for(const a of document.querySelectorAll('[data-case]'))a.onclick=()=>document.querySelectorAll('.cases button')[a.dataset.case].click()
for(const item of document.querySelectorAll('#industries,#method,#work,#experience,#voices,#insights')){
 item.classList.add('reveal')
 if(item.getBoundingClientRect().top>innerHeight){item.classList.add('waiting');watcher.observe(item)}
}



for(const area of document.querySelectorAll('#work, #voices')){
 const ctl=area.querySelector('.browse'),tabs=Array.from(area.querySelectorAll('.tabs button'))
 function shift(delta){const i=tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true');tabs[(i+delta+tabs.length)%tabs.length].click()}
 ctl.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>shift(i?1:-1))
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{
 ctl.querySelector('output').textContent='0'+(i+1)+' / 0'+tabs.length
 ctl.querySelector('progress').value=i+1
 }))
 let start
 area.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 area.addEventListener('touchend',e=>{if(!start)return
 const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(x)>65&&Math.abs(x)>2*Math.abs(y))shift(x<0?1:-1)
 start=null},{passive:true})
}

