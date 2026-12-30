"use strict";

/* Fristående träningsapp. All data i localStorage på den egna telefonen.
   Nycklarna traningsapp-v1 / traningsapp-draft-v1 behålls från första
   versionen så sparad data följer med vid uppdatering. Nya funktioner
   lägger nya fält i samma state-objekt. */
const STORAGE_KEY = "traningsapp-v1";
const DRAFT_KEY = "traningsapp-draft-v1";
const DAYS = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];
const DAY_NAMES = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"];
const LOWER_BACK_NOTE = "Sluta vid skarp eller strålande smärta, domningar eller bensvaghet.";

const EXERCISES = {
  bike:{name:"Uppvärmning på cykel",image:"assets/bike.svg",muscle:"Kondition",equipment:"Konditionsmaskin",find:"Hitta motionscyklarna, ofta nära löpbanden. Välj ett säte där knäna är lätt böjda längst ned.",target:"5 minuter lugnt",sets:1,reps:"5 min",cardio:true,instructions:["Cykla så du blir varm men fortfarande kan prata.","Öka tempot lite den sista minuten om det känns bra."],alternative:"Gå lugnt på löpband, gärna med lätt lutning."},
  treadmill:{name:"Gång på löpband",image:"assets/treadmill.svg",muscle:"Kondition",equipment:"Konditionsmaskin",find:"Löpbanden står oftast i rad vid fönstren. Håll i räcket när du startar.",target:"10–20 minuter",sets:1,reps:"10–20 min",cardio:true,instructions:["Gå i prattempo, gärna med lätt lutning 1–3 %.","Håll dig inte hårt i räcket hela tiden – låt armarna svänga."],alternative:"Motionscykel eller crosstrainer i lugnt tempo."},
  elliptical:{name:"Crosstrainer",image:"assets/elliptical.svg",muscle:"Kondition",equipment:"Konditionsmaskin",find:"Maskinen där fötterna glider i ovala banor och handtagen rör sig fram och tillbaka.",target:"10–15 minuter",sets:1,reps:"10–15 min",cardio:true,instructions:["Stå upprätt med lätt grepp om handtagen.","Lugnt tempo där du kan prata i korta meningar."],alternative:"Cykel eller gång på löpband."},
  rowingMachine:{name:"Roddmaskin",image:"assets/rowing-machine.svg",muscle:"Kondition",equipment:"Konditionsmaskin",find:"Låg maskin med glidande säte och ett handtag som dras mot magen.",target:"5–10 minuter lugnt",sets:1,reps:"5–10 min",cardio:true,instructions:["Tryck med benen först, luta dig sedan lätt bakåt och dra handtaget mot magen.","Håll ryggen rak och tempot lugnt. Känns det i nedre ryggen, välj cykel i stället."],alternative:"Motionscykel i lugnt tempo."},
  legPress:{name:"Benpress",image:"assets/leg-press.svg",muscle:"Ben",equipment:"Maskin",find:"En stor maskin med säte och en bred platta för fötterna framför dig.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Sätt fötterna höftbrett på plattan, hela foten i.","Sänk kontrollerat så långt det känns bra i knän och höfter.","Pressa tillbaka utan att låsa knäna helt. Ryggen ligger kvar mot stödet."],alternative:"Uppresningar från en stol: sätt dig och res dig kontrollerat, 8–12 gånger."},
  legExtension:{name:"Bensträck i maskin",image:"assets/leg-extension.svg",muscle:"Ben",equipment:"Maskin",find:"Sittande maskin med en dyna framför smalbenen. Du sträcker knäna uppåt.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Ställ dynan strax ovanför fötterna.","Sträck benen kontrollerat utan att sparka.","Sänk långsamt tillbaka."],alternative:"Benpress med lättare vikt."},
  legCurl:{name:"Sittande lårcurl",image:"assets/leg-curl.svg",muscle:"Ben",equipment:"Maskin",find:"Sittande maskin med en dyna bakom underbenen. Du böjer knäna nedåt/bakåt mot motstånd.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Ställ dynan bekvämt ovanför hälarna.","Böj knäna kontrollerat.","Släpp tillbaka långsamt utan att dynan smäller."],alternative:"Höftlyft på matta: lyft höfterna, håll 2 sekunder, sänk långsamt."},
  hipAbduction:{name:"Höftabduktion",image:"assets/hip-abduction.svg",muscle:"Rumpa & höfter",equipment:"Maskin",find:"Sittande maskin med dynor på utsidan av knäna. Du pressar knäna utåt.",target:"2–3 set · 12–15 reps",sets:3,reps:"12–15",instructions:["Sitt stabilt med ryggen mot stödet.","Pressa knäna utåt kontrollerat.","Håll emot på vägen tillbaka. Det ska kännas på utsidan av höfterna."],alternative:"Stående benlyft åt sidan med stöd av en vägg, långsamt och litet."},
  gluteBridge:{name:"Höftlyft",image:"assets/glute-bridge.svg",muscle:"Rumpa & höfter",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Ta en matta på en lugn plats.",target:"2–3 set · 10–12 reps",sets:3,reps:"10–12",instructions:["Ligg på rygg med böjda knän och fötterna i golvet.","Tryck genom hälarna och lyft höfterna tills kroppen är rak från knän till axlar.","Håll 2 sekunder, sänk långsamt. "+LOWER_BACK_NOTE],alternative:"Höftabduktion i maskin med lätt vikt."},
  hipThrustMachine:{name:"Höftpress i maskin",image:"assets/hip-thrust-machine.svg",muscle:"Rumpa & höfter",equipment:"Maskin",find:"Maskin där du sitter eller ligger med en dyna över höfterna och pressar uppåt.",target:"2–3 set · 10–12 reps",sets:3,reps:"10–12",instructions:["Börja lätt och känn efter i rumpan, inte i nedre ryggen.","Pressa upp kontrollerat och håll en sekund.","Sänk långsamt."],alternative:"Höftlyft på matta."},
  calfRaise:{name:"Vadpress i maskin",image:"assets/calf-raise.svg",muscle:"Ben",equipment:"Maskin",find:"Maskin där du pressar med tårna på en platta, sittande eller stående.",target:"2 set · 12–15 reps",sets:2,reps:"12–15",instructions:["Pressa upp på tå så högt det går.","Sänk långsamt tills vaden sträcks lätt."],alternative:"Tåhävningar på golvet med stöd av en vägg."},
  chestPress:{name:"Bröstpress i maskin",image:"assets/chest-press.svg",muscle:"Bröst",equipment:"Maskin",find:"Sittande maskin med två handtag vid brösthöjd som pressas rakt fram.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Ställ sätet så handtagen hamnar ungefär i brösthöjd.","Axlarna nedåt. Pressa rakt fram.","Släpp tillbaka långsamt utan att axlarna åker fram."],alternative:"Armhävningar mot vägg eller en stadig bänk."},
  pecDeck:{name:"Pec deck (fjäril)",image:"assets/pec-deck.svg",muscle:"Bröst",equipment:"Maskin",find:"Sittande maskin med dynor eller handtag vid sidorna som förs ihop framför bröstet.",target:"2 set · 10–12 reps",sets:2,reps:"10–12",instructions:["Sitt med ryggen mot stödet och axlarna nere.","För armarna ihop framför bröstet kontrollerat.","Öppna långsamt tillbaka utan att det drar i axlarna."],alternative:"Bröstpress i maskin med lätt vikt."},
  row:{name:"Sittande rodd",image:"assets/row.svg",muscle:"Rygg",equipment:"Maskin",find:"Maskin eller kabel där du sitter och drar ett handtag mot magen. Bröststöd är extra bra om det finns.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Sitt rak utan att svanka.","Dra armbågarna bakåt och låt skulderbladen mötas lätt.","Luta dig inte bakåt för att få hjälp av kroppen."],alternative:"Latsdrag med lätt vikt, eller rodd med gummiband runt en stadig stolpe."},
  latPulldown:{name:"Latsdrag",image:"assets/lat-pulldown.svg",muscle:"Rygg",equipment:"Kabel",find:"Hög kabelmaskin med bred stång ovanför sätet och en dyna som håller låren på plats.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Dra stången framför huvudet mot övre bröstet.","Håll revbenen nere och undvik att svanka eller gunga.","Släpp upp långsamt tills armarna är nästan raka."],alternative:"Sittande rodd med lättare vikt."},
  assistedPullup:{name:"Assisterad chinsmaskin",image:"assets/assisted-pullup.svg",muscle:"Rygg",equipment:"Maskin",find:"Maskin med handtag högt upp och en platta som hjälper dig uppåt. Mer vikt på plattan = lättare.",target:"2 set · 6–10 reps",sets:2,reps:"6–10",instructions:["Välj mycket hjälp i början så det känns lätt.","Dra dig upp kontrollerat och sänk långsamt.","Håll kroppen stilla utan att gunga."],alternative:"Latsdrag med lätt vikt."},
  shoulderPress:{name:"Axelpress i maskin",image:"assets/shoulder-press.svg",muscle:"Axlar & armar",equipment:"Maskin",find:"Sittande maskin med handtag vid axelhöjd som pressas uppåt.",target:"2–3 set · 10–12 reps",sets:3,reps:"10–12",instructions:["Använd lätt vikt. Neutralt grepp, handflatorna mot varandra, brukar kännas snällare.","Pressa upp så långt det känns bra i axlarna.","Sänk långsamt. Axlarna ska inte åka upp mot öronen."],alternative:"Bröstpress med lätt vikt, eller hoppa över övningen den dagen."},
  lateralRaise:{name:"Sidolyft i maskin",image:"assets/lateral-raise.svg",muscle:"Axlar & armar",equipment:"Maskin",find:"Maskin med dynor mot överarmarna som lyfts ut åt sidorna.",target:"2 set · 10–12 reps",sets:2,reps:"10–12",instructions:["Mycket lätt vikt i början.","Lyft armarna ut åt sidorna till ungefär axelhöjd.","Sänk långsamt."],alternative:"Axelpress med mycket lätt vikt."},
  bicepCurl:{name:"Bicepscurl i maskin/kabel",image:"assets/bicep-curl.svg",muscle:"Axlar & armar",equipment:"Kabel",find:"Kabelmaskin med handtag lågt, eller sittande curlmaskin med dyna för överarmarna.",target:"2 set · 10–12 reps",sets:2,reps:"10–12",instructions:["Håll armbågarna nära kroppen.","Böj armarna kontrollerat uppåt.","Sänk långsamt hela vägen."],alternative:"Curl med lätta hantlar sittande."},
  tricepPushdown:{name:"Tricepspress i kabel",image:"assets/tricep-pushdown.svg",muscle:"Axlar & armar",equipment:"Kabel",find:"Kabelmaskin med handtag eller rep högt upp. Du pressar nedåt.",target:"2 set · 10–12 reps",sets:2,reps:"10–12",instructions:["Stå stadigt med armbågarna nära kroppen.","Pressa handtaget nedåt tills armarna är raka.","Släpp upp långsamt utan att armbågarna åker fram."],alternative:"Bröstpress med lätt vikt."},
  cableKickback:{name:"Kickback i kabel",image:"assets/cable-kickback.svg",muscle:"Rumpa & höfter",equipment:"Kabel",find:"Kabelmaskin med fotrem lågt. Du för benet bakåt.",target:"2 set · 10 reps per ben",sets:2,reps:"10/ben",instructions:["Håll i maskinen för balans och stå lätt framåtlutad med rak rygg.","För benet bakåt med rumpan, litet och kontrollerat.","Undvik att svanka. "+LOWER_BACK_NOTE],alternative:"Höftlyft på matta."},
  birdDog:{name:"Bird dog",image:"assets/bird-dog.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Ta en matta på en lugn plats.",target:"2 set · 5–6 reps per sida",sets:2,reps:"5–6/sida",instructions:["Stå på alla fyra med rak rygg.","Sträck höger arm och vänster ben rakt ut. Håll 3–5 sekunder.","Höfterna pekar nedåt och ska inte tippa. Byt sida. "+LOWER_BACK_NOTE],alternative:"Dead bug på rygg, eller bara sträck ett ben i taget."},
  deadBug:{name:"Dead bug",image:"assets/dead-bug.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Ligg på rygg på en matta.",target:"2 set · 6 reps per sida",sets:2,reps:"6/sida",instructions:["Ligg på rygg med armarna upp mot taket och knäna böjda 90 grader.","Sänk långsamt motsatt arm och ben mot golvet.","Nedre ryggen ska ligga kvar mot mattan. Andas ut på vägen ned. "+LOWER_BACK_NOTE],alternative:"Sänk bara ett ben i taget, eller gör rörelsen mindre."},
  pallof:{name:"Pallof press",image:"assets/pallof.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Kabel",find:"Vid en kabelmaskin. Ställ kabeln i brösthöjd och använd ett enkelt handtag.",target:"2 set · 8–10 reps per sida",sets:2,reps:"8–10/sida",instructions:["Stå sidledes mot kabeln med lätt vikt.","Håll handtaget vid bröstet och pressa rakt fram.","Kroppen ska inte vrida sig. Andas ut när du pressar. "+LOWER_BACK_NOTE],alternative:"Dead bug på matta."},
  backExtension:{name:"Lätt ryggsträck i maskin",image:"assets/back-extension.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Maskin",find:"Maskin där du sitter eller lutar dig mot en dyna och sträcker ryggen bakåt mot lätt motstånd.",target:"2 set · 8–10 reps, utan extra vikt i början",sets:2,reps:"8–10",instructions:["Börja utan extra vikt eller med minsta vikten.","Luta dig framåt en liten bit och sträck dig tillbaka till rak rygg – liten rörelse.","Rörelsen ska kännas lätt och kontrollerad, aldrig pressad. "+LOWER_BACK_NOTE],alternative:"Bird dog eller höftlyft på matta."},
  plankKnee:{name:"Planka på knä",image:"assets/plank-knee.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Matta på golvet.",target:"2 set · 15–30 sekunder",sets:2,reps:"15–30 sek",instructions:["Stöd på underarmar och knän, rak linje från knän till huvud.","Spänn magen lätt och andas lugnt.","Sjunk inte ned i nedre ryggen. "+LOWER_BACK_NOTE],alternative:"Dead bug, eller kortare tid i plankan."},
  sidePlankKnee:{name:"Sidoplanka på knä",image:"assets/side-plank.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Matta på golvet.",target:"2 set · 10–20 sekunder per sida",sets:2,reps:"10–20 sek/sida",instructions:["Ligg på sidan med stöd på underarm och knän.","Lyft höfterna så kroppen blir rak från knän till huvud.","Håll och andas lugnt. Byt sida. "+LOWER_BACK_NOTE],alternative:"Pallof press med mycket lätt vikt."},
  curlUp:{name:"Curl-up",image:"assets/curl-up.svg",muscle:"Nedre rygg & bål",lowerBack:true,equipment:"Matta",find:"Ingen maskin. Ligg på rygg på en matta.",target:"2 set · 6–8 reps per sida",sets:2,reps:"6–8/sida",instructions:["Ligg på rygg med ett knä böjt och händerna under nedre ryggen som stöd.","Lyft bara huvud och axlar en liten bit, som att titta över en häck.","Sänk långsamt. Det är en liten rörelse, ingen situp. "+LOWER_BACK_NOTE],alternative:"Dead bug med liten rörelse."}
};

