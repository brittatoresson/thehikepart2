
Status uppdaterad 2026-10-29 mot den lokala koden. Senaste ändringarna är inte publicerade.
Avbockat betyder implementerat i koden, inte verifierat i Firebase-produktion.

## Tankar från 2026-10-25

- [x] Inloggningslösning: beslutat 2026-12-13 att behålla e-post och lösenord. Inbjudan skickas via mejl med länk och inbjudningskod. Koden kontrolleras nu på servern och glömt lösenord finns.
- [x] Johanna vill ha en finare logga - klar enligt Britta 2026-12-13.
- [ ] Ny font på Britta och Johanna - samma som på inbjudan. Imperial Script används nu (bytt från Pinyon Script 1 nov 2026 för ett klassiskt &-tecken); överensstämmelse med inbjudan återstår att bekräfta.
- [ ] "Vill du få uppdateringar" - ska det verkligen vara valfritt? Webbpush/PWA finns implementerat, men plattformsverifiering och beslut om upplägget återstår.
- [x] Adress: Rappestads kyrka, Johan Bergströmsväg 1, 583 91 Rappestad (Vikingstads församling) på startsidan med kartlänk och i FAQ:s standardsvar. Festen i Olais lada står på startsidan (egen kartlänk, söker på "Olais lada, Linköping" tills exakt adress är bekräftad) och i FAQ:s första svar. Befintlig adminsparad FAQ måste uppdateras separat.
- [x] FAQ: vigseln hålls inomhus. Uppdaterat standardsvar; befintlig adminsparad FAQ måste uppdateras separat.
- [x] FAQ om kvällsbuss från festlokalen till Linköpings centrum. Inlagt separat från den allmänna transportfrågan; tider och hållplatser anges inte innan de bekräftats.
- [x] Klädkod: mörk kostym. Inlagt i FAQ:s standardsvar och på inspirationssidan; befintlig adminsparad FAQ måste uppdateras separat.
- [x] Musik: ändra placeholder till Natasha Bedingfield och Unwritten.
- [x] Musik: förbättra kontrasten för namnet på den som önskat låten.
- [x] Musik: rätta hjärt-/gillaknappen. Lägga till och ta bort röst är implementerat; backendtester godkända.
- [x] Foto: skaparen kan ta bort sin egen bild. Kräver bekräftelse och gäller före 7 juni 2027 kl. 00.00 svensk tid; backendtester godkända. Produktionsregler återstår att verifiera.
- [x] Byt "Öppna din epostklient" till "Skicka ett mail till brudparet".
- [x] Flytta logga ut-knappen från Kontakt till startsidan. Pågående utloggning och eventuella fel visas.
- [x] Exportera gästlistan och matpreferenser till Excel-kompatibel CSV via admin.

## Nya features

- [x] Klädkod: radbrytning och "Vill du ha mer inspiration, klicka här!" med länk till en ny sida med klädguiden.
- [x] "Lyssna på Spotify" och Spotify-länk under inkomna låtönskningar i gäst- och adminvyn. Länken öppnar sökresultat för låt och artist enligt tidigare beslutad söklänksmodell, inte en garanterad specifik inspelning.
- [x] Fixa gilla-knappen på inkomna låtönskningar, se ovan.
- [x] Musik: gästen kan ta bort sina egna låtönskningar och admin alla, med bekräftelse. Kräver publicerade Firestore-regler.
- [x] Musik: kompaktare låtkort så att fler får plats i mobilvyn.
- [x] FAQ: lägg till "Hur funkar transport under dagen?" i standardfrågorna med tillfälligt svar. Om FAQ redan sparats via admin måste frågan också läggas till där; produktionsinnehållet är inte verifierat.
- [x] OSA: även "Tyvärr nej" tillåter svar åt flera personer. Admin och CSV-export hanterar personerna.
- [x] Intro-animation vid första öppningen varje dag: ett kuvert med Johannas eget lacksigill (BJ-monogram) öppnas och startsidan stiger upp ur det som ett litet kort och växer till full storlek. Hoppas över med tryck; `?intro=1` spelar den igen.
- [x] Foto: välj och ladda upp flera bilder samtidigt (tre åt gången parallellt, resten köas). Bilderna skalas ned i webbläsaren till högst 2560 px som JPEG innan uppladdning, vilket gör uppladdning och galleri snabbare och tar bort EXIF/GPS. HEIC som webbläsaren inte kan läsa och GIF laddas upp oförändrade.
- [x] Foto: helskärmsvisningen stängs med telefonens bakåtknapp precis som med krysset (öppen bild ligger i adressen som `?bild=<id>`). Svep mellan bilderna i aktuell filtrering; pilar och Escape fungerar på dator. Svep lägger inga nya historiksteg, så bakåt stänger alltid direkt.
- [x] Navigering: byte av flik i bottenmenyn visar den nya sidan från toppen; tryck på aktiv flik scrollar mjukt upp.

