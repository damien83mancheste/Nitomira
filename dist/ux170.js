'use strict';
const main170=document.querySelector('main');
if(main170&&location.pathname!=='/'){
 const nav=document.createElement('div');nav.className='nav170';nav.setAttribute('role','navigation');
 const links=[['/','Home','Start'],['/start/','Setup','Konfiguracja'],['/download/','Downloads','Pobieranie'],['/account/','My account','Moje konto'],['/support/','Help','Pomoc']];
 function paint170(){
  const pl=document.documentElement.lang==='pl';nav.setAttribute('aria-label',pl?'Nawigacja NITOMIRA':'NITOMIRA navigation');nav.replaceChildren();
  for(const [base,en,po] of links){const a=document.createElement('a'),path=base==='/download/'&&pl?'/download/pl/':base;a.href=path;a.textContent=pl?po:en;if(location.pathname===path)a.setAttribute('aria-current','page');nav.append(a)}
 }
 main170.prepend(nav);paint170();new MutationObserver(paint170).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
