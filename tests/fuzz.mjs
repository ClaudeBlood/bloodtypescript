// Random types and values as cases for gen.mjs. Every object type has a required field: the compiler's "weak type" rule is a known exception.
const seed=Number(process.env.SEED||1);let s=seed*2654435761>>>0;const r=n=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s%n};const pick=a=>a[r(a.length)];
const K=['a','b','c','k'];
const T2=[['`id-${number}`',()=>pick(['id-1','id-','id-2.5'])],['`${"x"|"y"}_${string}`',()=>pick(['x_','y_q','z_'])],['keyof {a:1;b?:2}',()=>pick(['a','b','c'])],['Exclude<"x"|"y"|1,"y">',()=>pick(['x','y',1])],['NonNullable<string|null>',()=>pick(['x',null])],
['{[K in "a"|"b"]:K}',()=>({a:'a',b:pick(['b','a'])})],['{[K in "a"|"b"]?:number}&{c:1}',()=>pick([{c:1},{a:1,c:1},{a:'x',c:1}])],['Extract<{k:"x";a:1}|{k:"y";b:2},{k:"y"}>',()=>pick([{k:'y',b:2},{k:'x',a:1}])],['({k:"x";a:1}|{k:"y";b:`v${number}`}|{k:"z"})',()=>pick([{k:'y',b:'v2'},{k:'y',b:'w'},{k:'x',a:1},{a:1,k:'x'},{k:'z',a:9}])],['{a:{b:`t${string}`}}["a"]',()=>pick([{b:'t'},{b:'s'}])],['Record<`x${string}`,1>&{a:1}',()=>pick([{a:1},{a:1,x:2},{a:1,xx:1}])]];
function type(d){if(process.env.NEW&&!r(4))return pick(T2).map((q,i)=>i?q:`(${q})`);const x=r(d>0?16:7);
 if(x===0)return pick([['string',()=>pick(['x','y',''])],['number',()=>pick([1,2,-1.5])],['boolean',()=>!r(2)]]);
 if(x<=2)return pick([['1',()=>1],['2',()=>2],['"x"',()=>'x'],['"y"',()=>'y'],['true',()=>true]]);
 if(x===3)return['null',()=>null];if(x===4)return['number',()=>1];if(x===5)return['string',()=>'x'];if(x===6)return pick([['unknown',()=>1],['object',()=>[]],['{}',()=>'x']]);
 if(x<=9){const n=1+r(3),ks=[...K].sort(()=>r(2)-.5).slice(0,n),fs=ks.map((k,i)=>[k,i>0&&!r(3),type(d-1)]);const mk=()=>Object.fromEntries(fs.filter(f=>!f[1]||r(2)).map(f=>[f[0],f[2][1]()]));return[`{${fs.map(f=>f[0]+(f[1]?'?':'')+':'+f[2][0]).join(';')}}`,mk]}
 if(x===10){const t=type(d-1);return[`(${t[0]})[]`,()=>Array.from({length:r(3)},t[1])]}
 if(x===11){const a=type(d-1),b=type(d-1),o=r(3);return[o===0?`[${a[0]},${b[0]}]`:o===1?`[${a[0]},(${b[0]})?]`:`[${a[0]},...(${b[0]})[]]`,()=>o===0||r(2)?[a[1](),b[1]()]:[a[1]()]]}
 if(x===12){const t=type(d-1);return[`Record<string,${t[0]}>`,()=>Object.fromEntries(K.slice(0,r(3)).map(k=>[k,t[1]()]))]}
 if(x===13){const a=type(d-1),b=type(d-1);const m=()=>{const p=a[1](),q=b[1]();return p&&q&&typeof p==='object'&&typeof q==='object'&&!Array.isArray(p)&&!Array.isArray(q)?{...p,...q}:p};return[`((${a[0]})&(${b[0]}))`,m]}
 const n=2+r(2),ts=Array.from({length:n},()=>type(d-1));return[`(${ts.map(t=>`(${t[0]})`).join('|')})`,()=>pick(ts)[1]()]}
function hurt(v){if(v&&typeof v==='object'&&r(4)){const ks=Object.keys(v);if(ks.length){const k=pick(ks);if(!r(4)&&!Array.isArray(v)){const c={...v};delete c[k];return c}const c=Array.isArray(v)?[...v]:{...v};c[k]=hurt(v[k]);return c}}return pick([null,1,2,'x','y',true,[],{},{a:1},[1],-1.5])}
export default Array.from({length:Number(process.env.N||600)},(_,i)=>{const t=type(3),v=t[1]();return[`f${seed}-${i}`,`type T=${t[0]}`,JSON.stringify(r(2)?hurt(v):v)]});
