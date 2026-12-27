import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';const Ajv=createRequire(import.meta.url)('ajv');
const v=new Ajv({strict:false}).compile(JSON.parse(readFileSync(new URL('./schema.json',import.meta.url))));
const s=readFileSync(process.argv[2],'utf8');let n=0,bad=0;
for(let a=0;a<s.length;){let e=s.indexOf('\n',a);if(e<0)e=s.length;const u=JSON.parse(s.slice(a,e));a=e+1;n++;if(!v(u)){bad++;console.log(n,v.errors.map(x=>x.instancePath+' '+x.message).join('; '))}}
console.log('ajv',n,bad);
