const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const payment=html.slice(html.indexOf('function paymentSection('),html.indexOf('function openBill('));
if(!payment.includes('Paid by') || !payment.includes('Who owes whom?')) throw new Error('Full-bill payer and who-owes-whom must remain available');
for(const removed of ['Settlement paid by','Settlement received by','Settlement amount','Record settlement','Settlement history']) if(payment.includes(removed)) throw new Error(`Obsolete settlement UI should be removed: ${removed}`);
console.log('PASS: full-bill payer and who-owes-whom retained; manual settlement controls remain removed');
