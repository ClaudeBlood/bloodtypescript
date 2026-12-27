import {createWriteStream} from 'node:fs';const w=createWriteStream('users.jsonl');let n=0,b=0;
while(b<100e6){n++;const u={id:n,email:`user${n}@example.com`,role:n%7?'user':'admin',address:{street:`${n} Main St`,zip:String(10000+n%89999),geo:n%3?{lat:40.7+n%10/100,lng:-73.9}:null},tags:['a','b"q'],events:[{kind:'login',ip:'10.0.0.1'},{kind:'buy',amount:n/4,items:['x','y']}]};
if(n===200000)delete u.email;if(n===300000)u.id='42';const s=JSON.stringify(u)+'\n';b+=s.length;if(!w.write(s))await new Promise(r=>w.once('drain',r))}
w.end();console.log(n,'lines')
