
const assert=require('assert');const a=require('../app.js');let n=0;const t=(name,fn)=>{fn();n++;console.log('ok -',name);};
t('no signs is mild',()=>assert.strictEqual(a.triage('rice',{}).level,'mild'));
t('spread plus spots is urgent',()=>assert.strictEqual(a.triage('rice',{spots:true,spread:true}).level,'urgent'));
t('yellow only is mild/watch boundary',()=>assert.ok(['mild','watch'].includes(a.triage('vegetable',{yellow:true}).level)));
t('poultry adds vet note',()=>assert.ok(a.triage('poultry',{}).notes.join(' ').includes('veterinary')));
t('safeguard always present',()=>assert.ok(a.triage('rice',{spots:true}).safeguard.includes('not a diagnosis')));
t('tips for seasons',()=>{assert.ok(a.tipsFor('boro').length>=3);assert.ok(a.tipsFor('unknown').length>=3);});
console.log(n+' tests passed');
