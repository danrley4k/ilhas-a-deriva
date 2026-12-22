# Ilhas à Deriva

Jogo 3D de sobrevivência e extração no navegador: monte uma jangada, navegue até outras ilhas, saqueie e volte antes de a maré cobrir tudo.

**Jogar:** https://216-128-172-27.sslip.io

## Rodar no computador

```
node server.js
```

Abra http://localhost:3000 em duas abas para ver dois jogadores no mesmo mar.

## O que tem aqui

- `public/index.html`: o jogo inteiro (Three.js r160 em `public/three.min.js`)
- `server.js`: entrega a página e repassa a posição dos jogadores por WebSocket, até 8 por mar
- `implantar/instala.sh`: prepara um Ubuntu 24.04 novo, com HTTPS e atualização automática a partir deste repositório
- `/saude`: mostra a versão no ar e quantos estão jogando

Cada envio para a branch `main` vai para o servidor em cerca de um minuto.
