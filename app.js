(()=>{
"use strict";
/* Wirklich neu = noch kein hhc-/tp-Schlüssel im Speicher (muss vor allem anderen geprüft werden, weil die App gleich selbst speichert). Nur dann startet das Tutorial von allein. */
const FRESH=(()=>{try{for(let i=0;i<localStorage.length;i++){if(/^(hhc|tp)-/.test(localStorage.key(i)||""))return false}return true}catch(e){return false}})();
let tutAuto=FRESH;
/* Hint & Hold · Spielgeld-Version: die App zählt Chips, Blinds und Pot, Schätzungen werden verdeckt eingetippt. */
/* ---------- Spielwährung: Name und Zeichen an einer Stelle ---------- */
const CUR={sym:"Ħ",de:"Holds",en:"Holds"};
/* ---------- Texte DE/EN ---------- */
const T={
 en:{intro:"Poker without cards: everyone types a secret guess into the phone, and three hints slowly reveal how good it is. The app counts play chips, blinds and the pot.",
  playersLabel:"Players in seating order (at least 2)",addBot:"Add a bot",lv:["","Rookie","Regular","Pro"],botThinks:n=>`${n} is thinking…`,needHuman:"Add at least one human player",next:"Next question",namePh:"Enter a name",add:"Add",rules:"Rules",
  rulesList:["Everyone starts with the same stack of play chips. They have no real value and can't be bought.","The question is on everyone's screen. Then the phone goes round: everyone types their guess in secret.","Two players post the small and big blind automatically; the seats move on with every question.","Betting round, then hint 1. Betting round, hint 2. Betting round, hint 3. Final betting round. As soon as everyone has acted, the app reveals the next hint by itself.","On your turn: fold, call (or check) or raise. The app keeps track of who has to act.","Showdown: the closest guess among the players still in wins the pot, ties split it. Out of chips means out of the game.","Bots play along on their own: rookies guess roughly, pros quite accurately, and every bot bluffs now and then.","The game ends when one player has all the chips, no human has chips left, the chosen number of rounds is played, or the questions run out. One round is one question.","Several phones: open a room, the others join with the code. Everyone types their guess and bets on their own phone, the host phone does the counting and reveals the hints.","In a room every turn has a time limit (30 s if the timer is off). When it runs out, the app checks for you, or folds if you would have to pay.","Before the game you can pick question categories (default: all). In a room the host chooses and the others see the choice."],
  langLabel:"Language",soundLabel:"Sound",musicLabel:"Jazz music",musicVolLabel:"Music volume",sfxVolLabel:"Sound effects",on:"On",timerLabel:"Timer per turn",off:"Off",chipsLabel:(s,b)=>`Starting chips · blinds ${s}/${b}`,
  playMoney:"Play money only. No real money, nothing to buy, nothing to win.",question:"The question",
  endTitle:"Game over",endText:"Final standings:",rematch:"Rematch",endWait:"Stay in the room – the host can start a rematch.",endPod:"Podium",endPlace:n=>n+(["st","nd","rd"][n-1]||"th"),endPlaceSr:n=>`${n+(["st","nd","rd"][n-1]||"th")} place`,endBank:"Your bank",pct:x=>Math.round(x)+"%",
  stRounds:"rounds won",stPot:"biggest pot",stAcc:"avg. off",stFolds:"folds",stHolds:"won / lost",awTitle:"Awards",awPot:"Biggest pot",awAcc:"Sharpest guesses",awAccV:x=>`avg. ${x} off`,awFold:"Most folds",skip:"Skip question",menu:"Edit players",
  lvBtn:"Leave game",lvTitle:"Leave the game?",lvMid:(x,f,z)=>`You leave this hand. Chips you have already bet stay in the pot. Of your remaining ${x}, 10 % (${f}) is kept as an exit fee and ${z} go back to the bank.`,lvMid0:"You leave this hand. Chips you have already bet stay in the pot. You have nothing left, so there is no fee.",lvFree:x=>`Your ${x} go back to the bank in full.`,lvFree0:"You have nothing left, so there is nothing to pay back and no fee.",lvYes:"Leave game",lvNo:"Keep playing",lvDone:z=>z?`Game left. ${z} back in your bank.`:"Game left.",lvChanged:"The situation changed – please read it again.",lvRoom:"Your seat stays free for 2 minutes: rejoin with the code and new starting chips.",lvHost:"Another phone runs the game from now on. Your seat stays free for 2 minutes: rejoin with the code and new starting chips.",lvHostEnd:"Nobody else is connected, so the room will be closed.",lvWait:"Leaving the game…",lvLeft:"left",lvFail:"Leaving didn't work just now (no answer from the game). You keep playing – please try again in a moment.",
  start:"Start game",resume:"Resume game",newGame:"New game",need2:"Add at least 2 players",qCount:(i,n)=>n?`Round ${i}/${n}`:`Round ${i}`,roundsLabel:"Rounds",roundsShow:n=>n?`Rounds: ${n}`:"Rounds: no limit",catsLabel:"Question categories",catAll:"All",cats:{geography:"Geography",history:"History",science:"Science",nature:"Nature",tech:"Tech",sports:"Sports",culture:"Culture",everyday:"Everyday"},catCount:n=>`${n} questions in this selection`,catFew:n=>`Only ${n} questions in this selection: the game ends after ${n} rounds.`,roomCats:s=>`Categories: ${s}`,tie:n=>`Tie: ${n}`,
  passTo:n=>`Pass the phone to ${n}`,hint:"Hint",answer:"Answer",
  guessIntro:"Read the question, then guess in secret",enterGuesses:"Guess in secret",
  guessText:"Only you may look now. Type your guess in secret.",iAm:n=>`I'm ${n}`,guessOf:(i,n)=>`Secret guess ${i} of ${n}`,
  yourGuess:"Your guess",guessNote:"Nobody else sees it until the showdown.",submit:"Lock in guess",enterNumber:"Enter a number",
  round:r=>r===4?"Final betting round":`Betting round ${r}`,turn:n=>`${n} to act`,pot:"Pot",
  fold:"Fold",check:"Check",call:n=>`Call ${n}`,allin:"All-in",raise:"Raise",bet:"Bet",raiseTo:n=>`to ${n}`,cancel:"Back",ok:"Confirm",
  peek:"Hold to see my guess",
  roundDone:r=>r===4?"Betting done · answer coming up":`Betting round ${r} done · hint ${r} coming up`,
  showdown:"Showdown",wins:(n,c)=>`${n} wins ${c}`,split:"Pot split",foldWin:n=>`Everyone else folded · ${n} takes the pot`,
  folded:"folded",broke:n=>`${n} is out of chips`,off2:"off by",exact:"spot on!",
  endGame:"Show results",lastEnd:"Not enough players left – game over.",mpTitle:"Play on several phones",mpInfo:"Open a room, the others join with the code on their own phone. Bots run on this phone.",mpHost:"Open room",mpCodePh:"Code",mpNamePh:"Your name",mpJoin:"Join",mpHostInfo:"The others open this page on their phone and enter the code under “Join”. Add yourself as a player here too.",mpClose:"Close room",mpRoom:"Room",mpWait:"Waiting for the host to start the game.",mpLeave:"Leave room",mpNoRoom:"No room with this code",mpRunning:"A game is running. You’ll be in once the host goes back to the player list.",mpClosed:"The room was closed.",mpGuessed:"Guess locked in. Waiting for the others…",offline:"offline",mpConn:"Connecting…",waitGuess:n=>`Waiting for guesses: ${n}`,mpNeedName:"Enter your name and the code",phone:"phone",nextTo:n=>`Next question · pass to ${n}`,timeUp:"Time's up!",remove:n=>`Remove ${n}`,winner:n=>`${n} wins the game!`,coinInfo:()=>`Your bank pays the starting chips of the first person in the list, and the final stack goes back in. Free top-up to ${chips(COIN.DAY)} every day, nothing to buy.`,noCoins:()=>`Not enough ${CUR.en} for this starting stack. Your bank fills up again tomorrow!`,coinAd:n=>`Watch a video → +${n} ${CUR.sym}`,adLimit:"No more videos today – back tomorrow",adTitle:"Video placeholder",adText:"A short ad video will play here later. This is only a placeholder: nothing is loaded and nothing is sent.",adLeft:n=>`${n} s to go`,adLive:n=>`Placeholder video, reward in ${n} seconds`,adDone:n=>`Done! +${n} ${CUR.sym} are in your bank.`,adClose:"Close",info:"Did you know?",adOk:"Done",adBusy:"A video is already running in another window. Try again in a moment.",
  fbBtn:"Report question",fbDone:"Reported",fbTitle:"Report this question",fbWhy:"What is wrong with it?",fbR:["Wrong","Outdated","Unclear"],fbTxt:"Your suggestion (optional)",fbSend:"Send",fbCancel:"Cancel",fbThanks:"Thanks, reported!",fbNeed:"Please pick a reason first.",fbInfo:"Please do not write any personal data.",fbCnt:n=>`${n} / 300`,adNote:"Close early and you get nothing.",packs:"Question packs",
  bankRule:()=>`Bank: every day you get ${chips(COIN.DAY)} ${CUR.en} (${CUR.sym}) for free. Your starting chips come out of your bank, your final stack goes back in. ${CUR.en} have no money value and can never be bought.`,
  kickRule:"Cheating? In room mode with at least 3 phones, the phones at the table can vote a player off. It takes at least 2 votes and the majority of the other phones, and that player's chips are gone.",
  lowCoins:n=>`Not enough ${CUR.en} for this starting stack: ${n}`,kickT:"Is someone cheating?",kickInfo:"Vote to remove a player from the table. It takes at least 2 votes and the majority of the other phones.",kickBtn:(n,c,k)=>`Remove ${n} · ${c}/${k}`,kicked:"You were removed from the table.",out:"removed",kickedNote:n=>`${n} was removed from the table`,
  copied:"Copied",hostMe:"The host is gone. Your phone runs the game now.",hostNew:n=>`The host is gone. ${n} runs the game now.`,hostOther:"Another phone ran the game while you were away. You keep playing at your seat.",copyFail:"Couldn't copy",linkCopied:"Link copied",tapCopy:"Tap the code to copy it",share:"Share",shareTitle:"Hint & Hold",shareText:c=>`Come play Hint & Hold with me! Room code: ${c}`,mpBadLink:"This invite link has no valid room code.",mpLinkName:c=>`Room ${c}: enter your name and tap Join.`,
  rxTitle:"Emotes",rxBtn:"Send an emote",rxOnBtn:"Emotes are off. Tap to turn on",rxs:["Laugh","Angry","Cry","Thumbs up","Cheer","Shock"],rxOff:"All emotes off",rxOnT:"Emotes on",rxOffT:"Emotes off",
  rxPmT:"Mute a player",rxPm:n=>`Mute emotes from ${n}`,rxPmOn:n=>`Unmute emotes from ${n}`,rxPmMuted:n=>`Emotes from ${n} muted`,rxPmBack:n=>`Emotes from ${n} back on`,rxPmWin:n=>`Emotes from ${n}`,
  avTitle:"Avatar and colour",avMine:"Your avatar and colour",avBtn:n=>`Change avatar of ${n}`,done:"Done",avs:["Bow tie","Sunglasses","Cowboy","Top hat and monocle","Croupier","Queen","Curls and hoop earring","Bun and pearls","Bob with feather","Beard and tie"],cols:["Red","Blue","Purple","Teal","Pink","Green","Grey","Brown"],
  dlyBtn:"Challenge of the day",dlyDone:"done today",dlyInfo:"Five questions, the same for everyone, from easy to hard. One guess each, no hints – the closer, the more points.",
  dlySend:"Send guess",dlyLoad:"Loading the challenge …",dlyNoFb:"This version of the app is not connected to a server, so there is no challenge of the day here.",
  fbeOff:"No internet connection – please try again in a moment.",fbeDenied:"The server isn’t allowing this right now. That’s not your fault – please try again later.",fbeOther:"That didn’t work. Please try again in a moment.",dlyErr:"That didn’t work. Please try again in a moment.",dlyBad:"Please type a number.",
  dlyYour:"Your guess",dlyNoCmp:"The comparison is not available right now.",
  chStep:(i,n)=>`Question ${i} of ${n}`,chLv:["easy","medium","hard"],chPts:n=>n===1?"+1 point":`+${n} points`,chExact:"Spot on!",chSoFar:n=>`So far: ${n} of 500 points`,
  chNext:"Next question",chSee:"See your result",chTotal:"Your points today",chOf:"of 500",chBetter:p=>`You did better than ${p}% of the others.`,
  chFirst:"You’re the first one here today – check back later.",chStreak:n=>`Streak: ${n} ${n===1?"day":"days"}`,chStreakBonus:n=>`Streak bonus +${chips(n)} ${CUR.sym}`,chUnsent:"Your points haven’t reached the server yet.",chRetry:"Send again",chNotSent:"not sent yet",chNextDay:"A new challenge tomorrow.",chList:"Your five answers",
  tutBtn:"Tutorial",tutNext:"Next",tutDone:"Done",tutExit:"Skip tutorial",tutFinish:"Finish tutorial",tutYou:"Mia",tutNo:(i,n)=>`Tutorial ${i}/${n}`,
  tutQ:{q:"How many bones does an adult human have?",h:["Babies are born with more bones than adults have: many of them fuse later.","Both hands and both feet together already add up to over 100.","It is more than 200, but fewer than 210."],a:"206",n:"Newborns have even more."},
  tut:{q:"Welcome! A practice round without Holds: you are “Mia”. The answer is always a number: you guess it in a moment, in secret. Tap “Guess in secret” below.",
   guess:"Type your guess. Nobody else sees it until the showdown. Then tap “Lock in guess”.",
   bet1:"Now you bet. The blinds are already in the pot (the sum of all stakes). “Call” means you pay the stake and stay in. Give it a try!",
   tips:"Hint 1 is open. The hints narrow down the answer: compare them with your guess. After every hint there is another round of betting.",
   raise:"Feeling sure? “Bet” (later “Raise”) puts more into the pot. Tap Bet.",
   rz:"Use − and + to set the amount, then tap “Confirm”. The bots will call.",
   check:"Nothing to pay? Then “Call” turns into “Check”: you stay in without betting anything.",
   fold:"Last round. Unsure? “Fold” ends your round, and what you paid stays in the pot. Try it, or stay in with “Check”.",
   result:"Showdown: of the players still in, the one closest to the answer wins the pot, no matter how much they bet. That’s it, have fun!"}},
 de:{intro:"Poker ohne Karten: Alle tippen verdeckt eine Schätzung ins Handy, und drei Tipps zeigen nach und nach, wie gut sie ist. Die App zählt Spielchips, Blinds und Pot.",
  playersLabel:"Spieler in Sitzreihenfolge (mindestens 2)",addBot:"Bot hinzufügen",lv:["","Anfänger","Mittel","Profi"],botThinks:n=>`${n} überlegt…`,needHuman:"Mindestens einen Menschen eintragen",next:"Nächste Frage",namePh:"Name eingeben",add:"Hinzufügen",rules:"Regeln",
  rulesList:["Alle starten mit gleich vielen Spielchips. Sie haben keinen echten Wert und können nicht gekauft werden.","Die Frage steht für alle sichtbar auf dem Bildschirm. Dann geht das Handy reihum: Alle tippen verdeckt ihre Schätzung ein.","Zwei Spieler zahlen automatisch Small und Big Blind, die Plätze wandern mit jeder Frage weiter.","Setzrunde, dann Tipp 1. Setzrunde, Tipp 2. Setzrunde, Tipp 3. Letzte Setzrunde. Sobald alle gehandelt haben, deckt die App den nächsten Tipp automatisch auf.","Wer dran ist: aussteigen, mitgehen (oder schieben) oder erhöhen. Die App merkt sich, wer noch handeln muss.","Showdown: Wer von den Verbliebenen am nächsten dran ist, gewinnt den Pot, bei Gleichstand wird geteilt. Ohne Chips ist man raus.","Bots spielen selbstständig mit: Anfänger schätzen grob, Profis recht genau, und jeder Bot blufft ab und zu.","Das Spiel endet, wenn einer alle Chips hat, kein Mensch mehr Chips hat, die gewählte Rundenzahl gespielt ist oder die Fragen ausgehen. Eine Runde ist eine Frage.","Mehrere Handys: Raum eröffnen, die anderen treten mit dem Code bei. Jeder tippt Schätzung und Einsätze auf dem eigenen Handy, das Gastgeber-Handy rechnet und deckt die Tipps auf.","Im Raum hat jeder Zug ein Zeitlimit (30 s, wenn der Timer aus ist). Läuft es ab, schiebt die App für dich, oder steigt aus, wenn du zahlen müsstest.","Vor dem Spiel kannst du Fragenkategorien wählen (Standard: alle). Im Raum wählt der Gastgeber, die anderen sehen die Auswahl."],
  langLabel:"Sprache",soundLabel:"Ton",musicLabel:"Jazz-Musik",musicVolLabel:"Musik-Lautstärke",sfxVolLabel:"Effekte",on:"An",timerLabel:"Timer pro Zug",off:"Aus",chipsLabel:(s,b)=>`Startchips · Blinds ${s}/${b}`,
  playMoney:"Nur Spielgeld. Kein echtes Geld, nichts zu kaufen, nichts zu gewinnen.",question:"Die Frage",
  endTitle:"Spiel vorbei",endText:"Endstand:",rematch:"Revanche",endWait:"Bleib im Raum – der Gastgeber kann eine Revanche starten.",endPod:"Siegerpodest",endPlace:n=>n+".",endPlaceSr:n=>n+". Platz",endBank:"Deine Bank",pct:x=>Math.round(x)+" %",
  stRounds:"Runden gewonnen",stPot:"größter Pot",stAcc:"Ø daneben",stFolds:"Folds",stHolds:"gewonnen / verloren",awTitle:"Auszeichnungen",awPot:"Größter Pot",awAcc:"Treffsicherste Schätzungen",awAccV:x=>`Ø ${x} daneben`,awFold:"Meiste Folds",skip:"Frage überspringen",menu:"Spieler bearbeiten",
  lvBtn:"Spiel verlassen",lvTitle:"Spiel verlassen?",lvMid:(x,f,z)=>`Du steigst aus dieser Hand aus. Gesetzte Chips bleiben im Pot. Von deinen übrigen ${x} gehen 10 % (${f}) als Abbruchgebühr ab, ${z} kommen zurück in die Bank.`,lvMid0:"Du steigst aus dieser Hand aus. Gesetzte Chips bleiben im Pot. Du hast nichts mehr übrig, deshalb fällt keine Gebühr an.",lvFree:x=>`Deine ${x} kommen vollständig zurück in die Bank.`,lvFree0:"Du hast nichts mehr übrig, deshalb gibt es nichts zurückzubuchen und keine Gebühr.",lvYes:"Spiel verlassen",lvNo:"Weiterspielen",lvDone:z=>z?`Spiel verlassen. ${z} zurück in der Bank.`:"Spiel verlassen.",lvChanged:"Der Stand hat sich geändert – bitte noch einmal lesen.",lvRoom:"Dein Platz bleibt 2 Minuten frei: Mit dem Code steigst du mit neuen Startchips wieder ein.",lvHost:"Ein anderes Handy rechnet ab jetzt das Spiel. Dein Platz bleibt 2 Minuten frei: Mit dem Code steigst du mit neuen Startchips wieder ein.",lvHostEnd:"Sonst ist niemand verbunden, deshalb wird der Raum geschlossen.",lvWait:"Spiel wird verlassen…",lvLeft:"hat verlassen",lvFail:"Verlassen hat gerade nicht geklappt (keine Antwort vom Spiel). Du spielst weiter – versuch es gleich noch einmal.",
  start:"Spiel starten",resume:"Weiterspielen",newGame:"Neues Spiel",need2:"Mindestens 2 Spieler eintragen",qCount:(i,n)=>n?`Runde ${i}/${n}`:`Runde ${i}`,roundsLabel:"Runden",roundsShow:n=>n?`Runden: ${n}`:"Runden: unbegrenzt",catsLabel:"Fragenkategorien",catAll:"Alle",cats:{geography:"Geografie",history:"Geschichte",science:"Wissenschaft",nature:"Natur",tech:"Technik",sports:"Sport",culture:"Kultur",everyday:"Alltag"},catCount:n=>`${n} Fragen in dieser Auswahl`,catFew:n=>`Nur ${n} Fragen in dieser Auswahl: Das Spiel endet nach ${n} Runden.`,roomCats:s=>`Kategorien: ${s}`,tie:n=>`Gleichstand: ${n}`,
  passTo:n=>`Gib das Handy an ${n}`,hint:"Tipp",answer:"Antwort",
  guessIntro:"Frage lesen, dann verdeckt schätzen",enterGuesses:"Verdeckt schätzen",
  guessText:"Jetzt darf nur du schauen. Tippe deine Schätzung verdeckt ein.",iAm:n=>`Ich bin ${n}`,guessOf:(i,n)=>`Verdeckte Schätzung ${i} von ${n}`,
  yourGuess:"Deine Schätzung",guessNote:"Niemand sonst sieht sie bis zum Showdown.",submit:"Schätzung abgeben",enterNumber:"Zahl eingeben",
  round:r=>r===4?"Letzte Setzrunde":`Setzrunde ${r}`,turn:n=>`${n} ist dran`,pot:"Pot",
  fold:"Aussteigen",check:"Schieben",call:n=>`Mitgehen ${n}`,allin:"All-in",raise:"Erhöhen",bet:"Setzen",raiseTo:n=>`auf ${n}`,cancel:"Zurück",ok:"Bestätigen",
  peek:"Gedrückt halten: meine Schätzung",
  roundDone:r=>r===4?"Setzen beendet · Antwort kommt":`Setzrunde ${r} beendet · Tipp ${r} kommt`,
  showdown:"Showdown",wins:(n,c)=>`${n} gewinnt ${c}`,split:"Pot wird geteilt",foldWin:n=>`Alle anderen sind ausgestiegen · ${n} gewinnt den Pot`,
  folded:"ausgestiegen",broke:n=>`${n} hat keine Chips mehr`,off2:"daneben um",exact:"genau richtig!",
  endGame:"Ergebnis zeigen",lastEnd:"Zu wenige Spieler übrig – das Spiel ist zu Ende.",mpTitle:"Mit mehreren Handys spielen",mpInfo:"Eröffne einen Raum, die anderen treten mit dem Code auf ihrem eigenen Handy bei. Bots laufen auf diesem Handy mit.",mpHost:"Raum eröffnen",mpCodePh:"Code",mpNamePh:"Dein Name",mpJoin:"Beitreten",mpHostInfo:"Die anderen öffnen diese Seite auf ihrem Handy und geben den Code unter „Beitreten“ ein. Trag dich selbst hier auch als Spieler ein.",mpClose:"Raum schließen",mpRoom:"Raum",mpWait:"Warte, bis der Gastgeber das Spiel startet.",mpLeave:"Raum verlassen",mpNoRoom:"Kein Raum mit diesem Code",mpRunning:"Gerade läuft ein Spiel. Du bist dabei, sobald der Gastgeber zur Spielerliste zurückgeht.",mpClosed:"Der Raum wurde geschlossen.",mpGuessed:"Schätzung abgegeben. Warte auf die anderen…",offline:"offline",mpConn:"Verbinde…",waitGuess:n=>`Warte auf Schätzungen: ${n}`,mpNeedName:"Name und Code eingeben",phone:"Handy",nextTo:n=>`Nächste Frage · weiter an ${n}`,timeUp:"Zeit ist um!",remove:n=>`${n} entfernen`,winner:n=>`${n} gewinnt das Spiel!`,coinInfo:()=>`Deine Bank zahlt die Startchips für den ersten Menschen in der Liste, der Endstand geht zurück. Jeden Tag gratis aufgefüllt auf ${chips(COIN.DAY)}, kaufen kann man nichts.`,noCoins:()=>`Nicht genug ${CUR.de} für diese Startchips. Morgen füllt sich deine Bank wieder auf!`,coinAd:n=>`Video ansehen → +${n} ${CUR.sym}`,adLimit:"Heute keine Videos mehr – morgen wieder",adTitle:"Video-Platzhalter",adText:"Hier läuft später ein kurzes Werbevideo. Das hier ist nur ein Platzhalter: Es wird nichts geladen und nichts gesendet.",adLeft:n=>`Noch ${n} s`,adLive:n=>`Platzhalter-Video, Belohnung in ${n} Sekunden`,adDone:n=>`Fertig! +${n} ${CUR.sym} sind in deiner Bank.`,adClose:"Schließen",info:"Wusstest du?",adOk:"Fertig",adBusy:"In einem anderen Fenster läuft schon ein Video. Gleich nochmal versuchen.",
  fbBtn:"Frage melden",fbDone:"Gemeldet",fbTitle:"Diese Frage melden",fbWhy:"Was stimmt nicht?",fbR:["Falsch","Veraltet","Unklar"],fbTxt:"Dein Vorschlag (optional)",fbSend:"Senden",fbCancel:"Abbrechen",fbThanks:"Danke, ist gemeldet!",fbNeed:"Bitte erst einen Grund wählen.",fbInfo:"Bitte keine persönlichen Daten eintragen.",fbCnt:n=>`${n} / 300`,adNote:"Wer vorher schließt, bekommt nichts.",packs:"Fragenpakete",
  bankRule:()=>`Bank: Jeden Tag gibt es ${chips(COIN.DAY)} ${CUR.de} (${CUR.sym}) geschenkt. Die Startchips kommen aus deiner Bank, dein Endstand geht wieder hinein. ${CUR.de} haben keinen Geldwert und können nie gekauft werden.`,
  kickRule:"Schummelt jemand? Im Raum-Modus können die Handys am Tisch einen Spieler rauswerfen, sobald mindestens 3 Handys im Spiel sind. Es braucht mindestens 2 Stimmen und die Mehrheit der anderen Handys, seine Chips sind dann weg.",
  lowCoins:n=>`Nicht genug ${CUR.de} für diese Startchips: ${n}`,kickT:"Schummelt jemand?",kickInfo:"Stimmt ab, um einen Spieler vom Tisch zu werfen. Nötig sind mindestens 2 Stimmen und die Mehrheit der anderen Handys.",kickBtn:(n,c,k)=>`${n} rauswerfen · ${c}/${k}`,kicked:"Du wurdest vom Tisch entfernt.",out:"raus",kickedNote:n=>`${n} wurde vom Tisch entfernt`,
  copied:"Kopiert",hostMe:"Der Gastgeber ist weg. Dein Handy rechnet jetzt das Spiel.",hostNew:n=>`Der Gastgeber ist weg. ${n} rechnet jetzt das Spiel.`,hostOther:"Ein anderes Handy hat übernommen, während du weg warst. Du spielst auf deinem Platz weiter.",copyFail:"Kopieren nicht möglich",linkCopied:"Link kopiert",tapCopy:"Zum Kopieren auf den Code tippen",share:"Teilen",shareTitle:"Hint & Hold",shareText:c=>`Komm mit in meinen Hint-&-Hold-Raum! Code: ${c}`,mpBadLink:"Dieser Einladungslink enthält keinen gültigen Raum-Code.",mpLinkName:c=>`Raum ${c}: Name eingeben und auf „Beitreten“ tippen.`,
  rxTitle:"Emotes",rxBtn:"Emote senden",rxOnBtn:"Emotes sind aus. Zum Einschalten tippen",rxs:["Lachen","Wut","Weinen","Daumen hoch","Jubel","Schock"],rxOff:"Alle Emotes aus",rxOnT:"Emotes an",rxOffT:"Emotes aus",
  rxPmT:"Mitspieler stummschalten",rxPm:n=>`Emotes von ${n} stummschalten`,rxPmOn:n=>`Emotes von ${n} wieder an`,rxPmMuted:n=>`Emotes von ${n} stumm`,rxPmBack:n=>`Emotes von ${n} wieder an`,rxPmWin:n=>`Emotes von ${n}`,
  avTitle:"Avatar und Farbe",avMine:"Dein Avatar und deine Farbe",avBtn:n=>`Avatar von ${n} ändern`,done:"Fertig",avs:["Fliege","Sonnenbrille","Cowboy","Zylinder und Monokel","Croupier","Königin","Locken und Creole","Dutt und Perlen","Bob mit Feder","Bart und Krawatte"],cols:["Rot","Blau","Lila","Türkis","Pink","Grün","Grau","Braun"],
  dlyBtn:"Challenge des Tages",dlyDone:"heute erledigt",dlyInfo:"Fünf Fragen, für alle gleich, von leicht bis schwer. Je eine Schätzung ohne Tipps – je näher, desto mehr Punkte.",
  dlySend:"Schätzung abschicken",dlyLoad:"Challenge wird geladen …",dlyNoFb:"Diese Fassung der App ist mit keinem Server verbunden, deshalb gibt es hier keine Challenge des Tages.",
  fbeOff:"Keine Internetverbindung – versuch es gleich nochmal.",fbeDenied:"Der Server lässt das gerade nicht zu. Das liegt nicht an dir – bitte später nochmal.",fbeOther:"Das hat nicht geklappt. Versuch es gleich noch einmal.",dlyErr:"Das hat nicht geklappt. Versuch es gleich noch einmal.",dlyBad:"Bitte eine Zahl eingeben.",
  dlyYour:"Deine Schätzung",dlyNoCmp:"Der Vergleich klappt gerade nicht.",
  chStep:(i,n)=>`Frage ${i} von ${n}`,chLv:["leicht","mittel","schwer"],chPts:n=>n===1?"+1 Punkt":`+${n} Punkte`,chExact:"Genau richtig!",chSoFar:n=>`Bisher: ${n} von 500 Punkten`,
  chNext:"Nächste Frage",chSee:"Zum Ergebnis",chTotal:"Deine Punkte heute",chOf:"von 500",chBetter:p=>`Du warst besser als ${p} % der anderen.`,
  chFirst:"Du bist heute als Erstes dabei – schau später nochmal rein.",chStreak:n=>`Serie: ${n} ${n===1?"Tag":"Tage"}`,chStreakBonus:n=>`Serien-Bonus +${chips(n)} ${CUR.sym}`,chUnsent:"Deine Punkte sind noch nicht beim Server angekommen.",chRetry:"Nochmal senden",chNotSent:"noch nicht gesendet",chNextDay:"Morgen gibt es eine neue Challenge.",chList:"Deine fünf Antworten",
  tutBtn:"Tutorial",tutNext:"Weiter",tutDone:"Fertig",tutExit:"Tutorial überspringen",tutFinish:"Tutorial beenden",tutYou:"Mia",tutNo:(i,n)=>`Tutorial ${i}/${n}`,
  tutQ:{q:"Wie viele Knochen hat ein erwachsener Mensch?",h:["Babys werden mit mehr Knochen geboren als Erwachsene haben: Viele wachsen später zusammen.","Beide Hände und beide Füße zusammen bringen es schon auf über 100.","Es sind mehr als 200, aber weniger als 210."],a:"206",n:"Neugeborene haben sogar noch mehr."},
  tut:{q:"Willkommen! Eine Übungsrunde ohne Holds, du bist „Mia“. Die Antwort ist immer eine Zahl: Gleich schätzt du sie, ganz im Geheimen. Tippe unten auf „Verdeckt schätzen“.",
   guess:"Tippe deine Schätzung ein. Niemand sonst sieht sie bis zum Showdown. Dann „Schätzung abgeben“.",
   bet1:"Jetzt wird gesetzt. Die Blinds liegen schon im Pot (Summe aller Einsätze). „Mitgehen“ heißt: Einsatz zahlen und dabeibleiben. Probier es aus!",
   tips:"Tipp 1 ist offen. Die Tipps grenzen die Antwort ein: Vergleiche sie mit deiner Schätzung. Nach jedem Tipp wird noch einmal gesetzt.",
   raise:"Fühlst du dich sicher? Mit „Setzen“ (später „Erhöhen“) legst du mehr in den Pot. Tippe auf Setzen.",
   rz:"Mit − und + stellst du den Betrag ein, dann „Bestätigen“. Die Bots gehen mit.",
   check:"Nichts zu zahlen? Dann wird aus „Mitgehen“ ein „Schieben“: Du bleibst dabei, ohne etwas zu setzen.",
   fold:"Letzte Runde. Unsicher? „Aussteigen“ beendet deine Runde, was du gezahlt hast, bleibt im Pot. Probier es aus oder bleib mit „Schieben“ dabei.",
   result:"Auflösung: Wer von den Verbliebenen am nächsten an der Antwort liegt, gewinnt den Pot, egal wie viel er gesetzt hat. Das war’s, viel Spaß!"}}
};

/* ---------- Native Funktionen (Capacitor), mit Web-Fallback ---------- */
const P=(window.Capacitor&&window.Capacitor.Plugins)||{};
const native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const haptic={
 tap(){native&&P.Haptics?P.Haptics.impact({style:"LIGHT"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate(15)},
 reveal(){sfx.flip();native&&P.Haptics?P.Haptics.impact({style:"MEDIUM"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate(30)},
 answer(){sfx.answer();native&&P.Haptics?P.Haptics.notification({type:"SUCCESS"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate([40,60,80])},
 alarm(){native&&P.Haptics?P.Haptics.notification({type:"WARNING"}).catch(()=>{}):navigator.vibrate&&navigator.vibrate([200,100,200])}
};
/* ---------- Sounds und Musik (Web Audio, alles im Gerät erzeugt, keine Dateien, keine Lizenzen) ---------- */
const flag=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:!!v}catch(e){return d}};
const vol01=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return typeof v==="number"&&v>=0&&v<=1?v:d}catch(e){return d}}; /* Zahl 0–1 aus dem Speicher, sonst Standard */
let soundOn=flag("hhc-sound",true),musicOn=flag("hhc-music",true),musicVol=vol01("hhc-musicvol",1),sfxVol=vol01("hhc-sfxvol",1); /* musicVol: nur die Musik-Lautstärke, sfxVol: nur die Effekte (Chips, Karten, Klicks …); 1 = wie bisher */
const sfx=(()=>{
 let ctx=null,noise=null,out=null,mus=null,musV=null,lastClick=-1;
 const AC=window.AudioContext||window.webkitAudioContext;
 function init(){
  if(!AC)return false;
  try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){} /* iPhone: auch bei Lautlos-Schalter hörbar, die Schalter in der App entscheiden */
  if(!ctx){try{ctx=new AC()}catch(e){return false} /* kein Audio möglich: stumm weiterspielen */
   const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=5000;lp.connect(ctx.destination); /* nimmt allen Tönen die Schärfe */
   out=ctx.createGain();out.gain.value=.3*sfxVol*sfxVol;out.connect(lp); /* fester Grundpegel .3, dazu der Effekte-Regler (quadratisch wie bei der Musik) */
   musV=ctx.createGain();musV.gain.value=musicVol*musicVol;musV.connect(lp); /* eigener Regler nur für die Musik; quadratisch klingt gleichmäßiger */
   mus=ctx.createGain();mus.gain.value=0;mus.connect(musV);
   noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ctx.state!=="running")ctx.resume().catch(()=>{});
  return true;
 }
 /* iPhone/Safari: nur touchend/click/keydown zählen als Freigabe, dazu einmal einen stillen Ton abspielen */
 let unlocked=false;
 function unlock(){
  if(!(soundOn||musicOn)||!init())return;
  if(!unlocked){try{const b=ctx.createBuffer(1,1,22050),src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.start(0);unlocked=true}catch(e){}}
  music.sync();
 }
 ["touchend","click","keydown","pointerup"].forEach(ev=>addEventListener(ev,unlock,{capture:true,passive:true}));
 document.addEventListener("visibilitychange",()=>{if(!ctx)return;if(document.hidden){music.stop()}else{if(ctx.state!=="running")unlocked=false;music.sync()}});
 const ok=()=>soundOn&&init();
 function tone(f,t0,dur,type,vol,f2,dest){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t0);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(dest||out);o.start(t0);o.stop(t0+dur+.05);
 }
 function hiss(t0,dur,type,f,vol,f2,q,dest){
  const n=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noise;
  b.type=type;b.frequency.setValueAtTime(f,t0);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t0+dur);b.Q.value=q||1;
  g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  n.connect(b);b.connect(g);g.connect(dest||out);n.start(t0,Math.random()*.3);n.stop(t0+dur+.05);
 }
 /* weiches Chip-Klicken: tiefer, gedämpft, ohne hohes Pingen */
 const clack=(t0,v)=>{hiss(t0,.025,"bandpass",1500+Math.random()*500,.45*v,0,3);tone(900+Math.random()*200,t0,.04,"sine",.05*v)};
 const now=()=>ctx.currentTime+.01;
 const s={
  chips(n,v){if(!ok())return;v=v||1;const t0=now();n=Math.max(2,Math.min(n||2,4));for(let i=0;i<n;i++)clack(t0+i*(.06+Math.random()*.02),(1-i*.15)*v)}, /* v: Lautstärke-Faktor (Bot-Züge leiser) */
  raise(v){if(!ok())return;v=v||1;const t0=now();for(let i=0;i<4;i++)clack(t0+i*.05,(1-i*.1)*v);tone(520,t0,.16,"sine",.07*v,780)}, /* Erhöhen: vier Klacker und ein kleiner Aufstieg */
  knock(v){if(!ok())return;v=v||1;const t0=now();[0,.09].forEach(d=>tone(170,t0+d,.07,"sine",.13*v,120))}, /* Schieben: zweimal Klopfen */
  allin(v){if(!ok())return;v=v||1;const t0=now();for(let i=0;i<6;i++)clack(t0+i*.055+Math.random()*.015,(.9-i*.1)*v);tone(110,t0,.4,"sine",.18*v,80)},
  fold(v){if(!ok())return;hiss(now(),.25,"lowpass",1400,.18*(v||1),400,.7)},
  flip(){if(!ok())return;const t0=now();hiss(t0,.14,"bandpass",1200,.2,2400,.8);tone(1040,t0+.06,.2,"sine",.04,1560)}, /* Aufdecken: Kartenwisch plus kleines Glöckchen */
  click(){if(!ok())return;const T=ctx.currentTime;if(T-lastClick<.09)return;lastClick=T; /* bei sehr schnellen Klicks nicht stapeln */
   const j=1+(Math.random()-.5)*.2,v=.75+Math.random()*.25,t0=now(); /* kleine Zufallsschwankung in Tonhöhe und Lautstärke */
   tone(230*j,t0,.06,"sine",.019*v,150*j);hiss(t0,.03,"lowpass",800*j,.016*v,0,.7)}, /* normaler Knopf: dumpfes Tippen auf Filz, tief, leise, unter 80 ms */
  answer(){if(!ok())return;const t0=now();tone(523,t0,.7,"sine",.12);tone(784,t0+.1,.8,"sine",.09)},
  win(){if(!ok())return;const t0=now()+.12;[392,494,587,784].forEach((f,i)=>tone(f,t0+i*.13,1-i*.1,"sine",.11));tone(1568,t0+.52,.35,"sine",.04)}, /* Gewinn-Jingle, knapp 1,2 s */
  turn(){if(!ok())return;const t0=now();tone(660,t0,.6,"sine",.12);tone(990,t0+.18,.8,"sine",.08)},
  tick(){if(!ok())return;tone(700,now(),.05,"sine",.05)},
  alarm(){if(!ok())return;const t0=now();[0,.35].forEach(d=>tone(523,t0+d,.4,"sine",.13))},
  lock(){if(!ok())return;tone(220,now(),.18,"sine",.15,160)},
  emote(k){if(!ok())return;const t0=now(); /* Emotes: je einer eigener kurzer Klang, alle unter 0,8 s, über den Effekte-Ausgang (Ton-Schalter und Effekte-Regler) */
   if(k===0)[620,560,600,540,580].forEach((f,i)=>tone(f,t0+i*.085,.07,"triangle",.07,f*.9)); /* Lachen: schnelles Kichern */
   else if(k===1){tone(98,t0,.5,"sawtooth",.035,82);tone(104,t0,.5,"triangle",.11,86);hiss(t0+.38,.3,"lowpass",900,.1,300,.7)} /* Wut: tiefes Brummen, dann Dampf */
   else if(k===2){tone(660,t0,.34,"sine",.07,440);tone(600,t0+.38,.34,"sine",.06,380)} /* Weinen: zweimal absteigendes Wimmern */
   else if(k===3){tone(660,t0,.12,"sine",.08);tone(990,t0+.13,.22,"sine",.07)} /* Daumen hoch: heller Doppelton */
   else if(k===4){[523,659,784].forEach((f,i)=>tone(f,t0+i*.1,.12,"triangle",.07));tone(1047,t0+.3,.4,"triangle",.06)} /* Jubel: kleine Fanfare aufwärts */
   else if(k===5){tone(260,t0,.14,"triangle",.12,780);tone(760,t0+.12,.22,"sine",.05,600);hiss(t0,.06,"bandpass",1400,.12,0,2)}} /* Schock: kurzer Ruck nach oben */
 };
 /* ---------- Jazz-Loop: Besen, Walking Bass, E-Piano, ii-V-I in F, 84 bpm, geswingt ---------- */
 const mf=m=>440*Math.pow(2,(m-69)/12);
 const BARS=[ /* [Bass-Grundton, Akkord (Voicing)] */
  [43,[58,62,65,69]],[36,[58,64,69]],[41,[57,60,64,67]],[38,[54,60,64,69]],
  [43,[58,62,65,69]],[36,[58,64,67,70]],[41,[57,60,64,67]],[45,[55,60,64,67]]];
 const music=(()=>{
  let timer=null,next=0,beat=0;const spb=60/84;
  function ep(m,t0,dur,v){tone(mf(m),t0,dur,"sine",v,0,mus);tone(mf(m)*2,t0,dur*.5,"sine",v*.18,0,mus)}
  function bass(m,t0){const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.type="triangle";o.frequency.value=mf(m);
   f.type="lowpass";f.frequency.value=500;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.32,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+spb*.95);
   o.connect(f);f.connect(g);g.connect(mus);o.start(t0);o.stop(t0+spb)}
  function brush(t0,v){hiss(t0,.09,"highpass",6000,v,0,.7,mus)}
  function step(){
   while(next<ctx.currentTime+.4){
    const bar=Math.floor(beat/4)%BARS.length,b=beat%4,[root,ch]=BARS[bar],nextRoot=BARS[(bar+1)%BARS.length][0];
    const walk=[root,root+(b===1?(Math.random()<.5?3:4):0),root+7,nextRoot+(Math.random()<.5?1:-1)];
    bass(walk[b]+(b===2&&Math.random()<.3?-5+12:0),next);
    brush(next,b%2?.05:.035);brush(next+spb*.66,.025); /* Swing-Achtel */
    if(b===0)ch.forEach(m=>ep(m,next+Math.random()*.02,spb*2.2,.055));
    else if(b===2&&Math.random()<.45)ch.forEach(m=>ep(m,next+spb*.66,spb*1.1,.04));
    if(b===3&&Math.random()<.3)ep(ch[ch.length-1]+12,next+spb*.66,spb*.8,.03);
    next+=spb;beat++;
   }
  }
  return{
   sync(){if(!ctx)return;const want=musicOn&&!document.hidden;
    mus.gain.cancelScheduledValues(ctx.currentTime);mus.gain.setTargetAtTime(want?.5:0,ctx.currentTime,.6);
    if(want&&!timer){next=ctx.currentTime+.1;timer=setInterval(step,120);step()}
    if(!want&&timer){setTimeout(()=>{if(!musicOn||document.hidden){clearInterval(timer);timer=null}},2500)}},
   stop(){if(timer){clearInterval(timer);timer=null}if(mus)mus.gain.value=0}
  };
 })();
 s.music=()=>{if(musicOn){if(init())music.sync()}else if(ctx)music.sync()};
 s.sfxVol=()=>{if(ctx)out.gain.setTargetAtTime(.3*sfxVol*sfxVol,ctx.currentTime,.05)}; /* wirkt sofort, nur auf die Effekte */
 s.musicVol=()=>{if(ctx)musV.gain.setTargetAtTime(musicVol*musicVol,ctx.currentTime,.05)}; /* wirkt sofort, nur auf die Musik */
 /* Jeder Knopf klickt sehr leise. Die Zugknöpfe (Aussteigen, Mitgehen, Bestätigen) bekommen ihren Klang aus dem Tischzustand (soundDiff);
    ein Gast-Handy hört den erst nach der Antwort des Gastgebers, dort klickt der Knopf sofort. Stumm (hhc-sound) schaltet alles ab; ein blockierter AudioContext schadet nicht. */
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(!b||b.disabled)return;
  if(["foldBtn","callBtn","rzOk"].includes(b.id)&&!client())return;try{s.click()}catch(x){}},true);
 return s;
})();
let tut=null; /* Tutorial-Zustand (null = aus): {snap: gemerkter normaler Zustand, seen: gelesene Blasen, cur: sichtbare Blase, el: Ziel} */
let snd=null,fx=null,resSeen=0; /* snd: letzter Tischzustand, um Änderungen hörbar und sichtbar zu machen; fx: Chips, die nach dem Neuzeichnen in den Pot fliegen */
const RM=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches); /* Bewegung reduziert: keine Effekte, sofortiger Wechsel */
function soundDiff(){
 fx=null;
 if(!H||!G){snd=null;return}
 const cur={id:H.id!=null?H.id:qi,pot:H.inHand.reduce((s,i)=>s+(H.total[i]||0),0),fold:H.inHand.filter(i=>H.folded[i]).length,
  allin:H.inHand.filter(i=>H.allin[i]&&G.stack[i]===0).length,stage:H.stage,turn:H.turn,cur:H.cur,ph:phase};
 const p=snd;snd=cur;
 if(!p||p.id!==cur.id){return}
 if(cur.stage==="done"&&p.stage!=="done"){sfx.win();return}
 const v=p.stage==="bet"&&p.turn>=0&&isBot(p.turn)?.5:1,up=cur.pot>p.pot,n=2+Math.round(Math.log2(1+(cur.pot-p.pot)/BB())); /* Bot-Züge leiser */
 if(up)fx={n:Math.min(n,4),from:p.stage==="bet"&&p.turn>=0?[p.turn]:[H.sb,H.bb]}; /* Setzen: vom Spieler, Blinds: von den Blind-Plätzen */
 if(cur.allin>p.allin)sfx.allin(v);
 else if(up&&p.stage==="bet"&&cur.stage==="bet"&&cur.ph===p.ph&&cur.cur>p.cur)sfx.raise(v);
 else if(up)sfx.chips(n,v);
 else if(cur.fold>p.fold)sfx.fold(v);
 else if(p.stage==="bet"&&(cur.turn!==p.turn||cur.stage!==p.stage))sfx.knock(v); /* Schieben */
}
/* ---------- Effekte (nur Transform und Opacity, kurz, ohne Eingaben zu blockieren; alles aus dem Tischzustand, keine neuen Raum-Felder) ---------- */
const mid=el=>{const r=el&&el.getBoundingClientRect();return r&&r.width>0?{x:r.left+r.width/2,y:r.top+r.height/2}:null};
function fxEl(cls,x,y,txt){const d=document.createElement("div");d.className=cls;d.style.left=x+"px";d.style.top=y+"px";if(txt)d.textContent=txt;d.setAttribute("aria-hidden","true");document.body.appendChild(d);return d}
function fxRun(d,frames,o){if(!d.animate){d.remove();return}const a=d.animate(frames,{fill:"both",...o});a.onfinish=a.oncancel=()=>d.remove();setTimeout(()=>d.remove(),(o.duration||700)+(o.delay||0)+300)}
function flyChips(){ /* Chips fliegen vom Spieler in den Pot */
 const f=fx;fx=null;if(!f||RM()||document.hidden)return;
 const to=mid(document.querySelector("#table .potstk"))||mid(document.querySelector("#table .potline b"));if(!to)return; /* Ziel: Mitte des Chip-Haufens */
 document.querySelectorAll(".fxchip").forEach((o,k,all)=>{if(all.length>10)o.remove()});
 f.from.forEach(i=>{const a=mid(document.querySelector(`#table .seat[data-i="${i}"]`));if(!a)return;
  for(let k=0;k<f.n;k++){const d=fxEl("fxchip",0,0),lift=-18-k*5;
   fxRun(d,[{transform:`translate(${a.x}px,${a.y}px) scale(1)`,opacity:0},{transform:`translate(${a.x}px,${a.y}px) scale(1)`,opacity:1,offset:.12},
    {transform:`translate(${(a.x+to.x)/2}px,${(a.y+to.y)/2+lift}px) scale(.95)`,opacity:1,offset:.55},
    {transform:`translate(${to.x}px,${to.y}px) scale(.6)`,opacity:0}],{duration:560,delay:k*70,easing:"cubic-bezier(.3,.6,.3,1)"})}});
}
/* Chip-Haufen unter der Pot-Zahl: wächst logarithmisch zum Pot in die Breite, nie in die Höhe. Feste Wachstumsfolge POT_SHAPES: je Schritt ein neuer niedriger Stapel (2 Chips) oder ein Chip mehr auf dem niedrigsten Stapel; Stapel 2–4 Chips, 2 bis 9 Stapel, 4 bis 36 Chips; gezeichnet immer mittig und symmetrisch. Bezug: Anteil des Pots an allen Chips am Tisch (am Handy des Gastes gleich wie beim Gastgeber). Stufen hier änderbar. */
const POT_MAXS=9,POT_PITCH=24,POT_MIN=4,POT_CAP=36,POT_K=12; /* Chips = 4 + 32·log2(1+K·Anteil)/log2(1+K), Anteil = Pot / alle Chips am Tisch (0…1) */
const POT_SHAPES=(()=>{const L=[[2,2]];let s=[2,2],add=false;for(;;){let q=null;if(add&&s.length<POT_MAXS)q=s.concat(2);else{let m=4,ix=-1;s.forEach((z,i)=>{if(z<m){m=z;ix=i}});if(ix>=0){q=s.slice();q[ix]++}else if(s.length<POT_MAXS)q=s.concat(2)}if(!q)break;L.push(q);s=q;add=!add}return L})(); /* Größen je Rang (0 = Mitte, 1 = rechts daneben, 2 = links, …) */
const potSum=sz=>sz.reduce((a,b)=>a+b,0);
const potHas=(sz,id)=>(sz[id>>2]||0)>(id&3); /* Chip-Nummer = Rang*4 + Lage im Stapel, bleibt beim Wachsen gleich */
const avgChips=v=>Math.max(1,(G.stack.reduce((a,b)=>a+(b||0),0)+(v||0))/Math.max(1,players.length)); /* „Durchschnitts-Startchips“ (v = Pot, der noch nicht in den Stapeln steckt) */
function potShape(fr){ /* Anteil des Pots an allen Chips am Tisch → Stapelgrößen (leer = Pot 0) */
 if(!(fr>0))return[];const t=Math.min(POT_CAP,Math.round(POT_MIN+(POT_CAP-POT_MIN)*Math.log2(1+POT_K*Math.min(1,fr))/Math.log2(1+POT_K)));let sh=POT_SHAPES[0];
 for(const q of POT_SHAPES){if(potSum(q)<=t)sh=q;else break}return sh}
