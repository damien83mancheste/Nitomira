const T=tr, by=id=>document.getElementById(id), box=by('demo')
const devices=['PC-01','IT-DESK-02','CLASS-03','STUDIO-04']
const plans=['Personal','Professional','Business','Enterprise'], rates=[0,999,2499,5999],limits=[1,5,25,100]
let yearly=false,selected=0,disabled=[3],events=[],session=null,device=0,filter='all',search='',trial=null
try{
 const state=JSON.parse(localStorage.getItem('nit4')||'{}')
 if(Array.isArray(state.disabled))disabled=state.disabled.filter(x=>Number.isInteger(x)&&devices[x])
 if(Array.isArray(state.events))events=state.events.filter(x=>x&&Number.isInteger(x.d)&&devices[x.d]&&Number.isFinite(x.at)&&x.at>0&&x.at<9e12&&Number.isInteger(x.kind)&&x.kind>=0&&x.kind<=5).slice(0,100)
 if(Number.isInteger(state.plan)&&plans[state.plan])selected=state.plan
 yearly=!!state.year
}catch{}
function save(){try{localStorage.setItem('nit4',JSON.stringify({disabled,events,plan:selected,year:yearly}))}catch{}}
function log(kind){events.unshift({at:Date.now(),d:device,kind});events=events.slice(0,100);save()}
function time(ms){return new Date(ms).toLocaleString(en?'en-GB':'pl-PL',{dateStyle:'short',timeStyle:'medium'})}
const labels=()=>en?['View only','View and control','Ended','Declined','Device paused','Device restored']:['Tylko podgląd','Podgląd i sterowanie','Zakończono','Odrzucono','Wstrzymano urządzenie','Przywrócono urządzenie']
function show(name,html,wide=false){
 box.className=wide?'wide':''
 box.innerHTML=`<button class="close" aria-label="${T('Zamknij','Close')}" onclick="box.close()">${icon('close')}</button><div class="label">NITOMIRA / DEMO</div><h2 id="title">${name}</h2>${html}`
 box.setAttribute('aria-labelledby','title')
 if(!box.open)box.showModal()
 box.scrollTop=0;box.querySelector('.close').focus({preventScroll:true})
}
function finish(){if(session){log(2);session=null}}
box.addEventListener('close',finish)
window.addEventListener('pagehide',finish)
function startDemo(i,n=0,full=false){
 device=i;trial=false
 if(disabled.includes(i)){show(devices[i],`<p>${T('Urządzenie wstrzymane. Przywróć je w panelu.','This device is paused. Restore it in the dashboard.')}</p><button class="primary" onclick="panel()">${T('Panel','Dashboard')}</button>`);return}
 if(!n)show(examples[i][3],`<p>${examples[i][4]}</p><div class="choice"><strong>Alex Morgan · ${devices[i]}</strong><label><input type="radio" name="mode" checked>${labels()[0]}</label><label><input id="control" type="radio" name="mode">${labels()[1]}</label></div><p>${T('Symulacja. Ekran pozostaje prywatny.','Simulation only. Your screen stays private.')}</p><button class="primary" onclick="acceptDemo(by('control').checked)">${T('Zatwierdź w demo','Allow in demo')}</button><button onclick="declineDemo()">${T('Odrzuć','Decline')}</button>`)
 else if(n===3)declineDemo();else acceptDemo(full)
}
function declineDemo(){log(3);summary(true)}
function acceptDemo(full){session={full,at:Date.now()};log(+full);live()}
function switchDemo(){session.full=!session.full;log(+session.full);live()}
function live(){
 const result=en?['VPN connected','Printer online','Display extended','Project open']:['Połączono z VPN','Drukarka online','Rozszerzono ekran','Projekt otwarty']
 const action=en?['Reconnect VPN','Resume printing','Extend display','Open project']:['Połącz z VPN','Wznów drukowanie','Rozszerz ekran','Otwórz projekt']
 show(devices[device]+' · '+labels()[+session.full],`<div class="desk"><div class="mini"><div>${icon('laptop')} ${trial?result[device]:examples[device][3]}</div>${trial?'✓':`<button class="primary" onclick="trial=true;live()">${session.full?'Alex':T('Ty','You')} · ${action[device]}</button>`}</div></div>
 <p>${session.full?T('W symulacji Alex może teraz używać myszy i klawiatury.','In the simulation Alex can use the mouse and keyboard.'):T('Alex tylko patrzy. Ty wykonujesz czynności.','Alex can only watch. You perform the actions.')}</p>
 <div class="flex"><button onclick="switchDemo()">${T('Zmień na','Switch to')} · ${labels()[+!session.full]}</button><button class="primary" onclick="summary(false)">${T('Zakończ sesję','End session')}</button></div>`,true)
}
function summary(rejected){
 let info=session?`Alex Morgan · ${devices[device]} · ${labels()[+session.full]} · ${Math.floor((Date.now()-session.at)/1000)} s`:devices[device]
 finish()
 show(rejected?T('Odmowa dostępu','Access declined'):T('Sesja zakończona','Session ended'),`<p>${info}</p><div class="choice">${T('Brak aktywnego dostępu.','No active access.')}</div><button class="primary" onclick="panel(1)">${T('Historia aktywności','View activity')}</button><button onclick="startDemo(device)">${T('Powtórz demo','Replay demo')}</button>`)
}
function panel(tab=0){
 finish()
 let menu=[T('Urządzenia','Devices'),T('Aktywność','Activity'),T('Subskrypcja','Subscription')]
 show(T('Panel klienta','Customer dashboard'),`<p>${T('Fikcyjne dane przechowywane lokalnie w przeglądarce.','Sample data saved locally in this browser.')}</p><div class="tabs">${menu.map((x,i)=>`<button aria-pressed="${i===tab}" onclick="panel(${i})">${x}</button>`).join('')}</div>
 ${!tab?`<div class="filters"><input type="search" id="search" aria-label="${T('Szukaj','Search')}" placeholder="${T('Szukaj urządzenia','Find a device')}" oninput="search=this.value;rows()"><select id="filter" aria-label="${T('Stan','Status')}" onchange="filter=this.value;rows()"><option value="all">${T('Wszystkie','All devices')}</option><option value="online">${T('Dostępne','Available')}</option><option value="paused">${T('Wstrzymane','Paused')}</option></select></div><div id="rows"></div>`:tab===1?`<div class="events">${events.map(e=>`<div><b>${devices[e.d]}</b><span>${labels()[e.kind]}</span><small>${time(e.at)}</small></div>`).join('')||T('Brak zdarzeń. Wypróbuj sesję.','No events yet. Try a session.')}</div><div class="flex"><button onclick="panel()">${menu[0]}</button>${events.length?`<button onclick="downloadLog()">${T('Pobierz CSV','Export CSV')}</button><button onclick="clearLog()">${T('Wyczyść','Clear')}</button>`:''}</div>`:`<div class="choice"><strong>${plans[selected]} · ${money(rates[selected]*(yearly?10:1))} / ${period()}</strong><p>${T('Przykładowy plan. Brak płatności i automatycznego odnowienia.','Simulated plan. No payment or automatic renewal.')}</p></div><button class="primary" onclick="box.close();location.hash='pricing';by('pricing').scrollIntoView()">${T('Porównaj plany','Compare plans')}</button>`}`,true)
 if(!tab){by('filter').value=filter;by('search').value=search;rows()}
}
function rows(){
 by('rows').innerHTML=devices.map((id,i)=>{
 const paused=disabled.includes(i)
 if(!id.toLowerCase().includes(search.toLowerCase().trim())||filter!=='all'&&filter!==(paused?'paused':'online'))return ''
 return `<div class="device"><div>${icon('laptop')}<div><b>${id}</b><small>${['Windows 11','macOS','Windows 11','Linux'][i]} · ${paused?T('Wstrzymane','Paused'):T('Dostępne','Available')}</small></div></div><div><button onclick="togglePC(${i})">${paused?T('Przywróć','Restore'):T('Wstrzymaj','Pause')}</button><button class="primary" ${paused?'disabled':''} onclick="startDemo(${i})">${T('Połącz','Connect')}</button></div></div>`
 }).join('')||T('Brak wyników','No devices match')
}
function togglePC(i){device=i;let off=disabled.includes(i);disabled=off?disabled.filter(n=>n!==i):[...disabled,i];log(off?5:4);rows()}
function clearLog(){if(confirm(T('Usunąć lokalną historię demo?','Clear local demo history?'))){events=[];save();panel(1)}}
function downloadLog(){
 const csv=['Time UTC,Device,Event',...events.map(e=>[new Date(e.at).toISOString(),devices[e.d],labels()[e.kind]].join(','))].join('\r\n')
 const a=document.createElement('a');a.download='NITOMIRA-demo.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function money(v){return '£'+(v/100).toFixed(2)}
function period(){return yearly?T('rok','year'):T('mies.','month')}
function prices(){
 const benefits=en?['Try view-only support','Add remote control','Manage team permissions','Plan access across sites']:['Poznaj tryb podglądu','Dodaj zdalne sterowanie','Zarządzaj uprawnieniami zespołu','Zaplanuj dostęp w wielu lokalizacjach']
 by('pricing').innerHTML=`<div class="label">${T('Propozycja cenowa','Proposed pricing')}</div><h2>${T('Wybierz plan do symulacji','Preview a plan')}</h2>
 <p>${T('Ceny w GBP przed podatkami. Wybór jest lokalny i nie rozpoczyna subskrypcji.','Illustrative GBP prices before tax. Your selection stays in this browser. No subscription starts.')}</p>
 <div class="tabs"><button aria-pressed="${!yearly}" onclick="annual(false)">${T('Miesięcznie','Monthly')}</button><button aria-pressed="${yearly}" onclick="annual(true)">${T('Rocznie · 2 miesiące gratis','Annually · 2 months free')}</button></div>
 <div class="offers">${plans.map((x,i)=>`<article class="${i===selected?'picked':''}"><h3>${x}</h3><div class="price">${money(rates[i]*(yearly?10:1))}<small> / ${period()}</small></div><p>${benefits[i]}</p><b>${T('Limit urządzeń','Device limit')} · ${limits[i]}</b><button class="${i===selected?'primary':''}" onclick="selected=${i};save();prices();panel(2)">${i===selected?T('Wybrany plan','Selected plan'):T('Wybierz w demo','Select in demo')}</button></article>`).join('')}</div>`
}
function annual(value){yearly=value;save();prices()}
function securityPlan(){
 const lines=en?[
 ['Identity','Proposed passkey sign-in for technicians, with fresh authentication for sensitive actions.'],
 ['Consent','Bind each one-time request to the named technician and device. Start in view-only mode. Ask separately for keyboard and mouse control.'],
 ['Transport','Use authenticated, encrypted channels for screen media and input. Stop if peer verification fails.'],
 ['Revocation and records','Stop capture and input locally when either side disconnects. Keep a limited event history without screen content or keystrokes.']
 ]:[['Tożsamość','Planujemy logowanie techników kluczem dostępu i ponowne uwierzytelnienie przy wrażliwych czynnościach.'],['Zgoda','Jednorazowa prośba dotyczy konkretnego technika i urządzenia. Sterowanie myszą i klawiaturą wymaga osobnej zgody.'],['Transmisja','Szyfrowane kanały dla ekranu i poleceń. Brak potwierdzenia tożsamości przerywa połączenie.'],['Odłączenie i historia','Rozłączenie zatrzyma lokalnie przesyłanie obrazu i sterowanie. Historia zdarzeń nie obejmie treści ekranu ani naciśnięć klawiszy.']]
 show(T('Projekt zabezpieczeń','Security design'),`<p>${T('Plan dla przyszłej wersji. Demo nie łączy urządzeń.','Proposed architecture. This demo does not connect devices.')}</p>${lines.map(([h,p])=>`<div class="rule"><b>${h}</b><p>${p}</p></div>`).join('')}`,true)
}
render()
