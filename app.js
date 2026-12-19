
// Krishi Sathi BD - triage guidance only, never a diagnosis
const SAFEGUARD='This is not a diagnosis. Take a clear photo and a sample leaf to your local agriculture officer before using any medicine.';
const SAFEGUARD_BN='এটি রোগ নির্ণয় নয়। কোনো ওষুধ ব্যবহারের আগে পরিষ্কার ছবি ও নমুনা পাতা নিয়ে স্থানীয় কৃষি অফিসারের কাছে যাও।';
const TEXT={
 en:{safeguard:SAFEGUARD,safeguardPoultry:'This is not a diagnosis. Contact a veterinary doctor before giving any medicine to your birds.',poultryWatch:'Keep sick birds separate, watch closely, and contact a veterinary doctor if more birds fall sick.',
  spots:'Leaf spots or holes can come from disease or insects. Note the colour and shape of the spots.',
  yellow:'Yellow leaves often point to water or nutrient stress. Check soil moisture first.',
  insects:'Look under the leaves in the morning and note the insect size and colour.',
  spread:'Fast spread needs quick expert advice. Separate badly affected plants if possible.',
  none:'No warning sign was ticked. Keep checking the leaves and note any change you see.',
  poultry:'For poultry sickness, contact a veterinary doctor quickly and keep sick birds separate.',
  levels:{urgent:'urgent',watch:'watch',mild:'mild'},
  actions:{urgent:'Contact your agriculture officer or veterinary doctor today.',
   watch:'Watch for 2-3 days, take photos, and ask your agriculture officer if it grows.',
   mild:'Keep observing, water correctly, and note any change.'}},
 bn:{safeguard:SAFEGUARD_BN,safeguardPoultry:'এটি রোগ নির্ণয় নয়। মুরগিকে কোনো ওষুধ দেওয়ার আগে পশুচিকিৎসকের সঙ্গে যোগাযোগ করো।',poultryWatch:'অসুস্থ মুরগি আলাদা রাখো, ভালো করে লক্ষ রাখো, আরো মুরগি অসুস্থ হলে পশুচিকিৎসকের সঙ্গে যোগাযোগ করো।',
  spots:'পাতায় দাগ বা ছিদ্র রোগ বা পোকার কারণে হতে পারে। দাগের রং ও আকার খেয়াল করো।',
  yellow:'পাতা হলুদ হওয়া প্রায়ই পানি বা পুষ্টির ঘাটতির দিকে ইঙ্গিত করে। প্রথমে মাটির আর্দ্রতা দেখো।',
  insects:'সকালে পাতার নিচে দেখো এবং পোকার আকার ও রং খেয়াল করো।',
  spread:'দ্রুত ছড়ালে তাড়াতাড়ি বিশেষজ্ঞের পরামর্শ দরকার। সম্ভব হলে বেশি আক্রান্ত গাছ আলাদা করো।',
  none:'কোনো সতর্ক লক্ষণে টিক দেওয়া হয়নি। পাতা দেখতে থাকো এবং কোনো পরিবর্তন দেখলে খেয়াল করো।',
  poultry:'মুরগি অসুস্থ হলে দ্রুত পশুচিকিৎসকের সঙ্গে যোগাযোগ করো এবং অসুস্থ মুরগি আলাদা রাখো।',
  levels:{urgent:'জরুরি',watch:'লক্ষ রাখো',mild:'হালকা'},
  actions:{urgent:'আজই কৃষি অফিসার বা পশুচিকিৎসকের সঙ্গে যোগাযোগ করো।',
   watch:'২–৩ দিন লক্ষ রাখো, ছবি তোলো, বাড়লে কৃষি অফিসারকে জিজ্ঞেস করো।',
   mild:'লক্ষ রাখতে থাকো, ঠিকমতো পানি দাও এবং যেকোনো পরিবর্তন খেয়াল করো।'}}};