const potChips=v=>v>0&&G?potShape(v/Math.max(1,G.stack.reduce((a,b)=>a+(b||0),0)+v)):[];
const potRnd=(id,k)=>{let x=Math.imul(id*977+k*131+7,2654435761)>>>0;x=Math.imul(x^(x>>>15),2246822519)>>>0;x^=x>>>13;return(x>>>0)/4294967296}; /* feste Streuung je Chip, kein Zufall beim Neuzeichnen */
function potStack(sz){ /* nur Zeichnung, für Screenreader versteckt (der Betrag steht einmal im Pot) */
 const S=sz.length;if(!S)return `<div class="potstk" aria-hidden="true"><div class="pst" style="--x:0;--y:0;--r:0;--z:1"><i class="pc emp" style="--k:0"></i></div></div>`;
 const b0=S%2?(S-1)/2:S/2-1,at=r=>r?(r%2?b0+(r+1)/2:b0-r/2):b0; /* Rang → Platz von links: Mitte, dann rechts, links, … */
 let h="";for(let r=0;r<S;r++){const id0=r*4,x=(at(r)-(S-1)/2)*POT_PITCH,y=Math.round(potRnd(id0,1)*4),rot=((potRnd(id0,2)-.5)*8).toFixed(1);
  h+=`<div class="pst" style="--x:${x};--y:${y};--r:${rot};--z:${9-y}">`;
  for(let k=0;k<sz[r];k++){const id=id0+k;h+=`<i class="pc c${Math.floor(potRnd(id,3)*4)}" data-n="${id}" style="--k:${k};--tx:${((potRnd(id,4)-.5)*4).toFixed(1)};--rt:${((potRnd(id,5)-.5)*14).toFixed(1)}"></i>`}h+=`</div>`}
 return `<div class="potstk" aria-hidden="true">${h}</div>`}
const CHIP_MS=450; /* Dauer chipDrop (index.html) */
function stackFx(st,T){ /* Chips mit gemerkter Startzeit fallen ein (Start in der Zukunft) oder fallen dort weiter, wo sie waren (Start vorbei, negative Verzögerung); gelandete bleiben ruhig */
 document.querySelectorAll("#table .potstk .pc[data-n]").forEach(c=>{const s=st[+c.dataset.n];if(s==null||T>=s+CHIP_MS)return;c.classList.add("nw");c.style.animationDelay=(s-T)+"ms"})}
let potSeen=null; /* zuletzt angezeigter Pot: {id: Hand, v: Wert, n: Chips im Stapel, st: Startzeit je fallendem Chip (Nummer → ms), t0: Start der Animation, end: Ende} */
function potFx(){ /* Pot-Zahl poppt auf und leuchtet, Chips fallen ein, nur wenn die angezeigte Zahl in derselben Hand wirklich steigt (Solo, Gastgeber und Gast gleich, alles aus dem Tischzustand) */
 const b=document.querySelector("#table .potline b"),v=H.stage==="done"?0:pot(),id=H.id!=null?H.id:qi,p=potSeen,T=performance.now(),n=potChips(v);
 potSeen={id,v,n,st:{},t0:p?p.t0:0,end:p?p.end:0};
 if(!b||!p||p.id!==id||RM())return;
 for(const k in p.st)if(potHas(n,+k)&&T<p.st[k]+CHIP_MS)potSeen.st[k]=p.st[k]; /* noch fallende Chips behalten ihre Startzeit, nie neu starten */
 if(v>p.v){const d=fx?500:0;potSeen.t0=T+d;potSeen.end=T+d+600;b.classList.add("grow");b.style.animationDelay=d+"ms"; /* mit Chip-Flug: erst beim Ankommen */
  let j=0;for(let k=0;k<POT_MAXS*4;k++)if(potHas(n,k)&&!potHas(p.n,k))potSeen.st[k]=T+d+Math.min(j++,8)*60} /* nur wirklich neue Chips (nicht im alten Haufen), gestaffelt */
 else if(v===p.v&&T<p.end){b.classList.add("grow");b.style.animationDelay=(p.t0-T)+"ms"} /* Neuzeichnen mitten in der Animation: dort weitermachen */
 stackFx(potSeen.st,T);
}
function burst(host,x,y){ /* Ring und sechs Funken, mit dem Element mitgescrollt (der Bildschirm springt beim Aufdecken zur Antwort) */
 const mk=cls=>{const d=document.createElement("i");d.className=cls;d.style.left=x;d.style.top=y;d.setAttribute("aria-hidden","true");host.appendChild(d);return d};
 fxRun(mk("fxring"),[{transform:"translate(-50%,-50%) scale(.5)",opacity:.9},{transform:"translate(-50%,-50%) scale(1.9)",opacity:0}],{duration:760,easing:"ease-out"});
 for(let j=0;j<6;j++){const ang=j*Math.PI/3+.3,dx=Math.cos(ang)*46,dy=Math.sin(ang)*30-8;
  fxRun(mk("fxsp"),[{transform:"translate(-50%,-50%) rotate(45deg) scale(.4)",opacity:0},{transform:`translate(calc(-50% + ${dx*.6}px),calc(-50% + ${dy*.6}px)) rotate(45deg) scale(1)`,opacity:1,offset:.35},
   {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(45deg) scale(.3)`,opacity:0}],{duration:720,delay:j*25,easing:"ease-out"})}
}
function winFx(){ /* Gewinner-Effekt: Ring und Funken am Platz und an der Ergebniszeile, einmal je Hand */
 if(RM()||document.hidden||!H||!H.won)return;
 Object.keys(H.won).forEach(k=>{if(!(H.won[k]>0))return;
  const s=document.querySelector(`#table .seat[data-i="${k}"]`),r=document.querySelector(`#result .rrow.win[data-i="${k}"]`);
  if(s)burst(s,"50%","50%");if(r)burst(r,"13px","50%")});
}
/* Hintergrund-Deko: kurzer Chip-/Konfettiregen nur in den Rändern links und rechts neben dem Inhalt (auf Handys im schmalen Streifen), hinter allem (#deco, z-index:-1, keine Eingaben); lokal je Gerät, nichts übers Netz. Höchstens DECO_N Teile gleichzeitig, läuft ein Regen noch, kommt kein zweiter dazu. Nur transform/opacity, bei Bewegungsreduzierung und verstecktem Tab kein Regen. */
const DECO_POT=.5,DECO_N=20; /* großer Pot = mindestens halbe Durchschnitts-Startchips (Stufe hier änderbar) */
let decoEnd=0;
function decoRain(strong){
 const host=$("deco"),w=document.querySelector(".wrap"),T=performance.now();
 if(!host||!w||RM()||document.hidden||T<decoEnd)return;
 const cs=getComputedStyle(w),r=w.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight,
  zones=[[0,r.left+parseFloat(cs.paddingLeft)-2],[r.right-parseFloat(cs.paddingRight)+2,vw]].filter(z=>z[1]-z[0]>=8);
 if(!zones.length)return;
 const n=strong?DECO_N:Math.round(DECO_N*.6);let last=0;
 for(let k=0;k<n;k++){const z=zones[k%zones.length],zw=z[1]-z[0],sc=Math.min(1,zw/18.4),R=9.2*sc,A=Math.min(15,Math.max(0,(zw-2*R)/2)),w=k%4===3?13:8, /* Teil samt Drehung und Schwung bleibt innerhalb des Randstreifens */
   d=document.createElement("i");
  d.className="cf c"+(k%4);d.setAttribute("aria-hidden","true");d.style.left="0";d.style.top="0";host.appendChild(d);
  const x=z[0]+R+A+Math.random()*Math.max(0,zw-2*R-2*A)-w/2,dur=2400+Math.random()*1400,delay=Math.random()*(strong?1500:900),sw=(Math.random()*2-1)*A,rot=Math.random()*360;last=Math.max(last,delay+dur);
  fxRun(d,[{transform:`translate(${x}px,-20px) scale(${sc}) rotate(${rot}deg)`,opacity:0},{transform:`translate(${x+sw*.3}px,${vh*.1}px) scale(${sc}) rotate(${rot+90}deg)`,opacity:1,offset:.1},
   {transform:`translate(${x+sw}px,${vh*.85}px) scale(${sc}) rotate(${rot+360}deg)`,opacity:1,offset:.85},{transform:`translate(${x+sw}px,${vh+20}px) scale(${sc}) rotate(${rot+420}deg)`,opacity:0}],{duration:dur,delay,easing:"linear"})}
 decoEnd=T+last+300;
}
function decoStop(){const h=$("deco");if(h)h.querySelectorAll(".cf").forEach(e=>e.remove());decoEnd=0}
document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("tabhid",document.hidden);if(document.hidden)decoStop()}); /* Tab nicht sichtbar: Licht pausiert, Regen weg */
function popSlot(s){if(RM())return;s.classList.add("pop");setTimeout(()=>s.classList.remove("pop"),800)} /* aufgedeckte Karte leuchtet kurz auf, das Umdrehen selbst macht die CSS-Drehung */
let wakeLock=null;
const awake={
 on(){if(native&&P.KeepAwake){P.KeepAwake.keepAwake().catch(()=>{});return}
  if(navigator.wakeLock&&!wakeLock)navigator.wakeLock.request("screen").then(l=>{wakeLock=l;l.addEventListener("release",()=>wakeLock=null)}).catch(()=>{})},
 off(){if(native&&P.KeepAwake){P.KeepAwake.allowSleep().catch(()=>{});return}
  if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}}
};

/* ---------- Zustand ---------- */
const COLORS=["#d4312c","#2f6fd6","#8a4fb5","#12898a","#d0457f","#4f9a2a","#6b7480","#a8651f"]; /* rot, blau, lila, türkis, pink, grün, grau, braun: auf dem Filz gut unterscheidbar (Reihenfolge = Namen in T.cols) */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let players=load("hhc-players",load("tp-players",[]));if(!Array.isArray(players))players=[];
players=players.map(p=>typeof p==="string"?{n:p,b:0}:p).filter(p=>p&&p.n); /* b: 0 = Mensch, 1-3 = Bot-Stufe */
let lang=load("tp-lang",(navigator.language||"en").toLowerCase().startsWith("de")?"de":"en");
let timerSec=load("hhc-timer",0),startChips=load("hhc-chips",1000);
let rounds=load("hhc-rounds",10);if(![0,5,10,15,20].includes(rounds))rounds=10; /* Runden bis Spielende, 0 = unbegrenzt; eine Runde = eine Frage */
let catSel=load("hhc-cats",[]);if(!Array.isArray(catSel))catSel=[]; /* gewählte Fragenkategorien, leer = alle */
let ALL=[],Q=[],order=[],qi=0,dealer=0,phase=0,screen="setup",started=false; /* Bewusst einfach: dealer heißt weiter so (auch im Raum-Spielstand), meint nur den Startplatz der Blinds */
let G=null,H=null,raiseTo=0,raising=false,peeking=false;
let tmLeft=0,tmId=null,tmSec=0,autoT=null;
const t=k=>T[lang][k];
const SB=()=>Math.max(1,Math.round(startChips/100)),BB=()=>SB()*2;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pName=i=>players[i]?players[i].n:"";
const isBot=i=>!!(players[i]&&players[i].b);
const isRemote=i=>!!(players[i]&&players[i].r); /* r: Spieler auf eigenem Handy (Raum-Modus) */
const storeP=()=>store("hhc-players",players.filter(p=>!p.r));
/* ---------- Avatare und Farben ----------
   Stil „Silhouette mit Akzent“ (#32): Schattenriss-Brustbild in einem hellen Art-déco-Bogen, Rand in der Spielerfarbe, je Figur genau ein Gold-Akzent.
   0-9 Menschen (Kopf im Profil nach rechts, kräftiger Hals, natürliche Schultern), 10-12 Bots je Stufe (Automaten von vorn, kantige Schultern).
   p.a = Avatar, p.f = Farbe (Index in COLORS); fehlt eine Angabe (alte gespeicherte Spieler, Bots) oder liegt sie außerhalb, vergibt look() den nächsten freien Wert.
   Baukasten-fähig: jede Figur besteht aus benannten Ebenen (AV_LAYERS, in Zeichenreihenfolge): back = Haar hinter dem Kopf, body = Schultern/Kleidung,
   head = Kopf, hair = Frisur/Bart, top = Kopfbedeckung/Accessoire am Kopf (Brille, Monokel, Creole); Hals-Accessoires (Fliege, Krawatte, Perlen)
   gehören bewusst zur Kleidung in body und wechseln mit ihr. Jede Spielerfigur braucht einen eigenen dunklen Umriss, nicht nur einen anderen Akzent. Teile sind [Rolle, Form]; die Rolle sagt nur, WAS ein Teil ist (s = Fläche,
   g = Gold-Fläche, gl = Gold-Linie, hl = feine Linie), WIE es aussieht, entscheidet allein der Stil. Stilwechsel (z. B. Pixelart): neuen Eintrag
   in AV_STYLE mit paint/wrap anlegen und AV_LOOK umstellen; Figuren, Auswahl und Firebase-Feld a bleiben gleich. */
const AVN=10,okN=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
const AV_LAYERS=["back","body","head","hair","top"];
const AV_HEAD="M42 59C36 55 33.5 47 34.5 39C35.5 29 42.5 22.5 51.5 22.5C59 22.5 63.5 27.5 64.5 34L64.5 38.5L70 45.5L65.6 47.6L66.3 50L64.9 51.4L65.9 53.6C65.6 57.5 63 60 59 60.5C57.5 60.8 56.8 62 57 64L44 64Z", /* Profil: Stirn, Nase, Lippen, Kinn */
 AV_SAKKO=[["s","M42 56L43 67C41 72 34 74.5 24 77.5C14.5 80.5 9.5 88 9 100H91C90.5 88 85.5 80.5 76 77.5C66 74.5 59 72 57.5 67L57 58Z"],["hl","M43.5 69.5L50 87L56.5 69.5"]],
 AV_KLEID=[["s","M42.5 56L43 67C41.5 72 35.5 75 27 78C18 81 13.5 88 13 100H87C86.5 88 82 81 73 78C64.5 75 58.5 72 57 67L56.5 58Z"],["hl","M35 81Q50 91 65 81"]],
 AV_BOT=[["s","M43 58H57V66H62C74 67.5 84 72 87 80L90 100H10L13 80C16 72 26 67.5 38 66H43Z"],["hl","M43 61H57M43 64H57"]];
