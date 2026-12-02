const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const src=html.split('<script>')[1].split('</script>')[0];
function extractFunction(name){const start=src.indexOf(`function ${name}(`);assert(start>=0,`missing ${name}`);const brace=src.indexOf('{',start);let depth=0;for(let i=brace;i<src.length;i++){if(src[i]==='{')depth++;else if(src[i]==='}'&&--depth===0)return src.slice(start,i+1)}throw Error('unclosed '+name)}
const context={PEOPLE:['Bharani','Abdul'],bills:[],normalizeBill:b=>b,total:p=>Number(p.amount)||0,shareFor:(p,n)=>Number(p.shares?.[n]||0),paymentBalances:b=>{const net={Bharani:0,Abdul:0};for(const p of b.payments||[])net[p.person]+=p.amount;for(const n of ['Bharani','Abdul'])net[n]-=Number(b.shares?.[n]||0);for(const s of b.settlements||[]){net[s.from]+=s.amount;net[s.to]-=s.amount}return{net,paid:(b.payments||[]).reduce((a,p)=>a+p.amount,0)}},suggestCategory:()=> 'Other',Math};
vm.createContext(context);vm.runInContext(extractFunction('aggregateDashboard'),context);
context.bills=[
{id:1,total:1500,items:[{name:'Dinner',amount:1500,category:'Restaurants',shares:{Bharani:750,Abdul:750}}],shares:{Bharani:750,Abdul:750},payments:[{person:'Bharani',amount:1500}],settlements:[]},
{id:2,total:300,items:[{name:'Groceries',amount:300,category:'Groceries',shares:{Bharani:0,Abdul:300}}],shares:{Bharani:0,Abdul:300},payments:[{person:'Abdul',amount:300}],settlements:[]}
];
const out=vm.runInContext('aggregateDashboard()',context);
assert.equal(out.group,1800);assert.equal(out.bills,2);assert.equal(out.paid,1800);assert.equal(out.people.Bharani,750);assert.equal(out.people.Abdul,1050);assert.equal(out.categories.Restaurants,1500);assert.equal(out.categories.Groceries,300);assert.equal(out.net.Bharani,750);assert.equal(out.net.Abdul,-750);
console.log('PASS: dashboard totals, category aggregation, individual allocations and combined cross-bill balances');
