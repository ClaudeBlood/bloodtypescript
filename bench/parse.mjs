import {readFileSync} from 'node:fs';const t=process.hrtime.bigint();const s=readFileSync('users.jsonl','utf8');let n=0,bad=0;
const str=x=>typeof x==='string',num=x=>typeof x==='number',ev=e=>e&&(e.kind==='login'?str(e.ip):e.kind==='buy'?num(e.amount)&&Array.isArray(e.items)&&e.items.every(str):false);
const ok=u=>num(u.id)&&str(u.email)&&(u.role==='admin'||u.role==='user')&&u.address&&str(u.address.street)&&str(u.address.zip)&&(u.address.geo==null||num(u.address.geo.lat)&&num(u.address.geo.lng))&&(u.tags===undefined||u.tags.every(str))&&u.events.every(ev);
for(let a=0;a<s.length;){const e=s.indexOf('\n',a);const u=JSON.parse(s.slice(a,e));a=e+1;n++;if(!ok(u))bad++}
console.log('node',n,bad)
