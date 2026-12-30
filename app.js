"use strict";

const STORAGE_KEY = "traningsapp-v1";
const DRAFT_KEY = "traningsapp-draft-v1";
const DAYS = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];
const DAY_NAMES = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"];

const EXERCISES = {
  bike: {name:"Uppvärmning på cykel", image:"assets/bike.svg", find:"Hitta motionscyklarna, ofta nära löpbanden. Välj ett säte där knäna är lätt böjda längst ned.", target:"5 minuter lugnt", sets:1, reps:"5 min", instructions:["Cykla så du blir varm men fortfarande kan prata.","Öka tempot lite den sista minuten om det känns bra."], alternative:"Gå lugnt på löpband, gärna med lätt lutning."},
  legPress:{name:"Benpress",image:"assets/leg-press.svg",find:"En stor maskin med säte och en bred platta för fötterna framför dig.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Sätt fötterna höftbrett på plattan, hela foten i.","Sänk kontrollerat så långt det känns bra i knän och höfter.","Pressa tillbaka utan att låsa knäna helt. Ryggen ligger kvar mot stödet."],alternative:"Uppresningar från en stol: sätt dig och res dig kontrollerat, 8–12 gånger."},
  chestPress:{name:"Bröstpress i maskin",image:"assets/chest-press.svg",find:"Sittande maskin med två handtag vid brösthöjd som pressas rakt fram.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Ställ sätet så handtagen hamnar ungefär i brösthöjd.","Axlarna nedåt. Pressa rakt fram.","Släpp tillbaka långsamt utan att axlarna åker fram."],alternative:"Armhävningar mot vägg eller en stadig bänk."},
  row:{name:"Sittande rodd",image:"assets/row.svg",find:"Maskin eller kabel där du sitter och drar ett handtag mot magen. Bröststöd är extra bra om det finns.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Sitt rak utan att svanka.","Dra armbågarna bakåt och låt skulderbladen mötas lätt.","Luta dig inte bakåt för att få hjälp av kroppen."],alternative:"Latsdrag med lätt vikt, eller rodd med gummiband runt en stadig stolpe."},
  latPulldown:{name:"Latsdrag",image:"assets/lat-pulldown.svg",find:"Hög kabelmaskin med bred stång ovanför sätet och en dyna som håller låren på plats.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Dra stången framför huvudet mot övre bröstet.","Håll revbenen nere och undvik att svanka eller gunga.","Släpp upp långsamt tills armarna är nästan raka."],alternative:"Sittande rodd med lättare vikt."},
  hipAbduction:{name:"Höftabduktion",image:"assets/hip-abduction.svg",find:"Sittande maskin med dynor på utsidan av knäna. Du pressar knäna utåt.",target:"2–3 set · 12–15 reps",sets:3,reps:"12–15",instructions:["Sitt stabilt med ryggen mot stödet.","Pressa knäna utåt kontrollerat.","Håll emot på vägen tillbaka. Det ska kännas på utsidan av höfterna."],alternative:"Stående benlyft åt sidan med stöd av en vägg, långsamt och litet."},
  pallof:{name:"Pallof press",image:"assets/pallof.svg",find:"Vid en kabelmaskin. Ställ kabeln i brösthöjd och använd ett enkelt handtag.",target:"2 set · 8–10 reps per sida",sets:2,reps:"8–10/sida",instructions:["Stå sidledes mot kabeln med lätt vikt.","Håll handtaget vid bröstet och pressa rakt fram.","Kroppen ska inte vrida sig. Andas ut när du pressar."],alternative:"Dead bug på matta: sänk motsatt arm och ben långsamt, 6 per sida."},
  shoulderPress:{name:"Axelpress i maskin",image:"assets/shoulder-press.svg",find:"Sittande maskin med handtag vid axelhöjd som pressas uppåt.",target:"2–3 set · 10–12 reps",sets:3,reps:"10–12",instructions:["Använd lätt vikt. Neutralt grepp, handflatorna mot varandra, brukar kännas snällare.","Pressa upp så långt det känns bra i axlarna.","Sänk långsamt. Axlarna ska inte åka upp mot öronen."],alternative:"Bröstpress med lätt vikt, eller hoppa över övningen den dagen."},
  legCurl:{name:"Sittande lårcurl",image:"assets/leg-curl.svg",find:"Sittande maskin med en dyna bakom underbenen. Du böjer knäna nedåt/bakåt mot motstånd.",target:"2–3 set · 10–15 reps",sets:3,reps:"10–15",instructions:["Ställ dynan bekvämt ovanför hälarna.","Böj knäna kontrollerat.","Släpp tillbaka långsamt utan att dynan smäller."],alternative:"Höftlyft på matta: lyft höfterna, håll 2 sekunder, sänk långsamt."},
  birdDog:{name:"Bird dog",image:"assets/bird-dog.svg",find:"Ingen maskin. Ta en matta på en lugn plats.",target:"2 set · 5–6 reps per sida",sets:2,reps:"5–6/sida",instructions:["Stå på alla fyra med rak rygg.","Sträck höger arm och vänster ben rakt ut. Håll 3–5 sekunder.","Höfterna pekar nedåt och ska inte tippa. Byt sida."],alternative:"Dead bug på rygg, eller bara sträck ett ben i taget."}
};