const avHum=(body,o)=>Object.assign({back:[],body,head:[["s",AV_HEAD]],hair:[],top:[]},o);
const avBot=(head,top,body)=>({back:[],body:body||AV_BOT,head,hair:[],top});
const AV_FIG=[
 avHum([...AV_SAKKO,["g","M41 66.5L50 70.5L59 66.5V76L50 72L41 76Z"],["g",[50,71.2,2.6]]],{hair:[["s","M35 46C32 36 32.5 25 39 17.5C44 11.5 52 8 60 8.5C66.5 9 71 12 72 16.5C69.5 15.5 67 16 65.5 18C66 22 65.3 25.5 64.2 28.5C59 26.5 53 27 48 29.5C44 32 42 36 41.5 41C39.5 44 37.5 45.5 35 46Z"]]}), /* 0 Fliege, hohe Tolle */
 avHum(AV_SAKKO,{hair:[["s","M34.5 43C31.5 30 37 18.5 50 16C58 14.5 66.5 16 70 21.5C66 23 62 24.5 59.5 27C54 28.5 47.5 31.5 43.5 36.5C41 40 38 43 34.5 43Z"]],
  top:[["gl","M57 37.6L45 37"],["g","M56.5 35.5H66.5L65.6 40.5C65.2 42 64.2 42.8 62.6 42.8H59C57.6 42.8 56.6 41.8 56.5 40.4Z"]]}), /* 1 Sonnenbrille */
 avHum(AV_SAKKO,{top:[["s","M38 30.5C37 21 41.5 14.5 50 14.5C58 14.5 62.5 20 62 30.5Z"],["s","M19 28.5C25 33.5 36 35 50 34.5S75 33 82 27C81 33 72 38.8 50 39S22 36 19 28.5Z"],
  ["g","M37.6 24.5H62.4L62.1 30.5H37.9Z"]]}), /* 2 Cowboy */
 avHum(AV_SAKKO,{hair:[["s","M63.5 48.2C66.5 46.8 70 47.4 72.5 50.2C69.5 49.6 67.4 50 65.2 50.6Z"]],
  top:[["s","M39 30V8.5C39 6.5 61 6.5 61 8.5V30Z"],["s","M29.5 31C36 28 64 28 70.5 31C69.5 34 64.5 34.5 60.5 33.5C53.5 32.4 46.5 32.4 39.5 33.5C35.5 34.5 30.5 34 29.5 31Z"],
  ["gl","M57.2 43.6Q52 55 55.5 67"],["gl",[60,40,4.4]]]}), /* 3 Zylinder mit Monokel */
 avHum(AV_SAKKO,{top:[["s","M34.6 33.5C43 29.5 56 28.5 64.5 29.8L64.8 34C56 33 44 34 35 37.5Z"],["s","M58 29C67.5 28 78 30 88 35.5C80 40.5 69 41.5 59 38Z"],["gl","M60 39C69 42 79 41.2 87.5 36"]]}), /* 4 Croupier: weit vorstehender dunkler Schirm, Goldkante */
 avHum(AV_KLEID,{back:[["s","M36 40C33 50 34 60 38.5 66.5L47 64C43.5 58 42.5 50 43.5 42Z"]],top:[["g","M37 30L36 13.5L43.5 20.5L50.5 9.5L57.5 20.5L65 13.5L64 30Z"]]}), /* 5 Königin */
 avHum(AV_KLEID,{back:[[50,27,13],[39,29,11.5],[61,26,10.5],[32.5,39,10],[34.5,51,9],[43,18.5,9],[56,17.5,8.5],[65.5,33,6.5]].map(c=>["s",c]),
  top:[["gl",[44,56,4.3]]]}), /* 6 Locken mit Creole */
 avHum([...AV_KLEID,...[[41,68],[44,70.4],[47,72],[50,72.5],[53,72],[56,70.4],[59,68]].map(q=>["g",[q[0],q[1],2.1]])],
  {back:[["s",[33.5,30,8.2]]],hair:[["s","M34.5 42C33.5 30 41 22 51.5 22C58.5 22 63 26 64.5 31C60 28.5 54 28.5 49 30.5C44 32.5 40.5 36.5 39.5 42Z"]]}), /* 7 Dutt mit Perlenkette */
 avHum(AV_KLEID,{hair:[["s","M33.5 47C30 31 38 20 50.5 20C59.5 20 65 25 66 32.5C60.5 30.5 55 30.5 51 32.5C51 41 53 49 57 56.5C52.5 59.5 46 60.5 41.5 59.5C37.5 58 35 54 33.5 47Z"]],
  top:[["g","M41 31C35 23 34.5 12 39.5 4.5C42 12.5 43.5 22 42.8 31Z"]]}), /* 8 Bob mit Feder */
 avHum([...AV_SAKKO,["g","M47.6 71H52.4L54.8 79L52.6 94L50 97L47.4 94L45.2 79Z"]],
  {hair:[["s","M36.5 33C31 38 30 48 34 55.5L40.5 52C38 46.5 38 40 40.5 35Z"],
  ["s","M47 47C52 51 59 52.5 66 51.5C70.5 52 74 55 74.5 59.5C76 62 75.5 65.5 73.5 67C74 70.5 72 73.5 69 74.5C68 78 64.5 80 61 79.5C58.5 82 54 81.5 52 79C48.5 79 46 76 46 73C43.5 70 43 65.5 44.5 62C43.5 57 45 51 47 47Z"],
  ["s","M63 52.5C66 50.5 70 50 73 51.5C74.5 50 76 49 77.5 49.5C76.5 52 74 53.5 71 53.5C68 53.5 65.5 53.5 63 52.5Z"],["hl","M47.5 48.5C53 52 60 53.5 66 52.5"]]}), /* 9 Glatze mit Haarkranz, buschiger Vollbart mit Zwirbelbart, Krawatte */
 avBot([["s",[50,40,17]],["s",[33,41,3.2]],["s",[67,41,3.2]],["hl",[44,38.5,2.6]],["hl",[56,38.5,2.6]],["hl","M44 47Q50 51 56 47"]],
  [["s","M48.6 24H51.4V13H48.6Z"],["g",[50,11.5,4.8]]]), /* 10 Bot Anfänger: rund, Antenne mit Goldkugel */
 avBot([["s","M35 23H65C67 23 68 24 68 26V54C68 56 67 57 65 57H35C33 57 32 56 32 54V26C32 24 33 23 35 23Z"],["s","M26.5 33H32V47H26.5Z"],["s","M68 33H73.5V47H68Z"],["hl","M41 49.5H59M41 53H59"]],
  [["s","M38 23L32.5 12.5L35 11.5L41 23Z"],["s","M62 23L67.5 12.5L65 11.5L59 23Z"],["g","M38 33.5H47V42H38Z"],["g","M53 33.5H62V42H53Z"]]), /* 11 Bot Mittel: eckig, Ohren, Goldaugen */
 avBot([["s","M33 58V37C33 24 40.5 17 50 17S67 24 67 37V58Z"],["hl","M40 51H60"]],
  [["s","M46.5 18.5L50 4.5L53.5 18.5Z"],["g","M35.5 33.5H64.5V43C64.5 45 63.5 46 61.5 46H38.5C36.5 46 35.5 45 35.5 43Z"]],
  [["s","M43 58H57V65L70 66C80 67 88 71 90 78L92 100H8L10 78C12 71 20 67 30 66L43 65Z"],["hl","M43 61H57M15 79Q22 71 32 69.5M85 79Q78 71 68 69.5"]]) /* 12 Bot Profi: Kuppel mit Kamm, Goldvisier, Schulterplatten */
];
/* Stile: paint(Rolle) → Attribute (Liste = Teil mehrfach zeichnen, z. B. dunkle Kante unter Gold-Linien), wrap(Inhalt, Spielerfarbe) → Grund und Rahmen */
const AV_ARCH="M6 98V47A44 44 0 0 1 94 47V98Z",AV_RL=' stroke-linecap="round" stroke-linejoin="round"';
const AV_STYLE={
 sil:{ /* Schattenriss dunkel, Gold mit dunkler Kante (bleibt auch auf dem hellen Grund sichtbar), heller Bogen für den grünen Filz */
  paint:r=>r==="s"?'fill="#17201b"':r==="g"?'fill="#e6ae3e" stroke="#5e400c" stroke-width="1.3" stroke-linejoin="round"':
   r==="gl"?[`fill="none" stroke="#5e400c" stroke-width="4.4"${AV_RL}`,`fill="none" stroke="#e6ae3e" stroke-width="2.4"${AV_RL}`]:`fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.4"${AV_RL}`,
  wrap:(f,c)=>`<path d="${AV_ARCH}" fill="#f2e6cb"/><ellipse cx="50" cy="42" rx="31" ry="30" fill="#fffaf0"/>${f}<path d="${AV_ARCH}" fill="none" stroke="${c}" stroke-width="4.5" stroke-linejoin="round"/>`}
};
const AV_LOOK="sil",AV_MEMO={};
const avShape=(d,a)=>Array.isArray(d)?(d.length===3?`<circle cx="${d[0]}" cy="${d[1]}" r="${d[2]}" ${a}/>`:`<ellipse cx="${d[0]}" cy="${d[1]}" rx="${d[2]}" ry="${d[3]}" ${a}/>`):`<path d="${d}" ${a}/>`;
const avInner=a=>AV_MEMO[a]||(AV_MEMO[a]=AV_LAYERS.map(k=>AV_FIG[a][k].map(([r,d])=>[].concat(AV_STYLE[AV_LOOK].paint(r)).map(x=>avShape(d,x)).join("")).join("")).join("")); /* je Figur einmal gebaut */
/* look: je Platz [Avatar, Farbe]. Bots: fester Avatar je Stufe. Doppelte Farben bekommt nur der erste, die anderen rücken auf die nächste freie. */
function look(L){
 L=L||players;const ua=new Set(),seen=new Set();
 L.forEach(p=>{if(!p.b&&okN(p.a,AVN))ua.add(p.a)});
 const fa=[...Array(AVN).keys()].filter(x=>!ua.has(x)),fx=L.map(p=>{if(!okN(p.f,COLORS.length)||seen.has(p.f))return -1;seen.add(p.f);return p.f}),
  ff=[...Array(COLORS.length).keys()].filter(x=>!seen.has(x));let ia=0,ic=0;
 return L.map((p,i)=>[p.b?9+(+p.b||1):okN(p.a,AVN)?p.a:fa.length?fa[ia++%fa.length]:i%AVN,fx[i]>=0?fx[i]:ff.length?ff[ic++%ff.length]:i%COLORS.length]);
}
const avHtml=(a,f,cls)=>{const c=COLORS[f]||COLORS[0];return `<svg class="av${cls?" "+cls:""}" viewBox="0 0 100 100" style="--c:${c}" aria-hidden="true" focusable="false">${AV_STYLE[AV_LOOK].wrap(avInner(okN(a,AV_FIG.length)?a:0),c)}</svg>`}; /* ungültige Nummer → Figur 0 */
const avOf=(i,cls,L)=>{const k=look(L)[i]||[0,0];return avHtml(k[0],k[1],cls)};
const pColor=i=>COLORS[(look()[i]||[0,i%COLORS.length])[1]];
const myLook=()=>{let v=load("hhc-myav",null);if(!(v&&okN(v.a,AVN)&&okN(v.f,COLORS.length))){v={a:Math.floor(Math.random()*AVN),f:Math.floor(Math.random()*COLORS.length)};store("hhc-myav",v)}return v}; /* eigener Avatar fürs Handy im Raum, beim ersten Mal zufällig, danach gemerkt */
function pool(){ /* Fragen: Paket-Auswahl, dazu der Kategorien-Filter (catSel leer = alle) */
 const sel=ALL.filter(x=>packSel.includes(x.pack)),s0=sel.length?sel:ALL,cf=catSel.length?s0.filter(x=>catSel.includes(x.category)):s0,src=cf.length?cf:s0,p=src.filter(x=>x.lang===lang);return p.length?p:src}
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
 document.querySelectorAll("[data-i18n-al]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAl)));
 $("rulesList").innerHTML=[...t("rulesList"),t("bankRule")(),t("kickRule")].map(r=>`<li>${esc(r)}</li>`).join("");
 $("chipsLabel").textContent=t("chipsLabel")(SB(),BB());renderCoins();renderPacks();renderCats();
 seg("langSeg",lang);seg("timerSeg",String(timerSec));seg("roundsSeg",String(rounds));seg("chipsSeg",String(startChips));seg("soundSeg",soundOn?"1":"0");seg("musicSeg",musicOn?"1":"0");syncVol();
}
function syncVol(){const r=$("musicVol");r.value=Math.round(musicVol*100);r.disabled=!musicOn;$("musicVolOut").textContent=Math.round(musicVol*100)+" %";$("musicVolBox").classList.toggle("dim",!musicOn);
 const e=$("sfxVol");e.value=Math.round(sfxVol*100);e.disabled=!soundOn;$("sfxVolOut").textContent=Math.round(sfxVol*100)+" %";$("sfxVolBox").classList.toggle("dim",!soundOn)} /* Regler nur aktiv, wenn Musik bzw. Ton an ist */
function seg(id,v){$(id).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===v)))}

/* ---------- Timer pro Zug ----------
   Solo: nur Anzeige und Alarm. Raum: Zeitlimit für jeden Zug (Einstellung, ohne Einstellung 30 s);
   läuft es ab, rechnet das Gastgeber-Handy selbst: Schieben, sonst Aussteigen. Bots haben keinen Timer. */
const turnSec=()=>room&&room.host?(timerSec||30):timerSec;
function stopTimer(){clearInterval(tmId);tmId=null;tmSec=0;$("phase").classList.remove("over")}
function startTimer(sec){
 stopTimer();if(sec==null)sec=H&&H.turn>=0&&isBot(H.turn)?0:turnSec();if(!sec)return;
 tmSec=tmLeft=sec;renderTimer();
 tmId=setInterval(()=>{tmLeft--;renderTimer();const quiet=!client()&&H&&isRemote(H.turn); /* fremde Züge am Gastgeber-Handy leise */
  if(tmLeft>0&&tmLeft<=5&&!quiet)sfx.tick();
  if(tmLeft<=0){clearInterval(tmId);tmId=null;if(!quiet){sfx.alarm();haptic.alarm()}if(room&&room.host)timeOut()}},1000);
}
function timeOut(){ /* Zeit abgelaufen: Schieben, wenn nichts zu zahlen ist, sonst Aussteigen */
 if(!H||H.stage!=="bet"||H.turn<0||isBot(H.turn))return;
 act(H.cur-H.bet[H.turn]>0?"fold":"call");
}
function renderTimer(){
 const el=$("phase"),base=el.dataset.base||"";
 if(!tmSec||screen!=="play"||!H||H.stage!=="bet"||peeking){el.textContent=base;return}
 if(tmLeft<=0){el.classList.add("over");el.textContent=`${t("timeUp")} · ${base}`;return}
 const m=Math.floor(tmLeft/60),s=String(tmLeft%60).padStart(2,"0");
 el.innerHTML=`<span class="tm">${m}:${s}</span> · ${esc(base)}`;
}

/* ---------- Bildschirme ---------- */
function renderPlayers(){
 $("players").innerHTML=players.map((p,i)=>`<div class="pl">${p.b||p.r?`<i class="avb">${avOf(i)}</i>`:`<button type="button" class="avb" data-av="${i}" aria-label="${esc(t("avBtn")(p.n))}">${avOf(i)}</button>`}<span>${esc(p.n)}${p.b?` <i class="tag">${esc(t("lv")[p.b])}</i>`:p.k?` <i class="tag red">${esc(t("out"))}</i>`:p.r?` <i class="tag">📱 ${esc(t("phone"))}</i>${offSeat(i)?` <i class="tag off">${esc(t("offline"))}</i>`:""}`:""}</span><button data-i="${i}" aria-label="${esc(t("remove")(p.n))}">×</button></div>`).join("");
}
function show(s){
 infoHide();screen=s;rxUpdate();fbClose();if(s!=="play")leaveClose();if(s!=="setup")adClose(); /* Fenster (Werbung, Frage melden) blockieren nie eine Hand oder den Raum */
 for(const id of ["setup","hand","guess","play","end","room","daily"])$(id).classList.toggle("hidden",id!==s);
 document.body.classList.toggle("endon",s==="end"); /* Endbildschirm darf am Desktop breiter werden */
 window.scrollTo(0,0);
}
function bar(phaseText,btnText,warn){
 $("phase").dataset.base=phaseText;$("phase").textContent=phaseText;
 $("mainBtn").textContent=btnText;
 $("mainBtn").classList.toggle("warn",!!warn);
 $("mainBtn").classList.toggle("hidden",!btnText);
 const betting=screen==="play"&&H&&H.stage==="bet"&&!(room&&room.lv)&&(client()?H.turn===room.me:!isRemote(H.turn));
 $("acts").classList.toggle("hidden",!betting||raising);
 $("rz").classList.toggle("hidden",!betting||!raising);
 $("skipBtn").classList.toggle("hidden",client()||!!tut||!(screen==="play"&&H&&H.stage==="intro"));
 $("menuBtn").classList.toggle("hidden",client()||!!tut||!(screen==="play"&&H&&H.stage==="intro"));
 $("peekBtn").classList.toggle("hidden",!betting);
 $("tutExit").classList.toggle("hidden",!tut);
 $("lvBtn").classList.toggle("hidden",!leaveOk());$("lvBtnG").classList.toggle("hidden",!leaveOk());leaveRefresh();
 const eo=screen==="end";$("endClose").classList.toggle("hidden",!(eo&&room&&room.host)); /* „Raum schließen“ auch auf dem Endstand */
 $("endNew").classList.toggle("hidden",!eo||client());$("endHint").classList.toggle("hidden",!eo||!client()); /* Gast: Hauptknopf „Raum verlassen“, Revanche startet der Gastgeber */
 renderTimer();schedulePub();tutSync();
}
function toSetup(){stopTimer();clearTimeout(autoT);if(H&&H.stage!=="done"&&G){H.inHand.forEach(i=>G.stack[i]+=H.total[i]||0);H=null} /* abgebrochene Runde: Einsätze zurück */
 awake.off();show("setup");applyLang();syncRemote();renderPlayers();renderMp();bar("",started?t("resume"):t("start"))}
function handScreen(i,text,btn,phaseText){
 show("hand");
 $("handName").textContent=pName(i);
 $("handChip").style.setProperty("--c",pColor(i));
 $("handTitle").textContent=t("passTo")(pName(i));
 $("handText").textContent=text;
 bar(phaseText,btn);
}

/* ---------- Spielgeld ---------- */
const seats=()=>players.map((_,i)=>i).filter(i=>G.stack[i]>0);
function nextSeat(from,pred){const n=players.length;for(let k=1;k<=n;k++){const i=(from+k)%n;if(pred(i))return i}return -1}
const seatPos=i=>(i-dealer-1+players.length*2)%players.length; /* 0 = links vom Startplatz (für Pots und Gleichstand) */
/* Reihenfolge der verdeckten Schätzungen am Handy: ab dem Startplatz reihum, nur Menschen ohne eigenes Handy */
const guessOrder=d=>seats().filter(i=>!isBot(i)&&!isRemote(i)).sort((a,b)=>(a-d+players.length)%players.length-(b-d+players.length)%players.length);
const inH=i=>H.inHand.includes(i),live=i=>inH(i)&&!H.folded[i],canAct=i=>live(i)&&!H.allin[i];
const pot=()=>H.inHand.reduce((s,i)=>s+(H.total[i]||0),0);
function newHand(){
 const inHand=seats();
 H={id:Date.now(),seq:0,inHand,folded:{},allin:{},bet:{},total:{},guess:{},cur:0,minR:BB(),need:[],turn:-1,stage:"intro",gi:0,won:null,note:"",
  order:guessOrder(dealer),ans:parseAnswer(Q[order[qi]]),botP:{}};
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
 H.stage="bet";H.turn=first;H.seq++;startTimer();renderPlay();
}
function act(kind,to,seat){ /* seat nur beim Aussteigen außer der Reihe (Spiel verlassen); sonst ist der Spieler am Zug dran */
 if(client()){sendAct(kind,to);return}
 const i=seat==null?H.turn:seat;if(i<0)return;H.seq++;
 if(kind==="fold")H.folded[i]=true;
 else if(kind==="call")pay(i,H.cur-H.bet[i]);
 else{pay(i,to-H.bet[i]);const nb=H.bet[i];
  if(nb>H.cur){if(nb-H.cur>=H.minR)H.minR=nb-H.cur;H.cur=nb;H.need=H.inHand.filter(canAct)}}
 H.need=H.need.filter(x=>x!==i&&canAct(x));
 raising=false;haptic.tap();
 if(H.inHand.filter(live).length===1){foldWin();return}
 if(!H.need.length){roundDone();return}
 if(i===H.turn){H.turn=nextSeat(i,x=>H.need.includes(x));startTimer()}
 renderPlay();
}
function roundDone(){stopTimer();H.turn=-1;H.stage="reveal";renderPlay();autoReveal()}
function autoReveal(){ /* alle haben gehandelt: nach kurzer Pause nächsten Tipp aufdecken bzw. Antwort zeigen */
 clearTimeout(autoT);const id=H.id;
 autoT=setTimeout(()=>{
  if(!H||H.id!==id||H.stage!=="reveal")return;
  if(phase<3){open(phase);haptic.reveal();phase++;startRound(phase+1)}else showdown();
 },1500);
}
function settle(){ /* Pot und Nebenpots verteilen */
 const c={},won={};let lastW=null;H.inHand.forEach(i=>c[i]=H.total[i]||0);
 for(;;){
  const rest=H.inHand.reduce((s,i)=>s+c[i],0);if(!rest)break;
  const elig=H.inHand.filter(i=>live(i)&&c[i]>0);let piece=0,w;
  if(!elig.length){piece=rest;H.inHand.forEach(i=>c[i]=0);w=lastW||(H.inHand.some(live)?H.inHand.filter(live):H.inHand)} /* niemand Lebendes hat eingezahlt (z. B. beide Blinds außer der Reihe gegangen): Pot an die Lebenden, nie verloren */
  else{const lvl=Math.min(...elig.map(i=>c[i]));H.inHand.forEach(i=>{const x=Math.min(c[i],lvl);piece+=x;c[i]-=x});
   const best=Math.min(...elig.map(i=>dist(H.guess[i])));w=elig.filter(i=>dist(H.guess[i])-best<1e-9)}
  lastW=w;w=[...w].sort((a,b)=>seatPos(a)-seatPos(b));
  const share=Math.floor(piece/w.length);let rem=piece-share*w.length;
  w.forEach(i=>{const g=share+(rem>0?1:0);if(rem>0)rem--;won[i]=(won[i]||0)+g;G.stack[i]+=g});
 }
 return won;
}
function finishHand(){
 if(room&&room.host&&!H.revealed){H.revealed=true;H.stage="busy";renderPlay();revealGuesses().then(finishHand);return}
 infoShow("infoP",Q[order[qi]]&&Q[order[qi]].n);
 H.won=settle();H.stage="done";phase=4;stopTimer();stTrack();
 const ids=Object.keys(H.won).map(Number);
 if(!H.note)H.note=ids.map(i=>t("wins")(pName(i),chips(H.won[i]))).join(" · ");
 const broke=H.inHand.filter(i=>G.stack[i]===0).map(i=>t("broke")(pName(i)));
 if(broke.length)H.note+=" · "+broke.join(" · ");
 renderPlay();renderResult();lastCheck();
}
function foldWin(){
 const w=H.inHand.find(live);H.note=t("foldWin")(pName(w));
 for(let i=0;i<4;i++)flipSlot($("s"+i));haptic.answer();finishHand();
}
function showdown(){open(3);haptic.answer();finishHand()}

/* ---------- Bots ---------- */
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const NOWY=new Date().getFullYear();
const isYearQ=(q,a)=>a.lo===a.hi&&Number.isInteger(a.lo)&&((!a.unit&&/^(In welchem Jahr|Welches Jahr|Wann|In which year|Which year|What year|When)/i.test(q.q))||/Chr\./.test(a.unit));
/* botRange: erlaubter Bereich [L,U] aus p (vor jedem Tipp) und den ersten k Tipp-Bereichen hb (null = offen), als Betrag wie die Eingabe.
   lg = logarithmisch rechnen (Spanne über das 20-Fache). Fehlen p/hb (künftige Pakete): enger Rückfall um die Antwort
   (Jahre ±15, sonst Faktor 1,5), nie unter 0, Jahre nie in der Zukunft. */
function botRange(q,k,a){
 a=a||parseAnswer(q);if(!a)return null;
 let L,U;
 if(Array.isArray(q.p)&&q.p.length===2){[L,U]=q.p;(Array.isArray(q.hb)?q.hb:[]).slice(0,k).forEach(h=>{if(!h)return;if(h[0]!=null)L=Math.max(L,h[0]);if(h[1]!=null)U=Math.min(U,h[1])})}
 else if(isYearQ(q,a)){L=a.lo-15;U=/Chr\./.test(a.unit)?a.hi+15:Math.min(NOWY,a.hi+15)}
 else{L=a.lo/1.5;U=Math.max(a.hi*1.5,a.hi+1)}
 L=Math.max(0,L);if(!(L<=U)){L=a.lo;U=a.hi} /* Bewusst einfach: widersprüchliche Daten (fängt tools/check-ranges.mjs) = nur die Antwort */
 return{L,U,lg:L>0&&U/L>20};
}
const bSc=(R,x)=>R.lg?Math.log(Math.max(x,1e-9)):x;
/* Abweichung der Schätzung je Stufe (#32: Mittel war oft auf 1 % genau, Anfänger kaum ungenauer als Mittel):
   DEV = typische relative Abweichung (Median, vor Schwierigkeit), SIG = Streuung um DEV (log-normal), HIT = Chance auf einen gewollten
   Volltreffer (unter 1,5 %), MIN = Mindestabstand ohne gewollten Volltreffer (sofern der Bereich ihn zulässt),
   FR = Anteil des Spielraums [von, bis], wenn die Tipps den Bereich enger machen als die gezogene Abweichung (Anfänger nah am Rand, Profi nah an der Antwort).
   Werte per tools/bot-sim.mjs eingestellt, Messung in Prozent der Antwort (Jahre: des Abstands bis heute). */
const DEV=[0,.3,.15,.04],SIG=[0,.45,.45,.6],HIT=[0,0,.03,.12],MIN=[0,.06,.03,0],FR=[0,[.7,.98],[.3,.7],[.03,.35]];
/* Tipp-Bedingungen als 3. Element von hb: {m,r} = Rest r bei Teilung durch m (gerade, teilbar, endet auf, runde Zahl), {q} = Quersumme */
const bFits=(v,c)=>{if(c.m){const k=(v-(c.r||0))/c.m;if(Math.abs(k-Math.round(k))>1e-6)return false}
 return c.q==null||Number.isInteger(v)&&[...String(Math.abs(v))].reduce((s,d)=>s+ +d,0)===c.q};
function bSnap(g,q,R){ /* nächster Wert in [L,U], der alle Tipp-Bedingungen erfüllt; null = keine Bedingung oder keiner gefunden */
 const C=(Array.isArray(q.hb)?q.hb:[]).map(h=>h&&h[2]).filter(c=>c&&typeof c==="object");if(!C.length)return null;
 const b=C.filter(c=>c.m).reduce((x,c)=>c.m>x.m?c:x,{m:0}),m=b.m||1,r=b.m?b.r||0:0,k0=Math.round((g-r)/m),n=Math.min(1e6,Math.ceil((R.U-R.L)/m)+2);
 for(let d=0;d<=n;d++)for(const k of d?[k0+d,k0-d]:[k0]){const v=+(r+k*m).toFixed(6);if(v>=R.L&&v<=R.U&&C.every(c=>bFits(v,c)))return v}
 return null;
}
function bRound(g,q,R,a){ /* sichtbare Tipps wie „ungerade“ oder „durch 60 teilbar“ beachten, sonst runden */
 const sn=bSnap(g,q,R);if(sn!=null)return sn;
 const dec=v=>{const s=String(v),i=s.indexOf(".");return i<0?0:Math.min(6,s.length-i-1)};
 /* runden: Jahre und Anzahlen ganz (große Zahlen auf 3 Stellen), sonst so fein wie die Antwort; was dadurch aus [L,U] fiele, feiner */
 const steps=Number.isInteger(a.lo)&&Number.isInteger(a.hi)?[g>=1e4?10**(Math.floor(Math.log10(g))-2):1,1]:[10**-Math.max(dec(a.lo),dec(a.hi)),1e-3,1e-6];
 for(const st of steps){const r=+(Math.round(g/st)*st).toFixed(6);if(r>=R.L&&r<=R.U)return r}
 return g;
}
function botGuess(lv,q,k){ /* schätzt zu Beginn der Hand, passt aber zu allen drei Tipps: nur innerhalb [L,U] (k = Zahl der beachteten Tipps,
 Standard 3; tools/bot-sim.mjs misst mit k = 0 die Streuung, die ein Bot ohne Tipps hätte).
 Relative Abweichung m (log-normal um DEV mit Streuung SIG, Schwierigkeit +15 % je Stufe, mind. MIN), Richtung zufällig: Zahl × (1+m) bzw. ÷ (1+m),
 damit sie mit der Zahl skaliert. Jahre: ± m × Abstand bis heute (mind. 10 Jahre); Antwort 0: ± m × halbe Breite von [L,U]. Passt nur die Gegenrichtung,
 die nehmen; passt keine (enger Bereich nach den Tipps), einen Rand wählen (der weitere ist wahrscheinlicher) und einen Anteil FR des Wegs dorthin:
 so bleiben die Stufen auch bei engen Bereichen unterscheidbar. Kein gewollter Volltreffer: neu ziehen, wenn die gerundete Schätzung auf der Antwort landet. */
 const a=parseAnswer(q),R=a&&botRange(q,k==null?3:k,a);if(!R)return null;
 if(bTaken.q!==q){bTaken.q=q;bTaken.v=[]}
 const c=Math.min(R.U,Math.max(R.L,(a.lo+a.hi)/2)),yr=isYearQ(q,a)||/^(BC|AD)$/.test(a.unit),mul=!yr&&c>0;
 const sc=yr?Math.max(10,/v\. Chr\.|BC/.test(a.unit)?a.lo+NOWY:NOWY-a.lo):mul?c:(R.U-R.L)/2||1;
 const hit=Math.random()<HIT[lv],dm=DEV[lv]*(1+.15*((q.difficulty||2)-1)),fr=FR[lv];
 const at=(m,s)=>mul?c*Math.pow(1+m,s):c+s*m*sc;
 const mx=s=>mul?(s>0?R.U/c-1:R.L>0?c/R.L-1:Infinity):(s>0?R.U-c:c-R.L)/sc; /* größte Abweichung, die [L,U] in Richtung s zulässt */
 let r=null;
 for(let n=0;n<30;n++){
  /* Anfänger und Mittel: jeder neue Versuch weiter weg (× 1,25), sonst rasten sie bei Tipps wie „durch 1000 teilbar“ immer wieder auf der Antwort ein */
  let s=Math.random()<.5?1:-1,m=hit?Math.random()*.015:Math.max(MIN[lv],dm*Math.exp(SIG[lv]*gauss()))*(lv<3?Math.pow(1.25,n):1);
  if(m>mx(s))s=-s;
  if(m>mx(s)){s=Math.random()*(mx(1)+mx(-1))<mx(1)?1:-1;const w=mx(s);m=hit?w:w*(fr[0]+Math.random()*(fr[1]-fr[0]));if(!hit&&w>MIN[lv])m=Math.max(m,MIN[lv])} /* MIN nur, wenn der Spielraum ihn zulässt; sonst Anteil FR, nie genau der Rand */
  r=bRound(at(m,s),q,R,a);if(hit||(r<a.lo||r>a.hi)&&(n>19||!bTaken.v.includes(r)))break;
 }
 bTaken.v.push(r);return r; /* Bewusst einfach: lässt der Bereich nur die Antwort zu, ist das eben ein Volltreffer */
}
/* Zahlen der Bots in derselben Hand (botGuess wird je Hand für alle Bots nacheinander mit derselben Frage aufgerufen):
   eine schon genannte Zahl wird neu gezogen (bis 20 Versuche), sonst gaben Bots bei engem Bereich oft dieselbe Zahl ab (#32) */
const bTaken={q:null,v:[]};
function botErr(g,R,a){ /* bereichsbezogener Fehler: Abstand zur Antwort geteilt durch die Breite von [L,U] (0 = getroffen, 1 = ganze Breite daneben) */
 if(g==null||!R||!a)return 1;
 const y=bSc(R,g),lo=bSc(R,a.lo),hi=bSc(R,a.hi),d=y<lo?lo-y:y>hi?y-hi:0,w=bSc(R,R.U)-bSc(R,R.L);
 return w>0?d/w:d>0?1:0;
}
const SURE0=[0,.6,.42,.21]; /* ab welchem bereichsbezogenen Fehler sich ein Bot unsicher fühlt: Profi merkt kleine Fehler, Anfänger kaum.
 #32: wie die Gewinn-Schwelle in botStrength (.06 → .32) angehoben, weil die Schätzungen gröber sind; sonst erhöhen Bots fast nur noch per Bluff */
function botStrength(i){ /* Wie gut fühlt sich der Bot? Je mehr Tipps offen, desto genauer weiß er es.
 sure = Sicherheit bei der eigenen Schätzung (steuert Aussteigen), win = Gewinnchance gegen alle Gegner (steuert Erhöhen) */
 const k=i+"-"+phase;if(H.botP[k]!=null)return H.botP[k];
 const lv=players[i].b,q=Q[order[qi]],a=H.ans;
 const e=botErr(H.guess[i],q&&botRange(q,3,a),a); /* früher Fehler relativ zur Antwort: bei Jahreszahlen fühlte sich jeder Bot sicher */
 const felt=e*Math.exp(gauss()*[.9,.6,.35,.15][phase]*(lv===1?1.4:1));
 const wob=(Math.random()-.5)*.4,f=x=>{const s=1/(1+Math.pow(felt/x,1.4));return lv===1?Math.min(1,Math.max(0,s+wob)):s};
 const opp=H.inHand.filter(x=>live(x)&&x!==i).length;
 return H.botP[k]={sure:f(SURE0[lv]),win:Math.pow(f(.32),.6*Math.max(1,opp))};
}
let botTimer=null;
function botTurn(){
 clearTimeout(botTimer);const me=H.turn;
 botTimer=setTimeout(()=>{if(!H||H.stage!=="bet"||H.turn!==me)return;botAct(me)},700+Math.random()*700);
}
function botAct(i){
 const lv=players[i].b,{sure,win:p}=botStrength(i),toCall=H.cur-H.bet[i],st=G.stack[i],pt=pot();
 const bluff=Math.random()<[0,.03,.08,phase>0&&sure<.5?.18:.1][lv]; /* Profi blufft gezielt, wenn er sich unsicher fühlt */
 const{min,max}=raiseBounds();
 const raiseAmt=f=>{const x=H.cur+Math.max(H.minR,Math.round(pt*f/BB())*BB());return Math.max(min,Math.min(max,x))};
 const canRaise=st>toCall;
 /* Erhöhen: Bluff immer, sonst bei guter Lage mit Wahrscheinlichkeit je Stufe; Werte per tools/bot-sim.mjs eingestellt (Mittel macht Druck, Profi dosiert) */
 if(canRaise&&(bluff||p>.72&&Math.random()<[0,.45,.38,.3][lv])){act("raise",raiseAmt(p>.9&&Math.random()<.3?1.5:.5+Math.random()*.5));return}
 if(toCall<=0){if(canRaise&&p>.5&&Math.random()<[0,.2,.22,.2][lv]){act("raise",raiseAmt(.5));return}act("call");return}
 /* Aussteigen: vor dem ersten Tipp weiß ein Bot nichts, da zählt nur der Einsatz im Verhältnis zum Stack.
    Ab Tipp 1 steigt die Neigung mit jedem Tipp und mit der Unsicherheit; Anfänger geht meist mit, Profi steigt gezielt aus. */
 const risk=toCall/st,odds=toCall/(pt+toCall);
 const foldP=phase===0?Math.max(0,risk-.3)*[0,.12,1,1.6][lv]
  :[0,[.1,.14,.17],[.2,.4,.55],[.4,.75,1]][lv][phase-1]*Math.pow(1-sure,[0,.5,1.6,2.2][lv])*(.5+Math.min(1,odds*2.5));
 if(Math.random()<Math.min(.9,foldP))act("fold");else act("call");
}

