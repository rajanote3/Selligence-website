(() => {
  if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl||navigator.webdriver)return
  const count=event=>fetch('/events/'+event,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
  const page=location.pathname.replace(/^\//,'').replace(/\.html$/,'')||'index'
  if(/^[a-z-]+$/.test(page))count('view-'+page)
  const sectors=["banking-finance","payments-fintech","retail-ecommerce","postal-logistics","enterprise-technology"]
  const params=new URLSearchParams(location.search)
  const tagged=sectors.includes(page)&&params.get('utm_source')==='linkedin'&&params.get('utm_medium')==='organic_social'&&params.get('utm_campaign')==='industry_'+page
  if(tagged)count('linkedin-'+page)
  const source=document.referrer?new URL(document.referrer).hostname:''
  if(['google.com','www.google.com','google.com.au','www.google.com.au'].includes(source))count('google-referral')
  if(source==='www.linkedin.com'||source==='linkedin.com'||source==='lnkd.in')count('linkedin-referral')
  document.addEventListener('click',e=>{
    const summary=e.target.closest('summary')
    if(summary&&['coles','nab','credit','digital'].includes(summary.parentElement.id)&&!summary.parentElement.open)count('case-'+summary.parentElement.id)
    const el=e.target.closest('a,button')
    if(!el)return
    if(el.hostname==='www.linkedin.com'&&el.pathname==='/sharing/share-offsite/')count('share-linkedin')
    if(sectors.includes(page)&&['calendar.app.google','docs.google.com'].includes(el.hostname)){
      count('interest-'+page)
      if(tagged)count('linkedin-interest-'+page)
    }
    if(el.tagName==='BUTTON'){
      if(['generative','analyse','download','score'].includes(el.id))count('studio-'+el.id)
    }else if(el.hostname==='calendar.app.google')count('booking-click')
    else if(el.hostname==='docs.google.com')count('enquiry-click')
    else if(el.hasAttribute('download')||el.pathname==='/Capabilities.pdf')count('file-'+el.pathname.slice(1))
  })
})()
