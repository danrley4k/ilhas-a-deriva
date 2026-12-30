// cava.js JOGO SAIDA: o jogo do navegador, com duas funções a mais no fim, para os buracos (app_cava, em proj/js/app.js):
// chaoNo(m, i0, i1, j0, j1): a cor, a mata e a luz de cada ponto da grade do chão, só no pedaço pedido, e faz(F), a malha do chão desse pedaço sem os quadrados com buraco. Sai de terrenoP, a mesma conta da ilha inteira
const fs=require('fs'),[,,ent,sai]=process.argv,s=fs.readFileSync(ent,'utf8'),a=s.indexOf('function*terrenoP(m){'),b=s.indexOf('const r={g:yield*faz(1,.04)',a);if(a<0||b<0)throw'terrenoP mudou';
let t=s.slice(a,b);const troca=(x,y)=>{if(t.split(x).length!=2)throw'terrenoP mudou: '+x;t=t.replace(x,()=>y)};
troca('function*terrenoP(m){','function chaoNo(m,I0,I1,J0,J1){');troca(' if(m.cava&&!TER[m.i])TER[m.i]={g:VAZIA,l:VAZIA,ll:VAZIA};','');troca(' if(TER[m.i])return TER[m.i];','');
troca('for(let j=0;j<n;j++,j%6?0:yield)for(let i=0;i<n;i++){const k=j*n+i,h=m.H[k];','for(let j=max(0,J0);j<=min(n-1,J1);j++)for(let i=max(0,I0);i<=min(n-1,I1);i++){const k=j*n+i,h=m.H[k];');
troca('faz=function*(pa,face){','faz=(F,U0,U1,W0,W1)=>{const pa=1,face=.04,');t=t.replace('const pa=1,face=.04,const ','const pa=1,face=.04,');
troca('for(let j=0;j<n-1;j+=pa,j%6?0:yield)for(let i=0;i<n-1;i+=pa){','for(let j=max(0,W0);j<min(n-1,W1);j++)for(let i=max(0,U0);i<min(n-1,U1);i++){if(F[j*(n-1)+i])continue;');
troca('const g=geo(pos,nor,col);g.setIndex(ix);','return{pos,nor,col,gv,qe,ix};');t=t.replace(/return\{pos,nor,col,gv,qe,ix\};[^\n]*return g\};/,'return{pos,nor,col,gv,qe,ix}};');
fs.writeFileSync(sai,s+'\n'+t+' return{CO,NO,GV,faz}}\n');
