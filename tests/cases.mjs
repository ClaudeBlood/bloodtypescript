// [name, types, json, extraFieldsMatter]; the root type is always T
export default [
["plain ok",'interface T{a:string;b:number}','{"a":"x","b":1}'],["plain missing",'interface T{a:string;b:number}','{"a":"x"}'],["wrong kind",'interface T{b:number}','{"b":"42"}'],
["optional missing",'interface T{a?:string}','{}'],["optional null",'interface T{a?:string}','{"a":null}'],["undefined union missing",'interface T{a:string|undefined}','{}'],["nullable",'interface T{a:string|null}','{"a":null}'],
["any",'interface T{a:any}','{"a":[1]}'],["any missing",'interface T{a:any}','{}'],["unknown missing",'interface T{a:unknown}','{}'],["never",'interface T{a:never}','{"a":1}'],["bigint",'type T=bigint','1'],
["object arr",'type T=object','[1]'],["object num",'type T=object','1'],["empty obj type num",'type T={}','1'],["empty obj type null",'type T={}','null'],
["literal",'type T="a"|"b"','"a"'],["literal bad",'type T="a"|"b"','"c"'],["num literal exp",'type T=1','1e0'],["bool literal",'type T=true','false'],
["enum str",'enum E{A="a",B="b"} type T=E','"a"'],["enum num",'enum E{A,B} type T=E','1'],["enum num bad",'enum E{A,B} type T=E','7'],
["array",'type T=number[]','[1,2]'],["array bad",'type T=number[]','[1,"2"]'],["obj for array",'type T=number[]','{"length":0}'],["array for obj",'interface T{length:number}','[1]'],["string for obj",'interface T{length:number}','"abc"'],
["tuple",'type T=[string,number]','["a",1]'],["tuple short",'type T=[string,number]','["a"]'],["tuple long",'type T=[string,number]','["a",1,2]'],["tuple opt",'type T=[string,number?]','["a"]'],["tuple rest",'type T=[string,...number[]]','["a",1,2]'],["tuple rest bad",'type T=[string,...number[]]','["a",1,"2"]'],
["disc union",'type T={k:"a";x:number}|{k:"b";y:string}','{"k":"b","y":"s"}'],["disc union bad",'type T={k:"a";x:number}|{k:"b";y:string}','{"k":"b"}'],
["intersection",'type T={a:1}&{b:2}','{"a":1,"b":2}'],["intersection bad",'type T={a:1}&{b:2}','{"a":1}'],
["record",'type T=Record<string,number>','{"a":1}'],["record bad",'type T=Record<string,number>','{"a":"1"}'],["record keys missing",'type T=Record<"a"|"b",number>','{"a":1}'],["index sig bad",'interface T{[k:string]:number}','{"z":null}'],
["partial",'type T=Partial<{a:string}>','{}'],["required",'type T=Required<{a?:string}>','{}'],["pick",'type T=Pick<{a:string;b:number},"a">','{"a":"x"}'],["omit",'type T=Omit<{a:string;b:number},"b">','{"a":"x"}'],["omit bad",'type T=Omit<{a:string;b:number},"b">','{"b":1}'],
["extends",'interface A{a:string} interface T extends A{b:number}','{"b":1}'],["merged",'interface T{a:string} interface T{b:number}','{"a":"x"}'],
["generic",'interface P<X>{items:X[]} type T=P<number>','{"items":[1]}'],["generic default",'interface P<X=string>{v:X} type T=P','{"v":1}'],
["recursive",'type T={v:number;kids:T[]}','{"v":1,"kids":[{"v":2,"kids":[]}]}'],["recursive bad",'type T={v:number;kids:T[]}','{"v":1,"kids":[{"v":"2","kids":[]}]}'],
["escaped key",'interface T{ab:number}','{"\\u0061b":1}'],["duplicate last bad",'interface T{a:number}','{"a":1,"a":"x"}'],["duplicate last ok",'interface T{a:number}','{"a":"x","a":1}'],
["extra field",'interface T{a:number}','{"a":1,"z":2}',1],["extra nested",'interface T{a:{b:number}}','{"a":{"b":1,"z":2}}',1],["weak type",'interface T{a?:number}','{"z":1}',1]
]
