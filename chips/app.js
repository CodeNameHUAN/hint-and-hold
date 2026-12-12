(()=>{
"use strict";
/* Hint & Hold · Spielgeld-Version: die App zählt Chips, Blinds und Pot, Schätzungen werden verdeckt eingetippt. */
/* ---------- Texte DE/EN ---------- */
const T={
 en:{intro:"Poker without cards: everyone types a secret guess into the phone, and three hints slowly reveal how good it is. The app counts play chips, blinds and the pot.",
  playersLabel:"Players in seating order (at least 2)",addBot:"Add a bot",lv:["","Rookie","Regular","Pro"],botThinks:n=>`${n} is thinking…`,needHuman:"Add at least one human player",next:"Next question",namePh:"Enter a name",add:"Add",rules:"Rules",
  rulesList:["Everyone starts with the same stack of play chips. They have no real value and can't be bought.","The dealer reads the question aloud. Then the phone goes round: everyone types their guess in secret.","The two players left of the dealer post the small and big blind automatically.","Betting round, then hint 1. Betting round, hint 2. Betting round, hint 3. Final betting round.","On your turn: fold, call (or check) or raise. The app keeps track of who has to act.","Showdown: the closest guess among the players still in wins the pot, ties split it. Out of chips means out of the game.","Bots play along on their own: rookies guess roughly, pros quite accurately, and every bot bluffs now and then.","The game ends when one player has all the chips, no human has chips left, or the questions run out."],
  langLabel:"Language",timerLabel:"Timer per betting round",off:"Off",chipsLabel:(s,b)=>`Starting chips · blinds ${s}/${b}`,
  playMoney:"Play money only. No real money, nothing to buy, nothing to win.",dealer:"Dealer",question:"The question",
  endTitle:"Game over",endText:"Final standings:",skip:"Skip question",menu:"Edit players",
  start:"Start game",resume:"Resume game",newGame:"New game",need2:"Add at least 2 players",qCount:(i,n)=>`Question ${i} of ${n}`,
  passTo:n=>`Pass the phone to ${n}`,youDeal:"You're the dealer: read the question aloud, then pass the phone round for the guesses.",
  havePhone:"I have the phone",hint:"Hint",answer:"Answer",
  guessIntro:"Dealer reads the question aloud",enterGuesses:"Collect secret guesses",
  guessText:"Only you may look now. Type your guess in secret.",iAm:n=>`I'm ${n}`,guessOf:(i,n)=>`Secret guess ${i} of ${n}`,
  yourGuess:"Your guess",guessNote:"Nobody else sees it until the showdown.",submit:"Lock in guess",enterNumber:"Enter a number",
  round:r=>r===4?"Final betting round":`Betting round ${r}`,turn:n=>`${n} to act`,pot:"Pot",
  fold:"Fold",check:"Check",call:n=>`Call ${n}`,allin:"All-in",raise:"Raise",bet:"Bet",raiseTo:n=>`to ${n}`,cancel:"Back",ok:"Confirm",
  peek:"Hold to see my guess",reveal:i=>`Reveal hint ${i}`,revealA:"Reveal answer",sure:"Sure? Tap again to reveal",
  roundDone:r=>r===4?"Betting done · reveal the answer":`Betting round ${r} done`,
  showdown:"Showdown",wins:(n,c)=>`${n} wins ${c}`,split:"Pot split",foldWin:n=>`Everyone else folded · ${n} takes the pot`,
  folded:"folded",broke:n=>`${n} is out of chips`,off2:"off by",exact:"spot on!",
  endGame:"Show results",nextTo:n=>`Next question · pass to ${n}`,timeUp:"Time's up!",remove:n=>`Remove ${n}`,winner:n=>`${n} wins the game!`},
 de:{intro:"Poker ohne Karten: Alle tippen verdeckt eine Schätzung ins Handy, und drei Tipps zeigen nach und nach, wie gut sie ist. Die App zählt Spielchips, Blinds und Pot.",
  playersLabel:"Spieler in Sitzreihenfolge (mindestens 2)",addBot:"Bot hinzufügen",lv:["","Anfänger","Mittel","Profi"],botThinks:n=>`${n} überlegt…`,needHuman:"Mindestens einen Menschen eintragen",next:"Nächste Frage",namePh:"Name eingeben",add:"Hinzufügen",rules:"Regeln",
  rulesList:["Alle starten mit gleich vielen Spielchips. Sie haben keinen echten Wert und können nicht gekauft werden.","Der Dealer liest die Frage vor. Dann geht das Handy reihum: Alle tippen verdeckt ihre Schätzung ein.","Die zwei Spieler links vom Dealer zahlen automatisch Small und Big Blind.","Setzrunde, dann Tipp 1. Setzrunde, Tipp 2. Setzrunde, Tipp 3. Letzte Setzrunde.","Wer dran ist: aussteigen, mitgehen (oder schieben) oder erhöhen. Die App merkt sich, wer noch handeln muss.","Showdown: Wer von den Verbliebenen am nächsten dran ist, gewinnt den Pot, bei Gleichstand wird geteilt. Ohne Chips ist man raus.","Bots spielen selbstständig mit: Anfänger schätzen grob, Profis recht genau, und jeder Bot blufft ab und zu.","Das Spiel endet, wenn einer alle Chips hat, kein Mensch mehr Chips hat oder die Fragen ausgehen."],
  langLabel:"Sprache",timerLabel:"Timer pro Setzrunde",off:"Aus",chipsLabel:(s,b)=>`Startchips · Blinds ${s}/${b}`,
  playMoney:"Nur Spielgeld. Kein echtes Geld, nichts zu kaufen, nichts zu gewinnen.",dealer:"Dealer",question:"Die Frage",
  endTitle:"Spiel vorbei",endText:"Endstand:",skip:"Frage überspringen",menu:"Spieler bearbeiten",
  start:"Spiel starten",resume:"Weiterspielen",newGame:"Neues Spiel",need2:"Mindestens 2 Spieler eintragen",qCount:(i,n)=>`Frage ${i} von ${n}`,
  passTo:n=>`Gib das Handy an ${n}`,youDeal:"Du bist Dealer: Lies die Frage vor, dann geht das Handy reihum für die Schätzungen.",
  havePhone:"Ich habe das Handy",hint:"Tipp",answer:"Antwort",
  guessIntro:"Dealer liest die Frage vor",enterGuesses:"Verdeckte Schätzungen sammeln",
  guessText:"Jetzt darf nur du schauen. Tippe deine Schätzung verdeckt ein.",iAm:n=>`Ich bin ${n}`,guessOf:(i,n)=>`Verdeckte Schätzung ${i} von ${n}`,
  yourGuess:"Deine Schätzung",guessNote:"Niemand sonst sieht sie bis zum Showdown.",submit:"Schätzung abgeben",enterNumber:"Zahl eingeben",
  round:r=>r===4?"Letzte Setzrunde":`Setzrunde ${r}`,turn:n=>`${n} ist dran`,pot:"Pot",
  fold:"Aussteigen",check:"Schieben",call:n=>`Mitgehen ${n}`,allin:"All-in",raise:"Erhöhen",bet:"Setzen",raiseTo:n=>`auf ${n}`,cancel:"Zurück",ok:"Bestätigen",
  peek:"Gedrückt halten: meine Schätzung",reveal:i=>`Tipp ${i} aufdecken`,revealA:"Antwort aufdecken",sure:"Sicher? Nochmal tippen",
  roundDone:r=>r===4?"Setzen beendet · Antwort aufdecken":`Setzrunde ${r} beendet`,
  showdown:"Showdown",wins:(n,c)=>`${n} gewinnt ${c}`,split:"Pot wird geteilt",foldWin:n=>`Alle anderen sind ausgestiegen · ${n} gewinnt den Pot`,
  folded:"ausgestiegen",broke:n=>`${n} hat keine Chips mehr`,off2:"daneben um",exact:"genau richtig!",
  endGame:"Ergebnis zeigen",nextTo:n=>`Nächste Frage · weiter an ${n}`,timeUp:"Zeit ist um!",remove:n=>`${n} entfernen`,winner:n=>`${n} gewinnt das Spiel!`}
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
let players=load("hhc-players",load("tp-players",[]));if(!Array.isArray(players))players=[];
players=players.map(p=>typeof p==="string"?{n:p,b:0}:p).filter(p=>p&&p.n); /* b: 0 = Mensch, 1-3 = Bot-Stufe */
let lang=load("tp-lang",(navigator.language||"en").toLowerCase().startsWith("de")?"de":"en");
let timerSec=load("hhc-timer",0),startChips=load("hhc-chips",1000);
let ALL=[],Q=[],order=[],qi=0,dealer=0,phase=0,confirm=false,screen="setup",started=false;
let G=null,H=null,handFor="deal",raiseTo=0,raising=false,peeking=false;
let tmLeft=0,tmId=null;
const t=k=>T[lang][k];
const SB=()=>Math.max(1,Math.round(startChips/100)),BB=()=>SB()*2;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pName=i=>players[i]?players[i].n:"";
const isBot=i=>!!(players[i]&&players[i].b);
const pColor=i=>COLORS[i%COLORS.length];
function pool(){const p=ALL.filter(x=>x.lang===lang);return p.length?p:ALL}
const fmt=n=>n.toLocaleString(lang==="de"?"de-DE":"en-US",{maximumFractionDigits:3,useGrouping:Math.abs(n)>=10000});
const chips=n=>n.toLocaleString(lang==="de"?"de-DE":"en-US");

/* ---------- Antwort als Zahl lesen ---------- */
function numIn(s,l){ /* Zahl aus dem Antworttext, in der Schreibweise der Sprache */
 s=s.replace(/[.,]$/,"");
 return parseFloat(l==="de"?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,""));
}
function parseAnswer(q){
 const a=q.a;
 const hm=a.match(/(\d+)\s*(?:Std\.|hrs?)\s*(\d+)\s*(Min\.|mins?)/);
 if(hm){const v=+hm[1]*60+ +hm[2];return{lo:v,hi:v,unit:hm[3],neg:false}}
 const r=a.match(/(\d[\d.,]*)\s*[–-]\s*(\d[\d.,]*)(.*)$/);
 let lo,hi,rest;
 if(r){lo=numIn(r[1],q.lang);hi=numIn(r[2],q.lang);rest=r[3]}
 else{const m=a.match(/(\d[\d.,]*)(.*)$/);if(!m)return null;lo=hi=numIn(m[1],q.lang);rest=m[2]}
 const neg=/(^|\s)[−-]\s*\d/.test(a); /* negative Antworten: Eingabe als Betrag, Minus steht davor */
 let unit=rest.trim().replace(/^-/,"");
 if(/^(th|st|nd|rd|\.)$/.test(unit))unit="";
 return isFinite(lo)?{lo,hi,unit,neg}:null;
}
function parseGuess(s){ /* akzeptiert 1.665 / 1,665 / 4,5 / 4.5 */
 s=String(s).replace(/[\s  ']/g,"");
 if(!/^-?\d[\d.,]*$/.test(s))return null;
 const d=s.lastIndexOf("."),c=s.lastIndexOf(",");
 if(d>=0&&c>=0){const dec=Math.max(d,c);s=s.slice(0,dec).replace(/[.,]/g,"")+"."+s.slice(dec+1)}
 else if(d>=0||c>=0){
  const ch=d>=0?".":",",parts=s.split(ch);
  s=(parts.length>2||parts[parts.length-1].length===3)?parts.join(""):parts.join(".");
 }
 const v=parseFloat(s);return isFinite(v)?v:null;
}
const showVal=g=>g==null?"–":(H.ans&&H.ans.neg?"−":"")+fmt(g)+(H.ans&&H.ans.unit?" "+H.ans.unit:"");
const dist=g=>{if(g==null||!H.ans)return Infinity;return g<H.ans.lo?H.ans.lo-g:g>H.ans.hi?g-H.ans.hi:0};

/* ---------- Texte anwenden ---------- */
function applyLang(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t(el.dataset.i18n);if(typeof v==="string")el.textContent=v});
 document.querySelectorAll("[data-i18n-lv]").forEach(el=>el.textContent=t("lv")[+el.dataset.i18nLv]);
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.dataset.i18nPh));
 $("rulesList").innerHTML=t("rulesList").map(r=>`<li>${esc(r)}</li>`).join("");
 $("chipsLabel").textContent=t("chipsLabel")(SB(),BB());
 seg("langSeg",lang);seg("timerSeg",String(timerSec));seg("chipsSeg",String(startChips));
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
 if(!timerSec||screen!=="play"||!H||H.stage!=="bet"||peeking){el.textContent=base;return}
 if(tmLeft<=0){el.classList.add("over");el.textContent=`${t("timeUp")} · ${base}`;return}
 const m=Math.floor(tmLeft/60),s=String(tmLeft%60).padStart(2,"0");
 el.innerHTML=`<span class="tm">${m}:${s}</span> · ${esc(base)}`;
}

