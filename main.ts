import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const isE=v=>v?.e;
const[E1,E2,E3,E4,E5,E6,E7]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const cell=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){const o=[];let a=0;for(;a<s.length;){TR.lastIndex=a;const m=TR.exec(s);if(m){a=TR.lastIndex;o.push(m[1]?['v',+m[1]]:m[2]?['v',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}else a++;}return o;}
let RF;
function parse(s){const t=tok(s);let i=0;const is=v=>t[i]?.[0]=='o'&&t[i][1]==v;
const prim=()=>{const x=t[i++];if(!x)return()=>E4;
if(x[0]=='v')return()=>x[1];
if(x[0]=='r'){const p=x[1].split(':');if(p.length<2){const c=cell(p[0]),g=()=>cv(c[0],c[1]);g.q=[...c,...c];RF.add(c[1]*32+c[0]);return g;}const a=cell(p[0]),b=cell(p[1]),q=[a[0]<b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1],a[0]>b[0]?a[0]:b[0],a[1]>b[1]?a[1]:b[1]];each(q,(c,r)=>{RF.add(r*32+c);});const g=()=>E2;g.q=q;return g;}
if(x[0]=='w'){if(is('(')){i++;const g=[];while(!is(')')){g.push(cmp());if(!is(','))break;i++;}if(is(')'))i++;const n=x[1];return()=>fn(n,g);}if(x[1]=='TRUE'||x[1]=='FALSE')return()=>x[1]=='TRUE';return()=>E4;}
if(x[0]=='o'){const a=cmp();if(is(')'))i++;return a;}
return()=>E4;};
const sgn=(o,u)=>()=>{const x=tn(u());return isE(x)?x:o=='%'?x/100:-x||0;};
const un=()=>{let a=is('-')?(i++,sgn('-',un())):is('+')?(i++,un()):prim();while(is('%')){i++;a=sgn('%',a);}return a;};
const bin=(nx,ops)=>()=>{let a=nx();while(t[i]?.[0]=='o'&&ops.includes(t[i][1])){const o=t[i++][1],l=a,r=nx();a=()=>bi(o,l,r);}return a;};
const pow=bin(un,'^'),prod=bin(pow,'*/'),sum=bin(prod,'+-'),cat=bin(sum,'&'),cmp=bin(cat,'=<> <= >=');
return cmp();}
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[4]?100:1):E2)(NT.exec(v));
const sn=v=>''+(+v.toPrecision(15));
const tt=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':sn(v);
const tb=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??E2;
const ti=v=>(x=>isE(x)?x:Math.trunc(x))(tn(v));
const fin=x=>isFinite(x)?x:E6;
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?['',false][rk(o)-1]??0:v;
const ord=(a,b)=>{const x=rk(a),y=rk(b);return x!=y?x-y:x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:+a-+b;};
let AT=new Map(),CIRC=new Set();
const cv=(c,r)=>{const x=AT.get(r*32+c);return!x?null:!x[2]?x[3]:CIRC.has(x)?E7:x[4]??(x[4]=x[3]())??0;};
const each=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const e=f(c,r);if(e)return e;}};
const RA=(A,f,g)=>{for(const a of A){const q=a.q;if(q){const e=each(q,f);if(e)return e;}else{const e=g(a);if(e)return e;}}};
const nums=A=>{const o=[];const e=RA(A,(c,r)=>{const v=cv(c,r);if(isE(v))return v;v===+v&&o.push(v);},a=>{const v=tn(a());if(isE(v))return v;o.push(v);});return e||o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
function load(t){const at=new Map();for(const line of t.split('\n')){const b=line.indexOf('\t'),n=line.slice(0,b),s=line.slice(b+1),c=n.charCodeAt(0)-64,r=+n.slice(1);if(s[0]=='='){RF=new Set();at.set(r*32+c,[c,r,1,parse(s.slice(1)),undefined,RF,n]);}else at.set(r*32+c,[c,r,0,s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s]);}
const fs=[...at.values()].filter(x=>x[2]);
const circ=new Set();for(const x of fs){const s=new Set(),q=[x];while(q.length){const y=q.pop();for(const k of y[5]){const z=at.get(k);if(z?.[2]&&!s.has(z)){s.add(z);if(z==x){circ.add(x);q.length=0;break}q.push(z);}}}}
return[at,fs,circ];}
function bi(o,a,b){let x=a(),y=b();
if(o=='&'){const s=tt(x),t=tt(y);return isE(s)?s:isE(t)?t:s+t;}
if('=<>'.includes(o[0])){if(isE(x))return x;if(isE(y))return y;x=bl(x,y);y=bl(y,x);const c=ord(x,y);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const p=tn(x),q=tn(y);if(isE(p))return p;if(isE(q))return q;
const r=p**q;return o=='/'?q==0?E1:fin(p/q):o=='+'?fin(p+q):o=='-'?fin(p-q):o=='*'?fin(p*q):p==0&&q==0||r!=r?E6:p==0&&q<0?E1:fin(r);}
const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
function fn(n,A){const a=AR[n];if(a&&(A.length<a[0]||A.length>a[1]))return E2;
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX'){const x=nums(A);if(isE(x))return x;let s=0;x.forEach(v=>s+=v);return n=='SUM'?fin(s):n=='MIN'?x.length?Math.min(...x):0:n=='MAX'?x.length?Math.max(...x):0:!x.length?E1:fin(s/x.length);}
if(n=='COUNT'){let m=0;RA(A,(c,r)=>{if(cv(c,r)===+cv(c,r))m++;},a=>{const v=a();(v===+v||typeof v=='boolean'||typeof v=='string'&&!isE(tn(v)))&&m++;});return m;}
if(n=='IF'){const c=tb(A[0]());if(isE(c))return c;return c?A[1]():A[2]?A[2]():false;}
if(n=='VLOOKUP'){const v=A[0]();if(isE(v))return v;if(v==null)return E5;const q=A[1].q||E2;if(isE(q))return q;const col=ti(A[2]());if(isE(col))return col;const ap=A[3]?tb(A[3]()):true;if(isE(ap))return ap;if(col<1)return E2;if(col>q[2]-q[0]+1)return E3;const k=[];for(let r=q[1];r<=q[3];r++)k.push(cv(q[0],r));const h=lk(v,k,ap?1:0);return h<0?E5:cv(q[0]+col-1,q[1]+h);}
if(n=='INDEX'){const q=A[0].q||E2;if(isE(q))return q;let row=ti(A[1]());if(isE(row))return row;let col=1;if(A[2]){col=ti(A[2]());if(isE(col))return col;}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return E2;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E3;return cv(q[0]+col-1,q[1]+row-1);}
if(n=='MATCH'){const v=A[0]();if(isE(v))return v;if(v==null)return E5;const q=A[1].q||E2;if(isE(q))return q;let t=1;if(A[2]){t=ti(A[2]());if(isE(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E5;const l=[];each(q,(c,r)=>{l.push(cv(c,r))});const h=lk(v,l,t);return h<0?E5:h+1;}
if(n=='CONCAT'){let s='';const e=RA(A,(c,r)=>{const t=tt(cv(c,r));if(isE(t))return t;s+=t;},a=>{const t=tt(a());if(isE(t))return t;s+=t;});return e||s;}
if(n=='LEFT'||n=='RIGHT'){const t=tt(A[0]());if(isE(t))return t;const m=A[1]?ti(A[1]()):1;if(isE(m))return m;if(m<0)return E2;return n=='LEFT'?t.slice(0,m):m==0?'':t.slice(-m);}
if(n=='LEN'){const t=tt(A[0]());return isE(t)?t:t.length;}
if(n=='DATE'){const p=A.map(a=>ti(a()));if(p.some(isE))return p.find(isE);const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return E6;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:E6;}
if(n=='YEAR'||n=='MONTH'||n=='DAY'){const x=tn(A[0]());if(isE(x))return x;const s=Math.floor(x);if(s<61||s>2958465)return E6;const d=new Date((s-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
return E4;}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
for(const id of f.readdirSync(I)){const w=load(f.readFileSync(I+'/'+id+'/workbook.txt','utf8'));AT=w[0];CIRC=w[2];let s='';for(const x of w[1])s+=x[6]+'\t'+fmt(cv(x[0],x[1]))+'\n';f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',s);}
