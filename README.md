# Träningsapp

En fristående svensk PWA för träning och enkel mat. Appen är byggd med vanlig HTML, CSS och JavaScript utan byggsteg eller backend.

## Funktioner

- Startsida med Nästa pass, stor Starta-knapp och diskret Byt pass. Valfritt gymläge med en övning i taget, stora setknappar och vilotimer som följer med under passet.
- Pass A, pass B och minipasset ”Bara gå dit” för nybörjare, ungefär 30–45 minuter.
- Skapa eget pass ur ett bibliotek med 28 maskiner/övningar, filter per muskelgrupp (inklusive Nedre rygg & bål) och utrustning, ordna övningar och välj set/reps.
- Skapa pass för idag efter fokus (mest rygg, nedre rygg & bål, ben/rumpa, bröst/axlar/armar, helkropp, bara kondition), tid och energi. Skoliosvänliga standardval utan tunga marklyft/knäböj, vikter på axlar, belastad rotation eller tunga enhandsbär.
- Dela pass med kompis via en självständig delningskod (kopieras och klistras in, ingen server). Tydlig limegrön Dela med kompis-knapp på sparade pass.
- Stretchprogram före passet (rörlighet, ca 5 min) och efter passet (lugn stretch, 6–8 min) med avbockning och timer.
- Maskinövningar med egna illustrationer, hitta-maskinen-beskrivningar och ihopfällda instruktioner (Visa teknik).
- Avbockningsbara set med vikt och repetitioner, förifyllda senaste vikter och alternativövning om en maskin är upptagen.
- Registrering av känsla, träningsvärk och ryggkänsla efter passet.
- Mjuk påminnelse för två valfria träningsdagar, med flytta/hoppa över.
- Progress med pass per vecka, viktkurva per övning, personbästa, milstolpar och känsla-översikt. Mina pass samlar sparade pass och historik.
- Mat uppdelat i Recept | Vad kan jag laga? | Veckomeny | Inköpslista. Under Vad kan jag laga? markeras standardsaker och kyl/frys-innehåll (samma lista som skafferiet), och appen visar egna recept som kan lagas direkt, recept där 1–2 ingredienser saknas med knapp för att lägga saknat på inköpslistan, samt Köket-kort matchade på huvudingrediens.
- Egna övningar/maskiner kan läggas till i passbyggaren med namn, muskelgrupp, utrustning, beskrivning och valfri bild (krympas och sparas lokalt). De fungerar i bibliotek, filter, egna pass, fokuspass och loggning, kan redigeras och tas bort, och följer med utan bild i delningskoden till en kompis.
- Veckans lilla mål på startsidan: en ring som fylls av veckans pass, standard 2 per vecka, justerbart 1–5 under Inställningar, utan streak som nollställs.
- Matlådepåminnelse: markera Matlåda på dagar i veckomenyn så visas ”Packa matlådan ikväll” från kl. 16 kvällen innan, med ”Klart, den är packad” och ”Påminn mig senare”.
- Tre färgteman under Inställningar (kugghjul i bottenmenyn): Ljust, Standard och Moody. Inställningar samlar också veckomål, set per övning, träningsdagar/påminnelse, smaklista och kroppsloggens av/på.
- Peppkompisen Peppis på startsidan: en rund sittande figur (björn, kanin, katt eller groda) som kan anpassas med färg, accessoar och namn under Inställningar, säger mjuka pepprader och firar efter avslutat pass.
- Köket.se-recept som länkkort: handplockad pool med 22 kort, sex roterar per ISO-vecka, källhänvisning och knapp till originalet. Ingen recepttext, inga ingredienser och inga bilder kopieras från Köket.se. Bilderna är fria Pexels-bilder som liknar rätten, märkta Inspirationsbild med fotokredit. Egna Köket-länkar kan läggas in.
- Appens egna billiga, enkla och kalorisnåla recept med ungefärliga kalorier och protein, favoriter, veckomeny, matlådemärkning och portionsknappar för 1, 2 och 4 portioner.
- Recepten innehåller inga bönor, inga hela kikärtor, ingen majs och inga ärtor. Kikärtsbiffar, falafel och hummus ingår.
- Skafferi/frys/kyl: ingredienser som finns hemma hoppas över automatiskt på inköpslistan, med besked om vad som hoppades över.
- Inköpslista kan överföras till Anteckningar via delningsmenyn (bara obockade varor), kopieras eller laddas ner som textfil.
- Valfri privat logg för kroppsmått och progressbilder. Den är avstängd som standard.
- Export och import av backup som JSON.

Det finns ingen maskininställningsfunktion.

## Data och integritet

All användardata sparas i webbläsarens `localStorage` på den egna telefonen. Appen har ingen server, ingen inloggning och skickar inte träningsdata, mått eller bilder någonstans.

Varje person som öppnar samma länk får sin egen lokala data på sin telefon. Data synkas inte mellan telefoner. Exportera en backup ibland, särskilt innan telefonbyte eller rensning av webbläsardata.

Progressbilder krymps innan de sparas lokalt, men telefonens lagringsutrymme för webbappar är begränsat. Om bilderna blir många kan webbläsaren neka fler.

## Publicera på GitHub Pages

1. Skapa ett nytt repository på GitHub, till exempel `traningsapp`.
2. Ladda upp alla filer i den här mappen till repositoryts rot. `index.html` ska ligga direkt i roten, inte i en extra undermapp.
3. Öppna repositoryt på GitHub och gå till **Settings → Pages**.
4. Under **Build and deployment** väljer du **Deploy from a branch**.
5. Välj branch `main` och mappen `/ (root)`. Spara.
6. Vänta någon minut. GitHub visar sedan adressen, vanligtvis `https://DITT-ANVÄNDARNAMN.github.io/traningsapp/`.
7. Öppna adressen och kontrollera att träning, mat och progress laddar.

När du ändrar appen senare laddar du upp de ändrade filerna till samma repository. Om en gammal version visas kan service workerns cache behöva uppdateras genom att versionsnamnet `CACHE` i `sw.js` ändras, till exempel från `traningsapp-v1` till `traningsapp-v3`.

## Lägg till på iPhone-hemskärmen

1. Öppna GitHub Pages-länken i **Safari** på iPhonen.
2. Tryck på delningsknappen.
3. Välj **Lägg till på hemskärmen**.
4. Kontrollera namnet och tryck på **Lägg till**.
5. Öppna appen från den nya ikonen.

Efter första laddningen fungerar appen offline tack vare service workern, så länge webbläsaren behåller den sparade cachen.

## Köra lokalt

Öppna en terminal i mappen och kör till exempel:

```bash
python3 -m http.server 8000
```

Öppna sedan `http://localhost:8000`. Service workers kräver `localhost` eller HTTPS, så öppna inte bara `index.html` som fil om du vill testa offline-funktionen.

## Bilder och licenser

Illustrationerna i `assets/` och appikonerna i `icons/` är egna, enkla illustrationer skapade för den här appen. Köket-kortens bilder är fria foton från Pexels (Pexels-licensen) som liknar rätten; de är märkta Inspirationsbild med fotokredit i appen och laddas från Pexels bildserver, så de kräver internet första gången de visas. Inget material kopieras från Köket.se – korten länkar bara till originalrecepten.

## Hälsa

Appen ger allmän träningsinformation och ersätter inte råd från fysioterapeut eller vårdpersonal. Vid skolios bör övningar som är specifikt anpassade efter kurvans riktning läras ut av någon som känner till den individuella kurvan. Avbryt vid skarp eller strålande smärta, domningar eller svaghet.