const PASSES = {
  A:{label:"Pass A",summary:"Ben, bröst, rygg, höfter och bål. Vecka 1–2: gör 2 set. Vecka 3–4: 2–3 set om återhämtningen känns bra.",exercises:["bike","legPress","chestPress","row","latPulldown","hipAbduction","pallof"]},
  B:{label:"Pass B",summary:"Lite lättare benpress, axlar, rygg, baksida lår och båluthållighet. Samma set-upplägg som pass A.",exercises:["bike","legPress","shoulderPress","row","latPulldown","legCurl","birdDog"]},
  mini:{label:"Bara gå dit",summary:"Ett extra litet pass för lågenergidagar. Uppvärmning och tre övningar räcker – det räknas fortfarande.",exercises:["bike","legPress","row","chestPress"]}
};

const STRETCH = {
  before:{label:"Före passet",intro:"Rörlighet, ca 5 minuter. Mjukt och utan att pressa.",items:[
    {name:"Nacke och axlar",time:"30 sek",how:"Rulla axlarna långsamt bakåt 8 gånger. Luta huvudet försiktigt åt sidorna."},
    {name:"Katt–ko på alla fyra",time:"1 min",how:"Växla långsamt mellan rundad och lätt svankad rygg, 6–8 gånger. Liten rörelse."},
    {name:"Höftöppnare stående",time:"1 min",how:"Håll i en vägg. Lyft knät och för det ut åt sidan och tillbaka, 5 per ben."},
    {name:"Baksida lår, lätt",time:"1 min",how:"Sätt hälen i golvet framför dig med rakt ben. Luta dig lätt framåt tills det sträcker milt. 30 sek per ben."},
    {name:"Bröstöppnare mot vägg",time:"1 min",how:"Underarmen mot en vägg, vrid kroppen försiktigt bort. 30 sek per sida."},
    {name:"Anklar och vader",time:"30 sek",how:"Stå mot vägg och pressa hälarna nedåt växelvis, lugnt."}
  ]},
  after:{label:"Efter passet",intro:"Lugn stretch, 6–8 minuter. Andas lugnt, pressa aldrig in i smärta.",items:[
    {name:"Barnets position",time:"1 min",how:"Knästående, sitt bak mot hälarna och sträck armarna framåt. Andas djupt."},
    {name:"Höftböjare i utfall",time:"1,5 min",how:"Ett knä i golvet, pressa höften försiktigt framåt. 45 sek per sida."},
    {name:"Sätesstretch liggande",time:"1,5 min",how:"Ligg på rygg, lägg ankeln över motsatt knä och dra försiktigt mot dig. 45 sek per sida."},
    {name:"Baksida lår liggande",time:"1,5 min",how:"Ligg på rygg och håll bakom låret med benet uppåt. 45 sek per ben."},
    {name:"Bröst och axlar",time:"1 min",how:"Knäpp händerna bakom ryggen och öppna bröstet försiktigt."},
    {name:"Djupandning",time:"1 min",how:"Ligg eller sitt bekvämt. Andas in 4 sekunder, ut 6 sekunder, några gånger."}
  ]}
};

const RECIPES = [
 {id:"linssoppa",name:"Röd linssoppa",image:"assets/food-soup.svg",time:"25 min",kcal:380,protein:18,mealPrep:true,ingredients:[[1,"dl","röda linser"],[1,"st","gul lök"],[2,"st","morötter"],[400,"g","krossade tomater"],[1,"tsk","curry eller spiskummin"],[1,"st","grönsaksbuljongtärning"],[1,"dl","lätt yoghurt eller kvarg"]],steps:["Hacka lök och morot. Fräs mjukt i lite olja.","Tillsätt linser, tomater, krydda, buljong och 5 dl vatten per portion.","Koka 18–20 minuter tills linserna är mjuka. Servera med en klick yoghurt eller kvarg."]},
 {id:"tonfisksallad",name:"Tonfisksallad med ägg",image:"assets/food-salad.svg",time:"10 min",kcal:420,protein:38,mealPrep:true,ingredients:[[1,"burk","tonfisk i vatten"],[1,"st","ägg"],[100,"g","salladsmix"],[1,"st","morot"],[0.5,"st","gurka"],[1,"dl","lätt kvarg"],[1,"tsk","senap"]],steps:["Koka ägget 8 minuter.","Riv moroten och skär gurkan.","Blanda kvarg och senap till dressing. Lägg tonfisk, ägg och grönsaker på salladen."]},
 {id:"kikartsbiffar",name:"Kikärtsbiffar med hummus",image:"assets/food-patties.svg",time:"20 min",kcal:450,protein:17,mealPrep:true,ingredients:[[200,"g","färdiga kikärtsbiffar eller falafelmix"],[80,"g","hummus"],[100,"g","salladsmix"],[1,"st","tomat"],[0.5,"st","gurka"],[1,"st","litet pitabröd eller tunnbröd"]],steps:["Stek eller ugnsbaka biffarna enligt förpackningen.","Skär tomat och gurka.","Servera med sallad, hummus och bröd."]},
 {id:"falafel",name:"Falafeltallrik med hummus",image:"assets/food-falafel.svg",time:"15 min",kcal:480,protein:16,mealPrep:false,ingredients:[[160,"g","fryst falafel"],[80,"g","hummus"],[100,"g","salladsmix"],[1,"st","tomat"],[0.5,"st","rödlök"],[1,"st","litet pitabröd"]],steps:["Tillaga falafeln i ugn eller airfryer.","Skiva tomat och rödlök tunt.","Lägg allt på en tallrik med hummus och pitabröd."]},
 {id:"kycklingwok",name:"Kycklingwok med broccoli",image:"assets/food-wok.svg",time:"20 min",kcal:470,protein:42,mealPrep:true,ingredients:[[150,"g","kycklingfilé"],[200,"g","broccoli, morot och paprika"],[60,"g","ris eller nudlar, okokt"],[1,"msk","soja"],[1,"tsk","riven ingefära eller vitlök"]],steps:["Koka ris eller nudlar.","Strimla och stek kycklingen tills den är genomstekt.","Tillsätt grönsaker, soja och ingefära. Woka 4–5 minuter. Välj grönsakspåsar utan majs och ärtor."]},
 {id:"omelett",name:"Spenatomelett med kvarg",image:"assets/food-omelette.svg",time:"10 min",kcal:360,protein:32,mealPrep:false,ingredients:[[2,"st","ägg"],[100,"g","fryst spenat"],[1,"dl","lätt kvarg"],[1,"skiva","fullkornsbröd"],[50,"g","tomat"]],steps:["Tina spenaten i stekpannan och pressa ur vätska.","Vispa äggen med salt och peppar. Häll över spenaten.","Stek på låg värme tills omeletten stelnat. Servera med kvarg, bröd och tomat."]},
 {id:"kvargskal",name:"Kvargskål med bär och havre",image:"assets/food-kvarg.svg",time:"5 min",kcal:330,protein:30,mealPrep:false,ingredients:[[250,"g","lätt kvarg"],[100,"g","frysta bär"],[0.5,"dl","havregryn"],[1,"tsk","honung eller sötningsmedel"]],steps:["Tina bären lätt.","Lägg kvarg i en skål.","Toppa med bär, havregryn och lite honung om du vill."]}
];

/* Köket.se som länkkort: bara titel, egen kort beskrivning och länk till
   originalet. Ingen recepttext, inga ingredienser och inga bilder kopieras
   från Köket.se. Bilderna är fria Pexels-bilder som liknar rätten. */