function pick(lang){return lang==='bn'?TEXT.bn:TEXT.en;}
function triage(crop,signs,lang){
 signs=signs||{};const t=pick(lang);let score=0;const notes=[];
 if(signs.spots){score+=2;notes.push(t.spots);}
 if(signs.yellow){score+=1;notes.push(t.yellow);}
 if(signs.insects){score+=2;notes.push(t.insects);}
 if(signs.spread){score+=3;notes.push(t.spread);}
 if(crop==='poultry'){notes.push(t.poultry);score+=2;}
 if(!notes.length)notes.push(t.none);
 const level=score>=5?'urgent':score>=2?'watch':'mild';
 const poultry=crop==='poultry';
 return {score,level,levelLabel:t.levels[level],notes,
  action:poultry&&level==='watch'?t.poultryWatch:t.actions[level],
  safeguard:poultry?t.safeguardPoultry:t.safeguard};}
const TIPS={
 en:{boro:['Keep steady shallow water in the field, do not let it crack dry.','Watch for blast and stem borer in warm weather.','Use urea in splits, not all at once.'],
  aman:['Drain extra flood water when possible after heavy rain.','Check leaves after cloudy, humid days.','Keep field bunds strong before monsoon peaks.'],
  rabi:['Winter vegetables need regular light irrigation.','Mulch helps keep soil moisture.','Protect seedlings on very cold nights.']},
 bn:{boro:['মাঠে অল্প পানি সমানভাবে রাখো, ফেটে শুকাতে দিও না।','গরম আবহাওয়ায় ব্লাস্ট ও মাজরা পোকার দিকে খেয়াল রাখো।','ইউরিয়া একবারে না দিয়ে ভাগে ভাগে দাও।'],
  aman:['ভারী বৃষ্টির পর সম্ভব হলে বাড়তি বন্যার পানি বের করে দাও।','মেঘলা ও আর্দ্র দিনের পর পাতা পরীক্ষা করো।','বর্ষা জোরালো হওয়ার আগে মাঠের আইল মজবুত রাখো।'],
  rabi:['শীতের সবজিতে নিয়মিত হালকা সেচ দরকার।','মালচিং মাটির আর্দ্রতা ধরে রাখতে সাহায্য করে।','খুব ঠান্ডা রাতে চারা ঢেকে রাখো।']}};
function tipsFor(season,lang){const t=lang==='bn'?TIPS.bn:TIPS.en;return (t[season]||t.aman).slice();}

// Typical months for Bangladesh. Exact timing shifts with variety and district,
// so the page tells farmers to confirm with their agriculture officer.
const MONTHS={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
 bn:['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর']};
const CALENDAR=[
 {id:'boro',name:{en:'Boro rice',bn:'বোরো ধান'},sow:[11,12,1],harvest:[4,5],
  note:{en:'Dry-season irrigated rice; seedbed, then transplant.',bn:'শুষ্ক মৌসুমের সেচনির্ভর ধান; আগে বীজতলা, পরে চারা রোপণ।'}},
 {id:'aman',name:{en:'Aman rice',bn:'আমন ধান'},sow:[6,7,8],harvest:[11,12],
  note:{en:'Monsoon rice; seedbed, then transplant.',bn:'বর্ষার ধান; আগে বীজতলা, পরে চারা রোপণ।'}},
 {id:'rabi',name:{en:'Rabi (winter crops)',bn:'রবি (শীতকালীন ফসল)'},sow:[10,11],harvest:[2,3,4],
  note:{en:'Potato, mustard, wheat and winter vegetables; harvest month depends on the crop.',bn:'আলু, সরিষা, গম ও শীতের সবজি; তোলার মাস ফসল অনুযায়ী বদলায়।'}}];
function monthRange(months,lang){const m=MONTHS[lang==='bn'?'bn':'en'];
 return m[months[0]-1]+'–'+m[months[months.length-1]-1];}
