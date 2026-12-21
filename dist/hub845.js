'use strict'
const lang=document.querySelector('#lang'),check=document.querySelector('#check')
let pl=navigator.language.startsWith('pl')
try{pl=(localStorage.getItem('nit-language')||(pl?'pl':'en'))==='pl'}catch{}
function show(){
 document.documentElement.lang=pl?'pl':'en'
 lang.textContent=pl?'EN':'PL'
 document.title=document.querySelector('h1 span[lang='+document.documentElement.lang+']').textContent+' | NITOMIRA'
 const download=document.querySelector('a[href^="/download/"]')
 if(download)download.href=pl?'/download/pl/':'/download/'
}
show()
lang.onclick=()=>{pl=!pl;show();try{localStorage.setItem('nit-language',document.documentElement.lang)}catch{}}
if(check)check.onclick=async()=>{
 check.disabled=lang.disabled=true
 await Promise.all([['files','download/'],['cloud','signup/cloud']].map(async ([id,path])=>{
  const out=document.getElementById(id)
  out.textContent=pl?'Sprawdzanie…':'Checking…'
  try{
   const host=path.split('/')[0]
   await fetch('https://nitomira-'+host+'.nitomira.workers.dev/'+path.split('/')[1],{credentials:'omit',mode:'no-cors',cache:'no-store',redirect:'follow',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)})
   out.textContent=pl?'Otrzymano odpowiedź':'Response received'
  }catch{out.textContent=pl?'Brak potwierdzenia. Sprawdź sieć lub ustawienia przeglądarki.':'No confirmation. Check your network or browser settings.'}
 }))
 check.disabled=lang.disabled=false
}