function pexels(id){return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`}
const KOKET = [
 {id:"koket-halloumigryta",name:"Halloumigryta med tomat, linser och chili",url:"https://www.koket.se/halloumigryta-med-tomat-linser-och-chili",desc:"Krämig vardagsgryta med stekt halloumi och linser. Bra matlåderätt.",time:"25 min",portions:"4 portioner",img:pexels(8751405),credit:"Foto: Anastasia Belousova / Pexels"},
 {id:"koket-aubergine-masala",name:"Aubergine i masalasås",url:"https://www.koket.se/aubergine-i-masalasas",desc:"Mjuk aubergine i kryddig, krämig sås. Servera med ris.",time:"ca 40 min",portions:"4 portioner",img:pexels(10445627),credit:"Foto: Alberta Studios / Pexels"},
 {id:"koket-spaghetti-morot",name:"Spaghetti med morot- och timjansås",url:"https://www.koket.se/spaghetti-med-morot-och-timjansas",desc:"Billig och snabb pasta med tomat och morot.",time:"ca 20 min",portions:"4 portioner",img:pexels(11654230),credit:"Foto: adrian vieriu / Pexels"},
 {id:"koket-linsgryta-lok",name:"Linsgryta med karamelliserad lök och kanel",url:"https://www.koket.se/linsgryta-med-karamelliserad-lok-och-kanel",desc:"Mustig linsgryta som passar att göra dubbel sats av.",time:"ca 35 min",portions:"4 portioner",img:pexels(2960581),credit:"Foto: Yonko Kilasi / Pexels"},
 {id:"koket-stroganoff-aubergine",name:"Krämig stroganoff med aubergine",url:"https://www.koket.se/kramig-stroganoff-med-aubergine",desc:"Vegetarisk stroganoff med paprika och ris.",time:"30 min",portions:"4 portioner",img:pexels(6166796),credit:"Foto: Pexels"},
 {id:"koket-tonfisksallad",name:"Lisa Lemkes bästa tonfisksallad",url:"https://www.koket.se/lisa-lemkes-basta-tonfisksallad",desc:"Krämig tonfisksallad med ägg och grönsaker.",time:"ca 20 min",portions:"4 portioner",img:pexels(5713732),credit:"Foto: Pexels"},
 {id:"koket-matvetesallad",name:"Matvetesallad med fetaost",url:"https://www.koket.se/matvetesallad-med-fetaost",desc:"Färgglad sallad med matvete, tomat och fetaost.",time:"25 min",portions:"4 portioner",img:pexels(5272172),credit:"Foto: Denys Gromov / Pexels"},
 {id:"koket-cobbsallad",name:"Jessicas cobbsallad",url:"https://www.koket.se/jessicas-cobbsallad",desc:"Matig sallad med kyckling, ägg och avokado.",time:"30 min",portions:"4 portioner",img:pexels(17368520),credit:"Foto: Pexels"},
 {id:"koket-ljummen-matvete",name:"Ljummen matvetesallad med granatäpple och feta",url:"https://www.koket.se/ljummen-matvetesallad-med-granatapple-och-feta",desc:"Ljummen middagssallad med fetaost och granatäpple.",time:"ca 25 min",portions:"4 portioner",img:pexels(7245467),credit:"Foto: Pexels"},
 {id:"koket-chiapudding",name:"Chiapudding med vaniljkvarg",url:"https://www.koket.se/chiapudding-med-vaniljkvarg",desc:"Frukost som görs kvällen innan och toppas med bär.",time:"5 min + tid i kyl",portions:"1 portion",img:pexels(4397288),credit:"Foto: Antoni Shkraba / Pexels"},
 {id:"koket-aggrora",name:"Äggröra med sesam och chili",url:"https://www.koket.se/aggrora-med-sesam-och-chili",desc:"Krämig äggröra med lite hetta, god i tortillabröd.",time:"ca 10 min",portions:"2 portioner",img:pexels(5639284),credit:"Foto: Pexels"},
 {id:"koket-omeletter-form",name:"Omeletter i form",url:"https://www.koket.se/omeletter-i-form",desc:"Små omeletter i muffinsform, fina i matlådan.",time:"20 min",portions:"4 portioner",img:pexels(10756661),credit:"Foto: Pexels"},
 {id:"koket-overnight-oats",name:"Overnight oats med färska bär",url:"https://www.koket.se/overnight-oats-med-farska-bar",desc:"Havregryn som sväller över natten, toppas med bär.",time:"5 min + tid i kyl",portions:"4 små portioner",img:pexels(7655880),credit:"Foto: Cup of Couple / Pexels"},
 {id:"koket-blabarsgrot",name:"Bakad blåbärsgröt",url:"https://www.koket.se/bakad-blabarsgrot",desc:"Ugnsbakad havregröt med blåbär, räcker till flera frukostar.",time:"30 min",portions:"6 portioner",img:pexels(8819346),credit:"Foto: Sabine Sch. / Pexels"},
 {id:"koket-froknacke",name:"Fröknäcke med avokado & tomater",url:"https://www.koket.se/froknacke-med-avokado-tomater",desc:"Snabbt mellanmål med avokado och tomat på fröknäcke.",time:"10 min",portions:"10 snittar",img:pexels(5840412),credit:"Foto: Pexels"},
 {id:"koket-kyckling-rod-curry",name:"Enkel kyckling i röd curry",url:"https://www.koket.se/kyckling-i-rod-curry",desc:"Lätt kycklingrätt med wokgrönsaker. Välj wokgrönsaker utan majs och ärtor.",time:"20 min",portions:"1 portion",img:pexels(27287005),credit:"Foto: Manav Chahal / Pexels"},
 {id:"koket-kyckling-broccoli",name:"Wokad kyckling och broccoli",url:"https://www.koket.se/wokad-kyckling-och-broccoli",desc:"Snabb wok med kyckling och broccoli, serveras med ris.",time:"20 min",portions:"4 portioner",img:pexels(24778216),credit:"Foto: Ayat Shahin / Pexels"},
 {id:"koket-fiskgryta-bulgur",name:"One pot fiskgryta med bulgur",url:"https://www.koket.se/one-pot-fiskgryta-med-bulgur",desc:"Fisk och bulgur i samma gryta, minimalt med disk.",time:"20 min",portions:"4 portioner",img:pexels(20081526),credit:"Foto: Pexels"},
 {id:"koket-falafelbowl",name:"Falafelbowl med hummus och harissarostade morötter",url:"https://www.koket.se/falafelbowl-med-hummus-och-harissarostade-morotter",desc:"Färgglad bowl med falafel, hummus och rostade morötter.",time:"30 min",portions:"4 portioner",img:pexels(6275187),credit:"Foto: Nataliya Vaitkevich / Pexels"},
 {id:"koket-falafel-ugn",name:"Falafel i ugn (se & gör)",url:"https://www.koket.se/falafel-se-gor",desc:"Ugnsbakad falafel med få ingredienser.",time:"ca 25 min",portions:"4 portioner",img:pexels(6546003),credit:"Foto: Alesia Kozik / Pexels"},
 {id:"koket-smakrik-linsgryta",name:"Smakrik linsgryta",url:"https://www.koket.se/smakrik-linsgryta",desc:"Billig vardagsgryta med linser och morot.",time:"20 min",portions:"4 portioner",img:pexels(28902900),credit:"Foto: pedro furtado / Pexels"},
 {id:"koket-mujaddara",name:"Mujaddara med tsatsiki",url:"https://www.koket.se/mujaddara-med-tsatsiki-nidals-linsgryta",desc:"Linser och bulgur med karamelliserad lök och tsatsiki.",time:"30 min",portions:"4 portioner",img:pexels(20476111),credit:"Foto: Pexels"}
];

/* Huvudingredienser för Köket-korten, bara för matchning i
   "Vad kan jag laga?" – inga ingredienslistor kopieras från Köket.se. */
const KOKET_TAGS = {
  "koket-halloumigryta":["halloumi","linser","tomater"],
  "koket-aubergine-masala":["aubergine","ris"],
  "koket-spaghetti-morot":["spaghetti","pasta","morötter","tomater"],
  "koket-linsgryta-lok":["linser","lök"],
  "koket-stroganoff-aubergine":["aubergine","paprika","ris"],
  "koket-tonfisksallad":["tonfisk","ägg","sallad"],
  "koket-matvetesallad":["matvete","fetaost","tomater"],
  "koket-cobbsallad":["kyckling","ägg","avokado","sallad"],
  "koket-ljummen-matvete":["matvete","fetaost","granatäpple"],
  "koket-chiapudding":["chiafrön","kvarg","bär"],
  "koket-aggrora":["ägg"],
  "koket-omeletter-form":["ägg","ost"],
  "koket-overnight-oats":["havregryn","bär","yoghurt"],
  "koket-blabarsgrot":["havregryn","blåbär","bär"],
  "koket-froknacke":["avokado","tomater","fröknäcke"],
  "koket-kyckling-rod-curry":["kyckling","ris"],
  "koket-kyckling-broccoli":["kyckling","broccoli","ris"],
  "koket-fiskgryta-bulgur":["fisk","bulgur","tomater"],
  "koket-falafelbowl":["falafel","hummus","morötter"],
  "koket-falafel-ugn":["falafel","hummus"],
  "koket-smakrik-linsgryta":["linser","morötter"],
  "koket-mujaddara":["linser","bulgur","lök","yoghurt"]
};

const defaultState = () => ({sessions:[],favorites:[],shopping:[],menu:{},reminderDays:[],snoozeUntil:"",bodyLogEnabled:false,measurements:[],photos:[],customPasses:[],pantry:[],customRecipeLinks:[],customExercises:[],weeklyGoal:2,lunchboxDays:[],lunchboxPacked:{},lunchboxSnoozeUntil:"",theme:"standard",defaultSets:"",avatar:{type:"bear",color:"salvia",accessory:"rosett",name:"Peppis"}});
let state = loadState();
let draft = loadDraft();
let currentPass = draft.pass || nextPassSuggestion();
let gymMode = false;
let gymIndex = 0;
let stretchMode = "before";
let builderSelected = [];
let builderFilter = "";
let focusSelected = [];
let koketWeekOffset = 0;
let peppisLineIndex = 0;
let peppisCelebrate = false;
let editingCustomExId = null;
let customExImageData = "";
let deferredInstallPrompt = null;
let restInterval = null;
let restHideTimeout = null;
let sessionActive = false;
const portions = {};

function loadState(){
  try{return {...defaultState(),...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch{return defaultState()}
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function loadDraft(){
  try{return JSON.parse(localStorage.getItem(DRAFT_KEY)||"null")||{pass:"A",sets:{}}}catch{return {pass:"A",sets:{}}}
}
function saveDraft(){draft.pass=currentPass;localStorage.setItem(DRAFT_KEY,JSON.stringify(draft))}
function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function todayISO(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function formatDateSV(iso){
  const d=new Date(iso+"T12:00:00");
  return isNaN(d)?iso:d.toLocaleDateString("sv-SE",{day:"numeric",month:"long",year:"numeric"});
}
function mondayOf(date){const d=new Date(date);d.setHours(0,0,0,0);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return d}
function isoWeek(date){
  const d=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
  const day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day+3);
  const first=new Date(Date.UTC(d.getUTCFullYear(),0,4));
  const fday=(first.getUTCDay()+6)%7;first.setUTCDate(first.getUTCDate()-fday+3);
  return 1+Math.round((d-first)/(7*864e5));
}
function nextPassSuggestion(){
  const last=[...state.sessions].sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(!last||!PASSES[last.pass])return "A";
  return last.pass==="A"?"B":"A";
}
function currentPassDef(){
  if(PASSES[currentPass])return {label:PASSES[currentPass].label,summary:PASSES[currentPass].summary,items:PASSES[currentPass].exercises.map(id=>({id,sets:EXERCISES[id].cardio?EXERCISES[id].sets:(Number(state.defaultSets)||EXERCISES[id].sets),reps:EXERCISES[id].reps}))};
  if(currentPass.startsWith("custom:")){
    const saved=state.customPasses.find(p=>p.id===currentPass.slice(7));
    if(saved)return {label:saved.name,summary:"Ditt eget sparade pass.",items:saved.exercises};
  }
  if(draft.passItems?.length)return {label:draft.passLabel||"Eget pass",summary:"Pass du skapat för idag.",items:draft.passItems};
  currentPass="A";return currentPassDef();
}
function setDraftValue(exId,index,field,value){
  draft.sets[exId] ||= [];
  draft.sets[exId][index] ||= {done:false,weight:"",reps:""};
  draft.sets[exId][index][field]=value;
  saveDraft();
}
function lastWeights(exId){
  const sessions=[...state.sessions].sort((a,b)=>b.date.localeCompare(a.date));
  for(const session of sessions){
    const sets=session.exercises?.[exId]?.filter(s=>s.done&&s.weight!=="");
    if(sets?.length)return sets.map(s=>s.weight).join(" / ")+" kg senast";
  }
  return "";
}

/* Egna övningar läggs in i samma bibliotek som de inbyggda, så de fungerar
   i passbyggaren, fokuspass, loggning, historik och progress. */
const CUSTOM_EX_PLACEHOLDER = "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140"><rect width="200" height="140" fill="#dff2ea"/><circle cx="100" cy="58" r="26" fill="#176b5b"/><rect x="62" y="92" width="76" height="14" rx="7" fill="#176b5b"/></svg>');
function syncCustomExercises(){
  for(const id of Object.keys(EXERCISES)) if(id.startsWith("egen-")) delete EXERCISES[id];
  for(const custom of state.customExercises||[]){
    EXERCISES[custom.id]={
      name:custom.name,
      image:custom.image||CUSTOM_EX_PLACEHOLDER,
      muscle:custom.muscle||"Ben",
      equipment:custom.equipment||"Maskin",
      lowerBack:custom.muscle==="Nedre rygg & bål",
      find:custom.description||"Din egen övning.",
      target:"2 set · 10–12 reps",
      sets:2,reps:"10–12",
      cardio:custom.muscle==="Kondition",
      instructions:custom.description?[custom.description]:["Gör övningen kontrollerat och i lugnt tempo."],
      alternative:"Välj en liknande övning i biblioteket, eller hoppa över den idag.",
      custom:true
    };
  }
}

function exerciseCard(item){
  const ex=EXERCISES[item.id];if(!ex)return "";
  const setCount=item.sets||ex.sets;
  const sets=Array.from({length:setCount},(_,i)=>{
    const value=draft.sets[item.id]?.[i]||{};
    if(ex.cardio){
      return `<div class="set-row cardio-row">
        <label class="set-check big-check"><input type="checkbox" data-set-check="${item.id}:${i}" ${value.done?"checked":""}> Klart</label>
        <label>Minuter<input type="number" min="0" step="1" inputmode="numeric" data-set-field="${item.id}:${i}:reps" value="${esc(value.reps||"")}" placeholder="${esc(item.reps||ex.reps)}"></label>
      </div>`;
    }
    return `<div class="set-row">
      <label class="set-check ${gymMode?"big-check":""}"><input type="checkbox" data-set-check="${item.id}:${i}" ${value.done?"checked":""}> Set ${i+1}</label>
      <label>Vikt (kg)<input type="number" min="0" step="0.5" inputmode="decimal" data-set-field="${item.id}:${i}:weight" value="${esc(value.weight||"")}" placeholder="kg"></label>
      <label>Reps<input type="number" min="0" step="1" inputmode="numeric" data-set-field="${item.id}:${i}:reps" value="${esc(value.reps||"")}" placeholder="${esc(item.reps||ex.reps)}"></label>
    </div>`;
  }).join("");
  return `<article class="exercise-card">
    <img src="${ex.image}" alt="Illustration av ${esc(ex.name)}" loading="lazy">
    <div class="card-body">
      <h2>${esc(ex.name)}</h2>
      <p class="find"><strong>Hitta den:</strong> ${esc(ex.find)}</p>
      <div class="meta"><span class="pill">${esc(ex.target)}</span><span class="pill">${esc(ex.muscle)}</span>${lastWeights(item.id)?`<span class="pill">${esc(lastWeights(item.id))}</span>`:""}</div>
      ${ex.lowerBack?`<p class="warning">${LOWER_BACK_NOTE}</p>`:""}
      <details><summary>Visa teknik</summary><ol>${ex.instructions.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>
      ${sets}
      <div class="button-row">
        <button type="button" class="secondary-btn" data-rest="60">Vila 60 sek</button>
        <button type="button" class="secondary-btn" data-rest="90">Vila 90 sek</button>
      </div>
      <details><summary>Maskinen är upptagen?</summary><p>${esc(ex.alternative)}</p></details>
    </div>
  </article>`;
}

function renderTraining(){
  const def=currentPassDef();
  document.querySelector("#nextPassLabel").textContent=def.label;
  document.querySelector("#passSummary").textContent=def.summary;
  document.querySelectorAll(".pass-tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.pass===currentPass));
  document.querySelector("#sessionDate").value ||= todayISO();
  const items=gymMode?def.items.slice(gymIndex,gymIndex+1):def.items;
  const list=document.querySelector("#exerciseList");
  list.innerHTML=items.map(exerciseCard).join("");
  document.querySelector("#sessionSection").hidden=!(sessionActive||gymMode);
  const bar=document.querySelector("#gymModeBar");
  bar.hidden=!gymMode;
  if(gymMode){
    document.querySelector("#gymModeProgress").textContent=`Övning ${gymIndex+1} av ${def.items.length}: ${EXERCISES[def.items[gymIndex].id]?.name||""}`;
    document.querySelector("#gymPrevBtn").disabled=gymIndex===0;
    document.querySelector("#gymNextBtn").textContent=gymIndex>=def.items.length-1?"Till avslutningen":"Nästa övning";
  }
  list.querySelectorAll("[data-set-check]").forEach(input=>input.addEventListener("change",()=>{
    const [exId,index]=input.dataset.setCheck.split(":");
    setDraftValue(exId,Number(index),"done",input.checked);
    if(input.checked)startRestTimer(75);
  }));
  list.querySelectorAll("[data-set-field]").forEach(input=>input.addEventListener("input",()=>{
    const [exId,index,field]=input.dataset.setField.split(":");
    setDraftValue(exId,Number(index),field,input.value);
  }));
  list.querySelectorAll("[data-rest]").forEach(btn=>btn.addEventListener("click",()=>startRestTimer(Number(btn.dataset.rest))));
}

function stopRestTimer(){
  clearInterval(restInterval);restInterval=null;
  clearTimeout(restHideTimeout);restHideTimeout=null;
  document.querySelector("#restTimer").hidden=true;
}
function startRestTimer(seconds){
  stopRestTimer();
  const box=document.querySelector("#restTimer");
  const text=document.querySelector("#restTimerText");
  let left=seconds;
  box.hidden=false;
  const tick=()=>{
    text.textContent=left>0?`Vila ${left} sek`:"Klart – nästa set!";
    if(left<=0){
      clearInterval(restInterval);restInterval=null;navigator.vibrate?.(200);
      restHideTimeout=setTimeout(stopRestTimer,4000);
    }
    left--;
  };
  tick();restInterval=setInterval(tick,1000);
}
document.querySelector("#restTimerStop").addEventListener("click",stopRestTimer);
document.querySelector("#startPassBtn").addEventListener("click",()=>{
  sessionActive=true;renderTraining();
  document.querySelector("#sessionSection").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#changePassBtn").addEventListener("click",event=>{
  const panel=document.querySelector("#changePassPanel");
  panel.hidden=!panel.hidden;
  event.currentTarget.setAttribute("aria-expanded",String(!panel.hidden));
});
document.querySelectorAll(".pass-tab").forEach(btn=>btn.addEventListener("click",()=>{
  currentPass=btn.dataset.pass;draft.passItems=null;gymMode=false;gymIndex=0;saveDraft();renderTraining();
}));
document.querySelector("#gymModeBtn").addEventListener("click",()=>{
  gymMode=true;sessionActive=true;gymIndex=0;renderTraining();
  document.querySelector("#gymModeBar").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#gymExitBtn").addEventListener("click",()=>{gymMode=false;renderTraining()});
document.querySelector("#gymPrevBtn").addEventListener("click",()=>{if(gymIndex>0)gymIndex--;renderTraining()});
document.querySelector("#gymNextBtn").addEventListener("click",()=>{
  const def=currentPassDef();
  if(gymIndex<def.items.length-1){gymIndex++;renderTraining();document.querySelector("#gymModeBar").scrollIntoView({behavior:"smooth"})}
  else{gymMode=false;renderTraining();document.querySelector("#finishForm").scrollIntoView({behavior:"smooth"})}
});
document.querySelector("#finishStretchBtn").addEventListener("click",()=>{
  stretchMode="after";renderStretch();
  document.querySelector("#stretchHeading").scrollIntoView({behavior:"smooth"});
});

document.querySelector("#finishForm").addEventListener("submit",event=>{
  event.preventDefault();
  const def=currentPassDef();
  const exercises={};
  let doneSets=0;
  for(const item of def.items){
    exercises[item.id]=(draft.sets[item.id]||[]).map(s=>({done:!!s.done,weight:s.weight,reps:s.reps}));
    doneSets+=exercises[item.id].filter(s=>s.done).length;
  }
  if(doneSets===0 && !confirm("Du har inte bockat av några set. Spara passet ändå?"))return;
  state.sessions.push({
    id:uid(),
    date:document.querySelector("#sessionDate").value||todayISO(),
    pass:currentPass,
    passLabel:def.label,
    exercises,
    energy:document.querySelector("#feelingEnergy").value,
    soreness:document.querySelector("#feelingSoreness").value,
    back:document.querySelector("#feelingBack").value,
    note:document.querySelector("#sessionNote").value.trim()
  });
  saveState();
  peppisCelebrate=true;
  currentPass=nextPassSuggestion();
  draft={pass:currentPass,sets:{}};
  gymMode=false;sessionActive=false;gymIndex=0;stopRestTimer();
  saveDraft();
  document.querySelector("#saveMessage").textContent="Passet är sparat. Bra jobbat! Nästa pass är "+currentPassDef().label+".";
  event.target.reset();
  document.querySelector("#sessionDate").value=todayISO();
  renderAll();
});

/* ---------- Stretch ---------- */
function renderStretch(){
  document.querySelectorAll("[data-stretch]").forEach(btn=>btn.classList.toggle("active",btn.dataset.stretch===stretchMode));
  const program=STRETCH[stretchMode];
  document.querySelector("#stretchList").innerHTML=`<p class="muted">${esc(program.intro)}</p>`+
    program.items.map((item,i)=>`<div class="stretch-row">
      <label class="set-check"><input type="checkbox" data-stretch-check="${i}"> <span><strong>${esc(item.name)}</strong> · ${esc(item.time)}<br><span class="muted">${esc(item.how)}</span></span></label>
      <button type="button" class="secondary-btn" data-stretch-timer="${esc(item.time)}">Timer</button>
    </div>`).join("");
  document.querySelectorAll("[data-stretch-timer]").forEach(btn=>btn.addEventListener("click",()=>{
    const match=btn.dataset.stretchTimer.match(/([\d,]+)\s*(min|sek)/);
    let seconds=30;
    if(match)seconds=match[2]==="min"?Math.round(parseFloat(match[1].replace(",","."))*60):Number(match[1]);
    startRestTimer(Math.min(seconds,120));
  }));
}
document.querySelectorAll("[data-stretch]").forEach(btn=>btn.addEventListener("click",()=>{
  stretchMode=btn.dataset.stretch;renderStretch();
}));

/* ---------- Skapa eget pass & pass för idag ---------- */
const MUSCLE_FILTERS=["","Ben","Rumpa & höfter","Bröst","Rygg","Nedre rygg & bål","Axlar & armar","Kondition"];
function selectedEditorHTML(selected,prefix){
  if(!selected.length)return '<p class="muted">Inga övningar valda ännu.</p>';
  return selected.map((item,i)=>{
    const ex=EXERCISES[item.id];
    return `<div class="selected-row">
      <img src="${ex.image}" alt="" loading="lazy">
      <div class="selected-main"><strong>${i+1}. ${esc(ex.name)}</strong>
        <div class="selected-inputs">
          <label>Set <input type="number" min="1" max="6" value="${item.sets}" data-${prefix}-sets="${i}"></label>
          <label>Reps <input type="text" value="${esc(item.reps)}" data-${prefix}-reps="${i}"></label>
        </div>
      </div>
      <div class="selected-actions">
        <button type="button" class="ghost-btn" data-${prefix}-up="${i}" aria-label="Flytta upp">↑</button>
        <button type="button" class="ghost-btn" data-${prefix}-down="${i}" aria-label="Flytta ned">↓</button>
        <button type="button" class="ghost-btn" data-${prefix}-remove="${i}" aria-label="Ta bort">✕</button>
      </div>
    </div>`;
  }).join("");
}
function wireSelectedEditor(selected,prefix,rerender){
  document.querySelectorAll(`[data-${prefix}-sets]`).forEach(input=>input.addEventListener("input",()=>{
    selected[Number(input.dataset[prefix+"Sets"])].sets=Math.max(1,Number(input.value)||1);
  }));
  document.querySelectorAll(`[data-${prefix}-reps]`).forEach(input=>input.addEventListener("input",()=>{
    selected[Number(input.dataset[prefix+"Reps"])].reps=input.value;
  }));
  const move=(i,dir)=>{
    const j=i+dir;if(j<0||j>=selected.length)return;
    [selected[i],selected[j]]=[selected[j],selected[i]];rerender();
  };
  document.querySelectorAll(`[data-${prefix}-up]`).forEach(b=>b.addEventListener("click",()=>move(Number(b.dataset[prefix+"Up"]),-1)));
  document.querySelectorAll(`[data-${prefix}-down]`).forEach(b=>b.addEventListener("click",()=>move(Number(b.dataset[prefix+"Down"]),1)));
  document.querySelectorAll(`[data-${prefix}-remove]`).forEach(b=>b.addEventListener("click",()=>{
    selected.splice(Number(b.dataset[prefix+"Remove"]),1);rerender();
  }));
}
function renderBuilder(){
  document.querySelector("#builderFilters").innerHTML=MUSCLE_FILTERS.map(m=>
    `<button type="button" class="chip ${builderFilter===m?"active":""}" data-builder-filter="${esc(m)}">${m||"Alla"}</button>`).join("");
  document.querySelectorAll("[data-builder-filter]").forEach(btn=>btn.addEventListener("click",()=>{
    builderFilter=btn.dataset.builderFilter;renderBuilder();
  }));
  const query=document.querySelector("#builderSearch").value.trim().toLowerCase();
  const equipment=document.querySelector("#builderEquipment").value;
  const entries=Object.entries(EXERCISES).filter(([id,ex])=>
    (!builderFilter||ex.muscle===builderFilter||(builderFilter==="Nedre rygg & bål"&&ex.lowerBack))&&
    (!equipment||ex.equipment===equipment)&&
    (!query||ex.name.toLowerCase().includes(query)||ex.muscle.toLowerCase().includes(query)));
  document.querySelector("#builderLibrary").innerHTML=entries.length?entries.map(([id,ex])=>`
    <div class="library-row">
      <img src="${ex.image}" alt="" loading="lazy">
      <div class="selected-main"><strong>${esc(ex.name)}</strong>
        <div class="muted small">${esc(ex.muscle)} · ${esc(ex.equipment)} · ${esc(ex.target)}</div>
        <details><summary>Visa teknik</summary><p class="small"><strong>Hitta den:</strong> ${esc(ex.find)}</p><ol class="small">${ex.instructions.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>${ex.lowerBack?`<p class="warning small">${LOWER_BACK_NOTE}</p>`:""}</details>
      </div>
      <div class="selected-actions">
        <button type="button" class="secondary-btn" data-builder-add="${id}">Lägg till</button>
        ${ex.custom?`<button type="button" class="ghost-btn" data-custom-edit="${id}">Redigera</button>
        <button type="button" class="ghost-btn" data-custom-delete="${id}">Ta bort</button>`:""}
      </div>
    </div>`).join(""):'<p class="muted">Inga övningar matchar filtret.</p>';
  document.querySelectorAll("[data-custom-edit]").forEach(btn=>btn.addEventListener("click",()=>openCustomExerciseForm(btn.dataset.customEdit)));
  document.querySelectorAll("[data-custom-delete]").forEach(btn=>btn.addEventListener("click",()=>{
    const custom=state.customExercises.find(x=>x.id===btn.dataset.customDelete);
    if(custom&&confirm(`Ta bort din egna övning ”${custom.name}”? Sparade pass som använder den påverkas inte i historiken.`)){
      state.customExercises=state.customExercises.filter(x=>x.id!==custom.id);
      builderSelected=builderSelected.filter(item=>item.id!==custom.id);
      saveState();syncCustomExercises();renderBuilder();renderTraining();
    }
  }));
  document.querySelectorAll("[data-builder-add]").forEach(btn=>btn.addEventListener("click",()=>{
    const ex=EXERCISES[btn.dataset.builderAdd];
    builderSelected.push({id:btn.dataset.builderAdd,sets:ex.sets,reps:ex.reps});
    renderBuilder();
  }));
  document.querySelector("#builderCount").textContent=builderSelected.length?`(${builderSelected.length} valda)`:"";
  document.querySelector("#builderSelected").innerHTML=selectedEditorHTML(builderSelected,"builder");
  wireSelectedEditor(builderSelected,"builder",renderBuilder);
}
function openBuilder(){
  document.querySelector("#builderPanel").hidden=false;
  document.querySelector("#focusPanel").hidden=true;
  renderBuilder();
  document.querySelector("#builderPanel").scrollIntoView({behavior:"smooth"});
}
document.querySelector("#openBuilderBtn").addEventListener("click",openBuilder);
document.querySelector("#myCreateBtn").addEventListener("click",()=>{showView("training");openBuilder()});
document.querySelector("#builderCloseBtn").addEventListener("click",()=>{document.querySelector("#builderPanel").hidden=true});
document.querySelector("#builderSearch").addEventListener("input",renderBuilder);
document.querySelector("#builderEquipment").addEventListener("change",renderBuilder);
document.querySelector("#builderSaveBtn").addEventListener("click",()=>{
  const name=document.querySelector("#builderName").value.trim();
  const msg=document.querySelector("#builderMessage");
  if(!builderSelected.length){msg.textContent="Välj minst en övning först.";return}
  if(!name){msg.textContent="Ge passet ett namn först.";return}
  const saved={id:uid(),name,exercises:JSON.parse(JSON.stringify(builderSelected)),createdAt:todayISO()};
  state.customPasses.push(saved);saveState();
  msg.textContent=`Passet ”${name}” är sparat under Mina pass.`;
  document.querySelector("#builderShareSlot").innerHTML=
    `<button type="button" class="share-btn" data-share-pass="${saved.id}">Dela med kompis</button>
     <p class="muted small">Knappen kopierar en delningskod som du kan skicka till din kompis.</p>`;
  wireShareButtons(document.querySelector("#builderShareSlot"));
  renderSavedPasses();
});
document.querySelector("#builderStartBtn").addEventListener("click",()=>{
  if(!builderSelected.length){document.querySelector("#builderMessage").textContent="Välj minst en övning först.";return}
  startCustomItems(document.querySelector("#builderName").value.trim()||"Mitt eget pass",builderSelected);
});
function startCustomItems(label,items){
  currentPass="custom-temp";
  draft.passItems=JSON.parse(JSON.stringify(items));
  draft.passLabel=label;
  gymMode=false;sessionActive=true;gymIndex=0;saveDraft();renderTraining();
  document.querySelector("#sessionSection").scrollIntoView({behavior:"smooth"});
}

/* ---------- Egna övningar ---------- */
function openCustomExerciseForm(editId=null){
  editingCustomExId=editId;
  const form=document.querySelector("#customExerciseForm");
  const custom=editId?state.customExercises.find(x=>x.id===editId):null;
  document.querySelector("#customExerciseHeading").textContent=custom?"Redigera egen övning":"Egen övning eller maskin";
  document.querySelector("#customExName").value=custom?.name||"";
  document.querySelector("#customExMuscle").value=custom?.muscle||"Ben";
  document.querySelector("#customExEquipment").value=custom?.equipment||"Maskin";
  document.querySelector("#customExDescription").value=custom?.description||"";
  document.querySelector("#customExImage").value="";
  document.querySelector("#customExMessage").textContent="";
  customExImageData=custom?.image||"";
  document.querySelector("#customExPreview").innerHTML=customExImageData?`<img src="${customExImageData}" alt="Bild på övningen">`:"";
  form.hidden=false;
  form.scrollIntoView({behavior:"smooth"});
}
document.querySelector("#openCustomExerciseBtn").addEventListener("click",()=>openCustomExerciseForm());
document.querySelector("#customExCancelBtn").addEventListener("click",()=>{
  document.querySelector("#customExerciseForm").hidden=true;editingCustomExId=null;
});
document.querySelector("#customExImage").addEventListener("change",event=>{
  const file=event.target.files[0];if(!file)return;
  const msg=document.querySelector("#customExMessage");
  if(file.size>8*1024*1024)msg.textContent="Bilden är stor, den krymps innan den sparas på telefonen.";
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1,600/Math.max(img.width,img.height));
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
      canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
      customExImageData=canvas.toDataURL("image/jpeg",0.7);
      if(customExImageData.length>700000)msg.textContent="Bilden är fortfarande ganska stor och tar plats i telefonens lagring. Det går bra att spara ändå.";
      document.querySelector("#customExPreview").innerHTML=`<img src="${customExImageData}" alt="Bild på övningen">`;
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
});
document.querySelector("#customExerciseForm").addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.querySelector("#customExName").value.trim();
  const msg=document.querySelector("#customExMessage");
  if(!name){msg.textContent="Ge övningen ett namn först.";return}
  const data={
    name,
    muscle:document.querySelector("#customExMuscle").value,
    equipment:document.querySelector("#customExEquipment").value,
    description:document.querySelector("#customExDescription").value.trim(),
    image:customExImageData
  };
  if(editingCustomExId){
    const custom=state.customExercises.find(x=>x.id===editingCustomExId);
    if(custom)Object.assign(custom,data);
  }else{
    state.customExercises.push({id:"egen-"+uid(),...data});
  }
  try{saveState()}catch{
    msg.textContent="Det gick inte att spara, telefonens lagring kan vara full. Prova en mindre bild eller ingen bild.";
    return;
  }
  editingCustomExId=null;
  document.querySelector("#customExerciseForm").hidden=true;
  syncCustomExercises();renderBuilder();
});

const FOCUS_PLANS={
  back:["bike","row","latPulldown","assistedPullup","birdDog"],
  lowerBack:["bike","birdDog","deadBug","gluteBridge","pallof","sidePlankKnee"],
  legs:["bike","legPress","legCurl","hipAbduction","gluteBridge","calfRaise"],
  upper:["bike","chestPress","shoulderPress","pecDeck","bicepCurl","tricepPushdown"],
  full:["bike","legPress","chestPress","row","latPulldown","hipAbduction","deadBug"],
  cardio:["bike","treadmill","elliptical"]
};
function renderFocusResult(){
  const box=document.querySelector("#focusResult");
  if(!focusSelected.length){box.innerHTML="";return}
  box.innerHTML=`<h3>Förslag för idag</h3><p class="muted">Justera ordning, set och reps innan du startar eller sparar.</p>
    <div id="focusSelected">${selectedEditorHTML(focusSelected,"focus")}</div>
    <label>Spara med namn (valfritt) <input id="focusName" placeholder="T.ex. Ryggpass tisdag"></label>
    <div class="button-row">
      <button id="focusStartBtn" class="primary-btn" type="button">Starta passet</button>
      <button id="focusSaveBtn" class="secondary-btn" type="button">Spara passet</button>
    </div><p id="focusMessage" class="success" role="status"></p><div id="focusShareSlot"></div>`;
  wireSelectedEditor(focusSelected,"focus",renderFocusResult);
  document.querySelector("#focusStartBtn").addEventListener("click",()=>{
    startCustomItems(document.querySelector("#focusName").value.trim()||"Pass för idag",focusSelected);
  });
  document.querySelector("#focusSaveBtn").addEventListener("click",()=>{
    const name=document.querySelector("#focusName").value.trim()||"Pass för idag";
    const saved={id:uid(),name,exercises:JSON.parse(JSON.stringify(focusSelected)),createdAt:todayISO()};
    state.customPasses.push(saved);saveState();renderSavedPasses();
    document.querySelector("#focusMessage").textContent=`Passet ”${name}” är sparat under Mina pass.`;
    document.querySelector("#focusShareSlot").innerHTML=`<button type="button" class="share-btn" data-share-pass="${saved.id}">Dela med kompis</button>`;
    wireShareButtons(document.querySelector("#focusShareSlot"));
  });
}
document.querySelector("#openFocusBtn").addEventListener("click",()=>{
  document.querySelector("#focusPanel").hidden=false;
  document.querySelector("#builderPanel").hidden=true;
  document.querySelector("#focusPanel").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#focusCloseBtn").addEventListener("click",()=>{document.querySelector("#focusPanel").hidden=true});
document.querySelector("#focusGenerateBtn").addEventListener("click",()=>{
  const focus=document.querySelector("#focusSelect").value;
  const minutes=Number(document.querySelector("#focusTime").value);
  const energy=document.querySelector("#focusEnergy").value;
  let ids=[...FOCUS_PLANS[focus]];
  const maxCount=minutes<=15?4:minutes<=30?6:7;
  const focusMuscles={back:["Rygg"],lowerBack:["Nedre rygg & bål"],legs:["Ben","Rumpa & höfter"],upper:["Bröst","Axlar & armar"],full:[],cardio:["Kondition"]};
  const ownMatch=(state.customExercises||[]).find(x=>focusMuscles[focus].includes(x.muscle));
  if(ownMatch&&!ids.includes(ownMatch.id))ids.splice(1,0,ownMatch.id);
  ids=ids.slice(0,maxCount);
  if(energy==="low")ids=ids.slice(0,Math.max(3,ids.length-1));
  focusSelected=ids.map(id=>{
    const ex=EXERCISES[id];
    let sets=ex.sets;
    if(energy==="low")sets=Math.max(1,sets-1);
    if(energy==="high"&&!ex.cardio)sets=Math.min(4,sets+1);
    if(focus==="cardio")sets=1;
    return {id,sets,reps:ex.reps};
  });
  renderFocusResult();
});

/* ---------- Dela pass med kompis (delningskod, ingen server) ---------- */
function encodeShareCode(pass){
  const customDefs=pass.exercises
    .map(item=>(state.customExercises||[]).find(x=>x.id===item.id))
    .filter(Boolean)
    .map(({id,name,muscle,equipment,description})=>({id,name,muscle,equipment,description}));
  const json=JSON.stringify({v:1,name:pass.name,exercises:pass.exercises,customDefs});
  const bytes=new TextEncoder().encode(json);
  let binary="";bytes.forEach(b=>binary+=String.fromCharCode(b));
  return "PASS1."+btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeShareCode(code){
  const clean=code.trim().replace(/\s+/g,"");
  if(!clean.startsWith("PASS1."))throw new Error("format");
  let b64=clean.slice(6).replace(/-/g,"+").replace(/_/g,"/");
  while(b64.length%4)b64+="=";
  const binary=atob(b64);
  const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
  const data=JSON.parse(new TextDecoder().decode(bytes));
  if(!data.name||!Array.isArray(data.exercises)||!data.exercises.length)throw new Error("format");
  const customDefs=Array.isArray(data.customDefs)?data.customDefs
    .filter(def=>def&&typeof def.id==="string"&&def.id.startsWith("egen-")&&def.name)
    .map(def=>({id:def.id.slice(0,60),name:String(def.name).slice(0,80),
      muscle:String(def.muscle||"Ben").slice(0,40),equipment:String(def.equipment||"Maskin").slice(0,40),
      description:String(def.description||"").slice(0,500),image:""})):[];
  const known=id=>EXERCISES[id]||customDefs.find(def=>def.id===id);
  const exercises=data.exercises.filter(item=>known(item.id)).map(item=>({
    id:item.id,sets:Math.min(6,Math.max(1,Number(item.sets)||2)),
    reps:String(item.reps||"10–12").slice(0,20)
  }));
  if(!exercises.length)throw new Error("format");
  return {name:String(data.name).slice(0,80),exercises,customDefs};
}
async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}
  catch{
    const area=document.createElement("textarea");
    area.value=text;document.body.appendChild(area);area.select();
    let ok=false;try{ok=document.execCommand("copy")}catch{ok=false}
    area.remove();return ok;
  }
}
function wireShareButtons(root=document){
  root.querySelectorAll("[data-share-pass]").forEach(btn=>{
    if(btn.dataset.wired)return;btn.dataset.wired="1";
    btn.addEventListener("click",async()=>{
      const pass=state.customPasses.find(p=>p.id===btn.dataset.sharePass);
      if(!pass)return;
      const code=encodeShareCode(pass);
      const ok=await copyText(code);
      btn.textContent=ok?"Delningskoden är kopierad ✓":"Kopiera koden nedan";
      if(!ok)prompt("Kopiera delningskoden och skicka den till din kompis:",code);
      else setTimeout(()=>{btn.textContent="Dela med kompis"},3000);
    });
  });
}
let pendingImport=null;
document.querySelector("#importCodeBtn").addEventListener("click",()=>{
  const msg=document.querySelector("#importMessage");
  const preview=document.querySelector("#importPreview");
  try{
    pendingImport=decodeShareCode(document.querySelector("#importCodeInput").value);
    msg.textContent="";
    preview.innerHTML=`<div class="card inset-card"><h3>${esc(pendingImport.name)}</h3>
      <ul>${pendingImport.exercises.map(item=>`<li>${esc(EXERCISES[item.id]?.name||pendingImport.customDefs.find(d=>d.id===item.id)?.name||item.id)} · ${item.sets} set · ${esc(item.reps)} reps</li>`).join("")}</ul>
      <button id="importConfirmBtn" class="primary-btn" type="button">Lägg till bland mina sparade pass</button></div>`;
    document.querySelector("#importConfirmBtn").addEventListener("click",()=>{
      for(const def of pendingImport.customDefs||[]){
        if(!state.customExercises.some(x=>x.id===def.id))state.customExercises.push(def);
      }
      syncCustomExercises();
      state.customPasses.push({id:uid(),name:pendingImport.name,exercises:pendingImport.exercises,createdAt:todayISO()});
      saveState();pendingImport=null;
      document.querySelector("#importCodeInput").value="";
      preview.innerHTML="";
      msg.textContent="Passet är tillagt under Sparade pass.";
      renderSavedPasses();
    });
  }catch{
    pendingImport=null;preview.innerHTML="";
    msg.textContent="Koden gick inte att läsa. Kontrollera att hela koden är inklistrad, den ska börja med PASS1.";
  }
});

function renderSavedPasses(){
  const box=document.querySelector("#savedPassList");
  if(!state.customPasses.length){
    box.innerHTML='<p class="muted">Inga egna sparade pass ännu. Skapa ett eget pass eller lägg till ett från en kompis nedan.</p>';
    return;
  }
  box.innerHTML=state.customPasses.map(pass=>`
    <div class="saved-pass">
      <div class="selected-main"><strong>${esc(pass.name)}</strong>
        <div class="muted small">${pass.exercises.map(item=>esc(EXERCISES[item.id]?.name||item.id)).join(" · ")}</div>
      </div>
      <div class="button-row">
        <button type="button" class="primary-btn" data-start-saved="${pass.id}">Starta</button>
        <button type="button" class="share-btn" data-share-pass="${pass.id}">Dela med kompis</button>
        <button type="button" class="ghost-btn" data-delete-saved="${pass.id}">Ta bort</button>
      </div>
    </div>`).join("");
  box.querySelectorAll("[data-start-saved]").forEach(btn=>btn.addEventListener("click",()=>{
    currentPass="custom:"+btn.dataset.startSaved;
    draft.passItems=null;gymMode=false;sessionActive=true;gymIndex=0;saveDraft();renderTraining();showView("training");
  }));
  box.querySelectorAll("[data-delete-saved]").forEach(btn=>btn.addEventListener("click",()=>{
    const pass=state.customPasses.find(p=>p.id===btn.dataset.deleteSaved);
    if(pass&&confirm(`Ta bort passet ”${pass.name}”?`)){
      state.customPasses=state.customPasses.filter(p=>p.id!==pass.id);saveState();renderSavedPasses();
    }
  }));
  wireShareButtons(box);
}
document.querySelector("#openMyPassesBtn").addEventListener("click",()=>showView("mypasses"));
document.querySelectorAll("[data-mypass-tab]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("[data-mypass-tab]").forEach(b=>b.classList.toggle("active",b===btn));
  document.querySelector("#mypass-saved").hidden=btn.dataset.mypassTab!=="saved";
  document.querySelector("#mypass-history").hidden=btn.dataset.mypassTab!=="history";
}));

/* ---------- Mat: recept, Köket-kort, veckomeny, inköpslista, skafferi ---------- */
function formatAmount(amount){
  return Number.isInteger(amount)?String(amount):String(Math.round(amount*10)/10).replace(".",",");
}
function normalizeName(name){
  return String(name).toLowerCase().replace(/\([^)]*\)/g,"").replace(/[^a-zåäö0-9 ]/gi," ").replace(/\s+/g," ").trim();
}
function inPantry(name){
  const target=normalizeName(name);
  return state.pantry.some(item=>{
    const have=normalizeName(item.name);
    return have&&(target===have||target.includes(have)||have.includes(target));
  });
}
function addIngredients(recipe,portionCount){
  const skipped=[];
  for(const [amount,unit,name] of recipe.ingredients){
    if(inPantry(name)){skipped.push(name);continue}
    const scaled=Math.round(amount*portionCount*10)/10;
    const existing=state.shopping.find(item=>!item.done&&item.name===name&&item.unit===unit);
    if(existing)existing.amount=Math.round((existing.amount+scaled)*10)/10;
    else state.shopping.push({id:uid(),amount:scaled,unit,name,done:false});
  }
  return skipped;
}
function allMenuOptions(){
  return [
    ...RECIPES.map(r=>({id:r.id,name:r.name})),
    ...KOKET.map(r=>({id:r.id,name:r.name+" (Köket.se)"})),
    ...state.customRecipeLinks.map(r=>({id:r.id,name:r.name+" (Köket.se)"}))
  ];
}
function koketCard(recipe){
  const favorite=state.favorites.includes(recipe.id);
  return `<article class="recipe-card koket-card">
    <img src="${recipe.img}" alt="Inspirationsbild som liknar ${esc(recipe.name)}" loading="lazy" referrerpolicy="no-referrer">
    <div class="card-body">
      <div class="recipe-top"><h2>${esc(recipe.name)}</h2>
      <button type="button" class="favorite-btn" data-favorite="${recipe.id}" aria-pressed="${favorite}" aria-label="Favoritmarkera ${esc(recipe.name)}">${favorite?"♥":"♡"}</button></div>
      <div class="meta"><span class="pill">Källa: Köket.se</span>${recipe.time?`<span class="pill">${esc(recipe.time)}</span>`:""}${recipe.portions?`<span class="pill">${esc(recipe.portions)}</span>`:""}</div>
      <p>${esc(recipe.desc)}</p>
      <p class="muted small">Inspirationsbild · ${esc(recipe.credit)}. Bilden är inte Köket.se:s receptbild.</p>
      <div class="button-row">
        <a class="primary-btn" href="${esc(recipe.url)}" target="_blank" rel="noopener">Öppna receptet på Köket.se</a>
        <button type="button" class="secondary-btn" data-menu-add="${recipe.id}">Lägg i veckomenyn</button>
      </div>
    </div>
  </article>`;
}
function wireRecipeButtons(root=document){
  root.querySelectorAll("[data-favorite]").forEach(btn=>{
    if(btn.dataset.wired)return;btn.dataset.wired="1";
    btn.addEventListener("click",()=>{
      const id=btn.dataset.favorite;
      state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];
      saveState();renderFood();
    });
  });
  root.querySelectorAll("[data-menu-add]").forEach(btn=>{
    if(btn.dataset.wired)return;btn.dataset.wired="1";
    btn.addEventListener("click",()=>{
      const freeDay=DAY_NAMES.findIndex((_,i)=>!state.menu[i]);
      const day=freeDay===-1?0:freeDay;
      state.menu[day]=btn.dataset.menuAdd;saveState();renderMenu();
      btn.textContent=`Tillagd på ${DAY_NAMES[day]} ✓`;
    });
  });
}
function renderKoket(){
  const week=isoWeek(new Date())+koketWeekOffset;
  const start=((week*6)%KOKET.length+KOKET.length)%KOKET.length;
  const selection=Array.from({length:6},(_,i)=>KOKET[(start+i)%KOKET.length]);
  document.querySelector("#koketWeekList").innerHTML=
    `<p class="muted small">Urval för vecka ${isoWeek(new Date())+koketWeekOffset} ur poolen med ${KOKET.length} kort.</p>`+
    selection.map(koketCard).join("");
  document.querySelector("#koketAllList").innerHTML=KOKET.map(koketCard).join("");
  document.querySelector("#ownLinkList").innerHTML=state.customRecipeLinks.length?
    state.customRecipeLinks.map(koketCard).join(""):'<p class="muted">Inga egna länkar ännu.</p>';
  wireRecipeButtons(document.querySelector("#food-recipes"));
}
document.querySelector("#koketNextWeekBtn").addEventListener("click",event=>{
  koketWeekOffset=koketWeekOffset?0:1;
  event.currentTarget.textContent=koketWeekOffset?"Visa denna veckas urval":"Visa nästa veckas urval";
  renderKoket();
});
document.querySelector("#koketAllBtn").addEventListener("click",event=>{
  const list=document.querySelector("#koketAllList");
  list.hidden=!list.hidden;
  event.currentTarget.textContent=list.hidden?"Visa hela poolen":"Dölj hela poolen";
});
document.querySelector("#ownLinkForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#ownLinkInput");
  const msg=document.querySelector("#ownLinkMessage");
  let url;
  try{url=new URL(input.value.trim())}catch{msg.textContent="Det där ser inte ut som en länk. Klistra in hela länken från koket.se.";return}
  if(!/(^|\.)koket\.se$/.test(url.hostname)){
    msg.textContent="Bara länkar från koket.se kan läggas till här.";
    return;
  }
  const slug=url.pathname.split("/").filter(Boolean).pop()||"koket-recept";
  const name=slug.replace(/[-_]+/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  state.customRecipeLinks.push({
    id:"own-"+uid(),name,url:url.href,
    desc:"Ditt eget sparade Köket-recept. Öppna länken för mått och instruktioner.",
    time:"",portions:"",img:pexels(1640777),credit:"Foto: Pexels"
  });
  saveState();input.value="";msg.textContent="Länken är tillagd som eget kort.";
  renderFood();
});

function renderFood(){
  renderKoket();
  const mealPrepOnly=document.querySelector("#mealPrepOnly").checked;
  const recipes=RECIPES.filter(r=>!mealPrepOnly||r.mealPrep);
  document.querySelector("#recipeList").innerHTML=recipes.map(recipe=>{
    const portion=portions[recipe.id]||1;
    const favorite=state.favorites.includes(recipe.id);
    return `<article class="recipe-card">
      <img src="${recipe.image}" alt="Illustration av ${esc(recipe.name)}" loading="lazy">
      <div class="card-body">
        <div class="recipe-top"><h2>${esc(recipe.name)}</h2>
        <button type="button" class="favorite-btn" data-favorite="${recipe.id}" aria-pressed="${favorite}" aria-label="Favoritmarkera ${esc(recipe.name)}">${favorite?"♥":"♡"}</button></div>
        <div class="meta"><span class="pill">${recipe.time}</span><span class="pill">ca ${recipe.kcal} kcal</span><span class="pill">ca ${recipe.protein} g protein</span>${recipe.mealPrep?'<span class="pill">Matlådevänlig</span>':""}</div>
        <div class="portion-row" aria-label="Portioner"><strong>Portioner:</strong>${[1,2,4].map(n=>`<button type="button" data-portion="${recipe.id}:${n}" class="${portion===n?"active":""}">${n}</button>`).join("")}</div>
        <h3>Ingredienser</h3>
        <ul class="ingredients">${recipe.ingredients.map(([amount,unit,name])=>`<li>${formatAmount(amount*portion)} ${esc(unit)} ${esc(name)}${inPantry(name)?' <span class="pill">finns hemma</span>':""}</li>`).join("")}</ul>
        <h3>Gör så här</h3><ol>${recipe.steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol>
        <div class="button-row">
          <button type="button" class="secondary-btn" data-shopping="${recipe.id}">Lägg ingredienser på inköpslistan</button>
          <button type="button" class="secondary-btn" data-menu-add="${recipe.id}">Lägg i veckomenyn</button>
        </div>
        <p class="muted small" data-shopping-msg="${recipe.id}" role="status"></p>
      </div>
    </article>`;
  }).join("") || '<div class="card">Inga recept matchar filtret.</div>';
  wireRecipeButtons(document.querySelector("#recipeList"));
  document.querySelectorAll("[data-portion]").forEach(btn=>btn.addEventListener("click",()=>{
    const [id,n]=btn.dataset.portion.split(":");portions[id]=Number(n);renderFood();
  }));
  document.querySelectorAll("[data-shopping]").forEach(btn=>btn.addEventListener("click",()=>{
    const recipe=RECIPES.find(r=>r.id===btn.dataset.shopping);
    const skipped=addIngredients(recipe,portions[recipe.id]||1);
    saveState();renderShopping();renderFood();
    const msg=document.querySelector(`[data-shopping-msg="${recipe.id}"]`);
    if(msg)msg.textContent=skipped.length?`Tillagt ✓ Hoppade över det du har hemma: ${skipped.join(", ")}.`:"Tillagt på inköpslistan ✓";
  }));
  renderMenu();renderShopping();renderPantry();renderCook();
}
/* ---------- Vad kan jag laga? ---------- */
const STAPLES_QUICK=["rapsolja","salt","peppar","kryddor","mjöl","socker","bakpulver","soja","senap","ris","pasta","havregryn","krossade tomater","röda linser","buljongtärning"];
const FRIDGE_QUICK=["ägg","lätt kvarg","mjölk","ost","kycklingfilé","tonfisk i vatten","hummus","fryst falafel","broccoli","morötter","salladsmix","tomat","gurka","frysta bär","fryst spenat","fullkornsbröd"];
const ASSUMED_STAPLES=["salt","peppar","olja","rapsolja","krydda","vatten"];
function ingredientAtHome(name){
  const target=normalizeName(name);
  if(ASSUMED_STAPLES.some(s=>target.includes(s))&&inPantry(sForAssumed(target)))return true;
  return inPantry(name);
}
function sForAssumed(target){return ASSUMED_STAPLES.find(s=>target.includes(s))||""}
function togglePantryItem(name,place){
  if(inPantry(name))state.pantry=state.pantry.filter(item=>normalizeName(item.name)!==normalizeName(name));
  else state.pantry.push({id:uid(),name,place});
  saveState();renderFood();
  if(document.querySelector("#cookResults").innerHTML)document.querySelector("#cookSearchBtn").click();
}
function renderCook(){
  const chip=(name,place)=>`<button type="button" class="chip ${inPantry(name)?"active":""}" data-cook-chip="${esc(name)}" data-cook-place="${place}">${esc(name)}</button>`;
  document.querySelector("#staplesQuick").innerHTML=STAPLES_QUICK.map(name=>chip(name,"Skafferi")).join("");
  document.querySelector("#fridgeQuick").innerHTML=FRIDGE_QUICK.map(name=>chip(name,"Kyl")).join("");
  document.querySelectorAll("[data-cook-chip]").forEach(btn=>btn.addEventListener("click",()=>{
    togglePantryItem(btn.dataset.cookChip,btn.dataset.cookPlace);
  }));
}
function cookResultsHTML(){
  const scored=RECIPES.map(recipe=>{
    const missing=recipe.ingredients.filter(([, ,name])=>!ingredientAtHome(name));
    return {recipe,missing};
  }).sort((a,b)=>a.missing.length-b.missing.length);
  const direct=scored.filter(x=>x.missing.length===0);
  const almost=scored.filter(x=>x.missing.length>=1&&x.missing.length<=2);
  const koketMatches=KOKET.filter(recipe=>(KOKET_TAGS[recipe.id]||[]).some(tag=>inPantry(tag)));
  const ownRow=({recipe,missing})=>`<div class="cook-result">
      <strong>${esc(recipe.name)}</strong> <span class="muted small">${esc(recipe.time)} · ca ${recipe.kcal} kcal</span>
      ${missing.length?`<div class="muted">Saknas: ${missing.map(([, ,name])=>esc(name)).join(", ")}</div>
      <div class="button-row"><button type="button" class="secondary-btn" data-cook-add-missing="${recipe.id}">Lägg saknat på listan</button>
      <button type="button" class="ghost-btn" data-cook-show="${recipe.id}">Visa recept</button></div>`
      :`<div class="button-row"><button type="button" class="secondary-btn" data-cook-show="${recipe.id}">Visa recept</button></div>`}
    </div>`;
  return `
    <h3>Kan lagas direkt</h3>
    ${direct.length?direct.map(ownRow).join(""):'<p class="muted">Inget recept går att laga helt med det markerade ännu. Markera fler saker du har hemma.</p>'}
    <h3>Saknas bara 1–2 saker</h3>
    ${almost.length?almost.map(ownRow).join(""):'<p class="muted">Inga recept är riktigt nära ännu.</p>'}
    <h3>Från Köket.se</h3>
    <p class="muted small">Matchat på huvudingrediens. Hela receptet med mått öppnas hos Köket.se.</p>
    ${koketMatches.length?koketMatches.map(recipe=>`<div class="cook-result">
      <strong>${esc(recipe.name)}</strong>
      <div class="muted small">Du har: ${(KOKET_TAGS[recipe.id]||[]).filter(tag=>inPantry(tag)).map(esc).join(", ")}</div>
      <div class="button-row"><a class="secondary-btn" href="${esc(recipe.url)}" target="_blank" rel="noopener">Öppna receptet på Köket.se</a></div>
    </div>`).join(""):'<p class="muted">Inga Köket-kort matchar det du markerat ännu.</p>'}`;
}
document.querySelector("#cookSearchBtn").addEventListener("click",()=>{
  const box=document.querySelector("#cookResults");
  box.innerHTML=cookResultsHTML();
  box.querySelectorAll("[data-cook-add-missing]").forEach(btn=>btn.addEventListener("click",()=>{
    const recipe=RECIPES.find(r=>r.id===btn.dataset.cookAddMissing);
    recipe.ingredients.filter(([, ,name])=>!ingredientAtHome(name)).forEach(([amount,unit,name])=>{
      if(!state.shopping.some(item=>!item.done&&item.name===name))
        state.shopping.push({id:uid(),amount,unit,name,done:false});
    });
    saveState();renderShopping();
    btn.textContent="Saknat ligger på inköpslistan ✓";
  }));
  box.querySelectorAll("[data-cook-show]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelector('[data-food-tab="recipes"]').click();
  }));
});
document.querySelector("#cookPantryForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#cookPantryInput");
  const name=input.value.trim();if(!name)return;
  state.pantry.push({id:uid(),name,place:document.querySelector("#cookPantryPlace").value});
  input.value="";saveState();renderFood();
});

function renderMenu(){
  const options=allMenuOptions();
  document.querySelector("#menuList").innerHTML=DAY_NAMES.map((day,index)=>`
    <div class="menu-day">
      <label>${esc(day[0].toUpperCase()+day.slice(1))}
        <select data-menu-day="${index}">
          <option value="">Ingen rätt vald</option>
          ${options.map(r=>`<option value="${r.id}" ${state.menu[index]===r.id?"selected":""}>${esc(r.name)}</option>`).join("")}
        </select>
      </label>
      <label class="check-row"><input type="checkbox" data-lunchbox-day="${index}" ${(state.lunchboxDays||[]).includes(index)?"checked":""}> Matlåda</label>
    </div>`).join("");
  document.querySelectorAll("[data-menu-day]").forEach(select=>select.addEventListener("change",()=>{
    state.menu[select.dataset.menuDay]=select.value;saveState();
  }));
  document.querySelectorAll("[data-lunchbox-day]").forEach(input=>input.addEventListener("change",()=>{
    const day=Number(input.dataset.lunchboxDay);
    state.lunchboxDays=input.checked?[...new Set([...(state.lunchboxDays||[]),day])]:(state.lunchboxDays||[]).filter(d=>d!==day);
    saveState();renderLunchboxReminder();
  }));
}
function shoppingText(){
  const items=state.shopping.filter(item=>!item.done);
  return "Inköpslista\n"+items.map(item=>`☐ ${item.amount?`${formatAmount(item.amount)} ${item.unit} `:""}${item.name}`).join("\n");
}
function renderShopping(){
  const list=document.querySelector("#shoppingList");
  list.innerHTML=state.shopping.length?state.shopping.map(item=>`
    <li class="${item.done?"done":""}"><label><input type="checkbox" data-shopping-check="${item.id}" ${item.done?"checked":""}>
    <span>${item.amount?`${formatAmount(item.amount)} ${esc(item.unit)} `:""}${esc(item.name)}</span></label></li>`).join("")
    :'<li class="muted">Listan är tom.</li>';
  list.querySelectorAll("[data-shopping-check]").forEach(input=>input.addEventListener("change",()=>{
    const item=state.shopping.find(x=>x.id===input.dataset.shoppingCheck);
    if(item)item.done=input.checked;
    saveState();renderShopping();
  }));
}
const PANTRY_QUICK=["ris","pasta","havregryn","ägg","lätt kvarg","hummus","fryst falafel","krossade tomater","röda linser","soja","senap","fullkornsbröd"];
function renderPantry(){
  document.querySelector("#pantryQuick").innerHTML=PANTRY_QUICK.map(name=>
    `<button type="button" class="chip ${inPantry(name)?"active":""}" data-pantry-quick="${esc(name)}">${esc(name)}</button>`).join("");
  document.querySelectorAll("[data-pantry-quick]").forEach(btn=>btn.addEventListener("click",()=>{
    const name=btn.dataset.pantryQuick;
    if(inPantry(name))state.pantry=state.pantry.filter(item=>normalizeName(item.name)!==normalizeName(name));
    else state.pantry.push({id:uid(),name,place:"Skafferi"});
    saveState();renderFood();
  }));
  const list=document.querySelector("#pantryList");
  list.innerHTML=state.pantry.length?state.pantry.map(item=>`
    <li><span>${esc(item.name)} <span class="pill">${esc(item.place)}</span></span>
    <button type="button" class="ghost-btn" data-pantry-remove="${item.id}">Ta bort</button></li>`).join("")
    :'<li class="muted">Inget markerat ännu.</li>';
  list.querySelectorAll("[data-pantry-remove]").forEach(btn=>btn.addEventListener("click",()=>{
    state.pantry=state.pantry.filter(item=>item.id!==btn.dataset.pantryRemove);
    saveState();renderFood();
  }));
}
document.querySelector("#pantryForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#pantryInput");
  const name=input.value.trim();if(!name)return;
  state.pantry.push({id:uid(),name,place:document.querySelector("#pantryPlace").value});
  input.value="";saveState();renderFood();
});
document.querySelectorAll("[data-food-tab]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("[data-food-tab]").forEach(b=>b.classList.toggle("active",b===btn));
  ["recipes","cook","menu","shopping"].forEach(tab=>{
    document.querySelector(`#food-${tab}`).hidden=tab!==btn.dataset.foodTab;
  });
  window.scrollTo({top:0,behavior:"smooth"});
}));
document.querySelector("#mealPrepOnly").addEventListener("change",renderFood);
document.querySelector("#suggestMenuBtn").addEventListener("click",()=>{
  state.menu={0:"linssoppa",1:"kycklingwok",3:"kikartsbiffar",5:"tonfisksallad"};
  saveState();renderMenu();
});
document.querySelector("#menuToShoppingBtn").addEventListener("click",()=>{
  const chosen=Object.values(state.menu).filter(Boolean);
  const msg=document.querySelector("#menuMessage");
  if(!chosen.length){msg.textContent="Välj minst en rätt i veckomenyn först.";return}
  const skipped=[];let koketCount=0;
  chosen.forEach(id=>{
    const recipe=RECIPES.find(r=>r.id===id);
    if(recipe)skipped.push(...addIngredients(recipe,1));
    else koketCount++;
  });
  saveState();renderShopping();
  msg.textContent="Menyn är lagd på inköpslistan."+
    (skipped.length?` Hoppade över det du har hemma: ${[...new Set(skipped)].join(", ")}.`:"")+
    (koketCount?` ${koketCount} Köket-rätt(er) har inga ingredienser i appen – öppna receptet på Köket.se för inköp.`:"");
});
document.querySelector("#shoppingForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#shoppingInput");
  const name=input.value.trim();if(!name)return;
  state.shopping.push({id:uid(),amount:"",unit:"",name,done:false});
  input.value="";saveState();renderShopping();
});
document.querySelector("#clearShoppingBtn").addEventListener("click",()=>{
  state.shopping=state.shopping.filter(item=>!item.done);saveState();renderShopping();
});
document.querySelector("#shareShoppingBtn").addEventListener("click",async()=>{
  const msg=document.querySelector("#shoppingMessage");
  if(!state.shopping.some(item=>!item.done)){msg.textContent="Listan har inga obockade varor att överföra.";return}
  const text=shoppingText();
  if(navigator.share){
    try{await navigator.share({title:"Inköpslista",text});msg.textContent="Välj Anteckningar i delningsmenyn för att spara listan där."}
    catch{msg.textContent="Delningen avbröts. Du kan kopiera listan i stället."}
  }else{
    const ok=await copyText(text);
    msg.textContent=ok?"Delning stöds inte här, så listan kopierades i stället. Klistra in den i Anteckningar.":"Det gick inte att kopiera. Ladda ner textfilen i stället.";
  }
});
document.querySelector("#copyShoppingBtn").addEventListener("click",async()=>{
  const msg=document.querySelector("#shoppingMessage");
  if(!state.shopping.some(item=>!item.done)){msg.textContent="Listan har inga obockade varor att kopiera.";return}
  msg.textContent=await copyText(shoppingText())?"Inköpslistan är kopierad ✓":"Det gick inte att kopiera listan.";
});
document.querySelector("#downloadShoppingBtn").addEventListener("click",()=>{
  const blob=new Blob([shoppingText()],{type:"text/plain;charset=utf-8"});
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download=`inkopslista-${todayISO()}.txt`;
  link.click();URL.revokeObjectURL(link.href);
});