/* ---------- Spieltisch ---------- */
function renderTable(){soundDiff();renderKick();
 if(!H){$("table").innerHTML="";potSeen=null;return}
 const tag=i=>(H.stage!=="intro"&&i===H.sb?`<i class="tag">SB</i>`:"")+(H.stage!=="intro"&&i===H.bb?`<i class="tag">BB</i>`:"")+(H.allin[i]&&G.stack[i]===0&&H.stage!=="done"?`<i class="tag red">All-in</i>`:"")+(players[i]&&players[i].l?`<i class="tag off">${esc(t("lvLeft"))}</i>`:offSeat(i)?`<i class="tag off">${esc(t("offline"))}</i>`:"");
 const list=[...H.inHand,...players.map((_,i)=>i).filter(i=>!inH(i)&&leftShow(i))]; /* verlassene Plätze bleiben während der Frist sichtbar */
 const pv=H.stage==="done"?0:pot(),ps=chips(pv);
 $("table").innerHTML=`<div class="potline"><div class="potbox">`+["tl","tr","bl","br"].map(c=>`<svg class="pcn ${c}" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M7 0l7 7-7 7-7-7z"/><path class="in" d="M7 4l3 3-3 3-3-3z"/></svg>`).join("")+
  `<div class="pothd"><svg class="orn" viewBox="0 0 44 10" aria-hidden="true" focusable="false"><path d="M0 5h33" stroke="url(#pom)" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M6 1.6h20M6 8.4h20" stroke="url(#pog)" stroke-width="1" fill="none"/><path d="M39 0l4.5 5-4.5 5-4.5-5z"/><defs><linearGradient id="pog"><stop offset="0" stop-color="#e8b84a" stop-opacity="0"/><stop offset="1" stop-color="#e8b84a"/></linearGradient><linearGradient id="pom" gradientUnits="userSpaceOnUse" x1="0" x2="33"><stop offset="0" stop-color="#e8b84a" stop-opacity="0"/><stop offset="1" stop-color="#e8b84a"/></linearGradient></defs></svg><span>${t("pot")}</span><svg class="orn r" viewBox="0 0 44 10" aria-hidden="true" focusable="false"><path d="M0 5h33" stroke="url(#pom)" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M6 1.6h20M6 8.4h20" stroke="url(#pog)" stroke-width="1" fill="none"/><path d="M39 0l4.5 5-4.5 5-4.5-5z"/></svg></div><b style="--len:${Math.max(3,ps.length)}">${ps}</b>${potStack(potChips(pv))}</div></div><div class="seats">`+
  list.map(i=>`<div class="seat${i===H.turn?" turn":""}${H.stage==="done"&&H.won&&H.won[i]>0?" won":""}${H.folded[i]||!inH(i)?" out":""}${offSeat(i)||leftShow(i)?" off":""}" data-i="${i}">${avOf(i,"bu")}<div class="plate"><span class="nm">${esc(pName(i))}</span><span class="sv">${tag(i)}<b>${chips(G.stack[i])}</b>${H.bet[i]&&H.stage==="bet"?`<small>+${chips(H.bet[i])}</small>`:""}</span></div></div>`).join("")+`</div>`; /* Brustbild steht direkt auf dem Namensschild */
 potFx();flyChips();
}
function renderResult(){
 const fresh=resSeen!==H.id;resSeen=H.id; /* Gewinnerzeilen gleiten nur beim ersten Zeichnen herein, nicht bei jedem neuen Stand */
 const rows=[...H.inHand].sort((a,b)=>(H.folded[a]-H.folded[b])||(dist(H.guess[a])-dist(H.guess[b])));
 $("result").innerHTML=`<div class="label">${t("showdown")}</div><p class="rnote">${esc(H.note)}</p>`+rows.map(i=>{
  const d=dist(H.guess[i]),g=H.guess[i];
  return `<div data-i="${i}" class="rrow${H.folded[i]?" out":""}${H.won&&H.won[i]?" win":""}${fresh&&H.won&&H.won[i]?" fresh":""}">${avOf(i,"sm")}<span class="nm">${esc(pName(i))}</span>`+
  `<span class="gv">${esc(showVal(g))}</span><small>${H.folded[i]?t("folded"):d===0?t("exact"):isFinite(d)?esc(t("off2")+" "+fmt(d)):""}</small>`+
  `<b>${H.won&&H.won[i]?"+"+chips(H.won[i]):""}</b></div>`}).join("")+fbBtnHtml(fbQKey());
 $("result").classList.remove("hidden");
 if(fresh){winFx();if(G&&H.won&&Object.values(H.won).reduce((a,b)=>a+b,0)>=DECO_POT*avgChips(0))decoRain(false)} /* großer Pot: Regen am Rand, einmal je Hand */
 tutSync(); /* Ergebniszeilen stehen jetzt: Blase neu platzieren */
}
const roundTotal=()=>rounds?Math.min(rounds,Q.length):0; /* 0 = unbegrenzt */
function gameOver(ahead){const s=seats();return qi+(ahead||0)>=(roundTotal()||Q.length)||s.length<2||!s.some(i=>!isBot(i))}
/* Raum: hat nur noch ein Platz Chips oder kein Mensch mehr (Verlassen, Rauswurf, Wegbleiben, pleite), endet das Spiel von selbst, ohne „Nächste Frage“.
   Nur zwischen den Händen: intro (noch nichts gesetzt) sofort, done (Pot schon beim Übrigen) nach kurzer Pause zum Lesen. Bots zählen wie in gameOver mit:
   ein Mensch mit Bots spielt weiter. Endabrechnung über endGame/cashOut (G.paid) bzw. pub „end“ bei den Gästen, also genau einmal. */
let lastT=0;
const lastOver=()=>!!(room&&room.host&&started&&G&&H&&!tut&&(H.stage==="done"||H.stage==="intro"))&&(s=>s.length<2||!s.some(i=>!isBot(i)))(seats());
function lastCheck(){
 clearTimeout(lastT);if(!lastOver())return;const id=H.id;
 lastT=setTimeout(()=>{if(H&&H.id===id&&lastOver()){toast(t("lastEnd"),4000);endGame()}},H.stage==="done"?3000:300);
}
function nextDealer(){return nextSeat(dealer,i=>G.stack[i]>0)}
function renderPlay(){
 renderTable();
 const r=phase+1,last=gameOver(1);
 if(H.stage==="intro")bar(t("guessIntro"),t("enterGuesses"));
 else if(H.stage==="bet"){
  const i=H.turn,toCall=H.cur-H.bet[i],st=G.stack[i];
  if(isRemote(i)){bar(t("botThinks")(pName(i)),"");if(offSeat(i))setTimeout(awayTick,400);return} /* abwesend: Gastgeber-Handy handelt für ihn */
  if(isBot(i)){bar(t("botThinks")(pName(i)),"");$("acts").classList.add("hidden");$("peekBtn").classList.add("hidden");tut?tutBot():botTurn();return}
  bar(`${t("turn")(pName(i))} · ${t("round")(r)}`,"");
  $("callBtn").textContent=toCall<=0?t("check"):toCall>=st?`${t("allin")} ${chips(st)}`:t("call")(chips(toCall));
  $("raiseBtn").textContent=H.cur>0?t("raise"):t("bet");
  $("raiseBtn").disabled=st<=toCall||!!tut&&(phase===0||phase===2); /* Tutorial: je Runde nur der Zug, der gerade erklärt wird (Aussteigen erst in der letzten) */
  $("foldBtn").disabled=!!tut&&phase<3;$("callBtn").disabled=!!tut&&phase===1;
  renderRaise();
 }
 else if(H.stage==="reveal"){
  bar(t("roundDone")(r),"");
 }
 else if(H.stage==="wait")bar(t("waitGuess")(missingGuess().map(pName).join(", ")),"");
 else if(H.stage==="busy")bar("…","");
 else{ /* nächste Frage: am Handy wissen, wer als Erster schätzt (nur wenn mehrere Menschen am Handy sitzen) */
  const g=room?[]:guessOrder(nextDealer());
  bar(H.note,tut?t("tutFinish"):last?t("endGame"):g.length>1?t("nextTo")(pName(g[0])):t("next"))}
}
function raiseBounds(){const i=H.turn,max=H.bet[i]+G.stack[i];return{min:Math.min(H.cur+H.minR,max),max}}
function renderRaise(){
 const{min,max}=raiseBounds();raiseTo=Math.max(min,Math.min(raiseTo,max));
 $("rzVal").textContent=raiseTo>=max?`${t("allin")} ${chips(max)}`:t("raiseTo")(chips(raiseTo));
 $("rzMinus").disabled=raiseTo<=min;$("rzPlus").disabled=raiseTo>=max;$("rzAll").disabled=!!tut; /* Tutorial: kein All-in, damit alle Runden drankommen */
}

/* ---------- Info-Bubble zur Frage („Wusstest du?“) ----------
   Zeigt das Feld n der Frage bei der Auflösung (Solo, Raum bei allen Spielern, Challenge). Fehlt n: nichts. Steht im Fluss unter der Antwortkarte (verdeckt nichts),
   schließt sich nach Lesedauer, per Tippen, Schließen-Knopf, Escape oder mit „Weiter“. Nur Darstellung: kein Netz, kein Einfluss auf Takt, Weiter oder Bots. */
let infoT=null,infoHost=null;
function infoHide(){clearTimeout(infoT);infoT=null;if(infoHost){infoHost.innerHTML="";infoHost=null}}
function infoArm(ms){clearTimeout(infoT);infoT=setTimeout(()=>{const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)){infoArm(1500);return}infoHide()},ms)} /* wer gerade tippt, wird nicht gestört */
function infoShow(id,n){
 infoHide();const h=$(id);n=typeof n==="string"?n.trim():"";if(!h||!n||tut)return false; /* Tutorial: eigene Führung, keine zweite Sprechblase */
 h.innerHTML=`<div class="infob"><div><b class="infoh">${esc(t("info"))}</b><p>${esc(n)}</p></div><button type="button" class="infox" aria-label="${esc(t("adClose"))}">×</button></div>`;
 infoHost=h;const b=h.firstChild;
 b.addEventListener("pointerenter",()=>clearTimeout(infoT));b.addEventListener("pointerleave",()=>infoArm(3000));
 b.addEventListener("focusin",()=>clearTimeout(infoT));b.addEventListener("focusout",()=>infoArm(3000));
 infoArm(Math.min(15000,Math.max(6000,3000+n.length*70)));return true /* Lesedauer: 6 bis 15 s */
}

/* ---------- Ablauf ---------- */
function toPlay(){
 stopTimer();clearTimeout(autoT);show("play");phase=0;newHand();
 if(tut)tutFix();
 const q=Q[order[qi]];
 $("qCount").innerHTML=esc(t("qCount")(qi+1,roundTotal())).replace(/(\d+)/g,"<b>$1</b>");
 $("qText").textContent=q.q;
 $("result").classList.add("hidden");
 buildSlots(q);
 renderPlay();
 if(room&&!H.order.length)afterGuesses(); /* Raum ohne Mensch am Gastgeber-Handy: gleich zu den Schätzungen der anderen Handys */
}
const BK='<svg class="bk" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M12 6l6 6-6 6-6-6Z" fill="currentColor" opacity=".55"/></svg>'; /* Kartenrückseite: kleine Raute, selbst gezeichnet */
function flipSlot(s){ /* Tipp aufdecken: .open setzt den Endstand, .flipping spielt einmal Drehung und Glanz ab (nur für frisch aufgedeckte Karten) */
 if(!s||s.classList.contains("open"))return false;
 s.classList.add("open");
 if(!document.hidden){clearTimeout(s._ft);s.classList.add("flipping");s._ft=setTimeout(()=>s.classList.remove("flipping"),1000)}
 return true}
function buildSlots(q){
 infoHide();
 $("slots").innerHTML=q.h.map((h,i)=>`<div class="slot" id="s${i}"><div class="flip"><div class="face back" aria-hidden="true">${BK}<span>${t("hint")} ${i+1}</span></div><div class="face front card"><span class="pip">${["♥","♦","♣"][i]}</span><div class="label">${t("hint")} ${i+1}</div><div class="t">${esc(h)}</div></div></div></div>`).join("")+
  `<div class="slot answer" id="s3"><div class="flip"><div class="face back" aria-hidden="true">${BK}<span>${t("answer")}</span></div><div class="face front card"><span class="pip">★</span><div class="label">${t("answer")}</div><div class="big">${esc(q.a)}</div></div></div></div>`;
}
function guessHand(){const p=H.order[H.gi];if(H.gi===0){toGuess();return} /* wer das Handy gerade hält, schätzt zuerst (der Knopf nach der letzten Frage nennt ihn) */handScreen(p,t("guessText"),t("iAm")(pName(p)),t("guessOf")(H.gi+1,H.order.length))}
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
 H.guess[H.order[H.gi]]=v;if(room&&room.host&&G&&H.order[H.gi]===G.own){const h=H.id;room.F.set(R("guess/"+room.uid),{h,v}).then(()=>room&&room.F.set(R("in/"+room.uid),h)).catch(()=>{})} /* eigener Platz: wie ein Gast hinterlegen, damit ein neuer Gastgeber sie beim Showdown lesen kann */$("gIn").value="";$("gIn").blur();sfx.lock();haptic.tap();H.gi++;
 if(H.gi<H.order.length){guessHand();return}
 show("play");afterGuesses();
}
function open(i){const s=$("s"+i);flipSlot(s);popSlot(s);setTimeout(()=>s.scrollIntoView({behavior:"smooth",block:"center"}),120)}
function endGame(){
 stopTimer();awake.off();const c0=coinNow();if(!(room&&room.host&&room.conn===false))cashOut();started=false;show("end");
 endView();endBank(coinNow()-c0);bar("",t("rematch"));
}
function rematch(){ /* Revanche: gleiche Spieler und Einstellungen, neue Partie. Läuft über die Spielerliste (Raum: Gegangene und Gekickte fallen dort heraus) und den normalen Start:
   Startchips genau einmal, Gäste zahlen wie bei jedem Start. Klappt der Start nicht (zu wenige Spieler, Bank leer), steht der Grund in der Spielerliste. */
 lvGuard=Date.now()+600;toSetup();if(screen==="setup")newGame()} /* lvGuard: ein Doppeltipp startet nicht gleich die Schätzungen */
/* ---------- Spielstatistik (nur mitzählen, ändert keine Spielrechnung) ----------
   G.st je Platz: r gewonnene Runden, w gewonnene / l verlorene Holds (Saldo je Hand: Gewinn minus eigener Einsatz), p größter gewonnener Pot,
   d Summe der Abweichungen in % vom Antwortwert (je Hand höchstens 100), n Zahl der Schätzungen, f Folds. Solo und Gastgeber zählen, Gäste lesen pub.gs.
   Runde und Pot zählen nur echten Gewinn: der Überhang eines All-ins, den niemand mitgehen konnte, kommt in settle an den Setzer zurück und ist kein Gewinn.
   Abbruchgebühr beim Verlassen zählt als verloren (seatOut), so gilt gewonnen − verloren = Endstand − Start auch für Gegangene. */
const ST0=()=>({r:0,w:0,l:0,p:0,d:0,n:0,f:0});
function stFill(){if(!Array.isArray(G.st))G.st=[];for(let i=0;i<players.length;i++)G.st[i]=Object.assign(ST0(),G.st[i])} /* lückenlos, sonst macht Firebase aus der Liste ein Objekt mit Löchern */
function stTrack(){
 if(!G||tut)return;stFill();
 const back=i=>{if(!live(i))return 0;const o=Math.max(0,...H.inHand.filter(j=>j!==i).map(j=>H.total[j]||0));return Math.max(0,(H.total[i]||0)-o)}; /* Rückgabe: über dem höchsten Einsatz der anderen */
 H.inHand.forEach(i=>{const s=G.st[i],won=(H.won&&H.won[i])||0,net=won-(H.total[i]||0),g=H.guess[i],pot=won-Math.min(won,back(i));
  if(pot>0){s.r++;s.p=Math.max(s.p,pot)}if(net>0)s.w+=net;else s.l-=net;if(H.folded[i])s.f++;
  if(g!=null&&H.ans){const ref=Math.max(Math.abs(H.ans.lo),Math.abs(H.ans.hi),1);s.d=Math.round((s.d+Math.min(100,dist(g)/ref*100))*10)/10;s.n++}});
}
/* ---------- Endbildschirm „Spiel vorbei“ ----------
   Podest (Platz 1–3, Anordnung 2 – 1 – 3), Liste aller Plätze mit Endstand, ± gegenüber dem Start und Statistik, Auszeichnungen, Bank-Zähler.
   Solo/Gastgeber aus G, Gast aus pub (stack, gs, gg, sc), daher auf allen Handys gleich. Nur Anzeige: die Gutschrift bleibt bei cashOut bzw. guestBank. */
