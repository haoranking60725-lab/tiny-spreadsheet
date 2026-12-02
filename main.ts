import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),R=v=>v&&typeof v=='object'&&v.e,A=s=>[s.charCodeAt(0)-64,+s.slice(1)],F=Math.floor;
function parse(s){let i=0;const T=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,t=[...s.matchAll(T)],o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},q=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1)];
if(e[3]){const s=e[3].replaceAll('$',''),[a,c=a]=s.split(':').map(A),x=Math.min(a[0],c[0]),y=Math.min(a[1],c[1]),u=Math.max(a[0],c[0]),v=Math.max(a[1],c[1]);return['g',x,y,u,v,x===u&&y===v]}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){const a=[];i++;while(!o(')')){a.push(cmp());o(',')&&i++}i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}
const r=cmp();i++;return r},p=()=>{let a=o('-')||o('+')?['u',t[i++][5],p()]:q();for(;o('%');i++)a=['p',a];return a},cmp=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<><=>=');
return cmp()}
function workbook(x){const M=[],f=[],nm=(n,o)=>{n.forEach(x=>x.map&&nm(x,o));if(n[0]==='g')o.push(n)},cc=new Set();
for(const l of x.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,r2]=A(r),y={r};
if(s[0]==='=')(y.a=parse(s.slice(1))),f.push(y);else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s!==''&&+s==s?+s:s;
M[r2*32+c]=y}
for(const v of f){const n=[];nm(v.a,n);const o=[];
for(const q of n)for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const y=M[r*32+c];if(y&&y.a)o.push(y)}
v.d=o}
for(const v of f){const sn=new Set(),st=[...v.d];
while(st.length){const w=st.pop();if(w===v){cc.add(v);break}if(sn.has(w))continue;sn.add(w);st.push(...w.d)}}
const g=(c,r)=>{const y=M[r*32+c];if(!y)return null;if(!y.a)return y.v;if(cc.has(y))return E[6];return y.v??=ev(y.a)},fn=v=>isFinite(v)?v:E[5],NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(R(v))return v;if(typeof v=='boolean')return v?1:0;
const m=NR.exec(v);return m===null?E[1]:+m[1]/(m[2]?100:1)},S=v=>typeof v=='number'?(v===0?'0':''+(+v.toPrecision(15))):typeof v=='string'?v:v===null?'':R(v)?v:v?'TRUE':'FALSE',B=v=>typeof v=='boolean'?v:R(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E[1],rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,bc=t=>typeof t=='number'?0:typeof t=='string'?'':false,od=(a,b)=>{if(a===null)a=bc(b);if(b===null)b=bc(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
const l=x===1?a.toLowerCase():a,q=x===1?b.toLowerCase():b;return l<q?-1:l>q?1:0},rf=n=>n[0]==='g'&&n,cf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o},ns=a=>{const o=[];for(const n of a){const q=rf(n);for(const v of q?cf(q):[N(ev(n))]){if(R(v))return v;if(typeof v=='number')o.push(v)}}return o},lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||v===null||R(x)||R(v)||rk(x)!==rk(v))continue;const o=od(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},wh=v=>R(v)?v:Math.trunc(v),ck=(a,l,h)=>a.length<l||a.length>h,ag=(a,f)=>{const x=ns(a);return R(x)?x:f(x)},H={SUM:a=>ag(a,x=>fn(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):E[0]),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rf(x);if(q){for(const v of cf(q))n+=typeof v=='number';continue}
const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!R(N(v))}return n},
IF:a=>{if(ck(a,2,3))return E[1];const c=B(ev(a[0]));if(R(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return E[1];const v=ev(a[0]);if(R(v))return v;if(v===null)return E[4];
const q=rf(a[1]);if(!q)return E[1];const c=wh(N(ev(a[2])));if(R(c))return c;
const p=a.length===4?B(ev(a[3])):true;if(R(p))return p;if(c<1)return E[1];if(c>q[3]-q[1]+1)return E[2];
const k=lk(v,cf([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E[4]:g(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return E[1];const q=rf(a[0]);if(!q)return E[1];
let r=wh(N(ev(a[1])));if(R(r))return r;let c=1;
if(a.length===3){c=wh(N(ev(a[2])));if(R(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return E[1];if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E[2];return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return E[1];const v=ev(a[0]);if(R(v))return v;if(v===null)return E[4];
const q=rf(a[1]);if(!q)return E[1];let t=1;
if(a.length===3){t=wh(N(ev(a[2])));if(R(t))return t;t=Math.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return E[4];const k=lk(v,cf(q),t);return k<0?E[4]:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rf(x);for(const v of q?cf(q):[ev(x)]){const t=S(v);if(R(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return E[1];const t=S(ev(a[0]));return R(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return E[1];const p=a.map(x=>wh(N(ev(x))));const e=p.find(R);if(e)return e;
if(p[0]<1900||p[0]>9999)return E[5];const m=p[0]*12+(p[1]-1),y=F(m/12);
const s=Date.UTC(y,m-y*12,1)/864e5+(p[2]-1)+25569;return s<61||s>2958465?E[5]:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},fm=v=>R(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v);
function sd(a,l){if(ck(a,1,2))return E[1];const t=S(ev(a[0]));if(R(t))return t;
const n=a.length===2?wh(N(ev(a[1]))):1;if(R(n))return n;if(n<0)return E[1];
return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(ck(a,1,1))return E[1];let n=N(ev(a[0]));if(R(n))return n;n=F(n);
if(n<61||n>2958465)return E[5];const t=new Date((n-25569)*864e5);
return t[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k===1)}
function ev(n){const[k,a,b,c]=n;
if(k==='l')return a;if(k==='g')return n[5]?g(n[1],n[2]):E[1];if(k==='n')return E[3];
if(k==='u'){if(a==='+')return ev(b);const x=N(ev(b));return R(x)?x:-x}
if(k==='p'){const x=N(ev(a));return R(x)?x:x/100}
if(k==='f')return H[a]?H[a](b):E[3];
return bi(a,ev(b),ev(c))}
function bi(o,a,b){if(o==='&'){const s=S(a);if(R(s))return s;const t=S(b);return R(t)?t:s+t}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(R(a))return a;if(R(b))return b;const x=od(a,b);
return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=N(a);if(R(x))return x;const y=N(b);if(R(y))return y;
if(o==='/')return y===0?E[0]:fn(x/y);
if(o==='^'){if(x===0)return y===0?E[5]:y<0?E[0]:0;return fn(Math.pow(x,y))}
return fn(o==='+'?x+y:o==='-'?x-y:x*y)}
return f.map(v=>{const[c,r2]=A(v.r);return`${v.r}\t${fm(g(c,r2))}\n`}).join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