/* ---------- Bildschirme ---------- */
function renderPlayers(){
 $("players").innerHTML=players.map((p,i)=>`<div class="pl"><i class="chip" style="--c:${COLORS[i%COLORS.length]}"></i><span>${esc(p.n)}${p.b?` <i class="tag">${esc(t("lv")[p.b])}</i>`:""}</span><button data-i="${i}" aria-label="${esc(t("remove")(p.n))}">×</button></div>`).join("");
}
function show(s){
 screen=s;
 for(const id of ["setup","hand","guess","play","end"])$(id).classList.toggle("hidden",id!==s);
 window.scrollTo(0,0);
}
function bar(phaseText,btnText,warn){
 $("phase").dataset.base=phaseText;$("phase").textContent=phaseText;
 $("mainBtn").textContent=btnText;
 $("mainBtn").classList.toggle("warn",!!warn);
 $("mainBtn").classList.toggle("hidden",!btnText);
 const betting=screen==="play"&&H&&H.stage==="bet";
 $("acts").classList.toggle("hidden",!betting||raising);
 $("rz").classList.toggle("hidden",!betting||!raising);
 $("skipBtn").classList.toggle("hidden",!(screen==="play"&&H&&H.stage==="intro"));
 $("menuBtn").classList.toggle("hidden",!((screen==="hand"&&handFor==="deal")||(screen==="play"&&H&&H.stage==="intro")));
 $("peekBtn").classList.toggle("hidden",!betting);
 renderTimer();
}
function toSetup(){stopTimer();if(H&&H.stage!=="done"&&G){H.inHand.forEach(i=>G.stack[i]+=H.total[i]||0);H=null} /* abgebrochene Runde: Einsätze zurück */
 awake.off();show("setup");applyLang();renderPlayers();bar("",started?t("resume"):t("start"))}
