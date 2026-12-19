
// Krishi Sathi BD - triage guidance only, never a diagnosis
const SAFEGUARD='This is not a diagnosis. Take a clear photo and a sample leaf to your local agriculture officer before using any medicine.';
function triage(crop,signs){
 signs=signs||{};let score=0;const notes=[];
 if(signs.spots){score+=2;notes.push('Leaf spots or holes can come from disease or insects. Note the colour and shape of the spots.');}
 if(signs.yellow){score+=1;notes.push('Yellow leaves often point to water or nutrient stress. Check soil moisture first.');}
 if(signs.insects){score+=2;notes.push('Look under the leaves in the morning and note the insect size and colour.');}
 if(signs.spread){score+=3;notes.push('Fast spread needs quick expert advice. Separate badly affected plants if possible.');}
 if(crop==='poultry'){notes.push('For poultry sickness, contact a veterinary doctor quickly and keep sick birds separate.');score+=2;}
 const level=score>=5?'urgent':score>=2?'watch':'mild';
 const action=level==='urgent'?'Contact your agriculture officer or veterinary doctor today.'
  :level==='watch'?'Watch for 2-3 days, take photos, and ask your agriculture officer if it grows.'
  :'Keep observing, water correctly, and note any change.';
 return {score,level,notes,action,safeguard:SAFEGUARD};}
const TIPS={
 boro:['Keep steady shallow water in the field, do not let it crack dry.','Watch for blast and stem borer in warm weather.','Use urea in splits, not all at once.'],
 aman:['Drain extra flood water when possible after heavy rain.','Check leaves after cloudy, humid days.','Keep field bunds strong before monsoon peaks.'],
 rabi:['Winter vegetables need regular light irrigation.','Mulch helps keep soil moisture.','Protect seedlings on very cold nights.']};
function tipsFor(season){return TIPS[season]||TIPS.aman;}
if(typeof module!=='undefined')module.exports={triage,tipsFor,SAFEGUARD};
if(typeof document!=='undefined'){
 let lang=localStorage.getItem('krishi-lang')||'en';const $=id=>document.getElementById(id);
 function applyLang(){document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
  $('subtitle').textContent=lang==='bn'?'বাংলাদেশের কৃষকের জন্য সতর্ক সহকারী: ফসলের সমস্যা যাচাই ও মাটি, পানি, মৌসুমের টিপস।':'A careful farmer assistant for Bangladesh: crop problem triage with clear safeguards, plus soil, water and season tips. Bangla and English, offline-first.';
  localStorage.setItem('krishi-lang',lang);}
 $('langBtn').onclick=()=>{lang=lang==='en'?'bn':'en';applyLang();};
 $('triageBtn').onclick=()=>{
  const r=triage($('crop').value,{spots:$('spots').checked,yellow:$('yellow').checked,insects:$('insects').checked,spread:$('spread').checked});
  $('result').innerHTML='<p><span class="pill">'+r.level+'</span></p><ul>'+r.notes.map(x=>'<li>'+x+'</li>').join('')
   +'</ul><p><strong>'+r.action+'</strong></p><p class="warn">'+r.safeguard+'</p>';};
 $('tipsBtn').onclick=()=>{$('tips').innerHTML='<ul>'+tipsFor($('season').value).map(x=>'<li>'+x+'</li>').join('')+'</ul>';};
 applyLang();
}