let endKey="",endRaf=0,endTo=0;
const avatarBrust=(i,px)=>`<span class="brust" style="--s:${px}px" aria-hidden="true">${avOf(i,"brust")}</span>`; /* Brustbild-Platzhalter: der neue Avatar-Stil (avatar-stile.html) wird nur hier getauscht */
const CROWN='<svg class="crown" viewBox="0 0 48 30" aria-hidden="true" focusable="false"><path d="M5 26 3 7l11 8 10-12 10 12 11-8-2 19z"/><path class="cb" d="M5 25h38v4H5z"/><circle cx="3" cy="6.500" r="2.500"/><circle cx="24" cy="3" r="2.500"/><circle cx="45" cy="6.500" r="2.500"/><circle class="gem" cx="24" cy="17.500" r="3.200"/><circle class="gem b" cx="13" cy="20" r="2"/><circle class="gem b" cx="35" cy="20" r="2"/></svg>';
const MEDAL='<svg class="medal" viewBox="0 0 30 30" aria-hidden="true" focusable="false"><path d="M8 1h5.500l3.500 9h-5.500z" fill="#d4312c"/><path d="M22 1h-5.500l-3.500 9h5.500z" fill="#2f6fd6"/><circle cx="15" cy="19.500" r="9" fill="#e8b84a" stroke="#7a5a17" stroke-width="1.200"/><path d="M15 14.200l1.600 3.300 3.600.5-2.600 2.500.6 3.600-3.200-1.700-3.200 1.700.6-3.600-2.600-2.500 3.600-.5z" fill="#fff7df"/></svg>';
const coinNow=()=>{const v=load("hhc-coins",coins);return v&&typeof v.c==="number"?v.c:0};
const signH=d=>(d>0?"+":d<0?"−":"±")+hold(Math.abs(d)); /* Vorzeichen immer sichtbar, Farbe nur zusätzlich */
function endView(P){
 const pl=players,sc=P?(P.sc||startChips):startChips,src=P?arr(P.gs):(G&&G.st)||[],stOf=i=>Object.assign(ST0(),src[i]||{});
 const val=i=>pl[i]&&pl[i].l&&typeof pl[i].z==="number"?pl[i].z:(G.stack[i]||0); /* verlassen: der mitgenommene Rest */
 const rank=pl.map((_,i)=>i).sort((a,b)=>val(b)-val(a)||a-b),place=i=>1+rank.filter(j=>val(j)>val(i)).length,top=rank.filter(i=>place(i)===1);
 const diff=i=>val(i)-sc,dcl=d=>d>0?"up":d<0?"dn":"ev";
 endKey=(P?P.gg||0:G.id)+"|"+G.stack.join(",");
 $("winner").textContent=top.length>1?t("tie")(top.map(pName).join(", ")):t("winner")(pName(rank[0]));
 const pod=rank.slice(0,3),vis=pod.length===2?[1,0]:[1,0,2]; /* Bildschirm-Reihenfolge 2 – 1 – 3, vorgelesen wird nach Platz. Bewusst einfach: höchstens drei Stufen, bei Gleichstand an der Grenze (1., 2., 3., 3.) steht der weitere Dritte nur in der Liste */
 $("podium").innerHTML=pod.map((i,k)=>{const p=place(i);return `<li class="pod pl${Math.min(p,3)}" style="order:${vis.indexOf(k)}"><div class="podav">${p===1?`<i class="glow" aria-hidden="true"></i>${CROWN}`:""}${avatarBrust(i,p===1?104:78)}</div>`+
  `<span class="vh">${esc(t("endPlaceSr")(p))}:</span><span class="nm">${esc(pName(i))}</span><b class="v">${hold(val(i))}</b><small class="d ${dcl(diff(i))}">${signH(diff(i))}</small><div class="step" aria-hidden="true">${t("endPlace")(p)}</div></li>`}).join("");
 $("ranking").innerHTML=rank.map(i=>{const s=stOf(i),p=place(i),d=diff(i),it=(k,v)=>`<span>${esc(t(k))} <b>${v}</b></span>`;
  return `<li><span class="rk" aria-hidden="true">${t("endPlace")(p)}</span><span class="vh">${esc(t("endPlaceSr")(p))}:</span>${avOf(i,"sm")}<div class="rn"><span class="nm">${esc(pName(i))}${pl[i]&&pl[i].l?` <i class="tag off">${esc(t("lvLeft"))}</i>`:""}</span>`+
   `<small class="sts">${it("stRounds",s.r)}${it("stPot",s.p?hold(s.p):"–")}${it("stAcc",s.n?t("pct")(s.d/s.n):"–")}${it("stFolds",s.f)}${it("stHolds",`${s.w?"+"+chips(s.w):"0"} / ${s.l?"−"+chips(s.l):"0"}`)}</small></div>`+
   `<div class="rv"><b>${hold(val(i))}</b><small class="d ${dcl(d)}">${signH(d)}</small></div></li>`}).join("");
 const aw=(k,sc0,lo,txt)=>{const c=rank.filter(i=>sc0(i)!=null);if(!c.length)return "";const b=c.map(sc0).reduce((m,x)=>lo?Math.min(m,x):Math.max(m,x)),w=c.filter(i=>sc0(i)===b);
  if(c.length>1&&w.length===c.length)return ""; /* alle gleich: niemand sticht heraus, keine Auszeichnung */
  return `<li>${MEDAL}<span><b>${esc(t(k))}</b> ${esc(w.map(pName).join(" & "))} · ${esc(txt(b))}</span></li>`};
 const al=aw("awPot",i=>stOf(i).p||null,false,hold)+aw("awAcc",i=>{const s=stOf(i);return s.n?Math.round(s.d/s.n):null},true,x=>t("awAccV")(t("pct")(x)))+aw("awFold",i=>stOf(i).f||null,false,String);
 $("awards").innerHTML=al?`<p class="label">${esc(t("awTitle"))}</p><ul>${al}</ul>`:"";$("awards").classList.toggle("hidden",!al);
 const e=$("end");e.classList.remove("fresh");if(!RM()){void e.offsetWidth;e.classList.add("fresh");setTimeout(endFx,700)} /* Aufbau einmal je Spielende */
}
function endFx(){ /* Gewinner-Konfetti: Streifen und kleine Chips springen über Platz 1 auf und fallen (nur transform/opacity, ca. 2 s) */
 if(RM()||document.hidden||screen!=="end")return;
 decoStop();decoRain(true); /* Sieg: Regen in den Rändern (ein Regen vom letzten Pot weicht) */
 document.querySelectorAll("#podium .pl1 .podav").forEach(h=>{for(let k=0;k<18;k++){const d=document.createElement("i");d.className="cf c"+(k%4);d.setAttribute("aria-hidden","true");h.appendChild(d);
  const a=k/18*Math.PI*2,r=55+(k*37%60),dx=Math.cos(a)*r,dy=Math.sin(a)*r*.55-45;
  fxRun(d,[{transform:"translate(-50%,-50%) scale(.3)",opacity:0},{transform:`translate(calc(-50% + ${dx*.7}px),calc(-50% + ${dy*.7}px)) scale(1) rotate(${k*40}deg)`,opacity:1,offset:.3},
   {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+95}px)) scale(.8) rotate(${k*80}deg)`,opacity:0}],{duration:1500,delay:k*28,easing:"cubic-bezier(.2,.7,.3,1)"})}});
}
function endBank(cr){ /* Bank-Zähler: zählt die eben gutgeschriebenen Holds sichtbar hoch (nur Anzeige, der Stand ist schon gebucht); Bewegung reduziert: sofort der Endwert */
 cancelAnimationFrame(endRaf);clearTimeout(endTo);const to=coinNow(),from=to-Math.max(0,cr||0);
 $("endBank").innerHTML=`<span aria-hidden="true">${esc(t("endBank"))}</span> <b id="endBankN" aria-hidden="true">${chips(from)}</b> <i aria-hidden="true">${CUR.sym}</i>${cr>0?` <small class="d up" aria-hidden="true">+${hold(cr)}</small>`:""}<span class="vh">${esc(t("endBank"))}: ${hold(to)}${cr>0?" (+"+hold(cr)+")":""}</span>`;
 const el=$("endBankN"),done=()=>{cancelAnimationFrame(endRaf);el.textContent=chips(to)};
 if(!(cr>0)||RM()||document.hidden){done();return}
 const D=Math.min(1400,600+cr/4),t0=performance.now()+1300; /* erst nach dem Podest */
 const step=n=>{const k=Math.max(0,Math.min(1,(n-t0)/D));el.textContent=chips(Math.round(from+(to-from)*(1-Math.pow(1-k,3))));if(k<1)endRaf=requestAnimationFrame(step)};
 endRaf=requestAnimationFrame(step);endTo=setTimeout(done,1300+D+200); /* hält der Browser die Frames an: trotzdem der echte Stand */
}
function nextQuestion(){
 qi++;
 if(gameOver()){endGame();return}
 dealer=nextDealer();toPlay();
}
function newGame(){
 if(players.length<2){bar(t("need2"),t("start"));$("nameIn").focus();return}
 if(!players.some(p=>!p.b)){bar(t("needHuman"),t("start"));$("nameIn").focus();return}
 const poor=players.filter(p=>p.r&&remoteSnap[p.r]&&typeof remoteSnap[p.r].c==="number"&&remoteSnap[p.r].c<startChips).map(p=>p.n);
 if(poor.length){bar(t("lowCoins")(poor.join(", ")),t("start"));return}
 const own=players.findIndex(p=>!p.b&&!p.r);
 if(own>=0&&!coinPay(startChips)){bar(t("noCoins")(),t("start"));renderCoins();return}
 Q=pool();order=shuffle(Q.map((_,i)=>i));qi=0;dealer=Math.max(0,players.findIndex(p=>!p.b));started=true;
 G={id:Date.now(),stack:players.map(()=>startChips),own,paid:own>=0,st:players.map(ST0)};H=null;awake.on();toPlay();
}
function cashOut(){if(client())return;store("hhc-game",null);if(G&&G.paid){G.paid=false;coinAdd(G.stack[G.own]||0)}} /* Endstand des eigenen Spielers zurück in die Bank; gemerkter Raum-Spielstand weg */
const invalidate=()=>{if(started)cashOut();if(!client())store("hhc-game",null);started=false;order=[];H=null};
/* ---------- Spiel verlassen ----------
   Bausteine (der Raum nutzt dieselben): leaveFee(x) Gebühr, leaveInfo() Stand jetzt {own,x,mid,fee,z}, leaveAsk(opener,onOk) Bestätigungsfenster (onOk(info) läuft höchstens einmal),
   leaveCash(info) Gutschrift über cashOut, leaveGame(info) Solo-Ablauf, Knopf #lvBtn (leaveOk), Fenster #lvWin, Aussteigen außer der Reihe: act("fold",0,platz).
   „Zwischen zwei Händen“ = keine Hand offen, Tipps noch nicht angesehen (stage intro, noch nichts gesetzt) oder Hand abgerechnet (stage done). Alles andere = mitten in der Hand. */
const leaveFee=x=>x>0?Math.ceil(x/10):0; /* 10 % aufgerundet, ganzzahlig gerechnet (x*0,1 ergibt bei 30 sonst 4); bei 0 keine Gebühr */
const hold=n=>chips(n)+" "+CUR.sym;
const leaveOk=()=>!tut&&started&&!!G&&(screen==="play"||!!room&&screen==="guess")&&!!H&& /* Raum: auch beim Schätzen, damit niemand festhängt */(!room?G.own>=0&&!!G.paid:room.host?G.own>=0&&!!G.paid&&!room.hl:roomLeaveOk()); /* Raum: siehe „Spiel verlassen im Raum“ */
function leaveInfo(){
 const own=client()?room.me:G?G.own:-1,x=own>=0?Math.max(0,G.stack[own]||0):0,mid=!!H&&H.stage!=="intro"&&H.stage!=="done",fee=mid?leaveFee(x):0;
 return{own,x,mid,fee,z:x-fee}}
function leaveCash(info){ /* Gebühr vom eigenen Stand abziehen, den Rest über den normalen Weg der Endabrechnung genau einmal in die Bank (G.paid verhindert ein zweites Mal) */
 if(!G||!G.paid||info.own<0)return;G.stack[info.own]=info.z;cashOut()}
var lvS=null,lvGuard=0;
function leaveText(i){$("lvText").textContent=(i.mid?(i.x>0?t("lvMid")(hold(i.x),hold(i.fee),hold(i.z)):t("lvMid0")):(i.x>0?t("lvFree")(hold(i.x)):t("lvFree0")))+(room?" "+t(!room.host?"lvRoom":leaveOthers()?"lvHost":"lvHostEnd"):"")}
function leaveAsk(opener,onOk){
 if(lvS)return;const i=leaveInfo();lvS={op:opener,ok:onOk,key:i.mid+"|"+i.x};
 leaveText(i);$("lvWin").classList.remove("hidden");$("lvNo").focus();
}
function leaveRefresh(){ /* Bots spielen hinter dem Fenster weiter: Text immer auf dem aktuellen Stand, Fenster zu, wenn Verlassen nicht mehr geht */
 if(!lvS)return;if(!leaveOk()){leaveClose();return}
 const i=leaveInfo();lvS.key=i.mid+"|"+i.x;leaveText(i)}
function leaveClose(){
 if(!lvS)return;const op=lvS.op;lvS=null;$("lvWin").classList.add("hidden");
 if(op&&document.contains(op)&&!op.classList.contains("hidden"))op.focus();
}
function leaveConfirm(){
 const s=lvS;if(!s)return;const i=leaveInfo();
 if(!leaveOk()){leaveClose();return}
 if(s.key!==i.mid+"|"+i.x){s.key=i.mid+"|"+i.x;leaveText(i);toast(t("lvChanged"),2600);return} /* Stand hat sich geändert: erst neu lesen */
 lvGuard=Date.now()+700;leaveClose();s.ok(i); /* Schutz: ein zweiter Tipp eines Doppeltipps landet nicht auf dem Bildschirm dahinter */
}
function leaveGame(info){ /* Solo: mitten in der Hand zuerst aussteigen (normaler Fold-Weg, Pot bleibt), dann Rest in die Bank, zurück zum Start */
 if(!leaveOk())return;
 if(info.mid&&H.inHand.includes(info.own)&&!H.folded[info.own])act("fold",0,info.own);
 stopTimer();clearTimeout(autoT);clearTimeout(botTimer);peeking=false;raising=false;
 leaveCash(info);started=false;order=[];H=null;awake.off();
 toSetup();toast(t("lvDone")(info.z>0?hold(info.z):""),3000);
}
["lvBtn","lvBtnG"].forEach(id=>$(id).addEventListener("click",e=>leaveAsk(e.currentTarget,i=>!room?leaveGame(i):room.host?hostLeave(i):guestLeave(i)))); /* lvBtnG: derselbe Knopf im Schätz-Bildschirm (nur Raum) */
$("endNew").addEventListener("click",()=>{if(screen==="end"&&!client())toSetup()}); /* „Neues Spiel“: zurück zur Spielerliste (Raum bleibt offen) */
$("endClose").addEventListener("click",()=>{if(room&&room.host&&screen==="end"){closeRoom();toSetup()}}); /* Endstand am Gastgeber-Handy: Raum gleich schließen */
$("lvYes").addEventListener("click",leaveConfirm);
$("lvNo").addEventListener("click",leaveClose);
$("lvWin").addEventListener("mousedown",e=>{if(!e.target.closest("button"))e.preventDefault()});
$("lvWin").addEventListener("click",e=>{if(e.target===$("lvWin"))leaveClose()});
document.addEventListener("click",e=>{if(Date.now()<lvGuard){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener("keydown",e=>{if(!lvS)return;if(e.key==="Escape"){e.preventDefault();leaveClose()}else if(e.key==="Tab"){ /* Fokus bleibt im Fenster (zwei Knöpfe) */
 const f=[$("lvNo"),$("lvYes")],a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[1].focus()}else if(!e.shiftKey&&a!==f[0]){e.preventDefault();f[0].focus()}}});

/* ---------- Tutorial ----------
   Übungsrunde gegen zwei Bots mit Erklärblasen. Läuft auf dem normalen Spieltisch, aber mit eigenem Zustand: der normale Stand (Spieler, Spiel, Fragen,
   Einstellungen) wird gemerkt und am Ende zurückgesetzt. G.own = -1 und G.paid = false: die Bank wird weder belastet noch gutgeschrieben, nichts wird
   gespeichert oder an Firebase geschickt. hhc-tut = gesehen oder übersprungen. Bewusst einfach: die Bots gehen immer nur mit, und die Blasen kommen aus dem
   Spielzustand (Bildschirm, Phase, Zug), nicht aus einem Skript. */
const TUTORDER=["q","guess","bet1","tips","raise","rz","check","fold","result"];
const TUTEL={q:"#qText",guess:"#gIn",bet1:"#callBtn",tips:"#s0",raise:"#raiseBtn",rz:"#rz",check:"#callBtn",fold:"#foldBtn",result:"#result"};
function tutStart(){
 if(tut||room)return;
 tut={snap:{players,G,H,Q,order,qi,dealer,phase,started,startChips,rounds,timerSec,raiseTo},seen:{},cur:null,el:null};
 stopTimer();clearTimeout(autoT);clearTimeout(botTimer);
 players=[{n:t("tutYou"),b:0},{n:"Ada",b:1},{n:"Bruno",b:1}];
 startChips=1000;rounds=1;timerSec=0;Q=[{id:"tut",lang,category:"science",difficulty:1,...t("tutQ")}];order=[0];qi=0;dealer=0;phase=0;
 G={id:Date.now(),stack:[1000,1000,1000],own:-1,paid:false};H=null;snd=null;fx=null;raising=false;
 toPlay();
}
function tutFix(){H.guess[1]=180;H.guess[2]=240} /* feste Bot-Schätzungen (Antwort 206), damit der Ausgang nicht von Zufall abhängt */
function tutEnd(){
 if(!tut)return;const s=tut.snap;tut=null;
 clearTimeout(botTimer);clearTimeout(autoT);stopTimer();peeking=false;raising=false;
 ({players,G,H,Q,order,qi,dealer,phase,started,startChips,rounds,timerSec,raiseTo}=s);
 ["foldBtn","callBtn","raiseBtn","rzAll"].forEach(id=>$(id).disabled=false);
 snd=null;fx=null;store("hhc-tut",1);tutSync();toSetup();
}
const tutBubOn=()=>!!tut&&!$("tutBub").classList.contains("hidden");
function tutBot(){ /* Tutorial-Bots: gehen immer mit (oder schieben); solange eine Blase offen ist, warten sie */
 clearTimeout(botTimer);const me=H.turn;
 const go=()=>{if(!tut||!H||H.stage!=="bet"||H.turn!==me)return;if(tutBubOn()){botTimer=setTimeout(go,300);return}act("call")};
 botTimer=setTimeout(go,900);
}
function tutStep(){ /* welche Blase passt zum Spielzustand? */
 if(screen==="guess")return"guess";
 if(screen!=="play"||!H)return null;
 if(H.stage==="intro")return"q";
 if(H.stage==="done")return"result";
 if(H.stage!=="bet")return null;
 if(phase===1&&!tut.seen.tips)return"tips";
 if(H.turn<0||isBot(H.turn))return null;
 if(raising)return"rz";
 return["bet1","raise","check","fold"][phase]||null;
}
function tutSync(){
 const b=$("tutBub"),k=tut?tutStep():null;
 document.querySelectorAll(".tutHl").forEach(e=>e.classList.remove("tutHl"));
 if(!k||tut.seen[k]){b.classList.add("hidden");if(tut)tut.cur=null;return}
 if(tut.cur!==k){tut.cur=k;const n=t("tutNo")(TUTORDER.indexOf(k)+1,TUTORDER.length),x=t("tut")[k];
  $("tutN").textContent=n;$("tutTxt").textContent=x;$("tutNext").textContent=t(k==="result"?"tutDone":"tutNext");$("tutLive").textContent=n+": "+x}
 tut.el=TUTEL[k];b.classList.remove("hidden");
 const el=document.querySelector(tut.el);if(el)el.classList.add("tutHl");
 tutPlace();
}
function tutPlace(){ /* Blase an das Ziel setzen: unter oder über das Ziel, nie darüber; bei Zielen in der unteren Leiste über die Leiste */
 const b=$("tutBub");if(!tut||!tut.el||b.classList.contains("hidden"))return;
 const el=document.querySelector(tut.el),bar=document.querySelector(".bar");if(!el)return;
 const r=el.getBoundingClientRect(),vw=document.documentElement.clientWidth,bw=Math.min(340,vw-24),barT=bar.getBoundingClientRect().top;
 b.style.width=bw+"px";const h=b.offsetHeight,cx=r.width?r.left+r.width/2:vw/2,left=Math.max(12,Math.min(cx-bw/2,vw-12-bw));
 let top,dn=true;
 if(r.top>=barT-2)top=barT-h-12; /* Ziel in der Leiste */
 else if(barT-r.bottom-12>=h){top=r.bottom+12;dn=false}
 else if(r.top-12>=h+8)top=r.top-h-12;
 else top=barT-h-12;
 if(tut.cur==="result")top=8; /* Ergebnis: Blase oben am Bildschirmrand, damit weder Antwortkarte noch Ergebniszeilen verdeckt werden */
 top=Math.max(8,Math.min(top,barT-h-8));
 b.style.left=left+"px";b.style.top=top+"px";b.classList.toggle("dn",dn);b.classList.toggle("up",!dn);
 b.style.setProperty("--ax",Math.max(22,Math.min(cx-left,bw-22))+"px");
}
$("tutNext").addEventListener("click",()=>{if(!tut||!tut.cur)return;const k=tut.cur;if(k==="result"){tutEnd();return}tut.seen[k]=true;tutSync();if(screen==="guess")$("gIn").focus()});
$("tutExit").addEventListener("click",tutEnd);
$("tutBtn").addEventListener("click",tutStart);
["scroll","resize"].forEach(ev=>addEventListener(ev,()=>{if(tut)tutPlace()},{passive:true}));
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{if(tut)tutPlace()});

/* ---------- Ereignisse ---------- */
$("mainBtn").addEventListener("click",()=>{
 if(tut&&screen==="play"&&H&&H.stage==="done"){tutEnd();return}
 if(screen==="daily"){chalMain();return}
 if(client()){clientMain();return}
 if(!ALL.length&&!tut)return;
 if(screen==="setup"){haptic.tap();if(started&&order.length){awake.on();toPlay()}else newGame();return}
 if(screen==="hand"){haptic.tap();toGuess();return}
 if(screen==="guess"){submitGuess();return}
 if(screen==="end"){rematch();return} /* Hauptknopf auf dem Endstand: Revanche (Gast: clientMain = Raum verlassen) */
 if(H.stage==="intro"){haptic.tap();H.gi=0;H.order.length?guessHand():afterGuesses();return}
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
const peekOn=e=>{if(!H||H.turn<0||isBot(H.turn)||isRemote(H.turn))return;e.preventDefault();peeking=true;const g=client()?(myGuess.h===H.id?myGuess.v:null):H.guess[H.turn];$("phase").textContent=`${pName(H.turn)}: ${showVal(g)}`};
const peekOff=()=>{if(!peeking)return;peeking=false;renderTimer()};
$("peekBtn").addEventListener("pointerdown",peekOn);
["pointerup","pointerleave","pointercancel"].forEach(ev=>$("peekBtn").addEventListener(ev,peekOff));
$("peekBtn").addEventListener("contextmenu",e=>e.preventDefault());
$("skipBtn").addEventListener("click",()=>{order.push(order.splice(qi,1)[0]);toPlay()});
$("menuBtn").addEventListener("click",toSetup);
$("phase").addEventListener("click",()=>{if(!room&&screen==="play"&&H&&H.stage==="bet"&&timerSec)startTimer()});
$("addForm").addEventListener("submit",e=>{
 e.preventDefault();const v=$("nameIn").value.trim();if(!v||players.length>=8)return;
 players.push({n:v,b:0});storeP();$("nameIn").value="";invalidate();renderPlayers();bar("",t("start"));$("nameIn").focus();
});
const BOTNAMES=["Ada","Bruno","Coco","Dax","Edi","Fini","Gus"];
$("botSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||players.length>=8)return;
 const n=BOTNAMES.map(x=>"🤖 "+x).find(x=>!players.some(p=>p.n===x))||"🤖 Bot "+(players.length+1);
 players.push({n,b:+b.dataset.v});storeP();invalidate();renderPlayers();bar("",t("start"));
});
$("players").addEventListener("click",e=>{
 const b=e.target.closest("button[data-i]");if(!b)return;
 invalidate();players.splice(+b.dataset.i,1);storeP();renderPlayers();bar("",t("start"));
});
$("langSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.dataset.v===lang)return;
 lang=b.dataset.v;store("tp-lang",lang);invalidate();toSetup();
});
$("musicSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 musicOn=b.dataset.v==="1";store("hhc-music",musicOn);seg("musicSeg",musicOn?"1":"0");syncVol();sfx.music();
});
$("musicVol").addEventListener("input",e=>{
 musicVol=Math.max(0,Math.min(1,(+e.target.value||0)/100));store("hhc-musicvol",musicVol);syncVol();sfx.music();sfx.musicVol();
});
$("sfxVol").addEventListener("input",e=>{
 sfxVol=Math.max(0,Math.min(1,(+e.target.value||0)/100));store("hhc-sfxvol",sfxVol);syncVol();sfx.sfxVol();
});
$("sfxVol").addEventListener("change",()=>{if(soundOn&&sfxVol>0)sfx.chips(3)}); /* beim Loslassen kurz anspielen */
$("soundSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 soundOn=b.dataset.v==="1";store("hhc-sound",soundOn);seg("soundSeg",soundOn?"1":"0");syncVol();if(soundOn)setTimeout(()=>sfx.chips(3),30);
});
$("timerSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 timerSec=+b.dataset.v;store("hhc-timer",timerSec);seg("timerSeg",String(timerSec));
});
$("roundsSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 rounds=+b.dataset.v;store("hhc-rounds",rounds);seg("roundsSeg",String(rounds));renderCats();schedulePub(); /* gilt auch mitten im Spiel; Gäste im Raum sehen sie über rn */
});
$("chipsSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||+b.dataset.v===startChips)return;
 startChips=+b.dataset.v;store("hhc-chips",startChips);invalidate();applyLang();bar("",t("start"));
});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&started&&screen!=="setup"&&screen!=="end")awake.on()});
if(native&&P.App)P.App.addListener("backButton",()=>{if(client())return;if(screen==="setup")P.App.exitApp();else toSetup()});

/* ---------- Raum-Modus: mehrere Handys über Firebase ----------
   Gastgeber-Handy rechnet alles (Chips, Bots, Reihenfolge) und veröffentlicht unter rooms/CODE/pub einen
   Spielstand ohne Geheimnisse. Mitspieler schreiben nur ihre Schätzung (guess, erst ab Showdown lesbar)
   und ihre Aktion (act, nur für den Gastgeber lesbar). Regeln: database.rules.json im Repo. */
let rxOff=load("hhc-rxoff",false)===true,rxOpen=false,rxCool=0; /* Schnell-Reaktionen: stumm (hhc-rxoff), Leiste offen, Cooldown bis */
let myGame=null,room=null,myGuess={h:0,v:null},fbP=null,pubQ=false,remoteSnap={},lastPub=null,lastHid=0,guessHid=0;
function client(){return !!(room&&!room.host)}
const emu=/[?&]emu\b/.test(location.search);
function fbReady(){return emu||!!window.HH_FIREBASE}
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function fb(){
 if(fbP)return fbP;
 fbP=loadScript("fb.js").then(()=>{
  const F=window.FB,cfg=emu?{apiKey:"demo-key",projectId:"demo-hh",databaseURL:"http://"+location.hostname+":9000?ns=demo-hh-default-rtdb"}:window.HH_FIREBASE;
  const app=F.initializeApp(cfg),auth=F.getAuth(app),db=F.getDatabase(app);
  if(emu){F.connectAuthEmulator(auth,"http://"+location.hostname+":9099",{disableWarnings:true});F.connectDatabaseEmulator(db,location.hostname,9000)}
  return F.signInAnonymously(auth).then(c=>{F.onValue(F.ref(db,".info/connected"),s=>{fbConn=s.val()===true;if(fbConn)fbEver=true}); /* Verbindungszustand für fbOffline */
   return{F,db,uid:c.user.uid}});
 });
 fbP.catch(()=>{fbP=null});
 return fbP;
}
/* Firebase-Fehler einordnen (auch für die spätere Challenge des Tages): fbKind(e) = "off" | "denied" | "other", fbErrMsg(e) = passende Meldung, fbOffline() = jetzt ohne Verbindung.
   Schreibvorgänge scheitern offline nicht, sie warten: darum vor dem Schreiben fbOffline() fragen (navigator.onLine bzw. .info/connected), nicht auf den Fehler warten.
   Bewusst einfach: bis die erste Verbindung stand, zählt nur navigator.onLine (.info/connected ist beim Start kurz false). */
let fbConn=null,fbEver=false;
const fbOffline=()=>navigator.onLine===false||(fbEver&&!fbConn);
function fbKind(e){
 const code=e&&e.code?String(e.code):"",msg=e&&e.message?String(e.message):typeof e==="string"?e:"",x=code+" "+msg;
 if(/permission[_ ]denied/i.test(x))return "denied"; /* Server war erreichbar und hat abgelehnt: SDK-Fehler mit code PERMISSION_DENIED */
 if(/timeout/i.test(x))return fbConn===true?"other":"off"; /* eigene Zeitgrenze: nur ohne Verbindung als offline werten */
 if(fbOffline()||!e||/network|offline|unavailable|disconnect/i.test(x)||(typeof Event!=="undefined"&&e instanceof Event))return "off"; /* kein Fehlerobjekt / fb.js nicht ladbar (Event) = nicht erreichbar */
 return "other";
}
/* Konsole: Fehler, die als fbe*-Meldung erscheinen, mit Vorgang, Pfad und Code (statt UIDs nur der Platzhalter UID, keine persönlichen Daten) */
function fbLog(e,w,p){console.error("[Firebase] "+w+" · Pfad "+p+" · Code "+(e&&e.code?e.code:fbKind(e)==="denied"?"PERMISSION_DENIED":"–")+ /* get() liefert kein e.code, nur die Meldung */" · "+(e&&e.message?String(e.message).slice(0,120):String(e)))}
const fbErrMsg=(e,w,p)=>{if(w)fbLog(e,w,p);return t({off:"fbeOff",denied:"fbeDenied",other:"fbeOther"}[fbKind(e)])}; /* mit w (Vorgang) und p (Pfad): zusätzlich loggen */
const R=(k)=>room.F.ref(room.db,"rooms/"+room.code+(k?"/"+k:""));
const CODECH="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newCode=()=>Array.from({length:5},()=>CODECH[Math.floor(Math.random()*CODECH.length)]).join("");
function mpMsg(m){$("mpMsg").textContent=m||""}
function renderMp(){
 $("mpBox").classList.toggle("hidden",!fbReady());$("tutBtn").classList.toggle("hidden",!!room);chalSync(); /* Tutorial nicht mitten im Raum */
 const on=!!(room&&room.host);
 $("mpIdle").classList.toggle("hidden",on);$("mpOn").classList.toggle("hidden",!on);
 if(on)$("mpCodeShow").textContent=room.code;
 {const v=myLook();$("mpAv").innerHTML=avHtml(v.a,v.f)}
 rxUpdate();
}
/* --- Gastgeber --- */
async function openRoom(code){
 mpMsg(t("mpConn"));
 try{
  const c=await fb();
  if(!code&&fbOffline())throw new Error("offline"); /* sonst wartet das Anlegen offline ewig */
  if(code)await packsP; /* Wiederverbinden: Fragen müssen da sein, um den gemerkten Spielstand herzustellen */
  room={host:true,F:c.F,db:c.db,uid:c.uid,code:code||"",unsub:[],kv:{},banned:{}};
  if(code){const h=await c.F.get(R("host"));if(!h.exists())throw 0;
   if(h.val()!==c.uid){ /* ein anderes Handy hat übernommen: als Mitspieler zurück, gemerkter Stand wird zum Gast-Spiel (Startchips nicht noch einmal) */
    room=null;const s=load("hhc-game",null),ok=s&&s.c===code&&s.G&&s.G.own>=0&&Array.isArray(s.players)&&s.players[s.G.own];
    if(ok&&s.G.paid)store("hhc-mygame",{c:code,g:s.G.id,s:s.G.stack[s.G.own]||0});store("hhc-game",null);
    toast(t("hostOther"),4000);joinRoom(code,ok?s.players[s.G.own].n:load("hhc-myname","")||"?");return}}
  else for(let k=0;;k++){room.code=newCode();
   try{await c.F.set(R(),{host:c.uid,t:c.F.serverTimestamp()});break}catch(e){if(k>4)throw e}}
  store("hhc-room",{c:room.code,h:1});
  if(code)restoreGame(code);else store("hhc-game",null);
  presence();hostListen();
  mpMsg("");renderMp();schedulePub();
 }catch(e){room=null;store("hhc-room",null);mpMsg(code?"":fbErrMsg(e,"Raum anlegen","rooms/<neuer Code>"));
  if(code){const s=load("hhc-game",null);store("hhc-game",null);if(s&&s.c===code&&s.G&&s.G.paid)coinAdd(s.G.stack[s.G.own]||0)} /* Raum weg: letzter eigener Stand zurück in die Bank, normaler Start */
  renderMp()}
}
/* Gastgeber-Spielstand lokal merken (hhc-game), damit ein Neuladen das Spiel nicht beendet. Fragen als id|lang, Rest wie im Speicher. */
function saveGame(){
 if(!room||!room.host)return;if(!started||!G){store("hhc-game",null);return}
 store("hhc-game",{c:room.code,players,G,H,qs:Q.map(x=>x.id+"|"+x.lang),order,qi,dealer,phase,sc:startChips,rn:rounds,ban:room.banned});
}
function restoreGame(code){
 const s=load("hhc-game",null);if(!s||s.c!==code||!s.G||!Array.isArray(s.qs))return;
 const by={};ALL.forEach(x=>by[x.id+"|"+x.lang]=x);const q=s.qs.map(k=>by[k]);
 if(!q.length||q.some(x=>!x)||!q[s.order[s.qi]]){if(s.G.paid)coinAdd(s.G.stack[s.G.own]||0);store("hhc-game",null);return} /* Fragen fehlen: Stand zurück in die Bank */
 Q=q;order=s.order;qi=s.qi;dealer=s.dealer;phase=s.phase||0;players=s.players;G=s.G;H=s.H;startChips=s.sc;rounds=s.rn;room.banned=s.ban||{};started=true;
 if(!H){toSetup();return} /* zwischen zwei Fragen: Weiterspielen wie gewohnt */
 resumeHand();
}
function resumeHand(open){ /* laufende Hand am Gastgeber-Handy wieder aufnehmen (nach Neuladen oder Übernahme); open: offene Felder, sonst nach phase */
 const qq=Q[order[qi]];show("play");awake.on();
 $("qCount").innerHTML=esc(t("qCount")(qi+1,roundTotal())).replace(/(\d+)/g,"<b>$1</b>");$("qText").textContent=qq.q;$("result").classList.add("hidden");
 buildSlots(qq);(open||[0,1,2,3].slice(0,Math.min(phase,4))).forEach(i=>{const e=$("s"+i);if(e)e.classList.add("open")});
 if(H.stage==="bet"){startTimer();renderPlay()}
 else if(H.stage==="reveal"){renderPlay();autoReveal()}
 else if(H.stage==="busy"&&H.revealed){H.revealed=false;finishHand()}
 else if(H.stage==="busy"||H.stage==="wait")afterGuesses();
 else{renderPlay();if(H.stage==="done")renderResult()}
}
/* --- Anwesenheit: rooms/CODE/on/UID = true solange verbunden; bricht die Verbindung ab, setzt der Server false (onDisconnect).
   Alle Handys lesen on; abwesend heißt false seit mehr als GRACE ms. Das Gastgeber-Handy handelt dann für den Spieler. --- */
const GRACE=5000,HGRACE=20000; /* HGRACE: so lange darf der Gastgeber weg sein, dann übernimmt ein anderes Handy */
function presence(){
 const r=room,ref=R("on/"+r.uid);r.on=r.on||{};r.offAt=r.offAt||{}; /* nach einer Übernahme bleibt bekannt, wer seit wann weg ist */
 r.unsub.push(r.F.onValue(r.F.ref(r.db,".info/connected"),s=>{r.conn=s.val()===true;
  if(r.conn)r.F.onDisconnect(ref).set(false).then(()=>r.F.set(ref,true)).catch(()=>{});
  if(r.conn&&r.host&&G&&G.paid&&!started)r.F.get(R("host")).then(h=>{if(room===r&&r.host&&h.val()===r.uid)cashOut()}).catch(()=>{})})); /* ohne Verbindung beendetes Spiel: erst jetzt gutschreiben, wenn ich noch Gastgeber bin */
 r.unsub.push(r.F.onValue(R("on"),s=>{if(room===r)onPresence(s.val())}));
 reactListen();
}
function presenceOff(){ /* Raum verlassen: kein false mehr vom Server, eigener Eintrag false (Raum weg: Regeln lehnen ab, egal) */
 const ref=R("on/"+room.uid);room.F.onDisconnect(ref).cancel().catch(()=>{});room.F.set(ref,false).catch(()=>{});
}
function onPresence(v){
 const r=room,now=Date.now();r.on=v||{};
 Object.keys(r.on).forEach(u=>{if(r.on[u]===false){if(!r.offAt[u]){r.offAt[u]=now;setTimeout(awayTick,GRACE+100);if(u===r.hostUid&&!r.host)setTimeout(awayTick,HGRACE+100)}}else delete r.offAt[u]});
 if(r.on[r.uid]===false&&r.conn)r.F.set(R("on/"+r.uid),true).catch(()=>{}); /* eigener Eintrag false, obwohl verbunden (alter Tab zu, später verarbeiteter Abbruch): wieder true */
 if(r.host)seatBack();awayTick();
}
function away(u){const r=room;return !!(r&&u&&r.on&&r.on[u]===false&&r.offAt[u]&&Date.now()-r.offAt[u]>=GRACE)}
function offSeat(i){const p=players[i];if(!room||!p||p.b)return false;if(p.x)return true;return p.r?away(p.r):!room.host&&away(room.hostUid)} /* Plätze ohne r gehören zum Gastgeber-Handy; x: verwaister Platz nach einem Gastgeber-Wechsel */
function awayTick(){
 if(!room)return;
 if(client()&&room.on&&room.hostUid&&room.on[room.hostUid]===false&&(lastPub&&lastPub.hl||room.offAt[room.hostUid]&&Date.now()-room.offAt[room.hostUid]>=HGRACE))takeOver(); /* hl: Gastgeber hat verlassen, nicht auf HGRACE warten */
 if(room.host&&H&&started){
  if(H.stage==="bet"&&isRemote(H.turn)&&offSeat(H.turn)){timeOut();return} /* wie abgelaufene Zeit: Schieben, sonst Aussteigen */
  if(H.stage==="wait"){afterGuesses();return}
 }
 if(screen==="play"&&H)renderTable();else if(screen==="setup")renderPlayers();else if(screen==="room"&&client())roomScreen(lastPub,room.me);
}
function closeRoom(){
 if(!room)return;const r=room;
 r.unsub.forEach(u=>u());r.F.onDisconnect(R("on/"+r.uid)).cancel().catch(()=>{});r.F.remove(R()).catch(()=>{});
 room=null;store("hhc-room",null);remoteSnap={};
 players=players.filter(p=>!p.r);invalidate();renderPlayers();renderMp();bar("",t("start"));
}
/* --- Gastgeber-Wechsel: ist der Gastgeber länger als HGRACE weg, übernimmt der anwesende Mensch mit dem kleinsten Platz.
   Die Regel für rooms/CODE/host erlaubt das nur, wenn der alte Gastgeber laut on abwesend ist, der neue Wert die eigene UID ist und
   der Übernehmende Mitglied (players/UID) und anwesend ist; jede zweite Übernahme scheitert dann (neuer Gastgeber ist anwesend).
   Bewusst einfach: set statt Transaktion (fb.js hat keine), die Regel prüft wie ein Vergleichen-und-Setzen.
   Der neue Gastgeber baut den Stand aus pub; die übrigen Fragen mischt er neu (pub nennt nie die kommenden). --- */
function hostListen(){
 const r=room,F=r.F;
 r.unsub.push(F.onValue(R("players"),s=>{remoteSnap=s.val()||{};if(screen==="setup"){syncRemote();renderPlayers()}seatBack();kickCheck()}));
 r.unsub.push(F.onValue(R("in"),s=>{r.ins=s.val()||{};if(H&&H.stage==="wait")afterGuesses()}));
 r.unsub.push(F.onValue(R("act"),s=>onActs(s.val()||{})));
 r.unsub.push(F.onValue(R("kick"),s=>{r.kv=s.val()||{};kickCheck()}));
 r.unsub.push(F.onValue(R("host"),s=>{if(room===r&&r.host&&s.exists()&&s.val()!==r.uid)demote()})); /* ich war zu lange weg, ein anderes Handy hat übernommen */
}
async function takeOver(){
 const r=room,P=lastPub;if(!r||r.host||r.taking||!r.conn||!r.on||r.on[r.uid]!==true||!P)return;
 const ban=arr(P.banned),ps=arr(P.players),i=ps.findIndex(p=>p&&p.r&&!p.x&&!p.l&&p.r!==r.hostUid&&!ban.includes(p.r)&&r.on[p.r]===true);
 if(i<0||ps[i].r!==r.uid)return; /* genau einer: der anwesende Mensch mit dem kleinsten Platz */
 r.taking=true;const old=r.hostUid;let ins={};
 try{await r.F.set(R("host"),r.uid);ins=(await r.F.get(R("in"))).val()||{};await packsP}catch(e){if(room===r&&!r.host)r.taking=false;return}
 if(room===r&&!r.host)becomeHost(lastPub||P,old,ins);
}
function becomeHost(P,old,ins){
 const r=room,code=r.code,ps=arr(P.players),me=ps.findIndex(p=>p&&p.r===r.uid),ho=typeof P.ho==="number"?P.ho:ps.findIndex(p=>p&&!p.b&&!p.r);
 r.unsub.forEach(u=>u());r.unsub=[];r.host=true;r.taking=false;r.hostUid=r.uid;r.ins=ins;r.kv={};r.banned={};arr(P.banned).forEach(u=>r.banned[u]=1);
 store("hhc-room",{c:code,h:1});stopTimer();clearTimeout(autoT);
 players=ps.map((p,i)=>{p=p||{};const q={n:String(p.n||"?").slice(0,20),b:p.b||0};if(okN(p.a,AVN))q.a=p.a;if(okN(p.f,COLORS.length))q.f=p.f;if(p.l){q.l=p.l;if(typeof p.z==="number")q.z=p.z} /* „hat verlassen“ samt Frist bleibt */
  if(i===me||q.b)return q;
  if(p.r&&!p.x)q.r=p.r;else if(i===ho&&old)q.r=old;else{q.r="~"+i;q.x=1} /* alter Gastgeber auf seinem Platz; weitere Menschen an seinem Handy: verwaist, setzen aus */
  return q});
 if(typeof P.rn==="number")rounds=P.rn;if(P.sc)startChips=P.sc;catSel=arr(P.cs);dealer=P.dealer||0;phase=P.phase||0;
 const live=!!P.gid&&P.stage!=="end";
 bankLock(()=>{
  const g=load("hhc-mygame",null),mine=!!(g&&g.c===code&&live&&g.g===P.gid&&me>=0);store("hhc-mygame",null);myGame=null;
  if(g&&!mine){const st=arr(P.stack)[me],v=g.c===code&&P.stage==="end"&&me>=0&&typeof st==="number"?st:g.s;if(v>0)coinAdd(v)} /* Rest eines anderen oder beendeten Spiels: zurück in die Bank */
  G=live?{id:P.gid,stack:players.map((_,i)=>+arr(P.stack)[i]||0),own:me,paid:mine,st:players.map((_,i)=>Object.assign(ST0(),arr(P.gs)[i]||{}))}:null; /* Startchips hat dieses Handy schon als Gast bezahlt: Endstand später genau einmal über cashOut */
  started=live;H=null;
  if(live)try{takeGame(P,me,ins)}catch(e){console.error("takeGame",e)}else{order=[];toSetup()}
 }).then(()=>{if(room!==r)return;presence();hostListen();renderMp();schedulePub();toast(t("hostMe"),4000);lastCheck()}); /* allein übrig (z. B. Gastgeber ist gegangen): Spielende */
}
function takeGame(P,me,ins){ /* laufendes Spiel aus pub übernehmen */
 const key=x=>x.id+"|"+x.lang,by={};ALL.forEach(x=>by[key(x)]=x);
 const qd=arr(P.qd),cs=arr(P.cs),seen=new Set(qd);
 let rest=shuffle(ALL.filter(x=>x.lang===P.lang&&(!cs.length||cs.includes(x.category))&&!seen.has(key(x))));
 if(!rest.length)rest=shuffle(ALL.filter(x=>!seen.has(key(x))));
 const cur=qd.length?by[qd[qd.length-1]]:P.q&&ALL.find(x=>x.q===P.q.q),past=[];
 for(let k=0;k<(qd.length?qd.length-1:P.qi||0);k++)past.push(by[qd[k]]||rest.pop()); /* gespielte Fragen, die hier fehlen: Platzhalter (kommen nicht mehr dran) */
 const pq=past.filter(Boolean);Q=[...pq,cur||rest.pop(),...rest].filter(Boolean);order=Q.map((_,i)=>i);qi=pq.length;
 const h=P.H||{},inHand=arr(h.inHand).map(Number),back=()=>{if(h.stage!=="done")inHand.forEach(i=>G.stack[i]+=+arr(h.total)[i]||0);H=null}; /* back: Einsätze der Hand zurück */
 if(P.stage==="setup"||!h.stage){H=null;toSetup();return}
 if(!Q[qi]){back();endGame();return} /* keine Fragen da: Spiel endet, Chips zurück in die Banken */
 if(!cur){const d=h.stage==="done";back();if(d)nextQuestion();else toPlay();return} /* aktuelle Frage fehlt hier: neue Hand mit anderer Frage */
 const obj=x=>{const o={};Object.keys(x||{}).forEach(k=>{if(x[k]!=null&&x[k]!==false)o[k]=x[k]});return o},bet={},total={};
 inHand.forEach(i=>{bet[i]=+arr(h.bet)[i]||0;total[i]=+arr(h.total)[i]||0});
 H={id:P.hid,seq:P.seq||0,inHand,folded:obj(h.folded),allin:obj(h.allin),bet,total,guess:obj(h.guess),cur:h.cur||0,minR:h.minR||BB(),need:arr(h.need).map(Number),
  turn:h.turn==null?-1:h.turn,stage:h.stage,gi:0,won:h.won?obj(h.won):null,note:h.note||"",order:[],ans:h.ans||parseAnswer(cur),botP:{},sb:h.sb,bb:h.bb};
 if(H.stage!=="done"){
  const pre=H.stage==="intro"||H.stage==="wait";
  if(me>=0&&myGuess.h===H.id)H.guess[me]=myGuess.v;
  inHand.forEach(i=>{if(isBot(i))H.guess[i]=botGuess(players[i].b,cur); /* Bots schätzen neu, ihre Zahl kannte nur das alte Handy */
   else if(i===me){if(!H.folded[i]&&myGuess.h!==H.id){if(pre)H.order=[me];else H.folded[i]=true}}
   else if(!pre&&!H.folded[i]&&ins[players[i].r]!==H.id)H.folded[i]=true}); /* ohne hinterlegte Schätzung kein Showdown möglich: setzt diese Hand aus */
  if(pre)H.stage="intro";
  if(H.stage==="bet"){if(!H.need.length)H.need=inHand.filter(canAct);H.need=H.need.filter(canAct);if(!H.need.includes(H.turn))H.turn=H.need.length?nextSeat(H.turn,x=>H.need.includes(x)):-1;if(H.turn<0)H.stage="reveal"}
  if(H.stage==="busy")H.revealed=inHand.some(i=>total[i]>0); /* nach den Blinds: Showdown lief gerade, sonst warteten wir auf Schätzungen */
 }
 const one=H.stage!=="done"&&H.stage!=="intro"&&H.inHand.filter(live).length<2;if(one)H.stage="reveal";
 resumeHand(arr(P.open));
 if(one){clearTimeout(autoT);foldWin()}
 else if(H.stage==="intro"&&!H.order.length)afterGuesses();
}
function demote(){ /* ein anderes Handy rechnet jetzt: eigener Platz und Chips bleiben, Bank wie bei einem Gast (Startchips nicht noch einmal) */
 const r=room,code=r.code,own=!!(G&&G.paid&&G.own>=0&&players[G.own]),nm=own?players[G.own].n:load("hhc-myname","")||"?";
 r.unsub.forEach(u=>u());stopTimer();clearTimeout(autoT);
 if(own)store("hhc-mygame",{c:code,g:G.id,s:G.stack[G.own]||0});if(G)G.paid=false;store("hhc-game",null);
 room=null;H=null;G=null;started=false;remoteSnap={};players=load("hhc-players",[]);
 toast(t("hostOther"),4000);joinRoom(code,nm);
}
/* --- Spiel verlassen im Raum (Knopf und Fenster aus „Spiel verlassen“).
   Gast: schreibt act/UID = {h, s:-1, k:"leave", g: Spiel-id} (vorhandene act-Regel; s:-1 passt zu keinem Zug, ältere Gastgeber übergehen es).
   Das Gastgeber-Handy steigt für ihn sofort aus, setzt seinen Stand auf 0 und veröffentlicht players[i].l (Zeitpunkt) und z (Rest nach Gebühr);
   der Gast bucht z genau einmal (hhc-mygame in guestBank). Lokal merkt hhc-lv {c,g,h,z} das Verlassen bis dahin (Neuladen: kein Platz zurück, Raum weg: Rest nach Gebühr).
   Antwortet binnen LVWAIT kein Gastgeber (ältere App-Version, offline): nichts buchen, weiterspielen (leaveFail).
   Gastgeber: eigener Platz steigt aus (l), letzter Stand mit hl = 1, dann on = false: ein anwesender Gast übernimmt sofort (host-Regel wie bei HGRACE).
   Ohne anwesenden Menschen an einem anderen Handy endet der Raum wie bei „Raum schließen“.
   Wiederbeitreten binnen LVWIN mit dem Code: gleicher Platz, Stand = Startchips, die das Handy wie bei einem Beitritt zahlt (wenn die Bank laut players/UID reicht).
   Bewusst einfach: nach LVWIN bleibt der Platz bis zur nächsten Spielerliste ohne Chips im Spiel (am Tisch nicht mehr gezeigt); die Uhren der Handys gelten als gleich. --- */
const LVWIN=120000,LVWAIT=4000;
const leftSeat=p=>!!(p&&p.l);
const leftShow=i=>{const p=players[i];return !!(p&&p.l&&(inH(i)||Date.now()-p.l<LVWIN))}; /* am Tisch: in der laufenden Hand immer, danach nur während der Frist */
function roomLeaveOk(){const P=lastPub,me=room.me;return me>=0&&!room.lv&&!!P&&typeof P==="object"&&!!P.gid&&!leftSeat(arr(P.players)[me])}
function leaveOthers(){const r=room;return !!r&&players.some(p=>p.r&&!p.x&&!p.l&&!(r.banned||{})[p.r]&&!!r.on&&r.on[p.r]===true)} /* anwesender Mensch an einem anderen Handy, der übernehmen kann */
function seatFold(i){ /* außer der Reihe aussteigen, ohne Hänger: am Zug normaler Fold, sonst nur markieren; läuft der Showdown schon (busy), nicht noch einmal abrechnen */
 if(!H||!inH(i)||H.folded[i]||H.stage==="done")return;
 if(H.stage==="bet"&&H.turn===i){act("fold");return}
 H.folded[i]=true;H.need=H.need.filter(x=>x!==i);
 if(H.inHand.filter(live).length===1&&(H.stage==="bet"||H.stage==="reveal"||H.stage==="wait"))foldWin();
 else if(H.stage==="wait")afterGuesses();
}
function seatOut(i,mine){ /* Platz verlässt das Spiel (Gastgeber-Handy rechnet): Stand 0, l und z für pub; mine = eigener Platz des gehenden Gastgebers (nur markieren, weiter rechnet das neue Handy) */
 const p=players[i],x=Math.max(0,G.stack[i]||0),z=x-(H&&H.stage!=="intro"&&H.stage!=="done"?leaveFee(x):0);
 if(mine){if(H&&inH(i)&&H.stage!=="done"){H.folded[i]=true;H.need=H.need.filter(k=>k!==i)}}else seatFold(i);
 if(x>z&&!tut){stFill();G.st[i].l+=x-z} /* Abbruchgebühr in der Statistik als verloren */
 G.stack[i]=0;p.l=Date.now();p.z=z;
 if(!mine){if(screen==="play"&&H)renderPlay();kickCheck();lastCheck()}
 return z;
}
function guestLeave(info){
 const r=room;if(!r||r.host||!leaveOk())return;
 const gid=lastPub.gid,hid=H.id||0;
 store("hhc-lv",{c:r.code,g:gid,h:hid,z:info.z}); /* sofort lokal: Neuladen gleich nach dem Bestätigen gibt den Platz nicht zurück (joinRoom), und fehlt der Raum danach, gilt die Gebühr trotzdem (cashG) */
 lvSend(r,gid,hid);stopTimer();raising=false;bar(t("lvWait"),"");
}
function lvSend(r,g,h){ /* Abmeldung schicken (nach Neuladen erneut, falls sie nicht mehr rausging); bis zur Antwort des Gastgebers ist r.lv gesetzt */
 clearTimeout(r.lv);r.lv=setTimeout(()=>leaveFail(r),LVWAIT);
 r.F.set(R("act/"+r.uid),{h,s:-1,k:"leave",g}).catch(()=>{});
}
function leaveFail(r){ /* binnen LVWAIT keine Antwort (ältere App-Version beim Gastgeber, offline): nichts selbst buchen (sonst lägen die Chips doppelt im Umlauf), weiterspielen.
   Bewusst einfach: die Abmeldung bleibt in act; nimmt ein Gastgeber sie später an, wird wie sonst abgerechnet (guestBank) */
 if(room!==r||!r.lv)return;r.lv=0;store("hhc-lv",null);toast(t("lvFail"),4000);if(lastPub)onPub(lastPub);
 if(screen==="guess")bar(t("yourGuess"),t("submit")); /* Schätzen: onPub kehrt dort früh zurück, Abgeben und Verlassen wieder zeigen (Eingabe bleibt stehen) */
}
function roomLeft(r,z){ /* Gast ist raus: Raum verlassen (Rest liegt schon in hhc-mygame bzw. ist gebucht), Code bleibt im Feld zum Wiederbeitreten */
 if(room!==r)return;clearTimeout(r.lv);const c=r.code;leaveRoom();$("mpCode").value=c;toast(t("lvDone")(z>0?hold(z):""),3000);
}
function hostLeave(info){
 const r=room;if(!r||!r.host||!leaveOk())return;
 stopTimer();clearTimeout(autoT);clearTimeout(botTimer);peeking=false;raising=false;
 if(!leaveOthers()){leaveCash(info);closeRoom();toSetup();toast(t("lvDone")(info.z>0?hold(info.z):""),3000);return} /* niemand da: wie „Raum schließen“ */
 const z=seatOut(info.own,true),code=r.code;r.hl=1;pubNow(); /* letzter Stand mit hl, danach erst on = false (Reihenfolge der Schreibvorgänge bleibt erhalten) */
 if(G.paid){G.paid=false;coinAdd(z)}
 r.unsub.forEach(u=>u());presenceOff();
 room=null;store("hhc-room",null);store("hhc-game",null);remoteSnap={};H=null;G=null;started=false;order=[];awake.off();
 players=load("hhc-players",[]);toSetup();$("mpCode").value=code;toast(t("lvDone")(z>0?hold(z):""),3000);
}
function seatBack(){ /* Wiederbeitreten binnen LVWIN: anwesend, wieder in players/UID, Bank reicht für die Startchips */
 if(!room||!room.host||!G||!started)return;let ch=false;
 players.forEach((p,i)=>{const s=p.r&&remoteSnap[p.r];
  const a=room.acts&&room.acts[p.r];if(!p.l||!s||a&&a.k==="leave"||Date.now()-p.l>=LVWIN||!room.on||room.on[p.r]!==true||!(s.c>=startChips))return; /* act noch „leave“: noch nicht wieder beigetreten (joinRoom löscht es zuerst) */
  delete p.l;delete p.z;G.stack[i]=startChips;ch=true});
 if(ch){if(screen==="play"&&H)renderTable();schedulePub()}
}
function syncRemote(){ /* beigetretene Handys in die Spielerliste übernehmen (nur zwischen den Spielen) */
 if(!room||!room.host||started){if(!room)players=players.filter(p=>!p.r);return}
 const ban=room.banned||{};
 const next=players.filter(p=>!p.r||remoteSnap[p.r]&&!ban[p.r]).map(p=>{const q={...p};delete q.l;delete q.z;return q}); /* „hat verlassen“ gilt nur im laufenden Spiel */
 Object.keys(remoteSnap).forEach(u=>{if(ban[u])return;const n=String(remoteSnap[u].n||"").slice(0,20);const p=next.find(x=>x.r===u);
  const o=remoteSnap[u],l=okN(o.a,AVN)&&okN(o.f,COLORS.length)?{a:o.a,f:o.f}:{};
  if(p){p.n=n;p.a=l.a;p.f=l.f}else if(next.length<8)next.push({n,b:0,r:u,...l})});
 if(next.length!==players.length||next.some((p,i)=>p.r!==players[i].r))invalidate();
 players=next;
}
function schedulePub(){if(!room||!room.host||pubQ)return;pubQ=true;Promise.resolve().then(()=>{pubQ=false;pubNow()})}
function pubNow(){
 if(!room||!room.host)return;
 const st=screen==="setup"||!started&&screen!=="end"?"setup":screen==="end"?"end":H?H.stage:"setup";
 const P={stage:st,lang,players:players.map(p=>({n:p.n,b:p.b||0,r:p.r||"",a:p.a,f:p.f,x:p.x?1:undefined,l:p.l||undefined,z:p.l?p.z:undefined})),stack:G?G.stack:[],dealer,phase,ph:$("phase").dataset.base||""}; /* nur der Grundtext, ohne Timer-Sekunden und nie die Vorschau der eigenen Schätzung */
 if(H&&st!=="setup"&&st!=="end"){
  const q=Q[order[qi]],done=H.stage==="done",open=[0,1,2,3].filter(i=>{const e=$("s"+i);return e&&e.classList.contains("open")&&(i<3||done)});
  P.hid=H.id;P.seq=H.seq;P.qi=qi;P.qn=roundTotal();P.open=open;P.tl=H.stage==="bet"?tmSec:0; /* tl: Zeitlimit des aktuellen Zugs in Sekunden (0 = keins) */
  P.q={q:q.q,h:q.h.map((h,i)=>open.includes(i)?h:""),a:done?q.a:"",n:done?(q.n||""):""};
  P.unit=H.ans?H.ans.unit:"";P.neg=!!(H.ans&&H.ans.neg);
  const keep=["inHand","folded","allin","bet","total","cur","minR","turn","sb","bb","stage","note","need"];
  if(done)keep.push("won","guess","ans");
  P.H={};keep.forEach(k=>P.H[k]=H[k]);
  P.wait=H.stage==="wait"?missingGuess():[];
 }
 if(G&&Array.isArray(G.st)&&(started||st==="end")){P.gs=G.st;if(st==="end")P.gg=G.id} /* Spielstatistik (Zahlen je Platz) für Endstand und Gastgeber-Wechsel; gg: welches Spiel zu Ende ist */
 P.gid=G&&started?G.id:0;if(G&&started){P.ho=G.own;P.qd=order.slice(0,qi+1).map(k=>Q[k]?Q[k].id+"|"+Q[k].lang:"")} /* für einen Gastgeber-Wechsel: nur gespielte Fragen samt der aktuellen */P.sc=startChips;P.rn=rounds;P.cs=catSel;P.kick=kickTally();P.banned=Object.keys(room.banned||{});if(room.hl)P.hl=1; /* hl: Gastgeber hat das Spiel verlassen, sofort übernehmen */
 saveGame();const js=JSON.stringify(P);if(js===lastPub)return;lastPub=js;
 room.F.set(R("pub"),JSON.parse(js)).catch(()=>{});
}
function missingGuess(){const ins=(room&&room.ins)||{};return H.inHand.filter(i=>isRemote(i)&&!H.folded[i]&&ins[players[i].r]!==H.id)}
function afterGuesses(){
 if(!room||!room.host){startRound(1);return}
 const gone=missingGuess().filter(offSeat); /* abwesend ohne Schätzung: setzt diese Hand aus, das Spiel wartet nicht */
 if(gone.length){gone.forEach(i=>H.folded[i]=true);if(H.inHand.filter(live).length===1){foldWin();return}}
 if(missingGuess().length){H.stage="wait";show("play");renderPlay();return}
 H.stage="busy";room.F.set(R("lock"),H.id).catch(()=>{}).then(()=>{if(H&&H.stage==="busy")startRound(1)});
}
function onActs(all){
 room.acts=all;if(G&&started)Object.keys(all).forEach(u=>{const a=all[u];if(!a||a.k!=="leave"||a.g!==G.id)return;const i=players.findIndex(p=>p.r===u);if(i>=0&&!players[i].l&&!players[i].x)seatOut(i)}); /* Gast hat „Spiel verlassen“ bestätigt */
 if(!H||H.stage!=="bet"||!isRemote(H.turn))return;
 const a=all[players[H.turn].r];
 if(!a||a.h!==H.id||a.s!==H.seq)return;
 if(a.k==="fold"||a.k==="call")act(a.k);
 else if(a.k==="raise"){const{min,max}=raiseBounds();act("raise",Math.max(min,Math.min(max,Math.round(+a.to)||min)))}
}
async function revealGuesses(){
 try{
  await room.F.set(R("sd"),H.id);
  await Promise.all(H.inHand.filter(isRemote).map(i=>room.F.get(R("guess/"+players[i].r)).then(s=>{const v=s.val();if(v&&v.h===H.id)H.guess[i]=v.v}).catch(()=>{})));
 }catch(e){}
}
/* --- Rauswerfen per Abstimmung (gegen Schummeln) ---
   Jedes Handy hat eine Stimme (Gastgeber-Handy eingeschlossen; Bots und Mitspieler am Gastgeber-Handy stimmen nicht ab). Rauswerfen kann man nur Spieler mit eigenem Handy.
   Gibt es weniger als 3 Handys im Spiel, gibt es keine Abstimmung (schon abgegebene Stimmen zählen dann nicht).
   Nötig sind mindestens 2 Stimmen UND die Mehrheit der übrigen Handys: max(2, floor(n/2)+1), n = Stimmberechtigte. Stimmen liegen unter rooms/CODE/kick/UID = Ziel-UID. */
const kickHost=()=>!!G&&G.own>=0&&(G.stack[G.own]>0||!!H&&inH(G.own)&&!H.folded[G.own]); /* Gastgeber-Handy zählt nur, solange es selbst mitspielt (eigener Platz mit Chips oder noch in der Hand), wie die Gäste */
function kickTally(){
 if(!room||!room.host||!G||!started)return {};
 const phones=players.filter((p,i)=>p.r&&!p.x&&!room.banned[p.r]&&G.stack[i]>0||p.r&&H&&inH(i)&&!H.folded[i]).map(p=>p.r);
 const hv=kickHost()?["host"]:[];
 const out={};if(phones.length+hv.length<3)return out; /* weniger als 3 Handys im Spiel: keine Abstimmung */
 phones.forEach(tg=>{const voters=[...hv,...phones.filter(u=>u!==tg)];
  const votes=voters.filter(v=>(v==="host"?room.myKick:room.kv[v])===tg).length;
  out[tg]=[votes,Math.max(2,Math.floor(voters.length/2)+1)]});
 return out;
}
function kickCheck(){
 const tl=kickTally();if(room&&(!Object.keys(tl).length||room.host&&!kickHost()))room.myKick=null; /* keine Abstimmung (mehr) oder Gastgeber spielt nicht mehr mit: eigene Stimme verfällt */
 const tg=Object.keys(tl).find(u=>tl[u][0]>=tl[u][1]);
 if(tg)kickOut(tg);else{renderKick();schedulePub()}
}
function kickOut(uid){
 const i=players.findIndex(p=>p.r===uid);room.banned[uid]=1;if(room.myKick===uid)room.myKick=null;
 room.F.remove(R("players/"+uid)).catch(()=>{});
 if(i<0)return;
 const note=t("kickedNote")(pName(i));
 if(H&&inH(i)&&!H.folded[i]&&H.stage!=="done"){
  if(H.stage==="bet"&&H.turn===i){act("fold")}
  else{H.folded[i]=true;H.need=H.need.filter(x=>x!==i);
   if(H.inHand.filter(live).length===1&&H.stage!=="intro")foldWin();
   else if(H.stage==="wait")afterGuesses()}
 }
 if(screen!=="end")G.stack[i]=0; /* am Endstand ist das Ergebnis schon verteilt: Stand bleibt, sonst zeigen Gastgeber und Gäste verschiedene Listen */
 players[i].k=1;if(H)H.note=H.note?H.note+" · "+note:note;
 if(H&&screen==="play")renderPlay();schedulePub();lastCheck();
}
function renderKick(){
 const box=$("kickBox");
 const P=room&&room.host?{kick:kickTally(),players}:lastPub;
 const mine=room?(room.host?room.myKick:room.myKick):null;
 const list=room&&started&&P&&P.kick&&(room.host?kickHost():!!P.kick[room.uid])?Object.keys(P.kick).filter(u=>u!==room.uid):[]; /* nur wer selbst mitstimmt (Platz mit Chips oder in der Hand), sieht die Abstimmung */
 box.classList.toggle("hidden",!list.length||screen!=="play");
 if(!list.length){if(room&&!room.host&&room.myKick&&P){room.myKick=null;room.F.remove(R("kick/"+room.uid)).catch(()=>{})} /* Abstimmung weg (unter 3 Handys): Gast-Stimme zurückziehen */return}
 const nm=u=>{const p=arr(P.players).find(x=>x&&x.r===u);return p?p.n:"?"};
 $("kickList").innerHTML=list.map(u=>`<button type="button" data-u="${esc(u)}" aria-pressed="${mine===u}">${esc(t("kickBtn")(nm(u),P.kick[u][0],P.kick[u][1]))}</button>`).join("");
}
$("kickList").addEventListener("click",e=>{
 const b=e.target.closest("button[data-u]");if(!b||!room)return;const u=b.dataset.u;
 room.myKick=room.myKick===u?null:u;haptic.tap();
 if(room.host)kickCheck();
 else{const r=R("kick/"+room.uid);(room.myKick?room.F.set(r,room.myKick):room.F.remove(r)).catch(()=>{});renderKick()}
});
/* Gast-Bank: Spiel des Gasts in hhc-mygame {c: Raum, g: Spiel-id, s: letzter eigener Stand}. Überlebt Neuladen; ein zweiter Tab liest denselben
   Eintrag. Startchips genau einmal ab (nur wenn für dieses Spiel noch kein Eintrag da ist), Endstand genau einmal gut (Eintrag erst löschen, dann gutschreiben).
   Web Locks (falls vorhanden) verhindern, dass zwei Tabs gleichzeitig zahlen. */
function bankLock(fn){return navigator.locks&&navigator.locks.request?navigator.locks.request("hhc-bank",()=>fn()).catch(()=>{}):Promise.resolve(fn())}
function cashG(hz){const g=load("hhc-mygame",null),m=load("hhc-lv",null);store("hhc-mygame",null);myGame=null;
 if(g&&!hz&&m&&m.c===g.c&&m.g===g.g&&typeof m.z==="number"&&m.z<g.s)g.s=m.z; /* bestätigtes „Spiel verlassen“ ohne Antwort des Gastgebers (Raum weg, Neuladen): Rest nach Gebühr; hz: Rest kommt schon vom Gastgeber */
 if(g&&g.s>0)coinAdd(g.s)}
function clientCash(){return bankLock(cashG)}
function guestBank(P,me){
 const code=room.code,st=me>=0?arr(P.stack)[me]:null;
 return bankLock(()=>{let g=load("hhc-mygame",null);if(g&&g.c!==code){cashG();g=null} /* Rest aus einem anderen Raum: zurück in die Bank */
  const pl=me>=0?arr(P.players)[me]:null;
  if(leftSeat(pl)&&P.stage!=="setup"){if(g){let hz=0;if((g.g===P.gid||!P.gid)&&typeof pl.z==="number"){g.s=pl.z;store("hhc-mygame",g);hz=1}cashG(hz)}return} /* Spiel verlassen: Rest nach Gebühr genau einmal in die Bank, nichts neu zahlen (auch nicht beim Wiederbeitreten, bis der Platz wieder frei gegeben ist) */
  if(me>=0&&P.stage==="end"){if(g){if(typeof st==="number"){g.s=st;store("hhc-mygame",g)}cashG()}} /* Spielende: Endstand in die Bank (gid ist dann 0) */
  else if(me>=0&&P.gid&&P.stage!=="setup"){
   if(!g||g.g!==P.gid){if(g)cashG();coinPay(P.sc||startChips,true);g={c:code,g:P.gid,s:P.sc||startChips}}
   if(typeof st==="number")g.s=st;store("hhc-mygame",g);myGame=g}
  else if(P.stage==="setup"&&!P.gid&&g)cashG(); /* Gastgeber hat das Spiel beendet oder verworfen */
 });
}
/* --- Mitspieler --- */
async function joinRoom(code,name){
 mpMsg(t("mpConn"));
 try{
  const c=await fb();
  if(fbOffline())throw new Error("offline");
  room={host:false,F:c.F,db:c.db,uid:c.uid,code,me:-1,unsub:[]};
  const h=await c.F.get(R("host"));
  if(!h.exists()){room=null;store("hhc-room",null);mpMsg(t("mpNoRoom"));bankLock(()=>{const g=load("hhc-mygame",null);if(g&&g.c===code)cashG();store("hhc-lv",null)});return} /* Raum weg: gemerktes Spiel zurück in die Bank (nach bestätigtem Verlassen ohne Antwort: Rest nach Gebühr) */
  room.hostUid=h.val();
  const lm=load("hhc-lv",null),lvm=!name&&lm&&lm.c===code?lm:null; /* Wiederverbinden (ohne Name) gleich nach „Spiel verlassen“: Abmeldung bleibt, Platz kommt nicht zurück */
  if(name){store("hhc-lv",null);const a=await c.F.get(R("act/"+c.uid)).catch(()=>null);if(a&&a.val()&&a.val().k==="leave")await c.F.remove(R("act/"+c.uid)).catch(()=>{})} /* Beitreten mit Name: altes „Spiel verlassen“ weg, bevor players/UID wieder da ist (sonst ginge der Platz gleich wieder) */
  if(name)await c.F.set(R("players/"+c.uid),{n:name,c:(coinFresh(),coins.c),...myLook()});room.name=name||load("hhc-myname","");
  store("hhc-room",{c:code});presence();
  if(lvm)lvSend(room,lvm.g,lvm.h);
  const g=await c.F.get(R("guess/"+c.uid)).catch(()=>null);if(g&&g.val())myGuess=g.val();
  room.unsub.push(c.F.onValue(R("pub"),s=>{if(room&&!room.host)onPub(s.val())}));
  room.unsub.push(c.F.onValue(R("host"),s=>{if(!room||room.host)return;if(!s.exists()){leaveRoom(t("mpClosed"));return}
   const u=s.val();if(u===room.hostUid)return;room.hostUid=u;if(u!==room.uid){room.taking=false;const p=arr(lastPub&&lastPub.players).find(x=>x&&x.r===u);toast(t("hostNew")(p?p.n:"?"),4000)}}));
  mpMsg("");awake.on();onPub(null);
 }catch(e){room=null;mpMsg(fbErrMsg(e,"Raum beitreten","rooms/"+code+" (host, players/UID)"))}
}
function leaveRoom(msg){
 bankLock(()=>{cashG();store("hhc-lv",null)}); /* Rest in die Bank, Merker „Spiel verlassen“ erledigt */
 if(room){room.unsub.forEach(u=>u());if(room.F){presenceOff();if(!msg)room.F.remove(R("players/"+room.uid)).catch(()=>{})}}
 room=null;store("hhc-room",null);lastHid=0;H=null;G=null;started=false;awake.off();
 players=load("hhc-players",[]);toSetup();mpMsg(msg||"");
}
function arr(x){return Array.isArray(x)?x:x?Object.assign([],x):[]}
function onPub(P){
 lastPub=P;
 if(P&&P.hl&&room.on&&room.hostUid&&room.on[room.hostUid]===false)takeOver(); /* Gastgeber hat verlassen */
 if(P&&arr(P.banned).includes(room.uid)){myGame=null;store("hhc-mygame",null);leaveRoom(t("kicked"));return}
 const me=P?arr(P.players).findIndex(p=>p&&p.r===room.uid):-1;
 room.me=me;
 const c0=coinNow(),gb=P?guestBank(P,me):null; /* c0: Bank vor einer Gutschrift am Spielende, nur für den Zähler */ /* ohne Spielstand (gleich nach dem Beitreten) nichts tun: sonst ginge ein gemerktes Spiel beim Neuladen verloren */
 const mine=P&&me>=0?arr(P.players)[me]:null;
 if(room.lv&&leftSeat(mine)){const r=room,z=+mine.z||0;gb.then(()=>roomLeft(r,z));return} /* Gastgeber hat das Verlassen bestätigt */
 if(!P||P.stage==="setup"||P.stage==="end"&&me<0||me<0||leftSeat(mine)&&P.stage!=="end"){roomScreen(P,leftSeat(mine)?-1:me);return} /* verlassen und zurück, aber noch ohne Platz: zuschauen wie bei einem laufenden Spiel */
 players=arr(P.players);G={stack:arr(P.stack)};dealer=P.dealer;phase=P.phase||0;
 if(P.stage==="end"){stopTimer();started=false;H=null; /* Endstand nur einmal je Spiel aufbauen, nicht bei jedem neuen pub (Anwesenheit, Kick-Stimmen) */
  if(screen!=="end"||endKey!==(P.gg||0)+"|"+G.stack.join(",")){show("end");endView(P);gb.then(()=>{if(room&&screen==="end")endBank(coinNow()-c0)})}
  bar("",t("mpLeave"));return}
 const h=P.H||{},wasTurn=H&&H.turn===me&&H.stage==="bet",oldSeq=H&&H.seq;
 H={id:P.hid,seq:P.seq,inHand:arr(h.inHand),folded:h.folded||{},allin:h.allin||{},bet:arr(h.bet),total:arr(h.total),cur:h.cur||0,minR:h.minR||BB(),turn:h.turn==null?-1:h.turn,sb:h.sb,bb:h.bb,stage:h.stage,note:h.note||"",
  won:h.won||null,guess:h.guess||{},ans:h.ans||{unit:P.unit,neg:P.neg}};
 H.inHand.forEach(i=>{H.bet[i]=H.bet[i]||0;H.total[i]=H.total[i]||0});
 started=true;
 const inHand=H.inHand.includes(me);
 if(inHand&&myGuess.h!==H.id&&(H.stage==="intro"||H.stage==="wait")){
  if(screen!=="guess"||guessHid!==H.id){guessHid=H.id;toGuessRemote(P)}
  return}
 let rebuilt=false; /* frisch gebaut (Neuladen, Wiederbeitreten): schon offene Tipps ohne Drehung zeigen */
 if(lastHid!==H.id){lastHid=H.id;rebuilt=true;show("play");buildSlots(P.q);$("qText").textContent=P.q.q;$("result").classList.add("hidden")}
 else if(screen!=="play")show("play");
 $("qCount").innerHTML=esc(t("qCount")(P.qi+1,P.qn)).replace(/(\d+)/g,"<b>$1</b>");
 arr(P.open).forEach(i=>{const s=$("s"+i);if(s&&!s.classList.contains("open")){
  if(i<3)s.querySelector(".t").textContent=P.q.h[i];else{s.querySelector(".big").textContent=P.q.a;if(!rebuilt&&infoShow("infoP",P.q.n))setTimeout(()=>s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"}),120)} /* Antwort mit Bubble: wie am Gastgeber-Handy in die Mitte holen */
  if(rebuilt)s.classList.add("open");else flipSlot(s);popSlot(s);haptic.reveal()}});
 renderTable();
 if(H.stage==="done")renderResult();else $("result").classList.add("hidden");
 if(H.stage==="bet"&&H.turn===me&&!room.lv){
  if(!wasTurn){sfx.turn();haptic.alarm();raising=false}
  if(P.tl&&(!wasTurn||oldSeq!==H.seq))startTimer(P.tl);else if(!P.tl)stopTimer(); /* Anzeige für den eigenen Zug, abgerechnet wird am Gastgeber-Handy */
  const toCall=H.cur-H.bet[me],st=G.stack[me];
  bar(`${t("turn")(pName(me))} · ${t("round")(phase+1)}`,"");
  $("callBtn").textContent=toCall<=0?t("check"):toCall>=st?`${t("allin")} ${chips(st)}`:t("call")(chips(toCall));
  $("raiseBtn").textContent=H.cur>0?t("raise"):t("bet");$("raiseBtn").disabled=st<=toCall;renderRaise();return}
 raising=false;stopTimer();
 const txt=room.lv?t("lvWait"):H.stage==="wait"?t("waitGuess")(arr(P.wait).map(pName).join(", ")):H.stage==="done"?H.note:inHand&&H.stage==="intro"?t("mpGuessed"):(P.ph||"");
 bar(txt,"");
}
function roomScreen(P,me){
 stopTimer();show("room");H=null;started=false;
 $("roomCode").textContent=room.code;
 $("roomText").textContent=P&&P.stage!=="setup"&&me<0?t("mpRunning"):t("mpWait");
 $("roomRounds").textContent=P&&typeof P.rn==="number"?t("roundsShow")(P.rn):""; /* Einstellung des Gastgebers */
 $("roomCats").textContent=P&&typeof P.rn==="number"?t("roomCats")(catShow(arr(P.cs))):"";
 const ps=P?arr(P.players):[];
 const lk=look(ps);
 $("roomPlayers").innerHTML=ps.map((p,i)=>`<div class="pl">${p.r===room.uid?`<button type="button" class="avb" data-me="1" aria-label="${esc(t("avMine"))}">${avHtml(lk[i][0],lk[i][1])}</button>`:`<i class="avb">${avHtml(lk[i][0],lk[i][1])}</i>`}<span>${esc(p.n)}${p.b?` <i class="tag">${esc(t("lv")[p.b])}</i>`:""}${p.r===room.uid?" ✓":""}${p.l?` <i class="tag off">${esc(t("lvLeft"))}</i>`:!p.b&&away(p.r||room.hostUid)?` <i class="tag off">${esc(t("offline"))}</i>`:""}</span></div>`).join("");
 bar("",t("mpLeave"));
}
function toGuessRemote(P){
 show("guess");
 $("gWho").textContent=pName(room.me);$("gWho").style.setProperty("--c",pColor(room.me));
 $("gQ").textContent=P.q.q;$("gUnit").textContent=P.unit||"";$("gNeg").classList.toggle("hidden",!P.neg);
 $("gIn").value="";$("gPrev").textContent="";
 bar(t("yourGuess"),t("submit"));setTimeout(()=>$("gIn").focus(),50);
}
async function submitRemoteGuess(){
 const v=parseGuess($("gIn").value);
 if(v==null){$("gPrev").textContent=t("enterNumber");$("gIn").focus();return}
 if(fbOffline()){$("gPrev").textContent=t("fbeOff");return}
 const h=H.id;$("gIn").blur();sfx.lock();haptic.tap();
 try{await room.F.set(R("guess/"+room.uid),{h,v});await room.F.set(R("in/"+room.uid),h);myGuess={h,v};onPub(lastPub)}
 catch(e){$("gPrev").textContent=fbErrMsg(e,"Schätzung senden","rooms/"+(room?room.code:"?")+"/guess/UID, in/UID")}
}
function sendAct(k,to){
 if(!H||H.turn!==room.me)return;haptic.tap();raising=false;
 room.F.set(R("act/"+room.uid),{h:H.id,s:H.seq,k,to:to||0}).catch(()=>{});
 $("acts").classList.add("hidden");$("rz").classList.add("hidden");
}
function clientMain(){
 if(screen==="guess"){submitRemoteGuess();return}
 if(screen==="room"||screen==="end")leaveRoom();
}
/* --- Einladen: Code kopieren, Teilen, Link ?room=CODE --- */
let toastT=null;
function toast(m,ms){const el=$("toast");el.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>{el.textContent=""},ms||1800)}
function copyText(s){ /* Zwischenablage-API, sonst verstecktes Textfeld + execCommand; true = kopiert */
 const old=()=>{const ta=document.createElement("textarea");ta.value=s;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0;opacity:0;font-size:16px";
  document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,s.length);let ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();return ok};
 if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext)return navigator.clipboard.writeText(s).then(()=>true,()=>old());
 return Promise.resolve(old());
}
function roomUrl(c){ /* aktuelle Adresse ohne Query und Hash; in der Store-App (kein http) die Web-Adresse */
 const base=/^https?:$/.test(location.protocol)?location.href.split(/[?#]/)[0]:"https://hint-and-hold.vercel.app/";
 return base+"?room="+c;
}
const shareRoom=()=>{if(!room)return;const c=room.code,url=roomUrl(c);haptic.tap();
 const fallback=()=>copyText(url).then(ok=>toast(t(ok?"linkCopied":"copyFail")));
 if(!navigator.share)return fallback();
 return navigator.share({title:t("shareTitle"),text:t("shareText")(c),url}).catch(e=>{if(!(e&&e.name==="AbortError"))return fallback()}); /* Abbruch durch den Nutzer: still */
};
const copyCode=()=>{if(room)copyText(room.code).then(ok=>toast(t(ok?"copied":"copyFail")))};
$("mpCodeShow").addEventListener("click",copyCode);$("roomCode").addEventListener("click",copyCode);
$("mpShare").addEventListener("click",shareRoom);$("roomShare").addEventListener("click",shareRoom);
const CODERE=new RegExp("^["+CODECH+"]{5}$");
function takeRoomParam(){ /* ?room= aus der Adresse lesen und entfernen (andere Parameter wie ?emu bleiben); null = keiner, "" = ungültig */
 const parts=location.search.slice(1).split("&").filter(Boolean),isR=x=>/^room(=|$)/i.test(x),hit=parts.find(isR);
 if(hit==null)return null;
 try{const rest=parts.filter(x=>!isR(x)).join("&");history.replaceState(null,"",location.pathname+(rest?"?"+rest:"")+location.hash)}catch(e){}
 let v="";try{v=decodeURIComponent((hit.split("=")[1]||"").replace(/\+/g," "))}catch(e){}
 v=v.trim().toUpperCase();return CODERE.test(v)?v:"";
}
/* --- Avatar und Farbe wählen (kleines Fenster) --- */
let pk=null;
function pickOpen(cur,taken,on){pk={a:cur[0],f:cur[1],taken,on};pickDraw();$("avPick").classList.remove("hidden");$("avDone").focus()}
function pickDraw(){
 $("avGrid").innerHTML=Array.from({length:AVN},(_,a)=>`<button type="button" data-a="${a}" aria-pressed="${pk.a===a}" aria-label="${esc(t("avs")[a])}">${avHtml(a,pk.f)}</button>`).join("");
 $("avCols").innerHTML=COLORS.map((c,f)=>`<button type="button" data-f="${f}" aria-pressed="${pk.f===f}" aria-label="${esc(t("cols")[f])}"${pk.taken.includes(f)&&pk.f!==f?" disabled":""} style="--c:${c}"><i></i></button>`).join("");
}
function pickClose(){pk=null;$("avPick").classList.add("hidden")}
$("avPick").addEventListener("click",e=>{
 if(e.target===$("avPick")){pickClose();return}
 const b=e.target.closest("button[data-a],button[data-f]");if(!b||!pk)return;
 if(b.dataset.a!=null)pk.a=+b.dataset.a;else pk.f=+b.dataset.f;
 haptic.tap();pk.on(pk.a,pk.f);if(pk)pickDraw();
});
$("avDone").addEventListener("click",pickClose);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pk)pickClose()});
$("players").addEventListener("click",e=>{ /* Setup: Avatar eines Menschen am eigenen Handy */
 const b=e.target.closest("button[data-av]");if(!b)return;const i=+b.dataset.av,p=players[i];if(!p)return;
 pickOpen(look()[i],players.filter((q,j)=>j!==i&&okN(q.f,COLORS.length)).map(q=>q.f),(a,f)=>{
  const q=players[i];if(!q||q.n!==p.n)return;q.a=a;q.f=f;storeP();renderPlayers();schedulePub()});
});
$("mpAv").addEventListener("click",()=>{const v=myLook();pickOpen([v.a,v.f],[],(a,f)=>{store("hhc-myav",{a,f});renderMp()})});
$("roomPlayers").addEventListener("click",e=>{ /* Raum-Wartebildschirm: eigener Avatar, geht sofort an Gastgeber und alle */
 if(!e.target.closest("button[data-me]")||!room||room.host)return;
 const ps=lastPub?arr(lastPub.players):[],me=ps.findIndex(p=>p&&p.r===room.uid);if(me<0)return;
 pickOpen(look(ps)[me],ps.filter((p,j)=>j!==me&&okN(p.f,COLORS.length)).map(p=>p.f),(a,f)=>{
  store("hhc-myav",{a,f});room.F.set(R("players/"+room.uid),{n:room.name||load("hhc-myname","")||"?",c:(coinFresh(),coins.c),a,f}).catch(()=>{})});
});
/* --- Schnell-Reaktionen: rooms/CODE/react/UID = {k: Nummer 0-5, t: Serverzeit}. Nur im Raum (Solo hat kein Gegenüber).
   Die eigene Reaktion zeigt das Handy sofort selbst; die der anderen kommen über onValue (der Stand beim Beitreten zählt nicht, zu alte auch nicht).
   Cooldown: Regel 3 s, App 3,5 s (Laufzeit-Schwankungen sollen nie an der Regel scheitern). --- */
/* Emote-Figur „Holdi“: eigenes rundes Wesen, selbst gezeichnet (Inline-SVG, Körper in der Spielerfarbe); k = Nummer wie in den Regeln (0–5) */
const RXN=6,RXMS=2200,RXCD=3500,RXGAP=2500; /* Anzeigedauer, eigener Sende-Cooldown, eingehend höchstens ein Emote je Spieler in 2,5 s (Luft für Netzschwankungen und ältere Versionen mit 3,2 s) */
const MBODY="M40 13c15 0 25 11 25 27 0 17-10 28-25 28S15 57 15 40C15 24 25 13 40 13z";
const mArm=d=>`<path class="mao" d="${d}"/><path class="ma" d="${d}"/>`;
const MJOY='<path class="ml" d="M25 37q6-7 12 0M43 37q6-7 12 0"/>';
const MCONF=[[-30,-18,40,"#d4312c"],[28,-20,-30,"#e8b84a"],[-22,-30,80,"#2f6fd6"],[18,-32,-70,"#4f9a2a"],[-36,0,120,"#d0457f"],[34,-4,-110,"#f7f1e3"],[-8,-36,30,"#e8b84a"],[8,-26,160,"#d4312c"]]
 .map(([x,y,r,c],i)=>`<rect class="cf" x="${i%2?38.500:38}" y="16" width="${i%2?3:4}" height="${i%2?6:4}" rx="1" style="--x:${x}px;--y:${y}px;--r:${r}deg;fill:${c}"/>`).join("");
const RXM=[ /* je Emote: [hinter dem Körper (Arme), Gesicht und Hände davor, Extras nur in der großen Figur] */
 [mArm("M18 47q-4 8 5 11")+mArm("M62 47q4 8-5 11"),MJOY+'<path class="mm" d="M28 45h24c0 10-5.500 14-12 14s-12-4-12-14z"/><path class="mt" d="M34 55q6-4.500 12 0q-6 3-12 0z"/>',""], /* 0 Lachen: Augen zu, Mund weit offen, hält sich den Bauch */
 [mArm("M18 45q-6-4-5-12")+mArm("M62 45q6-4 5-12")+'<circle class="mb" cx="13" cy="31" r="4.500"/><circle class="mb" cx="67" cy="31" r="4.500"/>',
  `<path class="mred" d="${MBODY}"/><path class="mbr" d="M23 26l12 5M57 26l-12 5"/><path class="mw" d="M25 33h12c0 5-2.700 7-6 7s-6-2-6-7zM43 33h12c0 5-2.700 7-6 7s-6-2-6-7z"/><circle class="mp" cx="31" cy="35.500" r="2.800"/><circle class="mp" cx="49" cy="35.500" r="2.800"/><rect class="mw" x="30" y="47" width="20" height="8" rx="3"/><path class="mtl" d="M35 47v8M40 47v8M45 47v8M30 51h20"/>`,
  '<g class="mst"><circle cx="17" cy="15" r="4"/><circle cx="12" cy="10" r="3"/></g><g class="mst"><circle cx="63" cy="15" r="4"/><circle cx="68" cy="10" r="3"/></g>'], /* 1 Wut: Fäuste hoch, rot, Dampf */
 [mArm("M18 49q-4 6-2 12")+mArm("M62 49q4 6 2 12"),'<path class="mbr" d="M24 29l10-4M56 29l-10-4"/><path class="ml" d="M25 35q6 5 12 0M43 35q6 5 12 0"/><path class="mm" d="M31 56q9-9 18 0q-9-3-18 0z"/><g class="mtr"><path class="mtd" d="M28 40c-2 4-3 6-3 8a3 3 0 0 0 6 0c0-2-1-4-3-8z"/></g><g class="mtr t2"><path class="mtd" d="M52 40c-2 4-3 6-3 8a3 3 0 0 0 6 0c0-2-1-4-3-8z"/></g>',""], /* 2 Weinen: Tränen */
 [mArm("M18 47q-5 5 0 10")+mArm("M62 46q8-2 9-11")+'<g class="mth"><path class="mb" d="M68.500 29v-8a2.500 2.500 0 0 1 5 0v8z"/><rect class="mb" x="65" y="27" width="12" height="10" rx="3.500"/></g>',
  '<ellipse class="mw" cx="31" cy="35" rx="6.500" ry="7.500"/><ellipse class="mw" cx="49" cy="35" rx="6.500" ry="7.500"/><circle class="mp" cx="32" cy="36" r="3.500"/><circle class="mp" cx="50" cy="36" r="3.500"/><circle class="mhl" cx="33.300" cy="34.300" r="1.200"/><circle class="mhl" cx="51.300" cy="34.300" r="1.200"/><path class="ml" d="M30 48q10 9 20 0"/>',
  '<path class="mgl" d="M60 4l1.500 3.500 3.500 1.500-3.500 1.500L60 14l-1.500-3.500L55 9l3.500-1.500z"/>'], /* 3 Daumen hoch: mit Glanz */
 [mArm("M19 42q-8-8-7-20")+mArm("M61 42q8-8 7-20")+'<circle class="mb" cx="12" cy="21" r="4.500"/><circle class="mb" cx="68" cy="21" r="4.500"/>',MJOY+'<path class="mm" d="M30 45h20c0 8-4.500 11-10 11s-10-3-10-11z"/><path class="mt" d="M35 53q5-3.500 10 0q-5 2.500-10 0z"/>',MCONF], /* 4 Jubel: Arme hoch, Konfetti */
 [mArm("M16 56q-3-5 3-9")+mArm("M64 56q3-5-3-9"),'<path class="ml" d="M24 22q7-4 13 0M43 22q7-4 13 0"/><ellipse class="mw" cx="31" cy="34" rx="8" ry="9.500"/><ellipse class="mw" cx="49" cy="34" rx="8" ry="9.500"/><circle class="mp" cx="31" cy="34" r="2"/><circle class="mp" cx="49" cy="34" r="2"/><ellipse class="mm" cx="40" cy="54" rx="5" ry="6.500"/><circle class="mb" cx="20" cy="47" r="4.500"/><circle class="mb" cx="60" cy="47" r="4.500"/>',
  '<g class="mex"><rect class="mgl" x="67.500" y="2" width="5" height="13" rx="2.500"/><circle class="mgl" cx="70" cy="20" r="2.800"/></g>'] /* 5 Schock: Hände an die Wangen, Ausrufezeichen */
];
const rxHtml=(k,f,mini)=>{const m=RXM[k]; /* mini = kleiner Kopf für die Auswahlleiste (ohne Extras, Ausschnitt) */
 return `<svg class="mas" viewBox="${mini?"10 8 60 60":"0 0 80 80"}" style="--c:${COLORS[f]}" aria-hidden="true"><g class="mfig m${k}">${mini?"":'<ellipse class="msh" cx="40" cy="74" rx="17" ry="3.500"/>'}<path class="mhalo" d="${MBODY}"/>${m[0]}<ellipse class="mb" cx="31" cy="68" rx="6.500" ry="4"/><ellipse class="mb" cx="49" cy="68" rx="6.500" ry="4"/><path class="mb" d="${MBODY}"/><ellipse class="mbl" cx="40" cy="54" rx="13" ry="10"/><ellipse class="mck" cx="25.500" cy="46" rx="4" ry="2.500"/><ellipse class="mck" cx="54.500" cy="46" rx="4" ry="2.500"/><path class="ml" d="M40 13c-2-5 1-9 6-8-3 1-4 4-2 7"/>${m[1]}${mini?"":m[2]}</g></svg>`};
const rxL=()=>client()?arr(lastPub&&lastPub.players):players;
function rxSeat(uid){ /* Platz dieses Handys in der Spielerliste: Mensch mit r = uid, sonst der erste Mensch am Gastgeber-Handy */
 const L=rxL(),hu=room.host?room.uid:room.hostUid;
 return{L,i:L.findIndex(p=>p&&!p.b&&(p.r?p.r===uid:uid===hu))};
}
/* Stummschalten einzelner Mitspieler: nur im Speicher und nur für diesen Raum-Code (Neuladen oder neuer Raum = alle wieder an) */
let rxMc="",rxMs=new Set(),pmW=null,pmBack=null;
const rxMuted=u=>!!room&&rxMc===room.code&&rxMs.has(u);
function rxWho(i){const L=rxL(),p=L[i],hu=room.host?room.uid:room.hostUid;if(!p||p.b)return null;const u=p.r||hu;if(!u||u===room.uid)return null;
 return{u,n:L.filter(q=>q&&!q.b&&(q.r||hu)===u).map(q=>q.n).join(" & ")}} /* Platz i gehört zu einem anderen Handy? Name = alle Menschen dieses Handys (Stummschalten gilt je Handy) */
function rxOthers(){const s=new Set(),o=[];rxL().forEach((_,i)=>{const w=rxWho(i);if(w&&!s.has(w.u)){s.add(w.u);o.push(w)}});return o} /* je anderes Handy einmal */
function rxMute(u,n){
 if(rxMc!==room.code){rxMc=room.code;rxMs=new Set()}
 const m=!rxMs.has(u);if(m)rxMs.add(u);else rxMs.delete(u);toast(t(m?"rxPmMuted":"rxPmBack")(n));
 if(m)document.querySelectorAll(".rxb").forEach(o=>{if(o.dataset.u===u)o.remove()});
}
const pmIco=m=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${m?'<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'<path d="M16 9q2 3 0 6M18.500 7q4 5 0 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>`;
const pmBtn=(b,o)=>{const m=rxMuted(o.u);b.setAttribute("aria-pressed",String(m));b.setAttribute("aria-label",t(m?"rxPmOn":"rxPm")(o.n));b.innerHTML=pmIco(m)+esc(o.n)}; /* Knopf an Ort und Stelle ändern (Fokus bleibt) */
function pmOpen(o,el){ /* kleines Fenster über/unter dem Platz eines Mitspielers */
 pmClose();pmW=o;pmBack=document.activeElement;const w=$("rxPm"),r=el.getBoundingClientRect(),m=rxMuted(o.u);
 w.innerHTML=`<b id="rxPmT">${esc(t("rxPmWin")(o.n))}</b><button type="button" data-t="1">${esc(t(m?"rxPmOn":"rxPm")(o.n))}</button><button type="button" class="x">${esc(t("adClose"))}</button>`;
 w.classList.remove("hidden");w.style.left=Math.max(8,Math.min(innerWidth-258,r.left+r.width/2-125))+"px";
 w.style.top=(r.bottom+170<innerHeight?r.bottom+6:Math.max(8,r.top-170))+"px";w.querySelector("button").focus();
}
function pmClose(){if(!pmW)return;pmW=null;$("rxPm").classList.add("hidden");if(pmBack&&pmBack.isConnected&&pmBack.focus)pmBack.focus();pmBack=null}
function rxShow(uid,k){
 if(rxOff||!room||!(k>=0&&k<RXN)||uid!==room.uid&&rxMuted(uid))return; /* stummgeschaltet: weder Bild noch Ton */
 const{L,i}=rxSeat(uid),p=L[i],f=i>=0?look(L)[i][1]:myLook().f,b=document.createElement("div");
 const el=i<0?null:screen==="play"?document.querySelector(`#table .seat[data-i="${i}"]`):screen==="room"?document.querySelector(`#roomPlayers .pl:nth-child(${i+1})`):screen==="setup"?document.querySelector(`#players .pl:nth-child(${i+1})`):null;
 document.querySelectorAll(".rxb").forEach(o=>{if(o.dataset.u===uid)o.remove()});
 b.className="rxb";b.dataset.u=uid;b.style.left=b.style.top="0";
 b.innerHTML=`<div class="in">${rxHtml(k,f)}<span class="lb">${esc((p?p.n+": ":"")+t("rxs")[k])}</span></div>`; /* Name immer dabei: der Absender ist auch bei engem Tisch klar */
 document.body.appendChild(b);rxPlace(b,el);setTimeout(()=>b.remove(),RXMS+100);sfx.emote(k);
}
function rxPlace(b,el){ /* Figur (88 px) links, rechts, über oder unter dem Absender-Platz, mittig zu seiner Zeile: dort, wo Figur und Name am wenigsten andere Plätze und den Pot verdecken (bei Gleichstand seitlich) */
 const W=b.offsetWidth||100,H=b.offsetHeight||110,L=b.querySelector(".lb").offsetWidth,cl=(v,a,z)=>Math.max(a,Math.min(z,v)),cx=v=>cl(v,W/2+4,innerWidth-W/2-4),cy=v=>cl(v,48,innerHeight-H+40);
 let x=innerWidth/2,y=cy(110); /* x, y = Mitte der Figur (.rxb ist dort verankert, der Name hängt darunter) */
 if(el){const r=el.getBoundingClientRect(),mx=r.left+r.width/2,my=r.top+r.height/2,os=[...el.parentNode.children].filter(o=>o!==el).map(o=>o.getBoundingClientRect()),pl=screen==="play"&&document.querySelector("#table .potline");
  if(pl)os.push(pl.getBoundingClientRect());let best=1/0;
  const ov=(l,t,w,h)=>os.reduce((a,o)=>a+Math.max(0,Math.min(l+w,o.right)-Math.max(l,o.left))*Math.max(0,Math.min(t+h,o.bottom)-Math.max(t,o.top)),0);
  [[r.left-28,my],[r.right+28,my],[mx,r.top-2-H+44],[mx,r.bottom+46]].forEach(([u,v])=>{u=cx(u);v=cy(v);
   const s=ov(u-44,v-44,88,88)+ov(u-L/2,v+46,L,H-90);
   if(s<best-1){best=s;x=u;y=v}})}
 b.style.left=cx(x)+"px";b.style.top=y+"px";
}
function reactListen(){
 const r=room;r.rx={};r.rxT={};r.rxInit=false;r.srv=0;
 r.unsub.push(r.F.onValue(r.F.ref(r.db,".info/serverTimeOffset"),s=>{r.srv=+s.val()||0}));
 r.unsub.push(r.F.onValue(R("react"),s=>{if(room!==r)return;const v=s.val()||{},first=!r.rxInit;r.rxInit=true;
  Object.keys(v).forEach(u=>{const e=v[u];if(!e||typeof e.t!=="number")return;const old=r.rx[u];r.rx[u]=e.t;
   if(first||u===r.uid||e.t===old||Date.now()+r.srv-e.t>8000)return; /* erster Stand, eigene (schon gezeigt), unverändert, zu alt (z. B. nach Funkloch) */
   const n=Date.now();if(n-(r.rxT[u]||0)<RXGAP)return;r.rxT[u]=n; /* Drossel je Spieler, auch gegen Neuladen oder zweiten Tab */
   rxShow(u,e.k)})}));
}
function rxSend(k){
 if(!room||rxOff||!(k>=0&&k<RXN)||Date.now()<rxCool)return;
 rxCool=Date.now()+RXCD;rxShow(room.uid,k);haptic.tap();rxOpen=false;rxUpdate();setTimeout(rxUpdate,RXCD+50);
 room.F.set(R("react/"+room.uid),{k,t:room.F.serverTimestamp()}).catch(()=>{});
}
function rxDraw(){
 const a=document.activeElement,fk=$("rxBar").contains(a)&&["k","pm","mute"].find(n=>a.dataset[n]!=null),fv=fk&&a.dataset[fk]; /* Fokus über das Neuzeichnen retten (Tastatur) */
 const cool=Date.now()<rxCool,{L,i}=rxSeat(room.uid),f=i>=0?look(L)[i][1]:myLook().f,os=rxOthers();
 $("rxBar").innerHTML=`<div class="rxgrid">`+RXM.map((_,k)=>`<button type="button" data-k="${k}"${cool?" disabled":""} aria-label="${esc(t("rxs")[k])}">${rxHtml(k,f,true)}<span>${esc(t("rxs")[k])}</span></button>`).join("")+`</div>`+
  (os.length?`<div class="rxpm" role="group" aria-labelledby="rxPmH"><b id="rxPmH">${esc(t("rxPmT"))}</b><div>${os.map(o=>`<button type="button" data-pm="${esc(o.u)}"></button>`).join("")}</div></div>`:"")+
  `<button type="button" class="rxmute" role="switch" aria-checked="false" data-mute="1">${esc(t("rxOff"))}</button>`;
 $("rxBar").querySelectorAll("[data-pm]").forEach(b=>pmBtn(b,os.find(o=>o.u===b.dataset.pm)));
 if(fk){const n=[...$("rxBar").querySelectorAll("button")].find(o=>o.dataset[fk]===fv&&!o.disabled)||$("rxBar").querySelector("button:not([disabled])");if(n)n.focus()}
}
function rxUpdate(){ /* Knopf und Leiste: nur im Raum und nicht im Setup; stumm = Leiste und Reaktionen weg, Knopf bleibt als Weg zurück */
 const on=!!room&&screen!=="setup",open=on&&!rxOff&&rxOpen,b=$("rxBtn");
 b.classList.toggle("hidden",!on);b.classList.toggle("off",rxOff);b.classList.toggle("cool",Date.now()<rxCool);
 b.setAttribute("aria-label",t(rxOff?"rxOnBtn":"rxBtn"));b.setAttribute("aria-expanded",String(open));
 if(!open&&$("rxBar").contains(document.activeElement)&&on)b.focus(); /* Leiste zu: Fokus zurück auf den Knopf */
 $("rxBar").classList.toggle("hidden",!open);if(open)rxDraw();
 if(!on||rxOff){document.querySelectorAll(".rxb").forEach(o=>o.remove());pmClose()}
}
$("rxBtn").addEventListener("click",()=>{if(!room)return;
 if(rxOff){rxOff=false;store("hhc-rxoff",false);toast(t("rxOnT"))}else rxOpen=!rxOpen;rxUpdate();
 if(rxOpen){const f=$("rxBar").querySelector("button:not([disabled])");if(f)f.focus()}}); /* Leiste auf: Fokus aufs erste Emote (die Leiste steht im DOM vor dem Knopf) */
$("rxBar").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.mute){rxOff=true;rxOpen=false;store("hhc-rxoff",true);toast(t("rxOffT"));rxUpdate()}
 else if(b.dataset.pm){const o=rxOthers().find(x=>x.u===b.dataset.pm);if(o){rxMute(o.u,o.n);pmBtn(b,o)}}
 else rxSend(+b.dataset.k)});
$("table").addEventListener("click",e=>{const s=e.target.closest(".seat");if(!s||!room||rxOff)return;const o=rxWho(+s.dataset.i);if(o)pmOpen(o,s)}); /* Tipp auf den Platz eines Mitspielers: Emotes von ihm stumm/wieder an */
$("rxPm").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!pmW)return;if(b.dataset.t)rxMute(pmW.u,pmW.n);pmClose()});
document.addEventListener("keydown",e=>{if(e.key!=="Escape"||e.defaultPrevented)return;if(pmW){e.preventDefault();pmClose()}else if(rxOpen){e.preventDefault();rxOpen=false;rxUpdate()}}); /* Escape: erst das Platz-Fenster, dann die Leiste */
document.addEventListener("click",e=>{if(rxOpen&&!e.target.closest("#rxBar,#rxBtn")){rxOpen=false;rxUpdate()}if(pmW&&!e.target.closest("#rxPm,#table .seat"))pmClose()});
/* --- Bedienelemente --- */
$("mpHost").addEventListener("click",()=>{if(!room)openRoom()});
$("mpClose").addEventListener("click",closeRoom);
$("mpJoin").addEventListener("submit",e=>{
 e.preventDefault();const code=$("mpCode").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,""),name=$("mpName").value.trim().slice(0,20);
 if(code.length!==5||!name){mpMsg(t("mpNeedName"));return}
 store("hhc-myname",name);joinRoom(code,name);
});
$("mpName").value=load("hhc-myname","");
{const link=takeRoomParam(),saved=load("hhc-room",null),back=!!(saved&&saved.c&&fbReady());
 if(link!==null)tutAuto=false; /* wer über einen Einladungslink kommt, will in den Raum, nicht ins Tutorial (im Menü bleibt es erreichbar) */
 if(back&&(!link||saved.h||saved.c===link))saved.h?openRoom(saved.c):joinRoom(saved.c,""); /* Wiederverbinden; ein eigener offener Raum geht dem Link vor */
 else if(link===""&&fbReady())mpMsg(t("mpBadLink")); /* ungültiger Link: Meldung, normaler Start */
 else if(link&&fbReady()){const nm=load("hhc-myname","");
  if(nm)joinRoom(link,nm); /* gespeicherter Name: gleich beitreten (nicht vorhandener Raum: Meldung „Kein Raum…“) */
  else{$("mpCode").value=link;mpMsg(t("mpLinkName")(link));setTimeout(()=>{$("mpBox").scrollIntoView({block:"center"});$("mpName").focus()},80)}}}
