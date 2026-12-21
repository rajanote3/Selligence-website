(()=>{
const menu=document.querySelector('#mast .menu'),nav=document.querySelector('#navigation')
function toggle(v){menu.setAttribute('aria-expanded',v);menu.textContent=v?'Close −':'Menu ＋'}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&e.relatedTarget!==menu)toggle(false)})
function route(){
 const target=document.getElementById(location.hash.slice(1))
 if(!target)return
 let outer=target.closest('details')
 if(outer){while(outer){outer.open=true;outer=outer.parentElement.closest('details')}requestAnimationFrame(()=>target.scrollIntoView())}
}
addEventListener('hashchange',route);addEventListener('load',route)
const historyFree=document.querySelectorAll('.lab114 button,.lab button,.folio button')
historyFree.forEach(node=>node.addEventListener('click',()=>{const result=document.querySelector('.finding,.results,.result');if(result&&!matchMedia('(prefers-reduced-motion: reduce)').matches)result.animate([{opacity:.65,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320})}))
})()
;(()=>{
const modes=document.getElementById('modes')
if(!modes)return
const prompts={
 analyst:'Which evidence would let an analyst distinguish a missing document from a failed upload?',
 process:'Where does the customer wait, and which handoff could be removed without losing a control?',
 product:'What would you defer if delivery capacity fell by a third?',
 agents:'Which action needs a person to approve it before the next step?',
 explorer:'Which use case would you pilot first, and what would make you stop?',
 journey:'Where does the lending journey ask for information the bank already holds?',
 value:'Which assumption has the biggest effect on payback?',
 architecture:'What happens if a service is unavailable when a customer submits an application?',
 hub:'Choose an exercise or follow a business case through to delivery.',
 decision:'If one investment must wait, which customer outcome is most at risk?',
 portfolio:'What changes when two initiatives depend on the same team?',
 governance:'What evidence would support a decision to pause the pilot?',
 benefits:'Which measure would show a genuine improvement for customers?'
}
const block=document.createElement('aside')
block.className='question117'
const label=document.createElement('strong')
label.textContent='Consider as you explore'
const text=document.createElement('span')
block.append(label,text);modes.after(block)
function update(){
 const id=location.hash.slice(1)||modes.querySelector('a')?.hash.slice(1)
 block.hidden=!prompts[id];text.textContent=prompts[id]||''
}
update();addEventListener('hashchange',update)
})()
