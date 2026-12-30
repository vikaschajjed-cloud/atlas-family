'use strict'
const install=document.getElementById('install'),launch=document.getElementById('launch')
const statusText=document.getElementById('status'),help=document.getElementById('help')
const scope=new URL('./',location.href).href
function waitForWorker(reg){
 return new Promise((resolve,reject)=>{
  let watched,asked=false
  const timer=setTimeout(()=>finish(false),45000)
  function finish(ok){
   clearTimeout(timer)
   watched?.removeEventListener('statechange',check)
   ok?resolve():reject(Error('Update incomplete'))
  }
  function check(){
   const worker=reg.installing||reg.waiting||reg.active
   if(!worker||worker.state==='redundant')return finish(false)
   if(watched!==worker){
    watched?.removeEventListener('statechange',check)
    watched=worker
    worker.addEventListener('statechange',check)
   }
   if(worker.state==='installed'&&!asked){
    asked=true
    worker.postMessage({type:'ATLAS_INSTALL_UPDATE'})
   }
   if(worker.state==='activated')finish(true)
  }
  check()
 })
}
function version(worker){
 return new Promise((resolve,reject)=>{
  const channel=new MessageChannel()
  const timer=setTimeout(()=>{channel.port1.close();reject(Error('Version unavailable'))},5000)
  channel.port1.onmessage=e=>{
   clearTimeout(timer)
   channel.port1.close()
   if(e.data?.version>=11)resolve(e.data.version)
   else reject(Error('Old release'))
  }
  worker.postMessage({type:'ATLAS_VERSION'},[channel.port2])
 })
}
install.onclick=async()=>{
 install.disabled=true
 install.textContent='Checking Atlas…'
 try{
  const sw=navigator.serviceWorker
  if(!sw)throw Error('Unsupported')
  const reg=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'})
  if(reg.scope!==scope)throw Error('Wrong site')
  if(!reg.installing)await reg.update()
  install.textContent='Finishing update…'
  await waitForWorker(reg)
  const release=await version(reg.active)
  let profile=false
  try{profile=Object.keys(localStorage).some(k=>k.startsWith('atlas.member.'))}catch{}
  document.querySelector('h1').textContent='Atlas v'+release+' is ready'
  statusText.textContent=profile?'This copy of Atlas is up to date. Open Atlas and unlock your profile with your usual PIN.':'This browser is up to date, but it has no saved Atlas profile. Your installed app may use separate storage.'
  help.textContent=profile?'If Atlas is already open elsewhere, close that window after saving, then reopen it from the Atlas icon.':'Open this update link in the installed Atlas app or the browser you used to install it. Keep your original app and its data.'
  install.hidden=true
  launch.hidden=false
 }catch{
  statusText.textContent='Couldn’t confirm the update. Check your connection and open this link in the app or the browser used to install Atlas.'
  install.textContent='Try again'
  install.disabled=false
 }
}
