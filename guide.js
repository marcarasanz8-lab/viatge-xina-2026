const days = [
  ["Andorra → Barcelona → Pequín", "pequin", [
    ["05.30", "Sortida de la Cambra de Comerç", "Trasllat des d’Andorra fins a l’aeroport de Barcelona."],
    ["11.30", "Vol a Pequín", "CA846 · Sortida de Barcelona. Arribada prevista l’endemà."]]],
  ["Pequín", "pequin", [
    ["05.30", "Arribada prevista a Pequín", "Recollida a l’aeroport i trasllat a l’hotel."],
    ["10.30", "Trobada amb la CCOIC", "A la seu del Consell Xinès per a la Promoció del Comerç Internacional (CCPIT).", "Cambra de Comerç Internacional de la Xina (CCOIC), Departament de Cooperació Bilateral. Xu Qiang, director del departament. Xia Tian, subdirector. Li Weixiao, cap de l’àrea europea. Xu Jingyi, funcionària de la divisió europea."],
    ["14.00", "Visita a Xiaomi Auto", "Fàbrica automatitzada de vehicles elèctrics."],
    ["Tarda", "Shichahai i Nanluoguxiang", "Recorregut pels hutongs de Shichahai i visita al barri de Nanluoguxiang."]]],
  ["Pequín → Xangai", "pequin", [
    ["Matí", "Ciutat Prohibida", "Visita al Museu del Palau Imperial."],
    ["Tarda", "Parc del Temple del Cel"],
    ["16.00", "Tren a Xangai", "G13 · Sortida de Pequín."],
    ["20.28", "Arribada a Xangai", "Recollida i trasllat a l’hotel."]]],
  ["Xangai", "xangai", [
    ["10.00", "Visita a Meituan", "Plataforma de comerç, gastronomia, turisme i oci."],
    ["Tarda", "Memorial del Primer Congrés", "Museu Commemoratiu del I Congrés Nacional del Partit Comunista de la Xina."],
    ["Tarda", "Torre de la Perla Oriental", "Visita al mirador i al Museu d’Història de Xangai."],
    ["Vespre", "Sopar a la Perla Oriental", "Al restaurant de la torre."]]],
  ["Xangai", "xangai", [
    ["Matí", "Jardí Yuyuan"],
    ["Tarda", "Centre d’Exposicions de Planificació Urbana", "Visita al centre i passeig pel carrer de vianants de Nanjing."]]],
  ["Xangai → Yiwu → Canton", "yiwu", [
    ["07.58", "Tren a Yiwu", "G8961 · Sortida de Xangai."],
    ["09.42", "Arribada a Yiwu"],
    ["Matí", "Centre Mundial de Comerç Digital"],
    ["Tarda", "Ciutat Internacional de Comerç"],
    ["19.55", "Vol a Canton", "CZ3303 · Sortida de Yiwu."],
    ["22.05", "Arribada a Canton", "Trasllat a l’hotel."]]],
  ["Canton", "canton", [
    ["10.30", "Beijing Road", "Visita al carrer de vianants, un dels grans eixos comercials de Guangzhou."],
    ["14.00", "OneLink International Plaza", "Visita al centre majorista."],
    ["16.30", "Mercat d’Electrodomèstics de Haiyin"],
    ["Nit", "Creuer pel riu de les Perles"]]],
  ["Canton → Pequín", "canton", [
    ["Matí", "Torre de Canton"],
    ["Tarda", "Casa del Clan Chen i Yongqingfang", "Visita a la casa i al barri tradicional."],
    ["20.45", "Vol a Pequín", "CA1366 · Sortida de Canton. Arribada prevista passada la mitjanit."]]],
  ["Pequín → Barcelona → Andorra", "pequin", [
    ["00.05", "Arribada prevista a Pequín"],
    ["03.15", "Vol a Barcelona", "CA845 · Sortida de Pequín."],
    ["08.05", "Arribada prevista a Barcelona", "Trasllat de tornada a Andorra."]]]
];
const legs = [
  ["Vol", "CA846", "Barcelona", "Pequín", 0,1,1,0],
  ["Tren", "G13", "Pequín", "Xangai", 2,2,2,3],
  ["Tren", "G8961", "Xangai", "Yiwu", 5,0,5,1],
  ["Vol", "CZ3303", "Yiwu", "Canton", 5,4,5,5],
  ["Vol", "CA1366", "Canton", "Pequín", 7,2,8,0],
  ["Vol", "CA845", "Pequín", "Barcelona", 8,1,8,2]
];
const names = {pequin:["Pequín","北京"],xangai:["Xangai","上海"],yiwu:["Yiwu","义乌"],canton:["Canton","广州"]};
const labels = ["Temple del Cel", "Torre de la Perla Oriental", "Ciutat Internacional de Comerç", "Torre de Canton"];
const el = id => document.getElementById(id);
const dayName = i => new Intl.DateTimeFormat("ca",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(Date.UTC(2026,11,6+i));
const timeOf = (day,event) => days[day][2][event][0];
function tripClock(now) {
  // Switch at the China arrival and again at the Barcelona arrival.
  const china = now >= Date.parse("2026-12-06T21:30Z") && now < Date.parse("2026-12-14T07:05Z");
  const parts = new Intl.DateTimeFormat("sv-SE",{timeZone:china?"Asia/Shanghai":"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now);
  const part=k=>parts.find(p=>p.type===k).value;
  return {index:(Date.UTC(+part("year"),+part("month")-1,+part("day"))-Date.UTC(2026,11,6))/86400000,time:part("hour")+"."+part("minute")};
}
function timeline(index) {
  return '<ol class="timeline">'+days[index][2].map(([time,title,body,more])=>`<li><b>${time}</b><div><h3>${title}</h3>${body?`<p>${body}</p>`:""}${more?`<details><summary>Interlocutors de la reunió</summary><p>${more}</p></details>`:""}</div></li>`).join("")+'</ol>';
}
function renderToday() {
  const now = new Date();
  const {index}=tripClock(now);
  const i=Math.max(0,Math.min(8,index)), city=days[i][1];
  el("hero-photo").src=city+".webp";
  el("caption").textContent=labels[Object.keys(names).indexOf(city)]+" · "+names[city][0];
  el("home-title").textContent=index<0?"Viatge a la Xina":index>8?"Viatge a la Xina":days[i][0];
  el("hero-date").textContent=index<0||index>8?"6 — 14 de desembre de 2026":dayName(i);
  el("glyph").textContent=names[city][1];
  const next=days[i][2].find(([time])=>{
    if(!/^\d/.test(time))return false;
    const europe=i===0 || (i===8 && time==="08.05");
    const date=String(i+6).padStart(2,"0");
    const start=Date.parse("2026-12-"+date+"T"+time.replace(".",":")+(europe?"+01:00":"+08:00"));
    return now.getTime()<start+60000;
  });
  const card=el("upcoming");
  card.hidden=index>8 || !next;
  if(!card.hidden)card.innerHTML=`<small>${index<0?"Primera sortida · diumenge 6":"Proper horari del programa"}</small><div class="next"><strong>${next[0]}</strong><h2>${next[1]}</h2></div>`;
  el("daily").innerHTML=`<div class="sectionhead"><div><small>${index<0?"Primera jornada":index>8?"Última jornada":"Agenda d’avui"}</small><h2>${dayName(i)}</h2></div><a href="#programa-${i+6}">Programa ↗</a></div>`+timeline(i);
}
function renderProgram(i) {
  el("day-picker").innerHTML=days.map((d,k)=>`<a href="#programa-${k+6}" ${k===i?'aria-current="date"':''} aria-label="${dayName(k)}"><span>${["dg.","dl.","dt.","dc.","dj.","dv.","ds."][k%7]}</span>${k+6}</a>`).join("");
  el("day-content").innerHTML=`<small>${dayName(i)}</small><h2>${days[i][0]}</h2>`+timeline(i);
}
el("legs").innerHTML=legs.map(([mode,code,from,to,dd,de,ad,ae])=>`<article class="ticket"><small>${dayName(dd)} · ${mode}</small><b class="code">${code}</b><div class="stations"><div><strong>${timeOf(dd,de)}</strong>${from}</div><span>⟶</span><div><strong>${timeOf(ad,ae)}${dd!==ad?`<sup>dia ${6+ad}</sup>`:""}</strong>${to}</div></div></article>`).join("");
function route() {
  const hash=location.hash.slice(1);
  const tab=/^programa(?:-(?:[6-9]|1[0-4]))?$/.test(hash)?"programa":["mapa","transports"].includes(hash)?hash:"avui";
  document.querySelectorAll("main > section").forEach(s=>s.hidden=s.id!==tab);
  document.querySelectorAll("nav a").forEach(a=>a.toggleAttribute("data-active",a.hash==="#"+tab));
  document.querySelectorAll("nav a").forEach(a=>a.setAttribute("aria-current",a.hasAttribute("data-active")?"page":"false"));
  if(tab==="programa")renderProgram(hash.includes("-")?Number(hash.split("-")[1])-6:Math.max(0,Math.min(8,tripClock(new Date()).index)));
  if(tab==="avui")renderToday();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
route();
setInterval(()=>{if(!el("avui").hidden)renderToday()},60000);
if("serviceWorker" in navigator && location.protocol!=="file:"){
  navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{el("offline").textContent="Agenda disponible sense connexió en aquest dispositiu";}).catch(()=>{el("offline").textContent="Consulta en línia";});
}

