'use strict';
const link=document.querySelector('#next'),target=new URL(link.href),allowed=['https://app.nitomira.com','https://admin.nitomira.com','https://nitomira-signup.nitomira.workers.dev'];
if(allowed.includes(target.origin)){
 const account=target.origin==='https://nitomira-signup.nitomira.workers.dev'&&['/','/portal'].includes(target.pathname);
 if(account){try{const lang=localStorage.getItem('nit-language');if(['en','pl'].includes(lang))target.searchParams.set('lang',lang)}catch{}
 if(['#overview','#computers','#devices','#subscription','#history','#support','#notifications'].includes(location.hash)){target.hash=location.hash;target.searchParams.set('view',location.hash.slice(1))}}
 link.href=target.href;location.replace(target.href);
}
