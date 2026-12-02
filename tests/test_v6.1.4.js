const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const sandbox={console,Math,Number,Array,Map,Set};
vm.createContext(sandbox);
vm.runInContext(script.slice(script.indexOf('function receiptNameSimilarity'),script.indexOf('async function preprocessReceipt')),sandbox);
const merge=sandbox.mergeReceiptCandidates, sim=sandbox.receiptNameSimilarity;
const row=(name,price,qty=1)=>({name,qty,price,tax:0,discount:0,owners:[],splits:{}});
// Same printed row from two OCR passes, with common character and price OCR errors: collapse it.
let merged=merge([
 [row('VIM LIQUID PO-900ml',155),row("SOF 'N' FLUFY F-21%t",239),row('SHT HEN CAS SOLID F',169)],
 [row('YIM LIQUID PO-900ml',155),row("SDF 'N' FLUFY F-21t",232),row('SHT MEN CAS SOLID F',199)]
]);
assert.equal(merged.length,3,'overlapping OCR passes should not duplicate product rows');
assert.equal(merged[0].price,155,'first full-image pass price should be retained');
assert.equal(merged[1].price,239,'first pass price should be retained when later OCR misreads');
// Two identical-looking items genuinely present in the same OCR pass remain separate rows.
merged=merge([[row('VIM LIQUID PO-900ml',155),row('VIM LIQUID PO-900ml',155)],[row('VIM LIQUID PO-900ml',155)]]);
assert.equal(merged.length,2,'same-pass duplicate receipt lines must remain distinct');
assert(sim('SHT HEN CAS SOLID F','SHT MEN CAS SOLID F')>=.78);
// Invoice total metadata variants.
vm.runInContext(script.slice(script.indexOf('function receiptMeta'),script.indexOf('async function handleImage')),sandbox);
for(const [raw,expected] of [['Grand Total: 2,837.39',2837.39],['Net Payable ₹2,837.39',2837.39],['Amount Due: 2,837.39',2837.39]]) assert.equal(sandbox.receiptMeta(raw).printedTotal,expected);
console.log('V6.1.4 OCR tests passed: cross-pass duplicate suppression, same-pass distinct rows preserved, OCR price-conflict handling, and invoice total labels.');
