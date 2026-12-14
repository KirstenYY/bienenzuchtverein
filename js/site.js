/* Gemeinsamer Kopf, Fuß und Hilfsfunktionen für alle Seiten */
const VEREIN = {
  name: "Bienenzuchtverein Holz",
  ort: "Heusweiler-Holz · Saarland",
  vorsitz: "Natascha Becker",
  tel: "0176 32237198",
  telLink: "+4917632237198",
  mail: "bienenzuchtverein-holz@t-online.de"
};

const SEITEN = [
  ["index.html", "Start"],
  ["lernpfad.html", "Lernpfad"],
  ["termine.html", "Termine"],
  ["koenigin.html", "Königinnenzucht"],
  ["mitglied.html", "Mitglied werden"],
  ["schwarm.html", "Schwarm melden"],
  ["kontakt.html", "Kontakt"]
];

const LOGO_SVG = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2 43 13v22L24 46 5 35V13z" fill="#f7c600"/><path d="M24 8 38 16v16L24 40 10 32V16z" fill="#fff3a6"/><ellipse cx="24" cy="26" rx="7" ry="9" fill="#f7c600" stroke="#1c2a1e" stroke-width="2"/><path d="M17.5 23h13M17.5 28h13" stroke="#1c2a1e" stroke-width="3"/><ellipse cx="17" cy="16" rx="6" ry="4" fill="#fff" stroke="#1c2a1e" stroke-width="1.5" transform="rotate(-25 17 16)"/><ellipse cx="31" cy="16" rx="6" ry="4" fill="#fff" stroke="#1c2a1e" stroke-width="1.5" transform="rotate(25 31 16)"/><circle cx="24" cy="15.5" r="3.4" fill="#1c2a1e"/></svg>`;

function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

const MONATE = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
const WTAGE = ["So","Mo","Di","Mi","Do","Fr","Sa"];
function datumObj(s){if(!s)return null;const [j,m,t]=s.split("-").map(Number);return new Date(j,m-1,t)}
function heute(){const d=new Date();d.setHours(0,0,0,0);return d}
function terminListe(){
  const liste=(typeof TERMINE!=="undefined"?TERMINE:[]).map((t,i)=>({...t,id:"termin-"+(i+1),d:datumObj(t.datum),e:datumObj(t.bis||t.datum)}));
  return liste.sort((a,b)=>(a.d?a.d:Infinity)-(b.d?b.d:Infinity));
}
function naechsterTermin(){return terminListe().find(t=>t.d&&t.e>=heute())||null}
function datumText(t){
  if(!t.d)return "Datum folgt";
  const f=d=>`${WTAGE[d.getDay()]}, ${d.getDate()}. ${MONATE[d.getMonth()]} ${d.getFullYear()}`;
  return t.bis&&t.bis!==t.datum?`${f(t.d)} – ${f(t.e)}`:f(t.d);
}

{
  const hier=(location.pathname.split("/").pop()||"index.html");
  const kopf=document.getElementById("kopf");
  if(kopf){
    kopf.className="kopf";
    kopf.innerHTML=`<div class="wrap">
      <a class="logo" href="index.html">${LOGO_SVG}<span>${VEREIN.name}<small>${VEREIN.ort}</small></span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="hauptnav">Menü</button>
      <nav class="nav" id="hauptnav" aria-label="Hauptmenü">${SEITEN.map(([h,t])=>`<a href="${h}"${h===hier?' aria-current="page"':""}>${t}</a>`).join("")}</nav>
    </div>`;
    const btn=kopf.querySelector(".menu-btn"),nav=kopf.querySelector(".nav");
    btn.addEventListener("click",()=>{const o=nav.classList.toggle("offen");btn.setAttribute("aria-expanded",o)});
  }
  const fuss=document.getElementById("fuss");
  if(fuss){
    fuss.className="fuss";
    fuss.innerHTML=`<div class="wrap">
      <div><h3>${VEREIN.name}</h3><p>Imkerinnen und Imker aus Holz und Umgebung. Mitglied im Kreisverband Saarbrücken und im Landesverband saarländischer Imker e.V.</p></div>
      <div><h3>Kontakt</h3><ul><li>Vorsitzende: ${VEREIN.vorsitz}</li><li>Telefon: <a href="tel:${VEREIN.telLink}">${VEREIN.tel}</a></li><li><a href="mailto:${VEREIN.mail}">${VEREIN.mail}</a></li></ul></div>
      <div><h3>Seiten</h3><ul>${SEITEN.slice(1).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
      <div><h3>Rechtliches</h3><ul><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutzerklärung</a></li></ul></div>
    </div>
    <div class="unten"><span>© ${new Date().getFullYear()} ${VEREIN.name}</span><span>Diese Website setzt keine Cookies und lädt keine Inhalte von fremden Servern.</span></div>`;
  }
  /* Button "Nächster Termin" – überall wo ein Element mit data-naechster-termin steht */
  for(const el of document.querySelectorAll("[data-naechster-termin]")){
    const t=naechsterTermin();
    if(t){
      el.href="termine.html#"+t.id;
      el.innerHTML=`<span class="kal"><b>${t.d.getDate()}</b><i>${MONATE[t.d.getMonth()]}</i></span><span><span>Nächster Termin</span><strong>${esc(t.titel)}</strong><span>${esc(datumText(t))}${t.vorlaeufig?" · vorläufig":""}</span></span>`;
    }else{
      el.href="termine.html";
      el.innerHTML=`<span class="kal"><b>?</b><i>bald</i></span><span><span>Nächster Termin</span><strong>Neue Termine folgen</strong><span>Alle Termine ansehen</span></span>`;
    }
  }
}

/* Tabellen mit class="stack": Spaltenüberschrift als Beschriftung für das Handy */
for(const c of document.querySelectorAll(".stack td")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}
