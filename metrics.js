(() => {
  if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl||navigator.webdriver)return
  const count=event=>fetch('/events/'+event,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
  const page=location.pathname.replace(/^\//,'').replace(/\.html$/,'')||'index'
  if(/^[a-z-]+$/.test(page))count('view-'+page)
  document.addEventListener('click',e=>{
    const summary=e.target.closest('summary')
    if(summary&&['coles','nab','credit','digital'].includes(summary.parentElement.id)&&!summary.parentElement.open)count('case-'+summary.parentElement.id)
    const el=e.target.closest('a,button')
    if(!el)return
    if(el.tagName==='BUTTON'){
      if(['generative','analyse','download','score'].includes(el.id))count('studio-'+el.id)
    }else if(el.hostname==='calendar.app.google')count('booking-click')
    else if(el.hostname==='docs.google.com')count('enquiry-click')
    else if(el.hasAttribute('download')||el.pathname==='/Capabilities.pdf')count('file-'+el.pathname.slice(1))
  })
})()
