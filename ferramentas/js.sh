#!/bin/bash
# tira do jogo do navegador (ramo main) o código que o motor do aplicativo roda. Rodar de novo quando a main mudar estas partes
GD=$(cd "$(dirname "$0")/.."&&pwd);J=${JOGO_DIR:-/home/claude/ilhas-a-deriva}/public;M=${MOTOR:-/home/claude/motor};cd $M
cp $J/mundo.js $GD/proj/js/mundo.js;(cat $J/three.min.js;echo;echo 'var T=globalThis.THREE;')>$GD/proj/js/three.js
# FORA: o que base.js põe no lugar (materiais, tela, qualidade). O resto vem junto com tudo de que depende
FORA=T,QL,Mundo,R,MOVEL,JUNTA,PLACA,AA,cv,'$',le,mS,mTo,mD,mSI,ESPL,MODELO_HORTA,mClaro,soAqui,U,uT,uAce JOGO=$J/jogo.js node tira.js $GD/proj/js/jogo.js larPassos telhaPassos sombraCasa folhaG doAndar novoK \
 casaGeo casaPassos lugares clarao luzCo LUZC hortaP cercaP3 porteiraN yCo nvPar torre torreQP CAISES faseC meiosH forja qN ruido LADO duroCais ALAPO moldeGP filhoteP peleB TEG FAMG COLEIRA itemP dentroCN portaG GG GGF fatiaG tudo CLAROS CASAS MOVC \
 moldeJP enxugaJ nauP canP tampaG nauLuz cabinaP poraoP luzN lemeK moveisC
# as poses dos bichos, sozinhas: rodam em outro motor, em toda a partida (js/bichos.js)
NAO=V,S,cam,document,R,window FORA=T,QL,Mundo,R,MOVEL,PL,PAR,GD,S,U,uT,solta,estado,SOM,cam,VIZ,SPA,jg,GADO,CG,V,G,P,M4,QT,EU,rr,sem,junta,galho JOGO=$J/jogo.js node tira.js $GD/proj/js/pose.js poseG cedeG pernasG TEG FAMG
(cat $J/horta.js $J/muralha.js;echo)>$GD/proj/js/horta.js
# quanto cada planta demora e quanto cada canteiro acelera: o aplicativo acha a fase dela sem chamar o motor
node -e "const M=require('$J/mundo.js'),T={},r={};for(const k in M.PLANTA)T[k]=M.PLANTA[k].T;for(const k in M.COISAS)if(M.COISAS[k].rap)r[k]=M.COISAS[k].rap;require('fs').writeFileSync('$GD/proj/g/plantas.json',JSON.stringify({T,rap:r,cais:[...Array(M.NV_CAIS-1)].map((_,i)=>M.OBRAS['cais'+(i+2)].m)}))"
node "$(dirname "$0")/marcas.js"