function handScreen(i,text,btn,phaseText){
 show("hand");
 $("handName").textContent=pName(i);
 $("handChip").style.setProperty("--c",pColor(i));
 $("handTitle").textContent=t("passTo")(pName(i));
 $("handText").textContent=text;
 bar(phaseText,btn);
}
function toHand(){stopTimer();handFor="deal";if(isBot(dealer)){toPlay();return}handScreen(dealer,t("youDeal"),t("havePhone"),t("qCount")(qi+1,Q.length))}

/* ---------- Spielgeld ---------- */
const seats=()=>players.map((_,i)=>i).filter(i=>G.stack[i]>0);
function nextSeat(from,pred){const n=players.length;for(let k=1;k<=n;k++){const i=(from+k)%n;if(pred(i))return i}return -1}
const seatPos=i=>(i-dealer-1+players.length*2)%players.length; /* 0 = links vom Dealer */
const inH=i=>H.inHand.includes(i),live=i=>inH(i)&&!H.folded[i],canAct=i=>live(i)&&!H.allin[i];
const pot=()=>H.inHand.reduce((s,i)=>s+(H.total[i]||0),0);
function newHand(){
 const inHand=seats();
 H={inHand,folded:{},allin:{},bet:{},total:{},guess:{},cur:0,minR:BB(),need:[],turn:-1,stage:"intro",gi:0,won:null,note:"",
  order:[...inHand].sort((a,b)=>seatPos(a)-seatPos(b)).filter(i=>!isBot(i)),ans:parseAnswer(Q[order[qi]]),botP:{}};
 inHand.filter(isBot).forEach(i=>H.guess[i]=botGuess(players[i].b,Q[order[qi]]));
 if(inHand.length===2){H.sb=dealer;H.bb=nextSeat(dealer,inH)}
 else{H.sb=nextSeat(dealer,inH);H.bb=nextSeat(H.sb,inH)}
}
function pay(i,n){n=Math.max(0,Math.min(n,G.stack[i]));G.stack[i]-=n;H.bet[i]=(H.bet[i]||0)+n;H.total[i]=(H.total[i]||0)+n;if(G.stack[i]===0)H.allin[i]=true}
function startRound(r){
 H.inHand.forEach(i=>H.bet[i]=0);H.cur=0;H.minR=BB();raising=false;
 let first;
 if(r===1){pay(H.sb,SB());pay(H.bb,BB());H.cur=Math.max(H.bet[H.sb],H.bet[H.bb]);first=nextSeat(H.bb,canAct)}
 else first=nextSeat(dealer,canAct);
 H.need=H.inHand.filter(canAct);
 if(H.need.length===1&&(H.bet[H.need[0]]||0)>=H.cur)H.need=[];
 if(!H.need.length){roundDone();return}
 H.stage="bet";H.turn=first;startTimer();renderPlay();
}
function act(kind,to){
 const i=H.turn;if(i<0)return;
 if(kind==="fold")H.folded[i]=true;
 else if(kind==="call")pay(i,H.cur-H.bet[i]);
 else{pay(i,to-H.bet[i]);const nb=H.bet[i];
  if(nb>H.cur){if(nb-H.cur>=H.minR)H.minR=nb-H.cur;H.cur=nb;H.need=H.inHand.filter(canAct)}}
 H.need=H.need.filter(x=>x!==i&&canAct(x));
 raising=false;haptic.tap();
 if(H.inHand.filter(live).length===1){foldWin();return}
 if(!H.need.length){roundDone();return}
 H.turn=nextSeat(i,x=>H.need.includes(x));startTimer();renderPlay();
}
function roundDone(){stopTimer();H.turn=-1;H.stage="reveal";confirm=false;renderPlay()}
function settle(){ /* Pot und Nebenpots verteilen */
 const c={},won={};let lastW=null;H.inHand.forEach(i=>c[i]=H.total[i]||0);
 for(;;){
  const rest=H.inHand.reduce((s,i)=>s+c[i],0);if(!rest)break;
  const elig=H.inHand.filter(i=>live(i)&&c[i]>0);let piece=0,w;
  if(!elig.length){piece=rest;H.inHand.forEach(i=>c[i]=0);w=lastW}
  else{const lvl=Math.min(...elig.map(i=>c[i]));H.inHand.forEach(i=>{const x=Math.min(c[i],lvl);piece+=x;c[i]-=x});
   const best=Math.min(...elig.map(i=>dist(H.guess[i])));w=elig.filter(i=>dist(H.guess[i])-best<1e-9)}
  lastW=w;w=[...w].sort((a,b)=>seatPos(a)-seatPos(b));
  const share=Math.floor(piece/w.length);let rem=piece-share*w.length;
  w.forEach(i=>{const g=share+(rem>0?1:0);if(rem>0)rem--;won[i]=(won[i]||0)+g;G.stack[i]+=g});
 }
 return won;
}
function finishHand(){
 H.won=settle();H.stage="done";phase=4;stopTimer();
 const ids=Object.keys(H.won).map(Number);
 if(!H.note)H.note=ids.map(i=>t("wins")(pName(i),chips(H.won[i]))).join(" · ");
 const broke=H.inHand.filter(i=>G.stack[i]===0).map(i=>t("broke")(pName(i)));
 if(broke.length)H.note+=" · "+broke.join(" · ");
 renderPlay();renderResult();
}
function foldWin(){
 const w=H.inHand.find(live);H.note=t("foldWin")(pName(w));
 for(let i=0;i<4;i++)$("s"+i).classList.add("open");haptic.answer();finishHand();
}
function showdown(){open(3);haptic.answer();finishHand()}

