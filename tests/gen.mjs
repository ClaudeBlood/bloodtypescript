// Answers from the TypeScript compiler: the parsed value is written back as a type of literals, so extra fields are judged like a variable's.
import {writeFileSync,mkdirSync,rmSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {tmpdir} from 'node:os';import {join} from 'node:path';
const [,,tsc,out,src='./cases.mjs']=process.argv;const cases=(await import(new URL(src,import.meta.url))).default;
const ty=v=>v===null?'null':Array.isArray(v)?`[${v.map(ty)}]`:typeof v==='object'?`{${Object.entries(v).map(([k,x])=>JSON.stringify(k)+':'+ty(x)).join(';')}}`:JSON.stringify(v);
const d=join(tmpdir(),'bt-gen-'+process.pid);mkdirSync(d);const files=cases.map(([n,t,j],i)=>{const f=join(d,`c${i}.ts`);writeFileSync(f,`export {};\n${t}\ndeclare const v: ${ty(JSON.parse(j))};\nconst r: T = v;\n`);return f});
let log='';try{log=execFileSync(tsc,['--noEmit','--strict','--target','es2022','--pretty','false',...files],{encoding:'utf8',stdio:'pipe'})}catch(e){log=e.stdout}
const OURS={'enum str':true,'array for obj':false,'string for obj':false,'weak type':true};
const res=cases.map(([name,types,json,extra],i)=>{const e=log.split('\n').filter(l=>l.includes(`c${i}.ts(`));const odd=e.filter(l=>!l.includes(`(${types.split('\n').length+3},`));if(odd.length)throw Error(name+': '+odd[0]);return{name,types,json,match:!e.length,...(extra?{extra:true}:{}),...(name in OURS?{ours:OURS[name]}:{}),why:e[0]?.replace(/^.*?error /,'')}});
rmSync(d,{recursive:true});writeFileSync(out,JSON.stringify(res,null,1));for(const r of res)console.log(r.match?'match   ':'no match',r.name,r.why?'| '+r.why.slice(0,90):'');