/* ---------- Bank: Tageskontingent, gratis, niemals kaufbar ----------
   Jeden Tag (UTC) wird auf DAY aufgefüllt. Startchips kommen aus der Bank, der Endstand geht zurück.
   Gespeichert lokal und, sobald online, pro anonymem Firebase-Konto unter users/UID/coins (Regeln: database.rules.json).
   Freiwilliger Clip bei knapper Bank: +AD. Store-App mit AdMob: echter Rewarded-Clip; Web/PWA: Platzhalter-Fenster mit Countdown (AD_SEC), Gutschrift erst nach vollem Ablauf,
   höchstens AD_MAX je UTC-Tag (hhc-ads). Holds sind nie kaufbar. */
const COIN={DAY:2500,AD:1000,AD_ON:true,MIN:500,AD_SEC:15,AD_MAX:3,STREAK:100,STREAK_MAX:500}; /* STREAK: Serien-Bonus der Challenge, je weiterem Tag in Folge +STREAK, höchstens STREAK_MAX */
const today=()=>Math.floor(Date.now()/864e5);
let coins=load("hhc-coins",null),coinDb=null,coinP=null; /* coinP: erfüllt, sobald der Bank-Abgleich mit Firebase durch ist (oder gescheitert) */
function coinFresh(){
 if(!coins||typeof coins.c!=="number"||typeof coins.d!=="number")coins={c:COIN.DAY,d:today()};
 else if(coins.d<today())coins={c:Math.max(coins.c,COIN.DAY),d:today()};
 store("hhc-coins",coins);
}
let coinRT=0;
function coinPush(retry){
 clearTimeout(coinRT); /* jeder Aufruf schickt den ganzen aktuellen Stand: ein älterer Wiederholversuch ist überholt */
 coins=load("hhc-coins",coins); /* immer der gespeicherte Stand (ein zweiter Tab kann ihn geändert haben): ein Wiederholversuch senkt den Server-Stand nie auf einen alten Wert */
 const mk={c:coins.c,d:coins.d};store("hhc-cpend",mk); /* bis der Server den Stand bestätigt hat, gilt er bei Neuladen weiter (coinSync): sonst ginge eine Gutschrift in den ersten 10 s verloren */
 if(coinDb)coinDb.F.set(coinDb.ref,{c:coins.c,d:coins.d,t:coinDb.F.serverTimestamp()}).then(()=>{const p=load("hhc-cpend",null);if(p&&p.c===mk.c&&p.d===mk.d)store("hhc-cpend",null)}).catch(()=>{if((retry||0)<3)coinRT=setTimeout(()=>coinPush((retry||0)+1),11000)}); /* Regeln: Gutschrift erst 10 s nach der letzten Änderung; bis zu 3 Wiederholungen */
 if(client()&&room.name)room.F.set(R("players/"+room.uid),{n:room.name,c:coins.c,...myLook()}).catch(()=>{}); /* Gastgeber sieht, ob die Bank reicht */
}
function coinSync(){
 if(!fbReady())return;
 coinP=fb().then(c=>{const ref=c.F.ref(c.db,"users/"+c.uid+"/coins");
  return c.F.get(ref).then(s=>{const v=s.val();coinDb={F:c.F,ref};
   if(v&&typeof v.c==="number"&&typeof v.d==="number"){const pe=load("hhc-cpend",null),up=!!pe&&pe.d===v.d&&typeof pe.c==="number"&&pe.c>v.c; /* eine noch nicht angekommene Gutschrift gilt weiter */
    coins=up?{c:pe.c,d:pe.d}:{c:v.c,d:v.d};coinFresh();if(up||coins.d!==v.d)coinPush()}
   else{coinFresh();coinPush()}
   renderCoins()})}).catch(()=>{}); /* offline oder Regeln noch alt: lokal weiterspielen */
}
function coinPay(n,force){coins=load("hhc-coins",coins);coinFresh(); /* immer den gespeicherten Stand nehmen: ein zweiter Tab könnte ihn geändert haben */if(coins.c<n&&!force)return false;coins.c=Math.max(0,coins.c-n);store("hhc-coins",coins);coinPush();renderCoins();return true}
function coinAdd(n){if(!(n>0))return;coins=load("hhc-coins",coins);coinFresh();coins.c+=n;store("hhc-coins",coins);coinPush();renderCoins()}
/* Holds-Zähler: steigt der Stand (Gutschrift), zählt die Zahl im Setup sichtbar hoch und zeigt am Ende genau den echten Stand.
   Bewegung reduziert: springt direkt. Abbuchungen und Sprachwechsel zeigen sofort. Erst im Setup (dort ist die Zahl zu sehen) startet das Hochzählen. */
