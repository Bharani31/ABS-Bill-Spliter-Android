const assert=require('node:assert/strict');
const PEOPLE=['Bharani','Abdul','Snekha'];
function billShares(b){let out={};PEOPLE.forEach(n=>out[n]=0);(b.items||[]).forEach(p=>{PEOPLE.forEach(n=>out[n]=(out[n]||0)+shareFor(p,n))});return out}
function paymentBalances(b){let shares=billShares(b),net={};PEOPLE.forEach(n=>net[n]=0);(b.payments||[]).forEach(p=>{if(net[p.person]!==undefined)net[p.person]+=Number(p.amount)||0});PEOPLE.forEach(n=>net[n]-=shares[n]||0);(b.settlements||[]).forEach(x=>{let a=Number(x.amount)||0;if(net[x.from]!==undefined)net[x.from]+=a;if(net[x.to]!==undefined)net[x.to]-=a});return {shares,net,paid:(b.payments||[]).reduce((a,p)=>a+(Number(p.amount)||0),0)}}
function debtSuggestions(net){let creditors=Object.entries(net).filter(([,v])=>v>0.005).map(([name,amount])=>({name,amount})).sort((a,b)=>b.amount-a.amount);let debtors=Object.entries(net).filter(([,v])=>v<-.005).map(([name,v])=>({name,amount:-v})).sort((a,b)=>b.amount-a.amount);let out=[],i=0,j=0;while(i<debtors.length&&j<creditors.length){let a=Math.min(debtors[i].amount,creditors[j].amount);if(a>.005)out.push({from:debtors[i].name,to:creditors[j].name,amount:Math.round(a*100)/100});debtors[i].amount-=a;creditors[j].amount-=a;if(debtors[i].amount<.005)i++;if(creditors[j].amount<.005)j++}return out}
function shareFor(p,n){return p.owners.includes(n)?p.amount/p.owners.length:0}
let bill={total:1500,items:[{amount:1500,owners:PEOPLE}],payments:[{person:'Bharani',amount:1500}],settlements:[]};
let state=paymentBalances(bill);assert.deepEqual(state.net,{Bharani:1000,Abdul:-500,Snekha:-500});
assert.deepEqual(debtSuggestions(state.net),[{from:'Abdul',to:'Bharani',amount:500},{from:'Snekha',to:'Bharani',amount:500}]);
bill.settlements=[{from:'Abdul',to:'Bharani',amount:200}];state=paymentBalances(bill);assert.deepEqual(state.net,{Bharani:800,Abdul:-300,Snekha:-500});
assert.deepEqual(debtSuggestions(state.net),[{from:'Snekha',to:'Bharani',amount:500},{from:'Abdul',to:'Bharani',amount:300}]);
assert.equal(state.paid,1500);
console.log('PASS: equal split, one payer, multiple debtors, partial settlement and remaining balances');
