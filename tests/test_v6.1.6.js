const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const start=script.indexOf('function parseDmartNumber');
const end=script.indexOf('function parseReceipt(raw)');
const sandbox={Math,Number,Array,Map,Set};vm.createContext(sandbox);
vm.runInContext(script.slice(start,end)+script.slice(script.indexOf('function receiptNameSimilarity'),script.indexOf('function mergeReceiptCandidates'))+script.slice(script.indexOf('function fitDmartPrices'),script.indexOf('function mergeReceiptCandidates'))+script.slice(script.indexOf('function selectBestDmartCandidates'),script.indexOf('function mergeReceiptCandidates'))+script.slice(script.indexOf('function receiptMeta'),script.indexOf('async function handleImage')),sandbox);
const files=['fixtures/app_normal_3.txt','fixtures/app_normal_4.txt','fixtures/app_normal_6.txt','fixtures/app_contrast_3.txt','fixtures/app_contrast_4.txt','fixtures/app_contrast_6.txt'];
const raw=files.map(f=>fs.readFileSync(__dirname+'/'+f,'utf8'));
const groups=raw.map(t=>sandbox.parseDmartReceipt(t));
console.log('Candidate counts',groups.map(g=>g.length));assert(groups.every(g=>g.length>=16),'each full-frame OCR pass must produce at least 16 candidate rows');
const meta=raw.map(t=>sandbox.receiptMeta(t)).find(x=>x.printedTotal!==null);
assert(meta,'receipt footer total must be found');
const rows=sandbox.selectBestDmartCandidates(groups,meta.count,meta.printedTotal);
const total=Math.round(rows.reduce((a,p)=>a+Math.round(p.qty*p.price*100)/100,0)*100)/100;
assert.equal(total,2837.39,'line totals must equal the printed invoice total');
const qty=rows.reduce((a,p)=>a+(Number.isInteger(p.qty)?p.qty:1),0);
assert.equal(qty,24,'receipt quantity count must equal 24 (weighted rice is one item)');
const expected=[
 ['RJ PONNI RICE',3.536,79.50],['NUA ULTRA SAFE',1,239],['HERITAGE GHEE',1,349],['PARACHUTE COC',1,165],['ANIL VERMICELL',2,18],['CADBURY PERK',1,9.28],['MANGALDEEP',1,40],['SHORTS MENS INDIGO',2,149],['SHT MEN CAS SOLID',1,199],['SL SP PURI DABBA',1,149],['COLGATE ZIGZAG',1,99],['VIM LIQUID',1,155],['SOF',1,239],['MUGI ACTIV',1,320],['CLEAN PLUS',3,20],['GL GIJARD',2,21],['GL YERA',2,49],['STEEL GRIPER',1,59]
];
for(const [name,q,price] of expected){const p=rows.find(x=>x.name.toUpperCase().includes(name));assert(p,`missing ${name}`);assert.equal(p.qty,q,`wrong quantity ${name}`);assert.equal(p.price,price,`wrong price ${name}`)}
assert.equal(meta.count,18);assert.equal(meta.printedTotal,2837.39);
console.log('PASS: actual uploaded receipt photo OCR fixtures -> 18 products, 24 units, all 18 quantities/rates verified, ₹2,837.39 total, zero synthetic balance rows.');
console.log(rows.map(p=>`${p.name}: Qty ${p.qty} × ₹${p.price.toFixed(2)} = ₹${(p.qty*p.price).toFixed(2)}`).join('\n'));
