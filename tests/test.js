
const assert=require('assert');const a=require('../app.js');let n=0;const t=(name,fn)=>{fn();n++;console.log('ok -',name);};
const BN=/[\u0980-\u09FF]/;
t('no signs is mild',()=>assert.strictEqual(a.triage('rice',{}).level,'mild'));
t('spread plus spots is urgent',()=>assert.strictEqual(a.triage('rice',{spots:true,spread:true}).level,'urgent'));
t('yellow only is mild/watch boundary',()=>assert.ok(['mild','watch'].includes(a.triage('vegetable',{yellow:true}).level)));
t('poultry adds vet note',()=>assert.ok(a.triage('poultry',{}).notes.join(' ').includes('veterinary')));
t('safeguard always present',()=>assert.ok(a.triage('rice',{spots:true}).safeguard.includes('not a diagnosis')));
t('tips for seasons',()=>{assert.ok(a.tipsFor('boro').length>=3);assert.ok(a.tipsFor('unknown').length>=3);});
t('bangla triage notes are bangla, not english',()=>{
 const r=a.triage('rice',{spots:true,yellow:true,insects:true,spread:true},'bn');
 assert.strictEqual(r.notes.length,4);
 r.notes.forEach(x=>{assert.ok(BN.test(x),x);assert.ok(!/[A-Za-z]/.test(x),x);});});
t('bangla poultry, action, level and safeguard',()=>{
 const r=a.triage('poultry',{spread:true},'bn');
 assert.ok(r.notes.join(' ').includes('পশুচিকিৎসক'));
 assert.ok(BN.test(r.action)&&!/[A-Za-z]/.test(r.action));
 assert.strictEqual(r.levelLabel,'জরুরি');
 assert.ok(r.safeguard.includes('রোগ নির্ণয় নয়'));});
t('english stays default and unchanged',()=>{
 const r=a.triage('rice',{spots:true});
 assert.ok(r.notes[0].startsWith('Leaf spots'));assert.strictEqual(r.levelLabel,'watch');});
t('bangla tips, english fallback season',()=>{
 a.tipsFor('boro','bn').forEach(x=>assert.ok(BN.test(x)&&!/[A-Za-z]/.test(x),x));
 assert.ok(a.tipsFor('unknown','bn').length>=3);});
t('no medicine dose anywhere in guidance',()=>{
 const all=[...a.triage('poultry',{spots:true,yellow:true,insects:true,spread:true}).notes,
  ...a.triage('poultry',{spots:true},'bn').notes,...a.tipsFor('boro'),...a.tipsFor('aman','bn')].join(' ');
 assert.ok(!/\d+\s*(ml|mg|gram|litre|liter)/i.test(all));});
t('calendar has boro aman rabi with sow and harvest',()=>{
 const c=a.calendarFor('en');assert.deepStrictEqual(c.map(x=>x.id),['boro','aman','rabi']);
 c.forEach(x=>{assert.ok(x.sowMonths.length&&x.harvestMonths.length);assert.ok(x.sow.includes('–'));});
 assert.ok(c[0].harvestMonths.includes(4)&&c[0].harvestMonths.includes(5));});
t('calendar bangla names and months',()=>{
 a.calendarFor('bn').forEach(x=>{assert.ok(BN.test(x.name),x.name);assert.ok(BN.test(x.sow),x.sow);
  assert.ok(BN.test(x.harvest),x.harvest);assert.ok(!/[A-Za-z]/.test(x.note),x.note);});});
t('phases for a month',()=>{
 const nov=a.phasesForMonth(11);
 assert.ok(nov.some(p=>p.season==='boro'&&p.phase==='sowing'));
 assert.ok(nov.some(p=>p.season==='aman'&&p.phase==='harvest'));
 assert.ok(nov.some(p=>p.season==='rabi'&&p.phase==='sowing'));
 assert.deepStrictEqual(a.phasesForMonth(0),[]);assert.deepStrictEqual(a.phasesForMonth(13),[]);
 assert.deepStrictEqual(a.phasesForMonth('x'),[]);});
t('no signs still gives a note, both languages',()=>{
 assert.strictEqual(a.triage('rice',{}).notes.length,1);
 const bn=a.triage('rice',{},'bn').notes[0];assert.ok(BN.test(bn)&&!/[A-Za-z]/.test(bn));});
t('tips list cannot be mutated by caller',()=>{
 const x=a.tipsFor('boro');x.push('x');assert.strictEqual(a.tipsFor('boro').length,3);});
t('poultry safeguard talks about vet, not leaves',()=>{
 const en=a.triage('poultry',{}),bn=a.triage('poultry',{},'bn');
 assert.ok(en.safeguard.includes('not a diagnosis')&&en.safeguard.includes('veterinary'));
 assert.ok(!en.safeguard.includes('leaf'));assert.ok(bn.safeguard.includes('রোগ নির্ণয় নয়'));
 assert.ok(en.action.includes('veterinary'));assert.ok(BN.test(bn.action));});
t('page has matching bangla/english labels and calendar box',()=>{
 const fs=require('fs'),html=fs.readFileSync(__dirname+'/../index.html','utf8');
 assert.strictEqual((html.match(/data-en=/g)||[]).length,(html.match(/data-bn=/g)||[]).length);
 assert.ok(html.includes('id="calendar"'));assert.ok(!/src="http|href="http/.test(html));});
console.log(n+' tests passed');
