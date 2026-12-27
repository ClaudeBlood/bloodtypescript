import {readFileSync} from 'node:fs';import {is,validate} from './dist/typia.js';
const s=readFileSync(process.argv[2],'utf8');let n=0,bad=0;
for(let a=0;a<s.length;){let e=s.indexOf('\n',a);if(e<0)e=s.length;const u=JSON.parse(s.slice(a,e));a=e+1;n++;if(!is(u)){bad++;const r=validate(u);if(!r.success)console.log(n,r.errors.map(x=>x.path+' expected '+x.expected).join('; '))}}
console.log('typia',n,bad);
