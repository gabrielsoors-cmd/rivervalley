# rivervalley.se

Sajten för River Valley Countryfestival, countryfestivalen på Boggbergets
festplats i Evertsberg, Älvdalen. Arrangeras av Vildbyn.

Vanlig HTML och CSS på GitHub Pages, utan byggsteg. Allt som pushas till `main`
går live direkt.

**Läge just nu: utkast.** Sajten ligger på
`gabrielsoors-cmd.github.io/rivervalley/` och är dold för Google (`noindex`).
Den gamla Wix-sajten ligger kvar på www.rivervalley.se tills ni byter.

## Sidor

| Fil | Sida |
| --- | --- |
| `index.html` | Hem. Heron är en skärmhöjd på dator; i stående mobil visas hela bilden med loggan under |
| `biljetter.html` | Biljetter & camping (Kwikk-butikerna) |
| `program.html` | Program 2027, scener, tidigare artister, Open Stage |
| `festivalen.html` | Om festivalen, aktiviteter, var med, press |
| `boende.html` | Festivalcampen, boende i Evertsberg och Älvdalen |
| `praktisk-info.html` | Hitta hit, regler, ålder, vanliga frågor |
| `galleri.html` | Album från 2026 och 2024 (byggs från `_build/galleri.json`) |
| `kontakt.html` | Kontakt |
| `kopvillkor.html` | Köpvillkor för biljetter och camping (RV-VILLKOR) |
| `integritetspolicy.html` | Integritetspolicy (RV-INTEGRITET) |
| `cookies.html` | Vilka cookies som används (RV-COOKIES) |
| `404.html` | Visas när en sida saknas (absoluta sökvägar, se RV-ADRESS) |
| `festivalpass.html`, `aktiviteter.html`, `kontakta-oss.html`, `artister.html`, `boka-boende.html` | Gamla Wix-adresser som skickar vidare till nya sidor |

## Markeringar i koden

Sök efter dessa för att hitta rätt ställe direkt:

| Markering | Var | Vad |
| --- | --- | --- |
| `RV-SLAPP` | `_build/partials/head.html` | När biljetterna släpps (fredag 4 dec 2026 kl. 12.00). Styr nedräkningen, "Släpps kl. 12.00"-texterna, nyhetsbandet och när Kwikk-butiken laddas |
| `RV-NEDRAKNING` | `index.html`, `biljetter.html`, `js/main.js`, `css/style.css` | Nedräkningen. `.bara-fore-slapp` syns bara före släppet, `.bara-efter-slapp` bara efter |
| `RV-DATUM` | `js/main.js` | När festivalen öppnar och stänger |
| `RV-BILJETTER` | `biljetter.html` | Biljettbutiken (Kwikk), se Biljetterna nedan |
| `RV-CAMPING` | `biljetter.html` | Campingbutiken (Kwikk) |
| `RV-BUTIK` | `js/main.js` | Laddar Kwikk-butikerna vid biljettsläppet |
| `RV-STUBBAR` | `biljetter.html` | Biljettstubbarna. `data-kop` = artikelnumret i Kwikk |
| `RV-KOP` | `js/main.js` | Klick på en stubbe lägger biljetten i varukorgen och öppnar kassan |
| `RV-POLICY` | `_build/partials/footer.html` | Länkarna till köpvillkor, integritetspolicy och cookies |
| `RV-PROGRAM` | `program.html` | Dagarna, artisterna och öppettiderna |
| `RV-EVENT-DATA` | `index.html`, `program.html` | Strukturerad data för Google och AI-sök (datum, plats, koordinater) |
| `RV-PRESS` | `festivalen.html` | Pressarkivet, en lista per år |
| `RV-KARTA` | `praktisk-info.html` | Kartan och koordinaterna till Boggberget |
| `RV-GSC` | `_build/partials/head.html` | Plats för Google Search Consoles verifieringstagg |
| `RV-HERO` | `index.html` | Hero-bilden (fyra väninnor i hatt, 2026). Samma bild ligger i delningsbilden |
| `RV-FAQ-DATA` | `praktisk-info.html` | Vanliga frågor för Google |
| `RV-UTKAST` | `_build/partials/head.html` | `noindex`, som döljer sajten för Google. Tas bort vid lansering |
| `RV-NYHET` | `js/main.js`, `_build/partials/header.html` | Nyhetsbandet högst upp. Snurrar mellan flera budskap var femte sekund och pausar vid hover. Texterna och vilka som visas före släppet, efter släppet, under festivalen och efteråt står i `js/main.js` |
| `RV-BILJETTKNAPP` | `program.html`, `festivalen.html`, `praktisk-info.html` | Stor knapp till biljetterna, kant i kant i mobilen |
| `RV-ADRESS` | `_build/sync.py`, `_build/galleri.py`, `404.html` | Sajtens adress |
| `RV:SIDHUVUD`, `RV:SIDFOT`, `RV:GEMENSAM-HEAD` | alla sidor | Gemensamma delar, se nedan |

