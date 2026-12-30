# Träningsapp

En fristående svensk PWA för träning och enkel mat. Appen är byggd med vanlig HTML, CSS och JavaScript utan byggsteg eller backend.

## Funktioner

- Pass A, pass B och minipasset ”Bara gå dit” för nybörjare, ungefär 30–45 minuter.
- Maskinövningar med egna illustrationer, hitta-maskinen-beskrivningar och instruktioner.
- Avbockningsbara set med vikt och repetitioner.
- Vilotimer på 60 eller 90 sekunder.
- Alternativövning om en maskin är upptagen.
- Registrering av energi, träningsvärk och ryggkänsla efter passet.
- Mjuk påminnelse för två valfria träningsdagar, med flytta/hoppa över.
- Progress med pass per vecka, viktkurva per övning, personbästa och milstolpar.
- Billiga, enkla och kalorisnåla recept med ungefärliga kalorier och protein.
- Favoritrecept, veckomeny, samlad inköpslista, matlådemärkning och portionsknappar för 1, 2 och 4 portioner.
- Recepten innehåller inga bönor, inga hela kikärtor, ingen majs och inga ärtor. Kikärtsbiffar, falafel och hummus ingår.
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

När du ändrar appen senare laddar du upp de ändrade filerna till samma repository. Om en gammal version visas kan service workerns cache behöva uppdateras genom att versionsnamnet `CACHE` i `sw.js` ändras, till exempel från `traningsapp-v1` till `traningsapp-v2`.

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

Alla illustrationer i `assets/` och appikonerna i `icons/` är egna, enkla illustrationer skapade för den här appen. Inga externa foton används, så inga tredjepartslicenser eller bildkrediteringar behövs.

## Hälsa

Appen ger allmän träningsinformation och ersätter inte råd från fysioterapeut eller vårdpersonal. Vid skolios bör övningar som är specifikt anpassade efter kurvans riktning läras ut av någon som känner till den individuella kurvan. Avbryt vid skarp eller strålande smärta, domningar eller svaghet.

