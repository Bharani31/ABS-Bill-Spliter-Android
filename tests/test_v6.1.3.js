const assert=require('assert');
let PEOPLE=['Bharani','Abdul','Snekha'];
let items=[];let receiptTarget=2837.39;
function total(p){if(p.adjustment)return Math.round((Number(p.amount)||0)*100)/100;return Math.round(Math.max(0,(Number(p.qty)||0)*(Number(p.price)||0)+(Number(p.tax)||0)-(Number(p.discount)||0))*100)/100}
function normalizeItem(p){let owners=Array.isArray(p.owners)?p.owners:[];let splits=p.splits&&typeof p.splits==='object'?p.splits:{};return {...p,owners,splits}}
function shareFor(p,person){p=normalizeItem(p);if(!p.owners.includes(person))return 0;let cents=Math.round(total(p)*100),prior=0;for(let i=0;i<p.owners.length;i++){let n=p.owners[i],part=i===p.owners.length-1?cents-prior:Math.round(cents*(Number(p.splits[n])||0)/100);if(n===person)return part/100;prior+=part}return 0}
function syncReceiptBalance(){if(receiptTarget===null||!Number.isFinite(Number(receiptTarget)))return;let target=Math.round(Number(receiptTarget)*100),base=items.filter(p=>!p.adjustment).reduce((a,p)=>a+Math.round(total(p)*100),0),delta=target-base,idx=items.findIndex(p=>p.adjustment);if(Math.abs(delta)<1){if(idx>=0)items.splice(idx,1);return}let prior=idx>=0?normalizeItem(items[idx]):null,owners=prior?prior.owners.filter(n=>PEOPLE.includes(n)):[...PEOPLE],splits={};if(!owners.length&&!prior)owners=[...PEOPLE];let units=owners.length?Math.floor(10000/owners.length):0,used=0;owners.forEach((n,i)=>{let u=i===owners.length-1?10000-used:units;splits[n]=u/100;used+=u});let row={name:'Unmatched receipt balance',qty:1,price:Math.abs(delta)/100,amount:delta/100,adjustment:true,tax:0,discount:0,owners,splits};if(idx>=0)items[idx]=row;else items.push(row)}
function receiptMeta(raw){let count=0,totalCandidates=[];for(let line of raw.split(/\n/)){let s=line.replace(/\s+/g,' ').trim();let cm=s.match(/(?:total\s*)?items?\s*[:=-]?\s*(\d{1,3})/i);if(cm)count=Math.max(count,Number(cm[1]));let label=s.match(/(?:grand\s*total|net\s*payable|amount\s*payable|bill\s*total|invoice\s*total|total\s*amount|net\s*amount|\btotal\b)/i);if(!label||/sub\s*total|taxable\s*total|total\s*items/i.test(s))continue;let tail=s.slice(label.index+label[0].length);let nums=[...tail.matchAll(/[0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?/g)].map(x=>Number(x[0].replace(/,/g,''))).filter(n=>n>0);if(nums.length){let score=/grand\s*total|net\s*payable|amount\s*payable|invoice\s*total|bill\s*total/i.test(label[0])?4:2;totalCandidates.push({value:nums[nums.length-1],score})}}totalCandidates.sort((a,b)=>b.score-a.score);return {count,printedTotal:totalCandidates[0]?.value??null,totalCandidates}}
// 18 detected lines summing to ₹2,712.00 (fixture grouped into deterministic amounts).
items=Array.from({length:17},(_,i)=>({name:'fixture product '+(i+1),qty:1,price:150,owners:[],splits:{}}));items.push({name:'fixture product 18',qty:1,price:162,owners:[],splits:{}});syncReceiptBalance();
assert.equal(items.reduce((a,p)=>a+Math.round(total(p)*100),0),283739);
assert.equal(items.find(p=>p.adjustment).amount,125.39);
let shares=PEOPLE.map(n=>shareFor(items[18],n));assert.deepEqual(shares,[41.79,41.79,41.81]);assert.equal(Math.round(shares.reduce((a,b)=>a+b,0)*100),12539);
// Edits keep invoice target matched.
items[0].price=138;syncReceiptBalance();assert.equal(items.reduce((a,p)=>Math.round(a+total(p)*100),0),283739);assert.equal(items[18].amount,137.39);
// Over-detected rows are reconciled with a negative adjustment.
items[0].price=338;syncReceiptBalance();assert.equal(items[18].amount,-62.61);assert.equal(items.reduce((a,p)=>Math.round(a+total(p)*100),0),283739);
// OCR total parser must not mistake the item count for the invoice total.
let meta=receiptMeta('Items: 18\nTotal: 2,837.39');assert.equal(meta.count,18);assert.equal(meta.printedTotal,2837.39);
meta=receiptMeta('Grand Total: ₹2,837.39');assert.equal(meta.printedTotal,2837.39);
meta=receiptMeta('Total Items: 18\nSubtotal: 2,700.00\nNet Payable: 2,837.39');assert.equal(meta.count,18);assert.equal(meta.printedTotal,2837.39);
// User changes the balance owners; a later product edit must not reset that choice.
items[18].owners=['Bharani','Abdul'];items[18].splits={Bharani:50,Abdul:50};items[0].price=288;syncReceiptBalance();assert.deepEqual(items[18].owners,['Bharani','Abdul']);assert.equal(items[18].amount, -12.61);
console.log('V6.1.3 tests passed: receipt total, balance sync after edits, negative adjustment, OCR metadata, owner persistence, and 3-way cent allocation.');
