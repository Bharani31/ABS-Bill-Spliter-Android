const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const start=script.indexOf('function parseDmartNumber');
const end=script.indexOf('async function handleImage');
const sandbox={Math,Number,Array,Map,Set};vm.createContext(sandbox);
vm.runInContext(script.slice(start,end),sandbox);
const rawPasses=[
"ee * AE A sl we\n\n“TAX {NVOICE\n\nBill No : 601311010-009678 B411 Dt 30/11/2026( 7:14PM)\nVou. | No : $451010 0069 Cashier : EBH/451096\n\nHSN Par ticular 8 ty N/Rate Value\n\ni) CST @ 0. 00%, ‘sast t 0. 00%\n100630 L RJ PONNT RICE 3.536 79.50 261.11\n961900 NUA ULTRA SAFE -nos 1 239.00 739.30\n2) CGST @ 2.50%, SGST @ 2.50%\n\n040590 HERITAGE GHEE-500m1 1 349.00 349.00\n151311 PARACHUTE COC-300m1 1 165.00 165.00\n190240 ANIL VERMICELL -180g 2 18.00 36.00\n190532 CADBURY PERK DO-18¢ 1 9.28 9.28\n330741 MANGALDEEP CAN-120 a 40.00 40.00\n610342 SHORTS MENS INDIGO 2 149.00 298.00\n620520 SHT MEN CAS SOLID F 1 199.00 199.00\n732393 SL SP PURI DABBA 9 1 149.00 149.00\n960321 COLGATE ZIGZAG -nos 1 99.00 99.00\n3) COST @ 9.00%, SGST @ 9.00%\n340250 VIM LIQUID PO-900m) 1 155.00 155.00\n340250 SOF 'N' FLUFY F-2lt 1 239.00 239.00\n340250 MUGI ACTIV WA-4.71t 1 320.00 320.00\n481820 CLEAN PLUS PART-nos 3 20.00 60.00\n701310 GL GIJARO JAR + GLS 2 21.00 42.00\n701349 GL YERA PANTRY JAR 2 49.00 98.00\n820551 STEEL GRIPE PAKKAD 1 59.00 59.00\nItems: 18 Qty: 24 2837.39\n—_——————————————————E————————————————\n\n<--+---=+-= GST Breakup Details ----------> (Amount INR)\n",
"ee * AE A sl we\n\n“TAX {NVOICE\n\nBill No : 601311010-009678 B411 Dt 30/11/2026( 7:14PM)\nVou. No : $451010 0069 Cashier : EBH/451096\n\nHsW Particulars ty N/Rate Value\ni) cast @ 0. 00%, “sast t 0. 00%\n\n100630 L RJ PONNT RICE 9.536 79.50 261.13\n\n061900 NUA ULTRA SAFE -nos 1 239,00 239.36\n2) CGST @ 2.50%, SGST @ 2.50%\n\n040590 HERITAGE GHEE-500m1 1 349.00 349.00\n\n151341 PARACHUTE COC-300m1 1 165.00 165.00\n190240 ANIL VERMICELL-180g 2 18.00 36.00\n\n190532 CADBURY PERK DO-18 1 9.28 9.28\n330741 MANGALDEEP CAN-120 1 40.00 40.00\n610342 SHORTS MENS INDIGO 2 149.00 298.00\n\n620520 SHT MEN CAS SOLID F 1 199.00 199.00\n732393 SL SP PURI DABBA 9 1 149.00 149.00\n960321 COLGATE ZIGZAG -nos 1 99.00 99.00\n3) CEST @ 9.00%, SGST @ 9.00%\n\n340250 VIM LIQUID PO-900m) 1 155.00 155.00\n340250 SOF 'N' FLUFY F-2lt 1 239.00 239.00\n340250 MUGI ACTIV WA-4.71t 1 320.00 320.00\n481820 CLEAN PLUS PART-nos 3 20.00 80.00\n701310 GL GIJARO JAR + GLS 2 21.00 42.00\n701349 GL YERA PANTRY JAR 2 49.00 98.00\n820551 STEEL GRIPE PAKKAD 1 59.00 §9.00\n\nCORSA SKK HA\n\nItems: 18 Qty: 24 2837.39\n—\n— Det: > (Amount INR)\n",
"TAX’ INVOICE\nBill No : 601811040-003678 6111 Dt ow 30/41/2026( 7:14PM)\nVou. No : $451010-0069 Cashier ; &BH/451096\nHSN Particulars Qty/Kg N/Rate Value\ni) CEST @ 0.00%, SGST @ 0.00%\n100630 L RJ PONNT RICE 3.536 79.50 261.13\n061900 NUA ULTRA SAFE -nos 1 239,00 239.30\n2) CGST @ 2.50%, SGST @ 2.50%\n040590 HERITAGE GHEE-500m1 1 349.00 349.00\n151341 PARACHUTE COC-300m1 1 165.00 165.00\n190240 ANIL VERMICELL-180g 2 18.00 36.00\n190532 CADBURY PERK DO-18¢ 1 9.28 9.28\n330741 MANGALDEEP CAN-120 a 40.00 40.00\n610342 SHORTS MENS INDIGO 2 149.00 298.00\n620520 SHT MEN CAS SOLID F 1 199.00 199.00\n732393 SL SP PURI DABBA 9 1 149.00 149.00\n960321 COLGATE ZIGZAG -nos 1 99.00 99.00\n3) COST @ 9.00%, SGST @ 9.00%\n340250 VIM LIQUID PO-900m) 1 155.00 155.00\n340250 SOF 'N' FLUFY F-2lt 1 237.00 239.00\n340250 MUGI ACTIV WA-4.71t 1 320.00 320.00\n- 481820 CLEAN PLUS PART-nos 3 20.00 60.00\n701310 GL GIJARO JAR + GLS 2 21.00 42.00\n701349 GL YERA PANTRY JAR 2 49.00 98.00\n820551 STEEL GRIPER PAKKAD 1 59.00 59.00\nItems: 18 Qty: 24 2837.39\n—_——————————————————————————————\n‘ ont —\n<-+++--s--~ GST Breakup Details ----------> (Amount INR)\n"
];
const groups=rawPasses.map(raw=>sandbox.parseDmartReceipt(raw));
const rows=sandbox.mergeDmartReceiptCandidates(groups);
const meta=rawPasses.map(raw=>sandbox.receiptMeta(raw)).find(x=>x.printedTotal!==null);
const total=Math.round(rows.reduce((sum,p)=>sum+p.qty*p.price,0)*100)/100;
const receiptUnits=rows.reduce((sum,p)=>sum+(Number.isInteger(p.qty)?p.qty:1),0);
assert.deepStrictEqual(groups.map(g=>g.length),[18,18,18]);
assert.equal(rows.length,18,'overlapping OCR passes must not duplicate rows');
assert.equal(receiptUnits,24,'weighted rice counts as one receipt unit');
assert.equal(total,2837.39,'product line extensions must match invoice total');
assert.equal(meta.count,18,'read Items: 18');
assert.equal(meta.printedTotal,2837.39,'read D-Mart total printed without a label');
assert.equal(rows[0].name,'RJ PONNI RICE');
assert.equal(rows[0].qty,3.536);
assert.equal(rows[0].price,79.5);
assert.equal(rows.find(p=>p.name.includes('MANGALDEEP')).qty,1,'infer omitted Qty=1 column');
assert.equal(rows.find(p=>p.name.includes('SOF')).price,239,'correct 237/239 OCR disagreement using line extension');
assert.equal(rows.find(p=>p.name.includes('NUA')).gstRate,0);
assert.equal(rows.find(p=>p.name.includes('HERITAGE')).gstRate,5);
assert.equal(rows.find(p=>p.name.includes('VIM')).gstRate,18);
const duplicate=sandbox.mergeDmartReceiptCandidates([[rows[0],rows[0]],[rows[0]]]);
assert.equal(duplicate.length,2,'two same-name rows in the same OCR pass must remain distinct');
console.log('V6.1.5 D-Mart receipt tests passed: 18 products, 24 receipt units, GST groups 0/5/18%, no cross-pass duplicates, invoice total ₹2,837.39.');
