const fs=require('fs');
const path=require('path');
const dirs=fs.readdirSync('app/tools').filter(d=>fs.statSync(path.join('app/tools',d)).isDirectory());
const pageSlugs=[];
dirs.forEach(d=>{ if(fs.existsSync(path.join('app/tools',d,'page.tsx'))){ pageSlugs.push(d);} });
const catText=fs.readFileSync('lib/categories.ts','utf8');
const slugRegex=/slug:\s*['\"]([^'\"]+)['\"]/g;
const catSlugs=[];
let m;
while((m=slugRegex.exec(catText))){ catSlugs.push(m[1]); }
const uniqCat=new Set(catSlugs);
const missing=pageSlugs.filter(s=>!uniqCat.has(s));
const extra=[...new Set(catSlugs.filter(s=>!pageSlugs.includes(s)))];
const liveCount=(catText.match(/isLive:\s*true/g)||[]).length;
const totalCount=(catText.match(/isLive:\s*(true|false)/g)||[]).length;
console.log(JSON.stringify({pageCount:pageSlugs.length, catSlugCount:catSlugs.length, missing:missing, extra:extra, liveCount:liveCount, totalCount:totalCount, remainingTo239:Math.max(0,239-liveCount)}));
