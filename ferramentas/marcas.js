// diz, para cada função app_* do motor, a marca do código de que ela depende (proj/g/marcas.json). O que o aparelho já montou só é refeito quando essa parte do jogo muda, e não a cada atualização
// js.sh e atualiza.sh rodam isto. Uso: node marcas.js
const fs=require('fs'),cr=require('crypto'),path=require('path'),M=process.env.MOTOR||'/home/claude/motor',acorn=require(M+'/node_modules/acorn'),es=require(M+'/node_modules/eslint-scope');
const J=path.join(__dirname,'../proj/js'),le=f=>fs.readFileSync(path.join(J,f+'.js'),'utf8'),h=t=>cr.createHash('sha1').update(t).digest('hex'),src=['base','horta','jogo','app'].map(le).join('\n;\n'),ast=acorn.parse(src,{ecmaVersion:2023,sourceType:'script',ranges:true}),sm=es.analyze(ast,{ecmaVersion:2023,sourceType:'script'});
const nomes=p=>!p?[]:p.type=='Identifier'?[p.name]:p.type=='ObjectPattern'?p.properties.flatMap(q=>nomes(q.value||q.argument)):p.type=='ArrayPattern'?p.elements.flatMap(nomes):p.type=='AssignmentPattern'?nomes(p.left):p.type=='RestElement'?nomes(p.argument):[];
const decl=new Map(),cmd=[];for(const n of ast.body)if(n.type=='FunctionDeclaration')decl.set(n.id.name,n);else if(n.type=='VariableDeclaration')for(const d of n.declarations)for(const x of nomes(d.id))decl.set(x,d);else cmd.push(n);
const refs=[];for(const s of sm.scopes)for(const r of s.references)if(!r.resolved||r.resolved.scope.type=='global')refs.push([r.identifier.range[0],r.identifier.name]);refs.sort((a,b)=>a[0]-b[0]);
const usa=n=>{const[a,b]=n.range,r=new Set();let i=0,j=refs.length;while(i<j){const m=(i+j)>>1;refs[m][0]<a?i=m+1:j=m}for(;i<refs.length&&refs[i][0]<b;i++)r.add(refs[i][1]);return r};
const raiz=n=>{while(n&&n.type=='MemberExpression')n=n.object;return n&&n.type=='Identifier'?n.name:''};
// o que um comando solto enche (a mesma conta de motor/tira.js)
const escreve=(n,l)=>{if(!n||typeof n!='object')return l;if(Array.isArray(n)){n.forEach(x=>escreve(x,l));return l}if(!n.type||/Function/.test(n.type)&&n.type!='ArrowFunctionExpression')return l;if(n.type=='AssignmentExpression')l.add(raiz(n.left));if(n.type=='CallExpression'&&n.callee.type=='MemberExpression'){if(n.callee.property.name=='push')l.add(raiz(n.callee.object));if(n.callee.object.name=='Object'&&n.arguments[0])l.add(raiz(n.arguments[0]))}for(const k in n)if(k!='parent'&&k!='range'&&typeof n[k]=='object')escreve(n[k],l);return l};
for(const c of cmd)c.enche=[...escreve(c,new Set())].filter(x=>decl.has(x));
const M_=h(le('mundo')),T_=h(le('three')),V={};
for(const f of decl.keys())if(f.startsWith('app_')){const p=new Set([decl.get(f)]),l=[f];let g=0;const nm=new Set();const anda=()=>{while(l.length){const n=l.pop();if(nm.has(n))continue;nm.add(n);const d=decl.get(n);if(!d)continue;p.add(d);for(const x of usa(d))if(!nm.has(x))l.push(x)}};anda();
 // comandos soltos que enchem algo que já veio
 for(let muda=true;muda;){muda=false;for(const c of cmd)if(!p.has(c)&&c.enche.some(x=>nm.has(x))){p.add(c);muda=true;for(const x of usa(c))if(!nm.has(x))l.push(x);anda()}}
 V[f]=h([...p].sort((a,b)=>a.range[0]-b.range[0]).map(n=>src.slice(...n.range)).join('\n')+(nm.has('Mundo')?M_:'')+T_).slice(0,16);if(process.env.V)console.log(f,p.size,[...p].reduce((s,n)=>s+n.range[1]-n.range[0],0))}
// de: o estado dos arquivos na hora desta conta; se não bate, o aplicativo não confia nas marcas
V.de=cr.createHash('md5').update(['mundo','horta','jogo','app'].map(f=>cr.createHash('md5').update(le(f)).digest('hex')).join('')).digest('hex');fs.writeFileSync(path.join(J,'../g/marcas.json'),JSON.stringify(V));console.log('marcas',Object.keys(V).length-1);