/* ---------- Bots ---------- */
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const SIG=[0,.55,.3,.13]; /* Streuung der Schätzung je Stufe (log-normal) */
function botGuess(lv,q){
 const a=parseAnswer(q);if(!a)return null;
 const truth=a.lo===a.hi?a.lo:(a.lo+a.hi)/2;
 let g=truth*Math.exp(gauss()*SIG[lv]*(1+.3*((q.difficulty||2)-1)));
 if(Number.isInteger(truth)&&Math.abs(truth)>=1)g=Math.round(g);
 else{const d=Math.max(0,2-Math.floor(Math.log10(Math.abs(g)||1)));g=Math.round(g*10**d)/10**d}
 return Math.max(0,g);
}
function botStrength(i){ /* Wie gut fühlt sich der Bot? Je mehr Tipps offen, desto genauer weiß er es */
 const k=i+"-"+phase;if(H.botP[k]!=null)return H.botP[k];
 const lv=players[i].b,a=H.ans,truth=Math.max(Math.abs((a.lo+a.hi)/2),1e-9);
 const e=dist(H.guess[i])/truth;
 const felt=e*Math.exp(gauss()*[.9,.6,.35,.15][phase]*(lv===1?1.4:1));
 let s=1/(1+Math.pow(felt/.12,1.4));
 if(lv===1)s=Math.min(1,Math.max(0,s+(Math.random()-.5)*.4));
 const opp=H.inHand.filter(x=>live(x)&&x!==i).length;
 return H.botP[k]=Math.pow(s,.6*Math.max(1,opp));
}
let botTimer=null;
function botTurn(){
 clearTimeout(botTimer);const me=H.turn;
 botTimer=setTimeout(()=>{if(!H||H.stage!=="bet"||H.turn!==me)return;botAct(me)},700+Math.random()*700);
}
function botAct(i){
 const lv=players[i].b,p=botStrength(i),toCall=H.cur-H.bet[i],st=G.stack[i],pt=pot();
 const odds=toCall>0?toCall/(pt+toCall):0;
 const bluff=Math.random()<[0,.1,.08,.06][lv];
 const{min,max}=raiseBounds();
 const raiseAmt=f=>{const x=H.cur+Math.max(H.minR,Math.round(pt*f/BB())*BB());return Math.max(min,Math.min(max,x))};
 const canRaise=st>toCall;
 if(canRaise&&(p>.72||bluff)&&Math.random()<(lv===3?.8:.65)){act("raise",raiseAmt(p>.9&&Math.random()<.3?1.5:.5+Math.random()*.5));return}
 if(toCall<=0){if(canRaise&&p>.5&&Math.random()<.35){act("raise",raiseAmt(.5));return}act("call");return}
 const margin=[0,-.05,.03,.08][lv];
 if(p>=odds+margin||(lv===1&&Math.random()<.2))act("call");else act("fold");
}