let coinShown=null,coinRaf=0,coinTo=0;
function coinNum(){
 const el=$("coinN"),to=coins.c;cancelAnimationFrame(coinRaf);clearTimeout(coinTo);
 const done=()=>{coinShown=to;el.textContent=chips(to);el.classList.remove("up")};
 if(coinShown==null||to<=coinShown||RM()){done();return}
 if(screen!=="setup")return; /* Zahl ist gerade nicht sichtbar: beim nächsten Setup zählen */
 const from=coinShown,t0=performance.now(),D=Math.min(900,400+(to-from)/4);el.classList.add("up");
 const step=n=>{const k=Math.min(1,(n-t0)/D);if(k>=1){done();return}
  coinShown=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=chips(coinShown);coinRaf=requestAnimationFrame(step)};
 coinRaf=requestAnimationFrame(step);coinTo=setTimeout(done,D+150); /* falls der Browser die Frames anhält: trotzdem der echte Stand */
}
function renderCoins(){
 coinFresh();const low=coins.c<Math.min(startChips,COIN.MIN)||coins.c<startChips;
 $("coinSym").textContent=CUR.sym;$("coinName").textContent=CUR[lang];
 coinNum();
 $("coinInfo").textContent=low?t("noCoins")():t("coinInfo")();
 const lim=adLeft()<=0;
 $("coinAd").classList.toggle("hidden",!(COIN.AD_ON&&low&&!tut));
 $("coinAd").disabled=lim;$("coinAd").textContent=lim?t("adLimit"):t("coinAd")(chips(COIN.AD)); /* Tageslimit erreicht: Knopf grau mit Hinweis */
}
/* Werbeclip nur auf Wunsch, Belohnung erst nach dem ganzen Clip. hhc-ads {d:UTC-Tag, n:Anzahl heute}; hhc-adrun = laufender Platzhalter (Tab-übergreifend, nie zwei gleichzeitig).
   Gutschrift in adClaim: Limit und Marker werden frisch gelesen, der Marker vor dem Buchen gelöscht, das Fenster merkt sich „bezahlt“ – so nie doppelt (Doppelklick, zwei Tabs, Neuladen = Countdown weg).
   Die Bank-Regel (Gutschrift 10 s nach der letzten Änderung) fängt coinPush ab: bis zu 3 Wiederholungen alle 11 s. var statt let: show() ruft adClose schon beim Start. */