## Gemensam meny och sidfot

Menyn, sidfoten och det gemensamma i `<head>` ligger i `_build/partials/`.
Ändra där och kör:

```
python3 _build/sync.py
```

Skriptet kopierar in delarna mellan markeringarna i varje sida och markerar
aktuell sida i menyn. Mappen `_build` publiceras inte (GitHub Pages hoppar över
mappar som börjar med understreck).

## Biljetterna (Kwikk)

Biljetterna säljs i Kwikk, på kontot **Vildbyn AB (10535)**. Samma konto säljer
biljetter till alla Vildbyns festivaler, så allt för River Valley är märkt:

- **Mini-webbshoppar:** `rivervalley-2027` (festivalpass) och
  `rivervalley-2027-camping` (ställplatser). De ligger som två butiker på
  `biljetter.html`, men delar varukorg.
- **Artikelnummer:** börjar med `rv27-` (t.ex. `rv27-pass-3d`,
  `rv27-camp-el-2`). Backwoods kan använda `bw27-` och egna butiker.
- **Namn:** börjar med "River Valley 2027 – …", så det syns i varukorgen, på
  kvittot och i rapporterna. På sajten kortas namnet till t.ex. "3-dagarspass".

| Artikelnr | Namn | Pris | Moms | Biljett |
|---|---|---|---|---|
| `rv27-pass-3d` | 3-dagarspass | 1 000 kr | 6 % | Stämpelkort, 3 stämplar, 14 tim per stämpel |
| `rv27-dag-tors` | Torsdag 1 juli | 250 kr | 6 % | Engångsbiljett, giltig 18 tim efter blipp |
| `rv27-dag-fre` | Fredag 2 juli | 495 kr | 6 % | Engångsbiljett, 18 tim |
| `rv27-dag-lor` | Lördag 3 juli | 495 kr | 6 % | Engångsbiljett, 18 tim |
| `rv27-pass-3d-65` | 3-dagarspass 65+ | 695 kr | 6 % | Stämpelkort, 3 stämplar, 14 tim |
| `rv27-dag-fre-65` | Fredag 2 juli 65+ | 295 kr | 6 % | Engångsbiljett, 18 tim |
| `rv27-dag-lor-65` | Lördag 3 juli 65+ | 295 kr | 6 % | Engångsbiljett, 18 tim |
| `rv27-camp-el-2` | Ställplats med el, 2 dygn | 1 000 kr | 12 % | Engångsbiljett, 2 dygn. Max 25 st |
| `rv27-camp-el-3` | Ställplats med el, 3 dygn | 1 450 kr | 12 % | Engångsbiljett, 3 dygn. Max 25 st |
| `rv27-camp-utanel-2` | Ställplats utan el, 2 dygn | 900 kr | 12 % | Engångsbiljett, 2 dygn |
| `rv27-camp-utanel-3` | Ställplats utan el, 3 dygn | 1 250 kr | 12 % | Engångsbiljett, 3 dygn |

- **Moms:** entré till festivalen räknas som konsert, 6 %. Ställplats på
  camping är 12 %.
- **Släpp:** biljetterna släpptes i förväg, kvällen 30 november 2026. Knapparna
  har ingen "Visas från"-tid i Kwikk. (Planen var 1 december kl. 12.00, och
  nedräkningen på sajten togs bort samtidigt.)
- **Giltighet:** festivalbiljetterna gäller från kl. 00.00 på sin dag
  (3-dagarspassen från 1 juli) och alla biljetter slutar gälla 4 juli kl. 23.59.
  Då går de inte att använda på en annan av Vildbyns festivaler.
- **Biljettbilden:** River Valley-bakgrunden från förra årets biljetter.
  Den ligger på det gamla Kwikk-kontot (10094). Stängs det kontot: ladda upp
  en ny bakgrund (500 × 760 px) på knapparna.