/* ---------- Spieltisch ---------- */
function renderTable(){
 if(!H){$("table").innerHTML="";return}
 const tag=i=>(i===dealer?`<i class="tag">D</i>`:"")+(H.stage!=="intro"&&i===H.sb?`<i class="tag">SB</i>`:"")+(H.stage!=="intro"&&i===H.bb?`<i class="tag">BB</i>`:"")+(H.allin[i]&&G.stack[i]===0&&H.stage!=="done"?`<i class="tag red">All-in</i>`:"");
 $("table").innerHTML=`<div class="potline"><span>${t("pot")}</span> <b>${chips(H.stage==="done"?0:pot())}</b></div><div class="seats">`+
  H.inHand.map(i=>`<div class="seat${i===H.turn?" turn":""}${H.folded[i]?" out":""}"><i class="c" style="--c:${pColor(i)}"></i><span class="nm">${esc(pName(i))}</span>${tag(i)}<b>${chips(G.stack[i])}</b>${H.bet[i]&&H.stage==="bet"?`<small>+${chips(H.bet[i])}</small>`:""}</div>`).join("")+`</div>`;
}
function renderResult(){
 const rows=[...H.inHand].sort((a,b)=>(H.folded[a]-H.folded[b])||(dist(H.guess[a])-dist(H.guess[b])));
 $("result").innerHTML=`<div class="label">${t("showdown")}</div><p class="rnote">${esc(H.note)}</p>`+rows.map(i=>{
  const d=dist(H.guess[i]),g=H.guess[i];
  return `<div class="rrow${H.folded[i]?" out":""}${H.won&&H.won[i]?" win":""}"><i class="c" style="--c:${pColor(i)}"></i><span class="nm">${esc(pName(i))}</span>`+
  `<span class="gv">${esc(showVal(g))}</span><small>${H.folded[i]?t("folded"):d===0?t("exact"):isFinite(d)?esc(t("off2")+" "+fmt(d)):""}</small>`+
  `<b>${H.won&&H.won[i]?"+"+chips(H.won[i]):""}</b></div>`}).join("");
 $("result").classList.remove("hidden");
}
function gameOver(ahead){const s=seats();return qi+(ahead||0)>=Q.length||s.length<2||!s.some(i=>!isBot(i))}
function nextDealer(){return nextSeat(dealer,i=>G.stack[i]>0)}
function renderPlay(){
 renderTable();
 const r=phase+1,last=gameOver(1);
 if(H.stage==="intro")bar(t("guessIntro"),t("enterGuesses"));
 else if(H.stage==="bet"){
  const i=H.turn,toCall=H.cur-H.bet[i],st=G.stack[i];
  if(isBot(i)){bar(t("botThinks")(pName(i)),"");$("acts").classList.add("hidden");$("peekBtn").classList.add("hidden");botTurn();return}
  bar(`${t("turn")(pName(i))} · ${t("round")(r)}`,"");
  $("callBtn").textContent=toCall<=0?t("check"):toCall>=st?`${t("allin")} ${chips(st)}`:t("call")(chips(toCall));
  $("raiseBtn").textContent=H.cur>0?t("raise"):t("bet");
  $("raiseBtn").disabled=st<=toCall;
  renderRaise();
 }
 else if(H.stage==="reveal"){
  if(phase<3)bar(t("roundDone")(r),t("reveal")(phase+1));
  else bar(t("roundDone")(4),confirm?t("sure"):t("revealA"),confirm);
 }
 else{const nd=nextDealer();bar(H.note,last?t("endGame"):isBot(nd)?t("next"):t("nextTo")(pName(nd)))}
}
function raiseBounds(){const i=H.turn,max=H.bet[i]+G.stack[i];return{min:Math.min(H.cur+H.minR,max),max}}
function renderRaise(){
 const{min,max}=raiseBounds();raiseTo=Math.max(min,Math.min(raiseTo,max));
 $("rzVal").textContent=raiseTo>=max?`${t("allin")} ${chips(max)}`:t("raiseTo")(chips(raiseTo));
 $("rzMinus").disabled=raiseTo<=min;$("rzPlus").disabled=raiseTo>=max;
}

