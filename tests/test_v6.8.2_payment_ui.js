const fs=require('fs');
const path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const detail=html.slice(html.indexOf('function openBill('),html.indexOf('\nasync function addVendorPayment'));
if(!detail.includes('${paymentSection(b)}')) throw new Error('Payment section must remain at the end of bill details');
if(detail.indexOf('Item breakdown') > detail.indexOf('${paymentSection(b)}')) throw new Error('Payment section must appear after item breakdown');
const payment=html.slice(html.indexOf('function paymentSection(b)'),html.indexOf('\nfunction openBill'));
for(const forbidden of ['Settlement paid by','Settlement received by','Settlement amount','Record settlement','Settlement history','settleFrom','settleTo','settleAmount']){
  if(payment.includes(forbidden)) throw new Error(`Removed settlement UI still present: ${forbidden}`);
}
if(!payment.includes('Paid by') || !payment.includes('Who owes whom?')) throw new Error('Full-bill payer and debt summary must remain');
if(payment.includes('Amount paid') || payment.includes('vendorAmount')) throw new Error('Partial vendor payment UI must remain removed');
const save=html.slice(html.indexOf('async function addVendorPayment('),html.indexOf('\nasync function removeVendorPayment'));
if(!save.includes('amount:Math.round(Number(b.total)*100)/100')) throw new Error('Selected payer must be recorded as paying the full bill');
const balances=html.slice(html.indexOf('function paymentBalances('),html.indexOf('\nfunction debtSuggestions'));
if(balances.includes('b.settlements')) throw new Error('Legacy settlements must not affect balances after settlement feature removal');
console.log('PASS: settlement controls removed; full-bill payer and who-owes-whom retained');
