'use strict'
const lang=document.querySelector('#lang'),check=document.querySelector('#check')
let pl=navigator.language.startsWith('pl')
try{pl=(localStorage.getItem('nit-language')||(pl?'pl':'en'))==='pl'}catch{}
function show(){
 document.documentElement.lang=pl?'pl':'en'
 lang.textContent=pl?'EN':'PL';lang.setAttribute('aria-label',pl?'Switch to English':'Zmień na polski')
 document.title=document.querySelector('h1 span[lang='+document.documentElement.lang+']').textContent+' | NITOMIRA'
 for(const download of document.querySelectorAll('a[href^="/download/"]'))download.href=(pl?'/download/pl/':'/download/')+download.hash
}
show()
lang.onclick=()=>{pl=!pl;show();try{localStorage.setItem('nit-language',document.documentElement.lang)}catch{}}
if(check)check.onclick=async()=>{
 check.disabled=lang.disabled=true;
 const files=document.getElementById('files'),cloud=document.getElementById('cloud');files.textContent=cloud.textContent=pl?'Sprawdzanie…':'Checking…';
 await Promise.allSettled([
  (async()=>{try{const r=await fetch('/download/',{method:'HEAD',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(7000)});files.textContent=r.ok?(pl?'Strona pobierania dostępna':'Download page reachable')+' · HTTP '+r.status:(pl?'Strona odpowiedziała błędem':'Page returned an error')+' · HTTP '+r.status}catch{files.textContent=pl?'Brak potwierdzenia. Sprawdź sieć.':'No confirmation. Check your network.'}})(),
  (async()=>{try{await fetch('https://app.nitomira.com/',{credentials:'omit',mode:'no-cors',cache:'no-store',redirect:'follow',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)});cloud.textContent=pl?'Odebrano odpowiedź bramki. Otwórz aplikację, aby sprawdzić logowanie.':'Gateway response received. Open the app to check sign-in.'}catch{cloud.textContent=pl?'Nie udało się potwierdzić bramki. Sprawdź sieć lub otwórz aplikację.':'Could not confirm the gateway. Check your network or open the app.'}})()
 ]);check.disabled=lang.disabled=false;
};