/* ---------- Ablauf ---------- */
function toPlay(){
 show("play");phase=0;confirm=false;newHand();
 const q=Q[order[qi]];
 $("qCount").innerHTML=esc(t("qCount")(qi+1,Q.length)).replace(/(\d+)/g,"<b>$1</b>");
 $("dealer").textContent=pName(dealer);
 $("qText").textContent=q.q;
 $("result").classList.add("hidden");
 $("slots").innerHTML=q.h.map((h,i)=>`<div class="slot" id="s${i}"><div class="flip"><div class="face back"><span>${t("hint")} ${i+1}</span></div><div class="face front card"><span class="pip">${["♥","♦","♣"][i]}</span><div class="label">${t("hint")} ${i+1}</div><div class="t">${esc(h)}</div></div></div></div>`).join("")+
  `<div class="slot answer" id="s3"><div class="flip"><div class="face back"><span>${t("answer")}</span></div><div class="face front card"><span class="pip">★</span><div class="label">${t("answer")}</div><div class="big">${esc(q.a)}</div>${q.n?`<div class="note">${esc(q.n)}</div>`:""}</div></div></div>`;
 renderPlay();
}
function guessHand(){const p=H.order[H.gi];handFor="guess";if(H.order.length===1){toGuess();return}handScreen(p,t("guessText"),t("iAm")(pName(p)),t("guessOf")(H.gi+1,H.order.length))}
function toGuess(){
 const p=H.order[H.gi];show("guess");
 $("gWho").textContent=pName(p);$("gWho").style.setProperty("--c",pColor(p));
 $("gQ").textContent=Q[order[qi]].q;
 $("gUnit").textContent=H.ans?H.ans.unit:"";$("gNeg").classList.toggle("hidden",!(H.ans&&H.ans.neg));
 $("gIn").value="";$("gPrev").textContent="";
 bar(t("guessOf")(H.gi+1,H.order.length),t("submit"));
 setTimeout(()=>$("gIn").focus(),50);
}
function submitGuess(){
 const v=parseGuess($("gIn").value);
 if(v==null){$("gPrev").textContent=t("enterNumber");$("gIn").focus();return}
 H.guess[H.order[H.gi]]=v;$("gIn").value="";$("gIn").blur();haptic.tap();H.gi++;
 if(H.gi<H.order.length){guessHand();return}
 show("play");startRound(1);
}
function open(i){const s=$("s"+i);s.classList.add("open");setTimeout(()=>s.scrollIntoView({behavior:"smooth",block:"center"}),120)}
function endGame(){
 stopTimer();awake.off();started=false;show("end");
 const rank=players.map((_,i)=>i).sort((a,b)=>G.stack[b]-G.stack[a]);
 $("winner").textContent=t("winner")(pName(rank[0]));
 $("ranking").innerHTML=rank.map(i=>`<li><i class="c" style="--c:${pColor(i)}"></i><span class="nm">${esc(pName(i))}</span><b>${chips(G.stack[i])}</b></li>`).join("");
 bar("",t("newGame"));
}
function nextQuestion(){
 qi++;
 if(gameOver()){endGame();return}
 dealer=nextDealer();toHand();
}
function newGame(){
 if(players.length<2){bar(t("need2"),t("start"));$("nameIn").focus();return}
 if(!players.some(p=>!p.b)){bar(t("needHuman"),t("start"));$("nameIn").focus();return}
 Q=pool();order=shuffle(Q.map((_,i)=>i));qi=0;dealer=Math.max(0,players.findIndex(p=>!p.b));started=true;
 G={stack:players.map(()=>startChips)};H=null;awake.on();toHand();
}
const invalidate=()=>{started=false;order=[];H=null};