const PASSES = {
  A:{label:"Pass A",summary:"Ben, bröst, rygg, höfter och bål. Vecka 1–2: gör 2 set. Vecka 3–4: 2–3 set om återhämtningen känns bra.",exercises:["bike","legPress","chestPress","row","latPulldown","hipAbduction","pallof"]},
  B:{label:"Pass B",summary:"Lite lättare benpress, axlar, rygg, baksida lår och båluthållighet. Samma set-upplägg som pass A.",exercises:["bike","legPress","shoulderPress","row","latPulldown","legCurl","birdDog"]},
  mini:{label:"Bara gå dit",summary:"Ett extra litet pass för lågenergidagar. Uppvärmning och tre övningar räcker – det räknas fortfarande.",exercises:["bike","legPress","row","chestPress"]}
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

const defaultState = () => ({sessions:[],favorites:[],shopping:[],menu:{},reminderDays:[],snoozeUntil:"",bodyLogEnabled:false,measurements:[],photos:[]});
let state = loadState();
let currentPass = nextPassSuggestion();
let draft = loadDraft();
if (PASSES[draft.pass]) currentPass = draft.pass;
let deferredInstallPrompt = null;
let restInterval = null;

function loadState(){
  try{return {...defaultState(),...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch{return defaultState()}
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function loadDraft(){
  try{return JSON.parse(localStorage.getItem(DRAFT_KEY)||"null")||{pass:currentPass,sets:{}}}catch{return {pass:currentPass,sets:{}}}
}
function saveDraft(){draft.pass=currentPass;localStorage.setItem(DRAFT_KEY,JSON.stringify(draft))}
function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function todayISO(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function mondayOf(date){const d=new Date(date);d.setHours(0,0,0,0);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return d}
function nextPassSuggestion(){
  const last=[...state.sessions].sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(!last)return "A";
  return last.pass==="A"?"B":"A";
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
function renderTraining(){
  document.querySelectorAll(".pass-tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.pass===currentPass));
  const pass=PASSES[currentPass];
  document.querySelector("#passSummary").textContent=pass.summary;
  document.querySelector("#sessionDate").value ||= todayISO();
  const list=document.querySelector("#exerciseList");
  list.innerHTML=pass.exercises.map(exId=>{
    const ex=EXERCISES[exId];
    const sets=Array.from({length:ex.sets},(_,i)=>{
      const value=draft.sets[exId]?.[i]||{};
      return `<div class="set-row">
        <label class="set-check"><input type="checkbox" data-set-check="${exId}:${i}" ${value.done?"checked":""}> Set ${i+1}</label>
        <label>Vikt (kg)<input type="number" min="0" step="0.5" inputmode="decimal" data-set-field="${exId}:${i}:weight" value="${esc(value.weight||"")}" placeholder="kg"></label>
        <label>Reps<input type="number" min="0" step="1" inputmode="numeric" data-set-field="${exId}:${i}:reps" value="${esc(value.reps||"")}" placeholder="${esc(ex.reps)}"></label>
      </div>`;
    }).join("");
    return `<article class="exercise-card">
      <img src="${ex.image}" alt="Illustration av ${esc(ex.name)}" loading="lazy">
      <div class="card-body">
        <h2>${esc(ex.name)}</h2>
        <p class="find"><strong>Hitta den:</strong> ${esc(ex.find)}</p>
        <div class="meta"><span class="pill">${esc(ex.target)}</span>${lastWeights(exId)?`<span class="pill">${esc(lastWeights(exId))}</span>`:""}</div>
        <ol>${ex.instructions.map(step=>`<li>${esc(step)}</li>`).join("")}</ol>
        ${sets}
        <div class="button-row">
          <button type="button" class="secondary-btn" data-rest="60">Vila 60 sek</button>
          <button type="button" class="secondary-btn" data-rest="90">Vila 90 sek</button>
        </div>
        <details><summary>Maskinen är upptagen?</summary><p>${esc(ex.alternative)}</p></details>
      </div>
    </article>`;
  }).join("");
  list.querySelectorAll("[data-set-check]").forEach(input=>input.addEventListener("change",()=>{
    const [exId,index]=input.dataset.setCheck.split(":");
    setDraftValue(exId,Number(index),"done",input.checked);
  }));
  list.querySelectorAll("[data-set-field]").forEach(input=>input.addEventListener("input",()=>{
    const [exId,index,field]=input.dataset.setField.split(":");
    setDraftValue(exId,Number(index),field,input.value);
  }));
  list.querySelectorAll("[data-rest]").forEach(btn=>btn.addEventListener("click",()=>startRestTimer(Number(btn.dataset.rest))));
}
function startRestTimer(seconds){
  clearInterval(restInterval);
  const box=document.querySelector("#restTimer");
  const text=document.querySelector("#restTimerText");
  let left=seconds;
  box.hidden=false;
  const tick=()=>{text.textContent=left>0?`Vila ${left} sek`:"Klart – nästa set!";if(left<=0){clearInterval(restInterval);navigator.vibrate?.(200)}left--};
  tick();restInterval=setInterval(tick,1000);
}
document.querySelector("#restTimerStop").addEventListener("click",()=>{
  clearInterval(restInterval);document.querySelector("#restTimer").hidden=true;
});
document.querySelectorAll(".pass-tab").forEach(btn=>btn.addEventListener("click",()=>{
  currentPass=btn.dataset.pass;saveDraft();renderTraining();
}));
document.querySelector("#finishForm").addEventListener("submit",event=>{
  event.preventDefault();
  const exercises={};
  let doneSets=0;
  for(const exId of PASSES[currentPass].exercises){
    exercises[exId]=(draft.sets[exId]||[]).map(s=>({done:!!s.done,weight:s.weight,reps:s.reps}));
    doneSets+=exercises[exId].filter(s=>s.done).length;
  }
  if(doneSets===0 && !confirm("Du har inte bockat av några set. Spara passet ändå?"))return;
  state.sessions.push({
    id:Date.now().toString(36),
    date:document.querySelector("#sessionDate").value||todayISO(),
    pass:currentPass,
    exercises,
    energy:document.querySelector("#feelingEnergy").value,
    soreness:document.querySelector("#feelingSoreness").value,
    back:document.querySelector("#feelingBack").value,
    note:document.querySelector("#sessionNote").value.trim()
  });
  saveState();
  draft={pass:nextPassSuggestion(),sets:{}};
  currentPass=draft.pass;
  saveDraft();
  document.querySelector("#saveMessage").textContent="Passet är sparat. Bra jobbat!";
  event.target.reset();
  document.querySelector("#sessionDate").value=todayISO();
  renderAll();
});

const portions={};
function formatAmount(amount){
  return Number.isInteger(amount)?String(amount):String(Math.round(amount*10)/10).replace(".",",");
}
function addIngredients(recipe,portionCount){
  for(const [amount,unit,name] of recipe.ingredients){
    const scaled=Math.round(amount*portionCount*10)/10;
    const existing=state.shopping.find(item=>!item.done&&item.name===name&&item.unit===unit);
    if(existing)existing.amount=Math.round((existing.amount+scaled)*10)/10;
    else state.shopping.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),amount:scaled,unit,name,done:false});
  }
}
function renderFood(){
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
        <ul class="ingredients">${recipe.ingredients.map(([amount,unit,name])=>`<li>${formatAmount(amount*portion)} ${esc(unit)} ${esc(name)}</li>`).join("")}</ul>
        <h3>Gör så här</h3><ol>${recipe.steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol>
        <button type="button" class="secondary-btn" data-shopping="${recipe.id}">Lägg ingredienser på inköpslistan</button>
      </div>
    </article>`;
  }).join("") || '<div class="card">Inga recept matchar filtret.</div>';

  document.querySelectorAll("[data-favorite]").forEach(btn=>btn.addEventListener("click",()=>{
    const id=btn.dataset.favorite;
    state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];
    saveState();renderFood();
  }));
  document.querySelectorAll("[data-portion]").forEach(btn=>btn.addEventListener("click",()=>{
    const [id,n]=btn.dataset.portion.split(":");portions[id]=Number(n);renderFood();
  }));
  document.querySelectorAll("[data-shopping]").forEach(btn=>btn.addEventListener("click",()=>{
    const recipe=RECIPES.find(r=>r.id===btn.dataset.shopping);
    addIngredients(recipe,portions[recipe.id]||1);saveState();renderShopping();
    btn.textContent="Tillagt på inköpslistan ✓";
  }));
  renderMenu();renderShopping();
}
function renderMenu(){
  document.querySelector("#menuList").innerHTML=DAY_NAMES.map((day,index)=>`
    <label>${esc(day[0].toUpperCase()+day.slice(1))}
      <select data-menu-day="${index}">
        <option value="">Ingen rätt vald</option>
        ${RECIPES.map(r=>`<option value="${r.id}" ${state.menu[index]===r.id?"selected":""}>${esc(r.name)}</option>`).join("")}
      </select>
    </label>`).join("");
  document.querySelectorAll("[data-menu-day]").forEach(select=>select.addEventListener("change",()=>{
    state.menu[select.dataset.menuDay]=select.value;saveState();
  }));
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
document.querySelector("#mealPrepOnly").addEventListener("change",renderFood);
document.querySelector("#suggestMenuBtn").addEventListener("click",()=>{
  const ids=["linssoppa","kycklingwok","kikartsbiffar","tonfisksallad"];
  state.menu={0:ids[0],1:ids[1],3:ids[2],5:ids[3]};
  saveState();renderMenu();
});
document.querySelector("#menuToShoppingBtn").addEventListener("click",()=>{
  const chosen=Object.values(state.menu).filter(Boolean);
  if(!chosen.length){alert("Välj minst en rätt i veckomenyn först.");return}
  chosen.forEach(id=>addIngredients(RECIPES.find(r=>r.id===id),1));
  saveState();renderShopping();
  document.querySelector("#shoppingHeading").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#shoppingForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#shoppingInput");
  const name=input.value.trim();if(!name)return;
  state.shopping.push({id:Date.now().toString(36),amount:"",unit:"",name,done:false});
  input.value="";saveState();renderShopping();
});
document.querySelector("#clearShoppingBtn").addEventListener("click",()=>{
  state.shopping=state.shopping.filter(item=>!item.done);saveState();renderShopping();
});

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
  if(!chartSelect.options.length){
    chartSelect.innerHTML=Object.entries(EXERCISES).filter(([id])=>id!=="bike").map(([id,ex])=>`<option value="${id}">${esc(ex.name)}</option>`).join("");
    chartSelect.value="legPress";
  }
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

  const bests=Object.entries(EXERCISES).filter(([id])=>id!=="bike").map(([id,ex])=>{
    const values=sessions.map(s=>maxWeight(s,id)).filter(v=>v!==null);
    return values.length?`<p><strong>${esc(ex.name)}:</strong> ${formatAmount(Math.max(...values))} kg</p>`:"";
  }).join("");
  document.querySelector("#personalBests").innerHTML=bests||'<p class="muted">Logga vikt i ett pass så visas personbästa här.</p>';

  document.querySelector("#sessionHistory").innerHTML=sessions.length?[...sessions].reverse().slice(0,10).map(session=>{
    const done=Object.values(session.exercises||{}).flat().filter(s=>s.done).length;
    const feelings=[session.energy,session.soreness,session.back].filter(Boolean).join(" · ");
    return `<div class="history-item"><strong>${esc(session.date)} · ${esc(PASSES[session.pass]?.label||session.pass)}</strong>
      <div class="muted">${done} avbockade set${feelings?` · ${esc(feelings)}`:""}</div>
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
    ${coords.map((c,i)=>`<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#f2b879" stroke="#176b5b" stroke-width="3"/><text x="${c[0]}" y="${c[1]-16}" text-anchor="middle" font-size="18" fill="#17211d">${formatAmount(points[i].value)} kg</text><text x="${c[0]}" y="${height-10}" text-anchor="middle" font-size="15" fill="#5d6b64">${points[i].date.slice(5)}</text>`).join("")}
  </svg>`;
}
document.querySelector("#chartExercise").addEventListener("change",renderWeightChart);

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
    banner.innerHTML=`<strong>Träningsdag idag?</strong><div>Pass ${nextPassSuggestion()} väntar, eller välj ”Bara gå dit” om energin är låg.</div>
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
  document.querySelector("#bodyLog").hidden=!state.bodyLogEnabled;
  document.querySelector("#measurementDate").value ||= todayISO();
  document.querySelector("#measurementList").innerHTML=state.measurements.length?
    [...state.measurements].reverse().map(m=>`<p><strong>${esc(m.date)}</strong>${m.waist?` · midja ${esc(m.waist)} cm`:""}${m.weight?` · vikt ${esc(m.weight)} kg`:""}</p>`).join(""):"";
  document.querySelector("#photoList").innerHTML=state.photos.map(photo=>`
    <figure><img src="${photo.dataUrl}" alt="Progressbild ${esc(photo.date)}"><figcaption>${esc(photo.date)}</figcaption></figure>`).join("");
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
      try{saveState()}catch{alert("Bilden fick inte plats i telefonens lokala lagring. Exportera en backup och ta bort äldre bilder via webbläsardata om det behövs.");state.photos.pop()}
      renderBodyLog();
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
});

document.querySelector("#exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({app:"traningsapp",version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});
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
    state={...defaultState(),...imported};saveState();
    currentPass=nextPassSuggestion();draft={pass:currentPass,sets:{}};saveDraft();
    document.querySelector("#backupMessage").textContent="Backupen är importerad.";
    renderAll();
  }catch{
    document.querySelector("#backupMessage").textContent="Det gick inte att läsa backupfilen.";
  }
});

function showView(name){
  document.querySelectorAll(".view").forEach(view=>view.classList.toggle("active",view.id===`view-${name}`));
  document.querySelectorAll(".bottom-nav button").forEach(btn=>btn.classList.toggle("active",btn.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="progress")renderProgress();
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

function renderAll(){renderTraining();renderFood();renderProgress();renderReminder();renderBodyLog()}
renderAll();

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
