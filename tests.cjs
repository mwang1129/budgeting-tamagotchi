const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const B=require('./core.js');
const g=B.makeGoal({name:'Trip',petName:'Pip',kind:'dragon',target:100000,starting:0});
assert.equal(B.stage(g),0);
assert.equal(B.transact(g,25000,'First milestone'),true);
assert.equal(B.stage(g),1);
assert.equal(B.transact(g,25000,'Halfway'),true);
assert.equal(B.stage(g),2);
assert.equal(B.transact(g,-40000,'Plans changed'),false);
assert.equal(B.total(g),10000);assert.equal(B.stage(g),0);assert.equal(g.unlocked,2);
assert.throws(()=>B.transact(g,-10001,''));assert.equal(B.total(g),10000);
assert.equal(B.transact(g,90000,'Made it'),true);assert.equal(B.stage(g),3);
assert.equal(g.memories.filter(m=>m.type==='evolution').length,3);
const migrated=B.migrate({name:'Miso',goal:'Getaway',target:1000,entries:[{amount:350,note:'Saved',date:new Date().toISOString()}]});
assert.equal(B.total(migrated.goals[0]),35000);assert.equal(migrated.goals[0].petName,'Miso');
assert.deepEqual(B.validate(JSON.parse(JSON.stringify(migrated))),migrated);
assert.throws(()=>B.validate({version:2,goals:[]}));
const invalid=structuredClone(migrated);invalid.goals[0].entries[0].cents=-1;assert.throws(()=>B.validate(invalid));
for(const kind of Object.keys(B.kinds)){const x=B.makeGoal({name:'Dream',petName:'Buddy',kind,target:10000,starting:10000});assert.equal(B.stage(x),3);B.validate({version:2,activeId:x.id,goals:[x]})}
// Exercise real UI handlers with a minimal DOM, without a browser or dependencies.
const html=fs.readFileSync('index.html','utf8');const ids=[...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
class Element{constructor(){this.children=[];this.dataset={};this.value='';this.open=false;this.hidden=false;this.style={};this.classList={add(){},remove(){},toggle(){}};this.listeners={};}append(...items){this.children.push(...items)}replaceChildren(...items){this.children=items}setAttribute(){}showModal(){this.open=true}close(){this.open=false;this.listeners.close?.()}addEventListener(name,fn){this.listeners[name]=fn}reset(){}click(){this.onclick?.()} }
function boot(storage={}){const elements=Object.fromEntries(ids.map(id=>[id,new Element()]));const document={getElementById(id){assert.ok(elements[id],'Missing HTML ID: '+id);return elements[id]},createElement:()=>new Element(),querySelectorAll:()=>[],querySelector:()=>new Element()};const context={Bloom:B,document,localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},Intl,Date,Math,Number,JSON,Error,SyntaxError,setTimeout:()=>0,clearTimeout(){},Blob,URL,console};vm.createContext(context);vm.runInContext(fs.readFileSync('app.js','utf8'),context);return {e:elements,storage}}
const {e,storage}=boot();assert.equal(e['welcome-dialog'].open,true);e['welcome-start'].click();e['goal-input'].value='A real dream';e['target-input'].value='100';e['new-pet-name'].value='Nova';e['starting-input'].value='0';e['companion-input'].value='cloud';const event={preventDefault(){}};e['goal-form'].onsubmit(event);assert.equal(e['goal-name'].textContent,'A real dream');
e['add-savings'].click();e['deposit-amount'].value='50';e['deposit-note'].value='Halfway';e['saving-form'].onsubmit(event);assert.equal(e['saved-amount'].textContent,'$50');assert.equal(e['celebration-dialog'].open,true);
e['withdraw-savings'].click();e['deposit-amount'].value='51';e['saving-form'].onsubmit(event);assert.match(e['transaction-error'].textContent,/withdraw/);assert.equal(e['saved-amount'].textContent,'$50');e['deposit-amount'].value='10';e['saving-form'].onsubmit(event);assert.equal(e['saved-amount'].textContent,'$40');
e['add-memory'].click();e['memory-note'].value='Proud today';e['memory-form'].onsubmit(event);assert.ok(e['scrapbook-list'].children.length>=4);
e['checkin-mood'].value='Slow and steady';e['checkin-note'].value='Kept going';e['checkin-form'].onsubmit(event);assert.match(e['checkin-title'].textContent,/made time/);
B.validate(JSON.parse(storage['bloom-savings-v2']));const reloaded=boot(storage);assert.equal(reloaded.e['saved-amount'].textContent,'$40');
const legacy=boot({'bloom-savings-v1':JSON.stringify({name:'Miso',goal:'Old dream',target:1000,entries:[{amount:350,note:'Saved',date:new Date().toISOString()}]})});assert.equal(legacy.e['saved-amount'].textContent,'$350');
console.log('Passed: evolution thresholds, lasting unlocks, withdrawals, migration, backup validation, all companion paths, onboarding, UI deposits, scrapbook, check-ins, and reload persistence.');
// Independent goals, unlocked decor, quest recording, and import confirmation.
e['goal-tabs'].children.at(-1).click();e['goal-input'].value='Second dream';e['target-input'].value='200';e['new-pet-name'].value='Ember';e['starting-input'].value='0';e['companion-input'].value='dragon';e['goal-form'].onsubmit(event);assert.equal(e['saved-amount'].textContent,'$0');assert.equal(e['goal-tabs'].children.length,3);
e['goal-tabs'].children[0].click();assert.equal(e['saved-amount'].textContent,'$40');e['decor-options'].children[1].click();assert.equal(e['habitat'].className,'habitat background-sunset');
e['quest-list'].children[0].children.at(-1).click();e['deposit-amount'].value='5';e['saving-form'].onsubmit(event);assert.equal(e['saved-amount'].textContent,'$45');assert.equal(e['quest-list'].children[0].children.at(-1).disabled,true);
(async()=>{const backup=storage['bloom-savings-v2'];e['import-file'].onchange;await e['import-file'].onchange({target:{files:[{size:backup.length,text:async()=>backup}],value:'backup.json'}});assert.equal(e['import-dialog'].open,true);e['confirm-import'].click();assert.equal(e['saved-amount'].textContent,'$45');await e['import-file'].onchange({target:{files:[{size:2,text:async()=>'{}'}],value:'bad.json'}});assert.equal(e['saved-amount'].textContent,'$45');console.log('Passed: independent goals, goal switching, habitat selection, quest deposits, valid import confirmation, and invalid import rejection.');})().catch(error=>{console.error(error);process.exitCode=1});
