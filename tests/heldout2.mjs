// Written after the new types were finished, without looking at their tests.
const S=`interface Base{id:number;createdAt:string}
interface User extends Base{email:string;role:'admin'|'member'|null;address:{city:string;zip?:string};tags:string[]}
type Ev={type:'click';x:number;y:number}|{type:'key';code:string}|{type:'close'};
const enum L{Low=1,High=5}
`;
const c=[];let n=0;const add=(t,...vs)=>{for(const v of vs)c.push([`n${++n}`,S+`type T=${t}`,JSON.stringify(v)])};
add(`keyof User`,'id','email','tags','createdAt','nope',1);
add(`keyof Base|'extra'`,'extra','id','email');
add(`User['address']['city']`,'x',1,null);
add(`User['tags'][number]`,'x',1,[]);
add(`User['role']`,'admin',null,'x');
add(`NonNullable<User['role']>`,'admin',null,'member');
add(`User['address']['zip']`,'1',null,1);
add(`Extract<Ev,{type:'key'}>`,{type:'key',code:'a'},{type:'click',x:1,y:2},{type:'key'});
add(`Exclude<Ev,{type:'key'}>`,{type:'key',code:'a'},{type:'click',x:1,y:2},{type:'close'},{type:'click',x:1});
add(`Exclude<Ev['type'],'close'>`,'click','close','key');
add(`{[K in 'a'|'b']:number}`,{a:1,b:2},{a:1},{a:1,b:'x'},{a:1,b:2,c:3},[]);
add(`{[K in 'a'|'b']?:K}`,{a:'a'},{a:'b'},{b:'b',a:'a'},{a:null});
add(`{[K in keyof Base]:Base[K]|null}`,{id:null,createdAt:null},{id:1},{id:'1',createdAt:null},{id:1,createdAt:'x'});
add(`{[K in keyof User['address']]-?:User['address'][K]}`,{city:'a',zip:'b'},{city:'a'},{city:'a',zip:null});
add(`{[K in keyof User['address']]:string|number}`,{city:1},{zip:'1'},{city:'a',zip:2},{city:'a',zip:true});
add(`{readonly [K in Ev['type']]:boolean}`,{click:true,key:false,close:true},{click:true,key:false},{click:1,key:true,close:true});
add('`id-${number}`','id-1','id--1','id-','id-1.5','id-x','id-01','id-1e3','id- 1','ID-1',5);
add('`${"get"|"set"}_${string}`','get_','set_x','put_x','get','getx');
add('`${string}@${string}.${string}`','a@b.c','a@b','@.','a.b@c','a@b.c.d@e');
add('`v${1|2}.${0|1}`','v1.0','v2.1','v3.0','v1.2','v1.0 ');
add('`${number}px`|"auto"','10px','auto','px','-0.5px','1 px','.5px','5.px','0x10px','+5px');
add('`${boolean}!`','true!','false!','True!','!');
add('`a${string}b${string}c`','abc','aXbYc','ac','abcbc','abccc','cba');
add('Record<`x${string}`,number>',{},{x1:1},{x1:'a'},{y:'a'});
add(`Pick<User,Exclude<keyof User,'tags'|'address'|'role'>>`,{id:1,createdAt:'x',email:'e'},{id:1,createdAt:'x'},{id:'1',createdAt:'x',email:'e'});
add(`Partial<Pick<User,'email'>>&{id:User['id']}`,{id:1},{id:1,email:2},{email:'x'},{id:1,email:'x'});
add(`Record<Ev['type'],L>`,{click:1,key:5,close:1},{click:1,key:2,close:1},{click:1,key:5});
add(`{[K in keyof Base]:{name:K;value:Base[K]}}[keyof Base]`,{name:'id',value:1},{name:'id',value:'x'},{name:'createdAt',value:'x'},{name:'createdAt',value:1});
add(`[number,string][number]`,1,'x',true);
add(`(User|null)[]`,[null],[],[{}]);
export default c;