På sajten (`RV-BILJETTER` och `RV-CAMPING` i `biljetter.html`, `RV-BUTIK` i
`js/main.js`) laddas butikerna när sidan öppnas. Stilarna står i
`css/kwikk.css`. Om butiken är tom efter tio sekunder (t.ex. om Kwikk krånglar)
visas "Ladda om sidan".

Vill ni låsa ett släpp nästa år: sätt `RV-SLAPP` i framtiden, lägg tillbaka en
platshållare (`class="butik-vantar"`) i butikerna och sätt "Visas från" på
knapparna i Kwikk. Då öppnar butiken av sig själv när klockan slår, och texter
med `data-efter-slapp` byts samtidigt.

**Stubbarna är köpknappar** (`RV-STUBBAR`, `RV-KOP`): varje biljettstubbe och
65+-länkarna har `data-kop` med artikelnumret. Klick lägger biljetten i Kwikks
varukorg och öppnar kassan direkt. Har butiken inte laddats hoppar länken ner
till `#biljettbutik` / `#campingbutik`. Kassan och varukorgsknappen är klädda i
sajtens brun i slutet av `css/kwikk.css` (kortfältet i steg 3 kommer från
Stripe och går inte att ändra).

**Nästa år:** skapa nya mini-webbshoppar och knappar i Kwikk (kopiera med
"Duplicera"), byt namnen i `data-butik` och `<noscript>` i `biljetter.html`,
byt artikelnumren i `data-kop` (rv28-…) och ändra `RV-SLAPP`.

## Öppettider och åldersgräns

Tiderna släpps senare. Där tiderna ska stå står det nu "Tider släpps senare"
eller "Tider kommer" (sök på dem). Dagtid är alla åldrar välkomna, på kvällen
är det 18-årsgräns. När klockslagen är klara: uppdatera `program.html`
(`RV-PROGRAM`), biljettstubbarna i `biljetter.html`, `praktisk-info.html`
(även vanliga frågor i `RV-FAQ-DATA`), `RV-DATUM` i `js/main.js`,
`startDate`/`endDate` i `RV-EVENT-DATA` och `llms.txt`.

## Lansering (byta från Wix)

1. Ta bort raden under `RV-UTKAST` i `_build/partials/head.html`.
   Kör `python3 _build/sync.py`.
2. Byt `BAS_404` i `_build/sync.py` och länkarna i `404.html` från
   `/rivervalley/` till `/`.
3. Lägg en fil `CNAME` i roten med texten `www.rivervalley.se`.
4. Hos domänleverantören: peka `www` (CNAME) mot `gabrielsoors-cmd.github.io`
   och apex-domänen (A-poster) mot GitHub Pages IP-adresser
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
5. I GitHub: Settings → Pages → Custom domain `www.rivervalley.se`, och
   bocka i "Enforce HTTPS" när certifikatet är klart.
6. Koppla Google Search Console (se nedan).
7. Säg upp Wix-planen först när allt fungerar.

## Google Search Console

Allt Google behöver finns redan: `sitemap.xml` (med alla sidor och
galleribilder), `robots.txt` som pekar på sitemapen, `canonical` på varje sida
och strukturerad data för festivalen och vanliga frågor.

Koppla när domänen är flyttad och `RV-UTKAST` är borttaget (så länge
`noindex` ligger kvar visar Google inga sidor):

1. Gå till https://search.google.com/search-console och logga in med det
   Google-konto som ska äga statistiken (gärna ett gemensamt för Vildbyn).
2. Lägg till en egendom av typen **Domän** och skriv `rivervalley.se`. Då
   räknas både www och utan www.
3. Google visar en TXT-post. Lägg in den hos domänleverantören (samma ställe
   som A- och CNAME-posterna) och klicka på Verifiera. Det kan ta några timmar.
   (Vill ni hellre verifiera med en HTML-tagg: lägg in koden i `RV-GSC` i
   `_build/partials/head.html`, kör `python3 _build/sync.py` och pusha.)
4. Under **Webbplatskartor**: skicka in `https://www.rivervalley.se/sitemap.xml`.
5. Under **URL-inspektion**: klistra in startsidan och klicka på
   "Begär indexering" för att snabba på.
6. Lägg till fler användare under Inställningar → Användare och behörigheter.

Statistiken (klick, visningar, sökord) börjar synas efter några dagar.

## Bildgalleriet

Albumen på `galleri.html` och bildernas alt-texter står i `_build/galleri.json`,
ett album per år. Lägg till en bild där och kör `python3 _build/galleri.py`.
Skriptet bygger albumen och bildlistan i `sitemap.xml`. Alla länkar med
`data-forstora` öppnas förstorade i en ruta och bläddrar inom samma album.

