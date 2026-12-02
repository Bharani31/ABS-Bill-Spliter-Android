
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
assert(html.includes('id="billSearch"'),'bill search control exists');
assert(html.includes('id="billDateFilter"'),'date filter exists');
assert(html.includes('id="billCategoryFilter"'),'category filter exists');
assert(html.includes('id="billSort"'),'sort control exists');
assert(html.includes('function exportDashboardImage()'),'dashboard image export exists');
assert(html.includes('Export dashboard image'),'dashboard export action exists');
assert(html.includes('summary:after'),'rupee watermark style exists');
assert(html.includes('function renderRecent()'),'saved bill filtering renderer exists');
console.log('V6.9 feature source assertions: PASS');