var adS=null,adBusy=false;
function adLeft(){const a=load("hhc-ads",null);return COIN.AD_MAX-(a&&a.d===today()&&typeof a.n==="number"?a.n:0)}
function adClaim(id){ /* id: Marker des Platzhalters; bei AdMob leer */
 if(id&&load("hhc-adrun",null)!==id)return false;
 if(adLeft()<=0)return false;
 store("hhc-adrun",null);const a=load("hhc-ads",null),n=a&&a.d===today()&&typeof a.n==="number"?a.n:0;
 store("hhc-ads",{d:today(),n:n+1});coinAdd(COIN.AD);return true;
}
function adClose(){
 if(!adS)return;const s=adS;adS=null;clearInterval(s.iv);if(load("hhc-adrun",null)===s.id)store("hhc-adrun",null);
 $("adWin").classList.add("hidden");$("adLive").textContent="";
 if(screen==="setup"){const b=$("coinAd");if(!b.classList.contains("hidden")&&!b.disabled)b.focus()}
}
function adOpen(){
 if(!(COIN.AD_ON&&adLeft()>0)||adS||adBusy)return;
 if(native&&P.AdMob){adBusy=true;P.AdMob.showRewardVideoAd().then(()=>adClaim()).catch(()=>{}).then(()=>{adBusy=false});return}
 const run=load("hhc-adrun",null);if(run&&typeof run==="string"&&+run.split("-")[0]>Date.now()){toast(t("adBusy"),2600);return}
 const end=Date.now()+COIN.AD_SEC*1000,id=end+"-"+Math.random().toString(36).slice(2,8);
 store("hhc-adrun",id);adS={id,end,done:false,t0:Date.now()};
 $("adWin").classList.remove("hidden");$("adWin").classList.remove("fin");$("adClose").textContent=t("adClose");$("adFill").style.width="0";$("adClose").focus();
 $("adLive").textContent=t("adLive")(COIN.AD_SEC);adTick();adS.iv=setInterval(adTick,250);
}
function adTick(){
 const s=adS;if(!s||s.done)return;const ms=s.end-Date.now();
 if(ms<=0){s.done=true;clearInterval(s.iv);const ok=adClaim(s.id);
  $("adWin").classList.add("fin");$("adClose").textContent=t("adOk");$("adFill").style.width="100%";$("adLeft").textContent=ok?t("adDone")(chips(COIN.AD)):"";
  $("adLive").textContent=ok?t("adDone")(chips(COIN.AD)):"";if(ok)sfx.chips(3);return}
 $("adFill").style.width=Math.round((1-ms/(COIN.AD_SEC*1000))*100)+"%";$("adLeft").textContent=t("adLeft")(Math.ceil(ms/1000));
}
$("coinAd").addEventListener("click",adOpen);
$("adClose").addEventListener("click",adClose);
$("adWin").addEventListener("mousedown",e=>{if(!e.target.closest("button"))e.preventDefault()}); /* Fokus bleibt im Fenster (auch beim zweiten Tipp eines Doppeltipps auf Hintergrund oder Text) */
$("adWin").addEventListener("click",e=>{if(e.target!==$("adWin")||!adS)return;if(Date.now()-adS.t0>700)adClose();else $("adClose").focus()}); /* Doppeltipp auf den Knopf: der zweite Tipp landet auf dem Hintergrund und soll das Fenster nicht gleich schließen */
document.addEventListener("keydown",e=>{if(!adS)return;if(e.key==="Escape")adClose();else if(e.key==="Tab"){e.preventDefault();$("adClose").focus()}}); /* ein einziger Knopf im Fenster: Tab bleibt dort */
/* ---------- Frage melden ----------
   Bei der Auflösung ein kleiner Knopf (Solo, Raum, Gäste, Frage des Tages). Meldung unter feedback/FRAGE_SPRACHE/UID = {r: Grund 0-2 (falsch, veraltet, unklar), x: Text bis 300, t}.
   Regeln: niemand liest (Leo schaut in der Firebase-Konsole), nur die eigene UID, nur einmal je Frage. Lokal: hhc-fbk = Liste gemeldeter Schlüssel (nur Anzeige „Gemeldet“).
   Bewusst einfach: keine Auswertung in der App; Firebase puffert offline selbst, der Dank kommt sofort; wird der Schreibvorgang abgelehnt (schon gemeldet), bleibt es bei „Gemeldet“. */
const FBK=/^[a-z]{2,12}-[0-9]{3,4}_(de|en)$/;
let fbS=null;
function fbKeyOf(id,lg){const k=id+"_"+lg;return typeof id==="string"&&FBK.test(k)?k:""}
function fbQKey(){ /* Schlüssel der gerade aufgelösten Frage; Gäste lesen ihn aus qd (id|Sprache, letzte = aktuelle: verrät nichts Kommendes) */
 if(client()){const qd=arr(lastPub&&lastPub.qd),e=String(qd[qd.length-1]||"").split("|");return fbKeyOf(e[0],e[1])}
 const q=Q[order[qi]];return q?fbKeyOf(q.id,q.lang):"";
}
const fbIsDone=k=>arr(load("hhc-fbk",[])).includes(k);
function fbBtnHtml(k){ /* Knopf für das Ergebnis; ohne Firebase, im Tutorial oder ohne gültigen Schlüssel: nichts */
 if(!k||!fbReady()||tut)return "";const d=fbIsDone(k);
 return `<div class="fbwrap"><button type="button" class="ghost fbbtn" data-fb="${k}"${d?" disabled":""}>${esc(t(d?"fbDone":"fbBtn"))}</button></div>`;
}
function fbMark(k){
 const l=arr(load("hhc-fbk",[])).filter(x=>x!==k);l.push(k);store("hhc-fbk",l.slice(-1000));
 document.querySelectorAll(".fbbtn").forEach(b=>{if(b.dataset.fb===k){b.disabled=true;b.textContent=t("fbDone")}});
}
function fbOpen(k,opener){
 if(fbS||!k||fbIsDone(k))return;
 fbS={k,r:-1,busy:false,op:opener};
 $("fbReasons").innerHTML=t("fbR").map((n,i)=>`<button type="button" data-r="${i}" aria-pressed="false">${esc(n)}</button>`).join("");
 $("fbText").value="";$("fbMsg").textContent="";$("fbSend").disabled=false;fbCount();
 $("fbWin").classList.remove("hidden");$("fbReasons").firstChild.focus();
}
function fbClose(){
 if(!fbS)return;const op=fbS.op;fbS=null;$("fbWin").classList.add("hidden");
 if(op&&document.contains(op)&&!op.disabled)op.focus();
}
function fbCount(){const n=$("fbText").value.length;$("fbCnt").textContent=t("fbCnt")(n)}
function fbSend(){
 const s=fbS;if(!s||s.busy)return;
 if(s.r<0){$("fbMsg").textContent=t("fbNeed");$("fbReasons").firstChild.focus();return}
 const x=$("fbText").value.trim().slice(0,300);s.busy=true;$("fbSend").disabled=true;$("fbMsg").textContent="";
 Promise.race([fb(),new Promise((_,no)=>setTimeout(()=>no(new Error("timeout")),8000))]).then(c=>{
  const v={r:s.r,t:c.F.serverTimestamp()};if(x)v.x=x;
  c.F.set(c.F.ref(c.db,"feedback/"+s.k+"/"+c.uid),v).catch(()=>{}); /* offline gepuffert; abgelehnt = war schon gemeldet */
  fbMark(s.k);if(fbS===s)fbClose();toast(t("fbThanks"),2600);
 },e=>{if(fbS===s){s.busy=false;$("fbSend").disabled=false;$("fbMsg").textContent=fbErrMsg(e,"Anmelden (Frage melden)","auth")}});
}
$("fbReasons").addEventListener("click",e=>{const b=e.target.closest("button[data-r]");if(!b||!fbS)return;
 fbS.r=+b.dataset.r;$("fbMsg").textContent="";$("fbReasons").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"))});
$("fbText").addEventListener("input",fbCount);
$("fbSend").addEventListener("click",fbSend);
$("fbCancel").addEventListener("click",fbClose);
$("fbWin").addEventListener("mousedown",e=>{if(e.target===$("fbWin"))e.preventDefault()});
$("fbWin").addEventListener("click",e=>{if(e.target===$("fbWin")&&fbS&&!fbS.busy)fbClose()});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".fbbtn");if(b&&!b.disabled)fbOpen(b.dataset.fb,b)});
document.addEventListener("keydown",e=>{if(!fbS)return;if(e.key==="Escape")fbClose();else if(e.key==="Tab"){ /* Fokus bleibt im Fenster */
 const f=[...$("fbWin").querySelectorAll("button:not(:disabled),textarea")],a=document.activeElement;
 if(!f.length)return;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
/* ---------- Challenge des Tages ----------
   Fünf Fragen je Tag, für alle gleich: Tag = UTC-Tagesnummer (wie d in der Bank), Schwierigkeit 1, 2, 2, 3, 3. Je Stufe die ids des Grundpakets mit DE
   und EN (sortiert) in fester Folge: Platz (Tag × Fragen der Stufe je Tag + j) × s mod n, s teilerfremd zu n. Eine Frage kommt erst wieder, wenn alle ihrer
   Stufe dran waren (Stand #20: Stufe 1 nach 47 Tagen, 2 nach 86, 3 nach 40). Kommen Fragen dazu, verschiebt sich die Folge (Bewusst einfach).
   Kategorienfilter gelten hier nicht. Je Frage eine Schätzung ohne Tipps, Punkte nach Nähe (chalPts), Summe 0–500 einmal je Tag und Nutzer unter
   challenge/TAG/UID = {s, t}; Regeln: nur einmal, nur heute, Tagesliste erst lesbar mit eigenem Eintrag.
   Lokal: hhc-chal {d: Tag, g: Schätzungen, p: Punkte je Frage, s: Summe (wenn fertig), w: 1 = beim Server angekommen}. Jede Schätzung steht lokal,
   bevor die Antwort erscheint: Neuladen macht bei der nächsten offenen Frage weiter, eine gesehene Antwort lässt sich nicht neu schätzen.
   Bewusst einfach: wer die Website-Daten löscht, bekommt eine neue anonyme Kennung und könnte neu spielen; ein angefangener Tag verfällt um 0 Uhr UTC.
   Alte Frage des Tages: daily/TAG/UID und hhc-daily/hhc-dailyb bleiben unverändert; dlyBonus zahlt nur einen noch offenen alten Bonus aus
   (Bank-Sperre, Merker vor dem Schreiben, fester Stand statt +100: eher einmal verloren als doppelt). */
const DLY={BONUS:100,TRY:6},CH={LV:[1,2,2,3,3],K:2};
let dlyBT=0,dlyTry=0,chal=null,chalRun=0;
function dlyToday(){return Math.floor(Date.now()/864e5)} /* Funktion statt const: chalSync kann schon vor dem Bank-Abschnitt laufen */
const dlyLim=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error("timeout")),8000))]); /* offline bleibt ein Firebase-Aufruf sonst hängen */
const chalRef=k=>chal.F.ref(chal.db,"challenge/"+chal.d+(k?"/"+k:""));
function chalQs(d){ /* die fünf Fragen des Tages, in der Sprache des Spielers */
 const b=ALL.filter(x=>x.pack==="basis"),gcd=(a,c)=>c?gcd(c,a%c):a,out=[];
 const both=id=>b.some(x=>x.id===id&&x.lang==="de")&&b.some(x=>x.id===id&&x.lang==="en");
 for(const lv of new Set(CH.LV)){
  const ids=[...new Set(b.filter(x=>x.difficulty===lv).map(x=>x.id))].filter(both).sort(),n=ids.length,c=CH.LV.filter(x=>x===lv).length;
  if(n<c)return null;
  let s=Math.max(1,Math.floor(n*.618));while(gcd(s,n)!==1)s++;
  for(let j=0;j<c;j++)out.push(ids[((d*c+j)*s)%n]);
 }
 const qs=out.map(id=>b.find(x=>x.id===id&&x.lang===lang));return qs.every(Boolean)?qs:null;
}
/* Punkte nach Nähe (0–100): f = Abstand zur Antwort (innerhalb einer Antwort-Spanne 0) geteilt durch die Breite des Zahlenbereichs p der Frage;
   reicht p über mehrere Zehnerpotenzen (p[0] > 0, p[1]/p[0] ≥ 20), im logarithmischen Maß: f = |ln(Schätzung/Antwort)| / ln(p[1]/p[0]).
   Punkte = 100 × (1 − K × f), K = 2: eine halbe Bereichsbreite daneben = 0. Genau richtig = 100, sonst höchstens 99. Ohne p: f = relativer Fehler.
   Beispiel Eiffelturm (1.665 Stufen, p 200–5.000, log): 1.500 → 94, 1.000 → 68, 500 → 25. */
function chalPts(q,a,v){
 if(!a||v==null||!isFinite(v))return 0;if(a.neg)v=Math.abs(v); /* negative Antworten werden als Betrag geschätzt (Minus steht davor) */
 const x=v<a.lo?a.lo:v>a.hi?a.hi:v;if(x===v)return 100;
 const p=Array.isArray(q.p)&&q.p.length===2&&q.p[1]>q.p[0]?q.p:null;let f;
 if(p&&p[0]>0&&p[1]/p[0]>=20&&x>0)f=v>0?Math.abs(Math.log(v/x))/Math.log(p[1]/p[0]):1;
 else if(p)f=Math.abs(v-x)/(p[1]-p[0]);
 else f=Math.abs(v-x)/Math.max(Math.abs(x),1);
 return Math.max(0,Math.min(99,Math.round(100*(1-CH.K*f))));
}
function chalGet(d){const c=load("hhc-chal",null);return c&&c.d===d&&Array.isArray(c.g)&&Array.isArray(c.p)?c:{d,g:[],p:[],w:0}}
const chalSum=c=>typeof c.s==="number"?c.s:c.p.reduce((s,x)=>s+x,0);
const chalFmt=(v,a)=>(a&&a.neg?"−":"")+fmt(v)+(a&&a.unit?" "+a.unit:"");
function chalSync(){ /* Startknopf: heute fertig = abgehakt; im Raum ausgeblendet (keine const hier: läuft schon beim ersten toSetup) */
 const c=chalGet(dlyToday()),fin=c.p.length>=5||typeof c.s==="number",done=fin&&!!c.w; /* fertig, aber nicht beim Server: „noch nicht gesendet“ (Öffnen sendet) */
 $("dlyBtn").classList.toggle("done",done);$("dlyBtn").classList.toggle("hidden",!!room);
 const st=chalStreak();$("dlyBtnT").innerHTML=esc(t("dlyBtn"))+(fin?` <small>· ${esc(t(done?"dlyDone":"chNotSent"))}</small>`:"")+(st?`<small class="dstk">${esc(t("chStreak")(st))}</small>`:"");
}
function chalMsg(m){$("dMsg").textContent=m||""}
function chalOpen(){
 if(room||tut)return;
 const run=++chalRun,d=dlyToday();chal={d,qs:null,uid:null,busy:false,rev:false,i:-1};
 show("daily");$("dQ").textContent="";$("dStep").textContent="";$("dForm").classList.add("hidden");$("dRes").classList.add("hidden");$("dRes").innerHTML="";bar("",t("cancel"));
 if(!fbReady()){chalMsg(t("dlyNoFb"));return}
 chalMsg(t("dlyLoad"));let w="Anmelden",p="auth"; /* Vorgang und Pfad für die Konsole */
 (packsP||Promise.resolve()).then(()=>{
  if(run!==chalRun)return;const qs=chalQs(d);if(!qs){chalMsg(t("dlyErr"));return}
  chal.qs=qs;
  return dlyLim(fb()).then(c=>{if(run!==chalRun)return;chal.F=c.F;chal.db=c.db;chal.uid=c.uid;
   if(fbOffline())throw new Error("offline"); /* sofort melden statt 8 s warten */
   w="challenge lesen";p="challenge/"+d+"/UID";
   return dlyLim(c.F.get(chalRef(c.uid))).then(s=>{if(run!==chalRun)return;const o=s.val();chalMsg("");
    if(o&&typeof o.s==="number"){chalKeep(o.s,d);chalFinal(run,true);return} /* heute schon eingetragen (anderer Tab, Neuladen nach dem Senden) */
    chalStep()})})
  .catch(e=>{if(run!==chalRun)return;fbLog(e,w,p);const c=chalGet(d);if(c.p.length>=5||typeof c.s==="number"){chal.cerr=e;chalMsg("");chalFinal(run,true)}else chalMsg(fbErrMsg(e))}); /* offline/Fehler: wer fertig ist, sieht sein Ergebnis */
 });
}
function chalKeep(s,d){const c=chalGet(d);c.s=s;c.w=1;store("hhc-chal",c)} /* Stand des Servers gilt */
function chalStep(){ /* nächste offene Frage; alle beantwortet: Ergebnis */
 const c=chalGet(chal.d),i=c.p.length;chal.rev=false;chal.i=i;
 if(i>=chal.qs.length||typeof c.s==="number"){chalFinal(chalRun,false);return}
 infoHide();const q=chal.qs[i],a=parseAnswer(q);chal.ans=a;
 $("dStep").textContent=t("chStep")(i+1,chal.qs.length)+" · "+t("chLv")[Math.min(2,Math.max(0,(q.difficulty||1)-1))];
 $("dQ").textContent=q.q;$("dRes").classList.add("hidden");$("dRes").innerHTML="";
 $("dForm").classList.remove("hidden");$("dUnit").textContent=a?a.unit:"";$("dNeg").classList.toggle("hidden",!(a&&a.neg));$("dIn").value="";$("dPrev").textContent="";
 bar("",t("dlySend"));setTimeout(()=>$("dIn").focus(),50);
}
function chalGuess(){ /* Schätzung zuerst lokal speichern, dann Antwort und Punkte zeigen */
 if(!chal||!chal.qs)return;const v=parseGuess($("dIn").value);
 if(v==null||Math.abs(v)>1e12){$("dPrev").textContent=t("dlyBad");return}
 const c=chalGet(chal.d),i=c.p.length;if(i!==chal.i){chalStep();return} /* ein anderer Tab war schneller: dort weitermachen */
 const q=chal.qs[i],a=chal.ans,pt=chalPts(q,a,v),last=i+1>=chal.qs.length;
 c.g.push(v);c.p.push(pt);if(last)c.s=chalSum(c);store("hhc-chal",c);
 haptic.answer();chal.rev=true;$("dForm").classList.add("hidden");
 const el=$("dRes");
 el.innerHTML=`<div class="dans"><span>${esc(t("answer"))}</span><b>${esc(q.a)}</b><span>${esc(t("dlyYour"))}: ${esc(chalFmt(v,a))}</span></div>`+
  `<div class="cpts"><b>${esc((pt===100?t("chExact")+" ":"")+t("chPts")(pt))}</b><i style="--w:${pt}%"></i></div>`+
  `<p class="dnote">${esc(t("chSoFar")(chalSum(c)))}</p>${q.n?`<div class="infohost" id="infoD" role="status" aria-live="polite" aria-label="${esc(t("info"))}"></div>`:""}`+fbBtnHtml(fbKeyOf(q.id,q.lang));
 el.classList.remove("hidden");infoShow("infoD",q.n);el.classList.add("fresh");haptic.reveal();chal.revT=Date.now();
 bar("",t(last?"chSee":"chNext"));chalSync();
}
function chalFinal(run,again){ /* alle fünf beantwortet: Punkte einmal senden, dann Vergleich */
 const c=chalGet(chal.d);if(typeof c.s!=="number"){c.s=chalSum(c);store("hhc-chal",c)}
 $("dForm").classList.add("hidden");$("dStep").textContent="";$("dQ").textContent="";chal.rev=false;bar("",t("cancel"));chalSync();if(!again)chal.revT=Date.now();
 if(!c.w){chalSend(run,again);return}
 chalFinished(c.d,c.s);chalCmp(run,again);
}
function chalSend(run,again){
 const d=chal.d,s=chalGet(d).s,o=chal;
 if(!chal.uid||fbOffline()){chalRender(again,{err:chal.uid?new Error("offline"):chal.cerr||new Error("offline"),unsent:true});return} /* offline würde der Schreibvorgang nur warten */
 o.busy=true;
 chalPut(chal.F,chalRef(chal.uid),s)
  .then(v=>{o.busy=false;chalKeep(v,d);chalFinished(d,v);chalSync();if(run===chalRun)chalCmp(run,again)},e=>{o.busy=false;fbLog(e,"challenge schreiben","challenge/"+d+"/UID");if(run===chalRun)chalRender(again,{err:e,unsent:true})}); /* angekommen zählt immer (auch wenn der Spieler schon zurück ist), nur das Zeichnen hängt am Lauf */
}
function chalPut(F,ref,s){ /* Punkte einmal eintragen; abgelehnt: vielleicht schon aus einem anderen Tab eingetragen, sonst bleibt der ursprüngliche Fehler */
 return dlyLim(F.set(ref,{s,t:F.serverTimestamp()})).then(()=>s,e0=>dlyLim(F.get(ref)).then(x=>{const o=x.val();if(o&&typeof o.s==="number")return o.s;throw e0},()=>{throw e0}));
}
let chalRT=false;
function chalResend(){ /* beim Start und wenn das Netz zurückkommt: heute fertig, aber noch nicht beim Server (offline beendet) → still nachsenden, dann Serie und Bonus */
 const d=dlyToday(),c=chalGet(d);if(chalRT||typeof c.s!=="number"||c.w||!fbReady()||(chal&&chal.busy))return;
 chalRT=true;
 dlyLim(fb()).then(x=>{if(fbOffline())throw new Error("offline");return chalPut(x.F,x.F.ref(x.db,"challenge/"+d+"/"+x.uid),c.s)})
  .then(v=>{chalKeep(v,d);chalSync();return(coinP||Promise.resolve()).then(()=>chalFinished(d,v))},()=>{}).then(()=>{chalRT=false}); /* Bonus erst nach dem Bank-Abgleich */ /* Fehler: still, das Öffnen der Challenge sendet ebenfalls */
}
addEventListener("online",()=>setTimeout(chalResend,1500));
function chalCmp(run,again){
 if(!chal.uid||fbOffline()){chalRender(again,{err:chal.cerr||new Error("offline")});return}
 dlyLim(chal.F.get(chalRef())).then(x=>x.val()||{}).then(list=>{if(run===chalRun)chalRender(again,{list})},err=>{fbLog(err,"challenge Tagesliste lesen","challenge/"+chal.d);if(run===chalRun)chalRender(again,{err})});
}
/* Übergabe für Serie und Bonus (Teil C2): kommt an, sobald die Punkte s eines Tages d beim Server sind (frisch gesendet oder beim Öffnen gefunden).
   Kann je Tag mehrfach kommen (Neuladen, zweiter Tab, erneutes Öffnen): dort je Tag nur einmal zählen und gutschreiben. */
function chalStreak(){ /* aktuelle Serie für die Anzeige: heute oder gestern gezählt, sonst keine */
 const g=load("hhc-streak",null);return g&&typeof g.n==="number"&&typeof g.d==="number"&&g.n>=1&&g.d>=dlyToday()-1&&g.d<=dlyToday()?g.n:0;
}
/* Serie und Bonus: hhc-streak {d: letzter gezählter Tag, n: Länge, b: Tag der letzten Gutschrift, a: Betrag dieser Gutschrift}. Bewusst einfach: lokal je Gerät (die anonyme Kennung
   gehört ohnehin zum Gerät; aus Firebase lesen brächte nichts und bräuchte bis zu n Abfragen). Ein ausgelassener Tag setzt auf 1 zurück.
   Im Bank-Lock: Zählung und Gutschrift laufen in einem Zug; der Marker b steht vor coinAdd, coinAdd selbst speichert sofort lokal (die 10-s-Regel fängt coinPush mit Wiederholungen ab). */
function chalFinished(d,s){
 if(d!==dlyToday())return; /* nur der heutige Tag zählt (die Regeln erlauben auch nur heute) */
 bankLock(()=>{
  const g=load("hhc-streak",null)||{},ok=typeof g.d==="number"&&typeof g.n==="number";
  let n=ok?g.n:0,b=typeof g.b==="number"?g.b:0,a=typeof g.a==="number"?g.a:0;
  if(!ok||g.d<d){n=ok&&g.d===d-1?n+1:1;store("hhc-streak",{d,n,b,a})} /* je Tag nur einmal zählen */
  else if(g.d>d)return; /* Uhr zurückgestellt: nichts tun */
  if(b<d){const amt=n>=2?Math.min(COIN.STREAK_MAX,(n-1)*COIN.STREAK):0;
   b=d;a=amt;store("hhc-streak",{d,n,b,a}); /* Marker vor dem Gutschreiben: nie doppelt */
   if(amt>0){coinAdd(amt);sfx.chips(3)}}
  chalStreakShow();
 });
}
function chalStreakShow(){ /* Zeile im Ergebnis und Startknopf nachführen (das Ergebnis kann schon vor der Zählung gezeichnet sein) */
 chalSync();const el=$("dStreak"),g=load("hhc-streak",null),n=chalStreak();if(!el)return;
 el.innerHTML=n?`<span>${esc(t("chStreak")(n))}</span>`+(g&&g.b===dlyToday()&&g.a>0?`<b>${esc(t("chStreakBonus")(g.a))}</b>`:""):"";
}
function chalRender(again,r){ /* Gesamtpunkte, die fünf Antworten, Vergleich: Anteil der anderen mit weniger Punkten, Gleichstand zählt halb */
 const c=chalGet(chal.d),el=$("dRes");let cmp;
 if(r.unsent)cmp=t("chUnsent")+" "+fbErrMsg(r.err);
 else if(!r.list)cmp=fbKind(r.err)!=="other"?fbErrMsg(r.err):t("dlyNoCmp"); /* offline/verweigert: die echte Ursache nennen */
 else{const o=Object.keys(r.list).filter(u=>u!==chal.uid&&r.list[u]&&typeof r.list[u].s==="number").map(u=>r.list[u].s);
  cmp=o.length?t("chBetter")(Math.round(100*(o.filter(x=>x<c.s).length+o.filter(x=>x===c.s).length/2)/o.length)):t("chFirst")}
 const qs=chal.qs,rows=qs&&c.p.length===qs.length&&c.g.length===qs.length?`<p class="dnote">${esc(t("chList"))}</p><ol class="clist">`+
  qs.map((q,i)=>`<li><em>${esc(q.q)}</em><span>${esc(q.a)} · ${esc(t("dlyYour"))}: ${esc(chalFmt(c.g[i],parseAnswer(q)))}</span><b>${c.p[i]}</b></li>`).join("")+"</ol>":"";
 el.innerHTML=`<div class="dans"><span>${esc(t("chTotal"))}</span><b>${c.s} <small>${esc(t("chOf"))}</small></b></div><p class="dbig">${esc(cmp)}</p><p class="dstreak" id="dStreak"></p>`+
  (r.unsent?`<button type="button" class="ghost" id="dRetry">${esc(t("chRetry"))}</button>`:"")+rows+`<p class="dnote">${esc(t("chNextDay"))}</p>`;
 el.classList.remove("hidden");el.classList.toggle("fresh",!again);if(!again)haptic.reveal();chalStreakShow();
}
function dlyBonus(){ /* offener Bonus? Einmal je geschätztem Tag; „zu früh“ (Bank-Regel 10 s) oder offline: in 11 s erneut, höchstens TRY-mal je Laden */
 clearTimeout(dlyBT);
 const due=()=>{const g=load("hhc-daily",null);return g&&typeof g.d==="number"&&!(load("hhc-dailyb",0)>=g.d)?g:null};
 if(!due()||!coinP)return;
 coinP.then(()=>bankLock(()=>{
  const g=due();if(!g)return true;if(!coinDb)return false;
  const prev=load("hhc-dailyb",0);store("hhc-dailyb",g.d); /* Merker zuerst: nie doppelt */
  coins=load("hhc-coins",coins);coinFresh();const c=coins.c+DLY.BONUS;
  return dlyLim(coinDb.F.set(coinDb.ref,{c,d:coins.d,t:coinDb.F.serverTimestamp()})).then(()=>{
   coins=load("hhc-coins",coins);coinFresh();coins.c+=DLY.BONUS;store("hhc-coins",coins);if(coins.c!==c)coinPush(); /* ein anderer Tab hat dazwischen gebucht: dessen Stand mitschicken */
   renderCoins();sfx.chips(3);return true},()=>{store("hhc-dailyb",prev);return false});
 })).then(ok=>{if(ok)dlyTry=0;else if(++dlyTry<=DLY.TRY)dlyBT=setTimeout(dlyBonus,11000)});
}
$("dlyBtn").addEventListener("click",chalOpen);
$("dBack").addEventListener("click",()=>chalMain(true));
$("dForm").addEventListener("submit",e=>{e.preventDefault();chalGuess()});
$("dIn").addEventListener("input",()=>{const v=parseGuess($("dIn").value);$("dPrev").textContent=v==null||!chal?"":"= "+chalFmt(v,chal.ans)});
$("dRes").addEventListener("click",e=>{if(e.target.closest("#dRetry")&&chal&&!chal.busy)chalSend(chalRun,true)});
function chalMain(back){ /* Hauptknopf: Schätzung abschicken, nächste Frage, sonst zurück */
 if(!back&&chal&&Date.now()-(chal.revT||0)<400)return; /* Doppelklick: der zweite Tipp überspringt nicht die eben gezeigte Auflösung */
 if(!back&&chal&&!$("dForm").classList.contains("hidden")){chalGuess();return}
 if(!back&&chal&&chal.rev){chalStep();return}
 chalRun++;chal=null;$("mainBtn").disabled=false;toSetup(); /* offener alter Bonus-Versuch läuft weiter */
}
/* ---------- Fragenpakete ----------
   questions/packs.json listet die Pakete. free:true = für alle, sonst nur wenn freigeschaltet (hhc-packs,
   später per In-App-Kauf mit product-ID). Ausgewählte Pakete: hhc-packsel. Auswahl erscheint erst ab 2 Paketen. */
let PACKS=[],packSel=load("hhc-packsel",[]),packsP=null; /* packsP: erfüllt, sobald die Fragen geladen sind */
const owned=()=>{const o=load("hhc-packs",[]);return PACKS.filter(p=>p.free||(Array.isArray(o)&&o.includes(p.id)))};
const validQ=x=>x&&x.q&&Array.isArray(x.h)&&x.h.length===3&&x.a&&parseAnswer(x);
function loadPacks(){
 return packsP=fetch("questions/packs.json").then(r=>r.json()).catch(()=>[{id:"basis",free:true,file:"questions.json"}]).then(list=>{
  PACKS=Array.isArray(list)?list.filter(p=>p&&p.id&&p.file):[];
  const mine=owned();
  if(!Array.isArray(packSel)||!packSel.some(id=>mine.some(p=>p.id===id)))packSel=mine.map(p=>p.id);
  return Promise.all(mine.map(p=>fetch("questions/"+p.file).then(r=>r.json()).then(d=>(Array.isArray(d)?d:[]).filter(validQ).map(x=>(x.pack=p.id,x))).catch(()=>[])));
 }).then(parts=>{ALL=[].concat(...parts);
  const ids=catIds();catSel=catSel.filter(c=>ids.includes(c));if(catSel.length>=ids.length)catSel=[]; /* gespeicherte Wahl bereinigen */
  renderPacks();renderCats()}).catch(()=>{ALL=[]});
}
/* ---------- Fragenkategorien ----------
   Feld category in den Fragen. hhc-cats = gewählte Kategorien, leer = alle (Standard). Wirkt zusätzlich zur Paket-Auswahl.
   Bei „Alle“ wählt der erste Tipp genau eine Kategorie, danach schaltet jeder Tipp um; leer geht nicht. Im Raum veröffentlicht der Gastgeber die Wahl (cs). */
const CATORDER=["geography","history","science","nature","tech","sports","culture","everyday"];
function catIds(){const p=[...new Set(ALL.map(x=>x.category).filter(Boolean))];return[...CATORDER.filter(c=>p.includes(c)),...p.filter(c=>!CATORDER.includes(c)).sort()]}
const catName=c=>(t("cats")||{})[c]||c;
const catShow=a=>a.length?[...a].sort((x,y)=>CATORDER.indexOf(x)-CATORDER.indexOf(y)).map(catName).join(", "):t("catAll");
function renderCats(){
 const ids=catIds(),box=$("catBox");box.classList.toggle("hidden",ids.length<2);if(ids.length<2)return;
 $("catSeg").innerHTML=`<button data-v="" aria-pressed="${!catSel.length}">${esc(t("catAll"))}</button>`+ids.map(c=>`<button data-v="${esc(c)}" aria-pressed="${catSel.includes(c)}">${esc(catName(c))}</button>`).join("");
 const n=pool().length,few=rounds>0&&n<rounds;
 $("catInfo").textContent=few?t("catFew")(n):t("catCount")(n);$("catInfo").classList.toggle("few",few);
}
$("catSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const id=b.dataset.v,ids=catIds();let next;
 if(!id)next=[];
 else if(!catSel.length)next=[id];
 else{next=catSel.includes(id)?catSel.filter(x=>x!==id):[...catSel,id];if(!next.length)return;if(next.length>=ids.length)next=[]}
 if(JSON.stringify(next)===JSON.stringify(catSel))return;
 catSel=next;store("hhc-cats",catSel);invalidate();renderCats();bar("",t("start"));schedulePub();
});
function renderPacks(){
 const mine=owned();$("packBox").classList.toggle("hidden",mine.length<2);if(mine.length<2)return;
 $("packSeg").innerHTML=mine.map(p=>`<button data-v="${esc(p.id)}" aria-pressed="${packSel.includes(p.id)}">${esc((p.name&&p.name[lang])||p.id)}</button>`).join("");
}
$("packSeg").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const id=b.dataset.v;
 const next=packSel.includes(id)?packSel.filter(x=>x!==id):[...packSel,id];if(!next.length)return;
 packSel=next;store("hhc-packsel",packSel);invalidate();renderPacks();renderCats();bar("",t("start"));
});
document.addEventListener("click",e=>{if(infoHost&&e.target.closest&&e.target.closest(".infob"))infoHide()}); /* Tippen irgendwo auf die Bubble schließt */
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&infoHost&&!e.defaultPrevented)infoHide()});

/* ---------- Start ---------- */
toSetup();
loadPacks();coinSync();if(fbReady())dlyBonus(); /* offener Bonus der alten Frage des Tages (zu früh, Neuladen): jetzt nachholen */
chalResend(); /* offline beendete Challenge: still nachsenden */
if(tutAuto&&!room&&!load("hhc-tut",false))tutStart(); /* ganz neu: Übungsrunde beim ersten Start; bestehende Nutzer bekommen sie nur über den Menüknopf */
})();
