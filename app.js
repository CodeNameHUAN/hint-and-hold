(()=>{
"use strict";
/* ---------- Texte DE/EN ---------- */
const T={
 en:{intro:"Poker without cards: everyone writes down a secret guess, and three hints slowly reveal how good it is. Bet with real chips, and pass the phone after every question.",
  playersLabel:"Players in seating order (optional)",namePh:"Enter a name",add:"Add",rules:"Rules",
  rulesList:["Whoever holds the phone is the dealer: reads the question aloud and plays too.","Everyone writes down a secret guess. It can't be changed afterwards.","Betting round, then hint 1. Betting round, hint 2. Betting round, hint 3. Final betting round.","Each betting round: call, raise or fold, just like poker. The two players left of the dealer post the small and big blind first.","Showdown: everyone still in reveals. Closest guess wins the pot; ties split it.","If the dealer already knows the answer, they can skip the question."],
  langLabel:"Language",timerLabel:"Timer per betting round",off:"Off",dealer:"Dealer",question:"The question",
  endTitle:"All questions played",endText:"Count your chips. Biggest stack wins the night.",skip:"Skip question",menu:"Edit players",
  start:"Start game",resume:"Resume game",newGame:"New game",qCount:(i,n)=>`Question ${i} of ${n}`,
  nextPlayer:"Dealer",passTo:n=>`Pass the phone to ${n}`,pass:"Pass the phone",
  youDeal:"You're the dealer: read the question, reveal the hints, play along.",
  anyDeal:"Whoever holds the phone is the dealer: read the question, reveal the hints, play along.",
  havePhone:"I have the phone",anyone:"whoever holds the phone",hint:"Hint",answer:"Answer",
  r1:"Everyone writes a secret guess · Betting round 1",r2:"Betting round 2",r3:"Betting round 3",r4:"Final betting round",
  reveal:i=>`Reveal hint ${i}`,revealA:"Reveal answer",sure:"Sure? Tap again to reveal",
  showdown:"Showdown · closest guess wins the pot",endGame:"End game",nextTo:n=>`Next question · pass to ${n}`,next:"Next question · pass the phone",
  timeUp:"Time's up!",remove:n=>`Remove ${n}`},
 de:{intro:"Poker ohne Karten: Alle schreiben verdeckt eine Schätzung auf, und drei Tipps zeigen nach und nach, wie gut sie ist. Gesetzt wird mit echten Chips, nach jeder Frage wandert das Handy weiter.",
  playersLabel:"Spieler in Sitzreihenfolge (optional)",namePh:"Name eingeben",add:"Hinzufügen",rules:"Regeln",
  rulesList:["Wer das Handy hält, ist Dealer: liest die Frage vor und spielt selbst mit.","Alle schreiben verdeckt eine Schätzung auf. Sie kann danach nicht mehr geändert werden.","Setzrunde, dann Tipp 1. Setzrunde, Tipp 2. Setzrunde, Tipp 3. Letzte Setzrunde.","Pro Setzrunde: mitgehen, erhöhen oder aussteigen, wie beim Poker. Die zwei Spieler links vom Dealer zahlen zuerst Small und Big Blind.","Showdown: Wer noch drin ist, deckt auf. Wer am nächsten dran ist, gewinnt den Pot, bei Gleichstand wird geteilt.","Kennt der Dealer die Antwort schon, darf er die Frage überspringen."],
  langLabel:"Sprache",timerLabel:"Timer pro Setzrunde",off:"Aus",dealer:"Dealer",question:"Die Frage",
  endTitle:"Alle Fragen gespielt",endText:"Zählt eure Chips. Der größte Stapel gewinnt den Abend.",skip:"Frage überspringen",menu:"Spieler bearbeiten",
  start:"Spiel starten",resume:"Weiterspielen",newGame:"Neues Spiel",qCount:(i,n)=>`Frage ${i} von ${n}`,
  nextPlayer:"Dealer",passTo:n=>`Gib das Handy an ${n}`,pass:"Handy weitergeben",
  youDeal:"Du bist Dealer: Lies die Frage vor, deck die Tipps auf, spiel mit.",
  anyDeal:"Wer das Handy hält, ist Dealer: Frage vorlesen, Tipps aufdecken, mitspielen.",
  havePhone:"Ich habe das Handy",anyone:"wer das Handy hält",hint:"Tipp",answer:"Antwort",
  r1:"Alle schreiben verdeckt eine Schätzung · Setzrunde 1",r2:"Setzrunde 2",r3:"Setzrunde 3",r4:"Letzte Setzrunde",
  reveal:i=>`Tipp ${i} aufdecken`,revealA:"Antwort aufdecken",sure:"Sicher? Nochmal tippen",
  showdown:"Showdown · wer am nächsten dran ist, gewinnt",endGame:"Spiel beenden",nextTo:n=>`Nächste Frage · weiter an ${n}`,next:"Nächste Frage · Handy weitergeben",
  timeUp:"Zeit ist um!",remove:n=>`${n} entfernen`}
};

/* ---------- Native Funktionen (Capacitor), mit Web-Fallback ---------- */
const P=(window.Capacitor&&window.Capacitor.Plugins)||{};
const native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const haptic={
 tap(){native&&P.Haptics?P.Haptics.impact({style:"LIGHT"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate(15)},
 reveal(){native&&P.Haptics?P.Haptics.impact({style:"MEDIUM"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate(30)},
 answer(){native&&P.Haptics?P.Haptics.notification({type:"SUCCESS"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate([40,60,80])},
 alarm(){native&&P.Haptics?P.Haptics.notification({type:"WARNING"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate([200,100,200])}
};
let wakeLock=null;
const awake={
 on(){if(native&&P.KeepAwake){P.KeepAwake.keepAwake().catch(()=>{});return}
  if(navigator.wakeLock&&!wakeLock)navigator.wakeLock.request("screen").then(l=>{wakeLock=l;l.addEventListener("release",()=>wakeLock=null)}).catch(()=>{})},
 off(){if(native&&P.KeepAwake){P.KeepAwake.allowSleep().catch(()=>{});return}
  if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}}
};

/* ---------- Zustand ---------- */
const COLORS=["#d4312c","#1f5fbf","#2b2b2b","#7b3fa0","#c77a12","#138a8a","#b8336a","#4d7a1f"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let players=load("tp-players",[]);if(!Array.isArray(players))players=[];
let lang=load("tp-lang",(navigator.language||"en").toLowerCase().startsWith("de")?"de":"en");
let timerSec=load("tp-timer",0);
let ALL=[],Q=[],order=[],qi=0,dealer=0,phase=0,confirm=false,screen="setup",started=false;
let tmLeft=0,tmId=null;
const t=k=>T[lang][k];

const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pName=i=>players.length?players[i%players.length]:"";
const pColor=i=>COLORS[(players.length?i%players.length:qi)%COLORS.length];
/* Fragen der gewählten Sprache; fehlen welche, wird die andere Sprache genommen */
function pool(){const p=ALL.filter(x=>x.lang===lang);return p.length?p:ALL}

/* ---------- Texte anwenden ---------- */
function applyLang(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t(el.dataset.i18n);if(typeof v==="string")el.textContent=v});
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.dataset.i18nPh));
 $("rulesList").innerHTML=t("rulesList").map(r=>`<li>${esc(r)}</li>`).join("");
 seg("langSeg",lang);seg("timerSeg",String(timerSec));
}
function seg(id,v){$(id).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===v)))}

/* ---------- Timer pro Setzrunde ---------- */
function stopTimer(){clearInterval(tmId);tmId=null;$("phase").classList.remove("over")}
function startTimer(){
 stopTimer();if(!timerSec)return;
 tmLeft=timerSec;renderTimer();
 tmId=setInterval(()=>{tmLeft--;renderTimer();if(tmLeft<=0){clearInterval(tmId);tmId=null;haptic.alarm()}},1000);
}
function renderTimer(){
 const el=$("phase"),base=el.dataset.base||"";
 if(!timerSec||screen!=="play"||phase>3){el.textContent=base;return}
 if(tmLeft<=0){el.classList.add("over");el.textContent=`${t("timeUp")} · ${base}`;return}
 const m=Math.floor(tmLeft/60),s=String(tmLeft%60).padStart(2,"0");
 el.innerHTML=`<span class="tm">${m}:${s}</span> · ${esc(base)}`;
}

/* ---------- Bildschirme ---------- */
function renderPlayers(){
 $("players").innerHTML=players.map((p,i)=>`<div class="pl"><i class="chip" style="--c:${COLORS[i%COLORS.length]}"></i><span>${esc(p)}</span><button data-i="${i}" aria-label="${esc(t("remove")(p))}">×</button></div>`).join("");
}
function show(s){
 screen=s;
 for(const id of ["setup","hand","play","end"])$(id).classList.toggle("hidden",id!==s);
 window.scrollTo(0,0);
}
function bar(phaseText,btnText,warn){
 $("phase").dataset.base=phaseText;$("phase").textContent=phaseText;
 $("mainBtn").textContent=btnText;
 $("mainBtn").classList.toggle("warn",!!warn);
 $("skipBtn").classList.toggle("hidden",!(screen==="play"&&phase===0));
 $("menuBtn").classList.toggle("hidden",screen!=="hand");
 renderTimer();
}
function toSetup(){stopTimer();awake.off();show("setup");applyLang();renderPlayers();bar("",started?t("resume"):t("start"))}
function toHand(){
 stopTimer();show("hand");
 const n=pName(dealer);
 $("handName").textContent=n||t("nextPlayer");
 $("handChip").style.setProperty("--c",pColor(dealer));
 $("handTitle").textContent=n?t("passTo")(n):t("pass");
 $("handText").textContent=n?t("youDeal"):t("anyDeal");
 bar(t("qCount")(qi+1,Q.length),t("havePhone"));
}
function toPlay(){
 show("play");phase=0;confirm=false;
 const q=Q[order[qi]];
 $("qCount").innerHTML=esc(t("qCount")(qi+1,Q.length)).replace(/(\d+)/g,"<b>$1</b>");
 $("dealer").textContent=pName(dealer)||t("anyone");
 $("qText").textContent=q.q;
 $("slots").innerHTML=q.h.map((h,i)=>`<div class="slot" id="s${i}"><div class="flip"><div class="face back"><span>${t("hint")} ${i+1}</span></div><div class="face front card"><span class="pip">${["♥","♦","♣"][i]}</span><div class="label">${t("hint")} ${i+1}</div><div class="t">${esc(h)}</div></div></div></div>`).join("")+
  `<div class="slot answer" id="s3"><div class="flip"><div class="face back"><span>${t("answer")}</span></div><div class="face front card"><span class="pip">★</span><div class="label">${t("answer")}</div><div class="big">${esc(q.a)}</div>${q.n?`<div class="note">${esc(q.n)}</div>`:""}</div></div></div>`;
 playBar();startTimer();
}
function playBar(){
 const next=pName(dealer+1);
 if(phase===0)bar(t("r1"),t("reveal")(1));
 else if(phase===1)bar(t("r2"),t("reveal")(2));
 else if(phase===2)bar(t("r3"),t("reveal")(3));
 else if(phase===3)bar(t("r4"),confirm?t("sure"):t("revealA"),confirm);
 else bar(t("showdown"),qi+1>=Q.length?t("endGame"):next?t("nextTo")(next):t("next"));
}
function open(i){const s=$("s"+i);s.classList.add("open");setTimeout(()=>s.scrollIntoView({behavior:"smooth",block:"center"}),120)}
function nextQuestion(){
 qi++;dealer++;
 if(qi>=Q.length){stopTimer();awake.off();started=false;show("end");bar("",t("newGame"));return}
 toHand();
}
function newGame(){Q=pool();order=shuffle(Q.map((_,i)=>i));qi=0;dealer=0;started=true;awake.on();toHand()}

/* ---------- Ereignisse ---------- */
$("mainBtn").addEventListener("click",()=>{
 if(!Q.length&&!ALL.length)return;
 if(screen==="setup"){haptic.tap();if(started&&order.length){awake.on();toHand()}else newGame();return}
 if(screen==="hand"){haptic.tap();toPlay();return}
 if(screen==="end"){newGame();return}
 if(phase<3){open(phase);haptic.reveal();phase++;playBar();startTimer();return}
 if(phase===3){
  if(!confirm){confirm=true;haptic.tap();playBar();setTimeout(()=>{if(confirm&&phase===3){confirm=false;playBar()}},3500);return}
  confirm=false;stopTimer();open(3);haptic.answer();phase=4;playBar();return;
 }
 nextQuestion();
});
$("skipBtn").addEventListener("click",()=>{order.push(order.splice(qi,1)[0]);toPlay()});
$("menuBtn").addEventListener("click",toSetup);
$("phase").addEventListener("click",()=>{if(screen==="play"&&phase<=3&&timerSec)startTimer()}); /* Tippen startet Timer neu */
$("addForm").addEventListener("submit",e=>{
 e.preventDefault();const v=$("nameIn").value.trim();if(!v)return;
 players.push(v);store("tp-players",players);$("nameIn").value="";renderPlayers();$("nameIn").focus();
});
$("players").addEventListener("click",e=>{
 const b=e.target.closest("button[data-i]");if(!b)return;
 players.splice(+b.dataset.i,1);store("tp-players",players);renderPlayers();
});
$("langSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.dataset.v===lang)return;
 lang=b.dataset.v;store("tp-lang",lang);started=false;order=[];toSetup(); /* Sprachwechsel startet neues Spiel */
});
$("timerSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 timerSec=+b.dataset.v;store("tp-timer",timerSec);seg("timerSeg",String(timerSec));
});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&started&&screen!=="setup"&&screen!=="end")awake.on()});
/* Android-Zurück-Taste: im Spiel zurück zum Menü, im Menü App schließen */
if(native&&P.App)P.App.addListener("backButton",()=>{if(screen==="setup")P.App.exitApp();else toSetup()});

/* ---------- Start ---------- */
toSetup();
fetch("questions/questions.json").then(r=>r.json()).then(d=>{ALL=Array.isArray(d)?d.filter(x=>x&&x.q&&Array.isArray(x.h)&&x.h.length===3&&x.a):[]}).catch(()=>{ALL=[]});
})();