function calendarFor(lang){const l=lang==='bn'?'bn':'en';
 return CALENDAR.map(c=>({id:c.id,name:c.name[l],sowMonths:c.sow.slice(),harvestMonths:c.harvest.slice(),
  sow:monthRange(c.sow,l),harvest:monthRange(c.harvest,l),note:c.note[l]}));}
function phasesForMonth(month){if(!Number.isInteger(month)||month<1||month>12)return[];
 const out=[];CALENDAR.forEach(c=>{if(c.sow.includes(month))out.push({season:c.id,phase:'sowing'});
  if(c.harvest.includes(month))out.push({season:c.id,phase:'harvest'});});return out;}
if(typeof module!=='undefined')module.exports={triage,tipsFor,calendarFor,phasesForMonth,CALENDAR,SAFEGUARD,SAFEGUARD_BN};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const store={get(){try{return localStorage.getItem('krishi-lang');}catch(e){return null;}},
  set(v){try{localStorage.setItem('krishi-lang',v);}catch(e){}}};
 let lang=store.get()==='bn'?'bn':'en',lastTriage=null,lastSeason=null;
 function showTriage(fromLang){
  if(!fromLang)lastTriage={crop:$('crop').value,signs:{spots:$('spots').checked,yellow:$('yellow').checked,insects:$('insects').checked,spread:$('spread').checked}};
  const r=triage(lastTriage.crop,lastTriage.signs,lang);
  $('result').innerHTML='<p><span class="pill">'+r.levelLabel+'</span></p><ul>'+r.notes.map(x=>'<li>'+x+'</li>').join('')
   +'</ul><p><strong>'+r.action+'</strong></p><p class="warn">'+r.safeguard+'</p>';}
 function showTips(fromLang){if(!fromLang)lastSeason=$('season').value;
  $('tips').innerHTML='<ul>'+tipsFor(lastSeason,lang).map(x=>'<li>'+x+'</li>').join('')+'</ul>';}
 function showCalendar(){const now=new Date().getMonth()+1,phases=phasesForMonth(now);
  const labels=lang==='bn'?{sow:'বীজতলা / বপন',harvest:'ফসল তোলা',nowSow:'এখন বপনের সময়',nowHarvest:'এখন ফসল তোলার সময়'}
   :{sow:'Seedbed / sowing',harvest:'Harvest',nowSow:'Sowing time now',nowHarvest:'Harvest time now'};
  $('calendar').innerHTML=calendarFor(lang).map(c=>{
   const nowP=phases.filter(p=>p.season===c.id)
    .map(p=>'<span class="pill">'+(p.phase==='sowing'?labels.nowSow:labels.nowHarvest)+'</span>').join('');
   return '<div class="item"><strong>'+c.name+'</strong> '+nowP+'<br>'+labels.sow+': '+c.sow
    +'<br>'+labels.harvest+': '+c.harvest+'<br><span class="muted">'+c.note+'</span></div>';}).join('');}
 function applyLang(){document.documentElement.lang=lang;document.title=lang==='bn'?'কৃষি সাথী BD':'Krishi Sathi BD';
  document.querySelectorAll('[data-en]').forEach(el=>{const v=el.dataset[lang];if(v)el.textContent=v;});
  $('subtitle').textContent=lang==='bn'?'বাংলাদেশের কৃষকের জন্য সতর্ক সহকারী: ফসলের সমস্যা যাচাই ও মাটি, পানি, মৌসুমের টিপস।':'A careful farmer assistant for Bangladesh: crop problem triage with clear safeguards, plus soil, water and season tips. Bangla and English, offline-first.';
  store.set(lang);showCalendar();
  if(lastTriage)showTriage(true);if(lastSeason)showTips(true);}
 $('langBtn').onclick=()=>{lang=lang==='en'?'bn':'en';applyLang();};
 $('triageBtn').onclick=()=>showTriage();$('tipsBtn').onclick=()=>showTips();
 applyLang();
}