## Önskemål 2026-12-13

- [x] Uppvärmning (tidigare kallad förfest) dagen före bröllopet, fredag 4 juni 2027: alla gäster bjuds in. O.S.A. har en ja/nej-fråga per person för den som kommer på bröllopet; admin och CSV-export visar svaren.
- [ ] Uppvärmning: tid, plats och eventuella spel/quiz är inte bestämda. Inget infokort på startsidan än.
- [x] Testmiljö med påhittad data: lokala Firebase-emulatorer i Docker (`npm run emulators`, `npm run emulators:seed`, `npm run dev:emulator`). Går inte att dela med Johanna eller nå utanför det egna nätverket. En delad staging i ett eget Firebase-projekt är bortvald tills vidare.
- [x] Glömt lösenord: länk från inloggningen, mejl på svenska från Firebase och neutral bekräftelse.
- [x] iPhone: tips om att lägga till appen på hemskärmen för notiser, eftersom en Safari-flik inte kan ta emot push.
- [ ] Pushnotiser ska nå gästen även när appen inte är öppen. Fungerar redan via service workern; på iPhone bara när appen öppnas från hemskärmen. Testas av Britta. En enhet per gäst räcker; mejl och sms till gäster är bortvalt tills vidare.
- [ ] Innan inbjudan skickas (beslut 2026-12-13): bygg ”Senaste nytt” på startsidan med de senaste notiserna, så att gäster utan push också ser nyheter. Överväg en rad i inbjudningsmejlet om att iPhone-användare lägger appen på hemskärmen för att få notiser.

## Övriga frågor

- [x] Hur hostas hemsidan? Löst enligt Britta 2026-12-13.

## Verifiering och återstående arbete efter repogenomgång

- [x] Rättad lintkonfiguration för React, Node/CommonJS, tester och service worker.
- [x] Tydliga laddnings- och felmeddelanden i adminlistor och bildgalleri.
- [x] FAQ-formuläret låses medan sparande pågår så att pågående ändringar inte skrivs över av svaret.
- [x] Push deduplicerar mottagartokens och delar upp utskick i grupper om högst 500.
- [x] Borttagen extra bakgrundsnotis som kunde visas utöver FCM:s automatiska notis.
- [x] Cachefel får inte dölja ett lyckat nätverkssvar; andra appars cache raderas inte vid service worker-uppdatering.
- [x] OSA-direktlänken bevaras även via registreringslänken; registrering visar fel vid saknad konfiguration eller tomt namn.
- [x] Bildval valideras mot Storage-gränsen: bildtyp och mindre än 10 MiB efter nedskalning.
- [ ] Regeltester: körs nu i Docker med `npm run test:rules:docker`. Regler och funktioner är inte publicerade.
- [ ] Publicera funktioner/webbapp och uppdatera redan sparad FAQ via admin.
- [x] Minska huvudbundlen: sidorna bakom inloggningen laddas vid behov och React/Firebase ligger i egna chunks; bygget varnar inte längre för filer över 500 kB.
- [x] Responsivitet i mobil: formulärfält har 16 px text så att iOS Safari inte zoomar vid fokus, OSA-rutan använder synlig skärmhöjd (dvh), gästernas Ta bort-knappar har minst 44 px tryckyta, korta sidor scrollar inte i installerad app, och hover-effekter gäller bara enheter med mus.
- [ ] Responsivitet, ej åtgärdat: liten text i bottenmeny och nedräkning (designbeslut), intro-animationen går utanför skärmen i liggande läge.
- [ ] Minska de statiska bilderna, t.ex. hero-bilderna (~300 kB vardera). Klädkodsbilden är ersatt av en HTML-sida med separata WebP-bilder (2026-12-20).
- [ ] Bekräfta toastmasterns riktiga e-postadress; nuvarande adress är markerad som TODO i koden.
- [ ] ~~Förbättra dialogernas fokusfälla, Escape-stängning och återställning av fokus.~~ Bortvalt 2026-12-13.
- [x] Inbjudningskoden kontrolleras av serverfunktionen `registerGuest` (hemligheten `INVITE_CODE`). Profiler skapas bara av servern och gästinnehåll kräver profil. Kräver publicering: hemlighet, funktioner, webbapp och sist regler.
- [ ] Förbättra pushlivscykeln: hantera utgångna tokens och återupptagning efter delvis misslyckade utskick. Flera enheter per gäst behövs inte (beslut 2026-12-13).
