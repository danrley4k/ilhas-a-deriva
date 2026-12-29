Testes das casas (feitos para /tmp; ajustar os caminhos).
- casa.sh PORTA: servidor local que guarda as contas. faz.js ARQUIVO_DA_CONTA LARG FUNDO ANDARES NIVEL: põe uma casa pronta na conta (com o servidor parado).
- casos.js e casos.gd: compara lar.gd com as contas do jogo original.
- par.sh NOME QUALIDADE X Z CAMERA HORA: a mesma cena no Godot e no navegador (nav.js), uma foto em cima da outra.
- rota.sh "x,z;x,z": anda por dentro da casa e diz onde parou, a altura, a porta e a câmera.
- mob.js ARQ: enche a ilha de uma conta de teste de móveis, obras, plantas e muralha (MURO=0 sem muralha). O servidor tem de estar parado.
- pier.sh LxA: anda contra os postes, as cordas, a muralha, o portão e as cercas. teclado.sh LxA: abre a conversa e escreve com toque de dedo. vivo.sh LxA: muda coisas, muralha e qualidade com o jogo andando. peso.sh LxA: quanto cada parte custa em triângulos e chamadas (Q=0 a 3, PT=porta).
- morre.sh LxA: sete animais andando, correndo, feridos e caindo. cpug.sh LxA: quanto os animais custam na linha principal. raio.py: quantas faces da sombra da casa a luz atravessa em cada ponto (para achar furo).