/* ---------- Ereignisse ---------- */
$("mainBtn").addEventListener("click",()=>{
 if(!ALL.length)return;
 if(screen==="setup"){haptic.tap();if(started&&order.length){awake.on();toHand()}else newGame();return}
 if(screen==="hand"){haptic.tap();handFor==="guess"?toGuess():toPlay();return}
 if(screen==="guess"){submitGuess();return}
 if(screen==="end"){toSetup();return}
 if(H.stage==="intro"){haptic.tap();H.gi=0;guessHand();return}
 if(H.stage==="reveal"){
  if(phase<3){open(phase);haptic.reveal();phase++;startRound(phase+1);return}
  if(!confirm){confirm=true;haptic.tap();renderPlay();setTimeout(()=>{if(confirm&&H&&H.stage==="reveal"){confirm=false;renderPlay()}},3500);return}
  confirm=false;showdown();return;
 }
 if(H.stage==="done")nextQuestion();
});
$("guessForm").addEventListener("submit",e=>{e.preventDefault();submitGuess()});
$("gIn").addEventListener("input",()=>{const v=parseGuess($("gIn").value);$("gPrev").textContent=v==null?"":"= "+showVal(v)});
$("foldBtn").addEventListener("click",()=>act("fold"));
$("callBtn").addEventListener("click",()=>act("call"));
$("raiseBtn").addEventListener("click",()=>{raising=true;raiseTo=raiseBounds().min;renderPlay()});
$("rzMinus").addEventListener("click",()=>{raiseTo-=BB();renderRaise()});
$("rzPlus").addEventListener("click",()=>{raiseTo+=BB();renderRaise()});
$("rzAll").addEventListener("click",()=>{raiseTo=raiseBounds().max;renderRaise()});
$("rzCancel").addEventListener("click",()=>{raising=false;renderPlay()});
$("rzOk").addEventListener("click",()=>act("raise",raiseTo));
const peekOn=e=>{if(!H||H.turn<0||isBot(H.turn))return;e.preventDefault();peeking=true;const g=H.guess[H.turn];$("phase").textContent=`${pName(H.turn)}: ${showVal(g)}`};
const peekOff=()=>{if(!peeking)return;peeking=false;renderTimer()};
$("peekBtn").addEventListener("pointerdown",peekOn);
["pointerup","pointerleave","pointercancel"].forEach(ev=>$("peekBtn").addEventListener(ev,peekOff));
$("peekBtn").addEventListener("contextmenu",e=>e.preventDefault());
$("skipBtn").addEventListener("click",()=>{order.push(order.splice(qi,1)[0]);toPlay()});
$("menuBtn").addEventListener("click",toSetup);
$("phase").addEventListener("click",()=>{if(screen==="play"&&H&&H.stage==="bet"&&timerSec)startTimer()});
$("addForm").addEventListener("submit",e=>{
 e.preventDefault();const v=$("nameIn").value.trim();if(!v||players.length>=8)return;
 players.push({n:v,b:0});store("hhc-players",players);$("nameIn").value="";invalidate();renderPlayers();bar("",t("start"));$("nameIn").focus();
});
const BOTNAMES=["Ada","Bruno","Coco","Dax","Edi","Fini","Gus"];
$("botSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||players.length>=8)return;
 const n=BOTNAMES.map(x=>"🤖 "+x).find(x=>!players.some(p=>p.n===x))||"🤖 Bot "+(players.length+1);
 players.push({n,b:+b.dataset.v});store("hhc-players",players);invalidate();renderPlayers();bar("",t("start"));
});
$("players").addEventListener("click",e=>{
 const b=e.target.closest("button[data-i]");if(!b)return;
 players.splice(+b.dataset.i,1);store("hhc-players",players);invalidate();renderPlayers();bar("",t("start"));
});
$("langSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.dataset.v===lang)return;
 lang=b.dataset.v;store("tp-lang",lang);invalidate();toSetup();
});
$("timerSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 timerSec=+b.dataset.v;store("hhc-timer",timerSec);seg("timerSeg",String(timerSec));
});
$("chipsSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||+b.dataset.v===startChips)return;
 startChips=+b.dataset.v;store("hhc-chips",startChips);invalidate();applyLang();bar("",t("start"));
});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&started&&screen!=="setup"&&screen!=="end")awake.on()});
if(native&&P.App)P.App.addListener("backButton",()=>{if(screen==="setup")P.App.exitApp();else toSetup()});

/* ---------- Start ---------- */
toSetup();
fetch("questions/questions.json").then(r=>r.json()).then(d=>{ALL=Array.isArray(d)?d.filter(x=>x&&x.q&&Array.isArray(x.h)&&x.h.length===3&&x.a&&parseAnswer(x)):[]}).catch(()=>{ALL=[]});
})();