/* ---------- Peppkompis, veckomål, teman & inställningar ---------- */
const AVATAR_COLORS={salvia:"#a8bfa5",citron:"#f2d98c",chambray:"#a9c0cb",rosa:"#f2b8c6","bär":"#b56576"};
const AVATAR_ANIMALS={bear:"Björn",rabbit:"Kanin",cat:"Katt",frog:"Groda"};
const AVATAR_ACCESSORIES={rosett:"Rosett",keps:"Keps",svettband:"Svettband","stjärna":"Stjärna",ingen:"Ingen"};
const PEPP_LINES=[
  "Jag är här, vi tar det lugnt idag.",
  "Ett litet pass räknas också.",
  "Du behöver inte vara starkast, bara komma dit.",
  "Vi tar en övning i taget.",
  "Vila är också en del av träningen.",
  "Jag sitter här och hejar på dig.",
  "Det är okej om det känns tungt i början."
];
function avatarSVG(celebrate=false){
  const avatar={type:"bear",color:"salvia",accessory:"rosett",name:"Peppis",...(state.avatar||{})};
  const fill=AVATAR_COLORS[avatar.color]||AVATAR_COLORS.salvia;
  const stroke="#2b2b2b";
  let ears="";
  if(avatar.type==="bear")ears=`<circle cx="56" cy="44" r="17" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle cx="144" cy="44" r="17" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle cx="56" cy="44" r="7" fill="#fff3e0"/><circle cx="144" cy="44" r="7" fill="#fff3e0"/>`;
  if(avatar.type==="cat")ears=`<path d="M48 62 L52 26 L82 46 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/><path d="M152 62 L148 26 L118 46 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>`;
  if(avatar.type==="rabbit")ears=`<ellipse cx="72" cy="30" rx="14" ry="30" fill="${fill}" stroke="${stroke}" stroke-width="5"/><ellipse cx="128" cy="30" rx="14" ry="30" fill="${fill}" stroke="${stroke}" stroke-width="5"/><ellipse cx="72" cy="34" rx="6" ry="19" fill="#f7c8d3"/><ellipse cx="128" cy="34" rx="6" ry="19" fill="#f7c8d3"/>`;
  if(avatar.type==="frog")ears=`<circle cx="68" cy="42" r="16" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle cx="132" cy="42" r="16" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle cx="68" cy="42" r="6" fill="#fff"/><circle cx="132" cy="42" r="6" fill="#fff"/><circle cx="68" cy="43" r="3" fill="${stroke}"/><circle cx="132" cy="43" r="3" fill="${stroke}"/>`;
  const muzzle=(avatar.type==="bear"||avatar.type==="cat")
    ?`<ellipse cx="100" cy="100" rx="27" ry="19" fill="#fff6e8"/><ellipse cx="100" cy="93" rx="6" ry="4.5" fill="${stroke}"/><path d="M91 103 q4.5 5 9 0 q4.5 5 9 0" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>`
    :avatar.type==="rabbit"
    ?`<ellipse cx="100" cy="99" rx="7" ry="5" fill="#e88ca0"/><path d="M91 108 q4.5 5 9 0 q4.5 5 9 0" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>`
    :`<path d="M78 96 q22 14 44 0" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>`;
  const belly=avatar.type==="frog"?`<ellipse cx="100" cy="136" rx="34" ry="24" fill="#fff6e8"/>`:"";
  const eyes=avatar.type==="frog"?"":`<circle cx="78" cy="82" r="4.5" fill="${stroke}"/><circle cx="122" cy="82" r="4.5" fill="${stroke}"/>`;
  const arms=celebrate
    ?`<path d="M44 108 Q22 88 18 64" fill="none" stroke="${stroke}" stroke-width="13" stroke-linecap="round"/><path d="M156 108 Q178 88 182 64" fill="none" stroke="${stroke}" stroke-width="13" stroke-linecap="round"/><path d="M44 108 Q22 88 18 64" fill="none" stroke="${fill}" stroke-width="8" stroke-linecap="round"/><path d="M156 108 Q178 88 182 64" fill="none" stroke="${fill}" stroke-width="8" stroke-linecap="round"/>`
    :`<ellipse cx="42" cy="122" rx="11" ry="18" fill="${fill}" stroke="${stroke}" stroke-width="5" transform="rotate(18 42 122)"/><ellipse cx="158" cy="122" rx="11" ry="18" fill="${fill}" stroke="${stroke}" stroke-width="5" transform="rotate(-18 158 122)"/>`;
  let accessory="";
  if(avatar.accessory==="rosett")accessory=`<g transform="translate(140 40)"><path d="M0 0 L-17 -10 L-17 10 Z" fill="#e88ca0" stroke="${stroke}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 0 L17 -10 L17 10 Z" fill="#e88ca0" stroke="${stroke}" stroke-width="3.5" stroke-linejoin="round"/><circle r="6" fill="#d96c8a" stroke="${stroke}" stroke-width="3.5"/></g>`;
  if(avatar.accessory==="keps")accessory=`<path d="M62 52 Q100 22 138 52 L138 58 L62 58 Z" fill="#5a1d22" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="142" cy="58" rx="24" ry="7" fill="#5a1d22" stroke="${stroke}" stroke-width="4"/>`;
  if(avatar.accessory==="svettband")accessory=`<path d="M50 62 Q100 44 150 62 L150 76 Q100 58 50 76 Z" fill="#c6f16d" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`;
  if(avatar.accessory==="stjärna")accessory=`<path d="M142 26 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 -9.7 -5.6 -9.7 5.6 2.4 -10.8 -8.2 -7.4 11 -1.2 Z" fill="#f2d98c" stroke="${stroke}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const pad=avatar.type==="rabbit"?"#f7a8bc":"#f2b8c6";
  return `<svg viewBox="0 0 200 182" role="img" aria-label="${esc(avatar.name||"Peppis")}">
    ${ears}
    <path d="M40 152 C26 106 36 46 100 40 C164 46 174 106 160 152 C144 168 56 168 40 152 Z" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
    ${belly}${arms}${eyes}${muzzle}
    <ellipse cx="64" cy="98" rx="10" ry="6" fill="#f4a7b9" opacity=".75"/>
    <ellipse cx="136" cy="98" rx="10" ry="6" fill="#f4a7b9" opacity=".75"/>
    <ellipse cx="68" cy="160" rx="25" ry="13" fill="#fff6e8" stroke="${stroke}" stroke-width="5"/>
    <ellipse cx="132" cy="160" rx="25" ry="13" fill="#fff6e8" stroke="${stroke}" stroke-width="5"/>
    <ellipse cx="68" cy="161" rx="9" ry="6" fill="${pad}"/>
    <ellipse cx="132" cy="161" rx="9" ry="6" fill="${pad}"/>
    ${accessory}
  </svg>`;
}
function renderPeppis(){
  const avatar={name:"Peppis",...(state.avatar||{})};
  document.querySelector("#peppisFigure").innerHTML=avatarSVG(peppisCelebrate);
  document.querySelector("#peppisHeading").textContent=avatar.name||"Peppis";
  document.querySelector("#peppisLine").textContent=peppisCelebrate
    ?"Du gjorde det! Jag är så stolt över dig."
    :PEPP_LINES[(new Date().getDate()+peppisLineIndex)%PEPP_LINES.length];
  document.querySelector("#avatarPreview").innerHTML=avatarSVG(false);
}
document.querySelector("#peppisBtn").addEventListener("click",()=>{
  peppisCelebrate=false;peppisLineIndex++;renderPeppis();
});
function sessionsThisWeek(){
  const monday=mondayOf(new Date()).getTime();
  return state.sessions.filter(s=>mondayOf(s.date+"T12:00:00").getTime()===monday).length;
}
function renderWeeklyGoal(){
  const goal=Math.min(5,Math.max(1,Number(state.weeklyGoal)||2));
  const done=sessionsThisWeek();
  const radius=34,circumference=2*Math.PI*radius;
  const filled=Math.min(1,done/goal)*circumference;
  document.querySelector("#weeklyGoalRing").innerHTML=`
    <svg viewBox="0 0 84 84" role="img" aria-label="${done} av ${goal} pass denna vecka">
      <circle cx="42" cy="42" r="${radius}" fill="none" stroke="var(--line)" stroke-width="9"/>
      <circle cx="42" cy="42" r="${radius}" fill="none" stroke="var(--green)" stroke-width="9" stroke-linecap="round"
        stroke-dasharray="${filled} ${circumference}" transform="rotate(-90 42 42)"/>
      <text x="42" y="49" text-anchor="middle" font-size="19" font-weight="800" fill="var(--text)">${done}/${goal}</text>
    </svg>`;
  document.querySelector("#weeklyGoalText").textContent=done>=goal
    ?"Veckans mål är nått. Allt extra är bonus."
    :`${done} av ${goal} pass den här veckan. ${goal-done===1?"Ett pass kvar, i din takt.":"I din takt, det finns ingen brådska."}`;
}
function applyTheme(){
  const theme=["light","standard","moody"].includes(state.theme)?state.theme:"standard";
  document.documentElement.dataset.theme=theme;
  document.querySelectorAll("[data-theme-choice]").forEach(btn=>
    btn.classList.toggle("active",btn.dataset.themeChoice===theme));
}
function renderSettings(){
  applyTheme();
  const avatar={type:"bear",color:"salvia",accessory:"rosett",name:"Peppis",...(state.avatar||{})};
  document.querySelector("#avatarName").value=avatar.name||"Peppis";
  const chips=(entries,current,attr)=>Object.entries(entries).map(([value,label])=>
    `<button type="button" class="chip ${current===value?"active":""}" data-${attr}="${value}">${label}</button>`).join("");
  document.querySelector("#avatarAnimals").innerHTML=chips(AVATAR_ANIMALS,avatar.type,"avatar-animal");
  document.querySelector("#avatarColors").innerHTML=chips(Object.fromEntries(Object.keys(AVATAR_COLORS).map(k=>[k,k[0].toUpperCase()+k.slice(1)])),avatar.color,"avatar-color");
  document.querySelector("#avatarAccessories").innerHTML=chips(AVATAR_ACCESSORIES,avatar.accessory,"avatar-accessory");
  const wire=(selector,field)=>{
    document.querySelectorAll(selector).forEach(btn=>btn.addEventListener("click",()=>{
      state.avatar={...avatar,[field]:btn.dataset[Object.keys(btn.dataset)[0]]};
      saveState();renderSettings();renderPeppis();
    }));
  };
  wire("[data-avatar-animal]","type");
  wire("[data-avatar-color]","color");
  wire("[data-avatar-accessory]","accessory");
  document.querySelector("#weeklyGoalSelect").value=String(Math.min(5,Math.max(1,Number(state.weeklyGoal)||2)));
  document.querySelector("#defaultSetsSelect").value=state.defaultSets||"";
  document.querySelector("#bodyLogToggleSettings").checked=!!state.bodyLogEnabled;
}
document.querySelectorAll("[data-theme-choice]").forEach(btn=>btn.addEventListener("click",()=>{
  state.theme=btn.dataset.themeChoice;saveState();applyTheme();
}));
document.querySelector("#avatarName").addEventListener("input",event=>{
  state.avatar={...(state.avatar||{}),name:event.target.value.trim()||"Peppis"};
  saveState();renderPeppis();
});
document.querySelector("#weeklyGoalSelect").addEventListener("change",event=>{
  state.weeklyGoal=Number(event.target.value);saveState();renderWeeklyGoal();
});
document.querySelector("#defaultSetsSelect").addEventListener("change",event=>{
  state.defaultSets=event.target.value;saveState();renderTraining();
});
document.querySelector("#bodyLogToggleSettings").addEventListener("change",event=>{
  state.bodyLogEnabled=event.target.checked;saveState();renderBodyLog();
});
function renderLunchboxReminder(){
  const banner=document.querySelector("#lunchboxBanner");
  const now=new Date();
  const tomorrow=new Date(now);tomorrow.setDate(now.getDate()+1);
  const tomorrowIndex=(tomorrow.getDay()+6)%7;
  const tomorrowISO=`${tomorrow.getFullYear()}-${String(tomorrow.getMonth()+1).padStart(2,"0")}-${String(tomorrow.getDate()).padStart(2,"0")}`;
  const snoozed=state.lunchboxSnoozeUntil&&new Date(state.lunchboxSnoozeUntil)>now;
  const show=(state.lunchboxDays||[]).includes(tomorrowIndex)&&now.getHours()>=16
    &&!(state.lunchboxPacked||{})[tomorrowISO]&&!snoozed;
  if(!show){banner.hidden=true;return}
  banner.hidden=false;
  banner.innerHTML=`<strong>Packa matlådan ikväll</strong><div>Imorgon ${DAY_NAMES[tomorrowIndex]} har du matlåda i veckomenyn.</div>
    <div class="button-row"><button type="button" class="primary-btn" id="lunchboxDone">Klart, den är packad</button>
    <button type="button" class="secondary-btn" id="lunchboxLater">Påminn mig senare</button></div>`;
  document.querySelector("#lunchboxDone").addEventListener("click",()=>{
    state.lunchboxPacked={...(state.lunchboxPacked||{}),[tomorrowISO]:true};
    saveState();renderLunchboxReminder();
  });
  document.querySelector("#lunchboxLater").addEventListener("click",()=>{
    state.lunchboxSnoozeUntil=new Date(Date.now()+2*3600*1000).toISOString();
    saveState();renderLunchboxReminder();
  });
}

/* ---------- Progress & historik ---------- */
function maxWeight(session,exId){
  const weights=(session.exercises?.[exId]||[]).filter(s=>s.done&&s.weight!=="").map(s=>Number(s.weight)).filter(Number.isFinite);
  return weights.length?Math.max(...weights):null;
}
function renderProgress(){
  const sessions=[...state.sessions].sort((a,b)=>a.date.localeCompare(b.date));
  const thisMonday=mondayOf(new Date());
  const thisWeek=sessions.filter(s=>mondayOf(s.date+"T12:00:00").getTime()===thisMonday.getTime()).length;
  const totalSets=sessions.reduce((sum,s)=>sum+Object.values(s.exercises||{}).flat().filter(set=>set.done).length,0);
  document.querySelector("#progressStats").innerHTML=`
    <div class="stat"><strong>${sessions.length}</strong><span>pass totalt</span></div>
    <div class="stat"><strong>${thisWeek}</strong><span>pass denna vecka</span></div>
    <div class="stat"><strong>${totalSets}</strong><span>avbockade set</span></div>`;
  const weeks=Array.from({length:8},(_,i)=>{
    const monday=new Date(thisMonday);monday.setDate(monday.getDate()-(7-i)*7);
    const count=sessions.filter(s=>mondayOf(s.date+"T12:00:00").getTime()===monday.getTime()).length;
    return {label:`${monday.getDate()}/${monday.getMonth()+1}`,count};
  });
  const maxCount=Math.max(2,...weeks.map(w=>w.count));
  document.querySelector("#weeklyChart").innerHTML=weeks.map(w=>`
    <div class="bar-wrap"><strong>${w.count}</strong><div class="bar" style="height:${Math.max(4,w.count/maxCount*105)}px"></div><small>${w.label}</small></div>`).join("");
  const chartSelect=document.querySelector("#chartExercise");
  const chartValue=chartSelect.value||"legPress";
  chartSelect.innerHTML=Object.entries(EXERCISES).filter(([,ex])=>!ex.cardio).map(([id,ex])=>`<option value="${id}">${esc(ex.name)}</option>`).join("");
  chartSelect.value=EXERCISES[chartValue]?chartValue:"legPress";
  renderWeightChart();
  let firstIncrease=false;
  for(const exId of Object.keys(EXERCISES)){
    const values=sessions.map(s=>maxWeight(s,exId)).filter(v=>v!==null);
    if(values.length>1&&Math.max(...values)>values[0])firstIncrease=true;
  }
  const milestones=[
    [sessions.length>=1,"Första passet klart"],
    [sessions.length>=4,"Första 4 passen"],
    [firstIncrease,"Första viktökningen"],
    [sessions.length>=8,"8 pass totalt"],
    [sessions.length>=16,"16 pass totalt"]
  ];
  document.querySelector("#milestones").innerHTML=milestones.map(([done,label])=>`<li class="${done?"":"locked"}">${done?"✓":"○"} ${label}</li>`).join("");
  const bests=Object.entries(EXERCISES).filter(([,ex])=>!ex.cardio).map(([id,ex])=>{
    const values=sessions.map(s=>maxWeight(s,id)).filter(v=>v!==null);
    return values.length?`<p><strong>${esc(ex.name)}:</strong> ${formatAmount(Math.max(...values))} kg</p>`:"";
  }).join("");
  document.querySelector("#personalBests").innerHTML=bests||'<p class="muted">Logga vikt i ett pass så visas personbästa här.</p>';
  const feelings={};
  sessions.forEach(s=>{if(s.energy)feelings[s.energy]=(feelings[s.energy]||0)+1});
  document.querySelector("#feelingSummary").innerHTML=Object.keys(feelings).length?
    Object.entries(feelings).map(([k,v])=>`<p>${esc(k)}: ${v} pass</p>`).join(""):
    '<p class="muted">Ingen känsla loggad ännu.</p>';
  document.querySelector("#sessionHistory").innerHTML=sessions.length?[...sessions].reverse().map(session=>{
    const done=Object.values(session.exercises||{}).flat().filter(s=>s.done).length;
    const label=session.passLabel||PASSES[session.pass]?.label||session.pass;
    const feelingText=[session.energy,session.soreness,session.back].filter(Boolean).join(" · ");
    return `<div class="history-item"><strong>${esc(formatDateSV(session.date))} · ${esc(label)}</strong>
      <div class="muted">${done} avbockade set${feelingText?` · ${esc(feelingText)}`:""}</div>
      ${session.note?`<div>${esc(session.note)}</div>`:""}</div>`;
  }).join(""):'<p class="muted">Inga sparade pass ännu. Första passet blir starten på kurvan.</p>';
}
function renderWeightChart(){
  const exId=document.querySelector("#chartExercise").value||"legPress";
  const points=[...state.sessions].sort((a,b)=>a.date.localeCompare(b.date))
    .map(s=>({date:s.date,value:maxWeight(s,exId)})).filter(p=>p.value!==null);
  const box=document.querySelector("#weightChart");
  if(points.length<1){box.innerHTML='<p class="muted">Ingen loggad vikt för övningen ännu.</p>';return}
  const width=640,height=220,pad=38;
  const min=Math.min(...points.map(p=>p.value)),max=Math.max(...points.map(p=>p.value));
  const range=Math.max(1,max-min);
  const coords=points.map((p,i)=>[
    points.length===1?width/2:pad+i*(width-pad*2)/(points.length-1),
    height-pad-((p.value-min)/range)*(height-pad*2)
  ]);
  box.innerHTML=`<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Viktkurva för ${esc(EXERCISES[exId].name)}">
    <line x1="${pad}" y1="${height-pad}" x2="${width-pad}" y2="${height-pad}" stroke="#b9c8bf"/>
    ${points.length>1?`<polyline fill="none" stroke="#176b5b" stroke-width="5" stroke-linecap="round" points="${coords.map(c=>c.join(",")).join(" ")}"/>`:""}
    ${coords.map((c,i)=>`<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#f2b879" stroke="#176b5b" stroke-width="3"/><text x="${c[0]}" y="${c[1]-16}" text-anchor="middle" font-size="18" fill="#17211d">${formatAmount(points[i].value)} kg</text><text x="${c[0]}" y="${height-10}" text-anchor="middle" font-size="15" fill="#5d6b64">${points[i].date.slice(8)}/${points[i].date.slice(5,7)}</text>`).join("")}
  </svg>`;
}
document.querySelector("#chartExercise").addEventListener("change",renderWeightChart);

/* ---------- Påminnelse, kroppslogg, backup ---------- */
function renderReminder(){
  const todayIndex=(new Date().getDay()+6)%7;
  document.querySelector("#reminderDays").innerHTML=DAYS.map((day,index)=>`
    <label>${day}<input type="checkbox" data-reminder-day="${index}" ${state.reminderDays.includes(index)?"checked":""}></label>`).join("");
  document.querySelectorAll("[data-reminder-day]").forEach(input=>input.addEventListener("change",()=>{
    const day=Number(input.dataset.reminderDay);
    if(input.checked){
      if(state.reminderDays.length>=2){input.checked=false;alert("Välj högst två dagar. Avmarkera en annan dag först.");return}
      state.reminderDays.push(day);
    }else state.reminderDays=state.reminderDays.filter(d=>d!==day);
    saveState();renderReminder();
  }));
  const banner=document.querySelector("#reminderBanner");
  const trainedToday=state.sessions.some(s=>s.date===todayISO());
  const snoozed=state.snoozeUntil&&state.snoozeUntil>=todayISO();
  if(state.reminderDays.includes(todayIndex)&&!trainedToday&&!snoozed){
    banner.hidden=false;
    banner.innerHTML=`<strong>Träningsdag idag?</strong><div>${esc(currentPassDef().label)} väntar, eller välj ”Bara gå dit” om energin är låg.</div>
      <div class="button-row"><button type="button" class="primary-btn" id="bannerTrain">Visa passet</button>
      <button type="button" class="secondary-btn" id="bannerSnooze">Flytta till imorgon</button>
      <button type="button" class="ghost-btn" id="bannerSkip">Hoppa över idag</button></div>`;
    document.querySelector("#bannerTrain").addEventListener("click",()=>showView("training"));
    const snooze=()=>{const d=new Date();d.setDate(d.getDate()+1);state.snoozeUntil=d.toISOString().slice(0,10);saveState();renderReminder()};
    document.querySelector("#bannerSnooze").addEventListener("click",snooze);
    document.querySelector("#bannerSkip").addEventListener("click",snooze);
  }else banner.hidden=true;
}
function renderBodyLog(){
  const toggle=document.querySelector("#bodyLogToggle");
  toggle.checked=!!state.bodyLogEnabled;
  const settingsToggle=document.querySelector("#bodyLogToggleSettings");
  if(settingsToggle)settingsToggle.checked=!!state.bodyLogEnabled;
  document.querySelector("#bodyLog").hidden=!state.bodyLogEnabled;
  document.querySelector("#measurementDate").value ||= todayISO();
  document.querySelector("#measurementList").innerHTML=state.measurements.length?
    [...state.measurements].reverse().map(m=>`<p><strong>${esc(formatDateSV(m.date))}</strong>${m.waist?` · midja ${esc(m.waist)} cm`:""}${m.weight?` · vikt ${esc(m.weight)} kg`:""}</p>`).join(""):"";
  document.querySelector("#photoList").innerHTML=state.photos.map(photo=>`
    <figure><img src="${photo.dataUrl}" alt="Progressbild ${esc(formatDateSV(photo.date))}"><figcaption>${esc(formatDateSV(photo.date))}</figcaption></figure>`).join("");
}
document.querySelector("#bodyLogToggle").addEventListener("change",event=>{
  state.bodyLogEnabled=event.target.checked;saveState();renderBodyLog();
});
document.querySelector("#measurementForm").addEventListener("submit",event=>{
  event.preventDefault();
  state.measurements.push({
    date:document.querySelector("#measurementDate").value,
    waist:document.querySelector("#measurementWaist").value,
    weight:document.querySelector("#measurementWeight").value
  });
  saveState();event.target.reset();document.querySelector("#measurementDate").value=todayISO();renderBodyLog();
});
document.querySelector("#photoInput").addEventListener("change",event=>{
  const file=event.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1,800/Math.max(img.width,img.height));
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
      canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
      state.photos.push({date:todayISO(),dataUrl:canvas.toDataURL("image/jpeg",0.72)});
      try{saveState()}catch{alert("Bilden fick inte plats i telefonens lokala lagring.");state.photos.pop()}
      renderBodyLog();
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
});
document.querySelector("#exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({app:"traningsapp",version:2,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download=`traningsapp-backup-${todayISO()}.json`;
  link.click();URL.revokeObjectURL(link.href);
});
document.querySelector("#importInput").addEventListener("change",async event=>{
  const file=event.target.files[0];if(!file)return;
  try{
    const parsed=JSON.parse(await file.text());
    const imported=parsed.state||parsed;
    if(!Array.isArray(imported.sessions))throw new Error("Fel format");
    if(!confirm("Importera backupen och ersätta data som finns i appen nu?"))return;
    state={...defaultState(),...imported};saveState();syncCustomExercises();applyTheme();
    currentPass=nextPassSuggestion();draft={pass:currentPass,sets:{}};saveDraft();
    document.querySelector("#backupMessage").textContent="Backupen är importerad.";
    renderAll();
  }catch{
    document.querySelector("#backupMessage").textContent="Det gick inte att läsa backupfilen.";
  }
});

/* ---------- Navigation & start ---------- */
function showView(name){
  if(name!=="training")stopRestTimer();
  document.querySelectorAll(".view").forEach(view=>view.classList.toggle("active",view.id===`view-${name}`));
  document.querySelectorAll(".bottom-nav button").forEach(btn=>btn.classList.toggle("active",btn.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="progress")renderProgress();
  if(name==="mypasses"){renderSavedPasses();renderProgress()}
}
document.querySelectorAll(".bottom-nav button").forEach(btn=>btn.addEventListener("click",()=>showView(btn.dataset.view)));
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();deferredInstallPrompt=event;
  document.querySelector("#installBtn").hidden=false;
});
document.querySelector("#installBtn").addEventListener("click",async()=>{
  if(!deferredInstallPrompt)return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt=null;document.querySelector("#installBtn").hidden=true;
});
function renderAll(){renderTraining();renderStretch();renderFood();renderProgress();renderSavedPasses();renderReminder();renderBodyLog();renderPeppis();renderWeeklyGoal();renderSettings();renderLunchboxReminder()}
syncCustomExercises();
applyTheme();
sessionActive=Object.values(draft.sets||{}).some(sets=>sets?.some(s=>s.done));
renderAll();
if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