## Bilder

- Festivalbilder ligger i `images/foto/` och heter
  `rv-ÅR-vad-som-syns-BREDD.webp`, t.ex. `rv-2026-countrykoren-1600.webp`.
  Varje bild finns i 800 och 1600 px bredd (2026 även 2400). EXIF och GPS är
  borttaget.
- Varje bild har en `alt`-text som beskriver vad som syns.
- Alla festivalbilder är tagna av Tobbe Nilsson och ägs av festivalen.
  Krediteras en gång, i sidfoten.
- Delningsbilden för Facebook m.fl. är `images/og-river-valley-2027.jpg`
  (1200 × 630): de fyra väninnorna i hatt från 2026 med loggan och datumet
  i ett brunt band längst ner. Byter ni hero-bild, gör en ny delningsbild i
  samma stil.
- Heron är bilden med loggan och datumet längst ner, utan knappar. Första
  puffen under heron är biljetterna (Hannahs önskemål, december 2026).
- Heron på datorn har loggan och datumet i ett band längst ner
  så att bilden syns ovanför. Beskärningen styrs av `object-position` under
  `.hero-bild` i `css/style.css`.
- Loggan finns i vitt och svart: `images/rv-logga-vit-*.webp`,
  `images/rv-logga-svart-*.webp`. Favicon och appikoner är hatten ur loggan.

## Design

- Ändrar du `css/style.css`, `css/kwikk.css` eller `js/main.js`: höj `?v=` (datum) i
  `_build/partials/head.html`, `_build/partials/footer.html` och på
  `css/kwikk.css` i `biljetter.html`, och kör `python3 _build/sync.py`. Då får
  besökarna den nya versionen direkt i stället för en gammal sparad.

- Brunt i stället för svart (Hannah, december 2026): mörkbrun botten, vita
  och gräddvita texter, ljusa sektioner i papper och bruna westernsektioner
  med plankfogar (`sektion--lader`) som accent. Färger och mått ligger som
  variabler överst i `css/style.css`. Använd dem i stället för att skriva
  färgkoder. Variabeln `--kol` heter så sedan den svarta versionen men är brun.
- Typsnitt: Oswald för både rubriker och brödtext (Hannah ville ha samma
  typsnitt överallt), Rye för små westernaccenter, sparsamt. Självhostade i
  `fonts/`, SIL Open Font License.
- Inga publikantal på sajten (STIM). Skriv "publikrekord" eller "fullt", inte
  antal besökare.
- Biljetterna ser ut som rivna biljettstubbar, artisterna står som på en
  spelningsaffisch (varannan fylld, varannan konturerad).
- Mobilen först: grundreglerna gäller mobil, `@media` lägger på för större
  skärmar.

## SEO

- Titlar: `Sidnamn | River Valley Countryfestival`, högst cirka 60 tecken.
  Beskrivningar högst cirka 155 tecken. Inga besökarsiffror (STIM).
- Varje sida har egen `description`, `canonical` (mot www.rivervalley.se) och
  Open Graph-taggar, med samma delningsbild och `og:image:alt` överallt.
- `sitemap.xml`, `robots.txt` och `llms.txt` ligger i roten.
- Filnamnen `boende`, `festivalen` och `praktisk-info` är samma som på
  Wix-sajten, så gamla länkar fortsätter att fungera.
- Pressarkivet på `festivalen.html#press` länkar till artiklar om festivalen.
  Lägg till nya under `RV-PRESS`. Nomineringen och publikrekorden (utan
  siffror) står även på startsidan.
- Instagram och Facebook länkas i sidfoten, i mobilmenyn, på kontaktsidan och
  i den strukturerade datan (`sameAs`).

## Cookies

Sajten sätter inga egna cookies och har ingen statistik eller spårning.
Biljettbutiken (Kwikk, och Stripe för kortbetalning) sparar det som behövs för
köpet, bara på `biljetter.html`, och Google sätter cookies om besökaren klickar
fram kartan på `praktisk-info.html`. Allt står på `cookies.html`, och
sidfoten länkar till köpvillkor, integritetspolicy och cookies (`RV-POLICY`).

Search Console sätter inga cookies (verifieras med DNS och laddar inget på
sajten). **Lägger ni till statistik (t.ex. Google Analytics), en Facebook-pixel
eller inbäddade videor** krävs en samtyckesruta innan de laddas, och
`cookies.html` och `integritetspolicy.html` måste uppdateras.
