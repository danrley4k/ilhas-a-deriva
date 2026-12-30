// nomes repetidos entre os pedaços da classe Mar
const R=process.argv[2]||'/home/claude/ilhas-a-deriva/';const fs=require('fs');const s=fs.readFileSync(R+'servidor/mar.js','utf8');const dono={};let n=0;
const cl=s.slice(s.indexOf('class Mar {'));for(const m of cl.matchAll(/^  (?:async )?([a-zA-Z_]\w*)\([^)]*\) \{/gm))dono[m[1]]='mar.js';
const add=(f,o)=>{for(const k of Object.getOwnPropertyNames(o||{})){if(typeof o[k]!=='function')continue;if(dono[k]&&dono[k]!==f){console.log('REPETIDO',k,dono[k],f);n++}dono[k]=f}};
const vis=new Set();for(const l of s.split('\n').filter(l=>/^for \(const [fm] of \[/.test(l)))for(const m of l.matchAll(/require\('(\.\/\w+\.js)'\)(\.Mar)?|cad\.Mar|baus\.Mar|'(\.\/\w+\.js)'/g)){const f=m[1]||m[3]||(m[0]==='cad.Mar'?'./cadeado.js':'./baus.js'),q=require(R+'servidor/'+f),o=m[2]||/^(cad|baus)/.test(m[0])?q.Mar:q;add(f,o)}
console.log('repetidos',n,'nomes',Object.keys(dono).length);process.exit(n?1:0)
