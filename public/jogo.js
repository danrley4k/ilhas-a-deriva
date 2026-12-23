// Ilhas à Deriva: o jogo que roda no navegador. As regras do mundo estão em mundo.js; quem decide o que acontece é o servidor.
// contorno escuro, luz em cima à esquerda e as cores da moldura de madeira
const ICO={
atualiza:'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#2a1508" stroke-width="5"><path d="M4 11a8 8 0 0113.500-5.300L20 8"/><path d="M20 13a8 8 0 01-13.500 5.300L4 16"/></g><path stroke="#2a1508" stroke-width="5" d="M20.300 3.500V8.300h-4.800M3.700 20.500v-4.800h4.800"/><g stroke="#4fb8e8" stroke-width="2.500"><path d="M4 11a8 8 0 0113.500-5.300L20 8"/><path d="M20.300 3.500V8.300h-4.800"/></g><g stroke="#ffd23f" stroke-width="2.500"><path d="M20 13a8 8 0 01-13.500 5.300L4 16"/><path d="M3.700 20.500v-4.800h4.800"/></g></g>',
trofeu:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="none" stroke="#2a1508" stroke-width="3.400" d="M7 5H3.500c0 4 1.500 6 4.500 6.500M17 5h3.500c0 4-1.500 6-4.500 6.500"/><path fill="none" stroke="#f0b429" stroke-width="1.500" d="M7 5H3.500c0 4 1.500 6 4.500 6.500M17 5h3.500c0 4-1.500 6-4.500 6.500"/><path fill="#ffcf45" d="M6.500 3h11v6c0 3.500-2.400 6-5.500 6s-5.500-2.500-5.500-6z"/><path fill="#fff0b8" stroke="none" d="M8.200 4.200h2v5c0 1.500.4 2.800 1 3.800-2-.6-3-2.300-3-4.300z"/><path fill="#e09a2b" d="M10.500 15h3l.6 3h-4.200z"/><path fill="#8a5a2b" d="M7 18h10v3H7z"/></g>',
relogio:'<g stroke="#2a1508" stroke-width="1.2"><circle cx="12" cy="12" r="9" fill="#d9a441"/><circle cx="12" cy="12" r="6.800" fill="#fff6dd"/><path d="M12 7.500V12l3 2.200" fill="none" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/></g>',
caveira:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#f4ead2" d="M12 3c5 0 8.500 3.300 8.500 7.700 0 2.600-1.200 4.500-3 5.700V20h-11v-3.600c-1.800-1.200-3-3.100-3-5.700C3.500 6.300 7 3 12 3z"/><circle cx="8.600" cy="11" r="2.300" fill="#2a1508"/><circle cx="15.400" cy="11" r="2.300" fill="#2a1508"/><path fill="#2a1508" d="M12 13.300l1.200 2.200h-2.400z"/><path d="M10 17.500V20M12 17.500V20M14 17.500V20" fill="none"/></g>',
coroa:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#ffcf45" d="M4 18L2.800 7.500 8 11.500 12 4.500l4 7 5.200-4L20 18z"/><path fill="#e09a2b" d="M4 18h16v3H4z"/><circle cx="12" cy="14.500" r="1.600" fill="#e5442f"/></g>',
duelo:'<g stroke="#2a1508" stroke-width="1.1" stroke-linejoin="round"><path fill="#dfe6ea" d="M4 3l3 .8 10 10.200-2 2L4.800 6z"/><path fill="#b9c6cd" d="M20 3l-3 .8L7 14l2 2L19.200 6z"/><path fill="#e09a2b" d="M15.500 17.300l3-3 1.300 1.300-1.500 1.500 2.700 2.700-1.700 1.700-2.700-2.700-1.200 1.200zM8.500 17.300l-3-3-1.300 1.300 1.500 1.500L3 19.800l1.700 1.700 2.700-2.700 1.200 1.200z"/></g>',
nivelI:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#ffd23f" d="M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.200l-5.700 3.200 1.200-6.400L2.800 9.500l6.400-.8z"/><path fill="#fff3c4" stroke="none" d="M12 5.500l1.800 3.900-1.800 4.900z"/></g>',
saque:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#b98552" d="M9 7.500h6c3.500 2.500 5.500 6 5.500 9 0 3-2.500 4.500-8.500 4.500s-8.500-1.500-8.500-4.500c0-3 2-6.500 5.500-9z"/><path fill="#d6a56f" d="M8 3.500l2 1.200 2-1.200 2 1.200 2-1.200-1.500 4h-5z"/><circle cx="12" cy="14.800" r="3" fill="#ffcf45"/></g>',
ferro:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#8a8480" d="M2.500 17L5.500 8 12.500 3.500l7.500 5L21.500 17 14 21H6z"/></g><path fill="#aaa39c" d="M6 8.300l6.300-4 1.200 5.600-5.500 2.600z"/><g stroke="#2a1508" stroke-width=".9" stroke-linejoin="round"><path fill="#c0683a" d="M8 13l3-1.500 2 2.300-2.200 2.700-3-.8zM14.500 10l3 .6.600 2.700-2.700 1-1.800-2zM13 17l2.500-1.300 1.800 1.600-1.700 1.900-2.300-.4z"/></g><path fill="#eaa06d" d="M8.900 13.300l1.800-.9.7.9-1.600 1zM15 10.700l1.500.3.1.9-1.300.2z"/>',ouro:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#7f8488" d="M2.500 17L5.500 8 12.500 3.500l7.500 5L21.500 17 14 21H6z"/></g><path fill="#a4aaad" d="M6 8.300l6.300-4 1.200 5.600-5.500 2.600z"/><g stroke="#2a1508" stroke-width=".9" stroke-linejoin="round"><path fill="#f2b52e" d="M8 13l3-1.500 2 2.300-2.200 2.700-3-.8zM14.500 10l3 .6.600 2.700-2.700 1-1.800-2zM13 17l2.500-1.300 1.800 1.600-1.700 1.900-2.300-.4z"/></g><path fill="#ffe48c" d="M8.900 13.300l1.800-.9.7.9-1.600 1zM15 10.700l1.500.3.1.9-1.300.2z"/>',obsidiana:'<g stroke="#140b1c" stroke-width="1.2" stroke-linejoin="round"><path fill="#3a2a4d" d="M3 19L7 7l5-4.500 4 3.500 5 11-5 4.500H8z"/></g><path fill="#6d5394" d="M7.300 7.500l4.500-4 .8 8-3.400 6.500z"/><path fill="#8f74bd" d="M12.300 4l3.200 2.800.7 6-3.200-1.500z"/><path fill="none" stroke="#d9c8f5" stroke-width="1" stroke-linecap="round" d="M9.200 7.800l1.700-1.700M13.700 7l.6 2.600"/>',forja:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#8d8a86" d="M3 21V11l3-3V3h5v5h7l3 3v10z"/><path fill="#2a1712" d="M8 21v-4a4 4 0 0 1 8 0v4z"/></g><path fill="#ff8a2e" d="M9.500 21c-.5-2.500 1-3 1.500-5 1.500 1 1.300 2 1.700 2.500.5-.4.600-.9.600-1.400 1.500 1.300 1.700 2.600 1.200 3.900z"/><path fill="#ffe08a" d="M11 21c-.2-1.200.6-1.600.9-2.600.9.800 1.300 1.700 1 2.600z"/>',espada:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#cfdbe2" d="M21.500 2.500l-1 4.500L9.500 17l-2.500-2.500L17 3.500z"/><path fill="#d9a441" d="M4.500 12.500l7 7-1.700 1.500-6.800-6.800z"/><path fill="#8a5630" d="M5.300 16.500l2.200 2.200-3 3-2.200-2.200z"/></g><path stroke="#f6fbfd" stroke-width="1.200" stroke-linecap="round" d="M19.500 4.300L9.500 14.300"/>',escudo:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round"><path fill="#9c6a3c" d="M12 2.500l8.500 2.700v6.300c0 5-3.500 8.300-8.500 10.200-5-1.900-8.500-5.200-8.500-10.200V5.200z"/><path fill="#c9d5dc" d="M10.700 3v18l1.300.6 1.300-.6V3L12 2.500zM3.600 10h16.800v2.600H3.600z"/><circle cx="12" cy="11.300" r="2.600" fill="#e8eff3"/></g>',armadura:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#9fb0ba" d="M5.500 3.500l3-1 3.500 2.500 3.500-2.500 3 1 3 4.500-3.500 2.500v10.500h-12V10.500L2.500 8z"/></g><path fill="#c8d5dc" d="M7.200 9.500L12 11.500v8H7.200z"/><path fill="none" stroke="#5b6b75" stroke-width="1.100" stroke-linecap="round" d="M12 6v14M7 14.500h10M7 17.500h10"/>',armadura2:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#4a3763" d="M5.500 3.500l3-1 3.500 2.500 3.500-2.500 3 1 3 4.500-3.500 2.500v10.500h-12V10.500L2.500 8z"/></g><path fill="#6d5394" d="M7.200 9.500L12 11.500v8H7.200z"/><path fill="none" stroke="#1d1229" stroke-width="1.100" stroke-linecap="round" d="M12 6v14M7 14.500h10M7 17.500h10"/>',espada2:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round"><path fill="#4a3763" d="M21.500 2.500l-1 4.500L9.500 17l-2.500-2.500L17 3.500z"/><path fill="#d9a441" d="M4.500 12.500l7 7-1.700 1.500-6.800-6.800z"/><path fill="#8a5630" d="M5.300 16.500l2.200 2.200-3 3-2.200-2.200z"/></g><path stroke="#b79be6" stroke-width="1.200" stroke-linecap="round" d="M19.500 4.300L9.500 14.300"/>',
mover:'<path fill="none" stroke="#fff1d2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M12 3v18M3 12h18M9 5.600L12 2.600l3 3M9 18.400l3 3 3-3M5.600 9l-3 3 3 3M18.400 9l3 3-3 3"/>',
// botões e telas
pessoa:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#2fa7a5" d="M3.200 22.400c.3-4.600 2.900-6.600 8.800-6.600s8.500 2 8.800 6.600z"/><path fill="#f0693f" d="M8.200 15.900h7.600L12 20.200z"/><path fill="#dfa06a" d="M7.300 8.600h9.400v3.600a4.700 4.700 0 01-9.400 0z"/><path fill="#f3d592" d="M7.600 7.200c0-3.700 1.600-5.600 4.400-5.600s4.400 1.900 4.400 5.600z"/><path fill="#f0693f" stroke-width="1" d="M7.500 6.200c2.900.9 6.100.9 9 0l.2 2H7.300z"/><path fill="#f3d592" d="M1.600 9.300c0-1.500 4.600-2.400 10.400-2.400s10.400.9 10.400 2.400-4.600 1.500-10.400 1.500S1.600 10.800 1.600 9.300z"/></g><path fill="none" stroke="#fff3cf" stroke-width="1" stroke-linecap="round" d="M9.300 4.600c.3-.9.800-1.300 1.500-1.500M4.200 9c1.200-.4 2.600-.6 4-.7"/>',
nuvemG:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#f4fbff" d="M6.600 18.300a4.700 4.700 0 01-.7-9.300 6.300 6.300 0 0112.100-.9 5.100 5.100 0 01-.4 10.200z"/><path fill="#ff7a4a" d="M12 9.200l4.600 5h-2.700v7.300h-3.800v-7.300H7.400z"/></g><path fill="none" stroke="#bfe0ee" stroke-width="1.200" stroke-linecap="round" d="M4 15.200c.5.900 1.300 1.400 2.300 1.500M17.900 16.700c1-.1 1.800-.5 2.300-1.300"/><path fill="none" stroke="#ffd0b8" stroke-width="1" stroke-linecap="round" d="M11.300 11.700v7.900"/>',
trocar:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#ff7a4a" d="M3.200 11.200c.3-4.700 3.800-7.900 8.600-7.900 2.300 0 4.300.8 5.800 2.200l1.900-1.900.9 7-7-.8 1.900-1.900a5.200 5.200 0 00-3.500-1.300c-2.800 0-4.700 1.800-5 4.600z"/><path fill="#38b9b6" d="M20.800 12.800c-.3 4.700-3.800 7.900-8.600 7.900-2.300 0-4.300-.8-5.800-2.200l-1.900 1.900-.9-7 7 .8-1.900 1.900a5.200 5.200 0 003.500 1.300c2.800 0 4.700-1.800 5-4.600z"/></g>',
ajuda:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#e9c98a" d="M3.300 5.200c0-1.700 1.100-2.700 2.700-2.700h12.500c-1.300.5-1.900 1.400-1.900 2.800v14.200c0 1.300.7 2 1.700 2H6.500c-2 0-3-1.100-3-2.700z"/><path fill="#fff1cf" d="M5.700 5.300c0-1.700.8-2.800 2.200-2.800h11c1.600 0 2.500 1 2.500 2.500v1.600h-3v12.600c0 1.500-.9 2.300-2.200 2.300H8c-1.500 0-2.300-.9-2.300-2.400z"/></g><path fill="none" stroke="#e0512a" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" d="M9.500 9.300c0-1.700 1.100-2.800 2.700-2.800s2.700 1 2.700 2.500c0 2.200-2.700 2.400-2.700 4.800"/><circle cx="12.200" cy="17.500" r="1.550" fill="#e0512a"/>',
voltar:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#ffd684" d="M11 3.300v5h9.200c.7 0 1.200.5 1.200 1.200v5c0 .7-.5 1.200-1.200 1.200H11v5L2.500 12z"/></g><path fill="none" stroke="#fff6dc" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round" d="M9.500 6.600L5 11.500M12.300 9.800h7"/>',
dado:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff6e2" d="M12 1.900l9 4.500L12 11 3 6.400z"/><path fill="#ffd9a0" d="M3 6.400L12 11v11.200l-9-4.900z"/><path fill="#f0a35a" d="M21 6.400L12 11v11.200l9-4.900z"/></g><g fill="#e0512a"><ellipse cx="12" cy="6.400" rx="1.900" ry="1.050"/><ellipse cx="5.600" cy="11" rx="1" ry="1.450" transform="rotate(-12 5.600 11)"/><ellipse cx="9.400" cy="17.300" rx="1" ry="1.450" transform="rotate(-12 9.400 17.300)"/></g><g fill="#7c2408"><ellipse cx="14.500" cy="13.700" rx=".95" ry="1.350" transform="rotate(12 14.500 13.700)"/><ellipse cx="16.500" cy="14.300" rx=".95" ry="1.350" transform="rotate(12 16.500 14.300)" opacity="0"/><ellipse cx="18.600" cy="15.500" rx=".95" ry="1.350" transform="rotate(12 18.600 15.500)"/></g>',
onda:'<path fill="#3fb8d0" stroke="#2a1508" stroke-width="1.300" stroke-linejoin="round" d="M1.500 20.500V15C2.600 7.500 8.200 2.900 14.700 3.100c4.300.2 7.200 2.700 7.700 5.900-2-1.600-4.200-1.700-5.500-.6-1.600 1.400-1.200 3.900.8 5.200 1.300.9 3 1.100 4.800.7v6.200z"/><path fill="none" stroke="#f2ffff" stroke-width="1.900" stroke-linecap="round" d="M4 13.400C5.600 8.300 9.600 5.200 14.500 5.200c2 0 3.600.5 4.800 1.400"/><path fill="none" stroke="#a9ecf2" stroke-width="1.300" stroke-linecap="round" d="M4.200 18.300c2.600-1.300 4.600-1.300 7 0s4.500 1.300 7.300.2M7.300 13.700c.6-1.900 1.900-3.500 3.700-4.400"/>',
amigos:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0693f" d="M12.500 20.500c.3-4 1.900-5.600 5-5.600s4.900 1.600 5.200 5.600z"/><path fill="#e8ae78" d="M14.200 8.200h6.600v3.100a3.300 3.300 0 01-6.600 0z"/><path fill="#5a3619" d="M13.900 9.300c-.4-3.200 1-5 3.600-5s4 1.800 3.600 5c-2.200-1.200-5-1.200-7.200 0z"/><path fill="#2fa7a5" d="M1.300 21.700c.3-4.700 2.500-6.500 6.900-6.500s6.600 1.800 6.900 6.500z"/><path fill="#dfa06a" d="M4.400 8.300h7.600v3.500a3.800 3.800 0 01-7.600 0z"/><path fill="#f3d592" d="M4.800 6.900c0-2.900 1.200-4.300 3.400-4.300s3.400 1.400 3.400 4.300z"/><path fill="#f3d592" d="M1.200 8.300c0-1.100 3-1.700 7-1.700s7 .6 7 1.700-3 1.100-7 1.100-7 0-7-1.100z"/></g>',
enviar:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff1cf" d="M2.200 11.200L21.800 2.600l-5.600 18.200-5.200-5.400z"/><path fill="#ffb27a" d="M21.800 2.600L11 15.400l-.6 5.800-2.300-7.500z"/></g><path fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" d="M5.500 11.400l8-3.500"/>',
engrenagem:'<path fill="#c3d0d9" stroke="#2a1508" stroke-width="1.300" stroke-linejoin="round" d="M18.97 9.84L22.21 10.04L22.21 13.96L18.97 14.16L18.46 15.41L20.61 17.83L17.83 20.61L15.41 18.46L14.16 18.97L13.96 22.21L10.04 22.21L9.84 18.97L8.59 18.46L6.17 20.61L3.39 17.83L5.54 15.41L5.03 14.16L1.79 13.96L1.79 10.04L5.03 9.84L5.54 8.59L3.39 6.17L6.17 3.39L8.59 5.54L9.84 5.03L10.04 1.79L13.96 1.79L14.16 5.03L15.41 5.54L17.83 3.39L20.61 6.17L18.46 8.59z"/><circle cx="12" cy="12" r="5.200" fill="#8797a4"/><circle cx="12" cy="12" r="3" fill="#ffcf4a" stroke="#2a1508" stroke-width="1.300"/><path fill="none" stroke="#f4fafc" stroke-width="1.200" stroke-linecap="round" d="M6.600 9.200a6 6 0 013-2.700"/>',
conversa:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#38b9b6" d="M11.500 8.500h8.300c1.500 0 2.600 1 2.600 2.500v5.400c0 1.500-1.100 2.500-2.600 2.500v3.300l-3.900-3.300h-4.400z"/><path fill="#fff1cf" d="M4.400 2h10.300c1.700 0 2.900 1.200 2.900 2.800v6.300c0 1.600-1.200 2.800-2.900 2.800H9.300l-4.700 4v-4c-1.700 0-3-1.200-3-2.800V4.800C1.600 3.200 2.700 2 4.400 2z"/></g><g fill="#e0512a"><circle cx="5.800" cy="8" r="1.350"/><circle cx="9.600" cy="8" r="1.350"/><circle cx="13.400" cy="8" r="1.350"/></g>',
soco:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#e8ae78" d="M4.700 9.300c0-1.500 1-2.300 2.200-2.300.2-1.500 1.100-2.300 2.400-2.300.9 0 1.700.4 2.100 1.100.4-.7 1.200-1.100 2.100-1.100 1.100 0 2 .7 2.200 1.700 1.900-.3 3.200.8 3.200 2.600v4.400c0 3.800-2.200 6.300-6.300 6.300h-1.900c-3.700 0-6-2.100-6-5.600z"/><path fill="#f3c594" d="M4.700 12.300c0-1.500 1.100-2.300 2.600-2.300h5.300c1.500 0 2.400.9 2.400 2.100s-.9 2.100-2.300 2.100H9.900"/><path fill="none" d="M9.200 7.200V10M12.400 7.200V10M15.700 7.800v2.700"/></g><path fill="none" stroke="#ffd98a" stroke-width="1.700" stroke-linecap="round" d="M19.800 4.300l1.900-1.900M21 7.900l2-.5M16.700 2.900l.5-2"/>',
pular:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#ff7a4a" d="M17.700 2.200l4.700 5h-2.700v5.900h-4V7.200H13z"/><path fill="#a9713f" d="M4 5.300h7.300v7.600c1 1.500 3.300 1.900 5.300 2.600 1.700.6 2.500 1.700 2.500 3.300v.8H4.300c-.6-1.700-.8-3.300-.6-5z"/><path fill="#5a3619" d="M4.200 19.200h15v1.300c0 .6-.4 1-1 1H5.100c-.6 0-1-.4-1-1z"/><path fill="#e3c48a" d="M3.300 3.300h8.800v3.300H3.300z"/></g><path fill="none" stroke="#e8d6a0" stroke-width="1.300" stroke-linecap="round" d="M8.300 10.200h2.700M8.500 12.900h3"/>',
fechar:'<g stroke="#2a1508" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path fill="#ff7a4a" d="M5.200 2.800L12 9.500l6.800-6.700 2.400 2.400L14.500 12l6.700 6.800-2.400 2.400L12 14.500l-6.800 6.700-2.400-2.400L9.500 12 2.800 5.200z"/></g><path fill="none" stroke="#ffd0b8" stroke-width="1.100" stroke-linecap="round" d="M5.200 5.100l4 4M18.800 5.100l-3 3"/>',
certo:'<g stroke="#2a1508" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path fill="#8fe06a" d="M2.600 12.600l3-3 4.200 4.100 8.700-9 2.900 3L9.900 19.700z"/></g><path fill="none" stroke="#dcffc4" stroke-width="1.100" stroke-linecap="round" d="M5.600 11.600l4.200 4.200 8.500-8.800"/>',
mesa:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#8a5a34" d="M3.500 12.500h3.600V21H3.500zM16.900 12.500h3.600V21h-3.600z"/><path fill="#a9713f" d="M7.100 15.300h9.800v2.400H7.100z"/><path fill="#d9a466" d="M1.800 9.300h20.400v3.700H1.800z"/><path fill="#c6d2d9" d="M12.300 3.200h6.200l1.700 2.600h-7.900z"/><path fill="#b9793f" d="M14.300 5.800h2.500v3.500h-2.500z"/><path fill="#97a2a8" d="M4 6.700l1.900-1.400L8.700 7l-.6 2.300H4.400z"/></g><path fill="none" stroke="#ffe0ae" stroke-width="1.100" stroke-linecap="round" d="M3.500 10.600h9M15.500 10.600h2"/>',
fogueira:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0562f" d="M12.300 1.500c.6 3.300 5.900 5 5.900 10.300 0 3.600-2.600 5.900-6.200 5.900s-6.200-2.300-6.200-5.700c0-2.500 1.300-3.900 2.300-5.100.3 1.300.9 2 1.700 2.400-.2-3 .6-5.900 2.500-7.800z"/><path fill="#ffc64a" stroke-width="0" d="M12.300 8.600c.3 1.800 2.700 2.900 2.700 5.300 0 1.900-1.300 3-3 3s-3-1.100-3-2.900c0-1.200.6-1.900 1.100-2.500.3.700.6 1 1 1.100-.1-1.500.3-2.900 1.200-4z"/><path fill="#a9713f" d="M2.900 17.300l1.200-2 17 5.100-1.200 2.100z"/><path fill="#c98d53" d="M21.100 17.300l-1.200-2-17 5.100 1.200 2.100z"/></g><path fill="none" stroke="#f0c08a" stroke-width="1" stroke-linecap="round" d="M5.400 20.700l10.500-3.200"/>',
chuva:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#a9713f" d="M4 11.300h16l-1.700 10.200H5.700z"/><path fill="#3fa3e0" d="M4 11.300c0-1.300 3.600-2.200 8-2.200s8 .9 8 2.200-3.600 2.200-8 2.200-8-.9-8-2.200z"/><path fill="#6d4526" d="M4.700 15.700c4.300 1.500 10.300 1.500 14.600 0l-.35 2.100c-4.200 1.400-9.700 1.400-13.900 0z"/><path fill="#5fc0f2" stroke-width="1.100" d="M12 1.200c1.300 1.600 1.900 2.600 1.900 3.500a1.900 1.900 0 01-3.800 0c0-.9.6-1.900 1.900-3.500zM6 2.800c1 1.300 1.500 2.100 1.500 2.800a1.500 1.500 0 01-3 0c0-.7.5-1.500 1.500-2.800zM18 2.800c1 1.300 1.500 2.100 1.500 2.800a1.500 1.500 0 01-3 0c0-.7.5-1.500 1.500-2.800z"/></g><path fill="none" stroke="#cdeeff" stroke-width="1.100" stroke-linecap="round" d="M7 11.100c1.300-.5 2.800-.7 4.400-.7"/>',
casco:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#a9713f" d="M1.700 9.500h20.600c-.7 6.600-3.800 10.900-8 10.900H9.700c-4.200 0-7.300-4.300-8-10.900z"/><path fill="#d9a466" d="M1.200 6.600h21.600v3.200H1.200z"/><path fill="#8d9ba6" d="M5.600 6.600h3.100l.6 13.700c-1.200-.1-2.200-.6-3-1.500zM15.300 6.600h3.100l-.7 12.200c-.8.900-1.800 1.400-3 1.500z"/></g><g fill="#eef4f7"><circle cx="7.200" cy="8.300" r=".9"/><circle cx="16.900" cy="8.300" r=".9"/><circle cx="7.600" cy="13" r=".9"/><circle cx="16.500" cy="13" r=".9"/><circle cx="8" cy="17" r=".8"/><circle cx="16.100" cy="17" r=".8"/></g><path stroke="#6d4526" stroke-width="1.100" stroke-linecap="round" d="M10.700 13.300h2.700M10.900 16.600h2.300M2.900 13.300h1.600M19.700 13.300h1.500"/>',
leme:'<path stroke="#2a1508" stroke-width="4.400" stroke-linecap="round" d="M12 2v20M2 12h20M4.900 4.900l14.200 14.200M19.100 4.900L4.900 19.100"/><path stroke="#c98d53" stroke-width="2.100" stroke-linecap="round" d="M12 2v20M2 12h20M4.900 4.900l14.200 14.200M19.100 4.900L4.900 19.100"/><circle cx="12" cy="12" r="6.600" fill="none" stroke="#2a1508" stroke-width="4.800"/><circle cx="12" cy="12" r="6.600" fill="none" stroke="#a9713f" stroke-width="2.400"/><path fill="none" stroke="#e0ac72" stroke-width="1" stroke-linecap="round" d="M6.400 9.700A6.200 6.200 0 0110 6.300"/><circle cx="12" cy="12" r="2.700" fill="#ffcf4a" stroke="#2a1508" stroke-width="1.300"/>',
farol:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff6e2" d="M8.600 9.500h6.800l1.900 12H6.700z"/><path fill="#e8402f" d="M8.300 12h7.400l.5 3.200H7.800zM7.300 18.300h9.400l.6 3.200H6.700z"/><path fill="#ffd34f" d="M9 5.300h6v4H9z"/><path fill="#8a5a34" d="M7.300 8.600h9.400v1.900H7.300z"/><path fill="#e8402f" d="M12 1.300l4.200 4H7.800z"/></g><path stroke="#ffd34f" stroke-width="1.700" stroke-linecap="round" d="M5.500 6.900L1.800 5.500M5.500 8.700l-3.600 1.300M18.500 6.900l3.700-1.400M18.500 8.700l3.600 1.300"/>',
// itens e peças
arco:'<path fill="none" stroke="#2a1508" stroke-width="5" stroke-linecap="round" d="M5 3.500c10.500.5 15 5 15.500 15.500"/><path fill="none" stroke="#b9793f" stroke-width="2.600" stroke-linecap="round" d="M5 3.500c10.500.5 15 5 15.500 15.500"/><path stroke="#2a1508" stroke-width="2.200" stroke-linecap="round" d="M5 3.500L20.500 19"/><path stroke="#fff2d8" stroke-width="1" stroke-linecap="round" d="M5 3.500L20.500 19"/><path stroke="#2a1508" stroke-width="3.800" stroke-linecap="round" d="M4.500 19.500L18.500 5.500"/><path stroke="#e3c48a" stroke-width="1.700" stroke-linecap="round" d="M4.500 19.500L18.500 5.500"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#c6d2d9" d="M22 2l-1.500 6.500-5-5z"/><path fill="#f0693f" d="M1.500 22.500l1-5.500 2.500-1.500 3.500 3.500-1.500 2.500z"/></g>',
flecha:'<path stroke="#2a1508" stroke-width="4.200" stroke-linecap="round" d="M4.500 19.500L18 6"/><path stroke="#e3c48a" stroke-width="2" stroke-linecap="round" d="M4.500 19.500L18 6"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#c6d2d9" d="M22.500 1.500l-2 8-6-6z"/><path fill="#f0693f" d="M1.500 22.500L3 15.500l3-2.500 5 5-2.500 3z"/></g><path stroke="#ffb39a" stroke-width="1.100" stroke-linecap="round" d="M4.500 17l1.300-1.300"/><path stroke="#eef5f8" stroke-width="1.100" stroke-linecap="round" d="M17 4.200l3.500-1.300"/>',
piso:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#d9ae74" d="M12 4l10.500 5.600L12 15.200 1.500 9.600z"/><path fill="#8a5a30" d="M1.500 9.600L12 15.200v5L1.500 14.600z"/><path fill="#b07a45" d="M22.500 9.600L12 15.200v5l10.500-5.600z"/></g><path stroke="#9a6a3c" stroke-width="1" d="M5 7.800l10.500 5.600M8.500 5.900L19 11.500"/><path stroke="#f3d6a4" stroke-width="1" stroke-linecap="round" d="M4 9l7.600-4"/>',
parede:'<path fill="#c68f58" d="M4 5h16v14H4z"/><path fill="#b37c48" d="M8 5h4v14H8zM16 5h4v14h-4z"/><path stroke="#6b4426" d="M8 6v12M12 6v12M16 6v12"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="none" d="M4 5h16v14H4z"/><path fill="#8a5a34" d="M2.500 3h19v3.400h-19zM2.500 17.600h19V21h-19z"/></g><path stroke="#c4935d" stroke-linecap="round" d="M4 4.100h15M4 18.700h15"/>',
porta:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#c68f58" d="M2.500 4h19v17h-19z"/><path fill="#3a1f0e" d="M8 8h8v13H8z"/><path fill="#3f9d96" d="M3.800 8.200H8V21H3.800zM16 8.200h4.200V21H16z"/><path fill="#8a5a34" d="M2.500 3h19v3.200h-19z"/></g><path stroke="#e9d9b4" stroke-width="1.300" d="M4.500 11h2.900M4.500 18h2.900M16.700 11h2.900M16.700 18h2.900"/><path fill="#ffcf6b" stroke="#2a1508" stroke-width=".8" d="M10.700 5h2.600v3.200h-2.600z"/>',
janela:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#c68f58" d="M2.500 3h19v18h-19z"/><path fill="#8fd6ea" d="M7.500 6.500h9v9h-9z"/><path fill="#3f9d96" d="M3.500 6h4v10h-4zM16.500 6h4v10h-4z"/><path fill="#8a5a34" d="M6.500 15.500h11V18h-11z"/></g><path stroke="#5b3920" stroke-width="1.300" d="M12 6.500v9M7.500 11h9"/><path stroke="#2c7772" d="M4.200 8.500h2.600M4.200 11h2.600M4.200 13.500h2.600M17.200 8.500h2.600M17.200 11h2.600M17.200 13.500h2.600"/><path stroke="#fff" stroke-width="1.100" stroke-linecap="round" opacity=".8" d="M8.700 9.500l1.700-1.700"/>',
telhado:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#a87646" d="M5 13h14v8H5z"/><path fill="#3a1f0e" d="M10 15h4v6h-4z"/><path fill="#d3a552" d="M12 7L1 14.500l1.700 2 1.900-1 1.700 1.300 1.900-1.300 1.900 1.300 1.900-1.300 1.900 1.300 1.900-1.300 1.900 1.300 1.700-1.300 1.900 1L23 14.500z"/><path fill="#e9c678" d="M12 2.500L4.500 9.800l1.700 1.400 1.900-1 1.900 1.200 2-1.200 2 1.200 1.900-1.200 1.900 1 1.700-1.400z"/></g><path stroke="#b5863a" d="M9 7.500l-.8 1.500M12 6v3M15 7.500l.8 1.500M6.500 12.500l-.8 1.700M17.500 12.500l.8 1.700"/>',
lixo:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b9793f" d="M3.200 19.300L13.800 8.700l2.500 2.500L5.700 21.800c-1.700 1.200-3.700-.8-2.500-2.500z"/><path fill="#c6d2d9" d="M10.500 5.500L14 2l8 8-3.500 3.500-3-1-4-4z"/></g><path stroke="#e9f1f4" stroke-linecap="round" d="M13.800 4l5.500 5.500"/><path stroke="#fff" stroke-width="4.200" stroke-linecap="round" d="M3 3l6 6M9 3L3 9"/><path stroke="#e5442f" stroke-width="2.600" stroke-linecap="round" d="M3 3l6 6M9 3L3 9"/>',
mao:'<path fill="#f3c08c" stroke="#2a1508" stroke-width="1.200" stroke-linejoin="round" d="M7 12.500V6.500a1.600 1.600 0 013.200 0V11V4.500a1.600 1.600 0 013.200 0V11V5.700a1.600 1.600 0 013.200 0V12V8.700a1.500 1.500 0 013 0V15c0 4-2.700 7-6.700 7-3.400 0-5.100-1.600-6.700-4.600L3.600 13.200c-.8-1.600 1.300-2.800 2.400-1.500z"/><path stroke="#ffe3c0" stroke-width="1.100" stroke-linecap="round" d="M8.300 6.800v3M11.500 4.900v3M14.700 6.100v3"/><path fill="none" stroke="#c98a55" stroke-width="1.100" stroke-linecap="round" d="M9.500 17c2-2.200 5-2.600 7.500-1.800"/>',
lanca:'<path stroke="#2a1508" stroke-width="4.200" stroke-linecap="round" d="M3 21L15.500 8.500"/><path stroke="#b9793f" stroke-width="2" stroke-linecap="round" d="M3 21L15.500 8.500"/><path stroke="#e0ab70" stroke-width=".9" stroke-linecap="round" d="M3.500 19.800l9.300-9.300"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b4c3cb" d="M22.500 1.500l-1.700 7.300-5.300 3.700-4-4 3.700-5.300z"/><path fill="#e8d6a0" d="M12.300 7.600l4.100 4.100-2.600 2.600-4.100-4.100z"/><path fill="#f0693f" d="M9.200 13.300l1.500 1.500-1.300 4.700-1.700-1.700-2-.2z"/></g><path fill="#eef5f8" d="M21.500 2.500l-6 1.700-2.700 4 2.600.7z"/><path stroke="#a88f58" stroke-width=".9" stroke-linecap="round" d="M11.500 8.900l3.600 3.600M10.700 10l3.300 3.300"/>',
tabua:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#a8713f" d="M1.500 17.200L15 9.400l6.500 3.300v2.900L8 23.200l-6.500-3.200z"/><path fill="#d9ae74" d="M1.500 17.200L15 9.400l6.500 3.300L8 20.400z"/><path fill="#96622f" d="M2.500 9.700L16 1.900l6.500 3.300v2.900L9 15.700l-6.500-3.200z"/><path fill="#c68f58" d="M2.500 9.700L16 1.900l6.500 3.300L9 12.900z"/></g><path stroke="#9a6a3c" stroke-width="1" stroke-linecap="round" d="M6 9.900l9.500-5.500M9.300 11.200l9-5.200M12 7.900l2.500-1.400M6.800 18.600l6-3.400"/><path stroke="#f3d6a4" stroke-width="1" stroke-linecap="round" d="M4.300 9.400L15.500 2.900"/><path fill="#5a3619" d="M5.300 10.200a.75.55 0 111.500 0 .75.55 0 01-1.500 0zM18.200 5.700a.75.55 0 111.500 0 .75.55 0 01-1.500 0zM17.200 13.200a.75.55 0 111.500 0 .75.55 0 01-1.500 0z"/>',
pano:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff2d8" d="M6.500 7.500h14v12.300c-1.500 1.500-3-.6-4.600.3s-3.200 1.300-4.800.1-3-.9-4.600.4z"/></g><path fill="#f0693f" d="M7.100 11.700h12.800v3.100H7.100z"/><path fill="none" stroke="#d9c39a" stroke-width="1" stroke-linecap="round" d="M10.700 16.800v2.300M15.300 16.800v2.400"/><path stroke="#c94f29" stroke-width="1" stroke-linecap="round" d="M10.700 12.400v1.700M15.300 12.400v1.700"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0693f" d="M5 2.800h14.300c2 0 3.200 1.500 3.200 3.300s-1.200 3.400-3.200 3.400H5z"/><ellipse cx="5" cy="6.150" rx="3" ry="3.350" fill="#fff2d8"/></g><path fill="none" stroke="#c98a5a" stroke-width="1.100" stroke-linecap="round" d="M5.200 6.300c-.5.500-1.300.1-1.200-.7.100-1.100 1.500-1.400 2.100-.5.700 1.200-.1 2.700-1.400 2.700"/><path stroke="#ffb39a" stroke-width="1.200" stroke-linecap="round" d="M9.500 4.700h8.800"/>',
carne:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#fbe6d4" d="M2.600 13.200C2 7.200 6.800 2.900 12.600 3.100c5.600.2 9.400 3.600 8.900 8.300-.4 3.500-3.100 4.400-4.900 5.600-2 1.400-2.600 4-6.600 3.900-4.500-.1-7-3.700-7.400-7.700z"/><path fill="#e2524f" d="M5.200 13c-.4-4.600 3-7.500 7.200-7.400 4.200.1 7 2.500 6.600 5.800-.3 2.500-2.500 2.800-4.300 4-2 1.400-2.300 3.500-4.900 3.300-2.900-.2-4.400-2.800-4.600-5.700z"/><circle cx="14.300" cy="9.700" r="1.900" fill="#fff4e6"/></g><path fill="none" stroke="#f7a199" stroke-width="1.200" stroke-linecap="round" d="M7.400 12.500c0-2.500 1.400-4 3.200-4.500M8.900 16.200c1.500-.3 2-1.600 3.200-2.600"/>',
assada:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff1dc" d="M9.300 12.600l2.200 2.200-4.300 4.500c.6 1.300-.2 2.800-1.600 2.800-.9 0-1.500-.6-1.600-1.400-.9 0-1.600-.7-1.600-1.600 0-1.400 1.500-2.300 2.700-1.700z"/><path fill="#a9592a" d="M9.600 8.600c1.700-4.600 5.800-6.900 9.300-5.700s4.200 5.300 2.200 9.300-6.900 6.100-10.300 4.900S8.300 12.200 9.600 8.600z"/></g><path fill="none" stroke="#dd9350" stroke-width="1.700" stroke-linecap="round" d="M12.300 8.700c.9-2.300 2.700-3.800 4.700-3.800"/><path stroke="#6b3313" stroke-width="1.300" stroke-linecap="round" d="M12.700 13.700l2.600-1.100M15.500 15.200l2.600-1.300M16.500 9.700l2.500-1.100"/>',
couro:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b97f49" d="M12 2.200c1.500 0 2.100 1.500 3.600 1.800 1.800.4 3.300-1 4.800-.6.9.3 1.300 1.700.5 2.600-1.200 1.300-2.700 1.700-2.700 4 0 2.200.2 3.400 1 4.700.7 1.200 2.300 1.700 2.200 3.200-.1 1.300-1.700 1.900-3.100 1.400s-2.200-.5-3.100.2c-1 .8-1.600 2.500-3.200 2.500s-2.200-1.700-3.200-2.500c-.9-.7-1.700-.7-3.100-.2s-3-.1-3.100-1.400c-.1-1.500 1.500-2 2.200-3.200.8-1.300 1-2.500 1-4.700 0-2.300-1.500-2.700-2.700-4-.8-.9-.4-2.300.5-2.600 1.500-.4 3 1 4.800.6 1.500-.3 2.100-1.800 3.600-1.800z"/></g><path fill="#dcae7a" d="M12 5.500c2.700 0 3.700 1.700 3.700 4.700s.7 6.300-3.700 7.300c-4.400-1-3.700-4.300-3.700-7.300S9.300 5.500 12 5.500z"/><path fill="none" stroke="#8a5a32" stroke-width="1.100" stroke-linecap="round" d="M12 8v6.500M10.200 9.700v3M13.800 9.700v3"/>',
colete:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#8a5630" d="M6.300 2.800l3 1.400L12 8.200l2.700-4 3-1.400 2.800 1.700c-1 2.500-.8 4.400.9 6.400v10.300H2.600V10.900c1.700-2 1.900-3.900.9-6.400z"/><path fill="#b0713f" d="M12 8.200v13H2.600V10.900c1.700-2 1.900-3.900.9-6.400l2.800-1.700 3 1.400z"/><path fill="#6b4225" d="M2.600 14.300h18.800v3H2.600z"/><path fill="#ffcf4a" d="M9.800 13.500h4.400v4.600H9.800z"/></g><path fill="none" stroke="#e0ab70" stroke-width="1" stroke-linecap="round" d="M5.500 5.200c.5 2.300.2 4-1 5.900M12 9.800v2.500"/>',
cantil:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="none" stroke-width="3.4" d="M7 9C4 6 5 3 9 2.500M17 9c3-3 2-6-2-6.500"/><path fill="none" stroke="#e8d6a0" stroke-width="1.600" d="M7 9C4 6 5 3 9 2.500M17 9c3-3 2-6-2-6.500"/><path fill="#e3c48a" d="M9.800 2h4.400v4.200H9.800z"/><circle cx="12" cy="14" r="8.300" fill="#8a5a34"/><path fill="#3aa3dd" d="M4.300 13.500c2.500-1.600 5 1 7.700 0s5.200-1.600 7.700 0A7.700 7.700 0 014.300 13.500z"/></g><path fill="none" stroke="#c98f55" stroke-width="1.500" stroke-linecap="round" d="M7 10.500a6 6 0 013.500-2.500"/>',
corda:'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#2a1508" stroke-width="5.600" d="M4.200 14.500c0 3.900 3.300 6 7.300 6s7.300-2.100 7.300-6"/><path stroke="#c9b083" stroke-width="3.200" d="M4.200 14.500c0 3.900 3.300 6 7.300 6s7.300-2.100 7.300-6"/><ellipse cx="11.500" cy="13.700" rx="7.300" ry="5.200" stroke="#2a1508" stroke-width="5.600"/><ellipse cx="11.500" cy="13.700" rx="7.300" ry="5.200" stroke="#e8d6a0" stroke-width="3.200"/><ellipse cx="11.500" cy="9.800" rx="7.300" ry="5.200" stroke="#2a1508" stroke-width="5.600"/><ellipse cx="11.500" cy="9.800" rx="7.300" ry="5.200" stroke="#f3e2b2" stroke-width="3.200"/><path stroke="#2a1508" stroke-width="5.200" d="M17.500 14c2.600.6 3.900 2.700 3.500 6.500"/><path stroke="#f3e2b2" stroke-width="2.800" d="M17.500 14c2.600.6 3.900 2.700 3.500 6.500"/><path stroke="#a88f58" stroke-width="1" d="M5.200 7l1.600 1.300M8.500 4.900l1 1.500M12.300 4.200l.3 1.700M16 5.300l-.8 1.500M18.800 8.300l-1.800.6M18.500 12l-1.700-.8M14.700 13.900l-.7-1.600M10.300 14.400l.1-1.700M6.300 13l1-1.300M20 16.500l1.800-.8M4.300 16.800l1.300-.9M7.700 19l.6-1.400M12.300 19.700l-.1-1.500"/></g><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0693f" d="M19 19.600h4v2.900h-4z"/></g>',
bau:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#a86f3f" d="M2 11.500h20v9.300H2z"/><path fill="#c98d53" d="M2 11.500C2 6 4.500 3.500 8 3.500h8c3.500 0 6 2.500 6 8z"/><path fill="#7c4f2a" d="M2 10.300h20v2.500H2z"/></g><path stroke="#8a5a32" d="M3 15.500h18M3 18.200h18M4.300 7h15.400"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#6d8896" d="M5 4.500l2-.9v17.200H5zM19 4.500l-2-.9v17.200h2z"/><path fill="#ffcf4a" d="M9.800 9.300h4.400v5.900H9.800z"/></g><path fill="#3a2010" d="M11.300 11.300h1.400v2.300h-1.400z"/><path stroke="#f0c592" stroke-width="1.100" stroke-linecap="round" d="M9 5.200h6"/>',
martelo:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b9793f" d="M10.300 9h3.400l.6 11.600a2.300 2.300 0 01-4.600 0z"/><path fill="#a9bac3" d="M4 3h11.500c2.500 0 4.500 1.500 5.500 4l-3-.7-2 2.700H4z"/><path fill="#dbe6eb" d="M2.500 2.500H6v7H2.500z"/></g><path stroke="#eef5f8" stroke-linecap="round" d="M7.500 4.500h7.500"/><path stroke="#e0ab70" stroke-linecap="round" d="M11.500 11.500l-.2 7.500"/>',
cercado:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#d9a466" d="M1.400 9.200h21.200v2.800H1.400zM1.400 15h21.200v2.800H1.400z"/><path fill="#a9713f" d="M3 6.700l1.700-2.200 1.700 2.200v14.300H3zM10.300 6.700L12 4.500l1.700 2.200v14.300h-3.400zM17.600 6.700l1.700-2.200L21 6.700v14.300h-3.400z"/></g><path stroke="#e9c08c" stroke-width="1" stroke-linecap="round" d="M4.500 8v11.500M11.800 8v11.500M19.100 8v11.500"/>',
cais:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#7a4d2a" d="M4.600 8h2.600v12.500H4.600zM16.800 8h2.600v12.500h-2.600z"/><path fill="#d9a466" d="M1.600 10.500h20.800v3.600H1.600z"/><path fill="#fff2d8" d="M4.200 5.800h3.400v2.600H4.200zM16.400 5.800h3.400v2.600h-3.400z"/></g><path fill="none" stroke="#e8d6a0" stroke-width="1.300" d="M7.500 7.500c2.500 2.400 6.500 2.400 9 0"/><path stroke="#8a5a34" stroke-width="1.100" d="M8.500 10.900v2.800M12 10.900v2.800M15.500 10.900v2.800"/><path fill="none" stroke="#4fc3dc" stroke-width="1.700" stroke-linecap="round" d="M1.500 18.500c1.500-1.400 3-1.400 4.500 0s3 1.400 4.500 0 3-1.400 4.500 0 3 1.400 4.500 0 2-1.200 3-.7"/>',
vela:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff2d8" d="M12.700 2c5 3 6.300 8 6.300 12h-6.300z"/><path fill="#f0693f" d="M11 4.500V14H4.500c0-3.200 2.300-7.300 6.500-9.500z"/><path fill="#a9713f" d="M2.500 16h19L19 21H5.500z"/></g><path stroke="#d9b98a" d="M13.500 8h3.500M13.500 11h4.700"/><path stroke="#d79f63" stroke-linecap="round" d="M5 17.300h14"/><path stroke="#5a3619" stroke-width="1.400" d="M11.900 2v14"/>',
ilha:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0d392" d="M1.500 21c1.800-6 19.200-6 21 0z"/><path fill="#a5653a" d="M10.800 17.500c-.2-3.500.4-6.700 2-9.500l1.900.8c-1.300 2.700-1.700 5.700-1.500 8.700z"/><path fill="#79c955" d="M13.700 8.500C9.500 3.300 4 5 2.500 9.800c3.700-2 7.200-1.900 11.200-1.300zM13.700 8.500c4-5 8.500-2.700 9 1.700-3-1.700-5.500-2-9-1.700z"/><path fill="#5fae40" d="M13.700 8.500C12 3.500 15 1.300 19 1.300c-2.300 2-4 4.200-5.300 7.200zM13.700 8.500c-3 .8-5 3-5.200 6 1.500-2.500 3.200-4.300 5.200-6z"/></g><circle cx="12.200" cy="9.700" r="1.300" fill="#5a3820"/><circle cx="15" cy="9.900" r="1.300" fill="#7d5230"/><path stroke="#fff0c4" stroke-linecap="round" d="M5.500 18.700c1.500-.9 3-1.300 4.300-1.400"/>',
machado:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b9793f" d="M3.300 19.700L14.500 5l2.600 2L6 21.700c-1.600 1.500-4-.2-2.700-2z"/><path fill="#b4c3cb" d="M11.700 5.300c3-4.300 8.300-3.300 10.300 2.200-3 .3-4.600 1.700-5.800 4.700z"/></g><path fill="#eef5f8" d="M16 3.200c2.600-.4 4.700 1.300 5.700 4.100-1 .1-1.900.4-2.600.8-.4-2.200-1.500-3.900-3.100-4.900z"/><path stroke="#e0ab70" stroke-linecap="round" d="M5.500 18.500l7.700-10"/>',
picareta:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#b9793f" d="M2.700 19L13.300 6.300l3 2.500L5.700 21.500c-1.900 1.500-4.500-.6-3-2.500z"/><path fill="#a9bac3" d="M3.500 3.300C12-.2 21.500 4.500 22.300 17c-2.700-2.700-4.500-5.300-7-7.200C12.700 7.700 8.500 5.500 3.500 3.300z"/></g><path fill="none" stroke="#eef5f8" stroke-width="1.500" stroke-linecap="round" d="M8 3.500c6 0 10.500 3.300 12.300 8.500"/><path stroke="#e0ab70" stroke-width="1.200" stroke-linecap="round" d="M5 18l7-8.300"/>',
cadeado:'<path fill="none" stroke="#2a1508" stroke-width="5" stroke-linecap="round" d="M8 12V7.200a4 4 0 018-.6"/><path fill="none" stroke="#c6d2d9" stroke-width="2.600" stroke-linecap="round" d="M8 12V7.200a4 4 0 018-.6"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="11" width="16" height="10.800" rx="2" fill="#e8b045"/></g><path stroke="#ffe09a" stroke-width="1.200" stroke-linecap="round" d="M6 12.900h12"/><path fill="#3a2010" d="M12 13.900a1.900 1.900 0 011 3.500v1.800h-2v-1.800a1.900 1.900 0 011-3.500z"/>',
nuvem:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#e6eff1" d="M6 19a4.500 4.500 0 010-9 6 6 0 0111.500-1A5 5 0 0118 19z"/></g><path fill="none" stroke="#fff" stroke-width="1.300" stroke-linecap="round" d="M8 8.800a4 4 0 015-2"/><path fill="none" stroke="#a9c0ca" stroke-width="1.200" stroke-linecap="round" d="M5.500 16.800h12"/>',
mochila:'<path fill="none" stroke="#2a1508" stroke-width="4" d="M8.500 8V6a3.500 3.500 0 017 0v2"/><path fill="none" stroke="#8a5230" stroke-width="1.800" d="M8.500 8V6a3.500 3.500 0 017 0v2"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><rect x="3.500" y="6.500" width="17" height="15" rx="4" fill="#a5653a"/><path fill="#8a5230" d="M3.500 11.500V10a3.500 3.500 0 013.500-3.500h10a3.500 3.500 0 013.500 3.500v1.500c-3 2.500-14 2.500-17 0z"/><rect x="7" y="14.500" width="10" height="5.500" rx="1.500" fill="#c98a52"/></g><path fill="#ffcf4a" stroke="#2a1508" stroke-width=".8" d="M10.700 11h2.600v3.500h-2.600z"/><path stroke="#c4834d" stroke-width="1.200" stroke-linecap="round" d="M7 8.300h7"/>',
madeira:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#9a6238" d="M3 13.500L15.500 7l5.800 3.200v4.600L9 21z"/><path fill="#a8693a" d="M5.500 6.500L16 2l4.500 2.700v3.800L10 13z"/><ellipse cx="6.300" cy="17" rx="3.900" ry="4" fill="#e3b67c"/><ellipse cx="7.700" cy="9.700" rx="3.400" ry="3.500" fill="#ecc28a"/></g><ellipse cx="6.300" cy="17" rx="1.800" ry="1.900" fill="none" stroke="#a9713f"/><ellipse cx="7.700" cy="9.700" rx="1.500" ry="1.600" fill="none" stroke="#a9713f"/><path stroke="#c98a52" stroke-linecap="round" d="M12 5.500l5-2.200M12.500 11.700l5.500-2.500M12.500 15.700l6.500-3"/>',
fibra:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#5aa540" d="M12 15C6 14 2.500 9.500 2.500 4.500 8 5 11.500 9 12 15zM12 15c6-1 9.500-5.500 9.500-10.500C16 5 12.500 9 12 15z"/><path fill="#86cc5c" d="M12 15.500C8.500 12 8.500 6 12 1.500c3.500 4.500 3.500 10.500 0 14z"/><path fill="#5aa540" d="M9.500 17l-3 5 4-1.500L12 22.500l1.500-2 4 1.500-3-5z"/><path fill="#e0c78c" d="M8.500 14.500h7v3h-7z"/></g><path stroke="#3d7f30" d="M12 4v9.500M5 7c2.500 1.800 4.500 4 5.800 7M19 7c-2.500 1.800-4.500 4-5.800 7"/><path stroke="#b3945a" d="M9 16h6"/>',
pedra:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#97a2a8" d="M2.500 16.500L6 7.500 13.500 3l7 6 1 8.500-7 4H6z"/></g><path fill="#cdd5d8" d="M6.500 8l7-4.200 1.200 6.200L8.500 12.500z"/><path fill="#b0bac0" d="M13.700 3.800l6.300 5.500-5 1z"/><path fill="#727d84" d="M8.500 12.800l6.300-2.500 5.900.2.800 6.800-6.800 3.700z"/><path fill="#86919a" d="M3.300 16.300L6.300 8.600l2 4.200 5.700 8H6.300z"/>',
coco:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="13" r="9.200" fill="#7b4a2b"/><path fill="#fff6e6" d="M3 11.500C4 7.500 20 7.500 21 11.500c-1 4.500-17 4.500-18 0z"/></g><ellipse cx="12" cy="11.600" rx="6.300" ry="2.300" fill="#bfe6ea"/><ellipse cx="10" cy="11" rx="2.600" ry=".7" fill="#fff"/><path stroke="#a5703f" stroke-width="1.100" stroke-linecap="round" d="M6 16.500l1.300 2.200M10 18.200l.6 2.300M14.500 18.200l-.4 2.300M18 16.500l-1.200 2.200"/>',
fruta:'<path fill="none" stroke="#2a1508" stroke-width="3.200" stroke-linecap="round" d="M8 11c.5-4 3-6.500 7-7.500M16 10c.3-2.500 0-4.500-1-6.500"/><path fill="none" stroke="#5e8f3d" stroke-width="1.500" stroke-linecap="round" d="M8 11c.5-4 3-6.500 7-7.500M16 10c.3-2.500 0-4.500-1-6.500"/><g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="7.500" cy="15.500" r="5.300" fill="#ff5458"/><circle cx="16.500" cy="14.500" r="5.300" fill="#e0324a"/><path fill="#6fbf4a" d="M15 3.500c2-2.500 5.500-2.500 7.500-.5-2 2.500-5.500 3-7.500.5z"/></g><path fill="none" stroke="#ffc2bd" stroke-width="1.500" stroke-linecap="round" d="M4.700 14.500a3.200 3.200 0 012-2.300M13.700 13.300a3.200 3.200 0 012-2.200"/>',
metal:'<g stroke="#2a1508" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path fill="#8797a4" d="M1.200 21l1.500-5h7.600l1.400 5zM12.300 21l1.400-5h7.600l1.500 5z"/><path fill="#cfdae1" d="M2.700 16l1.500-2.700h5.100l1 2.700zM13.700 16l1-2.700h5.100l1.500 2.700z"/><path fill="#9aabb8" d="M6.300 13.300l1.600-5h8.200l1.600 5z"/><path fill="#e8f0f4" d="M7.900 8.300l1.600-2.900h5l1.600 2.900z"/></g><path fill="none" stroke="#f4fafc" stroke-width="1.100" stroke-linecap="round" d="M8.900 10l-.5 1.700M3.700 17.700l-.5 1.700M14.700 17.700l-.5 1.700"/>',
perola:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#f2a3b7" d="M3 12C2 5.500 7 2 12 2s10 3.500 9 10z"/><path fill="#e07f98" d="M1.800 13.500c3-2.300 17.400-2.300 20.400 0C21 19 17 21.500 12 21.500S3 19 1.800 13.500z"/><circle cx="12" cy="12.300" r="4.800" fill="#fff6fa"/></g><path stroke="#d57f98" stroke-linecap="round" d="M7 5l1.500 3.500M12 3.500V6.500M17 5l-1.500 3.500"/><circle cx="10.400" cy="10.700" r="1.500" fill="#fff"/><path fill="none" stroke="#d9c3dc" stroke-width="1.200" stroke-linecap="round" d="M13.500 15.600a3.600 3.600 0 002-2.500"/>',
vida:'<path fill="#e8402c" stroke="#2a1508" stroke-width="1.200" stroke-linejoin="round" d="M12 21.500C1.500 14.500 2 3.500 8.200 3.500 10.500 3.500 12 5.500 12 7c0-1.500 1.500-3.500 3.800-3.500C22 3.500 22.500 14.500 12 21.500z"/><path fill="none" stroke="#ff9d8a" stroke-width="1.700" stroke-linecap="round" d="M5.600 9.500c0-2 .9-3.300 2.400-3.500"/>',
fome:'<g stroke="#2a1508" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff2d8" d="M9.200 13l2 2-4.700 4.700a2.100 2.100 0 11-3.300 1.300 2.100 2.100 0 111.300-3.300z"/><path fill="#d9853a" d="M14.500 2.500c5 0 8.500 4.500 6.500 9-2 4.500-7 5-10.300 4.300C8 12.500 8.500 2.500 14.500 2.500z"/></g><path fill="none" stroke="#ffc27a" stroke-width="1.700" stroke-linecap="round" d="M11.700 9c.2-2.300 1.300-3.900 3-4"/>',
sede:'<path fill="#3aa3dd" stroke="#2a1508" stroke-width="1.200" stroke-linejoin="round" d="M12 1.800c5 7 7.200 10.200 7.200 13.200a7.200 7.200 0 01-14.400 0c0-3 2.200-6.200 7.200-13.200z"/><path fill="none" stroke="#c4ebff" stroke-width="1.700" stroke-linecap="round" d="M8 15.500c0-1.800.8-3.300 2-5"/>'};
for(const[k,o,a,b]of[['picareta2','picareta','#a9bac3','#e9f2f6'],['picareta3','picareta','#a9bac3','#f2b52e'],['machado2','machado','','']])ICO[k]=a?ICO[o].replaceAll(a,b):ICO[o];ICO.tranca=ICO.cadeado;
const ico=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
// os botões que já vêm na página só dizem qual ícone querem
for(const e of document.querySelectorAll('svg[data-i]'))e.innerHTML=ICO[e.dataset.i];
{
const $=id=>document.getElementById(id), T=window.THREE;
const semCarga=()=>{$('carr').hidden=true};
if(!T||!window.Mundo){semCarga();$('carga').textContent='Não consegui carregar o motor 3D. Verifique a internet e recarregue a página.'}
else jogo().catch(e=>{semCarga();$('carga').textContent='Este navegador não conseguiu abrir o 3D. Tente no Chrome ou Edge atualizado, com aceleração de vídeo ligada.';console.error(e)});

async function jogo(){
/* ───────── utilidades ───────── */
const {sin,cos,PI,hypot,max,min,floor,abs,pow,atan2,round,ceil,random}=Math;
const {LENTO,nvPic,DERRETE,armaDe,estrago,conserto,chavePeca,GOLES,CASAS:NCASA,TRONCOS,AMARRA,NIVEIS,podeNivel,FEITIO,PILHA,FERRA,usados,cabeMais,quadrados,JAN,GADO,LEITE,voo,paraVoo,cruzaParede,COMIDA,furos,estCerca,CORPO,ANDA,LIDA,FLECHA,ARCO,PECAS,DEVOLVE_BAU,naBorda,mapaCasa,bordasDe,pisoDe,podePor,lugarMovel,MOVEL:TAMO,lugarDe,CASTRO,CRIA:TCRIA,CERCA,PORTEIRA,nvCerca,NIV:NIVO,nvDe,noObjeto,paredeCerca,CAIS:CAISES,NVC,PORTO,nvCais,noDeque,presentes,ANTES,FAROL,NV,nvFarol,ESPELHO,PISADA,INI,PLAT,VAO,EIXO,ABRE,praFarol,doFarol,baseFarol,pisoFarol,tetoFarol,paredeFarol,encosta,ateBorda,MAR:W,NEBLINA,CEL,MOLDES,FIX,BAU,TIPOS,BICHOS,ITENS:KS,OBRAS,INICIANTE,LUGARES,VAGAS,hash,ruido,fbm,costa,lavaM,lavaEm,altM,afunda,dif,clamp,lerp,sorteio}=Mundo;
// quanto andar até um alvo que se mexe: com esta conta o atraso é sempre 1/k, dure o quadro 11 ou 33 ms (com 1-exp ele mudava e o boneco tremia)
const firme=(k,dt)=>k*dt/(1+k*dt);
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
// deixa o navegador desenhar a tela de carregamento e volta ao trabalho (com a aba escondida não há quadro: volta pelo relógio)
const FEZ=[];
const folga=()=>new Promise(r=>{let foi=false;const f=()=>{if(!foi){foi=true;r()}};requestAnimationFrame(()=>setTimeout(f));setTimeout(f,150)});
const poeCarga=(k,t)=>window.Carga.poe(k,t);
let sem=7;const rr=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const le=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, grava=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};

/* ───────── estado do jogador: o servidor manda, a página só mostra ───────── */
const ITENS={madeira:'madeira',fibra:'fibra',pedra:'pedra',coco:'coco',fruta:'comida',metal:'metal',perola:'pérola',tabua:'tábua',pano:'pano',carne:'carne',assada:'carne assada',couro:'couro',ferro:'minério de ferro',ouro:'ouro',obsidiana:'obsidiana'};
const vazio=()=>Object.fromEntries(KS.map(k=>[k,0]));
// vida, fome e sede ficam aqui; o resto vem do servidor
const J={n:'',inv:vazio(),bau:vazio(),feitos:{},troncos:0,amarrada:false,xp:0,poder:0,saques:0,mortes:0,escudo:0,google:false,hp:100,fome:90,sede:90,dia:.1};
grava('ilhas-corpo',null);   // vida, fome e sede agora ficam no servidor

/* ───────── cena ───────── */
const MOVEL=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|Mobile/.test(navigator.userAgent);
/* ───────── aparelho e tela ─────────
   Os tamanhos saem da medida da tela, e não do nome do modelo: assim serve para qualquer aparelho, até os que ainda não existem.
   O modelo aparece em Menu, Ajustes e no log. O Android diz qual é; o iPhone não, então ali vai pelo tamanho da tela. */
const IPHONE={'320x568':'SE (1ª geração)','375x667':'SE, 7 ou 8','414x736':'7 ou 8 Plus','375x812':'X, XS, 11 Pro, 12 mini ou 13 mini','414x896@2':'XR ou 11','414x896@3':'XS Max ou 11 Pro Max','390x844':'12, 13, 14 ou 16e','428x926':'12 Pro Max, 13 Pro Max ou 14 Plus','393x852':'14 Pro, 15 ou 16','430x932':'14 Pro Max, 15 Pro Max, 15 Plus ou 16 Plus','402x874':'16 Pro, 17 ou 17 Pro','440x956':'16 Pro Max ou 17 Pro Max','420x912':'Air'},
 GALAXY={G970:'S10e',G973:'S10',G975:'S10+',G780:'S20 FE',G781:'S20 FE',G980:'S20',G981:'S20',G985:'S20+',G986:'S20+',G988:'S20 Ultra',G990:'S21 FE',G991:'S21',G996:'S21+',G998:'S21 Ultra',S711:'S23 FE',S721:'S24 FE',S731:'S25 FE',S937:'S25 Edge',F711:'Z Flip3',F721:'Z Flip4',F731:'Z Flip5',F741:'Z Flip6',F926:'Z Fold3',F936:'Z Fold4',F946:'Z Fold5',F956:'Z Fold6',A528:'A52s'};
// os Galaxy se apresentam por código: SM-A546E é o A54, SM-S928B é o S24 Ultra
function nomeModelo(c){c=String(c||'').trim();const s=/^SM-(([A-Z])(\d\d)(\d))/.exec(c);if(!s)return/^(\d{4,}[0-9A-Z]{3,}|M\d{4}[A-Z]\w+)$/.test(c)?'Xiaomi '+c:/^RMX/.test(c)?'Realme '+c:c;
 const[,q,l,n,f]=s;if(GALAXY[q])return'Galaxy '+GALAXY[q];if(l=='S'&&n>='90'&&'168'.includes(f))return'Galaxy S'+(22+ +n[1])+{1:'',6:'+',8:' Ultra'}[f];if((l=='A'||l=='M')&&f!='0')return'Galaxy '+l+n+(l=='A'&&f=='7'&&['03','04','05','10','20','21','30','50'].includes(n)?'s':'');return(/[XTP]/.test(l)?'Galaxy Tab ':'Samsung ')+c}
const APA=(()=>{const u=navigator.userAgent,a=min(screen.width,screen.height),b=max(screen.width,screen.height),k=a+'x'+b,ios=/iPhone|iPod/.test(u),ipad=/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1,m=/Android [\d.]+; ([^;)]+?)(?: Build|\)|;)/.exec(u),cod=m&&!/^(K|Mobile|Tablet|wv|[a-z]{2}-[a-z]{2})$/i.test(m[1])?m[1]:'',ip=IPHONE[k+'@'+devicePixelRatio]||IPHONE[k],
 nav=/SamsungBrowser/.test(u)?'Samsung Internet':/OPR|Opera/.test(u)?'Opera':/Edg/.test(u)?'Edge':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'',v=(/Android ([\d.]+)/.exec(u)||/OS (\d+[_\d]*) like/.exec(u)||[])[1]||'';
 return{tipo:!MOVEL?'computador':a>=600?'tablet':'celular',cod,nav,nome:ios?'iPhone'+(ip?' '+ip:''):ipad?'iPad':nomeModelo(cod),sis:/Android/.test(u)?'Android'+(v?' '+v:''):ios||ipad?'iOS'+(v?' '+v.replace(/_/g,'.'):''):/Windows/.test(u)?'Windows':/CrOS/.test(u)?'ChromeOS':/Mac/.test(u)?'macOS':/Linux/.test(u)?'Linux':''}})();
if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues)navigator.userAgentData.getHighEntropyValues(['model','platformVersion']).then(d=>{if(d.model){APA.cod=d.model;APA.nome=nomeModelo(d.model)}const v=parseInt(d.platformVersion);if(v&&APA.sis.startsWith('Android'))APA.sis='Android '+v;if(v&&APA.sis=='Windows')APA.sis='Windows '+(v>=13?11:10);pintaTam()}).catch(()=>{});
const nomeApa=()=>[APA.nome?APA.nome+(APA.cod&&!APA.nome.includes(APA.cod)?` (${APA.cod})`:''):APA.tipo,APA.sis,APA.nav].filter(Boolean).join(', ');
/* a escala: num celular em pé de 360 pontos de largura é 1, e os outros acompanham. Cada canto com furo de câmera, barra ou curva é descontado antes */
const TAMS={p:.87,a:1,g:1.15};let TAM=TAMS[le('ilhas-botao')]?le('ilhas-botao'):'a',ESC=1,BOR=[0,0,0,0],kTela='';
function telaAuto(){
 const q=getComputedStyle($('bordas'));BOR=['Top','Right','Bottom','Left'].map(k=>parseFloat(q['padding'+k])||0);const[t,r,b,l]=BOR,w=innerWidth-l-r,h=innerHeight-t-b,s=min(w,h);
 const u=ESC=round((!MOVEL?clamp(max(min(1,w/1150,h/600),min(w/1500,h/800)),.85,2):s>=600?clamp(s/640,1.1,1.4):w<h?clamp(min(w/360,h/620),.85,1.22):clamp(min(h/360,w/640),.85,1.22))*TAMS[TAM]*200)/200,k=[u,w,h,...BOR].join();if(k==kTela)return;kTela=k;
 const d=document.documentElement.style,p=(n,v)=>d.setProperty('--'+n,v.toFixed(2)+'px');d.setProperty('--u',u);p('lw',w/u);p('lh',h/u);p('bt',t);p('br',r);p('bb',b);p('bl',l);p('ft',-t/u);p('fr',-r/u);p('fb',-b/u);p('fl',-l/u);p('cx',(r-l)/2/u);p('cy',(b-t)/2/u);pintaTam();if(!$('base').hidden&&ultB)tamBolsa(...ultB)}
function pintaTam(){for(const b of $('tamB').children)b.setAttribute('aria-pressed',b.dataset.t==TAM);$('tamT').textContent=`Seu aparelho: ${nomeApa()}. Tela de ${innerWidth} × ${innerHeight}, botões em ${round(ESC*100)}%.`}
$('tamB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;TAM=b.dataset.t;grava('ilhas-botao',TAM=='a'?null:TAM);telaAuto();pintaTam()});
telaAuto();if(window.ResizeObserver)new ResizeObserver(telaAuto).observe($('bordas'),{box:'border-box'});
// sombra suave com 4 leituras por ponto (o padrão do three usa 16)
T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace(/#else\s+shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,`#else
 vec2 tx=1./shadowMapSize,uu=shadowCoord.xy*shadowMapSize-.5,ff=fract(uu),bb=(floor(uu)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,bb,shadowCoord.z),texture2DCompare(shadowMap,bb+vec2(tx.x,0.),shadowCoord.z),ff.x),mix(texture2DCompare(shadowMap,bb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,bb+tx,shadowCoord.z),ff.x),ff.y);`);
// de noite o verde e o vermelho no escuro perdem cor e puxam para o azul; o que é quente fica como está. A força vai junto na exposição (1.12 = dia)
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }','vec3 CustomToneMapping(vec3 color){float k=clamp((toneMappingExposure-1.12)*8.,0.,1.);if(k>.001){float l=dot(color,vec3(.3,.59,.11));color=mix(color,l*vec3(.62,.95,1.75),k*.5*(1.-smoothstep(-.02,.3,color.r-color.b)));}return ACESFilmicToneMapping(color);}');
const cv=$('c'), R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
/* ───────── qualidade: leve, média e alta. Na automática, o jogo começa na que combina com a placa de vídeo e desce sozinho se engasgar ───────── */
const PLACA=(()=>{const g=R.getContext(),d=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER))})();
/* a qualidade automática é medida, não adivinhada: na primeira vez, durante o carregamento, `avalia` desenha a sua ilha de verdade e fica com a melhor que roda lisa.
   O nome da placa só diz por onde começar: 0, desenho feito pelo processador; 1, placa antiga ou simples; 2, as outras */
function partida(){const p=PLACA,ad=+(/Adreno\D*(\d{3})/.exec(p)||[])[1],ma=+(/Mali-G(\d+)/.exec(p)||[])[1];
 if(/SwiftShader|llvmpipe|Basic Render/i.test(p))return 0;return/PowerVR|Mali-[4T]/.test(p)||ad<610||ma<57?1:2}
// o resultado fica guardado neste aparelho por 14 dias; trocar de placa, de tela ou de AVV mede de novo
const AVV=1,avGuardada=()=>{try{const a=JSON.parse(le('ilhas-aval'));return a&&a.v===AVV&&a.g===PLACA&&a.d===(devicePixelRatio||1)&&Date.now()-a.em<12096e5&&[0,1,2].includes(a.q)?a:null}catch(e){return null}},guardaAval=q=>grava('ilhas-aval',q===null?null:JSON.stringify({v:AVV,g:PLACA,d:devicePixelRatio||1,q,em:Date.now()}));
// placa de vídeo junto do processador (Intel UHD e Iris, Radeon de notebook). Nela, refazer um mapa de sombra de 4096 custa 9 ms por quadro; um de 2048 custa 2,5
const JUNTA=!MOVEL&&(/Intel/.test(PLACA)&&!/Arc/.test(PLACA)||/Radeon(\(TM\))? (Vega \d+ )?Graphics|Vega \d+|Radeon \d{3}M/.test(PLACA));
// sombra: ar é a metade do lado da área com sombra, em metros. perto: até onde a árvore é a detalhada. gente: até onde a pessoa é a detalhada
const QUALS=[
 {n:'Leve',d:'Mais fluida: sombra simples embaixo de cada coisa, menos capim e água mais simples.',som:false,ar:30,mapa:512,suave:0,perto:15,grama:.62,gd:34,gente:7,agua:0,res:MOVEL?[1.5,1.3,1.15,1,.85,.72]:[1.3,1,.8]},
 {n:'Média',d:'Sombras de verdade, árvores e capim completos e água com luz e espuma.',som:true,ar:MOVEL?30:40,mapa:MOVEL?1024:2048,suave:0,perto:MOVEL?26:38,grama:MOVEL?1:1.3,gd:MOVEL?50:70,gente:MOVEL?10:15,agua:1,res:MOVEL?[1.5,1.3,1.15,1,.85,.72]:[2,1.6,1.3,1,.8]},
 {n:'Alta',d:'Sombras macias em todo quadro, mais capim e detalhe, e água realista que reflete as ilhas. Pede uma placa de vídeo boa.',som:true,ar:MOVEL?38:52,mapa:MOVEL||JUNTA||le('ilhas-sombra')=='2048'?2048:4096,suave:1,perto:MOVEL?70:100,grama:MOVEL?2.2:2.8,gd:MOVEL?70:95,gente:32,agua:2,res:MOVEL?[2,1.75,1.5,1.3,1.15,1,.85]:[2,1.6,1.3,1,.8]}];
let QESC=le('ilhas-qual')||(le('ilhas-leve')?'0':'a');if(!/^[a012]$/.test(QESC))QESC='a';
const inicial=()=>{const a=avGuardada();return a?a.q:partida()};
let QL=QESC=='a'?inicial():+QESC,QA=QUALS[QL],AR=QA.ar;
R.shadowMap.enabled=true;R.shadowMap.type=QA.suave?T.PCFSoftShadowMap:T.BasicShadowMap;R.shadowMap.autoUpdate=false;let SQ=MOVEL?2:1,qs=0;const sombraQ=()=>{if(++qs%(QL==2||estado=='jogo'&&(PL.bordo||CAR||PL.vel>.6)?1:SQ)==0)R.shadowMap.needsUpdate=true};   // andando, a sombra é refeita em todo quadro: senão ela fica para trás e volta
// o three só atualiza os ossos uma vez por número de quadro, e a passada da sombra gasta esse número. Sem ela, o corpo saía com a posição do quadro anterior e tremia (só no celular, que refaz a sombra um quadro sim, outro não)
{const desenha=R.render;R.render=function(a,b){R.info.render.frame++;desenha.call(R,a,b)}}
R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1.12;
const S=new T.Scene();S.fog=new T.Fog('#bfe9f2',90,560);
const cam=new T.PerspectiveCamera(58,1,.2,1800);cam.layers.enable(1);
const sol=new T.DirectionalLight('#fff',3), hemi=new T.HemisphereLight('#bfe6ff','#c9b48a',1.2), brasa=new T.PointLight('#ff9a4e',0,24,1.5);
S.add(sol,sol.target,hemi,brasa);
/* a sombra tem duas partes. A do que está parado (árvores, casas, pedras: tudo que mora no grupo de uma ilha) fica guardada no mapa de sol e só é refeita quando algo muda, quando a pessoa anda uns metros ou a cada 0,4 s, para acompanhar o sol.
   A do que se mexe (gente, animais, jangadas) é a de sol2, refeita como sempre, em um mapa menor com pontos do mesmo tamanho. sol2 não ilumina nada: no material, a sombra dele multiplica a de sol */
const sol2=new T.DirectionalLight('#000',0),PARTE2=11/16,SPA={x:0,z:0,t:-1e9,suja:true,mole:false,nova:true};S.add(sol2,sol2.target);
function medeSombra(){for(const[l,k]of[[sol,1],[sol2,PARTE2]]){const s=l.shadow,n=round(QA.mapa*k),a=AR*n/QA.mapa;if(s.map){s.map.dispose();s.map=null}l.castShadow=QA.som;s.mapSize.set(n,n);s.bias=-.00012;s.normalBias=.02;Object.assign(s.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:260});s.camera.updateProjectionMatrix()}sol2.visible=QA.som;SPA.suja=SPA.nova=true}
const ligaSombra=v=>{sol.castShadow=sol2.castShadow=v};
/* leitura pela placa: ela compara a profundidade e já mistura os 4 pontos vizinhos. As contas dão exatamente o mesmo borrão das 16 leituras de antes, com 4. Antes de usar, confere em um desenho de 1 ponto se este aparelho faz isso direito */
const PCFH=(()=>{const g=R.getContext();let certo=false;try{
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,'#version 300 es\n'+s);g.compileShader(o);return o},p=g.createProgram(),vs=sh(g.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}'),fs=sh(g.FRAGMENT_SHADER,'precision highp float;uniform highp sampler2DShadow m;out vec4 c;void main(){c=vec4(textureLod(m,vec3(.5,.5,.5),0.),textureLod(m,vec3(.25,.25,.5),0.),textureLod(m,vec3(.75,.75,.5),0.),1.);}');
 g.attachShader(p,vs);g.attachShader(p,fs);g.linkProgram(p);if(g.getProgramParameter(p,g.LINK_STATUS)){const a=g.createTexture(),b=g.createTexture(),f=g.createFramebuffer(),q=new Uint8Array(4);
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,b);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindTexture(g.TEXTURE_2D,a);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,2,2,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,new Uint32Array([.2,.8,.2,.8].map(v=>v*4294967295)));
  for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,k,v);
  g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,b,0);g.viewport(0,0,1,1);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.disable(g.SCISSOR_TEST);g.colorMask(true,true,true,true);g.bindVertexArray(null);g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'m'),0);g.drawArrays(g.TRIANGLES,0,3);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,q);
  certo=abs(q[0]-128)<12&&q[1]<6&&q[2]>249&&!g.getError();g.bindFramebuffer(g.FRAMEBUFFER,null);g.deleteFramebuffer(f);g.deleteTexture(a);g.deleteTexture(b)}
 g.deleteProgram(p);g.deleteShader(vs);g.deleteShader(fs)}catch(e){}R.resetState();return certo})();
{const C=T.ShaderChunk,le_=/getShadow\( directionalShadowMap\[ i \], (\w+)\.shadowMapSize, \w+\.shadowBias, \w+\.shadowRadius, vDirectionalShadowCoord\[ i \] \)/g,um=i=>PCFH?`sombraH(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize,directionalLightShadows[${i}].shadowBias,vDirectionalShadowCoord[${i}])`:`getShadow(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize,directionalLightShadows[${i}].shadowBias,1.,vDirectionalShadowCoord[${i}])`;
 if(PCFH)C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace('uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];','uniform highp sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];').replace('float getShadow( sampler2D shadowMap,',`#if NUM_DIR_LIGHT_SHADOWS > 0
 float sombraH(highp sampler2DShadow m,vec2 n,float v,vec4 c){c.xyz/=c.w;c.z+=v;bool den=c.x>=0.&&c.x<=1.&&c.y>=0.&&c.y<=1.&&c.z<=1.;float r=1.;if(den){
 #ifdef SHADOWMAP_TYPE_PCF_SOFT
  vec2 u=c.xy*n+.5,f=fract(u),b=floor(u)-.5,a=2.-f,d=1.+f,p=(b-1.+1./a)/n,q=(b+1.+f/d)/n;
  r=(a.x*a.y*textureLod(m,vec3(p,c.z),0.)+d.x*a.y*textureLod(m,vec3(q.x,p.y,c.z),0.)+a.x*d.y*textureLod(m,vec3(p.x,q.y,c.z),0.)+d.x*d.y*textureLod(m,vec3(q,c.z),0.))/9.;
 #else
  r=textureLod(m,c.xyz,0.);
 #endif
 }return r;}
#endif
 float getShadow( sampler2D shadowMap,`);
 C.shadowmask_pars_fragment=C.shadowmask_pars_fragment.replace(le_,um('i'));
 // só a primeira luz ilumina; a sombra dela é a das duas partes
 C.lights_fragment_begin=C.lights_fragment_begin.replace(/(for \( int i = 0; i < NUM_DIR_LIGHTS; i \+\+ \) \{)([\s\S]*?)(\n\t\}\n\t#pragma unroll_loop_end)/,(_,a,b,c)=>a+'\n#if UNROLLED_LOOP_INDEX < 1'+b.replace(le_,`sombraDois()`)+'\n#endif'+c).replace('IncidentLight directLight;','IncidentLight directLight;\n#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1\n#define sombraDois() ('+um(0)+'*'+um(1)+')\n#else\n#define sombraDois() '+um(0)+'\n#endif')}
/* desenha as duas partes. Enquanto o three desenha, o mapa da luz é o alvo de verdade; depois, o que os materiais leem é a profundidade dele */
{const M=R.shadowMap,desenha=M.render,alvo=l=>{const n=l.shadow.mapSize.x,a=new T.WebGLRenderTarget(n,n,PCFH?{format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false}:{minFilter:T.NearestFilter,magFilter:T.NearestFilter});if(PCFH){const d=a.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.minFilter=d.magFilter=T.LinearFilter}return{alvo:a,texture:PCFH?a.depthTexture:a.texture,dispose(){a.dispose();if(a.depthTexture)a.depthTexture.dispose()}}};
 M.render=function(ls,cena,camera){if(!ls.includes(sol)||!M.needsUpdate&&sol.shadow.map&&(sol2.shadow.map||!ls.includes(sol2)))return;
  for(const l of[sol,sol2]){if(!ls.includes(l)||l===sol&&!SPA.nova&&sol.shadow.map)continue;const parado=l===sol,era=[],m=l.shadow.map||alvo(l);for(const o of cena.children)if(o.visible&&!!o.userData.parado!==parado){era.push(o);o.visible=false}
   l.updateMatrixWorld();l.target.updateMatrixWorld();l.shadow.map=m.alvo;M.needsUpdate=true;desenha.call(M,[l],cena,camera);l.shadow.map=m;for(const o of era)o.visible=true;if(parado)SPA.nova=false}M.needsUpdate=false}}
medeSombra();
const uT={value:0},uCD={value:5};
const mS=new T.MeshLambertMaterial({vertexColors:true}), mD=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}), mSI=(m=>{m.customProgramCacheKey=()=>'pedra'+(QA.agua>1);m.onBeforeCompile=s=>{grao(s,.75,.2,0,1);if(QA.agua<2)return;s.vertexShader='attribute float aG;varying float vBr;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vBr=aG;');s.fragmentShader='varying float vBr;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
 if(vBr>.03){vec3 E=normalize(vViewPosition),L_=directionalLights[0].direction;float b=max(dot(normal,normalize(L_+E)),0.),q=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*directionalLights[0].color.g*max(dot(normal,L_),.05)*RECIPROCAL_PI,1e-3),0.,1.),f=1.-max(dot(normal,E),0.);totalEmissiveRadiance+=vBr*(directionalLights[0].color*mix(vec3(1.),diffuseColor.rgb*2.6,.6)*(pow(b,34.)*.75+pow(b,7.)*.10)*q+vec3(.12,.15,.22)*f*f*f);}
#endif`)};return m})(new T.MeshLambertMaterial({vertexColors:true})), mProf=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
// fura: a árvore que fica entre a câmera e o jogador vira uma trama transparente, no mesmo lugar. Só a ilha que tem árvore na frente usa esta versão, porque furar custa mais no celular
const uPis={value:Array.from({length:8},()=>new T.Vector4())};// quem está pisando no capim: x, z, força e altura
const vegetal=(alta,lados=T.DoubleSide,fura=false)=>{const m=new T.MeshLambertMaterial({vertexColors:true,side:lados});m.customProgramCacheKey=()=>(fura?'fura':alta?'alta':'baixa')+QA.agua;
 m.onBeforeCompile=s=>{grao(s,.55,.16,1);s.uniforms.uT=uT;s.uniforms.uPis=uPis;const NP_=alta||!QA.agua?0:QA.agua>1?8:4;if(fura)s.uniforms.uCD=uCD;if(!alta)s.uniforms.uVt=uVt;s.vertexShader=(alta?'':'attribute float aG;uniform vec2 uVt;\n')+(NP_?`uniform vec4 uPis[${NP_}];\n`:'')+(fura?'uniform float uCD;varying float vF;\n':'')+'uniform float uT;\n'+(alta?s.vertexShader:s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\n if(aG>.5)vColor.rgb=color.rgb;\n#endif')).replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float fz=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17; float am=max(position.y-.4,0.); am=am*am*.0045+am*.008;
 transformed.x+=sin(uT*1.4+fz)*am; transformed.z+=cos(uT*1.1+fz*1.3)*am*.7;
 ${alta?'':`{vec2 lg=modelMatrix[3].xz+instanceMatrix[3].xz;float al=clamp(position.y,0.,1.1),fa=dot(lg,uVt)*.24-uT*1.45,ra=max(.42+.42*sin(fa)+.30*sin(fa*2.3+1.7+lg.x*.13),0.),de=al*al*(.035+.24*ra*ra)+sin(uT*5.3+fz*11.+position.x*17.)*.016*al;vec3 v=vec3(uVt.x,0.,uVt.y)*de;transformed.xz+=vec2(dot(instanceMatrix[0].xyz,v),dot(instanceMatrix[2].xyz,v))/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz);transformed.y-=de*de*.8;vColor.rgb*=1.+.16*ra*al;}`}
 ${NP_?`{vec2 lj=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xz-cameraPosition.xz;if(dot(lj,lj)<784.){vec3 wb=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vec2 em=vec2(0.);float ab=0.;for(int i=0;i<${NP_};i++){vec2 d=wb.xz-uPis[i].xy;float q=max(0.,1.-dot(d,d)*.95)*uPis[i].z*step(abs(wb.y-uPis[i].w-.4),1.5);em+=d*q;ab=max(ab,q);}
 if(ab>.002){float al=clamp(position.y,0.,1.3);vec2 e2=em/(length(em)+.04)*ab*al*.85;vec3 v=vec3(e2.x,0.,e2.y);transformed.xz+=vec2(dot(instanceMatrix[0].xyz,v),dot(instanceMatrix[2].xyz,v))/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz);transformed.y-=al*ab*.55;}}}`:''}
 ${fura?`vec3 cc=(modelViewMatrix*vec4(instanceMatrix[3].xyz+vec3(0.,3.5*length(instanceMatrix[1].xyz),0.),1.)).xyz;
 vF=1.-max(smoothstep(1.7,2.9,length(cc.xy)),smoothstep(uCD-1.,uCD+.6,-cc.z));`:''}
 #endif`);
 // folha fina: os dois lados recebem a mesma luz, sem face preta
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
 if(QA.agua)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#if NUM_DIR_LIGHTS>0
 {float cs=max(-dot(normalize(vViewPosition),directionalLights[0].direction),0.);cs*=cs;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.05,1.,.45)*directionalLights[0].color*(.05+.30*cs)*smoothstep(1.05,1.5,diffuseColor.g/(diffuseColor.r+.02));}
#endif`);
 if(fura)s.fragmentShader='varying float vF;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n {vec2 q=mod(floor(gl_FragCoord.xy),4.);float t=mod(q.x*2.+q.y*3.+mod(q.x,2.)*mod(q.y,2.)*5.+floor(q.y*.5)*6.,16.)/16.;if(t<vF*.86)discard;}')};return m};
// qualidade alta: pedra, madeira, palha e folha ganham grão próprio, lido de uma textura e preso ao objeto. q: força, k: tamanho
const grao=(s,q,k,folha,face)=>{if(QA.agua<2)return;s.uniforms.uN=U.uN;s.vertexShader='varying vec3 vGr;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vGr=position;');
 s.fragmentShader='uniform sampler2D uN;varying vec3 vGr;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {float lg=1.-smoothstep(12.,60.,length(vViewPosition));if(lg>.01){${face?'vec3 nf=abs(cross(dFdx(vGr),dFdy(vGr)));vec2 u=(nf.y>max(nf.x,nf.z)?vGr.xz:nf.x>nf.z?vGr.zy:vGr.xy)':'vec2 u=vec2(vGr.x+vGr.z*.73,vGr.y+vGr.z*.41-vGr.x*.22)'}*${k.toFixed(3)};vec4 g1=texture2D(uN,u),g2=texture2D(uN,u*3.3+.4);float g=(g1.a-.5)*.9+(g2.r-.5)*.5${folha?'+(.2-g2.b)*.55':'-g1.b*g2.b*.35'};diffuseColor.rgb*=1.+g*${q.toFixed(2)}*lg;}}`)};
// aG é a luz pintada em cada ponto: de 0 a 1, o clarão que a lanterna joga na peça; acima de 1, a própria chama ou janela acesa
const uAce={value:0},acende=m=>{m.customProgramCacheKey=()=>'luz'+(QA.agua>1);m.onBeforeCompile=s=>{grao(s,.42,.21);s.uniforms.uAce=uAce;s.vertexShader='attribute float aG;varying float vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vG=aG;');s.fragmentShader='uniform float uAce;varying float vG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=uAce*(diffuseColor.rgb*vec3(1.7,.98,.42)*min(vG,1.)+vec3(1.,.62,.22)*max(vG-1.,0.));')}};acende(mS);acende(mD);
/* material da Alta para pedra, reboco, madeira, ferro, vidro e telha: relevo desenhado por conta, sem imagem. Lê o atributo aS (u, v em metros e o tipo) */
const superf=s=>{s.uniforms.uAce=uAce;s.uniforms.uN=U.uN;s.uniforms.uHor=U.uHor;s.uniforms.uTop=U.uTop;
 s.vertexShader='attribute float aG;attribute vec3 aS;varying float vG;varying vec3 vSu;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vG=aG;vSu=aS;');
 // até que distância o relevo aparece: menos no celular
 s.fragmentShader=`#define LR_ ${MOVEL?14:24}.
 uniform float uAce;uniform sampler2D uN;uniform vec3 uHor,uTop;varying float vG;varying vec3 vSu;
 float hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 // desvio que entorta juntas e veios, lido uma vez só por ponto da tela
 vec2 des_;
 // fiadas de pedra: x distância até a junta, yz sorteio de cada pedra
 vec3 cant(vec2 u,vec2 m){u+=des_;float r=floor(u.y/m.y),x=u.x/(m.x*(.86+.3*hs(vec2(r,3.))))+hs(vec2(r,7.))*5.;x+=.17*sin(x*2.3+r*1.9);float c=floor(x);vec2 f=vec2(x-c,u.y/m.y-r),d=min(f,1.-f)*m;vec2 q=max(vec2(.07)-d,0.);return vec3(.07-length(q),hs(vec2(c,r)),hs(vec2(r+31.,c)));}
 // telha: fileiras desencontradas, a de cima por cima da de baixo
 vec3 telh(vec2 u){float r=floor(u.y/.27),x=u.x/.25+.5*mod(r,2.),c=floor(x);vec2 f=vec2(x-c-.5,u.y/.27-r);float b=f.y-(.16*f.x*f.x*4.);return vec3(b<0.?1.+b:b,abs(f.x),hs(vec2(c,b<0.?r-1.:r)));}
 // altura do relevo (x) e o que a cor aproveita da mesma conta (yzw). Uma leitura de textura cada
 vec4 relevo(int t,vec2 u){
  if(t==1||t==8){vec3 c=cant(u,t==1?vec2(.62,.36):vec2(.95,.70));vec4 n=texture2D(uN,u*.33+c.yz*7.);return vec4(smoothstep(.0,.05,c.x)*(t==1?.70:.42)+(t==1?.42:.20)*(n.r*.5+n.a*.8)+.12*c.y,c);}
  if(t==6){vec3 c=telh(u);return vec4(.62*(1.-c.x)-.30*smoothstep(.40,.5,c.y),c);}
  if(t==3){vec4 n=texture2D(uN,vec2(u.x*2.6+des_.x*1.5,u.y*.10));return vec4(.34*n.r+.16*n.a,n.r,n.a,0.);}
  if(t==10){vec4 n=texture2D(uN,vec2(u.x*3.2+des_.x*2.,u.y*.16));return vec4(.75*n.r+.35*n.a,0.,0.,0.);}
  if(t==2){vec4 n=texture2D(uN,vec2(u.x*.5,u.y*.8));return vec4(.16*n.r+.12*n.a,0.,0.,0.);}
  if(t==9){return vec4(.05*sin(u.x*190.)*sin(u.y*190.)*step(length(fwidth(u)),.008),0.,0.,0.);}
  if(t==11){vec4 n=texture2D(uN,u*2.2);return vec4(.30*n.a+.22*n.r,n.r,n.a,0.);}
  if(t==12){vec4 n=texture2D(uN,u*6.5),m=texture2D(uN,u*1.3);return vec4(.34*n.a+.20*n.r+.30*m.a,n.a,m.a,0.);}
  if(t==13){return vec4(.04*texture2D(uN,u*3.).a,0.,0.,0.);}
  if(t==7){vec4 n=texture2D(uN,u*.30);return vec4(.45*n.r+.75*n.a,0.,0.,0.);}
  return vec4(.10*texture2D(uN,u*.8).r,0.,0.,0.);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 int tS=int(vSu.z+.5);vec2 uS=vSu.xy;float dS=length(vViewPosition),pS=max(1.-smoothstep(16.,46.,dS),tS==1?.5:0.),hS=0.,brS=0.;vec3 a3=diffuseColor.rgb;
 if(tS==0&&pS>.01){vec4 g1=texture2D(uN,uS*.21),g2=texture2D(uN,uS*.693+.4);diffuseColor.rgb*=1.+((g1.a-.5)*.9+(g2.r-.5)*.5-g1.b*g2.b*.35)*.42*pS;}
 else if(tS!=5&&pS>.01){vec4 nz=texture2D(uN,uS*.12);des_=(nz.rg-.5)*.03+(nz.a-.5)*.09;vec4 hh=relevo(tS,uS);hS=hh.x;
  if(tS==1||tS==8){vec3 pe=a3*mix(vec3(.80,.78,.76),vec3(1.16,1.13,1.05),hh.z)*mix(vec3(1.),vec3(1.05,.97,.86),step(.66,hh.w));pe*=.72+.62*(hS-.45);pe=mix(pe,a3*vec3(.62,.60,.56)*(.8+.4*nz.r),smoothstep(.052,.020,hh.y));a3=mix(pe,pe*vec3(.72,.80,.52),smoothstep(.50,.70,nz.a)*.5);}
  else if(tS==2){vec4 q=texture2D(uN,uS*.62+.3);float ch=texture2D(uN,vec2(uS.x*.42,uS.y*.030)).a,g=smoothstep(.70,.735,nz.a*.50+q.a*.42+.16*q.r);a3*=1.-.34*smoothstep(.50,.80,ch)-.10*nz.r;a3=mix(a3,vec3(.47,.40,.30)*(.8+.4*nz.g),g*.80);a3*=.90+.45*hS;}
  else if(tS==3){a3*=.66+.50*hh.y+.26*hh.z;}
  else if(tS==4){float f=smoothstep(.56,.72,texture2D(uN,uS*.35).a+.10*nz.r);bool ou=a3.g>a3.b*2.2&&a3.r>.22;if(ou){a3*=.90+.22*nz.g-.16*f;brS=1.2;}else{a3=mix(a3,vec3(.22,.085,.03),f*.55);brS=.55*(1.-f);}}
  else if(tS==6){a3*=(.70+.42*hh.w)*(1.-.42*smoothstep(.80,1.,hh.y))*(1.-.35*smoothstep(.42,.5,hh.z));brS=.10;}
  else if(tS==9){a3*=.80+.36*nz.a+.06*nz.r;}
  else if(tS==11){a3*=.80+.26*hh.y+.18*hh.z;brS=.75;}
  else if(tS==12){a3*=.66+.30*hh.y+.34*hh.z;brS=.16;}
  else if(tS==13){a3*=.95+.10*nz.a;brS=.85;}
  else if(tS==10){a3*=.38+.95*hS;a3=mix(a3,a3*vec3(.86,.84,.78),smoothstep(.5,.7,nz.a));}
  else if(tS==7){a3*=.62+.55*hS+.18*nz.b;a3=mix(a3,a3*vec3(.74,.82,.55),smoothstep(.56,.72,nz.a)*.45);}
  diffuseColor.rgb=mix(diffuseColor.rgb,a3,pS);}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(tS!=5&&tS>0&&tS!=9&&dS<LR_){vec3 x_=dFdx(-vViewPosition),y_=dFdy(-vViewPosition);vec2 a_=dFdx(uS),b_=dFdy(uS);float de=a_.x*b_.y-b_.x*a_.y;if(abs(de)>1e-12){vec3 tx=normalize((x_*b_.y-y_*a_.y)*sign(de)),ty=normalize((y_*a_.x-x_*b_.x)*sign(de));float k=1.-smoothstep(LR_*.5,LR_,dS),e=.012+dS*.0012;
  normal=normalize(normal-k*(tx*(relevo(tS,uS+vec2(e,0.)).x-hS)+ty*(relevo(tS,uS+vec2(0.,e)).x-hS))*(tS==3?.55:tS==4?.4:tS==2||tS==9?.8:1.15)*(.012/e));}}`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
 if(tS==4||tS==5||tS==6||tS>10){vec3 L=directionalLights[0].direction,E=normalize(vViewPosition);float n=max(dot(normal,L),0.),so=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*directionalLights[0].color.g*n*RECIPROCAL_PI,1e-3),0.,1.),b=max(dot(normal,normalize(L+E)),0.);
  if(tS==5){float fr=.12+.75*pow(1.-max(dot(normal,E),0.),3.);vec3 rf=reflect(-E,normal),up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);totalEmissiveRadiance+=mix(uHor,uTop,clamp(dot(rf,up)*1.4,0.,1.))*fr*.75+directionalLights[0].color*pow(b,90.)*.5*so;}
  else totalEmissiveRadiance+=directionalLights[0].color*vec3(1.,.97,.9)*pow(b,tS==4?26.:tS==13?46.:tS==11?20.:14.)*brS*.16*so;}
#endif`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=uAce*(diffuseColor.rgb*vec3(1.7,.98,.42)*min(vG,1.)+vec3(1.,.62,.22)*max(vG-1.,0.));')};
const mTo=new T.MeshLambertMaterial({vertexColors:true});mTo.customProgramCacheKey=()=>'torre'+(QA.agua>1);mTo.onBeforeCompile=superf;
const mLar=new T.MeshLambertMaterial({vertexColors:true});acende(mLar);{const f=mLar.onBeforeCompile;mLar.customProgramCacheKey=()=>'lar'+(QA.agua>1);mLar.onBeforeCompile=s=>{QA.agua>1?superf(s):f(s);s.uniforms.uCD=uCD;s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vL=mvPosition.xyz;');
 s.fragmentShader='uniform float uCD;varying vec3 vL;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n {float v=1.-max(smoothstep(1.2,2.3,length(vL.xy)),smoothstep(uCD-1.1,uCD-.2,-vL.z));if(v>.01){vec2 q=mod(floor(gl_FragCoord.xy),4.);float t=mod(q.x*2.+q.y*3.+mod(q.x,2.)*mod(q.y,2.)*5.+floor(q.y*.5)*6.,16.)/16.;if(t<v*.92)discard;}}')}}

const uVt={value:new T.Vector2(1,0)},mF=vegetal(false),mT=vegetal(true),mT1=vegetal(true,T.FrontSide),mTf=vegetal(true,T.DoubleSide,true),mT1f=vegetal(true,T.FrontSide,true),FURA=new Map([[mT,mTf],[mT1,mT1f]]),SEMFURO=new Map([[mTf,mT],[mT1f,mT1]]);mT1f.shadowSide=T.DoubleSide;
mT1.shadowSide=T.DoubleSide;// pessoas: corpo único com articulações, luz de preenchimento à noite e um contorno suave da cor do céu
// Alta: textura com um ramo de folhas (metade esquerda) e meia folha de coqueiro (metade direita), desenhada uma vez só, quando a Alta é usada
let texFo_=null;function texFolhas(){if(texFo_)return texFo_;const H_=512,W_=1024,cv=document.createElement('canvas');cv.width=W_;cv.height=H_;const ms=document.createElement('canvas');ms.width=W_;ms.height=H_;const c=cv.getContext('2d',{willReadFrequently:true}),m=ms.getContext('2d',{willReadFrequently:true}),k=sorteio(5151),tom=(r,g,b,q)=>`rgb(${r*q|0},${g*q|0},${b*q|0})`;
 c.fillStyle='rgb(120,160,90)';c.fillRect(0,0,W_,H_);m.fillStyle='#fff';m.strokeStyle='#fff';
 // folha oval com nervuras; x,y: pé; a: rumo; L: comprimento; w: largura
 const folha=(x,y,a,L,w,q)=>{const r=165+k()*42,g=214+k()*34,b=112+k()*34,cam=o=>{o.beginPath();o.moveTo(0,0);o.bezierCurveTo(L*.14,-w*.62,L*.62,-w*.66,L,0);o.bezierCurveTo(L*.62,w*.66,L*.14,w*.62,0,0);o.closePath()};
  for(const o of[c,m]){o.save();o.translate(x,y);o.rotate(a)}
  c.shadowColor='rgba(20,40,15,.75)';c.shadowBlur=10;c.shadowOffsetX=2;c.shadowOffsetY=5;cam(c);c.fillStyle=tom(r,g,b,q*.86);c.fill();c.shadowColor='transparent';c.save();cam(c);c.clip();
  // metade de cima mais clara, como se a folha dobrasse na nervura
  const gr=c.createLinearGradient(0,-w*.6,0,w*.6);gr.addColorStop(0,tom(r,g,b,q*1.02));gr.addColorStop(.48,tom(r,g,b,q*.9));gr.addColorStop(.52,tom(r,g,b,q*.74));gr.addColorStop(1,tom(r,g,b,q*.88));c.fillStyle=gr;c.fillRect(0,-w,L,w*2);
  c.strokeStyle=tom(250,255,190,min(1,q*1.05));c.lineWidth=max(1.2,L*.011);c.globalAlpha=.5;for(let i=1;i<8;i++){const u=i/8.5*L;for(const s of[-1,1]){c.beginPath();c.moveTo(u,0);c.quadraticCurveTo(u+L*.07,s*w*.26,u+L*.17,s*w*.55);c.stroke()}}c.globalAlpha=.9;c.lineWidth=max(2,L*.022);c.beginPath();c.moveTo(0,0);c.lineTo(L*.96,0);c.stroke();c.restore();cam(m);m.fill();for(const o of[c,m])o.restore()};
 // ramo: talo de baixo para cima e folhas alternadas, das de trás para as da frente
 {c.strokeStyle='rgb(120,96,66)';for(const o of[c,m])o.lineCap='round';const talo=(x,y,a,L,w,n,f0)=>{const dx=cos(a),dy=sin(a),cv_=(k()-.5)*.5,pt=t=>[x+dx*L*t-dy*L*cv_*t*t,y+dy*L*t+dx*L*cv_*t*t];for(const o of[c,m]){o.lineWidth=w;o.beginPath();o.moveTo(x,y);const q=pt(.5),r=pt(1);o.quadraticCurveTo(q[0],q[1],r[0],r[1]);o.stroke()}
   for(let i=0;i<n;i++){const t=f0+(1-f0)*i/(n-1),[px,py]=pt(t),s_=i%2?1:-1,l=(86+k()*34)*(1.08-.22*t);folha(px,py,i==n-1?a+cv_*1.2:a+cv_*t+s_*(.95+k()*.5),l,l*(.52+k()*.12),.74+.26*k())}};
  talo(256,512,-PI/2-.5,300,5,8,.28);talo(256,512,-PI/2+.52,290,5,8,.28);talo(250,420,-PI/2-1.12,190,4,5,.3);talo(262,410,-PI/2+1.15,185,4,5,.3);talo(256,512,-PI/2+.02,430,7,13,.2)}
 // meia folha de coqueiro: nervura embaixo, folíolos compridos inclinados para a ponta
 {const NL=25;for(let i=0;i<NL;i++){const t=(i+.5)/NL,x=512+8+t*492,q=.72+k()*.28,L=470+k()*34,in_=(80+80*t)*(.75+k()*.5),w=8.6+k()*2.4;for(const o of[c,m]){o.save();o.beginPath();o.rect(513,0,510,512);o.clip();o.beginPath();o.moveTo(x-w*.75,512);o.bezierCurveTo(x+in_*.12-w,512-L*.32,x+in_*.5-w*.55,512-L*.7,x+in_,512-L);o.bezierCurveTo(x+in_*.5+w*.55,512-L*.7,x+in_*.12+w,512-L*.32,x+w*.75,512);o.closePath()}
   c.fillStyle=tom(172+k()*36,216+k()*30,112+k()*30,q);c.shadowColor='rgba(20,40,15,.7)';c.shadowBlur=7;c.shadowOffsetX=4;c.fill();c.shadowColor='transparent';c.strokeStyle=tom(245,255,190,q);c.globalAlpha=.7;c.lineWidth=2;c.beginPath();c.moveTo(x,512);c.quadraticCurveTo(x+in_*.35,512-L*.5,x+in_*.98,512-L*.97);c.stroke();c.globalAlpha=1;m.fill();c.restore();m.restore()}
  c.fillStyle='rgb(236,232,150)';c.fillRect(514,490,508,22);m.fillRect(514,492,508,20)}
 const a=c.getImageData(0,0,W_,H_).data,b=m.getImageData(0,0,W_,H_).data,d=new Uint8Array(W_*H_*4);for(let y=0;y<H_;y++)for(let x=0;x<W_;x++){const i=(y*W_+x)*4,j=((H_-1-y)*W_+x)*4;d[j]=a[i];d[j+1]=a[i+1];d[j+2]=a[i+2];d[j+3]=b[i+3]}
 const t=new T.DataTexture(d,W_,H_,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return texFo_=t}
// pre: a versão que vai na frente e só marca a profundidade das folhas, sem luz nem sombra. A outra, a cara, pinta por cima só o que ficou à vista, em vez de pintar todas as camadas da copa
const realista=(fura,pre=false)=>{const m=vegetal(true,T.DoubleSide,fura),f=m.onBeforeCompile;m.alphaToCoverage=true;if(!pre){m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2}m.customProgramCacheKey=()=>'real'+(fura?'f':'')+(pre?'p':'')+QA.agua;m.onBeforeCompile=s=>{f(s);s.vertexShader='invariant gl_Position;\n'+s.vertexShader;if(QA.agua<2)return;s.fragmentShader=s.fragmentShader.replace('float lg=1.-smoothstep(12.,60.,length(vViewPosition));','float lg=(vFl.z>.5&&vFl.z<2.5)||vFl.z>4.5?0.:1.-smoothstep(12.,60.,length(vViewPosition));');s.uniforms.uFo={value:texFolhas()};s.uniforms.uN=U.uN;
 s.vertexShader='attribute vec3 aUv;varying vec3 vFl;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vFl=aUv;if(aUv.z>.5&&aUv.z<2.5){float w=dot(position,vec3(2.7,1.9,3.3));transformed+=objectNormal*sin(uT*2.2+w)*.022+vec3(sin(uT*1.3+w*.4),0.,cos(uT*1.1+w*.5))*.018;}`);
 s.fragmentShader=`uniform sampler2D uFo;varying vec3 vFl;float aF_=1.;
`+s.fragmentShader.replace('void main() {',`float altC(int t,vec2 u){if(t==3){vec4 a=texture2D(uN,vec2(u.x*2.,u.y*.21)),b=texture2D(uN,vec2(u.x*5.,u.y*.62+.3));return .55*(1.-smoothstep(.15,.75,a.b))+.30*b.r+.15*a.a;}
 float f=fract(u.y*5.2+.05*sin(u.x*12.57)+.10*texture2D(uN,vec2(u.x*2.,u.y*.3)).a);return .62*smoothstep(0.,.16,f)*(1.-.45*f)+.38*texture2D(uN,vec2(u.x*9.,u.y*.35)).r;}
void main() {`).replace('#include <color_fragment>',`#include <color_fragment>
 int tF=int(vFl.z+.5);float dF=length(vViewPosition),hF=0.;
 if(tF==1||tF==2){vec2 u=vFl.xy,q=vec2((clamp(u.x,.004,.996)+float(tF-1))*.5,u.y);vec4 f=texture2D(uFo,q);vec2 a=dFdx(q)*vec2(1024.,512.),b=dFdy(q)*vec2(1024.,512.);float l=.5*log2(max(max(dot(a,a),dot(b,b)),1.));
  f.a*=1.+l*(tF==2?.09:.26);aF_=clamp((f.a-.45)/max(fwidth(f.a),.02)+.5,0.,1.);if(aF_<.04)discard;diffuseColor.rgb*=f.rgb*1.75;}
 else if(tF==5){vec2 u=vFl.xy,a=vec2(.5,1.);vec4 f=textureGrad(uFo,vec2(clamp(fract(u.x),.02,.98)*.5,fract(u.y)),dFdx(u)*a,dFdy(u)*a);float e=smoothstep(.3,.6,f.a);vec3 c=vec3(.36);
  if(dF<9.&&e<1.){vec2 w=u.yx*1.13+vec2(.37,.21);vec4 g=textureGrad(uFo,vec2(clamp(fract(w.x),.02,.98)*.5,fract(w.y)),dFdx(u).yx*1.13*a,dFdy(u).yx*1.13*a);c=mix(c,g.rgb*1.25,smoothstep(.3,.6,g.a));}
  diffuseColor.rgb*=mix(c,f.rgb*1.9,e);}
 else if(tF>2){hF=altC(tF,vFl.xy);diffuseColor.rgb*=.42+1.02*hF;if(tF==3){float mu=smoothstep(.52,.70,texture2D(uN,vec2(vFl.x*1.,vFl.y*.4+.6)).a)*smoothstep(1.7,.1,vFl.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.19,.045)*(.6+.8*hF),mu*.75);}}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(tF>2&&tF<5&&dF<22.){vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),tx=normalize(cross(up,normal)+1e-4),ty=cross(normal,tx);float k=1.-smoothstep(9.,22.,dF);normal=normalize(normal+k*(tx*(hF-altC(tF,vFl.xy+vec2(.014,0.)))+ty*(hF-altC(tF,vFl.xy+vec2(0.,.022))))*1.5);}`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
 // folha: brilho de cera só onde o sol chega
 if(tF==1||tF==2){vec3 L=directionalLights[0].direction;float n=max(dot(normal,L),0.),so=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*directionalLights[0].color.g*n*RECIPROCAL_PI,1e-3),0.,1.);totalEmissiveRadiance+=directionalLights[0].color*vec3(.62,1.,.42)*pow(max(dot(normal,normalize(L+normalize(vViewPosition))),0.),22.)*.036*so;}
#endif`).replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.a=aF_;');if(pre)s.fragmentShader=s.fragmentShader.replace('float faceDirection=1.;','gl_FragColor=vec4(diffuseColor.rgb*.4,aF_);return;\n float faceDirection=1.;')};return m};
const mRe=realista(false),mRef=realista(true),PRE=new Map([[mRe,realista(false,true)],[mRef,realista(true,true)]]);
// as de longe usam o mesmo material, mas sem a passada que marca a profundidade: elas ocupam poucos pontos da tela, e a passada a mais custava mais do que poupava
const mReL=realista(false);mReL.depthWrite=true;mReL.polygonOffset=false;
function matLonge(f,q){f.material=PRE.has(q)?mReL:q}
function matAlta(m,q){m.material=q;const p=m.userData.V&&m.userData.V.pre,r=PRE.get(q);if(p){p.visible=!!r;if(r)p.material=r;p.geometry=m.geometry}}
FURA.set(mRe,mRef);SEMFURO.set(mRef,mRe);
// material de cada árvore alta: o realista só quando ela tem a versão da Alta
const mAlta=t=>QL==2&&G[t+'A']?mRe:t=='palma'?mT:mT1;
// arbusto: a mola de cada um vem escondida na quarta linha da matriz (x e z de quem empurra, força e tremor)
const mMo=vegetal(true);{const f=mMo.onBeforeCompile;mMo.customProgramCacheKey=()=>'moita'+QA.agua;mMo.onBeforeCompile=s=>{f(s);const ALT=QA.agua>1;if(ALT){s.uniforms.uN=U.uN;s.uniforms.uHor=U.uHor;s.uniforms.uTop=U.uTop}s.vertexShader=(ALT?'attribute vec3 aFo;varying vec3 vFo;\n':'')+'attribute vec3 aGa;attribute vec3 aBg;varying float vBg;vec3 tomba(vec3 v,vec2 d,float a){float c=cos(a),s=sin(a),h=dot(v.xz,d),g=h*c+v.y*s;v.y=v.y*c-h*s;v.xz+=d*(g-h);return v;}\n'+s.vertexShader.replace('void main() {',`void main() {
#ifdef USE_INSTANCING
 mat4 im_=instanceMatrix;vec4 bal=vec4(im_[0].w,im_[1].w,im_[2].w,im_[3].w-1.);im_[0].w=0.;im_[1].w=0.;im_[2].w=0.;im_[3].w=1.;
#define instanceMatrix im_
#else
 vec4 bal=vec4(0.);
#endif`).replace('#include <begin_vertex>',`#include <begin_vertex>
 if(aGa.y>0.){float fa=aGa.x*7.+aGa.z*5.,tr=fract(bal.w),rw=floor(bal.w)*.09817477;vec2 fo=normalize(aGa.xz+1e-4),ru=vec2(cos(rw),sin(rw)),d=aGa.xz-bal.xy;float r=length(d);
  // quem está na frente da perna é levado junto; quem está do lado abre caminho
  vec2 la=d-ru*dot(d,ru);d=normalize(d*.55+la*.55+ru*(.35+.25*smoothstep(-.3,.4,dot(d,ru)))+fo*.12*(1.-smoothstep(0.,.3,r))+1e-4);
  float a=.98*bal.z*(1.-smoothstep(.12,1.0,r)),e=atan(aGa.y,dot(aGa.xz,d));a=min(a,max(e-.10,0.));transformed=tomba(transformed,d,a);
  transformed=tomba(transformed,vec2(-fo.y,fo.x),tr*.20*sin(uT*15.+fa*2.)+.03*sin(uT*1.7+fa));transformed=tomba(transformed,fo,tr*.10*sin(uT*12.+fa));}
 else transformed.y*=1.-.62*clamp(bal.z,0.,1.)*(1.-smoothstep(.2,1.1,length(position.xz-bal.xy)));`).replace('#include <project_vertex>',`#include <project_vertex>
${ALT?' vFo=aFo;':''} vBg=0.;if(aBg.z>0.){vBg=1.;float k=dot(aBg.xy,aBg.xy);mvPosition.xyz+=vec3(aBg.xy,1.-k)*aBg.z*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*mvPosition;vNormal=normalize(vec3(aBg.xy*1.02,1.-k*.86));}`);
 s.fragmentShader=(ALT?'uniform vec3 uHor,uTop;varying vec3 vFo;\n':'')+'varying float vBg;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>${ALT?`
 if(vFo.x>0.){float w=abs(vFo.y),u=vFo.x,pz=1.-smoothstep(2.5,11.,length(vViewPosition));float ns=u*8.-w*2.1+.12*sin(w*6.+vFo.z*20.),me=smoothstep(.075,.015,w*(.35+.65*u))*smoothstep(1.,.75,u),la=smoothstep(.13,.02,abs(fract(ns)-.5))*smoothstep(.02,.16,w)*smoothstep(1.02,.7,w);
  diffuseColor.rgb*=1.+pz*(.22*smoothstep(.80,.97,w)*smoothstep(1.,.8,u)+.42*me+.20*la-.10*(1.-la)*smoothstep(.1,.5,w))+(texture2D(uN,vec2(u*.35+vFo.z*3.,vFo.y*.16+vFo.z)).a-.5)*.42;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.05,.75),pz*max(me,la*.5));}`:''}`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
${ALT?` // quanto do sol chega aqui, tirado da luz já somada: na sombra não brilha
 vec3 Ls=directionalLights[0].direction,Ve=normalize(vViewPosition);float nS=max(dot(normal,Ls),0.),so=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*directionalLights[0].color.g*nS*RECIPROCAL_PI,1e-3),0.,1.)*smoothstep(0.,.12,nS);
 if(vFo.x>0.){float br=pow(max(dot(normal,normalize(Ls+Ve)),0.),30.);totalEmissiveRadiance+=directionalLights[0].color*vec3(.95,1.,.80)*br*.06*so+mix(uHor,uTop,.4)*pow(1.-abs(dot(normal,Ve)),4.)*.05;}
 if(vBg>.5){float fr=pow(1.-normal.z,2.5);totalEmissiveRadiance+=mix(uHor,uTop,.5+.5*normal.y)*(.008+.15*fr)*(normal.y*.5+.6);diffuseColor.rgb*=.75+.25*normal.y;}`:''}
 // brilho molhado da baga
 if(vBg>.5)totalEmissiveRadiance+=directionalLights[0].color*(.34*smoothstep(.90,.985,dot(normal,normalize(directionalLights[0].direction+vec3(-.2,.35,1.3)))));
#endif`)}}
const uPe={value:0},uCont={value:new T.Color()},mPe=new T.MeshLambertMaterial({vertexColors:true}),mProfP=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
mPe.customProgramCacheKey=()=>'pessoa';mPe.onBeforeCompile=s=>{s.uniforms.uPe=uPe;s.uniforms.uCont=uCont;s.fragmentShader='uniform float uPe;uniform vec3 uCont;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`{float b=1.-max(dot(normal,normalize(vViewPosition)),0.);b*=b*b;totalEmissiveRadiance+=diffuseColor.rgb*uPe+uCont*b*(.35+.65*max(normal.y,0.));}`)};
// cada ponto do corpo depende de no máximo 2 ossos: metade das contas do padrão
{const ossos=(s,n)=>s.replace('#include <skinbase_vertex>','mat4 bX=getBoneMatrix(skinIndex.x),bY=getBoneMatrix(skinIndex.y);mat4 bM=bX*skinWeight.x+bY*skinWeight.y;').replace('#include <skinnormal_vertex>',n?'objectNormal=mat3(bindMatrixInverse)*(mat3(bM)*(mat3(bindMatrix)*objectNormal));':'').replace('#include <skinning_vertex>','transformed=(bindMatrixInverse*(bM*(bindMatrix*vec4(transformed,1.)))).xyz;');
 const f=mPe.onBeforeCompile;mPe.onBeforeCompile=s=>{f(s);s.vertexShader=ossos(s.vertexShader,true)};mProfP.customProgramCacheKey=()=>'pessoa';mProfP.onBeforeCompile=s=>{s.vertexShader=ossos(s.vertexShader,false)}}
// tipo de cada ponto (aT): 1 pele, 2 cabelo, 3 camisa, 4 calça, 5 lenço, 6 palha, 8 pálpebra que pisca, 9 metal, 10 madeira, 11 couro e corda, 12 couro do colete, 13 vista da camisa, 14 vidro negro. Na Alta, cada um ganha a sua textura
const peBase=mPe.onBeforeCompile;mPe.customProgramCacheKey=()=>'pessoa'+(QA.agua>1);mPe.onBeforeCompile=s=>{peBase(s);s.uniforms.uT=uT;
 s.vertexShader='uniform float uT;attribute float aT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 if(aT>7.5&&aT<8.5){float ps=fract(uT*.21+color.r*7.3),a=1.25*smoothstep(0.,.013,ps)*(1.-smoothstep(.022,.045,ps));const vec2 oc=vec2(${(1.46+.183*CABECA).toFixed(5)},${(.16*CABECA).toFixed(5)}),oe=vec2(${(.0392*CABECA).toFixed(5)},${(.0225*CABECA).toFixed(5)});vec2 q=(transformed.yz-oc)/oe;transformed.yz=oc+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))*oe;}`);
 if(QA.agua<2)return;s.uniforms.uN=U.uN;s.vertexShader='varying float vTp;varying vec3 vGr;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vTp=aT;vGr=position;');
 s.fragmentShader='uniform sampler2D uN;varying float vTp;varying vec3 vGr;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float dP=length(vViewPosition),lP=1.-smoothstep(7.,30.,dP),pP=1.-smoothstep(1.3,4.2,dP);int tP=int(vTp+.5);
 if(lP>.01){float an=atan(vGr.x,vGr.z+.004);
  if(tP>2&&tP<6||tP==13){vec2 u=vec2((vGr.x+vGr.z*.8)*1.5,vGr.y*2.7+vGr.x*.9);float f=texture2D(uN,u).a,f2=texture2D(uN,u*1.9+.3).a;diffuseColor.rgb*=1.+lP*((f-.5)*.42-.05*(1.-smoothstep(.0,.13,abs(f-.52)))+(f2-.5)*.16)+pP*.05*sin(vGr.y*430.)*sin((vGr.x+vGr.z)*430.);}
  else if(tP==2){float f=texture2D(uN,vec2(an*.95,vGr.y*.22)).r*.6+texture2D(uN,vec2(an*2.7+.3,vGr.y*.4)).r*.4;diffuseColor.rgb*=1.+lP*(f-.5)*.72;}
  else if(tP==6){float r=length(vGr.xz)+vGr.y;diffuseColor.rgb*=1.+lP*(1.-smoothstep(4.,11.,dP))*(.09*sin(r*300.)+.05*sin(an*70.)*sin(r*150.))+lP*(texture2D(uN,vec2(an*.6,r)).a-.5)*.16;}
  else if(tP==9){float f=texture2D(uN,vec2(vGr.z*2.3+vGr.x*5.,vGr.y*4.1)).a,g=texture2D(uN,vec2(vGr.z*11.,vGr.y*1.7)).r;diffuseColor.rgb*=1.+lP*((f-.5)*.34+(g-.5)*.22);}
  else if(tP==10){float f=texture2D(uN,vec2(vGr.z*.55,(vGr.y+vGr.x)*9.)).r,g=texture2D(uN,vec2(vGr.z*1.9,(vGr.y-vGr.x)*17.)).a;diffuseColor.rgb*=1.+lP*((f-.5)*.62+(g-.5)*.30);}
  else if(tP==12){vec2 u=vec2(vGr.x+vGr.z*.8,vGr.y);float f=texture2D(uN,u*4.3).a,g=texture2D(uN,u*1.1+.3).a,h=texture2D(uN,u*11.).r;diffuseColor.rgb*=1.+lP*((f-.5)*.30+(g-.5)*.34+pP*(h-.5)*.22);}
  else if(tP==14){float f=texture2D(uN,vec2(vGr.x*3.1+vGr.z*2.3,vGr.y*3.7)).a,g=.5+.5*sin((vGr.y*2.+f*.5)*62.+vGr.x*25.);diffuseColor.rgb*=1.+lP*((f-.5)*.45+pP*(g-.5)*.16);}
  else if(tP==0||tP==11)diffuseColor.rgb*=1.+lP*(texture2D(uN,vec2(vGr.x+vGr.z*.7,vGr.y)*2.2).a-.5)*.3;}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
#if NUM_DIR_LIGHTS>0
 {vec3 l=directionalLights[0].direction,lc=directionalLights[0].color;float nl=dot(normal,l);
  // a pele deixa passar um pouco de luz na beirada da sombra; o cabelo brilha em faixa
  if(tP==1||tP==7||tP==8)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.11,.028,.012)*lc*smoothstep(-.4,.05,nl)*smoothstep(.6,.1,nl);
  else if(tP==9){vec3 v=normalize(vViewPosition),h=normalize(l+v);float s=max(dot(normal,h),0.),f=1.-max(dot(normal,v),0.);totalEmissiveRadiance+=lc*(pow(s,46.)*.85+pow(s,9.)*.10)*smoothstep(0.,.2,nl)*diffuseColor.rgb+lc*vec3(.10,.14,.17)*(f*f*f+.12*max(normal.y,0.));}
  else if(tP==14){vec3 v=normalize(vViewPosition),h=normalize(l+v);float s=max(dot(normal,h),0.),f=1.-max(dot(normal,v),0.);totalEmissiveRadiance+=lc*(pow(s,70.)*.70+pow(s,10.)*.05)*vec3(.90,.84,1.)*smoothstep(0.,.2,nl)+vec3(.20,.11,.36)*f*f*(.35+.65*max(normal.y,0.));}
  else if(tP==2){vec3 h=normalize(l+normalize(vViewPosition)),t=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+normal*(texture2D(uN,vec2(atan(vGr.x,vGr.z)*2.1,.3)).r-.5)*.7);float th=dot(t,h);totalEmissiveRadiance+=(diffuseColor.rgb*.5+.04)*lc*pow(max(0.,1.-th*th),26.)*.22*smoothstep(-.1,.4,nl)*lP;}}
#endif`)};
const mPeF=new T.MeshLambertMaterial({vertexColors:true,emissive:'#8c2a1c'});mPeF.customProgramCacheKey=mPe.customProgramCacheKey;mPeF.onBeforeCompile=mPe.onBeforeCompile;      // clarão de quem levou um golpe
const mFant=new T.MeshBasicMaterial({color:'#6fe6ff',transparent:true,opacity:.32,depthWrite:false});

/* ───────── modelagem ───────── */
const M4=new T.Matrix4(),QT=new T.Quaternion(),EU=new T.Euler();
// o.b=[y0,y1,cor]: a peça começa nessa cor embaixo e chega na cor dela em cima · o.f: conta própria para o degradê
// o.n=[x,y,z,q]: a luz contorna um ponto, como em uma copa cheia · o.c: normal sempre para cima (folhas)
const P=(geo,cor,p=[0,0,0],r=[0,0,0],s=1,j=.08,o=null)=>({geo,cor,p,r,s,j,o});
function junta(ps){
 const pos=[],nor=[],col=[],bri=[],c=new T.Color(),c2=new T.Color();
 for(const q of ps){
  const g=q.geo.index?q.geo.toNonIndexed():q.geo.clone(), s=Array.isArray(q.s)?q.s:[q.s,q.s,q.s];
  M4.compose(V(...q.p),QT.setFromEuler(EU.set(...q.r)),V(...s));g.applyMatrix4(M4);g.computeVertexNormals();c.set(q.cor);
  const a=g.attributes.position.array,n=g.attributes.normal.array,o=q.o||{},b=o.b,bn=o.n;if(b)c2.set(b[2]);
  for(let i=0;i<a.length;i+=9){const v=1+(rr()-.5)*2*q.j,gg=o.g||0;bri.push(gg,gg,gg);for(let k=i;k<i+9;k+=3){const x=a[k],y=a[k+1],z=a[k+2];let nx=n[k],ny=n[k+1],nz=n[k+2];if(o.c&&ny<0){nx=-nx;ny=-ny;nz=-nz}
   if(bn){const dx=x-bn[0],dy=y-bn[1],dz=z-bn[2],l=hypot(dx,dy,dz)||1,w=bn[3];nx=lerp(nx,dx/l,w);ny=lerp(ny,dy/l,w);nz=lerp(nz,dz/l,w);const m=hypot(nx,ny,nz)||1;nx/=m;ny/=m;nz/=m}
   const e=b?(o.f?clamp(o.f(x,y,z),0,1):ss(b[0],b[1],y)):1;pos.push(x,y,z);nor.push(nx,ny,nz);col.push(min(1,lerp(c2.r,c.r,e)*v),min(1,lerp(c2.g,c.g,e)*v),min(1,lerp(c2.b,c.b,e)*v))}}}
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aG',new T.Float32BufferAttribute(bri,1));return g}
const cil=(a,b,h,n=7)=>new T.CylinderGeometry(a,b,h,n), cub=(x,y,z)=>new T.BoxGeometry(x,y,z), ico3=(r,d=0)=>new T.IcosahedronGeometry(r,d), con=(r,h,n=8)=>new T.ConeGeometry(r,h,n);
function amassa(g,q){const a=g.attributes.position;const m={};for(let i=0;i<a.count;i++){const k=[a.getX(i),a.getY(i),a.getZ(i)].map(v=>v.toFixed(2)).join();const f=m[k]??(m[k]=1+(rr()-.5)*q);a.setXYZ(i,a.getX(i)*f,a.getY(i)*f,a.getZ(i)*f)}return g}
// escurece a parte de baixo de um modelo pronto, como a sombra que o chão faz
function assenta(g,y0,y1,k){const p=g.attributes.position.array,c=g.attributes.color.array;for(let i=0;i<p.length;i+=3){const v=lerp(k,1,ss(y0,y1,p[i+1]));c[i]*=v;c[i+1]*=v;c[i+2]*=v}return g}
const tubo=(a,b,h,n=6)=>new T.CylinderGeometry(a,b,h,n,1,true);
const malha=(ps,mat=mS,som=true)=>{const m=new T.Mesh(Array.isArray(ps)?junta(ps):ps,mat);m.castShadow=som;m.receiveShadow=true;return m};
// folha de palmeira: um triângulo por folíolo, com a borda recortada
function folha(L,w,N=7){const p=[],pt=i=>{const s=i/N;return[L*s*(1-.1*s),L*(.5*s-.86*s*s)]};
 for(let i=0;i<N;i++){const[a,b]=pt(i),[d,e]=pt(i+1),l=w*(.5+.95*sin(PI*min(1,i/N*.8+.16))),[f,g]=pt(min(N+.3,i+1.55));for(const k of[-1,1])p.push(a,b,0, d,e,0, f,g-l*.3,l*k)}
 const[a,b]=pt(N-1),[d,e]=pt(N+.9);p.push(a,b,-w*.16,a,b,w*.16,d,e,0);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
const G={};
{const ps=[];let x=0,y=0;const N=7;for(let i=0;i<N;i++){const nx=1.25*pow((i+1)/N,2),h=.82;ps.push(P(tubo(.135-.008*i,(i?.205:.27)-.01*i,h+.08,6),i%2?'#a87c50':'#bd9060',[(x+nx)/2,y+h/2,0],[0,0,-atan2(nx-x,h)],1,.06,{b:[-.2,1.6,'#6d4a2c']}));x=nx;y+=h}
 const X=x,Y=y;for(let i=0;i<9;i++){const L=2.8+(i%3)*.3;ps.push(P(folha(L,.6),['#5cae3e','#46993a','#74c047'][i%3],[x,y+.02,0],[0,i*2*PI/9+.2,(i%2)*.24-.02],1,.08,{c:1,n:[X,Y-2.6,0,.5],b:[0,1,'#1f6a37'],f:(a,b,c)=>hypot(a-X,c)/2.3}))}
 const cs=[];
 // dois cachos: haste curva que sai da coroa e os cocos encostados uns nos outros, do verde ao maduro
 const coco=(cx,cy,cz,r,k,b)=>{cs.push(P(new T.DodecahedronGeometry(r*1.12,0),k,[cx,cy,cz],[.15,cx*7,.12],[.92,1.14,.92],.03,{n:[cx,cy-r*.75,cz,1],b:[cy-r*1.2,cy+r*.5,b]}))};
 for(const[a,L]of[[.6,[[.33,-.4,.02,.16,'#b07d4c','#80542f'],[.22,-.6,.15,.155,'#c08a4e','#8a5c30'],[.36,-.66,-.06,.15,'#9c6a40','#6f4828'],[.25,-.46,-.2,.15,'#a9cc5c','#7da23f']]],[3.5,[[.32,-.4,.02,.155,'#aed060','#7fa541'],[.24,-.6,-.12,.15,'#d3bd55','#9a9139'],[.32,-.6,.15,.155,'#a87446','#774d2b']]]]){const c=cos(a),e=sin(a);
  for(const[x,y,z,r,k,b]of L)coco(X+x*c-z*e,Y+y+.05,x*e+z*c,r,k,b);for(const[u,v,w,h]of[[.1,-.1,-.75,.24],[.25,-.24,-.3,.2]])cs.push(P(tubo(.022,.028,h,3),'#b59a45',[X+u*c,Y+v,u*e],[0,-a,w]))}
 for(const a of[.6,3.5])ps.push(P(ico3(.24,0),'#7d5433',[X+.27*cos(a),Y-.42,.27*sin(a)],[0,a,0],[1,1.15,1],.08));
G.cocos=junta(cs);G.palma=junta(ps)}
const faceT=(...v)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([v[0],v[1],v[2],v[0],v[2],v[3]].flat(),3));return g};
// galho: madeira que segue um caminho torto. pontos: [x,y,z,raio]
function galho(L,n=5){const p=[],A=V(),B=V(),D=V(),R=L.map(([x,y,z,r],i)=>{const a=L[max(0,i-1)],b=L[min(L.length-1,i+1)];D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();A.set(abs(D.y)>.9?1:0,abs(D.y)>.9?0:1,0).cross(D).normalize();B.crossVectors(D,A);return Array.from({length:n},(_,j)=>{const t=j/n*2*PI,c=cos(t)*r,s=sin(t)*r;return[x+A.x*c+B.x*s,y+A.y*c+B.y*s,z+A.z*c+B.z*s]})});
 for(let i=0;i<L.length-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n,a=R[i][j],b=R[i][k],c=R[i+1][k],d=R[i+1][j];p.push(...a,...b,...c);if(L[i+1][3]>.012)p.push(...a,...c,...d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
const raizes=(n,r,k,b,q=1)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI+.5+(i%2)*.35,c=cos(a),s=sin(a);return P(galho([[c*r*.35,.42*q,s*r*.35,r*.42],[c*r*1.75*q,-.12,s*r*1.75*q,.03]],3),k,[0,0,0],[0,0,0],1,.08,{b:[-.1,.6,b]})});
/* árvore da mata: raízes, tronco torto, galhos à vista e copa em tufos, clara em cima e azulada na sombra; cipós pendurados */
{const T1=['#4f9c44','#63b04a','#458f45','#76bf50','#59a848','#86cc56','#5cab48','#9bd860'],cx=MOVEL?[[0,3.55,0,1.4],[1.1,3.2,.35,1.02],[-1.05,3.25,-.3,1.05],[.1,3.3,-1.1,.92],[-.25,3.2,1.1,.92],[.3,4.55,.1,1.02]]:[[0,3.55,0,1.4],[1.15,3.2,.35,1],[-1.05,3.3,-.35,1.05],[.25,3.3,-1.15,.92],[-.35,3.15,1.1,.95],[.4,4.5,.15,1],[-.55,4.25,.45,.72],[.85,4.0,-.6,.7]],V0=(y,h)=>({n:[0,3.0,0,.72],b:[2.35,y+h*.75,'#2f7a4c']});
G.arvore=junta([P(galho([[0,-.25,0,.36],[.05,.55,.02,.25],[-.06,1.5,.06,.2],[.05,2.7,0,.15]],6),'#8a5f3b',[0,0,0],[0,0,0],1,.08,{b:[-.1,1.7,'#4c3220']}),...raizes(3,.36,'#7a5232','#4a3120'),P(galho([[-.02,1.65,.05,.1],[.5,2.25,.2,.075],[1.0,2.95,.35,.05]],4),'#7a5232'),P(galho([[0,1.95,.03,.09],[-.55,2.55,-.2,.06],[-.95,3.0,-.3,.045]],4),'#855a38'),
  ...cx.map(([x,y,z,r],i)=>P(amassa(ico3(r,0),.22),T1[i],[x,y,z],[i*1.3,i*2.1,0],[1,.82,1],.07,V0(y,r))),
  ...[[.95,2.55,.75,.95],[-.9,2.6,-.85,.8],[-.65,2.5,.95,.65]].map(([x,y,z,h],i)=>P(galho([[x,y+.3,z,.022],[x+.05,y-h,z+.04,.014]],3),i?'#4d8f3c':'#5fa348'))])}
/* pinheiro: saias tortas que caem nas pontas, com a neve acumulada em cima de cada uma */
function saiaP(r,h,n,q){const p=[],t=i=>{const a=i*PI/n+q,k=i%2?.7:1.1;return[cos(a)*r*k,i%2?-h*.26:-h*.5-r*.1,sin(a)*r*k]};for(let i=0;i<2*n;i++)p.push(0,h/2,0,...t(i+1),...t(i));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
G.pinheiro=junta([P(galho([[0,-.25,0,.3],[.02,.5,0,.2],[0,1.7,0,.14]],5),'#7a553a',[0,0,0],[0,0,0],1,.08,{b:[-.1,1.2,'#47301f']}),P(saiaP(.75,.34,4,.3),'#ffffff',[0,.1,0],[0,0,0],1,.02,{b:[-.1,.2,'#c3dcee']}),...[0,1,2,3,4].flatMap(i=>{const y=1.5+i*.76,r=1.52-i*.27,x=(i%2?.05:-.04)*i*.5,o={n:[0,y-1.3,0,.4],b:[y-.75,y+.55,i<2?'#174840':'#1c5449']};return[P(saiaP(r,1.42-i*.04,i>3?5:7,i*.7),i%2?'#3a8a72':'#2f7a66',[x,y,0],[.03*(i%3-1),0,.04*(i%2?1:-1)],1,.07,o),...(i>3?[P(saiaP(r*.86,.92,4,.4),'#ffffff',[x,y+.3,0],[0,0,0],1,.02,{n:[0,y-1,0,.55],b:[y-.25,y+.4,'#bcd8ec']})]:[P(saiaP(r*.8,.78,6,i*.7+.25),'#ffffff',[x,y+.36,0],[.05*(i%3-1),0,.05*(i%2?1:-1)],1,.02,{n:[0,y-1.2,0,.55],b:[y-.12,y+.45,'#bcd8ec']})])]})]);
/* árvore queimada: tronco retorcido, galhos quebrados e brasa nas frestas */
G.seca=junta([P(galho([[0,-.25,0,.36],[.12,.8,.06,.22],[-.12,1.8,-.06,.165],[.16,2.8,.1,.11],[.05,3.75,.02,.03]],6),'#40332f',[0,0,0],[0,0,0],1,.12,{b:[-.1,2.6,'#1f1817']}),...raizes(4,.36,'#382c2a','#1f1817'),P(galho([[-.08,1.7,-.05,.1],[.55,2.25,-.15,.065],[.75,3.0,-.05,.02]],4),'#473a36'),P(galho([[-.02,2.1,-.02,.09],[-.62,2.5,.2,.06],[-1.0,2.45,.42,.045],[-1.15,3.05,.5,.012]],4),'#382c2a'),P(galho([[.14,2.75,.08,.07],[-.1,3.2,-.42,.045],[.05,3.65,-.62,.01]],3),'#473a36'),P(galho([[.1,1.05,.05,.06],[.5,1.35,.35,.03]],3),'#382c2a'),
  ...[[.3,.45,.13,.3,.5],[.11,1.05,.21,.05,.55],[-.22,.55,.17,-.7,.42],[.0,1.75,.12,.2,.4]].map(([x,y,z,a,h],i)=>P(faceT([-.028,-h/2,0],[.034,-h*.3,0],[.018,h/2,0],[-.024,h*.35,0]),i%2?'#ff8a2b':'#ff5a14',[x,y,z],[0,a+.4,.12],1,0))]);
/* rochas: blocos de faces largas, com cascalho em volta */
G.rocha=junta([P(amassa(new T.DodecahedronGeometry(1,0),.26),'#c2c0b4',[-.05,.4,0],[.3,.5,.12],[1.12,.86,.98],.1,{b:[-.05,1.05,'#6c6a62']}),P(amassa(new T.DodecahedronGeometry(.62,0),.28),'#aeaca1',[.8,.2,.42],[1,.4,.5],[1,.9,1],.1,{b:[-.1,.7,'#625f58']}),P(amassa(ico3(.34,0),.3),'#b9b6aa',[-.92,.08,.55],[0,1,0],[1,.8,1],.1,{b:[-.1,.35,'#66645f']}),P(amassa(ico3(.2,0),.3),'#a3a196',[.25,.05,1.02],[1,0,0],1,.1,{b:[-.1,.2,'#66645f']})]);
/* pedra negra: colunas de basalto de seis lados */
G.negra=junta([[0,0,.44,1.62,0,0],[.62,.2,.36,1.12,.05,-.09],[-.52,.38,.37,1.28,.06,.1],[.12,-.62,.36,.98,-.1,0],[-.55,-.42,.32,.7,-.09,.1],[.45,.78,.28,.52,.12,-.05]].flatMap(([x,z,r,h,a,b],i)=>[P(tubo(r*.93,r*1.04,h+.35,6),['#5f545b','#6d6169','#574d54'][i%3],[x,(h-.35)/2,z],[a,i*.4,b],1,.1,{b:[-.1,h,'#241d21']}),P(new T.CircleGeometry(r*.93,6).rotateX(-PI/2),['#8b7d86','#9a8b94','#81747c'][i%3],[x-sin(b)*h*.5,h-.004,z+sin(a)*h*.5],[a,i*.4,b],1,.05)]));
/* cristais de gelo: prismas com a ponta lapidada saindo da neve */
G.cristal=junta([[0,0,.33,2.15,.08,.1],[.52,.12,.24,1.5,.05,-.42],[-.42,.28,.22,1.3,.35,.4],[.12,-.46,.2,1.05,-.5,-.08],[-.3,-.34,.15,.78,-.4,.5]].flatMap(([x,z,r,h,a,b],i)=>{const c=['#d9f6ff','#b9ecfb','#e9fcff','#a9e2f7','#c9f1ff'][i],o={b:[-.1,h*.8,i%2?'#2f86c4':'#3f97cf']},g=(q,y)=>P(q.translate(0,y,0),c,[x,-.1,z],[a,i,b],1,.14,o);return[g(tubo(r*.88,r,h*.72,6),h*.36),g(new T.ConeGeometry(r*.88,h*.3,6,1,true),h*.87)]}).concat([P(ico3(.62,0),'#ffffff',[0,-.02,0],[0,.3,0],[1.15,.24,1],.03,{b:[-.1,.15,'#cfe2f0']})]));
/* arbusto: moita de folhas pontudas com frutinhas */
{const o={n:[0,.05,0,.62],b:[0,.85,'#246b35']},f=[];for(let i=0;i<12;i++){const a=i*2.4,e=.35+(i%4)*.24,g=new T.BufferGeometry(),l=.5+(i%3)*.09;g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.11, 0,l,0, 0,0,.11],3));f.push(P(g,['#8ed060','#6fbf4e','#a4de6c'][i%3],[cos(a)*cos(e)*.42,.36+sin(e)*.34,sin(a)*cos(e)*.42],[0,-a,-(PI/2-e)],1,.06,o))}
G.arbusto=junta([[0,.42,0,.6,'#74c052'],[.48,.32,.18,.44,'#8ed060'],[-.42,.31,-.2,.42,'#5fad4a'],[-.12,.28,.46,.38,'#7cc658'],[.14,.3,-.45,.37,'#69b64e']].map(([x,y,z,r,c],i)=>P(amassa(ico3(r,0),.2),c,[x,y,z],[i,i*2,0],[1,.86,1],.07,o)).concat(f,[0,1,2,3,4,5,6].map(i=>{const f=[.1,.5,.95][i%3],a=i*.9+.2,x=cos(a)*cos(f)*.66,y=.42+sin(f)*.55,z=sin(a)*cos(f)*.66;return P(new T.OctahedronGeometry(.1,0),i%3==1?'#ff7a4a':'#ff4358',[x,y,z],[i,i,0],[1,1.12,1],.03,{n:[x,y,z,1],b:[y-.09,y+.06,'#a81f38']})})))}
/* enfeites do chão: samambaia e cogumelos na mata, montinhos de neve no gelo, pedras com brasa no vulcão */
G.cogumelo=junta([[0,0,.2,.15,'#e8503c'],[.17,.1,.13,.1,'#e8503c'],[-.1,.16,.1,.085,'#f0a33c']].flatMap(([x,z,h,r,c])=>[P(tubo(r*.28,r*.4,h,4),'#f6ead2',[x,h/2-.02,z]),P(new T.ConeGeometry(r,r*.85,5,1,true),c,[x,h+r*.25,z],[0,x*9,0],1,.05,{b:[h-.02,h+r*.5,'#8f2b22']}),P(new T.CircleGeometry(r*.96,5).rotateX(PI/2),'#efe0c4',[x,h-r*.16,z])]));
G.neve=junta([P(amassa(ico3(.62,0),.2),'#ffffff',[0,-.02,0],[0,.4,0],[1.25,.36,1],.02,{b:[-.1,.2,'#c6dcec']}),P(amassa(ico3(.34,0),.2),'#ffffff',[.62,-.03,.22],[0,1,0],[1.1,.4,1],.02,{b:[-.1,.12,'#c6dcec']}),P(con(.07,.42,4),'#bfe8f8',[-.42,.14,.3],[.15,0,.3],1,.1,{b:[0,.35,'#5fb0da']})]);
G.lasca=junta([P(amassa(ico3(.26,0),.35),'#4a3f45',[0,.06,0],[0,.4,0],[1.2,.8,1],.12,{b:[-.05,.22,'#201a1d']}),P(new T.OctahedronGeometry(.17,0),'#574b52',[.33,.03,.12],[1,.4,.3],1,.12,{b:[-.05,.14,'#201a1d']}),P(new T.OctahedronGeometry(.12,0),'#3f353a',[-.24,.02,.22],[.4,1,1],1,.12),P(new T.CircleGeometry(.19,5).rotateX(-PI/2),'#e2500f',[.12,.05,.22],[0,.2,0],[1.5,1,1],.05),P(new T.CircleGeometry(.1,4).rotateX(-PI/2),'#ffb03a',[.13,.065,.22],[0,.6,0],[1.6,1,1],.05)]);
G.concha=junta([P(con(.16,.3,6),'#ffd9d2',[0,.08,0],[1.4,0,.4])]);

/* pessoa: malha única com 11 articulações. Cada anel do corpo diz de quais ossos ele depende */
const CABECA=.885,OSSO={quadril:[0,.84,0,-1],corpo:[0,.93,0,0],cab:[0,1.46,0,1],bE:[.262,1.32,0,1],aE:[.29,1.06,0,3],bD:[-.262,1.32,0,1],aD:[-.29,1.06,0,5],pE:[.108,.82,0,0],jE:[.112,.455,0,7],pD:[-.108,.82,0,0],jD:[-.112,.455,0,9],tE:[.113,.095,0,8],tD:[-.113,.095,0,10],fM:[-.29,.765,.005,6],fP:[-.29,.765,.005,6],fL:[-.29,.765,.005,6],fH:[-.29,.765,.005,6],fA:[.29,.765,.005,4],fC:[.29,.765,.125,17],fB:[.29,.765,-.115,17],fN:[.29,.972,.005,17],fF:[.29,.972,.005,20],fQ:[-.262,1.15,-.27,24],fR:[-.215,1.07,-.25,24],mo:[0,1.3,-.16,1],cR:[0,1.513,-.168,2],lE:[.03,1.36,.14,1],dE:[.118,.022,.11,11],dD:[-.118,.022,.11,12],gE:[.323,.752,.005,4],gD:[-.323,.752,.005,6]},NO=Object.keys(OSSO),NG=[...NO.slice(0,18),'dE','dD','gE','gD'],iO=Object.fromEntries(NO.map((k,i)=>[k,i]));
// cores de marcação: servem só para saber qual peça é cada ponto; a cor de verdade entra em pinta()
const MARCA={pele:'#900000',cab:'#009000',cam:'#000090',cal:'#909000',len:'#900090',cha:'#009090',boc:'#90603a'},PARTE_COR=['',...Object.keys(MARCA)];
/* gq: o grupo de cada peça. 0 corpo · 20 e 21 cabeça comum do machado e da picareta · de 1 a 19 equipamento, que só entra no corpo de quem tem: 1 espada, 2 espada de obsidiana, 3 escudo, 4 armadura de ferro, 5 de obsidiana, 7 machado de ferro, 9 e 10 picareta de ferro e de ouro.
   eq: monta só o equipamento, no mesmo corpo. soFer costura os dois em uma malha só: ninguém paga um desenho a mais */
const ARM_=[{b:'#8d9ca6',m:'#a7b4bd',c:'#dbe4e9',e:'#5d6b74',l:'#d3a03c'},{b:'#4b3a70',m:'#6a529c',b2:'#3a2c58',c:'#b79be8',e:'#2a2040',l:'#b5853a'}];
const moldeP=(...a)=>tudo(moldePP(...a));function*moldePP(fem,corte,longe=false,pi='',nv=1,eq=0){
 let FP=eq?[]:null;      // no equipamento, cada peça vira uma tarefa e é cortada em um passo só dela
 const alta=nv>1,PR=!!pi,CAP=pi=='c',BAR=pi=='b',LI=BAR?['#dcd6c6','#2f4a6d']:['#ece3cf','#b03a34'],o={fem,moc:!PR,...MARCA},tagDe=new Map(PARTE_COR.slice(1).map((k,i)=>[MARCA[k],i+1])),tag=[];let tg=0;
 const tip=[],gr=[];let pl=0,gq=0;const nao=()=>gq>0&&gq<20?!eq:!!eq,pos=[],nor=[],col=[],si=[],sw=[],c=new T.Color(),A=V(),B=V(),N=V(),cl=(h,k)=>{const r='#'+c.set(h).multiplyScalar(k).getHexString(),g=tagDe.get(h);if(g)tagDe.set(r,g);return r};
 const vt=(p,n,q,k,b)=>{gr.push(gq);tag.push(tg);tip.push(pl||tg);pos.push(...p);nor.push(...n);col.push(min(1,q.r*k),min(1,q.g*k),min(1,q.b*k));const x=[0,0,0,0],w=[0,0,0,0];b.forEach(([i,v],j)=>{x[j]=iO[i];w[j]=v});si.push(...x);sw.push(...w)};
 // anel: [y, raio x, raio z, centro x, centro z, ossos, cor até o próximo anel (texto ou função do ângulo), sombra]
 const tubo=(R,n,{q=1,fecha=0,onda=null,pula=null,giro=0,dobra=null,dentro=0}={})=>{if(nao())return;if(longe){n=max(4,(n+1)>>1);dobra=null}const desce=(!onda&&R[R.length-1][0]<R[0][0]-.05)!=!!dentro,sg=desce?-1:1,pt=(i,j)=>{const r=R[i],a=j/n*2*PI+giro,ca=cos(a),sa=sin(a),f=v=>Math.sign(v)*pow(abs(v),q),d=dobra?1+dobra(a,r[0]):1;return[r[3]+f(ca)*r[1]*d,r[0]+(onda?onda(a,i):0),r[4]+f(sa)*r[2]*d]},nm=(i,j)=>{const a=pt(max(0,i-1),j),b=pt(min(R.length-1,i+1),j),d=pt(i,j-.5),e=pt(i,j+.5);A.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);B.set(e[0]-d[0],e[1]-d[1],e[2]-d[2]);N.crossVectors(A,B);if(N.lengthSq()<1e-12)N.set(0,i?1:-1,0);N.normalize().multiplyScalar(sg);return[N.x,N.y,N.z]};
  for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const am=(j+.5)/n*2*PI+giro;if(pula&&pula(am,i))continue;let k=R[i][6];if(typeof k=='function')k=k(am,j);c.set(k);tg=tagDe.get(k)||0;const cc=c.clone(),v=1,P=desce?[[i,j],[i,j+1],[i+1,j],[i,j+1],[i+1,j+1],[i+1,j]]:[[i,j],[i+1,j],[i,j+1],[i,j+1],[i+1,j],[i+1,j+1]];for(const[a,b]of P)vt(pt(a,b),nm(a,b),cc,v*(R[a][7]??1)*(dobra?min(1.12,1+dobra(b/n*2*PI+giro,R[a][0])*5):1),R[a][5].call?R[a][5](...pt(a,b)):R[a][5])}
  if(fecha){const f=(i,up)=>{const r=R[i];let k=R[min(i,R.length-2)][6];if(typeof k=='function')k=k(0,0);c.set(k);tg=tagDe.get(k)||0;const cc=c.clone();for(let j=0;j<n;j++){const a=pt(i,j),b=pt(i,j+1),m=[r[3],r[0]+(onda?onda(0,i):0),r[4]];for(const p of up?[m,b,a]:[m,a,b])vt(p,[0,up?1:-1,0],cc,r[7]??1,r[5].call?r[5](...p):r[5])}};if(fecha&1)f(0,false);if(fecha&2)f(R.length-1,true)}};
 const duro=(ps,b,fino=1)=>{if(longe&&fino||nao())return;if(FP){const a=gq,e=pl;FP.push(()=>{gq=a;pl=e;duro(ps,b,fino)});return}for(const q of ps){const g=junta([q]),t=tagDe.get(q.cor)||0,p=g.attributes.position.array,n=g.attributes.normal.array,k=g.attributes.color.array;for(let i=0;i<p.length;i+=3){const w=b.call?b(p[i],p[i+1],p[i+2]):0;gr.push(gq);tag.push(t);tip.push(pl==12?12:eq&&pl?pl:t);pos.push(p[i],p[i+1],p[i+2]);nor.push(n[i],n[i+1],n[i+2]);col.push(k[i],k[i+1],k[i+2]);si.push(iO[w?w[0]:b],w?iO[w[1]]:0,0,0);sw.push(w?1-w[2]:1,w?w[2]:0,0,0)}}};
 // partes macias (dedos, rosto): mantêm a luz arredondada. Só no modelo de perto
 const casca=(g,k,b,sb=1)=>{if(longe||nao())return;const h=g.index?g.toNonIndexed():g,p=h.attributes.position.array,n=h.attributes.normal.array,B_=[[b,1]];c.set(k);tg=tagDe.get(k)||0;const cc=c.clone();for(let i=0;i<p.length;i+=3)vt([p[i],p[i+1],p[i+2]],[n[i],n[i+1],n[i+2]],cc,sb.call?sb(p[i],p[i+1],p[i+2]):sb,B_)};
 const bola=(r,p,ro,k,b,nu=8,nv=6,sb=1,ate=PI)=>{if(!longe)casca(new T.SphereGeometry(1,nu,nv,0,2*PI,0,ate).applyMatrix4(new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(...ro)),V(...r))),k,b,sb)};
 // meia: só a frente de uma bola achatada, virada para +z e girada de lado
 const meia=(r,p,ya,k,b,nu=8,nv=2,sb=1,ate=PI/2)=>{if(!longe)casca(new T.SphereGeometry(1,nu,nv,0,2*PI,0,ate).rotateX(PI/2).scale(...r).rotateY(ya).translate(...p),k,b,sb)};
 // fio: tubo liso que passa pelos pontos [x,y,z,raio], fechado em ponta
 const fio=(L_,n,k,b,sb=1,ini=0,b2=null,cor_=1)=>{if(longe||nao())return;const p=[],no=[],D=V(),X=V(),Y=V(),R_=L_.map(([x,y,z,r],i)=>{const a=L_[max(0,i-1)],e=L_[min(L_.length-1,i+1)];D.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]).normalize();X.set(abs(D.y)>.9?1:0,abs(D.y)>.9?0:1,0).cross(D).normalize();Y.crossVectors(D,X);return{d:D.clone(),v:Array.from({length:n},(_,j)=>{const t=j/n*2*PI,v=X.clone().multiplyScalar(cos(t)).addScaledVector(Y,sin(t));return[[x+v.x*r,y+v.y*r,z+v.z*r],[v.x,v.y,v.z]]})}}),t3=(...l)=>{for(const[a,e]of l){p.push(...a);no.push(...e)}};
  for(let i=0;i<R_.length-1;i++)for(let j=0;j<n;j++){const q=(j+1)%n,a=R_[i].v[j],e=R_[i].v[q],f=R_[i+1].v[q],g=R_[i+1].v[j];t3(a,e,f);t3(a,f,g)}
  for(const[i,s_]of ini?[[0,-1],[R_.length-1,1]]:[[R_.length-1,1]]){const q=L_[i],d=R_[i].d,m=[[q[0]+d.x*q[3]*.8*s_,q[1]+d.y*q[3]*.8*s_,q[2]+d.z*q[3]*.8*s_],[d.x*s_,d.y*s_,d.z*s_]];for(let j=0;j<n;j++){const a=R_[i].v[j],e=R_[i].v[(j+1)%n];s_>0?t3(a,e,m):t3(e,a,m)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));const i0=pos.length;casca(g,k,b,sb);if(b2){const m=b2[1];for(let i=i0;i<pos.length;i+=3)if(m(pos[i],pos[i+1],pos[i+2])){si[i/3*4]=iO[b2[0]]}}};
 // mão meio fechada, com os quatro dedos em volta do cabo da ferramenta e o polegar por cima
 const mao=(k,x,b)=>{const e=o.fem?.84:.92,q=([a,y,z,r])=>[x+a*k*e,.8+(y-.8)*e,.005+z*e,r*e],so=(X_,y)=>.86+.14*ss(.725,.765,y);
  bola([.0235*e,.043*e,.043*e],q([.018,.798,0,0]).slice(0,3),[0,0,-.12*k],o.pele,b,7,5);
  for(let i=0;i<4;i++){const z=.0335-.0222*i,r=[.0118,.0127,.0122,.0105][i],d=[0,.004,.001,-.005][i];fio((k<0?[[.029,.781,z,r*1.06],[.036,.75-d,z,r*1.04],[.012,.7265-d,z,r],[-.0185,.7335-d,z,r*.96],[-.03,.757-d*.5,z*.96,r*.86]]:[[.029,.781,z,r*1.06],[.035,.752-d,z,r*1.04],[.013,.7315-d,z,r],[-.0095,.7395-d,z,r*.96],[-.0135,.762-d*.5,z*.96,r*.86]]).map(q),4,o.pele,b,so,0,[k>0?'gE':'gD',(X_,Y_)=>(X_-x)*k<.034&&Y_<.7665])}
  fio([[.012,.818,.03,.0165],[-.008,.803,.048,.0155],[k<0?-.027:-.02,.785,.045,.0135],[k<0?-.035:-.024,.768,.031,.0112]].map(q),5,cl(o.pele,1.02),b)};
 const almofada=(w,h,d,x,y,z,k,b,n=10)=>tubo([[y-h/2,w*.4,d*.38,x,z,b,k,.72],[y-h*.4,w*.5,d*.5,x,z,b,k,.8],[y+h*.36,w*.5,d*.5,x,z,b,k],[y+h/2,w*.4,d*.36,x,z,b,k]],n,{q:.55,fecha:3});
 const nn=(a,b)=>longe?a:b,amassado=(q,a,b)=>(an,y)=>{const v=ss(a-.03,a+.02,y)*ss(b+.03,b-.02,y);return v?q*v*(sin(3*an+y*41)+.7*sin(5*an-y*57+1)):0},cou='#7d4f2c',couE='#5a371f',T1=[['corpo',1]],frente=a=>abs(dif(a,PI/2)),F=!!o.fem,zp=F?.012:0;
 /* superfície lisa: f(u,v) devolve o ponto. O lado de fora é descoberto sozinho, a partir do meio do corpo (o.c). duas: aparece dos dois lados */
 const sup=(f,nu,nw,k,b,o_={})=>{if(nao())return;if(FP){const a=gq,e=pl;FP.push(()=>{gq=a;pl=e;sup(f,nu,nw,k,b,o_)});return}const e=.004,C_=o_.c||[0,null,0],P=[],q3=(u,v)=>f(u,v);let s=0;for(let i=0;i<=nu;i++){P.push([]);for(let j=0;j<=nw;j++){const u=i/nu,v=j/nw,p=q3(u,v),a=q3(min(1,u+e),v),b_=q3(max(0,u-e),v),d=q3(u,min(1,v+e)),g=q3(u,max(0,v-e));A.set(a[0]-b_[0],a[1]-b_[1],a[2]-b_[2]);B.set(d[0]-g[0],d[1]-g[1],d[2]-g[2]);N.crossVectors(A,B);if(N.lengthSq()<1e-14)N.set(p[0]-C_[0],.2,p[2]-C_[2]);N.normalize();P[i].push([p,[N.x,N.y,N.z],u,v]);s+=N.x*(p[0]-C_[0])+N.y*(C_[1]==null?0:p[1]-C_[1])+N.z*(p[2]-C_[2])}}
  s=s<0?-1:1;const bo=p=>b.call?b(p[0],p[1],p[2]):b,pinta=(a,cc,m)=>vt(a[0],m<0?a[1].map(x=>-x):a[1],cc,(o_.sh?o_.sh(a[2],a[3],a[0]):1)*(m*s<0&&o_.duas?.8:1),bo(a[0]));
  for(let i=0;i<nu;i++)for(let j=0;j<nw;j++){const q=[P[i][j],P[i+1][j],P[i+1][j+1],P[i][j+1]],h=k.call?k((i+.5)/nu,(j+.5)/nw):k;c.set(h);tg=tagDe.get(h)||0;const cc=c.clone();for(const m of o_.duas?[1,-1]:[s])for(const t of m>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])pinta(q[t],cc,m)}};
 // curva macia por uma tabela [altura, a, b, c...]
 const curva=T_=>{const L_=T_[0].length;return y=>{let i=0;while(i<T_.length-2&&y>T_[i+1][0])i++;const a=T_[i],b=T_[i+1],h=b[0]-a[0],u=clamp((y-a[0])/h,0,1),m=(j,e)=>{const p=T_[max(0,j-1)],q=T_[min(T_.length-1,j+1)];return(q[e]-p[e])/((q[0]-p[0])||1)},u2=u*u,u3=u2*u,r=[];for(let e=1;e<L_;e++)r.push((2*u3-3*u2+1)*a[e]+(u3-2*u2+u)*h*m(i,e)+(3*u2-2*u3)*b[e]+(u3-u2)*h*m(i+1,e));return r}},
  // caminho macio por pontos no espaço
  trilho=L_=>{const n=L_.length-1;return t=>{const x=clamp(t,0,1)*n,i=min(n-1,floor(x)),u=x-i,p=j=>L_[clamp(j,0,n)],a=p(i-1),b=p(i),d=p(i+1),e=p(i+2);return[0,1,2].map(q=>.5*(2*b[q]+(d[q]-a[q])*u+(2*a[q]-5*b[q]+4*d[q]-e[q])*u*u+(3*b[q]-a[q]-3*d[q]+e[q])*u*u*u))}},
  sino=(y,m,l)=>Math.exp(-(((y-m)/l)**2)),Z=(a,b,d,e=a)=>longe?e:nv>1?b>=1&&d>b?max(b,ceil(lerp(b,d,.42))):lerp(b,d,.42):nv?b:a,faixa=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
 // corpo: meia largura, meia fundura e quanto o meio vai para a frente, em cada altura. A coluna faz a curva em S
 const TOR=curva(o.fem?[[.685,.022,.040,-.002],[.715,.080,.090,-.006],[.755,.152,.132,-.011],[.82,.203,.160,-.014],[.88,.194,.150,-.008],[.96,.162,.128,.000],[1.04,.163,.130,.004],[1.13,.186,.148,.010],[1.19,.198,.162,.014],[1.27,.203,.149,.002],[1.33,.178,.128,-.010],[1.365,.128,.106,-.014],[1.395,.082,.082,-.010],[1.43,.061,.066,-.002],[1.51,.057,.063,.008]]:[[.685,.022,.040,-.002],[.715,.078,.086,-.004],[.755,.146,.124,-.007],[.82,.190,.152,-.010],[.89,.191,.149,-.005],[.98,.184,.138,.004],[1.08,.200,.150,.007],[1.19,.228,.167,.008],[1.28,.238,.162,-.003],[1.335,.206,.141,-.013],[1.37,.146,.116,-.016],[1.40,.094,.091,-.012],[1.43,.071,.077,-.004],[1.51,.066,.072,.008]]),
  noTor=(a,y,f=0)=>{const[x,z,m]=TOR(y);return[cos(a)*(x+f),y,m+sin(a)*(z+f)]},yB=F?.985:.915,yT=F?1.342:1.352,
  dob=(a,y)=>1+.016*sin(3*a+y*27)*ss(.95,1.05,y)*(1-ss(1.28,1.34,y))+.014*sin(y*88+2*sin(2*a+.6))*sino(y,1.0,.05),fora=(a,y,d=0)=>{const b=1-ss(yB,yB+.16,y);return noTor(a,y,.0155+d+.012*b+(dob(a,y)-1)*.19+.010*sin(6*a+.8)*b*b+(F?.010*b*sin(a*2):0))},osT=(x,y)=>{const w=1-ss(.86,1.10,y);return y>1.40?[['corpo',1-ss(1.40,1.49,y)],['cab',ss(1.40,1.49,y)]]:[['corpo',1-w],['quadril',w]]},FR=PI/2;
 // tronco: colete aberto na frente, com a camisa clara por baixo
 const cv=a=>frente(a)<.5?'#f6eedc':o.cam;
 // pirata: camisa listrada (ou a do capitão) entre as duas bandas do colete, com faixa na cintura
 if(PR){const pf=y=>{const l=[[.94,.212,.163,0],[1.04,.208,.158,0],[1.17,.236,.17,0],[1.28,.243,.166,-.005],[1.35,.195,.142,-.01]];let i=0;while(i<3&&y>l[i+1][0])i++;const q=clamp((y-l[i][0])/(l[i+1][0]-l[i][0]),0,1);return[1,2,3].map(e=>lerp(l[i][e],l[i+1][e],q))},fx=CAP?'#1d1712':o.len,ab=CAP?.55:.8,N_=longe?6:9,R=[[.79,.185,.145,0,0,[['quadril',1]],o.cal,.8],[.855,.2,.152,0,0,[['quadril',1]],fx,.8],[.862,.214,.166,0,0,[['quadril',1]],fx],[.905,.218,.17,0,0,[['quadril',.75],['corpo',.25]],cl(fx,.86)],[.942,.212,.163,0,0,[['quadril',.5],['corpo',.5]],fx,.9]];
  for(let i=0;i<=N_;i++){const y=lerp(.946,1.35,i/N_),[a,b,d]=pf(y),li=CAP?'#efe7d4':LI[i%2];R.push([y,a*(i?1:.94),b*(i?1:.94),0,d,i?T1:[['quadril',.4],['corpo',.6]],A=>frente(A)<ab?li:o.cam,i?1:.8])}R.push([1.395,.105,.1,0,0,T1,o.pele,.8],[1.44,.072,.076,0,.005,[['corpo',.5],['cab',.5]],o.pele,.75],[1.5,.07,.075,0,.01,[['cab',1]],o.pele,.8]);
  pl=3;tubo(R,nn(14,alta?18:14),{dobra:amassado(.017,.95,1.31)});pl=0;
  }
 else{
  const CAMI='#f4ecda',cE=o.cam;
  // quadril da calça e cinto de couro com fivela e passadores
  sup((u,v)=>{const a=u*2*PI,y=lerp(.688,.885,v);return noTor(a,y,.003)},Z(10,12,20,7),Z(4,5,8,3),o.cal,osT,{c:[0,.86,0],sh:(u,v)=>lerp(.74,1,ss(0,.5,v))});
  const cy0=F?.868:.872;sup((u,v)=>{const a=u*2*PI,q=v*PI;return noTor(a,cy0-.023*cos(q),.008+.011*sin(q))},Z(10,14,22,7),Z(2,3,4,2),couE,osT);
  duro([P(cub(.074,.05,.012),'#d9a53a',[0,cy0,(F?.152:.150)+.012],[0,0,0],1,.03)],'quadril',0);if(!longe){duro([P(cub(.046,.028,.012),'#3a2414',[0,cy0,(F?.152:.150)+.016],[0,0,0],1,.02),P(cub(.030,.008,.012),'#d9a53a',[.012,cy0,(F?.152:.150)+.021],[0,0,0],1,.02)],'quadril');
   for(const d of[-1.25,-.62,.62,1.25,2.5,-2.5]){const p=noTor(FR+d,cy0,.019);duro([P(cub(.018,.062,.008),cl(o.cal,.86),p,[0,-d,0],1,.03)],'quadril')}}
  // camiseta clara por baixo, com decote
  pl=3;{const ab=F?.86:.80,to=F?1.352:1.362;sup((u,v)=>{const a=FR+(u-.5)*2*ab,y=lerp(cy0+.006,to-.045*Math.exp(-(((u-.5)*3.2)**2)),v);return noTor(a,y,.003+(F?0:.004*sino(y,1.22,.05)*sino(abs(u-.5),.24,.12)))},Z(4,6,10,3),Z(4,7,12,3),CAMI,osT,{sh:(u,v)=>.90+.10*sin(PI*u)-.05*sin(v*46+u*7)*sino(v,.15,.16)});
   sup((u,v)=>{const a=FR+.70+u*(2*PI-1.4),y=lerp(cy0,F?1.0:.945,v);return noTor(a,y,.003)},Z(8,11,18,6),1,CAMI,osT,{sh:(u,v)=>.86+.14*v})}pl=0;
  // pescoço e colo
  sup((u,v)=>noTor(u*2*PI,lerp(F?1.325:1.335,1.505,v)),Z(8,11,16,6),Z(3,5,8,3),o.pele,osT,{sh:(u,v)=>.98-.22*ss(.55,1,v)*(.6+.4*sin(u*2*PI))});
  /* camisa aberta: o pano fica por fora, abre mais em cima, tem barra solta, vista com botões, gola e bolso com aba */
  const ab=y=>(F?.40:.36)+.20*ss(1.05,1.34,y)+.10*(1-ss(yB,yB+.12,y)),barra=a=>yB+.007*sin(5*a)-(F?0:.018*sino(abs(dif(a,FR)),.52,.22)),pt=(u,v,d)=>{const y=lerp(0,1,v),a0=u*2*PI;let yy=lerp(yB,yT,v);const o1=ab(yy),a=FR+o1+u*(2*PI-2*o1);yy=lerp(barra(a),yT,v);return fora(a,yy,d)};
  sup((u,v)=>pt(u,v,0),Z(10,16,26,7),Z(5,8,14,3),cE,osT,{sh:(u,v,p)=>.92+.08*ss(0,.25,v)+(dob(atan2(p[2],p[0]),p[1])-1)*4});
  pl=13;if(!longe){for(const s of[-1,1])sup((u,v)=>{const y=lerp(0,1,v),yy=lerp(yB,yT,v),a=FR+s*(ab(yy)+(.03+.085*u)),b=fora(a,lerp(barra(a),yT,v),.0055);return b},1,Z(4,7,12),cl(cE,1.07),osT);
   for(let i=0;i<4;i++){const y=lerp(yB+.05,F?1.28:1.27,i/3),a=FR-(ab(y)+.07),p=fora(a,y,.009);meia([.0088,.0088,.005],p,a>FR?-(a-FR):FR-a,F?'#fff3df':'#6d4a2c','corpo',Z(5,6,9),1)}
   for(const s of F?[1]:[-1,1]){const a0=FR-s*(F?.78:.74),y0=F?1.165:1.13,h=F?.066:.082,w=F?.17:.19;sup((u,v)=>fora(a0+(u-.5)*2*w*-s,y0+h*v-.008*(1-v)*sin(PI*u)*-1,.0068*min(1,min(u,1-u,v)*9+.35)),Z(2,3,6),Z(2,3,5),cl(cE,1.05),osT);sup((u,v)=>fora(a0+(u-.5)*2.12*w*-s,y0+h*1.05-(.022+.012*(1-abs(u-.5)*2))*v,.0115),Z(2,2,6),1,cl(cE,.90),osT,{duas:0});meia([.0065,.0065,.004],fora(a0,y0+h-.018,.013),-dif(FR,a0)*1,F?'#fff3df':'#6d4a2c','corpo',5,1)}}
  pl=0;/* colete de couro (tipo 12): fecha na frente com cordão, tem cava, decote, debrum e cinto com fivela. Fica por cima da camisa e por baixo das alças da mochila. Só aparece em quem tem (p.col, em soFer) */
  {pl=12;const CO='#8a5630',CE='#5b361d',CL='#a86d40',to=F?1.366:1.378,ga=y=>.075+.05*ss(1.0,1.25,y),cT=a=>{const fr=frente(a);return lerp(to,F?1.178:1.196,ss(.78,.95,abs(cos(a))))-(fr<.66?.215*pow(1-fr/.66,.9):0)},cB=a=>yB+.030-.016*ss(.6,0,frente(a)),D=longe?.018:.0095,pt=(u,v,d=0)=>{const g=ga(1.05),a=FR+g+u*(2*PI-2*g);return fora(a,lerp(cB(a),cT(a),v),D+d)};
   sup((u,v)=>pt(u,v,.0016*sin(v*9+u*20)),Z(16,24,46,12),Z(4,8,16,3),(u,v)=>{const a=FR+.075+u*(2*PI-.15),q=frente(a);return q>.92&&q<1.02||q>1.9&&q<2.0?CE:CO},osT,{sh:(u,v)=>.86+.18*ss(0,.4,v)-.06*sin(v*24+u*13)*sino(v,.12,.14)});
   // debrum em toda a volta e nas duas beiradas da frente
   for(const[b,h,e]of[[1,.014,-.010],[0,.013,-.002]])sup((u,v)=>{const g=ga(1.05),a=FR+g+u*(2*PI-2*g);return fora(a,(b?cT(a):cB(a))+e+h*v,D+.0045*sin(PI*v)+.0010)},Z(16,26,52,12),Z(1,2,4,1),CE,osT,{sh:(u,v)=>.9+.2*sin(PI*v)});
   for(const s of[-1,1])sup((u,v)=>{const a=FR+s*(ga(1.05)+.005+.05*u);return fora(a,lerp(cB(a),cT(a),v),D+.0050*sin(PI*u)+.0012)},Z(1,2,4,1),Z(3,6,12,2),CE,osT,{sh:u=>.9+.2*sin(PI*u)});
   // cinto do colete, com fivela
   const yc=F?1.005:.985;sup((u,v)=>{const a=u*2*PI;return fora(a,yc-.021*cos(v*PI),D+.0028+.0052*pow(sin(v*PI),.5))},Z(12,20,38,10),Z(2,3,6,2),'#4a2b16',osT,{sh:(u,v)=>.84+.2*sin(PI*v)});{const p=fora(FR,yc,D+.012);duro([P(cub(.064,.050,.010),'#e0ae48',p,[0,0,0],1,.03)],'corpo',0);if(!longe)duro([P(cub(.040,.028,.011),'#3a2112',[p[0],p[1],p[2]+.002],[0,0,0],1,.02),P(cub(.026,.007,.012),'#e0ae48',[p[0]+.010,p[1],p[2]+.004],[0,0,0],1,.02)],'corpo')}
   // cordão cruzado na frente
   if(!longe){const n=Z(3,4,4),y0=yc+.045,y1=cT(FR)-.012;for(let i=0;i<n;i++)for(const s of[-1,1]){const a=lerp(y0,y1,i/n),b=lerp(y0,y1,(i+.86)/n),g=.105;fio([[...fora(FR-s*g,a,D+.007),.0042],[...fora(FR,(a+b)/2,D+.012),.0042],[...fora(FR+s*g,b,D+.007),.0042]],4,'#e3cf9f','corpo')}
    // costura e reforço de couro no peito
    for(const s of[-1,1])sup((u,v)=>fora(FR+s*(.36+.36*u),1.155+.075*v+.018*u,D+.0052*min(1,min(u,1-u,v,1-v)*7+.2)),Z(2,3,7),Z(2,3,6),CL,osT)}
   pl=0}
  /* armadura (grupo 4 ferro, 5 obsidiana): peito moldado no corpo, com quilha no meio, beiradas dobradas, saiote de lâminas e correias de lado. Entra no corpo só em quem tem (soFer) */
  for(const ob of[0,1]){gq=4+ob;const C=ARM_[ob],ty=ob?14:9,D=longe?.021:nv?.0125:.0085,to=F?1.350:1.360,R_=Z(4,6,9,3),
   cT=a=>{const fr=frente(a);return lerp(to,F?1.185:1.200,ss(.74,.96,abs(cos(a))))-(fr<.60?.060*pow(1-fr/.60,1.2):0)},cB=a=>yB+.022-.022*Math.exp(-((frente(a)/.28)**2)),
   rel=(a,y)=>{const q=abs(dif(a,FR));return .0145*Math.exp(-((q/.11)**2))*ss(yB,yB+.09,y)*ss(to-.03,to-.13,y)+(F?.004:.009)*Math.exp(-(((q-.50)/.30)**2)-(((y-1.215)/.070)**2))+.006*Math.exp(-(((q-2.55)/.35)**2)-(((y-1.24)/.08)**2))},
   pt=(a,v,d=0)=>{const y=lerp(cB(a),cT(a),v);return fora(a,y,D+rel(a,y)+d)};
   pl=ty;sup((u,v)=>{const r=v*R_;return pt(FR+u*2*PI,v,ob?.0065*(1-(r-floor(r-1e-6))):.0012*sin(v*7+u*12))},ob?Z(18,24,52,12):Z(20,24,46,12),ob?R_*Z(1,2,3,1):Z(4,8,16,3),ob?(u,v)=>[C.b,C.m,C.b2,C.m][(floor(u*(longe?6:12)+floor(v*R_)*.5)+floor(v*R_)*2)%4]:(u,v)=>{const q=abs(dif(FR+u*2*PI,FR));return q<.12?C.m:q>1.42&&q<1.70?C.e:C.b},osT,{sh:ob?(u,v)=>{const r=v*R_;return .72+.34*(1-(r-floor(r-1e-6)))}:(u,v)=>.84+.18*ss(0,.5,v)-.05*sin(v*30+u*9)*(alta?1:0)});
   // beiradas dobradas
   for(const[b,h,e]of[[1,.018,-.012],[0,.016,-.004]])sup((u,v)=>{const a=FR+u*2*PI,y=(b?cT(a):cB(a))+e+h*v;return fora(a,y,D+rel(a,y)+.0062*sin(PI*v)+.0014)},Z(16,26,52,12),Z(1,2,4,1),C.l,osT,{sh:(u,v)=>.86+.22*sin(PI*v)});
   // saiote: lâminas que descem uma por baixo da outra
   for(let i=0;i<Z(2,3,3,2);i++){const y1=yB+(i?.030:.046)-.043*i,y0=yB-.032-.043*i;sup((u,v)=>{const a=FR+u*2*PI;return noTor(a,lerp(y0-.014*Math.exp(-((frente(a)/.35)**2)),y1,v),.0300+(longe?.008:0)+.0050*i+.0110*(1-v))},Z(14,20,40,10),Z(1,3,5,1),(u,v)=>v<.30?C.m:C.b,osT,{sh:(u,v)=>.80+.24*(1-v)})}
   // correias com fivela dos dois lados
   if(!longe){pl=11;for(const s of[0,PI])for(const y of[yB+.075,yB+.135]){sup((u,v)=>fora(s+(u-.5)*.62,y+(v-.5)*.024,D+.0065*pow(sin(PI*u),.4)+.001),Z(3,5,9),1,'#5a371f',osT);const p=fora(s,y,D+.010);pl=9;duro([P(cub(.010,.032,.030),C.l,p,[0,0,0],1,.03)],'corpo');pl=11}
    // rebites e a pedra no meio do peito
    pl=9;const n=Z(4,7,9);for(const s of[-1,1])duro(Array.from({length:n},(_,i)=>{const a=FR+s*(.10+1.25*(i+.5)/n),y=cT(a)-.030;return P(ico3(.0075,0),C.l,fora(a,y,D+rel(a,y)+.003),[i,i,0],1,.04)}),'corpo');
    {const y=F?1.235:1.245,p=fora(FR,y,D+rel(FR,y)+.004);duro([P(new T.CylinderGeometry(.030,.034,.012,alta?12:8),C.l,p,[PI/2,0,0],1,.03)],'corpo');pl=14;duro([P(new T.OctahedronGeometry(.020,alta?1:0),ob?'#b58cff':o.len,[p[0],p[1],p[2]+.007],[0,0,0],[1,1.15,.7],.04)],'corpo')}}
   gq=0;pl=0}
  // gola: sobe em volta do pescoço e dobra para fora, com as duas pontas
  {const g0=F?.40:.42,rx=F?.080:.090,rz=F?.082:.090;sup((u,v)=>{const m=min(u,1-u),t=Math.exp(-((m/.085)**2)),a=FR+g0+u*(2*PI-2*g0),d=v<.35?v/.35:1,q=v<.35?0:(v-.35)/.65,r=.004+.012*d+q*(.040+.024*t),y=(F?1.372:1.382)+.042*d-q*(.046+.052*t)-.010*sino(m,0,.12);return[cos(a)*(rx+r*1.12),y,-.010+sin(a)*(rz+r)]},Z(8,12,24,6),Z(3,3,7,2),cl(cE,1.10),[['corpo',1]],{duas:1})}
 }
 // lenço no pescoço: pano enrolado com dobras, nó e duas pontas soltas
 if(!PR){const rx=F?.074:.083,rz=F?.078:.086;sup((u,v)=>{const a=u*2*PI,q=v*PI*1.25-.35,f=1+.16*sin(5*a+q*2.2)+.09*sin(9*a-q),r=.022*f*sin(q)+.010;return[cos(a)*(rx+r),(F?1.392:1.402)-.026*cos(q)-.020*max(0,sin(a))+.004*sin(7*a),-.004+sin(a)*(rz+r+.010*max(0,sin(a)))]},Z(9,12,24,7),Z(3,3,7,2),(u,v)=>v>.45&&v<.62&&!longe?cl(o.len,.86):o.len,[['corpo',1]],{sh:(u,v)=>.86+.16*v+.10*sin(u*31.4+v*5)});
  const nz=F?.098:.108,ny=F?1.350:1.358;duro([P(amassa(ico3(.026,alta?1:0),.18),cl(o.len,1.04),[.004,ny,nz],[0,0,0],[1.1,1,.85],.04)],'corpo',0);
  for(const[s,l,w]of[[1,.150,.034],[-1,.115,.030]])sup((u,v)=>{const t=v,x=(u-.5)*2*w*(.35+.75*ss(0,.5,t))*(1-.10*t);const y=ny-.012-l*t-(1-abs(u-.5)*2)*.022*ss(.7,1,t),q=TOR(y);return[.004+s*(.008+.030*t)+x,y,max(nz+.010*(1-t),q[2]+q[1]+.012)+.010*sin(t*PI)+.006*sin(u*9+t*4)]},Z(2,2,4,1),Z(2,3,6,2),s>0?cl(o.len,.94):o.len,[['lE',1]],{duas:1,sh:(u,v)=>.88+.12*v})}
 // pernas: coxa, joelho e batata da perna com forma, dobras no joelho e no tornozelo, bolso de lado e barra virada
 for(const k of[1,-1]){const q=k>0?'pE':'pD',j=k>0?'jE':'jD',to=k>0?'tE':'tD',dd=k>0?'dE':'dD',x=.108*k,J1=[[j,1]],F1=(x_,y_,z_)=>{const w=ss(.075,.15,z_);return[[to,1-w],[dd,w]]},Q1=[[q,1]],bo='#5d3b24',bo2='#4a2e1b',cx=y=>x*lerp(1.045,.93,ss(.45,.90,y)),
   osP=(x_,y)=>{const w=ss(.735,.915,y)*.85,z=1-ss(.365,.545,y);return w>0?[[q,1-w],['quadril',w]]:[[q,1-z],[j,z]]},
   PE=F?curva([[.19,.047,.053,.000],[.26,.053,.061,-.007],[.325,.061,.074,-.014],[.395,.057,.066,-.005],[.45,.061,.070,.006],[.505,.063,.074,.007],[.58,.073,.086,.003],[.66,.086,.103,.000]]):null,
   CA=F?curva([[.575,.103,.112,.001],[.64,.102,.116,.000],[.72,.108,.130,-.004],[.79,.109,.143,-.012],[.853,.088,.122,-.012]]):curva([[.185,.072,.080,.000],[.25,.073,.083,-.007],[.33,.076,.089,-.012],[.405,.073,.083,-.003],[.455,.077,.090,.008],[.52,.081,.095,.006],[.62,.093,.111,.002],[.72,.104,.127,-.003],[.79,.107,.139,-.011],[.853,.086,.118,-.012]]),
   rug=F?(a,y)=>.020*sin(5*a+y*20)*sino(y,.60,.05)+.014*sin(y*105+2*cos(a-k))*sino(y,.77,.05):(a,y)=>.030*sin(y*112+1.6*sin(a+.5))*sino(y,.462,.055)*(.7-.5*sin(a))+.034*sin(y*135+2.2*sin(a*1+1.1*k))*sino(y,.252,.042)+.016*sin(y*92+2*cos(a-k*.6))*sino(y,.775,.055)+.012*sin(3*a+y*17)*sino(y,.6,.12),
   naP=(T_,a,y,f=0)=>{const[r,z,m]=T_(y);return[cx(y)+cos(a)*(r+f),y,m+sin(a)*(z+f)]},pano=(a,y,f=0)=>{const[r]=CA(y);return naP(CA,a,y,f+rug(a,y)*r*1.5)},y0=F?.578:.206;
  sup((u,v)=>pano(u*2*PI,lerp(y0,.853,v)),Z(7,10,18,5),F?Z(4,5,10,3):Z(7,11,26,5),o.cal,osP,{c:[x,null,0],sh:(u,v,p)=>.97+rug(atan2(p[2],p[0]-x),p[1])*5.5-.12*sino(v,1,.1)-(k*(p[0]-x)<0?.10*ss(.62,.8,p[1]):0)});
  // barra virada
  {const h=F?.046:.050,yb=y0-.004;sup((u,v)=>{const a=u*2*PI,t=v*PI;return pano(a,yb+h*(.5-.5*cos(t))*1,.004+.0115*pow(sin(t),.6))},Z(7,10,18,5),Z(2,3,6,2),cl(o.cal,1.12),osP,{c:[x,null,0],sh:(u,v)=>.86+.14*sin(PI*min(1,v*1.3))});sup((u,v)=>pano(u*2*PI,yb+.004,lerp(-.022,.006,v)),Z(6,8,12,5),1,cl(o.cal,.45),osP,{c:[x,yb+.3,0]})}
  // armadura: caneleira e joelheira por cima da calça (ou da perna), só na frente
  if(!PR)for(const ob of[0,1]){gq=4+ob;const C=ARM_[ob],ex=longe?.007:0,su=(a,y,f)=>F?naP(PE,a,y,f+.004):pano(a,y,f),y0=F?.262:.262,y1=F?.448:.440,yj=F?.492:.478;pl=ob?14:9;
   sup((u,v)=>{const g=FR+(u-.5)*2.7,y=lerp(y0,y1,v);return su(g,y,.0125+ex+.010*Math.exp(-(((u-.5)/.10)**2))+.0035*(ss(.12,.04,v)+ss(.88,.96,v)))},Z(5,8,14,4),Z(2,5,9,2),(u,v)=>v<.10||v>.90||u<.08||u>.92?C.l:C.b,osP,{c:[x,null,0],sh:(u,v)=>.84+.18*v});
   sup((u,v)=>{const g=FR+(u-.5)*2.2,t=(v-.5)*2,s=(u-.5)*2;return su(g,yj+.050*t,.015+ex+.022*Math.sqrt(max(0,1-t*t*.92))*Math.sqrt(max(0,1-s*s*.92)))},Z(4,7,12,3),Z(3,5,9,2),(u,v)=>abs(v-.5)<.13?C.c:C.m,osP,{c:[x,null,0]});gq=0;pl=0}
  // bolso de lado, com aba, e costura
  if(!longe&&!PR){const am=k>0?0:PI,yp=F?.665:.585,hp=F?.075:.105;sup((u,v)=>pano(am+(u-.5)*1.05,yp+hp*v,.0125*min(1,min(u,1-u,v)*8+.3)),Z(2,3,7),Z(2,3,6),cl(o.cal,1.05),osP,{c:[x,null,0]});sup((u,v)=>pano(am+(u-.5)*1.12,yp+hp*1.06-.034*v,.0165),Z(2,3,7),1,cl(o.cal,.88),osP,{c:[x,null,0]});meia([.004,.0075,.0075],pano(am,yp+hp*.80,.019),0,'#8a6a42',q,5,2,1,PI)}
  if(F){// pele, meia dobrada
   sup((u,v)=>naP(PE,u*2*PI,lerp(.255,.640,v)),Z(8,10,16,5),Z(5,8,14,3),o.pele,osP,{c:[x,null,0],sh:(u,v)=>1-.26*ss(.82,1,v)-.05*sino(v,.5,.06)});
   sup((u,v)=>naP(PE,u*2*PI,lerp(.185,.292,v),.0055+.0035*sin(PI*clamp((v-.55)/.45,0,1))),Z(8,10,16,5),Z(2,5,9,1),'#f3ead6',J1,{c:[x,null,0],sh:(u,v)=>.88+.12*v})}
  // bota: cano acolchoado, língua, sola com salto e biqueira
  sup((u,v)=>{const a=u*2*PI,y=lerp(.078,F?.232:.222,v),r=lerp(.062,.072,v)+.006*sino(v,.93,.07),z=lerp(.074,.080,v)+.006*sino(v,.93,.07);return[x*1.045+cos(a)*r,y,lerp(.006,-.002,v)+sin(a)*z]},Z(6,9,16,5),Z(2,4,8,2),(u,v)=>v>.84?cl(bo,1.28):bo,(x_,y)=>{const w=ss(.10,.20,y);return[[j,w],[to,1-w]]},{c:[x,null,0],sh:(u,v)=>.86+.14*v-.07*sin(v*26+3*sin(u*6.28))*sino(v,.35,.2)});
  const pe=(t,f=0)=>{const g=t*2*PI,cz=cos(g),sx=sin(g),fr=max(0,cz);return[x*1.05+sx*(.066+.006*fr*fr-.010*max(0,-cz)+f)*(1-.10*fr*fr*0)+k*.006*fr,.042+cz*(cz>0?.158:.108)+cz*f]};
  sup((u,v)=>{const[a,z]=pe(u,.004*sin(PI*v)),h=v*.034;return[a,h+.006*ss(.12,.20,z)*(1-v)*1,z]},Z(8,12,20,6),Z(1,2,3,1),'#2b1d14',F1,{c:[x*1.05,null,.04]});sup((u,v_)=>{const[a,z]=pe(u),v=.04+.96*v_;return[lerp(x*1.05,a,v),.002+.006*ss(.12,.20,z)*v,lerp(.04,z,v)]},Z(6,9,14,5),1,'#241810',F1,{c:[x*1.05,1,.04],sh:()=>1});
  sup((u,v)=>{const[a,z]=pe(u,-.004),t=v,h=.034+t*(.090-.036*ss(.02,.19,z)),q=pow(1-t*t*.96,.5);return[lerp(x*1.05,a,q),h,lerp(.050*ss(0,.12,z),z,q)]},Z(8,12,22,6),Z(3,4,8,2),(u,v)=>v<.16?cl(bo,1.30):v<.30&&abs(u-.5)>.33?bo2:bo,F1,{c:[x*1.05,-.1,.03],sh:(u,v)=>.84+.16*v-.06*sin(v*30)*sino(u,.13,.06)});
  if(!longe){duro([P(cub(.088,.030,.054),'#2b1d14',[x*1.05,.013,-.044],[0,0,0],1,.03)],to);sup((u,v)=>[x*1.05+(u-.5)*.050,lerp(.092,.236,v),lerp(.088,.074,v)-.014*abs(u-.5)*2+.006],Z(1,2,3),Z(2,3,5),cl(bo,.72),(x_,y)=>{const w=ss(.12,.20,y);return[[j,w],[to,1-w]]},{c:[x,null,-.1]});
   for(const[y,z,b]of[[.198,.083,j],[.172,.085,j],[.145,.088,to],[.120,.098,to],...(nv>1?[[.100,.114,to]]:[])])fio([[x*1.05-.030,y+.004,z-.012,.0028],[x*1.05-.004,y,z+.004,.0048],[x*1.05+.004,y,z+.004,.0048],[x*1.05+.030,y+.004,z-.012,.0028]],3,'#e6d3a0',b)}}
 // braços: ombro redondo, manga larga e dobrada, antebraço que afina até o pulso, pulseira de couro e mão
 for(const k of[1,-1]){const q=k>0?'bE':'bD',a=k>0?'aE':'aD',A1=[[a,1]],B1=[[q,1]],x=.29*k,e=F?.86:1,CXB=curva(F?[[.70,.288],[1.06,.288],[1.20,.279],[1.28,.262],[1.335,.226],[1.375,.170]]:[[.70,.292],[1.06,.292],[1.20,.285],[1.28,.270],[1.335,.240],[1.38,.182]]),cx=y=>k*CXB(y)[0],
   osB=(x_,y)=>{const w=ss(1.285,1.385,y)*.8,z=1-ss(.985,1.115,y);return w>0?[[q,1-w],['corpo',w]]:[[q,1-z],[a,z]]},
   MA=curva([[1.075,.076,.080,.002],[1.13,.076,.080,.002],[1.20,.079,.084,.000],[1.27,.084,.090,-.003],[1.325,.077,.086,-.006],[1.365,.052,.066,-.008],[1.388,.020,.030,-.010]]),BR=curva([[.862,.0335,.0425,.004],[.90,.0375,.0440,.003],[.96,.0480,.0515,.001],[1.01,.0535,.0555,-.001],[1.055,.0500,.0530,.000],[1.12,.0540,.0590,.002]]),
   rug=(g,y)=>.026*sin(y*92+1.8*sin(g+k))*sino(y,1.20,.075)+.016*sin(3*g+y*30),no=(T_,g,y,f=0)=>{const[r,z,m]=T_(y);return[cx(y)+cos(g)*(r*e+f),y,m+sin(g)*(z*e+f)]};
  if(CAP)tubo([[1.362,.05,.07,.2*k,-.008,[['corpo',.75],[q,.25]],o.cam,.95],[1.33,.08,.084,.25*k,-.004,[['corpo',.3],[q,.7]],o.cam],[1.24,.078,.081,.28*k,0,B1,o.cam],[1.13,.073,.077,x,0,B1,o.cam],[1.055,.068,.072,x,0,[[q,.5],[a,.5]],o.cam,.94],[.992,.071,.074,x,0,A1,'#b07f22'],[.988,.098,.1,x,0,A1,'#e2b23f'],[.972,.101,.103,x,0,A1,cl(o.cam,1.3)],[.905,.094,.096,x,0,A1,'#b07f22'],[.902,.074,.076,x,0,A1,'#efe6d2'],[.872,.07,.072,x,0,A1,'#efe6d2',.92],[.87,.043,.046,x,0,A1,o.pele,.75],[.84,.036,.042,x,.002,A1,o.pele]],nn(8,alta?12:10),{giro:PI/8,dobra:amassado(.03,1.02,1.31)});
  else{sup((u,v)=>{const g=u*2*PI,y=lerp(1.100,1.386,v);return no(MA,g,y,rug(g,y)*.09)},Z(7,10,18,5),PR?6:Z(5,7,14,3),PR?(u,v)=>LI[floor((1-v)*5.99)%2]:o.cam,osB,{c:[.275*k,1.2,0],sh:(u,v,p)=>.96+rug(atan2(p[2],p[0]-.28*k),p[1])*5-(k*(p[0]-.28*k)<0?.10:0)});
   // ombreira do colete: duas placas de couro, uma por cima da outra
   if(!PR){pl=12;for(const[y0,y1,d,c]of[[1.252,1.335,.0085,'#744524'],[1.300,1.392,.0150,'#8a5630']])sup((u,v)=>{const g=(k>0?0:PI)+(u-.5)*3.9,y=lerp(y0+.016*pow(abs(u-.5)*2,2),y1,v);return no(MA,g,y,d+.004*ss(.25,0,v))},Z(6,9,18,4),Z(2,4,8,2),(u,v)=>v<.16?'#5b361d':c,osB,{c:[.26*k,1.25,0],duas:0,sh:(u,v)=>.86+.18*v});pl=0}
   // armadura: ombreiras de três lâminas, com o debrum claro, e braçadeira
   if(!PR)for(const ob of[0,1]){gq=4+ob;const C=ARM_[ob],ex=longe?.006:0;pl=ob?14:9;for(const[i,[y0,y1,d]]of[[1.196,1.268,.0165],[1.244,1.322,.0225],[1.292,1.401,.0290]].entries())sup((u,v)=>{const g=(k>0?0:PI)+(u-.5)*4.15,y=lerp(y0+.018*pow(abs(u-.5)*2,2),y1,v);return no(MA,g,y,d+ex+.0055*ss(.30,0,v)+(ob&&i==2?.004*sin(u*PI*5)*(1-v):0))},Z(6,10,20,4),Z(2,4,8,2),(u,v)=>v<.17?C.c:i==1?C.m:C.b,osB,{c:[.24*k,1.2,0],sh:(u,v)=>.80+.24*v});
    if(ob&&!longe)duro([[-.034,.062],[0,.086],[.034,.062]].slice(0,3).map(([z,h],i)=>P(con(.0155,h,alta?6:4),i==1?C.c:C.m,[k*(.300+(i==1?.012:0)),1.396+h*.18,z-.004],[z*9,0,-k*.62],1,.05)),q);
    sup((u,v)=>no(BR,u*2*PI,lerp(.884,1.044,v),.0095+ex+.0042*(ss(.14,.05,v)+ss(.86,.95,v))+(ob?.003*sin(v*19):0)),Z(7,10,16,5),Z(3,6,10,2),(u,v)=>v<.13||v>.87?C.l:C.b,A1,{c:[.29*k,null,0],sh:(u,v)=>.88+.14*sin(u*6.28+1)});gq=0;pl=0}
   // punho dobrado
   sup((u,v)=>{const g=u*2*PI,t=v*PI;return no(MA,g,1.076+.040*(.5-.5*cos(t)),.003+.0115*pow(sin(t),.6))},Z(7,10,18,5),Z(2,3,6,2),PR?LI[1]:cl(o.cam,1.13),osB,{c:[.29*k,null,0],sh:(u,v)=>.86+.14*sin(PI*min(1,v*1.3))});sup((u,v)=>no(MA,u*2*PI,1.080,lerp(-.030,.005,v)),Z(6,8,12,5),1,PR?'#6d6a62':cl(o.cam,.45),osB,{c:[.29*k,1.4,0]});
   sup((u,v)=>no(BR,u*2*PI,lerp(.838,1.118,v)),Z(6,9,16,5),Z(4,7,13,3),o.pele,osB,{c:[.29*k,null,0],sh:(u,v)=>1-.24*ss(.80,.98,v)});
   sup((u,v)=>no(BR,u*2*PI,.888+.030*v,.0015+.0055*sin(PI*v)),Z(7,10,16,5),Z(2,2,4,1),cou,A1,{c:[.29*k,null,0]});if(!longe)duro([P(cub(.012,.022,.018),'#d9a53a',[x+k*.036*e,.903,.018],[0,0,0],1,.03)],a)}
  if(!longe)mao(k,x,a);else sup((u,v)=>{const g=u*2*PI,r=.036*sin(PI*(.18+.80*v))*1.05;return[x+cos(g)*r*.80,lerp(.86,.705,v),.004+.006*v+sin(g)*r*1.25]},5,3,o.pele,A1,{c:[x,null,0]})}
 /* escudo (grupo 3), no antebraço esquerdo: tábuas pintadas em quartos com a cor do lenço, aro e umbigo de ferro */
 if(!PR){gq=3;const X0=.396,Y0=.900,R0=.268,AE=[['aE',1]],em=(x,r,t)=>{const y=cos(t)*r,z=sin(t)*r;return[X0+x*.99-z*.12+y*.05,Y0+y-x*.05,.004+z+x*.12]},do_=r=>.034*(1-(r/R0)**2),nq=longe?12:[16,24,32][nv];pl=10;
  sup((u,v)=>em(do_(v*R0),v*R0,u*2*PI),nq,Z(2,4,8,2),(u,v)=>floor(u*4)%2?'#efe2c4':o.len,AE,{c:[0,Y0,0],sh:(u,v)=>{const z=sin(u*2*PI)*v*R0,f=abs(((z+.3)/.067)%1-.5);return(longe?1:.72+.30*ss(.5,.40,f))*(.94+.06*sin(floor((z+.3)/.067)*2.4))}});
  sup((u,v)=>em(-.013,v*R0,u*2*PI),longe?8:nq/2,1,'#8a5f38',AE,{c:[.9,Y0,0]});
  pl=9;sup((u,v)=>{const a=v*2*PI;return em(-.004+.0165*cos(a),R0+.0135*sin(a),u*2*PI)},nq,Z(3,5,8,3),'#aebcc4',AE,{c:[X0,Y0,0],sh:(u,v)=>.85+.2*max(0,cos(v*6.28))});
  sup((u,v)=>{const r=v<.62?lerp(0,.060,v/.62):lerp(.060,.088,(v-.62)/.38),x=v<.62?.036+.044*Math.sqrt(max(0,1-(r/.0605)**2)):.036+.004*sin((v-.62)/.38*PI);return em(x,r,u*2*PI)},Z(8,12,20,6),Z(4,7,12,3),(u,v)=>v>.66?'#8f9ea8':'#ccd8de',AE,{c:[X0-.2,Y0,0]});
  if(!longe){duro(Array.from({length:Z(8,10,16)},(_,i,n=Z(8,10,16))=>P(ico3(.0105,0),'#e3ecf0',em(.0135,R0-.002,(i+.5)/n*2*PI),[i,i,0],[.7,1,1],.04)),'aE');
   if(nv){for(const t of[PI/4,3*PI/4,5*PI/4,7*PI/4])duro([P(cub(.008,.150,.022),'#93a3ad',em(.026,.165,t),[t,0,0],1,.03)],'aE');pl=11;for(const y of[-.075,.085])sup((u,v)=>{const a=(u-.5)*PI;return em(-.013-.062*cos(a),0,0).map((q,i)=>i==1?q+y+(v-.5)*.036:i==2?q+sin(a)*.070:q)},Z(3,6,10),1,'#5a371f',AE,{duas:1})}}
  gq=0;pl=0}
 // cabeça
 const C1=[['cab',1]],cabl=o.cab,liso=!F&&corte==1,nuca=(y,m)=>a=>frente(a)>m&&!liso?cabl:o.pele;
 {const w=F?.94:1,j=longe?[[1.468,.07,.08,0,.01,C1,o.pele,.72],[1.49,.118,.13,0,.014,C1,o.pele,.86]]:[[1.466,.066,.08,0,.012,C1,o.pele,.72],[1.484,.098*w,.12,0,.021,C1,o.pele,.84],[1.518,.135*w,.151,0,.015,C1,o.pele,.94]];
 tubo([...j,[1.555+(longe?0:.008),.16,.17,0,.008,C1,nuca(0,2)],...(longe?[]:[[1.61,.176,.183,0,.002,C1,nuca(0,1.7)]]),[1.65+(longe?0:.02),.178,.186,0,0,C1,nuca(0,1.5)],[1.75,.175,.184,0,-.004,C1,liso?o.pele:cabl],[1.84,.14,.15,0,-.01,C1,liso?o.pele:cabl],[1.86,.09,.09,0,-.01,C1,liso?o.pele:cabl]],nn(11,14),{fecha:1})}
 if(!liso)tubo([[1.52,.15,.16,0,-.02,C1,cabl,.8],[1.57,.182,.19,0,-.012,C1,cabl,.9],[1.68,.196,.204,0,-.008,C1,cabl],PR?[1.75,.186,.194,0,-.008,C1,cabl]:[1.8,.186,.194,0,-.008,C1,cabl]],nn(11,14),{pula:(a,i)=>frente(a)<(i<1?2.15:i<2?1.65:1.3)});
 // rosto: zf é a frente da cabeça naquele ponto
 if(!longe){const zf=(x,y)=>{const e=ss(1.49,1.6,y),rx=lerp(.115,.178,e),rz=lerp(.135,.184,e);return rz*Math.sqrt(max(0,1-(x/rx)**2))+lerp(.02,.001,e)},nz=F?.82:1,EY=1.643;
  for(const k of[-1,1]){const X0=k*.0665,ro=[0,k*.36,0],ab=F?.27:.31,cs=cos(.36),sn=sin(.36)*k,pal=(th,fi,m)=>{const a=.0345*m*sin(th)*sin(fi),y=.0392*m*cos(th),z=.0225*m*sin(th)*cos(fi);return[X0+a*cs+z*sn,EY+y,.16-a*sn+z*cs]};
   meia([.0325,.0368,.0195],[X0,EY,.16],k*.36,'#fbf7ef','cab',10,2,(x,y)=>y>EY+.012?.86:1);
   meia([.0205,.0238,.008],[k*.0632,EY-.002,.1735],k*.3,F?'#5d3a1e':'#4a2a16','cab',10,2,(x,y)=>y<EY-.01?1.5:.9);
   meia([.0118,.0142,.006],[k*.0626,EY-.001,.1777],k*.3,'#120b08','cab',8,1);
   meia([.0056,.0062,.003],[k*.0626+.0075,EY+.0085,.1828],0,'#ffffff','cab',6,1);
   // pálpebra e cílios piscam juntos (tipo 8, no material)
   pl=8;bola([.0345,.0392,.0225],[X0,EY,.16],ro,cl(o.pele,.93),'cab',9,2,1,PI*ab);
   fio([-1.25,-.7,0,.7,1.25].map((f,i)=>[...pal(PI*ab+(i%4?0:.12),f,1.03),(F?.0036:.0022)*(i%4?1:.6)]).concat(F&&k>0?[[X0+.044,EY+.026,.152,.0012]]:[]),3,'#1d120e','cab');
   if(F&&k<0)fio([[...pal(PI*ab+.1,-1.15,1.02),.0034],[X0-.044,EY+.026,.152,.0012]],3,'#1d120e','cab');pl=0;
   const S=(a,y,r,m=.003)=>[k*a,y,zf(a,y)+m,r];
   fio(F?[S(.036,1.704,.003),S(.066,1.713,.0052),S(.1,1.703,.0026)]:PR?[S(.03,1.686,.0072),S(.066,1.701,.0098),S(.108,1.703,.005)]:[S(.032,1.698,.0058),S(.066,1.708,.0088),S(.108,1.696,.0045)],4,cl(cabl,F?.66:.82),'cab');
   bola([.0165,.0345,.024],[k*.18,1.628,-.004],[0,k*.25,-k*.08],o.pele,'cab',7,5);bola([.007,.021,.0135],[k*.1925,1.63,.004],[0,k*.25,-k*.08],cl(o.pele,.74),'cab',5,3);
   if(F)bola([.0085,.0125,.0085],[k*.186,1.584,.0],[0,0,0],'#ffd35c','cab',5,3);
   // bochecha rosada, que some na pele em volta
   {const m=F?1:.72,xc=.1,yc=1.588,r=.036*m,v=(a,q)=>{const x=k*(xc+cos(a)*r*q),y=yc+sin(a)*r*.8*q;return[x,y,zf(abs(x),y)+.0012]},cr=(h,p)=>{c.set(h);tg=tagDe.get(h)||0;vt(p,V(p[0],-.03,p[2]).normalize().toArray(),c.clone(),1,C1)};pl=1;for(let i=0;i<9;i++){const a=i/9*2*PI,b=(i+1)/9*2*PI;cr(o.boc,v(0,0));if(k>0){cr(o.pele,v(a,1));cr(o.pele,v(b,1))}else{cr(o.pele,v(b,1));cr(o.pele,v(a,1))}}pl=0}
   bola([.0115*nz,.0105*nz,.0125],[k*.0155*nz,1.6,.184],[0,0,0],o.pele,'cab',5,4,(x,y)=>y<1.597?.8:1)}
  fio([[0,1.67,.176,.007*nz],[0,1.638,.1855,.0105*nz],[0,1.61,.191,.0135*nz]],6,cl(o.pele,1.03),'cab');bola([.0195*nz,.0175*nz,.0185],[0,1.606,.1925],[-.2,0,0],cl(o.pele,1.04),'cab',7,5,(x,y)=>y<1.598?.84:1);
  // boca: dois lábios e a linha do sorriso
  const bc=(dy,r,m,l=.032)=>[-1,-.55,0,.55,1].map(u=>{const x=u*l,y=1.549+dy*(1-u*u)+u*u*.0085;return[x,y,zf(abs(x),y)+m,r*(1-.72*u*u)]}),la=F?'#c9535f':cl(o.boc,.74),lb=F?'#d9707a':cl(o.boc,.84);
  fio(bc(.0045,.0056,-.0005),4,la,'cab',1,1);fio(bc(-.0062,.0066,-.001,.027),4,lb,'cab',1,1);fio(bc(-.0008,.0024,.0032,.0335),3,F?'#7a2c34':'#5b2a22','cab',1,1)}
 // cabelo comprido dela: franja, mechas ao lado do rosto e rabo de cavalo por cima da mochila
 const RCm=[['cab',.35],['cR',.65]],RDm=[['cR',1]];
 if(F){const mc=(a,k=1)=>cl(cabl,k);
  const RB=[['cab',.7],['cR',.3]],RC=[['cab',.15],['cR',.85]],RD=[['cR',1]];
  if(corte<2)tubo([[1.4,.07,.05,0,-.075,[['cab',.7],['corpo',.3]],cabl,.7],[1.46,.13,.105,0,-.05,C1,cabl,.8],[1.54,.172,.17,0,-.022,C1,cabl,.92],[1.6,.186,.19,0,-.012,C1,cabl]],10,{pula:a=>frente(a)<1.75});
  if(!corte){
   tubo([[1.06,.012,.012,.02,-.405,RD,mc(0,1.2)],[1.13,.05,.042,.016,-.412,RD,mc(0,1.12)],[1.25,.074,.056,.008,-.402,RC,cabl],[1.37,.075,.058,0,-.368,RC,cabl],[1.46,.062,.055,0,-.302,RB,cabl],[1.525,.046,.046,0,-.232,C1,cabl],[1.56,.05,.05,0,-.17,C1,cabl]],7,{});
   }
  // solto: cai por cima da mochila atrás e dos dois lados na frente
  else if(corte==1){tubo([[1.1,.05,.012,.01,-.395,RD,mc(0,1.18)],[1.17,.12,.035,.004,-.4,RD,mc(0,1.1)],[1.29,.158,.045,0,-.385,RC,cabl],[1.41,.17,.06,0,-.35,RC,cabl],[1.5,.178,.1,0,-.24,RB,cabl],[1.58,.188,.17,0,-.06,C1,cabl],[1.66,.19,.18,0,-.03,C1,cabl]],10,{});
   }
  // chanel: volta inteira até o queixo, reto embaixo
  else{tubo([[1.475,.186,.18,0,-.03,C1,cl(cabl,.7)],[1.48,.21,.206,0,-.026,C1,cabl,.9],[1.56,.216,.214,0,-.02,C1,cabl],[1.68,.206,.21,0,-.012,C1,cabl],[1.79,.188,.196,0,-.008,C1,cabl]],12,{pula:(a,i)=>frente(a)<(i<1?.95:i<3?.86:.7)})}}
 /* cabelo em mechas: cada uma é uma folha curva que segue um caminho, larga em cima e fina na ponta. Por baixo fica a base lisa, mais escura */
 {const HC=[0,1.60,-.012],rk=sorteio(311+corte*7+(F?50:0)),V3=V(),T3=V(),S3=V(),mecha=(C_,w,k_,b,e=.30,sg=0,du=0)=>{const t_=trilho(C_);sup((u,v)=>{const p=t_(v),q=t_(min(1,v+.03)),r=t_(max(0,v-.03)),x=(u-.5)*2,wt=w*(v<.2?lerp(.72,1,v/.2):pow(max(0,1-(v-.2)/.8),.60));T3.set(q[0]-r[0],q[1]-r[1],q[2]-r[2]).normalize();V3.set(p[0]-HC[0],(p[1]-HC[1])*.3,p[2]-HC[2]);V3.addScaledVector(T3,-V3.dot(T3)).normalize();S3.crossVectors(T3,V3);const n=(1-x*x)*w*e;return[p[0]+S3.x*x*wt+V3.x*n,p[1]+S3.y*x*wt+V3.y*n,p[2]+S3.z*x*wt+V3.z*n]},Z(2,2,4,2),sg||Z(2,3,7,2),k_,b,{c:HC,duas:du,sh:(u,v)=>.78+.16*sin(PI*u)+.16*v})},
  hr=curva([[1.46,.120,.135,-.030],[1.52,.150,.160,-.020],[1.57,.182,.190,-.012],[1.68,.196,.204,-.008],[1.80,.186,.194,-.008]]),hp=(a,y,f=0)=>{const[x,z,m]=hr(y);return[cos(a)*(x+f),y,m+sin(a)*(z+f)]},tom=()=>cl(cabl,.84+.46*rk()),hb=(x_,y,z_)=>{const w=z_<-.08?ss(1.55,1.40,y):0;return w>0?[['cab',1-w],['cR',w]]:[['cab',1]]},hf=(x_,y)=>{const w=ss(1.52,1.38,y);return w>0?[['cab',1-w],['corpo',w]]:[['cab',1]]},C1_=[['cab',1]],yT=PR&&!CAP?1.735:1.80;
  // franja: sai de baixo do chapéu e cai para um lado
  const franja=(n,y,des,w,ab=.78)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1)*2-1:0,a=FR-t*ab,yy=y+.022*(rk()-.4)+.030*t*t*0,d=des*(.6+.6*rk());mecha([hp(a+.05,yT+.004,.002),hp(a-d*.35,lerp(yT,yy,.5),.012),hp(a-d,yy,.004)],w*(.85+.3*rk()),tom(),C1_)}};
  if(!liso&&!F){
   if(!PR)franja(Z(3,6,10,3),1.725,.30,.034,.70);
   // dos lados e na nuca: mechas curtas, com costeleta em ponta
   const n=Z(8,14,30,7);for(const ca of nv?[0,1]:[0])for(let i=0;i<n;i++){const t=i/(n-1),a=FR+1.22+t*(2*PI-2.44)+(rk()-.5)*.08,fr=frente(a),co=fr<1.42,y1=(co?1.612:fr<1.95?1.545:1.506)+.050*(rk()-.5)+ca*.050,r=(rk()-.5)*.26-.10*sin(a*2);if(corte==2&&fr>1.7&&!ca)continue;mecha([hp(a,yT,.003+ca*.004),hp(a+r*.4,lerp(yT,y1,.55),.011+ca*.006),hp(a+r,y1,co?.004:.006+.012*rk())],(co?.028:.040+.018*rk())*(ca?.8:1)*(longe?1.5:nv>1?.72:1.1),tom(),C1_,.17)}
   // comprido dele: mechas soltas nas costas
   if(corte==2){const m=Z(5,9,17,4);for(let i=0;i<m;i++){const t=m>1?i/(m-1)*2-1:0,x=t*.168,y1=1.235+.05*rk()+.05*t*t,j=(rk()-.5)*.03;mecha([[x*1.05,1.70,-.012-.205*Math.sqrt(max(0,1-(x/.2)**2))],[x*1.04,1.56,-.20-.03*(1-t*t)],[x+j,1.42,-.362-.02*(1-abs(t))],[x*.82+j*2,y1,-.392]],Z(.060,.044,.030,.075),tom(),hb,.26,Z(3,5,8,3))}}}
  if(F){
   if(corte==2)franja(Z(4,7,12,4),1.708,.06,.036,.82);else franja(Z(3,6,10,3),1.716,.34,.036,.78);
   if(!corte){
    // preso: tudo penteado para trás até o elástico, rabo cheio e duas mechas soltas no rosto
    const n=Z(4,7,12,3);for(const s of[1,-1])for(let i=0;i<n;i++){const t=i/max(1,n-1),a=FR-s*lerp(.98,2.75,t),y0=lerp(1.795,1.80,t),a2=FR-s*lerp(1.75,2.95,t),y2=lerp(1.60,1.70,t);mecha([hp(a,y0,.003),hp(lerp(a,a2,.45),lerp(y0,y2,.4)-.01,.008),hp(a2,y2,.007),[s*.020*(1-t),1.563,-.196]],Z(.050,.036,.024,.06),tom(),C1_,.24)}
    const m=Z(4,8,14,3);for(let i=0;i<m;i++){const g=i/m*2*PI,rx=cos(g),rz=sin(g),L_=.10*rk();mecha([[rx*.018,1.565,-.198+rz*.012],[rx*.050,1.50,-.292+rz*.034],[rx*.072,1.36,-.382+rz*.050],[rx*.052+.014,1.205,-.404+rz*.036],[rx*.010+.022,1.07+L_,-.402]],Z(.050,.036,.026,.062),tom(),hb,.34,Z(3,6,9,3))}
    sup((u,v)=>{const g=u*2*PI,q=v*PI;return[cos(g)*(.030+.012*sin(q)),1.545+sin(g)*(.030+.012*sin(q))*.8+.0,-.222-.020*cos(q)+sin(g)*.018]},Z(6,8,12,5),2,o.len,C1_,{c:[0,1.545,-.222]});
    for(const s of[1,-1])for(let i=0;i<Z(1,2,4,1);i++)mecha([[s*(.145+.012*i),1.785,.118-.03*i],[s*(.184+.004*i),1.68,.092-.02*i],[s*(.176-.006*i),1.56,.098-.012*i],[s*(.150-.006*i),1.455+.03*i,.118-.01*i]],Z(.026,.021,.015,.03),tom(),C1_,.3,Z(3,5,8,2),1)}
   else if(corte==1){
    // solto: ondas nas costas, por cima da mochila, e duas partes na frente até o peito
    const m=Z(6,11,20,5);for(const ca of nv?[0,1]:[0])for(let i=0;i<m;i++){const t=i/(m-1)*2-1,x=t*.185,y1=(ca?1.22:1.115)+.05*rk()+.03*t*t,on=.012*sin(i*2.1+ca);mecha([hp(atan2(-Math.sqrt(max(.02,1-(x/.196)**2)),x/.196),1.79,.003+ca*.006),[x*1.03,1.58,-.028-.205*Math.sqrt(max(.02,1-(x/.21)**2))-ca*.008],[x*.98+on,1.42,-.352-.024*(1-abs(t))-ca*.012],[x*.86-on*1.4,1.27,-.392-ca*.012],[x*.62+on,y1,-.398]],Z(.066,.046,.031,.085),tom(),hb,.26,Z(4,7,10,3))}
    for(const s of[1,-1])for(let i=0;i<Z(2,4,7,1);i++){const j=i*.012,on=.008*sin(i*2.3);mecha([[s*(.150+j*.8),1.785,.108-j*3.2],[s*(.190+j*.4),1.65,.082-j*2.4],[s*(.176+j*.2)+on,1.47,.092-j*.8],[s*(.146+j*.5)-on,1.31,.150-j*.5],[s*(.128+j*.7),1.165+.03*rk(),.176-j*.6]],Z(.036,.027,.020,.05),tom(),hf,.32,Z(4,7,10,3),1)}}
   else{
    // chanel: volta inteira até o queixo, com a ponta virada para dentro
    const n=Z(9,18,32,8);for(const ca of nv?[0,1]:[0])for(let i=0;i<n;i++){const t=i/(n-1),a=FR+.86+t*(2*PI-1.72)+(rk()-.5)*.05,y1=(ca?1.535:1.470)+.022*rk(),r=(rk()-.5)*.10;mecha([hp(a,1.80,.004+ca*.004),hp(a+r*.4,1.66,.020+ca*.006),hp(a+r,1.55,.034+ca*.004),hp(a+r*1.2,y1,ca?.024:.014)],Z(.058,.042,.028,.07)*(ca?.8:1)*(.8+.4*rk()),tom(),C1_,.15,Z(3,5,8,2),frente(a)<1.35&&!longe?1:0)}}}
  // barba e cabelo dos piratas continuam os deles
 }
 // comprido dele: cai atrás do pescoço, por cima do saco de dormir
 if(!F&&corte==2)tubo([[1.2,.1,.02,0,-.385,RDm,cl(cabl,1.12)],[1.3,.15,.04,0,-.375,RDm,cabl],[1.41,.165,.055,0,-.345,RCm,cabl],[1.5,.178,.1,0,-.235,C1,cabl,.95],[1.57,.19,.17,0,-.06,C1,cabl],[1.65,.196,.195,0,-.022,C1,cabl]],10,{});
 // chapéu de palha: aba ondulada e copa com vinco
 const pal=(k,j)=>cl(o.cha,j%2?1:.93),ab=(a,i)=>(i==2||i==3?1:i==1?.45:0)*(-.022+.03*cos(2*a)-.012*sin(a));
 if(!PR)tubo([[1.775,.18,.188,0,-.005,C1,(a,j)=>cl(o.cha,j%2?.66:.6)],[1.782,.3,.31,0,-.005,C1,(a,j)=>cl(o.cha,j%2?.7:.64)],[1.772,.425,.44,0,-.005,C1,cl(o.cha,.8)],[1.786,.43,.445,0,-.005,C1,pal],[1.806,.3,.31,0,-.005,C1,pal],[1.812,.195,.203,0,-.005,C1,pal]],14,{onda:(a,i)=>(i==2||i==3?1:i==1||i==4?.45:0)*(-.022+.03*cos(2*a)-.012*sin(a))});
 if(!PR)tubo([[1.8,.196,.204,0,-.005,C1,o.fita||o.len],[1.858,.19,.198,0,-.005,C1,o.fita||o.len],[1.86,.184,.192,0,-.005,C1,pal],[1.95,.168,.176,0,-.005,C1,pal],[1.995,.125,.135,0,-.005,C1,pal],[1.965,.05,.07,0,-.005,C1,pal,.8]],11,{fecha:2,onda:(a,i)=>i==4?-.022*(1+cos(2*a))*.5:0});
 if(F){const fx=.168,fy=1.84,fz=.112;duro([...[0,1,2,3,4].map(i=>P(new T.OctahedronGeometry(.036,0),i%2?'#ffffff':'#ffe3ee',[fx+cos(i*1.257)*.036*.6,fy+sin(i*1.257)*.04,fz-cos(i*1.257)*.036*.8],[0,.95,i*1.257],[1,.72,.4],.03)),P(ico3(.02,0),'#ffc93c',[fx+.014,fy,fz+.01])],'cab')}
 /* pirata (pi: 'a' lenço, tapa-olho e bigode · 'b' careca de barba e argola · 'c' capitão). Usa o mesmo esqueleto das pessoas; muda a roupa, a cabeça e as armas */
 if(PR){const OU='#e2b23f',OUE='#b07f22',PRE='#1d1712',mix2=(a,b,q)=>'#'+c.set(a).lerp(new T.Color(b),q).getHexString(),nd=(a,b)=>alta?b:a;
  // tira de couro ou pano em volta do corpo. f(a): [raio x, altura, raio z, centro z]
  const tira=(f,larg,cor,osso,n,o2={})=>{const{a0=0,a1=2*PI,g:gr=.012}=o2,G_=[];if(longe)n=max(6,n>>1);for(let i=0;i<n;i++){const q=[i,i+1].map(j=>{const a=lerp(a0,a1,j/n),[rx,y,rz,cz=0]=f(a);return[[cos(a)*rx,y-larg/2,cz+sin(a)*rz],[cos(a)*(rx+gr),y,cz+sin(a)*(rz+gr)],[cos(a)*rx,y+larg/2,cz+sin(a)*rz]]});for(const k of[0,1])G_.push(...q[0][k],...q[0][k+1],...q[1][k+1],...q[0][k],...q[1][k+1],...q[1][k])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(G_,3));duro([P(g,cor,[0,0,0],[0,0,0],1,.04)],osso,0)};
  // faces dos dois lados: aba do chapéu, pontas de pano, pena
  const pano2=(l,cor,osso,j=.05)=>{const p=[];for(const[a,b,d,e]of l)p.push(...a,...b,...d,...a,...d,...e,...a,...d,...b,...a,...e,...d);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));duro([P(g,cor,[0,0,0],[0,0,0],1,j)],osso,0)};
  if(!CAP){
   // correia de couro atravessada, com fivela, e as pontas da faixa caindo na coxa
   tira(a=>{const e=cos(a);return[.224-.012*e,1.145-.205*e,.176-.004*e,0]},.056,couE,'corpo',18);duro([P(cub(.062,.066,.02),OU,[.02,1.128,.187],[-.02,0,.72],1,.04)],'corpo',0);
   for(const[x,h,q]of[[.15,.25,.1],[.105,.2,-.12]])pano2([[[x-.035,.9,.176],[x+.035,.9,.17],[x+.04+q*.2,.9-h,.188],[x-.035+q*.2,.9-h+.03,.19]]],o.len,'quadril');duro([P(new T.OctahedronGeometry(.044,0),o.len,[.13,.9,.176],[0,0,.3],[1,.8,.7],.05)],'quadril',0);
   // lenço na cabeça, inclinado para trás, com nó e duas pontas
   const ond=(a,i)=>(i<4?.020:i<5?.014:i<6?.007:0)*sin(a);tubo([[1.708,.184,.193,0,-.004,C1,o.len,.62],[1.712,.201,.210,0,-.005,C1,cl(o.len,.88)],[1.752,.203,.212,0,-.006,C1,cl(o.len,.88)],[1.758,.1965,.2075,0,-.008,C1,o.len],[1.805,.1945,.2055,0,-.010,C1,o.len],[1.858,.170,.180,0,-.012,C1,o.len],[1.905,.118,.128,0,-.014,C1,o.len],[1.928,.05,.055,0,-.014,C1,o.len]],nn(14,nd(14,18)),{fecha:2,onda:ond,dobra:alta?(a,y)=>.016*sin(a*5+y*30)*ss(1.75,1.8,y):null});
   duro([P(new T.OctahedronGeometry(.045,0),cl(o.len,.92),[0,1.70,-.215],[.3,0,0],[1,.85,.8],.04)],'cab',0);for(const s of[-1,1])pano2([[[s*.008,1.705,-.225],[s*.05,1.69,-.222],[s*.085,1.60,-.262],[s*.03,1.615,-.27]],[[s*.03,1.615,-.27],[s*.085,1.60,-.262],[s*.082,1.51,-.268],[s*.048,1.545,-.29]]],o.len,'cab');
   // bolinhas claras no lenço
   if(!longe&&!BAR)for(let i=0;i<nd(9,16);i++){const a=i*2.4+.4,y=1.772+.07*((i*.618)%1),r=y<1.805?.1945:lerp(.1945,.178,(y-1.805)/.05);meia([.0135,.0135,.006],[cos(a)*r,y+.012*sin(a),-.008+sin(a)*(r+.0095)],PI/2-a,mix2('#f3ead6','#c9b48c',(i%3)*.2),'cab',6,1)}}
  // tapa-olho: couro curvo e a tira que dá a volta na cabeça
  if(!BAR){const k=CAP?-1:1,x=.0665*k;duro([P(new T.CylinderGeometry(.043,.034,.012,longe?6:10).rotateX(PI/2).rotateY(k*.36),PRE,[x,1.641,.181],[0,0,0],[1,1.06,1],.03)],'cab',0);
   tira(a=>[liso?.186:.2,1.665+.016*cos(a)*k+.012*sin(a),liso?.1885:.206,-.004],.011,PRE,'cab',16,{g:.003})}
  // bigode e barba
  const pb=cl(cabl,CAP?1.1:1.16);
  if(BAR||CAP){tubo([[CAP?1.335:1.405,.022,.02,0,.128,[['cab',.75],['corpo',.25]],cabl,.78],[CAP?1.40:1.44,.062,.045,0,.12,C1,cabl,.86],[1.478,.108,.085,0,.088,C1,cabl,.92],[1.532,.146,.123,0,.055,C1,cabl],[1.567,.168,.140,0,.042,C1,cabl],[1.592,.176,.146,0,.034,C1,cabl],[1.632,.183,.151,0,.027,C1,cabl]],nn(12,nd(18,24)),{pula:(a,i)=>frente(a)>1.6||i>4&&frente(a)<1.12||i==4&&frente(a)<.78||i==3&&frente(a)<(longe?.4:.36),dobra:(a,y)=>.05*sin(a*9+y*50)});
   if(CAP)for(const s of[-1,1])duro([P(new T.ConeGeometry(.024,.15,5),pb,[s*.036,1.345,.142],[PI+.12,0,s*.12],1,.06),P(new T.CylinderGeometry(.02,.02,.022,5),OU,[s*.034,1.365,.146],[.1,0,-s*.1],1,.03)],'cab',0)}
  for(const s of[-1,1]){const l=CAP?1.25:1;duro([P(new T.OctahedronGeometry(1,0),cabl,[s*.031*l,1.5735,.197],[.1,s*.32,-s*(CAP?.05:.3)],[.036*l,.0135,.013],.05)],'cab',0);if(CAP||!BAR)duro([P(new T.ConeGeometry(.009,.05,4),cabl,[s*.076*l,CAP?1.587:1.556,.172],[0,0,CAP?-s*.75:-s*2.3],1,.05)],'cab')}
  // argola de ouro
  if(!longe)duro([P(new T.TorusGeometry(.0165,.0046,4,8),OU,[-.196,1.578,-.002],[0,PI/2,0],1,.03)],'cab');
  if(CAP){
   /* chapéu de três pontas: copa, aba dobrada para cima com galão de ouro, caveira na frente e pluma */
   tubo([[1.775,.183,.192,0,-.004,C1,o.cha,.6],[1.782,.19,.199,0,-.005,C1,cl(OU,.9)],[1.808,.188,.197,0,-.005,C1,o.cha],[1.90,.170,.178,0,-.01,C1,o.cha],[1.952,.12,.13,0,-.012,C1,o.cha],[1.962,.05,.055,0,-.012,C1,o.cha]],nn(12,nd(12,16)),{fecha:2});
   const n=longe?12:nd(24,36),pt=a=>{const u=(1-cos(3*(a+PI/2)))/2,R=.405-.165*pow(u,.8),ri=.186;const f=(t,h)=>{const r=lerp(ri,R,t);return[cos(a)*r,1.785+h,-.005+sin(a)*r*1.05]};return[f(0,0),f(.55,.018*(1-u)+.045*u),f(1,.012+.158*u),f(1.012,.030+.160*u)]},A_=[],B_=[];
   for(let i=0;i<n;i++){const p=pt(i/n*2*PI),q=pt((i+1)/n*2*PI);A_.push([p[0],q[0],q[1],p[1]],[p[1],q[1],q[2],p[2]]);B_.push([p[2],q[2],q[3],p[3]])}pano2(A_,o.cha,'cab',.03);pano2(B_,OU,'cab',.03);
   const O='#f0e8d4',z=.262,y=1.872;duro([P(ico3(.036,longe?0:1),O,[0,y,z],[0,0,0],[1,.95,.5],.02),P(cub(.034,.022,.02),O,[0,y-.036,z],[0,0,0],1,.02),...[-1,1].map(s=>P(cub(.13,.013,.01),O,[0,y-.022,z-.012],[0,0,s*.55],1,.02))],'cab',0);duro([...[-1,1].map(s=>P(new T.OctahedronGeometry(.0105,0),PRE,[s*.0135,y+.001,z+.017],[0,0,0],[1,1.1,.5],.0)),P(new T.OctahedronGeometry(.005,0),PRE,[0,y-.013,z+.017])],'cab');
   {const S=longe?4:nd(7,12),q=t=>[.17+.10*sin(t*1.9),1.83+.27*t-.10*t*t*t,-.03-.30*t*t],F_=[];for(let i=0;i<S;i++){const a=i/S,b=(i+1)/S,p=q(a),r=q(b),w=t=>.012+.058*sin(PI*min(1,t*.86+.1)),wa=w(a),wb=w(b);F_.push([p,r,[r[0]+.02,r[1]+wb,r[2]+wb*.55],[p[0]+.02,p[1]+wa,p[2]+wa*.55]],[p,[p[0]+.02,p[1]-wa*.75,p[2]-wa*.3],[r[0]+.02,r[1]-wb*.75,r[2]-wb*.3],r])}pano2(F_,'#c23a34','cab',.12)}
   /* casaco: abas atrás e dos lados até o joelho, galões, botões, dragonas e o babado da camisa */
   for(const k of[1,-1]){const q=k>0?'pE':'pD',W=v=>[['quadril',1-v],[q,v]],fo=a=>k*cos(a)<-.02||frente(a)<.62,R=[[.93,.219,.17,0,0,W(0),o.cam],[.84,.238,.185,0,-.004,W(.12),o.cam],[.70,.262,.208,0,-.012,W(.38),o.cam],[.55,.283,.232,0,-.022,W(.55),o.cam],[.505,.288,.238,0,-.025,W(.58),OUE]];if(!longe)R.splice(2,0,[.77,.25,.196,0,-.008,W(.25),o.cam]);R.push([.485,.289,.239,0,-.026,W(.6),OUE]);const N_=nn(18,nd(20,28)),dv=(a,y)=>.045*sin(a*8)*ss(.86,.52,y);
    tubo(R,N_,{pula:fo,dobra:dv});tubo(R.map(r=>{const v=r.slice();v[1]-=.008;v[2]-=.008;v[6]=v[6]==OUE?OUE:'#3a2a22';return v}),N_,{pula:fo,dobra:dv,dentro:1})}
   for(const k of[-1,1])duro([P(cub(.02,.40,.014),OU,[k*.108,1.142,.160],[-.03,k*.3,k*.02],1,.03),P(cub(.052,.36,.012),cl(o.cam,1.35),[k*.146,1.155,.151],[-.03,k*.46,k*.02],1,.04),P(cub(.10,.026,.066),cl(o.cam,1.3),[k*.088,1.372,.088],[.5,k*.35,-k*.55],1,.03)],'corpo',0);
   if(!longe)for(const k of[-1,1])for(let i=0;i<nd(4,5);i++)bola([.0115,.0115,.007],[k*.152,1.02+i*.078,.158],[0,k*.45,0],OU,'corpo',6,3);
   for(const k of[-1,1]){duro([P(new T.SphereGeometry(.09,longe?6:10,longe?2:3,0,2*PI,0,PI/2),OU,[k*.225,1.342,-.004],[0,0,-k*.42],[1,.46,1.05],.04)],k>0?'bE':'bD',0);if(!longe)duro(Array.from({length:nd(9,14)},(_,i)=>{const a=(i/(nd(9,14)-1)-.5)*PI*1.05;return P(cub(.014,.052,.014),i%2?OU:OUE,[k*(.232+.088*cos(a)),1.312-.012*cos(a),-.004+.09*sin(a)],[0,-k*a,k*.12],1,.05)}),k>0?'bE':'bD')}
   duro([...[[1.325,.128,.062,-.3],[1.268,.156,.056,-.14],[1.212,.168,.046,-.05]].map(([y,z,r,g],i)=>P(new T.ConeGeometry(r,.085,longe?5:9,1,true),i%2?'#e6dcc6':'#f7f1e2',[0,y,z],[g,i*.35,0],[1,1,.5],.05)),P(new T.OctahedronGeometry(.017,0),'#c8323a',[0,1.355,.162],[0,0,0],[1,1.2,.7],.02)],'corpo',0);
   // cinturão largo com fivela de ouro, e a pistola enfiada nele
   tira(a=>[.224,.90,.176,0],.075,PRE,'quadril',18,{g:.008});duro([P(cub(.105,.092,.02),OU,[0,.90,.183],[0,0,0],1,.03),P(cub(.062,.05,.014),PRE,[0,.90,.191],[0,0,0],1,.02)],'quadril',0);
   duro([P(cub(.03,.13,.045),'#6b4327',[-.128,.975,.182],[.12,.2,-.55],1,.05),P(new T.CylinderGeometry(.014,.016,.16,6),'#5b666d',[-.075,.865,.186],[0,0,-.75],1,.04),P(new T.SphereGeometry(.026,6,4),OU,[-.165,1.03,.188],[0,0,0],1,.03)],'quadril')}
 }
 // mochila com bolso, tampa, saco de dormir, cantil e corda
 if(o.moc){const M1=[['mo',1]];almofada(.37,.4,.19,0,1.12,-.255,'#a5653a',M1,8);almofada(.385,.13,.215,0,1.29,-.255,'#8f5430',M1,8);almofada(.25,.17,.09,0,1.02,-.375,'#955830',M1,8);
  duro([P(cub(.045,.12,.014),couE,[.09,1.21,-.366]),P(cub(.045,.12,.014),couE,[-.09,1.21,-.366]),P(cub(.05,.03,.018),'#ffd35c',[.09,1.165,-.37]),P(cub(.05,.03,.018),'#ffd35c',[-.09,1.165,-.37]),P(cil(.078,.078,.5,8),'#e6d3a0',[0,1.425,-.25],[0,0,PI/2],1,.05),...[-.14,.14].map(x=>P(new T.CylinderGeometry(.083,.083,.035,8,1,true),couE,[x,1.425,-.25],[0,0,PI/2])),P(cil(.042,.047,.15,6),'#4fb3c9',[.225,1.05,-.25]),P(cil(.022,.03,.03,5),'#d9c48d',[.225,1.14,-.25])],'mo');
  // alças: saem de trás do ombro, descem pelo peito e voltam por baixo do braço, encostadas na camisa
  for(const k of[-1,1]){const P_=trilho([[2.75,1.27,0],[2.2,1.325,0],[1.62,1.362,0],[.98,1.352,0],[.74,1.275,0],[.70,1.17,0],[.82,1.065,0],[1.28,1.020,0],[2.05,1.03,0]]),w=F?.0185:.0215;sup((u,v)=>{const[d,y]=P_(u),[d1,y1]=P_(min(1,u+.02)),[d0,y0]=P_(max(0,u-.02)),r=.19,tx=(d1-d0)*r,ty=y1-y0,l=hypot(tx,ty)||1,s=(v-.5)*2*w;return fora(FR-k*(d-ty/l*s/r),y+tx/l*s,(longe?.028:.0165)+.004*ss(1.10,1.04,y)+.005*sin(PI*v)+.012*sino(y,1.34,.05))},Z(6,11,20,5),Z(1,2,3,1),(u,v)=>couE,[['corpo',1]],{sh:(u,v)=>.92+.2*sin(PI*v)});
   if(!longe)duro([P(cub(.050,.026,.010),'#c9a04a',fora(FR-k*.70,1.155,.026),[0,k*.70,0],1,.03)],'corpo')}
  }
 if(!PR)duro([P(new T.TorusGeometry(.062,.02,4,7),'#e2cf9c',[-.215,1.07,-.25],[0,PI/2,0])],'fR');
 // de longe: o que marca a silhueta e a cor continua lá, com poucos pontos, para ninguém ver a troca
 if(longe&&!PR)duro([P(new T.CylinderGeometry(.078,.078,.5,6),'#e6d3a0',[0,1.425,-.25],[0,0,PI/2],1,.05),...[-.14,.14].map(x=>P(new T.CylinderGeometry(.084,.084,.036,6,1,true),couE,[x,1.425,-.25],[0,0,PI/2])),...[-1,1].map(k=>P(cub(.045,.12,.014),couE,[k*.09,1.21,-.366])),P(new T.TorusGeometry(.062,.022,3,5),'#e2cf9c',[-.215,1.07,-.25],[0,PI/2,0])],'mo',0);
 /* ferramentas e armas: o cabo aponta para +z a partir da mão e a lâmina corta para -y. Medidas iguais às de sempre, para o golpe acertar no mesmo lugar.
    pl marca o material: 9 metal, 10 madeira, 11 couro e corda (na Alta cada um tem o seu brilho e a sua textura) */
 {const H_=(b,x0)=>(f,nu,nw,k,o_={})=>sup((u,v)=>{const p=f(u,v);return[p[0]+x0,p[1]+.765,p[2]+.005]},nu,nw,k,[[b,1]],{...o_,c:o_.c?[o_.c[0]+x0,o_.c[1]+.765,o_.c[2]+.005]:[x0,null,.3]}),
  pt_=(q,e)=>Math.sign(q)*pow(abs(q),e),
  // cabo: madeira oval que engrossa na ponta e curva de leve. T_: [t, raio x, raio y, desvio y]
  cabo_=(S_,z0,z1,T_,cor,n)=>{const c_=curva(T_);pl=10;n=max(3,n);S_((u,v)=>{const t=clamp((v*n-1)/(n-2),0,1),fim=clamp(min(v,1-v)*n,.02,1),[x,y,d]=c_(t),a=u*2*PI;return[cos(a)*x*fim,d+sin(a)*y*fim,lerp(z0,z1,t)]},Z(5,7,12,4),n,cor,{c:[0,0,(z0+z1)/2],sh:(u,v)=>.90+.10*sin(v*23)+.06*sin(u*2*PI)});pl=0},
  // tira de couro ou corda enrolada: gomos em espiral
  enrola=(S_,z0,z1,rx,ry,dy,cor,voltas)=>{pl=11;S_((u,v)=>{const a=u*2*PI,g=longe||!nv?0:.0022*sin(v*voltas*2*PI-a),r=.0035+g+.002*sin(PI*v);return[cos(a)*(rx+r),dy+sin(a)*(ry+r),lerp(z0,z1,v)]},Z(5,7,12,4),longe?1:max(1,round(voltas*Z(.3,1,2.2))),cor,{c:[0,dy,(z0+z1)/2],sh:(u,v)=>.86+(longe||!nv?.1:.16*sin(v*voltas*2*PI-u*2*PI))});pl=0},
  // cabeça de ferro: anéis de y em y. T_: [t, meia grossura x, meio comprimento z, y, desvio z, curva do fio]
  ferro_=(S_,T_,z0,n,cor,ex=.55,ez=.75,sh)=>{const c_=curva(T_);pl=9;S_((u,v)=>{const[x,l,y,d,q]=c_(v),a=u*2*PI,zz=pt_(sin(a),ez);return[pt_(cos(a),ex)*x,y+q*zz*zz,z0+d+zz*l]},Z(6,10,18,6),n,cor,{c:[0,(T_[0][3]+T_[T_.length-1][3])/2,z0],sh});pl=0},
  AC='#5c676e',AM='#8b98a2',AF='#e4edf1',MD='#a4703f';
  /* machado: olho forjado, gume largo e curvo, cunha na ponta do cabo */
  {const S_=H_('fM',-.29);cabo_(S_,-.225,.640,[[0,.022,.029,-.016],[.05,.023,.031,-.013],[.13,.0165,.024,-.003],[.45,.0165,.0235,.004],[.85,.0175,.026,.001],[1,.0175,.028,0]],MD,Z(4,6,12,3));enrola(S_,-.105,.075,.0168,.0240,.001,'#5a371f',7);
   gq=20;ferro_(S_,[[0,.004,.006,.094,0,0],[.04,.023,.033,.092,0,0],[.20,.027,.036,.062,0,0],[.40,.031,.038,.004,0,0],[.56,.023,.044,-.044,-.002,0],[.74,.0135,.082,-.092,-.006,.008],[.88,.0070,.112,-.132,-.010,.020],[1,.0006,.128,-.166,-.012,.034]],.55,Z(6,9,15,5),(u,v)=>v>.80?AF:v>.60?AM:AC,.55,.80,(u,v)=>v<.7?.92+.08*sin(u*25+v*9):1);
   if(!longe){pl=9;S_((u,v)=>[(u-.5)*.007,(v-.5)*.040,.643],1,1,AM,{c:[0,0,.3]});pl=0}gq=0}
  if(!PR){
   /* picareta: ponta de um lado e enxó do outro, as duas curvadas para o cabo */
   {const S_=H_('fP',-.29);cabo_(S_,-.225,.625,[[0,.022,.026,0],[.06,.023,.027,0],[.14,.018,.022,0],[.6,.0185,.023,0],[.88,.022,.027,0],[1,.025,.031,0]],'#9b6839',Z(3,5,10,3));enrola(S_,-.105,.075,.0182,.0222,0,'#5a371f',7);
    gq=21;ferro_(S_,[[0,.0440,.0035,.334,-.052,0],[.10,.0400,.0090,.290,-.036,0],[.26,.0270,.0240,.190,-.012,0],[.42,.0330,.0360,.070,.002,0],[.50,.0400,.0440,.006,.004,0],[.58,.0330,.0370,-.060,.002,0],[.72,.0235,.0270,-.180,-.010,0],[.88,.0135,.0155,-.310,-.040,0],[1,.0012,.0014,-.394,-.072,0]],.56,Z(7,10,18,6),(u,v)=>v<.14||v>.82?AF:v<.24||v>.68?AM:AC,.62,.62,(u,v)=>.94+.06*sin(u*19+v*31));gq=0;
    enrola(S_,.500,.512,.030,.034,0,'#4a2e1b',2)}
   /* espadas (grupos 1 e 2), no osso do machado: seguem o mesmo golpe. O fio vai em -y e +y, a ponta em +z, com o mesmo comprimento de sempre */
   {const S_=H_('fM',-.29),gira_=(T_,nu,nw,cor,tp,o_={})=>{const c_=curva(T_);pl=tp;S_((u,v)=>{const[x,y,z]=c_(v),a=u*2*PI;return[cos(a)*x,sin(a)*y,z]},nu,nw,cor,{c:[0,0,(T_[0][3]+T_[T_.length-1][3])/2],...o_});pl=0},
     guarda_=(L,c,zc,rg,cor,no_)=>{pl=9;S_((u,v)=>{const a=u*2*PI,t=abs(v-.5)*2,r=lerp(rg,rg*.62,t)+no_*sino(t,.95,.075);return[cos(a)*r*1.15*min(1,(1.001-t)*30),(v-.5)*2*L,zc+c*t*t+sin(a)*r*min(1,(1.001-t)*30)]},Z(5,8,12,4),Z(6,12,20,4),cor,{c:[0,0,zc]});pl=0};
    gq=1;enrola(S_,-.100,.098,.0165,.0215,0,'#5a371f',8);gira_([[0,.001,.001,-.152],[.18,.017,.019,-.147],[.5,.027,.030,-.126],[.8,.020,.022,-.107],[1,.014,.017,-.097]],Z(5,8,12,4),Z(3,5,9,2),'#d3a03c',9);guarda_(.132,.036,.112,.0128,'#d3a03c',.0085);
    {const w_=curva([[0,.0285,.0082],[.06,.0268,.0080],[.5,.0248,.0066],[.80,.0216,.0050],[.93,.0138,.0036],[1,.0004,.0004]]);pl=9;for(const x of[1,-1])S_((u,v)=>{const s=u*2-1,q=abs(s),[w,g]=w_(v),e=q<.30&&v<.78?.55+.45*(q/.30)**2:1-ss(.30,1,q)*1.0;return[x*g*max(q>.999?0:.02,e),s*w,lerp(.116,.915,v)]},Z(4,6,12,2),Z(4,8,16,3),(u,v)=>abs(u-.5)>.34?'#eef5f8':abs(u-.5)<.15?'#9dafba':'#c6d3da',{c:[-x*.02,0,.5]});pl=0}
    gq=2;enrola(S_,-.100,.098,.0165,.0215,0,'#33243c',9);gira_([[0,.001,.001,-.172],[.45,.026,.029,-.134],[.75,.022,.025,-.112],[1,.014,.017,-.097]],longe?4:6,3,(u,v)=>(floor(u*6)%2)?'#a184dc':'#6f55a8',14);guarda_(.118,.060,.112,.0140,'#b5853a',.0100);
    if(!longe){pl=14;for(const s of[-1,1])duro([P(new T.OctahedronGeometry(.0135,0),'#b58cff',[-.29+s*.0145,.765,.005+.112],[0,0,0],[.6,1,1],.03)],'fM');pl=0}
    {const w_=curva([[0,.0230,.0120],[.10,.0300,.0135],[.50,.0440,.0125],[.72,.0440,.0100],[.88,.0265,.0060],[1,.0004,.0004]]),nz=Z(7,14,38,4);pl=14;for(const x of[1,-1])S_((u,v)=>{const s=u*2-1,q=abs(s),[w,g]=w_(v),d=1+(longe?0:.15)*(abs(((v*10.5+(s>0?.5:0))%1)-.5)*2-.5)*ss(.02,.12,v)*ss(1,.9,v);return[x*g*max(q>.999?0:.03,(1-pow(q,1.25))*(1+.30*sin(v*31+s*4+x))),s*w*d,lerp(.116,.915,v)]},Z(4,6,12,2),nz,(u,v)=>abs(u-.5)>.36?'#c3a8f2':['#4b3a70','#6a529c','#3a2c58','#5b4688'][(floor(u*6)*3+floor(v*nz*.6))%4],{c:[-x*.02,0,.5]});pl=0}gq=0}
   /* cabeças de nível maior: machado de ferro (7), picareta de ferro (9) e de ouro (10). O cabo é o de sempre */
   {const S_=H_('fM',-.29);gq=7;ferro_(S_,[[0,.0015,.003,.158,0,0],[.09,.011,.012,.124,0,0],[.20,.026,.031,.078,0,0],[.40,.034,.041,.004,0,0],[.54,.025,.046,-.048,-.002,0],[.72,.0140,.094,-.100,-.010,.010],[.87,.0074,.134,-.148,-.020,.026],[1,.0006,.156,-.186,-.028,.042]],.55,Z(8,12,20,6),(u,v)=>v>.84?'#f4fafc':v>.60?'#b4c2cb':v>.27&&v<.50?'#d3a03c':'#8b9aa4',.55,.80,(u,v)=>.94+.08*sin(u*25+v*9));enrola(S_,.470,.488,.0185,.0265,.001,'#d3a03c',2);
    const Sp=H_('fP',-.29);for(const[g,a,b,c,d]of[[9,'#7f8e98','#b4c2cb','#f0f7fa','#4d5a62'],[10,'#d9992a','#ffcf57','#fff0b8','#8a5a18']]){gq=g;ferro_(Sp,[[0,.0014,.0016,.372,-.074,0],[.10,.0140,.0160,.300,-.044,0],[.26,.0260,.0290,.180,-.012,0],[.42,.0350,.0390,.066,.002,0],[.50,.0430,.0470,.004,.004,0],[.58,.0350,.0390,-.062,.002,0],[.74,.0260,.0290,-.184,-.012,0],[.90,.0140,.0160,-.312,-.046,0],[1,.0014,.0016,-.398,-.078,0]],.56,Z(8,12,20,6),(u,v)=>v<.16||v>.84?c:v>.40&&v<.60?d:v<.28||v>.72?b:a,.58,.62,(u,v)=>.92+.08*sin(u*19+v*31));enrola(Sp,.488,.508,.031,.036,0,g>9?'#fff0b8':'#d3a03c',2)}gq=0}
   /* martelo: face redonda, pescoço e a unha rachada de arrancar prego */
   {const S_=H_('fH',-.29);cabo_(S_,-.090,.372,[[0,.0190,.0230,0],[.10,.0195,.0240,0],[.35,.0150,.0190,0],[.8,.0150,.0180,0],[1,.0170,.0210,0]],MD,Z(3,4,8,2));
    ferro_(S_,[[0,.006,.006,-.121,0,0],[.03,.036,.036,-.119,0,0],[.14,.038,.038,-.100,0,0],[.22,.026,.026,-.084,0,0],[.36,.024,.024,-.052,0,0],[.44,.031,.034,-.036,0,0],[.64,.031,.034,.030,0,0],[.78,.026,.024,.078,-.004,0],[.92,.031,.011,.128,-.018,0],[1,.034,.003,.163,-.036,0]],.33,Z(8,10,17,6),(u,v)=>v<.16||v>.88?'#c4d0d7':v<.40?AM:AC,.72,.72);
    if(!longe&&nv){pl=9;S_((u,v)=>[(u-.5)*.011*v,.108+.060*v,.336-.040*v*v-.012],1,2,'#2a3035',{duas:1,c:[0,.1,0]});pl=0}}
   /* lança: haste comprida com nós, folha de aço com nervura, encaixe amarrado, fitas e contrapeso */
   {const S_=H_('fL',-.29),nos=t=>1+.10*sino(t,.23,.014)+.09*sino(t,.61,.014)+.08*sino(t,.82,.012);{const c_=curva([[0,.0245,.0245,0],[.04,.0235,.0235,0],[.5,.0205,.0205,.003],[1,.0190,.0190,0]]);pl=10;S_((u,v)=>{const[x,y,d]=c_(v),a=u*2*PI,k=nos(v);return[cos(a)*x*k,d+sin(a)*y*k,lerp(-.555,1.150,v)]},Z(5,7,11,4),Z(3,9,22,2),'#a06a3c',{c:[0,0,.3],sh:(u,v)=>.88+.12*sin(v*31+u*3)-.22*(nos(v)-1)*8});pl=0}
    enrola(S_,-.110,.125,.0212,.0212,.002,'#5a371f',9);
    pl=9;S_((u,v)=>{const a=u*2*PI,r=[.004,.026,.027,.0245][min(3,floor(v*3.001))];return[cos(a)*r,sin(a)*r,-.592+.050*v]},Z(5,7,11,4),3,AM,{c:[0,0,-.57]});
    S_((u,v)=>{const a=u*2*PI,r=lerp(.030,.017,v);return[cos(a)*r*.86,sin(a)*r,lerp(1.105,1.225,v)]},Z(5,7,11,4),Z(1,2,3,1),AC,{c:[0,0,1.16]});
    {const w_=curva([[0,.015,.0155],[.10,.030,.0135],[.28,.0655,.0125],[.42,.0720,.0115],[.70,.0460,.0085],[.90,.0160,.0045],[1,.0006,.0006]]);for(const x of[1,-1])for(const s of[1,-1])S_((u,v)=>{const[w,g]=w_(v);return[x*g*(1-u)*(1-.35*u),s*w*u,lerp(1.215,1.665,v)]},Z(1,2,3,1),Z(4,6,12,4),(u,v)=>nv||longe?u>.5||longe?AF:'#a9b7c0':AF,{c:[-x*.02,-s*.02,1.4]})}pl=0;
    enrola(S_,1.078,1.128,.0215,.0235,0,'#e6d3a0',4);
    for(const[s,l,k]of[[1,.150,'#ff6b4a'],[-1,.118,'#ffd35c']])S_((u,v)=>[s*(.014+.010*sin(v*3)),-.016-l*v,1.098+(u-.5)*(.050-.012*v)+.018*sin(v*4+s)+(v>.99?-(.5-abs(u-.5))*.0:0)],Z(1,2,3,1),Z(2,3,6,1),k,{duas:1,c:[0,0,1.1]})}
   /* arco recurvo: a mesma curva, agora roliço, com punho de couro, enrolados de cor e pontas de osso */
   {const L_=[[.012,0,.022,.031],[.004,.075,.026,.034],[-.011,.145,.032,.019],[-.004,.230,.031,.015],[.012,.310,.029,.013],[.044,.385,.027,.012],[.080,.450,.024,.011],[.125,.505,.0215,.0105],[.165,.550,.019,.010],[.188,.582,.017,.010],[.206,.610,.015,.010],[.206,.635,.0145,.0095],[.196,.655,.014,.009],[.158,.695,.007,.005]],n_=L_.length-1,em=t=>{const x=clamp(t,0,1)*n_,i=min(n_-1,floor(x)),u=x-i,p=j=>L_[clamp(j,0,n_)],a=p(i-1),b=p(i),d=p(i+1),e=p(i+2);return[0,1,2,3].map(q=>.5*(2*b[q]+(d[q]-a[q])*u+(2*a[q]-5*b[q]+4*d[q]-e[q])*u*u+(3*b[q]-a[q]-3*d[q]+e[q])*u*u*u))},
     osA=(x,y,z)=>{const q=z-.005,w=ss(.1,.46,abs(q));return[['fA',1-w],[q>0?'fC':'fB',w]]},co=v=>v<.135?'#5a371f':v<.165?'#3fa7a0':v<.30?'#a9662f':v<.62?'#bd7a3e':v<.70?'#d2934f':v<.76?'#f0693f':v<.84?'#d2934f':'#f3e6c4';
    for(const s of[1,-1])for(const[v0,v1,k,m]of longe?[[0,.14,'#5a371f',11],[.14,.6,'#b5713a',10],[.6,.84,'#d2934f',10],[.84,1,'#f3e6c4',0]]:[[0,.135,0,11],[.135,.165,0,11],[.165,.70,0,10],[.70,.76,0,11],[.76,1,0,10]]){pl=m;sup((u,v)=>{const t=lerp(v0,v1,v),[y,z,w,g]=em(t),[y1,z1]=em(min(1,t+.02)),[y0,z0]=em(max(0,t-.02)),l=hypot(y1-y0,z1-z0)||1,a=u*2*PI,e=(m==11?.0028:0)*sin(PI*clamp(v*1.0,.12,.88)),X=pt_(cos(a),.75)*(w+e),G=pt_(sin(a),.75)*(g+e);return[.29+X,.765+y+(z1-z0)/l*G,.005+s*(z-(y1-y0)/l*G)]},Z(5,8,12,4),longe?max(1,round((v1-v0)*7)):max(1,round((v1-v0)*Z(9,16,34))),(u,v)=>k||co(lerp(v0,v1,v)),osA,{c:[.29,.765+em((v0+v1)/2)[0],.005+s*em((v0+v1)/2)[1]],sh:(u,v)=>m==11?.88+.14*sin(v*(v1-v0)*150):.94+.06*sin(v*19)})}pl=0;
    // orelhas de osso onde a corda prende
    if(!longe)for(const s of[1,-1])duro([P(new T.SphereGeometry(.0105,6,4),'#efe0bd',[.29,.765+.206,.005+s*.612])],osA,0)}
   /* aljava: couro costurado, boca com pele de bicho, faixas e flechas de penas coloridas */
   {const q0=OSSO.fQ,gira=(x,y,z)=>{const c1=cos(.17),s1=sin(.17),a=x*c1-y*s1,b=x*s1+y*c1,c2=cos(-.1),s2=sin(-.1);return[q0[0]+a,q0[1]+b*c2-z*s2,q0[2]+b*s2+z*c2]},A_=(f,nu,nw,k,o_={})=>sup((u,v)=>gira(...f(u,v)),nu,nw,k,[['fQ',1]],{c:gira(0,o_.cy??0,0),...o_}),rq=y=>lerp(.050,.0685,clamp((y+.23)/.46,0,1));
    pl=11;A_((u,v)=>{const a=u*2*PI,y=lerp(-.232,.232,v);return[cos(a)*rq(y)*(1-.10*(sin(a)<0?-sin(a):0)),y,sin(a)*rq(y)*.94]},Z(6,9,15,5),Z(1,3,7,1),'#85502d',{sh:(u,v)=>.86+.14*v+.05*sin(v*17+u*5)});A_((u,v)=>[cos(u*2*PI)*.050*v,-.232-.012*(1-v*v),sin(u*2*PI)*.047*v],Z(6,9,15,5),1,'#4a2c17',{c:gira(0,.1,0)});
    for(const[y0,y1,k,e]of longe?[[.185,.240,'#5a371f',.007]]:[[-.215,-.170,'#5a371f',.005],[.070,.108,'#e0a04a',.0045],[.185,.240,nv>1?'#cbb591':'#5a371f',.009]])A_((u,v)=>{const y=lerp(y0,y1,v),a=u*2*PI,r=rq(y)+e*sin(PI*lerp(.12,.88,v))+(y0>.18&&nv>1?.004*sin(a*13+v*9):0);return[cos(a)*r,y,sin(a)*r*.95]},Z(6,9,18,5),Z(1,2,4,1),k,{cy:(y0+y1)/2});A_((u,v)=>[cos(u*2*PI)*.066*v,.205,sin(u*2*PI)*.062*v],Z(6,8,12,5),1,'#241208',{c:gira(0,-.2,0)});
    if(!longe&&nv){pl=0;for(let i=0;i<Z(0,5,9);i++){const y=lerp(-.15,.17,i/(Z(0,5,9)-1));duro([P(cub(.020,.005,.004),'#e6d3a0',gira(0,y,rq(y)*.94+.001),[-.1,0,.17+.5],1,.02)],'fQ')}}pl=0;
    for(const[x,z,y,k,g]of[[-.026,.020,.000,'#f0693f',.3],[.028,.028,.050,'#fff2d8',1.1],[.004,-.030,.020,'#f0693f',2.1],...(longe?[]:[[.034,-.014,-.015,'#3fa7a0',.7],...(nv>1?[[-.034,-.016,.030,'#fff2d8',1.7]]:[])])]){pl=10;A_((u,v)=>{const a=u*2*PI;return[x+cos(a)*.0075,lerp(.17,.405,v)+y,z+sin(a)*.0075]},Z(3,4,6,3),1,'#e0bd84',{c:gira(x,.3+y,z)});pl=0;
     for(let j=0;j<3;j++){const a=g+j*2.094,ca=cos(a),sa=sin(a);if(longe&&j==2)continue;A_((u,v)=>{const w=.034*pow(sin(PI*clamp(.10+.86*v,0,1)),.55)*u+.006;return[x+ca*w,.255+y+.135*v-.020*u,z+sa*w]},1,Z(1,3,6,1),k,{duas:1,c:gira(x,.3+y,z),sh:(u,v)=>.90+.10*u-(nv>1?.10*(.5+.5*sin(v*46+u*9)):0)})}}}
  }
  pl=0}
 for(const[f,ps]of PR?[['fL',pSabre(CAP,longe,alta)]]:[])duro(ps.map(q=>({...q,p:[q.p[0]-.29,q.p[1]+.765,q.p[2]+.005]})),f,0);
 // a corda vai das pontas do arco até os dedos
 const naMao=q=>({...q,p:[q.p[0]+.29,q.p[1]+.765,q.p[2]+.005]});
 if(!PR)duro(pCorda().map(naMao),(x,y,z)=>abs(z)<.3?['fN','fN',0]:['fA',z>0?'fC':'fB',1],0);
 if(!PR)duro(pFlecha().map(q=>({...q,geo:naBase(q),p:[.29,.972-.4,.005],r:[PI/2,0,0],s:1})),'fF');
 if(FP){const l=FP;FP=null;for(const f of l){yield;f()}yield}
 for(let i=0;!eq&&i<pos.length/3;i++){let w=0;for(let j=0;j<2;j++)if(si[i*4+j]==iO.cab||si[i*4+j]==iO.cR)w+=sw[i*4+j];if(w>.001){const y=pos[i*3+1],e=lerp(1,CABECA,w);pos[i*3]*=e;pos[i*3+1]=1.46+(y-1.46)*e;pos[i*3+2]*=lerp(e,1,ss(1.50,1.36,y))}}
 // pontos iguais viram um só. cor: quanto da cor da peça vai em cada ponto, ou a própria cor quando é fixa
 const ml=PARTE_COR.map(k=>k?max(...c.set(MARCA[k]).toArray()):1),mp=new Map(),ix=[],ic=[],o3=[[],[],[]],oi=[],ow=[],ot=[],oT=[],og=[];for(let i=0;i<pos.length/3;i++){if(eq&&i%900==899)yield;const a=i*3,b=i*4,g=tag[i];if(g){const v=max(col[a],col[a+1],col[a+2])/ml[g];col[a]=v;col[a+1]=col[a+2]=0}let k=g+';'+gr[i]+';';for(const l of[pos,nor,col])k+=round(l[a]*500)+','+round(l[a+1]*500)+','+round(l[a+2]*500)+';';k+=tip[i]+','+si[b]+','+si[b+1]+','+round(sw[b]*50);let n=mp.get(k);if(n===undefined){mp.set(k,n=mp.size);[pos,nor,col].forEach((l,j)=>o3[j].push(l[a],l[a+1],l[a+2]));ot.push(g);oT.push(tip[i]);og.push(gr[i]);for(let j=0;j<4;j++){oi.push(si[b+j]);ow.push(sw[b+j])}}(tip[i]==12?ic:ix).push(n)}
 return{tag:ot,gr:og,qual:[fem,longe,nv],ic,cor:o3[2],ix:new T.BufferAttribute(new Uint16Array(ix),1),at:{position:new T.Float32BufferAttribute(o3[0],3),normal:new T.Float32BufferAttribute(o3[1],3),skinIndex:new T.Uint16BufferAttribute(oi,4),skinWeight:new T.Float32BufferAttribute(ow,4),aT:new T.Float32BufferAttribute(oT,1)}}}
/* visual de cada pessoa: [pele, cabelo, corte, camisa, calça, lenço]. Os quatro primeiros de cada lista são os das roupas que o jogo sorteia. O servidor confere os tamanhos (LIMV, em contas.js) */
const VCOR={pele:['#cf9163','#93603c','#e8b288','#bb7d53','#f4cda9','#a56d45','#734830','#5b3826'],cab:['#5a3520','#241612','#b5793a','#3a2418','#e6bb62','#a8401f','#b9bbbf','#e0709f'],cam:['#3fa7a0','#e0a52e','#8a5bb5','#d2557a','#3f7fd0','#d9432f','#f1e8d4','#3c434c'],cal:['#d9c08a','#5b6b7a','#d9c9a8','#4c5a4a','#394b6b','#7b4b2e','#93323b','#2e3236'],len:['#ff6b4a','#2f6fc0','#f2c53d','#3aa66a','#8a5bb5','#ff8fb8','#f6eedc','#2b3037']},CHAPEU=['#ecd28e','#f4e8c6','#d9b77a','#e8dcc0'];
const VLIM=[8,8,3,8,8,8],visPad=s=>[s,s,0,s,s,s],visOk=v=>Array.isArray(v)&&v.length==6&&v.every((x,i)=>Number.isInteger(x)&&x>=0&&x<VLIM[i])?v:null;
// piratas: m: o corpo · k: corte do cabelo · c: pele, cabelo, colete ou casaco, calça, lenço e chapéu. Os quatro primeiros são a tripulação; o último é o capitão
const PIC=[{m:'a',k:0,c:['#a46f49','#241612','#54402f','#34383c','#b02e30','#fff']},{m:'b',k:1,c:['#d09a6c','#8d3d1c','#35443c','#5e4b3a','#2c4364','#fff']},{m:'a',k:0,c:['#7a4d33','#17100d','#463450','#4d4a40','#c9962c','#fff']},{m:'b',k:1,c:['#e2b08a','#3b2619','#5f3323','#2c3138','#3d6b52','#fff']},{m:'c',k:2,c:['#bd8158','#1e1512','#741a24','#2b2a30','#efe7d4','#2a2629']}];
const MOP={},PG=new Map(),molde=(f,k,l,p='',a=1)=>{const c=f+'.'+k+(l?'L':'q'+a)+p;if(MOP[c])return MOP[c];FEZ.push('corpo de jogador');return MOP[c]=moldeP(f,k,l,p,l?0:a)};
// a forma é a mesma na memória do celular para todo mundo; cada visual só acrescenta a lista de cores
// pi: de 1 a 5, um dos piratas de PIC
function pessoaGeo(s,f,v,longe,pi=0){const pp=pi?PIC[pi-1]:null,al=longe?0:QL;v=pp?[0,0,pp.k,0,0,0]:v||visPad(s);const ch=s+'.'+f+'.'+v.join('.')+(longe?'L':'q'+al)+(pi?'p'+pi:'');let g=PG.get(ch);if(g)return g;
 if(PG.size>40)for(const[k,x]of PG){if(PG.size<=26)break;let usa=mesmoCorpo(H,x);for(const P of PAR.values())if(mesmoCorpo(P.p,x))usa=true;for(const e of BI.values())if(e.p&&mesmoCorpo(e.p,x))usa=true;if(usa)continue;PG.delete(k);for(const c in x.userData.v||{}){const o=x.userData.v[c];for(const a in o.attributes)o.deleteAttribute(a);o.index=null;o.dispose()}x.userData.v=null;if(x.userData.eq){x.userData.eq.dispose();x.userData.eq=null}for(const a in x.attributes)if(a!='color')x.deleteAttribute(a);x.index=null;x.dispose()}
 const m=molde(f,v[2],longe,pp?pp.m:'',al),L=(pp?['',...pp.c]:['',VCOR.pele[v[0]],VCOR.cab[v[1]],VCOR.cam[v[3]],VCOR.cal[v[4]],VCOR.len[v[5]],CHAPEU[s]]).map(h=>new T.Color(h||'#fff')),n=m.tag.length,q=new Float32Array(n*3);L.push(L[1].clone().lerp(new T.Color('#ef6f6a'),.38));
 for(let i=0;i<n;i++){const a=i*3,k=m.tag[i];if(k){const c=L[k],w=m.cor[a];q[a]=min(1,c.r*w);q[a+1]=min(1,c.g*w);q[a+2]=min(1,c.b*w)}else{q[a]=m.cor[a];q[a+1]=m.cor[a+1];q[a+2]=m.cor[a+2]}}
 g=new T.BufferGeometry();for(const k in m.at)g.setAttribute(k,m.at[k]);g.setAttribute('color',new T.BufferAttribute(q,3));g.setIndex(m.ix);g.boundingSphere=new T.Sphere(V(0,1,0),2);g.userData={m,L};PG.set(ch,g);return g}
/* o corpo traz todas as ferramentas; aqui sai uma lista de triângulos só com a que está na mão. Os pontos são os mesmos na memória, e a placa não perde tempo com as escondidas (nem na tela, nem na sombra) */
const FER_=['fM','fP','fL','fH'],ARC_=['fA','fC','fB','fN','fF'];
// o equipamento no tamanho deste corpo. Durante o jogo entra na fila; até ficar pronto, a pessoa aparece sem ele
function moldeEq([f,l,q]){const c='E'+f+(l?'L':'q'+q);if(MOP[c])return MOP[c];if(emJogo()){prepara(c,'equipamento',()=>MOP[c],function*(){MOP[c]=yield*moldePP(f,0,l,'',q,1)},1);return null}return MOP[c]=moldeP(f,0,l,'',q,1)}
// corpo e equipamento em uma malha só, com as cores desta pessoa
function comEq(b){const u=b.userData;if(u.eq)return u.eq;const E=moldeEq(u.m.qual);if(!E)return null;const g=new T.BufferGeometry(),n=b.attributes.position.count,k=E.tag.length;for(const a in b.attributes){const A=b.attributes[a],t=A.itemSize,o=new A.array.constructor((n+k)*t);o.set(A.array);if(a=='color')for(let i=0;i<k;i++){const j=(n+i)*3,q=E.tag[i];if(q){const c=u.L[q],w=E.cor[i*3];o[j]=min(1,c.r*w);o[j+1]=min(1,c.g*w);o[j+2]=min(1,c.b*w)}else for(let e=0;e<3;e++)o[j+e]=E.cor[i*3+e]}else o.set(E.at[a].array,n*t);g.setAttribute(a,new T.BufferAttribute(o,t))}g.boundingSphere=b.boundingSphere;return u.eq=g}
function soFer(g,p){const b=g.userData.base||g,m=b.userData.m;if(!m)return g;
 // cada parte vira um número: espada, escudo, armadura e o nível do machado e da picareta
 let e=(p.fer=='fE'?p.nvE?2:1:0)+(p.esc&&p.fer!='fA'?4:0)+(p.arm||0)*8+(p.fer=='fM'&&p.nMac?32:0)+(p.fer=='fP'&&p.nPic?64*p.nPic:0),k=(p.fer||'-')+(p.alj?'Q':'')+(p.col&&!p.arm?'C':'')+(e||'');if(g.userData.k===k)return g;const L_=b.userData.v||(b.userData.v={});if(L_[k])return L_[k];
 const Q=e?comEq(b):null;if(e&&!Q){e=0;k=(p.fer||'-')+(p.alj?'Q':'')+(p.col?'C':'');if(g.userData.k===k)return g;if(L_[k])return L_[k]}m.ixv=m.ixv||{};
 if(!m.ixv[k]){const fora=new Set(),col=p.col&&!(e&24);for(const f of FER_)if(p.fer!=f)fora.add(iO[f]);if(p.fer!='fA')for(const f of ARC_)fora.add(iO[f]);fora.add(iO[p.alj?'fR':'fQ']);const a=m.ix.array,s=m.at.skinIndex.array,o=[],t13=col||e&24;for(let i=0;i<a.length;i+=3){const v=a[i],q=m.gr[v];if(fora.has(s[v*4])||t13&&m.at.aT.array[v]==13||q==20&&e&32||q==21&&e&192)continue;o.push(v,a[i+1],a[i+2])}if(col)for(const i of m.ic)o.push(i);
  if(e){const E=moldeEq(m.qual),n=m.tag.length,x=E.ix.array,so=new Set([e&3,e&4?3:0,e&24?3+(e>>3&3):0,e&32?7:0,e&192?8+(e>>6&3):0]);so.delete(0);for(let i=0;i<x.length;i+=3)if(so.has(E.gr[x[i]]))o.push(x[i]+n,x[i+1]+n,x[i+2]+n)}
  m.ixv[k]=new T.BufferAttribute(new Uint16Array(o),1)}
 const o=new T.BufferGeometry(),A=(Q||b).attributes;for(const a in A)o.setAttribute(a,A[a]);o.setIndex(m.ixv[k]);o.boundingSphere=b.boundingSphere;o.userData={base:b,k};return L_[k]=o}
// a mesma pessoa, com qualquer ferramenta
const mesmoCorpo=(o,x)=>(o.malha.geometry.userData.base||o.malha.geometry)===x;
function boneco(geo){
 const g=new T.Group(),m=new T.SkinnedMesh(geo,mPe),r={g,malha:m},L=NO.map(k=>{const[x,y,z,p]=OSSO[k],b=new T.Bone(),q=p<0?[0,0,0]:OSSO[NO[p]];b.position.set(x-q[0],y-q[1],z-q[2]);r[k]=b;return b});
 NO.forEach((k,i)=>{const p=OSSO[k][3];(p<0?m:L[p]).add(L[i])});m.castShadow=m.receiveShadow=true;m.customDepthMaterial=mProfP;m.boundingSphere=new T.Sphere(V(0,1,0),2);g.add(m);m.updateMatrixWorld(true);m.bind(new T.Skeleton(L));empunha(r,'fM');aljava(r,false);return r}
// aljava nas costas de quem está com o arco, no lugar da corda enrolada
function aljava(p,v){if(p.alj===v)return;p.alj=v;p.fQ.scale.setScalar(v?1:1e-4);p.fR.scale.setScalar(v?1e-4:1)}
// mostra só a ferramenta que está em uso
// a espada (fE) mora no osso do machado e acompanha o mesmo golpe
function empunha(p,f){if(p.fer===f)return;p.fer=f;for(const k of['fM','fP','fL','fH','fA'])p[k].scale.setScalar(k===f||f=='fE'&&k=='fM'?1:1e-4)}
// o que a pessoa veste. nvE: a espada é de obsidiana; esc: escudo; arm: 0 nada, 1 ferro, 2 obsidiana. Quem costura no corpo é soFer
function equipa(p,nvE,esc,arm){p.nvE=nvE;p.esc=esc;p.arm=arm}
// cunha: bloco que afina e abre para um lado, para as lâminas. Vai de y=0 até y=-c
function cunha(g0,l0,g1,l1,c,dz=0){const v=[[-g0/2,0,-l0/2],[g0/2,0,-l0/2],[g0/2,0,l0/2],[-g0/2,0,l0/2],[-g1/2,-c,-l1/2+dz],[g1/2,-c,-l1/2+dz],[g1/2,-c,l1/2+dz],[-g1/2,-c,l1/2+dz]],p=[];for(const[a,b,d,e]of[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])p.push(...v[a],...v[b],...v[d],...v[a],...v[d],...v[e]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
// ferramentas: o cabo aponta para +z a partir da mão e a lâmina para -y
const cabo=(a,b,k='#9a6a3e')=>[P(new T.CylinderGeometry(.021,.027,b-a,6),k,[0,0,(a+b)/2],[PI/2,0,0],1,.05),P(new T.CylinderGeometry(.031,.031,.16,6,1,true),'#5a371f',[0,0,a+.1],[PI/2,0,0]),P(new T.CylinderGeometry(.034,.034,.035,6),'#7a5230',[0,0,a],[PI/2,0,0])];
const pMachado=()=>[...cabo(-.2,.64),P(cub(.07,.085,.115),'#6d7a82',[0,.012,.55]),P(cub(.05,.055,.085),'#59656c',[0,.075,.55]),P(cunha(.055,.1,.026,.2,.12,-.012),'#8996a0',[0,-.028,.55]),P(cunha(.026,.2,.003,.255,.055,-.006),'#e9f1f4',[0,-.148,.538],[0,0,0],1,.02)];
const pPicareta=()=>[...cabo(-.2,.62),P(cub(.085,.12,.085),'#4d585f',[0,0,.56]),P(cunha(.06,.07,.045,.055,.17,-.02),'#8a969e',[0,-.055,.56]),P(cunha(.045,.055,.006,.012,.17,-.055),'#dfe8ec',[0,-.222,.54],[0,0,0],1,.02),P(cunha(.06,.07,.05,.06,.16,.02),'#8a969e',[0,.055,.56],[PI,0,0]),P(cunha(.05,.06,.085,.012,.12,.035),'#dfe8ec',[0,.212,.54],[PI,0,0],1,.02)];
const pMartelo=()=>[P(new T.CylinderGeometry(.018,.024,.44,5,1,true),'#a9713f',[0,0,.14],[PI/2,0,0],1,.05),P(cub(.062,.15,.07),'#59656c',[0,.0,.33],[0,0,0],1,.03),P(cub(.078,.045,.086),'#b9c7cf',[0,-.095,.33],[0,0,0],1,.02),P(cunha(.055,.06,.07,.012,.09,.02),'#8996a0',[0,.075,.33],[PI,0,0],1,.03)];
// arco deitado na mão: as pontas vão para z, a corda fica do lado do antebraço (y)
// ripa: madeira chata que segue uma curva. Pontos: [y, z, meia largura, meia grossura]
function ripa(L,tampa=0){const p=[],A=V(),B=V(),C=V(),N=V(),sec=i=>{const[y,z,w,g]=L[i],a=L[max(0,i-1)],b=L[min(L.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]),ny=(b[1]-a[1])/l*g,nz=-(b[0]-a[0])/l*g;return[[-w,y+ny,z+nz],[w,y+ny,z+nz],[w,y-ny,z-nz],[-w,y-ny,z-nz]]},
  // cada lado olha para fora, seja qual for o sentido da curva
  tri=(a,b,c,m)=>{A.set(...a);B.set(...b);C.set(...c);N.copy(B).sub(A).cross(i6.copy(C).sub(A));if(N.dot(A.add(B).add(C).divideScalar(3).sub(m))<0)p.push(...a,...c,...b);else p.push(...a,...b,...c)};
 for(let i=0;i<L.length-1;i++){const a=sec(i),b=sec(i+1),m=V(0,(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);for(let j=0;j<4;j++){const k=(j+1)%4;tri(a[j],a[k],b[k],m);tri(a[j],b[k],b[j],m)}}
 if(tampa){const n=L.length-1,a=sec(n),m=V(0,L[n-1][0],L[n-1][1]);tri(a[0],a[1],a[2],m);tri(a[0],a[2],a[3],m)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
const i6=V(),pena=(a,b,h,q=.045)=>{const g=new T.BufferGeometry(),v=[[0,a],[0,b],[h,b-q],[h,a-q*.55]].map(([y,z])=>[0,y,z]);g.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3,0,2,1,0,3,2].flatMap(i=>v[i]),3));return g};
// peça já posta no lugar, para girar o conjunto inteiro de uma vez
const naBase=q=>{const s=Array.isArray(q.s)?q.s:[q.s,q.s,q.s];return q.geo.clone().applyMatrix4(new T.Matrix4().compose(V(...q.p),new T.Quaternion().setFromEuler(new T.Euler(...q.r)),V(...s)))};
const pArco=longe=>[1,-1].flatMap(s=>{const r=(L,c,j=.05,t=0)=>P(ripa(L.map(([y,z,w,g])=>[y,z*s,w,g]),t),c,[0,0,0],[0,0,0],1,j),a=[-.012,.14,.031,.017],b=[.012,.31,.029,.013],c=[.08,.45,.024,.011],d=[.165,.55,.019,.01],e=[.206,.61,.015,.01],f=[.196,.655,.014,.009],g=[.158,.695,.009,.007];
 return longe?[r([[.012,0,.024,.032],a],'#5a371f'),r([a,c],'#b5713a'),r([c,e],'#d2934f'),r([e,g],'#f3e6c4')]:[r([[.012,0,.021,.03],[.006,.062,.023,.03]],'#8a5230',.03),r([[.006,.062,.026,.034],a],'#5a371f'),r([[-.012,.136,.034,.021],[-.01,.166,.034,.02]],'#3fa7a0',.03),r([[-.01,.16,.031,.016],b],'#a9662f'),r([b,c],'#bd7a3e'),r([c,d,e],'#d2934f'),r([[.185,.578,.02,.014],[.204,.604,.018,.014]],'#f0693f',.03),r([e,f,g],'#f3e6c4',.03,1)]});
const pCorda=()=>[1,-1].map(s=>P(cub(.007,.007,.612),'#fbf3dc',[0,.207,s*.306],[0,0,0],1,.02));
// flecha com a ponta para +z: haste, ponta de pedra lascada, amarras e três penas
const pFlecha=()=>[P(tubo(.0115,.0125,.76,4),'#e0bd84',[0,0,0],[PI/2,0,0],1,.04),P(new T.OctahedronGeometry(1,0),'#c3d0d8',[0,0,.415],[0,0,0],[.013,.036,.075],.12),P(tubo(.0175,.0175,.045,4),'#5a371f',[0,0,.345],[PI/2,0,0]),P(tubo(.0165,.0165,.03,4),'#3fa7a0',[0,0,-.205],[PI/2,0,0]),...[0,1,2].map(i=>P(pena(-.355,-.2,.056),i?'#f0693f':'#fff2d8',[0,0,0],[0,0,i*2*PI/3],1,.04)),P(cub(.022,.022,.028),'#f0693f',[0,0,-.386])];
// aljava: couro com boca escura, faixa colorida e as penas aparecendo por cima do ombro
const pAljava=longe=>{const F=[[-.024,.02,.0,'#f0693f'],[.026,.03,.05,'#fff2d8'],[.004,-.03,.02,'#f0693f'],...(longe?[]:[[.03,-.016,-.015,'#3fa7a0']])];
 return[P(new T.CylinderGeometry(.068,.05,.46,longe?5:7,1,true),'#8a5230',[0,0,0],[0,0,0],1,.06),P(new T.CircleGeometry(.066,longe?5:7),'#2a1508',[0,.2,0],[-PI/2,0,0],1,.02),P(new T.CircleGeometry(.05,longe?5:7),'#4a2c17',[0,-.23,0],[PI/2,0,0],1,.02),...(longe?[]:[P(tubo(.076,.074,.05,7),'#5a371f',[0,.212,0],[0,0,0],1,.03),P(tubo(.0665,.0645,.045,7),'#e0a04a',[0,.09,0],[0,0,0],1,.03),P(tubo(.058,.054,.05,7),'#5a371f',[0,-.2,0],[0,0,0],1,.03)]),
  ...F.flatMap(([x,z,y,c],i)=>[P(tubo(.008,.008,.24,3),'#e0bd84',[x,.27+y,z],[0,0,0],1,.03),...[0,1].map(k=>P(pena(-.075,.075,.04,.03),c,[x,.33+y,z],[-PI/2,0,i*.7+k*PI/2+(k?0:0)],1,.05)),...(longe?[]:[P(pena(-.075,.075,.04,.03),c,[x,.33+y,z],[-PI/2,0,i*.7+PI*1.25],1,.05)])])]};
// sabre: lâmina que curva para cima, guarda em concha e cabo. O capitão tem o dourado
const pSabre=(ouro,longe,alta)=>{const n=longe?4:alta?10:7,L=.80,p=[],e=[],at=i=>{const t=i/n,h=.030*(1-.12*t)*(t>.8?(1-t)/.2*.85+.15:1),y=.125*t*t,z=.10+L*t;return[[-.0062,y+h*.75,z],[.0062,y+h*.75,z],[0,y-h*1.25,z],[-.0036,y-h*.55,z],[.0036,y-h*.55,z]]};
 for(let i=0;i<n;i++){const a=at(i),b=at(i+1),q=(L_,x,y)=>L_.push(...a[x],...b[y],...b[x],...a[x],...a[y],...b[y]);q(p,1,0);q(p,0,3);q(p,4,1);q(e,3,2);q(e,2,4)}
 const G=l=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(l,3));return g},O=ouro?'#e2b23f':'#8a7448';
 return[P(G(p),'#aebbc3',[0,0,0],[0,0,0],1,.03),P(G(e),'#eef4f6',[0,0,0],[0,0,0],1,.02),P(new T.CylinderGeometry(.017,.02,.17,6),ouro?'#5a1f22':'#4a3222',[0,0,.0],[PI/2,0,0],1,.05),P(new T.SphereGeometry(.026,6,4),O,[0,0,-.092],[0,0,0],1,.03),
  P(new T.CylinderGeometry(.056,.035,.022,longe?6:10),O,[0,-.006,.094],[PI/2,0,0],[1,1,1.25],.03),...(longe?[]:[P(new T.TorusGeometry(.066,.0075,4,alta?12:8,PI*.92),O,[0,-.012,.005],[0,PI/2,PI/2+.12],[1.25,1,1],.03)])]};
const pLanca=()=>[P(new T.CylinderGeometry(.021,.026,1.75,6),'#9a6a3e',[0,0,.32],[PI/2,0,0],1,.05),P(new T.CylinderGeometry(.03,.03,.22,6,1,true),'#5a371f',[0,0,.02],[PI/2,0,0]),P(new T.CylinderGeometry(.036,.03,.1,6),'#6d7a82',[0,0,1.2],[PI/2,0,0]),P(new T.OctahedronGeometry(1,0),'#dfe8ec',[0,0,1.42],[0,0,0],[.022,.075,.24],.05),P(new T.CylinderGeometry(.04,.04,.05,6),'#ff6b4a',[0,0,1.12],[PI/2,0,0]),P(cub(.012,.16,.05),'#ff6b4a',[.02,-.09,1.12],[.2,0,.2]),P(cub(.012,.13,.04),'#ffd35c',[-.02,-.08,1.1],[-.15,0,-.2])];

// solda várias malhas em uma só (1 chamada de desenho em vez de várias)
const solda=(...a)=>tudo(soldaP(...a));function*soldaP(g,ms,mat=mD){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),M=new T.Matrix4(),N=new T.Matrix3();let n=0;for(const m of ms)n+=m.geometry.attributes.position.count;const P=new Float32Array(n*3),Q=new Float32Array(n*3),C=new Float32Array(n*3),G_=new Float32Array(n);let v=0;
 for(const m of ms){const a=m.geometry.attributes,p=a.position.array,q=a.normal.array,e=M.multiplyMatrices(inv,m.matrixWorld).elements,f=N.getNormalMatrix(M).elements,c=a.position.count;C.set(a.color.array,v*3);G_.set(a.aG.array,v);yield;
  for(let i=0,j=v*3;i<c*3;i+=3,j+=3){if(i%27000===26997)yield;let x=p[i],y=p[i+1],z=p[i+2];P[j]=e[0]*x+e[4]*y+e[8]*z+e[12];P[j+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[j+2]=e[2]*x+e[6]*y+e[10]*z+e[14];x=q[i];y=q[i+1];z=q[i+2];const u=f[0]*x+f[3]*y+f[6]*z,w=f[1]*x+f[4]*y+f[7]*z,k=f[2]*x+f[5]*y+f[8]*z,l=Math.sqrt(u*u+w*w+k*k)||1;Q[j]=u/l;Q[j+1]=w/l;Q[j+2]=k/l}v+=c}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(Q,3));o.setAttribute('color',new T.BufferAttribute(C,3));o.setAttribute('aG',new T.BufferAttribute(G_,1));const m=new T.Mesh(o,mat);m.castShadow=m.receiveShadow=true;return m}

/* ───────── ilhas ───────── */
// 12 lugares por mar; cada um guarda a ilha que o servidor mandou, com as coisas dentro de um grupo próprio
const LUG=LUGARES.map(([x,z],i)=>({i,x,z,m:null,d:null,est:0,t:0,mare:0,sobe:0,sink:0,nos:[],col:[],cxs:[],alta:[],peq:[],med:[],terr:[]}));
let ISL=[],MINHA=null;
const altI=(I,x,z)=>altM(I.m,x-I.x,z-I.z);
function alt(x,z){let m=-12;for(const I of ISL){const r=I.m.r*1.76;if(abs(x-I.x)<r&&abs(z-I.z)<r){const h=altI(I,x,z)-I.sink;if(h>m)m=h}}return m}
const ilhaEm=(x,z,q=1.15)=>ISL.find(I=>hypot(x-I.x,z-I.z)<I.m.r*q);
const doTipo=t=>{let m=null,md=1e9;for(const I of ISL){if(I.m.id!=t)continue;const d=hypot(I.x-PL.x,I.z-PL.z)+(I.sink>2?500:0);if(d<md){md=d;m=I}}return m};
const nomeIlha=I=>I===MINHA?'Sua ilha':I.d?'Ilha de '+I.d.n:I.m.n;
// areia ou base, dois tons do chão, pedra dos barrancos, faixa entre a areia e a grama
const PAL={tropical:['#f0d392','#72bb3f','#3f9836','#a08f78','#a9c451'],mata:['#e3c886','#559f39','#2a7836','#76806f','#88a946'],praia:['#f3d898','#abb955','#e5c680','#ad9c7e','#d3c26e'],gelo:['#cfdde8','#ffffff','#e4f0fa','#86adc6','#eef6fc'],vulcao:['#5a5054','#53484d','#393035','#66372f','#564c50']};
/* trilha de areia entre o píer, o baú e a fogueira */
function trilha(m,x,z){if(!m.pier)return 0;const L=m.tril||(m.tril=[[0,m.pier.z1-1.5],[.6,-9],[2.6,-1.4],[-.4,3.4]]);let d=9;for(let i=0;i<3;i++){const[a,b]=L[i],[c,e]=L[i+1],ux=c-a,uz=e-b,k=clamp(((x-a)*ux+(z-b)*uz)/(ux*ux+uz*uz),0,1);d=min(d,hypot(x-a-ux*k,z-b-uz*k))}return ss(2.1,.7,d+(ruido(x*.8,z*.8)-.5)*1.1)}
const tomMacio=(m,x,z)=>m.b=='praia'?tomChao(m,x,z):.20+.62*ss(.26,.72,fbm(x*.09+m.s+z*.03,z*.09-x*.04)),tomChao=(m,x,z)=>ss(.36,.62,fbm(x*.09+m.s+z*.03,z*.09-x*.04));
const BR=new T.Color();
/* lava, no mesmo lugar em que ela queima (veja lavaM em mundo.js): três rios que nascem na borda da cratera e descem para os dois lados, e um lago dentro dela. aL: [lado, metros desde a nascente, 0 rio ou 1 lago, calor] */
const LAVA_A=[.4,2.3,4.4],lagoY=m=>m.topo-3.45;
function rioDeLava(m,geo){const pos=[],al=[],col=[],Q=[-1.22,-.92,-.5,0,.5,.92,1.22],por=(a,b,c,d)=>{for(const p of[a,b,c,b,d,c]){pos.push(p[0],p[1],p[2]);al.push(p[3],p[4],p[5],p[6]);col.push(1,1,1)}},Y=lagoY(m),angulo=(l,d)=>l-sin(d*.22)*.12;
 for(const l of LAVA_A){let dR=6,hm=0;for(let d=5;d<13;d+=.25){const a=angulo(l,d),h=altM(m,cos(a)*d,sin(a)*d);if(h>hm){hm=h;dR=d}}let fim=dR;while(1-fim/costa(m,angulo(l,fim))>.185)fim+=.5;
  const linha=(d,calor,larg)=>{const a=angulo(l,d),x=cos(a)*d,z=sin(a)*d;return Q.map(q=>{const j=abs(q)>1?1+(hash(d*7.1+l,q*3)-.35)*.5:1,X=x-sin(a)*larg*q*j,Z=z+cos(a)*larg*q*j,b=max(0,1-q*q);return[X,altM(m,X,Z)+(b>0?.10+.17*b:-.14),Z,q,abs(d-dR),0,calor]})},faixa=(ls)=>{for(let k=1;k<ls.length;k++)for(let i=0;i<Q.length-1;i++)por(ls[k-1][i],ls[k-1][i+1],ls[k][i],ls[k][i+1])};
  const fora=[],dentro=[];for(let d=dR-.15;d<=fim;d+=1.1){const k=1-d/costa(m,angulo(l,d)),e=(d-dR)/(fim-dR);fora.push(linha(d,lerp(1.12,.42,ss(.05,1,e)),(1.72+.3*sin(d*.9+l*5))*ss(.18,.27,k)*lerp(.75,1,ss(0,2.5,d-dR))))}
  for(let d=dR+.15;d>3.2;d-=.7){dentro.push(linha(d,1,1.5));const a=angulo(l,d);if(altM(m,cos(a)*d,sin(a)*d)<Y-.5)break}faixa(fora);faixa(dentro.map(r=>r.slice().reverse()))}
 // o lago vai até encostar na parede da cratera
 const NA=30,NR_=9,ra=[];for(let i=0;i<=NA;i++){const a=i%NA/NA*2*PI;let d=1;while(d<14&&altM(m,cos(a)*d,sin(a)*d)<Y)d+=.1;ra.push(d)}
 const pt=(i,r)=>{const a=i%NA/NA*2*PI,e=pow(r/NR_,.85),d=e*(ra[i]+.7);return[cos(a)*d,Y,sin(a)*d,e*(ra[i]+.7)/ra[i],d,1,1]};
 for(let r=0;r<NR_;r++)for(let i=0;i<NA;i++){const a=pt(i,r),b=pt(i+1,r),c=pt(i,r+1),d=pt(i+1,r+1);por(a,b,c,d)}
 const g=geo(pos,null,col);g.setAttribute('aL',new T.Float32BufferAttribute(al,4));g.userData.Y=Y;return g}
/* chão: um desenho só, feito uma vez, que se repete a cada 2,7 m. r: claro e escuro das folhas de grama vistas de cima, em tufos · g: folha verde ou amarelada · b: areia com ondinhas do vento e grão · a: altura das folhas (é ela que faz a beirada da grama entrar na areia em pontas) */
let texCh_=null;function texChao(){if(texCh_)return texCh_;const N=512,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d',{willReadFrequently:true}),k=sorteio(7321);c.fillStyle='rgb(92,120,60)';c.fillRect(0,0,N,N);c.lineCap='round';
 // folhinhas finas e curtas, em camadas: as de baixo mais escuras, as de cima só um pouco mais claras, para o chão ficar macio e não riscado
 const risco=(x,y,a,l,w,L,h,z)=>{for(const X of x<40?[0,N]:x>N-40?[0,-N]:[0])for(const Y of y<40?[0,N]:y>N-40?[0,-N]:[0]){const b=a+(k()-.5)*.8,mx=x+X+cos(a)*l*.5,my=y+Y+sin(a)*l*.5;c.strokeStyle=`rgba(${L|0},${h|0},${z|0},.62)`;c.lineWidth=w;c.beginPath();c.moveTo(x+X,y+Y);c.quadraticCurveTo(mx,my,mx+cos(b)*l*.5,my+sin(b)*l*.5);c.stroke()}};
 for(let e=0;e<3;e++)for(let i=0;i<2100;i++){const x=k()*N,y=k()*N,r=sin(x/N*6.283*2+e)*1.3+cos(y/N*6.283*2-e*2)*1.3;risco(x,y,r+(k()+k()-1)*2.2,8+k()*11,1.3+k()*1.2,88+e*20+k()*34,85+k()*80,60+e*48+k()*60)}
 const s=c.getImageData(0,0,N,N).data,d=new Uint8Array(N*N*4),rede=m=>{const q=new Float32Array(m*m),a=new Float32Array(N*N),X=new Uint16Array(N),X1=new Uint16Array(N),W=new Float32Array(N);for(let i=0;i<m*m;i++)q[i]=k();for(let i=0;i<N;i++){const x=i/N*m,b=floor(x);X[i]=b;X1[i]=(b+1)%m;W[i]=ss(0,1,x-b)}for(let j=0;j<N;j++){const y0=X[j]*m,y1=X1[j]*m,w=W[j];for(let i=0;i<N;i++){const u=W[i],A=q[y0+X[i]],B=q[y0+X1[i]],C=q[y1+X[i]],D=q[y1+X1[i]];a[j*N+i]=(A+(B-A)*u)*(1-w)+(C+(D-C)*u)*w}}return a},R6=rede(6),R37=rede(37),SI=new Float32Array(1024).map((_,i)=>sin(i/1024*6.283)),OX=new Float32Array(N).map((_,i)=>SI[i*2]*.22);let me=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const e=j*N+i,o=e*4,n1=R6[e],n2=R37[e],g=k(),on=SI[((j/N*9+n1*1.5+OX[i])*1024&1023)],A=.50+.16*on*(.45+.55*n1)+.20*(n2-.5)+.26*(g-.5);d[o]=s[o];me+=s[o];d[o+1]=s[o+1];d[o+2]=255*min(1,max(0,A+(g>.985?.35:g<.012?-.35:0)));d[o+3]=s[o+2]}
 // a média fica em meio-tom: de longe, onde o desenho se desfaz, a cor é a mesma
 const f=128/(me/(N*N));for(let i=0;i<d.length;i+=4)d[i]=min(255,d[i]*f);
 const t=texCh_=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=MOVEL&&!QL?T.LinearMipmapNearestFilter:T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=MOVEL&&QL<2?1:4;t.needsUpdate=true;return t}
/* material do chão. b: 0 verde, 1 neve, 2 vulcão. A cor da areia vem em color, a da grama em aV (rgb guardado como raiz, a: quanto de grama), e quem decide a beirada é o desenho das folhas. Leve: uma leitura de textura. Média: duas. Alta: mais o relevo de perto, a mistura que esconde a repetição e a areia molhada que reflete o céu */
const matChao=b=>{const m=new T.MeshLambertMaterial({vertexColors:true});m.customProgramCacheKey=()=>'chao'+b+QA.agua;m.onBeforeCompile=s=>{const q=QA.agua,al=q>1;Object.assign(s.uniforms,{uN:U.uN,uT,uLuz:U.uLuz,uHor:U.uHor,uTop:U.uTop,uCh:{value:texChao()}});
 s.vertexShader='attribute float aQ;attribute vec4 aV;varying float vQ,vY;varying vec4 vV;varying vec2 vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vQ=aQ;vV=aV;vG=position.xz;vY=(modelMatrix*vec4(position,1.)).y;');
 s.fragmentShader=`uniform sampler2D uN,uCh;uniform float uT,uLuz;uniform vec3 uHor,uTop;varying vec2 vG;varying float vY,vQ;varying vec4 vV;\n`+s.fragmentShader.replace('#include <emissivemap_fragment>',(b==2?'if(vQ>.01)totalEmissiveRadiance+=vec3(1.,.17,.02)*pow(vQ,3.2)*mix(1.05,.42,uLuz)*(.86+.14*sin(uT*1.9+vG.x*.52+vG.y*.33));':'')+(al&&b<1?'\n if(mo>.02){vec3 E=normalize(vViewPosition),rf=reflect(-E,normal),up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);totalEmissiveRadiance+=mix(uHor,uTop,clamp(dot(rf,up)*1.3,0.,1.))*pow(1.-max(dot(normal,E),0.),3.)*mo*.55;}':''))
 .replace('#include <color_fragment>',`#include <color_fragment>
 float ds=length(vViewPosition),mo=0.;vec2 uC_=vG*.37;vec4 tC=${b==2&&!q?'texture2D(uN,vG*.16)':'texture2D(uCh,uC_)'};
 ${q?'vec4 gr=texture2D(uN,vG/21.);':''}
 ${al?'{vec2 u2=vec2(vG.x*.8+vG.y*.6,vG.y*.8-vG.x*.6)*.21+.37;tC=mix(tC,texture2D(uCh,u2),smoothstep(.40,.62,gr.r*.6+gr.g*.4));}':''}
 ${b==0?`float wG=smoothstep(.22,.74,vV.a*1.10-.05+(tC.a-.5)*.50);
 vec3 gc=vV.rgb*vV.rgb*(.60+.70*tC.r);gc*=mix(vec3(.96,1.,1.02),vec3(1.12,1.02,.80),clamp(tC.g*1.5-.35,0.,1.));${q?'gc*=.82+.30*gr.a;gc=mix(gc,gc*vec3(1.14,.98,.76),smoothstep(.35,.80,gr.g)*.35);':''}${al?'gc=mix(vec3(dot(gc,vec3(.3,.59,.11))),gc,.88);':''}
 vec3 ar=diffuseColor.rgb*(.84+.30*tC.b)*(1.-.16*smoothstep(.02,.40,vV.a)*(1.-wG));${q?'ar*=.93+.14*gr.r;':''}
 diffuseColor.rgb=mix(ar,gc,wG);`:b==1?`float wG=0.;{float o=tC.b;diffuseColor.rgb*=mix(vec3(.80,.88,.98),vec3(1.06,1.05,1.03),smoothstep(.22,.72,o${q?'*.7+gr.a*.3':''}));}`
 :`float wG=0.;{float o=tC.b;${q?'float ra=texture2D(uN,vG*.16+gr.rg*.05).b;diffuseColor.rgb*=(.62+.50*o+.30*gr.a)*(1.-.42*smoothstep(.18,.90,ra));':'diffuseColor.rgb*=(.74+.52*tC.a)*(1.-.42*smoothstep(.18,.90,o));'}}`}
 ${q?`mo=1.-smoothstep(.12,.42,vY+(gr.r-.5)*.3-.07*sin(uT*.9+gr.a*9.));mo*=1.-wG;diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.63,.62),mo);`:''}
 ${al?`if(vY<.1){float ca=min(texture2D(uN,vG*.1476+uT*vec2(.021,.013)).b,texture2D(uN,vG*.1238-uT*vec2(.017,.024)).b);diffuseColor.rgb*=1.+ca*2.6*uLuz*smoothstep(.1,-.35,vY)*smoothstep(-5.,-.8,vY);}
 diffuseColor.rgb*=1.-.20*uLuz*smoothstep(.48,.72,texture2D(uN,vG*.0105+uT*.0021).a);
 if(ds<30.&&min(diffuseColor.r,diffuseColor.b)>${b==1?'.55':'.42'}&&wG<.5){vec4 g3=texture2D(uN,vG*.81+normalize(vViewPosition).xy*.35);diffuseColor.rgb+=smoothstep(.88,.98,g3.r*.5+g3.g*.5)*(1.-smoothstep(9.,30.,ds))*uLuz*${b==1?'1.6':'.5'};}`:''}`);
 // relevo de perto (Alta): as folhas e as ondinhas da areia pegam luz de lado
 if(al)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(ds<${MOVEL?12:20}.){float e=.006+ds*.0006,k=1.-smoothstep(${MOVEL?'5.,12.':'9.,20.'},ds),a=mix(tC.b*.55,tC.r*.9,wG);vec4 tx=texture2D(uCh,uC_+vec2(e,0.)),ty=texture2D(uCh,uC_+vec2(0.,e)),t0=texture2D(uCh,uC_);vec2 g=vec2(mix(tx.b*.55,tx.r*.9,wG),mix(ty.b*.55,ty.r*.9,wG))-mix(t0.b*.55,t0.r*.9,wG);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz*k*${b==1?'.5':'.75'});}`)};return m},mCh=matChao(0),mChs=[mCh,matChao(1),matChao(2)],chaoDe=m=>mChs[m.b=='gelo'?1:m.b=='vulcao'?2:0];
/* o que está atrás da câmera não é desenhado, sem criar chamada nem mudar a imagem. Os triângulos ficam em fila por direção (n: 4 vale para os dois sentidos, 8 vai sempre de perto para longe), e a cada quadro só um pedaço da fila é usado: da câmera para a frente.
   grande: triângulos compridos demais para a conta, que entram sempre */
function emFila(g,n,grande=1e9){
 const p=g.attributes.position.array,x=g.index.array,N=x.length/3,m=[],M=[],cx=new Float32Array(N),cz=new Float32Array(N);let folga=0;
 for(let i=0;i<N;i++){const a=x[i*3]*3,b=x[i*3+1]*3,c=x[i*3+2]*3;cx[i]=(p[a]+p[b]+p[c])/3;cz[i]=(p[a+2]+p[b+2]+p[c+2])/3;const r=max(hypot(p[a]-cx[i],p[a+2]-cz[i]),hypot(p[b]-cx[i],p[b+2]-cz[i]),hypot(p[c]-cx[i],p[c+2]-cz[i]));if(r>grande)M.push(i);else{m.push(i);folga=max(folga,r)}}
 const G=M.length*2,n1=m.length+G,o=new(p.length/3>65535?Uint32Array:Uint16Array)(n*n1*3),f=[];
 for(let k=0;k<n;k++){const t=k/n*(n>4?2:1)*PI,dx=sin(t),dz=cos(t),q=new Float32Array(N);for(const i of m)q[i]=cx[i]*dx+cz[i]*dz;const l=[...M,...m.slice().sort((a,b)=>q[a]-q[b]),...M],K=new Float32Array(m.length);let w=k*n1*3;for(let i=0;i<n1;i++){const e=l[i]*3;o[w++]=x[e];o[w++]=x[e+1];o[w++]=x[e+2];if(i>=M.length&&i<M.length+m.length)K[i-M.length]=q[l[i]]}f.push({dx,dz,K})}
 g.setIndex(new T.BufferAttribute(o,1));g.userData.fila={f,n1,G:M.length,folga,dois:n<5};g.setDrawRange(M.length*3,(n1-M.length)*3);return g}
const FIQ={e:[],q:null,x:0,z:0},cortaFila=m=>{m.onBeforeRender=(r,s,c)=>{const g=m.geometry,F=g.userData.fila;if(!F)return;
 // os quatro cantos da tela, olhados de cima. Se um deles aponta para trás de uma direção, ela não serve
 const P_=c.projectionMatrix.elements,W_=c.matrixWorld.elements,e=FIQ.e;let k=0;for(const a of[-1,1])for(const b of[-1,1]){const X=(a+P_[8])/P_[0],Y=(b+P_[9])/P_[5];e[k++]=W_[0]*X+W_[4]*Y-W_[8];e[k++]=W_[2]*X+W_[6]*Y-W_[10]}
 const M_=m.matrixWorld.elements,x=W_[12]-M_[12],z=W_[14]-M_[14];let ini=F.G,qt=F.n1-F.G,me=qt;
 for(let i=0;i<F.f.length;i++){const{dx,dz,K}=F.f[i];for(const s of F.dois?[1,-1]:[1]){let vale=true;for(let j=0;j<8;j+=2)if((e[j]*dx+e[j+1]*dz)*s<0){vale=false;break}if(!vale)continue;const v=x*dx+z*dz-F.folga*s;let a=0,b=K.length;while(a<b){const h=a+b>>1;K[h]<v?a=h+1:b=h}
  const n=s>0?K.length-a+F.G:a+F.G;if(n<me){me=n;qt=n;ini=i*F.n1+(s>0?F.G+a:0)}}}
 g.setDrawRange(ini*3,qt*3)};return m};
/* chão de cada forma de ilha: feito uma vez e reaproveitado. A versão de longe tem 9 vezes menos triângulos */
const TER=[];
// montado de uma vez, ou aos poucos quando há tempo (ilhas de evento, durante o aviso)
const terreno=m=>TER[m.i]||tudo(terrenoP(m));
function*terrenoP(m){
 if(TER[m.i])return TER[m.i];
 const c=new T.Color(),n=m.N,p=PAL[m.b].map(k=>new T.Color(k)),A=V(),B=V(),Nn=V(),fundo=new T.Color('#3f9a94'),brasaC=new T.Color('#6b251c'),quente=new T.Color('#a5381a'),geo=(a,b,d)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));if(b)g.setAttribute('normal',new T.Float32BufferAttribute(b,3));g.setAttribute('color',new T.Float32BufferAttribute(d,3));g.computeBoundingSphere();return g};
 // sombra que já nasce no chão embaixo de cada árvore, pedra e ruína: não custa nada na hora de desenhar
 const ao=new Float32Array(n*n).fill(1),mancha=(x,z,r,f)=>{const i0=floor((x-r*2-m.x0)/CEL),i1=ceil((x+r*2-m.x0)/CEL),j0=floor((z-r*2-m.x0)/CEL),j1=ceil((z+r*2-m.x0)/CEL);for(let j=max(0,j0);j<=min(n-1,j1);j++)for(let i=max(0,i0);i<=min(n-1,i1);i++){const d=hypot(m.x0+i*CEL-x,m.x0+j*CEL-z)/r;ao[j*n+i]*=1-f*Math.exp(-d*d)}};
 for(const q of m.plantas){if(TIPOS[q.tipo].mao)continue;const al=TIPOS[q.tipo].item=='madeira';mancha(q.x,q.z,(al?1.55:q.tipo=='arbusto'?1:1.35)*q.s,al?.34:.3)}for(const q of m.obst)mancha(q.x,q.z,q.r+.9,.3);
 // cor e luz de cada ponto da grade, com passagem suave de uma cor para a outra
 const QE=m.b=='vulcao'?new Float32Array(n*n):null,GV=new Uint8Array(n*n*4),cG=new T.Color(),CO=new Float32Array(n*n*3),NO=new Float32Array(n*n*3),h_=(i,j)=>m.H[clamp(j,0,n-1)*n+clamp(i,0,n-1)];
 for(let j=0;j<n;j++,j%6?0:yield)for(let i=0;i<n;i++){const k=j*n+i,h=m.H[k];if(h<-9)continue;const x=m.x0+i*CEL,z=m.x0+j*CEL;Nn.set(h_(i-1,j)-h_(i+1,j),2*CEL,h_(i,j-1)-h_(i,j+1)).normalize();NO[k*3]=Nn.x;NO[k*3+1]=Nn.y;NO[k*3+2]=Nn.z;
  const lim=1.25+(ruido(x*.3,z*.3)-.5)*.8,q=tomMacio(m,x,z);let g=ss(lim-.45,lim+.45,h);if(m.b=='praia')g*=ss(.35,.7,q);
  c.copy(p[0]);if(h<.5)c.multiplyScalar(lerp(.76,1,ss(.12,.5,h)));if(h<0)c.lerp(fundo,clamp(-h/4.5,0,.8));
  if(g>0){A.set(p[2].r,p[2].g,p[2].b).lerp(B.set(p[1].r,p[1].g,p[1].b),q).lerp(B.set(p[4].r,p[4].g,p[4].b),ss(lim+1,lim,h)*.55)}else A.set(p[1].r,p[1].g,p[1].b);cG.setRGB(A.x,A.y,A.z)
  const tr=g>0?trilha(m,x,z):0,ro=ss(.82,.7,Nn.y)*(h>0?1:.3);g*=1-tr*.95;
  if(m.b=='gelo'||m.b=='vulcao'){c.lerp(cG,g);g=0}else g*=1-ro;c.lerp(p[3],ro);if(m.b=='vulcao'){const d=hypot(x,z),a=atan2(z,x)+sin(d*.22)*.12,e=min(...[.4,2.3,4.4].map(l=>abs(dif(l,a))*d));c.lerp(brasaC,ss(9,18,h)*.4);const kk=1-d/costa(m,atan2(z,x));if(h>.6)c.lerp(quente,ss(5.2,1.2,e)*.35*ss(.12,.3,kk));QE[k]=max(ss(6.4,.9,e)*ss(.14,.34,kk)*.8,kk>.8?ss(9.5,5.6,d)*ss(m.topo+.5,m.topo-3,h):0)}
  const v=ao[k]*(1+(hash(x,z)-.5)*.07);CO[k*3]=c.r*v;CO[k*3+1]=c.g*v;CO[k*3+2]=c.b*v;[cG.r,cG.g,cG.b].forEach((w,e)=>{GV[k*4+e]=255*Math.sqrt(clamp(w*v,0,1))});GV[k*4+3]=255*g}
 const faz=function*(pa,face){const pos=[],nor=[],col=[],qe=[],gv=[],ix=[],ja=new Map(),at=(i,j)=>min(j,n-1)*n+min(i,n-1),px=k=>[m.x0+k%n*CEL,m.H[k],m.x0+floor(k/n)*CEL];
  const tri=(i,j,k)=>{const a=px(i),b=px(j),d=px(k);if(max(a[1],b[1],d[1])<-6.5)return;A.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);B.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]);Nn.crossVectors(A,B).normalize();
   const f=max(face,ss(.84,.66,Nn.y)*.7);for(const[q,v]of[[i,a],[j,b],[k,d]]){A.set(lerp(NO[q*3],Nn.x,f),lerp(NO[q*3+1],Nn.y,f),lerp(NO[q*3+2],Nn.z,f)).normalize();
    // o mesmo ponto com quase a mesma luz é usado de novo: a placa calcula cada um uma vez só
    const ch=q*40401+round((A.x+1)*100)*201+round((A.z+1)*100);let k_=ja.get(ch);const novo=k_===undefined;if(novo){ja.set(ch,k_=pos.length/3);pos.push(...v)}ix.push(k_);if(novo){nor.push(A.x,A.y,A.z);col.push(CO[q*3],CO[q*3+1],CO[q*3+2]);gv.push(GV[q*4],GV[q*4+1],GV[q*4+2],GV[q*4+3]);if(QE)qe.push(QE[q])}}};
  for(let j=0;j<n-1;j+=pa,j%6?0:yield)for(let i=0;i<n-1;i+=pa){const a=at(i,j),b=at(i+pa,j),d=at(i,j+pa),e=at(i+pa,j+pa);tri(a,d,b);tri(b,d,e)}
  const g=geo(pos,nor,col);g.setIndex(ix);g.setAttribute('aV',new T.BufferAttribute(new Uint8Array(gv),4,true));if(pa<2)emFila(g,4);if(QE)g.setAttribute('aQ',new T.Float32BufferAttribute(qe,1));return g};
 const r={g:yield*faz(1,.04),l:yield*faz(3,.04)};yield;if(m.b=='vulcao')r.lava=rioDeLava(m,geo);
 return TER[m.i]=r}

/* ───────── mar e céu ───────── */
const TX=1520,FUNDO=T.DataUtils.toHalfFloat(-12),buf=new Uint16Array(TX*TX).fill(FUNDO),ASSA=[];let texNa=false;
/* o fundo do mar fica assado em uma textura, para a água saber a profundidade */
// cada ponto vale 1,25 m e toda ilha fica em um múltiplo de 5 m: o desenho de uma forma serve para todas as ilhas iguais, sem calcular de novo
const moldeA=m=>{if(ASSA[m.i])return ASSA[m.i];const c=2*W/TX,n=ceil(m.r*1.75/c),l=2*n,d=new Uint16Array(l*l);for(let j=0;j<l;j++)for(let i=0;i<l;i++)d[j*l+i]=T.DataUtils.toHalfFloat(altM(m,(i-n+.5)*c,(j-n+.5)*c));return ASSA[m.i]={n,l,d}};
function assa(I,m){const{n,l,d}=moldeA(m),p=I.m?d:new Uint16Array(l*l).fill(FUNDO),a=round((I.x/W*.5+.5)*TX)-n,b=round((I.z/W*.5+.5)*TX)-n;for(let j=0;j<l;j++)buf.set(p.subarray(j*l,j*l+l),(b+j)*TX+a);
 if(texNa)R.copyTextureToTexture(new T.Vector2(a,b),new T.DataTexture(p,l,l,T.RedFormat,T.HalfFloatType),tex);else tex.needsUpdate=true}      // com o jogo andando, só o pedaço que mudou vai para a placa
const tex=new T.DataTexture(buf,TX,TX,T.RedFormat,T.HalfFloatType);tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
const U={uT,uH:{value:tex},uI:{value:[0,1,2,3].map(()=>new T.Vector4())},uC:{value:new T.Vector2()},uSol:{value:V(0,1,0)},uSolC:{value:new T.Color()},uHor:{value:new T.Color()},uTop:{value:new T.Color()},uLuz:{value:1},uF:{value:new T.Vector2(90,560)},uSk:{value:0},uLeve:{value:0},uN:{value:null}};
{const n=256,l=64,d=new Uint8Array(n*n*4),v=(i,j,k)=>hash((i%l+l)%l+k*71,(j%l+l)%l+k*37);for(let j=0;j<n;j++)for(let i=0;i<n;i++)for(let k=0;k<2;k++){const x=i/n*l,y=j/n*l,a=floor(x),b=floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),w=g*g*(3-2*g);d[(j*n+i)*4+k]=255*lerp(lerp(v(a,b,k),v(a+1,b,k),u),lerp(v(a,b+1,k),v(a+1,b+1,k),u),w)}
 {const c=18,px=[],py=[];for(let i=0;i<c*c;i++){px.push(hash(i%c+3,floor(i/c)+91));py.push(hash(i%c+57,floor(i/c)+13))}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/n*c,y=j/n*c,a=floor(x),b=floor(y);let f=9,g=9;for(let q=-1;q<2;q++)for(let r=-1;r<2;r++){const k=((b+q+c)%c)*c+(a+r+c)%c,e=(a+r+px[k]-x)**2+(b+q+py[k]-y)**2;if(e<f){g=f;f=e}else if(e<g)g=e}
   const l=clamp(1-(Math.sqrt(g)-Math.sqrt(f))*2.6,0,1),o=(j*n+i)*4;d[o+2]=255*l*l;let s=0;for(const[m,w]of[[7,.6],[15,.4]]){const x=i/n*m,y=j/n*m,a=floor(x),b=floor(y),u=ss(0,1,x-a),z=ss(0,1,y-b),h=(i,j)=>hash(i%m+m*7,j%m+m*3);s+=w*lerp(lerp(h(a,b),h(a+1,b),u),lerp(h(a,b+1),h(a+1,b+1),u),z)}d[o+3]=255*s}}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapNearestFilter;t.generateMipmaps=true;t.needsUpdate=true;U.uN.value=t}
const GL=`uniform float uT,uLuz,uSk,uLeve;uniform sampler2D uH,uN;uniform vec4 uI[4];uniform vec2 uC,uF;uniform vec3 uSol,uSolC,uHor,uTop;varying vec3 vW,vO;varying float vQ;
float alt(vec2 p){float h=texture2D(uH,p/${W.toFixed(1)}*.5+.5).r;if(uSk>.001)for(int i=0;i<4;i++){vec2 q=p-uI[i].xy;if(dot(q,q)<uI[i].z*uI[i].z)h-=uI[i].w;}return h;}`;
const onda=(x,z)=>{const t=uT.value;return .3*sin(x*.11+t*.9)+.22*sin(z*.14-t*1.1+x*.05)+.12*sin((x+z)*.23+t*1.7)+.07*sin((x-z)*.5+t*2.1)};
const ondaR=(x,z)=>onda(x,z)*clamp(-alt(x,z)/4,.12,1);
const CM=MOVEL?3.6:2.6,NM=MOVEL?64:104,MH=CM*NM/2;let mar;
{const p=[],ix=[],n=NM+1,h=NM*CM/2;for(let j=0;j<n;j++)for(let i=0;i<n;i++)p.push(i*CM-h,0,j*CM-h);
 for(let j=0;j<NM;j++)for(let i=0;i<NM;i++){const a=j*n+i;(i+j)%2?ix.push(a,a+n,a+1,a+1,a+n,a+n+1):ix.push(a,a+n,a+n+1,a,a+n+1,a+1)}
 const f=1700,xs=[-f,-h,h,f];for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i==1&&j==1)continue;const b=p.length/3;p.push(xs[i],0,xs[j],xs[i+1],0,xs[j],xs[i],0,xs[j+1],xs[i+1],0,xs[j+1]);ix.push(b,b+2,b+1,b+1,b+2,b+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);emFila(g,8,CM*2);
 mar=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,defines:{QAG:QA.agua},transparent:true,vertexShader:GL+`
#if QAG==2
uniform mat4 uRM;varying vec4 vR;
#endif
void main(){vec4 w=modelMatrix*vec4(position,1.);vec2 p=w.xz;float d=-alt(p),a1=p.x*.11+uT*.9,a2=p.y*.14-uT*1.1+p.x*.05,a3=(p.x+p.y)*.23+uT*1.7,a4=(p.x-p.y)*.5+uT*2.1;
 float o=.3*sin(a1)+.22*sin(a2)+.12*sin(a3)+.07*sin(a4),k=clamp(d/4.,.12,1.)*(1.-smoothstep(${(MH*.62).toFixed(1)},${(MH*.95).toFixed(1)},distance(p,uC)));
 vQ=clamp(.5+.24*sin(p.x*.31+sin(p.y*.17)*2.+uT*.21)+.22*sin(p.y*.27-p.x*.12+uT*.17)+.12*sin((p.x+p.y)*.71-uT*.3),0.,1.);vQ=mix(vQ,.5,smoothstep(${(MH*.5).toFixed(1)},${(MH*.92).toFixed(1)},distance(p,uC)));float c2=.011*cos(a2),c3=.0276*cos(a3),c4=.035*cos(a4);vO=vec3(-(.033*cos(a1)+c2+c3+c4)*k*1.7,1.,-(.0308*cos(a2)+c3-c4)*k*1.7);w.y=o*k;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#if QAG==2
 vR=uRM*vec4(w.x,0.,w.z,1.);
#endif
}`,
 fragmentShader:GL+`
#if QAG==2
uniform sampler2D uO,uR;uniform float uChu;varying vec4 vR;
vec3 ceuEm(vec3 r){float h=max(r.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.5,h),.62))+uSolC*pow(max(dot(r,uSol),0.),7.)*.1;
 if(uLuz>.3&&h>.02){vec2 q=r.xz/(h+.16);vec4 e=texture2D(uN,q*vec2(.038,.1)+uT*.0007);c=mix(c,mix(uHor,vec3(1.),.35*uLuz)+uSolC*.12*uLuz,smoothstep(.5,.9,e.a*.8+e.r*.28)*smoothstep(.02,.3,h)*smoothstep(.3,1.,uLuz)*.4);}return c;}
#endif
void main(){float dist=distance(cameraPosition,vW);vec3 v=(cameraPosition-vW)/dist,n=vO;vec2 p=vW.xz;float d=vW.y-alt(p),q=vQ,pt=1.-smoothstep(10.,75.,dist),nv=smoothstep(uF.x,uF.y,dist);
#if QAG==0
 // leve: uma leitura de textura só
 vec4 h=texture2D(uN,(p*5.5+vec2(-uT*.8,uT*.6))/64.);n.xz+=(h.rg-.5)*.26*pt;n=normalize(n);
 vec3 c=mix(vec3(.17,.80,.69),vec3(.012,.42,.52),smoothstep(.1,3.4,d+q*.7));c=mix(c,vec3(.004,.135,.32),smoothstep(3.,11.,d+q*2.5));c*=(.86+.28*q)*(.5+.66*max(dot(n,uSol),0.))*mix(.2,1.,uLuz);
 float fr=1.-max(dot(n,v),0.);fr*=fr;fr*=fr;c=mix(c,mix(uHor,uTop,.55),min(fr*.62,.6));
 float s=max(dot(reflect(-uSol,n),v),0.);s*=s;s*=s;s*=s;c+=uSolC*(s*.12*uLuz+(1.-uLuz)*s*s*(.10+.6*smoothstep(.5,.92,h.r)));
 float f=clamp(smoothstep(.55,.05,d+(h.g-.5)*.5+sin(uT*.9+q*6.)*.16)+h.b*smoothstep(1.6,.3,d)*.6,0.,1.);c=mix(c,vec3(.96,1.,.99)*mix(.3,1.,uLuz),f);
 float a=max(mix(.42,.98,smoothstep(0.,3.8,d)),f*.95);a=mix(a,1.,fr*.5);
#else
 vec4 h=texture2D(uN,(p*8.5+vec2(-uT*.9,uT*.7))/64.),e=texture2D(uN,(p*2.4+vec2(sin(uT*.5),cos(uT*.4))*1.5-uT*.22)/64.);
 // espuma rendada: a trama só aparece onde a água está rasa, na crista alta e na onda que corre para a praia
 float o=sin(uT*.9+q*6.),lz=h.b*.62+e.b*.5+(h.r-.5)*.3,cor=fract(d*.42+uT*.13+q*.45),on=smoothstep(0.,.07,cor)*smoothstep(.62,.07,cor)*smoothstep(3.4,.7,d);
 float m=max(smoothstep(.62,.0,d+(e.g-.5)*.4+o*.15)*1.25,max(on*.62,smoothstep(1.9,.2,d+o*.2)*.42)),cr=smoothstep(.34,.72,vW.y+(e.r-.5)*.3)*smoothstep(4.,8.,d)*smoothstep(.45,.8,e.g);
 float f=clamp(smoothstep(1.02-m,1.42-m,lz+.12)+smoothstep(.95,1.2,m)*.85+cr*(.10+.5*h.r*h.g+.35*h.b*h.r),0.,1.)*(1.-.25*pt*(1.-h.g));
 float sss=pow(max(-dot(normalize(v.xz+.0001),normalize(uSol.xz+.0001)),0.),2.)*smoothstep(-.15,.75,vW.y+(e.r-.5)*.35)*(1.-.6*uSol.y);
#if QAG==1
 n.xz+=(e.rg-.5)*.2+(h.rg+h.br*.3-.65)*.26*pt;n=normalize(n);
 vec3 c=mix(vec3(.13,.78,.68),vec3(.008,.40,.52),smoothstep(.1,3.2,d+q*.7));c=mix(c,vec3(.003,.115,.30),smoothstep(3.,11.,d+q*2.5));c*=.84+.32*q;c+=vec3(.01,.17,.14)*sss*uLuz+vec3(.005,.07,.07)*smoothstep(-.05,.6,vW.y);
 c+=vec3(.42,.55,.4)*e.b*h.b*smoothstep(4.2,.3,d)*1.1;c*=(.5+.66*max(dot(n,uSol),0.))*mix(.2,1.,uLuz);
 float fr=1.-max(dot(n,v),0.);fr*=fr;fr*=fr;vec3 rf=reflect(-v,n);c=mix(c,mix(uHor,uTop,smoothstep(0.,.5,abs(rf.y))*.8),min(fr*.8,.68));
 float s=max(dot(reflect(-uSol,n),v),0.);s*=s;s*=s;s*=s;c+=uSolC*(s*.10*uLuz+(1.-uLuz)*s*s*(.10+.75*smoothstep(.50,.92,h.r*.6+h.g*.5))+pow(s,18.)*1.3+smoothstep(.80,.97,h.r*.55+h.g*.55)*pt*s*.7);
 c=mix(c,vec3(.96,1.,.99)*mix(.3,1.,uLuz),f);float a=mix(.2,.98,smoothstep(-.1,3.6,d));a=max(a,f*.95);a=mix(a,1.,fr*.6);
#else
 // alta: ondas miúdas de uma textura feita de ondas de verdade, em três tamanhos e direções
 float lj=1.-smoothstep(60.,420.,dist),pe=1.-smoothstep(6.,46.,dist);vec4 o1=texture2D(uO,p/27.+uT*vec2(.021,.013)),o2=texture2D(uO,vec2(p.y,-p.x)/11.3+uT*vec2(-.031,.024)),o3=texture2D(uO,vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6)/3.9+uT*vec2(.05,-.071));
 vec2 g=(o1.rg-.5)*.5*mix(.5,1.,lj)+(vec2(-o2.g,o2.r)-vec2(-.5,.5))*.40*lj+(o3.rg-.5)*.34*pe;g+=(h.rg-.5)*uChu*.22*pt;g*=.35+.65*smoothstep(.0,2.2,d);
 n=normalize(vec3(n.x-g.x,1.,n.z-g.y));float nd=max(dot(n,v),0.),fr=.02+.98*pow(1.-nd,5.);fr=min(fr/(1.+.5*smoothstep(20.,300.,dist)),.86);
 // reflexo: o céu pela conta e as ilhas, a jangada e as pessoas pela imagem espelhada
 vec3 rf=reflect(-v,n);rf.y=abs(rf.y)+.01;vec3 re=ceuEm(normalize(rf));vec2 uv=vR.xy/vR.w,k=vec2(dot(n.xz,vec2(v.z,-v.x)),dot(n.xz,v.xz))*vec2(.10,.26)*mix(1.,.3,smoothstep(12.,100.,dist));k.y+=abs(k.y)*.25;
 vec4 r=texture2D(uR,uv+k)*.5+texture2D(uR,uv+k*1.7)*.3+texture2D(uR,uv+k*.4)*.2;if(r.a>.004)re=mix(re,pow(r.rgb/r.a,vec3(2.2)),min(r.a,1.));
 // corpo da água: some aos poucos na beira, turquesa no raso e azul profundo longe
 float ab=1.-exp(-max(d,0.)*.62);vec3 c=mix(vec3(.10,.70,.62),vec3(.006,.36,.47),smoothstep(.2,3.6,d+q*.6));c=mix(c,vec3(.002,.085,.235),smoothstep(2.6,10.,d+q*2.2));c*=.88+.24*q;
 c*=(.46+.62*max(dot(n,uSol),0.))*mix(.16,1.,uLuz);c+=vec3(.015,.34,.27)*sss*uLuz*(.5+1.1*o1.b)*mix(1.,.45,smoothstep(3.,9.,d));
 vec3 hf=normalize(uSol+v);float nh=max(dot(n,hf),0.),ru=mix(.10,.26,smoothstep(8.,260.,dist)),r2=ru*ru,dn=nh*nh*(r2-1.)+1.,sp=r2/(3.14*dn*dn)*(.05+.95*pow(1.-max(dot(v,hf),0.),5.));sp=min(sp*1.1,5.)*(1.-.45*uChu);
 vec3 lu=uSolC*sp*mix(1.6,1.,uLuz);float a=mix(ab,1.,fr);
 c=(c*ab*(1.-fr)+re*fr)/max(a,.02);c=mix(c,vec3(.95,.99,1.)*mix(.26,1.,uLuz)*(.8+.2*n.y),f);a=max(a,f*.96);c+=lu*(1.-f*.7);a=min(1.,a+dot(lu,vec3(.33)));
#endif
#endif
 c=mix(c,uHor,nv);a=max(a,nv);gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
}`}));mar.frustumCulled=false;mar.renderOrder=5;cortaFila(mar);S.add(mar)}
const ceu=new T.Mesh(new T.SphereGeometry(1500,28,26),new T.ShaderMaterial({uniforms:{...U,uNeb:{value:0},uLua:{value:0}},side:T.BackSide,depthWrite:false,transparent:true,blending:T.NoBlending,vertexShader:`uniform vec3 uSol,uSolC,uHor,uTop;varying vec3 vD,vC;
void main(){vD=position;vec3 d=normalize(position);float h=max(d.y,0.),s=max(dot(d,uSol),0.);vC=mix(uHor,uTop,pow(smoothstep(0.,.5,h),.62))+uSolC*pow(s,7.)*.1;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
 fragmentShader:`uniform sampler2D uN;uniform vec3 uSol,uSolC,uHor;uniform float uLuz,uT,uNeb,uLeve,uLua;varying vec3 vD,vC;float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){vec3 d=normalize(vD),c=vC;float s=dot(d,uSol);if(s>.9)c+=uSolC*(pow(s,900.)*3.+(pow(s,60.)-.0018)*.3);
 if(uLeve<.5&&uLuz>.3&&d.y>.02){vec2 q=d.xz/(d.y+.16);vec4 e=texture2D(uN,q*vec2(.038,.1)+uT*.0007);c=mix(c,mix(uHor,vec3(1.),.35*uLuz)+uSolC*.12*uLuz,smoothstep(.5,.9,e.a*.8+e.r*.28)*smoothstep(.02,.3,d.y)*smoothstep(.3,1.,uLuz)*.4);}
 if(uLuz<.6){vec3 g=floor(d*170.);float e=step(.9965,hs(g))*smoothstep(.02,.3,d.y);c+=e*smoothstep(.6,.12,uLuz)*(.55+.45*sin(uT*2.+hs(g+3.)*20.));if(s>.99){float m=smoothstep(.99890,.99912,s),nk=uLua;vec4 e=texture2D(uN,(d.xy-d.z)*2.3);c=mix(c+vec3(.35,.45,.7)*pow(s,260.)*nk*.5,vec3(.95,.97,1.)*(.70+.36*smoothstep(.25,.7,e.a)),m*nk);}}c=mix(c,uHor,uNeb*smoothstep(1.,.25,d.y));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}));ceu.frustumCulled=false;ceu.renderOrder=6;S.add(ceu);R.setClearColor('#0a5a78');
// parede de neblina na borda do mapa: quem entra nela vai para outro mar
const muro=new T.Mesh(new T.CylinderGeometry(NEBLINA+24,NEBLINA+24,46,72,1,true).translate(0,21,0),new T.ShaderMaterial({uniforms:U,side:T.BackSide,transparent:true,depthWrite:false,vertexShader:`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uHor;uniform float uLuz,uT;uniform sampler2D uN;varying vec3 vP;void main(){float a=atan(vP.z,vP.x),n=dot(texture2D(uN,vec2(a*.55+uT*.0002,vP.y*.0016)).ra,vec2(.45,.55));float h=vP.y/44.;gl_FragColor=vec4(mix(uHor,vec3(1.),.45*uLuz),smoothstep(1.,.0,h+(n-.5)*.75)*.85);
 #include <colorspace_fragment>
}`}));muro.frustumCulled=false;muro.renderOrder=7;S.add(muro);
/* ───────── nuvens: cada uma é um cartão virado para a câmera com o relevo da nuvem guardado em textura, então a luz do sol bate nela de verdade. Uma chamada de desenho ───────── */
const uNu={value:0},texNuv=(()=>{
 // oito formas: bolas de vapor somadas. R e G: para onde a superfície aponta; B: quanto é fundo (1 no alto, 0 na barriga); A: transparência
 const W_=128,H_=64,CO_=4,LI=2,w=W_*CO_,h=H_*LI,d=new Uint8Array(w*h*4),Z=new Float32Array(W_*H_),A=new Float32Array(W_*H_);
 for(let q=0;q<CO_*LI;q++){Z.fill(0);A.fill(0);const r=sorteio(701+q*17),B_=[],n=11+floor(r()*5),lg=.74+r()*.2;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,c=1-abs(u)**1.6,R_=(6+17*c)*(.72+r()*.5);B_.push([64+u*50*lg+(r()-.5)*8,15+R_*.62+r()*9*c,R_,(r()-.5)*8])}
  for(let i=0;i<n;i++){const[x,y,R_]=B_[floor(r()*n)],a=r()*PI;B_.push([x+cos(a)*R_*.8,y+sin(a)*R_*.75,R_*(.3+r()*.32),R_*.25])}
  for(const[cx,cy_,R_,cz]of B_)for(let j=max(0,floor(cy_-R_-3));j<min(H_,cy_+R_+3);j++)for(let i=max(0,floor(cx-R_-3));i<min(W_,cx+R_+3);i++){const k=(ruido(i*.16+q*31,j*.16)-.5)*5+(ruido(i*.42+q*13,j*.42+7)-.5)*2.6,e=R_+k-hypot(i-cx,(j-cy_)*(j<cy_?1.35:1));if(e<=-1.5)continue;const o=j*W_+i,f=clamp(e/R_,0,1);Z[o]=max(Z[o],Math.sqrt(1-(1-f)**2)*R_+cz);A[o]=max(A[o],ss(-1.5,R_*.34,e))}
  const X0=(q%CO_)*W_,Y0=floor(q/CO_)*H_,z=(i,j)=>Z[clamp(j,0,H_-1)*W_+clamp(i,0,W_-1)];for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const o=j*W_+i,p=((Y0+j)*w+X0+i)*4,nx=z(i-1,j)-z(i+1,j),ny=z(i,j-1)-z(i,j+1),l=hypot(nx,ny,2.6),bd=min(i,W_-1-i,j*1.6,H_-1-j)/6;d[p]=127.5+nx/l*127;d[p+1]=127.5+ny/l*127;d[p+2]=255*ss(9,46,j+z(i,j)*.18);d[p+3]=255*A[o]*clamp(bd,0,1)*ss(8,17,j)}}
 const t=new T.DataTexture(d,w,h,T.RGBAFormat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const NNU=46,mNuv=(()=>{const g=new T.PlaneGeometry(2,2),a=new Float32Array(NNU*4),b=new Float32Array(NNU*3);
 // primeiro as altas e perto, depois o banco baixo do horizonte: com menos nuvens, somem as de longe
 for(let i=0;i<NNU;i++){const lg=i>=18,an=(i*2.39996+rr()*.7),D=lg?720+rr()*260:240+rr()*430;a.set([cos(an)*D,lg?44+rr()*46:112+rr()*92,sin(an)*D,(lg?74+rr()*64:42+rr()*44)],i*4);b.set([floor(rr()*8),rr()<.5?-1:1,.42+rr()*.16],i*3)}
 g.setAttribute('aN',new T.InstancedBufferAttribute(a,4));g.setAttribute('aK',new T.InstancedBufferAttribute(b,3));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{...U,uNu,uTN:{value:texNuv}},defines:{QAG:QA.agua},transparent:true,depthWrite:false,vertexShader:`attribute vec4 aN;attribute vec3 aK;uniform vec3 uSol;uniform float uT,uNu;varying vec2 vT,vQ_;varying vec3 vS;varying float vH,vG_,vX;
void main(){vec3 c=(modelMatrix*vec4(aN.xyz,1.)).xyz,f=normalize(cameraPosition-c),r=normalize(cross(vec3(0.,1.,0.),f)),u=normalize(cross(f,r));float s=aN.w*(1.+uNu*.75);vec3 w=c+(r*position.x+u*position.y*aK.z*1.15)*s;
 vec2 q=position.xy*.5+.5;vX=aK.y;if(aK.y<0.)q.x=1.-q.x;vQ_=q;vT=(vec2(mod(aK.x,4.),floor(aK.x/4.))+q)/vec2(4.,2.);vS=vec3(dot(uSol,r),dot(uSol,u),dot(uSol,f));vH=max(dot(normalize(w-cameraPosition),uSol),0.);vG_=smoothstep(.0,.11,normalize(w-cameraPosition).y);vec4 p=projectionMatrix*viewMatrix*vec4(w,1.);gl_Position=p;}`,
 fragmentShader:`uniform sampler2D uTN,uN;uniform vec3 uSolC,uHor,uTop;uniform float uLuz,uT,uNu;varying vec2 vT,vQ_;varying vec3 vS;varying float vH,vG_,vX;
void main(){vec4 t=texture2D(uTN,vT);
#if QAG>0
 // a beirada se desfaz e se refaz devagar
 vec4 e=texture2D(uN,vQ_*vec2(.30,.17)+vec2(uT*.0011,vX*.3));t.a*=smoothstep(.0,.42,t.a+(e.a-.5)*.75+(e.r-.5)*.22);
#endif
 if(t.a<.012)discard;vec3 n=vec3(t.rg*2.-1.,0.);n.x*=vX;n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));
 // luz: lado do sol claro, barriga na sombra com a cor do céu, e a borda acesa quando o sol está atrás
 float l=dot(n,vS)*.5+.5;l=l*l;l=mix(l,1.,t.b*.30);float dia=smoothstep(.05,.7,uLuz);
 vec3 so=mix(mix(uTop,uHor,.38+.24*dia),vec3(.80,.86,.93),.42*dia)*mix(.55,.86,dia)*(.74+.26*t.b),cl=mix(uSolC*mix(.35,1.12,dia)+uHor*.22,vec3(1.,.995,.98),.52*dia),c=mix(so,cl,smoothstep(.10,.80,l)*(.45+.55*smoothstep(0.,.75,t.b)));
 c+=uSolC*pow(vH,7.)*(.22+.75*(1.-smoothstep(.15,.85,t.a)))*mix(.35,.8,dia);
 float cz=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(cz)*mix(vec3(.42,.47,.55),vec3(.66,.70,.76),t.b),uNu*.85);
 c=mix(uHor,c,mix(.25,1.,vG_));gl_FragColor=vec4(c,t.a*mix(.45,.97,vG_)*(1.-.0*uNu));
 #include <colorspace_fragment>
}`}),NNU);m.frustumCulled=false;m.renderOrder=6.5;S.add(m);return m})();

const CEUS=[[0,'#3f9fe0','#ffdca6','#ffd092',3,1.05,1],[.12,'#1f86dc','#c9eef7','#ffeccb',3.05,1.25,1],[.42,'#1c80d8','#bfeaf6','#fff0d8',3.15,1.28,1],[.56,'#4568bd','#ffb070','#ffa45c',3,.95,.86],[.64,'#3a3685','#f0787a','#ff7f50',1.1,.8,.5],[.67,'#182468','#75609f','#9db0ff',.3,.75,.22],[.74,'#081a4c','#254a86','#a8c4ff',1.3,1.25,.1],[.9,'#0b1f58','#2f5894','#a8c4ff',1.3,1.25,.12],[.965,'#3a5fa8','#e6a096','#ffc08c',.4,.85,.55],[1,'#3f9fe0','#ffdca6','#ffd092',3,1.05,1]].map(k=>({t:k[0],top:new T.Color(k[1]),hor:new T.Color(k[2]),sol:new T.Color(k[3]),i:k[4],h:k[5],l:k[6]}));
const cBr=new T.Color('#fff'),cSo=new T.Color('#cdb98c'),cNo=new T.Color('#33508a');
function clima(){
 const d=J.dia%1;let i=0;while(CEUS[i+1].t<d)i++;const a=CEUS[i],b=CEUS[i+1],k=(d-a.t)/(b.t-a.t);
 U.uTop.value.copy(a.top).lerp(b.top,k);U.uHor.value.copy(a.hor).lerp(b.hor,k);sol.color.copy(a.sol).lerp(b.sol,k);sol.intensity=lerp(a.i,b.i,k);hemi.intensity=lerp(a.h,b.h,k);U.uLuz.value=lerp(a.l,b.l,k);tempoAgora();
 const nu=CLI.nu,cz=.1+.9*U.uLuz.value,fl=CLI.luz;if(nu>0){U.uTop.value.lerp(cTm.copy(cCt).multiplyScalar(cz),nu*.86);U.uHor.value.lerp(cTm.copy(cCh).multiplyScalar(cz),nu*.82);sol.color.lerp(cBr,nu*.5);sol.intensity*=1-.78*nu;hemi.intensity*=1-.2*nu*U.uLuz.value}if(fl>0){U.uHor.value.lerp(cBr,fl*.3);U.uTop.value.lerp(cBr,fl*.16);hemi.intensity+=fl*1.7}
 hemi.color.copy(U.uTop.value).lerp(cBr,.55*U.uLuz.value+.12);hemi.groundColor.copy(cNo).lerp(cSo,ss(.1,.7,U.uLuz.value)).multiplyScalar(.85+.15*U.uLuz.value);uNu.value=nu;mPeF.emissiveIntensity=mBiF.emissiveIntensity=lerp(.4,1,U.uLuz.value);uPe.value=lerp(.2,.05,U.uLuz.value);uCont.value.copy(U.uHor.value).multiplyScalar(lerp(.55,.15,U.uLuz.value));
 uAce.value=ss(.84,.3,U.uLuz.value);R.toneMappingExposure=1.12+.125*ss(.6,.15,U.uLuz.value);S.fog.color.copy(U.uHor.value);U.uSolC.value.copy(sol.color).multiplyScalar(min(1,sol.intensity/2.5)*(1-.8*nu));
 const lua=d<.67?0:ss(.67,.7,d)*ss(1,.965,d),an=d<.67?lerp(.42,PI-.12,d/.67):lerp(.5,PI-.5,(d-.67)/.33);U.uSol.value.set(cos(an)*.85,sin(an)*lerp(.9,.52,lua)+.08,-.42).normalize();
 const nb=estado=='inicio'?0:ss(NEBLINA-75,NEBLINA+5,hypot(PL.x,PL.z));S.fog.near=lerp(90-50*nu,3,nb);S.fog.far=lerp(560-190*nu,48,Math.sqrt(nb));mNuv.visible=nb<.5;mNuv.count=[18,34,NNU][QL];U.uF.value.set(S.fog.near,S.fog.far);ceu.material.uniforms.uNeb.value=nb;ceu.material.uniforms.uLua.value=lua}

/* ───────── lava viva: a casca escura racha, as placas andam com o rio e o calor aparece nas rachaduras ───────── */
const mLava=new T.ShaderMaterial({uniforms:U,defines:{QAG:QA.agua},vertexShader:`uniform float uT;attribute vec4 aL;varying vec4 vL;varying vec2 vC;varying vec3 vP;varying float vF_;
void main(){vL=aL;vC=position.xz;vec3 p=position;vF_=0.;
 if(aL.z<.5)p.y+=max(1.-aL.x*aL.x,0.)*.05*sin(aL.y*1.25-uT*1.9+aL.x*1.7);
 else{float r=length(p.xz),b=1.-smoothstep(.75,1.,aL.x);p.y+=(.09*sin(r*1.9-uT*1.2)+.07*sin(p.x*1.2+uT*.9)*cos(p.z*1.1-uT*.7))*b;
  for(int i=0;i<3;i++){float k=float(i);vec2 c=vec2(cos(k*2.3+.6),sin(k*2.3+.6))*(1.4+k*.8);float o=max(sin(uT*(.7+k*.13)+k*2.1),0.);o*=o*o;float e=exp(-dot(p.xz-c,p.xz-c)*1.5)*o;p.y+=e*.95;vF_+=e;}}
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`uniform float uT,uLuz;uniform vec2 uF;uniform vec3 uHor;uniform sampler2D uN;varying vec4 vL;varying vec2 vC;varying vec3 vP;varying float vF_;
vec3 brasa(float k){vec3 c=mix(vec3(.022,.016,.018),vec3(.20,.012,.004),smoothstep(.10,.34,k));c=mix(c,vec3(.86,.10,.006),smoothstep(.30,.56,k));c=mix(c,vec3(1.,.40,.03),smoothstep(.54,.78,k));return mix(c,vec3(1.,.86,.42),smoothstep(.76,1.08,k));}
void main(){float lago=step(.5,vL.z),t=uT,q=abs(vL.x);vec2 m=mix(vec2(vL.x*1.75,vL.y),vC,lago),dir=mix(vec2(0.,1.),vC/(length(vC)+2.4)*1.3+vec2(.25,-.15),lago);
 float esc=mix(1./17.,1./27.,lago),vel=mix(max(1.-vL.x*vL.x,0.),1.,lago);vec2 st=(m-dir*(1.-lago)*t*.75)*esc;
#if QAG==2
 vec4 w=texture2D(uN,st*.55+vec2(t*.003,-t*.002));st+=(w.rg-.5)*.055;
#endif
 // duas fases que se revezam: o meio corre mais que a beira sem esticar o desenho para sempre
 float f0=fract(t*.21),f1=fract(f0+.5),an=mix(2.6,1.5,lago)*esc;vec4 n=mix(texture2D(uN,st-dir*vel*f0*an),texture2D(uN,st+vec2(.37,.21)-dir*vel*f1*an),abs(1.-2.*f0));
#if QAG==0
 float gr=mix(n.a,texture2D(uN,st*1.15+.3).a,lago);
#else
 float gr=texture2D(uN,st*mix(.27,1.15,lago)+vec2(.1,-t*.004)).a;
#endif
 float ra=smoothstep(.22,.95,n.b),miolo=lago>.5?smoothstep(.34,.86,.47-.28*vL.x+(gr-.5)*1.9+vF_*1.3):smoothstep(.34,.98,max(1.-vL.x*vL.x,0.)*vL.w*.95+(gr-.5)*1.0);
 float k=mix(ra*(.50+.42*vL.w*(1.-.4*q)),.60+.34*n.r+.16*ra,miolo);
#if QAG==2
 vec4 fi=texture2D(uN,st*4.3+vec2(.2,.6));k+=(fi.r-.5)*.16*(.4+miolo)-(1.-ra)*(1.-miolo)*fi.g*.05;
#endif
 k*=.95+.05*sin(t*1.7+vL.y*.4)+.05*sin(t*4.3+vP.x*1.3);
 if(lago>.5)k=max(k+vF_*.5,smoothstep(.80,.99,vL.x+(n.g-.5)*.22)*.92);else k*=1.-smoothstep(.74,1.08,q+(n.r-.5)*.42);
 vec3 c=brasa(k);c+=vec3(.046,.034,.032)*(.15+n.r*1.1)*uLuz*(1.-smoothstep(.1,.4,k));
 c=mix(c,uHor,smoothstep(uF.x,uF.y,distance(cameraPosition,vP)));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`});
/* fumaça da cratera: tufos macios que sobem, abrem e vão com o vento. Uma chamada de desenho */
const NFU=26,mFum=(()=>{const g=new T.PlaneGeometry(2,2);g.setAttribute('aI',new T.InstancedBufferAttribute(new Float32Array(NFU).map((_,i)=>i),1));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{...U,uNf:{value:NFU}},transparent:true,depthWrite:false,vertexShader:`uniform float uT,uNf;attribute float aI;varying vec2 vL;varying float vA,vI,vD;
void main(){float a=fract(aI/uNf+uT*.075),s=fract(aI*.618)*6.283;vL=position.xy;vI=aI;vA=a;float r=mix(1.5,8.5,pow(a,.8))*(.8+.4*fract(aI*.37));vec3 c=vec3(cos(s)*1.6*(1.-a)+a*a*15.+sin(uT*.3+a*5.)*a*1.6,pow(a,.85)*27.,sin(s)*1.6*(1.-a)+a*a*6.);
 vec4 w=modelMatrix*vec4(c,1.),v=viewMatrix*w;float g=s+a*1.2*(fract(aI*.5)>.25?1.:-1.),cs=cos(g),sn=sin(g);v.xy+=vec2(position.x*cs-position.y*sn,position.x*sn+position.y*cs)*r;vD=distance(cameraPosition,w.xyz);gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform sampler2D uN;uniform vec3 uHor;uniform vec2 uF;uniform float uLuz,uT;varying vec2 vL;varying float vA,vI,vD;
void main(){float r=length(vL);if(r>1.)discard;vec4 n=texture2D(uN,vL*.085+vec2(fract(vI*.31),fract(vI*.73))+uT*.002);float d=smoothstep(1.,.15,r+(.5-n.a)*.9),a=d*smoothstep(0.,.08,vA)*pow(1.-vA,1.25)*.62;
 vec3 c=mix(vec3(.10,.09,.095),vec3(.42,.40,.41),smoothstep(0.,.7,vA)+(n.r-.5)*.25)*mix(.10,1.,uLuz)+vec3(1.,.24,.03)*pow(1.-vA,9.)*(.5+.5*d);gl_FragColor=vec4(mix(c,uHor,smoothstep(uF.x,uF.y,vD)*.9),a);
 #include <colorspace_fragment>
}`}),NFU);m.frustumCulled=false;m.renderOrder=8;m.visible=false;S.add(m);return m})();

/* ───────── água da qualidade alta: textura de ondas e a imagem espelhada do que está acima do mar ───────── */
function ondas(){const n=256,N=44,sn=new Float32Array(n);for(let i=0;i<n;i++)sn[i]=sin(i/n*2*PI);const A=new Float32Array(n*n*3),d=new Uint8Array(n*n*4);let q=0,mg=0,mh=0;
 for(let w=0;w<N;w++){const m=2+Math.pow(hash(w,7),1.7)*30,a=(hash(w,3)-.5)*2.9+.5,kx=round(cos(a)*m),ky=round(sin(a)*m),l=hypot(kx,ky);if(!l)continue;const am=Math.pow(l,-1.15),ph=floor(hash(w,11)*n),gx=kx*am,gy=ky*am;
  for(let j=0;j<n;j++){let f=ky*j+ph;for(let i=0;i<n;i++){const o=(j*n+i)*3,s=sn[f&255],c=sn[f+64&255];A[o]+=c*gx;A[o+1]+=c*gy;A[o+2]+=s*am;f+=kx}}}
 for(let i=0;i<A.length;i+=3){q+=A[i]*A[i]+A[i+1]*A[i+1];mh=max(mh,abs(A[i+2]))}mg=Math.sqrt(q/(n*n*2))*3;for(let i=0;i<n*n;i++){d[i*4]=clamp(127.5+A[i*3]/mg*127,0,255);d[i*4+1]=clamp(127.5+A[i*3+1]/mg*127,0,255);d[i*4+2]=127.5+A[i*3+2]/mh*127;d[i*4+3]=255}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.generateMipmaps=true;t.needsUpdate=true;return t}
Object.assign(U,{uO:{value:null},uR:{value:null},uRM:{value:new T.Matrix4()},uChu:{value:0}});
const ESPL={rt:null,c:new T.PerspectiveCamera(),k:0,f:V(),p:new T.Plane(),v:new T.Vector4(),q:new T.Vector4(),cor:new T.Color(),fog:new T.Color(),tam:new T.Vector2()};
// o que não aparece no reflexo fica na camada 1: mar, céu, capim, letreiros e partículas
const soAqui=o=>{o.layers.set(1);return o};
function agua(){mLava.defines.QAG=mNuv.material.defines.QAG=QA.agua;const d=mar.material.defines;if(d.QAG!==QA.agua){d.QAG=QA.agua;mar.material.needsUpdate=true}
 if(QA.agua==2){if(!U.uO.value)U.uO.value=ondas();S.traverse(o=>{const m=o.material;if(m&&m.transparent&&o!==muro&&o!==mNuv)o.layers.set(1)})}else if(ESPL.rt){ESPL.rt.dispose();ESPL.rt=null;U.uR.value=null}}
/* desenha a cena vista de baixo do nível do mar em uma imagem pequena. O alvo finge ser a tela, para usar os mesmos materiais já prontos, sem preparar tudo de novo */
function espelho(){
 if(QA.agua!=2)return;const E=ESPL;R.getDrawingBufferSize(E.tam);const w=max(64,round(E.tam.x*.5)),h=max(64,round(E.tam.y*.5));
 if(!E.rt||E.rt.width!=w||E.rt.height!=h){if(E.rt)E.rt.dispose();const r=E.rt=new T.WebGLRenderTarget(w,h,{depthBuffer:true,stencilBuffer:false});r.isXRRenderTarget=true;r.texture.colorSpace=T.SRGBColorSpace;r.texture.internalFormat='RGBA8';r.texture.generateMipmaps=false;U.uR.value=r.texture;E.k=0}
 if(MOVEL&&E.k++%2)return;
 const c=E.c;cam.updateMatrixWorld();cam.getWorldDirection(E.f);c.position.set(cam.position.x,-cam.position.y,cam.position.z);c.up.set(0,1,0);c.lookAt(c.position.x+E.f.x,c.position.y-E.f.y,c.position.z+E.f.z);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();c.projectionMatrix.copy(cam.projectionMatrix);
 U.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
 // corta o que está debaixo da água
 E.p.normal.set(0,1,0);E.p.constant=.12;E.p.applyMatrix4(c.matrixWorldInverse);const P_=c.projectionMatrix.elements,v=E.v.set(E.p.normal.x,E.p.normal.y,E.p.normal.z,E.p.constant),q=E.q;q.x=(Math.sign(v.x)+P_[8])/P_[0];q.y=(Math.sign(v.y)+P_[9])/P_[5];q.z=-1;q.w=(1+P_[10])/P_[14];v.multiplyScalar(2/v.dot(q));P_[2]=v.x;P_[6]=v.y;P_[10]=v.z+1;P_[14]=v.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
 const nu=R.shadowMap.needsUpdate,cd=uCD.value,al=R.getClearAlpha();R.getClearColor(E.cor);E.fog.copy(S.fog.color);S.fog.color.convertLinearToSRGB();R.shadowMap.needsUpdate=false;uCD.value=-99;R.setClearColor(0,0);R.setRenderTarget(E.rt);R.render(S,c);R.setRenderTarget(null);
 R.setClearColor(E.cor,al);S.fog.color.copy(E.fog);uCD.value=cd;R.shadowMap.needsUpdate=nu}
function pinta(){if(QA.agua!=2){R.render(S,cam);return}U.uChu.value=CLI.neve>.2||CLI.cinza>.2?0:min(1,CLI.c*1.3);S.updateMatrixWorld();S.matrixWorldAutoUpdate=false;espelho();R.render(S,cam);S.matrixWorldAutoUpdate=true}

/* ───────── vegetação, pedras e caixas ───────── */
const DEC={};                                              // navio naufragado, ruínas e iglu
{const ps=[],mad=['#8a5a36','#7a4e2f','#9c6a42'];                             // navio naufragado
 for(let i=0;i<13;i++){const t=i/12,w=2.5*sin(PI*(.16+.72*t))+.2,z=-8+16*t;for(const k of[-1,1])for(let q=0;q<4;q++){const a=q/4*1.25,b=(q+1)/4*1.25;if(i>8&&q>1&&k>0)continue;ps.push(P(cub(.22,.95,.24),'#5c3b24',[k*w*sin((a+b)/2)*1.05,2.3-2.4*cos((a+b)/2)+.4,z],[0,0,-k*(a+b)/2+k*.2]))}}
 for(let q=0;q<7;q++)for(const k of[-1,1])for(let i=0;i<6;i++){if((k>0&&i>3&&q>3)||(q==5&&i==2)||(k<0&&q==6&&i>3))continue;const t=(i+.5)/6,a=.18+q*.19,w=2.5*sin(PI*(.16+.72*t))+.3;ps.push(P(cub(.13,.5,2.75),mad[(q+i)%3],[k*w*sin(a)*1.08,2.35-2.45*cos(a)+.4,-8+16*t],[0,(k*(t-.5))*-.42,-k*a+k*PI/2*.98-k*PI/2]))}
 for(let i=0;i<7;i++)ps.push(P(cub(3.6-abs(i-3)*.42,.12,.8),mad[i%3],[0,2.05,-5.4+i*.95],[0,0,(i%3-1)*.05]));
 ps.push(P(cil(.2,.28,8,8),'#8a5a36',[0,5.2,-1],[.34,0,.2]),P(cil(.11,.13,5,6),'#7a4e2f',[-.75,7,.2],[.2,0,1.42]),P(cub(3.4,2.5,.05),'#e9dcc0',[-.8,5.7,.45],[.34,.05,.2],1,.03));
 DEC.naufragio={x:6,z:4,ry:.7,rz:.16,g:junta(ps),mat:mD}}
{const p=(x,z,h)=>[P(cil(.5,.58,h,8),'#a9ab98',[x,h/2,z],[0,0,.03]),P(cub(1.3,.3,1.3),'#8f927f',[x,.12,z]),P(ico3(.35,0),'#5fa24c',[x+.3,h,z])];
 DEC.mata={x:2,z:-4,ry:.3,rz:0,mat:mS,g:junta([...p(-4,-4,4.2),...p(4,-4,3),...p(-4,4,2.2),...p(4,4,4.4),P(cub(8.6,.55,1.2),'#9b9e8b',[0,4.4,-4],[0,0,-.14]),P(cub(7,.3,7),'#8f927f',[0,.02,0]),P(cub(4,.35,4),'#a3a693',[0,.3,0]),P(cil(.9,1.1,1.1,8),'#b9bba8',[0,.95,0])])}}
{const ps=[P(new T.SphereGeometry(2.3,10,6,0,2*PI,0,PI/2),'#eaf6fc',[0,-.1,0],[0,0,0],1,.05),P(cil(.95,.95,1.7,9),'#d6ecf7',[0,.35,2.2],[PI/2,0,0]),P(cil(.68,.68,1.75,9),'#3c5a6e',[0,.35,2.24],[PI/2,0,0])];DEC.gelo={x:17,z:14,ry:1.1,rz:0,mat:mS,g:junta(ps)}}

// versões simples das árvores, para as ilhas que estão longe
G.palmaL=(()=>{const ps=[P(cil(.12,.2,5.9,3),'#ac7f51',[.62,2.85,0],[0,0,-.21])];for(let i=0;i<6;i++){const a=i*1.047,x=1.25,y=5.74,g=new T.BufferGeometry(),c=cos(a),s=sin(a),k=.5;g.setAttribute('position',new T.Float32BufferAttribute([x,y,0, x+c*1.6-s*k,y+.35,s*1.6+c*k, x+c*1.6+s*k,y+.35,s*1.6-c*k, x+c*1.6-s*k,y+.35,s*1.6+c*k, x+c*2.9,y-1.15,s*2.9, x+c*1.6+s*k,y+.35,s*1.6-c*k],3));ps.push(P(g,['#5cae3e','#46993a','#74c047'][i%3],[0,0,0],[0,0,0],1,.06,{c:1,n:[x,y-2.6,0,.5],b:[0,1,'#1f6a37'],f:(a,b,c)=>hypot(a-x,c)/2.3}))}return junta(ps)})();
G.arvoreX=junta([P(cil(.2,.34,2.6,3),'#7a5232',[0,1.2,0]),...[[0,3.7,0,1.65,'#5cab48'],[1,3.15,.3,1.15,'#6ab84e'],[-.95,3.2,-.4,1.05,'#458f45']].map(([x,y,z,r,c])=>P(ico3(r,0),c,[x,y,z],[0,0,0],[1,.84,1],.07,{n:[0,3.1,0,.7],b:[2.4,4.7,'#2f7a4c']}))]);
G.arvoreL=junta([P(galho([[0,-.2,0,.33],[-.03,1.5,.04,.2],[.03,2.7,0,.15]],3),'#8a5f3b',[0,0,0],[0,0,0],1,.08,{b:[-.1,1.7,'#4c3220']}),...[[0,3.55,0,1.45,'#4f9c44'],[1.1,3.2,.3,1.08,'#63b04a'],[-1.0,3.25,-.35,1.1,'#458f45'],[.05,3.2,.95,.95,'#59a848'],[.3,4.5,.1,1,'#86cc56']].map(([x,y,z,r,c],i)=>P(ico3(r,0),c,[x,y,z],[i*1.3,i*2.1,0],[1,.82,1],.07,{n:[0,3.0,0,.72],b:[2.35,y+r*.75,'#2f7a4c']}))]);
G.pinheiroX=junta([P(cil(.16,.28,1.4,3),'#6b4a34',[0,.6,0]),P(con(1.4,2.5,5),'#3a866f',[0,2.1,0],[0,0,0],1,.06,{b:[.8,2.6,'#1c4f49']}),P(con(.95,2.6,5),'#f4faff',[0,3.6,0],[0,0,0],1,.03,{b:[2.2,3.6,'#a9cfd6']})]);
G.pinheiroL=junta([P(cil(.15,.28,1.6,3),'#6b4a34',[0,.6,0]),...[0,1,2,3].flatMap(i=>{const y=1.6+i*.94,r=1.55-i*.33;return[P(saiaP(r,1.6,4,i*.7),i%2?'#3a8a72':'#2f7a66',[0,y,0],[0,0,0],1,.06,{n:[0,y-1.3,0,.4],b:[y-.75,y+.55,'#174840']}),P(saiaP(r*.78,.9,i>2?4:3,i*.7+.3),'#ffffff',[0,y+.42,0],[0,0,0],1,.02,{n:[0,y-1.2,0,.55],b:[y-.1,y+.5,'#bcd8ec']})]})]);
// coqueiro de meia distância: tronco fino e folhas recortadas. Também faz a sombra
G.palmaX=G.palmaL;G.palmaL=G.palmaS=(()=>{const X=1.25,Y=5.74,ps=[P(galho([[0,-.2,0,.25],[.31,2.9,0,.17],[X,Y,0,.12]],4),'#b58758',[0,0,0],[0,0,0],1,.06,{b:[-.2,1.6,'#6d4a2c']})];for(let i=0;i<9;i++)ps.push(P(folha(2.8+(i%3)*.3,.66,4),['#5cae3e','#46993a','#74c047'][i%3],[X,Y+.02,0],[0,i*2*PI/9+.2,(i%2)*.24-.02],1,.08,{c:1,n:[X,Y-2.6,0,.5],b:[0,1,'#1f6a37'],f:(a,b,c)=>hypot(a-X,c)/2.3}));return junta(ps)})();
G.secaX=junta([P(cil(.1,.3,3.6,3),'#3b302f',[0,1.7,0],[0,0,.08]),P(cil(.05,.11,1.6,3),'#473a38',[.5,2.6,0],[0,0,-.9]),P(cil(.04,.1,1.4,3),'#3b302f',[-.45,2.2,.2],[.3,0,.9])]);
G.secaL=junta([P(cil(.1,.3,3.6,3),'#3b302f',[0,1.7,0],[0,0,.08]),P(cil(.05,.11,1.6,3),'#473a38',[.5,2.6,0],[0,0,-.9]),P(cil(.04,.1,1.4,3),'#3b302f',[-.45,2.2,.2],[.3,0,.9])]);
const COR={palma:'#a5794c',arvore:'#7a5232',pinheiro:'#6b4a34',seca:'#3b302f',rocha:'#b3b1a6',negra:'#5c5158',cristal:'#a9e4f5',ferro:'#c9764a',ouro:'#ffd257',obsidiana:'#7d61ad',arbusto:'#6fbb52',graveto:'#c0925c',pedrinha:'#cfccc0'};
// cada planta com um tom um pouco diferente
const cI=new T.Color(),cJ=new T.Color(),FLOR=['#ffd84a','#ff8fb0','#ffffff','#ff9a5c','#c9a2ff'],varia=(x,z,q)=>{const a=(hash(x,z)-.5)*q,b=(hash(z,x)-.5)*q*.7;return cI.setRGB(1+a+b,1+a,1+a-b)};
/* ───────── pedras lascadas, gravetos com casca e copa com folhas ───────── */
// pedra: bola amassada, lascada por planos e com a base larga, para assentar no chão. y0: altura do meio; e: tamanho em cada lado
const rochedo=(r,e,y0,sem,d=2,cortes=9)=>{const k=sorteio(sem),g=ico3(1,d),p=g.attributes.position,v=V(),N=Array.from({length:cortes},()=>{const y=k()*1.5-.45,a=k()*2*PI,h=Math.sqrt(max(.05,1-y*y));return[V(cos(a)*h,y,sin(a)*h).normalize(),.56+k()*.26]}),F=[];
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const q=1+(ruido(v.x*1.7+sem,v.y*1.7+v.z*1.3)-.5)*.62+(ruido(v.z*4.1+sem,v.x*3.7+v.y*4.3)-.5)*.13;v.multiplyScalar(q);for(const[n,c]of N){const s=v.dot(n);if(s>c)v.addScaledVector(n,(c-s)*.93)}
  v.multiplyScalar(r);v.x*=e[0];v.y=v.y*e[1]+y0;v.z*=e[2];const b=y0*.9;if(v.y<b){const f=1+min(.55,(b-v.y)*.78/r);v.x*=f;v.z*=f}p.setXYZ(i,v.x,v.y,v.z)}
 // o que ficaria enterrado não é desenhado
 const s=g.index?g.toNonIndexed():g,a=s.attributes.position.array;for(let i=0;i<a.length;i+=9)if(max(a[i+1],a[i+4],a[i+7])>-.42)F.push(...a.slice(i,i+9));const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(F,3));return o};
// limo nas faces viradas para cima
const limo=(g,cor,q,sem)=>{const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,k=new T.Color(cor);for(let i=0;i<p.length;i+=3){const f=q*ss(.35,.9,n[i+1])*ss(.46,.66,ruido(p[i]*2.1+sem,p[i+2]*2.1+p[i+1]));c[i]=lerp(c[i],k.r,f);c[i+1]=lerp(c[i+1],k.g,f);c[i+2]=lerp(c[i+2],k.b,f)}return g};
G.rochaB=junta([P(rochedo(1.18,[1.12,.92,.98],.36,17,1,8),'#c6c4b8',[-.05,0,0],[0,.5,0],1,.08,{b:[-.08,.95,'#77756b']}),P(rochedo(.68,[1,1,1.05],.2,23,0,4),'#b4b2a7',[.86,0,.46],[0,.4,0],1,.08,{b:[-.08,.6,'#6b6960']}),P(rochedo(.33,[1.1,.85,1],.1,31,0,3),'#bdbaae',[-.98,0,.6],[0,1,0],1,.08,{b:[-.06,.3,'#6e6c63']})]);G.rocha=limo(junta([P(rochedo(1.18,[1.12,.92,.98],.36,17,2,8),'#c6c4b8',[-.05,0,0],[0,.5,0],1,.06,{b:[-.08,.95,'#77756b']}),P(rochedo(.68,[1,1,1.05],.2,23,1,6),'#b4b2a7',[.86,0,.46],[0,.4,0],1,.07,{b:[-.08,.6,'#6b6960']}),P(rochedo(.33,[1.1,.85,1],.1,31,1,5),'#bdbaae',[-.98,0,.6],[0,1,0],1,.08,{b:[-.06,.3,'#6e6c63']}),P(rochedo(.17,[1.2,.8,1],.05,37,0,3),'#a9a79c',[.22,0,1.16],[0,0,0],1,.08,{b:[-.05,.16,'#6e6c63']}),P(rochedo(.12,[1,.8,1.2],.04,41,0,3),'#b7b4a9',[1.3,0,-.22],[0,0,0],1,.08)]),'#93a765',.55,3);
G.pedrinha=junta([P(rochedo(.27,[1.2,.78,1],.11,53,1,6),'#d2cfc4',[0,0,0],[0,.4,0],1,.07,{b:[-.03,.27,'#8d8a7f']}),P(rochedo(.17,[1,.8,1.15],.07,59,0,4),'#bfbcb0',[.38,0,.12],[0,1,0],1,.08,{b:[-.03,.18,'#837f75']}),P(rochedo(.12,[1.1,.8,1],.05,61,0,3),'#cac7bb',[-.2,0,.36],[0,0,0],1,.08,{b:[-.03,.14,'#8a877c']})]);
// graveto: galhos tortos e grossos nos nós, com forquilha, ponta quebrada clara e duas folhas ainda presas
{const cas='#9a7350',es='#5f4430',o={b:[-.01,.13,es]},ga=(L,n,c=cas)=>P(galho(L,n),c,[0,0,0],[0,0,0],1,.13,o),pt=(x,y,z,r,a,q=0)=>P(new T.ConeGeometry(r,r*2.4,4,1),'#ecd3a4',[x,y,z],[PI/2,0,0].map((v,i)=>i==2?-a:i==0?PI/2+q:v),[1,1,.8],.12),fl=(x,y,z,a)=>{const g=new T.BufferGeometry(),c=cos(a),s=sin(a);g.setAttribute('position',new T.Float32BufferAttribute([0,0,0, c*.09-s*.045,.035,s*.09+c*.045, c*.2,.0,s*.2, 0,0,0, c*.2,.0,s*.2, c*.09+s*.045,.035,s*.09-c*.045],3));return P(g,'#86b54e',[x,y,z],[0,0,0],1,.12,{c:1})};
 G.graveto=junta([ga([[-.66,.045,-.03,.042],[-.36,.06,.035,.05],[-.12,.085,.01,.043],[.14,.075,.065,.05],[.4,.06,.01,.036],[.63,.075,.04,.022]],5),pt(-.7,.043,-.035,.044,-PI/2+.2),pt(.655,.076,.043,.022,PI/2-.2),
  ga([[.12,.075,.06,.034],[.27,.115,.2,.026],[.45,.13,.26,.013]],4,'#a88059'),ga([[-.34,.06,.03,.026],[-.45,.13,-.1,.018],[-.6,.15,-.15,.008]],3,'#a88059'),
  ga([[-.40,.04,.36,.036],[-.16,.05,.25,.041],[.02,.11,.10,.034],[.2,.135,-.08,.034],[.4,.10,-.26,.02]],5,'#8a6748'),pt(-.43,.04,.374,.038,-1.15),pt(.42,.098,-.278,.02,2.3),
  ga([[-.1,.03,.42,.026],[.16,.04,.46,.03],[.42,.035,.40,.018]],4,'#b08a62'),fl(.45,.13,.26,.5),fl(.38,.128,.24,1.6)])}
// árvore da mata: galhos à mostra, miolo escuro e folhas viradas para fora em volta de cada tufo. Pelos vãos passam a luz e a sombra
{const TF=[[0,3.6,0,1.3,'#5fae49'],[1.1,3.2,.38,1.0,'#74bd52'],[-1.05,3.25,-.38,1.02,'#4f9c46'],[.1,3.12,1.05,.88,'#66b34c'],[-.1,3.2,-1.05,.86,'#58a647'],[.28,4.42,.08,.95,'#92cf5c'],[-.62,4.0,.58,.72,'#7dc455']],
 tronco=(n,m,f=1)=>[P(galho((n>4?[[0,-.25,0,.36],[.05,.55,.02,.25],[-.06,1.5,.06,.2],[.05,2.7,0,.15],[.12,3.6,0,.08]]:[[0,-.2,0,.33],[-.03,1.5,.04,.2],[.05,2.9,0,.13]]).map(([x,y,z,r])=>[x,y,z,r*f]),n),'#8a5f3b',[0,0,0],[0,0,0],1,.08,{b:[-.1,1.7,'#4c3220']}),...(m?[...raizes(m>1?4:3,.36,'#7a5232','#4a3120'),P(galho([[-.02,1.65,.05,.1],[.5,2.25,.2,.075],[1.0,2.95,.35,.05]],4),'#7a5232'),P(galho([[0,1.95,.03,.09],[-.55,2.55,-.2,.06],[-.95,3.0,-.3,.045]],4),'#855a38'),P(galho([[0,2.1,.05,.07],[.1,2.6,.55,.05],[.1,3.0,.95,.03]],3),'#7a5232')]:[])],
 // folhas: só o lado de fora, com uma em cada quatro repetida ao contrário para a borda da copa não ficar rala. esp quantas por metro quadrado, c comprimento, l largura, pre quanto do tufo já é miolo
 folhas=(esp,c,l,sem,vira=4)=>{const k=sorteio(sem),A=V(),B=V(),D=V(),X=V();return TF.map(([x,y,z,r,cor])=>{const n=round(r*r*esp),F=[];for(let i=0;i<n;i++){const v=1-2*(i+.5)/n,a=i*2.39996+sem,h=Math.sqrt(1-v*v);D.set(cos(a)*h,v,sin(a)*h);const px=x+D.x*r*.84,py=y+D.y*r*.72,pz=z+D.z*r*.84;if(TF.some(o=>o[0]!=x&&hypot(px-o[0],(py-o[1])*1.15,pz-o[2])<o[3]*.74))continue;
   A.set(k()-.5,k()-.75,k()-.5).normalize().addScaledVector(D,.75-.45*max(0,-D.y)).normalize();X.crossVectors(A,D).normalize();B.crossVectors(X,A);const C=c*(.75+k()*.5),L_=l*(.8+k()*.4),q=(u,w,d)=>[px+A.x*u*C+X.x*w*L_+B.x*d,py+A.y*u*C+X.y*w*L_+B.y*d,pz+A.z*u*C+X.z*w*L_+B.z*d],b=q(-.12,0,0),e=q(.42,.5,-.07*C),f=q(1,0,-.05*C),g=q(.42,-.5,-.07*C);F.push(...b,...e,...f,...b,...f,...g);if(i%vira==1&&vira<9)F.push(...b,...f,...e,...b,...g,...f)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(F,3));return P(g,cor,[0,0,0],[0,0,0],1,.13,{c:0,n:[x*.6,y-.5,z*.6,.82],b:[y-r*.95,y+r*.55,'#3c9049']})})},
 miolo=(q,cor='#378c46')=>TF.map(([x,y,z,r],i)=>P(ico3(r*q,0),cor,[x,y,z],[i*1.3,i*2.1,0],[1,.84,1],.06,{n:[0,3.0,0,.72],b:[2.4,4.9,'#276b3c']}));
 G.arvoreB=G.arvore;G.arvoreLB=G.arvoreL;G.arvoreXB=G.arvoreX;
 G.arvore=junta([...tronco(6,2),...miolo(.74),...folhas(48,.58,.32,5)]);G.arvoreL=junta([...tronco(4,1),...miolo(.74,'#3d9247'),...folhas(30,.72,.40,5,9)]);G.arvoreX=junta([...tronco(3,0),...TF.map(([x,y,z,r],i)=>P(new T.OctahedronGeometry(r*.98,0),'#3f9548',[x,y,z],[i*1.3,i*2.1,0],[1,.84,1],.06,{n:[0,3.0,0,.72],b:[2.4,4.9,'#2b7340']})),...folhas(10,1.05,.68,5,9)]);G.arvoreS=junta([...tronco(4,0,.72),...folhas(24,.84,.52,5,9)])}
G.pinheiroS=G.pinheiroL.clone();{const p=G.pinheiroS.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.86,p.getY(i)-(p.getY(i)>.9?.16:0),p.getZ(i)*.86)}
// arbusto: ramos que saem do pé, cada um com uma roseta de folhas ovais na ponta, formando uma cúpula. aGa guarda a ponta de cada ramo, para ele tombar inteiro, sem entortar.
// aBg: cada baga é um disco que olha para a câmera e recebe luz de bola (canto x e y, raio), então fica redonda gastando pouco
{const O_=V(),A_=V(),B_=V(),D=V(),X=V(),N=V(),W=V();
 const une=G_=>{const g=new T.BufferGeometry(),cresce=(q,n)=>{for(const a of q)n.push(a)};for(const[at,t]of[['position',3],['normal',3],['color',3],['aG',1]]){const a=[];for(const[q]of G_)cresce(q.attributes[at].array,a);g.setAttribute(at,new T.Float32BufferAttribute(a,t))}
  const a=[],b=[],f=[],tem=G_.some(q=>q[3]);for(const[q,c_,bg,fo]of G_){const n=q.attributes.position.count;for(let i=0;i<n;i++)a.push(...c_);cresce(bg||new Float32Array(n*3),b);if(tem)cresce(fo||new Float32Array(n*3),f)}
  g.setAttribute('aGa',new T.Float32BufferAttribute(a,3));g.setAttribute('aBg',new T.Float32BufferAttribute(b,3));if(tem)g.setAttribute('aFo',new T.Float32BufferAttribute(f,3));return g};
 const faz=({aneis,nf,c,l,R0,talo,rb,nb,lados,cada,miolo,sem,meio})=>{const k=sorteio(sem),G_=[];let ib=0;
 // folha oval de quatro lados, com a base escura e a ponta clara. O_ é para fora da moita
 const folha=(p,c_,l_,cor,esc)=>{X.crossVectors(D,O_).normalize();N.crossVectors(X,D).normalize();const q=(u,w,n)=>[p[0]+D.x*u*c_+X.x*w*l_+N.x*n*c_,p[1]+D.y*u*c_+X.y*w*l_+N.y*n*c_,p[2]+D.z*u*c_+X.z*w*l_+N.z*n*c_],P_=[q(0,0,0),q(.27,.46,.04),q(.70,.40,.02),q(1,0,-.13),q(.70,-.40,.02),q(.27,-.46,.04)],g=new T.BufferGeometry(),F=[];for(const[a,b,e]of meio?[[0,2,3],[0,3,4]]:[[0,1,5],[1,4,5],[1,2,4],[2,3,4]])F.push(...P_[a],...P_[b],...P_[e]);g.setAttribute('position',new T.Float32BufferAttribute(F,3));
  const[x,y,z]=p;return P(g,cor,[0,0,0],[0,0,0],1,0,{n:[0,-.12,0,.7],b:[0,1,esc],f:(a,b,e)=>.12+hypot(a-x,b-y,e-z)/c_*.9})};
 for(const[n,el,L_,a0]of aneis)for(let r=0;r<n;r++){const az=a0+r/n*2*PI+(k()-.5)*.24,e=el+(k()-.5)*.12,L=L_*(.94+k()*.12),h=cos(e)*L*R0,y=.06+sin(e)*L*R0*.92,p=[cos(az)*h,y,sin(az)*h],ps=[],tem=ib++%cada==0,lz=.86+.14*ss(.1,.8,y),cor=(m=1)=>'#'+cJ_.set('#3f9447').lerp(cK_.set('#93d24e'),clamp(ss(.12,.86,y)*.8+(k()-.5)*.42+(m-1),0,1)).multiplyScalar(lz).getHexString();
  O_.set(p[0],p[1]-.02,p[2]).normalize();A_.set(-sin(az),0,cos(az));B_.crossVectors(O_,A_).normalize();
  if(talo&&r%2==0&&!meio)ps.push(P(galho([[cos(az)*.05,-.04,sin(az)*.05,.03],[...p,.014]],3),'#7a5c3a',[0,0,0],[0,0,0],1,.05,{b:[0,.5,'#4d3823']}));
  const a1=k()*6;for(let i=0;i<nf;i++){const a=a1+i/nf*2*PI,q=c*(.86+k()*.28);D.copy(A_).multiplyScalar(cos(a)).addScaledVector(B_,sin(a)).addScaledVector(O_,i%2?.95:.55).normalize();D.y-=(i%2?.12:.55)*(1-.75*max(0,O_.y));D.normalize();D.y=max(D.y,(.03-p[1])/q+.1);D.normalize();ps.push(folha([p[0]-O_.x*.05,p[1]-O_.y*.05,p[2]-O_.z*.05],q,l*(.9+k()*.2),cor(i%2?1.12:.9),y>.5?'#3f8c3d':'#25703c'))}
  if(!tem)for(let i=0;i<2;i++){const a=a1+.5+i*PI;D.copy(A_).multiplyScalar(cos(a)).addScaledVector(B_,sin(a)).addScaledVector(O_,1.1).normalize();ps.push(folha(p,c*.62,l*.62,cor(),'#4a9a45'))}
  G_.push([junta(ps),p,null]);
  if(tem){const bs=[],bg=[];for(let i=0;i<nb;i++){const a=i/nb*2*PI+az,rr_=nb>1?rb*1.02:0,x=[0,1,2].map(j=>p[j]+['x','y','z'].reduce((s,q,m)=>m==j?s+(A_[q]*cos(a)+B_[q]*sin(a))*rr_+O_[q]*(rb*1.15+c*.10):s,0)),g=new T.BufferGeometry(),F=[];for(let j=0;j<lados;j++){F.push(...x,...x,...x);const t=j/lados*2*PI,u=(j+1)/lados*2*PI,s=rb*(i==1?1.08:.96);bg.push(0,0,s,cos(t),sin(t),s,cos(u),sin(u),s)}g.setAttribute('position',new T.Float32BufferAttribute(F,3));bs.push(P(g,['#f0283a','#ff3f3f','#e02038'][i%3],[0,0,0],[0,0,0],1,0))}G_.push([junta(bs),p,bg])}}
 // miolo: cúpula lisa e escura que tapa os vãos e só abaixa quando alguém entra
 {const g=new T.SphereGeometry(1,miolo[0],miolo[1],0,2*PI,0,PI*.56).scale(R0*(talo?.66:.84),R0*(talo?.68:.86),R0*(talo?.66:.84));G_.push([junta([P(g,'#3f9544',[0,.02,0],[0,.3,0],1,0,{n:[0,-.1,0,.95],b:[-.05,.6,'#256a37']})]),[0,-1,0],null])}
 return une(G_)},cJ_=new T.Color(),cK_=new T.Color();
 {const o={aneis:[[9,.20,1.04,0],[8,.60,1,.35],[5,1.06,.98,.1],[1,1.52,.98,0]],nf:6,c:.35,l:.235,R0:.76,talo:1,rb:.074,nb:3,lados:10,cada:3,miolo:[8,3],sem:71};G.arbusto=faz(o);G.arbustoL=G.arbustoX=faz({...o,lados:6,l:.25,meio:1})}
 G.arbustoB=faz({aneis:[[7,.36,1,0],[4,.98,1,.5]],nf:5,c:.44,l:.29,R0:.70,talo:0,rb:.09,nb:2,lados:8,cada:2,miolo:[8,3],sem:73});
 // Alta: folha curva de doze lados com nervura (aFo: ao longo, de lado, sorteio), galho com nó, bagas em pontos diferentes de maduras, cada uma no seu cabinho
 const real=({aneis,nf,c,l,R0,sem})=>{const k=sorteio(sem),G_=[],US=[0,.12,.46,.86,1],WS=[0,.30,.5,.31,0],cB=new T.Color(),cP=new T.Color(),cQ=new T.Color();let ib=0;
  const folha=(S_,p,c_,l_,base,ponta,cai,rn)=>{X.crossVectors(D,O_).normalize();N.crossVectors(X,D).normalize();cB.set(base);cP.set(ponta);const v=US.map((u,i)=>[-1,0,1].map(s=>{const w=WS[i]*l_*s,al=Math.sin(u*PI)*.07*c_-cai*u*u*c_+abs(s)*WS[i]*l_*.42,on=s?sin(u*9+rn*40)*.018*c_:0,q=[p[0]+D.x*u*c_+X.x*w+N.x*(al+on),p[1]+D.y*u*c_+X.y*w+N.y*(al+on),p[2]+D.z*u*c_+X.z*w+N.z*(al+on)];
    W.copy(N).addScaledVector(X,-s*.62).addScaledVector(D,cai*1.7*u-.2*cos(u*PI)).normalize().multiplyScalar(.72);const h=hypot(q[0],q[1]+.12,q[2])||1;W.x+=q[0]/h*.45;W.y+=(q[1]+.12)/h*.45;W.z+=q[2]/h*.45;W.normalize();cQ.copy(cB).lerp(cP,min(1,.04+pow(u,1.35)*1.1)).multiplyScalar(s?1.03:.96);return[q,W.toArray(),cQ.toArray(),[u+.001,s,rn]]}));
   const t3=(...L_)=>{for(const[i,j]of L_){const e=v[i][j];S_.p.push(...e[0]);S_.n.push(...e[1]);S_.c.push(...e[2]);S_.f.push(...e[3])}};
   for(const j of[0,1]){t3([0,1],[1,j+1],[1,j]);for(let i=1;i<3;i++){t3([i,j],[i,j+1],[i+1,j+1]);t3([i,j],[i+1,j+1],[i+1,j])}t3([3,j],[3,j+1],[4,1])}};
  for(const[n,el,L_,a0]of aneis)for(let r=0;r<n;r++){const az=a0+r/n*2*PI+(k()-.5)*.3,e=el+(k()-.5)*.14,L=L_*(.92+k()*.16),h=cos(e)*L*R0,y=.06+sin(e)*L*R0*.94,p=[cos(az)*h,y,sin(az)*h],S_={p:[],n:[],c:[],f:[]},tem=ib++%3==0,sol=ss(.10,.84,y);
   O_.set(p[0],p[1]-.02,p[2]).normalize();A_.set(-sin(az),0,cos(az));B_.crossVectors(O_,A_).normalize();
   const cor=m=>{const q=clamp(sol*.78+(k()-.5)*.5+m,0,1),velha=k()<.022;return velha?['#7d7a2c','#c9b23c']:['#'+cJ_.set('#1c5a2c').lerp(cK_.set('#3f8430'),q).getHexString(),'#'+cJ_.set('#2f8040').lerp(cK_.set('#78b83e'),q).getHexString()]};
   const a1=k()*6;for(let i=0;i<nf;i++){const a=a1+i*2.2,fora=i/(nf-1),q=c*(1.05-.42*fora)*(.85+k()*.3),dp=.02+.05*(1-fora);D.copy(A_).multiplyScalar(cos(a)).addScaledVector(B_,sin(a)).addScaledVector(O_,.30+fora*1.05).normalize();D.y-=.62*(1-fora)*(1-.75*max(0,O_.y));D.normalize();const o=[p[0]-O_.x*dp,p[1]-O_.y*dp,p[2]-O_.z*dp];D.y=max(D.y,(.03-o[1])/q+.2);D.normalize();folha(S_,o,q,l*(1.02-.3*fora)*(.88+k()*.24),...cor(fora*.52-.26+(k()-.5)*.16),.18+k()*.2,k())}
   const g=new T.BufferGeometry();for(const[at,q]of[['position',S_.p],['normal',S_.n],['color',S_.c]])g.setAttribute(at,new T.Float32BufferAttribute(q,3));g.setAttribute('aG',new T.Float32BufferAttribute(new Float32Array(S_.p.length/3),1));if(S_.p.length)G_.push([g,p,null,S_.f]);
   const ts=[];if(r%2==0)ts.push(P(galho([[cos(az)*.05,-.05,sin(az)*.05,.034],[cos(az)*h*.5+.02,y*.42,sin(az)*h*.5,.024],[...p,.010]],4),'#6f4f31',[0,0,0],[0,0,0],1,.09,{b:[-.02,.45,'#3f2c1a']}));
   if(tem){const bs=[],bg=[],nb=3+(k()<.35?1:0);for(let i=0;i<nb;i++){const a=i/nb*2*PI+az+k()*.4,R_=.062+k()*.014,ra=.074,x=['x','y','z'].map((q,m)=>p[m]+(A_[q]*cos(a)+B_[q]*sin(a))*ra+O_[q]*(.105+k()*.03)),F=[],g=new T.BufferGeometry();x[1]-=.012;for(let j=0;j<14;j++){F.push(...x,...x,...x);const t=j/14*2*PI,u=(j+1)/14*2*PI;bg.push(0,0,R_,cos(t),sin(t),R_,cos(u),sin(u),R_)}g.setAttribute('position',new T.Float32BufferAttribute(F,3));bs.push(P(g,['#d5142a','#e8232f','#b80f26','#ef4a2c'][floor(k()*4)],[0,0,0],[0,0,0],1,0));ts.push(P(galho([[...p,.007],[(p[0]+x[0])/2+O_.x*.03,(p[1]+x[1])/2+O_.y*.05,(p[2]+x[2])/2+O_.z*.03,.006],[...x,.006]],3),'#6b8f3a',[0,0,0],[0,0,0],1,.05))}G_.push([junta(bs),p,bg])}
   if(ts.length)G_.push([junta(ts),p,null])}
  {const g=new T.SphereGeometry(1,9,4,0,2*PI,0,PI*.56).scale(R0*.76,R0*.66,R0*.76);G_.push([junta([P(g,'#1f5a30',[0,.02,0],[0,.3,0],1,0,{n:[0,-.1,0,.95],b:[-.05,.6,'#123a20']})]),[0,-1,0],null])}
  return une(G_)};
 G.arbustoA=real({aneis:[[11,.12,1.05,0],[10,.46,1.03,.3],[8,.82,1,.1],[5,1.16,.98,.4],[1,1.5,.97,0]],nf:6,c:.37,l:.255,R0:.78,sem:77});
 // na Alta, de perto o realista e de longe o da Média
 {const g=G.arbustoLA=G.arbustoXA=G.arbusto.clone(),p=g.attributes.position.array,c=g.attributes.color.array;for(let i=0;i<c.length;i+=3){if(c[i]>c[i+1]*1.6)continue;const q=lerp(.50,.86,ss(.08,.9,p[i+1]));c[i]*=q;c[i+1]*=q;c[i+2]*=q}}   // escurecido por baixo, para a troca não aparecer
 // a sombra usa o simples, um pouco menor, para não riscar as folhas
 G.arbustoLB=G.arbustoXB=G.arbustoB;G.arbustoS=G.arbustoB.clone().scale(.88,.88,.88)}
// coqueiro: a Leve fica com o de nove folhas; a Média ganha treze, em três alturas
G.palmaB=G.palma;{const ps=[];let x=0,y=0;const N=7;for(let i=0;i<N;i++){const nx=1.25*pow((i+1)/N,2),h=.82;ps.push(P(tubo(.135-.008*i,(i?.205:.27)-.01*i,h+.08,7),i%2?'#a3805a':'#b8956a',[(x+nx)/2,y+h/2,0],[0,0,-atan2(nx-x,h)],1,.06,{b:[-.2,1.6,'#6d4a2c']}));x=nx;y+=h}
 for(let i=0;i<13;i++){const q=i<4?.42:i<9?.06:-.26,L=(i<4?2.5:3)+(i%3)*.2;ps.push(P(folha(L,.6),i<4?'#8ccb4c':['#5cae3e','#4b9d3c','#6fbb45'][i%3],[x,y+.02,0],[0,i*2.39996+.2,q+(i%2)*.1],1,.08,{c:1,n:[x,y-2.6,0,.5],b:[0,1,'#1f6a37'],f:(a,b,c)=>hypot(a-x,c)/2.3}))}
 for(const a of[.6,3.5])ps.push(P(ico3(.24,0),'#7d5433',[x+.27*cos(a),y-.42,.27*sin(a)],[0,a,0],[1,1.15,1],.08));G.palma=junta(ps)}
/* ───────── árvores realistas da Alta: tronco com casca em relevo, ramos com folhas desenhadas em textura e folhas de coqueiro com folíolos. aUv: onde ler a textura e o tipo (1 ramo, 2 folha de coqueiro, 3 casca, 4 tronco de coqueiro) ───────── */
{const nova=()=>({p:[],n:[],c:[],u:[]}),A_=V(),B_=V(),D=V(),X=V(),N=V(),O_=V(),Q=V(),cA=new T.Color(),cB=new T.Color();
 const fecha=S_=>{const g=new T.BufferGeometry();for(const[at,q,t]of[['position',S_.p,3],['normal',S_.n,3],['color',S_.c,3],['aUv',S_.u,3]])g.setAttribute(at,new T.Float32BufferAttribute(q,t));g.setAttribute('aG',new T.Float32BufferAttribute(new Float32Array(S_.p.length/3),1));return g};
 const tri=(S_,...l)=>{for(const v of l){S_.p.push(...v[0]);S_.n.push(...v[1]);S_.c.push(...v[2]);S_.u.push(...v[3])}};
 const poe=(S_,g)=>{const a=g.attributes,n=a.position.count;for(const v of a.position.array)S_.p.push(v);for(const v of a.normal.array)S_.n.push(v);for(const v of a.color.array)S_.c.push(v);for(let i=0;i<n*3;i++)S_.u.push(0)};
 // tubo com casca. pts: [x,y,z,raio]; cor em função da altura; onda: engrossa em alguns lados
 const casca=(S_,pts,n,tipo,cor,onda=null,v0=0)=>{let d=v0;const R_=pts.map(([x,y,z,r],i)=>{const a=pts[max(0,i-1)],b=pts[min(pts.length-1,i+1)];if(i)d+=hypot(x-pts[i-1][0],y-pts[i-1][1],z-pts[i-1][2]);D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();A_.set(0,0,1).addScaledVector(D,-D.z);if(A_.lengthSq()<.02)A_.set(1,0,0).addScaledVector(D,-D.x);A_.normalize();B_.crossVectors(D,A_);const c=cor(y,i/(pts.length-1));
   return Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI,q=onda?onda(t,y):1,e=[A_.x*cos(t)+B_.x*sin(t),A_.y*cos(t)+B_.y*sin(t),A_.z*cos(t)+B_.z*sin(t)];return[[x+e[0]*r*q,y+e[1]*r*q,z+e[2]*r*q],e,c,[j/n,d,tipo]]})});
  for(let i=0;i<R_.length-1;i++)for(let j=0;j<n;j++){tri(S_,R_[i][j],R_[i][j+1],R_[i+1][j+1]);tri(S_,R_[i][j],R_[i+1][j+1],R_[i+1][j])}};
 const mist=(a,b,k,m=1)=>cA.set(a).lerp(cB.set(b),clamp(k,0,1)).multiplyScalar(m).toArray();
 // lg: o modelo de longe sai da mesma conta e do mesmo sorteio, só com menos pontos. Assim a troca não aparece
 for(const lg of[0,1,2]){
 /* árvore da mata */
 {const S_=nova(),k=sorteio(911),TF=[[0,3.62,0,1.3],[1.12,3.2,.4,1.02],[-1.08,3.26,-.38,1.04],[.1,3.12,1.08,.9],[-.1,3.2,-1.08,.88],[.28,4.45,.08,.98],[-.64,4.02,.6,.74],[.72,4.0,-.62,.7]],cor=(y,f)=>mist('#54402e','#8d7355',ss(-.2,1.6,y)-.2*f);
  casca(S_,[[0,-.3,0,.40],[.02,.02,.01,.325],[.04,.35,.02,.262],[.05,.8,.03,.232],[-.03,1.25,.05,.212],[-.06,1.7,.06,.195],[0,2.2,.03,.17],[.05,2.7,0,.142],[.1,3.3,0,.10],[.13,3.9,0,.05]].filter((q,i)=>lg>1?i==0||i==3||i==8:!lg||i%2==0||i==1||i==9),[11,6,4][lg],3,cor,(t,y)=>1+.24*Math.exp(-max(0,y+.1)*3.2)*cos(t*5+.6)+.05*sin(t*3+y*2.4));
  for(let i=0;i<5;i++){const a=i/5*2*PI+.52+(k()-.5)*.3,c=cos(a),s=sin(a),L=.62+k()*.25;if(lg<2)casca(S_,[[c*.16,.34,s*.16,.12],[c*.36,.12,s*.36,.10],[c*(L*.8),.0,s*(L*.8),.065],[c*(L+.25),-.12,s*(L+.25),.02]].filter((q,i)=>!lg||i!=1),lg?3:6,3,cor)}
  // um galho para cada tufo
  TF.forEach(([x,y,z,r],i)=>{const y0=[2.5,1.75,1.95,2.1,1.85,3.1,2.7,2.55][i],t=y0/3.9,bx=.1*t,q=.5+k()*.2;if(!i)return;casca(S_,[[bx,y0,0,.095-.012*(y0-1.7)],[x*.32+bx*.5,y0+(y-y0)*.34,z*.32,.066],[x*q+.03,y0+(y-y0)*.66,z*q-.03,.046],[x*.86,y-.12,z*.86,.026]].filter((q,i)=>lg>1?i==0||i==3:!lg||i!=1),lg?3:6,3,(h,f)=>mist('#6d5640','#93795a',.3+f*.7));
   for(const s of[-1,1]){const a=Math.atan2(z,x)+s*(.7+k()*.4);if(!lg)casca(S_,[[x*.55,y0+(y-y0)*.62,z*.55,.034],[x*.62+cos(a)*r*.4,y0+(y-y0)*.8,z*.62+sin(a)*r*.4,.02],[x*.66+cos(a)*r*.75,y+.05,z*.66+sin(a)*r*.75,.008]],4,3,()=>mist('#7a6148','#93795a',.6))}});
  // ramos: cada cartão é um ramo com umas quinze folhas, dobrado no meio e caindo na ponta
  const CT=[];for(const[x,y,z,r]of TF){const n=round(r*r*(lg>1?9:25)),a0=k()*6;for(let i=0;i<n;i++){const v=1-1.86*(i+.5)/n,a=a0+i*2.39996,h=Math.sqrt(max(0,1-v*v));O_.set(cos(a)*h,v,sin(a)*h);const q=.40+k()*.26,p=[x+O_.x*r*q,y+O_.y*r*q*.84,z+O_.z*r*q];if(TF.some(o=>o[0]!=x&&hypot(x+O_.x*r-o[0],(y+O_.y*r*.84-o[1])*1.15,z+O_.z*r-o[2])<o[3]*.62))continue;
    D.set(k()-.5,k()-.5,k()-.5).multiplyScalar(1.1).addScaledVector(O_,1);D.y-=.30*(1-max(0,O_.y));D.normalize();Q.copy(O_).multiplyScalar(.7);Q.y+=.75;X.crossVectors(D,Q);if(X.lengthSq()<.02)X.set(1,0,0);X.normalize().multiplyScalar(k()<.5?-1:1);N.crossVectors(X,D);if(N.dot(Q)<0)N.negate();
    const L=(.70+k()*.30)*(lg>1?1.42:1),w=L*(.54+k()*.08)*(lg>1?1.12:1),fr=ss(2.3,4.9,p[1]+D.y*L),lu=clamp(.18+fr*.62+(k()-.5)*.42,0,1),pt=(u,s,dn)=>{const l=[p[0]+D.x*L*u+X.x*w*s-N.x*dn,p[1]+D.y*L*u+X.y*w*s-N.y*dn,p[2]+D.z*L*u+X.z*w*s-N.z*dn];Q.set(l[0]*.8,l[1]-2.7,l[2]*.8).normalize().multiplyScalar(.75).addScaledVector(N,.42).addScaledVector(X,s*.18).normalize();return[l,Q.toArray(),mist('#2b6a30','#8cc64a',lu,.55+.5*u),[.5+s*.48,.015+u*.97,1]]},
    a1=pt(0,-1,.05),b1=pt(0,0,0),c1=pt(0,1,.05),a2=pt(1,-1,.20),b2=pt(1,0,.11),c2=pt(1,1,.20);CT.push([hypot(b2[0][0],b2[0][1]-3.4,b2[0][2]),...(lg?[a1,c1,c2,a1,c2,a2]:[a1,b1,b2,a1,b2,a2,b1,c1,c2,b1,c2,b2])])}}CT.sort((a,b)=>b[0]-a[0]);for(const[,...v]of CT)tri(S_,...v);
  // miolo: fecha a copa por dentro; vem por último, para as folhas da frente esconderem sem custo; leva folhas pintadas (tipo 5), para parecer folhagem na sombra
  TF.forEach(([x,y,z,r],i)=>{const u0=S_.u.length;poe(S_,junta([P(lg>1?new T.OctahedronGeometry(r*.52,0):ico3(r*(lg?.43:.40),lg?0:1),'#4f9a48',[x,y,z],[i,i*2,0],[1,.8,1],.06,{n:[0,3,0,.8],b:[2.5,4.8,'#3a7a3c']})]));
   for(let q=u0;q<S_.u.length;q+=9){const a=[0,3,6].map(e=>[S_.p[q+e]-x,S_.p[q+e+1]-y,S_.p[q+e+2]-z]),m=[0,1,2].map(e=>abs(a[0][e]+a[1][e]+a[2][e])),e=m.indexOf(max(...m)),A=(e+1)%3,B=(e+2)%3;a.forEach((v,w)=>{S_.u[q+w*3]=v[A]*1.7+.5+i*.37;S_.u[q+w*3+1]=v[B]*1.7+.5+i*.61;S_.u[q+w*3+2]=5})}});
  G[['arvoreA','arvoreLA','arvoreXA'][lg]]=fecha(S_)}
 /* coqueiro: mesma curva e mesma coroa do outro, para os cocos caírem no lugar certo */
 {const S_=nova(),k=sorteio(417),CX=1.25,CY=5.74,M=15,tr=[];for(let i=0;i<=M;i++){const t=i/M;tr.push([CX*t*t,CY*t-(i?0:.3),0,.142+.125*Math.exp(-t*8)+.018*(1-t)+(t>.9?.03*ss(.9,1,t):0)])}
  casca(S_,tr.filter((q,i)=>lg>1?i==0||i==2||i==8||i==M:!lg||i<2||i%3==0),[11,6,4][lg],4,(y,f)=>mist('#6b5a47','#ab9676',ss(-.2,1.4,y),1-.25*ss(.86,1,f)),(t,y)=>1+.10*Math.exp(-max(0,y)*4)*cos(t*7));
  // bainhas e fibra na coroa
  if(lg<2)poe(S_,junta(Array.from({length:7},(_,i)=>{const a=i*.9+.3,c=cos(a),s=sin(a);return P(galho([[CX+c*.10,CY-.42,s*.10,.10],[CX+c*.17,CY-.12,s*.17,.075],[CX+c*.24,CY+.16,s*.24,.012]].filter((q,i)=>!lg||i!=1),lg?3:5),['#8a6a42','#75582f','#9b7d4c'][i%3],[0,0,0],[0,0,0],1,.12,{b:[CY-.5,CY+.1,'#4b371f']})})));
  // folha: nervura que verga com o peso e folíolos caídos dos dois lados. e0: ângulo na saída; verga: quanto cai até a ponta; aba: quanto os folíolos pendem
  const fronde=(az,e0,L,verga,aba,c0,c1,gira)=>{const NS=8,c=cos(az),s=sin(az);let r=.08,y=CY+.02,an=e0;const E=[];for(let i=0;i<=NS;i++){const t=i/NS;if(i){an=e0-verga*pow((i-.5)/NS,1.25);r+=cos(an)*L/NS;y+=sin(an)*L/NS}const af=i?e0-verga*pow(t,1.25):e0,fw=[cos(af)*c,sin(af),cos(af)*s],up=[-sin(af)*c,cos(af),-sin(af)*s],sd=[-s,0,c],w=L*.30*pow(sin(PI*(.12+.80*pow(t,.85))),.7)*(t<.1?.12:1)*(1-.8*ss(.72,1,t)),ab=aba*(.75+.5*t),cw=mist(c0,c1,.15+.8*t+(k()-.5)*.1,.55+.5*ss(0,.3,t));
    E.push([-1,-.5,0,.5,1].map(q=>{const m=abs(q),z=Math.sign(q),ca=ab*(m>.6?1:.62),ho=w*m*cos(ca)*z,ba=-w*m*sin(ca)+gira*w*q*.4,l=[CX+c*r+sd[0]*ho+up[0]*ba,y+sd[1]*ho+up[1]*ba,s*r+sd[2]*ho+up[2]*ba];N.set(up[0]+sd[0]*z*sin(ca)*.8,up[1],up[2]+sd[2]*z*sin(ca)*.8).normalize().multiplyScalar(.7);Q.set(l[0]-CX,l[1]-CY+1.7,l[2]).normalize();N.addScaledVector(Q,.45).normalize();return[l,N.toArray(),cw,[clamp(.01+t*.98,0,1),.012+m*.975,2]]}))}
   {const u=[1,2,4][lg],h=lg?2:1;for(let i=0;i<NS;i+=u)for(let j=0;j<4;j+=h){const a=E[i][j],b=E[i][j+h],d=E[i+u][j+h],e=E[i+u][j];tri(S_,a,b,d);tri(S_,a,d,e)}}if(lg)return;
   // talo grosso perto da coroa
   const pz=E.slice(0,4).map((q,i)=>[q[2][0][0],q[2][0][1]-.012,q[2][0][2],[.045,.034,.024,.012][i]]);poe(S_,junta([P(galho(pz,3),c1==c0?'#8d6f43':'#b9b85a',[0,0,0],[0,0,0],1,.05)]))};
  const NF=17;for(let i=0;i<NF;i++){const t=i/(NF-1);fronde(i*2.39996+.3+(k()-.5)*.2,1.18-1.26*t+(k()-.5)*.12,2.75+.55*sin(PI*min(1,t+.25))+(k()-.5)*.25,1.15+.55*t+(k()-.5)*.2,.48+.62*t,['#86b946','#5f9d3a','#4c8a34'][min(2,floor(t*3))],['#a4cf58','#7fba48','#76a53d'][min(2,floor(t*3))],(k()-.5)*.8)}
  // folhas secas penduradas
  for(const[a,e,l]of[[2.1,-1.0,2.0],[5.1,-1.1,1.8]])fronde(a,e,l,.55,1.15,'#a5814c','#a5814c',.3);
  G[['palmaA','palmaLA','palmaXA'][lg]]=fecha(S_)}}}
/* ───────── modelos de longe (L: na mesma ilha, X: ilha do outro lado do mar): mesma forma, mesmas folhas e mesmas cores do de perto, só com menos pontos. Assim ninguém vê a troca ───────── */
{const X=1.25,Y=5.74,fo=(L,a,q,cor,N,w=.6)=>P(folha(L,w,N),cor,[X,Y+.02,0],[0,a,q],1,.08,{c:1,n:[X,Y-2.6,0,.5],b:[0,1,'#1f6a37'],f:(a,b,c)=>hypot(a-X,c)/2.3}),
 cq=(n,cor)=>P(galho((n>3?[[0,-.2,0,.25],[.14,1.9,0,.18],[.6,3.95,0,.145],[X,Y,0,.115]]:[[0,-.2,0,.23],[.42,3.3,0,.16],[X,Y,0,.12]]),n),cor,[0,0,0],[0,0,0],1,.06,{b:[-.2,1.6,'#6d4a2c']}),
 f13=(N,w)=>Array.from({length:13},(_,i)=>fo((i<4?2.5:3)+(i%3)*.2,i*2.39996+.2,(i<4?.42:i<9?.06:-.26)+(i%2)*.1,i<4?'#8ccb4c':['#5cae3e','#4b9d3c','#6fbb45'][i%3],N,w)),
 f9=(N,w)=>Array.from({length:9},(_,i)=>fo(2.8+(i%3)*.3,i*2*PI/9+.2,(i%2)*.24-.02,['#5cae3e','#46993a','#74c047'][i%3],N,w));
 G.palmaLB=G.palmaL;G.palmaXB=junta([cq(3,'#b38658'),...f9(2,.46)]);
 G.palmaL=junta([cq(5,'#ae8b62'),...f13(4,.62),...[.6,3.5].map(a=>P(new T.OctahedronGeometry(.27,0),'#7d5433',[X+.27*cos(a),Y-.42,.27*sin(a)],[0,a,0],[1,1.15,1],.08))]);
 G.palmaX=junta([cq(3,'#ae8b62'),...f13(2,.46)]);
 // pinheiro: os mesmos cinco andares, cada um com a sua neve
 const pin=(v,n,tr)=>junta([tr>3?P(galho([[0,-.25,0,.3],[.02,.5,0,.2],[0,1.7,0,.14]],tr),'#7a553a',[0,0,0],[0,0,0],1,.08,{b:[-.1,1.2,'#47301f']}):P(cil(.15,.27,1.6,3),'#6f4d35',[0,.6,0]),...(tr>3?[P(saiaP(.75,.34,3,.3),'#ffffff',[0,.1,0],[0,0,0],1,.02,{b:[-.1,.2,'#c3dcee']})]:[]),...[0,1,2,3,4].flatMap(i=>{const y=1.5+i*.76,r=1.52-i*.27,x=(i%2?.05:-.04)*i*.5;
  return[P(saiaP(r,1.42-i*.04,i>3?min(v,4):v,i*.7),i%2?'#3a8a72':'#2f7a66',[x,y,0],[.03*(i%3-1),0,.04*(i%2?1:-1)],1,.07,{n:[0,y-1.3,0,.4],b:[y-.75,y+.55,i<2?'#174840':'#1c5449']}),P(saiaP(r*(i>3?.86:.8),i>3?.92:.78,n,i*.7+.25),'#ffffff',[x,y+(i>3?.3:.36),0],[.05*(i%3-1),0,.05*(i%2?1:-1)],1,.02,{n:[0,y-1.2,0,.55],b:[y-.12,y+.45,'#bcd8ec']})]})]);
 G.pinheiroL=pin(6,5,4);G.pinheiroX=pin(4,4,3);
 // árvore queimada: o mesmo tronco torto e os mesmos galhos
 G.secaL=G.secaX=junta([P(galho([[0,-.25,0,.4],[.12,.8,.06,.22],[-.12,1.8,-.06,.165],[.16,2.8,.1,.11],[.05,3.75,.02,.03]],4),'#40332f',[0,0,0],[0,0,0],1,.12,{b:[-.1,2.6,'#1f1817']}),...[[[-.08,1.7,-.05,.1],[.55,2.25,-.15,.065],[.75,3.0,-.05,.02]],[[-.02,2.1,-.02,.09],[-.62,2.5,.2,.06],[-1.0,2.45,.42,.045],[-1.15,3.05,.5,.012]],[[.14,2.75,.08,.07],[-.1,3.2,-.42,.045],[.05,3.65,-.62,.01]]].map((q,i)=>P(galho(q,3),i==1?'#382c2a':'#473a36'))])}
// três versões de cada coisa: B é a da Leve, sem letra é a da Média, A é a da Alta. Quando falta uma, vale a da Média
/* minérios em três versões: rocha com faixas de ferrugem e nódulos (ferro), quartzo com veio e pepitas (ouro) e lascas de vidro negro (obsidiana). O último número de P (g) é o quanto a face brilha no sol */
{const mi=(b,k,pt)=>({b:[-.06,1,b],...(k?{f:k}:{}),...(pt?{g:pt}:{})}),
 // lasca: prisma torto que afina e termina cortado de viés
 lasca=(r,h,n,sem,inc=.5)=>{const k=sorteio(sem),R=Array.from({length:n},(_,i)=>{const a=(i+(k()-.5)*.5)/n*2*PI,q=r*(.75+k()*.5);return[cos(a)*q,sin(a)*q]}),p=[],A=R.map(([x,z])=>[x,-.3,z]),B=R.map(([x,z])=>[x*.86,h*(.55+.10*k()),z*.86]),C=R.map(([x,z],i)=>[x*.30+r*.12,h*(.93+inc*.14*(x/r)),z*.30]),m=[r*.12,h*(1+inc*.02),0],t=(...q)=>{for(const v of q)p.push(...v)};for(let i=0;i<n;i++){const j=(i+1)%n;t(A[i],B[i],B[j],A[i],B[j],A[j],B[i],C[i],C[j],B[i],C[j],B[j],C[i],m,C[j])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g},
 // lugar na pele da rocha: sai do meio no rumo (a: volta, e: altura) e para na última face que encontra
 pele=g=>{const p=g.attributes.position.array;return(a,e,f=1)=>{const d=[cos(a)*cos(e),sin(e),sin(a)*cos(e)],o=[0,.28,0];let m=0;for(let i=0;i<p.length;i+=9){const A=[p[i]-o[0],p[i+1]-o[1],p[i+2]-o[2]],u=[p[i+3]-p[i],p[i+4]-p[i+1],p[i+5]-p[i+2]],v=[p[i+6]-p[i],p[i+7]-p[i+1],p[i+8]-p[i+2]],h=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]],D=u[0]*h[0]+u[1]*h[1]+u[2]*h[2];if(abs(D)<1e-9)continue;const s=-(A[0]*h[0]+A[1]*h[1]+A[2]*h[2])/D;if(s<0||s>1)continue;const q=[-A[1]*u[2]+A[2]*u[1],-A[2]*u[0]+A[0]*u[2],-A[0]*u[1]+A[1]*u[0]],w=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/D;if(w<0||s+w>1)continue;m=max(m,(v[0]*q[0]+v[1]*q[1]+v[2]*q[2])/D)}return[0,1,2].map(i=>o[i]+d[i]*m*f)}},
 monta=(tipo,q)=>{const D=[1,2,4][q],D2=[0,1,2][q],j=[.09,.06,.035][q],k=sorteio(tipo.length*37+5),ps=[];let R1,na;
  if(tipo=='ferro'){const fa=(x,y,z)=>ss(.30,.62,.5+.5*sin(y*11+x*2.2-z*1.6+ruido(x*3,z*3+y)*3.4))*.92+.08;
   R1=rochedo(1.0,[1.12,.86,1],.32,17,D,9);na=pele(R1);ps.push(P(R1,'#9b9287',[0,0,0],[0,0,0],1,j,mi('#7c4a30',fa)),P(rochedo(.52,[1,.95,1.05],.16,23,D2,5),'#8f867b',[-.80,0,.44],[0,1,0],1,j,mi('#6f4530',fa)),P(rochedo(.34,[1.1,.85,1],.09,79,max(0,D2-1),4),'#8b8278',[.86,0,.58],[0,2,0],1,j,mi('#5c4336')));
   // nódulos: cachos de bolotas de ferro, com a casca enferrujada
   for(const[a,e,r]of[[.55,.28,.25],[1.75,.92,.17],[2.55,.30,.21],[-.7,.62,.20],[3.7,.55,.23],[4.8,.25,.20],[1.45,.02,.15]])for(let i=0;i<[1,2,5][q];i++){const w=i?(.62-.07*i):1,p=na(a+(i?cos(i*2.1)*.26:0),e+(i?sin(i*2.1)*.24:0),.96),c=['#77706e','#c2683c','#8b8482','#a95530','#6b6462'][(i+10+round(a*3))%5];ps.push(P(ico3(r*w,q>1&&!i?1:0),c,p,[i,a,e],[1,.82,1],.07,{g:c[1]>'9'?.12:.55}))}}
  if(tipo=='ouro'){const veio=(x,y,z)=>{const w=abs(ruido(x*1.9+3,z*1.9+y*2.3)-.5),v=abs(ruido(x*2.6+y*1.7+9,z*2.4-y*1.1+5)-.5);return min(ss(.012,.060,w),ss(.006,.040,v))};
   R1=rochedo(1.0,[1.08,.90,1.02],.32,29,D,8);na=pele(R1);ps.push(P(R1,'#b7b6b0',[0,0,0],[0,0,0],1,j,mi('#e0a02c',veio)),P(rochedo(.52,[1.05,.95,1],.16,31,D2,5),'#a9a8a2',[-.80,0,.42],[0,.3,0],1,j,mi('#d99a2a',veio)),P(rochedo(.34,[1,.9,1.1],.09,97,max(0,D2-1),4),'#a19f98',[.84,0,-.50],[0,1.4,0],1,j,mi('#7e7c76')));
   // pepitas em cachos e pontas de quartzo
   for(const[a,e,r]of[[.7,.50,.20],[1.9,.80,.17],[-.5,.35,.17],[3.3,.45,.18],[4.4,.55,.20],[2.5,.10,.15],[5.4,.90,.16]])for(let i=0;i<[1,2,6][q];i++){const w=i?.40+.35*k():1,p=na(a+(i?cos(i*2.4)*.24:0),e+(i?sin(i*2.4)*.21:0),.97);ps.push(P(ico3(r*w,q>1&&!i?1:0),['#ffd050','#f0ae2c','#ffe184'][i%3],p,[i*2,a,e*3],[1,.72,1],.07,{g:.95}))}
   for(const[a,e,h]of[[1.3,.70,.46],[1.55,.62,.32],[3.9,.75,.40],[-.05,.75,.34]].slice(0,[2,2,4][q])){const p=na(a,e,.86),l=lasca(.085,h,q?6:5,a*10|0,.1);ps.push(P(l,'#f7f3ea',p,[sin(a)*.75*cos(e),a,-cos(a)*.75*cos(e)],1,.05,{g:.45,b:[p[1]-.1,p[1]+h*.7,'#c9c2b4']}))}}
  if(tipo=='obsidiana'){ps.push(P(rochedo(.94,[1.18,.50,1.05],.17,101,min(D,3),8),'#665a70',[0,0,0],[0,.6,0],1,j,mi('#2c2433')),P(rochedo(.42,[1.1,.7,1],.11,103,min(D2,1),4),'#5a5064',[-.86,0,.46],[0,2,0],1,j,mi('#282030')));
   for(const[x,z,r,h,a,b,s]of[[.02,-.04,.33,1.42,.05,-.08,1],[.46,.18,.25,1.06,.20,-.52,2],[-.42,.20,.26,1.14,.28,.46,3],[.10,.50,.22,.86,.66,-.06,4],[-.16,-.48,.24,1.0,-.58,.12,5],[.50,-.36,.20,.80,-.44,-.50,6],[-.62,-.20,.17,.66,-.20,.78,7],[.80,.02,.14,.50,.05,-.95,8],[-.30,.66,.13,.46,.95,.35,9],[.36,.74,.12,.42,1.0,-.35,10]].slice(0,[7,8,10][q])){const c=['#5a4684','#7a60b0','#483a66','#8c72c4'][s%4];ps.push(P(lasca(r,h,q>1?8:q?6:5,s*13,.9),c,[x,.10,z],[a,s*.7,b],1,q?.20:.16,{g:1,b:[.05,1.25,'#1a1326'],f:(X,Y,Z_)=>clamp(ss(.0,1.2,Y)*.65+.5*ruido(X*5+s,Z_*5+Y*3),0,1)}))}
   // lasquinhas soltas em volta
   if(q)for(let i=0;i<[0,3,9][q];i++){const a=i*2.4,r=1.02+.24*k();ps.push(P(lasca(.055,.20,4,i+40,1),i%2?'#7a60b0':'#483a66',[cos(a)*r,.03,sin(a)*r],[1.2,a,.5],1,.1,{g:1}))}}
  return junta(ps)};
 for(const t of['ferro','ouro','obsidiana']){G[t+'B']=monta(t,0);G[t]=monta(t,1);G[t+'A']=monta(t,2)}}
const modelo=t=>G[t+['B','','A'][QL]]||G[t];
function trocaModelos(){for(const I of ISL)for(const l of[I.alta,I.med,I.peq])for(const m of l){const t=m.userData.tipo;if(!G[t+'B']&&!G[t+'A'])continue;m.geometry=modelo(t);if(ALTAS.includes(t)){const b=mAlta(t);matAlta(m,I.furo?FURA.get(b):b)}const f=m.userData.V.longe;if(f){f.geometry=modelo(t+(I.longe?'X':'L'));if(ALTAS.includes(t))matLonge(f,mAlta(t))}}}
const ALTAS=['palma','arvore','pinheiro','seca'],PEDRAS=['rocha','negra','cristal','ferro','ouro','obsidiana'],doChaoP=n=>!!TIPOS[n.tipo].mao;
const vA=V(),vB=V(),qA=new T.Quaternion(),qB=new T.Quaternion();
function mat4(x,y,z,ry,e,tx=0,tz=0){qA.setFromEuler(EU.set(0,ry,0));if(tx||tz)qA.premultiply(qB.setFromEuler(EU.set(tx,0,tz)));return M4.compose(vA.set(x,y,z),qA,vB.set(e,e,e))}
function poe(o){finca(o.m,o.i,mat4(o.lx,o.y,o.lz,o.ry,o.s*o.k||1e-4,o.tx,o.tz),o.lx,o.y,o.lz,o.s,o.k>.01)}
/* cachos de coco: uma chamada só, para os coqueiros perto de quem joga; de longe fica um cacho simples */
const NCOC=48,mCoc=new T.InstancedMesh(G.cocos,mT,NCOC);let iCoc=null;mCoc.matrixAutoUpdate=false;mCoc.frustumCulled=false;mCoc.receiveShadow=true;for(let i=0;i<NCOC;i++)mCoc.setColorAt(i,cJ.set('#ffffff'));mCoc.count=0;
function soltaCocos(){mCoc.count=0;if(iCoc){iCoc.g.remove(mCoc);iCoc=null}}
function cocos(x,z){let I=null,md=50;for(const q of ISL)if(q.palmas.length){const d=hypot(x-q.x,z-q.z)-q.m.r;if(d<md){md=d;I=q}}
 if(I!==iCoc){soltaCocos();if(I){I.g.add(mCoc);iCoc=I;I.palmas[0].m.userData.V.suja=true}}if(I)mCoc.matrixWorld.copy(I.g.matrixWorld)}
/* ───────── o que entra no quadro: em cada ilha só são desenhadas as plantas que a câmera vê. As de longe usam o modelo simples e a sombra tem uma lista própria, também com modelos simples ───────── */
// altura do meio e raio de cada planta com tamanho 1
const RAIO_P={palma:[3.2,3.7],arvore:[2.6,3.2],pinheiro:[2.6,2.9],seca:[2,2],rocha:[.4,1.6],negra:[.7,1.6],cristal:[1,1.5],ferro:[.5,1.4],ouro:[.5,1.4],obsidiana:[.6,1.4],arbusto:[.4,1.05]},SOMB={palma:'palmaS',arvore:'arvoreS',pinheiro:'pinheiroS',arbusto:'arbustoS'};
function instancia(I,tipo,n,mat,grupo,som){
 const novo=(g,c)=>{const m=new T.InstancedMesh(g,mat,n);m.matrixAutoUpdate=false;m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.instanceColor=c||new T.InstancedBufferAttribute(new Float32Array(n*3),3);if(!c)m.instanceColor.setUsage(T.DynamicDrawUsage);return m},m=novo(modelo(tipo));
 if(grupo=='peq')m.layers.set(1);m.userData.enf=!som;m.userData.tipo=tipo;m.receiveShadow=true;const V_=m.userData.V={n,M:new Float32Array(n*16),C:new Float32Array(n*3),P:new Float32Array(n*4),K:new Uint8Array(n),N:new Uint8Array(n),B:tipo=='arbusto'?new Float32Array(n*4):null,L:null,longe:null,som:null,pre:null,cs:0,suja:true};
 if(ALTAS.includes(tipo)){const p=V_.pre=novo(m.geometry,m.instanceColor);p.instanceMatrix=m.instanceMatrix;p.renderOrder=-1;m.add(p);matAlta(m,mat)}
 if(ALTAS.includes(tipo)||tipo=='arbusto'||tipo=='capim'&&QL||tipo=='samambaia'&&QL>1){const f=V_.longe=novo(modelo(tipo+'L'));f.receiveShadow=true;matLonge(f,mat);m.add(f)}
 // esta cópia só aparece na passada da sombra: na imagem ela tem zero plantas
 if(som){const s=V_.som=novo(G[SOMB[tipo]||tipo],m.instanceColor);s.castShadow=true;s.customDepthMaterial=mProf;s.onBeforeShadow=()=>{s.count=V_.cs};s.onBeforeRender=()=>{s.count=0};m.add(s)}
 I[grupo].push(m);I.g.add(m);return m}
// guarda a posição de uma planta; e: tamanho, viva: se aparece
function finca(m,i,M,x,y,z,e,viva){const V_=m.userData.V,r=RAIO_P[m.userData.tipo]||[.3,1];M.toArray(V_.M,i*16);V_.P[i*4]=x;V_.P[i*4+1]=y+r[0]*e;V_.P[i*4+2]=z;V_.P[i*4+3]=r[1]*e;V_.K[i]=viva?1:0;V_.suja=true;if(V_.som)V_.B?SPA.mole=true:SPA.suja=true}
const tinge=(m,i,c)=>{const C=m.userData.V.C;C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b},ENQ={x:1e9,y:0,z:0,f:V(),t:0},eF=V(),eR=V(),eU=V(),eA=V(),eB=V(),eY=V(0,1,0),PT=[];
function manda3(m,n){m.count=n;for(const[a,k]of[[m.instanceMatrix,16],[m.instanceColor,3]]){a.clearUpdateRanges();if(n){a.addUpdateRange(0,n*k);a.needsUpdate=true}}}
// plantas que fazem sombra na área guardada
function listaSombra(){const L=U.uSol.value,ra=AR+1;eA.crossVectors(eY,L).normalize();eB.crossVectors(L,eA);
 for(const I of ISL){const X=I.x-SPA.x,Z=I.z-SPA.z,Y=-I.sink,R_=ra+I.m.r*1.7+8,pe=I.g.visible&&abs(X*eA.x+Z*eA.z)<R_&&abs(X*eB.x+Z*eB.z)<R_;
  for(const l of[I.alta,I.med,I.peq])for(const m of l){const V_=m.userData.V,s=V_&&V_.som;if(!s)continue;let w=0;if(pe&&m.visible){const{P,K,M}=V_,W_=s.instanceMatrix.array;for(let i=0;i<V_.n;i++){if(!K[i])continue;const u=P[i*4]+X,y=P[i*4+1]+Y,v=P[i*4+2]+Z,r=P[i*4+3]+ra,j=i*16;if(abs(u*eA.x+y*eA.y+v*eA.z)<r&&abs(u*eB.x+y*eB.y+v*eB.z)<r){for(let q=0;q<16;q++)W_[w*16+q]=M[j+q];w++}}}
   V_.cs=w;const q=s.instanceMatrix;q.clearUpdateRanges();if(w){q.addUpdateRange(0,w*16);q.needsUpdate=true}}}}
// até onde cada planta é vista; perto desse limite ela vai crescendo do chão, para nada aparecer de repente
const some=m=>{const u=m.userData,t=u.tipo;return !t?150:u.enf?QA.gd:t=='arbusto'?(leve?64:92):t=='graveto'||t=='pedrinha'?(leve?70:95):PEDRAS.includes(t)?170:1e9},miudo=(A,n,f)=>{n*=16;f=f*f*(3-2*f);for(let q=0;q<11;q++)if(q%4<3)A[n+q]*=f};
/* roda antes de desenhar. Só refaz as listas quando a câmera gira ou anda um pouco, com uma folga dos lados para nada aparecer de repente na borda */
function enquadra(tudo=false){
 const man=true,ref=QA.agua==2; cam.getWorldDirection(eF);const c=cam.position,o=VIS?H.g.position:estado=='inicio'?ISL[0]:PL;tudo=tudo||!!VIS;
 const mexeu=tudo||abs(eF.x-ENQ.f.x)+abs(eF.y-ENQ.f.y)+abs(eF.z-ENQ.f.z)>.055||hypot(c.x-ENQ.x,c.z-ENQ.z)>.7||abs(c.y-ENQ.y)>.7||++ENQ.t>40;if(mexeu){ENQ.x=c.x;ENQ.y=c.y;ENQ.z=c.z;ENQ.f.copy(eF);ENQ.t=0}
 eR.crossVectors(eF,eY).normalize();eU.crossVectors(eR,eF);const vw=cam.view&&cam.view.enabled?cam.view:null,t0=Math.tan(cam.fov*PI/360),mv=Math.atan(t0*(1+(vw?2*abs(vw.offsetY)/LH:0))),av=mv+.12,ah=Math.atan(t0*cam.aspect*(1+(vw?2*abs(vw.offsetX)/LW:0)))+.12,tv=Math.tan(av),sv=1/cos(av),th=Math.tan(ah),sh=1/cos(ah),D=QA.perto;
 if(mexeu&&man)MAF.length=0;
 for(const I of ISL){if(!I.g.visible)continue;const Y=-I.sink,X=I.x,Z=I.z;for(const l of[I.alta,I.med,I.peq])for(const m of l){const V_=m.userData.V;if(!V_)continue;if(!m.visible){V_.suja=true;continue}if(!mexeu&&!V_.suja)continue;V_.suja=false;const mn=mexeu&&man&&V_.L;
   const{P,K,N,M,C,longe:F}=V_,A=m.instanceMatrix.array,Ac=m.instanceColor.array,B_=F&&F.instanceMatrix.array,Bc=F&&F.instanceColor.array,gd=some(m),fx=1/(gd*(m.userData.enf?.24:.2)),coc=m.userData.tipo=='palma'&&iCoc===I,Dp=/capim|samam/.test(m.userData.tipo)?(QL>1?MOVEL?8:12:MOVEL?6:9):V_.B?(leve?1e9:QL==2?(MOVEL?18:26):min(20,D*.7)):QL==2&&G[m.userData.tipo+'A']?(MOVEL?12:20):D;let a=0,b=0,k=0;
   for(let i=0;i<V_.n;i++){if(!K[i])continue;const x=P[i*4]+X,y=P[i*4+1]+Y,z=P[i*4+2]+Z,r=P[i*4+3],j=i*16;
    const u=x-c.x,e=y-c.y,v=z-c.z,t=u*eF.x+e*eF.y+v*eF.z,R_=r+.7;if(!tudo&&(t<-R_||abs(u*eR.x+v*eR.z)>t*th+R_*sh||-(u*eU.x+e*eU.y+v*eU.z)>t*tv+R_*sv||!ref&&u*eU.x+e*eU.y+v*eU.z>t*tv+R_*sv))continue;const d=hypot(u,v);if(d>gd)continue;const fa=(gd-d)*fx;if(mn&&d<(QA.som?26:44)&&MAF.length<NMA)MAF.push(V_.L[i]);
    if(!F||d<(N[i]?Dp+2.5:Dp)){N[i]=1;for(let q=0;q<16;q++)A[a*16+q]=M[j+q];if(V_.B){const h=a*16,B4=V_.B,g=i*4;A[h+3]=B4[g];A[h+7]=B4[g+1];A[h+11]=B4[g+2];A[h+15]=1+B4[g+3]}Ac[a*3]=C[i*3];Ac[a*3+1]=C[i*3+1];Ac[a*3+2]=C[i*3+2];if(V_.pre)PT.push(d,i);if(fa<1)miudo(A,a,fa);a++}
    else{N[i]=0;for(let q=0;q<16;q++)B_[b*16+q]=M[j+q];Bc[b*3]=C[i*3];Bc[b*3+1]=C[i*3+1];Bc[b*3+2]=C[i*3+2];if(fa<1)miudo(B_,b,fa);b++}
    if(coc&&k<NCOC&&d<D&&!V_.L[i].cai){for(let q=0;q<16;q++)mCoc.instanceMatrix.array[k*16+q]=M[j+q];k++}}
   // da mais perto para a mais longe: o que fica atrás nem é pintado
   if(V_.pre){if(a>1){const o=[];for(let q=0;q<PT.length;q+=2)o.push(q);o.sort((p,q)=>PT[p]-PT[q]);o.forEach((q,n)=>{const i=PT[q+1];for(let q=0;q<16;q++)A[n*16+q]=M[i*16+q];for(let q=0;q<3;q++)Ac[n*3+q]=C[i*3+q]})}V_.pre.count=a;PT.length=0}
   manda3(m,a);if(F)manda3(F,b);if(coc){mCoc.count=k;mCoc.instanceMatrix.needsUpdate=true}}}manchas()}
function planta(I){
 const por={};for(const p of I.m.plantas)(por[p.tipo]||(por[p.tipo]=[])).push(p);
 for(const tipo in por){const L=por[tipo],al=ALTAS.includes(tipo),pe=PEDRAS.includes(tipo)||!!TIPOS[tipo].mao,m=instancia(I,tipo,L.length,pe?mSI:al?mAlta(tipo):tipo=='arbusto'?mMo:mF,al?'alta':pe?'med':'peq',true);
  L.forEach((p,i)=>{const o={idx:p.idx,tipo,I,m,i,lx:p.x,lz:p.z,x:I.x+p.x,z:I.z+p.z,y:p.y,ry:p.ry,s:p.s,r:p.r,k:1,tx:0,tz:0,hp:TIPOS[tipo].hp,vivo:true};I.nos[p.idx]=o;{const v=varia(p.x,p.z,pe?.16:.3);if(pe&&I.m.b=='gelo')v.multiply(cJ.setRGB(.82,.93,1.08));tinge(m,i,v)}poe(o)});m.userData.V.L=L.map(p=>I.nos[p.idx])}}
/* capim, flores e conchas: só enfeite, criados quando alguém chega perto */
const ENF={tropical:[['capim',MOVEL?820:900,1.5,7,.75,1.5],['flor',110,1.6,6,.65,1.05],['concha',26,.15,.95,.8,1.5]],mata:[['capim',MOVEL?800:900,1.4,10,.85,1.75],['samambaia',120,1.6,10,.8,1.5],['cogumelo',24,1.8,9,.8,1.5]],praia:[['capim',MOVEL?420:440,1.5,5,.8,1.5],['concha',60,.15,1.3,.9,1.8]],gelo:[['neve',90,.5,14,.7,1.9]],vulcao:[['lasca',85,.4,12,.8,2]]},ENFP=[];
// fora do lugar de fábrica, o capim abre espaço para a fogueira e o coletor
const noFarol=(l,x,z)=>{const[a,b]=praFarol(l,x,z),T=FAROL[l[5]];return hypot(a,b)<(T.B||2.75)+.15||l[4]>0&&abs(a)<1.1&&b>0&&b<T.B+PISADA*l[4]+.1};
// dentro do cercado o capim é ralo: os animais pastam ali
const noPasto=(I,x,z)=>I.lg&&I.lg.cercado&&noObjeto('cercado',I.lg.cercado,I.lg.cercado[4],x,z,.1)&&hash(x*7.3+1,z*5.1+4)>.22;
const noPiso=(I,x,z)=>noPasto(I,x,z)||I.lg&&I.lg.ch&&(I.f&1&&hypot(x-I.lg.fogueira[0],z-I.lg.fogueira[1])<1||I.f&4&&hypot(x-I.lg.chuva[0],z-I.lg.chuva[1])<.75||I.f&8&&noFarol(I.lg.farol,x,z))||I.pc.size>0&&[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].some(([a,b])=>pisoDe(I.pc,x+a,z+b)!==null);
const crava=(q,i,p,I)=>finca(q,i,mat4(p[0],p[1],p[2],p[3],p[4]),p[0],p[1],p[2],p[4],!noPiso(I,p[0],p[2]));
function grama(I){for(const q of I.peq)if(q.userData.L){q.userData.L.forEach((p,i)=>crava(q,i,p,I))}}
const enfeiteDe=m=>ENFP[m.i]||(ENFP[m.i]=(ENF[m.b]||[]).map(([tipo,n,h0,h1,e0,e1],k)=>{const rnd=sorteio(m.s*101+k),L=[];if(tipo!='concha')n=round(n*(MOVEL?.65:1)*QA.grama);
  for(let q=0;q<n*40&&L.length<n;q++){const a=rnd()*6.283,d=Math.sqrt(rnd())*m.r*1.1,x=cos(a)*d,z=sin(a)*d,h=altM(m,x,z);if(tipo!='concha'&&m.pier&&(trilha(m,x,z)>.3||hypot(x-FIX.farol[0],z-FIX.farol[1])<2.9||hypot(x-FIX.fogueira[0],z-FIX.fogueira[1])<1.1))continue;if(tipo=='capim'&&ruido(x*.22+m.s,z*.22)<.36||tipo=='lasca'&&LAVA_A.some(l=>abs(dif(l,atan2(z,x)+sin(d*.22)*.12))*d<2.7))continue;if(h>h0&&h<h1&&max(abs(altM(m,x+.8,z)-h),abs(altM(m,x,z+.8)-h),abs(altM(m,x-.8,z)-h))<(tipo=='neve'?.2:tipo=='lasca'?.5:.75))L.push([x,h-(tipo=='neve'?.09:.05),z,rnd()*6.283,e0+rnd()*(e1-e0)])}return[tipo,L]}));
function enfeita(I){FEZ.push('capim de uma ilha');
 if(I.enf)return;I.enf=true;const m=I.m,l=enfeiteDe(m);
 for(const[tipo,L]of l){const q=instancia(I,tipo,L.length,tipo=='concha'?mSI:/capim|samambaia|flor/.test(tipo)?mF:mT,'peq',false);q.userData.L=L;L.forEach((p,i)=>{crava(q,i,p,I);if(tipo=='capim'){const c=PAL[m.b];cJ.set(c[2]).lerp(cI.set(c[1]),tomMacio(m,p[0],p[2]));if(m.b=='praia')cJ.set('#98ab48');tinge(q,i,varia(p[0],p[2],.22).multiply(cJ).multiplyScalar(1.04))}else tinge(q,i,tipo=='flor'?cI.set(FLOR[floor(hash(floor(p[0]/6),floor(p[2]/6)+3)*5)]):varia(p[0],p[2],.2))});q.visible=false}I.g.updateMatrixWorld(true)}
const lado4=(a,b,c,d)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,a,c,d].flat(),3));return g};
const cxB=(()=>{const ps=[],k=['#c4874c','#b0763d','#d0965a'],X=.565,Z=.39,q=(a,b,c,d,h,j=.03,o=null)=>ps.push(P(lado4(a,b,c,d),h,[0,0,0],[0,0,0],1,j,o)),
 // faixa em volta das quatro paredes, de y a w; n põe também a face de cima
 volta=(y,w,x,z,h,n)=>{const c=typeof h=='string'?[h,h,h,h]:h;q([-x,y,z],[x,y,z],[x,w,z],[-x,w,z],c[0],.03,{b:[y-.03,y+.06,'#6b4122']});q([x,y,-z],[-x,y,-z],[-x,w,-z],[x,w,-z],c[1],.03,{b:[y-.03,y+.06,'#6b4122']});q([x,y,z],[x,y,-z],[x,w,-z],[x,w,z],c[2],.03,{b:[y-.03,y+.06,'#6b4122']});q([-x,y,-z],[-x,y,z],[-x,w,z],[-x,w,-z],c[3],.03,{b:[y-.03,y+.06,'#6b4122']});
  if(n){const a=x-.075,b=z-.075;q([-x,w,z],[x,w,z],[a,w,b],[-a,w,b],n);q([x,w,-z],[-x,w,-z],[-a,w,-b],[a,w,-b],n);q([x,w,z],[x,w,-z],[a,w,-b],[a,w,b],n);q([-x,w,-z],[-x,w,z],[-a,w,b],[-a,w,-b],n)}};
 volta(0,.085,.585,.41,'#6e4524','#8a5a32');for(let i=0;i<3;i++)volta(.07+i*.18,.25+i*.18,X,Z,[k[i],k[(i+1)%3],k[(i+2)%3],k[i]]);volta(.585,.66,.585,.41,'#7c4f2a','#9a6a3e');
 // lá dentro: ouro e uma pérola, à vista só com a tampa aberta
 q([-.52,.654,.345],[.52,.654,.345],[.52,.654,-.345],[-.52,.654,-.345],'#c98f2c',0);for(const[x,z,r,h]of[[-.28,.06,.15,'#ffcf4a'],[.02,-.1,.17,'#ffd968'],[.3,.08,.15,'#f5b93a']])ps.push(P(new T.OctahedronGeometry(r,0),h,[x,.65,z],[0,x*9,0],[1.2,.36,1.1],.06));ps.push(P(new T.OctahedronGeometry(.055,0),'#fff3f7',[.12,.7,.1],[0,.4,0],1,.02));
 // cintas de ferro com rebites e a chapa da fechadura
 for(const s of[-1,1]){const a=s*.4-.0525,b=a+.105;for(const z of[.418,-.418]){const f=(x0,x1,y0,y1,d,h,o)=>z>0?q([x0,y0,z+d],[x1,y0,z+d],[x1,y1,z+d],[x0,y1,z+d],h,.03,o):q([x1,y0,z-d],[x0,y0,z-d],[x0,y1,z-d],[x1,y1,z-d],h,.03,o);f(a,b,0,.66,0,'#5b7683',{b:[.02,.4,'#3c5059']});if(z>0)for(const y of[.17,.45])q([s*.4,y-.032,z+.006],[s*.4+.032,y,z+.006],[s*.4,y+.032,z+.006],[s*.4-.032,y,z+.006],'#b4c9d3')}}
 ps.push(P(cub(.24,.19,.03),'#e0a838',[0,.545,.42],[0,0,0],1,.02));q([-.022,.475,.437],[.022,.475,.437],[.022,.565,.437],[-.022,.565,.437],'#3a2110',0);return ps})(),
cxT=(()=>{const ps=[],n=6,X=.575,k=['#a86d38','#c4874c','#d0965a','#c98f55','#c4874c','#b0763d'],pt=(i,r=1)=>{const a=PI*i/n;return[.235*r*sin(a),.4+.405*r*cos(a)]},q=(a,b,c,d,h)=>ps.push(P(lado4(a,b,c,d),h,[0,0,0],[0,0,0],1,.03));
 // tampa curva de tábuas, oca por dentro
 for(let i=0;i<n;i++){const[y0,z0]=pt(i),[y1,z1]=pt(i+1);q([-X,y0,z0],[X,y0,z0],[X,y1,z1],[-X,y1,z1],k[i]);q([X,y0*.93,z0],[-X,y0*.93,z0],[-X,y1*.93,z1],[X,y1*.93,z1],'#7d5030');
  for(const s of[-1,1]){const A=[s*X,y0,z0],B=[s*X,y1,z1],C=[s*X,0,.4];ps.push(P(lado4(...(s>0?[C,B,A,A]:[C,A,B,B])),'#a86d38',[0,0,0],[0,0,0],1,.03));
   const[a,b]=pt(i,1.045),[c,d]=pt(i+1,1.045),x0=s*.4-.0525,x1=x0+.105;q([x0,a,b],[x1,a,b],[x1,c,d],[x0,c,d],'#56707d')}}
 ps.push(P(cub(1.17,.065,.05),'#7c4f2a',[0,.02,.79],[0,0,0],1,.03),P(cub(.17,.2,.05),'#ffd35c',[0,-.03,.825],[0,0,0],1,.02),P(cub(.09,.05,.03),'#c98f2c',[0,-.09,.86],[0,0,0],1,.02));return ps})();
const gB=assenta(junta(cxB),0,.6,.62),gT=junta(cxT);
const caixa=()=>{const g=new T.Group(),b=malha(gB),t=malha(gT,mS,false);vesteBau(b,t,0);t.position.set(0,.66,-.4);g.add(b,t);g.userData.t=t;return g};

/* ───────── construções: as mesmas peças servem para a ilha de qualquer jogador ───────── */
// viga redonda de um ponto a outro; chapa: face plana com a altura seguindo o telhado
const viga=(a,b,r,k,n=5,r2=r,o=null)=>{const d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return P(tubo(r2,r,l,n),k,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],[e.x,e.y,e.z],1,.06,o)};
const taboa=(x,y,z)=>{const g=cub(x,y,z),i=[...g.index.array];i.splice(18,6);g.setIndex(i);return g},face=(...v)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([v[0],v[1],v[2],v[0],v[2],v[3]].flat(),3));return g};
// parede de tábuas: cada tábua é uma face, com fresta escura atrás e o lado de dentro
const TAB=['#cb965e','#b9834d','#d5a469','#c28d56'];
function parede(w,alt,n,p,ry){const r=[0,ry,0],ps=[],m=w/2;for(let i=0;i<n;i++){const a=-m+w*i/n+.018,b=-m+w*(i+1)/n-.018,z=(i%2)*.035;ps.push(P(face([a,0,z],[b,0,z],[b,alt(b),z],[a,alt(a),z]),TAB[(i*5+n)%4],p,r,1,.0,{b:[p[1]-.3,p[1]+1.5,'#7d5532']}))}
 for(const[a,b]of alt(0)>alt(m)?[[-m,0],[0,m]]:[[-m,m]])ps.push(P(face([a,0,-.02],[b,0,-.02],[b,alt(b),-.02],[a,alt(a),-.02]),'#4a2f1c',p,r,1,0),P(face([b,0,-.06],[a,0,-.06],[a,alt(a),-.06],[b,alt(b),-.06]),'#8f6640',p,r,1,.03));return ps}
// camada de palha: a borda de baixo desfiada passa por cima da camada seguinte
function palha(L,s0,s1,n){const p=[],q=[];for(let i=0;i<=n;i++){const x=-L/2+L*i/n;q.push([[x,-s0,.02],[x,-s1-(i%2?.17:0)-rr()*.07,.1+rr()*.05]])}for(let i=0;i<n;i++){const[a,b]=q[i],[c,d]=q[i+1];i%2?p.push(...a,...b,...c,...c,...b,...d):p.push(...a,...b,...d,...a,...d,...c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return g}
const lanterna=(x,y,z,g=.22)=>[P(con(.13,.1,6),'#2f383e',[x,y+.17,z]),P(tubo(.07,.085,.19,6),'#ffe09a',[x,y+.03,z],[0,0,0],1,.02,{g:2.5}),P(cil(.1,.115,.05,5),'#2f383e',[x,y-.09,z]),viga([x,y+.2,z],[x,y+.2+g,z],.012,'#2f383e',3)];
const barril=(x,y,z,e=1)=>[P(tubo(.3*e,.24*e,.38*e,8),'#a06d3f',[x,y+.57*e,z],[PI,0,0],1,.07),P(tubo(.3*e,.24*e,.38*e,8),'#955f35',[x,y+.19*e,z],[0,0,0],1,.07),P(tubo(.315*e,.315*e,.07*e,8),'#5d7f8e',[x,y+.38*e,z]),P(new T.CircleGeometry(.235*e,8).rotateX(-PI/2),'#7a5232',[x,y+.74*e,z])];
const caixote=(x,y,z,e,r=0)=>[P(cub(e,e,e),'#b98753',[x,y+e/2,z],[0,r,0]),P(cub(e*1.06,e*.14,e*1.06),'#8a5f3a',[x,y+e*.93,z],[0,r,0]),P(cub(e*1.06,e*.14,e*1.06),'#8a5f3a',[x,y+e*.07,z],[0,r,0])];
const boia=(p,r)=>[0,1,2,3].map(i=>P(new T.TorusGeometry(.27,.075,4,3,PI/2).rotateZ(i*PI/2),i%2?'#fff6e6':'#f0503a',p,r,1,.02));
const vidraca=(x,y,z,ry,abas)=>{const r=[0,ry,0],q=(g,k,o)=>P(g,k,[x,y,z],r,1,.03,o),l=[q(cub(1,.92,.09),'#6b4528'),q(face([-.4,-.36,.05],[.4,-.36,.05],[.4,.36,.05],[-.4,.36,.05]),'#6f97a3',{g:1.75}),q(cub(.05,.72,.04).translate(0,0,.06),'#6b4528'),q(cub(.8,.05,.04).translate(0,0,.06),'#6b4528'),q(cub(1.12,.07,.2).translate(0,-.48,.07),'#8a5f3a')];
 if(abas)for(const k of[-1,1])l.push(q(cub(.46,.86,.04).translate(k*.23,0,0).rotateY(-k*.5).translate(k*.5,0,.05),'#3fa7a0'));return l};
const PECA={},PECAL={},LAMP={fogueira:[[0,.75,0,6.2,1.9]],mesa:[[1.78,1.08,-.18,3.4,.9]],forja:[[-.12,1.12,.10,4.4,1.5]],pier:[[-1.35,2.02,.4,4.2,1.4],[1.35,2.02,10.3,4.2,1.4]],cercado2:[[-1.1,1.95,-1.1,4.6,1.3]],cais2:[[1.22,2.1,3.7,4.6,1.4],[-1.22,2.1,7,4.6,1.4],[1.3,3.9,12.2,4.6,1.1],[-1.3,3.9,12.2,4.6,1.1]],cais3:[[1.22,2.1,6.4,4.6,1.4],[-1.22,2.1,8.6,4.6,1.4],[1.3,3.9,12.2,4.6,1.1],[-1.3,3.9,12.2,4.6,1.1]],cais4:[[1.22,2.1,6.4,4.6,1.4],[-1.22,2.1,8.6,4.6,1.4],[1.3,3.9,12.2,4.6,1.1],[-1.3,3.9,12.2,4.6,1.1],[-4.1,2.1,1.55,4.6,1.4],[2.1,2.1,1.55,4.6,1.4]],farol:[[0,10.55,0,3,3.4],[0,2.9,1.75,3.4,1.1]],farol2:[[0,11.4,0,3,3.8],[0,2.68,3.44,4.2,1.1]],farol3:[[0,16.9,0,4,4.6],[0,2.68,3.79,4.6,1.1]],farol4:[[0,23.3,0,4.5,5.2],[0,2.68,4.09,4.8,1.1]],farol5:[[0,29.7,0,5,6],[0,2.68,4.44,5,1.2]]};
PECA.forja=junta([P(cub(1.0,.84,.86),'#8f8b86',[0,.33,0],[0,0,0],1,.06,{b:[0,.7,'#5c5955']}),P(cub(1.12,.08,.98),'#a5a19a',[0,.785,0],[0,0,0],1,.05),P(cub(.33,.34,.03),'#ff6a1c',[0,.36,.43],[0,0,0],1,.03,{g:1.55}),P(cub(.42,.09,.07),'#a5a19a',[0,.57,.44]),
 P(tubo(.33,.36,.17,8),'#7d7973',[-.12,.89,-.04],[0,0,0],1,.09),P(new T.CircleGeometry(.30,8).rotateX(-PI/2),'#ff6a1c',[-.12,.93,-.04],[0,0,0],1,.2,{g:1.5}),...[[-.26,0],[-.06,.10],[.04,-.10],[-.18,-.16],[-.13,.0]].map(([x,z],i)=>P(ico3(i==4?.06:.075,0),i==4?'#ffb04a':'#3a2622',[x,.955,z],[x*9,z*7,1],1,.1,i==4?{g:1.8}:null)),
 P(new T.CylinderGeometry(.24,.47,.28,4,1,true).rotateY(PI/4),'#4e5a62',[-.12,1.49,-.13],[-.14,0,0],1,.05),P(new T.CylinderGeometry(.24,.47,.28,4,1,true).rotateY(PI/4).scale(-1,1,1),'#5a2f1c',[-.12,1.485,-.13],[-.14,0,0],.98,.05),...[1,-1].map(s=>P(cub(.04,.54,.04),'#4a555c',[-.12+s*.29,1.1,-.31])),P(cil(.165,.20,.62,7),'#8a857d',[-.12,1.90,-.22],[0,0,0],1,.08),P(cil(.22,.22,.06,7),'#6a665f',[-.12,2.24,-.22]),
 // cepo e bigorna, fole e balde
 P(cil(.168,.178,.48,8),'#77522f',[.74,.20,.36],[0,0,0],1,.07),P(new T.CircleGeometry(.168,8).rotateX(-PI/2),'#d3a873',[.74,.442,.36]),P(cub(.20,.05,.15),'#57636b',[.74,.465,.36],[0,.35,0]),P(cub(.13,.12,.09),'#57636b',[.74,.54,.36],[0,.35,0]),P(cub(.28,.06,.11),'#8d9aa3',[.74,.625,.36],[0,.35,0]),P(new T.ConeGeometry(.045,.17,5).rotateZ(-PI/2),'#8d9aa3',[.94,.635,.29],[0,.35,0]),
 P(new T.CylinderGeometry(.06,.17,.52,6,1).rotateZ(PI/2).scale(1,.62,1),'#7d4a2a',[.74,1.05,-.27],[0,.10,-.06],1,.06),P(cub(.50,.03,.30),'#a8713f',[.74,1.13,-.27],[0,.10,.14]),P(cub(.34,.045,.045),'#4f5b63',[.38,.985,-.21],[0,.3,.16]),P(cub(.05,.40,.05),'#6d4a2c',[.72,.80,-.27]),
 P(cil(.16,.13,.32,7),'#8a5f3a',[.70,.14,-.24],[0,0,0],1,.07),P(cil(.145,.145,.02,7),'#4f9fb8',[.70,.30,-.24])]);
PECA.mesa=junta([...[-.29,0,.29].map((z,i)=>P(cub(1.76,.09,.27),TAB[i],[1.2,.87,z],[0,0,0],1,.04)),...[[.5,.3],[1.9,.3],[.5,-.3],[1.9,-.3]].map(([x,z])=>P(cub(.11,.84,.11),'#85572f',[x,.42,z])),P(cub(1.4,.08,.07),'#7a4e2f',[1.2,.3,.3]),P(cub(1.4,.08,.07),'#7a4e2f',[1.2,.3,-.3]),
 P(cub(.52,.015,.36),'#efe3c2',[1.02,.925,.04],[0,.35,0],1,.01),P(cub(.2,.018,.03),'#d8573a',[1.02,.93,.04],[0,1.1,0]),P(cub(.05,.018,.14),'#4a8ea0',[.9,.93,.02],[0,.2,0]),P(cil(.024,.024,.42,5),'#9a6a3e',[1.5,.945,.2],[PI/2,0,.6]),P(cub(.2,.075,.08),'#6d7a82',[1.39,.955,.03],[0,.6,0]),P(cil(.055,.045,.11,6),'#c9d4d8',[.62,.97,-.2]),...lanterna(1.78,1.03,-.18,.02),
 // serrote, morsa, tocos, prateleira com caixote e corda, e um cepo ao lado
 P(face([.46,.93,.3],[.96,.93,.36],[.94,.93,.46],[.44,.93,.35]),'#c3d0d6',[0,0,0],[0,0,0],1,.03),P(cub(.13,.045,.15),'#b0602f',[.39,.94,.33],[0,-.12,0]),P(cub(.17,.13,.12),'#4f6470',[2.0,.98,.28]),P(cub(.05,.17,.14),'#3a4b54',[2.12,1.0,.28]),viga([1.95,.95,.44],[2.24,.95,.12],.014,'#93a6b0',4),
 P(cub(1.42,.05,.56),'#a9713f',[1.2,.36,0],[0,0,0],1,.05),...caixote(1.62,.385,0,.3,.25),P(new T.TorusGeometry(.13,.045,4,8),'#e2cf9c',[.86,.43,.02],[PI/2,0,0]),P(new T.TorusGeometry(.1,.04,4,7),'#cdb67c',[.86,.5,.03],[PI/2,0,.4]),...[[.42,-.2],[.5,-.33]].map(([x,z],i)=>P(tubo(.05,.05,.34,6),i?'#b98450':'#a8713f',[x,.43,z+.2],[PI/2,0,.2+i*.3])),
 P(tubo(.2,.23,.42,7),'#8f6036',[2.42,.2,-.3],[0,0,0],1,.08,{b:[0,.35,'#5a3a20']}),P(new T.CircleGeometry(.2,7).rotateX(-PI/2),'#deb57c',[2.42,.412,-.3]),P(new T.CircleGeometry(.1,6).rotateX(-PI/2),'#c08d55',[2.42,.416,-.3]),...[viga([2.42,.42,-.3],[2.62,.86,-.42],.02,'#9a6a3e',4),P(cub(.05,.2,.1),'#93a6b0',[2.44,.47,-.31],[0,.5,.42])]]);
{const pd=[...Array(9)].map((_,i)=>P(amassa(ico3(.2,0),.3),i%2?'#8d8c86':'#a3a199',[cos(i*.7)*.74,.07,sin(i*.7)*.74],[i,i,0],1,.06,{b:[-.1,.2,'#4b4642']})),br=(a,k)=>viga([cos(a)*.62,.03,sin(a)*.62],[-cos(a)*.12,.42,-sin(a)*.12],.085,k,6,.07,{b:[.12,.4,'#241a16']});
 const tr=[.4,2.5,4.6].map(a=>viga([cos(a)*.98,-.1,sin(a)*.98],[-cos(a)*.07,2.02,-sin(a)*.07],.035,'#8b5c37',4,.03));
 PECA.fogueira=junta([...pd,...[[1.55,.5],[3.4,.46],[5.4,.5]].flatMap(([a,h])=>{const c=cos(a),s=sin(a),x=c*.6,z=s*.6;return[viga([c*.86,-.05,s*.86],[c*.44,.86,s*.44],.014,'#8b5c37',3),P(new T.OctahedronGeometry(1,0),'#d98a4a',[x,h,z],[s*.42,-a,-c*.42],[.045,.16,.075],.08),P(new T.OctahedronGeometry(1,0),'#b8652e',[x+c*.07,h-.17,z+s*.07],[s*.42,-a,-c*.42],[.02,.06,.07],.06)]}),br(0,'#6b4528'),br(2.1,'#7a5232'),br(4.2,'#6b4528'),...[.6,2.7,4.8].map(a=>P(ico3(.1,0),'#e8602c',[cos(a)*.26,.07,sin(a)*.26],[a,0,0],1,.1,{g:1.9})),...tr,viga([0,1.95,0],[0,1.46,0],.012,'#59656c',3),P(new T.SphereGeometry(.25,7,4,0,2*PI,PI*.42,PI*.58),'#2c3236',[0,1.34,0],[0,0,0],1,.05),P(tubo(.265,.25,.05,7),'#454e54',[0,1.4,0]),P(new T.CircleGeometry(.24,7).rotateX(-PI/2),'#c98a4a',[0,1.385,0])])}
{const lona=[],N=4,y=(i,j)=>{const a=i/N*2-1,b=j/N*2-1;return 2.42-.62*(1-a*a)*(1-b*b)-.1*(abs(a)+abs(b)-abs(a*b)*2)};for(let i=0;i<N;i++)for(let j=0;j<N;j++){const q=(i,j)=>[(i/N*2-1)*1.32,y(i,j),(j/N*2-1)*1.32],k=i%2?'#ff8a6b':'#fff3d9';lona.push(P(face(q(i,j+1),q(i+1,j+1),q(i+1,j),q(i,j)),k,[0,0,0],[0,0,0],1,.02),P(face(q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)),k,[0,0,0],[0,0,0],[1,.995,1],.02))}
 PECA.chuva=junta([P(tubo(.62,.52,1.05,10),'#9a6538',[0,.55,0]),P(tubo(.635,.625,.09,10),'#5d7f8e',[0,.86,0]),P(tubo(.575,.555,.09,10),'#5d7f8e',[0,.28,0]),P(tubo(.55,.6,.12,10),'#7a4e2f',[0,1.05,0]),P(new T.CircleGeometry(.6,10).rotateX(-PI/2),'#53c9dd',[0,1.0,0],[0,0,0],1,.03),...[[1,1],[-1,1],[1,-1],[-1,-1]].flatMap(([x,z])=>[viga([x*1.22,-.3,z*1.22],[x*1.3,2.5,z*1.3],.065,'#85572f',5,.055),viga([x*1.31,2.42,z*1.31],[x*1.75,-.05,z*1.75],.014,'#e8d6a0',3)]),...lona,P(tubo(.17,.13,.26,7),'#8a9aa3',[.92,.13,.35]),P(new T.CircleGeometry(.155,7).rotateX(-PI/2),'#53c9dd',[.92,.22,.35]),P(new T.TorusGeometry(.17,.012,3,6,PI),'#5d6b72',[.92,.26,.35],[.5,0,0])]);
 PECAL.chuva=junta([P(cil(.62,.52,1.05,6),'#9a6538',[0,.55,0]),P(con(1.7,.75,4),'#ff8a6b',[0,2.15,0],[PI,PI/4,0])])}
{const cor=['#fbf4e6','#e8452f'],ps=[P(tubo(2.25,2.75,1.0,10),'#a7a396',[0,.18,0],[0,0,0],1,.1),P(new T.CircleGeometry(2.25,10).rotateX(-PI/2),'#bdb8a8',[0,.68,0]),...[...Array(6)].map((_,i)=>P(amassa(ico3(.5+(i%3)*.14,0),.35),i%2?'#96938a':'#b1ada0',[cos(i*1.05+.5)*2.72,-.02,sin(i*1.05+.5)*2.72],[i,i*2,0])),P(tubo(1.5,1.58,.34,12),'#8d897d',[0,.84,0])],r=i=>1.44-i*.118;
 for(let i=0;i<6;i++)ps.push(P(tubo(r(i+1),r(i),1.5,12),cor[i%2],[0,1.72+i*1.42,0],[0,0,0],1,.025,{b:[-.5,i?1:3,i%2?'#a33324':'#c9c0ab']}));
 // porta em arco, degraus e janelas acesas
 ps.push(P(cub(.98,1.55,.3),'#8d897d',[0,1.42,1.36]),P(cil(.49,.49,.3,8),'#8d897d',[0,2.19,1.36],[PI/2,0,0]),P(cub(.7,1.4,.1),'#6b4528',[0,1.38,1.5]),P(cil(.35,.35,.1,8),'#6b4528',[0,2.08,1.5],[PI/2,0,0]),P(ico3(.05,0),'#ffd35c',[.22,1.4,1.57]),P(cub(1.3,.2,.5),'#b5b0a1',[0,.62,1.9]),P(cub(1.6,.2,.6),'#a7a396',[0,.4,2.35]),P(cub(1.9,.2,.7),'#9b978a',[0,.18,2.85]));
 for(const[a,y]of[[.75,4.3],[-.9,6.1],[.2,7.9],[2.6,5],[3.6,7.2]]){const d=1.5-y*.083;ps.push(P(cub(.52,.74,.14),'#8d897d',[sin(a)*d,y,cos(a)*d],[0,a,0]),P(cub(.32,.52,.1),'#6f97a3',[sin(a)*(d+.04),y,cos(a)*(d+.04)],[0,a,0],1,.02,{g:1.9}))}
 // sacada e sala da luz
 ps.push(P(tubo(1.42,.8,.5,12),'#59656c',[0,9.5,0]),P(cil(1.5,1.46,.14,12),'#3f4b53',[0,9.8,0]));for(let i=0;i<10;i++)ps.push(P(tubo(.028,.028,.72,3),'#3f4b53',[cos(i*.628)*1.4,10.2,sin(i*.628)*1.4]));for(const y of[10.56])ps.push(P(new T.TorusGeometry(1.4,.034,3,12),'#3f4b53',[0,y,0],[PI/2,0,0]));
 ps.push(P(tubo(.82,.86,.3,8),'#e8452f',[0,10.0,0]),P(cil(.5,.5,1.05,8),'#fff2b0',[0,10.62,0],[0,0,0],1,.01,{g:2.7}));for(let i=0;i<6;i++)ps.push(P(tubo(.035,.035,1.1,3),'#3f4b53',[cos(i*1.047)*.82,10.65,sin(i*1.047)*.82]));
 ps.push(P(tubo(.88,.88,.12,8),'#3f4b53',[0,11.2,0]),P(con(1.12,.85,10),'#e8452f',[0,11.66,0],[0,0,0],1,.04,{b:[11.1,12,'#a33324']}),P(ico3(.16,0),'#ffd35c',[0,12.16,0]),viga([0,12.2,0],[0,13,0],.022,'#59656c',3),...lanterna(0,2.9,1.75,.02),viga([0,3.15,1.3],[0,3.15,1.8],.03,'#2f383e',4));
 PECA.farol=assenta(junta(ps),-.4,2.6,.7);
 const lo=[P(tubo(2.2,2.7,1,6),'#a7a396',[0,.2,0])];for(let i=0;i<6;i++)lo.push(P(tubo(r(i+1),r(i),1.5,7),cor[i%2],[0,1.72+i*1.42,0],[0,0,0],1,.02));lo.push(P(cil(1.45,1.1,.4,7),'#3f4b53',[0,9.7,0]),P(tubo(.6,.6,1.2,6),'#fff2b0',[0,10.5,0],[0,0,0],1,.01,{g:2.7}),P(con(1.12,.95,7),'#e8452f',[0,11.6,0]));PECAL.farol=assenta(junta(lo),-.4,2.6,.7)}
{const ps=[],L=13.5,cz=['#a98a66','#94755a','#b89a72','#a37f58'];for(let z=0;z<L;z+=.55)ps.push(P(taboa(2.7+rr()*.14,.1,.49),cz[floor(rr()*4)],[(rr()-.5)*.1,-.05,z+.25],[0,(rr()-.5)*.05,(rr()-.5)*.012],1,.05));
 const zs=[.4,3.7,7,10.3];for(const k of[-1,1]){ps.push(P(cub(.14,.16,L),'#6f4a2e',[k*1.05,-.19,L/2]));zs.forEach((z,i)=>{const lamp=k<0?i==0:i==3,h=lamp?2.5:.86;ps.push(P(cil(.115,.15,3.9+h,5),'#7a553a',[k*1.35,(h-3.9)/2,z],[0,0,0],1,.06,{b:[-1.7,-.6,'#3a4a35']}),P(tubo(.16,.165,.17,5),'#e8d6a0',[k*1.35,.5,z],[0,0,0],1,.05));
   if(lamp)ps.push(viga([k*1.35,2.38,z],[k*1.35-k*.02,2.38,z+.02],.03,'#5a3c25',4),...lanterna(k*1.35,2.02,z+.24,.16),viga([k*1.35,2.4,z-.05],[k*1.35,2.4,z+.34],.035,'#5a3c25',4))
   // corda frouxa de um poste ao outro
   if(i<3)for(let q=0;q<3;q++){const y=u=>.52-.2*(1-(u*2-1)**2);ps.push(viga([k*1.35,y(q/3),z+3.3*q/3],[k*1.35,y((q+1)/3),z+3.3*(q+1)/3],.022,'#e8d6a0',3))}})}
 ps.push(...boia([1.24,1.35,10.3],[0,-PI/2,0]),P(new T.TorusGeometry(.2,.07,4,8),'#e8d6a0',[-1.05,.06,12.4],[PI/2,0,0]),P(cub(.34,.07,.09),'#59656c',[1.1,.06,1.6]),P(cub(.34,.07,.09),'#59656c',[-1.1,.06,5.2]));PECA.pier=assenta(junta(ps),-1.6,-.1,.5);
 PECAL.pier=assenta(junta([P(cub(2.7,.14,L),'#a4825e',[0,-.06,L/2]),...[-1,1].flatMap(k=>zs.map((z,i)=>P(tubo(.13,.14,(k<0?i==0:i==3)?6.4:4.7,3),'#6f4a2e',[k*1.35,(k<0?i==0:i==3)?-.7:-1.5,z])))]),-1.6,-.1,.5)}
/* chama da fogueira: sempre de frente para a câmera, com línguas de fogo que sobem */
const gFogo=new T.PlaneGeometry(1.75,1.5,1,1).translate(0,.88,0),mFogo=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`varying vec2 vL;varying float vS;
void main(){vL=vec2(uv.x*2.-1.,uv.y);vec4 c=modelMatrix*vec4(0.,position.y,0.,1.);vS=fract(c.x*.13+c.z*.37);vec3 d=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));c.xyz+=d*position.x+normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z))*.12;gl_Position=projectionMatrix*viewMatrix*c;}`,
 fragmentShader:`uniform sampler2D uN;uniform float uT,uLuz;varying vec2 vL;varying float vS;
void main(){float y=vL.y;vec4 a1=texture2D(uN,vec2(vL.x*.075+vS,y*.085-uT*.105)),a2=texture2D(uN,vec2(vL.x*.17-vS,y*.13-uT*.19));float s=(a1.a-.41)*1.3+(a2.g-.5)*.55,x=vL.x+s*(.25+y)*.75,w=.58*pow(1.-y,.65)*(.55+.45*smoothstep(0.,.2,y))+.04;
 float b=1.-abs(x)/w-smoothstep(.35,1.,y+s*.55)*1.15,a=smoothstep(.02,.34,b)*smoothstep(0.,.06,y),k=clamp(b*(1.3-y*.9),0.,1.);
 vec3 c=mix(vec3(.95,.10,.005),vec3(1.,.46,.05),smoothstep(.05,.42,k));c=mix(c,vec3(1.,.90,.52),smoothstep(.36,.85,k));if(a<.01)discard;gl_FragColor=vec4(c,a*mix(1.,.94,uLuz));
 #include <colorspace_fragment>
}`});
assenta(PECA.mesa,0,.9,.6);assenta(PECA.chuva,0,1.1,.62);for(const k in DEC)assenta(DEC[k].g,-.4,3.2,.68);
/* farol que dá para entrar (níveis 2 e 3), modelo simples. Origem no meio da base, na altura do chão de dentro; a porta fica em +z.
   Três partes: base (sempre aparece: pedra, degraus da porta e sacada), fora (casca e telhado: some para quem está dentro) e dentro (parede vista de dentro, escada e piso de cima).
   As medidas são as de FAROL, em mundo.js: quem anda e bate nas paredes usa os mesmos números */
const CIRC=T.CircleGeometry,quadro_=(D,...v)=>{const a=V(...v[0]),n=V(...v[1]).sub(a).cross(V(...v[2]).sub(a));return n.dot(V(...D))<0?face(v[0],v[3],v[2],v[1]):face(...v)},rod=(r,a,y)=>[sin(a)*r,y,cos(a)*r];
// parede redonda de y0 a y1, com raio r0 embaixo e r1 em cima. vao: deixa a porta aberta; s: 1 vista de fora, -1 vista de dentro
function casca(r0,r1,y0,y1,cor,vao,s=1,o=null){const l=[],al=Math.asin(VAO/min(r0,r1)),N=15,at=i=>al+(2*PI-2*al)*i/N;for(let i=0;i<N;i++){const a=at(i),b=at(i+1),m=(a+b)/2;l.push(P(quadro_([sin(m)*s,0,cos(m)*s],rod(r0,a,y0),rod(r0,b,y0),rod(r1,b,y1),rod(r1,a,y1)),cor,[0,0,0],[0,0,0],1,.03,o))}
 if(!vao)l.push(P(quadro_([0,0,s],rod(r0,-al,y0),rod(r0,al,y0),rod(r1,al,y1),rod(r1,-al,y1)),cor,[0,0,0],[0,0,0],1,.03,o));return l}
function fazTorre(nv){const T=FAROL[nv],{Ri,Re,H,Rg,B}=T,AZ='#fbf4e6',VM='#e8452f',PED='#8d897d',MAD='#a9713f',ps=[],pd=[],raio=y=>lerp(Re+.4,Re,min(1,y/H)),n=nv>2?2*floor((H-2.4)/3.6)+1:3,h=(H-2.4)/n,jn=nv>2?round(H/3):2,TOPO=nv>4?'#d8a441':VM;
 ps.push(...casca(raio(0),raio(2.4),0,2.4,'#c9c3b4',true,1,{b:[0,1.4,'#8f8a7d']}));for(let i=0;i<n;i++)ps.push(...casca(raio(2.4+i*h),raio(2.4+i*h+h),2.4+i*h,2.4+i*h+h,i%2?AZ:VM,false));
 const porta=(y,c)=>{for(const s of[-1,1])ps.push(P(cub(.2,2.4,raio(y)-Ri+.24),c,[s*(VAO+.09),y+1.2,(raio(y)+Ri)/2+.06],[0,0,0],1,.03));ps.push(P(cub(VAO*2+.4,.24,raio(y)-Ri+.24),c,[0,y+2.4,(raio(y)+Ri)/2+.06],[0,0,0],1,.03))};porta(0,PED);
 for(let i=1;i<=jn;i++){const a=INI+i*2.2,y=i*(H-2)/(jn+.4)+.6,r=raio(y);for(const[q,s,l]of[[r,1,ps],[Ri,-1,pd]])l.push(P(cub(.62,.86,.12),PED,[sin(a)*q,y,cos(a)*q],[0,a,0],1,.02),P(cub(.42,.66,.14),'#8fc3d2',[sin(a)*q,y,cos(a)*q],[0,a,0],1,.02,{g:s>0?1.7:.3}))}
 // em cima: no nível 2 uma sala fechada com a lâmpada no telhado; no 3 a lâmpada fica no meio, com o topo aberto em volta
 if(nv<3){ps.push(...casca(Re,Re,H,H+2.4,AZ,true),...casca(Re,Re,H+2.4,H+2.9,VM,false),P(cil(Re+.3,Re+.12,.22,14),'#3f4b53',[0,H+3,0]));porta(H,PED);const y=T.luz-1.5;ps.push(P(tubo(1.05,1.15,y+.5-H-3.1,9),AZ,[0,(H+3.1+y+.5)/2,0]),P(tubo(1.12,1.16,.5,9),VM,[0,y+.25,0]));for(let i=0;i<7;i++)ps.push(P(tubo(.045,.045,2.1,4),'#3f4b53',[cos(i*.8976)*1.02,y+1.5,sin(i*.8976)*1.02]));ps.push(P(cil(.62,.62,1.9,9),'#fff2b0',[0,y+1.5,0],[0,0,0],1,.01,{g:2.7}),P(con(1.5,1.15,11),VM,[0,y+3.1,0],[0,0,0],1,.04,{b:[y+2.4,y+3.6,'#a33324']}),P(ico3(.2,0),'#ffd35c',[0,y+3.8,0]))}
 else{for(let i=0;i<8;i++){const a=(i+.5)*PI/4;ps.push(P(tubo(.07,.07,3.2,5),'#3f4b53',[sin(a)*Re,H+1.6,cos(a)*Re]))}ps.push(P(cil(Re+.5,Re+.2,.24,14),'#3f4b53',[0,H+3.3,0]),P(con(Re+.6,2,14),TOPO,[0,H+4.4,0],[0,0,0],1,.04,{b:[H+3.4,H+5.2,nv>4?'#a06f1e':'#a33324']}),P(tubo(.3,.34,.7,8),'#3f4b53',[0,H+.8,0]),P(cil(.42,.42,1.5,9),'#fff2b0',[0,T.luz,0],[0,0,0],1,.01,{g:2.7}),P(ico3(.26,0),'#ffd35c',[0,H+5.5,0]),viga([0,H+5.5,0],[0,H+6.8,0],.03,'#59656c',3))}
 // por dentro: parede, coluna, escada em caracol e piso de cima
 pd.push(...casca(Ri,Ri,0,2.4,'#cdbf9f',true,-1,{g:.35}),...casca(Ri,Ri,2.4,H-.02,'#d8ccb0',false,-1,{g:.35}),P(tubo(EIXO,EIXO+.03,H,8),'#7a553a',[0,H/2,0]),P(cil(.3,.38,.5,9),'#3f4b53',[0,H+.24,0]),P(cil(.34,.3,.1,9),'#d8a441',[0,H+.52,0]));
 const N=16,Q=(a,b)=>[a,b,(a+b)/2];for(let k=0;k<round(T.voltas*N);k++){const[a,b]=Q(INI+k*2*PI/N,INI+(k+1)*2*PI/N),y=(k+.75)/N*T.passo,e=.09,c=k%2?MAD:'#b98450',o={g:.3};pd.push(P(quadro_([0,1,0],rod(EIXO,a,y),rod(Ri,a,y),rod(Ri,b,y),rod(EIXO,b,y)),c,[0,0,0],[0,0,0],1,.05,o),P(quadro_([0,-1,0],rod(EIXO,a,y-e),rod(Ri,a,y-e),rod(Ri,b,y-e),rod(EIXO,b,y-e)),'#6b4528',[0,0,0],[0,0,0],1,.03,o),P(quadro_([-cos(a),0,sin(a)],rod(EIXO,a,y-.2),rod(Ri,a,y-.2),rod(Ri,a,y),rod(EIXO,a,y)),'#8a5f3a',[0,0,0],[0,0,0],1,.03,o))}
 {const a0=INI+T.voltas*2*PI,K=7;for(let k=0;k<K;k++){const a=a0+k*PLAT*2*PI/K,b=a+PLAT*2*PI/K;for(const s of[1,-1])pd.push(P(quadro_([0,s,0],rod(EIXO,a,H-(s<0?.14:0)),rod(Re,a,H-(s<0?.14:0)),rod(Re,b,H-(s<0?.14:0)),rod(EIXO,b,H-(s<0?.14:0))),s>0?(k%2?'#c28d56':'#b9834d'):'#6b4528',[0,0,0],[0,0,0],1,.04,{g:.3}))}
  const f=a0+PLAT*2*PI;for(const r of[.5,Ri-.12])pd.push(P(tubo(.045,.045,.95,5),'#6b4528',[sin(f)*r,H+.47,cos(f)*r]));pd.push(viga(rod(.4,f,H+.92),rod(Ri-.05,f,H+.92),.04,'#8a5f3a',5));
  pd.push(...lanterna(sin(INI+4)*.6,2.3,cos(INI+4)*.6,.3));
  // mureta em volta da escada
  const ab=nv<3?Math.asin(VAO/Re):ABRE;for(let i=0;i<10;i++){const a=lerp(ab,2*PI-ab,i/10),b=lerp(ab,2*PI-ab,(i+1)/10),m=(a+b)/2,q=(r,s)=>quadro_([sin(m)*s,0,cos(m)*s],rod(r,a,H-.02),rod(r,b,H-.02),rod(r,b,H+.55),rod(r,a,H+.55));pd.push(P(q(Re-.01,1),AZ,[0,0,0],[0,0,0],1,.02),P(q(Re-.17,-1),'#d8ccb0',[0,0,0],[0,0,0],1,.02,{g:.2}),P(quadro_([0,1,0],rod(Ri-.02,a,H-.015),rod(Re-.05,a,H-.015),rod(Re-.05,b,H-.015),rod(Ri-.02,b,H-.015)),'#b9b2a2',[0,0,0],[0,0,0],1,.02,{g:.2}),P(quadro_([0,1,0],rod(Re-.17,a,H+.55),rod(Re-.01,a,H+.55),rod(Re-.01,b,H+.55),rod(Re-.17,b,H+.55)),'#3f4b53',[0,0,0],[0,0,0],1,.02))}}
 return{fora:assenta(junta(ps),-.2,2.6,.75),dentro:junta(pd)}}
// base do farol: pedra até o chão mais baixo, degraus da porta e sacada. fundo: quanto a pedra desce
function baseTorre(nv,fundo,deg){const T=FAROL[nv],b=[],B=T.B||2.65;if(nv<2){b.push(P(tubo(2.6,2.9,fundo,10),'#a7a396',[0,-fundo/2,0],[0,0,0],1,.08,{b:[-fundo,0,'#7d786c']}));return junta(b)}
 b.push(P(tubo(B,B+.25,fundo,16),'#a7a396',[0,-fundo/2,0],[0,0,0],1,.07,{b:[-fundo,-.1,'#7d786c']}),P(new CIRC(B,16).rotateX(-PI/2),'#bdb8a8',[0,0,0],[0,0,0],1,.04));
 for(let k=1;k<=deg;k++){const y=-k*ESPELHO,h=fundo+y;b.push(P(cub(1.9,max(.3,h),PISADA+.04),k%2?'#b5b0a1':'#a7a396',[0,y-max(.3,h)/2,B+PISADA*(k-.5)-.06],[0,0,0],1,.04))}
 const H=T.H,CZ='#3f4b53',gr=(p,q)=>{b.push(viga([p[0],H+.95,p[1]],[q[0],H+.95,q[1]],.045,'#8a5f3a',5),viga([p[0],H+.5,p[1]],[q[0],H+.5,q[1]],.025,CZ,3),P(tubo(.035,.035,.95,4),CZ,[p[0],H+.47,p[1]]),P(tubo(.035,.035,.95,4),CZ,[q[0],H+.47,q[1]]))};
 if(T.sac){const s=T.sac,z0=T.Re-.55,z1=T.Rg;b.push(P(cub(s*2,.16,z1-z0),'#a9713f',[0,H-.09,(z0+z1)/2]));for(const k of[-1,1])b.push(viga([k*s*.7,H-1.5,T.Re],[k*s*.7,H-.15,z1-.2],.08,'#6b4528',5));const e=s-.08,f=z1-.08;gr([-e,T.Re-.5],[-e,f]);gr([-e,f],[0,f]);gr([0,f],[e,f]);gr([e,f],[e,T.Re-.5])}
 else{const N=20;for(let i=0;i<N;i++){const a=i*2*PI/N,c=(i+1)*2*PI/N,m=(a+c)/2,p=(r,q,y)=>rod(r,q,y);for(const s of[1,-1])b.push(P(quadro_([0,s,0],p(T.Re-.1,a,H-(s<0?.18:.014)),p(T.Rg,a,H-(s<0?.18:0)),p(T.Rg,c,H-(s<0?.18:0)),p(T.Re-.1,c,H-(s<0?.18:.014))),s>0?(i%2?'#b9834d':'#c28d56'):'#6b4528',[0,0,0],[0,0,0],1,.04));b.push(P(quadro_([sin(m),0,cos(m)],p(T.Rg,a,H-.18),p(T.Rg,c,H-.18),p(T.Rg,c,H),p(T.Rg,a,H)),'#70492b'));gr([sin(a)*(T.Rg-.08),cos(a)*(T.Rg-.08)],[sin(c)*(T.Rg-.08),cos(c)*(T.Rg-.08)]);if(i%4==0)b.push(viga([sin(a)*T.Re,H-1.3,cos(a)*T.Re],[sin(a)*(T.Rg-.2),H-.15,cos(a)*(T.Rg-.2)],.07,'#6b4528',5))}}
 return junta(b)}
/* cais níveis 2 a 4, modelo simples (o chat dos gráficos troca). Vai por cima do cais de sempre. Origem na ponta, na altura do deque; z cresce para a terra. A jangada para em z -3,7 */
function fazCais(nv){const b=[],MAD=['#c08a55','#ad7947','#cc9a63'],CZ='#3f4b53',CORDA='#e8d6a0',PED='#a7a396',c=CAISES[nv].plat,FE=nv>3;
 const poste=(x,z,h,cor=FE?CZ:'#7a553a')=>b.push(P(cil(.11,.14,h+4,6),cor,[x,(h-4)/2,z],[0,0,0],1,.05)),lamp=(x,z,s)=>{poste(x,z,2.6);b.push(viga([x,2.5,z],[x+s*.42,2.5,z],.035,'#5a3c25',4),...lanterna(x+s*.4,2.1,z,.16))},corda=(p,q,y0=.8)=>{const f=[0,1,2,3].map(i=>[p[0]+(q[0]-p[0])*i/3,y0-.22*(1-(i/1.5-1)**2),p[1]+(q[1]-p[1])*i/3]);for(let i=0;i<3;i++)b.push(viga(f[i],f[i+1],.028,CORDA,3))};
 // portal na entrada, com bandeirolas
 for(const s of[-1,1]){poste(s*1.62,12.3,4.5);b.push(P(cub(.42,.5,.42),PED,[s*1.62,.1,12.3],[0,0,0],1,.06))}b.push(P(cub(4.1,.2,.24),'#8a5f3a',[0,4.4,12.3]),P(cub(1.9,.52,.12),'#d9a466',[0,4.8,12.32]),P(cub(1.6,.07,.15),'#8a5f3a',[0,4.8,12.33]));for(let i=0;i<6;i++){const x=-1.25+i*.5;b.push(P(con(.13,.34,3),i%2?'#fbf4e6':'#e8452f',[x,4.16,12.16],[PI,0,0],1,.02))}for(const s of[-1,1])b.push(...lanterna(s*1.3,3.9,12.2,.24));
 lamp(1.62,c?6.4:3.7,-1);lamp(-1.62,c?8.6:7,1);b.push(...barril(1.95,-.02,8.9,.9),...caixote(1.95,-.02,9.7,.6,.3));b.push(P(cub(1,.1,2.1),MAD[0],[1.95,-.07,9.3]));for(const z of[8.5,10.1])b.push(viga([1.4,-.9,z],[2.35,-.12,z],.06,'#6b4528',4));
 if(c){const[w,z0,z1]=c,n=round((z1-z0)/.5),d=(z1-z0)/n;for(let i=0;i<n;i++)for(const s of[-1,1]){const l=w-1.3;b.push(P(taboa(l,.12,d-.05),FE&&(i==0||i==n-1)?'#b5b0a1':MAD[(i*2+(s>0))%3],[s*(1.3+l/2),-.055,z0+d*(i+.5)],[0,0,0],1,.05))}
  for(const s of[-1,1]){b.push(P(cub(w-1.2,.2,.16),'#6f4a2e',[s*(1.2+(w-1.2)/2),-.2,z0+.2]),P(cub(w-1.2,.2,.16),'#6f4a2e',[s*(1.2+(w-1.2)/2),-.2,z1-.2]));for(const x of[w-.15,2.6])for(const z of[z0+.2,z1-.2])b.push(FE?P(tubo(.26,.34,4.2,7),PED,[s*x,-2.2,z],[0,0,0],1,.08,{b:[-2.4,-.8,'#4b5a4c']}):P(cil(.13,.17,4.2,6),'#7a553a',[s*x,-2.15,z],[0,0,0],1,.06,{b:[-1.7,-.6,'#3a4a35']}));
   // grade de corda, aberta na frente para embarcar
   for(const[x,z]of[[w-.1,z0+.1],[w-.1,z1-.1],[2.2,z1-.1],[w-.1,(z0+z1)/2]])b.push(P(cil(.07,.08,1,5),FE?CZ:'#7a553a',[s*x,.45,z]));corda([s*(w-.1),z0+.1],[s*(w-.1),(z0+z1)/2]);corda([s*(w-.1),(z0+z1)/2],[s*(w-.1),z1-.1]);corda([s*(w-.1),z1-.1],[s*2.2,z1-.1])}
  // cobertura de um lado, guindaste do outro
  const x0=-w+.35,x1=-1.9;for(const x of[x0,x1])for(const z of[z0+.35,z1-.35])b.push(P(cil(.08,.1,2.6,5),FE?CZ:'#7a553a',[x,1.25,z]));const mx=(x0+x1)/2,mz=(z0+z1)/2,bx=(x1-x0)/2+.35,bz=(z1-z0)/2+.3,A=[mx,3.5,mz],Q=[[mx-bx,2.5,mz+bz],[mx+bx,2.5,mz+bz],[mx+bx,2.5,mz-bz],[mx-bx,2.5,mz-bz]];for(let i=0;i<4;i++){const p=Q[i],q=Q[(i+1)%4],D=[(p[0]+q[0])/2-mx,.8,(p[2]+q[2])/2-mz];for(const s of[1,-1]){const g=new T.BufferGeometry(),v=s>0?[p,q,A]:[q,p,A];g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));b.push(P(g,s>0?(FE?(i%2?'#2f6f8f':'#fbf4e6'):(i%2?'#e0bc6c':'#d3ab58')):'#7c5c31',[0,0,0],[0,0,0],1,.03))}}
  b.push(...caixote(x0+.5,0,z0+.9,.62,.2),...caixote(x0+.55,.62,z0+.95,.46,.6),...barril(x0+.5,0,z1-.95,1));
  const gx=w-.9,gz=mz+.4;b.push(P(cub(.8,.24,.8),FE?PED:'#8a5f3a',[gx,.1,gz]),P(cil(.13,.17,3.4,6),FE?CZ:'#7a553a',[gx,1.8,gz]),viga([gx,3.3,gz],[gx-.5,3.9,gz-3.2],.09,FE?CZ:'#8a5f3a',5),viga([gx,1.5,gz],[gx-.3,3.62,gz-1.9],.06,FE?CZ:'#8a5f3a',4),viga([gx-.48,3.85,gz-3.1],[gx-.48,2.1,gz-3.1],.02,CORDA,3),...caixote(gx-.48,1.55,gz-3.1,.5,.4));
  if(FE){poste(w-.4,z0+.4,6.2,CZ);const f=[w-.4,z0+.4];for(const s of[1,-1])b.push(P(face(...(s>0?[[f[0],4.7,f[1]],[f[0]+1.5,4.8,f[1]],[f[0]+1.5,5.7,f[1]],[f[0],5.9,f[1]]]:[[f[0]+1.5,4.8,f[1]],[f[0],4.7,f[1]],[f[0],5.9,f[1]],[f[0]+1.5,5.7,f[1]]])),'#e8452f',[0,0,0],[0,0,0],1,.03));lamp(-w+.3,z0+.15,1);lamp(1.7,z0+.15,1);for(const z of[2.2,5.5,8.8])for(const s of[-1,1])b.push(P(tubo(.3,.36,4,7),PED,[s*1.42,-2.15,z],[0,0,0],1,.08,{b:[-2.4,-.8,'#4b5a4c']}))}}
 return assenta(junta(b),-1.6,-.1,.5)}
/* cercado, modelo simples (o chat dos gráficos troca). Os pontos são os da ilha: cada mourão assenta no chão embaixo dele. A porteira é uma malha à parte, com a dobradiça na origem */
function fazCerca(m,A,nv){const C=CERCA[nv],b=[],MAD=nv>1?'#a9713f':'#b98753',ES='#7a553a',W=(a,c,h=0)=>{const[x,z]=doFarol(A,a,c);return[x,altM(m,x,z)+h,z]},mour=(a,c,h=1.15,r=.09)=>{const[x,y,z]=W(a,c);b.push(P(cil(r,r*1.2,h+.5,6),ES,[x,y+h/2-.25,z],[0,0,0],1,.07,{b:[y-.2,y+.5,'#5b3f2a']}),P(con(r*1.05,.14,6),'#c79a68',[x,y+h+.07,z]));if(nv>1)b.push(P(tubo(.2,.26,.3,6),'#a7a396',[x,y+.08,z],[0,0,0],1,.08))};
 const lado=(p,q)=>{const n=max(1,round(hypot(q[0]-p[0],q[1]-p[1])/1.5)),em=i=>[p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n];for(let i=0;i<=n;i++)mour(...em(i));for(let i=0;i<n;i++)for(const h of nv>1?[.32,.64,.96]:[.42,.86]){const u=W(...em(i),h),v=W(...em(i+1),h);b.push(viga(u,v,.055,i%2?MAD:'#c79a68',4,.048))}};
 const{l,f,t}=C,g=PORTEIRA;lado([-l,-t],[l,-t]);lado([-l,-t],[-l,f]);lado([l,-t],[l,f]);lado([-l,f],[-g,f]);lado([g,f],[l,f]);
 for(const s of[-1,1])mour(s*g,f,nv>1?2.5:1.5,.12);if(nv>1){const u=W(-g-.25,f,2.45),v=W(g+.25,f,2.45);b.push(viga(u,v,.1,'#8a5f3a',5));const[x,y,z]=W(0,f,2.12);b.push(P(cub(1.1,.36,.08),'#d9a466',[x,y,z],[0,A[2],0]))}
 // cocho com palha e, no nível 2, um abrigo no fundo
 {const[x,y,z]=W(l-.75,-t+1.5),r=[0,A[2],0],em=(g,k,p)=>b.push(P(g,k,[x,y,z],r,1,.05)),c=nv>1?'#a7a396':'#9a6a3e';em(cub(.6,.34,1.7).translate(0,.3,0),c);em(cub(.44,.06,1.52).translate(0,.47,0),'#e0bc6c');for(const s of[-1,1])em(cub(.5,.2,.14).translate(0,.06,s*.6),ES);for(let i=0;i<5;i++)em(con(.13,.2,4).translate((i%2-.5)*.18,.55,-.56+i*.28),i%2?'#d3ab58':'#e9ca80')}
 {const[x,y,z]=W(-l+.7,-t+.75);b.push(P(cil(.42,.46,.62,9),'#e0bc6c',[x,y+.3,z],[0,0,0],1,.07),P(tubo(.44,.44,.06,9),'#a07c3a',[x,y+.3,z]))}
 if(nv>1){const x0=-l+.35,x1=-l+3.1,z0=-t+.35,z1=-t+2.6,yb=max(...[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].map(q=>W(...q)[1])),T=(a,c,h)=>{const[x,z]=doFarol(A,a,c);return[x,yb+h,z]};for(const a of[x0,x1])for(const c of[z0,z1]){const u=W(a,c,-.3),v=T(a,c,c==z0?1.75:2.25);b.push(viga(u,v,.09,ES,5))}
  const e=.3,q=[T(x0-e,z1+e,2.42),T(x1+e,z1+e,2.42),T(x1+e,z0-e,1.72),T(x0-e,z0-e,1.72)],d=q.map(p=>[p[0],p[1]-.1,p[2]]);b.push(P(quadro_([0,1,0],...q),'#dcb768',[0,0,0],[0,0,0],1,.02),P(quadro_([0,-1,0],...d),'#7c5c31',[0,0,0],[0,0,0],1,.02));for(let i=0;i<4;i++){const k=(i+1)%4;b.push(P(face(q[i],q[k],d[k],d[i]),'#b98d43'),P(face(q[k],q[i],d[i],d[k]),'#b98d43'))}
  b.push(...lanterna(...T(x1,z1+.2,1.95),.12))}
 return junta(b)}
let gPort=null;const portaG=()=>gPort||(gPort=(()=>{const w=PORTEIRA*2-.26,b=[];for(const h of[.3,.62,.94])b.push(P(cub(w,.09,.06),h==.62?'#c79a68':'#b98753',[w/2,h,0],[0,0,0],1,.05));for(const x of[.05,w-.05])b.push(P(cub(.09,.86,.08),'#8a5f3a',[x,.6,0],[0,0,0],1,.05));b.push(viga([.08,.3,0],[w-.08,.94,0],.035,'#8a5f3a',4));return junta(b)})());
const CAISG=[],caisG=nv=>CAISG[nv]||(CAISG[nv]=fazCais(nv));
/* ───────── forja: monta pedra, reboco, madeira e ferro para o farol e a casa no morro (Média e Alta) ─────────
   roda: peça redonda feita de um perfil [raio, altura]; hexa e caixa: peças de seis lados; haste: peça comprida e redonda; parede: parede redonda com buracos de porta e janela.
   aS (só na Alta): onde ler o relevo, em metros, e o tipo: 1 parede de pedra, 2 reboco pintado, 3 madeira, 4 ferro, 5 vidro, 6 telha, 7 pedra solta, 8 laje do chão */
const novaGeo=()=>new T.BufferGeometry();
function forja(alta,sem,rel=alta){
 const p=[],n=[],c=[],g=[],u=[],k=sorteio(sem),cA=new T.Color(),F={alta,k,so:null},sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],som=(a,b,q=1)=>[a[0]+b[0]*q,a[1]+b[1]*q,a[2]+b[2]*q],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],un=a=>{const l=hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
 const cor=F.cor=(h,j=0,m=1)=>{const q=m*(1+(k()-.5)*2*j);cA.set(h);return[min(1,cA.r*q),min(1,cA.g*q),min(1,cA.b*q)]};
 // ponto: [lugar, normal, cor, [u, v], tipo, luz]
 const tri=F.tri=(A,B,C)=>{const N=cruz(sub(B[0],A[0]),sub(C[0],A[0])),s=dot(N,A[1])+dot(N,B[1])+dot(N,C[1]);if(dot(N,N)<1e-12)return;if(s<0)[B,C]=[C,B];if(F.so&&!F.so(som(som(A[0],B[0]),C[0]).map(v=>v/3),un(s<0?N.map(v=>-v):N)))return;for(const v of[A,B,C]){p.push(...v[0]);n.push(...v[1]);c.push(...v[2]);u.push(v[3][0],v[3][1],v[4]);g.push(v[5]||0)}};
 const quad=F.quad=(A,B,C,D)=>{tri(A,B,C);tri(A,C,D)};
 F.roda=(pf,N,h,tipo,o={})=>{const{a0=0,a1=2*PI,j=.03,dentro,esc,chao}=o,gz=o.g||0,sg=dentro?-1:1,R0=esc||max(...pf.map(q=>q[0]));let v=o.v||0;for(let i=0;i<pf.length-1;i++){const[r0,y0,h0]=pf[i],[r1,y1,h1]=pf[i+1],l=hypot(r1-r0,y1-y0)||1,nr=(y1-y0)/l*sg,ny=-(r1-r0)/l*sg,ca=h0||h,cb=h1||h0||h;
   for(let q=0;q<N;q++){const a=lerp(a0,a1,q/N),b=lerp(a0,a1,(q+1)/N),m=(a+b)/2,J=1+(k()-.5)*2*j,f=(r,y,t,e,hh,w)=>{const x=sin(t)*r,z=cos(t)*r,s=alta||o.liso?t:m;return[[x,y,z],[sin(s)*nr,ny,cos(s)*nr],cor(hh,0,J*(o.m?o.m(y,r):1)),chao?[x,z]:[t*R0,w],tipo,gz]};
    quad(f(r0,y0,a,0,ca,v),f(r0,y0,b,0,ca,v),f(r1,y1,b,1,cb,v+l),f(r1,y1,a,1,cb,v+l))}v+=l}};
 // oito cantos: quatro da frente e os quatro de trás, na mesma ordem. tira: lados que não aparecem (f frente, b trás, 0 a 3 as beiradas)
 F.hexa=(A,B,h,tipo,o={})=>{const L={f:A,b:B,0:[A[0],A[1],B[1],B[0]],1:[A[1],A[2],B[2],B[1]],2:[A[2],A[3],B[3],B[2]],3:[A[3],A[0],B[0],B[3]]},m=[...A,...B].reduce((s,q)=>som(s,q),[0,0,0]).map(v=>v/8),J=1+(k()-.5)*2*(o.j??.07),du=k()*7,dv=k()*7;for(const t in L){if(o.tira&&o.tira.includes(t))continue;const q=L[t],e1=hypot(...sub(q[1],q[0])),e2=hypot(...sub(q[3],q[0]));let N=un(cruz(sub(q[1],q[0]),sub(q[2],q[0])));if(!dot(N,N))N=un(cruz(sub(q[2],q[0]),sub(q[3],q[0])));if(dot(N,sub(q[0],m))<0)N=N.map(v=>-v);const uv=(tipo==1?abs(q[3][1]-q[0][1])>=abs(q[1][1]-q[0][1]):e2>=e1)?[[0,0],[e1,0],[e1,e2],[0,e2]]:[[0,0],[0,e1],[e2,e1],[e2,0]];quad(...q.map((w,i)=>[w,N,cor(h,0,J*(o.m?o.m(w):1)*(N[1]<-.5?.72:1)),[uv[i][0]+du,uv[i][1]+dv],tipo,o.g||0]))}};
 // caixa: meio e três meios-lados
 F.caixa=(q,X,Y,Z,h,tipo,o)=>{const f=(a,b,d)=>[q[0]+X[0]*a+Y[0]*b+Z[0]*d,q[1]+X[1]*a+Y[1]*b+Z[1]*d,q[2]+X[2]*a+Y[2]*b+Z[2]*d];F.hexa([f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1)],[f(-1,-1,-1),f(1,-1,-1),f(1,1,-1),f(-1,1,-1)],h,tipo,o)};
 // caixa encostada numa parede redonda: ângulo, raio, altura, desvio para o lado e meios-tamanhos (lado, altura, fundo)
 F.cx=(a,r,y,x,hx,hy,hz,h,tipo,o={})=>{const R=[sin(a),0,cos(a)],X=[cos(a),0,-sin(a)],t=o.t||0,q=[R[0]*r+X[0]*x,y,R[2]*r+X[2]*x];F.caixa(q,[X[0]*cos(t)*hx,sin(t)*hx,X[2]*cos(t)*hx],[-X[0]*sin(t)*hy,cos(t)*hy,-X[2]*sin(t)*hy],[R[0]*hz,0,R[2]*hz],h,tipo,o)};
 F.haste=(A,B,r,N,h,tipo,o={})=>{const d=un(sub(B,A)),l=hypot(...sub(B,A)),r2=o.r2??r,e=un(cruz(d,abs(d[1])>.9?[1,0,0]:[0,1,0])),w=cruz(d,e),J=1+(k()-.5)*2*(o.j??.05),du=k()*3,pt=(C,q,t,v)=>{const a=t/N*2*PI,s=alta||o.liso?a:(t+(o.meio||0))/N*2*PI,nn=[e[0]*cos(s)+w[0]*sin(s),e[1]*cos(s)+w[1]*sin(s),e[2]*cos(s)+w[2]*sin(s)],x=[e[0]*cos(a)+w[0]*sin(a),e[1]*cos(a)+w[1]*sin(a),e[2]*cos(a)+w[2]*sin(a)];return[som(C,x,q),nn,cor(h,0,J*(o.m?o.m(som(C,x,q)):1)),[a*r+du,v+du],tipo,o.g||0]};for(let t=0;t<N;t++)quad(pt(A,r,t,0),pt(A,r,t+1,0),pt(B,r2,t+1,l),pt(B,r2,t,l));if(o.topo)for(let t=0;t<N;t++){const f=(C,q,a,nn)=>[som(C,[e[0]*cos(a)+w[0]*sin(a),e[1]*cos(a)+w[1]*sin(a),e[2]*cos(a)+w[2]*sin(a)],q),nn,cor(o.topo,0,J),[cos(a)*q,sin(a)*q],tipo,o.g||0],a=t/N*2*PI,b=(t+1)/N*2*PI;tri(f(B,0,a,d),f(B,r2,a,d),f(B,r2,b,d))}};
 /* parede redonda. raio: em função da altura; ys: alturas das fiadas; bur: buracos [ângulo, y0, y1, meia largura]; hs: cor de cada fiada. solta: pedras desencontradas, uma cor para cada (Média) */
 F.parede=(raio,ys,bur,N,hs,tipo,o={})=>{const sg=o.dentro?-1:1,R0=raio(ys[0]);
  // pedras desencontradas deixam fresta: uma parede lisa logo atrás fecha e faz a junta de massa
  if(o.solta){const q=ys[0],w=ys[ys.length-1],f=R0*(1-cos(PI/N))+.02;F.parede(y=>raio(y)-sg*f,[q,w],bur,N,['#6f695c'],tipo,{dentro:o.dentro,g:o.g})}
 for(let i=0;i<ys.length-1;i++){const lim=[ys[i],ys[i+1]];for(const b of bur)for(const q of[b[1],b[2]])if(q>ys[i]+.01&&q<ys[i+1]-.01)lim.push(q);lim.sort((a,b)=>a-b);const pd=o.solta?Array.from({length:N},()=>.86+k()*.24):null,des=o.solta&&i%2?.5:0;
   for(let e=0;e<lim.length-1;e++){const y0=lim[e],y1=lim[e+1],ym=(y0+y1)/2,bs=bur.filter(b=>b[1]<ym&&b[2]>ym).map(b=>{const m=Math.asin(b[3]/raio(ym));return[b[0]-m,b[0]+m]}),as=[];for(let q=0;q<=N;q++)as.push(-PI+(q+(q&&q<N?des:0))/N*2*PI);for(const b of bs)as.push(...b);as.sort((a,b)=>a-b);const nr=raio(y1)-raio(y0),ln=hypot(nr,y1-y0),cr=(y1-y0)/ln*sg,cy_=-nr/ln*sg;
    for(let q=0;q<as.length-1;q++){const a=as[q],b=as[q+1],m=(a+b)/2;if(b-a<1e-4||bs.some(b=>m>b[0]&&m<b[1]))continue;const J=pd?pd[floor(clamp((m+PI)/(2*PI)*N-des+N,0,2*N))%N]:1+(k()-.5)*.03,f=(t,y)=>{const r=raio(y),s=alta?t:m;return[[sin(t)*r,y,cos(t)*r],[sin(s)*cr,cy_,cos(s)*cr],cor(hs[i%hs.length],0,J*(o.m?o.m(y):1)),[t*R0,y],tipo,o.g||0]};quad(f(a,y0),f(b,y0),f(b,y1),f(a,y1))}}}};
 // junta uma lista de peças do jeito antigo (lanterna, viga...)
 F.poe=(l,tipo=4)=>{const q=junta(l).attributes,P_=q.position.array,N_=q.normal.array,C_=q.color.array;for(let i=0;i<P_.length;i+=3){if(i%9==0&&F.so){const m=[0,1,2].map(e=>(P_[i+e]+P_[i+3+e]+P_[i+6+e])/3);if(!F.so(m,[N_[i],N_[i+1],N_[i+2]])){i+=6;continue}}for(let e=0;e<3;e++){p.push(P_[i+e]);n.push(N_[i+e]);c.push(C_[i+e])}u.push(P_[i]+P_[i+2],P_[i+1],tipo);g.push(q.aG.array[i/3])}};
 F.conta=()=>p.length/3;
 F.fechaP=function*(){const q=new T.BufferGeometry();for(const[a,v,t]of[['position',p,3],['normal',n,3],['color',c,3],['aG',g,1],...(rel?[['aS',u,3]]:[])]){q.setAttribute(a,new T.Float32BufferAttribute(v,t));yield}q.computeBoundingSphere();return q};F.fecha=()=>tudo(F.fechaP());
 // monta uma parte em volta do meio e depois leva para o lugar, com giro
 F.em=(x,y,z,r,f)=>{const i=p.length,C=cos(r),S_=sin(r);f();for(let q=i;q<p.length;q+=3){let a=p[q],b=p[q+2];p[q]=x+a*C+b*S_;p[q+1]+=y;p[q+2]=z+b*C-a*S_;a=n[q];b=n[q+2];n[q]=a*C+b*S_;n[q+2]=b*C-a*S_}};
 F.L={p,n,c,g,u};
 // acrescenta uma peça pronta no fim, só para fazer sombra
 F.junta=o=>{const a=o.attributes;for(const[d,v]of[[p,a.position],[n,a.normal],[c,a.color],[g,a.aG]])for(const x of v.array)d.push(x);for(let i=0;i<a.position.count;i++)u.push(0,0,0)};return F}
/* na Alta, a peça detalhada leva no fim uma cópia simples: a tela desenha só a primeira parte, e a sombra só a segunda. Não custa chamada a mais */
const sombraS=o=>{o.onBeforeShadow=()=>{const g=o.geometry,q=g.userData.sb;if(q)g.setDrawRange(q[0],q[1])};o.onBeforeRender=()=>{const g=o.geometry,q=g.userData.sb;if(q)g.setDrawRange(0,q[0])};return o};
/* clarão das lâmpadas pintado nos pontos: L é [x, y, z, alcance], no eixo da própria peça */
const banha=(g,L,amb)=>tudo(banhaP(g,L,amb));function*banhaP(g,L,amb=0){const p=g.attributes.position.array,n=g.attributes.normal.array,q=g.attributes.aG.array;for(let i=0,j=0;i<q.length;i++,j+=3){if(i%8000===7999)yield;if(q[i]>1)continue;let s=amb;for(const[x,y,z,R]of L){const a=x-p[j],b=y-p[j+1],c=z-p[j+2],d=hypot(a,b,c);if(d<R){const e=1-d/R,u=(a*n[j]+b*n[j+1]+c*n[j+2])/(d||1);if(u>-.05)s+=e*e*(.3+.7*max(0,u))*1.45}}q[i]=min(1,max(q[i],s))}return g}
const PINT={AZ:'#efe7d6',VM:'#cf3b29',PED:'#a9a294',PEE:'#8f897c',FE:'#3d464c',MAD:'#a4744a',MAE:'#6d4a2f',LAT:'#d2a24a',LIMO:'#77805a'};
/* janela funda: moldura de pedra por fora, caixilho de madeira e vidro. dentro: a mesma, vista de dentro */
function janelaF(F,a,y0,y1,w,r,dentro){const{alta,cx}=F,ym=(y0+y1)/2,hy=(y1-y0)/2,s=dentro?-1:1,R=[sin(a),0,cos(a)],X=[cos(a),0,-sin(a)],pt=(x,y,q)=>[R[0]*q+X[0]*x,y,R[2]*q+X[2]*x],rf=r-s*(dentro?.02:.24),cp=dentro?'#cbbf9f':PINT.PED;
 // os quatro lados do buraco
 for(const[A,B,N]of[[[-w,y0],[-w,y1],[X[0],0,X[2]]],[[w,y0],[w,y1],[-X[0],0,-X[2]]],[[-w,y0],[w,y0],[0,1,0]],[[-w,y1],[w,y1],[0,-1,0]]]){const e=r+s*(dentro?.05:.03),h=F.cor(cp,.04,N[1]<0?.62:.85),f=(q,d,u,v)=>[pt(q[0],q[1],d),N,h,[u,v],7,dentro?.25:.5];F.quad(f(A,e,0,0),f(B,e,0,1),f(B,rf,.25,1),f(A,rf,.25,0))}
 F.quad(...[[-w,y0],[w,y0],[w,y1],[-w,y1]].map(([x,y])=>[pt(x,y,rf+s*.01),[R[0]*s,0,R[2]*s],F.cor(dentro?'#a9d3de':'#5f8d9c'),[x,y],5,dentro?.4:1.75]));
 const q=.045;for(const x of[-w+q,w-q,...(alta?[0]:[])])cx(a,rf+s*.04,ym,x,x?q:.022,hy,.04,PINT.MAE,3,{tira:'02'});for(const y of[y0+q,y1-q,ym+(alta?hy*.25:0)])cx(a,rf+s*.04,y,0,w,y==y0+q||y==y1-q?q:.022,.036,PINT.MAE,3,{tira:'13'});
 if(dentro)return;
 // pedras da moldura, soleira e verga em três peças
 const n=alta?3:1;for(const e of[-1,1])for(let i=0;i<n;i++){const h=hy/n,l=alta?.13+(i+(e>0))%2*.05:.14;cx(a,r+.01,y0+h*(2*i+1),e*(w+l-.02),l,h-(alta?.012:0),.09,PINT.PED,7,{j:.1,tira:'b'})}
 cx(a,r+.05,y0-.07,0,w+.24,.07,.16,PINT.PED,7,{tira:'b'});if(alta){for(const e of[-1,1])cx(a,r+.02,y1+.13,e*(w*.5+.14),w*.5+.10,.13,.1,PINT.PED,7,{j:.1,tira:'b',t:-e*.05});cx(a,r+.05,y1+.15,0,.10,.17,.11,'#b9b2a3',7,{tira:'b'})}else cx(a,r+.02,y1+.12,0,w+.2,.12,.1,PINT.PED,7,{tira:'b'})}
/* moldura de pedra da porta, em arco. y: altura do chão; zi, ze: fundo e frente */
function arcoF(F,y,zi,ze,larg){const{alta,k}=F,n=alta?5:3,h=1.9/n,W=VAO-.02,m=q=>lerp(.72,1,ss(y-.05,y+.7,q[1]));for(const s of[-1,1])for(let i=0;i<n;i++){const l=larg*(alta?(i%2?.42:.56):.5),d=alta?(k()-.5)*.03:0;F.caixa([s*(W+l),y+h*(i+.5),(zi+ze)/2+d],[l,0,0],[0,h/2-(alta?.008:0),0],[0,0,(ze-zi)/2],i%2?PINT.PED:'#b6afa0',7,{j:.09,m})}
 const N=alta?9:5;for(let i=0;i<N;i++){const t0=PI*i/N,t1=PI*(i+1)/N,ch=i==(N-1)/2,e=ch?.1:0,pt=(t,A,B,z)=>[cos(t)*A,y+1.9+sin(t)*B,z],f=z=>[pt(t0,W,.5,z),pt(t0,W+larg*.98,.5+larg*.98+e,z),pt(t1,W+larg*.98,.5+larg*.98+e,z),pt(t1,W,.5,z)];F.hexa(f(ze+(ch?.06:alta?(k()-.5)*.03:0)),f(zi),ch?'#c4bdae':i%2?PINT.PED:'#b2ab9c',7,{j:.08})}}
/* folha da porta, aberta para fora: tábuas, ferragens e travessas */
function folhaP(F,y,x,z,ang,L=1.34){const{alta,k}=F,dx=[cos(ang),0,sin(ang)],nz=[-sin(ang),0,cos(ang)],n=alta?6:3,at=(a,b,d)=>[x+dx[0]*a+nz[0]*d,y+b,z+dx[2]*a+nz[2]*d];
 for(let i=0;i<n;i++){const w=L/n,c=(i+.5)*w,q=abs(c-L/2)/(L/2),h=1.84+.5*Math.sqrt(max(0,1-q*q));F.caixa(at(c,h/2+.02,0),[dx[0]*(w/2-(alta?.006:0)),0,dx[2]*(w/2-(alta?.006:0))],[0,h/2,0],nz.map(v=>v*.03),['#7d5535','#8a603d','#744d2f'][i%3],3,{j:.08})}
 for(const s of[-1,1]){for(const h of[.42,1.72])F.caixa(at(L*.45,h,s*.042),dx.map(v=>v*L*.44),[0,.035,0],nz.map(v=>v*.014),PINT.FE,4);if(alta)for(const h of[.42,1.72])for(let i=0;i<5;i++)F.caixa(at(.12+i*.25,h,s*.062),dx.map(v=>v*.018),[0,.018,0],nz.map(v=>v*.01),'#59636a',4)}
 F.caixa(at(L*.86,1.02,.06),dx.map(v=>v*.03),[0,.11,0],nz.map(v=>v*.03),PINT.LAT,4)}
/* grade de ferro com corrimão de madeira, ao longo de uma linha de pontos [x, z]. d: distância entre as barras finas */
function gradeF(F,L,y,d){const{alta}=F;for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[c,e]=L[i+1],l=hypot(c-a,e-b),H=h=>[[a,y+h,b],[c,y+h,e]];F.haste(...H(.98),.045,alta?6:4,'#8a5f3a',3);F.haste(...H(.12),.02,alta?4:3,PINT.FE,4);if(alta)F.haste(...H(.86),.018,4,PINT.FE,4);else F.haste(...H(.55),.02,3,PINT.FE,4);if(!i||!(L[0][0]==c&&L[0][1]==e&&0)){F.haste([a,y,b],[a,y+1.0,b],.034,alta?6:4,PINT.FE,4);if(alta)F.haste([a,y,b],[a,y+.06,b],.065,6,PINT.FE,4,{topo:PINT.FE})}
  if(d){const n=max(1,round(l/d));for(let q=1;q<n;q++){const x=lerp(a,c,q/n),z=lerp(b,e,q/n);F.haste([x,y+.12,z],[x,y+.86,z],.012,3,PINT.FE,4)}}}const[a,b]=L[L.length-1];F.haste([a,y,b],[a,y+1.0,b],.034,alta?6:4,PINT.FE,4)}
/* lente do farol: anéis de vidro em volta da luz, presos em armação de latão */
function lenteF(F,y,r,h){const{alta}=F,n=alta?8:5,N=alta?16:9,pf=[];for(let i=0;i<=n;i++){const t=i/n*2-1,q=r*Math.sqrt(1-t*t*.62);pf.push([q*(alta?.93:1),y+t*h/2]);if(alta&&i<n)pf.push([q*1.03,y+(t+1.35/n)*h/2])}F.roda(pf,N,'#fff0c0',5,{g:2.7,j:.01});for(const s of[-1,1])F.roda([[r*.62,y+s*h/2-.05],[r*.70,y+s*h/2-.05],[r*.70,y+s*h/2+.05],[0,y+s*h/2+.05]],N,PINT.LAT,4,{j:.02});for(let i=0;i<(alta?6:4);i++){const a=i/(alta?6:4)*2*PI+.3,q=r*1.07;F.haste([sin(a)*r*.68,y-h/2,cos(a)*r*.68],[sin(a)*q,y,cos(a)*q],.018,alta?5:3,PINT.LAT,4);F.haste([sin(a)*q,y,cos(a)*q],[sin(a)*r*.68,y+h/2,cos(a)*r*.68],.018,alta?5:3,PINT.LAT,4)}}
/* telhado em sino, com beiral, bola, para-raios e cata-vento */
function chapeuF(F,y,r,h,ouro){const{alta}=F,N=alta?28:14,CT=ouro?'#d09a34':PINT.VM,n=alta?5:3,pf=[[r*.9,y-.08],[r,y-.06],[r,y+.05]];for(let i=1;i<=n;i++){const t=i/n;pf.push(ouro?[max(.16,r*pow(cos(t*PI/2),.86)),y+.05+h*sin(t*PI/2)]:[lerp(r,.16,pow(t,.82)),y+.05+h*pow(t,1.18)])}F.roda([[r*.55,y-.02],[r*.9,y-.08]].reverse(),N,PINT.MAE,3,{dentro:true});F.roda(pf.slice(0,3),N,PINT.FE,4);F.roda(pf.slice(2),N,CT,ouro?4:6,{m:q=>lerp(.82,1.04,ss(y,y+h,q))});if(ouro)for(let i=0;i<(alta?12:7);i++){const a=(i+.5)/(alta?12:7)*2*PI,Q=pf.slice(2).map(([q,e])=>[sin(a)*(q+.02),e,cos(a)*(q+.02)]);for(let e=0;e<Q.length-1;e++)F.haste(Q[e],Q[e+1],.045,alta?4:3,'#a8761f',4)}
 const t=y+h+.05,b=alta?5:3,B=[];for(let i=0;i<=b;i++){const a=i/b*PI;B.push([sin(a)*.2+.004,t+.16-cos(a)*.2])}F.roda([[.2,t-.1],[.12,t]],N/2,PINT.FE,4);F.roda(B,alta?10:7,PINT.LAT,4);F.haste([0,t+.3,0],[0,t+1.5,0],.022,alta?6:3,PINT.FE,4,{r2:.008});
 if(alta){const y1=t+.78,C=[.8,0,.6];F.haste([-C[0]*.42,y1,-C[2]*.42],[C[0]*.42,y1,C[2]*.42],.014,5,PINT.FE,4);F.haste([C[0]*.36,y1,C[2]*.36],[C[0]*.56,y1,C[2]*.56],.055,5,PINT.LAT,4,{r2:.003});F.caixa([-C[0]*.42,y1,-C[2]*.42],C.map(v=>v*.09),[0,.075,0],[-C[2]*.006,0,C[0]*.006],PINT.LAT,4);for(let i=0;i<4;i++){const a=i*PI/2+.2;F.haste([0,y1-.2,0],[sin(a)*.24,y1-.2,cos(a)*.24],.009,3,PINT.FE,4)}}}
/* miudezas de porto e de guardar */
function barrilF(F,x,y,z,r,h){const{alta}=F,n=alta?4:3,N=alta?12:8,pf=[],q=t=>r*(1+.17*sin(t*PI));for(let i=0;i<=n;i++)pf.push([q(i/n),h*i/n]);F.em(x,y,z,F.k()*6,()=>{F.roda(pf,N,'#8d6440',3);F.roda([[r*.99,h-.02],[0,h-.02]],N,'#6d4a2f',3,{chao:true});for(const t of alta?[.12,.36,.64,.88]:[.2,.8])F.roda([[q(t-.04)+.012,h*t-.028],[q(t+.04)+.012,h*t+.028]],N,PINT.FE,4)})}
function caixoteF(F,x,y,z,s,r){const{alta}=F,h=s/2;F.em(x,y,z,r,()=>{if(!alta){F.caixa([0,h,0],[h,0,0],[0,h,0],[0,0,h],'#a5764a',3,{tira:'0'});return}for(const[d,e]of[[[0,1],0],[[0,-1],0],[[1,0],1],[[-1,0],1]])for(let i=0;i<4;i++){const w=s/4,q=-h+w*(i+.5);e?F.caixa([d[0]*(h-.02),h,q],[.018,0,0],[0,h-.01,0],[0,0,w/2-.006],['#a5764a','#98693f','#b08050'][(i+F.k()*3|0)%3],3,{tira:'02'}):F.caixa([q,h,d[1]*(h-.02)],[w/2-.006,0,0],[0,h-.01,0],[0,0,.018],['#a5764a','#98693f','#b08050'][(i+F.k()*3|0)%3],3,{tira:'02'})}F.caixa([0,s-.02,0],[h-.02,0,0],[0,.015,0],[0,0,h-.02],'#94673d',3);for(const e of[.06,s-.05])for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])F.caixa([a*h,e,b*h],[a?.014:h+.014,0,0],[0,.045,0],[0,0,a?h+.014:.014],'#7a5535',3)})}
// corda frouxa entre dois pontos. q: quanto ela desce no meio
function cordaF(F,A,B,q,r=.025,n=F.alta?7:3){let u=null;for(let i=0;i<=n;i++){const t=i/n,v=[lerp(A[0],B[0],t),lerp(A[1],B[1],t)-q*(1-(2*t-1)**2),lerp(A[2],B[2],t)];if(u)F.haste(u,v,r,F.alta?4:3,'#dccb98',3,{j:.02});u=v}}
// rolo de corda no chão e corda enrolada num poste
function roloF(F,x,y,z,r,v=3){if(!F.alta){F.em(x,y,z,0,()=>F.roda([[r,0],[r,.12],[r*.5,.12]],7,'#cdb684',3));return}for(let e=0;e<v;e++)for(let i=0;i<10;i++){const a=i/10*2*PI,b=(i+1)/10*2*PI,q=r-e*.012;F.haste([x+sin(a)*q,y+.03+e*.05,z+cos(a)*q],[x+sin(b)*q,y+.03+e*.05,z+cos(b)*q],.03,4,'#cdb684',3)}}
function lacoF(F,x,y,z,r,v=4){F.em(x,y,z,0,()=>{if(!F.alta){F.roda([[r+.012,-.09],[r+.012,.09]],6,'#dccb98',3);return}for(let i=0;i<v;i++){const h=(i-v/2+.5)*.05;F.roda([[r,h-.026],[r+.026,h],[r,h+.026]],8,i%2?'#dccb98':'#cbb87f',3)}})}
// bandeira de pano, já ondulada, com a ponta em V e a estrela dos ventos. y: altura da ponta de cima; g: para onde aponta
function bandeiraF(F,x,y,z,L,h,c0,c1,g){const n=F.alta?10:4,C=cos(g),S_=sin(g),f=(u,v,e=0)=>{const a=u*L,b=sin(u*6.4)*.15*u+e;return[x+a*C+b*S_,y-v*h-u*u*.12,z+b*C-a*S_]},nn=(u,s)=>{const d=cos(u*6.4)*.15*6.4*u/L,l=hypot(1,d);return[(S_+d*-C)*s/l,.12*s,(C+d*S_)*s/l]},pt=(u,v,k,s,e=0)=>[f(u,v,e),nn(u,s),F.cor(k,0,.86+.16*cos(u*6.4)*s),[u*L,v*h],9];
 for(const s of[1,-1]){for(let e=0;e<n;e++){const u0=e/n,u1=(e+1)/n;for(const[a,b]of[[0,.5],[.5,1]]){const w=(u,v)=>pt(u,v,c0,s),k=u=>max(0,(u-.72)/.28)*.5;F.quad(w(u0,a?.5+k(u0):0),w(u1,a?.5+k(u1):0),w(u1,a?1:.5-k(u1)),w(u0,a?1:.5-k(u0)))}}
  const o=.40,r=h*.34/L,q=F.alta?8:4;for(let i=0;i<q;i++){const a=i/q*2*PI,b=PI/q,R=i%2?.6:1,p=(t,m)=>pt(o+sin(t)*r*m,.5-cos(t)*.34*m,c1,s,s*.012);F.tri(p(a-b,.22),p(a,R),p(a+b,.22));F.tri(p(a-b,.22),p(a+b,.22),pt(o,.5,c1,s,s*.012))}}}
/* estacas da casa no morro: travessas em X, amarração de corda, pedra no pé e lenha guardada onde ninguém passa em pé.
   L: pontos [x, z, chão, altura do piso]; par: pares de pontos vizinhos na mesma beirada. C: onde as peças da casa estão sendo montadas */
function*estacasF(C,L,par){const alta=QL>1,md=QL>0,F=forja(alta,77),N=alta?9:md?6:5,CO=['#7a5333','#845c3b','#70492d'];
 for(let i=0;i<L.length;i++){yield;const[x,z,c,y]=L[i],h=y-.16-c,cr=CO[i%3],m=v=>lerp(.55,1.02,ss(c-.1,c+.9,v[1]));if(alta){const q=(F.k()-.5)*.07,w=(F.k()-.5)*.07,a=[x,c-.3,z],b=[x+q,lerp(c,y,.5),z+w],d=[x,y-.16,z];F.haste(a,b,.165,N,cr,3,{r2:.145,m,j:.02});F.haste(b,d,.145,N,cr,3,{r2:.128,m,j:.02})}else F.haste([x,c-.3,z],[x,y-.16,z],.15,N,cr,3,{r2:.12,m});if(!md)continue;
  const n=alta?4:1;for(let e=0;e<n;e++){const a=i*1.7+e*1.6,r=alta?.13+F.k()*.08:.24;F.poe([P(amassa(ico3(r,alta?1:0),.34),e%2?'#9b9586':'#b0a999',[x+sin(a)*(alta?.2:.04),c+r*.25,z+cos(a)*(alta?.2:.04)],[a,a*2,e],[1.15,.75,1],.05,{b:[c-.05,c+r,'#6f7358']})],7)}
  if(h>.7)lacoF(F,x,y-.34,z,.13,alta?5:4)}
 for(const[i,j]of par){yield;const A=L[i],B=L[j],y=A[3],hA=y-A[2],hB=y-B[2];if(min(hA,hB)<1.05)continue;const n=max(1,round(min(hA,hB)/2.8)),dx=B[0]-A[0],dz=B[1]-A[1],l=hypot(dx,dz)||1,nx=-dz/l*.09,nz=dx/l*.09,pA=(t,s)=>[A[0]+nx*s,lerp(A[2]+.28,y-.30,t),A[1]+nz*s],pB=(t,s)=>[B[0]+nx*s,lerp(B[2]+.28,y-.30,t),B[1]+nz*s],r=md?.062:.05,q=alta?7:md?5:3;
  for(let t=0;t<n;t++){F.haste(pA(t/n,1),pB((t+1)/n,1),r,q,'#8a6341',3);F.haste(pB(t/n,-1),pA((t+1)/n,-1),r,q,'#7d5838',3);if(t){F.haste(pA(t/n,0),pB(t/n,0),r*1.15,q,'#74502f',3);if(md){lacoF(F,A[0],pA(t/n,0)[1],A[1],.15,3);lacoF(F,B[0],pB(t/n,0)[1],B[1],.15,3)}}
   if(alta){const m=pA(t/n,0).map((v,e)=>(v+pB((t+1)/n,0)[e]+pB(t/n,0)[e]+pA((t+1)/n,0)[e])/4);for(let e=0;e<3;e++)F.caixa([m[0],m[1]+(e-1)*.05,m[2]],[dx/l*.10,0,dz/l*.10],[0,.022,0],[nx*1.75,0,nz*1.75],e%2?'#dccb98':'#cbb87f',3)}}}
 // lenha empilhada na parte baixa, encostada numa estaca
 yield;if(md){let q=0;for(const[i,j]of par){const A=L[i],B=L[j],hA=A[3]-A[2],hB=B[3]-B[2],m=min(hA,hB);if(q>1||m<.7||max(hA,hB)>1.75)continue;q++;const dx=(B[0]-A[0])/3,dz=(B[1]-A[1])/3,x=(A[0]+B[0])/2,z=(A[1]+B[1])/2,g=max(A[2],B[2]);for(let e=0;e<3;e++)for(let u=0;u<4-e;u++){const s=(u-(3-e)/2)*.25,r=.10+F.k()*.025,c=[x,g+.1+e*.2,z],a=[c[0]+dx*.42-dz*s,c[1],c[2]+dz*.42+dx*s],b=[c[0]-dx*.42-dz*s,c[1],c[2]-dz*.42+dx*s];F.haste(a,b,r,alta?8:5,'#7b5a3c',3,{topo:'#c79a68'});F.haste(b,a,r*.99,alta?8:5,'#7b5a3c',3,{topo:'#c79a68'})}}}
 for(const[d,o]of[['pos','p'],['nor','n'],['col','c'],['bri','g'],['sup','u']]){yield;for(const v of F.L[o])C[d].push(v)}yield}
/* ───────── farol da Média e da Alta. As medidas são as de FAROL (mundo.js). Mesma divisão do modelo simples: base, fora e dentro; fuste é o "fora" sem o que fica acima do piso de cima, para quem está na sacada ───────── */
// janelas: [ângulo, altura do meio]; cada uma fica pouco acima do degrau que passa por ela
const JANF=nv=>{const H=FAROL[nv].H,l=[];for(let s=4.43;s/(2*PI)*3.2+1.62<H-1;s+=3.72){let a=(INI+s)%(2*PI);if(a>PI)a-=2*PI;if(abs(a)>2.8)a=Math.sign(a)*2.8;l.push([a,s/(2*PI)*3.2+1.62])}return l},JAL=.3,JAH=.46,vaoJ=(l,w=JAL)=>l.map(([a,y])=>[a,y-JAH,y+JAH,w]);
// luz por dentro: uma lanterna na parede a cada volta e pouco da escada
const lampF=nv=>{const T=FAROL[nv],l=[];for(let s=1.3;s<T.voltas*2*PI-1;s+=6.9){const a=INI+s;l.push([sin(a)*(T.Ri-.24),s/(2*PI)*T.passo+2.0,cos(a)*(T.Ri-.24),a])}return l};
function salaLuz(F,yG,rg,rl,luz,rt){const{alta}=F,N=alta?22:12;// sacada de ferro, sala da luz, lente e telhado
 F.roda([[rl*1.12,yG-.62],[rl*1.2,yG-.5],[rg-.16,yG-.14],[rg,yG-.12],[rg,yG],[rl*.8,yG]],N,'#57616a',4);const G=[];for(let i=0;i<=(alta?16:10);i++){const a=i/(alta?16:10)*2*PI;G.push([sin(a)*(rg-.09),cos(a)*(rg-.09)])}gradeF(F,G,yG,alta?.24:0);
 const y1=yG+.42,y2=luz+.95,n=8;F.roda([[rl,yG],[rl,y1-.05],[rl+.06,y1-.04],[rl+.06,y1+.02],[rl-.12,y1+.02]],N,PINT.VM,2);for(let i=0;i<n;i++){const a=(i+.5)/n*2*PI,x=sin(a)*rl,z=cos(a)*rl;F.haste([x,y1,z],[x,y2,z],.032,alta?5:3,PINT.FE,4)}
 for(const y of alta?[lerp(y1,y2,.34),lerp(y1,y2,.68),y2-.03]:[y2-.03])F.roda([[rl-.03,y-.025],[rl+.02,y-.025],[rl+.02,y+.025],[rl-.03,y+.025]],alta?16:12,PINT.FE,4,{j:.01});
 F.roda([[.34,yG],[.24,yG+.25],[.2,luz-.8],[.34,luz-.66]],alta?14:7,PINT.FE,4);lenteF(F,luz,rl*.52,1.3);chapeuF(F,y2,rt,rt*.82)}
const torreR=(...a)=>tudo(torreP(...a));function*torreP(nv,alta){const T=FAROL[nv],{Ri,Re,H}=T,N=alta?30:18,raio=y=>lerp(Re+.4,Re,clamp(y/H,0,1)),n=nv>2?2*floor((H-2.4)/3.6)+1:3,h=(H-2.4)/n,J=JANF(nv),F=forja(alta,700+nv),porta=[0,-.01,2.4,VAO],bur=[porta,...vaoJ(J)],fi=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
 // fuste: pedra embaixo e faixas de reboco pintado
 yield;F.parede(raio,alta?[0,2.4]:fi(0,2.4,6),bur,N,alta?['#b3ac9c']:['#b1aa9a','#a59e8f','#bab3a4'],1,{solta:!alta,m:y=>lerp(.74,1.04,ss(-.1,1.1,y))});
 yield;F.parede(raio,fi(2.4,H,n),bur,N,[PINT.VM,PINT.AZ],2);
 yield;{const r=raio(2.4);F.roda([[r-.02,2.28],[r+.09,2.33],[r+.13,2.40],[r+.13,2.50],[r+.05,2.56],[r-.03,2.58]],N,'#b9b2a2',7,{m:y=>y>2.45?1.04:.9});if(nv<3)F.roda([[Re,H-.5],[Re+.12,H-.4],[Re+.12,H-.24],[Re,H-.2]],N,'#b9b2a2',7)}
 yield;if(nv>3){const q=nv>4?7:5,hc=nv>4?6.4:4.4,fu=nv>4?.80:.64;for(let i=0;i<q;i++){const a=lerp(1.12,2*PI-1.12,i/(q-1)),R=[sin(a),0,cos(a)],X=[cos(a),0,-sin(a)],w=nv>4?.36:.3,pt=(x,y,r)=>[R[0]*r+X[0]*x,y,R[2]*r+X[2]*x],r0=raio(0),lados=(y0,y1,f0,f1,w0,w1,h,t,tira)=>F.hexa([pt(-w0,y0,raio(y0)+f0),pt(w0,y0,raio(y0)+f0),pt(w1,y1,raio(y1)+f1),pt(-w1,y1,raio(y1)+f1)],[pt(-w0,y0,raio(y0)-.12),pt(w0,y0,raio(y0)-.12),pt(w1,y1,raio(y1)-.12),pt(-w1,y1,raio(y1)-.12)],h,t,{tira,m:v=>lerp(.74,1.03,ss(0,1.2,v[1]))});
   lados(0,.34,fu+.02,fu+.02,w+.07,w+.07,'#b9b2a2',7,'b');lados(.34,hc*.55,fu-.06,fu*.62,w,w*.94,'#b1aa9a',1,'b0');lados(hc*.55,hc*.55+.14,fu*.62+.07,fu*.62+.05,w+.05,w+.05,'#bdb6a6',7,'b');lados(hc*.55+.14,hc-.3,fu*.56,fu*.30,w*.9,w*.84,'#b1aa9a',1,'b0');lados(hc-.3,hc+.12,fu*.30+.07,.01,w*.84+.05,w*.5,'#bdb6a6',7,'b')}}
 yield;if(nv>3)for(let i=2;i<n;i+=nv>4?1:2){const y=2.4+i*h,r=raio(y);if(J.some(([,q])=>abs(q-y)<JAH+.12))continue;F.roda([[r-.01,y-.09],[r+.08,y-.03],[r-.01,y+.08]],N,nv>4&&i%2?PINT.LAT:'#b9b2a2',nv>4&&i%2?4:7)}
 yield;for(const[a,y]of J)janelaF(F,a,y-JAH,y+JAH,JAL,raio(y));
 yield;const zi=Math.sqrt(Ri*Ri-.5),ze=raio(0)+.13;arcoF(F,0,zi,ze,.34);folhaP(F,.02,-(VAO+.03),ze+.06,PI+.40);F.caixa([0,-.02,(zi+ze)/2+.05],[VAO,0,0],[0,.035,0],[0,0,(ze-zi)/2+.08],'#8f897c',7);
 // lanterna da porta, num braço de ferro
 yield;{const y=3.02,z=raio(3)-.02;F.haste([0,y,z],[0,y,ze+.52],.026,alta?6:4,PINT.FE,4);F.haste([0,y-.42,z],[0,y-.02,ze+.3],.018,alta?5:3,PINT.FE,4);F.poe(lanterna(0,y-.30,ze+.46,.1))}
 // mureta em volta da escada: fica no fuste, para quem está em cima ver onde não passa
 yield;const ab=nv<3?Math.asin(VAO/Re):ABRE,mu=r=>[[0,H-.21,H+.56,sin(ab)*r]];F.parede(()=>Re,[nv<3?H-.2:H-.02,H+.55],mu(Re),N,[PINT.AZ],2);F.parede(()=>Re-.17,[H-.02,H+.55],mu(Re-.17),N,['#d8ccb0'],2,{dentro:true});{const e=nv<3?0:.05;F.roda([[Re+e,H+.5],[Re+e,H+.6],[Re-.17-e,H+.6],[Re-.17-e,H+.5]],N,nv<3?'#b9b2a2':PINT.FE,nv<3?7:4,{a0:ab,a1:2*PI-ab})}for(const s of[1,-1])F.cx(s*ab,Re-.085,H+.29,0,.035,.31,.12,nv<3?'#b9b2a2':PINT.FE,nv<3?7:4);
 yield;const nF=F.conta();
 yield;if(nv<3){const y=H+2.4,pt=[0,H-.01,y,VAO],jn=[[1.95,H+1.4],[-1.95,H+1.4]];F.parede(()=>Re,alta?[H+.55,y]:fi(H+.55,y,2),[pt,...vaoJ(jn)],N,[PINT.AZ],2);for(const[a,q]of jn)janelaF(F,a,q-JAH,q+JAH,JAL,Re);arcoF(F,H,zi,Re+.12,.26);
  F.roda([[Re-.02,y-.04],[Re+.10,y+.02],[Re+.14,y+.10],[Re+.30,y+.16],[Re+.30,y+.27],[Re+.2,y+.28]],N,'#b9b2a2',7);F.roda([[Re+.36,y+.26],[Re+.36,y+.32],[1.9,y+.55],[1.16,y+.98]],N,PINT.VM,6,{m:q=>lerp(.86,1.04,ss(y,y+1,q))});
  const yG=T.luz-1.05,r=q=>lerp(1.24,1.1,clamp((q-y-.8)/(yG-y-.8),0,1)),b=yG-.55;F.parede(r,[y+.75,lerp(y+.75,b,.42),lerp(y+.75,b,.72),b+.1],[],alta?24:12,[PINT.AZ,PINT.VM,PINT.AZ],2);salaLuz(F,yG,1.78,.98,T.luz,1.32)}
 else{const y=H+3.2,al=ab,K=alta?10:8;
  const ps=[];for(let i=0;i<=K;i++)ps.push(lerp(al,2*PI-al,i/K));for(const a of ps){const x=sin(a)*(Re-.08),z=cos(a)*(Re-.08);F.haste([x,H+(a==ps[0]||a==ps[K]?0:.6),z],[x,y,z],.055,alta?7:4,PINT.FE,4)}
  for(const q of alta?[1.28,1.96,2.64]:[1.9])for(let i=0;i<K;i++){const m=alta?3:1;for(let e=0;e<m;e++){const a=lerp(ps[i],ps[i+1],e/m),b=lerp(ps[i],ps[i+1],(e+1)/m);F.haste(rod(Re-.08,a,H+q),rod(Re-.08,b,H+q),.024,alta?4:3,PINT.FE,4)}}for(let i=0;i<6;i++)F.haste(rod(Re-.08,lerp(-al,al,i/6),H+2.64),rod(Re-.08,lerp(-al,al,(i+1)/6),H+2.64),.04,alta?6:4,PINT.FE,4);
  if(alta)for(let i=0;i<K;i++)for(let e=1;e<3;e++){const a=lerp(ps[i],ps[i+1],e/3);F.haste(rod(Re-.08,a,H+.6),rod(Re-.08,a,y),.016,3,PINT.FE,4)}
  F.roda([[Re-.14,y-.22],[Re+.05,y-.22],[Re+.05,y],[Re-.14,y]],N,PINT.FE,4);F.roda([[Re+.62,y-.02],[0,y+.05]],N,PINT.MAE,3,{dentro:true,chao:true});
  F.roda([[.32,H+.5],[.22,H+.62],[.2,T.luz-.95],[.36,T.luz-.8]],alta?14:7,PINT.FE,4);lenteF(F,T.luz,nv>4?.86:nv>3?.74:.62,1.6);chapeuF(F,y,Re+.66,nv>4?2.9:nv>3?2.3:1.95,nv>4);
  // bandeira no alto (níveis 4 e 5)
  if(nv>3){const t=y+(nv>4?2.95:2.35)+1.55;F.haste([0,t-.3,0],[0,t+1.5,0],.026,alta?6:3,PINT.FE,4,{r2:.012});bandeiraF(F,0,t+1.42,0,1.7,.95,nv>4?'#2f6190':PINT.VM,'#e8c069',.4)}}
 yield;const nD=F.conta();if(alta)F.junta(torre(nv,0).fora);const fora=yield*banhaP(yield*F.fechaP(),[[0,2.72,ze+.6,4.4],...(nv<3?[[0,H+1.9,Re+.9,3]]:[[0,T.luz,.0,4.4]])]),fuste=novaGeo();for(const k in fora.attributes)fuste.setAttribute(k,fora.attributes[k]);fuste.setDrawRange(0,nF);fuste.boundingSphere=fora.boundingSphere;if(alta)fora.userData.sb=[nD,F.conta()-nD];
 // por dentro. O que está preso na parede só tem a face virada para o meio, para não tapar quem olha de fora
 yield;const D=forja(alta,800+nv),meio=(m,n)=>m[0]*n[0]+m[2]*n[2]<-.2*hypot(m[0],m[2])||abs(n[1])>.9&&hypot(m[0],m[2])<Ri,LD=lampF(nv),nI=round(H/(alta?H:.8));
 yield;D.parede(()=>Ri,alta?[0,H-.02]:fi(0,H-.02,nI),bur,N,alta?['#d3c7ab']:['#d6cbb0','#cbbf9f','#d1c5a8'],1,{dentro:true,solta:!alta,m:y=>lerp(.8,1,ss(-.1,.9,y))});
 yield;D.so=meio;for(const[a,y]of J)janelaF(D,a,y-JAH,y+JAH,JAL,Ri,true);
 yield;const sobe=s=>s/(2*PI)*T.passo,fim=T.voltas*2*PI,NC=alta?round(fim/(2*PI)*18):round(fim/(2*PI)*9);let ult=null;for(let i=0;i<=NC;i++){const s=lerp(.15,fim,i/NC),q=rod(Ri-.09,INI+s,sobe(s)+.98);if(ult)D.haste(ult,q,.028,alta?6:4,'#d8c08e',3,{j:.02});if(i%(alta?3:2)==0){D.haste(rod(Ri+.02,INI+s,sobe(s)+.92),rod(Ri-.10,INI+s,sobe(s)+.94),.016,alta?4:3,PINT.FE,4)}ult=q}
 yield;for(const[x,y,z,a]of LD){D.haste(rod(Ri+.02,a,y+.34),rod(Ri-.27,a,y+.34),.018,alta?5:3,PINT.FE,4);D.poe(lanterna(x,y,z,.12))}D.so=null;
 // coluna, degraus e piso de cima
 yield;D.haste([0,0,0],[0,H-.02,0],EIXO,alta?16:8,'#7b5637',3);for(let y=.12;y<H;y+=1.6)D.roda([[EIXO+.005,y-.05],[EIXO+.025,y-.04],[EIXO+.025,y+.04],[EIXO+.005,y+.05]],alta?16:8,PINT.FE,4);
 yield;const NS=16;for(let k=0;k<round(T.voltas*NS);k++){if(k%20==19)yield;const a=INI+k*2*PI/NS-.035,b=INI+(k+1)*2*PI/NS,y=(k+.75)/NS*T.passo,q=(a,y)=>[rod(EIXO-.03,a,y),rod(Ri+.02,a,y)],w=(a,b,y)=>{const[A,B]=q(a,y),[C,E]=q(b,y);return[A,B,E,C]},h=['#a87a4c','#b38353','#9c7046'][k%3];D.hexa(w(a,b,y),w(a,b,y-.075),h,3,{tira:'13',g:.12,m:v=>lerp(1.02,.84,ss(Ri*.35,EIXO,hypot(v[0],v[2])))});
  D.hexa(w(a+.05,a+.075,y-.07),w(a+.05,a+.075,y-.2),'#7d5838',3,{tira:'13fb',g:.1});if(alta)D.hexa([rod(Ri-.09,a,y-.06),rod(Ri-.09,b,y-.06+T.passo/NS*0),rod(Ri-.09,b,y-.27),rod(Ri-.09,a,y-.27)],[rod(Ri+.02,a,y-.06),rod(Ri+.02,b,y-.06),rod(Ri+.02,b,y-.27),rod(Ri+.02,a,y-.27)],'#6d4a2f',3,{tira:'b13'})}
 yield;{const a0=INI+fim,K=alta?15:7,f=a0+PLAT*2*PI,al=Math.asin(VAO/Re);for(let k=0;k<K;k++){const a=lerp(a0,f,k/K)+(alta?.008:0),b=lerp(a0,f,(k+1)/K),w=y=>[rod(EIXO,a,y),rod(Re+.02,a,y),rod(Re+.02,b,y),rod(EIXO,b,y)];D.hexa(w(H),w(H-.13),['#b08050','#a57647','#b98957'][k%3],3,{tira:'13',g:.1})}
  D.roda([[Re+.02,H-.035],[Ri-.01,H-.015]],alta?22:12,'#b9b2a2',7,{a0:f,a1:a0+2*PI});gradeF(D,[[sin(f)*.44,cos(f)*.44],[sin(f)*(Ri-.1),cos(f)*(Ri-.1)]],H,alta?.2:0);D.roda([[.38,H],[.30,H+.3],[.33,H+.42],[.33,H+.5]],alta?16:8,PINT.FE,4);D.roda([[.36,H+.48],[.36,H+.54],[0,H+.54]],alta?16:8,PINT.LAT,4)}
 // guardados embaixo da escada, onde ninguém passa: barris, caixote e rolo de corda
  const rg=Ri-.42;for(const[a,q,h]of[[3.5,.24,.78],[3.05,.2,.62]])barrilF(D,sin(a)*(rg-.04),0,cos(a)*(rg-.04),q,h);caixoteF(D,sin(2.5)*rg,0,cos(2.5)*rg,.44,.3);if(alta)roloF(D,sin(4)*rg,0,cos(4)*rg,.2);
 yield;return{fora,fuste,dentro:yield*banhaP(yield*D.fechaP(),LD.map(([x,y,z])=>[x*.8,y-.1,z*.8,4.6]),.16)}}
/* pedra da base, degraus da porta e sacada. chao: altura do terreno em volta, no eixo do farol, para assentar as pedras soltas */
const baseR=(...a)=>tudo(baseP(...a));function*baseP(nv,fundo,deg,alta,chao=null){const T=FAROL[nv],B=T.B,H=T.H,b=forja(alta,900+nv),N=alta?34:20,rb=y=>lerp(B+.28,B,clamp((y+fundo)/fundo,0,1)),ni=max(1,round(fundo/.45)),lim=y=>lerp(.7,1.02,ss(-fundo,-.2,y));
 yield;b.parede(rb,alta?[-fundo,-.15]:Array.from({length:ni+1},(_,i)=>lerp(-fundo,-.15,i/ni)),[],N,alta?['#a9a392']:['#a39d8d','#979182','#ada697'],1,{solta:!alta,m:lim});b.roda([[B-.02,-.2],[B+.06,-.17],[B+.08,-.04],[B+.04,0],[B-.34,.0]],N,'#b7b0a0',7);b.roda([[B-.34,0],[0,0]],N,'#b3ac9d',8,{chao:true});
 // degraus: laje com beirada por cima, pedra por baixo
 yield;for(let k=1;k<=deg;k++){const y=-k*ESPELHO,h=max(.3,fundo+y),z=B+PISADA*(k-.5)-.03,n=alta?3:1;for(let i=0;i<n;i++){const w=.95/n,x=-.95+w*(2*i+1)+(alta?(k%2?.05:-.05)*(i==1?1:0):0);b.caixa([x,y-.045,z],[w-(alta?.007:0),0,0],[0,.045,0],[0,0,PISADA/2+.03],i%2?'#b9b2a2':'#aea797',7,{tira:'b'})}b.caixa([0,y-.09-(h-.09)/2,z-.02],[.91,0,0],[0,(h-.09)/2,0],[0,0,PISADA/2+.02],'#9a9485',alta?1:7,{tira:'b2',m:q=>lerp(.7,1,ss(-fundo,-.2,q[1]))})}
 // pedras soltas em volta
 yield;if(chao)for(let i=0;i<(alta?11:6);i++){const a=.75+(i+b.k()*.5)*(2*PI-1.5)/(alta?11:6),r=B+.3+b.k()*.35,x=sin(a)*r,z=cos(a)*r,q=.2+b.k()*.26;b.poe([P(amassa(ico3(q,alta?1:0),.34),i%2?'#9b9586':'#aba494',[x,chao(x,z)+q*.18,z],[i,i*2.1,i*.7],[1.2,.8,1],alta?.03:.08,{n:[x,chao(x,z)+q*.18,z,alta?.7:0],b:[chao(x,z)-.1,chao(x,z)+q*.7,'#6f7358']})],7)}
 yield;const MA=['#a87a4c','#b38353','#9c7046','#ad7f50'];
 yield;if(T.sac){const s=T.sac,z0=T.Re-.55,z1=T.Rg,n=alta?9:5;for(let i=0;i<n;i++){const w=(z1-z0)/n;b.caixa([0,H-(z0+w*i<T.Re+.03?.059:.045),z0+w*(i+.5)],[s+(alta?(b.k()-.5)*.05:0),0,0],[0,.045,0],[0,0,w/2-(alta?.008:0)],MA[i%4],3)}
  for(const x of[-1,0,1])if(x||alta)b.caixa([x*s*.72,H-.17,(z0+z1)/2],[.07,0,0],[0,.08,0],[0,0,(z1-z0)/2-.04],PINT.MAE,3);b.caixa([0,H-.2,z1-.14],[s-.03,0,0],[0,.10,0],[0,0,.05],PINT.MAE,3);
  for(const k of[-1,1]){const x=k*s*.72,z=Math.sqrt(T.Re*T.Re-x*x);b.haste([x,H-1.45,z+.02],[x,H-.22,z1-.3],.075,alta?8:5,PINT.MAE,3);b.caixa([x,H-1.02,z+.04],[.08,0,0],[0,.62,0],[0,0,.07],PINT.MAE,3);if(alta)b.haste([x,H-.62,z+.05],[x,H-.62,z+.62],.022,5,PINT.FE,4)}const e=s-.08,f=z1-.08;gradeF(b,[[-e,T.Re-.48],[-e,f],[0,f],[e,f],[e,T.Re-.48]],H,alta?.22:0)}
 else{const K=round((alta?46:20)*T.Rg/4.2),g=alta?.006:0,Rg=T.Rg;for(let i=0;i<K;i++){const a=i/K*2*PI+g,c=(i+1)/K*2*PI-g,w=y=>[rod(T.Re-.1,a,y-.014),rod(Rg,a,y),rod(Rg,c,y),rod(T.Re-.1,c,y-.014)];/* a ponta de dentro fica 1,4 cm mais baixa: na mesma altura do piso da torre, os dois piscavam */b.hexa(w(H),w(H-.09),MA[i*7%4],3,{tira:alta?'3':'023'})}
  b.roda([[Rg-.14,H-.24],[Rg+.03,H-.24],[Rg+.03,H-.03],[Rg,H-.02]],alta?46:20,PINT.MAE,3);b.roda([[T.Re+.62,H-.09],[T.Re+.62,H-.22],[T.Re+.76,H-.22],[T.Re+.76,H-.09]].reverse(),alta?46:20,PINT.MAE,3,{dentro:true});
  // mísulas de pedra segurando a sacada
  const M=round((alta?18:10)*T.Re/2.8);for(let i=0;i<M;i++){const a=(i+.5)/M*2*PI;b.cx(a,T.Re+.16,H-.64,0,.11,.15,.24,'#a9a294',7,{j:.1,tira:'b'});b.cx(a,T.Re+.34,H-.36,0,.13,.14,.42,'#b5ae9f',7,{j:.1,tira:'b2'});if(alta)b.cx(a,T.Re+.62,H-.155,0,.07,.07,.68,PINT.MAE,3,{tira:'b2'})}
  b.roda([[T.Re+.0,H-.98],[T.Re+.1,H-.9],[T.Re+.1,H-.8],[T.Re,H-.76]],alta?40:20,'#b9b2a2',7);const G=[];for(let i=0;i<=(alta?24:16);i++){const a=i/(alta?24:16)*2*PI;G.push([sin(a)*(Rg-.08),cos(a)*(Rg-.08)])}gradeF(b,G,H,alta?.25:0)}
 yield;if(nv>4)for(let i=0;i<6;i++){const a=(i+.5)/6*2*PI,X=[cos(a),0,-sin(a)],R=[sin(a),0,cos(a)],r=T.Rg-.02,w=.42,pt=(x,y)=>[R[0]*r+X[0]*x,y,R[2]*r+X[2]*x],q=(L,h,e)=>{for(const s of[1,-1]){const N_=[R[0]*s,0,R[2]*s],K=b.cor(h);const v=L.map(([x,y])=>[pt(x,y).map((c,i)=>c+N_[i]*e),N_,K,[x,y],9]);v.length>3?b.quad(...v):b.tri(...v)}},y=H-.2;q([[-w,y],[w,y],[w,y-1.7],[-w,y-1.7]],'#2f6190',.004);q([[-w,y-1.7],[w,y-1.7],[0,y-2.3]],'#2f6190',.004);q([[-.2,y-.62],[0,y-.36],[.2,y-.62],[0,y-1.2]],PINT.LAT,.012)}
 yield;return yield*banhaP(yield*b.fechaP(),[[0,2.72,T.Re+1.1,4.6]])}
/* farol de sempre (nível 1), na Alta. Mesmo tamanho do modelo simples */
function farol1R(fundo,chao=null){const F=forja(true,611),N=32,r=y=>lerp(1.46,.76,clamp((y-1)/8.4,0,1)),f0=max(.5,fundo),J=[[.75,4.3],[-.9,6.1],[.2,7.9],[2.55,5],[-2.65,7.2]],w=.2,hj=.32;
 F.parede(y=>lerp(2.85,2.32,clamp((y+f0)/(f0+.6),0,1)),[-f0,.56],[],N,['#a9a392'],1,{m:y=>lerp(.68,1.02,ss(-f0,.5,y))});F.roda([[2.3,.52],[2.38,.55],[2.4,.66],[2.36,.70],[2.05,.70]],N,'#b7b0a0',7);F.roda([[2.05,.7],[0,.7]],N,'#b3ac9d',8,{chao:true});F.roda([[1.66,.68],[1.66,.96],[1.6,1.02],[1.44,1.04]],N,'#b1aa9a',7);
 F.parede(r,Array.from({length:7},(_,i)=>1.01+i*1.42),J.map(([a,y])=>[a,y-hj,y+hj,w]),N,[PINT.AZ,PINT.VM],2,{m:y=>lerp(.8,1,ss(.9,2,y))});
 for(const[a,y]of J)janelaF(F,a,y-hj,y+hj,w,r(y));
 // porta fechada, num arco de pedra
 {const z=1.5,A=F.conta();for(const s of[-1,1])for(let i=0;i<4;i++)F.caixa([s*(i%2?.47:.51),.7+.36*(i+.5),z-.06],[i%2?.11:.15,0,0],[0,.172,0],[0,0,.2],i%2?PINT.PED:'#b6afa0',7,{j:.09,tira:'b'});for(let i=0;i<7;i++){const t0=PI*i/7,t1=PI*(i+1)/7,e=i==3?.07:0,p=(t,q,d)=>[cos(t)*q,2.14+sin(t)*q,d],f=d=>[p(t0,.37,d),p(t0,.62+e,d),p(t1,.62+e,d),p(t1,.37,d)];F.hexa(f(z+(i==3?.18:.14)),f(z-.2),i==3?'#c4bdae':i%2?PINT.PED:'#b2ab9c',7,{j:.08,tira:'b'})}
  for(let i=0;i<4;i++){const x=-.285+i*.19,h=1.44+Math.sqrt(max(0,.38*.38-x*x));F.caixa([x,.7+h/2,z+.01],[.092,0,0],[0,h/2,0],[0,0,.03],['#7d5535','#8a603d','#744d2f'][i%3],3,{tira:'b'})}for(const y of[1.05,1.95])F.caixa([0,y,z+.05],[.36,0,0],[0,.03,0],[0,0,.012],PINT.FE,4,{tira:'b'});F.caixa([.24,1.48,z+.06],[.025,0,0],[0,.08,0],[0,0,.025],PINT.LAT,4)}
 for(const[y,z,l,h]of[[.6,2.55,.72,.1],[.4,2.9,.86,.1],[.18,3.2,1,.12]])F.caixa([0,y-h/2+.02,z-.2],[l,0,0],[0,h/2,0],[0,0,.24],'#b5ae9f',7),F.caixa([0,y-h-.2,z-.22],[l-.05,0,0],[0,.24,0],[0,0,.2],'#9a9485',7,{tira:'b2'});
 F.haste([0,3.12,1.2],[0,3.12,1.84],.022,6,PINT.FE,4);F.haste([0,2.86,1.24],[0,3.1,1.62],.014,5,PINT.FE,4);F.poe(lanterna(0,2.86,1.75,.08));
 for(let i=0;i<10;i++){const a=.6+(i+F.k()*.5)*(2*PI-1.2)/10,q=2.75+F.k()*.35,x=sin(a)*q,z=cos(a)*q,s=.28+F.k()*.3,y=chao?chao(x,z):0;F.poe([P(amassa(ico3(s,1),.34),i%2?'#9b9586':'#aba494',[x,y+s*.15,z],[i,i*2.1,i*.7],[1.2,.8,1],.03,{n:[x,y+s*.15,z,.7],b:[y-.1,y+s*.7,'#6f7358']})],7)}
 salaLuz(F,9.86,1.5,.84,10.62,1.14);return banha(F.fecha(),[[0,2.86,1.95,3.8]])}
/* ───────── cais da Média e da Alta (níveis 1 a 4): substitui o cais de sempre e o que vai por cima dele. Mesmas medidas: origem na ponta, na altura do deque; z cresce para a terra ───────── */
const LODO='#5b6850';
// estaca dentro da água: seca em cima, com lodo na parte molhada
function estacaF(F,x,z,y,r,topo){const N=F.alta?10:6;F.haste([x,-4.2,z],[x,-.95,z],r*1.16,N,LODO,3,{r2:r*1.08,m:v=>lerp(.62,1,ss(-2.6,-1,v[1]))});F.haste([x,-.96,z],[x,y,z],r*1.07,N,'#7d5a3e',3,{r2:r*.94,topo,m:v=>lerp(.72,1.05,ss(-1,-.1,v[1]))});if(F.alta)F.em(x,y,z,0,()=>F.roda([[r*.96,-.07],[r*1.06,-.06],[r*1.06,.015],[r*.8,.05],[0,.06]],10,'#5d666b',4))}
function pilarF(F,x,z,r){const N=F.alta?14:8;F.em(x,0,z,0,()=>{F.roda([[r*1.3,-4.2],[r*1.18,-1.0,LODO],[r*1.12,-.42,'#a59e8e']],N,LODO,F.alta?1:7,{esc:.9,m:y=>lerp(.7,1,ss(-2.4,-.6,y))});F.roda([[r*1.12,-.42],[r*1.4,-.36],[r*1.4,-.17],[r*1.1,-.12]],N,'#b7b0a0',7)})}
// poste com braço de ferro e lanterna. e: para que lado vai o braço; bz: braço ao longo do cais
function posteL(F,x,z,lx,lz,ferro){const{alta}=F,y=2.42,A=[x,y,z],B=[lx,y,lz],N=alta?9:5;if(ferro){F.em(x,0,z,0,()=>F.roda([[.13,-.02],[.13,.10],[.075,.2],[.05,.42],[.042,2.5],[.07,2.55],[.0,2.66]],N,PINT.FE,4))}
 F.haste(A,[lerp(x,lx,1.12),y,lerp(z,lz,1.12)],.022,alta?6:3,PINT.FE,4);F.haste([x,y-.34,z],[lerp(x,lx,.72),y-.02,lerp(z,lz,.72)],.014,alta?5:3,PINT.FE,4);F.poe(lanterna(lx,2.02,lz,.18))}
const caisR=(...a)=>tudo(caisP(...a));function*caisP(nv,alta){const F=forja(alta,500+nv),{caixa,haste,k}=F,c=CAISES[nv].plat,PD=nv>3,L=13.5,MA=['#ab8b67','#95765b','#ba9b73','#a48059','#9e8567'],zs=[.4,3.7,7,10.3],n=alta?46:24,d=L/n;
 // deque, vigas e estacas
 yield;for(let i=0;i<n;i++){const a=(k()-.5)*.018;caixa([(k()-.5)*.07,-.05+(alta?(k()-.5)*.012:0),d*(i+.5)],[1.36+(k()-.5)*.06,0,a*1.36],[0,.05,0],[0,0,d/2-(alta?.009:.014)],MA[k()*5|0],3,{j:.09,tira:alta?'':'0'})}
 yield;for(const x of[-1.06,0,1.06])caixa([x,-.19,L/2],[.07,0,0],[0,.09,0],[0,0,L/2-.03],PINT.MAE,3);for(const z of zs)caixa([0,-.36,z+.16],[1.5,0,0],[0,.08,0],[0,0,.09],'#5f4029',3);
 yield;for(const s of[-1,1])zs.forEach((z,i)=>{const lamp=s<0?i==0:i==3,h=lamp?2.5:.9;if(PD){pilarF(F,s*1.42,z,.27);if(lamp)posteL(F,s*1.35,z,s*1.35,z+.26,true);else F.em(s*1.35,0,z,0,()=>F.roda([[.11,-.02],[.11,.06],[.055,.14],[.05,.82],[.085,.86],[.06,.94],[0,.96]],alta?10:6,PINT.FE,4))}
   else{estacaF(F,s*1.35,z,h,.13,'#a5804f');lacoF(F,s*1.35,.5,z,.128);if(lamp)posteL(F,s*1.35,z,s*1.35,z+.26,false)}if(i<3){const y=PD?.72:.52;cordaF(F,[s*1.35,y,z],[s*1.35,y,z+3.3],.2)}
   if(alta&&!PD&&i<3){haste([s*1.33,-.5,z+.1],[s*1.33,-2.3,z+3.2],.055,6,'#64503a',3);haste([s*1.37,-2.3,z+.1],[s*1.37,-.5,z+3.2],.055,6,'#64503a',3)}});
 yield;if(alta&&!PD)for(const z of zs){haste([-1.3,-.5,z],[1.3,-2.2,z],.055,6,'#64503a',3);haste([1.3,-.5,z+.08],[-1.3,-2.2,z+.08],.055,6,'#64503a',3)}
 yield;F.poe(boia([1.24,1.35,10.3],[0,-PI/2,0]),9);roloF(F,-1.02,.0,11.7,.22,4);
 yield;for(const[x,z]of[[1.12,1.6],[-1.12,2.6],[1.12,5.4]]){caixa([x,.03,z],[.05,0,0],[0,.03,0],[0,0,.09],PINT.FE,4);haste([x,.10,z-.17],[x,.10,z+.17],.026,alta?7:4,PINT.FE,4)}
 yield;if(alta&&nv<3)for(const y of[-1.75,-1.4,-1.05,-.7,-.35])haste([1.43,y,1.75],[1.43,y,2.25],.024,6,'#8a6a48',3);if(alta&&nv<3)for(const z of[1.75,2.25])haste([1.43,-2,z],[1.43,.75,z],.034,7,'#7d5a3e',3);
 yield;if(nv<2)return yield*F.fechaP();
 // portal da entrada
 yield;{const z=12.3,yb=4.5;for(const s of[-1,1]){const x=s*1.64;if(PD){F.hexa([[x-.32,-1.4,z+.32],[x+.32,-1.4,z+.32],[x+.29,3.1,z+.29],[x-.29,3.1,z+.29]],[[x-.32,-1.4,z-.32],[x+.32,-1.4,z-.32],[x+.29,3.1,z-.29],[x-.29,3.1,z-.29]],'#b1aa9a',1,{m:v=>lerp(.72,1.02,ss(-.4,.9,v[1]))});for(const[y,h,w]of[[.12,.12,.40],[3.18,.1,.38],[3.34,.07,.32]])caixa([x,y,z],[w,0,0],[0,h,0],[0,0,w],'#bdb6a6',7);haste([x,3.35,z],[x,yb+.62,z],.11,alta?10:6,'#7d5a3e',3,{topo:'#a5804f'})}
   else{caixa([x,.06,z],[.25,0,0],[0,.32,0],[0,0,.25],'#a9a294',7);caixa([x,.41,z],[.2,0,0],[0,.05,0],[0,0,.2],'#bdb6a6',7);haste([x,-2.6,z],[x,yb+.22,z],.14,alta?10:6,'#7d5a3e',3,{r2:.115,topo:'#a5804f'});for(const y of[.62,yb-.12])lacoF(F,x,y,z,.13,5)}
   haste([x,3.72,z],[s*1.02,yb-.06,z],.055,alta?7:4,PINT.MAE,3);if(alta){F.em(x,PD?yb+.66:yb+.26,z,0,()=>{const B=[];for(let i=0;i<=6;i++)B.push([sin(i/6*PI)*.1+.003,.06-cos(i/6*PI)*.1]);F.roda(B,10,PINT.LAT,4)})}}
  caixa([0,yb,z],[2.15,0,0],[0,.10,0],[0,0,.12],'#875f3d',3);for(const s of alta?[-1,1]:[])caixa([s*2.15,yb+.02,z],[.05,0,0],[0,.14,0],[0,0,.15],PINT.MAE,3);if(nv>2)caixa([0,yb+.78,z],[1.95,0,0],[0,.07,0],[0,0,.1],'#875f3d',3);
  // placa com âncora
  for(let i=0;i<3;i++)caixa([(i-1)*.02,yb+.20+.18*(i+.5),z+.02],[.98-(i==1?0:.05),0,0],[0,.086,0],[0,0,.045],['#c4935c','#b58450','#cc9c66'][i],3);for(const s of[-1,1])caixa([s*.78,yb+.47,z+.02],[.05,0,0],[0,.29,0],[0,0,.065],PINT.MAE,3);
  for(const s of[-1,1]){const w=z+.02+s*.075,y=yb+.47,O=(a,r)=>[sin(a)*r,y-.03-cos(a)*r,w];haste([0,y-.2,w],[0,y+.15,w],.02,alta?6:4,PINT.LAT,4);haste([-.11,y+.09,w],[.11,y+.09,w],.017,alta?6:4,PINT.LAT,4);const q=alta?8:4;for(let i=0;i<q;i++)haste(O(-1.15+2.3*i/q,.18),O(-1.15+2.3*(i+1)/q,.18),.02,alta?6:4,PINT.LAT,4);if(alta){for(const e of[-1,1])haste(O(e*1.15,.18),O(e*1.42,.2),.045,6,PINT.LAT,4,{r2:.004});for(let i=0;i<8;i++){const p=a=>[sin(a)*.045,y+.195+cos(a)*.045,w];haste(p(i*PI/4),p((i+1)*PI/4),.012,5,PINT.LAT,4)}}}
  // bandeirolas numa corda
  const N=alta?10:6,py=x=>yb-.14-.2*(1-(x/1.5)**2);cordaF(F,[-1.5,yb-.14,z-.14],[1.5,yb-.14,z-.14],.2,.014);for(let i=0;i<N;i++){const x=-1.3+2.6*i/(N-1),w=.11,h=.28,K=[PINT.VM,'#f0e6d0','#2f6190'][i%3];for(const s of[1,-1]){const Q=[0,0,s],e=F.cor(K,.03,s>0?1:.85);F.tri([[x-w,py(x-w),z-.14],Q,e,[0,0],9],[[x+w,py(x+w),z-.14],Q,e,[w*2,0],9],[[x+(k()-.5)*.03,py(x)-h,z-.14+(k()-.5)*.05],Q,e,[w,h],9])}}
  for(const s of[-1,1])F.poe(lanterna(s*1.3,3.84,z-.1,.46))}
 // mais dois postes de luz, prateleira do lado com barril e caixote
 yield;for(const[s,z]of[[1,c?6.4:3.7],[-1,c?8.6:7]]){if(PD)posteL(F,s*1.66,z,s*1.22,z,true);else{estacaF(F,s*1.64,z,2.6,.105,'#a5804f');posteL(F,s*1.64,z,s*1.22,z,false)}}
 yield;for(let i=0;i<(alta?4:2);i++){const w=1.0/(alta?4:2);caixa([1.46+w*(i+.5),-.05,9.3],[w/2-.01,0,0],[0,.05,0],[0,0,1.05],MA[i],3)}for(const z of[8.5,10.1]){haste([1.4,-.95,z],[2.3,-.14,z],.05,alta?7:4,PINT.MAE,3);caixa([1.9,-.14,z],[.5,0,0],[0,.05,0],[0,0,.05],PINT.MAE,3)}barrilF(F,1.95,0,8.85,.25,.72);caixoteF(F,1.95,0,9.72,.58,.3);
 yield;if(!c)return yield*F.fechaP();
 yield;const[w,z0,z1]=c,mz=(z0+z1)/2;
 yield;for(const s of[-1,1]){
  if(PD){// cais de pedra: paredes, beirada e lajes
   F.hexa([[s*1.34,-4.2,z1],[s*w,-4.2,z1],[s*w,-.14,z1],[s*1.34,-.14,z1]],[[s*1.34,-4.2,z0],[s*w,-4.2,z0],[s*w,-.14,z0],[s*1.34,-.14,z0]],'#a49d8d',1,{tira:'02',m:v=>lerp(.42,1,ss(-2.2,-.6,v[1]))});
   const U=[0,1,0],K=F.cor('#b3ac9d'),q=(x,z)=>[[x,-.005,z],U,K,[x,z],8];F.quad(q(s*1.34,z0+.3),q(s*(w-.3),z0+.3),q(s*(w-.3),z1-.3),q(s*1.34,z1-.3));
   const b=(x0,x1,za,zb,g)=>{for(let i=0;i<g;i++){const v=abs(x1-x0)>zb-za,a=v?lerp(x0,x1,i/g):x0,b_=v?lerp(x0,x1,(i+1)/g):x1,e=v?za:lerp(za,zb,i/g),f=v?zb:lerp(za,zb,(i+1)/g);caixa([(a+b_)/2,-.08,(e+f)/2],[abs(b_-a)/2-(alta?.006:0),0,0],[0,.09,0],[0,0,(f-e)/2-(alta?.006:0)],i%2?'#bdb6a6':'#b1aa9a',7,{j:.07})}},g=alta?5:2;b(s*1.34,s*(w+.06),z0-.06,z0+.3,g);b(s*1.34,s*(w+.06),z1-.3,z1+.06,g);b(s*(w-.3),s*(w+.06),z0+.3,z1-.3,g+1);
   // cabeços de ferro para amarrar
   for(const x of[2.5,w-.45])F.em(s*x,0,z0+.16,0,()=>F.roda([[.17,.0],[.17,.05],[.09,.09],[.08,.26],[.15,.33],[.14,.40],[0,.43]],alta?12:7,PINT.FE,4))}
  else{const N=round((z1-z0)/(alta?.27:.5)),e=(z1-z0)/N;for(let i=0;i<N;i++){const l=(w-1.33+(k()-.5)*(alta?.07:0))/2;caixa([s*(1.33+l),-.05,z0+e*(i+.5)],[l,0,0],[0,.05,0],[0,0,e/2-(alta?.009:.014)],MA[k()*5|0],3,{j:.09,tira:alta?'':'0'})}
   for(const z of[z0+.2,mz,z1-.2])caixa([s*(1.2+(w-1.2)/2),-.2,z],[(w-1.2)/2,0,0],[0,.1,0],[0,0,.08],PINT.MAE,3);for(const x of[w-.15,2.6])for(const z of[z0+.2,z1-.2])estacaF(F,s*x,z,-.1,.14);
   if(alta)for(const z of[z0+.2,z1-.2]){haste([s*2.6,-.4,z],[s*(w-.15),-2.2,z],.055,6,'#64503a',3);haste([s*(w-.15),-.4,z+.08],[s*2.6,-2.2,z+.08],.055,6,'#64503a',3)}if(alta){haste([s*(w-.12),-.4,z0+.2],[s*(w-.12),-2.2,z1-.2],.055,6,'#64503a',3);haste([s*(w-.18),-2.2,z0+.2],[s*(w-.18),-.4,z1-.2],.055,6,'#64503a',3)}}
  // grade, aberta na frente para embarcar
  const V_=[[w-.12,z0+.12],[w-.12,mz],[w-.12,z1-.12],[2.2,z1-.12]];if(PD)gradeF(F,V_.map(([x,z])=>[s*x,z]),0,alta?.24:0);else{for(const[x,z]of V_){haste([s*x,-.1,z],[s*x,.95,z],.07,alta?8:5,'#7d5a3e',3,{topo:'#a5804f'});lacoF(F,s*x,.74,z,.068,3)}for(let i=0;i<3;i++)for(const y of alta?[.8,.45]:[.75])cordaF(F,[s*V_[i][0],y,V_[i][1]],[s*V_[i+1][0],y,V_[i+1][1]],.14,.022)}}
 // cobertura de um lado: palha no Porto, toldo listrado no Grande porto
 yield;{const x0=-w+.42,x1=-1.95,mx=(x0+x1)/2,h=2.62;for(const x of[x0,x1])for(const z of[z0+.42,z1-.42]){if(PD)F.em(x,0,z,0,()=>F.roda([[.12,0],[.12,.12],[.055,.2],[.05,h]],alta?10:6,PINT.FE,4));else{haste([x,0,z],[x,h,z],.085,alta?9:5,'#7d5a3e',3);lacoF(F,x,h-.12,z,.085,4)}}
  for(const z of[z0+.42,z1-.42])haste([x0-.2,h,z],[x1+.2,h,z],.06,alta?8:5,PD?PINT.FE:PINT.MAE,PD?4:3);for(const x of[x0,x1])haste([x,h,z0+.2],[x,h,z1-.2],.06,alta?8:5,PD?PINT.FE:PINT.MAE,PD?4:3);
  const bx=(x1-x0)/2+.42,bz=(z1-z0)/2-.08;
  if(PD){const n=8,q=alta?6:2,H=(u,v)=>h+.10+.62*(1-abs(v)**1.6)-.05*sin((u+1)*PI*4)*0;for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,K=i%2?'#f0e6d0':'#2f6f96';for(let e=0;e<q;e++){const v0=e/q*2-1,v1=(e+1)/q*2-1;for(const s of[1,-1]){const nn=v=>{const g=-.62*1.6*abs(v)**.6*Math.sign(v)/bz,l=hypot(1,g);return[0,s/l,-g*s/l]},f=(u,v)=>[[mx+u*bx,H(u,v)-(s<0?.006:0),mz+v*bz],nn(v),F.cor(K,.01,s>0?1:.62),[u*bx,v*bz],9];F.quad(f(u0,v0),f(u1,v0),f(u1,v1),f(u0,v1))}}
     // barra recortada do toldo
     for(const v of[-1,1])for(const s of[1,-1]){const N_=[0,0,v*s],Q=F.cor(K,.02,s>0?.95:.7),f=(u,y)=>[[mx+u*bx,y,mz+v*bz],N_,Q,[u*bx,y],9],y=h+.10,um=(u0+u1)/2;F.quad(f(u0,y),f(u1,y),f(u1,y-.2),f(u0,y-.2));F.tri(f(u0,y-.2),f(u1,y-.2),f(um,y-.34))}}}
  else{const A=[mx,h+1.35,mz],q=alta?3:2,cant=[[-bx,-bz],[bx,-bz],[bx,bz],[-bx,bz]];for(let i=0;i<4;i++){const p=cant[i],r=cant[(i+1)%4],m=[(p[0]+r[0])/2,(p[1]+r[1])/2],ln=hypot(...m),N_=[m[0]/ln*.62,.78,m[1]/ln*.62],P_=(c,t)=>[mx+c[0]*(1-t),lerp(h+.04,A[1],t),mz+c[1]*(1-t)];
    for(let e=0;e<q;e++){const t0=max(0,e/q-.05),t1=(e+1)/q,up=.05+.02*e,f=(c,t,y,s)=>{const a=P_(c,t);return[[a[0],a[1]+y,a[2]],N_,F.cor(['#caa055','#d6ae62','#be9348'][(i+e)%3],.03,s),[c===p?0:hypot(r[0]-p[0],r[1]-p[1]),t*2],10]};F.quad(f(p,t0,up+.07,1.05),f(r,t0,up+.07,1.05),f(r,t1,up,.72),f(p,t1,up,.72));
     // ponta desfiada de cada camada
     const g=alta?12:5;for(let j=0;j<g;j++){const a=j/g,b=(j+1)/g,mi=(c,t)=>[lerp(p[0],r[0],c),lerp(p[1],r[1],c)],W=(c,y)=>{const v=P_(mi(c),t0);return[[v[0]+m[0]/ln*.02,v[1]+up+y,v[2]+m[1]/ln*.02],[m[0]/ln*.8,.6,m[1]/ln*.8],F.cor('#c0964a',.1,y<0?.72:.95),[c*3,y],10]};F.tri(W(a,.07),W(b,.07),W((a+b)/2+(k()-.5)*.05,-.15-k()*.08))}}
    const B=(c,y)=>[[mx+c[0],h+.05,mz+c[1]],[0,-1,0],F.cor('#7c5c31'),[c[0],c[1]],3];if(!i)F.quad(...cant.map(c=>B(c)))}
   F.haste([mx,h+1.2,mz],[mx,h+1.62,mz],.05,alta?7:4,PINT.MAE,3);lacoF(F,mx,h+1.42,mz,.09,3)}
  caixoteF(F,x0+.42,0,z0+1.0,.62,.2);caixoteF(F,x0+.46,.63,z0+1.02,.46,.6);barrilF(F,x0+.42,0,z1-.95,.29,.8);barrilF(F,x0+1.06,0,z1-.78,.24,.66);if(alta){roloF(F,x1-.3,0,z1-.8,.24,4);caixoteF(F,x0+1.02,0,z0+.72,.4,-.3)}}
 // guindaste do outro lado, com sarilho, roldana e carga
 yield;{const gx=w-1.0,gz=mz+.5,T_=PD?4:3,C=PD?PINT.FE:'#8a613e',C2=PD?'#4d575e':'#7d5a3e',top=[gx,3.45,gz],pt=[gx-.5,4.05,gz-3.1];if(PD)F.em(gx,0,gz,0,()=>F.roda([[.55,0],[.55,.22],[.48,.28],[0,.28]],alta?16:8,'#b1aa9a',7));else{caixa([gx,.08,gz],[.48,0,0],[0,.08,0],[0,0,.48],PINT.MAE,3);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])haste([gx+a*.44,.14,gz+b*.44],[gx+a*.1,.95,gz+b*.1],.05,alta?7:4,C,T_)}
  haste([gx,.1,gz],top,.16,alta?11:6,C2,T_,{r2:.12,topo:C});for(const y of alta?[.3,1.75,3.2]:[3.2])F.em(gx,y,gz,0,()=>F.roda([[.14,-.05],[.175,-.04],[.175,.04],[.14,.05]],alta?12:7,'#59636a',4));haste([gx+.1,3.24,gz+.6],pt,.095,alta?9:5,C,T_,{r2:.065,topo:C2});haste([gx,1.5,gz],[lerp(gx,pt[0],.6),lerp(3.3,pt[1],.6)-.08,lerp(gz,pt[2],.6)],.065,alta?8:4,C2,T_);
  // sarilho com manivela
  haste([gx-.42,1.05,gz+.24],[gx+.42,1.05,gz+.24],.11,alta?12:6,'#cdb684',3);for(const s of[-1,1]){haste([gx+s*.42,1.05,gz+.24],[gx+s*.46,1.05,gz+.24],.2,alta?14:7,PINT.MAE,3,{topo:PINT.MAE});if(alta)haste([gx+s*.46,1.05,gz+.24],[gx+s*.42,1.05,gz+.24],.2,14,PINT.MAE,3,{topo:PINT.MAE})}haste([gx+.46,1.05,gz+.24],[gx+.66,1.05,gz+.24],.025,5,PINT.FE,4);haste([gx+.62,1.05,gz+.24],[gx+.62,1.32,gz+.24],.022,5,PINT.FE,4);haste([gx+.62,1.32,gz+.24],[gx+.82,1.32,gz+.24],.034,6,'#a5804f',3);
  const po=[pt[0]+.02,pt[1]-.12,pt[2]+.06],cg=[po[0],1.55,po[2]];haste([gx,1.16,gz+.2],[gx+.02,3.52,gz-.1],.014,alta?5:3,'#dccb98',3);haste([gx+.02,3.52,gz-.1],[po[0],po[1]+.14,po[2]],.014,alta?5:3,'#dccb98',3);haste([po[0]-.05,po[1],po[2]],[po[0]+.05,po[1],po[2]],.12,alta?12:6,PINT.FE,4,{topo:'#59636a'});haste([po[0],po[1]-.1,po[2]],[cg[0],cg[1]+.82,cg[2]],.016,alta?5:3,'#dccb98',3);
  caixoteF(F,cg[0],cg[1],cg[2],.52,.4);for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const x=a*.26*cos(.4)+b*.26*sin(.4),z=b*.26*cos(.4)-a*.26*sin(.4);haste([cg[0]+x,cg[1]+.52,cg[2]+z],[cg[0],cg[1]+.84,cg[2]],.012,alta?4:3,'#dccb98',3)}
  // saco e barril esperando embarque
  barrilF(F,w-.62,0,z0+.95,.26,.74)}
 yield;if(PD){// mastro com a bandeira e dois postes na frente
  const x=w-.42,z=z1-.5;F.em(x,0,z,0,()=>F.roda([[.22,0],[.22,.16],[.12,.26],[.075,.6],[.045,6.4]],alta?12:6,'#c9c2b2',4));F.em(x,6.44,z,0,()=>{const B=[];for(let i=0;i<=6;i++)B.push([sin(i/6*PI)*.1+.003,-cos(i/6*PI)*.1]);F.roda(B,alta?10:6,PINT.LAT,4)});bandeiraF(F,x,6.25,z,1.9,1.15,'#2f6190','#e8c069',.5);posteL(F,-w+.3,z0+.15,-4.1,z0+.15,true);posteL(F,1.7,z0+.15,2.1,z0+.15,true)}
 yield;return yield*F.fechaP()}
const CAISR={},caisQ=(nv,q=QL)=>tudo(caisQP(nv,q));function*caisQP(nv,q=QL){return CAISR[nv+'q'+q]||(CAISR[nv+'q'+q]=yield*caisP(nv,q>1))}
/* ───────── cercado da Média e da Alta. Mesmas medidas do modelo simples (CERCA); os pontos são os da ilha e cada mourão assenta no chão embaixo dele ───────── */
// tábua entre dois pontos quaisquer. h: meia altura; e: meia grossura; d: desvio para o lado
function tabuaF(F,A,B,h,e,cor,d=0,o){const l=hypot(B[0]-A[0],B[2]-A[2])||1,nx=-(B[2]-A[2])/l,nz=(B[0]-A[0])/l;F.caixa([(A[0]+B[0])/2+nx*d,(A[1]+B[1])/2,(A[2]+B[2])/2+nz*d],[(B[0]-A[0])/2,(B[1]-A[1])/2,(B[2]-A[2])/2],[0,h,0],[nx*e,0,nz*e],cor,3,o)}
/* água de telhado de palha em camadas. A e B: beirada de baixo; C e D: em cima (C acima de B, D acima de A) */
function palhaF(F,A,B,C,D,n){const{alta,k}=F,u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-A[0],D[1]-A[1],D[2]-A[2]];let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hypot(...N)||1;N=N.map(q=>q/l*(N[1]<0?-1:1));const L=hypot(...u),pt=(s,t,h)=>[0,1,2].map(i=>lerp(lerp(A[i],B[i],s),lerp(D[i],C[i],s),t)+N[i]*h);
 for(let e=0;e<n;e++){const t0=max(0,e/n-.04),t1=(e+1)/n,c=['#caa055','#d6ae62','#be9348'][e%3],f=(s,t,h,m)=>[pt(s,t,h),N,F.cor(c,.03,m),[s*L,t*2],10];F.quad(f(0,t0,.10,1.05),f(1,t0,.10,1.05),f(1,t1,.03,.72),f(0,t1,.03,.72));
  const g=alta?round(L*4.2):round(L*1.8);for(let j=0;j<g;j++){const a=j/g,b=(j+1)/g,w=(s,h,m)=>{const q=pt(s,t0,h);return[q,N,F.cor('#c0964a',.1,m),[s*L,h],10]},m=pt((a+b)/2+(k()-.5)*.02,t0-.05-k()*.03,.0);F.tri(w(a,.10,.98),w(b,.10,.98),[[m[0],m[1]-.07,m[2]],N,F.cor('#b98d43',.1,.75),[a*L,-.15],10])}}
 const U=[-N[0],-N[1],-N[2]],q=(s,t)=>[pt(s,t,-.01),U,F.cor('#7c5c31'),[s*L,t*2],3];F.quad(q(0,0),q(1,0),q(1,1),q(0,1))}
// monte de capim seco: cúpula baixa e fiapos
function fenoF(F,x,y,z,r,h){const N=F.alta?12:7,q=F.alta?4:2,pf=[];for(let i=0;i<=q;i++){const a=i/q*PI/2;pf.push([r*cos(a)+.002,h*sin(a)])}F.em(x,y,z,F.k()*6,()=>{F.roda(pf,N,'#d8b362',10,{j:.08});for(let i=0;i<(F.alta?14:5);i++){const a=F.k()*6.28,e=r*(.3+F.k()*.8),b=max(0,h*(1-(e/r)**2))*.9,s=.10+F.k()*.12,w=a+1.3+F.k(),p=[sin(a)*e,b,cos(a)*e];for(const m of[1,-1])F.tri([[p[0]-.02,p[1],p[2]],[0,.8*m,.6*m],F.cor('#e6c878',.1),[0,0],10],[[p[0]+.02,p[1],p[2]],[0,.8*m,.6*m],F.cor('#e6c878',.1),[.05,0],10],[[p[0]+sin(w)*s,p[1]+s*.7,p[2]+cos(w)*s],[0,.8*m,.6*m],F.cor('#f0d890',.1),[.02,.2],10])}})}
// fardo redondo amarrado
function fardoF(F,x,y,z,r,h){const N=F.alta?16:9;F.em(x,y,z,F.k()*6,()=>{F.roda([[r*.94,0],[r,h*.12],[r*1.02,h*.5],[r,h*.88],[r*.9,h]],N,'#d6b05e',10,{j:.06});F.roda([[r*.9,h],[0,h+.015]],N,'#e2c070',10,{chao:true});for(const t of[.28,.72])F.roda([[r*1.02+.004,h*t-.022],[r*1.02+.02,h*t],[r*1.02+.004,h*t+.022]],N,'#a07c3a',3)})}
const cercaR=(...a)=>tudo(cercaRP(...a));function*cercaRP(m,A,nv,alta){const F=forja(alta,330+nv),{caixa,haste,k}=F,C=CERCA[nv],{l,f,t}=C,g=PORTEIRA,B2=nv>1,W=(a,c,h=0)=>{const[x,z]=doFarol(A,a,c);return[x,altM(m,x,z)+h,z]},CO=['#80593b','#8a6242','#765036'],feito=new Set(),meio=doFarol(A,0,0);
 yield;const mour=(a,c,h=1.16,r=.082,forte)=>{const ch=a.toFixed(2)+c.toFixed(2);if(feito.has(ch))return;feito.add(ch);const[x,y,z]=W(a,c),q=(k()-.5)*(alta&&!forte?.05:0),w=(k()-.5)*(alta&&!forte?.05:0),e=h+(alta&&!forte?(k()-.5)*.08:0),N=alta?8:6,cr=CO[k()*3|0];
  haste([x,y-.4,z],[x+q,y+e,z+w],r*1.14,N,cr,3,{r2:r*.94,m:v=>lerp(.52,1.04,ss(y-.05,y+.5,v[1]))});F.em(x+q,y+e,z+w,0,()=>F.roda([[r*.94,-.002],[r*.9,.03],[0,B2?.10:.07]],N,'#c39a68',3));
  if(B2){if(alta)for(let i=0;i<3;i++){const s=i*2.1+k(),d=.11+k()*.05;F.poe([P(amassa(ico3(d,0),.28),i%2?'#9b9586':'#b0a999',[x+sin(s)*.13,y+d*.3,z+cos(s)*.13],[s,s*2,i],[1.1,.8,1],.05,{b:[y-.05,y+d,'#6f7358']})],7)}else F.em(x,y,z,k()*3,()=>F.roda([[.27,-.25],[.24,.12],[.10,.19]],6,'#a7a090',7))}};
 // cada lado: mourões e travessas. No 1, paus roliços amarrados com corda; no 2, tábuas pregadas e uma travessa por cima
 yield;const lado=(p,q)=>{const n=max(1,round(hypot(q[0]-p[0],q[1]-p[1])/1.5)),em=i=>[lerp(p[0],q[0],i/n),lerp(p[1],q[1],i/n)];for(let i=0;i<=n;i++)mour(...em(i));
  for(let i=0;i<n;i++){if(B2){for(const h of[.30,.60,.90]){const j=()=>(k()-.5)*(alta?.03:0),u=W(...em(i),h+j()),v=W(...em(i+1),h+j()),c=doFarol(A,...em(i+.5)),s=((v[2]-u[2])*(c[0]-meio[0])-(v[0]-u[0])*(c[1]-meio[1]))>0?-1:1;tabuaF(F,u,v,.062,.018,['#a87a4c','#b58756','#9a6e44','#ad8050'][k()*4|0],s*.088,{j:.09});}
    haste(W(...em(i),1.12),W(...em(i+1),1.12),.05,alta?7:5,'#8a6242',3,{r2:.045})}
   else for(const h of[.42,.86]){const j=()=>(k()-.5)*(alta?.08:.04),e=.10/1.5,a=em(i-e),b=em(i+1+e),u=W(...a,h+j()),v=W(...b,h+j()),M=alta?[lerp(u[0],v[0],.5),lerp(u[1],v[1],.5)-.012-k()*.02,lerp(u[2],v[2],.5)]:null,r=.052+k()*.01;if(alta){haste(u,M,r,7,'#a07850',3,{r2:r*.95,topo:'#c39a68'});haste(M,v,r*.95,7,'#a07850',3,{r2:r*.82,topo:'#c39a68'});haste(v,u,r*.8,7,'#a07850',3,{r2:r*.98,topo:'#c39a68'})}else haste(u,v,r,5,i%2?'#a07850':'#af865b',3,{r2:r*.85});const c=W(...em(i),h);lacoF(F,c[0],c[1],c[2],.082,alta?2:1)}}};
 yield;lado([-l,-t],[l,-t]);lado([-l,-t],[-l,f]);lado([l,-t],[l,f]);lado([-l,f],[-g,f]);lado([g,f],[l,f]);
 yield;for(const s of[-1,1]){feito.delete((s*g).toFixed(2)+f.toFixed(2));mour(s*g,f,B2?2.62:1.5,B2?.115:.105,true)}
 yield;if(B2){// portal: travessa, escoras, placa com ferradura e telhadinho de palha
  const X=[cos(A[2]),0,-sin(A[2])],Z=[sin(A[2]),0,cos(A[2])],y=max(W(-g,f)[1],W(g,f)[1]),[cx,cz]=doFarol(A,0,f),Q=(a,h,d=0)=>[cx+X[0]*a+Z[0]*d,y+h,cz+X[2]*a+Z[2]*d];
  haste(Q(-g-.36,2.5),Q(g+.36,2.5),.085,alta?9:5,'#80593b',3,{topo:'#c39a68'});haste(Q(g+.36,2.5),Q(-g-.36,2.5),.084,alta?9:5,'#80593b',3,{topo:'#c39a68'});for(const s of[-1,1]){haste(Q(s*g,2.02),Q(s*(g-.38),2.44),.045,alta?7:4,PINT.MAE,3);const p=Q(s*g,2.5);lacoF(F,p[0],p[1]-.12,p[2],.118,alta?4:2);for(const x of alta?[.36]:[])haste(Q(s*x,2.44),Q(s*x,2.28),.012,4,'#dccb98',3)}
  for(let i=0;i<2;i++)caixa(Q(0,2.02+.17*i,.0),X.map(v=>v*(.56-i*.02)),[0,.082,0],Z.map(v=>v*.03),['#c4935c','#b98450'][i],3);for(const s of[-1,1])caixa(Q(s*.46,2.105),X.map(v=>v*.04),[0,.18,0],Z.map(v=>v*.042),PINT.MAE,3);
  for(const s of[-1,1]){const q=alta?9:5,O=i=>{const a=-2.5+5*i/q;return Q(sin(a)*.10,2.12+cos(a)*.12,s*.045)};for(let i=0;i<q;i++)haste(O(i),O(i+1),.017,alta?5:3,'#6b757c',4)}
  for(const s of[-1,1])palhaF(F,Q(s*(g+.5)*-1,2.62,s*.42),Q(s*(g+.5),2.62,s*.42),Q(s*(g+.5),2.98,0),Q(s*(g+.5)*-1,2.98,0),alta?3:2);haste(Q(-g-.5,3.02),Q(g+.5,3.02),.05,alta?7:4,'#b98d43',10);
  // pedras no caminho da porteira
  for(let i=0;i<(alta?7:4);i++){const[x,yy,z]=W((i%2-.5)*.62+(k()-.5)*.2,f+.55-i*.36),r=.22+k()*.10;F.em(x,yy,z,k()*3,()=>F.roda([[r,-.06],[r*.96,.025],[r*.8,.04],[0,.045]],alta?9:6,'#b3ac9d',7,{j:.06}))}}
 // cocho: de tábua no 1, de pedra no 2, cheio de capim
 yield;{const[x,y,z]=W(l-.75,-t+1.5);F.em(x,y,z,A[2],()=>{const c=B2?'#a9a294':'#94693f',T_=B2?7:3,e=B2?.055:.03;for(const s of[-1,1]){caixa([s*.27,.33,0],[e,0,0],[s*.03,.15,0],[0,0,.86],c,T_);caixa([0,.33,s*.83],[.26,0,0],[0,.15,0],[0,0,e],c,T_);if(B2)caixa([0,.09,s*.55],[.25,0,0],[0,.10,0],[0,0,.11],'#989182',7);else for(const q of[-1,1])haste([q*.30,-.15,s*.6],[q*.2,.30,s*.6],.04,alta?7:4,PINT.MAE,3)}caixa([0,.21,0],[.25,0,0],[0,.03,0],[0,0,.82],c,T_)});const n=alta?4:2;for(let i=0;i<n;i++){const d=(i+.5)/n*1.5-.75;fenoF(F,x+sin(A[2])*d,y+.36,z+cos(A[2])*d,.24,.17+k()*.05)}}
 // bebedouro com água
 yield;{const[x,y,z]=W(l-.62,f-.8);F.em(x,y,z,0,()=>{const N=alta?14:8,r=B2?.40:.31,h=B2?.40:.34;if(B2)F.roda([[r*1.04,-.15],[r,h],[r*.84,h],[r*.82,h-.09]],N,'#a9a294',1,{esc:.55});else{F.roda([[r*.86,-.05],[r,h]],N,'#8d6440',3);F.roda([[r,h],[r*.88,h],[r*.86,h-.08]],N,'#a5774c',3);for(const q of[.10,h-.09])F.roda([[r*.89+q*.36,q-.022],[r*.9+q*.36,q+.022]],N,PINT.FE,4)}F.roda([[r*.84,h-.08],[0,h-.08]],N,'#3f93a8',5,{chao:true})})}
 yield;fardoF(F,...W(-l+(B2?.78:.7),-t+(B2?.92:.75)),B2?.46:.44,B2?.7:.62);
 yield;if(!B2){fenoF(F,...W(-l+1.5,-t+.7),.42,.14);return yield*F.fechaP()}
 // abrigo: quatro esteios, travessas, parede de tábuas no fundo e telhado de palha
 yield;const x0=-l+.35,x1=-l+3.1,z0=-t+.35,z1=-t+2.6,yb=max(...[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].map(q=>W(...q)[1])),T_=(a,c,h)=>{const[x,z]=doFarol(A,a,c);return[x,yb+h,z]};
 yield;for(const a of[x0,x1])for(const c of[z0,z1]){const u=W(a,c,-.35),v=T_(a,c,c==z0?1.74:2.3);haste(u,v,.095,alta?9:5,CO[(a+c)*7&1?1:0],3,{r2:.08,m:q=>lerp(.55,1.03,ss(u[1]+.3,u[1]+.9,q[1]))});lacoF(F,v[0],v[1]-.1,v[2],.085,alta?4:2)}
 yield;for(const[c,h]of[[z0,1.74],[z1,2.3]])haste(T_(x0-.26,c,h),T_(x1+.26,c,h),.065,alta?8:5,PINT.MAE,3);for(const a of alta?[x0,(x0+x1)/2,x1]:[x0,x1])haste(T_(a,z0-.25,1.70),T_(a,z1+.28,2.42),.05,alta?7:4,PINT.MAE,3);if(alta)for(const a of[x0,x1]){haste(T_(a,z1,1.72),T_(a,z1-.55,2.16),.04,6,PINT.MAE,3);haste(T_(a,z1,1.78),T_(a+(a==x0?.5:-.5),z1,2.26),.04,6,PINT.MAE,3)}
 yield;{const n=alta?11:6;for(let i=0;i<n;i++){const a=lerp(x0+.08,x1-.08,i/n),b=lerp(x0+.08,x1-.08,(i+1)/n),u=W(a,z0),v=W(b,z0),y0=min(u[1],v[1])+.06,y1=yb+1.62-(alta?k()*.04:0);F.hexa([[u[0],y0,u[2]],[v[0],y0,v[2]],[v[0],y1,v[2]],[u[0],y1,u[2]]].map(q=>[q[0]+sin(A[2])*.022,q[1],q[2]+cos(A[2])*.022]),[[u[0],y0,u[2]],[v[0],y0,v[2]],[v[0],y1,v[2]],[u[0],y1,u[2]]].map(q=>[q[0]-sin(A[2])*.022,q[1],q[2]-cos(A[2])*.022]),['#a87a4c','#b58756','#9a6e44'][i%3],3,{j:.08,tira:'0'})}for(const h of[.5,1.25])tabuaF(F,T_(x0,z0,h),T_(x1,z0,h),.05,.02,PINT.MAE,.045)}
 yield;palhaF(F,T_(x1+.32,z0-.36,1.76),T_(x0-.32,z0-.36,1.76),T_(x0-.32,z1+.40,2.52),T_(x1+.32,z1+.40,2.52),alta?5:3);
 yield;{const a=T_(x0-.32,z1+.40,2.50),b=T_(x1+.32,z1+.40,2.50),n=alta?13:5,N=[sin(A[2]),.1,cos(A[2])];for(let i=0;i<n;i++){const p=q=>[lerp(a[0],b[0],q),lerp(a[1],b[1],q),lerp(a[2],b[2],q)],u=p(i/n),v=p((i+1)/n),w=p((i+.5)/n);F.tri([[u[0],u[1]+.05,u[2]],N,F.cor('#c79b4c',.08),[i,0],10],[[v[0],v[1]+.05,v[2]],N,F.cor('#c79b4c',.08),[i+.3,0],10],[[w[0],w[1]-.18-k()*.06,w[2]],N,F.cor('#b98d43',.1,.8),[i+.15,.3],10])}}
 // cama de palha, forcado e latão de leite
 yield;fenoF(F,...W(x0+1.75,z0+1.0,-.02),.95,.13);fenoF(F,...W(x0+1.9,z0+.55),.45,.30);
 yield;{const u=W(x1-.35,z0+.14),v=T_(x1-.2,z0+.05,1.42);haste(u,v,.02,alta?6:4,'#a5804f',3);for(const s of alta?[-1,0,1]:[-1,1])haste([v[0]+cos(A[2])*s*.07,v[1],v[2]-sin(A[2])*s*.07],[v[0]+cos(A[2])*s*.09,v[1]+.26,v[2]-sin(A[2])*s*.09],.009,alta?5:3,PINT.FE,4);haste([v[0]-cos(A[2])*.09,v[1],v[2]+sin(A[2])*.09],[v[0]+cos(A[2])*.09,v[1],v[2]-sin(A[2])*.09],.012,alta?5:3,PINT.FE,4)}
 yield;for(const[a,c]of alta?[[x1+.42,z0+.5],[x1+.70,z0+.32]]:[[x1+.45,z0+.45]]){const[x,y,z]=W(a,c);F.em(x,y,z,k()*3,()=>{F.roda([[.15,-.03],[.155,.02],[.155,.36],[.09,.48],[.085,.55],[.115,.58],[.115,.62],[0,.64]],alta?14:7,'#aeb6ba',4)})}
 yield;F.poe(lanterna(...T_(x1,z1+.2,1.95),.36));return yield*F.fechaP()}
// porteira: dobradiça na origem, abre para +x
const PORTR={};function portaR(nv,alta){const ch=nv+'q'+(alta?2:1);if(PORTR[ch])return PORTR[ch];const F=forja(alta,350+nv),{caixa,haste,k}=F,w=PORTEIRA*2-.26,B2=nv>1,hs=B2?[.24,.46,.68,.90,1.10]:[.30,.62,.94],top=B2?1.18:1.03;
 hs.forEach((h,i)=>{if(B2||alta)caixa([w/2,h,0],[w/2,(alta?(k()-.5)*.012:0),0],[0,.052,0],[0,0,.018],['#b58756','#a87a4c','#bf9262'][i%3],3,{j:.08});else caixa([w/2,h,0],[w/2,0,0],[0,.045,0],[0,0,.03],i%2?'#c79a68':'#b98753',3)});
 for(const x of[.05,w-.05])caixa([x,top/2+.08,0],[.05,0,0],[0,top/2-.02,0],[0,0,.036],PINT.MAE,3);for(const s of B2?[-1,1]:[1]){const A=[.09,hs[0],s*.03],B=[w-.09,hs[hs.length-1],s*.03];haste(A,B,.03,alta?6:4,'#80593b',3)}
 for(const h of[hs[0],hs[hs.length-1]]){for(const s of[-1,1])caixa([.20,h,s*.034],[.20,0,0],[0,.02,0],[0,0,.006],PINT.FE,4);haste([-.02,h-.06,0],[-.02,h+.06,0],.024,alta?8:4,PINT.FE,4,{topo:PINT.FE})}caixa([w-.12,top*.62,.05],[.13,0,0],[0,.014,0],[0,0,.012],PINT.FE,4);if(alta)haste([w-.2,top*.62,.05],[w-.2,top*.62,.10],.016,6,PINT.LAT,4,{topo:PINT.LAT});if(!B2)lacoF(F,w-.05,.80,0,.06,2);
 return PORTR[ch]=F.fecha()}
/* ───────── bancada, fogueira, coletor de chuva e baú da Média e da Alta. Mesmos tamanhos, lâmpadas e dobradiças dos modelos simples ───────── */
const PAU=['#a87a4c','#b58756','#9a6e44','#ad8050'];
function mesaR(alta){const F=forja(alta,410),{caixa,haste,k}=F,n=alta?4:3;
 // tampo grosso, pés chanfrados e travessas encaixadas
 for(let i=0;i<n;i++){const w=.87/n;caixa([1.2+(k()-.5)*.02,.875+(alta?(k()-.5)*.006:0),-.435+w*(i+.5)],[.90,0,0],[0,.042,0],[0,0,w/2-(alta?.006:.004)],PAU[i],3,{j:.07})}
 for(const x of[.5,1.9])for(const z of[.3,-.3]){F.hexa([[x-.05,-.12,z+.05],[x+.05,-.12,z+.05],[x+.062,.835,z+.062],[x-.062,.835,z+.062]],[[x-.05,-.12,z-.05],[x+.05,-.12,z-.05],[x+.062,.835,z-.062],[x-.062,.835,z-.062]],'#7d5736',3,{m:v=>lerp(.6,1.03,ss(-.02,.35,v[1]))})}
 for(const z of[.3,-.3]){caixa([1.2,.30,z],[.80,0,0],[0,.045,0],[0,0,.028],PINT.MAE,3);caixa([1.2,.775,z*1.07],[.76,0,0],[0,.052,0],[0,0,.024],PINT.MAE,3)}for(const x of[.5,1.9]){caixa([x,.775,0],[.024,0,0],[0,.052,0],[0,0,.30],PINT.MAE,3);if(alta)haste([x+(x<1?.06:-.06),.36,-.3],[x+(x<1?.42:-.42),.74,-.3],.026,6,PINT.MAE,3)}
 for(let i=0;i<(alta?4:2);i++){const w=.56/(alta?4:2);caixa([1.2,.365,-.28+w*(i+.5)],[.72,0,0],[0,.02,0],[0,0,w/2-.006],PAU[(i+2)%4],3)}
 // planta da obra, com a ponta enrolada, presa por uma pedra e uma caneca
 {const a=.35,C=cos(a),S_=sin(a),p=(u,v,h)=>[1.02+u*C+v*S_,.921+h,.04-u*S_+v*C],U=[0,1,0],K=F.cor('#eadcb8'),q=(u,v,h=0,m=1)=>[p(u,v,h),U,K.map(c=>c*m),[u*2,v*2],9];F.quad(q(-.26,-.18),q(.22,-.18),q(.22,.18),q(-.26,.18));if(alta){haste(p(.235,-.18,.016),p(.235,.18,.016),.018,8,'#e2d2a8',9);for(const[u0,v0,u1,v1]of[[-.2,-.11,.12,-.11],[.12,-.11,.12,.06],[.12,.06,-.2,.06],[-.2,.06,-.2,-.11],[-.2,.06,-.04,.14],[-.04,.14,.12,.06],[-.08,-.11,-.08,-.02],[0,-.11,0,-.02],[-.08,-.02,0,-.02]])haste(p(u0,v0,.002),p(u1,v1,.002),.0035,3,'#3f6f8c',9)}else{haste(p(-.14,-.06,.004),p(.08,-.06,.004),.008,3,'#3f6f8c',9);haste(p(-.03,.08,.004),p(.08,-.06,.004),.008,3,'#3f6f8c',9)}}
 F.em(.63,.917,-.2,0,()=>{F.roda([[.05,0],[.056,.10],[.047,.10],[.045,.07]],alta?12:7,'#b9c2c6',4);F.roda([[.045,.075],[0,.075]],alta?12:7,'#4b2f1c',5,{chao:true});if(alta){const O=i=>{const t=i/5*PI;return[-.05-sin(t)*.04,.05+cos(t)*.034,0]};for(let i=0;i<5;i++)haste(O(i),O(i+1),.007,5,'#b9c2c6',4)}});
 // martelo e pregos
 {const a=[1.32,.945,.10],b=[1.64,.945,.30];haste(a,b,.017,alta?7:4,'#a5804f',3,{r2:.02,topo:'#c39a68'});const d=[.848,0,.53],s=[-.53,0,.848];haste([a[0]-s[0]*.08,.953,a[2]-s[2]*.08],[a[0]+s[0]*.05,.953,a[2]+s[2]*.05],.026,alta?8:5,'#59636a',4,{topo:'#7a858c'});haste([a[0]+s[0]*.05,.953,a[2]+s[2]*.05],[a[0]-s[0]*.08,.953,a[2]-s[2]*.08],.0255,alta?8:5,'#59636a',4,{topo:'#7a858c'});if(alta)for(let i=0;i<6;i++){const x=1.5+k()*.16,z=-.02+k()*.12,t=k()*6;haste([x,.922,z],[x+cos(t)*.055,.922,z+sin(t)*.055],.0035,4,'#9aa5ab',4)}}
 // serrote com dentes
 {const L=.50,o=[.44,.928,.34],d=[.99,0,.12],s=[-.12,0,.99],p=(u,v,h=0)=>[o[0]+d[0]*u+s[0]*v,o[1]+h,o[2]+d[2]*u+s[2]*v],K='#6f7a81',U=[0,1,0],q=(u,v)=>[p(u,v,.004),U,F.cor(K),[u*3,v*3],0];F.quad(q(0,-.055),q(L,-.03),q(L,.03),q(0,.06));if(alta)for(let i=0;i<17;i++){const u=i/17*L,w=L/17,e=lerp(.06,.03,u/L);F.tri(q(u,e),q(u+w,e),q(u+w*.5,e+.016))}caixa(p(-.05,0,.014),[d[0]*.065,0,d[2]*.065],[0,.016,0],[s[0]*.075,0,s[2]*.075],'#8a5a34',3);if(alta)caixa(p(-.055,0,.016),[d[0]*.03,0,d[2]*.03],[0,.017,0],[s[0]*.035,0,s[2]*.035],'#3a2517',3)}
 // morsa na quina e tábua presa nela
 {caixa([1.99,.975,.28],[.09,0,0],[0,.055,0],[0,0,.065],'#46535b',4);caixa([2.115,.985,.28],[.022,0,0],[0,.08,0],[0,0,.075],'#57656e',4);caixa([1.995,1.03,.28],[.02,0,0],[0,.045,0],[0,0,.075],'#57656e',4);haste([2.13,.97,.28],[2.27,.97,.28],.016,alta?8:4,'#8f9ba2',4);haste([2.25,.97,.18],[2.25,.97,.38],.010,alta?6:3,'#8f9ba2',4);if(alta)for(const z of[.18,.38])haste([2.25,.97,z-.012],[2.25,.97,z+.012],.018,7,'#8f9ba2',4,{topo:'#8f9ba2'})}
 // aparas de madeira
 if(alta)for(let i=0;i<9;i++){const x=.72+k()*1.0,z=-.36+k()*.18,r=.016+k()*.012,t=k()*3,w=.012,e=5,O=(j,s)=>{const a=j/e*4.6;return[x+cos(t)*cos(a)*r*(1-j*.06)-sin(t)*s*w,.92+r+sin(a)*r*(1-j*.06),z+sin(t)*cos(a)*r*(1-j*.06)+cos(t)*s*w]};for(let j=0;j<e;j++)for(const m of[1,-1]){const N_=[0,m*.8,.4*m],K=F.cor('#e6c790',.06,m>0?1:.75),v=(a,s)=>[O(a,s),N_,K,[a*.1,s*.05],3];F.quad(v(j,-1),v(j+1,-1),v(j+1,1),v(j,1))}}
 F.poe(lanterna(1.78,1.03,-.18,.02));
 // prateleira: caixote, corda, toras curtas; e o cepo com a machadinha
 caixoteF(F,1.62,.386,0,.30,.25);roloF(F,.88,.386,.02,.14,3);for(const[x,y,z]of[[.66,.435,-.14],[1.18,.435,-.12],[1.24,.435,.06]]){haste([x-.03,y,z-.13],[x+.03,y,z+.15],.046,alta?9:5,'#7b5a3c',3,{topo:'#c79a68'});haste([x+.03,y,z+.15],[x-.03,y,z-.13],.0455,alta?9:5,'#7b5a3c',3,{topo:'#c79a68'})}
 F.em(2.42,0,-.3,.4,()=>{F.roda([[.27,-.1],[.235,.04],[.21,.38],[.205,.41]],alta?14:7,'#745338',3,{m:y=>lerp(.6,1.02,ss(-.02,.3,y))});F.roda([[.205,.41],[.17,.415,'#d2a874'],[0,.417]],alta?14:7,'#8a6646',3,{chao:true});if(alta)for(const r of[.06,.11,.155])F.roda([[r,.419],[r-.008,.420]],14,'#a67c4e',3,{chao:true})});
 {const a=[2.44,.50,-.31],b=[2.68,.93,-.47];haste(a,b,.017,alta?7:4,'#a5804f',3,{r2:.02,topo:'#c39a68'});const d=[.46,.83,-.31];F.hexa([[a[0]+.06,a[1]+.05,a[2]+.025],[a[0]-.05,a[1]+.08,a[2]+.025],[a[0]-.10,a[1]-.055,a[2]+.004],[a[0]+.02,a[1]-.10,a[2]+.004]],[[a[0]+.06,a[1]+.05,a[2]-.02],[a[0]-.05,a[1]+.08,a[2]-.02],[a[0]-.10,a[1]-.055,a[2]-.004],[a[0]+.02,a[1]-.10,a[2]-.004]],'#8f9ba2',4)}
 return F.fecha()}
function fogR(alta){const F=forja(alta,420),{haste,k}=F,N=alta?11:8;
 // cinza, pedras chamuscadas do lado de dentro e brasas
 F.roda([[.66,.0],[.60,.045],[.35,.055],[0,.06]],alta?18:9,'#6d675f',7,{chao:true,m:(y,r)=>lerp(.42,1,ss(.1,.6,r))});
 for(let i=0;i<N;i++){const a=i/N*2*PI+k()*.12,r=.165+k()*.05,x=cos(a)*.76,z=sin(a)*.76;F.poe([P(amassa(ico3(r,alta?1:0),.26),['#a19d92','#8d8a82','#b3aea2'][i%3],[x,.055,z],[i,i*1.7,0],[1.15,.85,1],.04,{n:[x,.055,z,alta?.72:0],b:[0,1,'#3a3431'],f:(X,Y,Z)=>ss(-.10,.09,hypot(X,Z)-.70+Y*.25)})],7)}
 // três toras queimando: casca, miolo preto e a ponta em brasa
 for(const a of[0,2.1,4.2]){const c=cos(a),s=sin(a),A=[c*.66,.05,s*.66],B=[-c*.12,.44,-s*.12],m=[.45,.8].map(t=>A.map((v,i)=>lerp(v,B[i],t))),n=alta?10:6;haste(A,m[0],.092,n,'#6f4d32',3,{r2:.086});haste(m[0],m[1],.086,n,'#2a211c',7,{r2:.078});haste(m[1],B,.078,n,'#2a1d17',7,{r2:.06,g:.9,topo:'#5b2a18'});haste(m[0],A,.0915,n,'#6f4d32',3,{r2:.0925,topo:'#c39a68'});if(alta){const g=t=>A.map((v,i)=>lerp(v,B[i],t)),P1=g(.5),P2=g(.93);for(let e=0;e<3;e++){const q=e*2.1+a,o=[cos(q)*.074,sin(q)*.03,sin(q+1)*.074];haste(P1.map((v,i)=>v+o[i]),P2.map((v,i)=>v+o[i]*.8),.012,4,'#e8602c',7,{g:1.7})}}}
 for(let i=0;i<(alta?14:5);i++){const a=k()*6.28,r=.08+k()*.3;F.poe([P(ico3(.03+k()*.045,0),i%3?'#d9501f':'#3a2f2a',[cos(a)*r,.07,sin(a)*r],[a,i,0],1,.15,{g:i%3?1.8:.4})],7)}
 // tripé amarrado, corrente e caldeirão com sopa
 for(const a of[.4,2.5,4.6]){haste([cos(a)*.98,-.12,sin(a)*.98],[-cos(a)*.10,2.10,-sin(a)*.10],.036,alta?8:5,'#8b6240',3,{r2:.028,topo:'#c39a68'})}lacoF(F,0,1.93,0,.075,alta?4:1);
 if(alta)for(let i=0;i<7;i++){const y=1.88-i*.058,q=i%2,O=j=>{const t=j/6*2*PI;return[q?0:sin(t)*.016,y+cos(t)*.034,q?sin(t)*.016:0]};for(let j=0;j<6;j++)haste(O(j),O(j+1),.0055,4,'#6b757c',4)}else haste([0,1.9,0],[0,1.48,0],.011,3,'#59656c',4);
 {const n=alta?20:9,pf=[[.02,1.125],[.14,1.145],[.225,1.21],[.255,1.30],[.235,1.385],[.245,1.40],[.265,1.41],[.265,1.43],[.232,1.43],[.222,1.385]];F.roda(alta?pf:[[.02,1.125],[.21,1.19],[.255,1.30],[.24,1.40],[.262,1.43],[.225,1.40]],n,'#33393d',4,{m:y=>lerp(.62,1.1,ss(1.12,1.4,y))});F.roda([[.225,1.385],[0,1.385]],n,'#b9742f',5,{chao:true,g:.15});if(alta){for(const[x,z,h]of[[.08,.05,'#d98a3a'],[-.09,.07,'#7f9a3f'],[-.03,-.1,'#e0b25a'],[.12,-.06,'#c4552f']])F.poe([P(ico3(.03,0),h,[x,1.388,z],[x*9,z*9,0],[1.2,.5,1])],7);const O=i=>{const t=i/8*PI;return[cos(t)*.25,1.41+sin(t)*.115,0]};for(let i=0;i<8;i++)haste(O(i),O(i+1),.009,5,'#59636a',4);haste([.06,1.36,-.02],[.27,1.70,-.10],.012,6,'#a5804f',3)}else haste([-.24,1.42,0],[.24,1.42,0],.01,3,'#59636a',4)}
 // peixes no espeto
 for(const[a,h]of[[1.55,.5],[3.4,.46],[5.4,.5]]){const c=cos(a),s=sin(a);haste([c*.88,-.06,s*.88],[c*.43,.88,s*.43],.012,alta?6:3,'#8b6240',3);const e=[c*.65,h-.0,s*.65],d=[-c*.431,.902,-s*.431],w=[-s,0,c],f=(t,q,r)=>[e[0]+d[0]*t+w[0]*q+c*r,e[1]+d[1]*t+w[1]*q+.0,e[2]+d[2]*t+w[2]*q+s*r],L=alta?[[-.17,.004],[-.13,.03],[-.05,.052],[.04,.05],[.11,.026],[.14,.014]]:[[-.17,.004],[-.05,.052],[.09,.034],[.14,.014]],n=alta?8:5;
  for(let i=0;i<L.length-1;i++)for(let j=0;j<n;j++){const P_=(q,j)=>{const t=j/n*2*PI,[u,r]=L[q],N_=[w[0]*cos(t)+c*sin(t),0,w[2]*cos(t)+s*sin(t)];return[f(u,cos(t)*r,sin(t)*r*.62),N_,F.cor(sin(t)>.2?'#e0a05a':'#c4783c',.06,(alta&&(q%2)?.82:1)),[t*.05,u],7]};F.quad(P_(i,j),P_(i,j+1),P_(i+1,j+1),P_(i+1,j))}
  for(const m of[1,-1]){const N_=[c*m,0,s*m],K=F.cor('#b8652e');F.tri([f(.13,0,0),N_,K,[0,0],7],[f(.205,.05,0),N_,K,[.05,.07],7],[f(.205,-.05,0),N_,K,[-.05,.07],7])}}
 return F.fecha()}
function chuvaR(alta){const F=forja(alta,430),{caixa,haste,k}=F,N=alta?20:10;
 // barril de aduelas sobre pedras, com torneira
 for(let i=0;i<(alta?7:5);i++){const a=i/(alta?7:5)*2*PI+.3;F.poe([P(amassa(ico3(.17+k()*.04,alta?1:0),.3),i%2?'#9b9586':'#b0a999',[cos(a)*.47,.0,sin(a)*.47],[a,a*2,0],[1.2,.7,1],.05,{n:[cos(a)*.47,0,sin(a)*.47,alta?.7:0]})],7)}
 const R=t=>.50+.12*sin((.12+t*.76)*PI);F.roda((alta?[0,.15,.32,.5,.68,.85,1]:[0,.5,1]).map(t=>[R(t),.08+t*1.02]),N,'#94693f',3,{j:.07,m:y=>lerp(.68,1.04,ss(.05,.5,y))});F.roda([[R(1),1.10],[R(1)-.05,1.10],[R(1)-.06,1.0]],N,'#a5774c',3);F.roda([[R(1)-.055,1.02],[0,1.02]],N,'#3f9bb0',5,{chao:true});
 for(const t of alta?[.06,.27,.73,.94]:[.12,.86])F.roda([[R(t-.025)+.006,.08+(t-.025)*1.02],[R(t+.025)+.006,.08+(t+.025)*1.02]],N,'#59686f',4);
 haste([.05,.30,.52],[.05,.30,.70],.024,alta?9:5,PINT.LAT,4);haste([.05,.30,.69],[.05,.22,.70],.02,alta?8:4,PINT.LAT,4);haste([.05,.32,.60],[.05,.39,.60],.013,alta?6:3,PINT.LAT,4);haste([.0,.395,.60],[.10,.395,.60],.012,alta?6:3,PINT.LAT,4);
 // balde debaixo dela
 F.em(.92,0,.35,0,()=>{});F.em(.05,0,.80,0,()=>{const n=alta?14:7;F.roda([[.13,-.03],[.165,.24]],n,'#93a1a8',4);F.roda([[.165,.24],[.178,.25],[.165,.262],[.155,.25],[.15,.18]],n,'#a7b3b9',4);F.roda([[.15,.19],[0,.19]],n,'#3f9bb0',5,{chao:true});if(alta){const O=i=>{const t=i/8*PI;return[cos(t)*.165,.25+sin(t)*.05,sin(t)*.13]};for(let i=0;i<8;i++)haste(O(i),O(i+1),.006,4,'#5d6b72',4)}});
 // quatro varas inclinadas, amarradas e estaiadas
 for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]]){haste([x*1.2,-.35,z*1.2],[x*1.32,2.56,z*1.32],.062,alta?9:5,'#80593b',3,{r2:.048,topo:'#c39a68',m:v=>lerp(.55,1.03,ss(-.05,.5,v[1]))});lacoF(F,x*1.31,2.38,z*1.31,.052,alta?4:1);haste([x*1.31,2.44,z*1.31],[x*1.72,.02,z*1.72],.013,alta?5:3,'#dccb98',3);haste([x*1.66,-.12,z*1.66],[x*1.76,.17,z*1.76],.026,alta?6:4,PINT.MAE,3,{topo:'#c39a68'});if(alta)lacoF(F,x*1.725,.06,z*1.725,.026,2)}
 // lona listrada: a barriga desce até a boca do barril
 {const n=alta?14:6,Y=(a,b)=>2.44-.82*pow((1-a*a)*(1-b*b),.8)-.12*(1-abs(a*b))*(max(abs(a),abs(b)))+.03*sin(a*9)*sin(b*7)*(1-max(abs(a),abs(b))),e=.02,nn=(a,b)=>{const q=(Y(a+e,b)-Y(a-e,b))/(2*e*1.33),w=(Y(a,b+e)-Y(a,b-e))/(2*e*1.33),l=hypot(q,1,w);return[-q/l,1/l,-w/l]};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=i/n*2-1,U_=(i+1)/n*2-1,v=j/n*2-1,V1=(j+1)/n*2-1,h=floor(i/n*(alta?7:6)+.001)%2?'#f0e4c8':'#cf6546';for(const s of[1,-1]){const w=(a,b)=>{const N_=nn(clamp(a,-.97,.97),clamp(b,-.97,.97));return[[a*1.33,Y(a,b)-(s<0?.008:0),b*1.33],N_.map(q=>q*s),F.cor(h,.012,s>0?1:.72),[a*1.33,b*1.33],9]};F.quad(w(u,v),w(U_,v),w(U_,V1),w(u,V1))}}
  // bainha de corda em volta
  const g=alta?10:4;for(const[a0,b0,a1,b1]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])for(let i=0;i<g;i++){const p=t=>{const a=lerp(a0,a1,t),b=lerp(b0,b1,t);return[a*1.335,Y(a,b),b*1.335]};haste(p(i/g),p((i+1)/g),.013,alta?5:3,'#dccb98',3)}}
 return F.fecha()}
/* baú em duas peças: corpo e tampa. A tampa gira em (0, .66, -.4), como a do modelo simples */
function bauR(alta,rel=alta){const F=forja(alta,440,rel),{caixa,haste,hexa,k}=F,X=.565,Z=.39,TB_=['#b57f4b','#a3703f','#c18c57'];
 for(let i=0;i<3;i++){const y=.165+i*.18,h=.09-(alta?.005:.002);for(const s of[-1,1])caixa([0,y,s*(Z-.022)],[X,0,0],[0,h,0],[0,0,.022],TB_[(i+(s>0))%3],3,{j:.06});for(const s of[-1,1])caixa([s*(X-.022),y,0],[0,0,Z-.044],[0,h,0],[s*.022,0,0],TB_[(i+2)%3],3,{j:.06,tira:'13'})}
 for(const[y,h,w,c]of[[.042,.042,.022,'#6e4a2b'],[.622,.038,.022,'#7f5632']]){for(const s of[-1,1]){caixa([0,y,s*(Z+w-.012)],[X+w,0,0],[0,h,0],[0,0,w],c,3);caixa([s*(X+w-.012),y,0],[0,0,Z],[0,h,0],[s*w,0,0],c,3,{tira:'13'})}}
 // cintas de ferro com rebites, alças dos lados e fechadura
 for(const s of[-1,1]){for(const z of[1,-1]){caixa([s*.4,.33,z*(Z+.036)],[.05,0,0],[0,.33,0],[0,0,.008],'#57676f',4,{tira:'b'});if(alta&&z>0)for(const y of[.045,.17,.33,.49,.615])for(const x of[-.028,.028])haste([s*.4+x,y,Z+.04],[s*.4+x,y,Z+.054],.011,6,'#8f9ca3',4,{r2:.006,topo:'#a3b0b7'})}
  haste([s*(X+.012),.44,-.13],[s*(X+.05),.40,-.10],.012,alta?6:3,'#57676f',4);haste([s*(X+.05),.40,-.10],[s*(X+.05),.40,.10],.013,alta?6:3,'#57676f',4);haste([s*(X+.05),.40,.10],[s*(X+.012),.44,.13],.012,alta?6:3,'#57676f',4)}
 caixa([0,.545,Z+.04],[.12,0,0],[0,.095,0],[0,0,.012],PINT.LAT,4,{tira:'b'});caixa([0,.525,Z+.054],[.012,0,0],[0,.03,0],[0,0,.004],'#2a1a10',4,{tira:'b'});if(alta){haste([0,.555,Z+.05],[0,.555,Z+.060],.019,9,'#2a1a10',4,{topo:'#2a1a10'});for(const[x,y]of[[-.10,.62],[.10,.62],[-.10,.47],[.10,.47]])haste([x,y,Z+.05],[x,y,Z+.060],.010,6,'#e6bd62',4,{topo:'#e6bd62'})}
 // tesouro: monte de moedas, uma pérola e pedras
 {const n=alta?14:7,H=(x,z)=>.56+.12*max(0,1-(x/.5)**2)*max(0,1-(z/.34)**2),U=[0,1,0];for(let i=0;i<n;i++)for(let j=0;j<(alta?8:4);j++){const m=alta?8:4,x=a=>lerp(-X+.045,X-.045,a/n),z=b=>lerp(-Z+.045,Z-.045,b/m),v=(a,b)=>{const p=[x(a),H(x(a),z(b)),z(b)],q=.5*p[0],w=.9*p[2],l=hypot(q,1,w);return[p,[q/l,1/l,w/l],F.cor('#8f6218',.22),[p[0]*3,p[2]*3],7]};F.quad(v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1))}
  for(let i=0;i<(alta?38:9);i++){const x=(k()-.5)*.92,z=(k()-.5)*.58,y=H(x,z)+.008,a=k()*6.28,b=(k()-.5)*1.1,d=[sin(b)*cos(a)*.007,cos(b)*.007,sin(b)*sin(a)*.007],q=alta?7:6;haste([x-d[0],y-d[1],z-d[2]],[x+d[0],y+d[1],z+d[2]],alta?.036:.055,q,i%4?'#e8b84a':'#f2cf6e',4,{topo:i%4?'#eec25a':'#f7da86'})}
  F.poe([P(new T.SphereGeometry(.042,alta?12:7,alta?9:5),'#fbf3f0',[.14,H(.14,.1)+.03,.1],[0,0,0],1,0)],5);F.poe([P(new T.OctahedronGeometry(.042,0),'#c8354a',[-.2,H(-.2,.12)+.02,.12],[.3,.6,.2]),P(new T.OctahedronGeometry(.036,0),'#2f8f6f',[-.05,H(-.05,-.14)+.02,-.14],[.7,.2,.5])],5)}
 const nB=F.conta();if(alta)F.junta(gB);const corpo=F.fecha(),G_=forja(alta,441,rel),n=alta?8:6,X2=.575,pt=(i,r=1)=>{const a=PI*i/n;return[.235*r*sin(a),.4+.405*r*cos(a)]};
 // tampa: ripas curvas, forro, laterais e cintas
 for(let i=0;i<n;i++){const[y0,z0]=pt(i),[y1,z1]=pt(i+1),[a0,b0]=pt(i,.92),[a1,b1]=pt(i+1,.92),g=alta?.004:0;G_.hexa([[-X2,y0+g*cos(PI*i/n),z0],[X2,y0+g*cos(PI*i/n),z0],[X2,y1,z1],[-X2,y1,z1]],[[-X2,a0,b0],[X2,a0,b0],[X2,a1,b1],[-X2,a1,b1]],TB_[i%3],3,{j:.06,tira:alta?'':'02'});
  for(const s of[-1,1]){const N_=[s,0,0],K=G_.cor(TB_[1],.02,.9);G_.tri([[s*(X2-.02),0,.4],N_,K,[.4,0],3],[[s*(X2-.02),a0,b0],N_,K,[b0,a0],3],[[s*(X2-.02),a1,b1],N_,K,[b1,a1],3]);
   const[c,d]=pt(i,1.05),[e,f]=pt(i+1,1.05);G_.hexa([[s*.4-.05,c,d],[s*.4+.05,c,d],[s*.4+.05,e,f],[s*.4-.05,e,f]],[[s*.4-.05,y0,z0],[s*.4+.05,y0,z0],[s*.4+.05,y1,z1],[s*.4-.05,y1,z1]],'#57676f',4,{tira:'b02'});if(alta&&i%2){const q=PI*(i+.0)/n,[u,v]=pt(i,1.05),w=[.405*sin(q),.235*cos(q)],l=hypot(...w);for(const x of[-.028,.028])G_.haste([s*.4+x,u,v],[s*.4+x,u+w[0]/l*.012,v+w[1]/l*.012],.011,6,'#8f9ca3',4,{r2:.006,topo:'#a3b0b7'})}}}
 G_.caixa([0,.012,.80],[X2+.012,0,0],[0,.034,0],[0,0,.018],'#7f5632',3);for(const s of[-1,1])G_.caixa([s*(X2+.004),.012,.4],[0,0,.40],[0,.032,0],[s*.014,0,0],'#7f5632',3,{tira:'13'});G_.caixa([0,-.02,.832],[.07,0,0],[0,.10,0],[0,0,.014],PINT.LAT,4);G_.haste([0,-.085,.845],[0,-.085,.872],.024,alta?9:5,PINT.LAT,4,{topo:'#e6bd62'});
 if(alta)corpo.userData.sb=[nB,F.conta()-nB];return{b:corpo,t:G_.fecha()}}
/* forja da ilha (Média e Alta): caixa de pedra com boca de brasa, coifa e chaminé, fole de couro, bigorna no cepo, balde e uma lâmina esquentando. Mesmo lugar e mesma volta da simples */
function fornoR(alta){const F=forja(alta,430),{caixa,haste,k}=F,PE=['#9a958c','#8a857d','#a6a198','#7f7a73','#938d83'],p_=(i)=>PE[i%5];
 // miolo de massa e fiadas de pedra desencontradas
 caixa([0,.36,0],[.47,0,0],[0,.38,0],[0,0,.40],'#5f5a52',7);
 const fi=4,h=.76/fi;for(let y=0;y<fi;y++){const Y=-.02+h*(y+.5);for(const[a,hx,hz]of[[0,.5,.43],[PI/2,.43,.5],[PI,.5,.43],[-PI/2,.43,.5]]){const R=[sin(a),0,cos(a)],X=[cos(a),0,-sin(a)],n=3,des=y%2?.5:0;for(let i=0;i<n+(des?1:0);i++){let u0=(i-des)/n*2-1,u1=(i+1-des)/n*2-1;u0=max(-1,u0);u1=min(1,u1);if(u1-u0<.12)continue;const m=(u0+u1)/2*hx,w=(u1-u0)/2*hx-.008;if(!a&&y<3&&abs(m)<.24&&w<.3&&abs(m)+w<.62&&y>0&&abs(m)<.2)continue;caixa([R[0]*(hz-.03)+X[0]*m,Y,R[2]*(hz-.03)+X[2]*m],[X[0]*w,0,X[2]*w],[0,h/2-.008,0],[R[0]*(.045+k()*.022),0,R[2]*(.045+k()*.022)],p_(y*3+i+round(a*2)),7,{j:.10})}}}
 // boca: arco com brasa lá dentro
 caixa([0,.40,.415],[.165,0,0],[0,.20,0],[0,0,.012],'#ff6a1c',0,{g:1.55,j:.02});for(let i=0;i<(alta?9:5);i++){const x=-.13+.26*k(),r=.030+k()*.022;F.poe([P(ico3(r,0),i%3?'#2a1a16':'#ff9a3c',[x,.23+r*.6+k()*.04,.435],[i,i*2,0],1,.12,i%3?null:{g:1.8})],7)}
 for(let i=0;i<(alta?7:5);i++){const n=alta?7:5,t=PI*(i+.5)/n,x=cos(t)*.215,y=.40+sin(t)*.215;F.hexa(...[.475,.40].map(z=>{const f=(q,r)=>[cos(q)*r,.40+sin(q)*r,z],a=PI*i/n+.02,b=PI*(i+1)/n-.02;return[f(b,.17),f(a,.17),f(a,.275),f(b,.275)]}),p_(i+2),7,{j:.08})}for(const s of LADO)caixa([s*.222,.29,.437],[.052,0,0],[0,.105,0],[0,0,.040],p_(s+3),7,{j:.08});
 // laje de cima, com a beirada quebrada
 for(let i=0;i<3;i++)caixa([-.375+i*.375,.785,0],[.183,0,0],[0,.040,0],[0,0,.485+.012*k()],p_(i+1),8,{j:.06});
 // berço do fogo: pedras em volta, carvão e brasa
 const X=-.12,Z_=-.04,pd=alta?13:9;for(let i=0;i<pd;i++){const t=(i+.5)/pd*2*PI,x=X+cos(t)*.295,z=Z_+sin(t)*.285;F.em(x,.825,z,-t,()=>caixa([0,.075,0],[.052,0,0],[0,.080+k()*.018,0],[0,0,.285*PI/pd-.006],p_(i),7,{j:.11}))}
 F.em(X,0,Z_,0,()=>F.roda([[.245,.905],[0,.93]],alta?14:9,'#ff5a14',0,{j:.18,chao:true,g:1.5}));for(let i=0;i<(alta?30:13);i++){const a=i*2.4,r=.235*Math.sqrt((i+.5)/(alta?30:13)),q=.034+.020*k(),b=i%4==1;F.poe([P(ico3(q,0),b?'#ffb04a':i%3?'#2b2322':'#4a3530',[X+cos(a)*r,.925+q*.5+.035*(1-r/.24),Z_+sin(a)*r],[a,i,r*9],1,.14,b?{g:1.9}:null)],7)}
 // lâmina esquentando: a ponta em brasa
 {const a=[X+.02,.975,Z_+.02],m=[X+.24,.985,Z_+.26],b=[X+.40,.99,Z_+.44],d=[.66,0,.75],s=[-.75,0,.66],l=(c,e,w,cor,g)=>F.hexa(...[-.006,.006].map(y=>[[c[0]-s[0]*w,c[1]+y,c[2]-s[2]*w],[e[0]-s[0]*w,e[1]+y,e[2]-s[2]*w],[e[0]+s[0]*w,e[1]+y,e[2]+s[2]*w],[c[0]+s[0]*w,c[1]+y,c[2]+s[2]*w]]),cor,4,{g,j:.02});l(a,[lerp(a[0],m[0],.45),.98,lerp(a[2],m[2],.45)],.026,'#ffd27a',1.9);l([lerp(a[0],m[0],.45),.98,lerp(a[2],m[2],.45)],m,.026,'#ff7a2a',1.4);l(m,b,.026,'#8a979f',0);haste(b,[b[0]+d[0]*.12,.99,b[2]+d[2]*.12],.013,alta?7:4,'#59646b',4)}
 // coifa de ferro rebitada, sobre dois braços, e chaminé de pedra
 const cy=1.52,co=(y,a,b,dz)=>[[X-a,y,Z_+b+dz],[X+a,y,Z_+b+dz],[X+a,y,Z_-b+dz],[X-a,y,Z_-b+dz]],B0=co(1.36,.335,.325,0),B1=co(1.62,.175,.165,-.18),m0=co(1.31,.345,.335,0);for(let i=0;i<4;i++){const j=(i+1)%4,n=[[0,.5,1],[1,.5,0],[0,.5,-1],[-1,.5,0]][i],f=(q,v,c,g)=>[q,v,F.cor(c,.04),[q[0]*2+q[2]*2,q[1]*2],4,g];F.quad(f(B0[i],n,'#4e5a62',.25),f(B0[j],n,'#4e5a62',.25),f(B1[j],n,'#3c464d',0),f(B1[i],n,'#3c464d',0));F.quad(f(m0[i],n,'#6a767e',.4),f(m0[j],n,'#6a767e',.4),f(B0[j],n,'#5a666e',.3),f(B0[i],n,'#5a666e',.3));const o=n.map(v=>-v);F.quad(f(B0[i].map((v,e)=>e==1?v:lerp(v,e?Z_:X,.02)),o,'#7a3a1c',.9),f(B0[j].map((v,e)=>e==1?v:lerp(v,e?Z_:X,.02)),o,'#7a3a1c',.9),f(B1[j],o,'#2a1c18',.2),f(B1[i],o,'#2a1c18',.2));if(alta)for(let e=0;e<4;e++){const q=(e+.5)/4,v=[0,1,2].map(w=>lerp(B0[i][w],B0[j][w],q));F.poe([P(ico3(.012,0),'#8b979f',[v[0]+n[0]*.004,1.335,v[2]+n[2]*.004])],4)}}
 for(const s of LADO)haste([X+s*.29,.84,Z_-.27],[X+s*.29,1.36,Z_-.27],.018,alta?7:4,'#4a555c',4);
 {const n=alta?10:7,cz=Z_-.18,N=4;for(let i=0;i<N;i++){const y0=1.60+i*.155,r=.185-.008*i;F.em(X,y0,cz,i*.35,()=>{for(let q=0;q<n;q++){const a=q/n*2*PI,b=(q+1)/n*2*PI-.05,e=r+k()*.014,f=(t,R,y)=>[sin(t)*R,y,cos(t)*R];F.hexa([f(a,e,0),f(b,e,0),f(b,e,.147),f(a,e,.147)],[f(a,r*.7,0),f(b,r*.7,0),f(b,r*.7,.147),f(a,r*.7,.147)],p_(q+i*2),7,{j:.10,tira:'b'})}})}F.em(X,2.22,cz,0,()=>{F.roda([[.205,0],[.215,.045],[.13,.05],[.13,-.05]],alta?14:8,'#6a665f',7,{j:.05});F.roda([[.13,-.04],[0,-.04]],alta?10:7,'#17110f',5,{chao:true})})}
 // bigorna no cepo, com o martelo em cima
 F.em(.74,0,.36,.35,()=>{F.roda([[.178,-.06],[.172,.10],[.168,.44]],alta?14:8,'#77522f',10,{j:.09});F.roda([[.168,.44],[0,.445]],alta?14:8,'#d3a873',3,{chao:true,j:.05});for(const y of[.09,.36])F.roda([[.176,y],[.181,y+.006],[.181,y+.034],[.176,y+.040]],alta?14:8,'#4d585f',4);
  const c='#57636b',c2='#8d9aa3';caixa([0,.465,0],[.105,0,0],[0,.024,0],[0,0,.075],c,4);F.hexa([[-.085,.489,.058],[.085,.489,.058],[.052,.545,.036],[-.052,.545,.036]],[[-.085,.489,-.058],[.085,.489,-.058],[.052,.545,-.036],[-.052,.545,-.036]],c,4);F.hexa([[-.052,.545,.036],[.052,.545,.036],[.115,.600,.050],[-.115,.600,.050]],[[-.052,.545,-.036],[.052,.545,-.036],[.115,.600,-.050],[-.115,.600,-.050]],c,4);caixa([0,.625,0],[.135,0,0],[0,.026,0],[0,0,.052],c2,4);
  const n=alta?9:6;haste([.13,.622,0],[.285,.640,0],.044,n,c2,4,{r2:.006});caixa([-.165,.632,0],[.035,0,0],[0,.018,0],[0,0,.046],c2,4);
  haste([-.05,.672,-.03],[.10,.672,.16],.012,alta?7:4,'#9a6a3e',3,{topo:'#c39a68'});haste([-.095,.676,.01],[-.005,.676,-.07],.024,alta?8:5,'#5b676f',4,{topo:'#8b979f'})});
 // fole: duas tábuas em gota, couro sanfonado entre elas e o bico de ferro no fogo
 F.em(.70,1.02,-.26,.10,()=>{const W=t=>.155*pow(sin(PI*clamp(.16+.80*t,0,1)),.7)+.012,L=.52,n=alta?8:5,g=alta?6:3,Y=(t,s)=>s*(.012+.115*t),pt=(t,z,s,e=0)=>[-.20+t*L,Y(t,s)+e,z];for(const s of LADO)for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,A=W(a),B=W(b),f=(e)=>[pt(a,A,s,e),pt(b,B,s,e),pt(b,-B,s,e),pt(a,-A,s,e)];F.hexa(f(s*.022),f(0),s>0?'#a8713f':'#8a5a34',3,{j:.04})}
  for(let i=0;i<n;i++)for(let q=0;q<g;q++){const a=i/n,b=(i+1)/n,v0=q/g,v1=(q+1)/g,do_=v=>(q=>q?.018:-.012)(round(v*g)%2);for(const s of LADO){const f=(t,v)=>{const z=s*(W(t)-.006+do_(v));return[[-.20+t*L,lerp(Y(t,-1),Y(t,1),v),z],unG([0,(round(v*g)%2?0:.0),s]),F.cor(round(v*g)%2?'#7d4a2a':'#4a2a18',.04),[t*L*2,v*.4],12,0]};F.quad(f(a,v0),f(b,v0),f(b,v1),f(a,v1))}}
  {const t=1,f=(z,v)=>[[-.20+L,lerp(Y(1,-1),Y(1,1),v),z],[1,0,0],F.cor('#5e3720',.05),[z,v],12,0];F.quad(f(-W(1),0),f(W(1),0),f(W(1),1),f(-W(1),1))}
  haste([-.19,0,0],[-.42,-.055,.09],.030,alta?9:5,'#4f5b63',4,{r2:.017});haste([.30,.118,0],[.44,.150,0],.015,alta?7:4,'#7a4e2f',3,{topo:'#b98753'});haste([.02,-.03,-.13],[.02,-.20,-.13],.016,4,'#6d4a2c',3);haste([.02,-.03,.13],[.02,-.20,.13],.016,4,'#6d4a2c',3)});
 for(const z of[-.42,-.10])haste([.47,.70,z],[.74,.86,z],.020,alta?7:4,'#6d4a2c',3);
 // balde d'água embaixo do fole
 F.em(.70,0,-.24,0,()=>{const n=alta?12:8;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI-.03,f=(t,R,y)=>[sin(t)*R,y,cos(t)*R];F.hexa([f(a,.128,-.03),f(b,.128,-.03),f(b,.160,.30),f(a,.160,.30)],[f(a,.112,-.03),f(b,.112,-.03),f(b,.143,.30),f(a,.143,.30)],['#8a5f3a','#7a5230','#99693f'][i%3],3,{j:.06})}for(const[y,r]of[[.06,.139],[.22,.155]])F.roda([[r,y],[r+.006,y+.004],[r+.006,y+.026],[r,y+.030]],n,'#55616a',4);F.roda([[.142,.245],[0,.245]],n,'#4f9fb8',5,{chao:true})});
 // tenaz e martelo pendurados na frente
 {const z=.505;for(const s of LADO){haste([.33+s*.012,.66,z],[.33-s*.030,.42,z+.004],.0085,alta?6:3,'#56626a',4);haste([.33+s*.012,.66,z],[.33-s*.020,.735,z],.0095,alta?6:3,'#56626a',4)}caixa([-.36,.70,z],[.045,0,0],[0,.022,0],[0,0,.022],'#5b676f',4);haste([-.36,.70,z],[-.36,.44,z],.0115,alta?7:4,'#9a6a3e',3)}
 return F.fecha()}
const MOVR={},movR=(k,q=QL)=>MOVR[k+q]||(MOVR[k+q]={mesa:mesaR,forja:fornoR,fogueira:fogR,chuva:chuvaR,bau:bauR}[k](q>1));
// veste um baú (b: corpo, t: tampa) com o modelo da qualidade de agora. As ilhas têm muitos: de longe, fica o simples
const vesteBau=(b,t,nv=2)=>{const q=!QL||!nv?null:nv>1?movR('bau'):MOVR['bauM'+QL]||(MOVR['bauM'+QL]=bauR(false,QL>1)),m=QL>1&&q?mTo:mS;if(!b.userData.sm){b.userData.sm=1;sombraS(b)}b.geometry=q?q.b:gB;t.geometry=q?q.t:gT;b.material=t.material=m};
// nv: 2 de perto, 1 a meia distância, 0 longe. A folga de 3 m evita ficar trocando na beirada
function bausPerto(I){const v=(o,x,z,b,t)=>{const d=hypot(PL.x-x,PL.z-z),p=d<(o.pt>1?25:22)?2:d<(o.pt>0?63:60)?1:0;if(o.pt!==p){o.pt=p;vesteBau(b,t,p)}};for(const c of I.cxs)v(c,c.x,c.z,c.g.children[0],c.t);if(I.bauG&&I.bau)v(I.bauG.userData,I.bau.x,I.bau.z,I.bauG.children[0],I.bauG.children[1])}
const TORRES={},torre=(nv,q=QL)=>tudo(torreQP(nv,q));function*torreQP(nv,q=QL){return TORRES[nv+'q'+q]||(TORRES[nv+'q'+q]=q?yield*torreP(nv,q>1):fazTorre(nv))}
// altura do terreno em volta do farol, no eixo dele
const chaoF=(m,A)=>(a,b)=>altM(m,...doFarol(A,a,b))-A[3];
/* veste as construções da ilha com o modelo da qualidade de agora. De longe (I.cl) a Alta usa o da Média, e a Média o dela mesma, enxuto. A casa inteira continua uma chamada só: na Alta, de perto, com o material de pedra, madeira e ferro */
function vesteTorre(I){const m=QL==2&&!I.cl?mTo:mS;if(I.casa)I.casa.material=m;if(I.port){I.port.geometry=QL?portaR(I.nc,QL>1&&!I.cl):portaG();I.port.material=m}if(!I.tf)return;const n=torre(I.nv,I.cl?min(QL,1):QL),q=I.tq=I.cl&&QL?n['l'+I.cl]||(n['l'+I.cl]={fora:enxuga(n.fora,I.cl>1?.06:.02),dentro:torre(I.nv,0).dentro}):n;I.tf.geometry=q.fora;I.td.geometry=q.dentro;I.tf.material=I.td.material=m}
/* cercado machucado pelos piratas. es: estágio de cada lado (frente, direita, fundo, esquerda): 0 inteiro, 1 a 3 machucado, 4 no chão. A cerca inteira do modelo guardado é escondida (tombaCerca) e esta entra no lugar, uma chamada de desenho só enquanto há estrago:
   mourão torto ou partido, travessa solta de um lado, partida ao meio com a ponta lascada, e pedaços no chão */
function*cercaP(m,A,nv,q,es){const F=q?forja(q>1,330+nv):null,b=[],{l,f,t}=CERCA[nv],g=PORTEIRA,B2=nv>1,al=q>1,LA='#e3b67c',mil=(a,c)=>{const[x,z]=doFarol(A,a,c);return[x,altM(m,x,z),z]},H=(x,y=0)=>hash(x*1.73+4.1,y*2.37+nv*3.3),
 som=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],uni=v=>{const d=hypot(...v)||1;return v.map(w=>w/d)},cru=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mis=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)],
 rolo=(u,v,r,c,r2=r,n=al?7:5)=>q?F.haste(u,v,r,n,c,3,{r2,topo:LA}):b.push(viga(u,v,r,c,4,r2)),
 // ponta lascada na direção de u para v
 ponta=(u,v,r,s)=>{const d=uni(som(v,u,-1)),n=al?3:q?2:1;for(let k=0;k<n;k++){const w=k*2.1+s,o=n>1?r*.45:0,p=[v[0]+cos(w)*o*(1-abs(d[0])),v[1]+sin(w)*o,v[2]+cos(w)*o*(1-abs(d[2]))];const e=som(p,d,.07+.13*H(s,k)),z=som(p,d,-.02);q?F.haste(z,e,r*(n>1?.55:.95),al?5:4,LA,3,{r2:.004}):b.push(viga(z,e,r*.95,LA,4,.004))}},
 // travessa de u até v: no nível 2 é tábua, com nn para o lado de fora da cerca
 trav=(u,v,k,nn,c,la,lb,s)=>{if(!B2||k>2||!q){const r=B2&&k>2?.05:.055;rolo(u,v,r,c,r*.88);if(lb)ponta(u,v,r*.9,s);if(la)ponta(v,u,r*.9,s+3);return}
  const X=[(v[0]-u[0])/2,(v[1]-u[1])/2,(v[2]-u[2])/2],D=uni(X),Z=uni(cru(D,cru(nn,D))),Y=uni(cru(Z,D)).map(w=>w*.062),M=mis(u,v,.5);F.caixa(M,X,Y,Z.map(w=>w*.018),c,3,{j:.05});
  for(const[p,s1,q1]of[[v,1,lb],[u,-1,la]])if(q1)for(let i=0;i<3;i++){const y0=-1+i*2/3,y1=y0+2/3,L_=.05+.15*H(s+i,s1),P=(y,z)=>[0,1,2].map(e=>p[e]+Y[e]*y+Z[e]*.018*z),T_=[0,1,2].map(e=>p[e]+Y[e]*(y0+y1)/2+D[e]*s1*L_),N=(a,b,c)=>{const n=uni(cru(som(b,a,-1),som(c,a,-1))),o=som(mis(a,b,.5),M,-1),sg=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1,nn_=n.map(w=>w*sg);F.tri(...[a,b,c].map(w=>[w,nn_,F.cor(LA,.05),[w[0]+w[2],w[1]],3]))};N(P(y0,1),P(y1,1),T_);N(P(y0,-1),P(y1,-1),T_);N(P(y1,1),P(y1,-1),T_);N(P(y0,1),P(y0,-1),T_)}},
 // mourão: w: quanto inclina para nn; h: altura; roto: partido
 mour=(a,c,nn,w,h,roto,s)=>{const p=mil(a,c),r=.082,d=[nn[0]*sin(w)+(H(s,9)-.5)*.08,cos(w),nn[2]*sin(w)+(H(s,8)-.5)*.08],tp=som(p,d,h),cr=q?['#80593b','#8a6242','#765036'][floor(H(s)*3)]:'#7a553a';
  rolo(som(p,d,-.35),tp,r*1.14,cr,r*.94,al?8:6);if(roto)ponta(p,tp,r*.9,s);else if(q)F.em(tp[0],tp[1],tp[2],0,()=>F.roda([[r*.94,-.002],[r*.9,.03],[0,B2?.10:.07]],al?8:6,'#c39a68',3));else b.push(P(con(r*1.05,.14,6),'#c79a68',som(tp,d,.07)));
  if(B2){if(al)for(let i=0;i<3;i++){const k=i*2.1+s,e=.11+H(s,i)*.05;F.poe([P(amassa(ico3(e,0),.28),i%2?'#9b9586':'#b0a999',[p[0]+sin(k)*.13,p[1]+e*.3,p[2]+cos(k)*.13],[k,k*2,i],[1.1,.8,1],.05,{b:[p[1]-.05,p[1]+e,'#6f7358']})],7)}else if(q)F.em(p[0],p[1],p[2],s,()=>F.roda([[.27,-.25],[.24,.12],[.10,.19]],6,'#a7a090',7));else b.push(P(tubo(.2,.26,.3,6),'#a7a396',som(p,[0,.08,0])))}return{p,d,h:roto?h:9}};
 const HS=B2?q?[.30,.60,.90,1.12]:[.32,.64,.96]:[.42,.86],CR=q?B2?['#a87a4c','#b58756','#9a6e44','#ad8050']:['#a07850','#af865b','#a07850','#9a7049']:['#b98753','#c79a68','#a9713f','#c79a68'],feito=new Map();
 const lado=function*(p,q_,n2,e,ea,eb){const L_=hypot(q_[0]-p[0],q_[1]-p[1]),n=max(1,round(L_/1.5)),em=i=>[lerp(p[0],q_[0],i/n),lerp(p[1],q_[1],i/n)],o=mil(0,0),nn=(()=>{const a=doFarol(A,n2[0],n2[1]),c=doFarol(A,0,0);return uni([a[0]-c[0],0,a[1]-c[1]])})(),PS=[],sd=p[0]*3+p[1]*7+q_[0]*11;
  for(let i=0;i<=n;i++){yield;const[a,c]=em(i),ch=a.toFixed(1)+','+c.toFixed(1),porta=abs(abs(a)-g)<.05&&abs(c-f)<.05,s=sd+i*2.7,pon=i==0?ea:i==n?eb:e,E_=min(e,pon);if(porta){PS.push({p:mil(a,c),d:[0,1,0],h:9});continue}if(feito.has(ch)){PS.push(feito.get(ch));continue}
   const w=[0,.08,.20,.34,.5][E_]*(H(s,1)<.35?1:-1)*(.55+.7*H(s,2)),ro=E_>3||E_>2&&H(s,3)<.4,h=ro?E_>3?.22+.25*H(s,4):.45+.3*H(s,4):1.16;const M=mour(a,c,nn,E_>3?w*.6:w,h,ro,s);feito.set(ch,M);PS.push(M);
   if(ro&&e>1){const y=H(s,5)*6.28,cc=[a+n2[0]*-.45*(1+H(s,6))+cos(y)*.2,c+n2[1]*-.45*(1+H(s,6))+sin(y)*.2],l2=(1.16-h)*.5,u=mil(cc[0]-cos(y)*l2,cc[1]-sin(y)*l2),v=mil(cc[0]+cos(y)*l2,cc[1]+sin(y)*l2);u[1]+=.07;v[1]+=.07;rolo(u,v,.078,'#80593b',.074,al?8:5);ponta(v,u,.07,s)}}
  const pe=(M,h)=>som(M.p,M.d,min(h,M.h==9?h:M.h*.9)),fo=B2&&q?.088:0;
  for(let i=0;i<n;i++){yield;HS.forEach((h,k)=>{const s=sd+i*5.3+k*1.9,R_=H(s,1),c=CR[(i+k)%4],A_=PS[i],B_=PS[i+1],of=k<3?fo:0,u=som(pe(A_,h+(H(s,2)-.5)*.03),nn,of),v=som(pe(B_,h+(H(s,3)-.5)*.03),nn,of),est=e>3?R_<.22?'toco':'chao':R_<[0,.20,.28,.20][e]?'solta':R_<[0,.20,.58,.62][e]?'meio':R_<[0,.20,.68,.88][e]?'chao':'';
   if(!est){if(A_.h<h||B_.h<h){if(H(s,7)<.5)return}if(!B2&&q){const d=uni(som(v,u,-1));trav(som(u,d,-.10),som(v,d,.10),k,nn,c,0,0,s);lacoF(F,u[0],u[1],u[2],.082,al?2:1)}else trav(u,v,k,nn,c,0,0,s);return}
   const G_=(w,y)=>{const x=mil(...w);x[1]+=y;return x},inv=-1,bx=em(i+.5);
   if(est=='solta'){const lA=H(s,4)<.5,fx=lA?u:v,ce=lA?em(i+.86):em(i+.14),ch=G_([ce[0]+n2[0]*inv*.35*H(s,5),ce[1]+n2[1]*inv*.35*H(s,5)],e>1?.06:max(.10,h*.42));trav(fx,ch,k,nn,c,0,0,s);return}
   if(est=='meio'){const v_=.07+.12*H(s,4)*(e-1),me=.42+.16*H(s,5),a=mis(u,v,me-v_),d=mis(u,v,me+v_);a[1]-=.05+.12*H(s,6)*e*.5;d[1]-=.03+.16*H(s,7)*e*.5;trav(u,a,k,nn,c,0,1,s);trav(d,v,k,nn,c,1,0,s+1);if(!(q&&H(s,8)<.5))return}
   if(est=='toco'){const a=mis(u,v,.22+.15*H(s,5));a[1]=max(a[1]-.18,G_(em(i+.3),.08)[1]);trav(u,a,k,nn,c,0,1,s);return}
   // no chão: do lado de dentro, virada para qualquer lado
   const cu=est=='meio',y=(H(s,10)-.5)*1.5+atan2(q_[1]-p[1],q_[0]-p[0]),of2=.25+1.0*H(s,11),x0=[bx[0]+n2[0]*inv*of2,bx[1]+n2[1]*inv*of2],l2=cu?.16+.12*H(s,12):.42+.24*H(s,12),P1=G_([x0[0]-cos(y)*l2,x0[1]-sin(y)*l2],.045+k*.012),P2=G_([x0[0]+cos(y)*l2,x0[1]+sin(y)*l2],.045+k*.012+.05*H(s,13));trav(P1,P2,k,[0,1,0],c,cu||H(s,14)<.6,1,s)})}yield};
 const[F_,D_,T_,E_]=es;yield*lado([-l,-t],[l,-t],[0,-1],T_,E_,D_);yield*lado([-l,-t],[-l,f],[-1,0],E_,T_,F_);yield*lado([l,-t],[l,f],[1,0],D_,T_,F_);yield*lado([-l,f],[-g,f],[0,1],F_,E_,F_);yield*lado([g,f],[l,f],[0,1],F_,F_,D_);
 return q?F.fecha():junta(b)}
// esconde a cerca inteira do modelo guardado: mesmos pontos na memória, só a lista de triângulos muda. A porteira, o abrigo, o cocho e o resto ficam
function tombaCerca(I,g){const cq=I.cq,L=I.lg&&I.lg.cercado;if(!cq||!L||!I.cerq||!cq.some(h=>h<100))return g;const{l,f,t}=CERCA[L[4]],r=new T.BufferGeometry(),p=g.attributes.position.array,x_=g.index&&g.index.array,n=(x_?x_.length:p.length/3)/3,sb=g.userData.sb,o=[],R=hypot(l,max(f,t))+.5;let n1=-1;
 for(let i=0;i<n;i++){if(sb&&n1<0&&i*3>=sb[0])n1=o.length;const A=x_?x_[i*3]:i*3,B=x_?x_[i*3+1]:i*3+1,D=x_?x_[i*3+2]:i*3+2,x=(p[A*3]+p[B*3]+p[D*3])/3,z=(p[A*3+2]+p[B*3+2]+p[D*3+2])/3;let fica=true;const X=x-L[0],Z=z-L[1];if(X*X+Z*Z<=R*R){const[a,b]=praFarol(L,x,z);if(abs(a)<l+.36&&b<f+.36&&b>-t-.36){const q=[abs(b-f),abs(a-l),abs(t+b),abs(l+a)],k=min(...q);if(k<.34&&!(q[0]<.34&&abs(a)<PORTEIRA+.17)){const h=(p[A*3+1]+p[B*3+1]+p[D*3+1])/3-altM(I.m,x,z);if(h<1.36&&(k<.24||h<.3))fica=false}}}if(fica)o.push(A,B,D)}
 for(const k in g.attributes)r.setAttribute(k,g.attributes[k]);r.setIndex(new T.BufferAttribute(new Uint32Array(o),1));r.userData={...g.userData};if(sb)r.userData.sb=[n1<0?o.length:n1,n1<0?0:o.length-n1];r.boundingSphere=g.boundingSphere&&g.boundingSphere.clone();return r}
// os pontos são do modelo guardado e não podem ser apagados junto
function largaTomba(I){const g=I.tomba;I.tomba=null;if(!g)return;for(const k in g.attributes)g.deleteAttribute(k);g.dispose()}
// a cerca quebrada: refeita quando um lado muda de estágio, a qualidade troca ou o cercado muda de lugar
// durante o jogo ela é montada em passos, e a de antes fica no lugar até a nova estar pronta
const chCerq=I=>{const L=I.lg&&I.lg.cercado;return I.cq&&L&&I.cq.some(h=>h<100)?I.cqs+'q'+QL+I.lg.ch:''};
function poeCerq(I){const k=chCerq(I),L=I.lg&&I.lg.cercado,m=I.m,q=QL,tira=()=>{if(I.cerq){I.g.remove(I.cerq);I.cerq.geometry.dispose();I.cerq=null}},poe=g=>{tira();const o=I.cerq=new T.Mesh(g,mS);o.userData={k,q};o.castShadow=o.receiveShadow=true;I.g.add(o);o.updateWorldMatrix(true,false)};
 if(!k)tira();else if(I.g&&(!I.cerq||I.cerq.userData.k!==k)){const faz=()=>cercaP(m,L,L[4],q,I.cq.map(estCerca));let g=null;
  if(emJogo())prepara('cq'+I.i+k,'cercado quebrado',()=>I.m!==m||chCerq(I)!==k,function*(){g=yield*faz()},1,()=>{if(!g)return;if(I.m!==m||chCerq(I)!==k){g.dispose();return}poe(g);if(I.casa&&!I.pend){I.casa.geometry=geoObras(I,I.cl||0);SPA.suja=true}});
  else{FEZ.push('cercado quebrado');poe(tudo(faz()))}}
 if(I.cerq)I.cerq.material=I.cerq.userData.q>1&&!I.cl?mTo:mS}
const geoObras=(I,l)=>{const g=casaGeo(I.m,I.f,l,I.lg);poeCerq(I);const r=tombaCerca(I,g);largaTomba(I);if(r!==g)I.tomba=r;return r};
function poeCq(I,l){I.cq=l&&l.length?l:null;const s=I.cq?I.cq.map(estCerca).join(''):'';if(s===(I.cqs||''))return;I.cqs=s;if(I.casa&&!I.pend&&I.lg){I.casa.geometry=geoObras(I,I.cl||0);SPA.suja=true}}
function chegaCerca(d){const I=LUG[d.i];if(!I||!I.m)return;poeCq(I,d.l||null);if(d.s===undefined||!I.lg||!I.lg.cercado)return;const L=I.lg.cercado,C=CERCA[L[4]];let x=0,z=0,md=1e9;      // as lascas saem onde está o pirata
 for(let k=-3;k<4;k++){const q=k/3.4,[X,Z]=doFarol(L,...(d.s==0?[q*C.l,C.f]:d.s==1?[C.l,q*C.f]:d.s==2?[q*C.l,-C.t]:[-C.l,q*C.f]));let m=1e8+k*k;for(const e of BI.values())if(e.p&&!e.cai)m=min(m,hypot(e.x-I.x-X,e.z-I.z-Z));if(m<md){md=m;x=I.x+X;z=I.z+Z}}
 const D=hypot(x-PL.x,z-PL.z),y=chaoEm(x,z);if(D>60)return;solta(x,y+.7,z,'#c79a68',I.cq&&I.cq[d.s]<=0?22:7,{e:.6,f:2.6,s:.07});sonoro(I.cq&&I.cq[d.s]<=0?'quebra':'madeira',x,z,50)}
function trocaCasas(){for(const I of ISL){for(const c of I.cxs)c.pt=null;if(I.bauG)I.bauG.userData.pt=null;bausPerto(I)}for(const I of ISL)if(I.casa){I.pend=false;I.casa.geometry=geoObras(I,I.cl||0);vesteTorre(I)}for(const k in CASAS)if(!k.endsWith('q'+QL)){CASAS[k].dispose();delete CASAS[k]}for(const I of ISL)if(I.pl.length&&I.ps!='[]'){const l=I.pl,g=larGeo(l,I.m,I.dn,I.lc),e=telhaGeo(l);if(I.lar&&g){I.lar.geometry.dispose();I.lar.geometry=g}if(I.telha&&e){I.telha.geometry.dispose();I.telha.geometry=e}}}
{const g=forja(true,1);g.tri([[0,0,0],[0,1,0],[1,1,1],[0,0],1],[[0,0,1e-3],[0,1,0],[1,1,1],[0,1],1],[[1e-3,0,0],[0,1,0],[1,1,1],[1,0],1]);var pTo=new T.Mesh(g.fecha(),mS);pTo.receiveShadow=true;pTo.visible=false;S.add(pTo)}   // só para preparar o material antes do jogo
/* todas as construções de uma ilha soldadas em uma peça só: 1 chamada de desenho por ilha */
const CASAS={},CLAROS={},PB=[[1,'fogueira'],[4,'chuva'],[8,'farol']],BANCO=1.48,FABRICA=new Map(),noForno=(x,z,r)=>[x+1.62*cos(r),z-1.62*sin(r)];   // BANCO: do começo do modelo da bancada até o meio dela
/* onde está cada objeto da ilha: [x, z, giro, altura]. ch resume o que saiu do lugar de fábrica, para guardar o modelo pronto */
// farol: [x, z, giro, altura, degraus da porta, nível, quanto a pedra desce]
function lugares(m,mv,pc,nv=1,nc=0){const o={ch:''};if(nc){const[x,z,r]=lugarDe(mv,'cercado');o.cercado=[x,z,r,altM(m,x,z),nc];o.ch+='k'+nc+[x,z,r].join()}for(const k of['mesa','fogueira','chuva','farol']){const[x,z,r]=lugarDe(mv,k),y=max(altM(m,x,z),(pc&&pisoDe(pc,x,z))??-99);o[k]=[x,z,r,y];if(k=='farol'){const b=baseFarol(m,[x,z,r],nv||1);o[k]=[x,z,r,b.y,b.deg,nv||1,b.y-b.lo+.4]}if(mv&&mv[k]||k=='farol'&&nv>1)o.ch+=k[0]+[x,z,r,y.toFixed(2)].join()+(nv>1?'n'+nv:'')}return o}
const deFabrica=m=>{let o=FABRICA.get(m.i);if(!o)FABRICA.set(m.i,o=lugares(m));return o};
// joga fora os modelos de um arranjo que ninguém mais usa
function largaGeo(I,c=I.lg&&I.lg.ch){if(!c||ISL.some(J=>J.m===I.m&&J.lg&&J.lg.ch==c&&J!==I))return;for(const G of[CASAS,CLAROS])for(const k in G)if(k.startsWith(I.m.i+'.')&&k.includes(c)){G[k].dispose();delete G[k]}}
// lâmpadas da ilha: posição, alcance do clarão e tamanho do brilho
function lampadas(m,f,lg=deFabrica(m)){const l=[],em=(q,x,y,z,r)=>{for(const[a,b,c,R,s]of LAMP[q]||[])l.push([x+a*cos(r)+c*sin(r),y+b,z-a*sin(r)+c*cos(r),R,s])};em('pier',0,m.pier.y,m.pier.z0,0);em('cais'+nvCais(f),0,m.pier.y,m.pier.z0,0);if(f&16){const[x,z,r,y]=lg.mesa;em('mesa',x-BANCO*cos(r),y,z+BANCO*sin(r),r);if(f&16384){const[X,Z]=noForno(x,z,r);em('forja',X,altM(m,X,Z)-.04,Z,r)}}for(const[b,k]of PB)if(f&b){const[x,z,r,y,,nv]=lg[k];em(nv>1?k+nv:k,x,y,z,r)}if(lg.cercado&&lg.cercado[4]>1){const[x,z,r,y]=lg.cercado;em('cercado2',x,y,z,r)}return l}
// pedras baixas dos dois lados do caminho de areia, do píer até a fogueira
function beira(m,ms,g){if(!m.pier||!trilha(m,.6,-9))return;const L=m.tril,ps=[];for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[c,d]=L[i+1],l=hypot(c-a,d-b),ux=(c-a)/l,uz=(d-b)/l;for(let k=.5;k<l;k+=.82)for(const s of LADO){const q=hash(i*7+k*3.1,s*2.7+m.s),e=1.42+q*.42,x=a+ux*k-uz*s*e+(q-.5)*.3,z=b+uz*k+ux*s*e;if(q<.16||trilha(m,x,z)>.75||hypot(x-FIX.fogueira[0],z-FIX.fogueira[1])<1.5||hypot(x-BAU[0],z-BAU[1])<1.1)continue;const h=altM(m,x,z),r=.13+q*.15;if(h<.25)continue;ps.push(P(new T.OctahedronGeometry(r,0),['#c9c4b4','#b3aea0','#dcd6c4','#a39f93'][floor(q*37)%4],[x,h+r*.12,z],[q*.5,q*9,q*.4],[1.25,.62,1],.09,{b:[h-.05,h+r*.5,'#7a7568']}))}}if(ps.length){const o=new T.Mesh(junta(ps));g.add(o);ms.push(o)}}
// l: versão simples, para quem vê a ilha de longe
/* as construções de uma ilha, em passos: casaGeo faz tudo de uma vez (tela de carregamento); durante o jogo, aosPoucos() faz um passo por quadro e só troca o modelo no fim */
function casaGeo(m,f,l,lg=deFabrica(m)){const g=casaPassos(m,f,l,lg);for(;;){const r=g.next();if(r.done)return r.value}}
const FILA=[];let GERA=null;const TREIS=new T.Float32BufferAttribute(new Float32Array(9),3),VAZIA=(()=>{const g=new T.BufferGeometry();for(const k of['position','normal','color','aS'])g.setAttribute(k,TREIS);g.setAttribute('aG',new T.Float32BufferAttribute(new Float32Array(3),1));g.boundingSphere=new T.Sphere(V(),1);return g})();
function*obraPassos({m,f,lg}){for(const l of[0,1,2]){yield*casaPassos(m,f,l,lg);yield}const nv=nvFarol(f);if(nv>1)for(const q of new Set([0,min(QL,1),QL])){yield*torreQP(nv,q);yield}if(nv>1&&QL){const n=torre(nv,min(QL,1));for(const c of[1,2])if(!n['l'+c]){n['l'+c]={fora:yield*enxugaP(n.fora,c>1?.06:.02),dentro:torre(nv,0).dentro};yield}}}
function aosPoucos(){
 const I=FILA[0];if(!I)return preparando();if(!I.m||!I.casa||!I.pend){FILA.shift();GERA=null;return}
 if(!GERA||GERA.I!==I||GERA.ch!==I.lg.ch||GERA.f!==I.f||GERA.q!==QL)GERA={I,ch:I.lg.ch,f:I.f,q:QL,g:obraPassos(I)};FEZ.push('construções de uma ilha');
 const t=performance.now();do{if(!GERA.g.next().done)continue;FILA.shift();GERA=null;prontaObra(I);return}while(performance.now()-t<2.5)}
function prontaObra(I){I.pend=false;I.casa.geometry=geoObras(I,I.cl||0);vesteTorre(I);SPA.suja=true;if(I.velho&&I.velho!==I.lg.ch)largaGeo(I,I.velho);I.velho=null}
function*casaPassos(m,f,l,lg){
 // l: 0 perto · 1 de longe (mais de 65 m da ilha) · 2 de muito longe (mais de 150 m). Os dois de longe são o próprio modelo de perto sem os pedacinhos que não chegam a um ponto na tela, então nada some nem muda de forma na troca
 l=+l;const qn=l?min(QL,1):QL,RE=qn>0,TB=qn>1,ch=m.i+'.'+f+lg.ch+(l?'L'+l:'')+'q'+QL;if(CASAS[ch])return CASAS[ch];if(l>1||l&&QL<2){const b=yield*casaPassos(m,f,l>1&&QL>1?1:0,lg);yield;const r=yield*enxugaP(b,l>1?.05:.012);r.computeBoundingSphere();return CASAS[ch]=r}
 const Q=PECA,g=new T.Group(),ms=[],bota=(q,x,y,z,ry=0,e=1)=>{const o=new T.Mesh(q);o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(e);g.add(o);ms.push(o)};
 if(RE)bota(yield*caisQP(nvCais(f),qn),0,m.pier.y,m.pier.z0);else{bota(Q.pier,0,m.pier.y,m.pier.z0);if(nvCais(f)>1)bota(caisG(nvCais(f)),0,m.pier.y,m.pier.z0)}if(f&16){const[x,z,r,y]=lg.mesa;bota(RE?movR('mesa',qn):PECA.mesa,x-BANCO*cos(r),y,z+BANCO*sin(r),r);if(f&16384){const[X,Z]=noForno(x,z,r);bota(RE?movR('forja',qn):PECA.forja,X,altM(m,X,Z)-.04,Z,r)}}
 yield;beira(m,ms,g);yield;if(lg.cercado)bota(RE?yield*cercaRP(m,lg.cercado,lg.cercado[4],TB):fazCerca(m,lg.cercado,lg.cercado[4]),0,0,0);
 for(const[b,k]of PB)if(f&b&&Q[k]){yield;const[x,z,r,y,deg,nv,fundo]=lg[k];if(k=='farol'&&TB){bota(nv>1?yield*baseP(nv,fundo,deg,true,chaoF(m,lg[k])):farol1R(fundo,chaoF(m,lg[k])),x,y,z,r);continue}if(!(nv>1))bota(RE&&k!='farol'?movR(k,qn):Q[k],x,y,z,r);if(nv>1&&RE)bota(yield*baseP(nv,fundo,deg,false,chaoF(m,lg[k])),x,y,z,r);else if(nv>1||fundo>.9)bota(baseTorre(nv,fundo,deg),x,y+(nv>1?0:.1),z,r)}
 yield;const s0=(yield*soldaP(g,ms,mS)).geometry;if(l)yield;const r=l?yield*enxugaP(s0,.012):s0,p=r.attributes.position.array,n=r.attributes.normal.array,q=r.attributes.aG.array,L=lampadas(m,f,lg);
 for(let i=0,j=0;i<q.length;i++,j+=3){if(i%8000===7999)yield;if(q[i]>1)continue;let s=0;for(const[x,y,z,R]of L){const a=x-p[j],b=y-p[j+1],c=z-p[j+2],d=hypot(a,b,c);if(d<R){const e=1-d/R,u=(a*n[j]+b*n[j+1]+c*n[j+2])/(d||1);if(u>-.05)s+=e*e*(.3+.7*max(0,u))*1.45}}q[i]=min(1,s)}
 yield;if(TB){const u=[];for(const o of ms){yield;const a=o.geometry.attributes,p=a.position.array;if(a.aS)for(const v of a.aS.array)u.push(v);else for(let i=0;i<p.length;i+=3)u.push(p[i]+p[i+2]*.73,p[i+1]+p[i+2]*.41-p[i]*.22,0)}const n=u.length/3,g2=new T.Group(),mb=[],bo=(q,x,y,z,ry=0)=>{const o=new T.Mesh(q);o.position.set(x,y,z);o.rotation.y=ry;g2.add(o);mb.push(o)},p=m.pier;yield;bo(PECA.pier,0,p.y,p.z0);if(nvCais(f)>1)bo(caisG(nvCais(f)),0,p.y,p.z0);if(f&16){const[x,z,r,y]=lg.mesa;bo(PECA.mesa,x-BANCO*cos(r),y,z+BANCO*sin(r),r);if(f&16384){const[X,Z]=noForno(x,z,r);bo(PECA.forja,X,altM(m,X,Z)-.04,Z,r)}}if(lg.cercado)bo(fazCerca(m,lg.cercado,lg.cercado[4]),0,0,0);for(const[b,k]of PB)if(f&b){const[x,z,r,y,deg,nv,fundo]=lg[k];if(nv>1)bo(baseTorre(nv,fundo,deg),x,y,z,r);else bo(PECA[k],x,y,z,r)}yield;const e=(yield*soldaP(g2,mb,mS)).geometry.attributes,nb=e.position.count;for(let i=0;i<nb*3;i++)u.push(0);for(const k of['position','normal','color','aG']){const a=r.attributes[k],w=new Float32Array(a.array.length+e[k].array.length);w.set(a.array);w.set(e[k].array,a.array.length);r.setAttribute(k,new T.BufferAttribute(w,a.itemSize));yield}r.setAttribute('aS',new T.Float32BufferAttribute(u,3));r.userData.sb=[n,nb]}
 r.computeBoundingSphere();return CASAS[ch]=r}
/* brilho das lâmpadas, poças de luz no chão, reflexo na água e facho do farol: uma chamada por ilha, só à noite */
const mClaro=new T.ShaderMaterial({uniforms:{uT,uAce,uF:U.uF},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`attribute vec4 aC;uniform float uT;varying vec4 vL;varying float vD;void main(){vL=aC;vec4 q=modelViewMatrix*vec4(position,1.);
 if(aC.w<.5){q.xy+=aC.xy*aC.z*(1.+max(-q.z-14.,0.)*.022);q.z+=.2+aC.z*.3;}
 else if(aC.w>1.5){vec3 w=(modelMatrix*vec4(position,1.)).xyz;
  if(aC.w<2.5){vec2 d=normalize(cameraPosition.xz-w.xz+.001);float y=aC.y*.5+.5;w.xz+=d*y*8.+vec2(-d.y,d.x)*aC.x*aC.z*(1.+y);}
  else{float a=uT*.55+modelMatrix[3].x*.13+aC.z*3.14159;vec3 d=vec3(sin(a),-.045,cos(a));w+=d*(.5+aC.y*64.);w+=normalize(cross(d,cameraPosition-w))*aC.x*(.45+aC.y*6.5);}
  q=viewMatrix*vec4(w,1.);}
 vD=-q.z;gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform float uT,uAce;uniform vec2 uF;varying vec4 vL;varying float vD;void main(){float a;vec3 c=vec3(1.,.62,.27);
 if(vL.w<1.5){a=max(1.-length(vL.xy),0.);a=vL.w<.5?a*a*(.3+.8*a*a):a*a*.4*vL.z;}
 else if(vL.w<2.5){float y=vL.y*.5+.5;a=(1.-vL.x*vL.x)*(1.-y)*(.5+.5*sin(y*38.-uT*2.6+sin(uT*1.7+y*13.)*2.))*.5;}
 else{float b=1.-vL.x*vL.x,y=1.-vL.y;a=b*b*y*(.12+.4*y*y*y);c=vec3(1.,.93,.74);}
 if(vL.w<1.5)a*=.94+.06*sin(uT*9.+vD);if(vL.w>2.5)a*=smoothstep(2.,16.,vD);else if(vL.w<.5&&vL.z>3.)a*=.12+.88*smoothstep(4.,22.,vD);gl_FragColor=vec4(c*a*uAce*(1.-.6*smoothstep(uF.x,uF.y,vD)),1.);}`});
function clarao(m,f,lg=deFabrica(m)){
 const ch=m.i+'.'+f+lg.ch;if(CLAROS[ch])return CLAROS[ch];const p=[],c=[],ix=[],v=(x,y,z,...q)=>{p.push(x,y,z);c.push(...q);return p.length/3-1},quad=(x,y,z,s,t)=>{const a=v(x,y,z,-1,-1,s,t);v(x,y,z,1,-1,s,t);v(x,y,z,-1,1,s,t);v(x,y,z,1,1,s,t);ix.push(a,a+1,a+2,a+2,a+1,a+3)};
 for(const[x,y,z,R,s]of lampadas(m,f,lg)){if(!s)continue;quad(x,y,z,s,0);const h=altM(m,x,z);if(h<.1){quad(x,.16,z,.4,2);continue}if(y-h>5)continue;
  const e=R*.95,o=v(x,h+.09,z,0,0,1,1);for(let i=1;i<4;i++)for(let k=0;k<10;k++){const u=cos(k*PI/5)*i/3,w=sin(k*PI/5)*i/3,q=altM(m,x+u*e,z+w*e);v(x+u*e,max(q,0)+.09,z+w*e,u,w,q>.05?1:0,1);const a=o+1+(i-1)*10+k,b=o+1+(i-1)*10+(k+1)%10;i==1?ix.push(o,b,a):ix.push(a-10,b-10,a,b-10,b,a)}}
 if(f&8){const[x,z,,y0,,nv]=lg.farol,y=y0+FAROL[nv].luz;for(const k of[0,1])for(let i=0;i<=8;i++){const t=(i/8)**1.6,a=v(x,y,z,-1,t,k,3);v(x,y,z,1,t,k,3);if(i<8)ix.push(a,a+1,a+2,a+2,a+1,a+3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aC',new T.Float32BufferAttribute(c,4));g.setIndex(ix);g.boundingSphere=new T.Sphere(V(0,3,0),m.r+(f&8?66:14));return CLAROS[ch]=g}
const RAIO={chuva:1.1,farol:2.6,fogueira:.8},BIT={fogueira:1,chuva:4,farol:8};
/* placa com o nome do dono, em cima da ilha */
function placaIlha(I){
 const d=I.d,t=d.n,s=d.c?'iniciante':d.s>0?'escudo de '+(d.s>=60?ceil(d.s/60)+' h':d.s+' min'):d.o?'online':'fora do mar',ch=t+'|'+d.v+'|'+s;if(I.placaT===ch)return;I.placaT=ch;
 const k=document.createElement('canvas');k.width=512;k.height=128;const x=k.getContext('2d');x.font='800 44px Nunito,system-ui,sans-serif';const w=min(500,max(x.measureText(t).width+118,250));x.fillStyle='#2a180ce0';x.beginPath();x.roundRect?x.roundRect(256-w/2,4,w,116,26):x.rect(256-w/2,4,w,116);x.fill();
 x.textBaseline='middle';x.textAlign='center';x.fillStyle='#ffe9bf';x.fillText(t,256-30,42,w-110);const tw=min(w-110,x.measureText(t).width);x.fillStyle='#ff6b4a';x.beginPath();x.arc(256-30+tw/2+34,40,23,0,7);x.fill();x.fillStyle='#2a0a02';x.font='800 28px Nunito,system-ui,sans-serif';x.fillText(d.v,256-30+tw/2+34,42);
 x.font='800 30px Nunito,system-ui,sans-serif';x.fillStyle=d.o?'#6fe09b':'#c9d8dd';x.fillText(s,256,90,w-30);
 if(!I.placa){I.placa=new T.Sprite(new T.SpriteMaterial({depthTest:false,fog:false,transparent:true}));soAqui(I.placa).renderOrder=9;I.placa.visible=false;S.add(I.placa)}else I.placa.material.map&&I.placa.material.map.dispose();
 const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;I.placa.material.map=tx;I.placa.material.needsUpdate=true}

/* ───────── cores de cada jogador ───────── */
const CORES=[{cam:'#3fa7a0',cal:'#d9c08a',len:'#ff6b4a',cha:'#ecd28e',v:['#ff6b4a','#fff3d9'],h:'#ff7f61'},{cam:'#e0a52e',cal:'#5b6b7a',len:'#2f6fc0',cha:'#f4e8c6',v:['#2f7fd0','#fff3d9'],h:'#62b0ff'},{cam:'#8a5bb5',cal:'#d9c9a8',len:'#f2c53d',cha:'#d9b77a',v:['#8a5bb5','#ffe9a8'],h:'#c9a2ff'},{cam:'#d2557a',cal:'#4c5a4a',len:'#3aa66a',cha:'#e8dcc0',v:['#3aa66a','#fff3d9'],h:'#6fe09b'},{cam:'#3c434c',cal:'#2e3236',len:'#2b3037',cha:'#2b2622',v:['#1f2226','#8e1f2f'],h:'#ff5a45'}];      // o último é dos piratas
/* ───────── jangadas ───────── */
const BAUP=[1.42,.2,-1.5];   // onde fica o baú no convés
/* material das jangadas: o de sempre (na Alta, com relevo), mais os ossos da sua jangada (uJb), o pano que bate com o vento e a luz do sol passando pelo pano */
const uJb={value:Array.from({length:8},()=>new T.Matrix4())},uVp={value:.8},ventoS=(s,os)=>{s.uniforms.uJb=uJb;s.uniforms.uVp=uVp;s.uniforms.uTv=uT;
 s.vertexShader=`attribute float aOs;uniform float uTv,uVp;${os?'uniform mat4 uJb[8];':''}
 // desvio do pano (z) e quanto ele inclina para cada lado
 vec3 batJ(vec3 p,int b,float w){float t=uTv*4.6;if(b==2){float k=w*1.53*uVp,a=p.x*2.1+p.y*1.5-t,c=p.x*4.3-p.y*2.2-t*1.7;return vec3(cos(a)*.084+cos(c)*.0774,cos(a)*.06-cos(c)*.0396,sin(a)*.04+sin(c)*.018)*k;}if(b==7){float a=p.x*8.-t*1.7;return vec3(cos(a)*.8*w,0.,sin(a)*.10*w);}return vec3(0.);}
 ${os?'mat4 osJ(int b,float w){if(b==1)return uJb[1]*(1.-w)+mat4(w);return uJb[b];}':''}
`+s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
 {int b=int(aOs+.001);float w=fract(aOs+.001);vec3 q=batJ(position,b,w);objectNormal.xy-=q.xy*objectNormal.z;${os?'objectNormal=mat3(osJ(b,w))*objectNormal;':''}}`).replace('#include <begin_vertex>',`#include <begin_vertex>
 {int b=int(aOs+.001);float w=fract(aOs+.001);transformed.z+=batJ(position,b,w).z;${os?'transformed=(osJ(b,w)*vec4(transformed,1.)).xyz;':''}}`)},
 matJan=os=>{const m=new T.MeshLambertMaterial({vertexColors:true});acende(m);const f=m.onBeforeCompile;m.customProgramCacheKey=()=>'jan'+os+QA.agua;m.onBeforeCompile=s=>{QA.agua>1?superf(s):f(s);ventoS(s,os);if(!QA.agua)return;
  s.vertexShader='varying float vPa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPa=step(1.99,aOs)*step(aOs,2.999)+step(6.99,aOs);');s.fragmentShader='varying float vPa;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
 if(vPa>.5)reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*max(-dot(normal,directionalLights[0].direction),0.)*RECIPROCAL_PI*.62;
#endif`)};return m},
 mJa=matJan(0),mJp=matJan(1),mProfJ=(()=>{const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.customProgramCacheKey=()=>'janp';m.onBeforeCompile=s=>ventoS(s,1);return m})();
/* a sua jangada: uma malha só, e um nó solto para cada parte que se mexe */
const jg=(()=>{const g=new T.Group(),m=new T.Mesh(VAZIA,mJp),no=(p,x,y,z)=>{const o=new T.Object3D();o.position.set(x,y,z);p.add(o);return o};g.rotation.order='YXZ';m.castShadow=m.receiveShadow=true;m.customDepthMaterial=mProfJ;m.frustumCulled=false;sombraS(m);g.add(m);
 const vela=no(g,0,0,.5),pano=no(vela,0,0,0),remo=no(g,0,.52,-2.42),casco=no(g,0,0,0),leme=no(g,0,0,0),folhas=[1,-1].map(s=>no(leme,s*1.02,0,-2.64)),bau=no(casco,...BAUP);bau.rotation.y=-PI/2;bau.scale.setScalar(.86);const tampa=no(bau,0,.655,-.4),
  L=[[1,vela],[2,pano],[3,remo],[4,folhas[0]],[5,folhas[1]],[6,tampa],[7,vela]],acha=(o,M)=>{o.updateMatrix();M.premultiply(o.matrix);for(let p=o.parent;p&&p!==g;p=p.parent){p.updateMatrix();M.premultiply(p.matrix)}return M};
 for(const l of L)l.push(acha(l[1],new T.Matrix4()).invert());
 return{g,m,vela,pano,remo,casco,leme,folhas,bau,tampa,ossos(){for(const[i,o,R_]of L)acha(o,uJb.value[i].copy(R_))}}})();S.add(jg.g);
const fant=new T.Mesh(cub(4.2,.5,5),mFant);fant.renderOrder=7;S.add(fant);
// de longe: tira os triângulos menores que a, que ali não chegam a um ponto da tela
const enxuga=(g,a)=>tudo(enxugaP(g,a));function*enxugaP(g,a){const p=g.attributes.position.array,fi=new Uint32Array(p.length/9),n={position:9,normal:9,color:9,aG:3};let c=0;for(let i=0;i<p.length/9;i++){if(i%12000===11999)yield;const j=i*9,x=p[j+3]-p[j],y=p[j+4]-p[j+1],z=p[j+5]-p[j+2],u=p[j+6]-p[j],w=p[j+7]-p[j+1],q=p[j+8]-p[j+2];if(hypot(y*q-z*w,z*u-x*q,x*w-y*u)>=a*2)fi[c++]=i}
 const o=new T.BufferGeometry();for(const k in n){const b=g.attributes[k].array,s=n[k],r=new Float32Array(c*s);for(let i=0;i<c;i++){const d=fi[i]*s;for(let m=0;m<s;m++)r[i*s+m]=b[d+m]}o.setAttribute(k,new T.BufferAttribute(r,s/3));yield}return o}
const B={x:0,z:0,yaw:PI,v:0,y:0};let VAGA=null;
const pronta=()=>J.troncos>=TRONCOS&&J.amarrada;
function vistaJangada(){const pr=pronta();jg.remo.visible=pr;jg.vela.visible=!!J.feitos.vela;jg.casco.visible=!!J.feitos.casco;jg.leme.visible=!!J.feitos.leme;fant.visible=!!VAGA&&!pr;jg.g.scale.setScalar(J.feitos.vela?JAN.vela:1);vesteJg()}

/* ───────── casa montada por peças (as regras estão em mundo.js) ───────── */
const MADC=['#cb965e','#b9834d','#d5a469','#c28d56'],PISC=['#c9a071','#b88f60','#d2ad80','#c0976a'],PALC=['#e0bc6c','#d3ab58','#e9ca80','#cfa552'],tomDe=(l,a,b)=>l[floor(hash(a*1.7+3,b*2.3+11)*l.length)%l.length];
const CORM=new Map(),corM=h=>{let c=CORM.get(h);if(!c)CORM.set(h,c=new T.Color(h));return c};
/* monta a casa direto na memória, face por face, só com as faces que aparecem. É refeita a cada peça colocada, então precisa ser rápida */
function canteiro(tp=3){
 const pos=[],nor=[],col=[],bri=[],sup=[],e2_=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const tri=(a,b,c,k,x=1,y=1,z=1,g=0,n=null)=>{let p,q,r;if(!n){const d=b[0]-a[0],e=b[1]-a[1],f=b[2]-a[2],D=c[0]-a[0],E=c[1]-a[1],F=c[2]-a[2];p=e*F-f*E;q=f*D-d*F;r=d*E-e*D;const l=hypot(p,q,r)||1;p/=l;q/=l;r/=l}
  pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);n?nor.push(...n[0],...n[1],...n[2]):nor.push(p,q,r,p,q,r,p,q,r);{if(n)[p,q,r]=n[0];const l=hypot(p,r);for(const v of[a,b,c])l<.05?sup.push(v[0],v[2],tp):sup.push((v[0]*r-v[2]*p)/l,(v[1]*l-(v[0]*p+v[2]*r)/l*q),tp)}col.push(min(1,k.r*x),min(1,k.g*x),min(1,k.b*x),min(1,k.r*y),min(1,k.g*y),min(1,k.b*y),min(1,k.r*z),min(1,k.g*z),min(1,k.b*z));bri.push(g,g,g)};
 // face de quatro cantos; f: claridade de cada canto
 const face=(a,b,c,d,h,f=null,g=0)=>{const k=corM(h);if(f){tri(a,b,c,k,f[0],f[1],f[2],g);tri(a,c,d,k,f[0],f[2],f[3],g)}else{tri(a,b,c,k,1,1,1,g);tri(a,c,d,k,1,1,1,g)}
  // madeira: o veio corre no lado mais comprido, e cada tábua começa num ponto diferente
  if(tp==3){const u=e2_(a,b),v=e2_(a,d),o=hash(a[0]*3.1+a[1]*7.7,a[2]*5.3+u)*9,q=sup.length-18,m=v>=u?[[0,0],[u,0],[u,v],[0,v]]:[[0,0],[0,u],[v,u],[v,0]];[0,1,2,0,2,3].forEach((w,i)=>{sup[q+i*3]=m[w][0]+o;sup[q+i*3+1]=m[w][1]+o})}};
 // bloco: só as faces pedidas (f frente +z, b trás, t cima, u baixo, l e r lados); em leva o canto para o lugar certo
 const bloco=(em,x0,x1,h0,h1,z0,z1,h,q,g=0)=>{const P=(x,y,z)=>em(x,y,z);for(const c of q)c=='f'?face(P(x0,h0,z1),P(x1,h0,z1),P(x1,h1,z1),P(x0,h1,z1),h,[.84,.84,1,1],g):c=='b'?face(P(x1,h0,z0),P(x0,h0,z0),P(x0,h1,z0),P(x1,h1,z0),h,[.84,.84,1,1],g):c=='t'?face(P(x0,h1,z1),P(x1,h1,z1),P(x1,h1,z0),P(x0,h1,z0),h,[1.1,1.1,1.1,1.1],g):c=='u'?face(P(x0,h0,z0),P(x1,h0,z0),P(x1,h0,z1),P(x0,h0,z1),h,[.6,.6,.6,.6],g):c=='r'?face(P(x1,h0,z1),P(x1,h0,z0),P(x1,h1,z0),P(x1,h1,z1),h,[.78,.78,.92,.92],g):face(P(x0,h0,z0),P(x0,h0,z1),P(x0,h1,z1),P(x0,h1,z0),h,[.78,.78,.92,.92],g)};
 // tronco redondo em pé, com a luz contornando
 const tronco=(x,z,y0,y1,r0,r1,n,h,s0=.7,topo=null)=>{const k=corM(h);for(let i=0;i<n;i++){const a=i/n*2*PI+.3,b=(i+1)/n*2*PI+.3,A=[cos(a),0,sin(a)],B=[cos(b),0,sin(b)],p=[x+A[0]*r0,y0,z+A[2]*r0],q=[x+B[0]*r0,y0,z+B[2]*r0],r=[x+B[0]*r1,y1,z+B[2]*r1],s=[x+A[0]*r1,y1,z+A[2]*r1];tri(p,s,r,k,s0,1,1,0,[A,A,B]);tri(p,r,q,k,s0,1,s0,0,[A,B,B]);if(topo)tri([x,y1,z],r,s,corM(topo))}};
 const geo=()=>{if(!pos.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aG',new T.Float32BufferAttribute(bri,1));if(QL>1)g.setAttribute('aS',new T.Float32BufferAttribute(sup,3));g.computeBoundingSphere();return g};
 return{pos,nor,col,bri,sup,tri,face,bloco,tronco,geo}}
// piso, paredes, portas e janelas em uma malha só. Sem a ilha (m), é só o molde transparente
/* dn: peças que os piratas machucaram (chave -> % de vida). O estágio (1 a 3, `estrago` em mundo.js): 1 racha e solta, 2 abre buraco e pendura a folha da porta ou da janela, 3 arranca quase tudo e deixa pedaços no chão */
// K: as peças já feitas desta casa. Só a que mudou é refeita, então pôr uma parede ou quebrar uma tábua não refaz a casa toda
const larGeo=(l,m,dn,K)=>tudo(larPassos(l,m,dn,K));
function*larPassos(l,m,dn,K=new Map()){
 if(K.q!==QL||K.m!==m){K.clear();K.q=QL;K.m=m}const FAT=[],usa=new Set(),TA=['pos','nor','col','bri','sup'],fecha=ch=>{let p=K.get(ch);if(!p){p={L:L.splice(0)};for(const k of TA){p[k]=Float32Array.from(C[k]);C[k].length=0}K.set(ch,p)}FAT.push(p);usa.add(ch)};
 const C=canteiro(),{tri,face,bloco,tronco}=C,ja=new Map(),EST=[],PAR_=[],L=[],VIG='#70492b',ESC='#5b3920',tem=new Map();for(const p of l)if(p[0]=='p')tem.set(p[1]+','+p[2],p[4]);const ha=(i,j)=>tem.has(i+','+j);
 for(const[t,i,j,r,y]of l){const a=i*3,b=j*3;if(t=='t')continue;
  if(t=='p'){
   const em=(x,h,z)=>[a+x,y+h,b+z];
   const cai=(a,b)=>{const v=tem.get(a+','+b);return v===undefined?1:v<y-.02?y-v:0},N=cai(i,j-1),S=cai(i,j+1),O=cai(i-1,j),E=cai(i+1,j);
   const ch=['p',i,j,y,N,S,O,E,ha(i,j-1),ha(i,j+1),ha(i-1,j),ha(i+1,j)].join();if(!K.has(ch)){yield;
   // cinco fiadas de tábuas, com a emenda em lugar diferente em cada uma
   for(let k=0;k<5;k++){const z0=k*.6,z1=z0+.6,e=1+floor(hash(i*5+k,j*3+k*2)*3)*.5;for(const[x0,x1,n]of[[0,e,0],[e,3,1]])face(em(x0,0,z1),em(x1,0,z1),em(x1,0,z0),em(x0,0,z0),tomDe(PISC,i*4+n*9+k,j*2+k),[1.04,1.04,.84,.84])}
   // beirada, vigas e estacas só onde o piso termina
   // degrau entre dois pisos: fechado de tábuas até o piso de baixo
   for(const[q,a,b,d]of[[S,i,j+1,'f'],[N,i,j-1,'b'],[E,i+1,j,'r'],[O,i-1,j,'l']])if(q&&ha(a,b)){const u=d=='f'||d=='r'?2.94:.02;d=='f'||d=='b'?bloco(em,0,3,-q,-.16,u,u+.04,'#8a5f3a',d):bloco(em,u,u+.04,-q,-.16,0,3,'#8a5f3a',d)}
   if(S)bloco(em,0,3,-.18,0,2.9,3.02,VIG,'f');if(N)bloco(em,0,3,-.18,0,-.02,.1,VIG,'b');if(E)bloco(em,2.9,3.02,-.18,0,0,3,VIG,'r');if(O)bloco(em,-.02,.1,-.18,0,0,3,VIG,'l');
   if(N||S||O||E)face(em(0,-.18,0),em(3,-.18,0),em(3,-.18,3),em(0,-.18,3),'#4a2f1b')}
   fecha(ch);
   if(m)for(const[u,v,q]of[[0,0,N||O],[1,0,N||E],[0,1,S||O],[1,1,S||E]]){const k='e'+(i+u)+','+(j+v)+','+y;if(!q||ja.has(k))continue;const x=a+u*3+(u?-.12:.12),z=b+v*3+(v?-.12:.12),c=altM(m,x,z);if(y-.18-c<.1)continue;ja.set(k,EST.length);EST.push([x,z,c,y])}
   if(m)for(const[q,u,v,w,h]of[[N,0,0,1,0],[S,0,1,1,1],[O,0,0,0,1],[E,1,0,1,1]])if(q)PAR_.push(['e'+(i+u)+','+(j+v)+','+y,'e'+(i+w)+','+(j+h)+','+y])
   continue}
  const cx=r?a:a+1.5,cz=r?b+1.5:b,em=(x,h,z)=>r?[cx+z,y+h,cz-x]:[cx+x,y+h,cz+z],mais=ha(i,j),menos=r?ha(i-1,j):ha(i,j-1),fora=mais&&!menos?-1:1,PO=[];for(const[u,v]of r?[[i,j],[i,j+1]]:[[i,j],[i+1,j]]){const k='q'+u+','+v+','+y;if(!ja.has(k)){ja.set(k,0);PO.push([u,v])}}
  const ch=[t,i,j,r,y,dn?estrago(dn[chavePeca(t,i,j,r)]??100):0,fora,PO.join(';')].join();if(K.has(ch)){fecha(ch);continue}yield;
  /* tábuas em pé dos dois lados: a borda de cada uma mais escura já faz a fresta. Na Alta a quina é arredondada na luz e há pregos.
     E: estágio do estrago (0 a 3). O golpe tem um centro (gx, gy): perto dele as tábuas quebram, em volta soltam e racham */
  const E=dn?estrago(dn[chavePeca(t,i,j,r)]??100):0,al=QL>1,H=(p,q=0)=>hash(i*3.17+p*1.93+r*5.3,j*2.89+q*2.41+p*.7),gx=(H(1)-.5)*1.5,gy=1.05+H(2)*.55,LASCA='#e3b67c',FENDA='#26170c',DE_=[2,4,7][QL],
   gira=(g,X,Y,so=0)=>(x,h,z)=>{const c=cos(g),s=sin(g),u=x-X,v=h-Y,q=Y+u*s+v*c;return em(X+u*c-v*s,q,z+so*(Y-q))},
   normais=(em_,s,A_,B_)=>{const n=nor.length-18,O=em_(0,1,0),f=q=>{const v=em_(q*s,1,s);v[0]-=O[0];v[1]-=O[1];v[2]-=O[2];const l=hypot(...v)||1;return v.map(w=>w/l)},na=f(A_),nb=f(B_);[na,nb,nb,na,nb,na].forEach((w,k)=>{nor[n+k*3]=w[0];nor[n+k*3+1]=w[1];nor[n+k*3+2]=w[2]})},
   // borda lascada: alturas ao longo da largura
   lasca=(h,a,sd)=>{const in_=(H(sd,20)-.5)*2.2*a,pk=floor(H(sd,21)*DE_);return Array.from({length:DE_+1},(_,k)=>h+in_*(k/DE_-.5)+a*(H(sd,k+30)*1.5-.75)*(k%2?1:.6)+(k==pk?a*1.1:0))},
   // uma tábua entre p e u, de h0 a h1. te e ba: pontas quebradas em cima e embaixo
   tab=(p,u,h0,h1,c,e,{te=null,ba=null,E_=em,dz=0,lados=false}={})=>{const n=te||ba?DE_:1,w=u-p,T_=k=>te?te[k]:h1,B_=k=>ba?ba[k]:h0,z=.05+dz,br=s=>lerp(.62,1,s);
    for(let k=0;k<n;k++){const s0=k/n,s1=(k+1)/n,x0=p+w*s0,x1=p+w*s1,cor=[e*br(s0),e*br(s1),1.02*br(s1),1.02*br(s0)],par=(m0,m1,y0,y1,z0,z1,A_,B2_)=>{const l0=(m0-x0)/(x1-x0),l1=(m1-x0)/(x1-x0),q=[lerp(cor[0],cor[1],l0),lerp(cor[0],cor[1],l1),lerp(cor[3],cor[2],l1),lerp(cor[3],cor[2],l0)],yb=l=>lerp(B_(k),B_(k+1),l),yt=l=>lerp(T_(k),T_(k+1),l);
      face(E_(m0,yb(l0),z),E_(m1,yb(l1),z),E_(m1,yt(l1),z),E_(m0,yt(l0),z),c,q);if(A_||B2_)normais(E_,1,A_,B2_);face(E_(m1,yb(l1),-z),E_(m0,yb(l0),-z),E_(m0,yt(l0),-z),E_(m1,yt(l1),-z),c,[q[1],q[0],q[3],q[2]]);if(A_||B2_)normais(E_,-1,-B2_,-A_)};
     if(al&&n<2){const q=min(.03,w*.2);par(x0,x0+q,0,0,0,0,-.75,0);par(x0+q,x1-q,0,0,0,0,0,0);par(x1-q,x1,0,0,0,0,0,.75)}else par(x0,x1,0,0,0,0,al&&!k?-.6:0,al&&k==n-1?.6:0);
     // a madeira clara da quebra
     if(te)face(E_(x0,T_(k),z),E_(x1,T_(k+1),z),E_(x1,T_(k+1),-z),E_(x0,T_(k),-z),LASCA,[1.05,1.05,.85,.85]);if(ba)face(E_(x0,B_(k),-z),E_(x1,B_(k+1),-z),E_(x1,B_(k+1),z),E_(x0,B_(k),z),LASCA,[.8,.8,.95,.95]);
     if(QL&&(te||ba))for(const s of[1,-1]){const q=.035;if(te){const A=E_(x0,T_(k)-q,s*(z+.002)),B=E_(x1,T_(k+1)-q,s*(z+.002)),D=E_(x1,T_(k+1),s*(z+.002)),G_=E_(x0,T_(k),s*(z+.002));s>0?face(A,B,D,G_,LASCA,[.8,.8,1.05,1.05]):face(B,A,G_,D,LASCA,[.8,.8,1.05,1.05])}if(ba){const A=E_(x0,B_(k),s*(z+.002)),B=E_(x1,B_(k+1),s*(z+.002)),D=E_(x1,B_(k+1)+q,s*(z+.002)),G_=E_(x0,B_(k)+q,s*(z+.002));s>0?face(A,B,D,G_,LASCA,[1.05,1.05,.8,.8]):face(B,A,G_,D,LASCA,[1.05,1.05,.8,.8])}}}
    if(lados)for(const[x,s]of[[p,-1],[u,1]]){const k=s>0?n:0,A=E_(x,B_(k),z),B=E_(x,B_(k),-z),D=E_(x,T_(k),-z),G_=E_(x,T_(k),z);s>0?face(A,B,D,G_,c,[.6,.6,.75,.75]):face(B,A,G_,D,c,[.6,.6,.75,.75])}
    if(al&&h1-h0>.5)for(const hh of[h0+.07,h1-.07]){const xm=(p+u)/2;if(te&&hh>h1-.2&&min(...te)<h1-.03||ba&&hh<h0+.2&&max(...ba)>h0+.03)continue;for(const s of[1,-1])for(const x of[xm-w*.22,xm+w*.22]){const q=.0075,Z_=s*(z+.003);s>0?face(E_(x-q,hh-q,Z_),E_(x+q,hh-q,Z_),E_(x+q,hh+q,Z_),E_(x-q,hh+q,Z_),'#3b3f42'):face(E_(x+q,hh-q,Z_),E_(x-q,hh-q,Z_),E_(x-q,hh+q,Z_),E_(x+q,hh+q,Z_),'#3b3f42')}}},
   // racha: risco escuro que desce em zigue-zague, dos dois lados
   racho=(x,h,l,sd,E_=em,dz=0)=>{const n=[2,4,6][QL];let X=x,Y=h;for(let k=0;k<n;k++){const u=X+(k%2?1:-1)*(.018+.03*H(sd,k)),v=Y-l/n,w0=.011*(1-k/n)+.002,w1=.011*(1-(k+1)/n)+.0015;for(const s of[1,-1]){const z=s*(.0525+dz);s>0?face(E_(u-w1,v,z),E_(u+w1,v,z),E_(X+w0,Y,z),E_(X-w0,Y,z),FENDA):face(E_(u+w1,v,z),E_(u-w1,v,z),E_(X-w0,Y,z),E_(X+w0,Y,z),FENDA)}X=u;Y=v}},
   // corte de machado: talho claro com o fundo escuro
   talho=(x,h,l,g)=>{const c=cos(g)*l,s=sin(g)*l,z=.0535*fora,q=.016;for(const[k,w]of[[LASCA,1],[FENDA,.45]]){const A=em(x-c,h-s,z*(w<1?1.02:1)),B=em(x+q*w*s/l,h-q*w*c/l,z*(w<1?1.02:1)),D=em(x+c,h+s,z*(w<1?1.02:1)),G_=em(x-q*w*s/l,h+q*w*c/l,z*(w<1?1.02:1));(fora>0)==(r?true:true)?face(A,B,D,G_,k):face(D,B,A,G_,k)}};
  const {nor}=C;
  // tabuas: fileira de n tábuas. forca: quanto o estrago pega aqui
  const tabuas=(x0,x1,h0,h1,n)=>{const w=(x1-x0)/n,e=h0<.3?.74:.93;for(let q=0;q<n;q++){const p=x0+q*w,u=p+w,xm=(p+u)/2,c=tomDe(MADC,i*11+floor((p+1.6)*4)+r*3,j*7+r),sd=q*3.1+x0*2.3+h0*7,k=H(sd,1),dz=QL?(H(sd,2)-.5)*.008:0,L_=h1-h0;
   if(!E){tab(p,u,h0,h1,c,e,{dz});continue}
   const d=abs(xm-gx)/w,alto=L_>1,ordem=d+(k-.5)*.8,lim=alto?[0,.35,1.25,2.35][E]:[0,0,.7,1.5][E];
   if(ordem<lim){// quebrada: o toco de cima e o de baixo, com um vão
    const v=alto?[0,.05,.34,.62][E]*(.75+.5*H(sd,3))*(1-.35*d/(lim+.01)):L_*[0,.1,.22,.34][E],g=alto?clamp(gy+(H(sd,4)-.5)*.5,h0+v+.12,h1-v-.10):h0+L_*(.4+.25*k),z=(alto?.10:.05)*(.7+.6*k);
    if(!(alto&&E>2&&H(sd,5)<.22))tab(p,u,h0,g-v,c,e*.92,{te:lasca(g-v,z,sd),dz,lados:true});if(!(alto&&E>2&&H(sd,6)<.18))tab(p,u,g+v,h1,c,e*.92,{ba:lasca(g+v,z*.8,sd+9),dz,lados:true});if(QL&&k<.6)racho(xm+.03,g-v-z,L_*.22,sd);continue}
   if(alto&&ordem<lim+[0,1,1.1,1.2][E]&&k<[0,.5,.6,.8][E]){// solta: presa por um prego só
    const s=xm<gx?1:-1,g=s*[0,.022,.085,.15][E]*(.7+.6*H(sd,7)),E_=gira(g,xm-s*w*.3,h1-.06,[0,.02,.05,.09][E]*fora*-1);tab(p+.004,u-.004,h0+(E>1?.02:0),h1-.02,c,e*.95,{E_,dz:.006,lados:true,te:null});if(H(sd,8)<.6)racho(xm,h1-.2,.7,sd,E_,.006);continue}
   tab(p,u,h0,h1,c,e*(1-.03*E),{dz,lados:E>1});
   if(ordem<lim+1.6&&k<.75)racho(p+w*(.3+.4*k),alto?gy+.35+.3*k:h1-.02,alto?.45+.5*H(sd,9):L_*.7,sd);if(alto&&QL&&H(sd,10)<.18*E)talho(xm,gy-.2+.7*H(sd,11),.10,.5+H(sd,12))}};
  for(const[u,v]of PO)tronco(u*3,v*3,y-.04,y+2.69,.135,.12,[6,7,10][QL],'#80573a',.66,'#c79a68');
  bloco(em,-1.5,1.5,2.56,2.7,-.085,.085,VIG,'fbtu');
  // travessa quebrada: pedaço de viga com a ponta lascada
  const toco=(x0,x1,h0,h1,z0,z1,c,q,E_=em)=>{bloco(E_,x0,x1,h0,h1,z0,z1,c,q);const s=x1>x0?1:-1,n=QL?3:2;for(let k=0;k<n;k++){const a=lerp(h0,h1,k/n),b=lerp(h0,h1,(k+1)/n),l=.05+.13*H(x1*3+k,h0),A=E_(x1,a,z1),B=E_(x1,b,z1),A2=E_(x1,a,z0),B2=E_(x1,b,z0),D=E_(x1+s*l,(a+b)/2,(z0+z1)/2),K=corM(LASCA);if(s>0){tri(A,D,B,K,.9,1.05,.9);tri(D,A2,B2,K,1.05,.8,.8);tri(B,D,B2,K);tri(A,A2,D,K,.7,.7,.9)}else{tri(A,B,D,K,.9,.9,1.05);tri(D,B2,A2,K,1.05,.8,.8);tri(B,B2,D,K);tri(A,D,A2,K,.7,.9,.7)}}},
   // tábua caída, encostada na parede do lado de fora
   caida=(x,l,g,sd)=>{if(!m)return;const Q=em(x,0,fora*(.55+.3*H(sd,1))),h=altM(m,Q[0],Q[2])-y+.03;if(h>.4||h<-1.6)return;const zb=fora*(.55+.3*H(sd,1)),c=tomDe(MADC,sd*3,j),w=.20,al_=min(1.35,l),dy=al_*.80,X=(k,v)=>x+k*w*.5+g*v,P_=(k,v,z)=>em(X(k,v),h+dy*v,lerp(zb,fora*.12,v)+z),n=DE_;for(let k=0;k<n;k++){const a=-1+2*k/n,b=-1+2*(k+1)/n,ta=1+(k%2?.12:-.05)*(.6+H(sd,k+4)),tb=1+((k+1)%2?.12:-.05)*(.6+H(sd,k+5)),F=[P_(a,0,.02),P_(b,0,.02),P_(b,tb,.02),P_(a,ta,.02)],G_=[P_(a,0,-.02),P_(b,0,-.02),P_(b,tb,-.02),P_(a,ta,-.02)];face(...F,c,[.7,.75,1.05,1]);face(G_[1],G_[0],G_[3],G_[2],c,[.75,.7,1,1.05]);face(F[3],F[2],G_[2],G_[3],LASCA)}for(const[k,s]of[[-1,-1],[1,1]]){const A=P_(k,0,.02),B=P_(k,0,-.02),D=P_(k,.98,-.02),G_=P_(k,.98,.02);s>0?face(A,B,D,G_,c,[.6,.6,.8,.8]):face(B,A,G_,D,c,[.6,.6,.8,.8])}};
  /* folha pintada (porta e veneziana): moldura, tábuas ou ripas, travessas e dobradiças. E_: já girada quando está pendurada */
  const TI='#3f9d96',TI2='#378c86',TI3='#2f7a75',FER='#3a4146',folhaP=(x0,x1,h0,h1,porta,s,E_)=>{const z=fora,ZZ=z>0?[.05,.13]:[-.13,-.05],A=(a0,a1,b0,b1,d,c,q=[.82,.82,1,1])=>{const n=z*d;z>0?face(E_(a0,b0,n),E_(a1,b0,n),E_(a1,b1,n),E_(a0,b1,n),c,q):face(E_(a1,b0,n),E_(a0,b0,n),E_(a0,b1,n),E_(a1,b1,n),c,q)};
   if(porta){const n=[2,3,4][QL],w=(x1-x0)/n;for(let k=0;k<n;k++)A(x0+k*w+(QL?.003:0),x0+(k+1)*w-(QL?.003:0),h0,h1,.13,k%2?TI2:TI,[.66,.86,1.04,.84]);if(QL)A(x0,x1,h0,h1,.126,'#1e4f4c');for(const b of[.32,1.58]){A(x0,x1,b,b+.12,.146,'#e9d9b4');if(QL){const n=z*.146,q=z*.13;for(const[v,e]of[[b+.12,1.1],[b,.55]])z>0==(v>b)?face(E_(x0,v,n),E_(x1,v,n),E_(x1,v,q),E_(x0,v,q),'#e9d9b4',[e,e,e,e]):face(E_(x1,v,n),E_(x0,v,n),E_(x0,v,q),E_(x1,v,q),'#e9d9b4',[e,e,e,e]);
      const xo=s<0?x1:x0;A(s<0?xo-.34:xo,s<0?xo:xo+.34,b+.045,b+.078,.152,FER)}}
    if(QL){const xm=s<0?x0+.09:x1-.09;A(xm-.022,xm+.022,1.0,1.12,.142,FER);if(al)for(let k=0;k<8;k++){const a=k/8*2*PI,c=(k+1)/8*2*PI,R=.045,R2=.030,p=(t,q)=>[xm+sin(t)*q,1.015+cos(t)*q-.035];const[u,v]=p(a,R),[u1,v1]=p(c,R),[u2,v2]=p(c,R2),[u3,v3]=p(a,R2),n=z*.158;z>0?face(E_(u3,v3,n),E_(u2,v2,n),E_(u1,v1,n),E_(u,v,n),'#6b757c'):face(E_(u,v,n),E_(u1,v1,n),E_(u2,v2,n),E_(u3,v3,n),'#6b757c')}}}
   else{const n=[4,6,10][QL],b0=h0+(QL?.07:0),b1=h1-(QL?.07:0),m0=x0+(QL?.055:0),m1=x1-(QL?.055:0),w=(b1-b0)/n;if(QL)A(x0,x1,h0,h1,.095,'#1e4f4c');for(let k=0;k<n;k++){const a=b0+k*w,c=k%2?TI2:TI;if(!QL){A(m0,m1,a,a+w,.12,c,[1.08,1.08,.7,.7]);continue}const n0=z*.122,n1=z*.098;z>0?face(E_(m0,a,n0),E_(m1,a,n0),E_(m1,a+w*1.12,n1),E_(m0,a+w*1.12,n1),c,[1.12,1.12,.62,.62]):face(E_(m1,a,n0),E_(m0,a,n0),E_(m0,a+w*1.12,n1),E_(m1,a+w*1.12,n1),c,[1.12,1.12,.62,.62])}
    if(QL){A(x0,m0,h0,h1,.13,TI);A(m1,x1,h0,h1,.13,TI);A(m0,m1,h0,b0,.13,TI2);A(m0,m1,b1,h1,.13,TI2);const xo=s<0?x1:x0;for(const b of[h0+.17,h1-.20])A(s<0?xo-.2:xo,s<0?xo:xo+.2,b,b+.028,.136,FER)}}
   bloco(E_,x0,x1,h0,h1,ZZ[0],ZZ[1],TI3,s<0?'lt':'rt');if(E>1)bloco(E_,x0,x1,h0,h1,ZZ[0],ZZ[1],TI3,(s<0?'ru':'lu')+(z>0?'b':'f'))},
   // como cada folha está: inteira, torta, pendurada pela dobradiça de cima ou caída
   solta=(s,x0,x1,h0,h1,porta)=>{const pior=(H(20)<.5?-1:1)==s,xo=s<0?x1:x0;if(!E||E==1&&!pior){folhaP(x0,x1,h0,h1,porta,s,em);return}if(pior&&E>2){// arrancada: só as dobradiças ficam, e a folha está no chão
     if(m){const Q=em(s*1.1,0,fora*1.0),h=altM(m,Q[0],Q[2])-y+.06;if(h>-1.6&&h<.4){const w=x1-x0,L_=h1-h0,g=.35*s,E_=(x,b,z)=>{const u=x-(x0+x1)/2,v=(b-h0)*.985-L_*.2,q=(abs(z)-.05);const[px,pz]=[s*1.0+u*cos(g)-v*sin(g)*.6,fora*(.62+v*cos(g)+u*sin(g)*.6)],W_=em(px,0,pz);return[W_[0],altM(m,W_[0],W_[2])+.03+q,W_[2]]};folhaP(x0,x1,h0,h1,porta,s,E_)}}return}
    const g=-s*(pior?(E>1?(porta?.13:.30):.035):.05*(E-1)),E_=gira(g,xo,h1-.18,(pior&&E>1?.06:.01)*-fora);folhaP(x0,x1,h0,h1,porta,s,E_)};
  if(t=='w'){tabuas(-1.5,1.5,.15,2.56,6);bloco(em,-1.5,1.5,0,.15,-.085,.085,VIG,'fbt');for(const s of[-1,1]){const z0=s>0?.05:-.08,z1=s>0?.08:-.05,q=s>0?'ftu':'btu';if(E<2)bloco(em,-1.5,1.5,1.32,1.43,z0,z1,'#8a5f3a',s>0?'ft':'bt');else{const v=E>2?.75:.38,a=max(-1.42,gx-v),b=min(1.42,gx+v);if(a>-1.3)toco(-1.5,a,1.32,1.43,z0,z1,'#8a5f3a',q,E>2?gira(-.10,-1.5,1.38):em);if(b<1.3&&!(E>2&&s>0))toco(1.5,b,1.32,1.43,z0,z1,'#8a5f3a',q,em)}}
   if(E>2){caida(gx+.35,1.25,.10,31);caida(gx-.45,.95,-.16,37)}else if(E>1)caida(gx+.2,.9,.12,33)}
  else if(t=='d'){
   for(const s of[-1,1]){tabuas(s<0?-1.5:.74,s<0?-.74:1.5,.15,2.56,2);bloco(em,s<0?-1.5:.74,s<0?-.74:1.5,0,.15,-.085,.085,VIG,'fbt');bloco(em,s<0?-.76:.63,s<0?-.63:.76,0,2.2,-.11,.11,ESC,s<0?'fbr':'fbl')}
   tabuas(-.74,.74,2.24,2.56,3);bloco(em,-.86,.86,2.17,2.3,-.12,.12,ESC,'fbtu');
   // duas folhas abertas, encostadas na parede do lado de fora
   for(const s of[-1,1]){const x0=s<0?-1.38:.78;solta(s,x0,x0+.6,.08,2.12,true)}if(E>1)caida(gx>0?1.0:-1.0,.9,.1,41);
   for(const z of[-1,1]){const d=z*.2,E=(x,h,w)=>em(x,h,w+d);bloco(E,-.065,.065,2.33,2.5,-.065,.065,'#ffdf9c','fblr',1.9);bloco(E,-.09,.09,2.5,2.55,-.09,.09,'#2f383e','fblrtu');L.push([...em(0,2.42,z*.32),4.6])}}
  else{
   for(const s of[-1,1]){tabuas(s<0?-1.5:.74,s<0?-.74:1.5,.15,2.56,2);bloco(em,s<0?-.76:.65,s<0?-.65:.76,1.1,2.14,-.1,.1,ESC,s<0?'fbr':'fbl')}
   tabuas(-.74,.74,.15,1.04,3);tabuas(-.74,.74,2.2,2.56,3);bloco(em,-1.5,1.5,0,.15,-.085,.085,VIG,'fbt');bloco(em,-.9,.9,1.02,1.1,-.16,.16,'#8a5f3a','fbtu');bloco(em,-.82,.82,2.14,2.24,-.12,.12,ESC,'fbtu');
   // caixilho: no estrago, primeiro a travessa parte, depois só sobram os tocos
   const CX='#8a5f3a';if(E<2)bloco(em,-.022,.022,1.1,2.14,-.03,.03,CX,'fb');else{toco(-.0001,0,1.1,1.1,-.03,.03,CX,'');bloco(em,-.022,.022,E>2?1.86:1.72,2.14,-.03,.03,CX,'fblru');if(E<3)bloco(em,-.022,.022,1.1,1.42,-.03,.03,CX,'fblrt')}
   if(E<1)bloco(em,-.65,.65,1.6,1.645,-.03,.03,CX,'fb');else{toco(-.65,E>2?-.48:-.24,1.6,1.645,-.03,.03,CX,'fbtu',E>1?gira(-.12,-.65,1.62):em);if(E<3)toco(.65,E>1?.36:.02,1.6,1.645,-.03,.03,CX,'fbtu')}
   // venezianas abertas do lado de fora
   for(const s of[-1,1]){const x0=s<0?-1.4:.8;solta(s,x0,x0+.6,1.1,2.14,false)}if(E>1)caida(gx*.7,.8,.14,43)}
  fecha(ch)}
 if(EST.length){const par=PAR_.map(q=>q.map(k=>ja.get(k))).filter(([a,b])=>a!==undefined&&b!==undefined),ch='e'+JSON.stringify([EST,par]);if(!K.has(ch))yield*estacasF(C,EST,par);fecha(ch)}
 for(const c of K.keys())if(!usa.has(c))K.delete(c);yield;
 // luz das lanternas das portas: também fica guardada em cada peça
 const LA=FAT.flatMap(p=>p.L),cl=LA.join();for(const P_ of FAT)if(P_.cl!==cl){yield;P_.cl=cl;const{pos:p,nor:n}=P_,q=P_.luz=P_.bri.slice();for(let i=0,k=0;LA.length&&i<q.length;i++,k+=3){if(q[i]>1)continue;let e=0;for(const[x,y,z,Q]of LA){const a=x-p[k],b=y-p[k+1],c=z-p[k+2];if(a>Q||a<-Q||c>Q||c<-Q)continue;const d=hypot(a,b,c);if(d<Q){const f=1-d/Q,u=(a*n[k]+b*n[k+1]+c*n[k+2])/(d||1);if(u>-.05)e+=f*f*(.3+.7*max(0,u))*1.4}}q[i]=min(1,e)}}
 const A={};for(const k of['pos','nor','col','luz',...(QL>1?['sup']:[])]){A[k]=new Float32Array(FAT.reduce((s,p)=>s+p[k].length,0));let o=0;for(const p of FAT){A[k].set(p[k],o);o+=p[k].length}yield}if(!A.pos.length)return null;
 const g=new T.BufferGeometry();for(const[a,k,n]of[['position','pos',3],['normal','nor',3],['color','col',3],['aG','luz',1],...(QL>1?[['aS','sup',3]]:[])])g.setAttribute(a,new T.BufferAttribute(A[k],n));g.computeBoundingSphere();return g}
/* o telhado se ajusta sozinho: a altura de cada ponto é a distância até a beirada, então ele sobe no meio e faz as quinas em qualquer formato de casa.
   Cada água é feita de camadas de palha: a de cima passa por cima da de baixo, com a ponta levantada */
function telhaGeo(l){const TE=[];
 const Q=new Map();for(const p of l)if(p[0]=='t')Q.set(p[1]+','+p[2],p[4]);if(!Q.size)return null;let Y=0;const cel=(a,b)=>Q.get(floor(a/2)+','+floor(b/2)),ha=(a,b)=>cel(a,b)===Y,tem=(a,b)=>cel(a,b)!==undefined,muro=new Set(l.filter(p=>naBorda(p[0])).map(p=>p[1]+','+p[2]+','+p[3]+','+r2(p[4]+2.7))),me=new Map(),C=canteiro(10),{tri,face}=C;
 const dist=(u,v)=>{const c=u+','+v;if(me.has(c))return me.get(c);let r=5;for(let d=1;d<6&&r==5;d++)for(let a=-d;a<d&&r==5;a++)for(let b=-d;b<d;b++)if(max(a<0?-a:a+1,b<0?-b:b+1)==d&&!ha(u+a,v+b)){r=d-1;break}me.set(c,r);return r};
 const pt=(u,v,y)=>{const d=dist(u,v);let x=u*1.5,z=v*1.5,h=y+d*.95;if(!d){let p=0,q=0;for(const a of[-1,0])for(const b of[-1,0]){const s=tem(u+a,v+b)?-1:1;p+=s*(a?-1:1);q+=s*(b?-1:1)}x+=Math.sign(p)*.35;z+=Math.sign(q)*.35;h-=.18}return[x,h,z]};
 const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],SOBE=.075;
 // corta um triângulo nas duas camadas de palha do seu degrau e levanta a ponta de baixo de cada uma; por baixo vai uma folha lisa e escura, que fecha as frestas
 const palha=(P,y0,n)=>{const ys=P.map(p=>p[1]),lo=min(...ys),hi=max(...ys),al=hi-lo,cor=c=>corM(PALC[(round((c-y0)/.475)*3%4+4)%4]),z=.965+(n%5)*.018;if(al<.12){tri(P[0],P[1],P[2],cor(lo),z,z,z);return}
  tri(...P.map(p=>[p[0],p[1]-.02,p[2]]),corM('#8d6a35'),.8,.8,.8);const m=lo+al*.5;
  for(const cima of[false,true]){const a=cima?m:lo,b=cima?hi:m,S=[];for(let i=0;i<3;i++){const p=P[i],q=P[(i+1)%3];if(p[1]>=a-1e-6&&p[1]<=b+1e-6)S.push(p);if((p[1]-m)*(q[1]-m)<-1e-9)S.push(mix(p,q,(m-p[1])/(q[1]-p[1])))}
   const k=cor(a),w=S.map(p=>{const t=(p[1]-a)/(b-a);return[[p[0],p[1]+SOBE*(1-t),p[2]],lerp(1.1,.64,t)*z]});for(let i=1;i<w.length-1;i++)tri(w[0][0],w[i][0],w[i+1][0],k,w[0][1],w[i][1],w[i+1][1])}};
 // cada altura de telhado é um telhado próprio; o vão entre um mais alto e um mais baixo é fechado de tábuas
 for(const[c,y]of[...Q].sort((a,b)=>a[1]-b[1])){if(y!==Y){Y=y;me.clear()}const[i,j]=c.split(',').map(Number),X=i*3,Z=j*3;
  for(const[a,b,x0,z0,x1,z1,w]of[[i,j+1,X,Z+3,X+3,Z+3,[i,j+1,0]],[i,j-1,X+3,Z,X,Z,[i,j,0]],[i+1,j,X+3,Z+3,X+3,Z,[i+1,j,1]],[i-1,j,X,Z,X,Z+3,[i,j,1]]]){const q=Q.get(a+','+b);if(q===undefined||q>y-.02||muro.has(w.join()+','+r2(y)))continue;face([x0,q,z0],[x1,q,z1],[x1,y,z1],[x0,y,z0],'#8a5f3a');face([x1,q,z1],[x0,q,z0],[x0,y,z0],[x1,y,z1],'#6b4528')}
  // forro: de baixo o telhado aparece fechado
  face([X,y+.005,Z],[X+3,y+.005,Z],[X+3,y+.005,Z+3],[X,y+.005,Z+3],'#7c5c31');
  for(let u=i*2;u<i*2+2;u++)for(let v=j*2;v<j*2+2;v++){
   const A=pt(u,v,y),B=pt(u+1,v,y),D=pt(u,v+1,y),E=pt(u+1,v+1,y),t=abs(A[1]-E[1])>=abs(B[1]-D[1])?[[A,D,E],[A,E,B]]:[[A,D,B],[D,E,B]],n=floor(hash(u*1.3+5,v*2.1+2)*9);
   t.forEach(q=>{palha(q,y-.18,n);for(const v of q)TE.push(v[0],v[1],v[2])});
   // beirada desfiada e o fundo do beiral
   for(const[a,b,p,q,w0,w1]of[[u,v-1,A,B,[u,v],[u+1,v]],[u,v+1,E,D,[u+1,v+1],[u,v+1]],[u-1,v,D,A,[u,v+1],[u,v]],[u+1,v,B,E,[u+1,v],[u+1,v+1]]])if(!ha(a,b)&&!(cel(a,b)>y)){
    const P=[p[0],p[1]+SOBE,p[2]],R=[q[0],q[1]+SOBE,q[2]],bx=(s,h)=>[s[0],s[1]-h,s[2]];face(P,R,bx(R,.12),bx(P,.12),'#c79b4c',[1,1,.8,.8]);
    for(let k=0;k<3;k++){const s=bx(mix(P,R,k/3),.12),e=bx(mix(P,R,(k+1)/3),.12),o=bx(mix(P,R,(k+.5+(hash(u+k,v)-.5)*.4)/3),.24+hash(u*3+k,v+a)*.07);tri(s,e,o,corM(k%2?'#b98d43':'#c79b4c'),.86,.86,.7)}
    face([w0[0]*1.5,y,w0[1]*1.5],[w1[0]*1.5,y,w1[1]*1.5],bx(R,.12),bx(P,.12),'#7c5c31')}
   // cumeeira: capa de palha amarrada onde as duas águas se encontram
   const d=dist(u,v);if(d>0){if(dist(u+1,v)==d&&max(dist(u,v-1),dist(u+1,v-1),dist(u,v+1),dist(u+1,v+1))<d)capa(A,B,0,1);if(dist(u,v+1)==d&&max(dist(u-1,v),dist(u-1,v+1),dist(u+1,v),dist(u+1,v+1))<d)capa(A,D,1,0)}}}
 function capa(a,b,x,z){const s=.27,h=.13,k='#b5893f',P=(p,q,e)=>[p[0]+x*q,p[1]+e,p[2]+z*q],w=x?[a,b]:[b,a];face(P(w[0],s,-h*.7),P(w[1],s,-h*.7),P(w[1],0,h),P(w[0],0,h),k,[.8,.8,1.1,1.1]);face(P(w[1],-s,-h*.7),P(w[0],-s,-h*.7),P(w[0],0,h),P(w[1],0,h),k,[.8,.8,1.1,1.1])}
 const g=C.geo();if(g)g.userData.te=TE;return g}
// o jogador está embaixo do telhado desta ilha? Depois de esconder, só volta quando ele sai de verdade, para não piscar na beirada
function embaixo(I){if(estado=='inicio')return false;const q=I.sob?.45:0,t=(a,b)=>{const p=I.pc.get('t'+floor((PL.x+a-I.x)/3)+','+floor((PL.z+b-I.z)/3));return!!p&&PL.y+I.sink>p[4]-4.2&&PL.y+I.sink<p[4]+.5};return I.sob=t(0,0)||q>0&&(t(q,0)||t(-q,0)||t(0,q)||t(0,-q))}
function sombraCasa(l,te){const p=[],q=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);for(const[t,i,j,r,y]of l){const x=i*3,z=j*3,ret=(a,b,h,k)=>{const e=(u,v)=>r?[x,y+v,z+u]:[x+u,y+v,z];q(e(a,h),e(b,h),e(b,k),e(a,k))};
  if(t=='p')q([x,y-.04,z],[x+3,y-.04,z],[x+3,y-.04,z+3],[x,y-.04,z+3]);else if(t=='d'){ret(0,.87,0,2.65);ret(2.13,3,0,2.65);ret(.87,2.13,2.2,2.65)}else if(t=='j'){ret(0,3,0,1.08);ret(0,.85,1.08,2.16);ret(2.15,3,1.08,2.16);ret(0,3,2.16,2.65)}else if(t=='w')ret(0,3,0,2.65)}
 const n=p.length/3;if(te)for(let i=0;i<te.length;i++)p.push(te[i]);if(!p.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeBoundingSphere();g.userData.n=n;return g}
function poePecas(I,l,dn=I.dn,qb=I.qb){if(!I.m||!I.m.casa)return;I.dn=dn||{};I.qb=qb||[];const t=JSON.stringify(l),es=estagios(I.dn);if(t===I.ps){if(es!==I.es)refazParedes(I);return}I.es=es;SPA.suja=true;I.ps=t;I.pl=l;I.pc=mapaCasa(l);FEZ.push('peças da casa');const longa=emJogo()&&!I.lar&&l.length>3,vez=I.lv=(I.lv||0)+1;if(!I.lc||longa)I.lc=new Map();for(const[k,g]of[['lar',longa?null:larGeo(l,I.m,I.dn,I.lc)],['telha',telhaGeo(l)]]){if(I[k]){I.g.remove(I[k]);I[k].geometry.dispose();I[k]=null}if(g){const o=I[k]=new T.Mesh(g,mLar);o.receiveShadow=true;o.renderOrder=-1;I.g.add(o)}}if(longa)larDepois(I,vez);if(I.somb){I.g.remove(I.somb);I.somb.geometry.dispose();I.somb=null}{const g=sombraCasa(l,I.telha&&I.telha.geometry.userData.te);if(g){const o=I.somb=new T.Mesh(g,mD);o.castShadow=true;o.onBeforeShadow=()=>g.setDrawRange(0,I.telha&&I.telha.visible?Infinity:g.userData.n);o.onBeforeRender=()=>g.setDrawRange(0,-1);I.g.add(o)}}if(I.casa)obras(I);grama(I);poeBau(I);I.g.updateMatrixWorld(true);if(estado!='inicio')visiveis()}
// a casa de uma ilha que acaba de chegar perto: montada em passos, e aparece quando fica pronta
function larDepois(I,vez){const m=I.m,K=I.lc,outra=()=>I.m!==m||I.lv!==vez;let g=null,es;prepara('lar'+I.i+'.'+vez,'casa de uma ilha',outra,function*(){es=I.es;g=yield*larPassos(I.pl,m,I.dn,K)},1,()=>{if(!g)return;if(outra()){g.dispose();return}const o=I.lar=new T.Mesh(g,mLar);o.receiveShadow=true;o.renderOrder=-1;I.g.add(o);o.updateWorldMatrix(true,false);if(I.es!==es)refazParedes(I);SPA.suja=true;visiveis()})}
// só as paredes, quando alguma muda de estágio
const estagios=dn=>{let s='';for(const k in dn)s+=k+estrago(dn[k])+';';return s};
function refazParedes(I){I.es=estagios(I.dn);if(!I.lar)return;FEZ.push('parede quebrada');const g=larGeo(I.pl,I.m,I.dn,I.lc);if(g){I.lar.geometry.dispose();I.lar.geometry=g}}
function poeBau(I){const u=I.d?I.d.u:undefined,b=u===0?null:u||BAU;if(!b){if(I.bauG)I.bauG.visible=false;I.bau=I.tampa=null;return}
 if(!I.bauG){const g=I.bauG=new T.Group(),c=new T.Mesh(gB,mS),t=new T.Mesh(gT,mS);vesteBau(c,t,0);c.castShadow=c.receiveShadow=t.receiveShadow=true;t.position.set(0,.66,-.4);g.scale.setScalar(1.12);g.add(c,t);I.g.add(g)}
 const y=max(altM(I.m,b[0],b[1]),pisoDe(I.pc,b[0],b[1])??-99);I.bauG.position.set(b[0],y,b[1]);I.bauG.rotation.y=b[2];I.bauG.visible=true;I.tampa=I.bauG.children[1];I.bau={x:I.x+b[0],z:I.z+b[1],y};I.bauG.updateMatrixWorld(true)}
{const q=new T.Mesh(gB,mLar);q.scale.setScalar(1e-4);q.castShadow=q.receiveShadow=true;q.visible=false;S.add(q)}   // só para preparar o material antes do jogo
// parede não deixa passar; a porta tem o vão no meio
function paredes(ox,oz){for(const I of ISL){if(!I.pl.length||hypot(I.x-PL.x,I.z-PL.z)>50)continue;for(const[t,i,j,r,y]of I.pl){if(!naBorda(t)||PL.y>y+2.4||PL.y<y-1.7)continue;const ax=I.x+i*3,az=I.z+j*3;let u=r?PL.z-az:PL.x-ax,n=r?PL.x-ax:PL.z-az;if(u<-.5||u>3.5||abs(n)>1)continue;const on=r?ox-ax:oz-az;let m=false;
  for(const[a,b]of t=='d'?[[0,.87],[2.13,3]]:[[0,3]]){if(on*n<0&&u>a-.1&&u<b+.1){n=on>0?.001:-.001;m=true}const c=clamp(u,a,b),e=u-c,d=hypot(e,n);if(d<.42){if(d<1e-4)n=on<0?-.42:.42;else{u=c+e/d*.42;n=n/d*.42}m=true}}
  if(m){if(r){PL.z=az+u;PL.x=ax+n}else{PL.x=ax+u;PL.z=az+n}}}}}

// farol: parede redonda, porta e grade. Na escada a câmera vira junto, então é só andar para a frente que se sobe
function torreAnda(ox,oz){for(const I of ISL){if(!(I.nv>1)||hypot(I.x-PL.x,I.z-PL.z)>50)continue;const l=I.lg.farol,T=FAROL[I.nv],[a0,b0]=praFarol(l,ox-I.x,oz-I.z),[a,b]=praFarol(l,PL.x-I.x,PL.z-I.z);if(hypot(a,b)>T.Rg+1.2)continue;const y=PL.y+I.sink-l[3],[u,w]=paredeFarol(T,a0,b0,a,b,y);if(u!==a||w!==b){const[x,z]=doFarol(l,u,w);PL.x=I.x+x;PL.z=I.z+z}
  if(PL.tor===I&&y>.12&&y<T.H-.05&&hypot(u,w)<T.Ri){const g=dif(atan2(a0,b0),atan2(u,w));if(abs(g)<.9)cy+=g;
   // quem anda na escada é levado para o meio dela, o caminho mais curto, e o rumo se alinha com ela; mexendo na câmera, vale a mão da pessoa
   const tg=dif(PL.yaw,atan2(u,w)+l[2]+(g>0?1:-1)*PI/2);if(olhou<=0&&abs(g)>.002&&abs(tg)<1.1)cy+=tg*.07;
   const d=hypot(u,w),an=hypot(PL.x-ox,PL.z-oz),q=clamp(T.Ri*.5-d,-an*.4,an*.4);if(d>.1&&an>.004){const[x,z]=doFarol(l,u*(d+q)/d,w*(d+q)/d);PL.x=I.x+x;PL.z=I.z+z}}}}

function cercaAnda(ox,oz){for(const I of ISL){if(!I.nc||hypot(I.x-PL.x,I.z-PL.z)>50||PL.y-alt(PL.x,PL.z)>.72)continue;const L=I.lg.cercado,C=CERCA[I.nc],[a,b]=praFarol(L,PL.x-I.x,PL.z-I.z);if(abs(a)>C.l+1||abs(b)>C.f+1)continue;const[u,w]=paredeCerca(C,...praFarol(L,ox-I.x,oz-I.z),a,b,furos(I.cq));if(u!==a||w!==b){const[x,z]=doFarol(L,u,w);PL.x=I.x+x;PL.z=I.z+z}}}

/* ───────── montar e desmontar ilhas ───────── */
function faz(I,m){FEZ.push('ilha nova');
 I.m=m;I.g=new T.Group();I.g.userData.parado=true;I.g.matrixWorldAutoUpdate=false;I.nos=[];I.col=[];I.cxs=[];I.alta=[];I.peq=[];I.med=[];I.terr=[];I.enf=false;I.longe=null;I.det=false;I.mare=I.sobe=I.sink=0;I.est=0;I.t=0;I.some=false;I.f=m.casa?-1:0;I.lg=null;I.av=0;I.furo=false;I.pl=[];I.pc=new Map();I.ps='[]';I.dn={};I.qb=[];I.es='';I.lar=I.telha=I.somb=I.bauG=I.tf=I.td=null;I.nv=0;I.cv=1;I.nc=0;I.port=null;I.ab=0;I.tv=I.tfv=false;
 const t=terreno(m),q=cortaFila(new T.Mesh(t.g,chaoDe(m)));q.receiveShadow=true;q.renderOrder=1;I.chao=q;I.terr.push(q);if(t.lava)I.terr.push(new T.Mesh(t.lava,mLava));I.g.add(...I.terr);
 const D=DEC[m.dec||m.id];if(D){const o=new T.Mesh(D.g,D.mat);o.castShadow=o.receiveShadow=true;o.position.set(D.x,altM(m,D.x,D.z),D.z);o.rotation.set(0,D.ry,D.rz);I.g.add(o)}
 for(const c of m.obst)I.col.push({x:I.x+c.x,z:I.z+c.z,r:c.r});
 planta(I);I.palmas=I.nos.filter(n=>n&&n.tipo=='palma');S.add(I.g);I.g.position.set(I.x,0,I.z);I.g.updateMatrixWorld(true);assa(I,m)}
function desfaz(I){
 if(!I.m)return;largaTomba(I);if(I.cerq){I.cerq.geometry.dispose();I.cerq=null}I.pend=false;I.velho=null;I.cq=null;I.cqs='';I.lc=null;I.lv=(I.lv||0)+1;largaGeo(I);if(iCoc===I)soltaCocos();for(const k of['lar','telha','somb'])if(I[k]){I[k].geometry.dispose();I[k]=null}I.pl=[];I.pc=new Map();I.bauG=null;const m=I.m;for(const l of[I.alta,I.med,I.peq])for(const o of l)o.traverse(q=>{if(q.isInstancedMesh)q.dispose()});S.remove(I.g);if(I.placa){S.remove(I.placa);I.placa.material.map&&I.placa.material.map.dispose();I.placa.material.dispose();I.placa=null;I.placaT=''}
 I.m=null;I.g=null;I.d=null;I.nos=[];I.cxs=[];I.casa=I.claro=I.tampa=I.fogo=I.jan=I.tf=I.td=I.port=null;I.nv=I.nc=0;I.cl=undefined;I.bau=null;assa(I,m)}
/* o que muda na ilha de um jogador: construções, placa, jangada parada no píer */
function veste(I){
 const d=I.d,m=I.m;if(!m.casa)return;const f=d?d.f:0;
 obras(I,f);
 poeBau(I);const jn=d&&!d.o&&d.b?1:0,ve=jn?d.b-1&7:0;if(jn){const g=moldeJ(d.k|0,ve,1);if(!I.jan){I.jan=malhaJ(d.k|0,ve);I.jan.position.set(VAGAS[0][0],.16,m.pier.z0+VAGAS[0][1]);I.jan.rotation.y=PI;I.g.add(I.jan)}I.jan.geometry=g;I.jan.scale.setScalar(ve&1?JAN.vela:1)}if(I.jan)I.jan.visible=!!jn;
 if(d&&I!==MINHA)placaIlha(I);I.g.updateMatrixWorld(true)}
/* bancada, fogueira, coletor e farol: um modelo só por ilha, refeito quando algo é construído ou muda de lugar */
function obras(I,f=I.f){
 const m=I.m,nv=nvFarol(f),nc=nvCerca(f),lg=lugares(m,I.d&&I.d.mv,I.pc,nv,nc);if(I.f===f&&I.lg&&I.lg.ch===lg.ch)return;SPA.suja=true;const mudou=!!I.lg&&I.lg.ch!==lg.ch,calma=estado!='inicio'&&!CARR&&!cgP&&mundoOk;if(mudou){if(calma)I.velho=I.velho||I.lg.ch;else largaGeo(I)}I.lg=lg;I.f=f;
 // no meio do jogo, o modelo velho (ou nenhum, se a ilha acabou de chegar) fica até o novo estar pronto
 let cg;if(calma){cg=I.casa?I.casa.geometry:VAZIA;I.pend=true;if(!FILA.includes(I))I===MINHA?FILA.unshift(I):FILA.push(I)}else{casaGeo(m,f,false,lg);cg=geoObras(I,I.cl||0);I.pend=false}
 if(!I.casa){I.casa=new T.Mesh(cg,mS);I.casa.castShadow=I.casa.receiveShadow=true;sombraS(I.casa);I.g.add(I.casa);I.claro=new T.Mesh(clarao(m,f,lg),mClaro);soAqui(I.claro).renderOrder=8;I.claro.visible=false;I.g.add(I.claro)}
 else{I.casa.geometry=cg;I.claro.geometry=clarao(m,f,lg)}
 if(f&1&&!I.fogo){I.fogo=soAqui(new T.Mesh(gFogo,mFogo));I.fogo.renderOrder=8;I.g.add(I.fogo)}
 if(I.fogo){const[x,z,,y]=lg.fogueira;I.fogo.position.set(x,y,z);I.fogo.visible=!!(f&1)}
 I.cv=nvCais(f);I.nv=nv;I.nc=nc;if(nc){if(!I.port){I.port=new T.Mesh(portaG(),mS);I.port.castShadow=I.port.receiveShadow=true;I.g.add(I.port);I.ab=0}const L=lg.cercado,C=CERCA[nc],[x,z]=doFarol(L,-PORTEIRA+.13,C.f);I.port.position.set(x,altM(m,x,z),z);I.port.rotation.y=L[2];I.g.updateMatrixWorld(true)}else if(I.port){I.g.remove(I.port);I.port=null}if(nv>1){const q=torre(nv),[x,z,r,y]=lg.farol;if(!I.tf){I.tf=new T.Mesh(q.fora,mS);I.tf.castShadow=I.tf.receiveShadow=true;sombraS(I.tf);I.td=new T.Mesh(q.dentro,mS);I.td.receiveShadow=true;I.tf.visible=I.td.visible=false;I.g.add(I.tf,I.td)}for(const o of[I.tf,I.td]){o.position.set(x,y,z);o.rotation.y=r}I.g.updateMatrixWorld(true)}else if(I.tf){I.g.remove(I.tf,I.td);I.tf=I.td=null}vesteTorre(I);
 I.col=m.obst.map(c=>({x:I.x+c.x,z:I.z+c.z,r:c.r}));if(f&16){I.col.push({x:I.x+lg.mesa[0],z:I.z+lg.mesa[1],r:.85});if(f&16384){const[X,Z]=noForno(lg.mesa[0],lg.mesa[1],lg.mesa[2]);I.col.push({x:I.x+X,z:I.z+Z,r:.55})}}for(const k in RAIO)if(f&BIT[k]&&!(k=='farol'&&nv>1))I.col.push({x:I.x+lg[k][0],z:I.z+lg[k][1],r:RAIO[k]});
 if(mudou)grama(I)}
function poeIlha(r,nova){
 const I=LUG[r.i];if(r.m<0){if(I.m&&nova&&hypot(PL.x-I.x,PL.z-I.z)<W)I.some=true;else desfaz(I);ISL=LUG.filter(I=>I.m);return I}
 const m=MOLDES[r.m];if(I.m!==m||I.some){desfaz(I);faz(I,m);if(nova&&hypot(PL.x-I.x,PL.z-I.z)<W){I.sobe=I.sink=m.topo+4;I.g.position.y=-I.sink;I.g.updateMatrixWorld(true)}}
 I.d=r.d||null;I.est=r.e[0];I.t=r.e[1];I.mare=r.e[2];I.pn=r.e[3]||0;ISL=LUG.filter(I=>I.m);veste(I);return I}
/* o que só interessa a quem está perto: árvores cortadas e caixas */
function detalhe(d){
 const I=LUG[d.i];if(!I||!I.m)return;I.det=true;const h=new Map(d.h);for(const n of I.nos){const v=h.has(n.idx)?h.get(n.idx):TIPOS[n.tipo].hp;n.hp=v;n.vivo=v>0;n.k=n.vivo?1:0;n.cai=n.nasce=n.sac=n.murcha=0;n.tx=n.tz=0;poe(n)}
 while(I.cxs.length<d.c.length){const g=caixa();I.g.add(g);I.med.push(g);I.cxs.push({g,t:g.userData.t,I,k:0,i:I.cxs.length})}
 d.c.forEach(([x,z,ry,ab],i)=>{const c=I.cxs[i];c.x=I.x+x;c.z=I.z+z;c.ab=!!ab;c.k=c.ab?1:0;c.mv=null;c.t.rotation.x=-c.k*1.9;c.g.position.set(x,altM(I.m,x,z)-.03,z);c.g.rotation.y=ry});I.g.updateMatrixWorld(true);poePecas(I,d.p||[],d.dn||{},d.qb||[]);poeCq(I,d.cq)}
function montaMar(rs){const vi=new Set(rs.map(r=>r.i));for(const I of LUG)if(!vi.has(I.i))desfaz(I);for(const r of rs)poeIlha(r,false);ISL=LUG.filter(I=>I.m);for(const I of ISL)I.sobe=0}
/* o mar inteiro atrás da tela de carregamento: monta ilha por ilha, as mais perto primeiro, e manda tudo para a placa de vídeo antes de abrir */
const MONTA=[];
async function constroiMar(rs,p,vale){
 const vi=new Set(rs.map(r=>r.i));for(const I of LUG)if(!vi.has(I.i))desfaz(I);texNa=false;const d=r=>hypot(LUG[r.i].x-p.x,LUG[r.i].z-p.z),L=[...rs].sort((a,b)=>d(a)-d(b)),n=L.length;let t=performance.now();
 for(let i=0;i<n;i++){const I=poeIlha(L[i],false);enfeita(I);if(I.casa)for(const l of[false,true])casaGeo(I.m,I.f,l,I.lg);if(performance.now()-t>22){poeCarga(.05+.6*(i+1)/n,`Criando as ilhas: ${i+1} de ${n}`);await folga();if(!vale())return;t=performance.now()}}
 for(const I of ISL)I.sobe=0;for(let i=0;i<n;i+=6){poeCarga(.65+.2*i/n,'Plantando coqueiros e capim');await folga();if(!vale())return;mostraUma(ISL.slice(i,i+6))}for(const[f,k]of[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]]){if(performance.now()-t>22){poeCarga(.86,'Preparando os outros jogadores');await folga();if(!vale())return;t=performance.now()}molde(f,k,true,'',1);molde(f,k,false,'',QL)}
 while(MONTA.length){if(performance.now()-t>22){poeCarga(.87,'Preparando os piratas');await folga();if(!vale())return;t=performance.now()}MONTA.shift()()}
 // o que ainda estava na fila de modelos (animais e jangadas simples)
 while(filaM.size){if(performance.now()-t>22){poeCarga(.88,'Preparando os animais');await folga();if(!vale())return;t=performance.now()}preparando(10)}texNa=true;mede()}
function mostraUma(l){const m=[];for(const I of ISL)I.g.visible=l.includes(I);for(const I of l)I.g.traverse(o=>{m.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false});R.setPixelRatio(1);R.setSize(64,64,false);enquadra(true);R.render(S,cam);for(const[o,v,f]of m){o.visible=v;o.frustumCulled=f}}
/* mede quanto custa um quadro da sua ilha, olhando para três lados, em duas resoluções; daí sai o custo em qualquer outra. Começa na qualidade mais alta que a placa promete e desce até achar uma que caiba no tempo.
   LIMITE em ms, medido com a placa terminando cada quadro: no Mali-G57, 25 ms assim são 60 fps no jogo, e 31 ms são 49 */
// enquanto mede, o ajuste automático fica parado (medindo): os dois juntos se atrapalham
async function avalia(vale=()=>true){const m=medindo;medindo=true;try{await avaliaJa(vale)}finally{medindo=m}}
async function avaliaJa(vale){
 if(QESC!='a'||avGuardada())return;if(!QL){guardaAval(0);return}
 const LIMITE=MOVEL?27:15.5,MENOR=MOVEL?[0,1.15,1.3]:[0,.8,1],cf=cy,nt=[];let achou=-1;
 const mira=g=>{cy=cf+g;alv.set(PL.x,PL.y+1.45,PL.z);cD=cDz;for(let k=0;k<24;k++)camera(.05);visiveis();segue()},em=async r=>{R.setPixelRatio(r);R.setSize(LW,LH,false);let m=0;for(const g of[0,2.1,4.2]){mira(g);custo(2);m=max(m,custo(4));await folga();if(!vale())return 1e9}return m};
 for(;;){const l=NIV.map((v,i)=>[v,i]).filter(([v],i)=>!i||v>=MENOR[QL]),a=NIV[0],b=l[l.length-1][0];await em(b);const cb=await em(b),ca=a>b?await em(a):cb;if(!vale()){cy=cf;return}
  const k=a>b?max(0,(ca-cb)/(a*a-b*b)):0,f=ca-k*a*a,o=l.find(([v])=>f+k*v*v<=LIMITE);nt.push(`${QA.n.toLowerCase()} ${round(ca)} ms em ${a}x, ${round(cb)} ms em ${b}x`);
  if(o){achou=o[1];break}if(QL==1){poeQual(0,'avaliação');break}poeQual(QL-1,'avaliação');await folga();if(!vale()){cy=cf;return}}
 cy=cf;evento('avaliação: '+nt.join('; ')+'. Ficou na '+QA.n.toLowerCase());guardaAval(QL);if(achou>=0)mudaNiv(achou,'avaliação');else mede();teto=max(0,niv);mira(0);pintaQual()}
/* últimos quadros antes de abrir: a câmera dá uma volta, para tudo em volta ser desenhado uma vez, e só abre quando os quadros ficam iguais. Se a placa não acompanha, a resolução já é acertada aqui */
async function acalma(vale){
 const cf=cy,t0=performance.now(),passou=()=>performance.now()-t0,espera=ms=>new Promise(r=>setTimeout(r,ms));let tent=0,antes=0;poeCarga(.88,'Soltando a jangada na água');cgM=[];
 while(passou()<750){cy=cf+passou()/750*2*PI;await espera(16);if(!vale())return}cy=cf;poeCarga(.95,'Quase lá');cgM=[];
 while(passou()<4200){await espera(50);if(!vale())return;const n=cgM.length;if(n<4)continue;const md=cgM.reduce((s,v)=>s+v,0)/n;if(md>90)break;if(n<18)continue;
  if(md<19.5||leve||niv>=NIV.length-1||tent>3){if(max(...cgM.slice(-14))<md*1.7+5)break;cgM.splice(0,6);continue}
  if(antes&&md>antes*.93){mudaNiv(niv-1,'carregando: baixar não ajudou');break}antes=md;tent++;mudaNiv(niv+1,'carregando: '+round(1000/md)+' fps');await espera(120);cgM=[]}
 cy=cf;cgM=null;teto=max(teto,min(niv,NIV.length-1))}

/* ───────── jogador ───────── */
const H=boneco(pessoaGeo(0,0,visPad(0)));S.add(H.g);
const PL={x:0,z:0,y:3,vy:0,yaw:PI,vel:0,bordo:false,nada:false,golpe:-1,tipo:'luta',pega:-1,guarda:-10,alvo:null,cd:0,passo:0,dor:0,fundo:0,chao:true};
const ZMAX=MOVEL?18:13;   // o mais longe que a câmera vai
let nGolpe=0,cy=PI,cp=.42,cD=MOVEL?10.5:7,cDz=cD,giro=0,tremor=0,olhou=0;
const maxV=()=>J.feitos.lar?140:100, cap=()=>quadrados(J.feitos),quad=()=>usados(J.inv,J.feitos),lotada=()=>quad()>=cap(), carga=()=>KS.reduce((s,k)=>s+J.inv[k],0), tem=k=>J.inv[k]+J.bau[k];
// chão de verdade: terra ou píer de qualquer ilha
const noPier=(x,z,q=.1)=>ISL.find(I=>I.m.pier&&abs(x-I.x)<60&&abs(z-I.z)<60&&noDeque(I.m,I.cv||1,x-I.x,z-I.z,q));
// y0: de que altura se olha, para saber em qual andar se pisa. Bem embaixo de um piso em cima de estacas, o que conta é o chão. y1: o mesmo para o farol (no pulo, a altura de verdade)
const pisoEm=(x,z,y0,y1=y0)=>{for(const I of ISL)if((I.pc.size||I.nv>1)&&abs(x-I.x)<46&&abs(z-I.z)<46){let m=-99;const y=I.pc.size?pisoDe(I.pc,x-I.x,z-I.z):null;if(y!==null&&!(y0!==undefined&&porBaixo(I,x,z,y,y0)))m=y-I.sink;
 if(I.nv>1){const l=I.lg.farol,[a,b]=praFarol(l,x-I.x,z-I.z);if(abs(a)<11&&abs(b)<11){const h=pisoFarol(FAROL[I.nv],a,b,y1===undefined?y1:y1+I.sink-l[3],l[4]);if(h!==null)m=max(m,l[3]+h-I.sink)}}return m}return-99};
const porBaixo=(I,x,z,y,y0)=>y-I.sink-y0>1.4&&y-altM(I.m,x-I.x,z-I.z)>2.1;
// altura do que está em cima da cabeça: o piso de uma casa em estacas ou a volta seguinte da escada do farol
const tetoEm=(x,z,y0,y1)=>{let m=99;for(const I of ISL)if((I.pc.size||I.nv>1)&&abs(x-I.x)<46&&abs(z-I.z)<46){const y=I.pc.size?pisoDe(I.pc,x-I.x,z-I.z):null;if(y!==null&&porBaixo(I,x,z,y,y0))m=y-.2-I.sink;if(I.nv>1){const l=I.lg.farol,[a,b]=praFarol(l,x-I.x,z-I.z);m=min(m,l[3]-I.sink+tetoFarol(FAROL[I.nv],a,b,y1+I.sink-l[3])-.1)}}return m};
/* quem está dentro do farol (ou na sacada) não vê a casca dele. PL.tor: a ilha do farol onde a pessoa está; PL.ta: a altura dela a partir da base */
function noTorre(){let q=null;for(const I of ISL)if(I.nv>1){const l=I.lg.farol,T=FAROL[I.nv],[a,b]=praFarol(l,PL.x-I.x,PL.z-I.z),d=hypot(a,b),y=PL.y+I.sink-l[3];if(d<T.Rg+1&&(y>T.H-1.4?d<T.Rg+.3:y>-.7&&d<(PL.tor===I?T.Re+.35:T.Ri+.05))){q=I;PL.ta=y}}PL.tor=q}
const chaoEm=(x,z,y0,y1)=>{const h=max(alt(x,z),pisoEm(x,z,y0,y1)),I=noPier(x,z);return I&&h<I.m.pier.y-I.sink?I.m.pier.y-I.sink:h};
const paga=c=>Object.entries(c).every(([k,n])=>tem(k)>=n);

/* ───────── corpos dos bichos: uma malha só por bicho, com ossos (no máximo 2 por ponto, como nas pessoas) ───────── */
/* mancha escura do porco e da cabra, com contorno nítido nas três qualidades. aPl: tipo da pele - .4 + .8 x mancha */
const MANCHA='vec3 cB=diffuseColor.rgb;float mB=vPl>1.5&&vPl<3.5?(vPl-floor(vPl+.5)+.4)*1.25:0.;if(mB>.02)diffuseColor.rgb=mix(cB,vec3(.040,.032,.034),smoothstep(.40,.60,mB));';
const uBra={value:.5},mBi=new T.MeshLambertMaterial({vertexColors:true}),mBiF=new T.MeshLambertMaterial({vertexColors:true,emissive:'#5e463e'});      // mBiF: o clarão de quem levou um golpe
for(const m of[mBi,mBiF]){m.customProgramCacheKey=()=>'bicho';m.onBeforeCompile=s=>{peBase(s);s.uniforms.uBra=uBra;s.vertexShader='attribute float aG,aPl;varying float vG,vPl;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vG=aG;vPl=aPl;');s.fragmentShader='uniform float uBra;varying float vG,vPl;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n '+MANCHA).replace('#include <lights_lambert_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vG*uBra;\n#include <lights_lambert_fragment>')}}
/* Alta: penas na galinha, couro no porco, pelo na cabra, escama na canela, veio no chifre, crista granulada e olho molhado; casco de crosta nos caranguejos. O desenho segue o corpo (aU: volta e comprimento), então fica preso nele e na direção certa quando ele anda.
   aPl: 0 casca, 1 penas em fileiras, 2 couro, 3 pelo, 4 penugem de pintinho, 5 chifre, casco e bico, 6 crista, 7 olho, 8 escama, 9 uma pena comprida, 10 pele molhada do polvo */
const peleB=(M,t)=>{if(!M.g.attributes.aPl)M.g.setAttribute('aPl',new T.BufferAttribute(new Float32Array(M.g.attributes.position.count).fill(t-.4),1));return M};
for(const m of[mBi,mBiF]){const f=m.onBeforeCompile;m.customProgramCacheKey=()=>'bicho'+(QA.agua>1);m.onBeforeCompile=s=>{f(s);if(QA.agua<2)return;s.uniforms.uN=U.uN;
 s.vertexShader='attribute vec2 aU;varying vec2 vU;varying vec3 vPb,vNb;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vU=aU;vPb=position;vNb=normal;');
 s.fragmentShader='uniform sampler2D uN;varying vec2 vU;varying vec3 vPb,vNb;\n'+s.fragmentShader.replace(MANCHA,MANCHA+`
 float dB=length(vViewPosition),lB=1.-smoothstep(9.,28.,dB),hB=0.;int tB=int(vPl+.5);if(mB>.02)diffuseColor.rgb=mix(cB,vec3(.040,.032,.034),smoothstep(.44,.56,mB+(texture2D(uN,vec2(vU.x*7.,vU.y*.9)).r-.5)*.16*lB));
 if(lB>.01){vec3 c=diffuseColor.rgb;vec2 u=vU;
  float px=length(fwidth(vU)),ni=1.-smoothstep(.0018,.0070,px);
  if(tB==1){float r=floor(u.y);vec2 q=vec2(fract(u.x+.5*mod(r,2.))-.5,u.y-r);float b=.62*(1.-3.2*q.x*q.x),na=step(q.y,b);
   // na: ponta da pena da fileira de cima, que cobre a de baixo. e: lugar dentro da pena, contado da raiz para a ponta
   vec2 e=na>.5?vec2(q.x,q.y+.38):vec2(q.x-(q.x<0.?-.5:.5),q.y-.62);float id=floor((u.x-e.x)*2.+.5)+floor(u.y-e.y+.5)*7.,am=fract(sin(id*12.9898)*43758.5),bo=na>.5?1.:smoothstep(0.,.34,q.y-b),po=na>.5?1.-smoothstep(0.,.14,b-q.y):0.,ha=1.-smoothstep(.0,.045,abs(e.x)),ba=texture2D(uN,vec2(e.x*.9+am,e.y*.16+abs(e.x)*.5+am)).r,pt=1.-smoothstep(.13,.46,px);
   hB=(.42*e.y-.24*(1.-bo)-.20*po*po+ha*.06+ba*.12)*pt;c*=mix(1.,(.90+.20*am)*(.86+.28*ba)*(1.+.08*po)*(.64+.36*bo)*(1.-.10*ha),pt)*(.90+.20*texture2D(uN,vPb.zy*1.6).a);ni=1.;}
  else if(tB==9){float x=abs(u.x-.5)*2.,ha=1.-smoothstep(.03,.12,x),ba=texture2D(uN,vec2(u.y*9.-x*.35,x*.12+u.y)).r;hB=ha*.5+ba*.3+(1.-x)*.4;c*=(.80+.36*ba)*(1.-.22*ha)*(.80+.24*smoothstep(1.,.55,x));}
  else if(tB==2){vec4 n=texture2D(uN,u*vec2(2.1,1.7));float f=texture2D(uN,vec2(u.x*9.,u.y*1.5)).r,w=texture2D(uN,vPb.zy*.8).a;hB=n.a*.55+f*.26*ni;c*=(.86+.26*n.a)*(.88+.24*f);c=mix(c,c*vec3(1.08,.86,.82),smoothstep(.42,.75,w)*.75);}
  else if(tB==4){vec2 v=u*vec2(8.,6.5);vec4 n=texture2D(uN,v);float f=texture2D(uN,v.yx*2.1+n.a*.12).g,k=texture2D(uN,u*2.2).a;hB=(n.r*.4+f*.3)*ni+k*.6;c*=(.86+.20*n.r)*(.88+.20*f)*(.80+.40*k);}
  else if(tB==3){float w=texture2D(uN,u*.8).a*.10,z=1.;vec4 n=texture2D(uN,vec2(u.x*4.6*z+w,u.y*.62*z));float f=texture2D(uN,vec2(u.x*11.*z+w*2.,u.y*1.25*z)+.3).g,k=texture2D(uN,vec2(u.x*1.5+w,u.y*.7)).a;hB=(n.r*.5+f*.35)*ni+k*.4;c*=(.74+.34*n.r)*mix(1.,.80+.38*f,.35+.65*ni)*(.82+.36*k);}
  else if(tB==5){float f=texture2D(uN,vec2(u.x*7.,u.y*.9)).r,k=texture2D(uN,u*3.).a;hB=f*.35+k*.2;c*=(.80+.34*f)*(.88+.24*k);}
  else if(tB==6){float k=texture2D(uN,u*9.).a,f=texture2D(uN,u*21.).r;hB=k*.7+f*.5;c*=(.80+.30*k)*(.88+.24*f);}
  else if(tB==8){vec2 v=vec2(u.x*70.,u.y*95.);v.x+=.5*mod(floor(v.y),2.);vec2 q=abs(fract(v)-.5);float b=smoothstep(.5,.36,max(q.x,q.y));hB=b*.6*ni;c*=.80+.24*b;}
  else if(tB==10){vec2 v=vPb.xy*1.4+vPb.zz*.9;float k=texture2D(uN,v*.7).a,g=texture2D(uN,v*2.6).a,f=texture2D(uN,v*7.).r;hB=k*.5+g*.55+f*.18*ni;c*=(.72+.50*k)*(.80+.36*g)*(.94+.12*f);}
  else if(tB==0){vec3 na=abs(vNb);u=na.z>max(na.x,na.y)?vPb.xy:na.x>na.y?vPb.yz:vPb.xz;vec4 n=texture2D(uN,u*1.25);float g=texture2D(uN,u*5.3).a;hB=n.a*.7+n.r*.25-n.b*.12+g*.25*ni;c*=(.76+.44*n.a)*(.86+.28*n.r)*(1.-.08*n.b)*(.88+.24*g);}
  diffuseColor.rgb=mix(diffuseColor.rgb,c,lB);}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(dB<14.&&tB!=7){vec3 x_=dFdx(-vViewPosition),y_=dFdy(-vViewPosition),r1=cross(y_,normal),r2=cross(normal,x_);float d_=dot(x_,r1);normal=normalize(abs(d_)*normal-sign(d_)*(dFdx(hB)*r1+dFdy(hB)*r2)*(tB==1?.0065:tB==2?.0030:tB==0?.0065:tB==3||tB==4?.0045:tB==10?.0110:.0026)*(1.-smoothstep(6.,14.,dB)));}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
#if NUM_DIR_LIGHTS>0
 {vec3 E=normalize(vViewPosition),L_=directionalLights[0].direction,lc=directionalLights[0].color,hh=normalize(L_+E);float rm=1.-max(dot(normal,E),0.),nl=dot(normal,L_),s_=max(dot(normal,hh),0.),k_=step(0.,nl);
  // pena, pelo e penugem acendem na beirada; couro e crista deixam passar um pouco de luz; olho, chifre e casca brilham
  if(tB==1||tB==9||tB==3||tB==4)totalEmissiveRadiance+=diffuseColor.rgb*lc*rm*rm*rm*(tB==4?.34:.17)*smoothstep(-.5,.5,nl)*lB+(tB==1||tB==9?lc*pow(s_,14.)*.022*k_*lB:vec3(0.));
  else if(tB==2||tB==6)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.15,.035,.02)*(tB==6?2.2:1.)*lc*smoothstep(-.6,.05,nl)*smoothstep(.7,.1,nl)+lc*vec3(1.,.93,.9)*pow(s_,18.)*(tB==6?.035:.018)*k_;
  else if(tB==7)totalEmissiveRadiance+=lc*(pow(s_,60.)*.55+pow(s_,8.)*.02)*k_+vec3(.10,.15,.19)*rm*rm*max(normal.y+.3,0.);
  else if(tB==5||tB==8)totalEmissiveRadiance+=lc*pow(s_,24.)*.045*k_;
  else if(tB==10)totalEmissiveRadiance+=lc*(pow(s_,46.)*.34+pow(s_,9.)*.035)*k_+vec3(.07,.12,.16)*rm*rm*rm*max(normal.y+.4,0.)+diffuseColor.rgb*vec3(.20,.05,.05)*lc*smoothstep(-.6,.05,nl)*smoothstep(.7,.1,nl);
  else totalEmissiveRadiance+=lc*pow(s_,30.)*.05*k_;}
#endif`)}}
// O: ossos [x,y,z,pai]. faz recebe: duro (peças presas a um osso) e liso (pele em anéis, com a luz contornando)
function corpoB(O,faz){
 const N=Object.keys(O),I=Object.fromEntries(N.map((k,i)=>[k,i])),mp=new Map(),D=[[],[],[],[],[],[]],ix=[],c=new T.Color(),A=V(),B=V(),Q=V(),W=V();
 const poe=(p,n,k,g,w)=>{const a=I[w[0]],b=I[w[1]]??0,q=w[2]||0,ch=[p[0]*500,p[1]*500,p[2]*500,n[0]*60,n[1]*60,n[2]*60,k[0]*200,k[1]*200,k[2]*200,g*20,a,b,q*40].map(round).join();let i=mp.get(ch);if(i===undefined){mp.set(ch,i=mp.size);D[0].push(...p);D[1].push(...n);D[2].push(...k);D[3].push(g);D[4].push(a,b,0,0);D[5].push(1-q,q,0,0)}ix.push(i)};
 faz({duro:(b,ps)=>{const g=junta(ps).attributes,p=g.position.array,n=g.normal.array,k=g.color.array;for(let i=0;i<p.length;i+=3){const q=[p[i],p[i+1],p[i+2]];poe(q,[n[i],n[i+1],n[i+2]],[k[i],k[i+1],k[i+2]],g.aG.array[i/3],b.call?b(...q):[b])}},
  // R: anéis de pontos; cor(i,j) pode dar [cor, brilho]; vão: placas separadas, deixando ver o que há por baixo
  liso:(R,cor,osso,{fecha=0,vao=0,tinta=null}={})=>{const m=R.length,n=R[0].length,C=R.map(r=>r.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n,s[2]+p[2]/n],[0,0,0])),ce=C[m>>1];
   const nm=(i,j)=>{const p=R[i][j],a=R[max(0,i-1)][j],b=R[min(m-1,i+1)][j],d=R[i][(j+n-1)%n],e=R[i][(j+1)%n];A.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);B.set(e[0]-d[0],e[1]-d[1],e[2]-d[2]);Q.crossVectors(A,B);W.set(p[0]-C[i][0],p[1]-C[i][1],p[2]-C[i][2]);if(Q.lengthSq()<1e-10)Q.set(C[i][0]-ce[0],C[i][1]-ce[1],C[i][2]-ce[2]);else if(Q.dot(W)<0)Q.negate();Q.normalize();return[Q.x,Q.y,Q.z]};
   const tri=(l,k,g)=>{const[a,b,d]=l.map(v=>v[0]);A.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);B.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]);Q.crossVectors(A,B);const s=l[0][1],t=l[1][1],u=l[2][1];if(Q.x*(s[0]+t[0]+u[0])+Q.y*(s[1]+t[1]+u[1])+Q.z*(s[2]+t[2]+u[2])<0)l=[l[0],l[2],l[1]];for(const v of l)poe(v[0],v[1],v[2]||k,g,osso(...v[0]))};
   for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){const h=cor(i,j);if(!h)continue;const[co,g]=Array.isArray(h)?h:[h,0],q=1+(rr()-.5)*.09;c.set(co);const k=[min(1,c.r*q),min(1,c.g*q),min(1,c.b*q)],J=(j+1)%n;let v=[[i,j],[i,J],[i+1,J],[i+1,j]].map(([x,y])=>[R[x][y],nm(x,y),tinta?c.set(tinta(...R[x][y],min(x,m-2),y)).toArray():0]);if(vao){const o=[0,1,2].map(x=>(v[0][0][x]+v[1][0][x]+v[2][0][x]+v[3][0][x])/4);v=v.map(([p,z])=>[p.map((x,y)=>lerp(x,o[y],vao)),z])}tri([v[0],v[1],v[2]],k,g);tri([v[0],v[2],v[3]],k,g)}
   for(const[b,i]of[[1,0],[2,m-1]])if(fecha&b){const h=cor(i?m-2:0,0),[co,g]=Array.isArray(h)?h:[h,0];c.set(co);const k=[c.r,c.g,c.b],s=V(C[i][0]-ce[0],C[i][1]-ce[1],C[i][2]-ce[2]).normalize().toArray();for(let j=0;j<n;j++)tri([[C[i],s],[R[i][j],nm(i,j)],[R[i][(j+1)%n],nm(i,(j+1)%n)]],k,g)}}});
 const g=new T.BufferGeometry();['position','normal','color'].forEach((k,i)=>g.setAttribute(k,new T.Float32BufferAttribute(D[i],3)));g.setAttribute('aG',new T.Float32BufferAttribute(D[3],1));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(D[4],4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(D[5],4));g.setIndex(ix);g.boundingSphere=new T.Sphere(V(0,.5,0),2.6);return{O,N,g}}
function vive({O,N,g}){const G=new T.Group(),m=new T.SkinnedMesh(g,mBi),r={g:G,m};for(const k of N){const[x,y,z,p]=O[k],q=p?O[p]:[0,0,0],b=r[k]=new T.Bone();b.position.set(x-q[0],y-q[1],z-q[2]);(p?r[p]:m).add(b)}m.castShadow=m.receiveShadow=true;m.customDepthMaterial=mProfP;m.boundingSphere=new T.Sphere(V(0,.5,0),2.6);G.add(m);m.updateMatrixWorld(true);m.bind(new T.Skeleton(N.map(k=>r[k])));G.rotation.order='YXZ';r.O=O;return r}

/* ───────── bichos: o servidor decide onde estão e o que fazem ───────── */
const sBar=m=>{const s=soAqui(new T.Sprite(m));s.renderOrder=9;s.visible=false;return s};
const mB0=new T.SpriteMaterial({color:'#1a1012',depthTest:false,fog:false}),mB1=new T.SpriteMaterial({color:'#ff6b4a',depthTest:false,fog:false});
// cores: casco, casco claro, borda, barriga, patas, pinça, ponta
const FB=Object.entries(BICHOS).map(([tipo,f])=>({tipo,...f})),CB=[['#e4502f','#f47a4e','#b23720','#f7cfae','#c8432a','#ee5f3d','#fff0dc'],['#6fb0d6','#a9d8ee','#4a83ad','#e8f6fb','#5b9bc4','#8cc8e6','#ffffff'],['#40363b','#54484d','#2c2428','#ff7a22','#3a3035','#4a3e43','#ffb347'],['#8e1f2f','#b5323c','#5e1522','#f3c98a','#74192a','#a32836','#ffd35c']],GBI=[];
const LADO=[1,-1],PATA=[[.24,.46],[.08,.12],[-.09,-.22],[-.25,-.58]],PJ=[.165,.36],PP=[-.425,.64],OSSOB={raiz:[0,0,0],corpo:[0,.45,0,'raiz']};
for(const s of LADO){const l=s>0?'E':'D',m=s>0?1:1.24,ry=-s*.2;OSSOB['o'+l]=[s*.17,.74,.33,'corpo'];OSSOB['b'+l]=[s*.5,.45,.3,'corpo'];OSSOB['p'+l]=[s*.76+sin(ry)*.25*m,.42+.075*m,.58+cos(ry)*.25*m,'b'+l];PATA.forEach(([z,g],i)=>{const q=i==3?.9:1;OSSOB['l'+l+i]=[s*.48,.42,z,'raiz'];OSSOB['m'+l+i]=[s*(.48+cos(g)*PJ[1]*q),.42+PJ[0]*q,z+sin(g)*PJ[1]*q,'l'+l+i]})}
/* caranguejos: casca abaulada com sulcos e dentes na borda, garras com o dedo de cima solto, patas de duas partes que dobram no joelho. nv: 0 Leve e de longe, 1 Média, 2 Alta */
function moldeB(k,nv=0){const c=GBI[k*10+nv];if(c)return c;FEZ.push('caranguejo');return tudo(moldeBP(k,nv))}
/* feras (k 6 lobo, 7 urso polar, 8 víbora de chifres, 9 tentáculo, 10 cabeça do polvo), em três versões, no mesmo esqueleto e material dos outros bichos: cada uma é uma chamada de desenho só. poseF e bichoM dão o movimento.
   Ossos a mais, só de enfeite: boc (boca da cobra), mon (o monte de areia em cima dela), bE e bD (braços em volta da cabeça do polvo) */
const OSSOF={6:()=>ossosG({raiz:[0,0,0],corpo:[0,.62,0,'raiz'],cab:[0,.74,.40,'corpo'],boca:[0,.80,.66,'cab'],rb:[0,.66,-.48,'corpo']},[['f',.105,.56,.27,.30,.25,.07,.27,.33],['t',.105,.58,-.36,.33,-.45,.07,-.38,-.31]]),
 7:()=>ossosG({raiz:[0,0,0],corpo:[0,.86,0,'raiz'],cab:[0,1.02,.62,'corpo'],boca:[0,.98,.94,'cab'],rb:[0,.95,-.76,'corpo']},[['f',.25,.78,.46,.42,.44,.10,.46,.60],['t',.25,.78,-.50,.42,-.58,.10,-.52,-.38]]),
 8:()=>({raiz:[0,0,0],corpo:[0,.07,0,'raiz'],a1:[0,.07,.12,'corpo'],a2:[0,.07,.32,'a1'],cab:[0,.07,.54,'a2'],lin:[0,.065,.72,'cab'],b1:[0,.07,-.12,'corpo'],b2:[0,.07,-.34,'b1'],b3:[0,.07,-.56,'b2'],b4:[0,.06,-.78,'b3'],b5:[0,.05,-1.0,'b4'],boc:[0,.068,.60,'cab'],mon:[0,0,0,'raiz']}),
 9:()=>Object.fromEntries([['raiz',[0,0,0]],...Array.from({length:7},(_,i)=>['s'+i,[0,i*.62,0,i?'s'+(i-1):'raiz']])]),10:()=>({raiz:[0,0,0],corpo:[0,.2,0,'raiz'],bE:[.5,.2,.2,'corpo'],bD:[-.5,.2,.2,'corpo']})};
function*feraP(k,nv){return yield*carneP(OSSOF[k](),nv,({sup,tub,fio,folha,esf,olho})=>{
 const N=(l,m,a)=>[l,m,a][nv],gs=(y,z,c,e)=>Math.exp(-(((y-c[0])/e[0])**2)-(((z-c[1])/e[1])**2)),rui=(x,y,z,f=6)=>ruido(x*f+z*f*.6+31,y*f+z*f*.8+9),
  // ponto e normal na pele de um tubo de anéis L [y, z, largura, altura], na altura z e no ângulo t (0 do lado, 90 graus em cima)
  naPele=(L,z,t)=>{let i=0;while(i<L.length-2&&z>L[i+1][1])i++;const a=L[i],b=L[i+1],q=clamp((z-a[1])/(b[1]-a[1]),0,1),w=lerp(a[2],b[2],q),h=lerp(a[3],b[3],q);return[[cos(t)*w,lerp(a[0],b[0],q)+sin(t)*h,z],unG([cos(t)/w,sin(t)/h,0])]},
  // mecha de pelo: fina, deitada na pele (p, normal n), no rumo d, comprida l, larga w. Nasce da cor da pele e só a ponta muda
  mecha=(p,n,d,l,w,osso,cor,pt=cor,lev=.10)=>{const D=unG(suG(d,n,lev));folha([[...suG(p,n,-w*.35),w*.55,0],[...suG(suG(p,D,l*.45),n,w*.10),w,0],[...suG(p,D,l),w*.02,0]],unG(crG(D,n)),n,N(1,2,2),1,{osso,tipo:3,duas:0,cen:suG(p,n,-.5),nb:()=>[...n,.92],cor:(x,y,z,u)=>miG(cor,pt,u*u)})};
 // beiço: desce a parte mais larga do focinho em d, sem mexer no céu da boca, para cobrir os dentes
 const beico=(H,z0,z1,d)=>H.map(r=>{const q=d*ss(z0,z1,r[1])*min(1,r[3]/(d*2)),b=r[0]-r[3]*(1-(r[4]||0)),y=r[0]-q,h=r[3]+q;return[y,r[1],r[2],h,1-(y-b)/h]});
 if(k==6){
  const L=[[.645,-.516,.004,.006],[.645,-.505,.048,.056],[.640,-.47,.084,.096],[.630,-.40,.104,.126],[.628,-.30,.104,.122],[.632,-.18,.094,.106],[.622,-.05,.108,.124],[.606,.08,.124,.155],[.604,.19,.128,.174],[.622,.285,.122,.172],[.672,.37,.118,.156],[.735,.435,.112,.138],[.795,.49,.098,.116],[.835,.535,.080,.094],[.850,.575,.030,.040]],
   DO='#33373f',ME='#6d7076',LA='#9a968d',BA='#ded6c6',TA='#a68c6c',OC='#1a1b1f',
   os=(x,y,z)=>z>.2?['corpo','cab',ss(.28,.50,z)]:['corpo'],
   // costas escuras com fios, lado cinza, barriga e garganta claras
   pel=(x,y,z,u,a,n)=>{const t=n[1]+(rui(x,y,z,9)-.5)*.55+(z>.3?(z-.3)*.5:0);let c=miG(BA,LA,ss(-.85,-.30,t+(z>.30?-.15:0)));c=miG(c,ME,ss(-.15,.30,t));c=miG(c,DO,ss(.35,.80,t));return miG(c,TA,gs(y,z,[.60,-.02],[.09,.20])*.35)};
  tub(L,N(11,17,34),N(8,13,24),{tipo:3,cor:pel,osso:os,sb:(x,y,z)=>.80+.20*ss(.46,.62,y),des:(x,y,z,u,c)=>.10*gs(y,z,[.62,-.36],[.10,.09])*abs(c)+.08*gs(y,z,[.62,.20],[.12,.08])*abs(c)-.10*gs(y,z,[.60,-.17],[.09,.06])*abs(c)});
  // cabeça: testa larga, degrau dos olhos, focinho comprido com o céu da boca reto
  const H=[[.832,.470,.066,.072],[.860,.520,.096,.096],[.870,.575,.108,.101,.10],[.868,.625,.101,.093,.18],[.858,.670,.078,.074,.32],[.846,.712,.060,.059,.46],[.838,.765,.052,.051,.52],[.834,.820,.046,.046,.52],[.832,.866,.040,.040,.50],[.832,.891,.027,.028,.4],[.832,.900,.002,.003]],
   face=(x,y,z,u,a,n)=>{const al=n[1],X=abs(x);if(z>.66&&al<-.93)return miG('#4a2024','#2a1416',ss(.9,.7,z));let c=miG('#ebe4d6',LA,ss(.66,.55,z)*ss(-.3,.2,al));c=miG(c,ME,ss(.25,.62,al)*ss(.90,.80,z));c=miG(c,DO,ss(.45,.85,al)*ss(.70,.60,z)*.85);c=miG(c,'#d9cfbc',gs(y,z,[.925,.655],[.022,.026])*ss(.018,.035,X)*.9);c=miG(c,TA,gs(X*4,z,[.24,.60],[.10,.05])*.5);
    // beiço escuro
    return z>.665?miG(c,OC,ss(-.40,-.75,al)*.95):c};
  tub(beico(H,.64,.79,.014),N(9,15,28),N(8,12,20),{tipo:3,osso:'cab',cor:face,sb:(x,y,z)=>.84+.16*ss(.79,.86,y)});
  tub([[.812,.575,.040,.022],[.802,.610,.056,.030],[.800,.655,.057,.026],[.804,.725,.045,.022],[.808,.795,.037,.0190],[.811,.838,.029,.0145],[.813,.858,.014,.008],[.813,.862,.001,.001]],N(4,6,14),N(5,8,14),{osso:'boca',tipo:3,cor:(x,y,z,u,a,n)=>n[1]>.80&&z>.63?'#7d3238':miG('#e2dacb',OC,ss(-.05,.30,n[1])*ss(.62,.68,z)*.9)});
  if(nv)esf([0,.818,.758],[.024,.008,.078],[0,1,0],N(0,2,4),N(0,6,10),PI/2,{osso:'boca',tipo:6,cor:'#d9666f'});
  // focinho molhado, com as narinas
  esf([0,.850,.893],[.0255,.0205,.021],[0,.25,1],N(3,4,8),N(6,8,14),PI*.75,{osso:'cab',tipo:7,cor:'#15161a'});if(nv>1)for(const s of LADO)esf([s*.0120,.849,.9090],[.0068,.0056,.004],[s*.4,0,1],2,7,PI/2,{osso:'cab',tipo:0,cor:'#050506'});
  // dentes: caninos, e a fileira de trás na Alta
  for(const s of LADO){fio([[s*.0285,.820,.845,.0074],[s*.0290,.806,.849,.0054],[s*.0285,.794,.846,.0006]],N(1,2,4),N(3,5,8),{osso:'cab',tipo:5,cor:'#fbf5e2',ref:[1,0,0]});fio([[s*.0240,.804,.834,.0070],[s*.0250,.820,.838,.0050],[s*.0250,.835,.836,.0006]],N(1,2,4),N(3,5,8),{osso:'boca',tipo:5,cor:'#fbf5e2',ref:[1,0,0]});
   if(nv>1)for(let i=0;i<6;i++){const z=.705+i*.021,r=lerp(.0078,.0048,i/5),x=lerp(.0385,.0290,i/5);fio([[s*(x-.003),.820,z,r],[s*(x-.003),.8145,z+.002,r*.7],[s*(x-.003),.8085,z+.002,.0005]],2,5,{osso:'cab',tipo:5,cor:'#f6eed8',ref:[1,0,0]});fio([[s*(x-.006),.805,z+.010,r],[s*(x-.006),.812,z+.012,r*.7],[s*(x-.006),.819,z+.012,.0005]],2,5,{osso:'boca',tipo:5,cor:'#f6eed8',ref:[1,0,0]})}
   olho('cab',[s*.0640,.9000,.6600],N(.0170,.0160,.0155),[s*.62,.02,.78],{iris:'#e0982a',palp:['#1e1f24',3],gi:.2,ab:-.045});
   // orelhas em pé, forradas de pelo claro
   folha([[s*.058,.930,.580,.034,.012],[s*.066,.962,.574,.038,.020],[s*.074,.998,.568,.029,.014],[s*.080,1.030,.566,.012,.003],[s*.083,1.044,.567,.001,0]],unG([1,s*-.10,s*-.42]),unG([s*.35,-.1,1]),N(3,4,9),N(2,2,6),{osso:'cab',tipo:3,cen:[s*.09,1.0,.72],cor:(x,y,z,u)=>miG(ME,OC,ss(.25,1,u)),dentro:'#6b5c52',sb:(x,y,z,u)=>.82+.18*u});if(nv>1)for(let i=0;i<4;i++)mecha([s*(.052+i*.009),.940+i*.004,.592],unG([s*.2,0,1]),[s*(-.25+i*.22),1,.1],.058-.006*i,.007,'cab','#b8a893','#e6dccb',.05)}
  // pernas: ombro e coxa que saem do corpo, joelho, jarrete para trás e pata comprida
  const PF=[[.68,.225,.040,.090,0,.070],[.60,.235,.060,.098,0,.094],[.52,.250,.057,.078,0,.106],[.445,.262,.042,.052,0,.106],[.36,.262,.0325,.038,0,.105],[.305,.264,.0345,.039,0,.105],[.235,.264,.0275,.030,0,.105],[.135,.268,.0265,.029,0,.105],[.088,.276,.033,.038,0,.105],[.055,.292,.040,.054,0,.105],[.024,.300,.043,.064,0,.105],[.003,.300,.038,.057,0,.105],[0,.302,.002,.003,0,.105]],
   PT=[[.70,-.350,.040,.100,0,.064],[.63,-.355,.072,.132,0,.088],[.545,-.345,.080,.132,0,.104],[.46,-.335,.067,.106,0,.110],[.392,-.372,.046,.064,0,.108],[.335,-.428,.031,.040,0,.106],[.288,-.462,.028,.036,0,.105],[.215,-.452,.0245,.029,0,.105],[.135,-.424,.0245,.028,0,.105],[.088,-.402,.032,.037,0,.105],[.055,-.384,.039,.054,0,.105],[.024,-.374,.042,.063,0,.105],[.003,-.374,.037,.056,0,.105],[0,-.372,.002,.003,0,.105]];
  for(const s of LADO)for(const[A,t]of[[PF,0],[PT,1]]){const n=(t?'t':'f')+(s>0?1:2),kb=t?.33:.30,z0=t?-.372:.302;
   tub(A.map(r=>[...r.slice(0,5),s*r[5]]),N(8,12,22),N(6,8,12),{tipo:3,osso:(x,y)=>y>.15?[n,n+'b',ss(kb+.06,kb-.05,y)]:[n+'b',n+'c',ss(.115,.065,y)],nb:colaG(L.slice(2,12),y=>ss(.50,.62,y)*.85),cor:(x,y,z,u,a,q)=>{const c=miG('#cfc3ae',TA,ss(.05,.30,y)*.8);return miG(miG(c,LA,ss(.32,.50,y)),miG(LA,ME,ss(-.4,.5,(t?-.34:.24)-z+.3)),ss(.46,.62,y))},sb:(x,y)=>.84+.16*ss(0,.10,y)});
   if(nv)for(let i=0;i<4;i++){const x=s*.105+(i-1.5)*.0225,z=z0+(i==1||i==2?.058:.046);esf([x,.021,z],[.0145,.0195,.026],[0,0,1],N(0,2,3),N(0,5,7),PI*.62,{osso:n+'c',tipo:3,cor:'#c9bda8'});if(nv>1)fio([[x,.022,z+.022,.0052],[x,.018,z+.034,.0040],[x,.008,z+.041,.0004]],2,4,{osso:n+'c',tipo:5,cor:'#2a2624',ref:[1,0,0]})}}
  // rabo cheio
  const R=[[0,.668,-.470,.026],[0,.655,-.530,.044],[0,.600,-.610,.064],[0,.515,-.680,.072],[0,.425,-.728,.062],[0,.350,-.752,.036],[0,.305,-.760,.002]],corR=(x,y,z,u)=>miG(miG(ME,DO,ss(.30,.70,rui(x,y,z,14))),OC,ss(.72,.92,u));
  fio(R,N(5,8,18),N(5,8,14),{osso:'rb',tipo:3,ref:[1,0,0],cor:(x,y,z,u,a,n)=>miG(corR(x,y,z,u),LA,ss(.1,.8,-n[1])*.6*ss(.8,.6,u))});
  if(!nv)return;
  // mechas: gola em volta do pescoço e do peito, crina no lombo, culote e rabo
  const fil=nv>1?Array.from({length:12},(_,j)=>[.515-j*.031,22-(j>>1),.092+.018*sin(j*.35),.0135]):[[.490,9,.125,.034],[.400,9,.140,.038],[.305,9,.135,.040]];
  fil.forEach(([z,q,l,w],j)=>{for(let i=0;i<q;i++){const t=(i+(j%2)*.5)/q*2*PI+hash(i,j)*.2,[p,n]=naPele(L,z,t),c=pel(...p,0,0,n);mecha(p,n,[n[0]*.12,-.30-.16*n[1]+.2*(hash(i,j+9)-.5),-1],l*(.8+.45*hash(i+3,j)),w*(.8+.5*hash(i+1,j)),os,miG(c,OC,.05),miG(c,n[1]>.1?LA:BA,.40))}});
  if(nv>1){for(let i=0;i<34;i++){const z=.15-i*.0185,[p,n]=naPele(L,z,PI/2+(hash(i,2)-.5)*.75);mecha(p,n,[0,0,-1],.085,.0125,os,DO,i%3?OC:ME,.08)}
   for(const s of LADO)for(let i=0;i<13;i++)mecha([s*(.158-.05*hash(i,4)),.615-i*.0165,-.440+i*.004],unG([s*.75,.1,-.65]),[0,-.9,-.42],.075,.0125,s>0?'t1':'t2',miG(ME,LA,i/13),i%2?LA:BA,.16);
   // bochecha
   for(const s of LADO)for(let i=0;i<13;i++)mecha([s*(.100-.0012*(i-6)**2*.4),.915-i*.0115,.575-.03*hash(i,6)],unG([s,.05,.12]),[s*.20,-.45,-.9],.070,.0115,'cab',miG(LA,'#e8e0d1',i/12),'#f4eee2',.18)}
  for(let i=0;i<N(0,12,90);i++){const u=.10+.80*i/N(1,12,90),q=u*6,j=min(5,q|0),f=q-j,a=R[j],b=R[j+1],t=i*2.4,r=lerp(a[3],b[3],f),d=unG([0,b[1]-a[1],b[2]-a[2]]),e=[0,-d[2],d[1]],n=unG([cos(t),e[1]*sin(t),e[2]*sin(t)]),c=[0,lerp(a[1],b[1],f),lerp(a[2],b[2],f)],K=miG(corR(...c,u),LA,ss(.1,.8,-n[1])*.6*ss(.8,.6,u));mecha(suG(c,n,r*.95),n,d,N(0,.13,.098),N(0,.034,.0125),'rb',K,miG(K,i%2?LA:OC,.35),.14)}
  return}
 if(k==7){
  const L=[[.955,-.905,.006,.008],[.958,-.890,.115,.12],[.960,-.83,.225,.232],[.955,-.71,.325,.340],[.945,-.52,.378,.402],[.925,-.26,.382,.405],[.908,0,.376,.402],[.910,.22,.380,.408],[.945,.42,.355,.385],[1.005,.58,.296,.322],[1.062,.70,.244,.264],[1.105,.80,.208,.218],[1.128,.88,.165,.170],[1.135,.94,.07,.08]],
   C='#f1efe6',F='#d8cfb8',S_='#fdfcf6',OC='#1b1c20',os=(x,y,z)=>z>.3?['corpo','cab',ss(.42,.80,z)]:['corpo'],
   pel=(x,y,z,u,a,n)=>{const t=n[1]+(rui(x,y,z,4)-.5)*.5;return miG(miG(F,C,ss(-.75,.05,t)),S_,ss(.3,.9,t))};
  tub(L,N(11,17,34),N(9,14,24),{tipo:3,cor:pel,osso:os,sb:(x,y,z)=>.80+.20*ss(.50,.80,y),des:(x,y,z,u,c,S)=>.07*gs(y,z,[.92,-.56],[.20,.16])*abs(c)+.08*gs(y,z,[.92,.36],[.22,.13])*abs(c)-.05*gs(y,z,[.90,-.18],[.16,.12])*abs(c)+(S>0?.045*gs(1,z,[1,.40],[1,.13]):0)});
  // cabeça comprida, testa baixa e focinho romano
  const H=[[1.110,.70,.14,.15],[1.140,.79,.200,.192],[1.155,.89,.224,.200],[1.150,.985,.205,.180,.10],[1.128,1.070,.163,.147,.22],[1.105,1.145,.131,.122,.38],[1.092,1.220,.117,.110,.46],[1.084,1.290,.106,.099,.46],[1.080,1.340,.082,.076,.42],[1.079,1.366,.034,.036,.2],[1.079,1.372,.003,.004]],
   face=(x,y,z,u,a,n)=>{if(z>1.05&&n[1]<-.93)return'#3a2a30';const c=miG(miG(F,C,ss(-.6,.2,n[1])),S_,ss(.2,.8,n[1]));return z>1.05?miG(miG(c,'#cfc6b4',ss(1.24,1.34,z)*.6),OC,ss(-.45,-.78,n[1])*.95):c};
  tub(beico(H,1.02,1.25,.030),N(9,15,28),N(8,12,20),{tipo:3,osso:'cab',cor:face,sb:(x,y,z)=>.86+.14*ss(1.0,1.12,y)});
  tub([[1.030,.905,.095,.050],[1.010,.960,.130,.066],[1.010,1.015,.129,.058],[1.022,1.105,.106,.050],[1.032,1.200,.092,.044],[1.040,1.268,.074,.036],[1.044,1.306,.037,.020],[1.044,1.314,.002,.002]],N(4,6,14),N(6,8,14),{osso:'boca',tipo:3,cor:(x,y,z,u,a,n)=>n[1]>.80&&z>1.0?'#5b3a42':miG(miG(C,F,.5),OC,ss(.0,.35,n[1])*ss(1.0,1.08,z)*.9)});
  if(nv)esf([0,1.058,1.15],[.056,.017,.14],[0,1,0],N(0,2,4),N(0,6,10),PI/2,{osso:'boca',tipo:6,cor:'#8d6a78'});
  esf([0,1.120,1.352],[.047,.036,.036],[0,.3,1],N(3,4,8),N(6,9,14),PI*.75,{osso:'cab',tipo:7,cor:'#17181c'});if(nv>1)for(const s of LADO)esf([s*.022,1.117,1.380],[.0125,.0100,.007],[s*.4,0,1],2,8,PI/2,{osso:'cab',tipo:0,cor:'#050506'});
  for(const s of LADO){fio([[s*.066,1.058,1.272,.0135],[s*.067,1.028,1.279,.0098],[s*.066,1.004,1.274,.0010]],N(1,2,4),N(3,5,8),{osso:'cab',tipo:5,cor:'#f7efd9',ref:[1,0,0]});fio([[s*.058,1.030,1.248,.0130],[s*.059,1.060,1.255,.0095],[s*.059,1.086,1.251,.0010]],N(1,2,4),N(3,5,8),{osso:'boca',tipo:5,cor:'#f7efd9',ref:[1,0,0]});
   if(nv>1)for(let i=0;i<5;i++){const z=1.08+i*.037,r=lerp(.0135,.0085,i/4),x=lerp(.086,.066,i/4);fio([[s*(x-.006),1.056,z,r],[s*(x-.006),1.045,z,r*.75],[s*(x-.006),1.035,z,.001]],2,5,{osso:'cab',tipo:5,cor:'#efe5cc',ref:[1,0,0]});fio([[s*(x-.012),1.032,z+.018,r],[s*(x-.012),1.043,z+.018,r*.75],[s*(x-.012),1.053,z+.018,.001]],2,5,{osso:'boca',tipo:5,cor:'#efe5cc',ref:[1,0,0]})}
   olho('cab',[s*.1290,1.208,1.066],N(.030,.0280,.0270),[s*.62,.10,.77],{iris:'#4a2f1c',palp:['#29272a',3],ab:.02});
   // orelhas pequenas e redondas
   folha([[s*.120,1.270,.885,.040,.014],[s*.136,1.312,.878,.058,.026],[s*.150,1.352,.872,.050,.022],[s*.157,1.374,.870,.022,.008],[s*.159,1.379,.870,.002,0]],unG([1,s*-.35,s*-.30]),unG([s*.25,-.1,1]),N(3,4,9),N(2,2,6),{osso:'cab',tipo:3,cen:[s*.16,1.32,1.10],cor:S_,dentro:'#c4b7a4',sb:(x,y,z,u)=>.80+.20*u})}
  const PF=[[1.02,.40,.10,.19,0,.17],[.88,.43,.150,.215,0,.215],[.72,.452,.146,.180,0,.246],[.57,.456,.126,.148,0,.254],[.43,.452,.116,.130,0,.254],[.29,.456,.110,.120,0,.254],[.17,.466,.113,.130,0,.252],[.105,.486,.127,.165,0,.25],[.055,.508,.138,.196,0,.25],[.014,.510,.128,.186,0,.25],[0,.510,.004,.006,0,.25]],
   PT=[[1.06,-.50,.10,.21,0,.16],[.92,-.51,.168,.262,0,.205],[.76,-.50,.174,.242,0,.236],[.60,-.492,.148,.194,0,.25],[.455,-.530,.121,.148,0,.254],[.330,-.562,.108,.123,0,.254],[.205,-.548,.105,.122,0,.252],[.115,-.515,.119,.165,0,.25],[.055,-.478,.130,.200,0,.25],[.014,-.472,.120,.190,0,.25],[0,-.472,.004,.006,0,.25]];
  for(const s of LADO)for(const[A,t]of[[PF,0],[PT,1]]){const n=(t?'t':'f')+(s>0?1:2),z0=t?-.472:.510;
   tub(A.map(r=>[...r.slice(0,5),s*r[5]]),N(8,12,20),N(7,9,14),{tipo:3,osso:(x,y)=>y>.22?[n,n+'b',ss(.50,.34,y)]:[n+'b',n+'c',ss(.17,.09,y)],nb:colaG(L.slice(2,12),y=>ss(.62,.82,y)*.85),cor:(x,y,z,u,a,q)=>y<.012?OC:miG(F,C,ss(.02,.55,y)*.8+.2*ss(-.5,.5,q[1])),sb:(x,y)=>.84+.16*ss(0,.16,y)});
   for(let i=0;i<5;i++){const q=(i-2),x=s*.25+q*.050,z=z0+.165-abs(q)*.018-q*q*.004;if(nv)esf([x,.044,z],[.031,.042,.050],[0,0,1],N(0,2,3),N(0,6,7),PI*.62,{osso:n+'c',tipo:3,cor:miG(F,C,.6)});if(nv||i%2==0)fio([[x,.050,z+.030,.0125],[x*1.005,.046,z+.064,.0100],[x*1.01,.018,z+.092,.0010]],N(1,2,3),N(3,4,5),{osso:n+'c',tipo:5,cor:OC,ref:[1,0,0]})}
   // almofadas da sola: aparecem quando ele se levanta
   if(nv)esf([s*.25,.010,z0-.03],[.080,.016,.075],[0,-1,0],N(0,2,3),N(0,7,12),PI/2,{osso:n+'c',tipo:2,cor:'#2b282b'})}
  fio([[0,1.03,-.86,.075],[0,1.00,-.93,.080],[0,.93,-.975,.062],[0,.86,-.985,.004]],N(3,4,9),N(6,7,12),{osso:'rb',tipo:3,ref:[1,0,0],cor:C});
  if(!nv)return;
  // mechas: pescoço, peito, barriga e a franja atrás das pernas
  (nv>1?Array.from({length:11},(_,j)=>[.83-j*.052,22-(j>>1),.14+.03*sin(j*.4),.0225]):[[.77,8,.18,.056],[.61,8,.21,.066]]).forEach(([z,q,l,w],j)=>{for(let i=0;i<q;i++){const t=(i+(j%2)*.5)/q*2*PI+hash(i,j+7)*.2,[p,n]=naPele(L,z,t),c=pel(...p,0,0,n);mecha(p,n,[n[0]*.1,-.38+.2*(hash(i,j)-.5),-1],l*(.8+.45*hash(i+5,j)),w*(.8+.5*hash(i+2,j)),os,miG(c,F,.10),miG(c,i%2?S_:F,.35))}});
  if(nv>1){for(let i=0;i<54;i++){const z=.30-.82*hash(i,1),[p,n]=naPele(L,z,-PI/2+(hash(i,3)-.5)*1.5);mecha(p,n,[0,-.42,-.9],.12,.020,'corpo',miG(F,C,.15),miG(F,C,.32),.12)}
   for(const s of LADO)for(let i=0;i<16;i++){const x=s*(.20+.11*hash(i,5));mecha([x,.66-i*.028,.452-.150+.004*i],unG([s*.25,0,-1]),[0,-1,-.30],.11,.018,s>0?'f1b':'f2b',miG(F,C,.4),i%2?F:C,.12);mecha([x,.70-i*.026,-.700+.006*i],unG([s*.25,0,-1]),[0,-1,-.25],.11,.019,s>0?'t1':'t2',miG(F,C,.4),i%2?F:C,.12)}
   for(const s of LADO)for(let i=0;i<14;i++)mecha([s*(.206-.0011*(i-7)**2),1.235-i*.020,.880-.05*hash(i,8)],unG([s,.05,.1]),[s*.12,-.45,-.9],.11,.019,'cab',C,i%2?S_:F,.14)}
  return}
 if(k==8){
  const Zs=[[.62,'cab'],[.54,'cab'],[.32,'a2'],[.12,'a1'],[-.12,'corpo'],[-.34,'b1'],[-.56,'b2'],[-.78,'b3'],[-1.0,'b4'],[-1.3,'b5']],os=(x,y,z)=>{for(let i=1;i<Zs.length;i++)if(z>=Zs[i][0])return[Zs[i][1],Zs[i-1][1],ss(Zs[i][0],Zs[i-1][0],z)*.5];return['b5']},
   AR='#dcb87c',MA='#8c5a2e',ES='#4a2c16',CL='#f0dfb4',PE=N(.33,.165,.165),
   // areia, com selas escuras de contorno nas costas e uma pinta de cada lado
   cor=(x,y,z,u,a,n)=>{const f=((z+3)/PE)%1,g=((z+3)/PE+.5)%1,h=1-n[1],s=hypot((f-.5)*2.5,h*1.25),m=hypot((g-.5)*3.4,(n[1]-.12)*2.6);let c=miG(CL,AR,ss(-.55,.05,n[1]));c=miG(c,ES,ss(1.02,.88,s)*.9);c=miG(c,MA,ss(.86,.70,s));c=miG(c,MA,ss(1,.75,m)*.75);return miG(c,ES,ss(-1.16,-1.27,z)*.8)};
  fio([[0,.072,.585,.034],[0,.072,.500,.0355],[0,.074,.38,.048],[0,.077,.20,.066],[0,.079,-.05,.077],[0,.079,-.30,.077],[0,.074,-.58,.066],[0,.062,-.84,.047],[0,.048,-1.06,.027],[0,.040,-1.22,.013],[0,.038,-1.33,.001]],N(17,28,72),N(6,9,16),{tipo:8,ref:[1,0,0],ac:.92,cor,osso:os});
  // cabeça em triângulo, achatada, mais larga atrás dos olhos
  const cc=(x,y,z,u,a,n)=>{const X=abs(x);let c=miG(CL,AR,ss(-.5,.1,n[1]));c=miG(c,MA,ss(.45,.85,n[1])*ss(.030,.012,abs(X-(.055-(z-.60)*.16)))*.9);c=miG(c,ES,gs(y,z,[.092,.665],[.016,.085])*ss(.030,.055,X)*.8);return miG(c,MA,ss(.80,.86,z)*.3)};
  tub([[.076,.500,.030,.030],[.080,.548,.048,.036],[.083,.605,.077,.043,.30],[.084,.665,.083,.044,.45],[.083,.725,.069,.042,.50],[.081,.780,.050,.036,.50],[.079,.830,.036,.029,.45],[.077,.868,.022,.020,.40],[.077,.882,.003,.004]],N(7,10,24),N(8,10,20),{osso:'cab',tipo:8,cor:cc});
  tub([[.062,.560,.036,.018],[.058,.625,.071,.0165],[.057,.690,.074,.0155],[.058,.760,.052,.0140],[.060,.825,.033,.0115],[.062,.860,.016,.0070],[.062,.868,.001,.001]],N(4,6,14),N(6,8,14),{osso:'boc',tipo:8,cor:(x,y,z,u,a,n)=>miG(CL,AR,ss(-.2,.5,n[1])*.7)});
  esf([0,.0655,.700],[.056,.0125,.125],[0,1,0],N(1,2,5),N(6,9,16),PI/2,{osso:'boc',tipo:6,cor:'#d98783'});esf([0,.0690,.705],[.060,.0085,.125],[0,-1,0],N(1,2,5),N(6,9,16),PI/2,{osso:'cab',tipo:6,cor:'#c9736f'});
  for(const s of LADO){const c=[s*.0545,.1035,.745],d=unG([s*.80,.30,.42]);olho('cab',c,N(.0165,.0150,.0145),d,{iris:'#f0a92a',palp:[MA,8],gi:.35,ab:.05});if(nv)esf(suG(c,d,.0132),[.0028,.0105,.0028],d,N(0,2,4),N(0,5,8),PI/2,{osso:'cab',tipo:7,cor:'#080605'});
   fio([[s*.050,.112,.738,.0105],[s*.054,.132,.733,.0080],[s*.061,.156,.722,.0008]],N(1,3,6),N(3,5,8),{osso:'cab',tipo:5,cor:(x,y)=>miG(AR,'#f6e6bd',ss(.12,.15,y)),ref:[1,0,0]});
   if(nv){fio([[s*.020,.074,.835,.0052],[s*.021,.060,.841,.0040],[s*.021,.046,.836,.0004]],N(0,3,6),N(0,4,7),{osso:'cab',tipo:5,cor:'#fffaf0',ref:[1,0,0]});esf([s*.013,.0905,.868],[.0032,.0028,.0024],[s*.5,.3,1],2,5,PI/2,{osso:'cab',tipo:7,cor:'#1a0f08'})}}
  // língua em forquilha
  fio([[0,.064,.79,.0050],[0,.064,.90,.0042],[0,.066,.925,.0034]],2,N(3,4,6),{osso:'lin',tipo:6,cor:'#2a1418',ref:[1,0,0]});for(const s of LADO)fio([[0,.066,.918,.0034],[s*.010,.067,.945,.0024],[s*.020,.070,.970,.0004]],N(1,2,3),N(3,3,5),{osso:'lin',tipo:6,cor:'#2a1418',ref:[0,1,0]});
  // o monte de areia que a cobre: só os olhos e os chifres ficam de fora
  sup((u,a)=>{const t=a*2*PI,q=1+.10*sin(t*2+.6)+.05*sin(t*5+2),r=u*q,X=-.13+cos(t)*.50*r,Z_=-.02+sin(t)*.74*r,o=.72+.28*sin(X*11+Z_*4)*cos(Z_*9-X*3);return[X,.135*pow(max(0,1-u*u),1.2)*o-.014*u,Z_]},N(3,5,14),N(9,14,34),{osso:'mon',cen:[-.13,-.6,0],eixo:()=>[-.13,-.6,0],tipo:0,cor:(x,y,z,u)=>miG('#efdcae','#dcc48e',ruido(x*7+5,z*7)*.8+.2*u)});return}
 const R1='#8a3142',R2='#5c2031',R3='#b15e68',V2='#f3cfbd',pint=(x,y,z)=>{const a=rui(x,y,z,2.4),b=rui(x+7,y*1.3,z+3,6.5);return miG(miG(R1,R2,ss(.30,.75,a)*.9),R3,ss(.45,.85,b)*.55)};
 if(k==9){// tentáculo: grosso embaixo, ponta enrolada, duas fileiras de ventosas na face de dentro (z)
  const T_=[[0,-1.3,0,.44],[0,-.2,0,.405],[0,.6,0,.345],[0,1.4,0,.272],[0,2.2,0,.205],[0,3.0,0,.140],[0,3.65,.01,.090],[0,4.05,.05,.058],[0,4.30,.13,.036],[0,4.40,.24,.018],[0,4.36,.31,.002]],os=(x,y)=>{const i=clamp(floor(y/.62),0,6),q=y/.62-i;return y<0?['s0']:i?['s'+i,'s'+(i-1),ss(.35,0,q)*.5]:['s0']},
   rr_=y=>{let i=0;while(i<T_.length-2&&y>T_[i+1][1])i++;const a=T_[i],b=T_[i+1];return lerp(a[3],b[3],clamp((y-a[1])/(b[1]-a[1]),0,1))};
  fio(T_,N(13,22,46),N(7,10,16),{tipo:10,ref:[0,0,1],ac:.94,osso:os,cor:(x,y,z,u,a,n)=>{const c=miG(pint(x,y,z),V2,ss(.30,.68,n[2]));return miG(c,R2,gs(n[2],0,[.22,0],[.16,1])*.45)},sb:(x,y)=>.72+.28*ss(-.1,.9,y),des:nv>1?((u,A)=>.035*sin(u*150)*max(0,-sin(A*2*PI))+.05*max(0,sin(A*2*PI))*sin(u*95)*.3):null});
  const q=N(7,11,19);for(let i=0;i<q;i++){const f=i/(q-1),y=.42+3.35*pow(f,.86);for(const s of LADO){const Y=y+(s>0?0:N(.2,.13,.075)),r=rr_(Y),e=r*.36,x=s*r*.40,z=r*.84,b=(X,_)=>os(X,Y);if(!nv){esf([x,Y,z],[e,e,e*.5],[0,0,1],1,5,PI/2,{osso:b,tipo:10,cor:'#ffe6da'});continue}
    // copo: parede, beirada e fundo escuro
    fio([[x,Y,z-e*.3,e*.66],[x*1.04,Y,z+e*.30,e*.92],[x*1.05,Y,z+e*.48,e*.88],[x*1.05,Y,z+e*.44,e*.62],[x*1.03,Y,z+e*.12,e*.36],[x*1.03,Y,z+e*.08,e*.01]],N(0,4,5),N(0,7,9),{osso:b,tipo:10,ref:[0,1,0],cor:(X,y_,z_,u)=>miG('#ffe9dd','#b8707a',ss(.58,.86,u))})}}
  if(nv>1)for(let i=0;i<26;i++){const y=-.1+3.6*hash(i,3),t=PI*(1.12+.76*hash(i,8)),r=rr_(y),p=[cos(t)*r*.95,y,sin(t)*r*.90],e=r*(.10+.10*hash(i,5));esf(p,[e,e*.9,e],unG([p[0],0,p[2]]),3,6,PI/2,{osso:os,tipo:10,cor:miG(R3,R2,hash(i,1)*.7)})}return}
 // cabeça: o manto atrás, os olhos em cima de dois morros e o começo dos braços; do pescoço para baixo fica dentro d'água
 const M_=[[.02,.98,.05,.05],[.20,.86,.42,.36],[.33,.58,.66,.52],[.40,.24,.74,.58],[.42,-.08,.70,.56],[.50,-.42,.86,.68],[.58,-.84,.97,.76],[.57,-1.24,.84,.66],[.49,-1.56,.52,.44],[.42,-1.74,.05,.05]];
 tub(M_,N(9,15,38),N(9,14,28),{osso:'corpo',tipo:10,cor:(x,y,z,u,a,n)=>miG(pint(x,y,z),miG(R3,V2,.4),ss(.1,-.7,n[1])*.6),sb:(x,y)=>.70+.30*ss(.1,.7,y),des:nv?((x,y,z,u,c,S)=>.030*sin(z*9+x*5)*sin(x*8-z*3)+(nv>1?.012*sin(x*31)*sin(z*29+y*20):0)):null});
 for(const s of LADO){esf([s*.47,.76,.30],[.30,.28,.32],unG([s*.5,.7,.3]),N(3,5,12),N(7,10,18),PI*.62,{osso:'corpo',tipo:10,cor:(x,y,z)=>pint(x,y,z)});
  olho('corpo',[s*.585,.865,.435],N(.185,.180,.175),[s*.60,.18,.78],{iris:'#f2b632',palp:[nv>1?'#6a2234':R2,10],fe:1,gi:.35,ab:.03});if(nv)for(let i=0;i<N(0,2,4);i++){const x=s*(.36+i*.10),z=.30-i*.10;fio([[x,.98-i*.03,z,.055],[x*1.05,1.07-i*.02,z-.02,.036],[x*1.12,1.18-i*.05,z-.06,.003]],N(0,3,7),N(0,5,9),{osso:'corpo',tipo:10,cor:(X,y)=>miG(R1,R3,ss(1.0,1.15,y)),ref:[1,0,0]})}
  // sifão de um lado e três braços que mergulham
  for(const[a,l,e]of[[.15,1.05,.21],[-.75,1.25,.23],[1.05,.62,.17]]){const cx=s*cos(a),cz=sin(a),p=(d,y,r)=>[s*.34+cx*d,y,.24+cz*d,r];fio([p(.05,.20,e*1.15),p(.45*l,.44,e),p(.85*l,.46,e*.82),p(1.20*l,.24,e*.64),p(1.48*l,-.12,e*.46),p(1.66*l,-.55,e*.30)],N(5,8,14),N(5,8,11),{osso:s>0?'bE':'bD',tipo:10,ref:[0,1,0],cor:(x,y,z,u,A,n)=>miG(pint(x,y,z),V2,ss(-.35,-.75,n[1])*.85)})}}
 if(nv){fio([[.62,.36,-.30,.15],[.80,.44,-.18,.13],[.92,.50,-.04,.115],[.95,.51,-.01,.085],[.86,.47,-.10,.05]],N(0,5,12),N(0,7,14),{osso:'corpo',tipo:10,ref:[0,1,0],cor:(x,y,z,u)=>miG(miG(R1,R3,.4),'#1c090f',ss(.72,.92,u))});
  for(let i=0;i<N(0,12,42);i++){const z=.1-1.55*hash(i,2),t=PI*(.08+.84*hash(i,6)),[p,n]=naPele(M_.slice(3).map(r=>[r[0],-r[1],r[2],r[3]]),-z,t),q=[p[0],p[1],z],e=.018+.030*hash(i,9);esf(q,[e,e*1.1,e],n,N(0,2,3),N(0,5,6),PI/2,{osso:'corpo',tipo:10,cor:miG(R3,R2,hash(i,4)*.8)})}}})}
function*moldeBP(k,nv){if(k==11)return GBI[110+nv]=GBI[30+nv]||(yield*moldeBP(3,nv));if(k>5)return GBI[k*10+nv]=yield*feraP(k,nv);const ch=k*10+nv;const[a,a2,bo,ba,pa,pi,po]=CB[k],rei=k==3,brs=k==2,gel=k==1;
 return GBI[ch]=yield*carneP(OSSOB,nv,({sup,tub,fio,folha,esf,duro,olho,Z})=>{
  const pw=(v,q)=>Math.sign(v)*pow(abs(v),q),gs=(x,z,cx,cz,rx,rz)=>Math.exp(-(((x-cx)/rx)**2)-(((z-cz)/rz)**2)),sal=(x,z)=>ruido(x*9+k*7,z*9+3),
   // u: do meio da barriga (0) até a borda (.40) e dela até o meio das costas (1); a: volta, com 0 na frente
   casco=(u,A,e=1,yy=0)=>{const t=A*2*PI,sn=sin(t),cs=cos(t),bx=u<.40,r=bx?pow(u/.40,.8):pow(max(0,1-(u-.40)/.60),.85),be=ss(.30,.40,u)*ss(.52,.40,u),de=nv?be*.045*pow(abs(sin(t*9)),.7)*ss(.35,.62,abs(sn))*ss(-.45,-.05,cs):0,X=(.69+de)*pw(sn,.86)*(1-.16*ss(-.1,-1,cs)),Zz=(cs>0?.505+de*.6:.455)*pw(cs,.92),x=X*r*e,z=(Zz*r-.012*(1-r))*e,b=abs(x);
    let y=bx?.275+.225*pow(r,2.6):.505+.318*pow(max(0,1-pow(r,2.3)),.74);if(!bx&&nv){const w=ss(1,.8,r);y+=w*(.022*gs(b,z,0,.13,.15,.13)+.020*gs(b,z,0,-.19,.13,.13)+.026*gs(b,z,.34,-.03,.13,.22)-.028*gs(b-.19-.10*max(0,z)*2.2+.12*max(0,-z),0,0,0,.032,1)*ss(-.33,-.2,z)*ss(.40,.26,z)-.016*gs(b,z,.10,-.035,.12,.028))}return[x,.45+(y-.45)*e+yy,z]},
   alt_=(x,z)=>.505+.318*pow(max(0,1-pow(hypot(x/.69,z/.47),2.3)),.74),corC=(x,y,z,u)=>{if(u<.32)return ba;const s=sal(x,z);if(u<.40)return miG(ba,bo,ss(.32,.38,u));let c=miG(bo,a,ss(.41,.50,u));if(gel)return miG(c,miG('#d9f0fa','#ffffff',s),ss(.52,.66,u+s*.12-.06));c=miG(c,a2,ss(.55,.95,u)*.55+ss(.55,.72,s)*.40*ss(.45,.6,u));return miG(c,bo,ss(.40,.22,s)*.30*ss(.45,.6,u))};
  if(brs){// brasa: a lava por dentro e as placas da casca por cima, com o vão entre elas
   sup((u,A)=>casco(u,A,.968),Z(6,9,16),Z(12,18,34),{osso:'corpo',eixo:()=>[0,.5,0],cor:(x,y,z,u)=>u<.36?'#c9441a':miG('#ff6a1a','#ffb03a',ruido(x*8+5,z*8)),g:(x,y,z,u)=>u<.36?.6:1.05});
   const F=[.345,.44,.56,.70,.845],n=12;for(let i=0;i<4;i++)for(let j=0;j<n;j++){const d=i%2*.5;sup((u,A)=>casco(lerp(F[i]+.010,F[i+1]-.010,u),(j+d+lerp(.05,.95,A))/n+(.012*sin(i*3+j*2.1+u*5)),1,.012*sin(min(1,max(0,u))*PI)*sin(min(1,max(0,A))*PI)),Z(1,2,4),Z(1,2,4),{osso:'corpo',cen:[0,.45,0],cor:i?((i+j)%2?a:a2):bo,sb:nv?((x,y,z,u,A)=>.72+.5*sin(u*PI)*sin(A*PI)):1})}
   esf([0,.812,-.04],[.21,.03,.17],[0,1,0],Z(1,2,4),Z(8,10,18),PI/2,{osso:'corpo',cor:a2})}
  else sup(casco,Z(8,14,38),Z(16,26,72),{osso:'corpo',eixo:()=>[0,.5,0],cor:corC});
  // dentes da borda
  for(const s of LADO)for(let i=0;i<Z(3,5,6);i++){const t=lerp(.72,1.50,i/(Z(3,5,6)-1)),c=casco(.405,s>0?t/(2*PI):1-t/(2*PI)),n=unG([sin(t)*s*1.1,.10,cos(t)*1.0+.15]),l=.105+.02*sin(i*2);fio([[...suG(c,n,-.03),.036],[...suG(c,n,l*.45),.021],[...suG(c,n,l),.0012]],Z(1,2,5),Z(4,5,8),{osso:'corpo',ref:[0,1,0],ac:.75,cor:brs?'#ff8a2b':gel?'#f2fbff':miG(bo,po,.25),g:brs?.8:0})}
  // boca: duas placas que se fecham, e as antenas
  for(const s of LADO){esf([s*.058,.428,.430],[.060,.085,.045],[0,-.35,1],Z(1,3,6),Z(5,8,14),PI*.5,{osso:'corpo',cor:(x,y)=>miG(miG(pa,bo,.4),ba,ss(.42,.36,y)*.5),sb:.8});if(nv){fio([[s*.10,.515,.485,.017],[s*.13,.55,.57,.012],[s*.19,.575,.66,.007],[s*.28,.565,.735,.0015]],Z(0,6,12),Z(0,4,7),{osso:'corpo',ref:[1,0,0],cor:pa});fio([[s*.05,.515,.49,.014],[s*.055,.545,.545,.010],[s*.06,.59,.575,.003]],Z(0,3,6),Z(0,4,6),{osso:'corpo',ref:[1,0,0],cor:pa})}}esf([0,.40,.44],[.10,.05,.04],[0,0,1],1,Z(6,8,12),PI/2,{osso:'corpo',cor:'#3a1410'});
  duro('corpo',[...(k==0&&nv<1?[P(con(.07,.07,5),'#f3e3c8',[.27,alt_(.27,-.16)+.012,-.16],[-.2,.4,-.3])]:[]),
   ...(gel?[[.2,.82,-.14,.13,.52,-.25,-.35],[-.06,.84,-.18,.16,.7,-.3,.08],[-.32,.76,-.1,.11,.42,-.2,.55],[.03,.8,.1,.08,.26,.25,-.1],[.42,.68,.02,.08,.28,0,-.75],...(nv?[[-.18,.80,.06,.06,.20,.1,.35],[.12,.80,-.30,.07,.26,-.55,-.15],[-.2,.77,-.28,.06,.22,-.5,.4]]:[])].map(([x,y,z,r,h,u,w],i)=>P(con(r,h,nv?6:5),i%2?'#bfe6f7':'#e6f7ff',[x-sin(w)*h*.4,y+h*.36,z+sin(u)*h*.4],[u,i,w],1,.06,{g:.3,b:[y,y+h*.8,'#7fc0e0']})):[]),
   ...(brs?[[.24,.8,-.2,.12],[-.22,.81,-.16,.14],[.02,.84,.08,.1]].flatMap(([x,y,z,r])=>[P(con(r,r*1.5,Z(5,8,12)),'#2c2428',[x,y+.03,z]),P(new T.CircleGeometry(r*.5,Z(5,8,12)).rotateX(-PI/2),'#ffc04a',[x,y+r*.52,z],[0,0,0],1,0,{g:1.6}),P(new T.CylinderGeometry(r*.42,r*.6,r*.5,Z(5,8,12),1,true),'#2c2428',[x,y+r*.36,z])]):[]),
   ...(rei?[P(tubo(.3,.27,.15,Z(10,16,30)),'#ffcf4a',[0,.9,-.04],[0,0,0],1,.04,{g:.12}),P(tubo(.262,.29,.15,Z(10,16,30)).scale(-1,1,1),'#b9811f',[0,.9,-.04]),P(tubo(.305,.3,.04,Z(10,16,30)),'#e39a24',[0,.845,-.04]),...(nv?[P(new T.TorusGeometry(.297,.013,Z(3,4,6),Z(10,18,34)),'#ffe08a',[0,.972,-.04],[PI/2,0,0],1,.02,{g:.15})]:[]),...[0,1,2,3,4].flatMap(i=>{const t=i*1.257+PI/2;return[P(con(.085,.24,Z(4,4,8)),'#ffd35c',[cos(t)*.28,1.07,sin(t)*.28-.04],[sin(t)*.12,-t,-cos(t)*.12],1,.04,{g:.12}),P(new T.OctahedronGeometry(.045,nv>1?1:0),['#ff4a5a','#4fd8d0','#7ad15a','#b98cff','#4fa8ff'][i],[cos(t)*.31,.93,sin(t)*.31-.04],[0,-t,0],[1,1.3,1],0,{g:.5}),P(ico3(.035,nv?1:0),'#fff6e6',[cos(t)*.285,1.2,sin(t)*.285-.04],[0,0,0],1,0,{g:.2})]}),...LADO.flatMap(s=>[.75,-.55].map(t=>P(ico3(.05,nv?1:0),'#fff3f7',[s*.60*cos(t),alt_(.60*cos(t),.42*sin(t))+.012,.42*sin(t)])))]:[]),P(cub(.01,.01,.01),bo,[0,.45,0])],gel||rei?5:0);
  if(k==0&&nv)for(const[x,z,r]of[[.27,-.17,.062],[.36,-.10,.045],[-.30,-.20,.055],[-.22,-.27,.04]]){const y=alt_(x,z)-.012;fio([[x,y,z,r],[x*1.02,y+r*.55,z*1.02,r*.72],[x*1.04,y+r*.95,z*1.04,r*.42],[x*1.04,y+r*.80,z*1.04,r*.24]],Z(0,3,8),Z(0,7,16),{osso:'corpo',ref:[1,0,0],des:nv>1?((u,A)=>.10*abs(sin(A*PI*7))*(1-u)):null,cor:(X,y_,z_,u)=>miG('#d8c3a0','#5a4634',ss(.86,1,u))})}
  // olhos em hastes: globo escuro e molhado, com a pálpebra da casca
  for(const s of LADO){const o='o'+(s>0?'E':'D'),x=s*.17;fio([[x*.94,.72,.31,.062],[x,.80,.34,.048],[x*1.03,.88,.35,.044],[x*1.05,.94,.355,.058]],Z(2,4,8),Z(5,8,13),{osso:o,ref:[1,0,0],cor:(X,y)=>miG(pa,a,ss(.76,.92,y))});
   const c=[x*1.06,1.0,.365],d=[s*.30,.02,.95];olho(o,c,.108,d,{iris:brs?'#ffb02a':gel?'#3f9fdc':rei?'#ffcf4a':'#7a4a24',palp:[rei?bo:a,0],ab:.03,gi:brs?1.1:gel?.25:0});if(!nv)esf(c,[.125,.125,.125],[0,1,-.62],2,6,PI*.46,{osso:o,cor:rei?bo:a})}
  // braço, punho e garra. A direita é maior. O dedo de cima é o que abre
  for(const s of LADO){const l=s>0?'E':'D',m=s>0?1:1.24,W=[s*.76,.42,.58],ry=-s*.2,cy=cos(ry),sy=sin(ry),em=([x,y,z])=>[W[0]+x*m*cy+z*m*sy,W[1]+y*m,W[2]-x*m*sy+z*m*cy],ct=(c,z)=>miG(c,po,ss(.50,.60,z)),gg=rei?.12:brs?.8:0,zl=p=>((p[0]-W[0])*sy+(p[2]-W[2])*cy)/m;
   fio([[s*.42,.45,.24,.05],[s*.54,.455,.34,.085],[s*.66,.445,.44,.092],[s*.745,.435,.515,.075]],Z(3,5,10),Z(5,8,14),{osso:'b'+l,ref:[0,1,0],cor:(x,y)=>miG(pa,a,ss(.42,.52,y)*.6)});esf([W[0],W[1]+.01,W[2]-.02],[.115*m,.115*m,.12*m],[s*.4,1,-.2],Z(4,6,12),Z(6,9,16),PI,{osso:'b'+l,cor:(x,y)=>miG(pa,pi,ss(.36,.48,y))});
   const cg=(x,y,z,u)=>{const q=zl([x,y,z]),b=(y-W[1])/m;let c=miG(miG(pi,ba,ss(-.02,-.17,b)*.55*(brs?.2:1)),a2,ss(.55,.75,sal(x*1.4+3,z*1.4+b*4))*.5);return ct(c,q)},gf=brs?((x,y,z)=>ss(.52,.62,zl([x,y,z]))*gg):(x,y,z)=>ss(.52,.62,zl([x,y,z]))*gg,
    gar=(L,nu,na,o)=>tub(L,nu,na,{em,osso:'b'+l,cor:cg,g:gg?gf:0,...o});
   gar([[.0,-.02,.012,.02],[.0,.02,.070,.085],[.006,.10,.116,.152],[.002,.205,.122,.176],[-.030,.30,.100,.130],[-.080,.40,.068,.078],[-.100,.50,.051,.056],[-.085,.60,.034,.037],[-.045,.68,.014,.015],[-.028,.705,.001,.001]],Z(7,12,26),Z(6,10,18),{});
   gar([[.055,.215,.022,.035],[.088,.25,.066,.070],[.140,.34,.066,.070],[.162,.44,.053,.058],[.142,.55,.037,.042],[.082,.65,.017,.020],[.040,.705,.001,.001]],Z(5,9,20),Z(5,8,16),{osso:'p'+l});
   // dentes por dentro da garra e espinhos em cima da mão
   if(nv)for(let i=0;i<Z(0,4,6);i++){const q=i/5,z=lerp(.36,.60,q),r=lerp(.022,.012,q);esf(em([0,lerp(.004,-.036,q),z]),[r*m,r*1.1*m,r*m],[0,1,0],Z(0,2,4),Z(0,5,8),PI*.6,{osso:'b'+l,cor:po,g:gg});esf(em([0,lerp(.078,.088,q),z+.015]),[r*m,r*1.1*m,r*m],[0,-1,0],Z(0,2,4),Z(0,5,8),PI*.6,{osso:'p'+l,cor:po,g:gg})}
   if(nv||rei)for(let i=0;i<Z(2,3,4);i++){const z=.06+i*.065,p=[s*.045*(i%2?1:-1),.13+.035*sin(i+1),z];fio([[...em(p),.024*m],[...em(suG(p,[0,.045,.012])),.013*m],[...em(suG(p,[0,.085,.03])),.001]],Z(1,2,4),Z(4,5,8),{osso:'b'+l,ref:[1,0,0],cor:miG(pi,po,.35),g:brs?.5:0})}
   if(brs)for(const q of[.10,.20])esf(em([s*.112,.02,q]),[.03*m,.011*m,.05*m],[s,0,0],Z(1,2,3),Z(5,7,10),PI/2,{osso:'b'+l,cor:'#ff7a22',g:1})}
  // quatro patas de cada lado: a coxa sobe até o joelho e a canela desce até o chão, em ponta
  for(const s of LADO)PATA.forEach(([z,g],i)=>{const q=i==3?.9:1,h=[s*.48,.42,z],dx=s*cos(g),dz=sin(g),em=([x,y,w])=>[h[0]+dx*w*q+dz*x,h[1]+y*q,h[2]+dz*w*q-dx*x],l=(s>0?'E':'D')+i,mb=(x,y,w)=>[ 'l'+l ];
   tub([[-.01,-.05,.025,.035],[.012,.02,.044,.056],[.070,.14,.050,.066],[.125,.27,.043,.053],[.158,.345,.038,.044],[.170,.385,.010,.014]],Z(3,5,12),Z(4,7,12),{em,osso:'l'+l,cor:(x,y,zz,u)=>miG(pa,a,ss(.2,.9,u)*.6),sb:.95});
   tub([[.178,.335,.012,.016],[.158,.372,.040,.046],[.118,.425,.036,.040],[.078,.462,.029,.032],[.040,.485,.034,.037],[-.055,.525,.029,.032],[-.145,.562,.021,.023],[-.178,.574,.024,.026],[-.215,.585,.020,.021],[-.33,.618,.011,.012],[-.425,.640,.0015,.0015]],Z(5,9,20),Z(4,6,11),{em,osso:'m'+l,cor:(x,y,zz,u)=>miG(miG(a,pa,.3),brs?'#ff8a2b':po,ss(.42,1,u)),g:brs?((x,y,zz,u)=>.45*ss(.4,.9,u)):0})})})}
const BI=new Map();
/* ───────── animais mansos: galinha, porco e cabra. O servidor manda onde estão; presos na jangada, o que chega é o lugar dentro dela ───────── */
const GD=new Map(),GG={},ova=(x,y,z,s=7,t=5)=>new T.SphereGeometry(1,s,t).scale(x,y,z),levando=()=>{for(const a of GD.values())if(a.jp===meuId)return a;return null};
/* carne: corpo de animal em superfícies lisas. Leve, Média, Alta e o modelo de longe saem da mesma forma, só muda em quantos pedaços ela é cortada (nv 0, 1 ou 2), então a troca não aparece.
   sup: superfície f(u, a). tub: tubo por anéis [y, z, meia largura, meia altura, quanto achata embaixo, x]. fio: tubo por pontos [x, y, z, raio]. folha: orelha ou pena [x, y, z, meia largura, concha]. esf: bola ou pedaço de bola
   tipo: 0 casca, 1 pena, 2 couro, 3 pelo, 4 penugem, 5 chifre, casco e bico, 6 crista, 7 olho, 8 escama da canela */
const hermG=L=>{const n=L.length,s=[0],E=L[0].length;for(let i=1;i<n;i++)s.push(s[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1],(L[i][2]-L[i-1][2])*.7)+1e-4);const m=(j,e)=>{const a=max(0,j-1),b=min(n-1,j+1);return(L[b][e]-L[a][e])/(s[b]-s[a])};
 // guarda cada conta: a mesma altura é pedida uma vez para cada ponto da volta
 const M=new Map();return w=>{let r=M.get(w);if(r)return r;const x=clamp(w,0,1)*(n-1),i=min(n-2,x|0),t=x-i,h=s[i+1]-s[i],t2=t*t,t3=t2*t;r=[];for(let e=0;e<E;e++)r.push((2*t3-3*t2+1)*L[i][e]+(t3-2*t2+t)*h*m(i,e)+(3*t2-2*t3)*L[i+1][e]+(t3-t2)*h*m(i+1,e));M.set(w,r);return r}};
const kLin=new Map(),corG=h=>{if(h.length<5)return h;let k=kLin.get(h);if(!k)kLin.set(h,k=new T.Color(h).toArray());return k},miG=(a,b,k)=>{a=corG(a);b=corG(b);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)]},unG=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},crG=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],suG=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
/* capim, flor e samambaia em três versões. Cada lâmina sai fina do chão, engorda, dobra com o próprio peso e termina em ponta; a base é escura e a ponta pega luz. De longe (L), as mesmas lâminas com menos dobras e um pouco mais largas: a troca não aparece.
   aG maior que meio: a cor sorteada da moita não pinta esta parte (caule e miolo da flor) */
{const mon=()=>{const p=[],n=[],c=[],g=[];return{p,n,c,g,tri(A,B,C){for(const q of[A,B,C]){p.push(...q[0]);n.push(...q[1]);c.push(...q[2]);g.push(q[3]||0)}},fim(){const o=new T.BufferGeometry();for(const[k,a,s]of[['position',p,3],['normal',n,3],['color',c,3],['aG',g,1]])o.setAttribute(k,new T.Float32BufferAttribute(a,s));o.computeBoundingSphere();return o}}},
 // lâmina: base (x, z), rumo a, altura h, meia largura w, d: quanto a ponta cai para o lado, s: pedaços
 lamina=(M,x,z,a,h,w,d,s,tom,al=1)=>{const ca=cos(a),sa=sin(a),pt=t=>{const f=d*pow(t,1.9),y=h*(t-.34*d/h*t*t*t*.9);return[x+ca*f,-.04+y,z+sa*f]},L=t=>w*al*(t<.28?lerp(.62,1,t/.28):pow(max(0,1-(t-.28)/.72),.72)),cor=t=>{const k=lerp(.50,1.14,ss(0,.85,t));return[k*lerp(.92,1.06,t)*tom,k*tom,k*lerp(1,.80,t)*tom]},nr=e=>{const v=[-ca*.28-sa*e*.35,1,-sa*.28+ca*e*.35];return unG(v)};let b=null;
  for(let i=0;i<=s;i++){const t=i/s,P_=pt(t),l=i==s?0:L(t),A=[[P_[0]-sa*l,P_[1],P_[2]+ca*l],nr(1),cor(t)],B=[[P_[0]+sa*l,P_[1],P_[2]-ca*l],nr(-1),cor(t)];if(b){M.tri(b[0],b[1],B);if(i<s)M.tri(b[0],B,A)}b=[A,B]}},
 moita=(nl,s,al,sm=3)=>{const M=mon(),k=sorteio(991);for(let i=0;i<14;i++){const g=k()*6.283,r=.05+.34*Math.sqrt(k()),a=g+(k()-.5)*1.5,alta=i%14<5,h=(alta?.52:.26)+k()*.24,w=.021+k()*.012,d=h*(.22+k()*.55),tom=.84+k()*.3,e=k();if(i>=nl)continue;lamina(M,cos(g)*r,sin(g)*r,a,h,w,d,s,tom,al)}
  return M};
 G.capimB=moita(10,1,1.75).fim();G.capim=moita(12,3,1.12).fim();G.capimL=moita(12,1,1.5).fim();
 // Alta: mais lâminas e duas hastes com espiga
 const espiga=(M,x,z,a,h,d,s)=>{const ca=cos(a),sa=sin(a),pt=t=>[x+ca*d*t*t,-.04+h*t,z+sa*d*t*t];for(let i=0;i<s;i++){const A=pt(i/s*.8),B=pt((i+1)/s*.8),w=.006,k=lerp(.5,.95,i/s),c=[k*1.05,k,k*.72];M.tri([[A[0]-sa*w,A[1],A[2]+ca*w],[0,1,0],c],[[A[0]+sa*w,A[1],A[2]-ca*w],[0,1,0],c],[[B[0],B[1],B[2]],[0,1,0],c])}
  for(let i=0;i<7;i++){const t=.72+i*.042,P_=pt(t),q=i*2.4,l=.030*(1-i*.09),e=[P_[0]+cos(q)*l*.8,P_[1]+l*1.5,P_[2]+sin(q)*l*.8],c=[1.28,1.10,.62],c2=[.88,.76,.40];M.tri([[P_[0]-sin(q)*.009,P_[1],P_[2]+cos(q)*.009],[cos(q)*.5,.8,sin(q)*.5],c2],[[P_[0]+sin(q)*.009,P_[1],P_[2]-cos(q)*.009],[cos(q)*.5,.8,sin(q)*.5],c2],[e,[cos(q)*.5,.8,sin(q)*.5],c])}};
 {const M=moita(14,5,1);espiga(M,.06,-.05,.7,.88,.20,4);espiga(M,-.11,.09,3.6,.76,.26,4);G.capimA=M.fim();G.capimLA=moita(11,2,1.3).fim();G.capimX=G.capimL}
 // flor: caule curvo, duas folhas, pétalas em concha e miolo
 const flor=(n,sp,cau,fol,mi)=>{const M=mon(),C=.42,cx=t=>.035*sin(t*2.6),tr=(a,b,c,k,q)=>M.tri([a,[0,1,0],k,q],[b,[0,1,0],k,q],[c,[0,1,0],k,q]);
  for(let i=0;i<cau;i++){const t0=i/cau,t1=(i+1)/cau;for(const[e,f]of[[0,1],[2.1,3.1],[4.2,5.2]].slice(0,cau>1?3:2)){const w=.011,p=(t,a)=>[[cx(t)+cos(a)*w,C*t-.03,sin(a)*w],[cos(a)*.7,.7,sin(a)*.7],miG('#2f6d2c','#6fb84e',t),1];M.tri(p(t0,e),p(t0,f),p(t1,e));M.tri(p(t0,f),p(t1,f),p(t1,e))}}
  for(let i=0;i<fol;i++){const a=1+i*2.7,y=.08+i*.07,ca=cos(a),sa=sin(a),l=.15,k=corG('#5fae46'),k2=corG('#2f7a34'),q=[[cx(.3),y,0],[ca*l*.5-sa*.028,y+.055,sa*l*.5+ca*.028],[ca*l*.5+sa*.028,y+.055,sa*l*.5-ca*.028],[ca*l,y+.035,sa*l]],N=[ca*-.3,1,sa*-.3];M.tri([q[0],N,k2,1],[q[1],N,k,1],[q[2],N,k,1]);M.tri([q[1],N,k,1],[q[3],N,k,1],[q[2],N,k,1])}
  const X=cx(1),Y=C-.02;for(const[m,r,y0,y1]of n>5?[[n,.145,.012,.050],[n,.110,.022,.085]]:[[n,.145,.012,.055]])for(let i=0;i<m;i++){const a=(i+(r<.12?.5:0))*2*PI/m,L=[];for(let j=0;j<=sp;j++){const t=j/sp,w=r*(n>5?.27:.40)*(sp>1?pow(sin(PI*min(1,.18+t*.70)),.8):.9)*(j==sp?sp>1?.45:0:j?1:sp>1?.35:1.35),R_=.02+(r-.02)*t,y=Y+lerp(y0,y1,sin(t*1.9));L.push([[X+cos(a)*R_-sin(a)*w,y,sin(a)*R_+cos(a)*w],[X+cos(a)*R_+sin(a)*w,y,sin(a)*R_-cos(a)*w],lerp(.74,1.04,t)])}
   for(let j=0;j<sp;j++){const[A,B,k]=L[j],[D,E,q]=L[j+1],N=unG([-cos(a)*.4,1,-sin(a)*.4]),c=[k,k*.98,k*.98],e=[q,q,q];M.tri([A,N,c],[B,N,c],[E,N,e]);M.tri([A,N,c],[E,N,e],[D,N,e])}}
  for(let i=0;i<mi;i++){const a=i/mi*2*PI,b=(i+1)/mi*2*PI,k=corG('#ffc23a'),k2=corG('#d9861c');M.tri([[X,Y+.050,0],[0,1,0],k,1],[[X+cos(b)*.036,Y+.018,sin(b)*.036],[cos(b),.6,sin(b)],k2,1],[[X+cos(a)*.036,Y+.018,sin(a)*.036],[cos(a),.6,sin(a)],k2,1])}return M.fim()};
 G.florB=flor(5,1,1,0,4);G.flor=flor(5,2,2,2,6);G.florA=flor(8,4,4,2,10);
 // samambaia: folhas que sobem e caem em arco, com as folhinhas dos dois lados diminuindo até a ponta
 const sam=(nf,pa,tri2)=>{const M=mon(),k=sorteio(77);for(let i=0;i<nf;i++){const a=i*2.39996+k()*.3,ca=cos(a),sa=sin(a),l=.66+k()*.24,h=.40+k()*.16,pt=t=>[ca*l*(t*1.02),h*sin(min(1,t*1.02)*PI*.86)*1.02+.015,sa*l*(t*1.02)],tom=.86+k()*.28,cor=t=>miG('#1f5a30',i%2?'#58a848':'#74bd52',ss(-.1,.75,t)).map(w=>w*tom),N=t=>unG([ca*(t-.45)*.7,1,sa*(t-.45)*.7]);
   for(let j=0;j<(tri2?4:2);j++){const s=tri2?4:2,A=pt(j/s),B=pt((j+1)/s),w=.010*(1-j/s*.7),c=miG('#3a5a24','#7a8a3c',j/s);M.tri([[A[0]-sa*w,A[1],A[2]+ca*w],[0,1,0],c],[[A[0]+sa*w,A[1],A[2]-ca*w],[0,1,0],c],[B,[0,1,0],c])}
   for(let j=0;j<pa;j++){const t=.14+.84*j/pa,e=.84/pa*(tri2?.62:.95),P_=pt(t),Q=pt(min(1,t+e)),L_=.24*pow(sin(PI*min(1,.16+t*.80)),.9)*(1-t*.25);for(const s of[1,-1]){const dx=-sa*s,dz=ca*s,T_=[Q[0]+dx*L_+ca*.05,Q[1]-L_*.22,Q[2]+dz*L_+sa*.05],c0=cor(t*.7),c1=cor(t+.25),n0=N(t);if(tri2){const m=[(P_[0]+Q[0])/2+dx*L_*.5+ca*.03,(P_[1]+Q[1])/2+.012,(P_[2]+Q[2])/2+dz*L_*.5+sa*.03],u=[Q[0]+dx*L_*.45+ca*.035,Q[1]-.006,Q[2]+dz*L_*.45+sa*.035],w=[P_[0]+dx*L_*.45-ca*.0,P_[1]-.012,P_[2]+dz*L_*.45];M.tri([P_,n0,c0],[w,n0,c1],[u,n0,c1]);M.tri([P_,n0,c0],[u,n0,c1],[Q,n0,c0]);M.tri([w,n0,c1],[T_,n0,c1],[u,n0,c1])}else M.tri([P_,n0,c0],[T_,n0,c1],[Q,n0,c0])}}}return M.fim()};
 G.samambaiaB=sam(6,4,false);G.samambaia=sam(7,6,false);G.samambaiaA=sam(10,10,true);G.samambaiaL=G.samambaiaX=sam(8,5,false)}
// faz a conta inteira de uma vez. Durante o jogo, a mesma função geradora entra na fila de prepara() e é montada aos poucos
function tudo(g){for(;;){const r=g.next();if(r.done)return r.value}}
const carne=(O,nv,faz)=>tudo(carneP(O,nv,faz));
function*carneP(O,nv,faz){
 const N=Object.keys(O),I=Object.fromEntries(N.map((k,i)=>[k,i])),D=[[],[],[],[],[],[],[],[]],ix=[];
 const poe=(p,n,k,s,w,t,u,g)=>{D[0].push(...p);D[1].push(...n);D[2].push(min(1,k[0]*s),min(1,k[1]*s),min(1,k[2]*s));D[3].push(g);const q=w[2]||0;D[4].push(I[w[0]],I[w[1]]??0,0,0);D[5].push(1-q,q,0,0);D[6].push(t);D[7].push(u[0],u[1]);return D[3].length-1};
 // a receita só anota o que fazer; as superfícies são cortadas depois, uma fileira por passo
 const PF=[],sup=(...a)=>{PF.push(()=>supP(...a))},supP=function*(f,nu,na,{cor='#ffffff',osso='raiz',tipo=0,duas=0,dentro=null,sb=1,nb=null,eixo=null,g=0,pen=0,inv=0,cen=null,man=null,em=null,de=0,ate=1,fura=null}={}){
  if(em){const f0=f,x0=eixo;f=(u,a)=>em(f0(u,a));if(x0)eixo=u=>em(x0(u))}const e=.004,V_=[],H=[],per=[],com=[0],ei=eixo||(u=>f(u,.5));for(let i=0;i<=nu;i++){const u=i/nu;let l=0,o=f(u,0);for(let j=1;j<=8;j++){const q=f(u,j/8);l+=hypot(q[0]-o[0],q[1]-o[1],q[2]-o[2]);o=q}per.push(max(l,.02));if(i){const a=f(u,.5),b=f((i-1)/nu,.5);com.push(com[i-1]+hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])*(pen>1?pen*2/(per[i]+per[i-1]):1))}}
  if(inv)for(let i=0;i<=nu;i++)com[i]=-com[i];
  let so=0;for(let i=0;i<=nu;i++){yield;for(let j=0;j<=na;j++){const u=i/nu,a=lerp(de,ate,j/na),p=f(u,a),A=f(max(0,u-e),a),B=f(min(1,u+e),a),C=f(u,a-e),E=f(u,a+e);let n=crG([B[0]-A[0],B[1]-A[1],B[2]-A[2]],[E[0]-C[0],E[1]-C[1],E[2]-C[2]]),l=hypot(...n),x=null;const c=ei(u);if(l<1e-9){const v=suG(p,c,-1);if(eixo&&hypot(...v)>.004)x=unG(v);else{const w=u<.5?ei(.03):ei(.97);x=unG(suG(c,w,-1))}}else{n=n.map(v=>v/l);const o=cen||c;if(cen||eixo&&(nu<2||i>0&&i<nu))so+=n[0]*(p[0]-o[0])+n[1]*(p[1]-o[1])+n[2]*(p[2]-o[2])}V_.push([p,n,x,u,a,i])}}
  const sg=so<0?-1:1;for(const[p,n,x,u,a,i]of V_){if(!(H.length&31))yield;let m=x||n.map(v=>v*sg);if(nb){const q=nb(...p,u);if(q&&q[3]>0)m=unG([lerp(m[0],q[0],q[3]),lerp(m[1],q[1],q[3]),lerp(m[2],q[2],q[3])])}const k=corG(cor.call?cor(...p,u,a,m):cor),s=sb.call?sb(...p,u,a,m):sb,w=osso.call?osso(...p,u):[osso],U_=pen?[a*pen,com[i]]:[a*per[i],com[i]];H.push([poe(p,m,k,s,w,tipo-.4+(man?.8*clamp(man(...p),0,1):0),U_,g.call?g(...p,u,a):g),duas?poe(p,m.map(v=>-v),dentro?corG(dentro):k,s*(dentro?1:.86),w,(dentro?2:tipo)-.4,U_,g):0])}
  const tri=(a,b,c)=>{if(fura&&fura((V_[a][3]+V_[b][3]+V_[c][3])/3,(V_[a][4]+V_[b][4]+V_[c][4])/3))return;const[p,q,r]=[V_[a],V_[b],V_[c]].map(v=>v[0]),n=crG(suG(q,p,-1),suG(r,p,-1)),l=hypot(...n);if(l<1e-10)return;const o=H[a][0]*3,o2=H[b][0]*3,o3=H[c][0]*3,z=n[0]*(D[1][o]+D[1][o2]+D[1][o3])+n[1]*(D[1][o+1]+D[1][o2+1]+D[1][o3+1])+n[2]*(D[1][o+2]+D[1][o2+2]+D[1][o3+2]);if(z<0)[b,c]=[c,b];ix.push(H[a][0],H[b][0],H[c][0]);if(duas)ix.push(H[a][1],H[c][1],H[b][1])};
  for(let i=0;i<nu;i++){yield;for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+1,c=b+na+1,d=c-1;if((i+j)&1){tri(a,b,c);tri(a,c,d)}else{tri(a,b,d);tri(b,c,d)}}}};
 const cara=(...a)=>{PF.push(()=>caraP(...a))},caraP=(em,q,k,tipo,uv,g=0,sb=1,osso='raiz')=>{const P_=q.map(p=>em?em(p):p),c=em?em([0,0,0]):[0,0,0],n=unG(crG(suG(P_[1],P_[0],-1),suG(P_[3],P_[0],-1))),m=[0,1,2].map(i=>(P_[0][i]+P_[1][i]+P_[2][i]+P_[3][i])/4-c[i]),f=n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0,N_=f?n.map(v=>-v):n,k_=k.length==4&&k[0].length?k.map(corG):corG(k),v=P_.map((p,i)=>poe(p,N_,k_.length==4?k_[i]:k_,sb,[osso],tipo-.4,uv[i],g));ix.push(...(f?[v[0],v[2],v[1],v[0],v[3],v[2]]:[v[0],v[1],v[2],v[0],v[2],v[3]]))};
 const tub=(L,nu,na,o={})=>{const h=hermG(L.map(r=>[r[0],r[1],r[2],r[3],r[4]||0,r[5]||0])),q=o.q||1,pw=v=>q==1?v:Math.sign(v)*pow(abs(v),q);
  const f=(u,a)=>{const r=h(u),A=h(u-.004),B=h(u+.004),l=hypot(B[0]-A[0],B[1]-A[1])||1,ty=(B[0]-A[0])/l,tz=(B[1]-A[1])/l,t=(a-.25)*2*PI,C=pw(cos(t)),S=pw(sin(t))*(sin(t)<0?1-r[4]:1),rx=max(.0004,r[2]),ry=max(.0004,r[3]);let x=r[5]+C*rx,y=r[0]+S*ry*tz,z=r[1]-S*ry*ty;if(o.des){const d=o.des(x-r[5],y,z,u,C,S);x+=(x-r[5])*d;y+=(y-r[0])*d;z+=(z-r[1])*d}return[x,y,z]};
  sup(f,nu,na,{...o,eixo:u=>{const r=h(u);return[r[5],r[0],r[1]]}})};
 // perf: corpo pelo perfil, [costas y, costas z, barriga y, barriga z, meia largura]. Não vinca onde o pescoço sobe
 const perf=(L,nu,na,o={})=>{const h=hermG(L.map(r=>[(r[0]+r[2])/2,(r[1]+r[3])/2,r[4],(r[0]-r[2])/2,(r[1]-r[3])/2]));sup((u,a)=>{const r=h(u),t=(a-.25)*2*PI,S=sin(t);return[cos(t)*max(.0004,r[2]),r[0]+S*r[3],r[1]+S*r[4]]},nu,na,{...o,eixo:u=>{const r=h(u);return[0,r[0],r[1]]}})};
 const fio=(L,nu,na,o={})=>{const h=hermG(L),ref=o.ref||[0,0,1],ac=o.ac||1;sup((u,a)=>{const r=h(u),A=h(u-.004),B=h(u+.004),d=unG([B[0]-A[0],B[1]-A[1],B[2]-A[2]]),X=unG(crG(ref,d)),Y=crG(d,X),t=a*2*PI,q=max(.0004,r[3])*(o.des?1+o.des(u,a):1),c=cos(t)*q,s=sin(t)*q*ac;return[r[0]+X[0]*c+Y[0]*s,r[1]+X[1]*c+Y[1]*s,r[2]+X[2]*c+Y[2]*s]},nu,na,{...o,eixo:u=>h(u).slice(0,3)})};
 const folha=(L,la,nn,nu,na,o={})=>{const h=hermG(L);if(o.tipo==9)o={...o,pen:1};sup((u,a)=>{const r=h(u),s=(a-.5)*2,w=max(.0004,r[3])*s,c=(r[4]||0)*s*s;return[r[0]+la[0]*w+nn[0]*c,r[1]+la[1]*w+nn[1]*c,r[2]+la[2]*w+nn[2]*c]},nu,na,{duas:1,...o})};
 const esf=(c,r,ex,nu,na,at,o={})=>{const d=unG(ex),X=unG(crG(abs(d[1])>.9?[1,0,0]:[0,1,0],d)),Y=crG(d,X);sup((u,a)=>{const t=u*at,ct=cos(t),st=sin(t),p=cos(a*2*PI)*st,q=sin(a*2*PI)*st;return[0,1,2].map(i=>c[i]+(d[i]*ct+X[i]*p+Y[i]*q)*r[i])},nu,na,{...o,eixo:()=>c})};
 const duro=(...a)=>{PF.push(()=>duroP(...a))},duroP=(b,ps,tipo=0)=>{const g=junta(ps).attributes,p=g.position.array,n=g.normal.array,k=g.color.array;for(let i=0;i<p.length;i+=3)ix.push(poe([p[i],p[i+1],p[i+2]],[n[i],n[i+1],n[i+2]],[k[i],k[i+1],k[i+2]],1,[b],tipo-.4,[p[i]+p[i+2],p[i+1]],g.aG.array[i/3]))};
 // olho: bola, íris, pupila, brilho e pálpebra. fe: pupila deitada, de cabra
 const olho=(b,c,r,dir,{iris=null,palp,fe=0,cil=0,ab=0,gi=0})=>{const d=unG(dir),em=(k,x=0,y=0)=>{const la=unG(crG([0,1,0],d)),up=crG(d,la);return[0,1,2].map(i=>c[i]+(d[i]*Math.sqrt(max(0,1-x*x-y*y))+la[i]*x+up[i]*y)*r*k)};
  esf(c,[r,r,r],d,Z(3,5,10),Z(6,8,16),PI*.62,{osso:b,tipo:7,g:gi?((x,y,z,u)=>u>.26&&u<.52?gi:0):0,cor:(x,y,z,u)=>iris?(u<(nv?fe?0:.27:.1)?'#0d0908':u<.52?miG(iris,'#20140c',ss(.38,.52,u)):'#1d1310'):u<.4?'#120b09':'#2a1a14'});
  if(fe&&nv)esf(em(.90),[r*.52*abs(d[2])+r*.12,r*.17,r*.52*abs(d[0])+r*.12],d,Z(2,3,4),Z(6,8,12),PI/2,{osso:b,tipo:7,cor:'#0b0807'});
  esf(em(.95,-.30*Math.sign(d[0]||1),.36),[r*.2,r*.2,r*.2],d,Z(1,2,3),Z(3,5,8),PI/2,{osso:b,tipo:7,cor:'#ffffff',g:.5});
  // pálpebra de cima e bolsa de baixo
  const la=unG(crG([0,1,0],d)),up=crG(d,la);if(nv)esf(c,[r*1.2,r*1.2,r*1.2],suG(suG([0,0,0],up,1),d,-.55),Z(2,4,8),Z(5,8,16),PI*(.485-ab),{osso:b,tipo:nv>1?palp[1]:0,cor:palp[0],sb:.9});if(nv)esf(c,[r*1.17,r*1.17,r*1.17],suG(suG([0,0,0],up,-1),d,-.75),Z(2,3,6),Z(6,8,14),PI*(.43-ab),{osso:b,tipo:nv>1?palp[1]:0,cor:palp[0],sb:.8});
  if(cil&&nv>1)for(let i=-2;i<3;i++){const p=em(1.16,i*.28,.42),q=em(1.75,i*.42,.62);fio([[...p,r*.07],[...suG(p,suG(q,p,-1),.6),r*.06],[...q,r*.015]],2,3,{osso:b,cor:cil,ref:[.3,.2,1]})}};
 const Z=(l,m,a)=>nv>1?ceil(lerp(m,a,.36)):nv?ceil(lerp(l,m,.62)):l;   // l: Leve e de longe

 const NO={},nota=k=>{PF.push(()=>{NO[k]=[ix.length,D[3].length]})};faz({cara,sup,tub,perf,fio,folha,esf,duro,olho,nota,Z});for(const f of PF){yield;const g=f();if(g)yield*g}yield;
 const g=new T.BufferGeometry();for(const[i,k]of['position','normal','color'].entries()){g.setAttribute(k,new T.Float32BufferAttribute(D[i],3));yield}g.setAttribute('aG',new T.Float32BufferAttribute(D[3],1));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(D[4],4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(D[5],4));g.setAttribute('aPl',new T.Float32BufferAttribute(D[6],1));if(nv>1){g.setAttribute('aU',new T.Float32BufferAttribute(D[7],2))}g.setIndex(ix);g.boundingSphere=new T.Sphere(V(0,.5,0),2.6);return{O,N,g,NO}}
// três pelagens de cada um. galinha: branca, caipira e carijó · porco: rosa, malhado e preto de cinta branca · cabra: de cabeça marrom, parda e malhada
const CG=[[{c:'#fbf4e4',p:'#fffaf0',a:'#efe2c6',r:'#e6d6b2',t:'#cbb68c',l:'#f0a030'},{c:'#b4602d',p:'#e09a44',a:'#98491f',r:'#3b2a2c',t:'#241b1e',w:'#5b2a1b',v:'#7c3a1d',l:'#e2a53c'},{c:'#5c606a',p:'#d5d8da',a:'#6d717b',r:'#40444c',t:'#d5d8da',l:'#ecc24a',ca:1}],
 [{c:'#f3aaa1',b:'#fbc9bf',f:'#e88d86',m:'#e39a92',u:'#a65f5a'},{c:'#f3cfb6',b:'#f8dfca',f:'#dd9a8b',m:'#3c3234',u:'#4d3b39',ma:1},{c:'#3a343d',b:'#4a434c',f:'#94706f',m:'#f5e8dc',u:'#262026',ci:1}],
 [{c:'#f8f0df',b:'#fffaf0',h:'#9c5529',e:'#8a4822',l:'#efe3cc',u:'#4a3526'},{c:'#a97443',b:'#dcb788',h:'#8f5c32',e:'#7c4d29',l:'#3d2b23',u:'#2a1e1a',li:1},{c:'#f3eee4',b:'#fbf8f1',h:'#35333b',e:'#2b2930',l:'#ddd6c8',u:'#2b2930',ma:1}]];
// normal do corpo no ponto onde a perna nasce: apaga a emenda da perna com a barriga. T_: anéis do corpo; k(y): quanto vale
const colaG=(T_,k)=>(x,y,z)=>{const w=k(y);if(w<=0)return null;let i=0;while(i<T_.length-2&&z>T_[i+1][1])i++;const a=T_[i],b=T_[i+1],t=clamp((z-a[1])/((b[1]-a[1])||1),0,1),h=(b[1]-a[1])||1,X=lerp(a[2],b[2],t),R=lerp(a[3],b[3],t),d=y-lerp(a[0],b[0],t),n=unG([x/X**2,d/R**2,-(x*x*(b[2]-a[2])/X**3+d*(b[0]-a[0])/R**2+d*d*(b[3]-a[3])/R**3)/h]);return[...n,w]};
const ossosG=(o,L)=>{for(const[n,x,y,z,ky,kz,fy,fz,to]of L)for(const s of LADO){const m=n+(s>0?1:2);o[m]=[s*x,y,z,'raiz'];o[m+'b']=[s*x,ky,kz,m];o[m+'c']=[s*x,fy,fz,m+'b',to]}return o};
const OSSOG=[()=>ossosG({raiz:[0,0,0],corpo:[0,.3,0,'raiz'],cab:[0,.43,.12,'corpo'],ros:[0,.61,.2,'cab'],boc:[0,.625,.235,'ros'],aE:[.125,.42,.06,'corpo'],aD:[-.125,.42,.06,'corpo'],rb:[0,.455,-.2,'corpo']},[['f',.072,.27,.025,.166,-.014,.03,.014,.07]]),
 ()=>ossosG({raiz:[0,0,0],corpo:[0,.42,0,'raiz'],tr:[0,.46,-.05,'corpo'],cab:[0,.45,.27,'corpo'],boc:[0,.42,.46,'cab'],oE:[.098,.585,.37,'cab'],oD:[-.098,.585,.37,'cab'],rb:[0,.52,-.385,'tr']},[['f',.118,.34,.235,.17,.25,.075,.247,.30],['t',.118,.34,-.25,.18,-.30,.075,-.28,-.222]]),
 ()=>ossosG({raiz:[0,0,0],corpo:[0,.62,0,'raiz'],tr:[0,.68,-.05,'corpo'],cab:[0,.68,.29,'corpo'],ros:[0,.955,.47,'cab'],boc:[0,.93,.53,'ros'],oE:[.06,1.0,.475,'ros'],oD:[-.06,1.0,.475,'ros'],rb:[0,.735,-.42,'tr']},[['f',.105,.56,.235,.325,.262,.092,.248,.30],['t',.105,.58,-.27,.31,-.345,.092,-.31,-.255]])];
function moldeG(k,v=0,nv=0){const c=GG[k*100+v*10+nv];if(c)return c;FEZ.push('animal');return tudo(moldeGP(k,v,nv,0))}
function*moldeGP(k,v,nv,fi){const ch=k*100+v*10+nv+fi*5;const C=CG[k][v],O=OSSOG[k]();
 const br=(x,y,z,f,e)=>Math.exp(-(((y-f[0])/e[0])**2)-(((z-f[1])/e[1])**2));
 if(k==0)return GG[ch]=yield*carneP(O,nv,({sup,tub,perf,fio,folha,esf,duro,olho,Z})=>{
  const PE=[[.524,-.302,.516,-.304,.004],[.526,-.285,.488,-.296,.034],[.518,-.235,.415,-.255,.078],[.503,-.165,.318,-.185,.118],[.490,-.085,.236,-.095,.147],[.484,-.005,.190,.005,.162],[.486,.055,.190,.095,.158],[.500,.095,.232,.175,.138],[.528,.122,.305,.226,.114],[.565,.140,.395,.249,.090],[.600,.150,.480,.252,.071],[.632,.156,.545,.250,.0585],[.660,.163,.590,.250,.054],[.682,.176,.628,.250,.051],[.698,.198,.662,.244,.036],[.7035,.214,.690,.232,.016],[.7015,.222,.700,.224,.002]],L=PE.map(r=>[(r[0]+r[2])/2,(r[1]+r[3])/2,r[4],hypot(r[0]-r[2],r[1]-r[3])/2]),
   // meia largura do corpo em um ponto do lado: a asa encosta nele
   lado=(y,z)=>{let i=2;while(i<6&&z>L[i+1][1])i++;const a=L[i],b=L[i+1],t=clamp((z-a[1])/(b[1]-a[1]),0,1);return lerp(a[2],b[2],t)*Math.sqrt(max(.05,1-((y-lerp(a[0],b[0],t))/lerp(a[3],b[3],t))**2))};
  const rosto=(x,y,z)=>br(x,y,z,[.642,.238],[.026,.034])*ss(.024,.042,abs(x)),faixa=u=>.5+.5*sin(u*62),pel=(x,y,z,u,a,n)=>{let c=C.ca?miG(C.c,C.p,ss(.35,.65,faixa(u))*(y>.40?1:.75)):miG(C.c,C.p,ss(.40,.52,y+ (z-.17)*.5)*ss(-.02,.08,z));if(!C.ca)c=miG(c,C.r,ss(-.19,-.27,z)*.8);if(y<.30)c=miG(c,C.b||C.c,.3);const r=rosto(x,y,z);return r>.08?miG(c,'#d8433a',min(1,r*1.35)):c};
  const oss=(x,y,z)=>y>.585&&z>.12?['cab','ros',ss(.585,.625,y)]:z>.02?['corpo','cab',ss(.40,.55,y+(z-.17)*.35)]:['corpo'];
  perf(PE,Z(16,22,56),Z(10,14,30),{cor:pel,osso:oss,tipo:1,pen:30,inv:1,sb:(x,y,z)=>.86+.14*ss(.2,.34,y)});
  // rabo: dois planos de penas que se encontram em cima, com as de cobertura na base
  const nr=Z(3,5,6);for(const s of LADO)for(let i=0;i<nr;i++){const q=i/(nr-1),an=lerp(1.02,.42,q),l=lerp(.235,.20,q),x0=s*lerp(.006,.04,q),ab=s*lerp(.012,.085,q),dy=sin(an),dz=-cos(an),y0=.462-q*.018,z0=-.205-q*.012,w=lerp(.03,.034,q);
   folha([[x0,y0,z0,w*.5,0],[x0+ab*.35,y0+dy*l*.4,z0+dz*l*.4,w,.004],[x0+ab*.8,y0+dy*l*.8,z0+dz*l*.8-.006,w*.95,.006],[x0+ab,y0+dy*l,z0+dz*l-.012,w*.32,.002]],unG([.32*s,-dz*.9,dy*.9]),[s,.1,0],Z(3,4,9),Z(1,2,4),{osso:'rb',tipo:nv>1?9:1,cor:(x,y,z,u)=>C.ca?miG(C.c,C.p,ss(.35,.65,.5+.5*sin(u*17+i))):miG(i%2?C.t:C.r,C.t,u*.5),sb:(x,y,z,u)=>.78+.22*u})}
  if(nv)for(const s of LADO)for(let i=0;i<Z(0,2,4);i++){const q=i/3;folha([[s*(.02+q*.05),.49-q*.03,-.17,.018,0],[s*(.03+q*.062),.51-q*.03,-.235,.026,.004],[s*(.036+q*.07),.485-q*.035,-.305,.02,.004],[s*(.038+q*.072),.455-q*.035,-.335,.003,0]],[s*.75,-.5,0],[s*.6,.8,0],Z(3,4,7),2,{osso:'rb',tipo:nv>1?9:1,cor:C.ca?C.p:i%2?C.a:C.v||C.a})}
  // asas dobradas: escudo de penas pequenas no ombro e três fileiras de penas compridas atrás
  for(const s of LADO){const b=s>0?'aE':'aD';sup((u,a)=>{const f=(a-.5)*2,z=lerp(.115,-.15,u),h=.088*pow(max(0,sin(PI*(.10+.86*u))),.55)*ss(-.02,.10,u)+.002,y=.405+f*h+.012*u,d=Math.sqrt(max(0,1-f*f)),e=ss(0,.12,u);return[s*(lado(y,z)-.006+(.006+.026*d)*e),y,z]},Z(5,8,16),Z(4,6,12),{osso:b,tipo:1,pen:7,cen:[0,.36,-.02],cor:(x,y,z,u)=>C.ca?miG(C.a,C.p,ss(.35,.65,.5+.5*sin(u*20))):miG(C.a,C.v||C.r,ss(.35,.9,u)),duas:0,sb:(x,y,z,u,a)=>.84+.16*ss(.0,.35,a)});
   const pr=Z(3,5,8);for(let i=0;i<pr;i++){const q=i/(pr-1),y=lerp(.458,.345,q),z0=lerp(-.045,.0,q),l=lerp(.17,.225,1-abs(q-.42)*1.2),z1=z0-l*.5,z2=z0-l*.82,y1=y+.010*(1-q)+.004,y2=y+.022*(1-q)+.012*q,w=[.03,.024,.019][nv];folha([[s*(lado(y,z0)+.004),y,z0,w*.6,0],[s*(lado(y1,z1)+.019-q*.004),y1,z1,w,-.004],[s*(lado(y2,z2)+.012-q*.004),y2,z2,w*.95,-.005],[s*(lado(y2,z0-l)+.004),y2+.006,z0-l,.004,0]],[s*.25,.97,.05],[s,0,0],Z(2,4,8),Z(1,2,4),{osso:b,tipo:nv>1?9:1,duas:nv>0?1:0,cen:[0,.36,-.1],cor:(x,y_,z,u)=>C.ca?miG(C.c,C.p,ss(.35,.65,.5+.5*sin(u*15+i*2))):miG(i%2?C.w||C.t:C.v||C.r,C.w||C.t,u*.6),sb:(x,y_,z,u)=>.8+.2*u})}}
  // crista serrilhada, barbelas, orelhas e bico
  sup((u,a)=>{const t=lerp(-.50,1.95,u),de=pow(abs(sin(u*5*PI)),.8),h=(.020+.030*de*(.55+.6*sin(min(1,u*1.1)*PI)))*ss(0,.05,u)*ss(1,.93,u),q=a*2*PI,o=max(0,sin(q)),b=.036;return[cos(q)*lerp(.010,.0035,o),.660+cos(t)*(b+h*o),.206-sin(t-.30)*(b+.004+h*o)]},Z(15,20,60),Z(3,6,10),{osso:'ros',tipo:6,cor:(x,y,z)=>miG('#b9211b','#ee4636',ss(.69,.735,y)),eixo:u=>{const t=lerp(-.50,1.95,u);return[0,.660+cos(t)*.040,.206-sin(t-.30)*.044]}});
  for(const s of LADO){esf([s*.017,.585,.254],[.0115,.036,.018],[0,-1,0],Z(4,6,10),Z(5,7,12),PI,{osso:'boc',tipo:6,cor:(x,y)=>miG('#e23a2e','#b9211b',ss(.60,.55,y))});esf([s*.05,.61,.213],[.007,.018,.012],[s,0,0],Z(2,3,6),Z(5,7,10),PI/2,{osso:'ros',tipo:6,cor:C.ca||v==0?'#f3e3d6':'#dd4a3d'});olho('ros',[s*.0425,.65,.237],.0125,[s,.05,.35],{iris:'#e8842a',palp:['#d2453b',6],ab:.05})}
  fio([[0,.642,.243,.0205],[0,.641,.268,.0165],[0,.634,.292,.0105],[0,.622,.309,.0045],[0,.615,.313,.0006]],Z(4,6,10),Z(5,7,12),{osso:'ros',tipo:5,ac:.8,ref:[1,0,0],cor:(x,y,z)=>miG('#c98a30','#f3bf5c',ss(.25,.305,z))});fio([[0,.627,.246,.0145],[0,.622,.27,.011],[0,.617,.291,.0055],[0,.616,.299,.0006]],Z(2,4,7),Z(4,6,9),{osso:'boc',tipo:5,ac:.6,ref:[1,0,0],cor:'#c98a30'});
  // pernas: coxa de penas, canela com escamas, três dedos na frente e um atrás, com unha
  for(const s of LADO){const n=s>0?'f1':'f2',x=s*.072;
   tub([[.335,.03,.03,.05,0,x*.8],[.30,.032,.055,.078,0,x*.93],[.255,.024,.057,.074,0,x],[.212,.007,.042,.054,0,x*1.02],[.18,-.007,.025,.031,0,x],[.166,-.012,.014,.016,0,x]],Z(4,7,16),Z(6,9,18),{osso:(X,y)=>[n,n+'b',ss(.185,.16,y)],tipo:1,pen:13,cor:(X,y,z,u)=>C.ca?miG(C.c,C.p,ss(.35,.65,.5+.5*sin(u*24))):C.c,nb:colaG(L.slice(3,8),y=>ss(.235,.30,y)*.8),sb:(X,y)=>.88+.12*ss(.18,.26,y)});
   tub([[.188,-.010,.012,.014,0,x],[.166,-.014,.0165,.019,0,x],[.146,-.009,.0125,.014,0,x],[.09,.004,.0112,.0125,0,x],[.045,.013,.0125,.014,0,x],[.026,.016,.0155,.018,0,x],[.012,.016,.012,.014,0,x]],Z(4,7,14),Z(5,7,12),{osso:(X,y)=>y>.1?[n,n+'b',ss(.178,.155,y)]:[n+'b',n+'c',ss(.05,.026,y)],tipo:8,cor:C.l,sb:(X,y)=>.9+.1*ss(.02,.1,y)});
   const de=(q,l,z0=.02)=>{const dx=sin(q),dz=cos(q),r=.0092;fio([[x+dx*.004,.019,z0,r*1.05],[x+dx*l*.33,.0165,z0+dz*l*.33,r],[x+dx*l*.62,.0125,z0+dz*l*.62,r*.93],[x+dx*l*.84,.0098,z0+dz*l*.84,r*.72],[x+dx*l,.003,z0+dz*l,.0008]],Z(3,6,12),Z(4,5,9),{osso:n+'c',tipo:8,ref:[0,1,0],des:nv>1?(u=>.07*sin(u*22)*(1-u)):null,cor:(X,y,z,u)=>miG(C.l,'#7b5a34',ss(.78,.9,u))})};de(-.52*1,.082);de(0,.096);de(.52,.082);de(PI,.05,.008)}});
 if(k==1)return GG[ch]=yield*carneP(O,nv,({sup,tub,fio,folha,esf,duro,olho,Z})=>{
  const rui=(x,y,z)=>ruido(x*6.4+31,z*6+y*4.6+9),man=C.ma?((x,y,z)=>(rui(x,y,z)-.565)/.2+.5-ss(.575,.60,z)):null,L=[[.475,-.428,.004,.006],[.472,-.420,.07,.08],[.464,-.386,.142,.152],[.450,-.305,.196,.202],[.434,-.19,.226,.226],[.424,-.05,.241,.24],[.424,.09,.237,.236],[.436,.20,.216,.218],[.452,.295,.19,.196],[.462,.375,.172,.176],[.462,.44,.153,.154],[.450,.495,.121,.12],[.438,.54,.09,.088],[.433,.578,.074,.07],[.431,.605,.074,.069],[.431,.622,.078,.072]];
  const pg=(x,y,z,u,a,n)=>{let c=z>.60?C.f:C.ci?miG(C.c,C.m,ss(.045,.06,z)*ss(.245,.23,z)):C.c;if(!C.ci)c=miG(c,C.b,ss(.33,.22,y)*(C.ma?.5:1)*(z<.5?1:.4));if(!C.ci&&!C.ma)c=miG(c,C.f,ss(.50,.62,z)*.55);else c=miG(c,C.f,ss(.565,.61,z)*.9);return c};
  // anca, ombro, papada e a dobra da virilha
  const des=(x,y,z,u,c)=>.045*br(x,y,z,[.40,-.27],[.12,.10])*abs(c)+.035*br(x,y,z,[.40,.215],[.13,.085])*abs(c)-.035*br(x,y,z,[.36,-.13],[.10,.05])*abs(c)+.06*br(x,y,z,[.36,.40],[.06,.08])-.03*br(x,y,z,[.56,.47],[.05,.05])*(1-abs(c))+(nv>1?.012*sin(z*95)*ss(.53,.56,z)*ss(.615,.60,z):0);
  tub(L,Z(15,C.ma?32:26,C.ma?72:60),Z(C.ma?14:12,C.ma?22:18,C.ma?38:34),{cor:pg,man,tipo:2,des,osso:(x,y,z)=>z>.1?['corpo','cab',ss(.18,.40,z)]:['corpo','tr',ss(.03,-.2,z)],sb:(x,y,z)=>.84+.16*ss(.2,.36,y)});
  // focinho: disco com a beirada e as narinas fundas
  sup((u,a)=>{const t=(a-.25)*2*PI,r=1-u;return[cos(t)*.079*r,.431+sin(t)*.073*r,.622+.014*Math.sqrt(max(0,1-r**6))-.005*ss(.5,1,u)]},Z(3,5,9),Z(12,18,34),{osso:'cab',tipo:2,cor:(x,y,z,u)=>miG(C.f,C.u,.12+.2*u),eixo:u=>[0,.431,.60]});for(const s of LADO)esf([s*.027,.434,.634],[.0125,.019,.0045],[0,0,1],Z(1,2,4),Z(6,8,14),PI/2,{osso:'cab',tipo:2,cor:(x,y,z,u)=>miG('#2c1413',C.u,ss(.7,1,u))});
  // queixo e boca
  tub([[.41,.40,.04,.03],[.392,.455,.100,.050],[.380,.505,.084,.041],[.377,.55,.058,.028],[.381,.585,.040,.018],[.385,.602,.022,.011],[.386,.607,.002,.002]],Z(5,8,16),Z(8,11,18),{osso:'boc',tipo:2,cor:(x,y,z,u,a)=>miG(miG(C.ci||C.ma?pg(x,y+.03,z):C.c,C.f,ss(.50,.60,z)*.6),'#7a3a38',ss(.27,.33,a)*ss(.73,.67,a)*ss(.47,.52,z)*.9),sb:.93});
  // orelha caída para a frente, em concha
  for(const s of LADO){const b=s>0?'oE':'oD',ce=C.ma&&s>0||C.ci?C.m==='#f5e8dc'?C.c:C.m:C.c;folha([[s*.090,.575,.350,.046,.014],[s*.110,.628,.362,.066,.022],[s*.130,.657,.402,.062,.022],[s*.143,.645,.450,.041,.014],[s*.149,.612,.489,.003,0]],unG([s*.86,-.12,-.30]),[0,.35,-.9],Z(4,7,16),Z(2,4,8),{osso:b,tipo:2,cor:ce,dentro:C.ci?C.f:miG(C.f,'#ffb9ae',.35),sb:(x,y,z,u)=>.86+.14*u})
   olho('cab',[s*.1125,.523,.474],.0195,[s*.84,.12,.58],{iris:'#6b4226',palp:[C.ma?man(s*.12,.53,.475)>.5?C.m:C.c:C.c,2],cil:C.ci||C.ma?'#2a2022':'#f7dccb'})}
  // patas: dobra no joelho, dois cascos e as unhas de trás
  const PF=[[.46,.235,.05,.07,0,.09],[.40,.235,.085,.11,0,.103],[.33,.236,.09,.108,0,.12],[.26,.24,.074,.082,0,.121],[.205,.246,.058,.063,0,.12],[.17,.249,.055,.058,0,.12],[.135,.246,.048,.05,0,.12],[.10,.246,.047,.05,0,.12],[.074,.249,.051,.056,0,.12],[.052,.256,.05,.06,0,.12],[.038,.258,.036,.046,0,.12]],PT=[[.52,-.28,.05,.09,0,.085],[.45,-.272,.092,.14,0,.098],[.37,-.262,.105,.15,0,.12],[.295,-.262,.085,.115,0,.123],[.235,-.28,.062,.078,0,.122],[.19,-.298,.053,.06,0,.12],[.155,-.298,.048,.052,0,.12],[.11,-.288,.045,.049,0,.12],[.076,-.28,.05,.055,0,.12],[.052,-.273,.05,.06,0,.12],[.038,-.271,.036,.046,0,.12]];
  for(const s of LADO)for(const[A,q]of[[PF,0],[PT,1]]){const n=(q?'t':'f')+(s>0?1:2),x=s*.12,zc=q?-.268:.262,ky=q?.185:.17,co=C.ci&&!q?C.m:C.ma&&q&&s>0?C.m:C.c;
   tub(A.map(r=>[...r.slice(0,5),s*r[5]]),Z(8,13,28),Z(7,10,20),{osso:(X,y)=>y>.12?[n,n+'b',ss(ky+.035,ky-.035,y)]:[n+'b',n+'c',ss(.09,.062,y)],tipo:2,man:C.ma?((X,y,z)=>y>.30?man(X,y,z)-ss(.36,.30,y)*1.2+(q&&s>0?1.4*ss(.38,.32,y):0):q&&s>0?1:0):null,nb:colaG(L.slice(1,9),y=>ss(.28,.36,y)*.85),cor:(X,y,z)=>{const c=C.ma?C.c:co;return y>.30&&!C.ci?pg(X,y,z,0,0):y>.30&&C.ci?miG(co,pg(X,y,z,0,0),ss(.30,.36,y)):miG(c,C.f,C.ci||C.ma?0:ss(.12,.05,y)*.6)},des:nv>1?((X,y,z,u,c,S)=>.03*sin(y*170)*ss(.22,.18,y)*ss(.08,.12,y)*(S>0?1:.4)):null,sb:(X,y)=>(1-.12*ss(.115,.09,X*s)*ss(.36,.28,y))*(.9+.1*ss(.1,.3,y))});
   if(nv)for(const h of LADO)tub([[.066,zc-.002,.018,.032,0,x+h*.021],[.05,zc,.0265,.052,0,x+h*.0245],[.028,zc+.006,.0272,.056,0,x+h*.0255],[.006,zc+.012,.0278,.06,0,x+h*.026],[0,zc+.012,.022,.05,0,x+h*.026],[-.001,zc+.012,.001,.001,0,x+h*.026]],Z(3,5,10),Z(6,8,14),{osso:n+'c',tipo:5,q:.8,cor:(X,y)=>miG(C.u,'#241815',ss(.03,0,y)*.35)});else tub([[.062,zc-.004,.045,.05,0,x],[.05,zc,.053,.057,0,x],[.004,zc+.01,.056,.066,0,x],[0,zc+.01,.04,.05,0,x],[-.001,zc+.01,.001,.001,0,x]],4,7,{osso:n+'c',tipo:5,cor:C.u});
   if(nv)for(const h of LADO)esf([x+h*.026,.066,zc-.052],[.013,.02,.013],[0,-1,-.6],Z(2,3,5),Z(4,6,8),PI*.7,{osso:n+'c',tipo:5,cor:C.u})}
  // rabo enrolado
  {const h=[],n=Z(8,14,16);for(let i=0;i<=n;i++){const q=i/n,a=q*9.4-.6;h.push([cos(a)*.036*(1-q*.25)-.02,.535+sin(a)*.036*(1-q*.25),-.40-q*.10,.0165*(1-q*.6)])}h.push([h[n][0]-.004,h[n][1]+.006,h[n][2]-.006,.001]);fio(h,Z(11,26,54),Z(4,6,9),{osso:'rb',tipo:2,ref:[0,0,1],cor:C.f})}});
 return GG[ch]=yield*carneP(O,nv,({sup,tub,fio,folha,esf,duro,olho,Z})=>{
  const rui=(x,y,z)=>ruido(x*5.6+7,z*5+y*3.4+23),man=C.ma?((x,y,z)=>max((rui(x,y,z)-.525)/.2,(z+(y-.8)*.6-.36)/.12)+.5):null,L=[[.70,-.462,.004,.006],[.697,-.454,.05,.06],[.682,-.42,.105,.118],[.662,-.35,.146,.158],[.640,-.25,.163,.180],[.620,-.12,.178,.195],[.612,.01,.188,.204],[.622,.12,.176,.197],[.650,.21,.148,.18],[.698,.285,.114,.152],[.762,.342,.088,.122],[.836,.391,.072,.099],[.905,.434,.062,.083],[.955,.464,.056,.07],[.982,.482,.034,.044],[.988,.487,.002,.002]];
  const pg=(x,y,z)=>{if(C.li){let c=miG(C.c,C.b,ss(.50,.42,y));c=miG(c,C.l,ss(.028,.012,abs(x))*ss(.74,.77,y-(z>.25?(z-.25)*.9:0)));return miG(c,C.l,ss(.54,.47,y)*ss(.43,.47,y)*.55*(z<.25&&z>-.33?1:0))}if(C.ma)return C.c;return miG(miG(C.c,C.b,ss(.5,.42,y)),C.h,ss(.80,.90,y+(z-.4)*.25))};
  // anca e osso do quadril, vazio do flanco, ombro, peito e a linha das costas
  const des=(x,y,z,u,c,S)=>.05*br(x,y,z,[.60,-.31],[.12,.09])*abs(c)-.07*br(x,y,z,[.67,-.175],[.07,.05])*abs(c)+.045*br(x,y,z,[.60,.19],[.14,.07])*abs(c)+.05*br(x,y,z,[.78,-.29],[.03,.04])*ss(.2,.7,abs(c))+.05*br(x,y,z,[.52,.27],[.06,.06])+(S>0?.03*ss(.4,0,abs(c))*(z<.3?1:0):0)-.03*br(x,y,z,[.74,.10],[.05,.05])*abs(c);
  tub(L,Z(15,C.ma?30:25,C.ma?68:56),Z(C.ma?12:10,C.ma?20:16,C.ma?36:32),{cor:pg,man,tipo:3,des,osso:(x,y,z)=>{const k=ss(-.02,.2,(z-.27)*.75+(y-.66)*.8);return z>.08?['corpo','cab',k]:['corpo','tr',ss(.04,-.2,z)]},sb:(x,y,z)=>.84+.16*ss(.40,.54,y)});
  const fr=(x,y,z)=>{if(C.li){const f=ss(.022,.03,abs(x))*ss(.062,.054,abs(x));return miG(miG(C.h,C.b,f*ss(.52,.57,z)*ss(.94,.955,y+(z-.5)*.35)),'#3a2a22',ss(.70,.735,z)*.8)}if(C.ma)return miG(miG(C.h,C.c,ss(.03,.018,abs(x))*ss(.5,.54,z)),'#d99a8c',ss(.715,.74,z));return miG(C.h,'#d99a8c',ss(.71,.735,z)*.9)};
  // cabeça: testa larga, arcada do olho, bochecha, focinho comprido
  tub([[.985,.418,.004,.006],[.986,.428,.042,.046],[.984,.462,.064,.066],[.977,.505,.071,.073],[.963,.552,.067,.071],[.945,.600,.053,.060],[.928,.648,.043,.049],[.915,.69,.040,.043],[.908,.722,.0385,.038],[.906,.742,.028,.027],[.9055,.75,.010,.010],[.9055,.751,.001,.001]],Z(11,18,38),Z(8,12,22),{osso:'ros',tipo:3,cor:fr,des:(x,y,z,u,c,S)=>.13*br(x,y,z,[1.0,.545],[.022,.03])*ss(.45,.8,abs(c))-.10*br(x,y,z,[.965,.60],[.025,.035])*abs(c)+.05*br(x,y,z,[.905,.72],[.03,.03])*abs(c)});
  // narinas em vírgula, queixo solto e boca
  for(const s of LADO)esf([s*.0205,.914,.7405],[.0055,.0085,.007],[s*.45,.1,1],Z(1,2,4),Z(5,7,10),PI/2,{osso:'ros',tipo:0,cor:'#3a1f1b'});if(nv)duro('ros',[P(cub(.0035,.018,.004),'#6d3f38',[0,.899,.7495])]);
  tub([[.945,.475,.03,.04],[.925,.505,.052,.054],[.908,.55,.047,.043],[.892,.60,.033,.028],[.880,.65,.026,.021],[.874,.695,.026,.02],[.874,.722,.02,.016],[.876,.733,.002,.002]],Z(5,9,18),Z(7,10,16),{osso:'boc',tipo:3,cor:(x,y,z,u,a)=>miG(miG(C.ma?C.h:C.li?C.b:C.h,C.li?C.l:'#d99a8c',ss(.70,.73,z)*.6),'#4a2722',ss(.38,.45,a)*ss(.62,.55,a)*ss(.60,.66,z)),sb:.94});
  if(!fi){const n=Z(1,5,11);for(let i=0;i<n;i++){const q=n>1?i/(n-1):.5,x=(n>1?(i*.618+.2)%1-.5:0)*.036,z=lerp(.655,.712,q),l=.10+.055*sin(q*PI)+(i%3)*.01,r=n>1?.0095:.022;fio([[x,.866,z,r],[x*1.25,.866-l*.35,z-.004,r*1.1],[x*1.1,.866-l*.72,z-.016,r*.72],[x*.7,.866-l,z-.03,.0008]],Z(3,4,7),Z(4,4,6),{osso:'boc',tipo:3,ref:[0,0,1],ac:.7,cor:C.li?C.l:C.b})}}
  for(const s of LADO){const b=s>0?'oE':'oD';
   folha([[s*.054,1.0,.468,.016,.012],[s*.088,1.006,.462,.03,.018],[s*.135,.992,.462,.035,.017],[s*.18,.966,.47,.026,.01],[s*.212,.944,.478,.002,0]],unG([.12*s,.55,-.80]),unG([0,-.75,-.6]),Z(4,7,16),Z(2,4,8),{osso:b,tipo:3,cor:C.e,dentro:miG(C.e,'#e6a596',.72),sb:(x,y,z,u)=>.88+.12*u});
   olho('ros',[s*.0585,.985,.555],.0168,[s*.90,.12,.42],{iris:v==2?'#c9962f':'#b07f2e',fe:1,palp:[miG(C.h,'#2a1a12',.45),3]});
   if(fi)esf([s*.034,1.04,.482],[.013,.02,.013],[0,1,0],Z(2,3,5),Z(5,6,10),PI/2,{osso:'ros',tipo:3,cor:miG(C.h,'#5f554a',.4)});
   else fio([[s*.032,1.028,.49,.0245],[s*.040,1.082,.468,.0235],[s*.052,1.145,.418,.0205],[s*.069,1.195,.345,.016],[s*.088,1.21,.265,.0105],[s*.102,1.195,.21,.005],[s*.107,1.18,.187,.0006]],Z(5,12,44),Z(4,7,12),{osso:'ros',tipo:5,ref:[1,0,0],ac:.82,des:nv?(u=>.075*(nv>1?abs(sin(u*46))*1.2-.5:0)*(1-u)):null,cor:(x,y,z,u)=>miG('#887b68','#a99b86',.5+.5*sin(u*(nv>1?92:7)))})}
  if(nv>1)for(let i=0;i<7;i++){const x=((i*3)%7/6-.5)*.05,z=.47+(i%3)*.014;fio([[x,1.03,z,.008],[x*1.3,1.048,z+.03,.0075],[x*1.5,1.035,z+.062,.005],[x*1.5,1.018,z+.078,.0006]],5,5,{osso:'ros',tipo:3,ref:[1,0,0],ac:.6,cor:C.li?C.l:C.ma?C.c:C.h})}
  // pernas: joelho na frente, jarrete atrás, casco partido
  const PF=[[.72,.225,.02,.05,0,.075],[.665,.225,.05,.09,0,.080],[.585,.23,.057,.09,0,.100],[.505,.238,.047,.063,0,.108],[.43,.246,.038,.045,0,.107],[.37,.256,.032,.036,0,.106],[.327,.262,.0335,.037,0,.106],[.288,.257,.027,.03,0,.106],[.22,.250,.021,.0245,0,.106],[.14,.247,.021,.0255,0,.106],[.098,.250,.0285,.0335,0,.106],[.07,.260,.0245,.029,0,.106],[.05,.267,.026,.034,0,.106],[.036,.268,.016,.022,0,.106]],PT=[[.755,-.30,.03,.075,0,.07],[.69,-.30,.066,.125,0,.083],[.60,-.283,.074,.13,0,.103],[.52,-.262,.062,.108,0,.112],[.45,-.268,.046,.076,0,.111],[.385,-.305,.033,.05,0,.108],[.335,-.338,.028,.042,0,.106],[.30,-.345,.027,.036,0,.106],[.262,-.338,.0235,.028,0,.106],[.19,-.324,.021,.025,0,.106],[.13,-.314,.022,.026,0,.106],[.098,-.309,.0285,.0335,0,.106],[.07,-.299,.0245,.029,0,.106],[.05,-.292,.026,.034,0,.106],[.036,-.291,.016,.022,0,.106]];
  for(const s of LADO)for(const[A,q]of[[PF,0],[PT,1]]){const n=(q?'t':'f')+(s>0?1:2),x=s*.106,zc=q?-.286:.273,ky=q?.31:.325;
   tub(A.map(r=>[...r.slice(0,5),s*r[5]]),Z(q?10:9,q?17:16,36),Z(6,9,18),{osso:(X,y)=>y>.2?[n,n+'b',ss(ky+.03,ky-.03,y)]:[n+'b',n+'c',ss(.105,.075,y)],tipo:3,man:C.ma?((X,y,z)=>q&&s<0?max(ss(.36,.42,y),man(X,max(y,.56),z)*ss(.4,.5,y)):man(X,max(y,.56),z)*ss(.42,.52,y)):null,nb:colaG(L.slice(1,10),y=>ss(.50,.60,y)*.85),cor:(X,y,z)=>{const c=pg(X,max(y,.56),z);return miG(c,C.l,C.ma?ss(.3,.26,y)*.6:ss(.36,.33,y+(q?.02:0)))},sb:(X,y)=>(1-.14*ss(.10,.085,X*s)*ss(.54,.46,y))*(.92+.08*ss(.2,.5,y))});
   if(nv)for(const h of LADO)tub([[.064,zc-.012,.012,.022,0,x+h*.012],[.052,zc-.005,.0185,.037,0,x+h*.0165],[.028,zc+.004,.0195,.044,0,x+h*.0175],[.004,zc+.012,.02,.049,0,x+h*.018],[0,zc+.012,.015,.04,0,x+h*.018],[-.001,zc+.012,.001,.001,0,x+h*.018]],Z(3,5,10),Z(6,8,14),{osso:n+'c',tipo:5,q:.82,cor:(X,y)=>miG(C.u,'#1b1310',ss(.03,0,y)*.4)});else tub([[.06,zc-.006,.028,.034,0,x],[.05,zc-.002,.034,.041,0,x],[.004,zc+.01,.038,.052,0,x],[0,zc+.01,.028,.04,0,x],[-.001,zc+.01,.001,.001,0,x]],4,6,{osso:n+'c',tipo:5,cor:C.u});
   if(nv)for(const h of LADO)esf([x+h*.0145,.088,zc-.043],[.0075,.013,.0085],[0,-1,-.7],Z(2,3,4),Z(4,5,8),PI*.7,{osso:n+'c',tipo:5,cor:C.u})}
  if(!fi){esf([0,.425,-.205],[.075,.068,.092],[0,-1,0],Z(4,6,12),Z(6,9,16),PI*.75,{osso:'tr',tipo:2,cor:(x,y)=>miG('#eab5a6','#dc9a8c',ss(.40,.36,y))});for(const s of LADO)fio([[s*.03,.385,-.205,.0165],[s*.034,.36,-.203,.014],[s*.037,.333,-.2,.011],[s*.037,.323,-.2,.001]],Z(2,3,6),Z(4,6,9),{osso:'tr',tipo:2,ref:[0,0,1],cor:'#cf897c'})}
  // rabo curto e empinado, com franja
  folha([[0,.725,-.435,.022,-.012],[0,.79,-.468,.034,-.016],[0,.85,-.482,.03,-.012],[0,.898,-.472,.002,0]],[1,0,0],[0,.2,1],Z(3,5,10),Z(2,4,6),{osso:'rb',tipo:3,cor:C.li?C.l:C.ma?C.h:C.c,dentro:null});if(nv>1)for(let i=0;i<9;i++){const q=i/8,x=(q-.5)*.05;fio([[x,.76+.03*(i%3),-.468,.007],[x*1.5,.83+.02*(i%2),-.487,.0065],[x*1.7,.885+.02*(i%3),-.484,.0006]],3,4,{osso:'rb',tipo:3,cor:C.li?C.l:C.ma?C.h:C.c})}})}
/* ───────── filhotes ─────────
   pintinho: corpo próprio, uma bolinha de penugem. Leitão e cabrito: o adulto refeito com cabeça grande, corpo curto e pelo claro; o cabrito tem só dois botões no lugar dos chifres, sem barba e sem úbere.
   Usam os mesmos ossos, então andam, ciscam e deitam como os pais */
const GGF={},PINTO=[['#ffd84a','#ffe98a','#f2bd36'],['#d99a4e','#f1c988','#7c4a26'],['#4b4a50','#f3d875','#2f2e33']];
function filhoteG(k,v=0,nv=0){const c=GGF[k*100+v*10+nv];if(c)return c;FEZ.push('filhote');return tudo(filhoteP(k,v,nv))}
function*filhoteP(k,v,nv){const ch=k*100+v*10+nv;
 if(!k){const[c0,c1,c2]=PINTO[v];return GGF[ch]=yield*carneP(ossosG({raiz:[0,0,0],corpo:[0,.2,0,'raiz'],cab:[0,.285,.055,'corpo'],ros:[0,.325,.08,'cab'],boc:[0,.345,.165,'ros'],aE:[.098,.245,.035,'corpo'],aD:[-.098,.245,.035,'corpo'],rb:[0,.225,-.12,'corpo']},[['f',.05,.15,.012,.092,-.008,.02,.012,.045]]),nv,({sup,tub,perf,fio,folha,esf,duro,olho,Z})=>{
   perf([[.236,-.160,.228,-.162,.004],[.252,-.142,.200,-.150,.030],[.268,-.105,.158,-.118,.068],[.282,-.058,.112,-.065,.100],[.288,-.018,.088,.002,.114],[.292,.004,.094,.072,.108],[.304,.012,.142,.128,.092],[.324,.010,.224,.158,.084],[.352,.008,.292,.172,.0865],[.385,.016,.345,.175,.086],[.415,.036,.392,.163,.070],[.435,.062,.424,.130,.042],[.442,.084,.438,.102,.014],[.4425,.092,.4415,.094,.002]],Z(13,19,44),Z(10,15,30),{tipo:4,osso:(x,y,z)=>y>.30?['cab','ros',ss(.30,.35,y)]:z>-.02?['corpo','cab',ss(.225,.30,y)]:['corpo'],des:nv>1?((x,y,z,u,c,S)=>.018*sin(u*61+c*9)*sin(S*11+u*17)):null,cor:(x,y,z)=>{if(v==1){let c=miG(c0,c1,ss(.20,.15,y));c=miG(c,c1,ss(.10,.14,z)*ss(.37,.33,y));return miG(c,c2,ss(.036,.018,abs(x))*ss(.225,.25,y)*ss(.15,.11,z))}if(v==2)return miG(c0,c1,max(ss(.20,.15,y),ss(.095,.135,z)*ss(.385,.35,y)));return miG(c0,c1,ss(.19,.145,y))},sb:(x,y)=>.88+.12*ss(.1,.2,y)});
   for(const i of[-1,0,1])fio([[i*.012,.43,.088-abs(i)*.006,.010],[i*.018,.455,.074,.0085],[i*.03,.472,.052,.0006]],Z(2,3,5),Z(3,4,6),{osso:'ros',tipo:4,ref:[1,0,0],cor:c1});
   for(const i of[-1,0,1])fio([[i*.02,.222,-.135,.022],[i*.036,.24,-.172,.015],[i*.05,.262,-.198,.0008]],Z(2,3,6),Z(4,5,8),{osso:'rb',tipo:4,ref:[1,0,0],cor:i?c0:c1});
   fio([[0,.357,.158,.0205],[0,.356,.178,.0155],[0,.351,.196,.0075],[0,.346,.205,.0006]],Z(3,4,8),Z(5,7,11),{osso:'ros',tipo:5,ref:[1,0,0],ac:.75,cor:'#f2923a'});fio([[0,.344,.16,.0145],[0,.342,.178,.0095],[0,.341,.192,.0006]],Z(2,3,6),Z(4,6,9),{osso:'boc',tipo:5,ref:[1,0,0],ac:.6,cor:'#d9772a'});
   for(const s of LADO){const b=s>0?'aE':'aD';olho('ros',[s*.0655,.376,.142],.0155,[s*.86,.12,.5],{palp:[v==2?c0:c0,4],ab:.09});
    sup((u,a)=>{const t=u*PI,f=(a-.5)*2,z=lerp(.055,-.085,u),h=.05*pow(max(0,sin(min(PI,t*.9+.2))),.6),d=Math.sqrt(max(0,1-f*f*.98)),e=.106*Math.sqrt(max(.1,1-((z+.008)/.135)**2));return[s*(e*(.9+.1*d)+.017*d),.225-.02*u+f*h,z]},Z(4,7,14),Z(4,6,12),{osso:b,tipo:4,cor:(x,y,z,u)=>miG(c2,c1,ss(.55,1,u)*.6)});
    const n=s>0?'f1':'f2',x=s*.05;tub([[.165,.012,.018,.026,0,x*.9],[.135,.01,.031,.036,0,x],[.112,.0,.025,.029,0,x],[.096,-.006,.011,.012,0,x]],Z(3,4,8),Z(5,7,12),{osso:n,tipo:4,cor:c1});
    tub([[.108,-.005,.009,.010,0,x],[.092,-.008,.0105,.012,0,x],[.055,.003,.0082,.009,0,x],[.026,.012,.0098,.011,0,x],[.008,.013,.008,.009,0,x]],Z(3,5,9),Z(4,6,9),{osso:(X,y)=>y>.05?[n,n+'b',ss(.105,.082,y)]:[n+'b',n+'c',ss(.03,.016,y)],tipo:8,cor:'#ee9a3a'});
    for(const q of[-.5,0,.5,PI]){const l=q==PI?.03:.05,dx=sin(q),dz=cos(q);fio([[x,.012,.014,.0072],[x+dx*l*.5,.0095,.014+dz*l*.5,.0068],[x+dx*l,.003,.014+dz*l,.0006]],Z(2,3,6),Z(3,5,8),{osso:n+'c',tipo:8,ref:[0,1,0],cor:'#ee9a3a'})}}})}
 // leitão e cabrito
 const M=yield*moldeGP(k,v,nv,1);delete GG[ch+5];yield;const cb=k==2,g=M.g,A_=g.attributes.aPl.array,p=g.attributes.position.array,c=g.attributes.color.array,I=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,CZ=cb?.80:.84,S=cb?1.34:1.30,O={},oc=M.O.cab,cz=oc[2]*CZ,lim=cb?.30:.2,CA=new Set(['cab','ros','boc','oE','oD']);
 // a cabeça cresce em volta do pescoço e o focinho encolhe; o corpo encurta; as pernas ficam finas e compridas
 const muda=(n,x,y,z)=>{if(CA.has(n)){const zz=z-oc[2];return[x*S,oc[1]+(y-oc[1])*S,cz+(zz>lim?lim+(zz-lim)*.62:zz)*S*(cb?.92:.94)]}if(n=='corpo'||n=='tr')return[x*(cb?.96:1.05),M.O.corpo[1]+(y-M.O.corpo[1])*(cb?.95:1.04),z*CZ];if(n=='rb')return[x*.9,M.O.rb[1]+(y-M.O.rb[1])*.85,M.O.rb[2]*CZ+(z-M.O.rb[2])*.8];if(n=='raiz')return[x,y,z*CZ];const q=M.O[n[0]+n[1]];return[q[0]*.94+(x-q[0])*(cb?1.05:1),y,q[2]*CZ+(z-q[2])*(cb?1.04:.96)]};
 for(const n of M.N){const[x,y,z,q,to]=M.O[n],r=n=='raiz'?[x,y,z]:muda(n,x,y,z);O[n]=[...r,q];if(to!==undefined)O[n].push(r[2]+(to-z)*(cb?1.04:.96))}
 for(let i=0,j=0;i<p.length;i+=3,j+=4){if(i%900==0)yield;const x=p[i],y=p[i+1],z=p[i+2];let a=0,b=0,d=0;for(let e=0;e<2;e++){const w=W[j+e];if(!w)continue;const q=muda(M.N[I[j+e]],x,y,z);a+=q[0]*w;b+=q[1]*w;d+=q[2]*w}p[i]=a;p[i+1]=b;p[i+2]=d;
  // pelo de filhote: mais claro; o leitão, mais rosado. Olhos e cascos ficam como estão
  if(A_[i/3]>1.5&&A_[i/3]<3.5){const f=(cb?.16:.14)*ss(.05,.16,max(c[i],c[i+1],c[i+2]));c[i]=lerp(c[i],1,f);c[i+1]=lerp(c[i+1],cb?.95:.78,f);c[i+2]=lerp(c[i+2],cb?.86:.74,f)}}
 return GGF[ch]={O,N:M.N,g}}
// o corpo certo para a distância: o de longe é o da Leve
const peleG=(k,v,fi,nv)=>peleB(fi?filhoteG(k,v,nv):moldeG(k,v,nv),!k&&fi?4:k+1);function*peleP(k,v,fi,nv){return peleB(yield*(fi?filhoteP(k,v,nv):moldeGP(k,v,nv,0)),!k&&fi?4:k+1)}
function chegaGado(d){const vi=new Set();for(const[id,k,x,z,yaw,vs,jp,jan,u,w,lt,dn,mas,hp,cr]of d.l){if(!GADO[k])continue;vi.add(id);let a=GD.get(id);if(a&&a.fi&&cr===undefined){tiraGado(a);a=null}   // cresceu: troca pelo corpo de adulto
  if(!a){const b=vive(peleG(k,id%3,cr!==undefined,0));if(QL)preparaG(k,id%3,cr!==undefined,QL);b.g.scale.setScalar(k?1.12:1.2);S.add(b.g);a={id,k,b,g:b.g,x,z,y:0,yaw,vs:0,fa:random()*6,jan:0,gu:0,gw:0,par:random()*14,hum:1,tH:random()*3,q:{com:0,de:0,ol:0,sac:0,cis:0,na:0},oy:0,ox:0,ts:4+random()*22,fala:0};a.y=max(chaoEm(x,z),ondaR(x,z)-.3);GD.set(id,a)}
  if(jan&&a.jan!==jan){a.gu=u;a.gw=w;a.sub=0}
  // som e poeira quando a corda é presa ou solta
  if((!!mas!==!!a.mas||!!jp!==!!a.jp)&&a.lt!==undefined&&hypot(x-PL.x,z-PL.z)<14)SOM.corda();
  const te=(k?1.12:1.2)*(cr===undefined?1:.46+.42*cr);if(a.te!==te){a.te=te;a.g.scale.setScalar(te)}Object.assign(a,{tx:x,tz:z,ty:yaw,tv:vs,jp,jan,u,w,lt,dn,mas,fi:cr!==undefined});if(hp<(a.hp??100)&&performance.now()-(a.meu||0)>500)feriuG(a);a.hp=hp}
 for(const a of[...GD.values()])if(!vi.has(a.id))tiraGado(a)}
// monta o modelo de perto antes da hora, um por vez, para não travar quando alguém chega junto do animal
/* fila de modelos: o que pesa e pode esperar é montado em passos, uns 2,5 ms por quadro (aosPoucos chama preparando; em aparelho lento o quadro é mais longo e cabe um pouco mais). Enquanto isso, quem precisa fica com o modelo simples.
   ch: nome do pedido · nome: o que aparece no log · tem(): já existe? · passos(): função geradora · pressa: passa na frente · fim(): o que fazer quando fica pronto */
const filaM=new Map(),emJogo=()=>estado!='inicio'&&!CARR&&!cgP&&mundoOk;
function prepara(ch,nome,tem,passos,pressa=0,fim=null){const p=filaM.get(ch);if(p){if(pressa>p.pressa)p.pressa=pressa;return}if(!tem())filaM.set(ch,{nome,tem,passos,pressa,fim,g:null})}
let ulM=0;function preparando(ate=0){const t=performance.now();ate=ate||clamp((t-ulM)*.12,2.5,6);ulM=t;if(!filaM.size)return;do{let e=null;for(const q of filaM)if(!e||q[1].pressa>e[1].pressa)e=q;if(!e)return;const[ch,p]=e;FEZ.push(p.nome);let fim=!p.g&&p.tem();if(!fim){p.g=p.g||p.passos();do fim=p.g.next().done;while(!fim&&performance.now()-t<ate)}
  if(fim){filaM.delete(ch);if(p.fim)p.fim()}}while(performance.now()-t<ate)}
const preparaG=(k,v,fi,nv,pressa)=>{const c=k*100+v*10+nv;prepara('g'+c+!!fi,fi?'filhote':'animal',()=>(fi?GGF:GG)[c],()=>peleP(k,v,fi,nv),pressa)},
 // o modelo de perto já está pronto? Se não, pede com pressa
 temG=(k,v,fi,nv)=>{if((fi?GGF:GG)[k*100+v*10+nv])return true;preparaG(k,v,fi,nv,1);return false},
 preparaB=(k,nv,pressa)=>prepara('b'+k+nv,'caranguejo',()=>GBI[k*10+nv],()=>moldeBP(k,nv),pressa),temB=(k,nv)=>{if(GBI[k*10+nv])return true;preparaB(k,nv,1);return false};
// levou um golpe: clarão, voz e lascas. mais: eu mesmo bati
function feriuG(a,mais){a.dor=.22;if(mais)a.meu=performance.now();const D=hypot(a.x-PL.x,a.z-PL.z);if(D>45)return;solta(a.x,a.y+(a.k?.55:.35),a.z,'#fff1c9',6,{f:2.6,s:.05});if(performance.now()-tVoz>350){tVoz=performance.now();a.fala=1;SOM[['cacareja','grunhe','bale'][a.k]](ss(30,3,D),a.id)}}
// morreu: tomba de lado e some. MORT: os que estão caindo
const MORT=[];function morreG(d){const a=GD.get(d.id);if(!a)return;GD.delete(a.id);a.m=0;a.b.m.material=mBi;if(a.b0)a.b0.visible=a.b1.visible=false;MORT.push(a);const D=hypot(a.x-PL.x,a.z-PL.z);if(D<45){SOM[['cacareja','grunhe','bale'][a.k]](ss(40,3,D),a.id);sonoro('acerto',a.x,a.z,45,'carne')}}
function tombaG(dt){for(let i=MORT.length-1;i>=0;i--){const a=MORT[i],k=a.k,te=a.te||1.1;a.m+=dt;const q=ss(0,.45,a.m),de=q*q;a.b.m.material=a.m<.11?mBiF:mBi;a.g.rotation.set(0,a.yaw,de*PI*.48);a.g.position.set(a.x,a.y+sin(q*PI)*.10+de*[.13,.20,.155][k]*te,a.z);cedeG(a,q);
 if(!a.po&&a.m>.40){a.po=1;if(hypot(a.x-PL.x,a.z-PL.z)<30)solta(a.x-cos(a.yaw)*.4*te,a.y+.05,a.z+sin(a.yaw)*.4*te,'#cdbb8f',QL?6:3,{e:.5,f:1.1,vy:.9,g:-3,s:.06,v:.6,c:1})}if(a.m>1.3){MORT.splice(i,1);solta(a.x,a.y+.2,a.z,'#f4ead8',10,{e:.6,f:1.2,vy:1.6,g:-3,s:.07,v:.6,c:.8});tiraGado(a)}}}
// o corpo cede: as pernas perdem a força e esticam, o pescoço cai e a boca abre; um último tremor
function cedeG(a,q){const b=a.b,t=a.m,u=Math.exp(-max(0,t-.3)*5)*q,v=(o,x,y,z)=>{const r=o.rotation;r.set(lerp(r.x,x,q),lerp(r.y,y,q),lerp(r.z,z,q))};
 pernasG(b).forEach((P,i)=>{const e=P.at?1:-1,tr=sin(t*38+i*1.7)*.16*u;v(P.o,(a.k?.30*e:.2)+tr,0,.06*(i%2?1:-1));v(P.p,a.k?-.22*e:-.35,0,0);v(P.q,.55+tr,0,0)});v(b.corpo,0,0,0);v(b.cab,a.k?.28:.5,.1,-.22);if(b.ros)v(b.ros,-.2,0,-.12);if(b.boc)v(b.boc,.26,0,0);if(b.tr)v(b.tr,-.08,0,0);
 if(!a.k){const s=u*(.7+.7*sin(t*42));v(b.aE,0,0,.12+s);v(b.aD,0,0,-.12-s)}}
/* carne na fogueira: o servidor assa uma de cada vez enquanto a pessoa fica perto. ASSO: { x, z, n que faltam }. O espeto é um modelo simples e só quem assa vê */
let ASSO=null,tAs=0,espeto=null;function chegaAssa(d){if(d.u&&ASSO){SOM.chia();solta(ASSO.x,ASSO.y+.95,ASSO.z,'#ffd9a0',5,{f:1,vy:2,s:.04})}ASSO=d.n>0?{x:d.x,z:d.z,n:d.n,y:chaoEm(d.x,d.z),ry:ASSO?ASSO.ry:undefined}:null;if(!ASSO&&espeto)espeto.visible=false;if(d.f)aviso(d.f>1?d.f+' carnes assadas':'Carne assada','Toque nela na barra para comer.',2600)}
/* espeto da fogueira: duas forquilhas de galho, a vara com manivela e os pedaços de carne. b[0] fica parado, b[1] gira */
const ESP_=[],espetoR=q=>ESP_[q]||tudo(espetoP(q));function*espetoP(q){return ESP_[q]=[yield*pecaP(q,({fio,Z})=>{for(const s of LADO){const x=s*.86;fio([[x+s*.05,-.12,0,.040],[x+s*.02,.30,.006,.036],[x,.62,-.004,.033],[x,.79,0,.036]],Z(3,6,14),Z(5,8,13),{ref:[0,0,1],tipo:10,des:(u,a)=>.06*sin(a*25+u*9),cor:(X,y)=>miG('#4d3119','#7d5633',ss(-.1,.5,y))});for(const k of LADO)fio([[x,.74,k*.004,.031],[x+s*.004,.84,k*.045,.027],[x,.93,k*.078,.022],[x-s*.004,.985,k*.090,.018],[x-s*.004,.990,k*.091,.001]],Z(3,5,10),Z(4,7,11),{ref:[1,0,0],tipo:10,cor:(X,y)=>miG('#6d4a2c','#e0b983',ss(.955,.985,y))});if(nvZ(Z))fio(Array.from({length:Z(0,13,21)},(_,i,N=Z(0,13,21)-1)=>{const t=i/N*6*PI;return[x+cos(t)*.040,.715+i/N*.055,sin(t)*.040,.0085]}),Z(0,26,64),Z(0,4,6),{ref:[0,1,0],tipo:9,cor:'#d9c08a'})}}),
 yield*pecaP(q,({fio,esf,Z})=>{fio([[-1.02,0,0,.001],[-1.01,0,0,.012],[-.90,0,0,.022],[0,0,0,.024],[.96,0,0,.022],[1.0,.0,0,.022],[1.02,-.02,0,.021],[1.022,-.13,0,.020],[1.04,-.15,0,.020],[1.13,-.152,0,.021],[1.15,-.152,0,.002]],Z(10,18,40),Z(5,8,12),{ref:[0,0,1],tipo:3,cor:(x)=>miG('#8a6a48','#c9a26c',ss(-.85,-1.0,x))});
  // três nacos, com casquinha e gordura
  [[-.40,.150,.118,'#a4512c',0],[-.02,.172,.135,'#93431f',2],[.37,.145,.115,'#ad5a33',4]].forEach(([x,r,w,c,s])=>fio([[x-w*1.25,0,0,.012],[x-w*1.12,.004,0,r*.55],[x-w*.6,.008,.004,r*.90],[x,.0,-.004,r],[x+w*.6,-.006,.004,r*.92],[x+w*1.12,0,0,r*.55],[x+w*1.25,0,0,.012]],Z(6,10,22),Z(7,11,20),{ref:[0,0,1],tipo:11,des:(u,a)=>.09*sin(a*6.28*2+s)+.05*sin(a*6.28*3+u*7+s)+.02*sin(u*40+a*30),cor:(X,y,z,u,a)=>miG(miG(c,'#5a2712',.5+.5*sin(a*6.28*2+u*11+s)),'#eec08c',ss(.80,.98,sin(a*6.28*3+u*5+s*2)))}))})]}
function assando(dt){if(!ASSO)return;const A=ASSO;if(!espeto){const g=espeto=new T.Group();g.b=[0,1].map(i=>{const m=new T.Mesh(espetoR(0)[i],mS);m.castShadow=m.receiveShadow=true;g.add(m);return m});g.gira=g.b[1];g.gira.position.y=.85;S.add(g)}{const q=ESP_[QL]?QL:0;if(q!==QL)prepara('esp'+QL,'espeto',()=>ESP_[QL],()=>espetoP(QL),1);if(espeto.q!==q){espeto.q=q;espeto.b.forEach((m,i)=>{m.geometry=espetoR(q)[i];m.material=q>1?mTo:mS})}}
 espeto.visible=true;{const y=A.ry??(A.ry=atan2(PL.x-A.x,PL.z-A.z));espeto.position.set(A.x+sin(y)*.5,A.y,A.z+cos(y)*.5);espeto.rotation.y=y}espeto.gira.rotation.x+=dt*1.6;if((tAs-=dt)<=0){tAs=.3;solta(espeto.position.x,A.y+1,espeto.position.z,'#efe6da',1,{e:.5,f:.25,vy:1.1,g:.6,s:.06,v:1.1,c:1.4});}}
function vidaG(a,dt,D){a.dor=max(0,(a.dor||0)-dt*1.8);a.b.m.material=a.dor>.12?mBiF:mBi;const v=a.hp<100&&D<32;if(!a.b0){if(!v)return;a.b0=sBar(mB0);a.b1=sBar(mB1);S.add(a.b0,a.b1)}a.b0.visible=a.b1.visible=v;if(!v)return;const y=a.y+(a.k==2?1.35:a.k?1.05:.95)*(a.fi?.75:1),w=.7,q=max(.001,a.hp/100);a.b0.position.set(a.x,y,a.z);a.b0.scale.set(w+.07,.14,1);a.b1.position.copy(a.b0.position);a.b1.center.set(.5/q,.5);a.b1.scale.set(w*q,.08,1)}
function tiraGado(a){S.remove(a.g);if(a.b0)S.remove(a.b0,a.b1);a.b.m.skeleton.dispose();GD.delete(a.id)}
/* cordas: do pescoço do animal até a mão de quem puxa ou até o mastro, com a barriga da corda frouxa. As coleiras e as voltas do nó no mastro usam os mesmos pedaços: uma chamada de desenho para tudo */
const NSC=10,NCO=520,mCor=(()=>{const g=new T.CylinderGeometry(.021,.021,1,6,1,true);g.setAttribute('aC',new T.InstancedBufferAttribute(new Float32Array(NCO),1).setUsage(T.DynamicDrawUsage));
 // trança: três fios que dão a volta na corda, com o vão escuro entre eles
 const mt=new T.MeshLambertMaterial();mt.customProgramCacheKey=()=>'corda';mt.onBeforeCompile=s=>{s.vertexShader='attribute float aC;varying vec2 vTr;varying vec3 vEx;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vTr=vec2(uv.x,aC+(position.y+.5)*length(instanceMatrix[1].xyz));vEx=normalize((modelViewMatrix*vec4(instanceMatrix[1].xyz,0.)).xyz);');
  s.fragmentShader='varying vec2 vTr;varying vec3 vEx;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n float fio=fract(vTr.x*2.+vTr.y*11.);diffuseColor.rgb*=mix(.42,1.1,smoothstep(0.,.3,fio)*smoothstep(1.,.72,fio));').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize(normal+vEx*(fio-.5)*1.1);')};
 const m=new T.InstancedMesh(g,mt,NCO);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.setColorAt(0,new T.Color());m.frustumCulled=false;m.count=0;m.castShadow=true;S.add(m);return m})();
const kcA=V(),kcB=V(),kcQ=new T.Quaternion(),kcE=V(1,1,1),kcM=new T.Matrix4(),kEY=V(0,1,0),kcC=new T.Color(),kcP=V(),kcR=V(),kcS=V(),kcF=[new T.Color('#ecd9a4'),new T.Color('#b0482e')];
let nCo=0;
// um pedaço de corda de a até b; e: grossura, f: cor (0 corda, 1 coleira), s: metros desde o começo, para a trança continuar no pedaço seguinte
function pedaco(a,b,e=1,f=0,s=0){if(nCo>=NCO)return 0;kcA.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=kcA.length()||.001;kcQ.setFromUnitVectors(kEY,kcA.divideScalar(L));kcE.set(e,L*1.05,e);kcB.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);mCor.setMatrixAt(nCo,kcM.compose(kcB,kcQ,kcE));mCor.setColorAt(nCo,kcF[f]);mCor.geometry.attributes.aC.array[nCo++]=s;return L}
// volta completa em torno de um eixo, no espaço de um osso ou da jangada (M). c: centro, u e v: os dois raios
function volta3(M,c,u,v,n,e,f){let o=null;for(let i=0;i<=n;i++){const q=i/n*2*PI,x=cos(q),y=sin(q);kcP.set(c[0]+u[0]*x+v[0]*y,c[1]+u[1]*x+v[1]*y,c[2]+u[2]*x+v[2]*y).applyMatrix4(M);const p=[kcP.x,kcP.y,kcP.z];if(o)pedaco(o,p,e,f);o=p}}
function corda3(a,b,chao,bal=0){const D=hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),q=max(.04,.55-D*.16),lx=(b[2]-a[2])/(D||1)*bal,lz=-(b[0]-a[0])/(D||1)*bal,em=t=>{const k=4*t*(1-t),y=lerp(a[1],b[1],t)-q*k;return[lerp(a[0],b[0],t)+lx*k,chao>-50?max(y,chao+.03):y,lerp(a[2],b[2],t)+lz*k]};let o=a,s=0;for(let i=1;i<=NSC;i++){const p=em(i/NSC);s+=pedaco(o,p,1,0,s);o=p}}
// coleira de cada animal: centro e raios no espaço do osso do pescoço, e por onde a corda sai
const COLEIRA=[{c:[0,.085,.06],u:[.078,0,0],v:[0,-.02,.078],e:.62},{c:[0,-.005,.05],u:[.192,0,0],v:[0,.196,.03],e:1.25},{c:[0,.112,.098],u:[.094,0,0],v:[0,-.055,.112],e:.95}],qBr=new T.Quaternion(),eBr=new T.Euler();
/* quem puxa segura a corda com a mão fechada: o braço livre vai para o lado do animal e a corda sai do punho, com uma volta e uma sobra */
function segura(p,g,yaw,a,forte){const D=p.fer=='fA',s=D?-1:1,q=dif(yaw,atan2(a.x-g.position.x,a.z-g.position.z)),fr=cos(q),la=max(0,sin(q)*s),B_=D?p.bD:p.bE,A_=D?p.aD:p.aE;
 B_.quaternion.slerp(qBr.setFromEuler(eBr.set(lerp(.5,-.62,(fr+1)/2),0,s*(.16+.42*la))),forte);A_.quaternion.slerp(qBr.setFromEuler(eBr.set(lerp(-.28,-.62,(fr+1)/2),0,0)),forte);A_.updateWorldMatrix(true,false);
 kcR.set(0,-.292,.012).applyMatrix4(A_.matrixWorld);const m=[kcR.x,kcR.y,kcR.z];volta3(A_.matrixWorld,[0,-.285,.008],[.056,0,0],[0,.012,.06],6,.82,0);
 kcS.set(s*.035,-.43,-.02).applyMatrix4(A_.matrixWorld);kcS.x=lerp(kcS.x,m[0],.4);kcS.z=lerp(kcS.z,m[2],.4);const k=[kcS.x,m[1]-.17,kcS.z];pedaco(m,k,.85,0);pedaco(k,[k[0]+.03,k[1]-.1,k[2]+.02],.85,0,.17);return m}
function porteiras(dt){for(const I of ISL){if(!I.port)continue;const d=hypot(PL.x-I.x-I.port.position.x,PL.z-I.z-I.port.position.z);I.port.visible=d<150;if(d>70)continue;const[x,z]=doFarol(I.lg.cercado,0,CERCA[I.nc].f),X=I.x+x,Z=I.z+z,pt=(o,r)=>hypot(o.x-X,o.z-Z)<r;let a=pt(PL,2.3);if(!a)for(const P of PAR.values())if(P.on&&pt(P,2.3)){a=true;break}if(!a)for(const q of GD.values())if(q.vs>.3&&pt(q,1.5)){a=true;break}
  const al=a?1:0,v=lerp(I.ab,al,firme(a?9:4,dt));if(abs(v-al)<.002&&I.ab===al)continue;if(d<22&&(a&&I.ab<.03||!a&&I.ab>.97&&!I.pfs)){I.pfs=!a;sonoro('porta',I.x+I.port.position.x,I.z+I.port.position.z,24,a?1:0)}if(a)I.pfs=false;I.ab=abs(v-al)<.002?al:v;I.port.rotation.y=I.lg.cercado[2]+I.ab*1.75;I.port.updateMatrixWorld(true);if(d<AR*1.6)SPA.suja=true}}
function gados(dt){porteiras(dt);tombaG(dt);assando(dt);nCo=0;const nos=new Set();
 for(const a of GD.values()){const K=a.jan?a.jan===meuId?jg.g:PAR.get(a.jan)?.r:null,ox=a.x,oz=a.z;let vai=a.ty;a.K=null;
  if(K&&K.visible){a.K=K;const p=K.position,q=K.rotation,f=firme(7,dt);a.gu=lerp(a.gu,a.u,f);a.gw=lerp(a.gw,a.w,f);const[x,z]=doJan(p,q.y,a.gu,a.gw),y=p.y+CV[2]*K.scale.x-a.gw*sin(q.x)+a.gu*sin(q.z);a.sub=min(1,(a.sub||0)+dt*2.5);a.x=lerp(a.x,x,a.sub);a.z=lerp(a.z,z,a.sub);a.y=lerp(a.y,y,a.sub);a.na=false;if(a.mas)vai=q.y+(a.gu>0?.5:-.5);a.vs=lerp(a.vs,a.mas?0:a.tv,firme(9,dt))}
  else{const f=firme(8,dt);if(hypot(a.tx-a.x,a.tz-a.z)>14){a.x=a.tx;a.z=a.tz}a.x=lerp(a.x,a.tx,f);a.z=lerp(a.z,a.tz,f);const h=pisa(a.x,a.z,a.y),o=ondaR(a.x,a.z)-(a.k==2?.5:.3);a.na=h<o;a.y=lerp(a.y,max(h,o),firme(14,dt));a.vs=lerp(a.vs,a.tv,firme(9,dt))}
  a.yaw+=dif(a.yaw,vai)*firme(8,dt);const D=hypot(a.x-cam.position.x,a.z-cam.position.z),v=D<(leve?60:110);a.g.visible=v;if(!v){if(a.b0)a.b0.visible=a.b1.visible=false;continue}a.g.position.set(a.x,a.y,a.z);vidaG(a,dt,D);
  // no convés ele inclina junto com a jangada
  if(a.K){a.g.quaternion.setFromAxisAngle(kEY,a.yaw-K.rotation.y).premultiply(K.quaternion)}else a.g.rotation.set(0,a.yaw,0);
  {const d=QL>0&&D<QA.gente+(a.det?1:0)&&temG(a.k,a.id%3,!!a.fi,QL)?QL:0;if(d!==(a.det||0)){a.det=d;a.b.m.geometry=peleG(a.k,a.id%3,!!a.fi,d).g}}
  if(D<45)poseG(a,dt);falaG(a,D,dt);
  if((a.jp||a.mas||a.dn)&&!a.fi&&D<46){const c=COLEIRA[a.k],ca=a.b.cab;ca.updateWorldMatrix(true,false);volta3(ca.matrixWorld,c.c,c.u,c.v,a.k?9:7,c.e,1);
   if(a.jp||a.mas){let Q=null,ch=-99;
    if(a.jp){const eu=a.jp===meuId,P=eu?null:PAR.get(a.jp),p=eu?H:P&&P.g.visible?P.p:null;if(p)Q=segura(p,eu?H.g:P.g,eu?PL.yaw:P.g.rotation.y,a,eu&&PL.golpe>=0?.35:1);if(!a.K)ch=chaoEm(a.x,a.z)}
    else if(K&&K.visible){K.updateMatrixWorld();const M=K.matrixWorld;kcP.set(a.x,a.y,a.z);const e=doJan(K.position,K.rotation.y,0,.5*K.scale.x),q=atan2(a.x-e[0],a.z-e[1])-K.rotation.y;kcR.set(sin(q)*.135,.87,.5+cos(q)*.135).applyMatrix4(M);Q=[kcR.x,kcR.y,kcR.z];
     // nó: três voltas no mastro e uma sobra pendurada. Um por jangada
     if(!nos.has(a.jan)){nos.add(a.jan);for(const[y,r,t]of[[.80,.128,.012],[.85,.131,-.012],[.90,.127,.01]])volta3(M,[0,y,.5],[r,t,0],[0,0,r],9,1.15,0);const s=[[.02,.9,.635],[-.045,.8,.655],[.03,.73,.645],[.015,.6,.64]].map(v=>{kcP.set(...v).applyMatrix4(M);return[kcP.x,kcP.y,kcP.z]});for(let i=1;i<4;i++)pedaco(s[i-1],s[i],1.1,0,i*.14)}}
    // a corda sai da coleira, do lado de quem puxa
    if(Q){kcS.set(c.c[0]+(a.k==1?0:c.v[0]),c.c[1]+(a.k==1?c.v[1]:c.v[1]),c.c[2]+c.v[2]).applyMatrix4(ca.matrixWorld);const o=[kcS.x,kcS.y,kcS.z];corda3(o,Q,ch,sin(uT.value*1.9+a.id)*.035)}}}}
 mCor.count=nCo;mCor.visible=nCo>0;if(nCo){for(const[b,k]of[[mCor.instanceMatrix,16],[mCor.instanceColor,3],[mCor.geometry.attributes.aC,1]]){b.clearUpdateRanges();b.addUpdateRange(0,nCo*k);b.needsUpdate=true}}}
/* pernas de três ossos: o pé pisa em um ponto do chão e fica parado ali enquanto o corpo passa por cima; o joelho (ou o jarrete, atrás) dobra o que for preciso.
   ang: ângulo de um ponto visto de cima, 0 para baixo. Cada perna guarda os tamanhos do corpo parado */
const angG=(y,z)=>atan2(-z,-y);
function pernasG(b){if(b.pn)return b.pn;const O=b.O,r=[];for(const n of['f1','f2','t1','t2'])if(O[n+'b']){const[hx,hy,hz]=O[n],[,ky,kz]=O[n+'b'],[,fy,fz,,to]=O[n+'c'],a=hypot(ky-hy,kz-hz),l=hypot(fy-ky,fz-kz),k0=angG(ky-hy,kz-hz),l0=angG(fy-ky,fz-kz),f0=angG(fy-hy,fz-hz);r.push({n,o:b[n],p:b[n+'b'],q:b[n+'c'],hx,hy,hz,fy,fz,to,a,l,k0,l0,s:k0<f0?-1:1,at:n[0]=='t'})}return b.pn=r}
// põe o pé em (y, z), com o casco girado em t; oy, oz: quanto o corpo levou a raiz da perna
function pisaG(P,y,z,t,oy,oz,de,dq){let hy=P.hy+oy,hz=P.hz+oz,dy=y-hy,dz=z-hz,d=hypot(dy,dz)||.001;const m=(P.a+P.l)*.9985;if(d>m){const e=min(d-m,.07)/d;hy+=dy*e;hz+=dz*e;dy=y-hy;dz=z-hz;d=hypot(dy,dz)}d=clamp(d,abs(P.a-P.l)+.004,m);
 const g=angG(dy,dz),A=Math.acos(clamp((P.a*P.a+d*d-P.l*P.l)/(2*P.a*d),-1,1)),k=g+P.s*A,ky=-P.a*cos(k),kz=-P.a*sin(k),q1=k-P.k0,q2=angG(dy-ky,dz-kz)-P.l0;P.o.position.y=hy;P.o.position.z=hz;
 P.o.rotation.x=lerp(q1,dq[0],de);P.p.rotation.x=lerp(dif(0,q2-q1),dq[1],de);P.q.rotation.x=lerp(dif(0,t-q2),dq[2],de);P.o.rotation.z=dq[3]*de*(P.hx>0?1:-1)}
/* passada. of: atraso de cada perna; du: parte do ciclo com o pé no chão; S: quanto ele anda para trás nesse tempo. fi: fase, 0 a 1. Devolve [altura, z, giro do casco] */
const PASG=[0,0,0];
function passoG(P,p,du,S,al,mo){const g=P.fz-P.to,h=P.fy;let t,y=0,z;p-=Math.floor(p);if(p<du){const s=p/du;z=P.to+S*(.5-s);t=ss(.68,1,s)*.62*mo}else{const s=(p-du)/(1-du),e=s*s*(3-2*s);z=P.to+S*(e-.5);y=al*pow(sin(PI*s),.8);t=(s<.3?lerp(.62,1.05,s/.3):lerp(1.05,-.16,ss(.3,.88,s))*(s>.88?1-(s-.88)/.12:1))*mo}
 // o casco gira na ponta: o tornozelo sobe junto
 const c=cos(t),n=sin(t);PASG[0]=y+h*c-g*n;PASG[1]=z+h*n+g*c;PASG[2]=t;return PASG}
/* o que cada animal faz quando está parado: come, olha em volta, se sacode e, depois de um bom tempo quieto, deita */
function humorG(a,dt,w){if(w>.12||a.na||a.jp){a.par=0;a.tH=.6+random();a.hum=0;return}a.par+=dt;if((a.tH-=dt)>0)return;const r=random(),L=a.K?9:20;
 a.hum=a.par>L&&r<.5?4:a.hum==4&&r<.6?4:r<(a.K?.15:.62)?1:r<.9?2:3;a.tH=a.hum==4?16+random()*22:a.hum==3?1.5:a.hum==2?2.4+random()*2.4:4+random()*5;if(a.hum==2){a.oy=(random()-.5)*1.7;a.ox=random()*.25-.18}}
// deitado: coxa, canela e pé, e quanto abre para o lado. Frente e trás de cada um
const DEITA=[[[.54,-1.73,1.19,0]],[[-1.16,2.53,-.07,.14],[-1.50,3.05,-.10,.22]],[[-1.20,2.66,.02,.12],[-1.47,2.98,-.10,.20]]];
function poseG(a,dt){const b=a.b,k=a.k,g=!k,cb=k==2,q=a.q,t=uT.value+a.id*1.3,w=ss(.05,.7,a.vs),tr=ss(1.35,2.0,a.vs)*(g?0:1),r=g?ss(1.7,3.4,a.vs):ss(2.9,3.8,a.vs);humorG(a,dt,ss(.12,.85,a.vs));
 const vai=(n,v,f)=>q[n]=lerp(q[n],v,firme(f,dt));vai('com',a.hum==1?1:0,3.4);vai('de',a.hum==4?1:0,1.9);vai('ol',a.hum==2?1:0,3);vai('sac',a.hum==3?1:0,7);vai('na',a.na?1:0,5);
 a.hy=lerp(a.hy||0,a.hum==2?a.oy+(a.tH<1.3?-a.oy*1.5:0):0,firme(3.2,dt));
 // o ciclo anda na medida do chão percorrido, então o pé não escorrega
 const PN=pernasG(b),te=a.te||(k?1.12:1.2),S0=g?lerp(.24,.40,r):cb?lerp(lerp(.46,.56,tr),.80,r):lerp(lerp(.34,.42,tr),.58,r),du=lerp(g?.62:lerp(.64,.50,tr),g?.42:.36,r),S=S0*(a.fi?.8:1)*w,na=q.na;a.fa+=dt*(a.na?6.5:2*PI*a.vs/te*du/(S0*(a.fi?.8:1)*max(w,.3)));if(a.fa>6283.1853)a.fa-=2000*PI;
 const f=a.fa,fi=f/(2*PI),mo=w,de=q.de,ac=1-de,re=sin(t*(de>.5?1.3:2.1)),ro=a.K?a.K.rotation.z:0,rx=a.K?a.K.rotation.x:0,raiz=b.raiz,co=b.corpo,ca=b.cab,O=b.O,c=q.com,DE=DEITA[k];
 if(b.boc)b.boc.rotation.x=0;const su=min(1,(a.dor||0)/.22);
 if(g){
  // ciscar: baixa a cabeça, raspa o chão com um pé e o outro, dá um passinho e bica
  const h=(t*.42)%1,ra=c>.6?ss(.0,.06,h)*ss(.4,.34,h)*(1-mo):0,pe=(t*.42|0)%2,bi=c>.6&&h>.44&&h<.92?pow(max(0,sin((h-.44)*2*PI*6.25)),2):0,ab=max(ra*.35,bi*.62,c*.12),cai=-(a.fi?.095:.185)*de-(.018+.012*r)*mo;
  const pit=ab*.75+c*.1+.16*r-.1*q.sac-rx*.4-.20*su,lx=sin(f)*.02*mo*(1-r);raiz.position.set(0,cai+re*.003,0);co.position.set(lx,O.corpo[1]+(.012*(1-r)*-cos(2*f)+.03*r*sin(2*f+.4))*mo-ab*.03+na*.02+q.sac*.03,0);co.rotation.set(pit,sin(f)*.07*mo,-sin(f)*.07*mo*(1-.5*r)-ro*.7);
  const cp=cos(pit),sp=sin(pit);PN.forEach((P,i)=>{const oy0=P.hy-O.corpo[1],oy=oy0*cp-P.hz*sp-oy0+co.position.y-O.corpo[1],oz=oy0*sp+P.hz*cp-P.hz;let v=passoG(P,fi+i*.5,du,S,lerp(.055,.10,r)*(a.fi?.7:1)*mo,mo),y=v[0]-cai,z=v[1],u=v[2];
   // pé que raspa: levanta, estica para a frente e puxa a terra para trás
   if(ra>.02&&i==pe){const x=(h*7.5)%1,s=x<.35?ss(0,.35,x):1-ss(.35,1,x);z+=ra*lerp(-.075,.085,s);y+=ra*(x<.35?.045*sin(x/.35*PI):0);u+=ra*(x<.35?.5*sin(x/.35*PI):.12);if(x>.86&&!a.rs&&!a.K&&QL&&hypot(a.x-PL.x,a.z-PL.z)<16){solta(a.x-sin(a.yaw)*.12,a.y+.04,a.z-cos(a.yaw)*.12,'#a98a5c',2,{f:.9,vy:.9,g:-5,s:.022,v:.5})}a.rs=x>.86}
   if(na>.01){const p=f*1.0+i*PI;y=lerp(y,P.fy-cai+.02+.03*sin(p),na);z=lerp(z,P.fz-.05+.07*cos(p),na);u=lerp(u,.5+.5*sin(p),na)}pisaG(P,y,z,u,oy,oz,de,DE[0])});
  // a cabeça fica parada no ar enquanto o corpo passa e avança de uma vez a cada passo
  const hp=(2*fi+.12)%1,pz=(hp<.62?.5-hp/.62:ss(.62,1,hp)-.5)*mo*(1-r);ca.position.z=O.cab[2]-O.corpo[2]+pz*.052+r*.03;ca.position.y=O.cab[1]-O.corpo[1]-de*.05-r*.02-abs(pz)*.008;const cx=ra*.7+bi*1.45+c*(1-bi)*.42*(ra>.1?0:1)+r*.42+de*.12+q.sac*-.3+(1-mo)*.05*sin(t*1.9)-na*.05;
  // olha com um olho e depois com o outro, em viradas curtas e secas
  a.tO=(a.tO??0)-dt;if(a.tO<0){a.tO=.35+random()*1.3;a.ov=(random()-.5)*(a.hum==1?.5:1.1);a.oz=(random()-.5)*.5}a.oq=lerp(a.oq||0,a.ov*(1-mo*.7)*ac,firme(16,dt));a.oi=lerp(a.oi||0,a.oz*(1-mo)*ac*(1-c*.6),firme(12,dt));ca.rotation.set(cx,a.hy*ac*.6,0);
  b.ros.rotation.set(-pit*.8-r*.34-c*.10*(1-bi)-pz*.10+bi*.15+de*.1,a.hy*.4*ac+a.oq,a.oi);b.boc.rotation.x=max(a.fala*(.25+.25*sin(t*24)),bi>.5?.3:0,r*.18);
  if(b.rb)b.rb.rotation.set(-.12*r+.06*sin(2*f)*mo+.16*q.sac*sin(t*34)-.1*c+de*.1,sin(f)*.06*mo+sin(t*.7)*.05*(1-mo),0);
  // asas: batem na corrida, na água e quando ela se espreguiça
  const ba=max(r,na*.45,q.sac),as=ba*(.55+.55*sin(t*(r>.3?27:19)))+de*.1+.02*re+.03*abs(sin(f))*mo;b.aE.rotation.set(-.12*ba,0,as);b.aD.rotation.set(-.12*ba,0,-as);
  if(r>.6&&QL&&random()<dt*2.2&&hypot(a.x-PL.x,a.z-PL.z)<22)solta(a.x,a.y+.4,a.z,CG[0][a.id%3].a,1,{f:.7,vy:1.1,g:-1.1,s:.035,a:.4,v:1.1});return}
 /* porco e cabra: andando, um pé de cada vez (trás e frente do mesmo lado); trotando, em diagonal; fugindo, galope: os de trás juntam embaixo do corpo, empurram, e há um instante com os quatro no ar */
 const OF=[lerp(lerp(.75,.5,tr),.55,r),lerp(lerp(.25,1,tr),.42,r),lerp(lerp(0,0,tr),.10,r),lerp(.5,.5+.5*r,1)],pg=f-2*PI*.94,gal=cos(pg)*r*mo,emp=sin(f-.5)*r*mo,mor=sin(t*(cb?8.5:6.3)),cai=-(cb?.40:.185)*de-c*ac*.012-(cb?.022:.016)*mo+max(0,gal)*(cb?.085:.05)+(1-r)*tr*mo*.018*cos(2*f+1.2),pu=cb?max(0,sin(t*1.7))**6*.16:0;
 const pit=-emp*(cb?.13:.10)+c*(cb?.20:.15)-na*.14-rx*.45-.10*su+(1-r)*mo*.018*sin(2*f),fl=-gal*(cb?.26:.18)-de*.06,yaC=sin(f)*.045*mo*(1-r)+(cb?0:c*sin(t*.9)*.05),cy=O.corpo[1]+re*.004*(1+de)+(1-r)*mo*.008*cos(2*f);
 raiz.position.set(0,cai,0);co.position.set(sin(f)*.010*mo*(1-r),cy,0);co.rotation.set(pit,yaC,-sin(f+.6)*.035*mo*(1-r)-ro*.65+q.sac*sin(t*31)*.07+de*.07);b.tr.rotation.set(fl,-2*yaC,sin(f+.6)*.05*mo*(1-r)+q.sac*sin(t*31+.9)*.06);
 const cp=cos(pit),sp=sin(pit),ct=cos(fl),st=sin(fl),ty=O.tr[1]-O.corpo[1],tz=O.tr[2];
 PN.forEach((P,i)=>{let y0=P.hy-O.corpo[1],z0=P.hz;if(P.at){const y=y0-ty,z=z0-tz;y0=ty+y*ct-z*st;z0=tz+y*st+z*ct}const oy=y0*cp-z0*sp+cy-P.hy,oz=y0*sp+z0*cp-P.hz;let v=passoG(P,fi+OF[i],du,S,(cb?lerp(.085,.17,r):lerp(.05,.10,r))*(P.at?.9:1)*mo,mo),y=v[0]-cai,z=v[1],u=v[2];
  if(na>.01){const p=f+(i==0||i==3?0:PI);y=lerp(y,P.fy-cai+.05+.05*sin(p),na);z=lerp(z,P.fz+.12*cos(p),na);u=lerp(u,.45+.5*sin(p),na)}pisaG(P,y,z,u,oy,oz,de,DE[P.at?1:0])});
 // pastar e fuçar: o pescoço desce, a cabeça fica paralela ao chão, puxa e mastiga
 const no=sin(2*f+.7)*mo*(1-r);ca.rotation.set(c*(cb?1.72:.80)-pit*.7+emp*.10+no*(cb?.055:.04)+a.ox*q.ol*ac*.5+de*(cb?.06:.26)-na*(cb?.3:.42)-r*(cb?-.18:.02)-a.fala*.14-.30*su,a.hy*(cb?.6:.7)-yaC*.8+(cb?0:c*sin(t*1.6)*.34)+sin(t*.37)*.06*(1-mo),q.sac*sin(t*31)*.2);
 ca.position.y=O.cab[1]-O.corpo[1];ca.position.z=O.cab[2]+(cb?c*.03:0);const mas=max(c,de*(sin(t*.13+a.id)>.1?.8:0))*(cb?1:.6);
 if(b.ros)b.ros.rotation.set(-c*.34-pu*c*1.3-no*.05-r*.20+a.ox*q.ol*ac*.6-a.fala*.2+c*mor*.03,a.hy*.4,a.hy*.10+q.sac*sin(t*31+.7)*.22);b.boc.rotation.set(mas*(.09+.09*mor)+a.fala*(.20+.12*sin(t*26))+r*.05,cb?mas*.07*cos(t*8.5):0,0);
 // orelhas: viram para o som, abanam de vez em quando e deitam na corrida
 for(const s of LADO){const o=s>0?b.oE:b.oD,h=(t*.31+(s>0?0:.37))%1,ab=h<.09?sin(h/.09*PI*3)*.5:0;if(cb)o.rotation.set(-.35*r+.1*no,s*(-.35*r+.12*sin(t*.5+s)),s*(.12*sin(t*.43+s*2)+ab*.7+.18*r-.12*c));else o.rotation.set(-.40*r+.10*no+ab*.5+.08*c*mor,0,s*(ab*.45-.10*r+.05*sin(t*.6+s)))}
 // rabo: abana sem parar, mais depressa quando come
 const rb=.12+.3*max(0,sin(t*.8+a.id))+c*.22+r*.2;b.rb.rotation.set(cb?(r*.5-.1*de):0,sin(t*(cb?13:9))*rb,sin(t*(cb?9:7))*rb*.5);
 if(r>.5&&!a.K&&!a.na&&QL&&random()<dt*5&&hypot(a.x-PL.x,a.z-PL.z)<24)solta(a.x,a.y+.06,a.z,a.y<1.6?'#efd79b':'#8fae6a',1,{f:.7,vy:.8,g:-2,s:.06,c:1})}
/* vozes: baixinhas, de vez em quando, um animal por vez */
let tVoz=0;function falaG(a,D,dt){a.fala=max(0,a.fala-dt*1.6);if(estado=='inicio'||medindo)return;if(D<20){const r=a.tv>3?4:1;if((a.ts-=dt*r)<=0){a.ts=13+random()*30;if(performance.now()>tVoz&&a.hum!=4){tVoz=performance.now()+1600;a.fala=1;SOM[['cacareja','grunhe','bale'][a.k]](ss(21,3,D),a.id)}}}}
/* ───────── piratas: bots do servidor (servidor/piratas.js). O corpo é o mesmo boneco das pessoas, com roupa escura; cada um entra em BI como um bicho, então golpe, flecha e barra de vida já valem ───────── */
/* saco do roubo: pano franzido, amarrado com corda, com remendo e ouro saindo pela boca. q: 0 Leve ou longe, 1 Média, 2 Alta (com trama e relevo) */
const SACOS=[],sacoR=q=>SACOS[q]||(SACOS[q]=(()=>{const F=forja(q>1,771,q>1),N=[9,16,28][q],M=[5,9,16][q],pf=[[0,.03],[.08,.19],[.22,.285],[.42,.305],[.62,.25],[.78,.155],[.88,.078],[.93,.082],[1,.135]],
 raio=t=>{let i=0;while(i<pf.length-2&&t>pf[i+1][0])i++;const[a,b]=pf[i],[c,d]=pf[i+1],k=clamp((t-a)/(c-a),0,1);return lerp(b,d,k*k*(3-2*k))},ff=(a,t)=>1+.05*sin(a*2+1.2)*ss(0,.3,t)*(1-ss(.6,.85,t))+(q?.13:.06)*sin(a*(q>1?9:7)+t*2)*ss(.55,.9,t)+(q>1?.018*sin(a*5+t*17)*ss(.05,.3,t):0),
 pt=(a,t)=>{const r=raio(t)*ff(a,t);return[sin(a)*r,-.29+.66*t+(t>.95?.012*sin(a*9):0),cos(a)*r*.92]},at=(i,j)=>{const t=i/M,a=j/N*2*PI,e=.012,p=pt(a,t),b=pt(a+e*4,t),d=pt(a,min(1,t+e)),g=pt(a,max(0,t-e)),u=[b[0]-p[0],b[1]-p[1],b[2]-p[2]],w=[d[0]-g[0],d[1]-g[1],d[2]-g[2]],n=[w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]],l=-(hypot(...n)||1),s=.62+.38*ss(0,.4,t)+.24*(ff(a,t)-1)/.13*ss(.5,.8,t);return[p,n.map(v=>v/l*(1)),F.cor('#b8915a',0,s),[a*.3,t*.7],9,0]};
 for(let i=0;i<M;i++)for(let j=0;j<N;j++)F.quad(at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j));
 // boca aberta por dentro, remendo costurado, corda com nó e pontas, moedas
 const sup=(a,t,f=1.03)=>{const p=pt(a,t);return[p[0]*f,p[1],p[2]*f]},ps=[P(new T.CircleGeometry(.12,7).rotateX(-PI/2),'#4a3318',[0,.345,0]),P(new T.TorusGeometry(.086,.019,q?5:3,q?12:7),'#6a4523',[0,.305,0],[PI/2,0,0],1,.06)];
 for(const[x,z,r]of q?[[.03,.02,.3],[-.05,-.03,1.2],[.01,-.06,2],[-.03,.055,.8],[.065,-.03,.5]]:[[0,.02,.4],[-.02,-.03,1]])ps.push(P(new T.CylinderGeometry(.045,.045,.013,q>1?12:7),['#ffd24a','#f0b638'][q&&x>0?1:0],[x,.365,z],[r,0,.5],1,.05));
 const re=(a0,a1,t0,t1,c)=>{const n=q>1?4:2;for(let i=0;i<n;i++){const a=lerp(a0,a1,i/n),b=lerp(a0,a1,(i+1)/n);ps.push(P(lado4(sup(a,t0),sup(b,t0),sup(b,t1),sup(a,t1)),c,[0,0,0],[0,0,0],1,.04))}};re(-.35,.45,.26,.5,'#8b6a3e');if(q)re(2.3,2.9,.38,.58,'#96723f');
 if(q){for(const[t,s]of[[.26,1],[.5,1]])for(let i=0;i<5;i++){const a=-.3+i*.17,p=sup(a,t,1.045);ps.push(P(cub(.007,.034,.006),'#e6d6ac',p,[0,a,0],1,.02))}
  ps.push(P(galho([[.08,.305,.03,.014],[.15,.24,.10,.013],[.17,.13,.16,.012],[.16,.06,.19,.01]],q>1?6:4),'#6a4523'),P(galho([[.07,.305,.05,.014],[.10,.22,.16,.013],[.08,.12,.23,.011]],q>1?6:4),'#7a5230'),P(ico3(.03,0),'#6a4523',[.085,.31,.04],[0,0,0],[1,.8,1],.05))}
 F.poe(ps,q>1?4:0);return F.fecha()})());

function criaPi(id,k,I){const f=FB[k],n=id&3,pi=k==5||k==13?5:n+1,p=boneco(pessoaGeo(4,0,null,true,pi)),g=new T.Group();g.add(p.g);g.rotation.order='YXZ';g.scale.setScalar(f.e);const sc=new T.Mesh(sacoR(0),mS);sc.castShadow=true;sc.position.set(.10,1.24,-.43);sc.rotation.set(-.16,.25,-.12);sc.visible=false;g.add(sc);
 const e={id,k,f,I,g,p,pi,sc,b0:sBar(mB0),b1:sBar(mB1),x:null,hp:100,golpe:-1,dor:0,passo:random()*9,vs:0,yaw:0,cai:0,al:0,n,fl:0,ay:0,la:1};S.add(g,e.b0,e.b1);BI.set(id,e);return e}
function pirata(e,dt,q){
 const g=e.g;if(e.cai){const t0=e.cai,t=e.cai+=dt,k=ss(0,.5,t);g.rotation.x=-1.5*k;g.position.y=e.y+.16*k-max(0,t-1.7)*.7;if(t0<.42&&t>=.42&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x-sin(e.yaw)*.8,e.y+.1,e.z-cos(e.yaw)*.8,'#d9c49a',7,{e:.9,f:1.6,vy:1.3,g:-5,s:.08,c:.7});poseia(e.p,{modo:0,vel:0,passo:0,golpe:-1,mart:-1,dor:1-k,pega:-1,ar:false,vy:0},dt);if(t>2.6)tiraB(e);return}
 const mx=e.tx-e.x,mz=e.tz-e.z;if(hypot(mx,mz)>9){e.x=e.tx;e.z=e.tz}else{e.x+=mx*q;e.z+=mz*q}e.yaw+=dif(e.yaw,e.ty)*q;e.dor=max(0,e.dor-dt*1.8);e.vs=lerp(e.vs,e.v||0,1-Math.exp(-dt*10));e.passo+=dt*cadencia(e.vs);if(e.golpe>=0&&(e.golpe+=dt)>.85)e.golpe=-1;
 const N=NAV.get(e.I.i),bo=e.fl&1&&N;let y=e.ay;if(bo)y=N.g.position.y+CV[2]*N.g.scale.x;e.y=e.y==null||bo&&e.y<-20?y:bo?y:lerp(e.y,y,1-Math.exp(-dt*12));g.position.set(e.x,e.y,e.z);g.rotation.set(0,e.yaw,0);
 const D=hypot(e.x-cam.position.x,e.z-cam.position.z);g.visible=D<150;e.sc.visible=!!(e.fl&2);if(!g.visible){e.b0.visible=e.b1.visible=false;return}
 {const d=QL>0&&D<QA.gente+(e.det?1:0)?QL:0;if(d!==e.det){e.det=d;e.p.malha.geometry=pessoaGeo(4,0,null,!d,e.pi);e.sc.geometry=sacoR(d);e.sc.material=d>1?mTo:mS}}empunha(e.p,e.fl&8?'fM':e.fl&4?null:'fL');
 e.p.malha.castShadow=!e.fan&&D<42;if(D<90)poseia(e.p,{modo:0,vel:e.vs,passo:e.passo,golpe:e.golpe>=0?min(.99,e.golpe/.85):-1,mart:-1,dor:e.dor,tipo:e.fl&8?'lenha':'luta',pega:-1,arr:!!(e.fl&4),ar:false,vy:0},dt);
 if(e.dor<=.05)e.im=0;else if(!e.im){e.im=1;if(D<60){impacto(e.x,e.y+1.2,e.z,.75,1);solta(e.x,e.y+1.2,e.z,'#fff3c4',6,{f:4,vy:2.4,g:-10,s:.035,v:.35})}}
 const v=e.hp<100||hypot(PL.x-e.x,PL.z-e.z)<8;e.b0.visible=e.b1.visible=v;if(v){const h=e.y+2.25*e.f.e,w=e.k==13?2.2:e.k==5?1.35:.95,z=max(.001,e.hp/100);e.b0.position.set(e.x,h,e.z);e.b0.scale.set(w+.08,.17,1);e.b1.position.copy(e.b0.position);e.b1.center.set(.5/z,.5);e.b1.scale.set(w*z,.1,1)}}
/* a jangada deles. NAV: ilha -> { g, f (fase: 1 vindo, 2 em terra, 3 fugindo, 4 indo embora, 5 afundando), n (vivos), n0, sq (levam o roubo), ab (quanto falta para abrir o baú, 0 a 1), s (segundos até a praia, -1 = o farol ainda não viu) } */
const NAV=new Map();
function chegaNavios(l){const vi=new Set();for(const[i,x,z,yaw,f,n,n0,sq,ab,s]of l||[]){vi.add(i);let N=NAV.get(i);if(!N){const g=malhaJ(4,3);g.scale.setScalar(JAN.vela);S.add(g);N={i,g,x,z,yaw,sub:0};NAV.set(i,N);if(f==1)sonoro('corneta',x,z,420)}if(hypot(N.x-x,N.z-z)>30){N.x=x;N.z=z}Object.assign(N,{tx:x,tz:z,ty:yaw,f,n,n0,sq,ab,s})}for(const[i,N]of NAV)if(!vi.has(i)){S.remove(N.g);NAV.delete(i)}pintaPiratas()}
function navios(dt){for(const N of NAV.values()){const q=firme(6,dt);N.x=lerp(N.x,N.tx,q);N.z=lerp(N.z,N.tz,q);N.yaw+=dif(N.yaw,N.ty)*q;const s=sin(N.yaw),c=cos(N.yaw),a=ondaR(N.x+s*2.4,N.z+c*2.4),b=ondaR(N.x-s*2.4,N.z-c*2.4),l=ondaR(N.x+c*2,N.z-s*2),r=ondaR(N.x-c*2,N.z+s*2);N.sub=N.f==5?N.sub+dt*.5:0;
 N.g.visible=hypot(N.x-cam.position.x,N.z-cam.position.z)<520;N.g.position.set(N.x,max((a+b+l+r)/4+.16,alt(N.x,N.z)+.3)-N.sub,N.z);N.g.rotation.set(-atan2(a-b,4.8)*.8+N.sub*.12,N.yaw,atan2(l-r,4)*.8+N.sub*.2);
 if((N.f==1||N.f==4)&&random()<dt*5&&hypot(N.x-PL.x,N.z-PL.z)<90)for(const k of[-2,2])solta(N.x+s*3*(N.f==4?-1:1)+c*k,.2,N.z+c*3*(N.f==4?-1:1)-s*k,'#f2fffd',1,{f:.8,vy:1.6,g:-8,s:.05,v:.55,e:.5})}}
// a pancada dos piratas em uma peça da casa: lascas, barulho e, se mudou de estágio, a parede redesenhada
function racha(d){const I=LUG[d.i];if(!I||!I.pc)return;const p=I.pc.get(d.k);if(!p)return;const[t,i,j,r,y]=p,x=I.x+i*3+(r?0:1.5),z=I.z+j*3+(r?1.5:0),D=hypot(x-PL.x,z-PL.z);if(d.h>0)I.dn[d.k]=d.h;else delete I.dn[d.k];
 if(D<55){const m=d.h>0?1:4;for(const c of['#a8713f','#e0b075'])solta(x,y+1.2,z,c,(QL?5:3)*m,{e:d.h>0?.7:2,f:2.6,vy:2.4,g:-10,s:.06,v:.9});if(d.h<=0)solta(x,y+.5,z,'#cbb690',12,{e:2.2,f:1.6,vy:1,g:-1.5,s:.12,c:1.2});sonoro(d.h>0?'madeira':'quebra',x,z,60);if(D<40){if(!calmo&&D<14)tremor=max(tremor,d.h>0?.07:.3)}}
 if(d.h>0&&estagios(I.dn)!==I.es)refazParedes(I)}
let pirU='';
function pintaPiratas(){const e=$('pir');let N=null;for(const q of NAV.values())if(LUG[q.i]===MINHA||hypot(LUG[q.i].x-PL.x,LUG[q.i].z-PL.z)<70)N=!N||LUG[q.i]===MINHA?q:N;if(!N||N.f==5||N.f==4||N.f==1&&N.s<0||estado=='inicio'){if(!e.hidden)e.hidden=true;pirU='';return}
 const meu=LUG[N.i]===MINHA,a=N.f==1?'Piratas chegando':N.f==3?N.sq?'Estão levando o saque!':'Piratas fugindo':N.ab>0?'Abrindo '+(meu?'o seu':'o')+' baú!':'Piratas na ilha',b=N.f==1?`Na praia em ${N.s} s`:N.f==3&&N.sq?'Derrube quem está com o saco':`Restam ${N.n} de ${N.n0}`,k=a+b+(N.ab>0?round(N.ab*20):'');if(k===pirU)return;pirU=k;
 e.className=N.ab>0||N.f==3&&N.sq?'perto':'';e.innerHTML=ico('lanca')+`<span><b>${a}</b><small>${b}</small>${N.ab>0?`<i><i style="width:${round(N.ab*100)}%"></i></i>`:''}</span>`;e.hidden=false}
const FANT=new WeakMap(),mFanta=m=>{let f=FANT.get(m);if(!f){f=m.clone();f.onBeforeCompile=m.onBeforeCompile;f.customProgramCacheKey=m.customProgramCacheKey;f.transparent=true;f.opacity=.62;f.color.set('#8dffe0');if(f.emissive)f.emissive.set('#0e6b58');FANT.set(m,f)}return f};
function criaB(id,k,I){if(FB[k].gen){const e=criaPi(id,k,I);e.fan=e.p.fan=1;e.p.malha.material=mFanta(e.p.malha.material);e.p.malha.castShadow=false;return e}if(FB[k].pir)return criaPi(id,k,I);const b=vive(moldeB(k)),g=b.g,f=FB[k];if(QL)preparaB(k,QL);g.scale.setScalar(f.e);const e={id,k,f,I,g,b,b0:sBar(mB0),b1:sBar(mB1),x:null,hp:100,golpe:-1,dor:0,passo:random()*9,vs:0,yaw:0,cai:0,al:0,gi:0,qx:0,qz:0,n:id&7,la:id%2?1:-1};S.add(g,e.b0,e.b1);BI.set(id,e);return e}
const tiraB=e=>{S.remove(e.g,e.b0,e.b1);(e.p?e.p.malha:e.b.m).skeleton.dispose();BI.delete(e.id)};
function fotoB(d){
 const vi=new Set();for(const[i,l]of d.l){const I=i==MOLI.i?MOLI:LUG[i];if(!I||!I.m)continue;for(const[id,k,x,z,yaw,hp,golpe,vs,ay,fl]of l){vi.add(id);let e=BI.get(id);if(!e){e=criaB(id,k,I);if(k==10)sonoro('monstro',x,z,110);e.x=x;e.z=z;e.yaw=yaw}if(e.cai)continue;if(hp<e.hp&&e.hp-hp>.5)e.dor=e.p?1:.22;if(e.p){e.ay=ay;e.fl=fl|0}e.tx=x;e.tz=z;e.ty=yaw;e.hp=hp;e.v=vs;if(e.esc&&golpe>-2&&hypot(x-PL.x,z-PL.z)<30){sonoro('silva',x,z,34);solta(x,e.y+.1,z,'#e8d3a0',12,{e:.7,vy:2.6,f:2})}e.esc=golpe==-2;if(golpe>=0&&e.golpe<0){e.golpe=golpe;if(e.k>5&&hypot(x-PL.x,z-PL.z)<30)e.k==6?sonoro('rosna',x,z,34):e.k==7?sonoro('urra',x,z,60):e.k==8?sonoro('silva',x,z,30):0}}}
 for(const e of BI.values())if(!vi.has(e.id)&&!e.cai)tiraB(e);chegaNavios(d.n);
 const u=new Map(d.u.map(s=>[s[0],s]));TUB.forEach((s,i)=>{const q=u.get(i);if(!q){s.on=false;return}s.tx=q[1];s.tz=q[2];s.ty=q[3];if(!s.on||hypot(s.x-q[1],s.z-q[2])>25){s.x=q[1];s.z=q[2];s.yaw=q[3]}s.on=true})}
/* patas do caranguejo: cada ponta pisa em um lugar e fica ali enquanto o corpo anda; depois levanta, avança e pisa de novo. A coxa gira para o lado do pé e o joelho dobra o que for preciso */
const qB1=new T.Quaternion(),qB2=new T.Quaternion(),vB1=V(),vB2=V(),EIY=V(0,1,0),LPA=hypot(...PJ),LPB=hypot(PP[0]-PJ[0],PP[1]-PJ[1]),EL0=atan2(PJ[0],PJ[1]),EL1=atan2(PP[0]-PJ[0],PP[1]-PJ[1]);
function patasB(b){return b.pb||(b.pb=LADO.flatMap(s=>PATA.map(([z,g],i)=>{const l=(s>0?'E':'D')+i,q=i==3?.9:1,dx=s*cos(g),dz=sin(g);return{o:b['l'+l],p:b['m'+l],s,i,q,h:b.O['l'+l],n:V(-dz,0,dx),g:atan2(dx,dz),x:s*.48+dx*PP[1]*q,z:z+dz*PP[1]*q}})))}
const giraP=(P,yw,t1,t2)=>{P.o.quaternion.setFromAxisAngle(EIY,yw).multiply(qB1.setFromAxisAngle(P.n,t1));P.p.quaternion.setFromAxisAngle(P.n,t2)};
function pisaP(P,x,y,z,hx,hy,hz){const vx=x-hx,vy=y-hy,vz=z-hz,r=hypot(vx,vz),a=LPA*P.q,l=LPB*P.q,d=clamp(hypot(r,vy),abs(a-l)+.01,(a+l)*.998),e=atan2(vy,r)+Math.acos(clamp((a*a+d*d-l*l)/(2*a*d),-1,1)),t1=e-EL0;P.o.position.set(hx,hy,hz);giraP(P,dif(P.g,atan2(vx,vz)),t1,dif(0,atan2(vy-a*sin(e),r-a*cos(e))-EL1-t1))}
/* pose do bicho: garras que abrem quando ele percebe você, bote com preparo e pancada em meio segundo (é quando o servidor tira a vida) */
function poseB(e,dt,d){
 const b=e.b,v_=e.vs/e.f.e,w=ss(.08,1.1,e.vs),t=uT.value+e.id*1.7,g=e.golpe,h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,r=e.k==3?.6:1,S0=clamp(.20+.075*v_,.2,.46),du=.58;
 e.fp=((e.fp??e.n*.13)+dt*v_*du/S0)%1;const f=e.fp*2*PI;
 e.al=lerp(e.al,d<e.f.ag*1.15||e.hp<100&&d<22?1:0,1-Math.exp(-dt*6));
 const k1=g>=0?ss(0,.32,g)*(1-ss(.42,.5,g)):0,k2=g>=0?ss(.42,.5,g)*(1-ss(.58,.85,g)):0,c=b.corpo;
 c.position.set(sin(f)*.012*w,.45+sin(2*f)*.012*w+sin(t*2.1)*.010*(1-w)-.10*h+.11*k1-.07*k2-.03*e.al*(1-w),-.12*k1+.28*k2-.1*h);c.rotation.set(-.40*k1+.32*k2-.22*h-.07*e.al,sin(f)*.035*w,sin(f+.8)*.035*w);c.scale.set(1+.1*h,1-.16*h,1+.1*h);
 // os pés se alternam em dois grupos de quatro; ele corre de lado, então o passo segue o rumo do corpo no mundo
 const mx=sin(-e.gi||0)*S0*w,mz=cos(e.gi||0)*S0*w,inq=(e.n&3);for(const P of patasB(b)){let p=(e.fp+(P.i%2)*.5+(P.s>0?0:.5)+P.i*.03)%1,x=P.x,z=P.z,y=0;if(p<du){const s=.5-p/du;x+=mx*s;z+=mz*s}else{const s=(p-du)/(1-du),q=s*s*(3-2*s)-.5;x+=mx*q;z+=mz*q;y=.15*sin(PI*s)*w}
  // parado: de vez em quando troca uma pata de lugar; no preparo do bote as da frente saem do chão
  if(P.i==inq&&w<.9){const q=max(0,sin(t*.9+P.s)-.90)*10*(1-w);y+=.10*q;x+=P.s*.05*q}if(P.i==0){y+=k1*.34;z+=k1*.16+k2*.10;x-=P.s*.10*k1}x*=1+.05*h+.03*e.al;
  vB1.set(P.h[0],P.h[1]-.45,P.h[2]).multiply(c.scale).applyEuler(c.rotation);pisaP(P,x,y,z,vB1.x+c.position.x,vB1.y+c.position.y,vB1.z+c.position.z)}
 for(const l of['E','D']){const s=l=='E'?1:-1,m=s>0?.8:1.05,o=.06+.07*sin(t*1.9+s)+e.al*(.16+.16*sin(t*6.5*r+s*1.4)),x=b['b'+l];x.rotation.set(sin(t*1.25+s)*.05-.5*e.al*m-.95*k1*m+.75*k2+sin(f+s)*.05*w,s*(.2*e.al+.38*k1-.5*k2)+sin(f+s)*.07*w,s*.10*e.al*sin(t*1.7+s));b['p'+l].rotation.x=-lerp(o+.50*k1,-.08,k2);
  const v=clamp(dif(e.g.rotation.y,atan2(PL.x-e.x,PL.z-e.z)),-.6,.6)*(d<16?1:0),y=b['o'+l];y.rotation.set(-.12*k1+.1*sin(t*1.1+s)*(1-e.al)+.5*h,lerp(y.rotation.y,v,1-Math.exp(-dt*7)),s*-.05+.06*sin(t*.8+s*2));y.scale.setScalar(1-.3*h)}}
// levou o golpe final: salta, vira de barriga para cima, as patas encolhem e tremem, e a areia engole
function caiB(e,dt){
 const t0=e.cai,t=e.cai+=dt,s=e.f.e,k=min(1,t/.42),q=k*k*(3-2*k),b=e.b;if(t<.7)e.b.m.material=mBi;
 e.g.rotation.set(0,e.g.rotation.y,q*PI*e.la);e.g.position.y=e.y+(sin(PI*k)*.8+q*.83+(t>.42&&t<.68?sin((t-.42)/.26*PI)*.13:0)-max(0,t-1.7)*1.25)*s;
 if(t0<.42&&t>=.42&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x,e.y+.1,e.z,e.k==1?'#ffffff':e.k==0?'#e6d3a0':'#6b5f5c',round(7*s),{e:1.1*s,f:1.8,vy:1.6,g:-6,s:.09,c:.6});
 const u=Math.exp(-max(0,t-.4)*2.2),z=ss(.1,.6,t);for(const P of patasB(b)){P.o.position.set(...P.h);const tr=sin(t*26+P.i*1.9+P.s)*u;giraP(P,-P.s*(P.i-1.5)*.14*z,-z*.25+tr*.16,-z*1.15+tr*.22)}for(const l of['E','D']){const x=l=='E'?1:-1;b['b'+l].rotation.set(-z*.5+sin(t*17+x)*.15*u,-x*z*.45,0);b['p'+l].rotation.x=-.40*z}
 b.corpo.position.set(0,.45,0);b.corpo.rotation.set(0,0,0);b.corpo.scale.set(1,1,1)}
/* lobo e urso: passo e corrida pelas quatro pernas; no golpe o lobo dá o bote e o urso levanta e desce as patas. Cobra: ondula, e se ergue quando percebe alguém */
function poseF(e,dt,d){
 const b=e.b,t=uT.value+e.id*1.7,g=e.golpe,k=e.k,v_=e.vs/e.f.e,w=ss(.08,1,e.vs),h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,k1=g>=0?ss(0,.32,g)*(1-ss(.42,.5,g)):0,k2=g>=0?ss(.42,.5,g)*(1-ss(.58,.85,g)):0;
 e.al=lerp(e.al,!e.esc&&(d<e.f.ag*1.25||e.hp<100&&d<22)?1:0,1-Math.exp(-dt*6));const A=e.al;
 if(k==8){e.sob=lerp(e.sob??(e.esc?0:1),e.esc?0:1,1-Math.exp(-dt*(e.esc?3:14)));const s=e.sob;e.fp=(e.fp||0)+dt*(1.5+v_*3.2);e.g.position.y-=(1-s)*.125*e.f.e;
  const a=lerp(.55,.42,w)*lerp(1,.75,A),c=(1-s)*.55;['b1','b2','b3','b4','b5'].forEach((n,i)=>b[n].rotation.set(0,sin(e.fp-i*1.05-.6)*a+c,0));b.corpo.rotation.set(0,sin(e.fp)*.22*(1-A*.6),0);
  const er=A*s*(1-k2*.85)+k1*.35;b.a1.rotation.set(-.62*er+.10*k2,sin(e.fp+.9)*.3*(1-A),0);b.a2.rotation.set(-.55*er-.05*k2,sin(e.fp+1.7)*.3*(1-A)+sin(t*1.7)*.14*A,0);b.cab.rotation.set(1.05*er-.35*k1-.10*k2,sin(t*1.7+.6)*-.12*A-c*.5,sin(t*1.1)*.05);
  b.corpo.position.set(0,.07,-.16*k1+.34*k2);b.corpo.scale.set(1+.15*h,1-.2*h,1);const l=!e.esc&&(t*1.4%1)<.35?1:.02;b.lin.scale.set(1,1,l);b.lin.rotation.x=sin(t*34)*.25;b.boc.rotation.x=(.05*A*s*(.6+.4*sin(t*2.3))+.75*k1+1.05*k2)*(1-k2*.15);{const q=1-s,o=q>.03;b.mon.position.y=o?.125*q:-.4;b.mon.scale.set(o?.55+.45*q:.001,o?q:.001,o?.55+.45*q:.001);b.a2.rotation.x-=.13*q;b.cab.rotation.x-=.03*q}return}
 const u=k==7,co=u?ss(3,4.6,e.vs):ss(2.6,4,e.vs),pas=u?.95:.62;e.fp=((e.fp??e.n*.13)+dt*v_/(pas*(1.7+co*1.3)))%1;const f=e.fp*2*PI,am=(u?.42:.50)*w*(1+co*.35);
 // andando, as pernas em diagonal; correndo, as da frente juntas e as de trás juntas
 for(const[n,a,c]of[['f1',0,0],['f2',PI,.5],['t1',PI,PI],['t2',0,PI+.5]]){const p=f+lerp(a,c,co),q=n[0]=='t';b[n].rotation.x=-sin(p)*am+(q?.10*A:0);b[n+'b'].rotation.x=(q?-1:1)*-max(0,cos(p))*am*(q?1.25:-1.35)*1;b[n+'c'].rotation.x=max(0,cos(p))*am*.6}
 const R=b.raiz,er=u?k1*.85+(g>=0?ss(.42,.46,g)*0:0):0,zt=-.5;R.rotation.x=-er+k2*(u?.10:.06)-.05*h;R.position.set(0,zt*sin(-er)+abs(sin(f))*(.02+.05*co)*w-(u?0:.07*k1),zt-zt*cos(er)+(u?.35*k2:-.14*k1+.55*k2));
 if(u){for(const n of['t1','t2'])b[n].rotation.x+=er*.95;for(const n of['f1','f2']){b[n].rotation.x+=-1.35*k1-.35*k2;b[n+'b'].rotation.x+=-.5*k1}}else for(const n of['f1','f2']){b[n].rotation.x+=-.55*k2+.25*k1;b[n+'b'].rotation.x+=-.5*k1}
 const c=b.corpo;c.rotation.set(sin(f+.6)*.09*co*w,0,sin(f)*.03*w*(1-co));c.scale.set(1+.07*h,1-.10*h+(1-w)*.012*sin(t*2),1+.05*h);
 const ol=clamp(dif(e.g.rotation.y,atan2(PL.x-e.x,PL.z-e.z)),-.8,.8)*(d<18&&A>.3?1:0);e.ol=lerp(e.ol||0,ol,1-Math.exp(-dt*6));
 b.cab.rotation.set((u?.16:.10)-.16*A*(1-k2)-.30*k1*(u?0:1)+.22*k2+sin(t*.9)*.05*(1-A)+er*.6,e.ol+sin(t*.5)*.25*(1-A)*(1-w),0);b.boca.rotation.x=.004+A*(.14+.05*sin(t*7))+.50*k1+.12*k2*(1-k2);b.rb.rotation.set(u?0:.25-.55*A,sin(t*(A>.5?3:1.6))*.22,0)}
// caiu: o lobo e o urso tombam de lado; a cobra vira de barriga
function caiF(e,dt){const t0=e.cai,t=e.cai+=dt,k=min(1,t/.5),q=k*k*(3-2*k),b=e.b,s=e.f.e;if(e.f.mol){for(const n of['s0','s1','s2','s3','s4','s5','s6'])if(b[n])b[n].rotation.x=lerp(b[n].rotation.x,sin(t*9+n.charCodeAt(1))*.35,1-Math.exp(-dt*6));e.y-=dt*(1.2+t*2.6);e.g.position.y=e.y;if(t0<.05||t0<.6&&t>=.6)solta(e.x,.1,e.z,'#eafffb',12,{e:1.2,vy:4,f:2});return}
 if(t<.7)e.b.m.material=mBi;e.g.rotation.set(0,e.g.rotation.y,q*(e.k==8?PI:PI*.5)*e.la);e.g.position.y=e.y+(e.k==8?.14*q:e.k==7?.34*q:.13*q)*s+sin(PI*k)*.22*s-max(0,t-1.7)*1.1*s;
 for(const n in b)if(b[n].isBone&&/^[ft]\db?$/.test(n))b[n].rotation.x=lerp(b[n].rotation.x,n[2]?.5:-.25+(n[0]=='t'?.4:0),1-Math.exp(-dt*5));if(b.cab)b.cab.rotation.x=lerp(b.cab.rotation.x,.35,1-Math.exp(-dt*4));if(b.boca)b.boca.rotation.x=.3;
 if(t0<.42&&t>=.42&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x,e.y+.1,e.z,e.k==7?'#ffffff':'#d9c8a0',round(8*s),{e:1.1*s,f:1.8,vy:1.6,g:-6,s:.09,c:.6})}
/* polvo: a cabeça boia atrás da jangada; cada tentáculo balança, levanta para trás e cai em cima de onde a pessoa estava (e.vs: a que distância) */
const MOLI={i:LUG.length,x:0,z:0,sink:0,m:{}},BATE1=[.05,.12,.22,.30,.28,.22,.12],BATE2=[.34,.32,.26,.18,.10,.02,-.06];
function bichoM(e,dt,q){
 const k=1-Math.exp(-dt*9);if(hypot(e.tx-e.x,e.tz-e.z)>8){e.x=e.tx;e.z=e.tz}else{e.x+=(e.tx-e.x)*k;e.z+=(e.tz-e.z)*k}e.yaw+=dif(e.yaw,e.ty)*k;e.dor=max(0,e.dor-dt);if(e.golpe>=0&&(e.golpe+=dt*LENTO)>.85)e.golpe=-1;e.nas=min(1,(e.nas||0)+dt*.55);
 const t=uT.value+e.id*2.1,b=e.b,g=e.golpe,n=ss(.20,1,e.nas),d=hypot(PL.x-e.x,PL.z-e.z),a=ondaR(e.x,e.z),h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,g0=g-dt*LENTO;e.b.m.material=e.dor>.12?mBiF:mBi;
 if(e.k==10){e.y=a-1.9*(1-n)-.24+sin(t*1.1)*.07;e.g.position.set(e.x,e.y,e.z);e.g.rotation.set(sin(t*.9)*.05,e.yaw,sin(t*.7)*.05);b.corpo.scale.set(1+.04*sin(t*1.6)+.08*h,1-.05*sin(t*1.6)-.10*h,1);for(const s of LADO)b[s>0?'bE':'bD'].rotation.set(sin(t*1.1+s)*.07,sin(t*.8+s*2)*.12,s*(sin(t*1.3+s)*.09-.03))}
 else{e.y=a-4.4*(1-n)-.35;e.g.position.set(e.x,e.y,e.z);e.g.rotation.set(0,e.yaw,0);const k1=g>=0?ss(0,.30,g)*(1-ss(.40,.5,g)):0,k2=g>=0?ss(.40,.5,g)*(1-ss(.62,.85,g)):0,D=clamp(((e.v||e.dg||3)-1)/3.6,0,1);if(e.v)e.dg=e.v;
  for(let i=0;i<7;i++){const s=b['s'+i],o=(1-k2)*(1-k1*.6);s.rotation.set((sin(t*1.35-i*.7)*.13+.045*i-.06)*o-.20*k1*(i<5?1:-.6)+lerp(BATE1[i],BATE2[i],D)*1.42*k2+h*.10*(i>2?-1:0),0,sin(t*1.05-i*.8+1)*.12*o)}
  if(g0<.5&&g>=.5){const x=e.x+sin(e.yaw)*(e.dg||3),z=e.z+cos(e.yaw)*(e.dg||3);if(d<40){solta(x,.6,z,'#eafffb',12,{e:.8,vy:3.6,f:3});solta(x,.6,z,'#c79458',4,{e:.6,vy:2.4,f:2});sonoro('tentaculo',x,z,50);if(!calmo&&d<14)tremor=max(tremor,.30*(1-d/14))}}
  if(e.nas<.9&&random()<dt*26&&d<60)solta(e.x,a+.1,e.z,'#f2fffd',2,{e:.8,vy:3,f:1.6,g:-8,s:.07})}
 if(e.dor<=0)e.im=0;else if(!e.im){e.im=1;if(d<50){const y=e.y+(e.k==9?1.7:1);impacto(e.x,y,e.z,.9,0);solta(e.x,y,e.z,'#5b2b6e',8,{f:3,vy:2.4,g:-9,s:.05,v:.5})}}
 {const n=QL>0&&d<QA.gente*2+(e.det?1:0)&&temB(e.k,QL)?QL:0;if(n!==(e.det||0)){e.det=n;e.b.m.geometry=moldeB(e.k,n).g}}
 const v=e.nas>.6;e.b0.visible=e.b1.visible=v;if(v){const y=a+(e.k==9?3.5:1.35),w=.95,q=max(.001,e.hp/100);e.b0.position.set(e.x,y,e.z);e.b0.scale.set(w+.08,.17,1);e.b1.position.copy(e.b0.position);e.b1.center.set(.5/q,.5);e.b1.scale.set(w*q,.1,1)}}
/* vulto do polvo por baixo d'água: aparece antes dele subir e depois fica mais fraco, embaixo da jangada. Uma chamada, só enquanto ele está ali */
const mVul=(()=>{const m=new T.Mesh(new T.PlaneGeometry(2,2,12,12).rotateX(-PI/2),new T.ShaderMaterial({uniforms:{uT,uA:{value:0}},transparent:true,depthWrite:false,vertexShader:`uniform float uT;varying vec2 vL;void main(){vL=position.xz;vec4 w=modelMatrix*vec4(position,1.);vec2 c=w.xz;
 w.y=.3*sin(c.x*.11+uT*.9)+.22*sin(c.y*.14-uT*1.1+c.x*.05)+.12*sin((c.x+c.y)*.23+uT*1.7)+.07*sin((c.x-c.y)*.5+uT*2.1)+.09;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT,uA;varying vec2 vL;void main(){float d=length(vL),g=atan(vL.y,vL.x)*8.+sin(d*7.-uT*1.6)*1.3+sin(uT*.7)*.6,b=1.-smoothstep(.26,.62,d),r=smoothstep(.10,.55,cos(g)*.5+.5-d*.50)*(1.-smoothstep(.66,1.,d));gl_FragColor=vec4(.008,.030,.055,max(b,r*.85)*uA);
 #include <colorspace_fragment>
}`}));m.renderOrder=5.5;m.visible=false;m.frustumCulled=false;S.add(m);return m})();
function vulto(){let c=null,x=0,z=0,n=0;for(const e of BI.values())if(e.f.mol){if(e.k==10)c=e;else if(!e.cai){x+=e.x;z+=e.z;n++}}const u=mVul.material.uniforms.uA,q=c&&!c.cai?c.nas||0:0;if(!q||hypot(c.x-PL.x,c.z-PL.z)>70){mVul.visible=false;return}
 u.value=ss(0,.16,q)*(1-.45*ss(.45,1,q))*.78;if(n==4)mVul.position.set(x/4,0,z/4);else if(!mVul.visible)mVul.position.set(c.x,0,c.z);mVul.scale.setScalar(6.4+3.2*ss(0,.8,q));mVul.rotation.y=c.yaw;mVul.visible=true}
// o polvo está segurando esta jangada?
const presa=()=>{for(const e of BI.values())if(e.k==9&&!e.cai&&hypot(e.x-B.x,e.z-B.z)<6)return true;return false};
const meioB=e=>e.p?1.1:e.f.ht?e.f.ht*.55:.5;
function bichos(dt){
 navios(dt);const q=1-Math.exp(-dt*9);uBra.value=.6+.22*sin(uT.value*2.6);
 for(const e of BI.values()){
  if(e.p){pirata(e,dt,q);continue}if(e.cai){e.f.fera?caiF(e,dt):caiB(e,dt);if(e.cai>2.6)tiraB(e);continue}if(e.f.mol){bichoM(e,dt,q);continue}
  const mx=e.tx-e.x,mz=e.tz-e.z;if(hypot(mx,mz)>8){e.x=e.tx;e.z=e.tz}else{e.x+=mx*q;e.z+=mz*q}e.yaw+=dif(e.yaw,e.ty)*q;e.dor=max(0,e.dor-dt);
  const h=altI(e.I,e.x,e.z)-e.I.sink,g0=e.golpe;e.y=e.y==null?h:lerp(e.y,h,1-Math.exp(-dt*14));e.vs=lerp(e.vs,e.v||0,1-Math.exp(-dt*10));e.passo+=dt*(2+e.vs*1.7);if(e.golpe>=0&&(e.golpe+=dt)>.85)e.golpe=-1;
  const d=hypot(PL.x-e.x,PL.z-e.z),v=!e.esc&&(e.hp<100||d<9),s=e.f.e,bote=e.golpe>=0?ss(.42,.5,e.golpe)*(1-ss(.58,.85,e.golpe))*.3*s:0;
  // passeia meio de lado, como caranguejo, e fica de frente para brigar; o corpo acompanha a ladeira
  e.gi=lerp(e.gi,!e.f.fera&&e.golpe<0&&e.vs>.6&&d>4.5?.75*e.la:0,1-Math.exp(-dt*5));const y=e.yaw+e.gi;if(d<35&&++e.n%6==0||e.gx===undefined){e.gx=(altI(e.I,e.x+.6*s,e.z)-altI(e.I,e.x-.6*s,e.z))/(1.2*s);e.gz=(altI(e.I,e.x,e.z+.6*s)-altI(e.I,e.x,e.z-.6*s))/(1.2*s)}
  const c=cos(y),n=sin(y),k=1-Math.exp(-dt*8);e.qx=lerp(e.qx,-clamp(e.gx*n+e.gz*c,-.7,.7),k);e.qz=lerp(e.qz,clamp(e.gx*c-e.gz*n,-.7,.7),k);
  e.g.position.set(e.x+sin(e.yaw)*bote,e.y,e.z+cos(e.yaw)*bote);e.g.rotation.set(e.qx,y,e.qz);e.b.m.material=e.dor>.12?mBiF:mBi;if(e.dor<=0)e.im=0;else if(!e.im){e.im=1;if(d<50){impacto(e.x,e.y+.62*s,e.z,.62*s+.2,e.k==1?2:0);solta(e.x,e.y+.65*s,e.z,'#fff3c4',6,{f:5,vy:2.6,g:-10,s:.032,v:.32})}}{const D=hypot(e.x-cam.position.x,e.z-cam.position.z),n=QL>0&&D<QA.gente*max(1,s*.75)+(e.det?1:0)&&temB(e.k,QL)?QL:0;if(n!==(e.det||0)){e.det=n;e.b.m.geometry=moldeB(e.k,n).g}}
  if(d<80)e.f.fera?poseF(e,dt,d):poseB(e,dt,d);
  if(g0>=0&&g0<.5&&e.golpe>=.5&&(e.k==3&&d<14||e.k==11&&d<30)&&!calmo)tremor=max(tremor,e.k==11?.5*(1-d/30):.24*(1-d/14));if(e.k==11&&g0>=0&&g0<.5&&e.golpe>=.5&&d<50){impacto(e.x,e.y+.4,e.z,6.2,0);solta(e.x,e.y+.2,e.z,'#e6d3a0',26,{e:4.6,f:5,vy:3.4,g:-8,s:.16,c:.7,v:.8});sonoro('pancada',e.x,e.z,85)}if(g0>=0&&g0<.5&&e.golpe>=.5&&d<45)solta(e.x+sin(e.yaw)*1.15*s,e.y+.12,e.z+cos(e.yaw)*1.15*s,e.k==1?'#ffffff':e.k==0?'#e6d3a0':'#8a7a74',round(5*s),{e:.5*s,f:1.6,vy:1.5,g:-6,s:.075,c:.5,v:.5});
  e.b0.visible=e.b1.visible=v;if(v){const y=e.y+(e.f.ht?e.f.ht+.35:1.5*e.f.e),w=e.k==11?4.4:e.k==3?1.7:e.k==7?1.35:.95,q=max(.001,e.hp/100);e.b0.position.set(e.x,y,e.z);e.b0.scale.set(w+.08,.17,1);e.b1.position.copy(e.b0.position);e.b1.center.set(.5/q,.5);e.b1.scale.set(w*q,.1,1)}}}
function morreB(d){const e=BI.get(d.e);if(!e)return;const p=hypot(PL.x-e.x,PL.z-e.z)<60;if(d.a){if(p)solta(e.x,0,e.z,'#eafffb',14,{e:1});tiraB(e);return}e.cai=.001;e.b0.visible=e.b1.visible=false;if(p)sonoro('morreu',e.x,e.z,65,fimS(e));if(e.k==3&&p)aviso('Rei caranguejo derrotado');if(e.k==7&&p)aviso('Urso derrotado')}

/* ───────── partículas ───────── */
const NP=260,pt=[...Array(NP)].map(()=>({v:0})),mP=new T.InstancedMesh(ico3(1,0),new T.MeshLambertMaterial(),NP);mP.frustumCulled=false;mP.setColorAt(0,new T.Color());S.add(mP);let ip=0;
const cT=new T.Color(),zero=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<NP;i++)mP.setMatrixAt(i,zero);
function solta(x,y,z,cor,n,o={}){for(let i=0;i<n;i++){const p=pt[ip],a=random()*6.28,f=(o.f??3)*(.4+random());Object.assign(p,{x:x+(random()-.5)*(o.e??.4),y:y+(random()-.5)*(o.e??.4)*.6,z:z+(random()-.5)*(o.e??.4),vx:cos(a)*f*.6+(o.vx||0),vy:(o.vy??3)*(.6+random()*.7),vz:sin(a)*f*.6+(o.vz||0),g:o.g??-11,s:(o.s??.09)*(.6+random()*.8),c:o.c??0,a:o.a??1,v:o.h?o.v:(o.v??.8)*(.7+random()*.6),q:o.q??null,h:o.h||0});if(o.fixo)p.s=o.s;p.t=p.v;mP.setColorAt(ip,cT.set(cor).multiplyScalar(.85+random()*.3));ip=(ip+1)%NP}mP.instanceColor.needsUpdate=true}
let nViv=0;
function particulas(dt){let u=-1;for(let i=0;i<NP;i++)if(pt[i].v>0)u=i;if(u<0){mP.visible=false;nViv=0;return}mP.visible=true;mP.count=nViv=u+1;for(let i=0;i<=u;i++){const p=pt[i];if(p.v<=0)continue;p.v-=dt;if(p.v<=0){mP.setMatrixAt(i,zero);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.q!==null&&p.y<p.q&&p.vy<0){p.y=p.q;p.vy*=-.42;p.vx*=.6;p.vz*=.6}if(p.h&&p.t-p.v>p.h){const k=1-Math.exp(-dt*11);p.g=0;p.vy=p.vx=p.vz=0;p.q=null;p.x+=(PL.x-p.x)*k;p.y+=(PL.y+1.15-p.y)*k;p.z+=(PL.z-p.z)*k}const k=p.v/p.t,s=p.s*(p.c?(1+(1-k)*p.c)*min(1,k*3):min(1,k*2.5));M4.makeScale(s,s*p.a,s).setPosition(p.x,p.y,p.z);mP.setMatrixAt(i,M4)}mP.instanceMatrix.needsUpdate=true}

/* ───────── folhas soltas: caem em zigue-zague, pousam no chão e somem depois de um tempo. Uma chamada de desenho, só quando há alguma ───────── */
const NFO=44,FOL=[...Array(NFO)].map(()=>({v:0})),mFol=(()=>{const g=new T.BufferGeometry(),p=[],n=[],c=[],U_=[0,.16,.46,.8,1],W_=[0,.30,.40,.25,0],a=new T.Color('#3f8c36'),b=new T.Color('#ffffff'),q=new T.Color(),v=U_.map((u,i)=>[-1,0,1].map(s=>{q.set('#79b85a').lerp(b,.25+u*.6+(s?0:.12));return[[s*W_[i],Math.sin(u*PI)*.10+abs(s)*W_[i]*.22,u-.5],V(-s*.42,1,-cos(u*PI)*.3).normalize().toArray(),q.toArray()]})),t3=(...l)=>{for(const[i,j]of l){p.push(...v[i][j][0]);n.push(...v[i][j][1]);c.push(...v[i][j][2])}};
 for(const j of[0,1]){t3([0,1],[1,j],[1,j+1]);for(let i=1;i<3;i++){t3([i,j],[i+1,j],[i+1,j+1]);t3([i,j],[i+1,j+1],[i,j+1])}t3([3,j],[4,1],[3,j+1])}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 const m=new T.InstancedMesh(g,mT,NFO);m.frustumCulled=false;m.setColorAt(0,q);m.visible=false;S.add(m);return m})();let iFo=0;
// e: espalha; f: força para cima; rx e rz: rumo de quem passou
function soltaFolha(x,y,z,n,e=.4,f=1,rx=0,rz=0){const ca=Math.atan2(cam.position.z-z,cam.position.x-x);for(let i=0;i<n;i++){const p=FOL[iFo],a=i%3==2?random()*2*PI:ca+(random()-.5)*2.6,k=.5+random()*.9;Object.assign(p,{v:1,x:x+cos(a)*e*(.35+random()*.65),y:y+random()*e*.5,z:z+sin(a)*e*(.35+random()*.65),vx:cos(a)*k*f*.7+rx*f*.9,vy:f*(.8+random()*.9),vz:sin(a)*k*f*.7+rz*f*.9,w:random()*6.28,wv:3+random()*1.8,az:random()*6.28,gi:(random()-.5)*3,t:.23+random()*.11,no:0,fi:2.6+random()*2});mFol.setColorAt(iFo,cT.set(['#6fb93c','#86c944','#5aa638'][floor(random()*3)]));iFo=(iFo+1)%NFO}mFol.instanceColor.needsUpdate=true}
function folhasNoAr(dt){let u=-1;for(let i=0;i<NFO;i++)if(FOL[i].v>0)u=i;if(u<0){mFol.visible=false;return}mFol.visible=true;mFol.count=u+1;
 for(let i=0;i<=u;i++){const p=FOL[i];if(p.v<=0){mFol.setMatrixAt(i,zero);continue}let ti=0,s=p.t;
  if(!p.no){p.w+=dt*p.wv;const h=sin(p.w);p.vy+=(-.95-.35*(1-abs(h))-p.vy)*min(1,dt*3.2);const fr=Math.exp(-dt*1.9);p.vx*=fr;p.vz*=fr;p.x+=(p.vx+cos(p.az)*cos(p.w)*.75)*dt;p.z+=(p.vz-sin(p.az)*cos(p.w)*.75)*dt;p.y+=p.vy*dt;p.az+=p.gi*dt;ti=h*.95;const c=max(chaoEm(p.x,p.z),-.02)+.015;if(p.y<=c&&p.vy<0){p.y=c;p.no=1;p.ti=ti*.12}}
  else{p.fi-=dt;ti=p.ti;if(p.fi<.5)s*=max(0,p.fi/.5);if(p.fi<=0){p.v=0;mFol.setMatrixAt(i,zero);continue}}
  M4.makeRotationFromEuler(EU.set(ti,p.az,ti*.4,'YXZ'));EU.order='XYZ';M4.scale(vB.set(s,s,s)).setPosition(p.x,p.y,p.z);mFol.setMatrixAt(i,M4)}mFol.instanceMatrix.needsUpdate=true}

/* ───────── efeitos de luta: risco do golpe, estocada e anel de impacto. Uma chamada de desenho para todos, só quando há algum ───────── */
const NRI=18,IMP=[],mRis=(()=>{const g=new T.BufferGeometry(),p=[],ix=[];for(let i=0;i<=14;i++)p.push(i/14,0,0,i/14,1,0);for(let i=0;i<14;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.setAttribute('aR',new T.InstancedBufferAttribute(new Float32Array(NRI*4),4));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`attribute vec4 aR;varying vec2 vL;varying vec4 vR;void main(){vL=position.xy;vR=aR;vec4 q;float x=position.x,y=position.y;
 if(aR.x<.5){float a=mix(-1.45,1.15,x),r=mix(.5,1.62,y);q=viewMatrix*instanceMatrix*vec4(sin(a)*r,(y-.5)*.12,cos(a)*r,1.);}
 else if(aR.x<1.5){q=viewMatrix*instanceMatrix*vec4((y-.5)*.2*(1.05-x),0.,.45+x*2.05,1.);q.y+=(y-.5)*.1*(1.05-x);}
 else{float a=x*6.2832,r=aR.z*(.2+.8*sqrt(aR.y));q=viewMatrix*vec4(instanceMatrix[3].xyz,1.);q.xy+=vec2(cos(a),sin(a))*r*mix(.62,1.,y);q.z+=.4;}
 gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform float uLuz;varying vec2 vL;varying vec4 vR;void main(){float a,p=vR.y;vec3 c=vec3(1.);
 if(vR.x<.5){float d=p*1.5-vL.x;a=smoothstep(0.,.05,d)*smoothstep(.62,.05,d)*vL.y*vL.y*smoothstep(1.,.86,vL.y)*1.5*(1.-smoothstep(.7,1.,p))*vR.z;}
 else if(vR.x<1.5){float d=p*1.45-vL.x;a=smoothstep(0.,.08,d)*smoothstep(.7,.05,d)*(1.-abs(vL.y*2.-1.))*(1.-smoothstep(.65,1.,p))*vR.z;}
 else a=(1.-p)*(1.-p)*vL.y*smoothstep(1.,.8,vL.y)*1.4;
 if(vR.w>1.5)c=vec3(.72,.93,1.);else if(vR.w>.5)c=vec3(1.,.42,.26);else c=vec3(1.,.97,.86);gl_FragColor=vec4(c*mix(.72,1.,uLuz),min(a,.85));
 #include <colorspace_fragment>
}`}),NRI);m.frustumCulled=false;m.renderOrder=8;m.visible=false;S.add(m);return m})();
// anel de impacto: cor 0 claro, 1 dano em gente, 2 gelo
function impacto(x,y,z,tam=.7,cor=0){if(IMP.length<9)IMP.push({x,y,z,tam,cor,t:0})}
function riscos(dt){
 let n=0;const a=mRis.geometry.attributes.aR,bota=(g,tp,x,y,z,yaw)=>{if(n>=NRI||!(g>=.34&&g<.74)||!(tp=='luta'||tp=='estoca'||tp=='lenha'))return;const l=tp=='estoca';M4.compose(vA.set(x,y+(l?1.22:1.12),z),QT.setFromEuler(eRi.set(l?.04:.06,yaw,l?0:-.42)),vB.set(1,1,1));mRis.setMatrixAt(n,M4);a.setXYZW(n++,l?1:0,(g-.34)/.4,tp=='lenha'?.5:.95,0)};
 if(!PL.bordo&&!PL.nada)bota(PL.golpe,PL.tipo,H.g.position.x,H.g.position.y,H.g.position.z,PL.yaw);
 for(const P of PAR.values())if(P.on&&P.golpe>=0&&P.modo==0&&hypot(P.x-PL.x,P.z-PL.z)<60)bota(P.golpe,P.tipo,P.g.position.x,P.g.position.y,P.g.position.z,P.g.rotation.y);
 for(let i=IMP.length-1;i>=0;i--){const q=IMP[i];if((q.t+=dt/.26)>=1){IMP.splice(i,1);continue}if(n>=NRI)continue;M4.makeTranslation(q.x,q.y,q.z);mRis.setMatrixAt(n,M4);a.setXYZW(n++,2,q.t,q.tam,q.cor)}
 mRis.visible=n>0;if(n){mRis.count=n;mRis.instanceMatrix.needsUpdate=a.needsUpdate=true}}
const eRi=new T.Euler(0,0,0,'YXZ');

/* ───────── clima: chuva, neve na ilha gelada e cinzas no vulcão. Só enfeite. Sai do relógio do jogo, então chove ao mesmo tempo para todo mundo ───────── */
const CLI={c:0,nu:0,neve:0,cinza:0,luz:0,raio:0,seco:0},cCt=new T.Color('#5f7688'),cCh=new T.Color('#a3b5c0'),cTm=new T.Color();
const chuvaEm=t=>{const s=floor(t/240),k=t/240-s;return hash(s*3.7+1.3,s*.91+5.1)<.3?(.6+.4*hash(s+9.1,2.3))*ss(0,.13,k)*ss(1,.87,k):0};
const pertoDe=b=>{let k=0;for(const I of ISL)if(I.m.b==b)k=max(k,ss(I.m.r+75,I.m.r+8,hypot(I.x-PL.x,I.z-PL.z)));return k};
// está debaixo de telhado
function noSeco(){for(const I of ISL){const x=PL.x-I.x,z=PL.z-I.z;if(abs(x)>45||abs(z)>45)continue;if(I.pc.size&&I.pc.has('t'+floor(x/3)+','+floor(z/3)))return true}return false}
function tempoAgora(){
 const t=(Date.now()+horaDif)/1000,fora=estado=='inicio'||medindo;const c=fora?0:chuvaEm(t),f=fora?0:pertoDe('gelo'),v=fora?0:pertoDe('vulcao');
 CLI.nu=c;CLI.c=c*(1-f)*(1-v*.75);CLI.neve=f*(.35+.65*c);CLI.cinza=v*(1-f)*(.55+.45*c);CLI.luz=0;CLI.raio=0;
 if(c>.62&&!calmo){const s=floor(t/9);if(hash(s*1.9+.7,s*.37+8.2)<.42){const q=t-s*9-1-6*hash(s+.5,3.1);if(q>0&&q<.7){CLI.luz=(Math.exp(-q*15)+.75*Math.exp(-abs(q-.24)*26))*min(1,q*40);CLI.raio=q<.3?s:0}}}}
const NGO=MOVEL?280:460,mGot=(()=>{const g=new T.BufferGeometry(),p=[],s=[],ix=[];for(let i=0;i<NGO;i++){const q=[random(),random(),random()];for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,0);s.push(...q)}const a=i*4;ix.push(a,a+1,a+2,a,a+2,a+3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aS',new T.Float32BufferAttribute(s,3));g.setIndex(ix);
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{...U,uTp:{value:0},uA:{value:1},uSeco:{value:new T.Vector4()}},transparent:true,depthWrite:false,vertexShader:`uniform float uT,uTp;uniform vec4 uSeco;attribute vec3 aS;varying vec2 vL;varying float vA,vE;
void main(){vec3 B=uTp<.5?vec3(24.,14.,24.):vec3(17.,11.,17.),p=aS*B,c=cameraPosition;vL=position.xy;float v=.8+fract(aS.y*7.3)*.4;vE=0.;
 if(uTp<.5){p.y-=uT*16.*v;p.x+=uT*2.4;}else if(uTp<1.5){p.y-=uT*1.2*v;p.x+=uT*.7+sin(uT*.9+aS.x*40.)*.6;p.z+=cos(uT*.7+aS.z*40.)*.6;}
 else{vE=step(.72,fract(aS.x*5.7));p.y+=uT*(vE>.5?.9:-.6)*v;p.x+=uT*.45+sin(uT*1.3+aS.z*40.)*.5;p.z+=sin(uT*.8+aS.x*40.)*.6;}
 p=mod(p-c,B)-B*vec3(.5,.42,.5)+c;vec4 q=viewMatrix*vec4(p,1.);vA=smoothstep(.7,2.2,-q.z)*smoothstep(15.,10.,-q.z);
 if(uTp<.5){vec3 u=normalize((viewMatrix*vec4(-.15,1.,0.,0.)).xyz);q.xyz+=u*position.y*.4;q.x+=position.x*(.009+.0015*-q.z);}
 else q.xy+=position.xy*(uTp<1.5?.034+.042*aS.z:(vE>.5?.026:.03+.03*aS.z));
 gl_Position=projectionMatrix*q;if(length(p.xz-uSeco.xy)<uSeco.z&&p.y<uSeco.w)gl_Position=vec4(2.,2.,2.,1.);}`,
 fragmentShader:`uniform vec3 uHor;uniform float uLuz,uTp,uA;varying vec2 vL;varying float vA,vE;void main(){float a=vA*uA;vec3 c;if(uTp<.5){c=mix(uHor,vec3(1.),.62);a*=.66*(1.-abs(vL.x))*(1.-vL.y*vL.y*.6);}
 else{a*=smoothstep(1.,.35,length(vL));if(uTp<1.5){c=mix(uHor,vec3(1.),.8)*mix(.6,1.,uLuz);a*=.92;}else{c=vE>.5?vec3(1.,.5,.13):vec3(.17,.15,.16)+uHor*.1;a*=vE>.5?.95:.7;}}gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=9;m.visible=false;S.add(m);return m})();
// raio ao longe: uma fita quebrada, na direção sorteada para aquele trovão
const mRaio=(()=>{const p=[];let x=0,y=1;const L=[[0,1,.012]];for(let i=1;i<9;i++){x+=(hash(i*2.3,4.1)-.5)*.26;y=1-i/8;L.push([x,y,.012*(1-i/10)])}for(let i=0;i<8;i++){const[a,b,w]=L[i],[c,d,v]=L[i+1];p.push(a-w,b,0,c-v,d,0,c+v,d,0,a-w,b,0,c+v,d,0,a+w,b,0)}for(const[i,s]of[[3,1],[5,-1]]){const[a,b,w]=L[i];p.push(a-w*.7,b,0,a+s*.17,b-.2,0,a+w*.7,b,0)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#eef4ff',fog:false,side:T.DoubleSide}));m.visible=false;m.frustumCulled=false;S.add(m);return m})();
let tGot=0;
function precipita(dt){
 const u=mGot.material.uniforms,[tp,k]=CLI.neve>CLI.c&&CLI.neve>=CLI.cinza?[1,CLI.neve]:CLI.cinza>CLI.c?[2,CLI.cinza]:[0,CLI.c];mGot.visible=k>.03;
 if(mGot.visible){u.uTp.value=tp;u.uA.value=min(1,.55+k);mGot.geometry.setDrawRange(0,round(NGO*(leve?.5:1)*min(1,.4+k*.7))*6);const s=noSeco();CLI.seco=lerp(CLI.seco,s?1:0,1-Math.exp(-dt*6));u.uSeco.value.set(PL.x,PL.z,CLI.seco*4.6,PL.y+7)}
 // pingos no chão e na água, longe dos telhados
 if(tp==0&&k>.1&&(tGot+=dt*k*(leve?10:24))>1){tGot%=1;const a=cy+(random()-.5)*2.4,d=1.5+random()*9,x=PL.x+sin(a)*d,z=PL.z+cos(a)*d;let co=false;for(const I of ISL)if(I.pc.size&&I.pc.has('t'+floor((x-I.x)/3)+','+floor((z-I.z)/3)))co=true;if(!co){const y=max(chaoEm(x,z),ondaR(x,z));if(y>-3)solta(x,y+.04,z,'#e6f2f7',2,{e:.06,f:.75,vy:1.25,g:-9,s:.021,v:.22})}
  if(MINHA&&MINHA.f&4&&hypot(PL.x-MINHA.x-MINHA.lg.chuva[0],PL.z-MINHA.z-MINHA.lg.chuva[1])<18){const x=MINHA.x+MINHA.lg.chuva[0],z=MINHA.z+MINHA.lg.chuva[1];solta(x,MINHA.lg.chuva[3]+1.72,z,'#bfe8f2',1,{e:.05,f:.05,vy:-.4,g:-9,s:.035,a:1.8,v:.32})}}
 mRaio.visible=CLI.raio>0;if(mRaio.visible){const a=hash(CLI.raio*.77+.2,5.5)*2*PI;mRaio.position.set(cam.position.x+sin(a)*430,-4,cam.position.z+cos(a)*430);mRaio.rotation.y=a+PI;mRaio.scale.set(170,150,1)}}

/* ───────── manchas: a sombra da qualidade leve. Um disco escuro e macio embaixo de cada coisa, puxado para o lado contrário do sol. Uma chamada de desenho para todas ───────── */
const NMA=110,MAF=[],TAM_M={graveto:[.5,.05,.28],pedrinha:[.42,.08,.36],palma:[2.5,1.7,.34],arvore:[2.35,1.5,.46],pinheiro:[1.65,1.2,.42],seca:[.95,.9,.34],rocha:[1.4,.3,.5],negra:[1.3,.5,.5],cristal:[.95,.6,.36],ferro:[1.25,.3,.5],ouro:[1.25,.3,.5],obsidiana:[1.25,.35,.5],arbusto:[.95,.2,.42]};
const TAM_C={graveto:[.62,.3],pedrinha:[.55,.42],rocha:[1.95,.66],negra:[1.5,.6],cristal:[1.2,.4],ferro:[1.7,.6],ouro:[1.7,.6],obsidiana:[1.7,.6],palma:[.72,.5],arvore:[1.3,.55],pinheiro:[1.0,.5],seca:[.95,.5],arbusto:[1.3,.45]};
const mMan=(()=>{const g=new T.PlaneGeometry(2,2).rotateX(-PI/2);g.setAttribute('aF',new T.InstancedBufferAttribute(new Float32Array(NMA),1).setUsage(T.DynamicDrawUsage));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-8,vertexShader:`attribute float aF;uniform float uLeve;varying vec2 vL;varying float vA;void main(){vL=position.xz;vec4 q=viewMatrix*instanceMatrix*vec4(position,1.);vA=aF*(1.-smoothstep(mix(17.,30.,uLeve),mix(27.,46.,uLeve),-q.z));gl_Position=projectionMatrix*q;vec4 b=projectionMatrix*vec4(q.xy,q.z+mix(.35,.05,uLeve),1.);gl_Position.z=b.z/b.w*gl_Position.w;}`,fragmentShader:`uniform float uLuz;varying vec2 vL;varying float vA;void main(){float r=dot(vL,vL);gl_FragColor=vec4(.02,.06,.12,vA*(1.-smoothstep(.12,1.,r))*mix(.55,1.,uLuz));}`}),NMA);m.frustumCulled=false;m.renderOrder=2;m.visible=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);S.add(m);return m})();
const decl=(I,x,z)=>[(altI(I,x+.7,z)-altI(I,x-.7,z))/1.4,(altI(I,x,z+.7)-altI(I,x,z-.7))/1.4];
// tamanho do encosto de sombra de cada bicho
const ENC=e=>e.p?.42:e.k==6?.58:e.k==7?1.0:e.k==8?.42:.76;
function manchas(){
 const on=estado!='inicio'||!!VIS;mMan.visible=on;if(mMan.renderOrder!=(leve?2:-1)){mMan.renderOrder=leve?2:-1;mMan.material.transparent=leve;mMan.material.blending=leve?T.NormalBlending:T.CustomBlending;mMan.layers.set(1)}if(!on)return;const L=U.uSol.value,h=hypot(L.x,L.z)||1,ux=-L.x/h,uz=-L.z/h,pu=min(1.5,h/(L.y+.18)),E=mMan.instanceMatrix.array,F=mMan.geometry.attributes.aF.array,fr=1-.55*CLI.nu;let n=0;
 // x,y,z do pé; r raio, al quanto a sombra se afasta do pé; gx e gz a inclinação do chão
 const poe1=(x,y,z,r,al,f,gx,gz)=>{if(n>=NMA)return;const d=al*pu,a=1+al*pu*.3/r,X=x+ux*d,Z=z+uz*d,j=n*16,sx=gx*ux+gz*uz,sz=-gx*uz+gz*ux;E[j]=ux*r*a;E[j+1]=sx*r*a;E[j+2]=uz*r*a;E[j+3]=0;E[j+4]=0;E[j+5]=1;E[j+6]=0;E[j+7]=0;E[j+8]=-uz*r;E[j+9]=sz*r;E[j+10]=ux*r;E[j+11]=0;E[j+12]=X;E[j+13]=y+gx*(X-x)+gz*(Z-z)+.045;E[j+14]=Z;E[j+15]=1;F[n++]=f*fr};
 if(QA.som){
  // com sombra de verdade: a mancha não anda com o sol e fica só no encosto
  const pe=(p,r,f)=>{const I=ilhaEm(p.x,p.z,1.7);if(I&&abs(p.y-alt(p.x,p.z))<.12)poe1(p.x,p.y,p.z,r,0,f,...decl(I,p.x,p.z))};if(!PL.bordo&&!PL.nada&&!morto)pe(H.g.position,.42,.42);for(const P of PAR.values())if(P.on&&P.g.visible&&P.modo==0&&hypot(P.x-PL.x,P.z-PL.z)<26)pe(P.g.position,.42,.42);
  for(const e of BI.values())if(e.y!=null&&!e.f.mol&&!e.fan&&!e.esc&&hypot(e.x-PL.x,e.z-PL.z)<26)poe1(e.x,e.y,e.z,ENC(e)*e.f.e,0,e.cai?.2:.45,e.gx||0,e.gz||0);
  for(const a of GD.values())if(a.y!=null&&!a.jan&&hypot(a.x-PL.x,a.z-PL.z)<26){const I=ilhaEm(a.x,a.z,1.2);if(I)poe1(a.x,a.y,a.z,(a.k?.44:.22)*(a.te||1),0,.42,...decl(I,a.x,a.z))}
  if(MINHA&&MINHA.bau&&hypot(MINHA.bau.x-PL.x,MINHA.bau.z-PL.z)<26)poe1(MINHA.bau.x,MINHA.bau.y,MINHA.bau.z,.95,0,.6,0,0);
  for(const o of MAF){const t=TAM_C[o.tipo],I=o.I;if(!t||o.k<.1||!I.m||o.cai)continue;if(!o.g)o.g=decl(I,o.x,o.z);poe1(o.x,o.y+.05-I.sink,o.z,t[0]*o.s*o.k,0,t[1],o.g[0],o.g[1])}
  mMan.count=n;mMan.instanceMatrix.needsUpdate=mMan.geometry.attributes.aF.needsUpdate=true;return}
 const gente=(g,no,y)=>{const p=g.position;if(no===true)return;const I=ilhaEm(p.x,p.z,1.7),ch=chaoEm(p.x,p.z,p.y),al=max(0,p.y-ch);if(I&&abs(ch-alt(p.x,p.z))<.03){const[a,b]=decl(I,p.x,p.z);poe1(p.x,ch,p.z,.52+al*.1,.22,.62/(1+al*1.2),a,b)}else if(no===1)poe1(p.x,p.y,p.z,.5,.1,.55,0,0);else poe1(p.x,max(ch,p.y-1.2),p.z,.5,.22,.6/(1+al),0,0)};
 gente(H.g,!!(PL.bordo||PL.nada||morto)||(CAR||naMinha()?1:0));for(const P of PAR.values())if(P.on&&P.g.visible&&P.modo==0&&hypot(P.x-PL.x,P.z-PL.z)<44)gente(P.g,P.cr?1:0);
 for(const e of BI.values())if(e.y!=null&&!e.f.mol&&!e.fan&&!e.esc&&hypot(e.x-PL.x,e.z-PL.z)<44){const s=e.f.e;poe1(e.x,e.y,e.z,ENC(e)*1.25*s,e.k==8?.05:.2*s,e.cai?.3:.55,e.gx||0,e.gz||0)}
 for(const a of GD.values())if(a.y!=null&&hypot(a.x-PL.x,a.z-PL.z)<40){const I=!a.jan&&ilhaEm(a.x,a.z,1.2),g=I?decl(I,a.x,a.z):[0,0];poe1(a.x,a.y,a.z,a.k?.52:.27,.12,.5,g[0],g[1])}
 if(MINHA&&MINHA.bau&&hypot(MINHA.bau.x-PL.x,MINHA.bau.z-PL.z)<40)poe1(MINHA.bau.x,MINHA.bau.y,MINHA.bau.z,.82,.25,.5,0,0);
 for(const o of MAF){const t=TAM_M[o.tipo],I=o.I;if(o.k<.1||!I.m)continue;if(!o.g)o.g=decl(I,o.x,o.z);poe1(o.x,o.y+.05-I.sink,o.z,t[0]*o.s*o.k,t[1]*o.s,t[2]*(o.cai?.4:1),o.g[0],o.g[1])}
 mMan.count=n;mMan.instanceMatrix.needsUpdate=mMan.geometry.attributes.aF.needsUpdate=true}

/* ───────── tubarões: corpo que ondula da cabeça à cauda, inclina nas curvas e abre a boca perto de quem nada ───────── */
const OSSOT={raiz:[0,0,0],cab:[0,0,.55,'raiz'],boca:[0,-.1,.95,'cab'],meio:[0,0,-.35,'raiz'],rabo:[0,.02,-1.2,'meio'],nE:[.36,-.12,.42,'raiz'],nD:[-.36,-.12,.42,'raiz']};
const mdTub=corpoB(OSSOT,({duro,liso})=>{
 // z, meia largura, altura para cima, altura para baixo, centro
 const L=[[1.72,.05,.05,.03,.05],[1.5,.2,.13,.09,.03],[1.12,.34,.25,.2,0],[.6,.44,.38,.34,0],[0,.46,.42,.37,0],[-.55,.36,.33,.29,.01],[-1.1,.2,.2,.17,.03],[-1.55,.085,.11,.1,.05]],n=10;
 const osso=(x,y,z)=>z>.1?['raiz','cab',ss(.15,.95,z)]:z>-1?['raiz','meio',ss(0,-.75,z)]:['meio','rabo',ss(-.95,-1.4,z)];
 liso(L.map(([z,w,c,b,y])=>Array.from({length:n},(_,j)=>{const t=(j+.5)/n*2*PI,s=sin(t);return[cos(t)*w,y+s*(s>0?c:b),z]})),(i,j)=>{const s=sin((j+1)/n*2*PI);return s>.6?(i%2?'#4c6a7d':'#486577'):s>-.1?'#6b8b9c':'#eaf2f4'},osso,{fecha:1});
 // barbatana fina: base de a até b, ponta recuada
 const bar=(a,b,p,e,k,r=[0,0,0],q=[0,0,0])=>{const m=[0,(a[1]+b[1])/2,(a[2]+b[2])/2],v=[],T3=(x,y,z)=>v.push(...x,...y,...z),E=[e,m[1],m[2]],D=[-e,m[1],m[2]],c=[0,lerp(b[1],p[1],.35),lerp(b[2],p[2],.35)+.09];T3(a,p,E);T3(a,D,p);T3(E,p,c);T3(D,c,p);T3(E,c,b);T3(D,b,c);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));return P(g,k,q,r,1,.05)},A='#3f5a6b';
 duro('raiz',[bar([0,.36,.5],[0,.34,-.3],[0,1.02,-.32],.055,A)]);duro('meio',[bar([0,.24,-.78],[0,.2,-1.02],[0,.4,-1.1],.03,A)]);
 duro('rabo',[bar([0,.12,-1.42],[0,.02,-1.62],[0,.92,-2.12],.04,A),bar([0,.08,-1.42],[0,.1,-1.62],[0,-.46,-1.9],.035,A)]);
 for(const s of[1,-1])duro(s>0?'nE':'nD',[bar([0,0,.18],[0,0,-.2],[0,.78,-.34],.045,'#55748a',[0,0,-s*1.95],[s*.32,-.14,.42])]);
 duro(osso,[1,-1].flatMap(s=>[0,1,2].map(i=>P(cub(.012,.2-.02*i,.022),'#2f4554',[s*(.405+.012*i),.0,.62-i*.09],[.15,s*.12,0]))));
 // olhos, boca vermelha por dentro e duas fileiras de dentes
 duro('cab',[...[1,-1].flatMap(s=>[P(new T.OctahedronGeometry(.06,0),'#10161a',[s*.262,.1,1.22],[0,s*.6,0],[.6,1,1],0),P(new T.CircleGeometry(.016,4),'#ffffff',[s*.303,.125,1.235],[0,s*1.25,0],1,0)]),P(cub(.38,.03,.4),'#8f2b33',[0,-.105,1.13]),...[-2,-1,0,1,2].map(i=>P(con(.032,.085,3),'#ffffff',[i*.075,-.15,1.31-abs(i)*.05],[PI,0,0],1,0))]);
 duro('boca',[P(ripa([[-.19,.74,.22,.06],[-.18,1.08,.19,.045],[-.155,1.3,.13,.035],[-.14,1.42,.05,.02]],1),'#e3edf0',[0,0,0],[0,0,0],1,.03),P(ripa([[-.135,.9,.17,.008],[-.13,1.12,.145,.008],[-.118,1.32,.08,.008]]),'#8f2b33'),...[-1.5,-.5,.5,1.5].map(i=>P(con(.028,.07,3),'#ffffff',[i*.08,-.11,1.32-abs(i)*.05],[0,0,0],1,0))])});
const TUB=[0,1,2].map(i=>{const b=vive(mdTub);b.g.visible=b.m.castShadow=false;S.add(b.g);return{m:b.g,b,i,x:0,z:0,tx:0,tz:0,yaw:0,ty:0,on:false,f:i*2,bo:0,inc:0,v:4}});
function tubaroes(dt){const q=1-Math.exp(-dt*8),t=uT.value;for(const s of TUB){if(s.m.visible!==s.on)s.m.visible=s.on;if(!s.on)continue;const an=hypot(s.tx-s.x,s.tz-s.z)*8,gi=dif(s.yaw,s.ty)*q;s.x+=(s.tx-s.x)*q;s.z+=(s.tz-s.z)*q;s.yaw+=gi;
  const d=PL.nada?hypot(PL.x-s.x,PL.z-s.z):99,k=1-Math.exp(-dt*4);s.v=lerp(s.v,min(12,an),k);s.bo=lerp(s.bo,d<5.5?1:0,1-Math.exp(-dt*9));s.inc=lerp(s.inc,clamp(gi/max(dt,.004)*.3,-.5,.5),k);s.f+=dt*(2.4+s.v*.75);
  const f=s.f,a=.75+min(1,s.v/9)*.45,b=s.b,ca=ss(5,9,s.v);s.m.position.set(s.x,ondaR(s.x,s.z)-.54+sin(t*.6+s.i*2)*.09*(1-ca)+.13*ca+.34*s.bo,s.z);s.m.rotation.set(-.2*s.bo,s.yaw,-s.inc);
  b.raiz.rotation.y=sin(f+.9)*.05*a;b.cab.rotation.set(-.12*s.bo,-sin(f+.4)*.11*a,0);b.boca.rotation.x=.04+s.bo*(.42+.2*sin(t*13));b.meio.rotation.y=sin(f-.5)*.2*a;b.rabo.rotation.y=sin(f-1.35)*.46*a;b.nE.rotation.set(0,0,.1*sin(t*1.3)-s.inc*.5);b.nD.rotation.set(0,0,-.1*sin(t*1.3)-s.inc*.5);
  // a barbatana corta a água
  if(s.v>2.5&&random()<dt*(3+s.v)&&hypot(PL.x-s.x,PL.z-s.z)<70)solta(s.x-sin(s.yaw)*.25,ondaR(s.x,s.z)+.06,s.z-cos(s.yaw)*.25,'#f2fffd',1,{f:.7,vy:.9,g:-5,s:.055,v:.5,e:.25})}}

/* ───────── mochilas caídas ───────── */
const BOL=new Map();
/* ───────── objetos soltos no chão e espeto ─────────
   pecaG: monta um objeto com as mesmas superfícies lisas dos animais (carne), sem ossos. q: 0 Leve e de longe, 1 Média, 2 Alta (com relevo, no material mTo). tipo: o do material da Alta (3 madeira, 4 metal, 7 pedra, 9 pano, 10 casca, 11 carne, 12 couro, 13 casca lisa) */
const pecaG=(q,faz)=>tudo(pecaP(q,faz));function*pecaP(q,faz){const c=(yield*carneP({raiz:[0,0,0]},q,faz)).g;yield;const a=c.toNonIndexed(),g=new T.BufferGeometry();yield;for(const k of['position','normal','color','aG'])g.setAttribute(k,a.attributes[k]);if(q>1){const n=a.attributes.position.count,s=new Float32Array(n*3),u=a.attributes.aU.array,t=a.attributes.aPl.array;for(let i=0;i<n;i++){s[i*3]=u[i*2];s[i*3+1]=u[i*2+1];s[i*3+2]=round(t[i]+.4)}g.setAttribute('aS',new T.BufferAttribute(s,3))}g.computeBoundingSphere();return g}
// põe a peça em um lugar: giro em y, depois inclina em z e x
const levaG=(x,y,z,ry=0,rx=0,rz=0,e=1)=>{const m=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(e,e,e)).elements;return([a,b,c])=>[m[0]*a+m[4]*b+m[8]*c+m[12],m[1]*a+m[5]*b+m[9]*c+m[13],m[2]*a+m[6]*b+m[10]*c+m[14]]};
// folha larga embaixo da comida
const pratoG=({folha,Z},x,z,ry,l,w,c='#4f9a3c')=>folha([[-l*.5,.012,0,.006,0],[-l*.34,.030,.004,w*.62,.016],[-l*.05,.018,.006,w,.018],[l*.25,.022,0,w*.72,.014],[l*.5,.060,-.01,.002,0]],[0,0,1],[0,1,0],Z(4,7,16),Z(2,4,8),{em:levaG(x,0,z,ry),tipo:2,cor:(a,b,d,u,s)=>miG(miG(c,'#2f7430',ss(.3,0,abs(s-.5))*.0+.25*abs(sin(u*40))),'#b6d878',ss(.05,.0,abs(s-.5))),duas:1});
// posta: fatia grossa. R(a): contorno; as beiradas são de gordura
const postaG=({sup,Z},em,R,h,cm,cg,o={})=>sup((u,a)=>{const t=a*2*PI,r=u<.32?pow(u/.32,.4)*.90:u<.68?.90+.10*sin((u-.32)/.36*PI):.90*pow((1-u)/.32,.4),y=u<.32?0:u<.68?h*(.5-.5*cos((u-.32)/.36*PI)):h,k=R(t)*r;return[cos(t)*k,y+(u>.6?.010*sin(k*31+t*2)*(o.liso?0:1):0),sin(t)*k]},Z(6,10,26),Z(9,16,34),{em,eixo:()=>[0,h/2,0],tipo:11,cor:(x,y,z,u,a)=>{const k=hypot(u>.68?pow((1-u)/.32,.4):u<.32?pow(u/.32,.4):1.1,0),t=a*2*PI,X=x*46,Q=z*46,v=abs(sin(X*.9+sin(Q*.8)*1.6)*cos(Q*.6-sin(X*.5)*1.3));if(u<=.68&&u>=.32)return miG(cg,cm,.30+.25*sin(t*7+u*9));return miG(miG(cm,'#8f1c22',.35*ss(.7,.2,k)),cg,max(ss(.86,.93,k)*.9,nvZ(Z)&&k<.86?ss(.10,.02,v)*.8:0))}});
const tora=({fio,sup,Z},em,l,r,cas,mio,s=0)=>{const n=Z(6,9,18);fio([[0,0,-l/2,r*1.02],[.006,.004,-l*.2,r*.97],[-.006,-.002,l*.2,r*1.0],[0,0,l/2,r*.98]],Z(1,3,8),n,{em,ref:[0,1,0],tipo:10,des:(u,a)=>.05*sin(a*2*PI*5+s+u*3)+.02*sin(u*30+a*9),cor:(x,y,z,u,a)=>miG(cas,'#4d3119',.22+.22*sin(a*2*PI*7+u*9+s)),sb:(x,y)=>1});
 for(const k of[-1,1])sup((u,a)=>{const t=a*2*PI,q=1-u;return[cos(t)*r*q*(1+.03*sin(t*5+s)),sin(t)*r*q*(1+.03*sin(t*5+s)),k*(l/2+.004*(1-q))]},Z(1,3,6),n,{em,cen:em([0,0,0]),tipo:3,cor:(x,y,z,u)=>u<.12&&nvZ(Z)?'#6d4523':miG(mio,'#b98450',.5+.5*sin(u*(nvZ(Z)>1?34:14))) })};
const nvZ=Z=>Z(0,1,2)>1.5?2:Z(0,1,2);
// tábua ou lingote com a quina quebrada. s: meios-tamanhos; v: comprimento para o veio
const blocoG=({cara,Z},em,[x,y,z],c,tipo,{b=.008,topo=1,ponta=null,tz=1,g=0,baixo=null,osso='raiz'}={})=>{const q=nvZ(Z),X=topo*x,Zt=tz*z,f=q?b:0,cE=ponta||c,
 T_=[[-X+f,y,Zt-f],[X-f,y,Zt-f],[X-f,y,-Zt+f],[-X+f,y,-Zt+f]],B_=[[-x,-y,z],[x,-y,z],[x,-y,-z],[-x,-y,-z]],M_=[[-X,y-f,Zt],[X,y-f,Zt],[X,y-f,-Zt],[-X,y-f,-Zt]];
 cara(em,T_,c,tipo,[[-X,Zt],[X,Zt],[X,-Zt],[-X,-Zt]],g,1.05,osso);for(let i=0;i<4;i++){const j=(i+1)%4,po=!(i%2);cara(em,[B_[i],B_[j],M_[j],M_[i]],baixo?[baixo,baixo,c,c]:po?cE:c,tipo,po?[[-x,0],[x,0],[x,2*y],[-x,2*y]].map(([a,b])=>[a*1.7,b*.4+i]):[[0,z],[0,-z],[2*y,-z],[2*y,z]],g,.88,osso);if(f)cara(em,[M_[i],M_[j],T_[j],T_[i]],miG(c,'#ffffff',.14),tipo,[[0,0],[.3,0],[.3,.02],[0,.02]],g,1.08,osso)}};
const SOLTOS={
 // minérios no chão: três pedras com nódulos de ferro, pepitas de ouro e lascas de obsidiana
 ferro:({esf,Z})=>{for(const[x,y,z,r,s]of[[-.13,.14,.03,.200,1],[.17,.11,.09,.160,2],[.05,.10,-.17,.150,3],[-.01,.33,.0,.125,4]]){esf([x,y,z],[1,1,1],[sin(s*2),1,cos(s*3)],Z(3,6,13),Z(6,10,20),PI,{em:p=>{const d=[p[0]-x,p[1]-y,p[2]-z],k=r*(1+.16*sin(d[0]*3.1+s*2)*cos(d[2]*2.7+s)+.10*sin(d[1]*5.3+s*3+d[0]*2)+.05*sin(d[2]*8+d[1]*7+s));return[x+d[0]*k*1.08,y+max(d[1]*k*.84,-y*.98),z+d[2]*k]},tipo:7,cor:(X,Y,Z_)=>miG(miG('#5b4a40','#978d83',ss(y-r*.9,y+r*.3,Y)),'#a8552f',ss(.45,.75,.5+.5*sin(Y*46+X*14-Z_*9+s*2)))});
  for(let i=0;i<Z(2,3,5);i++){const a=i*2.4+s,e=.2+.9*((i*.37+s*.21)%1),q=[x+cos(a)*cos(e)*r*1.0,y+sin(e)*r*.80,z+sin(a)*cos(e)*r*.95],w=r*(.22+.12*((i*.61)%1));esf(q,[w,w*.8,w],[q[0]-x,q[1]-y,q[2]-z],Z(2,3,5),Z(5,6,9),PI*.6,{tipo:4,cor:i%3?'#8d8583':'#c06a40'})}}},
 ouro:({esf,sup,Z})=>{for(const[x,y,z,r,s]of[[-.13,.115,.04,.150,1],[.14,.105,.08,.135,2],[.03,.100,-.16,.130,3],[.0,.265,.0,.115,4],[-.24,.055,-.12,.070,5],[.24,.055,-.09,.066,6],[.06,.05,.25,.060,7]])esf([x,y,z],[1,1,1],[sin(s*2),1,cos(s*3)],Z(4,7,14),Z(6,10,20),PI,{em:p=>{const d=[p[0]-x,p[1]-y,p[2]-z],k=r*(1+.20*sin(d[0]*4.1+s*2)*cos(d[2]*3.7+s)+.14*sin(d[1]*6.3+s*3+d[0]*3)+.07*sin(d[2]*11+d[1]*9+s));return[x+d[0]*k*1.10,y+max(d[1]*k*.82,-y*.98),z+d[2]*k]},tipo:4,cor:(X,Y,Z_)=>miG('#b8741a','#ffcf4e',ss(y-r*.8,y+r*.45,Y)*(.8+.2*ruido(X*20+s,Z_*20)))});
  for(const[x,z,a,h]of[[-.05,.20,.4,.17],[.20,-.20,2.2,.14]])sup((u,A)=>{const t=(floor(A*6+.001)+(A*6)%1)/6*2*PI,q=u<.70?.045:.045*(1-(u-.70)/.30),Y=u*h;return[x+cos(t)*q+sin(a)*Y*.5,.02+Y*.86,z+sin(t)*q+cos(a)*Y*.5]},Z(2,4,6),6,{tipo:13,eixo:u=>[x+sin(a)*u*h*.5,.02+u*h*.86,z+cos(a)*u*h*.5],cor:(X,Y)=>miG('#cfc6b6','#fffaf0',ss(.02,.14,Y))})},
 obsidiana:({cara,Z})=>{for(const[x,y,z,l,w,h,r,g,s]of[[-.10,.07,.05,.30,.115,.075,.5,.05,1],[.13,.065,-.04,.27,.105,.070,-.7,-.06,2],[.0,.185,.0,.25,.095,.065,1.5,.12,3],[-.18,.045,-.19,.16,.065,.045,2.4,.0,4],[.20,.045,.19,.15,.060,.045,.2,.0,5]]){const em=levaG(x,y,z,r,g,.04*s%.13),A=[-l,0,0],B=[l*.92,h*.15,0],n=nvZ(Z)?5:4,m=Array.from({length:n},(_,i)=>{const a=(i+.3*sin(s*3+i*5))/n*2*PI;return[l*(-.12+.34*sin(i*2.1+s)),sin(a)*h,cos(a)*w]});for(let i=0;i<n;i++){const j=(i+1)%n,c=['#3a2e54','#6c559c','#4a3b6a','#8a72bc','#41345c'][(i+s)%5];for(const[p,q]of[[A,.5],[B,.5]]){const M=[0,1,2].map(e=>(p[e]+m[i][e])/2*1.02),K=[0,1,2].map(e=>(p[e]+m[j][e])/2*1.02);cara(em,[p,M,K,p],c,13,[[0,0],[1,0],[1,1],[0,1]],0,.95);cara(em,[M,m[i],m[j],K],miG(c,'#8f78c8',.14),13,[[0,0],[1,0],[1,1],[0,1]],0,1)}}}},
 madeira:F=>{tora(F,levaG(-.135,.118,0,.06),.86,.112,'#8f5f36','#e8c18c',0);tora(F,levaG(.135,.112,.03,-.05),.82,.108,'#7f5330','#dfb57e',2);tora(F,levaG(0,.312,.01,.1),.84,.112,'#956539','#e3b67c',4)},
 pedra:({esf,Z})=>{for(const[x,y,z,r,c,s]of[[-.13,.14,.03,.205,'#9b9fa3',1],[.18,.10,.10,.150,'#b2b5b5',2],[.07,.09,-.18,.140,'#8b9094',3],[-.02,.33,0,.120,'#c2c4c1',4],[.23,.05,-.09,.075,'#a7a59e',5]])esf([x,y,z],[1,1,1],[sin(s*2),1,cos(s*3)],Z(3,6,13),Z(6,10,20),PI,{em:p=>{const d=[p[0]-x,p[1]-y,p[2]-z],k=r*(1+.16*sin(d[0]*3.1+s*2)*cos(d[2]*2.7+s)+.10*sin(d[1]*5.3+s*3+d[0]*2)+.05*sin(d[2]*8+d[1]*7+s));return[x+d[0]*k*1.08,y+max(d[1]*k*.84,-y*.98),z+d[2]*k]},tipo:7,cor:(X,Y,Z_)=>miG('#5d6468',c,ss(y-r*.9,y+r*.3,Y)*(.82+.18*ruido(X*14+s,Z_*14+Y*9)))})},
 fibra:({folha,fio,Z})=>{fio([[0,.10,-.40,.004],[0,.10,-.36,.075],[0,.095,-.20,.080],[0,.085,-.03,.060],[0,.085,.03,.060],[0,.09,.20,.088],[0,.075,.38,.095],[0,.07,.43,.004]],Z(4,9,18),Z(7,12,22),{ref:[0,1,0],ac:.80,tipo:2,des:(u,a)=>.10*sin(a*6.28*7+u*5),cor:(x,y,z,u,a)=>miG(miG('#3f7d2c','#86c55a',.5+.5*sin(a*6.28*7+u*5)),'#c9cf82',ss(.75,1,u)*.7)});
  const n=Z(9,16,26);for(let i=0;i<n;i++){const t=i*2.4,k=i%2?1:-1,l=.40+.12*((i*.37)%1),r=.060,cx=cos(t),cy=sin(t),c=['#6db84a','#86cc5c','#5aa540','#93d468','#a9cf6a'][i%5],y=(d,e)=>max(.012,.086+cy*d*.8-e);folha([[cx*r,y(r,0),k*.03,.014,0],[cx*r*1.45,y(r*1.4,.004),k*l*.5,.020,.006],[cx*r*2.0,y(r*1.7,.03),k*l*.95,.015,.004],[cx*r*2.7,y(r*1.6,.085),k*l*1.18,.0015,0]],unG([-cy,cx*.8,0]),unG([cx,cy,0]),Z(2,4,8),Z(1,2,2),{tipo:2,cor:(a,b,d,u)=>miG(c,u>.8?'#d9d08a':'#3f7d2c',u>.8?ss(.8,1,u)*.6:ss(.35,0,u)*.4)})}
  for(const z of nvZ(Z)?[-.030,0,.030]:[0])fio(Array.from({length:Z(7,11,17)},(_,i,N=Z(7,11,17)-1)=>{const t=i/N*2*PI;return[cos(t)*.071,.086+sin(t)*.060,z+.006*sin(t),nvZ(Z)?.0145:.024]}),Z(7,12,26),Z(3,5,8),{ref:[0,0,1],tipo:9,cor:'#e0c78c',sb:(a,b,d,u)=>.82+.18*abs(sin(u*50))});if(nvZ(Z))for(const k of[-1,1])fio([[.02*k,.150,.0,.012],[.06*k,.168,.03,.011],[.095*k,.125,.06,.009],[.10*k,.07,.075,.007]],Z(0,5,10),Z(0,5,8),{tipo:9,cor:'#d3b878'})},
 coco:({esf,sup,fio,folha,Z})=>{esf([-.15,.195,-.05],[.198,.208,.198],[.2,1,.1],Z(6,10,20),Z(8,13,24),PI,{tipo:10,cor:(x,y,z,u,a)=>miG('#4a2c16','#8f5d36',.35+.65*ss(.02,.30,y)*(.75+.25*sin(a*60+u*7)))});for(let i=0;i<3;i++){const t=i*2.09+.5;esf([-.15+.034*cos(t)+.03,.395,-.05+.034*sin(t)+.02],[.016,.010,.016],[0,1,0],Z(1,2,4),Z(4,6,10),PI/2,{cor:'#24140a'})}
  if(nvZ(Z))for(let i=0;i<Z(0,9,20);i++){const t=i*2.4,r=.06+.03*(i%3);fio([[-.15+cos(t)*r,.19+.2*cos(r*4),-.05+sin(t)*r,.004],[-.15+cos(t)*(r+.07),.205+.20*cos(r*6+.2),-.05+sin(t)*(r+.07),.0035],[-.15+cos(t+.2)*(r+.15),.20+.18*cos(r*6+.9),-.05+sin(t+.2)*(r+.15),.0006]],Z(0,3,6),3,{cor:i%2?'#a97a4a':'#7a4d2a'})}
  // metade aberta, com a polpa e a água
  const em=levaG(.17,.185,.10,.4,.28,-.20);sup((u,a)=>{const t=a*2*PI,f=u*PI/2;return[cos(t)*.188*sin(f),-.188*cos(f),sin(t)*.188*sin(f)]},Z(4,7,14),Z(9,15,28),{em,eixo:()=>[0,-.02,0],tipo:10,cor:(x,y,z,u,a)=>miG('#43270f','#7f5230',ss(.0,.8,u)*(.8+.2*sin(a*50)))});
  sup((u,a)=>{const t=a*2*PI,p=[[.188,0],[.178,.006],[.158,.004],[.132,-.030],[.05,-.052],[0,-.054]],x=u*5,i=min(4,x|0),r=lerp(p[i][0],p[i+1][0],x-i),y=lerp(p[i][1],p[i+1][1],x-i);return[cos(t)*r,y,sin(t)*r]},Z(5,5,10),Z(9,15,28),{em,tipo:13,cen:em([0,-.6,0]),cor:(x,y,z,u)=>u<.12?'#6d4526':u<.24?'#b98d62':u<.62?'#fff8ea':'#dff0ee'})},
 fruta:({esf,fio,folha,Z})=>{for(const[x,y,z,r,c]of[[-.13,.128,.03,.130,'#e3222f'],[.13,.118,.09,.120,'#ef3a35'],[.04,.112,-.15,.113,'#d01b33'],[.0,.295,.01,.112,'#ee2c3c'],[-.20,.075,-.15,.074,'#f04a3c'],[.23,.07,-.08,.070,'#d6203a']]){const i=round(x*100);esf([x,y,z],[r,r*.97,r],[.25*sin(i),1,.25*cos(i)],Z(5,8,16),Z(7,12,22),PI,{tipo:13,cor:(X,Y,Z_,u)=>miG(miG('#8d1026',c,ss(y-r,y+r*.35,Y)),'#ff8a78',ss(.36,.2,hypot((X-x)/r+.35,(Y-y)/r-.62,(Z_-z)/r-.45))*.75)});
   if(r>.1)for(let k=0;k<Z(3,5,5);k++){const t=k*2*PI/Z(3,5,5)+i,d=unG([.25*sin(i),1,.25*cos(i)]),q=[x+d[0]*r*.96,y+d[1]*r*.96,z+d[2]*r*.96];folha([[...q,.010,0],[q[0]+cos(t)*.035,q[1]+.010,q[2]+sin(t)*.035,.014,0],[q[0]+cos(t)*.068,q[1]-.004,q[2]+sin(t)*.068,.001,0]],[-sin(t),0,cos(t)],[0,1,0],Z(1,2,5),Z(1,2,2),{tipo:2,cor:'#4c9a38'})}}
  for(const[t,x,z]of[[.6,.10,.02],[2.6,-.06,-.02],[4.3,.02,.05]])folha([[x,.33,z,.008,0],[x+cos(t)*.09,.375,z+sin(t)*.09,.052,.014],[x+cos(t)*.17,.36,z+sin(t)*.17,.046,.012],[x+cos(t)*.25,.31,z+sin(t)*.25,.001,0]],[-sin(t),0,cos(t)],[0,1,0],Z(3,5,10),Z(2,4,6),{tipo:2,cor:(a,b,c,u,s)=>miG(t>4?'#4b9a3a':'#5fae46','#a9d873',ss(.07,0,abs(s-.5))*.8)})},
 metal:F=>{for(const[x,y,z,r,c]of[[-.145,.072,0,.12,'#8fa8b4'],[.145,.072,.02,-.1,'#a3bac5'],[0,.216,.01,.35,'#b9ccd5']]){const em=levaG(x,y,z,r);blocoG(F,em,[.118,.07,.225],c,4,{b:.014,topo:.74,tz:.86,baixo:'#4d6874'});if(nvZ(F.Z))blocoG(F,levaG(x,y+.0705,z,r),[.050,.0035,.120],miG(c,'#4d626c',.45),4,{b:.002})}},
 perola:({sup,esf,folha,Z})=>{const co=(em,s)=>{const f=(u,a,e)=>{const t=(a-.5)*PI*1.32,l=.05+.95*u,n=nvZ(Z)?.022*sin(t*13)*u:0,r=.27*l*(1+.10*cos(t*2)+n);return[sin(t)*r,s*(.105*Math.sqrt(max(0,1-(l*.98)**2))+e)+n*.45,cos(t)*r-.12]};sup((u,a)=>f(u,a,.010),Z(4,7,14),Z(8,18,44),{em,cen:em([0,-s*.3,.02]),tipo:10,cor:(x,y,z,u,a)=>miG('#c65f7f','#f6b6c4',.5+.5*sin(u*(nvZ(Z)?26:9)))});sup((u,a)=>f(u*.985,a,0),Z(4,6,12),Z(8,18,44),{em,cen:em([0,s*.6,.02]),tipo:13,cor:(x,y,z,u)=>miG('#fff4f6','#f3c8dc',ss(.2,1,u))})};
  co(levaG(0,.115,.04,0),-1);co(levaG(0,.15,-.05,0,-1.05),1);esf([.0,.135,.05],[.088,.088,.088],[-.3,1,.4],Z(4,8,16),Z(6,11,20),PI,{tipo:5,cor:(x,y,z,u)=>miG('#ffffff','#dcc9ea',ss(.25,1,u))})},
 tabua:F=>{const{Z,fio}=F;for(const[x,y,z,r,c,l]of[[-.108,.034,0,.07,'#b9834c',.44],[.108,.034,.02,-.05,'#c6935a',.43],[-.09,.098,.0,-.10,'#cc9a60',.42],[.115,.098,-.02,.06,'#b07a43',.43],[0,.162,.01,.22,'#d2a267',.43]]){const em=levaG(x,y,z,r);blocoG(F,em,[.098,.030,l],c,3,{ponta:miG(c,'#f3d6a4',.55),b:.007});if(nvZ(F.Z))for(const k of[-1,1])for(const s of[-1,1])F.esf([0,0,0],[.0085,.004,.0085],[0,1,0],Z(0,2,3),Z(0,5,8),PI/2,{em:p=>em([p[0]+s*.055,p[1]+.030,p[2]+k*(l-.045)]),tipo:4,cor:'#5b636a'})}
  if(nvZ(Z))for(const k of[-.19,.21]){const q=[[.212,.05],[.213,.112],[.205,.134],[.105,.197],[0,.200],[-.105,.197],[-.19,.134],[-.212,.112],[-.212,.05],[-.205,.002],[0,.0],[.205,.002],[.212,.05]];fio(q.map(([x,y])=>[x,y,k+.03*x,.0095]),Z(0,20,54),Z(0,5,8),{ref:[0,0,1],tipo:9,cor:'#e3cb93',sb:(x,y,z,u)=>.78+.22*abs(sin(u*90))})}},
 pano:({sup,fio,Z})=>{const cam=(y,h,w,l,c,em)=>sup((u,a)=>{const t=(a-.25)*2*PI,k=max(.001,pow(sin(min(1,max(0,u))*PI),.12)),C=cos(t),S=sin(t),e=(C>0?.30:.55);return[Math.sign(C)*pow(abs(C),e)*w*k+.004*sin(u*17),y+Math.sign(S)*pow(abs(S),.55)*h*(.94+.06*sin(u*9+a*6))*k,(u-.5)*2*l]},Z(4,8,18),Z(8,14,26),{em,eixo:u=>[0,y,(u-.5)*2*l],tipo:9,cor:(x,Y,z,u,a)=>c,sb:(x,Y,z,u,a)=>.80+.24*ss(-1,.6,(Y-y)/h)-.16*ss(.05,0,abs(a-.5))});
  cam(.045,.045,.255,.185,'#e4d5b6',levaG(0,0,0,.16));cam(.125,.040,.235,.175,'#f1e6cb',levaG(.01,0,0,.05));cam(.198,.034,.215,.165,'#e9d9b8',levaG(-.005,0,.005,.22));
  // rolo por cima, com a ponta solta e o miolo em caracol
  const em=levaG(0,.302,.02,.3);fio([[-.235,0,0,.072],[-.12,.002,0,.076],[.12,.0,0,.075],[.235,0,0,.071]],Z(2,5,12),Z(8,13,24),{em,ref:[0,0,1],tipo:9,cor:'#fbf1da',sb:(x,y,z,u,a)=>.84+.16*ss(.24,.34,y)+.05*sin(u*44)});for(const k of[-1,1])sup((u,a)=>{const t=a*2*PI,r=.072*(1-u);return[k*(.236-.012*u),sin(t)*r,cos(t)*r]},Z(1,4,8),Z(8,13,24),{em,cen:em([0,0,0]),tipo:9,cor:(x,y,z,u,a)=>miG('#efe0bf','#b9a279',.5+.5*sin(u*24+a*6.28))});for(const x of[-.12,.12])fio(Array.from({length:Z(7,11,17)},(_,i,N=Z(7,11,17)-1)=>{const t=i/N*2*PI;return[x,cos(t)*.080,sin(t)*.080,.0085]}),Z(6,12,26),Z(3,5,7),{em,ref:[1,0,0],tipo:9,cor:'#c8593c'})},
 carne:F=>{const{sup,esf,Z}=F;pratoG(F,0,0,.5,.80,.24);const R1=t=>.215*(1+.13*cos(t-.4)-.12*cos(2*t+.7)+.05*sin(3*t)),R2=t=>.165*(1+.15*cos(t+1)-.10*cos(2*t)),e1=levaG(-.04,.030,.02,.3,.03,.02),e2=levaG(.055,.112,-.03,1.7,-.10,.16);postaG(F,e1,R1,.085,'#b92c2c','#f3cfa6');postaG(F,e2,R2,.075,'#c43833','#f6d8b4');
  // osso redondo, com o tutano
  for(const[e,x,z,h,r]of[[e1,.115,.05,.089,.040],[e2,-.07,.03,.079,.036]]){sup((u,a)=>{const t=a*2*PI,p=[[r,-.01],[r*1.0,.006],[r*.86,.010],[r*.62,.008],[r*.55,-.004],[0,-.006]],X=u*5,i=min(4,X|0),q=lerp(p[i][0],p[i+1][0],X-i);return[x+cos(t)*q,h+lerp(p[i][1],p[i+1][1],X-i),z+sin(t)*q]},5,Z(6,10,18),{em:e,cen:e([x,h-.2,z]),tipo:13,cor:(X,y,Z_,u)=>u>.72?'#a8403a':'#fff6ea'})}},
 assada:F=>{const{fio,esf,folha,Z}=F;pratoG(F,0,0,-.35,.84,.23,'#5b9c3e');const em=levaG(.02,.150,0,.25,0,.10);
  // coxa assada: casquinha dourada, mais escura onde tostou
  fio([[.275,-.02,0,.004],[.262,-.018,0,.062],[.20,-.004,0,.122],[.10,.010,0,.148],[-.01,.008,0,.128],[-.10,-.002,0,.084],[-.165,-.006,0,.048],[-.185,-.006,0,.040],[-.187,-.006,0,.004]],Z(8,14,34),Z(9,14,26),{em,ref:[0,0,1],tipo:11,des:nvZ(Z)?((u,a)=>.030*sin(a*12.6+u*9)*sin(u*21)+.012*sin(u*50+a*25)):null,cor:(x,y,z,u,a)=>{const k=.5+.5*sin(u*19+sin(a*6.28)*1.4);return miG(miG('#7a3a16','#c6742c',ss(.05,.27,y)),'#4a2210',ss(.80,.97,k)*.75*ss(.1,.2,u)*ss(.85,.7,u))}});
  fio([[-.16,-.006,0,.027],[-.22,-.004,0,.0225],[-.29,.0,0,.024],[-.325,.002,0,.030]],Z(2,4,9),Z(6,9,14),{em,ref:[0,0,1],tipo:13,cor:'#f6e8cf'});for(const k of[-1,1])esf([-.338,.002,k*.026],[.030,.031,.032],[-1,0,k*.6],Z(3,5,10),Z(5,8,14),PI,{em,tipo:13,cor:'#fff3dc'});
  for(const[x,z,t]of[[.17,.17,.5],[.24,.13,1.2],[-.14,-.16,3.7]])for(let i=0;i<Z(2,4,6);i++){const a=t+(i-2)*.35;folha([[x,.03,z,.006,0],[x+cos(a)*.05,.055,z+sin(a)*.05,.017,.004],[x+cos(a)*.10,.045,z+sin(a)*.10,.001,0]],[-sin(a),0,cos(a)],[0,1,0],Z(1,3,5),Z(1,2,2),{tipo:2,cor:i%2?'#6fb548':'#4c8f35'})}},
 couro:({sup,fio,Z})=>{// a pele aberta no chão, com o contorno das quatro patas, e um rolo amarrado por cima
  const R=t=>.27+.085*pow(max(0,cos(2*t)),2)*0+.095*pow(abs(cos(2*(t-.785))),6)+.045*pow(max(0,cos(t)),10)+.02*sin(5*t+1),al=(r,t)=>.012+.022*max(0,sin(t*3+1))*ss(.4,1,r)+.010*sin(r*9+t*2);sup((u,a)=>{const t=a*2*PI,r=1-u;return[cos(t)*R(t)*r*1.12,al(r,t)*min(1,(1-r)*5+.6),sin(t)*R(t)*r]},Z(3,5,12),Z(16,28,60),{duas:1,cen:[0,-1,0],tipo:12,dentro:'#d9b488',cor:(x,y,z,u)=>miG('#8a5a32','#bd8650',ss(0,.35,u)),em:levaG(0,.0,0,.2)});
  const em=levaG(.0,.115,.0,.35);const L=[[-.255,0,0,.084],[-.13,.002,0,.088],[.13,.001,0,.087],[.255,0,0,.083]];fio(L,Z(2,5,12),Z(9,14,26),{em,ref:[0,0,1],tipo:12,des:(u,a)=>.05*ss(.10,0,abs(a-.12))+.012*sin(u*21+a*8),cor:(x,y,z,u,a)=>miG('#a06a3a','#c08a55',ss(.05,.20,y)),sb:(x,y,z,u,a)=>1-.28*ss(.03,0,abs(a-.18))});
  for(const k of[-1,1])sup((u,a)=>{const t=a*2*PI,r=.084*(1-u);return[k*(.256-.014*u),sin(t)*r,cos(t)*r]},Z(2,4,9),Z(9,14,26),{em,cen:em([0,0,0]),tipo:12,cor:(x,y,z,u,a)=>miG('#d9b488','#7d4e2a',.5+.5*sin(u*22+a*6.28))});
  for(const x of[-.14,.14]){fio(Array.from({length:Z(7,11,17)},(_,i,N=Z(7,11,17)-1)=>{const t=i/N*2*PI;return[x+.006*sin(t*2),cos(t)*.094,sin(t)*.094,.0105]}),Z(6,12,26),Z(3,5,7),{em,ref:[1,0,0],tipo:9,cor:'#5d3a20'});if(nvZ(Z))for(const k of[-1,1])fio([0,.35,.75,1.2].map((t,i)=>[x+(.008+.036*t)*k,cos(t)*.101,sin(t)*.101*k,[.013,.010,.008,.005][i]]),Z(0,4,8),Z(0,4,6),{em,tipo:9,cor:'#6b4427'})}}};
// na Leve cada fibra vai só para um lado
const nvLado=(i,Z)=>nvZ(Z)?[1,-1]:[i%2?1:-1];
/* mochila de quem caiu: a mesma que as pessoas levam, com aba, bolso, fivelas e a manta enrolada */
const mochilaR=F=>{const{sup,fio,duro,Z}=F,cx=(em,x,y,z,c,o={})=>sup((u,a)=>{const v=(u-.5)*PI,t=a*2*PI,p=(k,e)=>Math.sign(k)*pow(abs(k),e),k=pow(max(0,cos(v)),o.e||.30);return[p(cos(t),o.q||.45)*k*x*(1-(o.af||0)*ss(-.2,1,sin(v))),p(sin(v),.55)*y,p(sin(t),o.q||.45)*k*z]},Z(5,8,18),Z(8,14,30),{em,eixo:()=>[0,0,0],tipo:o.t||12,cor:c,sb:(X,Y)=>o.sb||1});
 cx(levaG(0,.35,0),.30,.35,.205,(x,y)=>miG('#7d4a28','#a5653a',ss(0,.45,y)),{af:.12});cx(levaG(0,.24,.215),.215,.155,.075,(x,y)=>miG('#6d4022','#94582f',ss(.1,.35,y)));cx(levaG(0,.585,.02,0,.05),.29,.125,.235,'#8a5230',{e:.4});for(const s of LADO)cx(levaG(s*.315,.26,0),.05,.14,.12,'#8a5230');
 const em=levaG(0,.80,-.01);fio([[-.36,0,0,.112],[-.18,.002,0,.118],[.18,0,0,.117],[.36,0,0,.111]],Z(2,5,12),Z(8,13,24),{em,ref:[0,0,1],tipo:9,cor:'#e2cf9c',sb:(x,y,z,u)=>.90+.10*sin(u*50)});for(const k of LADO)sup((u,a)=>{const t=a*2*PI,r=.112*(1-u);return[k*(.361-.014*u),sin(t)*r,cos(t)*r]},Z(1,4,8),Z(8,13,24),{em,cen:em([0,0,0]),tipo:9,cor:(x,y,z,u,a)=>miG('#efe2b8','#a98f58',.5+.5*sin(u*24+a*6.28))});
 for(const s of LADO){fio([[s*.17,.90,.06,.022],[s*.172,.75,.15,.022],[s*.172,.60,.262,.022],[s*.172,.47,.255,.021],[s*.172,.40,.245,.020]],Z(3,8,16),Z(4,5,8),{ref:[1,0,0],ac:.42,tipo:12,cor:'#5a351c'});duro('raiz',[P(cub(.062,.052,.02),'#e2b04a',[s*.172,.45,.268],[0,0,0],1,.03)],4);if(nvZ(Z))duro('raiz',[P(cub(.036,.028,.022),'#4a2b16',[s*.172,.45,.270],[0,0,0],1,.03)],12);fio([[s*.15,.62,-.19,.026],[s*.17,.45,-.255,.026],[s*.17,.25,-.25,.025],[s*.16,.09,-.19,.022]],Z(3,6,12),Z(4,5,8),{ref:[1,0,0],ac:.40,tipo:12,cor:'#5a351c'})}};
/* itens soltos: até quatro tipos aparecem no monte, soldados em uma peça só. GP guarda por qualidade; de longe é sempre o da Leve */
/* ───────── jangadas: uma receita só para a sua, a dos outros e a dos piratas, em três cortes (nv 0 Leve e de longe, 1 Média, 2 Alta). v: 1 vela · 2 casco · 4 leme e proa.
   Tudo vira uma peça só. O que se mexe tem um número de osso (OSJ) guardado em cada ponto (aOs), e a placa de vídeo gira cada parte: a sua jangada inteira é uma chamada de desenho ───────── */
const OSJ={raiz:[0,0,0],vela:[0,0,0,'raiz'],pano:[0,0,0,'raiz'],remo:[0,0,0,'raiz'],lE:[0,0,0,'raiz'],lD:[0,0,0,'raiz'],tampa:[0,0,0,'raiz'],flam:[0,0,0,'raiz']},REMO={y:.52,z:-2.42,a:-.26,q:.488};   // remo: apoio na forquilha, giro de descanso e o quanto o cabo sobe
const depoisG=(a,b)=>p=>a(b(p)),bauJ=levaG(BAUP[0],BAUP[1],BAUP[2],-PI/2,0,0,.86),tamJ=depoisG(bauJ,levaG(0,.655,-.4));
// pano da vela: lugar de cada ponto. u: de um lado ao outro; v: de baixo para cima
const panoJ=(u,v,dz,pir,al)=>{const a=u*2-1,l=1.52+.12*(1-v),q=min(1,max(0,v)),b=pir?-.34*hash(floor(u*10+.5)*3.7,2.1)-.05*sin(u*40):.10*abs(sin(u*PI*3));return[a*l,1.6+v*2.45+b*ss(.11,0,v)-.05*(1-abs(sin((u*5+.5)*PI)))*ss(.93,1,v),.62+.5*(1-a*a)*(.52+.48*sin(PI*min(1,q*.93+.13)))+.022*sin(u*PI*10)*q*q*q+(al?.012*sin(u*31+sin(v*9)*1.4)*(1-q)*(1-q)+.008*sin(v*22+u*13)*abs(a):0)+dz]},
 ventoJ=(x,y)=>['pano','pano',clamp((.35+(4.05-y)*.42)/1.5,0,.95)];
function velaJ(F,[c1,c2],pir){
 const{sup,fio,cara,Z}=F,q=nvZ(Z),al=q>1,S_=(u,v,d=0)=>panoJ(u,v,d,pir,al),O={osso:ventoJ,tipo:9},CD='#e8d6a0',BU=[[.15,.33,.055,.085,1],[.86,.20,.06,.07,2],[.77,.75,.06,.065,3],[.23,.85,.05,.05,4],[.60,.10,.035,.10,5]],
  fura=pir?(w,u,b)=>{const v=(b+w)/6;for(const[a,c,r,h_,s]of BU){const x=(u-a)/r,y=(v-c)/h_,t=atan2(y,x);if(x*x+y*y<.75+.35*sin(t*3+s)+.2*sin(t*7+s*2))return true}return false}:null;
 for(let b=0;b<6;b++){const c=b%2?c2:c1;sup((w,u)=>S_(u,(b+w)/6),Z(1,2,4),Z(6,10,22),{...O,duas:1,cen:[0,2.8,-3],fura:fura&&((w,u)=>fura(w,u,b)),cor:(x,y,z,w,u)=>al?miG(c,'#6b5a48',.10*ss(.35,0,(b+w)/6)+.07*abs(sin(u*PI*5))**8):c,sb:(x,y,z,w,u)=>(.86+.14*sin(PI*u))*(1+(hash(floor(u*5)+3,b+7)-.5)*.05)*lerp(.92,1,ss(0,.12,(b+w)/6))})}
 // o que é costurado acompanha a curva do pano, dos dois lados: P(a, b) dá o lugar em (u, v)
 const cose=(P_,nu,na,d,o)=>{for(const s of LADO)sup((a,b)=>{const[u,v]=P_(a,b);return S_(u,v,s*d)},nu,na,{...O,cen:[0,2.8,s>0?-9:9],...o})},
  tira=(u0,v0,u1,v1,du,dv,n,d,o)=>cose((a,b)=>[lerp(u0,u1,a)+du*(b*2-1),lerp(v0,v1,a)+dv*(b*2-1)],n,1,d,o);
 // cabo em volta do pano e panos emendados
 const bo=(P_,n,r=.020)=>fio(Array.from({length:n+1},(_,i)=>[...P_(i/n),r]),n*Z(1,1,3),Z(3,4,6),{...O,ref:[.3,.1,1],cor:CD,sb:(x,y,z,u,a)=>al?.76+.26*abs(sin((a+u*22)*PI*2)):.9});
 bo(t=>S_(.003,t),Z(3,5,9));bo(t=>S_(.997,t),Z(3,5,9));bo(t=>S_(t,.993),Z(4,6,12),.017);if(!pir)bo(t=>S_(t,.004),Z(6,9,20));
 const cs=miG(miG(c1,'#000000',.55),'#5a3a26',.35);if(q)for(const u of[.2,.4,.6,.8]){tira(u,.03,u,.985,.0035,0,Z(4,8,18),.009,{cor:cs});if(al)tira(u+.011,.03,u+.011,.985,.0018,0,Z(4,8,18),.009,{cor:miG(cs,c2,.4)})}
 // remendo com pontos na beirada e cabos de rizar
 for(const[x,y,w,h_,k]of pir?[[.13,.52,.055,.06,'#4a3a33'],[.86,.42,.05,.05,'#6a2430'],[.27,.72,.06,.04,'#3b3431']]:[[.82,.235,.05,.045,'#cbb08a']]){tira(x-w,y,x+w,y-.004,0,h_,Z(1,3,6),.013,{cor:k,sb:.94});if(q)for(let i=0;i<Z(0,5,10);i++){const t=(i+.5)/Z(0,5,10),u=x-w+2*w*t;for(const e of LADO)tira(u,y+e*(h_-.010),u,y+e*(h_+.012),.0032,0,1,.017,{cor:pir?'#b9a988':cs})}}
 if(q)for(const u of[.1,.3,.5,.7,.9])for(const s of LADO){const p=S_(u,.335,s*.02),r=S_(u+.008,.25,s*.03);fio([[...S_(u,.352,s*.008),.012],[...p,.012],[...suG(suG(p,r,.5),p,-.5).map((w,i)=>i==2?w+s*.012:w),.010],[...r,.009],[...suG(r,[0,-.012,0]),.001]],Z(0,4,9),Z(0,4,6),{...O,ref:[1,0,0],cor:CD})}
 const X=(x,y)=>[.5+x/3.1,(pir?.58:.6)+y/2.45];
 if(!pir){// rosa dos ventos bordada, com o aro em volta
  const e1='#ffd35c',e2='#c9812c',pt=q?(k,x,y)=>miG(k,'#fff0b0',al?.25*abs(sin((x+y)*60)):0):k=>k;
  for(const[d,l,w]of[[1,.40,.13],[0,.70,.17]])for(let i=0;i<4;i++)for(const s of LADO){const a=i*PI/2+d*PI/4,T_=[cos(a)*l,sin(a)*l],B_=[cos(a+s*PI/4)*w,sin(a+s*PI/4)*w];cose((t,b)=>{const k=1-t*.995,m=b*k;return X(T_[0]*t+B_[0]*m,T_[1]*t+B_[1]*m)},Z(1,3,8),1,d?.018:.022,{cor:(x,y)=>pt(s>0?e2:e1,x,y)})}
  const N=Z(16,24,56);cose((t,b)=>{const a=b*2*PI,r=lerp(.52,.565,t);return X(cos(a)*r,sin(a)*r)},1,N,.022,{cor:(x,y,z,t,b)=>pt(floor(b*16+.01)%2?e1:e2,x,y)});if(q)cose((t,b)=>{const a=b*2*PI,r=.085*(1-t*.97);return X(cos(a)*r,sin(a)*r)},Z(0,2,3),Z(0,9,18),.027,{cor:'#fff3cf'})}
 else{// caveira com os ossos cruzados
  const os='#eee5d0',om='#cfc4a8',pr='#141012',el=(x,y,a,b,n,m,k,d,pf=1)=>cose((r,w)=>{const t=w*2*PI,sy=sin(t),e=1-r*.985;return X(x+cos(t)*a*e*(sy<0?lerp(1,pf,-sy):1),y+sy*b*e)},m,n,d,{cor:k,sb:(X_,Y_,Z_,r)=>k==pr?1:.90+.10*r}),q4=(A,B,C,D,nu,nv,k,d)=>cose((t,w)=>{const e=[0,1].map(i=>lerp(lerp(A[i],B[i],t),lerp(D[i],C[i],t),w));return X(...e)},nu,nv,d,{cor:k});
  for(const e of LADO){const co=.87,si=.5*e,p=(u,w)=>[u*co-w*si,-.30+u*si+w*co],k=e>0?os:om;q4(p(-.80,-.05),p(.80,-.05),p(.80,.05),p(-.80,.05),Z(4,8,18),1,k,e>0?.021:.018);for(const a of LADO)for(const w of LADO){const o=p(a*.83,w*.065);el(o[0],o[1],.08,.08,Z(6,8,14),1,k,.022)}}
  el(0,.17,.43,.40,Z(10,16,30),Z(1,3,7),os,.027,.80);q4([-.20,-.40],[.20,-.40],[.25,-.06],[-.25,-.06],Z(2,3,6),Z(1,2,5),os,.027);
  for(const e of LADO){el(e*.17,.10,.12,.125,Z(7,10,20),Z(1,1,3),pr,.034);q4([e*.035-.028,-.10],[e*.035+.028,-.10],[e*.012+.012,.02],[e*.012-.012,.02],1,1,pr,.034)}for(const x of[-.12,-.04,.04,.12])q4([x-.009,-.40],[x+.009,-.40],[x+.009,-.22],[x-.009,-.22],1,1,pr,.034)}}
function receitaJ(F,v,pir){
 const{cara,sup,tub,fio,folha,esf,duro,nota,Z}=F,q=nvZ(Z),al=q>1,CD='#e8d6a0',CD2='#cdb67c',MA='#85562f',OU='#e0a838',FE='#6d8f9e',FE2='#54727f',H=(a,b=0)=>hash(a*3.17+1.3,b*5.71+2.9),
  // ponta serrada: anéis do miolo até a casca
  fim=(c,d,r,k1='#e3b97e',k2='#b98450',o={})=>{const X=unG(crG(abs(d[1])>.9?[1,0,0]:[0,1,0],d)),Y=crG(d,X),s=c[0]*7+c[2]*3;sup((u,a)=>{const t=a*2*PI,w=r*(1-u*.985);return[0,1,2].map(i=>c[i]+X[i]*cos(t)*w+Y[i]*sin(t)*w+d[i]*.008*u)},Z(1,2,5),o.n||Z(7,9,18),{cen:suG(c,d,-1),tipo:3,cor:(x,y,z,u,a)=>u<.03&&q?'#6b4426':al&&u<.8&&abs(((a*3+s)%1+1)%1-.5)<.035?'#6b4426':miG(k1,k2,.5+.5*sin(u*(al?30:q?13:4)+s)),...o})},
  // corda: na Alta, os fios torcidos aparecem
  corda=(L,r,nu,o={})=>fio(L.map(p=>[p[0],p[1],p[2],p[3]||r]),nu,Z(3,4,6),{tipo:9,cor:CD,ref:[.31,.2,.93],sb:(x,y,z,u,a)=>al?.74+.28*abs(sin((a+u*nu*.42)*PI*2)):q?.88+.12*sin(u*nu*2.2):.92,...o}),
  // volta de corda em arco por cima de um pau deitado em x. d: quanto cruza de lado
  laco=(x,y,z,r,d,o)=>corda(Array.from({length:Z(4,5,7)},(_,i)=>{const t=lerp(-2.05,2.05,i/(Z(4,5,7)-1));return[x+d*t/2.05,y+cos(t)*r,z+sin(t)*r]}),q?.021:.027,Z(3,4,9),{ref:[1,0,0],...o}),
  // espiral de corda em volta de um mastro
  volta=(y,z,n,e,r,o={})=>corda(Array.from({length:n*Z(5,7,10)+1},(_,i)=>{const t=i/Z(5,7,10)*2*PI+(o.t0||0);return[cos(t)*e,y+(i/(n*Z(5,7,10))-.5)*n*r*1.85,z+sin(t)*e]}),r,n*Z(5,6,13),{ref:[0,1,0],cor:(a,b,c,u)=>miG(CD,CD2,.5+.5*sin(u*n*6.28)),...o}),
  // pau roliço com nós e desgaste
  pau=(L,cor,nu,na,o={})=>fio(L,nu,na,{tipo:3,cor:(x,y,z,u,a)=>q?miG(cor,'#4b2f1a',.30*ruido(u*9+L[0][2]*3,a*5)+.08):cor,...o}),
  bloco=(em,m,c,t=3,o={})=>blocoG(F,em,m,c,t,o),cravo=(c,d,r=.017,k='#b9ccd4',o={})=>esf(c,[r,r,r],d,Z(1,1,3),Z(4,5,8),PI/2,{tipo:4,cor:k,...o}),
  cadeia=(a,b,c)=>[0,1,2].map(i=>lerp(a[i],b[i],c));
 // ── toras: a casca escurece perto da água, o alto é gasto de pisar e as pontas mostram o miolo
 for(let i=0;i<10;i++){const X=(i-4.5)*.4,Z0=((i*5)%3-1)*.1,L=(4.7+((i*7)%3)*.18)/2,k=['#b57d46','#c48e56','#a56e3a','#bb8650'][(i*3)%4],s=i*2.3,ra=.203+.006*H(i),P_=[];
  for(let j=0;j<5;j++){const t=j/2-1,e=j%4?1:0;P_.push([X+(H(i,j)-.5)*.024*e,(H(i,j+9)-.5)*.012*e,Z0+t*(L-.03),ra*(1+(H(i,j+5)-.5)*.05)])}if(q){P_.unshift([X,0,Z0-L,ra*.93]);P_.push([X,0,Z0+L,ra*.93])}
  fio(P_,Z(2,6,15),Z(7,9,15),{ref:[0,1,0],tipo:3,des:q?(u,a)=>.018*sin(a*2*PI*4+s+u*3)+.010*sin(u*23+a*9+s):null,cor:(x,y,z,u,a)=>{let c=miG(k,'#4a2d18',.80*ss(.07,-.13,y));if(q){c=miG(c,'#5f3b20',.42*ss(.45,.8,ruido(z*1.3+s,a*7+s)));c=miG(c,'#e0ba86',.34*ss(.12,.20,y)*ruido(z*2.1+s*3,x*9));c=miG(c,'#56663a',.42*ss(.05,-.04,y)*ruido(z*3+s,s))}return c}});
  if(q){const n=al?2:1;for(let e=0;e<n;e++){const z=Z0+(H(i,e+20)-.5)*3.6,x=(H(i,e+30)-.5)*.14,y=Math.sqrt(ra*ra-x*x)-.004;esf([X+x,y,z],[.030,.013,.046],[x*3,1,0],Z(0,2,5),Z(0,6,10),PI/2,{tipo:3,cor:(a,b,c,u)=>miG('#4a2d18','#8a5a32',ss(.0,.9,u)*(.6+.4*sin(u*18)))})}
   // rachas do sol e um resto de casca
   for(let e=0;e<(al?3:1);e++){const z=Z0+(H(i,e+40)-.5)*3.2,l=.25+.35*H(i,e+45),x=(H(i,e+50)-.5)*.16,Y=x_=>Math.sqrt(ra*ra-x_*x_)+.001;folha([[X+x,Y(x),z-l,.0005,0],[X+x+.008,Y(x+.008),z-l*.3,.0055,0],[X+x-.006,Y(x-.006),z+l*.4,.0045,0],[X+x+.004,Y(x+.004),z+l,.0004,0]],[1,0,0],[0,1,0],Z(0,3,7),1,{cor:'#3a2212',tipo:0,duas:0,cen:[X,-1,z]})}
   if(i%3==0){const z=Z0+(H(i,60)-.5)*2.6,l=.34+.3*H(i,61),bo_=(u,a)=>-.075*(1-ss(0,.16,u)*ss(1,.84,u))-.07*(1-ss(0,.16,(a-.06)/.38)*ss(1,.84,(a-.06)/.38));fio([[X,0,z-l,ra*1.028],[X,.002,z,ra*1.036],[X,0,z+l,ra*1.028]],Z(0,5,14),Z(0,6,12),{ref:[0,1,0],de:.06,ate:.44,tipo:10,des:(u,a)=>bo_(u,a)+.012*sin(u*31+a*40+s),cor:(x,y,z_,u,a)=>miG('#6e4727','#94683d',ruido(u*8+s,a*20))})}}
  for(const d of LADO)fim([X,0,Z0+d*L],[0,0,d],q?ra*.93:ra);
  nota('t'+i)}
 // ── travessas, cada uma amarrada em quatro lugares
 for(const z of[-1.6,0,1.6]){pau([[-2.02,.255,z,.086],[-1,.259,z+.008,.093],[.3,.253,z-.006,.090],[1.1,.257,z,.092],[2.02,.255,z,.084]],MA,Z(2,6,14),Z(6,9,15),{ref:[0,0,1]});for(const d of LADO)fim([d*2.02,.255,z],[d,0,0],.085,'#dcb277','#a97a48',{n:Z(6,9,15)});
  for(const x of[-1.4,-.5,.5,1.4]){laco(x,.255,z,.106,.075);laco(x,.255,z,.110,-.075,{cor:CD2});if(q){for(const e of al?[-.050,.050]:[.0])laco(x+e,.255,z,.101,.004,{cor:e<0?CD2:CD});if(al)esf([x+.02,.375,z+.01],[.032,.020,.030],[0,1,0],Z(0,3,5),Z(0,7,10),PI*.6,{tipo:9,cor:CD2})}}}
 nota('trav');
 // ── esteira trançada, com franja, e o rolo de corda
 {const em=levaG(0,.206,-.82,.05),tr=al?(x,z)=>.86+.20*abs(sin(x*52)*sin(z*52)):(x,z)=>1;sup((u,a)=>[(a-.5)*1.15,.016+.004*sin(a*9+u*4)*sin(u*PI),(u-.5)*.95],Z(1,3,14),Z(1,4,16),{em,cen:em([0,-1,0]),tipo:10,cor:'#d8bd7e',sb:(x,y,z)=>tr(x,z)});
  for(const[i,z]of[-.36,-.12,.12,.36].entries())sup((u,a)=>[(a-.5)*1.12,.0215+.004*sin(a*9+(z+.475)/.95*4)*sin((z+.475)/.95*PI),z+(u-.5)*.09],1,Z(1,4,16),{em,cen:em([0,-1,0]),tipo:9,cor:i%2?'#c2603f':'#3f8f88',sb:(x,y,Z_)=>tr(x,Z_)});
  if(q)for(const s of LADO)for(let i=0;i<Z(0,13,26);i++){const x=-.55+1.1*i/(Z(0,13,26)-1);cara(em,[[x-.011,.018,s*.47],[x+.011,.018,s*.47],[x+.006+.01*sin(i*3),.010,s*.545],[x-.006+.01*sin(i*3),.010,s*.545]],'#e6d09a',0,[[0,0],[0,0],[0,0],[0,0]])}
  const n=Z(11,30,46),pt=i=>{const t=i/n*Z(2,3.4,3.4)*2*PI,k=i/n,r=k<.62?lerp(.215,.135,k/.62):lerp(.185,.11,(k-.62)/.38),y=k<.60?.232:k<.66?lerp(.232,.285,(k-.60)/.06):.285;return[1.25+cos(t)*r,y,.8+sin(t)*r]};corda([...Array.from({length:n+1},(_,i)=>pt(i))],q?.028:.036,Z(12,36,100),{ref:[0,1,0]});if(q)corda([pt(0),[1.44,.232,.72],[1.41,.232,.58],[1.30,.228,.47],[1.17,.226,.44]],.026,Z(0,6,16),{ref:[0,1,0]})}
 nota('est');
 // ── remo: gira na forquilha de trás
 {const O={osso:'remo'},SA=sin(REMO.a),CA=cos(REMO.a),X_=[CA,0,-SA],D_=unG([-SA,-REMO.q,-CA]),A=[1.39*SA,REMO.y+1.39*REMO.q,REMO.z+1.39*CA],p=(t,r)=>[A[0]+D_[0]*t,A[1]+D_[1]*t,A[2]+D_[2]*t,r];
  pau([p(0,.002),p(.012,.030),p(.05,.040),p(.22,.037),p(1.0,.040),p(1.9,.045),p(2.45,.044),p(2.75,.036),p(2.92,.020)],'#9a683d',Z(4,9,20),Z(6,8,13),{...O,ref:X_});
  fio([p(.06,.041),p(.075,.050),p(.62,.050),p(.635,.041)],Z(3,4,14),Z(6,7,12),{...O,ref:X_,tipo:12,cor:'#5a371f',sb:(x,y,z,u)=>q?.86+.2*abs(sin(u*(al?38:16))):1});
  const W=[[0,.030],[.08,.052],[.22,.120],[.38,.185],[.55,.212],[.72,.208],[.86,.165],[.955,.085],[1,.002]],lw=x=>{let i=0;while(i<W.length-2&&x>W[i+1][0])i++;return lerp(W[i][1],W[i+1][1],clamp((x-W[i][0])/(W[i+1][0]-W[i][0]),0,1))},N_=unG(crG(X_,D_)).map((w,i,l)=>l[1]<0?-w:w);
  sup((u,a)=>{const t=a*2*PI,c=cos(t),s=sin(t),w=lw(clamp(u,0,1)),h_=lerp(.034,.012,ss(0,.8,u))*ss(1.02,.93,u)*(1+.9*Math.exp(-c*c*14)*(1-u));return suG(suG(p(2.42+u*1.06,0).slice(0,3),X_,c*w),N_,s*h_)},Z(6,9,18),Z(6,7,14),{...O,eixo:u=>p(2.42+u*1.06,0).slice(0,3),tipo:3,cor:(x,y,z,u)=>u>.80?'#f0693f':u>.74?'#fff2d8':miG('#c4935d','#a87848',.5*ruido(x*40,u*6))});
  {const n=Z(5,8,13);corda(Array.from({length:n+1},(_,i)=>{const t=i/n*2*PI*(q?1.5:1);return suG(suG(p(1.547+.02*(i/n),0).slice(0,3),X_,cos(t)*.055),N_,sin(t)*.055)}),.013,Z(6,9,20),{...O,ref:D_})}
  // forquilha presa na tora
  pau([[0,.10,-2.42,.074],[0,.20,-2.42,.070],[0,.32,-2.42,.054],[0,.405,-2.42,.056],[0,.43,-2.42,.030]],'#7a4e2f',Z(2,4,9),Z(6,8,13),{ref:[1,0,0]});for(const s of LADO)pau([[s*.012,.35,-2.42,.036],[s*.058,.42,-2.42,.034],[s*.086,.51,-2.42,.030],[s*.092,.63,-2.42,.026],[s*.092,.643,-2.42,.004]],'#7a4e2f',Z(2,4,9),Z(5,7,11),{ref:[0,0,1]});if(q)volta(.33,-2.42,3,.064,.014)}
 nota('remo');
 if(v&1){// ── mastro, vergas e cabos. O que roda com o vento é a verga e o pano; os cabos do mastro ficam presos no convés
  pau([[0,.05,.5,.124],[0,.22,.5,.130],[.004,1.6,.5,.116],[.008,3.1,.5,.097],[0,4.60,.5,.068],[0,4.66,.5,.052],[0,4.665,.5,.002]],'#7f5231',Z(4,9,22),Z(8,11,18),{ref:[1,0,0],cor:(x,y,z,u,a)=>miG(miG('#865836','#5a3820',ss(1.5,.1,y)*.7),'#4b2f1a',q?.35*ruido(y*2.2,a*6):0)});
  for(let i=0;i<4;i++)bloco(levaG(sin(i*PI/2)*.205,.29,.5+cos(i*PI/2)*.205,i*PI/2),[.060,.090,.115],i%2?'#6e4526':'#7d5230',3,{topo:.86,tz:.72,b:.010});
  volta(.46,.5,4,.150,.029);volta(2.55,.5,3,.112,.022);volta(3.55,.5,2,.100,.020);
  fio([[0,4.56,.5,.070],[0,4.575,.5,.090],[0,4.64,.5,.090],[0,4.655,.5,.05]],Z(3,4,6),Z(7,10,16),{ref:[1,0,0],tipo:4,cor:'#8a6a34'});if(!pir)esf([0,4.745,.5],[.098,.098,.098],[0,1,0],Z(4,7,13),Z(7,10,18),PI,{tipo:4,cor:(x,y)=>miG('#b97f22','#ffd35c',ss(4.66,4.80,y)),g:.12});
  const V_={osso:'vela'};
  for(const y of[1.52,4.12]){pau([[-1.80,y,.6,.034],[-1,y+.012,.6,.050],[0,y+.018,.602,.060],[1,y+.012,.6,.050],[1.80,y,.6,.034]],MA,Z(4,8,18),Z(6,8,13),{...V_,ref:[0,0,1]});for(const s of LADO)fio([[s*1.77,y,.6,.037],[s*1.78,y,.6,.045],[s*1.84,y,.6,.045],[s*1.87,y,.6,.030],[s*1.88,y,.6,.002]],Z(3,4,5),Z(5,7,11),{...V_,ref:[0,0,1],tipo:4,cor:OU});
   // cruz de corda que prende a verga no mastro
   for(const[i,g]of(al?[-.62,.62,-.20,.20]:[-.6,.6]).entries()){const n=Z(6,9,14);corda(Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI,x=cos(t)*(.128+.006*i),w=sin(t)*.150;return[x*cos(g),y+.012+x*sin(g),.555+w]}),q?.017:.024,Z(6,8,18),{...V_,ref:[0,1,0],cor:i%2?CD2:CD})}}
  // argolas de corda que seguram o pano na verga de cima e nas pontas da de baixo
  for(const x of al?[-1.42,-1.18,-.95,-.71,-.48,-.24,.24,.48,.71,.95,1.18,1.42]:[-1.42,-.95,-.48,.48,.95,1.42]){const n=Z(4,7,12);corda(Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI+.6;return[x+.012*sin(t*.5),4.092+cos(t)*.068,.612+sin(t)*.062]}),q?.012:.017,Z(4,5,12),{...V_,ref:[1,0,0]})}
  for(const x of[-1.5,1.5]){const n=Z(4,7,12);corda(Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI;return[x,1.556+cos(t)*.082,.612+sin(t)*.060]}),q?.014:.018,Z(4,5,12),{...V_,ref:[1,0,0]})}
  // estais: dois de cada lado, com o esticador de madeira perto do convés, e um até a proa
  for(const s of LADO)for(const z of[-.28,-.85]){const A=[0,4.42,.5],B_=[s*1.80,.74,z];corda([A,suG(cadeia(A,B_,.5),[0,-.03,0]),B_],q?.0125:.015,Z(1,3,22),{});esf(B_,[.045,.070,.030],[0,1,0],Z(2,5,10),Z(5,7,12),PI,{tipo:3,cor:'#5a371f'});for(const e of q?[-.018,.018]:[0])corda([[B_[0]+e*.3,.72,z+e],[s*1.86,.50,z+e*1.6],[s*1.885,.27,z+e]],q?.0095:.015,Z(1,2,8),{cor:CD2});const n=Z(4,7,12);corda(Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI;return[s*1.885+cos(t)*.048,.265+.010*sin(t),z+sin(t)*.048]}),.015,Z(4,5,11),{ref:[0,1,0],cor:CD2})}
  corda([[0,4.5,.5],[0,2.40,1.36],[0,.30,2.22]],q?.0125:.015,Z(1,3,22));
  // amantilhos da verga de cima e escotas: a escota sai da verga, que gira, e termina no convés, que não gira
  for(const s of LADO){corda([[0,4.60,.52],[s*.86,4.36,.56],[s*1.70,4.15,.6]],q?.011:.014,Z(1,3,16),V_);const a=[s*1.78,1.5,.58],b=[s*1.80,.31,-.98];corda([a,suG(cadeia(a,b,.5),[0,-.05,0]),b],q?.0115:.014,Z(2,4,20),{osso:(x,y,z)=>['vela','raiz',clamp((z-.58)/(-.98-.58),0,.97)]});bloco(levaG(s*1.80,.245,-.98),[.028,.030,.105],'#5a371f',3,{b:.006,topo:.7});if(q)volta(.285,-.98,2,.036,.011,{em:p=>[p[0]+s*1.80,p[1],p[2]]})}
  // flâmula de duas pontas
  sup((u,a)=>{const e=abs(a*2-1),l=.80*(.62+.38*e);return[.030+u*l,4.50+(a-.5)*.33*(1-.22*u)+.004*u,.5+.035*sin(u*5)*u]},Z(3,7,18),Z(2,4,8),{osso:x=>['flam','flam',clamp((x-.05)/.85,0,.97)],duas:1,cen:[.4,4.5,-3],tipo:9,cor:(x,y,z,u,a)=>pir?'#17130f':abs(a-.5)<.13?'#fff3d9':'#4fd8d0'})}
 nota('mast');
 if(v&2){// ── casco reforçado: flutuadores de metal, poste com lanterna e o baú do saque
  for(const s of LADO){const x=s*2.2;fio([[x,.05,-2.93,.004],[x,.05,-2.90,.060],[x,.05,-2.80,.150],[x,.05,-2.62,.225],[x,.05,-2.45,.240],[x,.05,2.52,.240],[x,.05,2.72,.226],[x,.05,3.00,.150],[x,.052,3.24,.066],[x,.054,3.345,.022],[x,.054,3.355,.002]],Z(9,11,20),Z(8,11,19),{ref:[0,1,0],tipo:4,cor:(X,y,z)=>{let c=miG('#7497a6','#3f5a66',ss(.06,-.15,y));if(q)c=miG(c,'#8a5a3a',.45*ss(.0,-.12,y)*ruido(z*3,y*9));return z>2.62?miG(c,'#a9c6d3',.35):c}});
   for(const z of[-2.2,-.75,.75,2.2]){const k=z>2?'#f0693f':FE2;fio([[x,.05,z-.068,.238],[x,.05,z-.062,.256],[x,.05,z+.062,.256],[x,.05,z+.068,.238]],3,Z(8,11,19),{ref:[0,1,0],tipo:4,cor:k});if(q)for(let i=0;i<Z(0,6,10);i++){const t=lerp(-.35,PI+.35,i/(Z(0,6,10)-1)),d=[cos(t),sin(t),0];cravo([x+d[0]*.255,.05+d[1]*.255,z],d,.015)}}
   for(const z of[-1.6,1.6])for(const e of al?[-.052,0,.052]:q?[-.026,.026]:[0]){const n=Z(5,7,11);corda(Array.from({length:n},(_,i)=>{const t=lerp(-.9,PI+.9,i/(n-1)),c=s*cos(t);return[x+c*.268,.05+sin(t)*.268+(c*s<-.5?.03:0),z+e+.02*sin(t*2)]}),q?.025:.050,Z(5,6,16),{ref:[0,0,1],cor:e?CD2:CD})}}
  // poste e lanterna acesa
  pau([[1.5,.16,1.9,.056],[1.5,.9,1.902,.046],[1.498,1.70,1.9,.036],[1.498,1.72,1.9,.004]],'#5a3c25',Z(2,5,12),Z(6,8,13),{ref:[1,0,0]});pau([[1.60,1.655,1.9,.022],[1.48,1.665,1.9,.026],[1.25,1.655,1.9,.022]],'#5a3c25',Z(1,3,8),Z(5,6,10),{ref:[0,0,1]});if(q)volta(1.655,1.9,2,.050,.012,{em:p=>[p[0]+1.5,p[1],p[2]]});
  if(q)corda(Array.from({length:8},(_,i)=>{const t=i/7*2*PI;return[1.28,1.660+cos(t)*.034,1.9+sin(t)*.034]}),.007,Z(0,8,16),{ref:[1,0,0],tipo:4,cor:'#3f3a36'});
  {const L_=[1.28,0,1.9],FR='#3a332d',an=(P_,na,o)=>sup((u,a)=>{const t=a*2*PI,n=P_.length-1,x=clamp(u,0,1)*n,i=min(n-1,x|0),r=lerp(P_[i][0],P_[i+1][0],x-i),y=lerp(P_[i][1],P_[i+1][1],x-i);return[L_[0]+cos(t)*r,y,L_[2]+sin(t)*r]},P_.length-1,na,{eixo:()=>[1.28,1.46,1.9],...o});
   an([[.001,1.335],[.090,1.336],[.094,1.352],[.078,1.374],[.070,1.376]],Z(6,7,14),{tipo:4,cor:FR});an([[.066,1.374],[.078,1.42],[.078,1.50],[.066,1.548]],Z(6,7,14),{tipo:0,cor:'#ffe28a',g:2.3});an([[.070,1.545],[.100,1.552],[.066,1.590],[.030,1.622],[.012,1.634],[.001,1.636]],Z(6,7,14),{tipo:4,cor:FR});
   if(q)for(let i=0;i<Z(0,4,6);i++){const t=i/Z(0,4,6)*2*PI+.3;fio([[1.28+cos(t)*.082,1.36,1.9+sin(t)*.082,.0055],[1.28+cos(t)*.090,1.46,1.9+sin(t)*.090,.0055],[1.28+cos(t)*.082,1.556,1.9+sin(t)*.082,.0055]],Z(0,2,5),Z(0,3,5),{ref:[1,0,0],tipo:4,cor:FR})}}
  nota('casco');bauReceita();nota('bau')}
 if(v&4)proaReceita();if(pir)navioReceita();nota('fim');
 function bauReceita(){const X=.56,Zb=.38,TA=['#a8713f','#b98450','#96622f'],E_=(x,y,z,ry=0,rx=0,rz=0)=>depoisG(bauJ,levaG(x,y,z,ry,rx,rz)),K_={osso:'tampa'},T_=(x,y,z,ry=0,rx=0,rz=0)=>depoisG(tamJ,levaG(x,y,z,ry,rx,rz));
  for(const s of LADO)bloco(E_(0,.035,s*.27),[.60,.035,.055],'#6e4526');sup((u,a)=>[(a-.5)*2*(X-.02),q?.56:.612,(u-.5)*2*(Zb-.02)],1,1,{em:bauJ,cen:bauJ([0,0,0]),cor:'#3b2415'});
  for(let i=0;i<3;i++){const y=.18+i*.182;for(const s of LADO){bloco(E_(0,y,s*Zb),[X,.0865,.0225],TA[(i+(s>0?0:1))%3],3,{b:.007});bloco(E_(s*X,y,0,PI/2),[Zb,.0865,.0225],TA[(i+2)%3],3,{b:.007})}}
  for(const a of LADO)for(const b of LADO){bloco(E_(a*(X-.002),.36,b*(Zb-.002)),[.045,.30,.045],'#6b4527',3,{b:.007});for(const y of[.12,.585]){bloco(E_(a*X,y,b*Zb),[.054,.040,.054],FE,4,{b:.006});if(q)for(const[dx,dz]of[[1,0],[0,1]])cravo(bauJ([a*(X+dx*.056),y,b*(Zb+dz*.056)]),[b*dz,0,-a*dx].map((w,i)=>i==0?-b*dz:i==2?a*dx:0),.011)}}
  // o saque, à vista com a tampa aberta
  if(q){sup((u,a)=>[(a-.5)*2*(X-.04),.622+.014*sin(a*9)*sin(u*7),(u-.5)*2*(Zb-.04)],Z(0,4,9),Z(0,5,12),{em:bauJ,cen:bauJ([0,0,0]),tipo:9,cor:'#c9a46a'});for(let i=0;i<Z(0,6,20);i++){const t=i*2.4,r=.03+.011*i%.17;esf(bauJ([.22+cos(t)*r,.655+.045*(1-r/.18)+.004*(i%3),.02+sin(t)*r*.8]),[.032,.011,.032],[sin(i)*.5,1,cos(i*2)*.5],Z(0,2,3),Z(0,6,10),PI,{tipo:4,cor:i%3?'#ffcb45':'#f0b43a',g:.12})}corda(Array.from({length:14},(_,i)=>{const t=i/13*4*PI;return bauJ([-.29+cos(t)*.12,.655+i*.004,.04+sin(t)*.12])}),.028,Z(0,12,34),{ref:[0,1,0]})}
  else esf(bauJ([.1,.62,0]),[.22,.05,.16],[0,1,0],2,7,PI/2,{cor:'#ffcb45',g:.12});
  // cordas até os cunhos, alças e fechadura
  for(const x of[-.3,.3])for(const s of LADO){corda([[x,.44,s*(Zb+.036)],[x*1.06,.24,s*(Zb+.050)],[x*1.25,.055,s*(Zb+.19)]].map(bauJ),q?.017:.022,Z(2,5,13),{ref:[0,1,0]});bloco(E_(x*1.25,.050,s*(Zb+.215),.2*s),[.105,.022,.028],'#5a371f',3,{topo:.8,b:.006})}
  for(const s of LADO){corda([[-X-.02,.43,s*(Zb+.034)],[0,.423,s*(Zb+.036)],[X+.02,.43,s*(Zb+.034)]].map(bauJ),q?.018:.022,Z(1,3,20),{ref:[0,1,0]});
   corda([[s*(X+.03),.5,-.13],[s*(X+.085),.42,-.09],[s*(X+.1),.385,0],[s*(X+.085),.42,.09],[s*(X+.03),.5,.13]].map(bauJ),.020,Z(4,5,12),{ref:[0,1,0],cor:CD2});if(q)for(const z of LADO)bloco(E_(s*(X+.032),.50,z*.13),[.016,.034,.034],FE,4,{b:.005})}
  bloco(E_(0,.56,Zb+.035),[.075,.062,.014],OU,4,{b:.006});if(q)esf(bauJ([0,.555,Zb+.050]),[.014,.020,.006],[1,0,0],Z(0,2,4),Z(0,6,10),PI/2,{cor:'#2a180c'});
  // tampa abaulada em ripas, com cintas de metal. A dobradiça é a origem dela
  const N=Z(6,7,8),R_=.41,cx=Zb+.02,ar=t=>[cos(t)*R_*.98,sin(t)*R_*.72];for(let i=0;i<N;i++){const[z0,y0]=ar(PI-i/N*PI),[z1,y1]=ar(PI-(i+1)/N*PI);bloco(T_(0,(y0+y1)/2+.02,cx+(z0+z1)/2,0,-atan2(y1-y0,z1-z0)),[X+.025,.0225,hypot(z1-z0,y1-y0)*.515],TA[(i*2+1)%3],3,{b:.006,...K_})}
  for(const x of[-.4,.4]){const n=Z(6,9,20);sup((u,a)=>{const t=PI*(1-a),e=abs(u-.5)>.49?-.02:0;return[x+(u-.5)*.10,.022+sin(t)*(R_*.72+.034+e),cx+cos(t)*(R_*.98+.034+e)]},q?3:1,n,{...K_,em:tamJ,cen:tamJ([x,0,cx]),tipo:4,cor:FE});if(q)for(let i=0;i<Z(0,4,7);i++){const t=PI*(i+.5)/Z(0,4,7),d=[0,sin(t),cos(t)],o=tamJ([0,0,0]),w=tamJ(d);cravo(tamJ([x,.022+d[1]*(R_*.72+.034),cx+d[2]*(R_*.98+.034)]),suG(w,o,-1),.014,'#b9ccd4',K_)}}
  for(const s of LADO)sup((u,a)=>{const t=PI*(1-a),k=1-u*.98;return[s*(X+.006),.02+sin(t)*R_*.70*k,cx+cos(t)*R_*.95*k]},Z(1,2,4),Z(5,8,14),{...K_,em:tamJ,cen:tamJ([0,.1,cx]),tipo:3,cor:(x,y,z,u)=>miG('#8a5a32','#6e4526',u*.5)});
  sup((u,a)=>[(a-.5)*2*(X-.01),-.004,cx+(u-.5)*2*(Zb-.01)],1,1,{...K_,em:tamJ,cen:tamJ([0,1,cx]),tipo:3,cor:'#7c5030'});bloco(T_(0,-.01,cx+Zb+.032),[.062,.058,.017],'#f0bf52',4,{b:.006,...K_});for(const x of[-.4,.4])bloco(T_(x,-.02,-.006),[.048,.058,.014],FE2,4,{b:.005,...K_})}
 function proaReceita(){/* proa: tábuas curvas até a roda de proa entalhada, com olhos pintados · popa: dois lemes ligados por uma barra · guarda-mancebo nas laterais */
  const CO='#f0693f',CL='#fff2d8',TQ='#3f9d96',pv=(s,q_,h_,e)=>{const a=clamp(q_,0,1),k=1-pow(a,1.55);return[s*(.06+1.93*k+e*(1-a)),-.1+h_+a*a*(.34+h_*.35),2.3+pow(a,.82)*1.02+e*.6*a+h_*.32*a]};
  for(const s of LADO){for(const[a,b,k,g]of[[0,.158,'#8f5f37',.030],[.164,.328,'#a56e3e',.032],[.334,.500,CO,.033],[.500,.548,CL,.042]]){const nu=Z(5,8,18),m=(a+b)/2,w=(b-a)/2;sup((u,t)=>{const c=cos(t*2*PI),d=sin(t*2*PI),x=clamp((u*nu-1)/(nu-1),0,1),f=u*nu<.5?.02:1;return pv(s,x,m+Math.sign(c)*pow(abs(c),.35)*w*f,Math.sign(d)*pow(abs(d),.35)*g*f)},nu,Z(5,7,12),{eixo:u=>pv(s,clamp((u*nu-1)/(nu-1),0,1),m,0),tipo:k==CO||k==CL?13:3,cor:(x,y,z,u)=>q&&k[1]!='f'?miG(k,'#4b2f1a',.4*ruido(u*14+a*20,s*3)+.25*ss(.1,-.08,y)):k})}
   if(q)for(const x of al?[.10,.26,.42,.58,.74,.88]:[.18,.55,.86])for(const h_ of[.08,.245]){const c=pv(s,x,h_,.033),d=suG(pv(s,x,h_,.09),c,-1);cravo(c,d,.016)}
   // olho pintado
   const ol=(x,h_,r,k,e)=>{const c=pv(s,x,h_,e),t=unG(suG(pv(s,x+.03,h_,e),pv(s,x-.03,h_,e),-1)),n=unG(crG(t,[0,1,0])),o=pv(s,x,h_,e+.3),g=(o[0]-c[0])*n[0]+(o[2]-c[2])*n[2]>0?1:-1;esf(c,[r,r,r],n.map(w=>w*g),Z(1,1,3),Z(8,11,20),PI/2,{em:p=>{const d=suG(p,c,-1),w=d[0]*n[0]+d[1]*n[1]+d[2]*n[2],T_=d[0]*t[0]+d[1]*t[1]+d[2]*t[2];return suG(suG(p,n,-w*.80),t,T_*.25)},tipo:13,cor:k})};ol(.72,.415,.088,CL,.030);ol(.733,.412,.052,q?'#2f8f88':'#1d2a33',.046);if(q)ol(.735,.412,.031,'#141b20',.055);ol(.747,.434,.015,'#ffffff',q?.062:.058);
   corda(Array.from({length:7},(_,i)=>pv(s,i/6,.575,0)),.036,Z(5,9,40),{ref:[0,1,0],sb:(x,y,z,u,a)=>al?.72+.30*abs(sin((a+u*16)*PI*2)):q?.86+.14*sin(u*60):1});
   // laterais: postes torneados, corrimão, corda frouxa e a tábua com a faixa
   for(const z of[-.72,.5,1.72]){fio([[s*2.07,.20,z,.052],[s*2.07,.29,z,.050],[s*2.07,.32,z,.034],[s*2.07,.42,z,.046],[s*2.07,.56,z,.030],[s*2.07,.70,z,.034],[s*2.07,.75,z,.046],[s*2.07,.79,z,.040],[s*2.07,.80,z,.012]],Z(4,8,16),Z(5,6,11),{ref:[1,0,0],tipo:3,cor:'#8b5c37'});esf([s*2.07,.845,z],[.054,.054,.054],[0,1,0],Z(2,4,8),Z(5,7,12),PI,{tipo:4,cor:'#ffcf5a',g:.05});if(al)volta(.36,z,2,.044,.012,{em:p=>[p[0]+s*2.07,p[1],p[2]]})}
   pau([[s*2.07,.77,-.80,.030],[s*2.07,.772,-.1,.037],[s*2.07,.772,1.1,.037],[s*2.07,.77,1.80,.030]],'#a56e3e',Z(3,4,8),Z(5,7,11),{ref:[0,1,0]});for(const d of LADO)fim([s*2.07,.77,.5+d*1.30],[0,0,d],.030,'#dcb277','#a97a48',{n:Z(5,7,11)});
   for(const z of[-.72,.5])corda([[s*2.07,.61,z],[s*2.078,.53,z+.30],[s*2.080,.505,z+.61],[s*2.078,.53,z+.92],[s*2.07,.61,z+1.22]],.017,Z(4,6,26),{ref:[0,1,0]});
   bloco(levaG(s*2.06,.31,.5,PI/2),[1.275,.078,.022],'#96622f',3,{b:.008});bloco(levaG(s*2.062,.405,.5,PI/2),[1.275,.018,.026],TQ,13,{b:.005});
   // popa: suporte do leme com ferragem
   bloco(levaG(s*1.02,.14,-2.5),[.080,.25,.050],'#6e4526',3,{b:.010});for(const y of[.0,.30])bloco(levaG(s*1.02,y,-2.55),[.110,.034,.070],FE,4,{b:.008});
   const O={osso:s>0?'lE':'lD'},ox=s*1.02,oz=-2.64;
   pau([[ox,-.22,oz,.040],[ox,-.20,oz,.058],[ox,.4,oz,.054],[ox,1.03,oz,.048],[ox,1.045,oz,.02]],'#7a4e2f',Z(3,5,10),Z(5,7,12),{...O,ref:[1,0,0]});esf([ox,1.075,oz],[.060,.060,.060],[0,1,0],Z(2,4,8),Z(5,7,12),PI,{...O,tipo:4,cor:'#ffcf5a'});pau([[ox,.855,oz-.06,.036],[ox,.862,oz+.10,.034],[ox,.868,oz+.31,.028],[ox,.868,oz+.315,.002]],'#a56e3e',Z(2,4,10),Z(5,7,12),{...O,ref:[0,1,0]});
   const LZ=[[.30,.03],[.27,.14],[.16,.27],[.02,.385],[-.30,.465],[-.55,.43],[-.68,.33],[-.75,.17],[-.765,.03]],bz=y=>{let i=0;while(i<LZ.length-2&&y<LZ[i+1][0])i++;return lerp(LZ[i][1],LZ[i+1][1],clamp((LZ[i][0]-y)/(LZ[i][0]-LZ[i+1][0]),0,1))};
   sup((u,a)=>{const y=lerp(.30,-.765,clamp(u,0,1)),t=a*2*PI,w=bz(y),c=cos(t),d=sin(t),e=u<.001||u>.999?.05:1;return[ox+Math.sign(d)*pow(abs(d),.7)*.030*e*(c>0?1:lerp(1,.45,-c)),y,oz-.02-w/2+c*(w/2+.02)]},Z(7,10,20),Z(6,8,14),{...O,eixo:u=>{const y=lerp(.30,-.765,clamp(u,0,1));return[ox,y,oz-.02-bz(y)/2]},tipo:3,cor:(x,y,z)=>y<-.20?miG(CO,'#7a2c18',.7*ss(-.3,-.7,y)):miG('#a8713f','#4a2d18',.4*ss(.1,-.2,y)+(q?.3*ruido(z*24,y*3):0))});
   for(const y of[.1,-.42]){bloco(levaG(ox,y,oz-.17),[.044,.034,.20],FE,4,{b:.007,...O});if(q)for(const z of[-.08,-.28])for(const d of LADO)cravo([ox+d*.044,y,oz+z],[d,0,0],.015,'#b9ccd4',O)}}
  pau([[-1.08,.86,-2.30,.030],[-.5,.866,-2.30,.034],[.5,.866,-2.30,.034],[1.08,.86,-2.30,.030]],'#a56e3e',Z(2,6,14),Z(6,8,13),{ref:[0,0,1]});for(const d of LADO)fim([d*1.08,.86,-2.3],[d,0,0],.030,'#dcb277','#a97a48',{n:Z(6,8,13)});for(const x of[-1.02,1.02])for(const e of al?[-.03,0,.03]:[0]){const n=Z(5,8,12);corda(Array.from({length:n+1},(_,j)=>{const t=j/n*2*PI;return[x+e,.862+cos(t)*.044,-2.30+sin(t)*.044]}),al?.014:.028,Z(5,6,14),{ref:[1,0,0],cor:e?CD2:CD})}fio([[-.10,.866,-2.3,.036],[-.095,.866,-2.3,.045],[.095,.866,-2.3,.045],[.10,.866,-2.3,.036]],3,Z(6,8,13),{ref:[0,0,1],tipo:12,cor:'#5a371f'});
  // roda de proa com a voluta dourada
  pau([[0,-.22,2.68,.050],[0,-.19,2.74,.088],[0,.06,3.12,.106],[0,.42,3.42,.101],[0,.82,3.56,.086],[0,1.16,3.53,.073],[0,1.40,3.36,.064]],'#7a4e2f',Z(6,10,20),Z(7,9,16),{ref:[1,0,0],des:q?(u,a)=>.05*sin(a*2*PI*4)*ss(.15,.4,u):null,cor:(x,y,z,u,a)=>miG('#85552f','#4a2d18',.7*ss(.35,-.15,y)+(q?.2*ruido(u*14,a*6):0))});
  {const N=Z(8,14,22),L_=[[0,1.36,3.39,.067]];for(let i=0;i<=N;i++){const k=i/N,t=.55+k*7.0,r=lerp(.205,.035,pow(k,.8));L_.push([0,1.285+sin(t)*r*.98,3.185+cos(t)*r,lerp(.066,.020,k)])}L_.push([0,L_[N+1][1],L_[N+1][2]-.004,.002]);fio(L_,Z(9,16,34),Z(5,7,12),{ref:[1,0,0],tipo:4,cor:(x,y,z,u,a)=>miG('#ffcf5a','#b97f22',.35*abs(sin(a*2*PI))),g:.1})}
  for(const[y,z,t]of[[.62,3.50,.28],[1.0,3.565,.02]])corda(Array.from({length:Z(7,10,15)},(_,j,n=Z(7,10,15)-1)=>{const w=j/n*2*PI,a=cos(w)*.106,b=sin(w)*.106;return[a,y-b*sin(t),z+b*cos(t)]}),.024,Z(6,11,24),{ref:[0,1,0],tipo:4,cor:'#ffcf5a',sb:1});
  // travessão da proa
  pau([[-1.86,.24,2.2,.074],[0,.243,2.2,.084],[1.86,.24,2.2,.074]],MA,Z(2,5,12),Z(6,9,15),{ref:[0,0,1]});for(const d of LADO)fim([d*1.86,.24,2.2],[d,0,0],.074,'#dcb277','#a97a48',{n:Z(6,9,15)});for(const x of[-1.35,-.45,.45,1.35]){laco(x,.24,2.2,.096,.07);laco(x,.24,2.2,.100,-.07,{cor:CD2});if(q)laco(x,.24,2.2,.092,.004)}}
 function navioReceita(){nota('base');const G1='#3a4147',G2='#2a3035',X=-.98,Y=.24,A=Y+.40,Zc=1.35,MD='#5a3a24';
  fio([[X,A,Zc-.56,.002],[X,A,Zc-.545,.040],[X,A,Zc-.50,.050],[X,A,Zc-.475,.034],[X,A,Zc-.46,.090],[X,A,Zc-.42,.155],[X,A,Zc-.35,.168],[X,A,Zc-.33,.155],[X,A,Zc+.02,.140],[X,A,Zc+.03,.154],[X,A,Zc+.08,.154],[X,A,Zc+.09,.134],[X,A,Zc+.58,.112],[X,A,Zc+.62,.136],[X,A,Zc+.70,.142],[X,A,Zc+.715,.120],[X,A,Zc+.712,.074],[X,A,Zc+.52,.070],[X,A,Zc+.51,.002]],18,Z(8,12,24),{ref:[0,1,0],tipo:4,cor:(x,y,z,u)=>u>.90?'#0c0e10':u>.5&&u<.62?G2:G1});
  for(const s of LADO){bloco(levaG(X+s*.185,Y+.20,Zc-.08,PI/2),[.41,.100,.038],MD,3,{topo:.86,b:.010});bloco(levaG(X+s*.185,Y+.36,Zc-.02,PI/2),[.21,.066,.038],MD,3,{topo:.8,b:.010});for(const z of[-.37,.21]){fio([[X+s*.224,Y+.10,Zc+z,.040],[X+s*.226,Y+.10,Zc+z,.100],[X+s*.286,Y+.10,Zc+z,.100],[X+s*.288,Y+.10,Zc+z,.036],[X+s*.306,Y+.10,Zc+z,.034],[X+s*.307,Y+.10,Zc+z,.002]],5,Z(8,11,20),{ref:[0,1,0],tipo:3,cor:(x,y,z_,u)=>u>.55?G2:'#6e4a2c'})}}
  if(q)for(const[x,y,z]of[[.50,.075,-.1],[.64,.075,.02],[.52,.075,.12],[.56,.19,.01]])esf([X+x,Y+y,Zc+z],[.076,.076,.076],[0,1,0],Z(0,6,11),Z(0,9,15),PI,{tipo:4,cor:G2});
  // barril de pólvora com a caveira pintada
  {const x=1.12,z=1.55,n=Z(9,13,24);fio([[x,Y-.01,z,.150],[x,Y,z,.170],[x,Y+.15,z,.193],[x,Y+.30,z,.203],[x,Y+.45,z,.193],[x,Y+.60,z,.170],[x,Y+.605,z,.150],[x,Y+.585,z,.148],[x,Y+.583,z,.002]],Z(8,10,20),n,{ref:[1,0,0],tipo:3,cor:(X_,y,Z_,u,a)=>y>Y+.58?'#8a5a34':miG('#7a4c2a','#452a16',abs(sin(a*PI*Z(6,9,12)))**6*.8)});for(const y of[.06,.20,.40,.54]){const r=y>.1&&y<.5?.200:.182;fio([[x,Y+y-.018,z,r-.01],[x,Y+y-.016,z,r+.006],[x,Y+y+.016,z,r+.006],[x,Y+y+.018,z,r-.01]],3,n,{ref:[1,0,0],tipo:4,cor:G2})}
   esf([x,Y+.325,z+.188],[.068,.066,.022],[0,0,1],Z(2,3,6),Z(7,10,18),PI/2,{tipo:13,cor:'#ece2ca'});bloco(levaG(x,Y+.262,z+.196),[.032,.020,.011],'#ece2ca',13,{b:.004});for(const s of LADO)esf([x+s*.026,Y+.330,z+.206],[.017,.019,.007],[0,0,1],Z(1,2,3),Z(5,7,10),PI/2,{cor:'#1a1410'})}
  // topo do mastro: caveira no lugar da bola dourada
  {const y=4.84,z=.5;esf([0,y+.01,z-.005],[.140,.145,.155],[0,1,0],Z(5,8,16),Z(8,12,22),PI,{tipo:13,cor:(a,b,c)=>miG('#efe6cf','#b8ab8a',ss(y,y-.15,b)*.7)});bloco(levaG(0,y-.135,z+.045),[.070,.042,.062],'#e2d7bc',13,{b:.012,topo:.9});for(const s of LADO)esf([s*.055,y+.005,z+.128],[.040,.044,.030],[0,0,1],Z(1,3,5),Z(6,9,14),PI/2,{cor:'#17110d'});esf([0,y-.055,z+.146],[.016,.026,.012],[0,0,1],1,Z(4,5,8),PI/2,{cor:'#17110d'});if(q)for(const s of[-1.5,-.5,.5,1.5])bloco(levaG(s*.026,y-.150,z+.108),[.0035,.026,.003],'#4a3d2c',0,{b:0})}}}
/* peças prontas: a base por nível (v), o pano por cor (s). A jangada de cada um é a soma das duas. longe: 1 o corte da Leve · 2 o mesmo sem os pedacinhos */
const GJ={},MJ={},malhaJ=(s,v)=>{const m=sombraS(malha(moldeJ(s,v,1),mJa));m.rotation.order='YXZ';return m};
function*pecaJP(ch,nv,faz,pir){if(GJ[ch])return GJ[ch];const{g,NO}=yield*carneP(OSJ,nv,faz);yield;const a=g.attributes,n=a.position.count,J_=a.skinIndex.array,W_=a.skinWeight.array,o=new Float32Array(n),c=a.color.array;for(let i=0;i<n;i++)o[i]=J_[i*4]+W_[i*4+1]*.98;yield;
 const r={n,NO,ix:g.index.array,position:a.position.array,normal:a.normal.array,color:c,aG:a.aG.array,aOs:o};
 if(nv>1){const s=r.aS=new Float32Array(n*3),u=a.aU.array,t=a.aPl.array;for(let i=0;i<n;i++){s[i*3]=u[i*2];s[i*3+1]=u[i*2+1];s[i*3+2]=round(t[i]+.4)}}
 // clarão da lanterna no que está em volta dela, só à noite
 if(NO.casco||NO.luz)for(let i=0;i<n;i++){if(r.aG[i]>=1)continue;const x=1.28-r.position[i*3],y=1.46-r.position[i*3+1],z=1.9-r.position[i*3+2],d=hypot(x,y,z);if(d<3.4){const u=(x*r.normal[i*3]+y*r.normal[i*3+1]+z*r.normal[i*3+2])/(d||1),f=1-d/3.4;if(u>-.1)r.aG[i]=min(.95,r.aG[i]+f*f*(.22+.78*max(0,u))*1.1)}}
 // piratas: madeira velha e queimada de sol
 if(pir)for(let i=0;i<NO.base[1]*3;i+=3){const m=(c[i]+c[i+1]+c[i+2])/3;c[i]=lerp(c[i],m,.35)*.60;c[i+1]=lerp(c[i+1],m,.35)*.56;c[i+2]=lerp(c[i+2],m,.35)*.56}
 return GJ[ch]=r}
function*moldeJP(s,v,nv){const ch=s+'.'+v+'.'+nv;if(MJ[ch])return MJ[ch];const pir=s==4,de=function*(q){const l=[yield*pecaJP('b'+v+pir+q,q,F=>receitaJ(F,v,pir),pir)];if(v&1)l.push(yield*pecaJP('p'+s+'.'+q,q,F=>velaJ(F,CORES[s].v,pir)));return l},ps=yield*de(nv),sb=nv?yield*de(0):[],l=[...ps,...sb],n=l.reduce((t,p)=>t+p.n,0),k=ps.reduce((t,p)=>t+p.ix.length,0),k2=sb.reduce((t,p)=>t+p.ix.length,0),g=new T.BufferGeometry(),ix=new Uint32Array(k+k2);
 for(const[a,q]of[['position',3],['normal',3],['color',3],['aG',1],['aOs',1],...(nv>1?[['aS',3]]:[])]){yield;const A=new Float32Array(n*q);let o=0;for(const p of l){if(p[a])A.set(p[a],o);o+=p.n*q}g.setAttribute(a,new T.BufferAttribute(A,q))}
 yield;let o=0,b=0;for(const p of l){for(const i of p.ix)ix[o++]=i+b;b+=p.n}g.setIndex(new T.BufferAttribute(ix,1));g.boundingSphere=new T.Sphere(V(0,1.9,.1),4.6);if(nv)g.userData.sb=[k,k2];g.userData.NO=ps[0].NO;return MJ[ch]=g}
// mesmos pontos, só a lista de triângulos muda
function enxugaJ(g,a){const p=g.attributes.position.array,x=g.index.array,o=[];for(let i=0;i<x.length;i+=3){const A=x[i]*3,B=x[i+1]*3,C=x[i+2]*3,u=[p[B]-p[A],p[B+1]-p[A+1],p[B+2]-p[A+2]],w=[p[C]-p[A],p[C+1]-p[A+1],p[C+2]-p[A+2]];if(hypot(...crG(u,w))>=a*2)o.push(x[i],x[i+1],x[i+2])}
 const r=new T.BufferGeometry();for(const k in g.attributes)r.setAttribute(k,g.attributes[k]);r.setIndex(new T.BufferAttribute(new Uint32Array(o),1));r.boundingSphere=g.boundingSphere;return r}
function moldeJ(s,v,longe){const c=s+'.'+v+'.';if(!longe&&QL){const g=MJ[c+QL];if(g)return g;prepara('J'+c+QL,'jangada',()=>MJ[c+QL],()=>moldeJP(s,v,QL),1)}
 if(!MJ[c+0]){FEZ.push('jangada simples');tudo(moldeJP(s,v,0))}return longe>1?MJ[c+'l']||(MJ[c+'l']=enxugaJ(MJ[c+0],.007)):MJ[c+0]}
// troca o modelo das jangadas conforme a distância
function longeJ(x,z){const D=leve?20:34,ve=(m,X,Z,s,v)=>{const d=hypot(X-x,Z-z),u=m.userData,l=u.lg=d>(u.lg>1?80:85)?2:d>(u.lg?D-3:D)?1:0,g=moldeJ(s,v,l);if(m.geometry!==g)m.geometry=g};for(const P of PAR.values())if(P.on&&P.r.visible&&P.slot>=0)ve(P.r,P.r.position.x,P.r.position.z,P.slot,P.vela);for(const N of NAV.values())ve(N.g,N.x,N.z,4,3);
 for(const I of ISL)if(I.jan&&I.jan.visible&&I.d&&I.d.b)ve(I.jan,I.x+I.jan.position.x,I.z+I.jan.position.z,I.d.k|0,I.d.b-1&7);if(pronta())ve(jg.m,B.x,B.z,cor,nivJ())}
const nivJ=()=>(J.feitos.vela?1:0)|(J.feitos.casco?2:0)|(J.feitos.leme?4:0);
// a sua: na tela de carregamento já entra a de perto; no meio do jogo, a de antes fica até a nova estar pronta. Montando, aparecem só as toras que você já trouxe
function vesteJg(){const pr=pronta(),v=pr?nivJ():0;if(CARR||cgP)tudo(moldeJP(cor,v,QL));let g=moldeJ(cor,v,(jg.m.userData.lg||0)&&pr?jg.m.userData.lg:0);if(!pr){const n=min(10,ceil(J.troncos/TRONCOS*10));if(n){const f=new T.BufferGeometry();for(const k in g.attributes)f.setAttribute(k,g.attributes[k]);f.setIndex(g.index);f.setDrawRange(0,g.userData.NO['t'+(n-1)][0]);f.boundingSphere=g.boundingSphere;g=f}else g=VAZIA}jg.m.geometry=g;jg.ossos()}
function trocaJ(){for(const P of PAR.values())if(P.slot>=0)P.r.geometry=moldeJ(P.slot,P.vela,1);for(const N of NAV.values())N.g.geometry=moldeJ(4,3,1);for(const I of ISL)if(I.jan&&I.d&&I.d.b)I.jan.geometry=moldeJ(I.d.k|0,I.d.b-1&7,1);jg.m.userData.lg=0;jg.m.geometry=VAZIA;for(const k in MJ)if(!/[0l]$/.test(k)&&!k.endsWith('.'+QL)){MJ[k].dispose();delete MJ[k]}for(const k in GJ)if(!k.endsWith('0')&&!k.endsWith(String(QL)))delete GJ[k];if(QL)tudo(moldeJP(cor,pronta()?nivJ():0,QL));vesteJg()}
const GP={},itemG=(k,q)=>GP[k+q]||tudo(itemP(k,q)),monteG=(l,q)=>GP[l.length<2?(l[0]||'madeira')+q:l.join()+q]||tudo(monteP(l,q));
function*itemP(k,q){return GP[k+q]||(GP[k+q]=yield*pecaP(q,k=='mochila'?mochilaR:SOLTOS[k]||SOLTOS.madeira))}
// vários itens no mesmo monte: uma peça só
function*monteP(l,q){const ch=l.join()+q;if(l.length<2)return yield*itemP(l[0]||'madeira',q);if(GP[ch])return GP[ch];const ps=[];for(let i=0;i<l.length;i++){const a=i/l.length*2*PI;ps.push((yield*itemP(l[i],q)).clone().applyMatrix4(new T.Matrix4().makeRotationY(a*1.7).setPosition(cos(a)*.42,0,sin(a)*.42)));yield}
 const g=new T.BufferGeometry();for(const n of['position','normal','color','aG',...(q>1?['aS']:[])]){const L=ps.map(p=>p.attributes[n].array),A=new Float32Array(L.reduce((s,a)=>s+a.length,0));let o=0;for(const a of L){A.set(a,o);o+=a.length}g.setAttribute(n,new T.BufferAttribute(A,n=='aG'?1:3))}g.computeBoundingSphere();return GP[ch]=g}
const preparaI=(it,pressa)=>{const l=listaS(it),ch=(l.length<2?l[0]||'madeira':l.join())+QL;if(GP[ch])return true;prepara('s'+ch,'objeto no chão',()=>GP[ch],()=>monteP(l,QL),pressa);return false};
const listaS=it=>it?KS.filter(k=>it[k]>0).slice(-4):['mochila'];
function monte(it){const m=new T.Mesh(monteG(listaS(it),0),mS);m.castShadow=m.receiveShadow=true;m.userData.q=0;return m}
// h: a altura em que a mochila caiu. Ela fica no piso daquele andar (farol, casa); só na água ela boia
const chaoB=b=>{const h=Number.isFinite(b.h)?b.h+.3:undefined;return chaoEm(b.x,b.z,h,h)},altoB=b=>max(chaoB(b),ondaR(b.x,b.z)-.12);
function poeBolsa([id,x,z,n,it,h]){const v=BOL.get(id);if(v){if(!it)return;S.remove(v.m)}const m=monte(it);S.add(m);m.position.set(x,-30,z);BOL.set(id,{id,x,z,n,m,it,h});if(QL)preparaI(it,0)}
function tiraBolsa(id){const b=BOL.get(id);if(b){S.remove(b.m);BOL.delete(id)}}
function bolsasNoChao(){for(const b of BOL.values()){const D=hypot(PL.x-b.x,PL.z-b.z),v=D<140,m=b.m;if(m.visible!==v)m.visible=v;if(v){const q=QL&&D<QA.gente*(QL>1?.8:1)+(m.userData.q?1:0)&&preparaI(b.it,1)?QL:0;if(q!==m.userData.q){m.userData.q=q;m.geometry=monteG(listaS(b.it),q);m.material=q>1?mTo:mS}const c=chaoB(b),a=ondaR(b.x,b.z)-.12,ag=a>c;m.position.y=ag?a:c;m.rotation.set(ag?sin(uT.value*1.3+b.id)*.13:0,uT.value*.6,ag?cos(uT.value*1.1+b.id)*.13:0)}}}

/* ───────── som: o motor e a lista de sons estão em som.js. Aqui fica só quando cada um toca ───────── */
let mudo=le('ilhas-som')=='0';const{tom,SOM}=Som,sonoro=Som.em,pintaSom=()=>$('somB').textContent='Som: '+(mudo?'desligado':'ligado'),valeSom=()=>Som.muda(mudo),COLH={madeira:'machada',pedra:'pedra',ferro:'ferro',ouro:'ouro',obsidiana:'obsidiana',fibra:'fibra'},CHAO=['','areia','neve','cinza','grama','agua'];valeSom();pintaSom();
document.addEventListener('visibilitychange',()=>Som.acorda());function ligaSom(){Som.liga()}
for(const[k,q]of[['volE','fx'],['volA','amb']]){const e=$(k),v=clamp(+(le('ilhas-'+k)??70),0,100),f=()=>{$(k+'n').textContent=e.value+'%';Som.volume(q,(e.value/70)**1.6)};e.value=v;f();e.oninput=f;e.onchange=()=>{grava('ilhas-'+k,e.value);if(q=='fx')SOM.pega()}}
// botões: um clique curto, se a própria ação não tiver tocado nada
document.addEventListener('click',e=>{if(Som.ligado()&&e.target.closest('button,.it,[role=tab]')&&Som.quieto(70))SOM.clique()});
// que tipo de alvo é (para o golpe que pega) e como ele cai
const alvoS=e=>e.k<4||e.k==11?'casca':e.k==9||e.k==10?'mole':e.k>11?'fantasma':'carne',fimS=e=>e.k==3||e.k==11||e.k==13?'chefe':['caranguejo','caranguejo','caranguejo','','pirata','pirata','lobo','urso','cobra','polvo','polvo','','fantasma'][e.k];
let pasS=0,chS=true,vyS=0,nadS=0,ambS=0,raiS=0,barS=40,tubS=0;const tipoChao=(x,z,y)=>CHAO[chaoTipo(x,z,y)]||(PL.tor&&hypot(x-PL.x,z-PL.z)<9?'pedra':'madeira');
/* o que toca sozinho conforme o que está acontecendo. Chamado em todo quadro; o som de fundo, 4 vezes por segundo */
function sons(dt){
 if(!Som.ligado())return;if(estado=='inicio'||estado=='caiu'||medindo){Som.cala();return}Som.ouvido(PL.x,PL.z,cy);const vivo_=!morto&&estado=='jogo';
 {const n=floor(PL.passo/PI);if(n!==pasS){pasS=n;if(vivo_&&PL.chao&&!PL.bordo&&!PL.nada&&PL.vel>.6)SOM.passo(tipoChao(PL.x,PL.z,PL.y),PL.vel>5?1.1:.8)}}
 if(vivo_&&!PL.bordo){if(PL.vy>6&&vyS<=6)SOM.pula();if(PL.chao&&!chS&&vyS<-4.5&&!PL.nada)SOM.cai(tipoChao(PL.x,PL.z,PL.y),clamp(-vyS/11,.5,1.3));if(PL.nada&&PL.vel>.5&&(nadS-=dt)<=0){nadS=.72;SOM.braca()}}chS=PL.chao||PL.nada;vyS=PL.vy;
 for(const P of PAR.values()){const n=floor(P.passo/PI);if(n===P.sp)continue;P.sp=n;if(P.on&&!P.modo&&!P.cr&&P.buf.length&&P.buf[P.buf.length-1].a[5]>.6&&hypot(P.x-PL.x,P.z-PL.z)<24)sonoro('passo',P.x,P.z,24,tipoChao(P.x,P.z,P.g.position.y),.9)}
 // bichos: passos, a pancada no meio do golpe e a voz dos piratas e fantasmas
 for(const e of BI.values()){if(e.cai||e.esc)continue;const d=hypot(e.x-PL.x,e.z-PL.z),g=e.golpe,g0=e.sg??-1;e.sg=g;if(d>75)continue;const k=e.k;
  if(g>=.40&&g0<.40&&g0>=0||g>=.40&&g0<0&&g<.6){if(k<4)sonoro('abocanha',e.x,e.z,26);else if(k==6)sonoro('abocanha',e.x,e.z,22);else if(k==7)sonoro('pisao',e.x,e.z,30,.8);else if(k==4||k==5||k>11)sonoro('golpe',e.x,e.z,26,'espada')}
  if(!e.f.mol&&e.vs>.8&&(e.ts=(e.ts??1)-dt*e.vs)<=0){if(k==11){e.ts=4.6;sonoro('pisao',e.x,e.z,70)}else if(k<4){e.ts=1.5;if(d<16)sonoro('patas',e.x,e.z,16)}else if(k==7){e.ts=2.3;if(d<26)sonoro('pisao',e.x,e.z,26,.35)}else if(k!=8&&k<12){e.ts=k==6?1.5:1.9;if(d<20)sonoro('passo',e.x,e.z,20,'grama',.7)}}
  if((k==4||k==5||k>11)&&d<34&&(e.tf=(e.tf??3+random()*6)-dt)<=0){e.tf=k>11?11+random()*14:6+random()*10;sonoro(k>11?'lamento':'pirata',e.x,e.z,k>11?44:34)}}
 // tubarão chegando em quem está nadando
 if((tubS-=dt)<=0&&PL.nada)for(const s of TUB)if(s.on&&hypot(s.x-PL.x,s.z-PL.z)<24){tubS=3.4;sonoro('tubarao',s.x,s.z,40);break}
 if(CLI.raio&&CLI.raio!==raiS){raiS=CLI.raio;SOM.trovao(.35+random()*.65,.25+random()*2.2)}
 if((barS-=dt)<=0){barS=1;if(vivo_&&(J.fome<12||J.sede<8)){barS=30;SOM.barriga()}}
 if((ambS+=dt)<.25)return;const I=ilhaEm(PL.x,PL.z,1.75),h=I?altI(I,PL.x,PL.z)-I.sink:-9,b=I?I.m.b:'',L=I&&I.lg,noMar_=!I||h<-1.5,fo=fogoP&&fogoP.lg?hypot(PL.x-fogoP.x-fogoP.lg.fogueira[0],PL.z-fogoP.z-fogoP.lg.fogueira[1]):99,fj=I&&I.f&16384&&L?hypot(PL.x-I.x-L.mesa[0],PL.z-I.z-L.mesa[1]):99,vj=PL.bordo||naMinha()?abs(B.v):CAR?abs(CAR.P.vj||0):0;
 Som.ambiente({praia:noMar_?.25:ss(4.2,.7,h),aberto:noMar_?1:0,vento:clamp(.12+.55*CLI.nu+(b=='gelo'?.45:0)+(noMar_?.2:0)+vj*.03,0,1),alto:ss(7,24,PL.y),chuva:CLI.c,abrigo:CLI.c>.05&&(PL.tor||noSeco())?1:0,fogo:ss(13,1.6,fo),forja:ss(9,2,fj),fritura:ASSO&&hypot(ASSO.x-PL.x,ASSO.z-PL.z)<9?1:0,casco:min(1,vj/13),vulcao:pertoDe('vulcao'),noite:U.uLuz.value<.45,vivo:b=='tropical'||b=='mata',mata:b=='mata'?2:b=='tropical'?1:0,vida:morto?1:J.hp/maxV()},ambS);ambS=0}

/* ───────── interface ───────── */
const hud=$('hud'),mareEl=$('mare'),marca=$('marca'),fx=$('faixa');let tf=0,estado='inicio',acao=null,morto=false;
$('obA').querySelector('svg').innerHTML=ICO.parede;$('fazB').querySelector('svg').innerHTML=ICO.martelo;$('vida').innerHTML=[['vida','#e0281f','Vida'],['fome','#f08a24','Fome'],['sede','#3f9fe0','Sede']].map(([k,c,n])=>`<div class="r">${ico(k)}<em>${n}</em><i><i id="b_${k}" style="background:${c}"></i></i><span id="n_${k}"></span></div>`).join('')+'<div id="nv"><span id="nvT"></span><span id="nvM"></span></div><i id="xp"><i id="b_xp"></i></i>';
// barra: muda a escala, não a largura, para o navegador não refazer a tela; poeTxt: só mexe no texto quando ele muda
const barra=(e,f)=>{f=clamp(f,0,1);if(abs((e.bv??-1)-f)<.004&&f>0&&f<1)return;if(e.bv===f)return;e.bv=f;e.style.transform=`scaleX(${f.toFixed(3)})`},poeTxt=(e,t)=>{if(e.textContent!==t)e.textContent=t};
{const d=document.documentElement,u=getComputedStyle(d).getPropertyValue('--mold').trim().replace(/^url\(["']?|["']?\)$/g,''),i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=192;c.getContext('2d').drawImage(i,0,0,192,192);d.style.setProperty('--mold','url('+c.toDataURL()+')')}catch(e){}};i.src=u}   // a moldura de madeira vira imagem pronta: redesenhar o vetor a cada mudança pesava no celular
const nomeN=(k,n)=>n+' '+(n!=1&&{perola:'pérolas',tabua:'tábuas',pano:'panos',madeira:'madeiras',fibra:'fibras',pedra:'pedras',coco:'cocos',metal:'metais',carne:'carnes',assada:'carnes assadas',couro:'couros',ferro:'minérios de ferro',ouro:'minérios de ouro',obsidiana:'obsidianas'}[k]||ITENS[k]);
/* barra rápida: cinco quadrados. null = livre (o próximo item novo entra ali), '' = o jogador deixou vazio. Cabe item da mochila ou ferramenta */
let BAR=[null,null,null,null,null],luz='',NAB=new Set();try{const b=JSON.parse(le('ilhas-barra'));if(Array.isArray(b)&&b.length==5&&b.every(k=>!k||FERRA.includes(k)||KS.includes(k)))BAR=b;NAB=new Set(JSON.parse(le('ilhas-barra-f')||'null')||BAR.filter(k=>FERRA.includes(k)))}catch(e){}      // NAB: ferramentas que já entraram sozinhas uma vez; quem tirou da barra não vê ela voltar
const gravaBarra=()=>{grava('ilhas-barra',JSON.stringify(BAR));grava('ilhas-barra-f',JSON.stringify([...NAB]))},ehFer=k=>FERRA.includes(k),conta_=k=>k=='arco'?J.fl|0:k=='cantil'?max(0,J.agua|0):ehFer(k)?null:J.inv[k],naMao=k=>k=='arco'?ARMA:!ARMA&&ehFer(k)&&k==arma(),precisa=k=>k=='cantil'?J.agua>0&&J.sede<60:J.inv[k]>0&&(k=='coco'?J.sede<60:(k=='fruta'||k=='assada')&&J.fome<60),
 casasBarra=()=>BAR.map((k,i)=>{if(!k)return`<button class="sl vz" data-s="${i}" tabindex="-1" aria-label="${i+1}: vazio"><u>${i+1}</u></button>`;const n=conta_(k);return`<button class="sl ${ehFer(k)?'fe':k=='coco'||k=='fruta'||k=='assada'?'co':'ma'}${n===0?' zero':''}${precisa(k)?' pede':''}${naMao(k)?' mao':''}" data-s="${i}" tabindex="-1" aria-label="${i+1}: ${ehFer(k)?OBRAS[k].n+(n===null?'':', '+n):nomeN(k,n)}"><u>${i+1}</u>${ico(k)}${n===null?'':`<b>${n>999?floor(n/100)/10+'k':n}</b>`}</button>`}).join('');
function bolsa(){let m=false;for(const e of FERRA)if(J.feitos[e]){if(BAR.includes(e)||NAB.has(e))continue;let i=BAR.indexOf(null);if(i<0&&(e=='arco'||e=='cantil')){i=BAR.indexOf('');if(i<0)i=BAR.findLastIndex(k=>!ehFer(k))}NAB.add(e);if(i>=0)BAR[i]=e;m=true}else if(J.n&&(NAB.delete(e)||BAR.includes(e))){if(BAR.includes(e))BAR[BAR.indexOf(e)]=null;m=true}for(const k of KS)if(J.inv[k]>0&&!BAR.includes(k)){const i=BAR.indexOf(null);if(i<0)break;BAR[i]=k;m=true}if(m)gravaBarra();luz=BAR.map(precisa).join()+ARMA+arma();$('bolsa').innerHTML=casasBarra();const c=quad(),t=c+'/'+cap();$('mocB').innerHTML=ico('mochila')+t+'<kbd>I</kbd>';$('mocB').classList.toggle('cheia',c>=cap());$('nvM').textContent='Mochila '+t;$('nvM').classList.toggle('cheia',c>=cap());
 const n=nivel(),p=50*(n-1)**2,q=50*n*n;$('nvT').textContent='Nível '+n;barra($('b_xp'),(J.xp-p)/(q-p))}
function pegaArco(v=!ARMA){ARMA=v&&!!J.feitos.arco;ferramenta();SOM.pega();bolsa();if(ARMA)aviso('Arco na mão',J.fl>0?'Toque para atirar no alvo. Segure para mirar e solte para disparar.':'Faltam flechas: faça na bancada.',2400)}
// põe uma arma de mão; a escolha fica guardada
function pegaFer(k){if(k=='arco'){pegaArco();return}if(k=='cantil'){bebeCantil();return}if(k=='corda'){const o=acoes().filter(o=>o.f&&o.i=='corda').sort((a,b)=>a.q-b.q)[0];if(o)usa(o);else aviso('Corda','Chegue perto de um animal para amarrar.',2000);return}ARMA=false;MAO=k;grava('ilhas-mao',k);ferramenta();SOM.pega();bolsa()}
function usaBarra(i){const k=BAR[i];if(ehFer(k)){pegaFer(k);return}if(k=='coco'||k=='fruta'||k=='assada'||k=='carne')come(k);else abreMochila()}
$('bolsa').addEventListener('click',e=>{const b=e.target.closest('.sl');if(b)usaBarra(+b.dataset.s)});$('mocB').onclick=()=>abreMochila();
const LUA='<svg viewBox="0 0 24 24"><path fill="#cfe0ff" d="M15 2a10 10 0 107 14A9 9 0 0115 2z"/></svg>',SOLZ='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.5" fill="#ffd35c"/><path stroke="#ffd35c" stroke-width="2.4" stroke-linecap="round" d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2 2M17.400 17.400l2 2M4.600 19.400l2-2M17.400 6.600l2-2"/></svg>';let ultHora='',ultLug='';
function corpoNaTela(){for(const[k,v,m]of[['vida',J.hp,maxV()],['fome',J.fome,100],['sede',J.sede,100]]){barra($('b_'+k),v/m);const e=$('n_'+k),t=''+max(0,ceil(v));if(e.textContent!==t)e.textContent=t}
 if(luz!==BAR.map(precisa).join()+ARMA+arma())bolsa();const d=J.dia%1,h=(d<.67?6+d/.67*13:19+(d-.67)/.33*11)%24,t=String(floor(h)).padStart(2,'0')+':'+floor(h%1*6)+'0';if(t!==ultHora){ultHora=t;$('hora').innerHTML=(d<.67?SOLZ:LUA)+t}const l=area?nomeIlha(area):'Mar aberto';if(l!==ultLug)$('lugar').textContent=ultLug=l}
// o que foi colhido pula do lugar e voa para a mochila
const CIT={madeira:['#c79458',.085],fibra:['#7cc658',.06],pedra:['#a5a39a',.085],coco:['#7d5230',.15],fruta:['#ff4f5e',.07],metal:['#b8c7cf',.075],perola:['#f6f1ff',.07],carne:['#e2524f',.08],assada:['#a9592a',.08],couro:['#c08a55',.08],ferro:['#b5623c',.08],ouro:['#ffd257',.075],obsidiana:['#4a3570',.08]};let colhi=null;
function voa(k,n){if(!colhi||performance.now()-colhi.t>1500||leve)return;const[c,r]=CIT[k]||['#c79458',.08];solta(colhi.x,colhi.y,colhi.z,c,min(n,4),{e:.5,f:1.2,vy:3.4,s:r,fixo:1,v:1,h:.34,q:colhi.c})}
let tCheia=-1e5;function noChao(k,n){const d=document.createElement('div');d.className='caiu';d.innerHTML=ico(k)+nomeN(k,n)+' no chão';$('ganhos').append(d);setTimeout(()=>d.remove(),1900);while($('ganhos').children.length>6)$('ganhos').firstChild.remove()}
function ganho(k,n){voa(k,n);const d=document.createElement('div');d.innerHTML=ico(k)+'+'+nomeN(k,n);$('ganhos').append(d);setTimeout(()=>d.remove(),1900);while($('ganhos').children.length>6)$('ganhos').firstChild.remove()}
function aviso(t,p='',ms=3200){setTimeout(()=>{if(Som.quieto(90))SOM.aviso()},0);fx.children[0].textContent=t;fx.children[1].textContent=p;fx.classList.add('on');hud.classList.add('avisa');clearTimeout(tf);tf=setTimeout(()=>{fx.classList.remove('on');hud.classList.remove('avisa')},ms)}
// na água, na jangada ou com o mar a poucos passos
const naBeira=()=>{if(PL.bordo||PL.nada||CAR||naMinha())return true;for(let a=0;a<10;a++)if(alt(PL.x+sin(a*PI/5)*3,PL.z+cos(a*PI/5)*3)<.02)return true;return false};
function encheCantil(){J.agua=GOLES;manda({a:'en'});SOM.agua();solta(PL.x+sin(PL.yaw)*.6,PL.y+.4,PL.z+cos(PL.yaw)*.6,'#bfefff',10,{e:.5,vy:2});bolsa()}
function bebeCantil(){if(estado!='jogo')return;if(!(J.agua>0)){if(naBeira())encheCantil();else aviso('Cantil vazio','Encha na beira do mar.',2000);return}if(J.sede>97){aviso('Você está sem sede','',1400);return}J.agua--;J.sede=min(100,J.sede+35);manda({a:'bk'});SOM.bebe();bolsa()}
function come(k){if(estado!='jogo'||!J.inv[k])return;if(k=='coco'){if(J.sede>97)return;J.sede=min(100,J.sede+32);J.fome=min(100,J.fome+8)}else if(k=='carne'){aviso('Carne crua','Asse na fogueira antes de comer.',2200);return}else if(k=='assada'){if(J.fome>97&&J.hp>=maxV())return;J.fome=min(100,J.fome+COMIDA.fome);J.hp=min(maxV(),J.hp+COMIDA.vida)}else if(k=='fruta'){if(J.fome>97)return;J.fome=min(100,J.fome+26);J.sede=min(100,J.sede+5)}else return;J.inv[k]--;manda({a:'k',k});SOM.come(k);bolsa()}
const MODAIS=['atz','rank','base','mesa','pausa','carta','visual','chat','perfil','fim','log','caiu'];
function abre(id){if(id!=estado&&Som.quieto(60)&&id!='fim'&&id!='caiu')id?SOM.abreJ():MODAIS.includes(estado)&&SOM.fechaJ();if(VIS&&id!='visual')largaVis();if(CXA&&id!='base'){CXA=null;if(estado=='base')manda({a:'cf'})}MODAIS.forEach(m=>$(m).hidden=m!=id);hud.classList.toggle('quieta',!!id);IR=null;estado=id||'jogo';if(id=='base'&&ultB)tamBolsa(...ultB);if(id){fechaObra();solta2();arr=null;const e=$(id),b=id=='fim'||id=='caiu'?e.querySelector('button.forte'):e.firstElementChild;if(b.tagName!='BUTTON')b.tabIndex=-1;b.focus({preventScroll:true})}else cv.focus()}
const itensHTML=o=>KS.filter(k=>o[k]).map(k=>`<span>${ico(k)}${nomeN(k,o[k])}</span>`).join('');
const nivel=()=>Mundo.nivel(J.xp),tempo=ms=>{const m=ceil(ms/60000);return m>=60?ceil(m/60)+' h':m+' min'},escudo=()=>max(0,J.escudo-Date.now());
const pintaFicha=()=>{const pr=50*nivel()**2;$('ficha').innerHTML=[['Nível',nivel()],['Experiência',J.xp+'/'+pr],['Poder',J.poder],['Escudo',J.xp<INICIANTE?'iniciante':escudo()?tempo(escudo()):'não tem'],['Saques',J.saques],['Derrotas',J.mortes]].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')};
/* ───────── janela de itens: a mochila de um lado; do outro o baú, uma caixa, uma mochila caída ou o chão ───────── */
let quanto=PILHA,CXA=null,pega=null,soltou=-1e4;   // quanto: vai de cada vez · CXA: o que o servidor abriu (sem ela, é o baú) · pega: item sendo arrastado
const outro=()=>CXA?CXA.it:J.bau;
function pintaBau(){
 if(pega&&pega.fant){pega.sujo=true;return}
 const c=quad(),m=cap(),o=outro(),t=CXA?CXA.n:'Baú',jb=!!(CXA&&CXA.m);$('bauT').textContent=CXA?(CXA.n=='Chão'?'Mochila':CXA.n=='Caixa'?'Caixa':CXA.n):'Baú';$('bauO').textContent=jb?`Baú · ${usados(o)} de ${CXA.m}`:CXA&&CXA.n!='Caixa'&&CXA.n!='Chão'?'Mochila caída':t;$('bauC').textContent=c+' de '+m+' lugares';$('bauE').style.width=min(100,c/m*100)+'%';$('bauL').classList.toggle('cheia',c>=m);
 for(const b of $('qtd').children)b.setAttribute('aria-pressed',+b.dataset.q===quanto);
 // total: quantos quadrados existem ali (0 = sem limite, um quadrado por item, como no baú de casa)
 const um=(k,n,l)=>`<button class="it" data-k="${k}" data-l="${l}" data-nome="${nomeN(k,n)}" aria-label="${nomeN(k,n)}: mover para ${l?t.toLowerCase():'a mochila'}">${ico(k)}<b>${n>9999?floor(n/1000)+'k':n}</b></button>`,
  casas=(q,l,total,fer)=>{const v=[];for(const k of fer||[])v.push(`<button class="it fer${naMao(k)?' mao':''}" data-k="${k}" data-l="1" data-nome="${OBRAS[k].n}: arraste para a barra" aria-label="${OBRAS[k].n}">${ico(k)}</button>`);for(const k of KS){let n=q[k]|0;if(!total){if(n>0)v.push(um(k,n,l));continue}for(;n>0;n-=PILHA)v.push(um(k,min(n,PILHA),l))}return[v,total?max(0,total-v.length):0]},
  [vM,xM]=casas(J.inv,1,m,FERRA.filter(k=>J.feitos[k])),[vO,xO]=casas(o,0,jb?CXA.m:0),vago='<i class="it"></i>';const algo=KS.some(k=>o[k]>0);
 tamBolsa(vM.length+xM,vO.length+xO,(cm,co)=>{$('gM').innerHTML=vM.join('')+vago.repeat(xM);const n=vO.length+xO;$('gO').innerHTML=vO.join('')+vago.repeat(xO+(n%co||!n?co-n%co:0))});
 $('bauB').innerHTML=casasBarra();$('pega').hidden=$('bauMv').hidden=$('bauRm').hidden=!!CXA;$('guarda').hidden=!!CXA&&!jb;$('bauRm').disabled=KS.some(k=>J.bau[k]>0);$('pegaT').hidden=!CXA||!algo;const nada=!KS.some(k=>o[k]>0&&cabeMais(J.inv,k,m,J.feitos));$('pegaT').disabled=!algo||nada;$('guarda').disabled=!carga();$('pega').disabled=!(J.bau.coco||J.bau.fruta||J.bau.assada)||nada;
 dicaBau=nada&&algo?'Mochila cheia: tire alguma coisa dela.':'Arraste itens e ferramentas para a barra.';$('bauD').textContent=dicaBau}
let dicaBau='';for(const n of['pointerover','pointerdown','focusin'])$('bauL').addEventListener(n,e=>{const b=e.target.closest('[data-nome]');$('bauD').textContent=b?b.dataset.nome:dicaBau});
/* o tamanho dos quadrados: testa cada número de colunas e fica com o que dá o maior quadrado sem nada rolar. Em pé, um painel em cima do outro; deitado e no computador, lado a lado */
let ultB=null;function tamBolsa(nM,nO,pinta){ultB=[nM,nO,pinta];const c=$('base').firstElementChild,W=(innerWidth-BOR[1]-BOR[3])/ESC,A=(innerHeight-BOR[0]-BOR[2])/ESC,pe=W<A*.92,g=5,PN=22,CX=pe?20:28,cab=pe?36:32;c.classList.toggle('pe',pe);nO=max(1,nO);
 // o que não é quadrado: cabeçalho, título de cada painel, barra rápida e botões
 const bt=[...$('bauF').querySelectorAll('.l button')].some(b=>!b.hidden),lw=min(W-12,pe?620:1180)-CX,lh=A-12-(pe?20:22)-(A<=480?38:44)-(pe?(cab+PN)*2+8:cab+PN)-(pe?60+(bt?50:22):A<=480?56:62);let m=null;
 for(let a=4;a<13;a++)for(let b=pe?a:2;b<=(pe?a:12);b++){const ra=ceil(nM/a),rb=ceil(nO/b),s=min(66,pe?(lw-PN-(a-1)*g)/a:(lw-10-PN*2-(a-1)*g-max((b-1)*g,0))/(a+b),pe?99:b>2||nO<5?99:0,pe?(lh-(ra+rb-2)*g)/(ra+rb):(lh-(max(ra,rb)-1)*g)/max(ra,rb)),v=s-(ra+rb)*.01-(pe?0:abs(ra-rb)*.05);if(!m||v>m.v)m={v,s:floor(s*2)/2,a,b}}
 const poe=()=>{for(const[e,n]of[[$('gM'),m.a],[$('gO'),m.b]]){e.style.gridTemplateColumns=`repeat(${n},${m.s}px)`;e.style.gridAutoRows=m.s+'px'}c.style.setProperty('--q',m.s+'px')};pinta(m.a,m.b);poe();if(!$('base').hidden)while((c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1)&&m.s>22){m.s-=.5;poe()}}
function moveItem(k,l){if(ehFer(k)){if(k!='cantil'&&k!='corda'){pegaFer(k);pintaBau()}return}const n=quanto||9999;if(l?!J.inv[k]:!(outro()[k]>0))return;if(!l&&!cabeMais(J.inv,k,cap(),J.feitos)){SOM.erro();return}manda(CXA?{a:'cm',k,d:l,n}:{a:'mv',k,d:l,n});SOM.pega()}
function abreItens(d){const era=estado=='base'&&CXA;if(d.x){if(CXA){CXA=null;if(estado=='base')abre(null)}return}if(estado!='jogo'&&!era)return;CXA=d;pintaBau();if(!era)abre('base')}
const abreMochila=()=>{if(estado=='jogo')manda({a:'w'})};
/* arrastar com o mouse ou com o dedo; um toque curto move o item direto */
{const naBarra=e=>{const q=document.elementFromPoint(e.clientX,e.clientY);return q&&q.closest('#bauB .sl')},lado=e=>{const q=document.elementFromPoint(e.clientX,e.clientY);return q&&q.closest('#base .cx')?q.closest('.pn'):0},solto=()=>{if(!pega)return;if(pega.fant)pega.fant.remove();const s=pega.sujo;pega=null;for(const q of document.querySelectorAll('.pn'))q.classList.remove('aqui');$('base').classList.remove('leva');if(s)pintaBau()};let veio=0;
 $('bauL').addEventListener('pointerdown',e=>{const b=e.target.closest('button.it');if(!b||e.button>0)return;pega={k:b.dataset.k,l:+b.dataset.l,x:e.clientX,y:e.clientY,id:e.pointerId,b}});
 // arrastar um quadrado da própria barra: troca de lugar ou, solto fora dela, sai da barra
 $('bauB').addEventListener('pointerdown',e=>{const b=e.target.closest('.sl');if(!b||e.button>0||!BAR[+b.dataset.s])return;pega={k:BAR[+b.dataset.s],bar:+b.dataset.s,l:-1,x:e.clientX,y:e.clientY,id:e.pointerId,b}});
 addEventListener('pointermove',e=>{if(!pega||e.pointerId!=pega.id)return;if(!pega.fant){if(hypot(e.clientX-pega.x,e.clientY-pega.y)<8)return;const f=pega.fant=document.createElement('div');f.innerHTML=ico(pega.k);f.className='it fant';$('base').classList.add('leva');document.body.append(f);pega.b.classList.add('sai')}
  pega.fant.style.transform=`translate(${e.clientX}px,${e.clientY}px) scale(${ESC}) translate(-50%,-50%)`;const q=lado(e);for(const n of document.querySelectorAll('.pn'))n.classList.toggle('aqui',n===q&&pega.bar===undefined&&!ehFer(pega.k)&&+n.dataset.l!==pega.l);const w=naBarra(e);for(const n of $('bauB').children)n.classList.toggle('aqui',n===w)});
 addEventListener('pointerup',e=>{if(!pega||e.pointerId!=pega.id)return;const g=pega;if(g.fant){veio=soltou=performance.now();const q=lado(e),w=naBarra(e);g.sujo=true;if(w){const i=+w.dataset.s,j=BAR.indexOf(g.k);if(j>=0)BAR[j]=BAR[i]||'';BAR[i]=g.k;gravaBarra();bolsa();SOM.pega()}else if(g.bar!==undefined){BAR[g.bar]='';gravaBarra();bolsa();SOM.fibra()}solto();if(g.bar!==undefined||ehFer(g.k))return;if(q&&+q.dataset.l!==g.l)moveItem(g.k,g.l);else if(q===0&&g.l){manda({a:'cd',k:g.k,n:quanto||9999});SOM.fibra()}}else solto()});
 addEventListener('pointercancel',solto);
 $('bauL').addEventListener('click',e=>{const b=e.target.closest('button.it');if(b&&performance.now()-veio>120)moveItem(b.dataset.k,+b.dataset.l)})}
$('bauB').addEventListener('click',e=>{const b=e.target.closest('.sl'),k=b&&BAR[+b.dataset.s];if(k&&performance.now()-soltou>120)$('bauD').textContent=(ehFer(k)?OBRAS[k].n:nomeN(k,J.inv[k]))+': arraste para fora para tirar da barra'});
$('qtd').addEventListener('click',e=>{const b=e.target.closest('button');if(b){quanto=+b.dataset.q;pintaBau()}});
$('pegaT').onclick=()=>{manda({a:'ct'});SOM.pega()};
/* ───────── mesa de trabalho: tudo que dá para construir, por tipo ───────── */
let CAIS=0,OG='mao',OK1='';const abreMesa=c=>{CAIS=c;const k=!c&&(comeco()||[])[4];if(c)OG='jang';if(k)escolheO(k);else if(c||!OK1||fichaDe(OK1).f){const l=c?NIVEIS:GOF.flatMap(g=>g[3]),q=l.find(k=>fichaDe(k).da)||l.find(k=>!fichaDe(k).f);if(q)escolheO(q)}pintaMesa();abre('mesa')},bancadaDe=I=>!!I&&!!(I.f&16)&&!!I.lg&&hypot(PL.x-I.x-I.lg.mesa[0],PL.z-I.z-I.lg.mesa[1])<3.7,naBancada=()=>ISL.some(bancadaDe),
 // na própria ilha vale o baú também; fora dela, só o que está na mochila
 emCasaA=()=>!!MINHA&&hypot(PL.x-MINHA.x,PL.z-MINHA.z)<MINHA.m.r*1.35,temA=k=>J.inv[k]+(emCasaA()?J.bau[k]:0),pagaA=c=>Object.entries(c).every(([k,n])=>temA(k)>=n);   // CAIS: aberta no píer, só com o que é da jangada
function abreCriacao(){if(estado!='jogo')return;if(PL.nada){aviso('Saia da água para criar','',1800);return}abreMesa(0)}
// as abas: código, nome, ícone e o que tem nelas
const GOF=[['mao','Básico','machado',['machado','picareta','mesa','bau']],['eq','Equipar','arco',['cantil','arco','flecha','lanca','colete','mochila','corda']],['ilha','Ilha','telhado',['lar','fogueira','chuva','farol','cais','cercado']],['for','Forja','forja',['pic','forja','metal','machado2','esp','escudo','arm','tranca']],['jang','Jangada','vela',['tabua','pano',...NIVEIS]]],
 PROX={pic:['picareta2','picareta3'],esp:['espada','espada2'],arm:['armadura','armadura2']},noForja=()=>ISL.some(I=>bancadaDe(I)&&!!(I.f&16384)),
 ONDE={madeira:'Corte palmeiras ou junte gravetos.',fibra:'Arranque arbustos ou corte palmeiras.',pedra:'Junte do chão ou quebre as pedras grandes.',coco:'Cai das palmeiras cortadas.',metal:'Está nas caixas das outras ilhas. Na forja, minério de ferro vira metal.',perola:'Está nas caixas das ilhas mais difíceis.',tabua:'Faça na bancada, aba Jangada.',pano:'Faça na bancada, aba Jangada.',carne:'Vem dos animais.',assada:'Asse a carne na fogueira.',couro:'Vem do porco e da cabra.',ferro:'Quebre as pedras com ferro, nas ilhas do tesouro.',ouro:'Está na Ilha Gelada e no Vulcão Negro.',obsidiana:'Só tem no Vulcão Negro.'};
const caisAgora=()=>{let n=1;for(const k in NVC)if(J.feitos[k])n=NVC[k];return n};
const nvAgora=()=>{let n=0;for(const k in NV)if(J.feitos[k])n=NV[k];return n};
function escolheO(k){for(const a in PROX)if(PROX[a].includes(k))k=a;OK1=k;const g=GOF.find(g=>g[3].includes(k));if(g)OG=g[0]}
/* o que mostrar de cada coisa. n nome, i ícone, d para que serve, c custo, f já feita, da dá para fazer agora, nota o que impede, b botões [quantos, texto, liberado] */
function fichaDe(k){
 if(PROX[k]){const l=PROX[k],q=l.find(q=>!J.feitos[q]),o=fichaDe(q||l[l.length-1]);return q?{...o,b:o.b.map(([n,x,da])=>[n,x,da,q])}:o}
 if(k=='cercado'&&J.feitos.cercado){const n=[...GD.values()].filter(a=>a.dn===1&&!a.jp&&!a.mas).length,tm=`Moram ${n} de ${CASTRO(J.feitos)} animais aqui. `,mu=[0,'Mudar de lugar',true,'mudar',1];if(J.feitos.cercado2){const o=fichaDe('cercado2');return{...o,d:tm+`Dois do mesmo tipo dão um filhote a cada ${TCRIA/60} minutos.`,f:true}}const o=fichaDe('cercado2');return{...o,d:tm+o.d,b:[[0,'Aumentar para o nível 2',o.da,'cercado2'],mu]}}
 if(k=='cais'){const nv=caisAgora(),q='cais'+(nv+1);if(!OBRAS[q])return{...fichaDe('cais'+nv),f:true};const o=fichaDe(q);return{...o,b:[[0,'Aumentar para o nível '+(nv+1),o.da,q]]}}
 if(k=='farol'&&J.feitos.farol&&nvAgora()<FAROL.length-1){const nv=nvAgora(),q='farol'+(nv+1),o=fichaDe(q);return{...o,d:o.d,b:[[0,'Aumentar para o nível '+(nv+1),o.da,q],[0,'Mudar de lugar',true,'mudar',1]]}}
 const nb=naBancada()||!!CAIS&&NIVEIS.includes(k),longe=nb?'':J.feitos.mesa?'Chegue perto de uma bancada.':'Precisa de uma bancada, na aba Básico.',falta=c=>{let i=Object.keys(c).find(i=>tem(i)<c[i]);if(i)return`Falta ${ITENS[i]}. ${ONDE[i]||''}`;i=Object.keys(c).find(i=>temA(i)<c[i]);return i?`O que falta de ${ITENS[i]} está no baú da sua ilha.`:''};
 // o que fica na ilha só se faz na bancada de lá
 const fixo=k=='forja'||!!(TAMO[k]||NIVO[k]||NVC[k]),nbF=fixo?bancadaDe(MINHA)||!!CAIS&&NIVEIS.includes(k):nb,longeF=nbF?'':fixo&&(nb||!emCasaA())?'Só na bancada da sua ilha.':longe;
 if(k=='lar'){const f=!!J.feitos.lar;return{n:'Casa',i:'telhado',d:'Piso, paredes em volta, porta e telhado. Fechada, sua vida máxima sobe de 100 para 140.',f,da:false,nota:'',b:[[0,f?'Aumentar a casa':'Construir',true]]}}
 if(k=='bau'){const f=!!(MINHA&&MINHA.bau),da=!f&&emCasaA()&&pagaA(DEVOLVE_BAU);return{n:'Baú',i:k,d:'Guarda o que você junta. Só o que está nele fica seguro.',c:DEVOLVE_BAU,f,da,nota:emCasaA()?falta(DEVOLVE_BAU):'Só na sua ilha.',b:[[0,'Escolher o lugar',da]]}}
 const SEMF='Precisa de uma forja ao lado da bancada.',nbM=nb&&(!DERRETE[k]&&!OBRAS[k]?.fo||noForja());
 if(FEITIO[k]){const c=FEITIO[k],q=min(...Object.entries(c).map(([i,n])=>floor(temA(i)/n)));return{n:ITENS[k][0].toUpperCase()+ITENS[k].slice(1),i:k,d:(k=='metal'?'O minério de ferro derrete na forja e vira metal.':'Serve para melhorar a jangada.')+` Você tem ${tem(k)}.`,c,f:false,da:q>0&&nbM,nota:q?longe||(nbM?'':SEMF):falta(c),b:[[1,'Fazer 1',q>0&&nbM],[5,'Fazer 5',q>=5&&nbM]]}}
 if(k=='flecha'){const t=J.feitos.arco,ch=J.fl>=FLECHA.max,da=!!t&&!ch&&nb&&pagaA(FLECHA.c);return{n:'Flechas',i:k,d:`Cada feixe tem ${FLECHA.n}. Você tem ${J.fl|0} de ${FLECHA.max}, e elas não ocupam a mochila.`,c:FLECHA.c,f:false,da,nota:!t?'Faça o arco antes.':ch?'A aljava está cheia.':falta(FLECHA.c)||longe,b:[[0,'Fazer '+FLECHA.n,da]]}}
 const o=OBRAS[k],f=!!J.feitos[k],pre=!podeNivel(k,J.feitos,pronta()),da=!f&&!pre&&!!(o.mao||nbF)&&pagaA(o.c)&&(!o.fo||noForja());return{n:o.n,i:NIVO[k]?NIVO[k][0]:NVC[k]?'cais':k,d:o.d,c:o.c,f,da,nota:pre?ANTES[k]||pronta()?'Faça o nível anterior antes.':'Monte a jangada antes.':falta(o.c)||(o.mao?'':longeF||(o.fo&&!noForja()?SEMF:'')),b:[[0,NIVO[k]?'Escolher o lugar':'Fazer',da]]}}
function pintaMesa(){
 $('mesaC').textContent=Object.keys(OBRAS).filter(k=>J.feitos[k]).length+' de '+Object.keys(OBRAS).length+' prontas';$('mesaT').textContent=CAIS?'Melhorar a jangada':'Criar';$('mesaC').hidden=!!CAIS;$('ofA').hidden=!!CAIS;
 // terminou o que estava escolhido no começo do jogo: já mostra o próximo passo
 {const p=!CAIS&&(comeco()||[])[4];if(p&&OK1&&fichaDe(OK1).f)escolheO(p)}
 const G=CAIS?[OG,'','',NIVEIS]:GOF.find(g=>g[0]==OG);if(!G[3].includes(OK1))OK1=G[3].find(k=>fichaDe(k).da)||G[3].find(k=>!fichaDe(k).f)||G[3][0];
 $('ofA').innerHTML=GOF.map(([g,n,i,l])=>`<button role="tab" data-g="${g}" aria-selected="${g==OG}">${ico(i)}<span>${n}</span>${l.some(k=>fichaDe(k).da)?'<i class="n" title="Dá para fazer algo aqui"></i>':''}</button>`).join('');
 $('ofG').innerHTML=G[3].map(k=>{const o=fichaDe(k);return`<button class="ti ${o.f?'ok':o.da?'da':''}" data-k="${k}" aria-pressed="${k==OK1}">${ico(o.i)}<span>${{casco:'Casco',chuva:'Coletor',mochila:'Mochila',lanca:'Lança',colete:'Colete',tranca:'Tranca',pic:'Picareta '+min(3,nvPic(J.feitos)+1),esp:J.feitos.espada?'Obsidiana':'Espada',arm:J.feitos.armadura?'Obsidiana':'Armadura',machado2:'Machado',leme:'Leme',cercado:'Cercado'+(J.feitos.cercado?' '+(J.feitos.cercado2?2:1)+'/2':''),cais:'Cais '+caisAgora()+'/'+(CAISES.length-1),farol:'Farol'+(nvAgora()?' '+nvAgora()+'/'+(FAROL.length-1):'')}[k]||o.n}</span>${o.f?`<i class="v" title="Pronto">${ico('certo')}</i>`:''}</button>`}).join('');
 const o=fichaDe(OK1);$('ofD').innerHTML=`<div class="oh">${ico(o.i)}<b>${o.n}</b></div><p>${o.d}</p>${o.c&&!o.f?`<div class="c">${Object.entries(o.c).map(([i,n])=>`<span class="${temA(i)<n?'f':''}">${ico(i)}${ITENS[i]} <em>${min(temA(i),n)}/${n}</em></span>`).join('')}</div>`:''}<p class="nota">${o.f?'':o.nota}</p><div class="b2">${o.f&&OK1!='lar'?TAMO[OK1]||NIVO[OK1]?`<button data-o="mudar" data-k="${OK1}">Mudar de lugar</button>`:`<button disabled>Pronto</button>`:o.b.map(([n,x,ok,q,leve])=>`<button data-o="${q||OK1}" data-n="${n}" class="${ok&&!leve?'forte':''}" ${ok?'':'disabled'}>${x}</button>`).join('')}</div>`}
$('ofA').addEventListener('click',e=>{const b=e.target.closest('button');if(b){OG=b.dataset.g;OK1='';pintaMesa()}});
$('ofG').addEventListener('click',e=>{const b=e.target.closest('button');if(b){OK1=b.dataset.k;pintaMesa()}});
/* ───────── abas do menu ───────── */
/* histórico de atualizações (servidor/atualizacoes.js), agrupado por dia, na hora do aparelho */
let ATZ=[];const diaDe=(t,g)=>{const d=new Date(t),h=new Date(),o=new Date(h);o.setDate(o.getDate()-1);const s=d.toDateString();return s==h.toDateString()?g?'Hoje':'hoje':s==o.toDateString()?g?'Ontem':'ontem':d.toLocaleDateString('pt-BR',g?{day:'numeric',month:'long'}:{day:'2-digit',month:'2-digit'})},horaDe=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
async function pegaAtz(){try{const l=await(await fetch('/atualizacoes')).json();if(!Array.isArray(l))return;ATZ=l}catch(e){return}pintaNovas();if(ATZ[0])$('atzU').textContent=`Última: ${diaDe(ATZ[0].em)} às ${horaDe(ATZ[0].em)}`;pintaAtz()}
// novidades que a pessoa ainda não abriu: o número no botão ao lado da engrenagem. Quem nunca abriu começa pelas do último dia; quem chegou agora no jogo, por nenhuma. atzV: até onde já tinha visto quando abriu
let atzV=0,atzDe='jogo';const vistoAtz=()=>{let v=+le('ilhas-atz');if(!v){v=J.xp>0?Date.now()-864e5:Date.now();if(J.n)grava('ilhas-atz',''+v)}return v};
function pintaNovas(){const v=vistoAtz(),n=ATZ.filter(a=>a.em>v).length,t=n>9?'9+':''+n;for(const k of['atzN','atzM']){$(k).hidden=!n;$(k).textContent=t}$('atzH').setAttribute('aria-label','Atualizações'+(n?`, ${n} ${n==1?'nova':'novas'}`:''))}
async function abreAtz(){atzDe=estado=='pausa'?'pausa':'jogo';atzV=vistoAtz();pintaAtz();abre('atz');$('atzL').scrollTop=0;await pegaAtz();if(ATZ[0])grava('ilhas-atz',''+ATZ[0].em);pintaNovas()}
function pintaAtz(){const e=$('atzL');if(!ATZ.length){e.innerHTML='<p class="vz">Não deu para carregar agora. Tente de novo em instantes.</p>';return}const g=[];for(const a of ATZ){const d=diaDe(a.em,1);if(!g.length||g[g.length-1][0]!=d)g.push([d,[]]);g[g.length-1][1].push(a)}e.innerHTML=g.map(([d,l])=>`<section><h3>${d}</h3>${l.map(a=>`<article${a.em>atzV?' class="nv"':''}><time>${horaDe(a.em)}</time><ul>${a.t.map(t=>`<li>${limpo(t)}</li>`).join('')}</ul></article>`).join('')}</section>`).join('')}
function fechaAtz(){if(atzDe=='pausa'){abre('pausa');poeAba('ajustes')}else abre(null)}
$('atzB').onclick=abreAtz;$('atzH').onclick=()=>{if(estado=='jogo')abreAtz()};$('fechaAz').onclick=fechaAtz;$('atz').addEventListener('click',e=>{if(e.target===$('atz'))fechaAtz()});
function poeAba(a){if(a=='ajustes')pegaAtz();for(const b of $('abas').children){const on=b.dataset.a==a;b.setAttribute('aria-selected',on);$('ab_'+b.dataset.a).hidden=!on}}
$('abas').addEventListener('click',e=>{const b=e.target.closest('button');if(b)poeAba(b.dataset.a)});
$('obras').addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(b&&!b.disabled)constroi(b.dataset.o,+b.dataset.n||1)});
function constroi(k,n){if(k=='mudar'){k=NIVO[OK1]?NIVO[OK1][0]:OK1;abre(null);abreObra(k);return true}if(k=='bau'||k=='lar'){abre(null);if(k=='bau')abreObra('bau');else abreObra();return true}if(FEITIO[k]){manda({a:'fi',k,n});k=='metal'?SOM.derrete():SOM.martelo();return true}if(k=='flecha'){manda({a:'fz'});SOM.martelo();return true}if(J.feitos[k]||!pagaA(OBRAS[k].c))return false;if(NIVO[k]){abre(null);abreObra(NIVO[k][0],k);return true}manda({a:'o',k});return true}
function construiu(k){OBRAS[k]&&OBRAS[k].fo?SOM.bigorna():SOM.obra();martela();ferramenta();const lq=MINHA&&MINHA.lg[NIVO[k]?NIVO[k][0]:k];if(lq){const x=MINHA.x+lq[0],z=MINHA.z+lq[1];solta(x,lq[3]+1,z,'#e8d6a0',26,{e:3,f:4})}
 if(k=='farol'){SOM.vence();janela('O farol está aceso!',`Todo o mar vê a sua ilha. Foram ${J.saques} ${J.saques==1?'viagem':'viagens'} de saque e ${J.mortes} ${J.mortes==1?'derrota':'derrotas'}.`,'','Continuar jogando')}else aviso(OBRAS[k].n+(/^(Coletor|Colete|Casco|Arco|Leme|Machado|Cantil|Farol|Grande|Cais|Porto|Cercado|Curral|Escudo)/.test(OBRAS[k].n)?' pronto':' pronta'),{machado:'Agora você corta palmeiras.',picareta:'Agora você quebra as pedras grandes.',mesa:emCasaA()?'Chegue perto dela para fazer o resto.':'Ela está na sua ilha.',cantil:'Encha na beira do mar.',fogueira:'Chegue perto dela com carne para assar.',colete:'Você já está usando.',chuva:'Dá para mudar de lugar na página Criar.',farol2:'Agora ele avisa quem chega perto. Entre e suba a escada.',farol3:'O mapa mostra os inimigos até as ilhas vizinhas.',farol4:'O mapa mostra nome, nível e quem leva saque.',farol5:'Você vê o mar inteiro e a neblina.',cercado:'Os seus animais já estão indo para lá.',cercado2:'Agora cabem 16 animais.',cais2:'Agora dá para guardar tudo no baú direto do cais.',cais3:'Ele traz a sua jangada de volta.',cais4:'Perto dele a jangada anda mais rápido.',picareta2:'Agora você quebra minério de ferro e de ouro.',forja:'Derreta minério de ferro para fazer metal.',picareta3:'Agora você quebra a obsidiana do vulcão.',espada:'Ela está na sua mão.',escudo:'Você já está usando.',armadura:'Você já está usando.',armadura2:'Você já está usando.',espada2:'Ela está na sua mão.',tranca:'O seu baú ficou mais difícil de arrombar.',machado2:'Árvore cai na metade das batidas.'}[k]||'',2400)}
function janela(t,p,html,b,f=null){$('fimT').textContent=t;$('fimP').textContent=p;$('perdas').innerHTML=html;$('fimB').textContent=b;$('fimB').onclick=()=>{abre(null);f&&f()};abre('fim')}
function guarda(){if(carga())SOM.fechaBau();manda({a:'g'})}
$('guarda').onclick=()=>{if(CXA&&CXA.m){manda({a:'gj'});SOM.pega()}else guarda()};$('pega').onclick=()=>manda({a:'r'});
$('fecha').onclick=$('fechaM').onclick=$('fechaP').onclick=()=>abre(null);$('menuB').onclick=()=>pausa('ajustes');$('inicioB').onclick=()=>{location.href=location.pathname};
$('bauMv').onclick=()=>{abre(null);abreObra('bau')};$('bauRm').onclick=()=>{manda({a:'b-'});SOM.madeira();abre(null)};
/* clicar fora da janela fecha */
for(const id of['base','mesa','pausa','carta','chat','log'])$(id).addEventListener('click',e=>{if(e.target===e.currentTarget&&performance.now()-soltou>200&&estado==id&&!medindo)abre(null)});
$('volta').onclick=()=>abre(null);
$('somB').onclick=()=>{mudo=!mudo;grava('ilhas-som',mudo?'0':null);pintaSom();valeSom();if(!mudo){ligaSom();SOM.aviso()}};
let sombra=QA.som;
function pausa(aba='jogo'){if(estado!='jogo')return;const o=ISL.filter(I=>I.d&&I!==MINHA).sort((a,b)=>b.d.o-a.d.o).map(I=>I.d.n+' (nível '+I.d.v+(I.d.o?'':', fora do mar')+')');
 $('pMar').textContent=`Mar ${marN}. `+(o.length?'Ilhas neste mar: '+o.slice(0,6).join(', ')+(o.length>6?` e mais ${o.length-6}`:'')+'.':'Nenhuma outra ilha de jogador por enquanto.')+` ${fpsM} quadros por segundo`+(atraso()?`, atraso de ${atraso()} ms.`:'.');$('outraB').hidden=!le('ilhas-outra');$('limB').hidden=rapidas<60;pintaLim();pintaGoogle();pintaFicha();poeAba(aba);abre('pausa')}
/* ───────── amigos ───────── */
const AM=new Map(),PEDI=new Set();let PED=[],convK='';
const amNome=n=>{for(const a of AM.values())if(a.n==n)return a;return null},linha=(t,s,...bs)=>{const d=document.createElement('div'),x=document.createElement('span'),b=document.createElement('b');b.textContent=t;x.append(b);if(s)x.append(' '+s);d.append(x,...bs);return d},botao=(t,c,f)=>{const b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;b.onclick=()=>f(b);return b};
function chegaAmigos(d){convK=d.k||'';const era=new Map(AM);AM.clear();for(const a of d.l){const v=era.get(a.id)||{};AM.set(a.id,Object.assign(v,{id:a.id,n:limpaNome(a.n),m:a.m}));if(v.m!=marN)v.on=false}PED=[...PED.filter(p=>p.g),...d.p.map(p=>({id:p.id,n:limpaNome(p.n)}))];for(const a of AM.values())PEDI.delete(a.n);meusAm=[...AM.values()].map(a=>a.n);grava('ilhas-amigos',JSON.stringify(meusAm));pintaPedido();if(estado=='chat')pintaAmigos();pintaChat()}
function ondeAmigos(l){const s=new Set();for(const[id,x,z]of l)for(const a of[AM.get(id),GR.get(id)]){if(!a)continue;s.add(a);a.tx=x;a.tz=z;if(!a.on){a.x=x;a.z=z;a.on=true}}for(const m of[AM,GR])for(const a of m.values())if(!s.has(a))a.on=false}
const responde=(p,s)=>{if(!p)return;PED=PED.filter(q=>q!=p);manda({a:p.g?'g=':'=',id:p.id,s});pintaPedido()};
function pintaPedido(){selo();const p=PED[0];$('pedA').hidden=!p;if(p)$('pedT').textContent=p.n+(p.g?' chamou você para o grupo':' quer ser seu amigo')}
$('pedS').onclick=()=>responde(PED[0],1);$('pedN').onclick=()=>responde(PED[0],0);
/* o botão Adicionar aparece quando a pessoa pisa na ilha de outro jogador */
let ultAdd='';function pintaAdd(){const I=area,n=!SEL&&I&&I.d&&I!==MINHA&&!PL.bordo&&!amNome(I.d.n)?I.d.n:'',t=n?(PEDI.has(n)?'Pedido enviado':'Adicionar '+n):'';if(t===ultAdd)return;ultAdd=t;const b=$('addA');b.hidden=!t;b.disabled=PEDI.has(n);b.firstElementChild.textContent=t}
function adiciona(){const I=area;if(estado!='jogo'||!I||!I.d||I===MINHA||PL.bordo||amNome(I.d.n)||PEDI.has(I.d.n))return;const n=I.d.n;PEDI.add(n);manda({a:'+',i:I.i});setTimeout(()=>PEDI.delete(n),60000);pintaAdd()}
$('addA').onclick=adiciona;
/* ───────── conversas: local (este mar), global (todo mundo) e amigos ───────── */
const CH={l:[],g:[],a:new Map()},NLE=new Map(),MUDOS=new Set();try{for(const n of JSON.parse(le('ilhas-mudos')||'[]'))MUDOS.add(String(n))}catch(e){}
let canal='l',PARC='',FALAS=[];const filaDe=()=>canal=='a'?CH.a.get(PARC)||[]:CH[canal],naoLidas=()=>{let n=0;for(const v of NLE.values())n+=v;return n},el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
/* a conversa fica no canto da tela de jogo. Fechada: as 5 últimas mensagens de todos os canais. Aberta (CVA): cresce ali mesmo, e o jogo continua */
let TODAS=[],CVA=false,AMV='+',tCalma=0;const amigosEmOrdem=()=>[...AM.values()].sort((a,b)=>!!b.m-!!a.m||a.n.localeCompare(b.n)),dedo=()=>document.body.classList.contains('toque');
function abreChat(c){if(estado!='jogo')return;if(c)canal=c;else if(naoLidas()){canal='a';for(const[k,v]of NLE)if(v)PARC=k}CVA=true;$('cht').classList.add('aberta');pintaChat();$('chL').scrollTop=1e6;if(!dedo()&&!$('chI').disabled)$('chI').focus({preventScroll:true})}
function fechaChat(){if(!CVA)return;CVA=false;$('chI').blur();$('cht').classList.remove('aberta');acordaChat();pintaChat();if(estado=='jogo')cv.focus()}
// sem novidade por um tempo, a conversa fechada fica mais apagada
function acordaChat(){clearTimeout(tCalma);$('cht').classList.remove('calma');tCalma=setTimeout(()=>{if(!CVA)$('cht').classList.add('calma')},12000)}
function selo(){const n=PED.length,l=naoLidas();$('chN').hidden=!n;$('chN').textContent=n>9?'9+':n;$('chAm').textContent='Amigos'+(l?` (${l})`:'');$('chO').children[1].textContent=l?`Conversar (${l})`:'Conversar'}
function pintaChat(){
 const l=$('chL'),ouve=m=>m.eu||!MUDOS.has(m.n);
 if(!CVA){const f=TODAS.filter(ouve).slice(-5);l.textContent='';for(const m of f){const d=el('div',m.c);d.append(el('b','',(m.c=='g'?'Global · ':m.c=='a'?'Amigo · ':'')+(m.eu&&m.c=='a'?'Você':m.n)+': '),m.x);l.append(d)}$('cht').classList.toggle('vazia',!f.length);selo();return}
 for(const b of $('chA').children)b.setAttribute('aria-selected',b.dataset.c==canal);const am=canal=='a',p=$('chP');p.textContent='';
 if(am){if(!AM.has(PARC))PARC=amigosEmOrdem()[0]?.id||'';NLE.delete(PARC);for(const a of amigosEmOrdem()){const b=el('button',PARC==a.id?'on':'');b.type='button';b.append(el('i',a.m?'ol':''),a.n);const n=NLE.get(a.id);if(n)b.append(el('u','',n));b.onclick=()=>{PARC=a.id;pintaChat();$('chL').scrollTop=1e6};p.append(b)}}
 const a=am?AM.get(PARC):null,fora=am&&!(a&&a.m);$('chI').disabled=$('chE').disabled=fora;$('chI').placeholder=am&&!a?'Sem amigos ainda':fora?a.n+' está fora do jogo':canal=='l'?'Falar com este mar':canal=='g'?'Falar com todo mundo':'Mensagem para '+a.n;
 const fim=l.scrollHeight-l.scrollTop-l.clientHeight<40,f=(am&&!a?[]:filaDe()).filter(ouve);l.textContent='';if(!f.length)l.append(el('p','',canal=='l'?'Ninguém falou neste mar ainda.':canal=='g'?'Ninguém falou no global ainda.':a?'Nenhuma mensagem ainda. A conversa some quando você fecha o jogo.':'Para adicionar um amigo, toque no botão Amigos, no alto da tela.'));
 for(const m of f){const d=el('div',m.eu?'eu':''),b=el('button','nm',m.n);b.type='button';b.setAttribute('aria-label','Ver o perfil de '+m.n);if(!m.eu&&!am&&amNome(m.n))b.style.color='#ffe14d';b.onclick=()=>pedePerfil(m.n);d.append(b,el('span','',m.x));l.append(d)}
 if(fim)l.scrollTop=1e6;selo()}
/* janela Amigos: quem são, onde estão, pedidos e grupo */
function abreAmigos(id){if(estado!='jogo')return;AMV=PED.length||!AM.size?'+':id||(AM.has(AMV)?AMV:amigosEmOrdem()[0].id);pintaAmigos();abre('chat')}
function pintaAmigos(){
 if(AMV!='+'&&!AM.has(AMV))AMV='+';const l=$('amL');l.textContent='';for(const a of amigosEmOrdem()){const b=el('button',AMV==a.id?'on':'');b.append(el('i',a.m?'ol':''),a.n);b.onclick=()=>{AMV=a.id;pintaAmigos()};l.append(b)}
 const mais=el('button',AMV=='+'?'on':'','+ Adicionar'+(PED.length?` (${PED.length})`:''));mais.onclick=()=>{AMV='+';pintaAmigos()};l.append(mais);
 const add=AMV=='+',a=AM.get(AMV);$('amX').hidden=!add;$('amS').hidden=add;if(add){const p=$('amR');p.textContent='';for(const q of PED)p.append(linha(q.n,q.g?'chamou você para o grupo':'quer ser seu amigo',botao('Aceitar','',()=>{responde(q,1);pintaAmigos()}),botao('Recusar','sec',()=>{responde(q,0);pintaAmigos()})))}
 else{const s=$('amS');s.textContent='';s.append(el('span','',a.m?a.m==marN?'Está neste mar: siga a bolinha amarela no mapa.':'Está em outro mar.':'Está fora do jogo.'));if(a.m)s.append(botao('Conversar','forte',()=>{PARC=a.id;abre(null);abreChat('a')}));if(a.m&&a.m!=marN)s.append(botao('Ir para o mar dele','',()=>{manda({a:'mm',id:a.id});abre(null)}));{const I=ilhaDe(a.n);if(a.m&&a.m==marN&&I&&MINHA&&hypot(I.x-MINHA.x,I.z-MINHA.z)>300)s.append(botao('Levar minha ilha para perto dele','',()=>{manda({a:'mm',id:a.id});abre(null)}))}s.append(botao('Ver perfil','sec',()=>pedePerfil(a.n)),botao('Desfazer amizade','sec',b=>{if(b.dataset.c){manda({a:'-',id:a.id});AM.delete(a.id);pintaAmigos()}else{b.dataset.c=1;b.textContent='Desfazer mesmo?'}}))}
 pintaGrupoMenu();$('chM').hidden=!MUDOS.size;$('chM').textContent='Voltar a ouvir '+MUDOS.size+(MUDOS.size==1?' pessoa silenciada':' pessoas silenciadas');selo()}
function chegaFala(d){const m={c:d.c=='a'?'a':d.c=='g'?'g':'l',n:limpaNome(d.n),x:String(d.x).slice(0,120),eu:d.c=='a'?!!d.eu:d.i===meuId};if(!m.eu&&MUDOS.has(m.n))return;if(!m.eu&&Som.quieto(150))SOM.msg();let f;if(m.c=='a'){f=CH.a.get(d.o);if(!f)CH.a.set(d.o,f=[])}else f=CH[m.c];f.push(m);if(f.length>60)f.shift();TODAS.push(m);if(TODAS.length>40)TODAS.shift();
 const vendo=CVA&&estado=='jogo'&&canal==m.c&&(m.c!='a'||PARC==d.o);if(m.c=='a'&&!m.eu&&!vendo)NLE.set(d.o,(NLE.get(d.o)||0)+1);if(!m.eu&&(m.c=='a'||vendo))SOM.pega();acordaChat();pintaChat();
 if(m.c=='l'){const P=m.eu?null:PAR.get(d.i);if(m.eu||P)balao(P,m.x)}}
/* balão em cima de quem falou no chat local */
function balao(P,t){for(const f of FALAS)if(f.P===P)f.t=0;const k=document.createElement('canvas'),x=k.getContext('2d');k.width=512;k.height=160;x.font='800 34px Nunito,system-ui,sans-serif';const ls=[];let u='';for(const w of t.split(' ')){const q=u?u+' '+w:w;if(x.measureText(q).width>450&&u){ls.push(u);u=w}else u=q}ls.push(u);if(ls.length>3){ls.length=3;ls[2]+='…'}
 const w=min(500,max(...ls.map(l=>x.measureText(l).width))+44),h=ls.length*42+18,y=150-h;x.fillStyle='#fff6e2f2';x.beginPath();x.roundRect?x.roundRect(256-w/2,y,w,h,18):x.rect(256-w/2,y,w,h);x.fill();x.fillStyle='#2b1606';x.textAlign='center';x.textBaseline='middle';ls.forEach((l,i)=>x.fillText(l,256,y+30+i*42,460));
 const m=new T.CanvasTexture(k);m.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:m,depthTest:false,fog:false,transparent:true}));soAqui(s).renderOrder=11;S.add(s);FALAS.push({P,s,t:min(8,3.5+t.length*.05)})}
function baloes(dt){for(let i=FALAS.length-1;i>=0;i--){const f=FALAS[i];f.t-=dt;if(f.t<=0||f.P&&!PAR.has(f.P.id)){S.remove(f.s);f.s.material.map.dispose();f.s.material.dispose();FALAS.splice(i,1);continue}const g=(f.P?f.P.g:H.g).position,d=hypot(cam.position.x-g.x,cam.position.y-g.y,cam.position.z-g.z),k=clamp(d/11,.7,4);f.s.visible=d<70&&(!f.P||f.P.g.visible);f.s.position.set(g.x,g.y+3.1+k*.95,g.z);f.s.scale.set(5.2*k*.8,1.62*k*.8,1);f.s.material.opacity=clamp(f.t*2,0,1)}}
/* ───────── perfil: abre pelo nome no chat e volta para a conversa ao fechar ───────── */
let tPe=0;const pedePerfil=n=>{tPe=performance.now();manda({a:'pe',n})};
// retrato com as cores que a pessoa escolheu
function retrato(d){const v=visOk(d.vi)||visPad(clamp(d.s|0,0,3)),c=(k,i)=>VCOR[k][v[i]],p=c('pele',0),h=c('cab',1),w=d.fe;
 return`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#7fc4d6"/><path fill="#e9d29a" d="M0 78q50-14 100 0v22H0z"/>${w?`<path fill="${h}" d="M27 42q-6 34 4 44h38q10-10 4-44z"/>`:''}<path fill="${c('cam',3)}" d="M16 100q2-24 24-27h20q22 3 24 27z"/><path fill="#f6eedc" d="M42 73h16l-8 15z"/><path fill="${p}" d="M43 62h14v13q-7 6-14 0z"/><path fill="${c('len',5)}" d="M37 71q13 9 26 0l2 7q-15 9-30 0z"/><rect x="30" y="34" width="40" height="33" rx="16" fill="${p}"/><path fill="${h}" d="M29 48q-1-16 6-18h30q7 2 6 18l-5-9H34z"/><circle cx="42" cy="52" r="2.700" fill="#2a1a14"/><circle cx="58" cy="52" r="2.700" fill="#2a1a14"/><path d="M44 60q6 4 12 0" stroke="#7a3b2c" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="35" rx="37" ry="7.500" fill="#dcbd78"/><path fill="${CHAPEU[clamp(d.s|0,0,3)]}" d="M31 34q1-20 19-20t19 20q-19 5-38 0z"/><path fill="${c('len',5)}" d="M31 34l1-6q18 5 36 0l1 6q-19 5-38 0z"/></svg>`}
function abrePerfil(d){if(performance.now()-tPe>6000||estado!='jogo'&&estado!='chat'&&estado!='rank')return;const n=limpaNome(d.n),chat=estado=='chat',am=!!d.id,fecha=()=>{abre(null);if(chat)abreAmigos()};$('pfR').innerHTML=retrato(d);$('pfN').textContent=n;
 $('pfS').textContent=[d.eu?'Você':am?'Amigo':'',d.gr?'No seu grupo':'',d.on==2?'Jogando neste mar':d.on?'Jogando em outro mar':'Fora do jogo',d.ini?'Iniciante':''].filter(Boolean).join(' · ');$('pfS').className=d.on?'on':'';
 $('pfF').textContent='';for(const[t,v]of[['Nível',d.v],['Poder',d.po],['Saques',d.sq],['Derrotas',d.mo],['Construções',d.ob+' de '+Object.keys(OBRAS).length],['Peças da casa',d.cs]]){const q=el('div');q.append(el('small','',t),el('b','',v));$('pfF').append(q)}$('pfD').textContent='Joga desde '+new Date(d.em).toLocaleDateString('pt-BR')+'.';
 const l=$('pfB');l.textContent='';if(!d.eu){if(am&&d.on)l.append(botao('Mandar mensagem','forte',()=>{canal='a';PARC=d.id;abre(null);abreChat('a')}));if(!am)l.append(botao(d.pd?'Pedido enviado':'Adicionar amigo','',b=>{b.disabled=true;b.textContent='Pedido enviado';manda({a:'+n',n})}));if(!am&&d.pd)l.lastChild.disabled=true;
  if(!d.gr&&d.on&&(d.i!==undefined||am))l.append(botao('Chamar para o grupo','sec',b=>{b.disabled=true;b.textContent='Convite enviado';manda(d.i!==undefined?{a:'g+',o:d.i}:{a:'g+',c:d.id})}));
  const mudo=()=>MUDOS.has(n)?'Voltar a ouvir':'Silenciar no chat';l.append(botao(mudo(),'sec',b=>{MUDOS.has(n)?MUDOS.delete(n):MUDOS.add(n);grava('ilhas-mudos',MUDOS.size?JSON.stringify([...MUDOS].slice(-80)):null);b.textContent=mudo()}))}
 $('fechaPf').onclick=fecha;$('perfil').onclick=e=>{if(e.target===e.currentTarget)fecha()};abre('perfil')}
for(const b of $('chA').children)b.onclick=()=>{canal=b.dataset.c;pintaChat();$('chL').scrollTop=1e6;if(!dedo()&&!$('chI').disabled)$('chI').focus()};
$('chF').onsubmit=e=>{e.preventDefault();const i=$('chI'),x=i.value.trim();if(!x){if(!dedo())fechaChat();return}manda({a:'fala',c:canal,o:canal=='a'?PARC:undefined,x});i.value='';if(!document.body.classList.contains('toque'))i.focus()};
$('amF').onsubmit=e=>{e.preventDefault();const n=limpaNome($('amN').value);if(!n)return;manda({a:'+n',n});$('amN').value='';abre(null)};
$('chatB').onclick=()=>abreAmigos();$('fechaH').onclick=()=>abre(null);$('chM').onclick=()=>{MUDOS.clear();grava('ilhas-mudos',null);pintaAmigos();pintaChat()};
$('cht').addEventListener('click',e=>{if(!CVA)abreChat();else if(e.target.closest('#chX'))fechaChat()});
// escrevendo, as teclas são do texto e não do boneco
$('cht').addEventListener('keydown',e=>{if(e.key=='Escape'&&CVA){e.preventDefault();e.stopPropagation();fechaChat()}else if(e.target.tagName=='INPUT')e.stopPropagation()});$('chI').addEventListener('focus',()=>solta2());
cv.addEventListener('pointerdown',()=>fechaChat());acordaChat();pintaChat();

/* ───────── grupo de até 4 ───────── */
const GR=new Map(),CHAM=new Set(),grNome=n=>{for(const a of GR.values())if(a.n==n)return a;return null};
function chegaGrupo(d){const era=new Map(GR);GR.clear();for(const a of d.l)GR.set(a.id,Object.assign(era.get(a.id)||{},{id:a.id,n:limpaNome(a.n),m:a.m,h:a.h}));for(const a of GR.values()){CHAM.delete(a.n);if(a.m!=marN)a.on=false}pintaGrupo();pintaAlvo();if(estado=='chat')pintaAmigos()}
function chamado(d){const p={id:d.id,n:limpaNome(d.n),g:1};PED=[p,...PED.filter(q=>!(q.g&&q.id==p.id))];SOM.chama();pintaPedido();setTimeout(()=>{PED=PED.filter(q=>q!=p);pintaPedido()},60000)}
function pintaGrupo(){const g=$('grupo');g.textContent='';g.hidden=!GR.size;for(const a of GR.values()){const d=document.createElement('div'),b=document.createElement('b'),i=document.createElement('i'),k=document.createElement('i');b.textContent=a.n;if(!a.m)d.className='fora';barra(k,a.m?a.h/100:0);i.append(k);d.append(b,i);g.append(d);a.el=k}}
function pintaGrupoMenu(){const l=$('grL');l.textContent='';for(const a of GR.values())l.append(linha(a.n,a.m==marN?'está neste mar':a.m?'está em outro mar':'fora do jogo'));if(GR.size)l.append(botao('Sair do grupo','sec',()=>manda({a:'g-'})));else l.textContent='Toque em uma pessoa e escolha “Chamar para o grupo”. Cabem até 4, e ninguém do grupo se machuca.'}
/* ───────── pessoa selecionada: o ataque vai nela ───────── */
let SEL=null,ultH=-1,tH2=0;const anel=new T.Mesh(new T.RingGeometry(.72,.95,28).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ff5a3c',transparent:true,opacity:.9,depthWrite:false,fog:false}));anel.renderOrder=6;anel.visible=false;S.add(anel);
let tSel=0;function seleciona(P){SEL=P;tSel=performance.now();pintaAlvo();ultAdd='?'}
// o toque que selecionou a pessoa não pode apertar um botão da janela que acabou de abrir embaixo do dedo
$('alvo').addEventListener('click',e=>{if(performance.now()-tSel<450){e.stopPropagation();e.preventDefault()}},true);
const ilhaDe=n=>ISL.find(I=>I.d&&I.d.n==n),naIlhaDe=(q,I)=>!!I&&hypot(q.x-I.x,q.z-I.z)<I.m.r*1.2;
const podeAdd=()=>!!SEL&&(naIlhaDe(PL,ilhaDe(SEL.n))||naIlhaDe(SEL,MINHA)&&hypot(SEL.x-PL.x,SEL.z-PL.z)<38)&&!PL.bordo;
let ultAl='';function pintaAlvo(){const e=$('alvo');if(e.hidden===!!SEL)e.hidden=!SEL;if(!SEL){ultAl='';return}const g=grNome(SEL.n),a=amNome(SEL.n),A=$('alA'),G=$('alG'),ped=PEDI.has(SEL.n),pd=podeAdd(),q=[SEL.id,SEL.n,SEL.nv,!!g,!!a,SEL.c,SEL.h,ped,pd,CHAM.has(SEL.n),GR.size].join();if(q===ultAl)return;ultAl=q;
 $('alN').textContent=SEL.n;$('alI').textContent='nível '+(SEL.nv||1)+(g?' · grupo':a?' · amigo':SEL.c?' · iniciante':'');const h=SEL.h??100;barra($('alH'),h/100);$('alV').textContent=h+'%';e.className=g?'grupo':a?'amigo':'';anel.material.color.set(g?'#62b0ff':a?'#ffe14d':'#ff5a3c');
 A.hidden=!!a;A.disabled=ped||!pd;A.firstElementChild.textContent=ped?'Pedido enviado':pd?'Adicionar':'Adicionar: só na ilha';G.hidden=!!g;const ch=CHAM.has(SEL.n),ch2=GR.size>2;G.disabled=ch||ch2;G.firstElementChild.textContent=ch2?'Grupo cheio':ch?'Convite enviado':'Chamar para o grupo'}
function addSel(){if(!SEL)return adiciona();if(amNome(SEL.n)||PEDI.has(SEL.n)||!podeAdd())return;const n=SEL.n;PEDI.add(n);setTimeout(()=>{PEDI.delete(n);pintaAlvo()},60000);manda({a:'+',o:SEL.id});pintaAlvo()}
function chamaSel(){if(!SEL||grNome(SEL.n)||CHAM.has(SEL.n)||GR.size>2)return;const n=SEL.n;CHAM.add(n);setTimeout(()=>{CHAM.delete(n);pintaAlvo()},60000);manda({a:'g+',o:SEL.id});pintaAlvo()}
$('alA').onclick=addSel;$('alG').onclick=chamaSel;$('alX').onclick=()=>seleciona(null);
/* quem está embaixo do dedo ou do mouse */
function pessoaEm(x,y,folga){let m=null,md=1e9;for(const P of PAR.values()){if(!P.on||!P.g.visible||!P.n)continue;const d=hypot(P.x-PL.x,P.z-PL.z);if(d>90)continue;pj.set(P.g.position.x,P.g.position.y+1,P.g.position.z).project(cam);if(pj.z>1)continue;const sx=(pj.x*.5+.5)*LW,sy=(-pj.y*.5+.5)*LH,D=cam.position.distanceTo(P.g.position),alt=LH*1.9/(2*Math.tan(cam.fov*PI/360)*D),q=hypot((sx-x)*1.3,sy-y);if(q<max(folga,alt*.7)&&q+d<md){md=q+d;m=P}}return m}
function proxima(){const l=[...PAR.values()].filter(P=>P.on&&P.g.visible&&P.n&&hypot(P.x-PL.x,P.z-PL.z)<60).sort((a,b)=>hypot(a.x-PL.x,a.z-PL.z)-hypot(b.x-PL.x,b.z-PL.z));if(l.length)seleciona(l[(l.indexOf(SEL)+1)%l.length])}
{let q=null;cv.addEventListener('pointerdown',e=>{if(estado!='jogo')return;q={id:e.pointerId,x:e.clientX,y:e.clientY}},true);
 cv.addEventListener('pointerup',e=>{if(!q||q.id!=e.pointerId||estado!='jogo')return;const d=hypot(e.clientX-q.x,e.clientY-q.y);q=null;if(d>9||e.pointerType!='touch'&&(e.button!=2||OBR))return;const P=pessoaEm(e.clientX,e.clientY,30);if(P){seleciona(P);arr=null;if(e.pointerType!='touch')e.stopImmediatePropagation()}},true);
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.repeat||estado!='jogo')return;const k=e.code;if(k=='Tab'){e.preventDefault();proxima()}else if(k=='KeyG')addSel();else if(k=='KeyH')chamaSel();else if(k=='KeyX')seleciona(null);else if(PED.length&&k=='KeyY')responde(PED[0],1);else if(PED.length&&k=='KeyN')responde(PED[0],0)})}
function alvos(dt){anel.visible=!!SEL&&SEL.on&&SEL.g.visible&&estado!='inicio';if(anel.visible){anel.position.copy(SEL.g.position);anel.position.y+=.1;anel.scale.setScalar(1+sin(uT.value*4)*.05)}
 if((tH2+=dt)<.2)return;tH2=0;if(rato.x>=0&&estado=='jogo'){const c=arr&&arr.m>6?'grabbing':alvoEm(rato.x,rato.y)?'pointer':'';if(cv.style.cursor!=c)cv.style.cursor=c}if(SEL&&(!SEL.on||hypot(SEL.x-PL.x,SEL.z-PL.z)>130))seleciona(null);else if(SEL)pintaAlvo();const h=morto?0:round(clamp(J.hp/maxV()*100,1,100));}
/* o código da ilha: é o que abre a mesma ilha em outro aparelho */
// quem entrou com um Google que já tinha outra ilha pode voltar para a que estava neste navegador
$('outraB').onclick=()=>{const o=le('ilhas-outra');if(!o)return;grava('ilhas-outra',conta);grava('ilhas-conta',o);grava('ilhas-nome',null);location.href=location.pathname};
let nome=le('ilhas-nome')||'';const limpaNome=v=>String(v??'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,14);
$('nome').value=nome;$('nome').oninput=()=>{nome=limpaNome($('nome').value);if(nome.length>1&&$('nome').hasAttribute('aria-invalid')){$('nome').removeAttribute('aria-invalid');recado('')}verNome()};
/* o apelido é obrigatório: é o que os outros veem em cima do boneco e da ilha */
const pedeNome=d=>{const ja=d&&d.m=='existe';recado('');if(ja&&nome.length<2){nome=limpaNome(d.n);$('nome').value=nome}
 if(ja)mostraNome({n:nome,vale:true,livre:false,s:d.s||[]});else mostraNome(null,'Escolha um apelido com 2 letras ou mais.');$('nome').setAttribute('aria-invalid','true');$('nome').focus()};
/* confere enquanto a pessoa digita se o apelido está livre. nomeMeu: o que já é dela, e por isso não conta como ocupado */
let tNome=0,meuNome=le('ilhas-nome-ok')||'',nomeMeu='',ocupado=null;
function mostraNome(d,txt){ocupado=d&&!d.livre?d:null;const e=$('nomeS'),l=$('sug');e.textContent=txt||(!d?'':d.livre?`“${d.n}” está livre.`:`“${d.n}” já existe no jogo. Escolha outro.`);e.className=d&&d.livre?'bom':'';l.textContent='';for(const s of d&&!d.livre?d.s:[]){const b=document.createElement('button');b.type='button';b.className='sec';b.textContent=limpaNome(s);b.onclick=()=>{$('nome').value=b.textContent;$('nome').oninput()};l.append(b)}$('nomeL').hidden=!e.textContent;if(VIS)cabe($('visual').firstElementChild)}
function verNome(){clearTimeout(tNome);mostraNome(null);if(nome.length<2||nome==nomeMeu)return;const n=nome;tNome=setTimeout(async()=>{try{const d=await(await fetch('/nome?n='+encodeURIComponent(n))).json();if(n==nome&&estado=='inicio'&&d.vale)mostraNome(d)}catch(e){}},350)}
/* ───────── entrada: quem já tem ilha neste navegador continua com um toque; quem não tem entra com o Google ou sem conta. As duas passam pela tela do personagem ───────── */
let gEsp=!!window.GOOGLE_ID,verG=false;
function pintaEntrada(){
 const tem=!!conta,lig=tem&&le('ilhas-g')=='1',pode=gPronto||gEsp,g=pode&&(!tem||verG);$('en').classList.toggle('tem',tem);$('jogar').hidden=!tem||g;$('mudaB').hidden=!tem||g;$('semB').hidden=tem;$('google').hidden=!g;$('ajB').hidden=tem&&g;
 $('outG').hidden=!tem||!pode;$('outT').textContent=g?'Voltar':lig?'Trocar conta':'Ligar Google';$('outG').querySelector('svg').innerHTML=ICO[g?'voltar':lig?'trocar':'nuvemG'];$('outG').classList.toggle('av',!lig&&!g);
 $('semB').textContent=g?'Jogar sem conta':'Jogar';$('semB').className='hero '+(g?'sec':'forte');$('gDic').textContent=!tem?'Sua ilha abre em qualquer aparelho e não se perde.':lig?'Entre com outra conta para trocar de ilha.':'Ligue sua ilha ao Google: ela não se perde e abre em qualquer aparelho.';
 if(tem){$('enN').textContent=meuNome||nome||'Náufrago';$('enR').innerHTML=retrato({vi:vis,fe:fem,s:+le('ilhas-cor')||0})}poeEnt();medeEntrada()}
/* quem já tem ilha aparece na frente do farol, de frente para a câmera e do lado do sol; arrastar gira o boneco */
// mundoOk: o mundo da entrada já está montado. O Google pode chegar antes disso e chamar pintaEntrada no meio do carregamento
let ENT=null,mundoOk=false;function poeEnt(){
 if(!mundoOk)return;if(!conta||VIS||estado!='inicio'||!ISL[0]){if(ENT){ENT=null;if(!VIS){H.g.position.y=-50;H.g.rotation.set(0,PL.yaw,0);cam.clearViewOffset();mede()}}return}
 H.malha.geometry=pessoaGeo(+le('ilhas-cor')||0,fem,vis);empunha(H,null);if(ENT)return;const I=ISL[0],F=FIX.farol,fx=I.x+F[0],fz=I.z+F[1],s=atan2(U.uSol.value.x,U.uSol.value.z);let m=null,n=1e9;
 for(let k=0;k<72;k++)for(const d of[20,22,24,26,28,30])for(const w of[.15,.2]){const az=s+k*PI/36,x=fx+sin(az-w)*d,z=fz+cos(az-w)*d,y=alt(x,z);if(y<.8)continue;let c=(1-cos(az-s))*6+abs(d-25)*.2+max(0,alt((x+fx)/2,(z+fz)/2)-y-1)*2;for(const o of[...I.col,...I.nos])for(let t=-3;t<=8;t+=.5){const e=hypot(x+sin(az)*t-o.x,z+cos(az)*t-o.z)-(o.r||.5);if(e<(t<0?1.1:1.5))c+=t<0?1.2:2.4}if(c<n){n=c;m={az,x,z}}}
 if(!m)return;ENT={...m,y:chaoEm(m.x,m.z),g:0,arr:null};H.g.visible=true}
{const q=$('inicio');q.addEventListener('pointerdown',e=>{if(!ENT||e.target.closest('button,a,#gIni,#ajuda'))return;ENT.arr={id:e.pointerId,x:e.clientX};try{q.setPointerCapture(e.pointerId)}catch(_){}});q.addEventListener('pointermove',e=>{const a=ENT&&ENT.arr;if(a&&a.id==e.pointerId){ENT.g+=(e.clientX-a.x)*.012;a.x=e.clientX}});for(const n of['pointerup','pointercancel'])q.addEventListener(n,()=>{if(ENT)ENT.arr=null})}
const trava=v=>{for(const k of['jogar','semB','mudaB','vPronto'])$(k).disabled=v};
// n: gente no jogo todo. Entre uma consulta e outra, vale o que se vê no próprio mar
let nOn=-1,tOn=-1e5;function pintaOn(){if(nOn<0)return;const n=estado=='inicio'?nOn:max(nOn,noMar()),e=$('onJ');$('onl').textContent=n?n+' jogando agora':'Ninguém jogando agora';$('onl').classList.toggle('zero',!n);if(+e.dataset.n!==n){e.dataset.n=n;e.firstChild.textContent=n+' jogando'}e.hidden=!n}
const quantos=()=>{if(document.hidden)return;tOn=performance.now();fetch('/saude').then(r=>r.json()).then(d=>{nOn=d.jogadores|0;pintaOn()}).catch(()=>{})};quantos();setInterval(quantos,20000);document.addEventListener('visibilitychange',()=>{if(performance.now()-tOn>5000)quantos()});
/* ───────── ranking e quem está jogando: a mesma janela na tela de início e dentro do jogo. Os números vêm de /ranking (servidor/ranking.js) ───────── */
let RK={l:[],on:[]},rkA='rk',rkC=1,rkEm=-1e9,rkU='',t5U='';const RKC=[[1,'Nível','nivelI'],[2,'Tempo','relogio'],[3,'Monstros','caveira'],[4,'Chefes','coroa'],[5,'Duelos','duelo'],[6,'Saques','saque']],nvX=x=>Mundo.nivel(x),jogou=s=>s<60?'agora':s<3600?floor(s/60)+' min':s<36e4?floor(s/3600)+' h '+String(floor(s/60)%60).padStart(2,'0'):floor(s/3600)+' h',valRk=(r,c)=>c==1?nvX(r[1]):c==2?(r[2]<60?'-':jogou(r[2])):r[c],
 ordena=c=>[...RK.l].sort((a,b)=>b[c]-a[c]||b[1]-a[1]),medalha=p=>`<span class="md${p<4?' p'+p:''}">${p}</span>`,souEu=n=>!!n&&n===(meuNome||nome);
async function pegaRank(){if(document.hidden)return;rkEm=performance.now();try{const d=await(await fetch('/ranking')).json();if(!d||!Array.isArray(d.l))return;RK=d;pintaTop();if(!$('rank').hidden)pintaRank()}catch(e){}}
function pintaTop(){const l=ordena(1).slice(0,5),h=l.length?`<span class="h"><span></span><span>Jogador</span><span>Nível</span><span>Tempo</span><span>Monstros</span></span>`+l.map((r,i)=>`<span${souEu(r[0])?' class="eu"':''}>${medalha(i+1)}<span class="n">${limpo(r[0])}</span><span>${valRk(r,1)}</span><span>${valRk(r,2)}</span><span>${r[3]}</span></span>`).join(''):'';if(h===t5U)return;t5U=h;$('t5L').innerHTML=h;const era=$('top5').hidden;$('top5').hidden=!h;if(era!==!h&&estado=='inicio')medeEntrada()}
function pintaRank(){
 for(const b of $('rkA').children)b.setAttribute('aria-selected',b.dataset.a==rkA);$('rkN').textContent=RK.on.length||'';$('rkC').hidden=rkA!='rk';$('rank').firstElementChild.classList.toggle('on',rkA!='rk');for(const b of $('rkC').children)b.setAttribute('aria-pressed',+b.dataset.c===rkC);let h='';const quem=(n,s,fe,vi,t,on)=>`<div class="rkP">${retrato({vi,fe,s})}<span><b>${limpo(n)}</b><small${on?' class="on"':''}>${t}</small></span></div>`;
 if(rkA=='rk'){const l=ordena(rkC),at=c=>c===rkC?' class="at"':'';h=l.length?`<table><thead><tr><th>#</th><th>Jogador</th>${RKC.map(([c,n])=>`<th${at(c)}>${n}</th>`).join('')}</tr></thead><tbody>${l.map((r,i)=>`<tr${souEu(r[0])?' class="eu"':''}><td>${medalha(i+1)}</td><td>${quem(r[0],r[8],r[9],r[10],r[7]?'jogando agora':'nível '+nvX(r[1]),r[7])}</td>${RKC.map(([c])=>`<td${at(c)}>${valRk(r,c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p class="vz">O ranking ainda está vazio.</p>'}
 else{const mares=new Set(RK.on.map(o=>o[3])).size>1,g=estado=='rank'?'button type="button"':'div';h=RK.on.length?`<ul>${RK.on.map(([n,x,s,m,c,fe,vi])=>`<li${souEu(n)?' class="eu"':''}><${g} data-n="${limpo(n)}">${quem(n,c,fe,vi,'Nível '+nvX(x)+(mares?' · mar '+m:''))}<em>${s<60?'entrou agora':'há '+jogou(s)}</em></${g.split(' ')[0]}></li>`).join('')}</ul>`:'<p class="vz">Ninguém jogando agora. Chame os amigos!</p>'}
 if(h===rkU)return;rkU=h;const e=$('rkL'),y=e.scrollTop;e.innerHTML=h;e.scrollTop=y}
function abreRank(a){rkA=a;rkU='';$('rkL').scrollTop=0;if(estado=='inicio'){$('rank').hidden=false;$('fechaRk').focus({preventScroll:true})}else if(estado=='jogo'||estado=='pausa')abre('rank');else return;pintaRank();if(performance.now()-rkEm>3000)pegaRank()}
function fechaRank(){if(estado=='rank')abre(null);else{$('rank').hidden=true;$(rkA=='on'?'onl':'rkB').focus({preventScroll:true})}}
$('rkC').innerHTML=RKC.map(([c,n,i])=>`<button type="button" data-c="${c}">${ico(i)}${n}</button>`).join('');
$('rkA').onclick=e=>{const b=e.target.closest('button');if(b){rkA=b.dataset.a;$('rkL').scrollTop=0;pintaRank()}};$('rkC').onclick=e=>{const b=e.target.closest('button');if(b){rkC=+b.dataset.c;$('rkL').scrollTop=0;pintaRank()}};
$('rkL').onclick=e=>{const b=e.target.closest('button[data-n]');if(b&&estado=='rank')pedePerfil(b.querySelector('b').textContent)};
$('fechaRk').onclick=fechaRank;$('rank').addEventListener('click',e=>{if(e.target===$('rank'))fechaRank()});$('top5').onclick=$('rkB').onclick=$('rkM').onclick=()=>abreRank('rk');$('onl').onclick=$('onJ').onclick=()=>abreRank('on');
addEventListener('keydown',e=>{if(e.code=='Escape'&&estado=='inicio'&&!$('rank').hidden){e.preventDefault();fechaRank()}});
pegaRank();setInterval(()=>{const a=performance.now()-rkEm;if(!$('rank').hidden?a>9000:estado=='inicio'&&a>45000)pegaRank()},3000);
/* ───────── aviso grande de atualização. ATU: quando o servidor desliga; o jogo volta sozinho. Depois, uma vez por versão, mostra o que mudou ───────── */
let ATU=0,atT_=0,atF=0;
function mostraAtu(s,t,p,l,bt){$('atS').textContent=s;$('atT').textContent=t;$('atP').textContent=p;$('atN').textContent='';$('atL').innerHTML=(l||[]).map(x=>`<li>${limpo(x)}</li>`).join('');const b=$('atu').querySelector('.l');b.classList.toggle('v',!!bt);$('atR').hidden=bt!='recarrega';$('atD').textContent=bt=='recarrega'?'Depois':'Entendi';clearTimeout(atF);$('atu').hidden=false;if(bt=='ok')atF=setTimeout(fechaAtu,14000)}
function fechaAtu(){clearInterval(atT_);clearTimeout(atF);$('atu').hidden=true}
function contaAtu(d){ATU=performance.now()+d.s*1000;mostraAtu('ATUALIZAÇÃO','O jogo vai atualizar',`Procure um lugar seguro. Ele volta sozinho em poucos segundos e nada se perde.`,d.l);let u=-1;const f=()=>{const n=max(0,ceil((ATU-performance.now())/1000));if(n===u)return;u=n;$('atN').textContent=n;if(n&&n<6)SOM.conta()};clearInterval(atT_);f();atT_=setInterval(f,200);SOM.alerta()}
function versao_(d){pegaAtz();const n=d.n||{},era=le('ilhas-nov');fechaAtu();ATU=0;
 if(window.PAGINA&&d.v&&d.v!==window.PAGINA){mostraAtu('JOGO ATUALIZADO','Tem versão nova!','Recarregue a página para jogar com ela. Você volta para o mesmo lugar.',n.t,'recarrega');return}
 if(!n.id||n.id===era)return;grava('ilhas-nov',n.id);if(era||J.xp>0)mostraAtu('JOGO ATUALIZADO','O que mudou','',n.t,'ok')}
$('atR').onclick=()=>location.reload();$('atD').onclick=fechaAtu;
$('ajB').onclick=()=>{$('ajuda').hidden=false;cabe($('ajuda').firstElementChild);$('ajV').focus()};$('ajV').onclick=()=>{$('ajuda').hidden=true;$('ajB').focus()};$('ajuda').onclick=e=>{if(e.target===$('ajuda'))$('ajV').click()};
addEventListener('keydown',e=>{if(e.code=='Escape'&&estado=='inicio'&&!$('ajuda').hidden){e.preventDefault();$('ajV').click()}});
$('outG').onclick=()=>{verG=!verG;recado('');pintaEntrada()};
// encolhe um quadro até caber na tela sem rolar (telas muito baixas ou letra grande no aparelho)
function cabe(e){e.style.zoom='';for(let n=0,z=1;n<3&&e.scrollHeight>e.clientHeight+1&&z>.6;n++){z=max(.6,z*e.clientHeight/e.scrollHeight*.99);e.style.zoom=z}}
// o botão do Google tem largura fixa: é refeito quando a tela muda de tamanho
let gLarg=0;function botaoG(){const w=round(clamp(min(innerWidth,innerHeight)-32,240,344));if(!gPronto||abs(w-gLarg)<8)return;gLarg=w;$('gIni').textContent='';gBotao($('gIni'),w)}
/* a parte livre da tela, para a ilha aparecer nela e não atrás do quadro */
let livreE=[0,0],livreR=[0,0,1,1];function medeEntrada(){
 const s=$('inicio'),c=$('en'),q=s.querySelector('header'),w=innerWidth,a=innerHeight;if(s.hidden||!c.offsetHeight)return;s.style.removeProperty('--z');const cs=getComputedStyle(s),vao=parseFloat(cs.rowGap)||0,sobra=s.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-vao;
 const T5=$('top5'),em=w<a*1.05&&!T5.hidden,lt=w>=a*1.05&&!T5.hidden;for(let n=0,z=1;n<3;n++){const alto=c.getBoundingClientRect().height+q.getBoundingClientRect().height+(em?T5.getBoundingClientRect().height+vao:0);if(alto<=sobra+1)break;z=max(.5,z*sobra/alto*.99);s.style.setProperty('--z',z)}
 const r=c.getBoundingClientRect(),h=(em?T5:q).getBoundingClientRect(),pe=w<a*1.05,dr=lt?max(r.right+120,T5.getBoundingClientRect().left):w;livreE=pe?[0,a/2-(max(0,h.bottom)+r.top)/2]:[w/2-(r.right+dr)/2,0];livreR=pe?[0,h.bottom+6,w,r.top-10]:[r.right,0,dr,a]}
addEventListener('resize',()=>requestAnimationFrame(()=>{if(estado=='inicio')botaoG();medeEntrada();if(!$('ajuda').hidden)cabe($('ajuda').firstElementChild);if(VIS)cabe($('visual').firstElementChild)}));if(document.fonts)document.fonts.ready.then(()=>medeEntrada());
/* ───────── criar ou conferir o personagem, antes de entrar no mar ───────── */
let CRIA='',corE=0;const TXC={google:['Crie seu personagem','Google confirmado. Escolha como os outros vão ver você.','Criar minha ilha'],novo:['Crie seu personagem','Sem conta, sua ilha fica só neste navegador.','Criar minha ilha'],eis:['Seu personagem','','Entrar na minha ilha'],muda:['Seu personagem','Mude o que quiser e entre.','Salvar e jogar']};
function abreCriar(k,d){
 CRIA=k;const x=TXC[k];if(k!='eis')nomeMeu=conta&&k=='muda'?meuNome:'';if(k!='eis')corE=k=='muda'?+le('ilhas-cor')||0:0;mostraNome(null);$('nome').removeAttribute('aria-invalid');$('nome').value=nome;if(!VIS)abreVisual();
 $('vT').textContent=x[0];$('vS').textContent=k=='eis'?`Esta é a ilha da sua conta do Google, nível ${d.nv|0}. Confira e entre.`:x[1];$('vPronto').textContent=x[2];recado('');trava(false);if(nome.length>1)verNome();
 if(!document.body.classList.contains('toque')&&!MOVEL&&nome.length<2)$('nome').focus();else $('vPronto').focus({preventScroll:true})}
function confirma(){
 fem=VIS.f;vis=[...VIS.v];guardaPers();femN=fem;visN=vis;if(nome.length<2){pedeNome();return}if(ocupado&&ocupado.n==nome){pedeNome({m:'existe',n:nome,s:ocupado.s});return}
 grava('ilhas-nome',nome);$('nome').blur();entraJa()}
const entraJa=()=>{ligaSom();trava(true);recado(gTok&&!gPasso?'Entrando com o Google…':'Entrando no mar…');conecta()};
// voltar para a entrada: desiste do Google e da conexão, se já tiver começado
function desiste(){if(ws&&!ligado){parou=1;ws.close()}gTok=null;gPasso=false;nome=meuNome||nome;recado('');trava(false);pintaEntrada()}
$('semB').onclick=()=>{ligaSom();abreCriar('novo')};$('mudaB').onclick=()=>{ligaSom();abreCriar('muda')};
/* personagem: homem ou mulher. O servidor guarda a escolha e avisa quem está por perto */
let fem=le('ilhas-fem')=='1'?1:0,femN=null,vis=null,visN=null;try{vis=visOk(JSON.parse(le('ilhas-vis')||'null'))}catch(e){}
const PERS=[...document.querySelectorAll('.pers button[data-f]')],pintaPers=()=>{for(const b of PERS)b.setAttribute('aria-pressed',+b.dataset.f===fem)},guardaPers=()=>{grava('ilhas-fem',String(fem));grava('ilhas-vis',vis?JSON.stringify(vis):null);pintaPers()};
// o que o servidor tem guardado para esta ilha
function chegaPers(f,v){femN=visN=null;fem=f;vis=visOk(v);guardaPers()}
const mudaPers=()=>{guardaPers();if(estado=='inicio'){femN=fem;visN=vis}else manda({a:'pf',v:fem,vi:vis||undefined});poeCor(cor)};
for(const b of PERS)b.onclick=()=>{const f=+b.dataset.f;if(f!==fem){fem=f;mudaPers()}};pintaPers();
/* ───────── tela do visual: o próprio personagem gira na frente da câmera enquanto a pessoa escolhe ───────── */
let VIS=null;const VCORTE=[['Curto','Careca','Comprido'],['Preso','Solto','Chanel']],VLIN=[['Pele',0,'pele',[4,2,0,3,5,1,6,7]],['Cabelo',1,'cab'],['Corte',2],['Camisa',3,'cam'],['Calça',4,'cal'],['Lenço',5,'len']],
 VNOME={pele:['bronze','escura','clara','morena','muito clara','castanha','negra','negra retinta'],cab:['castanho','preto','ruivo claro','castanho escuro','loiro','ruivo','grisalho','rosa'],cam:['verde-água','amarela','roxa','rosa','azul','vermelha','creme','grafite'],cal:['areia','azul acinzentada','bege','verde musgo','azul-marinho','marrom','vinho','preta'],len:['coral','azul','amarelo','verde','roxo','rosa','creme','preto']};
function abreVisual(){
 const ini=estado=='inicio';if(VIS||!ini&&estado!='pausa')return;ENT=null;const g=H.g,I=ini?ISL[0]:null;let y=PL.yaw;
 if(ini){let r=34;while(r>8&&alt(I.x+18,I.z-r)<.7)r-=.4;g.position.set(I.x+18,chaoEm(I.x+18,I.z-r),I.z-r);g.rotation.set(0,0,0);g.visible=true;$('inicio').hidden=true;$('visual').hidden=false}else abre('visual');
 $('visual').classList.toggle('cria',ini);for(const k of['vS','vN'])$(k).hidden=!ini;if(!ini){$('vT').textContent='Visual';$('vPronto').textContent='Pronto';$('vPronto').disabled=false}$('vSai').innerHTML=ini?ico('voltar')+'Voltar':ico('fechar');$('vSai').classList.toggle('vt',ini);$('vSai').setAttribute('aria-label',ini?'Voltar para a entrada':'Fechar sem guardar');$('visual').firstElementChild.scrollTop=0;
 // a câmera fica do lado do sol, no primeiro ângulo sem árvore nem parede na frente
 const p=g.position,s=atan2(U.uSol.value.x,U.uSol.value.z),D=5;let az=s+.5;for(const k of[.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]){const a=s+k;let livre=true;for(const q of ISL)if(hypot(q.x-p.x,q.z-p.z)<q.m.r*1.6)for(const c of[...q.col,...q.nos.filter(n=>n.vivo)])for(let t=1;t<=D;t++)if(hypot(p.x+sin(a)*t-c.x,p.z+cos(a)*t-c.z)<(c.r||.5)+.5)livre=false;if(livre){az=a;break}}
 VIS={ini,f:fem,v:[...(vis||visPad(ini?corE:cor))],az,g:ini?0:.35,b:0,y,rx:g.rotation.x,rz:g.rotation.z,arr:null,t:0};hud.style.visibility='hidden';empunha(H,null);pintaVisual();cabe($('visual').firstElementChild);if(!ini)$('vPronto').focus()}
// sai da tela sem guardar: volta ao que era
function largaVis(){if(!VIS)return;const v=VIS;VIS=null;cam.clearViewOffset();mede();hud.style.visibility='';H.g.rotation.set(v.rx,v.y,v.rz);poeCor(cor);ferramenta();if(v.ini){H.g.position.y=-50;$('visual').hidden=true;$('inicio').hidden=false}}
function fechaVisual(ok){if(!VIS)return;const v=VIS;if(v.ini){if(ok){if(!$('vPronto').disabled)confirma()}else{largaVis();desiste()}return}if(ok){fem=v.f;vis=v.v;mudaPers()}largaVis();if(!v.ini)abre(null)}
function camVisual(dt){
 const v=VIS,p=H.g.position,x=$('visual').firstElementChild.getBoundingClientRect(),deitado=LW>LH*1.05,w=deitado?LW-x.width-24:LW,h=deitado?LH:LH-x.height-20,F=34,k=2*Math.tan(F*PI/360),D=max(2.5/(k*h/LH),1.55/(k*w/LH));
 if(!v.arr&&!calmo){if(v.ini)v.b+=dt;else v.g+=dt*.55}H.g.rotation.set(0,v.az+v.g+(v.ini?sin(v.b*.75)*.75:0),0);v.t+=dt;      // criando, ele fica de frente e só balança de um lado para o outro
 if(v.ini||!PL.bordo&&!PL.nada)poseia(H,{modo:0,vel:0,passo:0,golpe:-1,pega:-1,t:uT.value,x:p.x,y:p.y,z:p.z,vy:0},dt);
 const y=p.y+1.02;cam.position.set(p.x+sin(v.az)*D,max(y+.22*D/4,alt(p.x+sin(v.az)*D,p.z+cos(v.az)*D)+.5),p.z+cos(v.az)*D);cam.lookAt(p.x,y,p.z);cam.fov=F;cam.setViewOffset(LW,LH,deitado?(x.width+24)/2:0,deitado?0:(x.height+20)/2,LW,LH);
 uCD.value=0;uPe.value=lerp(.6,.16,ss(.1,.7,U.uLuz.value));R.toneMappingExposure=1.12;minhaTag.visible=false;for(const I of ISL)if(I.placa)I.placa.visible=false}
let vAba=0;const VGR=[['Pele',[0]],['Cabelo',[1,2]],['Camisa',[3]],['Calça',[4]],['Lenço',[5]]];
function pintaVisual(){
 const v=VIS;H.malha.geometry=pessoaGeo(cor,v.f,v.v);
 $('vF').innerHTML=['Homem','Mulher'].map((n,i)=>`<button type="button" data-c="f" data-n="${i}" aria-pressed="${v.f===i}"><img src="${PERS[i].firstElementChild.src}" alt="">${n}</button>`).join('');
 $('vAb').innerHTML=VGR.map(([n],i)=>`<button type="button" data-g="${i}" aria-pressed="${i===vAba}">${n}</button>`).join('');
 $('vL').innerHTML=VGR.map(([n,l],g)=>`<div class="vg${g===vAba?' on':''}"><b>${n}</b>`+l.map(i=>{const[,,k,o]=VLIN[i];return k?`<div class="am">${(o||VCOR[k].map((_,q)=>q)).map(q=>`<button type="button" data-c="${i}" data-n="${q}" style="background:${VCOR[k][q]}" aria-label="${n}: ${VNOME[k][q]}" aria-pressed="${v.v[i]===q}"></button>`).join('')}</div>`:`<div class="am t">${VCORTE[v.f].map((c,q)=>`<button type="button" class="tx" data-c="${i}" data-n="${q}" aria-pressed="${v.v[i]===q}">${c}</button>`).join('')}</div>`}).join('')+'</div>').join('')}
$('visual').firstElementChild.addEventListener('click',e=>{const b=e.target.closest('button[data-c],button[data-g]');if(!b||!VIS)return;if(b.dataset.g){vAba=+b.dataset.g;pintaVisual();cabe($('visual').firstElementChild);$('vAb').children[vAba].focus({preventScroll:true});return}const n=+b.dataset.n,c=b.dataset.c;if(c=='f')VIS.f=n;else VIS.v[+c]=n;pintaVisual();const q=$('visual').querySelector(`[data-c="${c}"][data-n="${n}"]`);q&&q.focus({preventScroll:true})});
$('vSorte').onclick=()=>{if(VIS){VIS.v=VLIM.map(n=>floor(random()*n));pintaVisual()}};$('vPronto').onclick=()=>fechaVisual(true);$('vSai').onclick=()=>fechaVisual(false);
for(const b of document.querySelectorAll('.vis'))b.onclick=abreVisual;
addEventListener('keydown',e=>{if(VIS&&e.code=='Escape'){e.preventDefault();e.stopImmediatePropagation();fechaVisual(false)}},true);
{const q=$('visual');q.addEventListener('pointerdown',e=>{if(e.target!==q||!VIS)return;VIS.arr={id:e.pointerId,x:e.clientX};try{q.setPointerCapture(e.pointerId)}catch(_){}});q.addEventListener('pointermove',e=>{const a=VIS&&VIS.arr;if(a&&a.id==e.pointerId){VIS.g+=(e.clientX-a.x)*.012;a.x=e.clientX}});for(const n of['pointerup','pointercancel'])q.addEventListener(n,()=>{if(VIS)VIS.arr=null})}
$('nome').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();if(MOVEL)$('nome').blur();else $('vPronto').click()}};
/* jogar com amigo: a ilha entra no mesmo mar, mas a pessoa começa em casa e vai de jangada. Vale para amigos ou com link de convite (?mar=apelido&c=código) */
const URLP=new URLSearchParams(location.search);let amigo=limpaNome(URLP.get('mar')||''),amCod=amigo?String(URLP.get('c')||'').slice(0,12):'',meusAm=[];try{meusAm=JSON.parse(le('ilhas-amigos')||'[]').map(limpaNome).filter(Boolean).slice(0,50)}catch(e){}
const semConvite=()=>{amCod='';if(location.search)history.replaceState(null,'',location.pathname)};
function pintaAmigo(v){v=v&&!!amigo;$('amigoL').hidden=!v;if(!v)return;const l=$('amC'),b=document.createElement('button');l.textContent='';b.type='button';b.className='sec';b.textContent='Entrar sem o convite';b.onclick=()=>{amigo='';semConvite();recado('');pintaAmigo(false)};l.append(b);$('amT').textContent=`Convite de ${amigo}. Sua ilha vai aparecer no mesmo mar; até a ilha dele, é de jangada.`}
if(amigo)pintaAmigo(true);
const AMIGO={nao:n=>`Não achei ninguém chamado “${n}”.`,voce:()=>'Esse convite é seu. Mande o link para o seu amigo.',naoamigo:n=>`Você e “${n}” ainda não são amigos. Vá até a ilha dele e toque em Adicionar, ou peça um link de convite.`,vencido:n=>`Este convite venceu. Peça outro para “${n}”.`,fora:n=>`“${n}” não está jogando agora. Chame seu amigo e tente de novo.`,cheio:n=>`O mar de “${n}” está cheio. Tente de novo em alguns minutos.`,volta:()=>'Você saiu longe de casa há pouco. Entre primeiro sem o amigo para buscar sua mochila.',visita:()=>'Tem alguém perto da sua ilha agora, e ela não pode mudar de mar. Tente de novo em instantes.'};
$('jogar').onclick=()=>{gTok=null;gPasso=false;nome=meuNome||nome;entraJa()};
// parado, segura a lança se já tiver uma; ao bater, troca pela ferramenta certa
let ARMA=false,MAO=le('ilhas-mao')||'';const arma=()=>armaDe(J.feitos,MAO),FMAO={espada:'fE',lanca:'fL',machado:'fM',picareta:'fP',soco:null},ferBase=()=>ARMA?'fA':FMAO[arma()],ferrDe=t=>t=='luta'?FMAO[arma()]:FERR[t],      // ARMA: o arco está na mão; MAO: a arma que a pessoa escolheu na barra (vazio = a melhor)

 // o que falta para cortar ou quebrar isto (vazio: dá para bater)
 semFer=n=>{const i=TIPOS[n.tipo].item;return doChaoP(n)?'':i=='madeira'&&!J.feitos.machado?'Precisa de um machado':i=='pedra'&&!J.feitos.picareta?'Precisa de uma picareta':TIPOS[n.tipo].pic>nvPic(J.feitos)?TIPOS[n.tipo].pic>2?'Precisa da picareta de ouro':'Precisa da picareta de ferro':''},ferramenta=()=>{const f=J.feitos;equipa(H,!!f.espada2,!!f.escudo,f.armadura2?2:f.armadura?1:0);H.nMac=f.machado2?1:0;H.nPic=max(0,nvPic(f)-1);if(!emJogo()&&(H.nMac||H.nPic||H.esc||H.arm||f.espada))moldeEq((H.malha.geometry.userData.base||H.malha.geometry).userData.m.qual);empunha(H,ferBase())};

/* ───────── controles ───────── */
/* o cursor fica livre: clicar e arrastar move a câmera. O clique do mouse só ataca, virado para o alvo que estiver embaixo dele; usar as coisas é com E ou com o botão que aparece. O botão direito seleciona a pessoa. No toque, tocar em algo continua usando */
const K={},joy={x:0,y:0};let arr=null;const rato={x:-1,y:-1};
const solta2=()=>{for(const k in K)K[k]=false;joy.x=joy.y=0;SEG=false;cancelaMira()};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey)return;if(CARR){if(e.code=='Tab')e.preventDefault();return}const k=e.code;if(estado=='jogo'){if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();if(!e.repeat){if(OBR&&teclaObra(k))return;if(k=='Space'&&MIRA){cancelaMira();return}K[k]=true;if(k=='KeyB')abreObra();if(k=='KeyC'){e.preventDefault();abreCriacao()}if(k=='KeyE')aperta();if(k=='KeyF')teclaF();if(/^Digit[1-5]$/.test(k))usaBarra(+k[5]-1);if(k=='KeyP'||k=='Escape')pausa();if(k=='KeyM')abreCarta();if(k=='KeyI')abreMochila();if(k=='Enter'){e.preventDefault();abreChat()}}}
 else if(k=='Escape'&&estado=='atz'){e.preventDefault();fechaAtz()}else if(k=='Escape'&&estado=='perfil'){e.preventDefault();$('fechaPf').click()}else if(k=='Escape'&&(estado=='base'||estado=='mesa'||estado=='pausa'||estado=='carta'||estado=='chat'||estado=='log'||estado=='rank')&&!medindo){e.preventDefault();abre(null)}else if(((k=='KeyE'||k=='KeyI')&&(estado=='base'||estado=='mesa')||k=='KeyC'&&estado=='mesa'||k=='KeyM'&&estado=='carta')&&!e.repeat)abre(null)});
let espF=0;const teclaF=()=>{if(!ARMA){golpe();return}clearTimeout(espF);espF=setTimeout(()=>{espF=0;SEG=true},180)};
addEventListener('keyup',e=>{K[e.code]=false;if(e.code=='KeyF'){if(espF){clearTimeout(espF);espF=0;golpe()}else if(MIRA||SEG)soltaMira()}});addEventListener('blur',solta2);
const olha=(dx,dy,q=1)=>{if(MIRA){q*=.55;MIRA.vai=null}cpV=null;cy-=dx*.0027*q;cp=clamp(cp+dy*.0022*q,MIRA?-.5:-.12,1.25);olhou=1.6};
cv.addEventListener('pointerdown',e=>{if(e.pointerType=='touch')document.body.classList.add('toque');if(estado!='jogo')return;arr={id:e.pointerId,b:e.button,x:e.clientX,y:e.clientY,m:0,o:OBR&&e.pointerType=='touch'&&noMolde(e.clientX,e.clientY)};if(ARMA&&e.pointerType!='touch'&&e.button==0){const a=arr;setTimeout(()=>{if(arr===a&&a.m<7&&ARMA)a.mira=SEG=true},180)}try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(e.pointerType!='touch'){rato.x=e.clientX;rato.y=e.clientY}if(estado!='jogo')return;if(arr&&arr.id==e.pointerId){const dx=e.clientX-arr.x,dy=e.clientY-arr.y;arr.m+=abs(dx)+abs(dy);arr.x=e.clientX;arr.y=e.clientY;if(arr.o){if(OBR){const p=pontoEm(e.clientX,e.clientY-26);if(p)OBR.al=p}return}olha(dx,dy,e.pointerType=='touch'?2:1.6)}});
const fimArr=e=>{if(arr&&arr.id==e.pointerId){const a=arr;arr=null;if(a.mira){soltaMira(e.type!='pointerup');return}if(a.m<7&&e.type=='pointerup'&&estado=='jogo')clicou(e.clientX,e.clientY,e.pointerType=='touch',a.b)}};cv.addEventListener('pointerup',fimArr);cv.addEventListener('pointercancel',fimArr);
/* o que está embaixo do cursor ou do dedo: algo para usar (baú, mesa, caixa, jangada) ou um inimigo. Planta e pedra não entram: isso é com o botão de ação */
function coisaEm(x,y){
 let m=null,md=70;const ve=(X,Y,Z,r)=>{pj.set(X,Y,Z).project(cam);return pj.z>1?1e9:hypot((pj.x*.5+.5)*LW-x,(-pj.y*.5+.5)*LH-y)/r},lim=q=>q>5?38:70;
 for(const o of PL.bordo?[]:acoes(16))if(o.f&&o.p&&!o.no){const d=ve(o.p.x,o.p.y,o.p.z,1.5);if(d<md&&d<lim(o.q)){md=d;m={usa:o}}}
 for(const e of BI.values()){if(e.cai||e.esc||hypot(e.x-PL.x,e.z-PL.z)>(ARMA?ARCO.alcance:6))continue;const d=ve(e.x,e.y+meioB(e),e.z,1.2);if(d<md){md=d;m={o:e}}}
 return m}
/* quem o clique do mouse ataca: caranguejo, pirata, animal solto ou uma pessoa de fora do grupo */
function alvoEm(x,y){if(OBR||PL.bordo||PL.nada)return null;const L=ARMA?ARCO.alcance:6,P=pessoaEm(x,y,24);if(P&&podeLutar(P)&&!grNome(P.n)&&hypot(P.x-PL.x,P.z-PL.z)<L)return{p:P};let m=null,md=70;const ve=(o,h,k)=>{if(hypot(o.x-PL.x,o.z-PL.z)>L)return;pj.set(o.x,o.y+h,o.z).project(cam);if(pj.z>1)return;const d=hypot((pj.x*.5+.5)*LW-x,(-pj.y*.5+.5)*LH-y)/1.2;if(d<md){md=d;m=k}};
 for(const e of BI.values())if(!e.cai)ve(e,meioB(e),{e});for(const a of GD.values())if(!meuG(a)&&a.dn!==1)ve(a,.5,{g:a});return m}
function clicou(x,y,toque,b){if(OBR){if(b==2)fechaObra();else if(toque)OBR.al=pontoEm(x,y);else colocaObra();return}if(b==2){seleciona(null);return}if(!toque){const a=alvoEm(x,y),o=a&&(a.p||a.e||a.g);if(o)PL.yaw=atan2(o.x-PL.x,o.z-PL.z);golpe(a?{alvo:a}:undefined);return}const c=coisaEm(x,y);if(c&&c.usa){usa(c.usa);return}if(c){PL.yaw=atan2(c.o.x-PL.x,c.o.z-PL.z);golpe(c.o)}}
/* zoom: roda do mouse, pinça no touchpad (chega como roda com Ctrl) ou dois dedos na tela mexem na câmera, nunca no tamanho da página.
   Se a página já estiver ampliada, a pinça para fora continua valendo, para dar para voltar ao normal */
const ampliada=()=>!!window.visualViewport&&visualViewport.scale>1.02;
addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){if(ampliada()&&e.deltaY>0)return;e.preventDefault();if(estado=='jogo')cDz=clamp(cDz+clamp(e.deltaY,-40,40)*.05,4,ZMAX)}else if(estado=='jogo'){e.preventDefault();cDz=clamp(cDz+clamp(e.deltaMode?e.deltaY*33:e.deltaY,-300,300)*.006,4,ZMAX)}},{passive:false});
for(const t of['gesturestart','gesturechange'])addEventListener(t,e=>{if(!ampliada())e.preventDefault()},{passive:false});
addEventListener('touchmove',e=>{if(e.touches.length>1&&!ampliada()&&e.cancelable)e.preventDefault()},{passive:false});
{const D=new Map();let ant=0;const sai=e=>{D.delete(e.pointerId);ant=0};cv.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'){D.set(e.pointerId,[e.clientX,e.clientY]);ant=0}});for(const t of['pointerup','pointercancel'])addEventListener(t,sai);
 cv.addEventListener('pointermove',e=>{if(!D.has(e.pointerId))return;D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size!=2)return;arr=null;const[a,b]=[...D.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(ant&&d>20)cDz=clamp(cDz*ant/d,4,ZMAX);ant=d})}
{const e=$('lupa'),v=window.visualViewport,ve=()=>{const z=ampliada();e.hidden=!z;if(z)e.style.transform=`translate(${v.offsetLeft}px,${v.offsetTop}px) scale(${1/v.scale})`};if(v){v.addEventListener('resize',ve);v.addEventListener('scroll',ve);ve()}}
// o botão direito é do jogo: o menu do navegador só aparece em campo de texto
addEventListener('contextmenu',e=>{if(!e.target.closest||!e.target.closest('input,textarea'))e.preventDefault()});addEventListener('dragstart',e=>e.preventDefault());
{const j=$('joy'),n=j.firstElementChild;let id=null;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/46/ESC,y=(e.clientY-r.top-r.height/2)/46/ESC;const l=hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=-y;n.style.transform=`translate(${x*36}px,${y*36}px)`};
 j.onpointerdown=e=>{id=e.pointerId;j.setPointerCapture(id);mv(e)};j.onpointermove=e=>{if(e.pointerId==id)mv(e)};j.onpointerup=j.onpointercancel=()=>{id=null;joy.x=joy.y=0;n.style.transform=''};
 {const b=$('bBate');let q=null;b.onpointerdown=e=>{e.preventDefault();if(!ARMA){golpe();return}if(q)return;try{b.setPointerCapture(e.pointerId)}catch(_){}const m=q={id:e.pointerId,x:e.clientX,y:e.clientY,s:false};setTimeout(()=>{if(q===m)m.s=SEG=true},170)};
  b.onpointermove=e=>{if(!q||q.id!=e.pointerId)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;if(q.s)olha(dx,dy,2)};const fim=(e,n)=>{if(!q||q.id!=e.pointerId)return;const m=q;q=null;if(m.s)soltaMira(n);else if(!n)golpe()};b.onpointerup=e=>fim(e,false);b.onpointercancel=e=>fim(e,true)}
 $('bPula').onpointerdown=e=>{e.preventDefault();if(MIRA){cancelaMira();return}K.Space=true;setTimeout(()=>K.Space=false,120)};{const b=$('bInt'),fim=()=>{segAc=null};b.onpointerdown=e=>{e.preventDefault();aperta();segAc=acao&&acao.rep||null;if(segAc)try{b.setPointerCapture(e.pointerId)}catch(_){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=fim}}
// segAc: a planta que está sendo cortada com o botão (ou a tecla E) apertado
let segAc=null;const aperta=()=>{const o=opcoes();if(o&&!o.f&&o.falta){avisaFer(o.falta,o.b);return}usa(o)};
function segurando(){const n=segAc||K.KeyE&&acao&&acao.rep;if(!n||PL.cd>0||estado!='jogo')return;if(!n.vivo||!acao||acao.rep!==n){segAc=null;return}usa(acao)}
let ultAc='',ultBt='';
function botaoAcao(){
 // o botão de atacar mostra a arma que está na mão
 const bt=ARMA?'arco':arma();if(bt!==ultBt){ultBt=bt;$('bBate').innerHTML=ico(bt)+`<span>${ARMA?'Atirar':'Atacar'}</span>`}
 const v=acao&&(acao.f||acao.falta)?acao.r+acao.i+(acao.f?'':'x'):'';if(v===ultAc)return;const b=$('bInt');ultAc=v;b.hidden=!v;b.classList.toggle('nao',!!v&&!acao.f);if(!v)return;b.innerHTML=ico(acao.i)+`<span>${acao.r}</span><kbd>E</kbd>`;b.classList.remove('nasce');b.offsetWidth;b.classList.add('nasce')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa();else if(!ligado&&!parou&&estado=='caiu'&&$('cB').hidden)conecta()});

/* ───────── ações: a página mostra na hora e pede ao servidor, que confere e responde ───────── */
const avisaFer=(f,b='Abra Criar e faça.')=>{PL.cd=.4;if(performance.now()-tFer>1200){tFer=performance.now();aviso(f,b,2200)}};
const podeLutar=P=>J.xp>=INICIANTE&&!P.c&&P.on&&P.modo!=1;
function escolhe(){if(SEL&&SEL.on&&!grNome(SEL.n)&&hypot(SEL.x-PL.x,SEL.z-PL.z)<5)return{p:SEL};let m=null,md=1e9;const fx=sin(PL.yaw),fz=cos(PL.yaw),al=arma()=='lanca'?1.3:.4;
 for(const e of BI.values()){if(e.cai||e.esc)continue;const dx=e.x-PL.x,dz=e.z-PL.z,d=hypot(dx,dz);if(d>e.f.r+2.1+al)continue;const f=(dx*fx+dz*fz)/(d||1),s=d-f*1.5-2.2;if(s<md){md=s;m={e}}}
 for(const P of PAR.values()){if(!podeLutar(P)||grNome(P.n))continue;const dx=P.x-PL.x,dz=P.z-PL.z,d=hypot(dx,dz);if(d>2.5+al)continue;const f=(dx*fx+dz*fz)/(d||1),s=d-f*1.8-1.4;if(s<md){md=s;m={p:P}}}
 if(!m)for(const a of GD.values()){if(meuG(a))continue;const dx=a.x-PL.x,dz=a.z-PL.z,d=hypot(dx,dz);if(d>2.3+al)continue;const f=(dx*fx+dz*fz)/(d||1);if(f<(a.dn===1?.55:0)&&d>.7)continue;const s=d-f*1.5;if(s<md){md=s;m={g:a}}}
 return m}
// o que eu puxo pela corda ou levo na minha jangada não entra na briga
const meuG=a=>a.jp===meuId||!!a.mas&&a.jan===meuId;
const GOLPE={madeira:'lenha',pedra:'pedra',ferro:'pedra',ouro:'pedra',obsidiana:'pedra',fibra:'fruta'},FERR={lenha:'fM',pedra:'fP',fruta:null,luta:'fM',estoca:'fL',chao:null,arco:'fA',martelo:'fH'};
const tipoGolpe=a=>a&&a.n?GOLPE[TIPOS[a.n.tipo].item]:arma()=='lanca'?'estoca':'luta';
/* alvo do arco: a pessoa selecionada; sem ninguém selecionado, o bicho que estiver mais no rumo da câmera */
function miraArco(){if(SEL&&SEL.on&&!grNome(SEL.n))return{p:SEL};let m=null,md=1e9;const fx=sin(cy),fz=cos(cy);for(const e of BI.values()){if(e.cai||e.esc)continue;const dx=e.x-PL.x,dz=e.z-PL.z,d=hypot(dx,dz);if(d>ARCO.alcance)continue;const f=(dx*fx+dz*fz)/(d||1);if(f<.72&&d>4)continue;const q=d*(2.2-f*1.2);if(q<md){md=q;m={e}}}if(!m)for(const a of GD.values()){if(meuG(a)||a.dn===1)continue;const dx=a.x-PL.x,dz=a.z-PL.z,d=hypot(dx,dz);if(d>ARCO.alcance)continue;const f=(dx*fx+dz*fz)/(d||1);if(f<.94&&d>3)continue;const q=d*(3-f*2);if(q<md){md=q;m={g:a}}}return m}
let tSem=-1e5;var tFer=-1e5;function atira(a){const o=a.p||a.e||a.g;if(hypot(o.x-PL.x,o.z-PL.z)>ARCO.alcance){aviso('Longe demais',`O arco alcança ${ARCO.alcance} metros.`,1600);PL.cd=.5;return}if(!(J.fl>0)){if(performance.now()-tSem>4000){tSem=performance.now();aviso('Sem flechas','Faça mais na bancada.',2200)}PL.cd=.4;return}
 PL.cd=1.02;PL.golpe=0;PL.bateu=false;PL.alvo={arco:a};PL.tipo='arco';PL.pega=PL.mart=-1;PL.guarda=2.2;empunha(H,'fA');PL.yaw=atan2(o.x-PL.x,o.z-PL.z);tom(180,320,.3,'triangle',.05)}
/* mira livre: segurar o ataque com o arco na mão. A câmera vai para o ombro, os pontos mostram o caminho da flecha e o anel onde ela cai. Soltar dispara; pular desiste */
let MIRA=null,SEG=false,mW=0,cpV=null;const NPT=24,LADOM=.62;
// desenho das marcas: miolo claro (recebe a cor) por cima de um contorno escuro. Assim aparece na areia clara, na neve e de noite
const carimbo=(n,f)=>{const k=document.createElement('canvas');k.width=k.height=n;f(k.getContext('2d'),n/2);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const linM=(()=>{const g=new T.BufferGeometry(),ord=new Float32Array(NPT);for(let i=0;i<NPT;i++)ord[i]=i/(NPT-1);g.setAttribute('position',new T.BufferAttribute(new Float32Array(NPT*3),3));g.setAttribute('aO',new T.BufferAttribute(ord,1));
 const bola=carimbo(64,(x,c)=>{x.fillStyle='#fff';x.beginPath();x.arc(c,c,c*.94,0,7);x.fill()}),sombraP=carimbo(64,(x,c)=>{const g=x.createRadialGradient(c,c,c*.3,c,c,c);g.addColorStop(0,'rgba(24,12,5,.9)');g.addColorStop(.72,'rgba(24,12,5,.75)');g.addColorStop(1,'rgba(24,12,5,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),
  // os pontos diminuem ao longe e um brilho corre por eles no sentido da flecha
  faz=(map,k,o)=>{const m=new T.PointsMaterial({map,size:5,sizeAttenuation:false,transparent:true,opacity:1,depthTest:false,depthWrite:false,fog:false,toneMapped:false,color:'#ffffff'});m.customProgramCacheKey=()=>'mira'+k;m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader='uniform float uT;attribute float aO;varying float vO_;\n'+s.vertexShader.replace('gl_PointSize = size;',`vO_=smoothstep(.72,1.,1.-abs(fract(aO-uT*.95)-.5)*2.);gl_PointSize=size*(1.75-aO*.75)*(1.+vO_*.5)*1.0+float(${k});`);if(!k)s.fragmentShader='varying float vO_;\n'+s.fragmentShader.replace('#include <map_particle_fragment>','#include <map_particle_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),vO_*.6);')};const p=soAqui(new T.Points(g,m));p.frustumCulled=false;p.renderOrder=o;return p},
  m=faz(bola,0,11),b=faz(sombraP,6,10);b.onBeforeRender=()=>{b.material.size=m.material.size};m.material.color.set('#fff3cf');m.add(b);S.add(m);return m})();
// alvo onde a flecha cai: aro com quatro setas para dentro, deitado no chão, e uma seta em pé que desce sobre ele
const aneM=(()=>{const mt=(map)=>({map,color:'#fff3cf',transparent:true,opacity:1,side:T.DoubleSide,depthTest:false,depthWrite:false,fog:false,toneMapped:false}),aro=carimbo(256,(x,c)=>{const r=c*.62,f=(w,k)=>{x.strokeStyle=x.fillStyle=k;x.lineWidth=w;for(let i=0;i<4;i++){const a=i*PI/2;x.beginPath();x.arc(c,c,r,a+.26,a+PI/2-.26);x.stroke();x.save();x.translate(c,c);x.rotate(a);x.beginPath();x.moveTo(r-c*.2,0);x.lineTo(r+c*.17,-c*.13);x.lineTo(r+c*.17,c*.13);x.closePath();x.fill();if(w>c*.12){x.lineWidth=c*.09;x.stroke()}x.restore()}x.beginPath();x.arc(c,c,w>c*.12?c*.13:c*.08,0,7);x.fill()};x.lineCap=x.lineJoin='round';x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(c,c,r,0,7);x.fill();f(c*.19,'rgba(24,12,5,.85)');f(c*.1,'#fff')}),
  seta=carimbo(96,(x,c)=>{x.lineJoin='round';const d=()=>{x.beginPath();x.moveTo(c,c*1.72);x.lineTo(c*.42,c*.92);x.lineTo(c*.78,c*.92);x.lineTo(c*.78,c*.3);x.lineTo(c*1.22,c*.3);x.lineTo(c*1.22,c*.92);x.lineTo(c*1.58,c*.92);x.closePath()};d();x.strokeStyle='rgba(24,12,5,.9)';x.lineWidth=c*.24;x.stroke();x.fillStyle='#fff';x.fill()}),
  m=soAqui(new T.Mesh(new T.PlaneGeometry(.96,.96),new T.MeshBasicMaterial(mt(aro)))),s=soAqui(new T.Sprite(new T.SpriteMaterial({map:seta,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false})));m.renderOrder=12;s.renderOrder=13;s.scale.setScalar(.42);m.add(s);
 // só o desenho gira e pulsa: a posição e o tamanho continuam vindo do cálculo da flecha
 m.onBeforeRender=()=>{const t=m.material.map,k=1.05+.05*sin(uT.value*5);t.center.set(.5,.5);t.rotation=uT.value*.5;t.repeat.set(k,k);s.material.color.copy(m.material.color);s.position.z=.42+.07*sin(uT.value*5);s.visible=abs(m.rotation.x+PI/2)<.01};m.visible=false;S.add(m);return m})();linM.visible=false;
function comecaMira(){if(!(J.fl>0)){SEG=false;if(performance.now()-tSem>1500){tSem=performance.now();aviso('Sem flechas','Faça mais na bancada.',2200)}return}
 IR=null;MIRA={cp0:cpV??cp,c:null,vai:{y:cy,p:.12,t:.3}};cpV=null;PL.golpe=0;PL.bateu=false;PL.alvo={mira:1};PL.tipo='arco';PL.pega=PL.mart=-1;PL.guarda=2.2;empunha(H,'fA');SOM.puxa();
 // já começa apontada para quem está selecionado ou para o bicho da frente
 const a=miraArco();if(a){const o=a.p||a.e||a.g,d=hypot(o.x-PL.x,o.z-PL.z);if(d>1.5&&d<ARCO.alcance){MIRA.vai.y=atan2(o.x-PL.x,o.z-PL.z)+Math.asin(min(.9,LADOM/d));MIRA.vai.p=clamp(atan2(PL.y+1.95-((o.y||0)+(a.p?1.1:a.e?meioB(o):.5)),d+3)+.11,-.5,1)}}}
function cancelaMira(){if(!MIRA)return;cpV=MIRA.cp0;MIRA=null;SEG=false;PL.golpe=-1;PL.alvo=null}
function soltaMira(desiste){SEG=false;if(!MIRA)return;if(desiste||!MIRA.c){cancelaMira();return}const c=MIRA.c;cpV=MIRA.cp0;MIRA=null;PL.alvo={livre:c};PL.bateu=false;PL.golpe=clamp(PL.golpe,.2,.5);PL.cd=.75;0}
const vMd=V();
function miraViva(dt){
 if(MIRA&&(estado!='jogo'||!ARMA||PL.bordo||PL.nada||morto||OBR))cancelaMira();
 if(SEG&&!MIRA&&estado=='jogo'&&ARMA&&!PL.bordo&&!PL.nada&&!morto&&!OBR&&PL.cd<=0&&PL.golpe<0)comecaMira();
 const v=!!MIRA,e=$('mira');if(e.hidden===v)e.hidden=!v;linM.visible=aneM.visible=v;if(!v)return;
 const O=cam.position,d=cam.getWorldDirection(vMd),t0=hypot(O.x-PL.x,O.z-PL.z)+.4,em=t=>[O.x+d.x*t,O.y+d.y*t,O.z+d.z*t],baixo=q=>q[1]<max(chaoEm(q[0],q[2],q[1]),ondaR(q[0],q[2]));let t=t0,fim=0;
 for(;t<80;t+=.5+t*.025)if(baixo(em(t))){let a=max(t0,t-(.5+t*.025)),b=t;for(let i=0;i<6;i++){const m=(a+b)/2;baixo(em(m))?b=m:a=m}fim=b;break}
 // gente ou bicho na frente do centro da tela
 let al=null,ta=fim||80;const L=d.x*d.x+d.z*d.z||1e-6,ve=(o,y,r,h)=>{const k=((o.x-O.x)*d.x+(o.z-O.z)*d.z)/L;if(k<t0||k>ta)return;const q=em(k);if(hypot(q[0]-o.x,q[2]-o.z)<r&&q[1]>y-.1&&q[1]<y+h&&hypot(o.x-PL.x,o.z-PL.z)<ARCO.alcance){ta=k;al=o}};
 for(const P of PAR.values())if(P.on&&P.g.visible)ve(P,P.g.position.y,.6,1.95);for(const b of BI.values())if(!b.cai)ve(b,b.y||0,b.f.r+.25,(b.f.ht||(b.p?1.8:1.1)*b.f.e)+.3);for(const a of GD.values())if(a.g.visible&&!meuG(a))ve(a,a.y,.62,.95);
 let c=em(al?ta:fim||80);const D=hypot(c[0]-PL.x,c[2]-PL.z);if(D>ARCO.alcance){const k=ARCO.alcance/D,x=PL.x+(c[0]-PL.x)*k,z=PL.z+(c[2]-PL.z)*k;c=[x,max(chaoEm(x,z),ondaR(x,z)),z]}
 if(D<1){const x=PL.x+sin(cy)*1.2,z=PL.z+cos(cy)*1.2;c=[x,chaoEm(x,z),z]}MIRA.c=c;
 const a=[PL.x,PL.y+1.35,PL.z],cs=ISL.filter(I=>I.pc.size&&hypot(PL.x-I.x,PL.z-I.z)<80),kf=paraVoo(a,c,alt,(u,q)=>cs.some(I=>cruzaParede(I.pc,u[0]-I.x,u[2]-I.z,q[0]-I.x,q[2]-I.z))),p=linM.geometry.attributes.position;
 for(let i=0;i<NPT;i++){const q=voo(a,c,kf*(.07+.93*i/NPT));p.setXYZ(i,q[0],q[1],q[2])}p.needsUpdate=true;linM.material.size=clamp(3.2+LH/300,4,7);
 const q=voo(a,c,kf),ok=al&&kf>.97,am=ok&&al.n!==undefined&&grNome(al.n),cor=ok?am?'#7cc4ff':'#ff4a30':kf<.97?'#c9c2b4':'#fff3cf',es=max(1,hypot(q[0]-O.x,q[2]-O.z)/11);linM.material.color.set(cor);aneM.material.color.set(cor);aneM.position.set(q[0],q[1]+(ok?0:.07),q[2]);if(ok||kf<.97)aneM.quaternion.copy(cam.quaternion);else aneM.rotation.set(-PI/2,0,0);aneM.scale.setScalar(es*(ok?1.7:1.15));
 const k=ok&&!am?'alvo':'';if(e.className!==k)e.className=k;PL.yaw+=dif(PL.yaw,atan2(c[0]-PL.x,c[2]-PL.z))*firme(16,dt)}
/* golpe(): ataca o inimigo mais perto. golpe(planta): corta ou minera aquela, e só o botão de ação chama assim */
const pertoA=a=>{const o=a.p||a.e||a.g;return hypot(o.x-PL.x,o.z-PL.z)<2.4};
function golpe(al){IR=null;if(OBR||estado!='jogo'||PL.bordo||PL.nada||PL.cd>0)return;const no=al&&al.idx!==undefined?al:null;if(ARMA&&!no){const a=al&&al.alvo?al.alvo:al&&al.f?{e:al}:miraArco();if(a){atira(a);return}}if(no&&semFer(no)){avisaFer(semFer(no));return}PL.cd=no?LIDA+.1:.54;PL.golpe=0;PL.lida=!!no;nGolpe++;PL.bateu=false;PL.alvo=no?{n:no}:al&&al.alvo&&pertoA(al.alvo)?al.alvo:escolhe();PL.tipo=tipoGolpe(PL.alvo);PL.pega=PL.mart=-1;PL.guarda=2.2;empunha(H,ferrDe(PL.tipo));if(PL.alvo){const o=PL.alvo.e||PL.alvo.p||PL.alvo.n||PL.alvo.g;PL.yaw=atan2(o.x-PL.x,o.z-PL.z)}if(!no)SOM.golpe(arma())}
function acerta(){const a=PL.alvo;if(!a||a.mira)return;if(a.livre){manda({a:'at',c:a.livre.map(r2)});return}if(a.arco){const{p,e,g}=a.arco;if(g){if(GD.has(g.id))manda({a:'ar',g:g.id});return}if(p?p.on:!e.cai)manda(p?{a:'ar',v:p.id}:{a:'ar',i:e.I.i,e:e.id});return}
 if(a.e){const e=a.e;if(e.cai||hypot(e.x-PL.x,e.z-PL.z)>e.f.r+3.6)return;manda({a:'e',i:e.I.i,e:e.id,w:arma()});e.dor=.22;SOM.acerto(alvoS(e),arma());solta(e.x,e.y+(e.f.mol?1.6:.9),e.z,'#fff1c9',7);colhi={x:e.x,y:e.y+(e.f.mol?1.4:.6),z:e.z,c:e.y+.1,t:performance.now()};return}
 if(a.g){const g=a.g;if(!GD.has(g.id)||hypot(g.x-PL.x,g.z-PL.z)>3.8)return;manda({a:'gb',id:g.id,w:arma()});SOM.acerto('carne',arma());feriuG(g,1);colhi={x:g.x,y:g.y+.5,z:g.z,c:g.y+.1,t:performance.now()};return}
 if(a.p){const P=a.p;if(hypot(P.x-PL.x,P.z-PL.z)>3.6)return;manda({a:'p',id:P.id,w:arma()});SOM.acerto('carne',arma());solta(P.x,P.y+1.2,P.z,'#fff1c9',7);return}
 const n=a.n;if(!n.vivo)return;manda({a:'b',i:n.I.i,n:n.idx});n.sac=.35;SOM[COLH[TIPOS[n.tipo].item]]();const X=n.x+(PL.x-n.x)*.35,Z=n.z+(PL.z-n.z)*.35,Y=n.y-n.I.sink;colhi={x:X,y:Y+.7,z:Z,c:Y+.12,t:performance.now()};lascas(n,X,Y,Z)}
// lascas de madeira com folhas caindo, faíscas na pedra, folhinhas no arbusto
const deMina=i=>i=='pedra'||i=='ferro'||i=='ouro'||i=='obsidiana';
function lascas(n,X,Y,Z){const i=TIPOS[n.tipo].item,k=n.s||1;if(i=='madeira'){solta(X,Y+1.1,Z,'#e2b87c',9,{s:.055,f:3.4,vy:2.6,q:Y+.08,v:1});if(n.tipo!='seca')solta(n.x+(n.tipo=='palma'?1.2*cos(n.ry):0),Y+4.6*k,n.z-(n.tipo=='palma'?1.2*sin(n.ry):0),n.tipo=='pinheiro'?'#ffffff':'#6fbb52',5,{e:1.8,f:.9,vy:-.2,g:-2.2,s:.07,v:1.7})}else if(deMina(i)){solta(X,Y+.6,Z,COR[n.tipo],8,{s:.07,f:3.6,vy:3,q:Y+.08,v:1});solta(X,Y+.65,Z,'#ffe9a0',7,{s:.03,f:5.5,vy:2.4,g:-7,v:.3})}else{soltaFolha(n.x,Y+.55*k,n.z,5,.55*k,1.5);solta(X,Y+.7,Z,'#f0303f',3,{s:.05,f:1.4,vy:2.4,g:-8,q:Y+.05})}}
/* flechas no ar: saem do arco, fazem uma curva leve e, se errarem, ficam espetadas um pouco */
const FLE=[];let gFle=junta(pFlecha()).scale(1.5,1.5,1.2);
// risco claro atrás da flecha, só enquanto ela voa: some em direção à cauda
const gRisco=(()=>{const g=new T.BufferGeometry(),p=[],c=[];for(const[x,y]of[[.03,0],[0,.03]]){p.push(-x,-y,-.3,x,y,-.3,0,0,-3);c.push(1,1,1,.6,1,1,1,.6,1,1,1,0)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4));return g})(),mRisco=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide});
function chegaFlecha(d){const P=PAR.get(d.q);if(P&&P.on){P.golpe=.36;P.tipo='arco';P.no=null;empunha(P.p,'fA');P.guarda=2.2}sonoro('solta',d.d[0],d.d[2],50);
 if(!gFle)gFle=junta([P(new T.CylinderGeometry(.013,.013,.78,5),'#d9bb82',[0,0,0],[PI/2,0,0]),P(new T.ConeGeometry(.034,.11,5),'#c6d2d9',[0,0,.43],[PI/2,0,0]),P(cub(.1,.006,.13),'#f0693f',[0,0,-.33]),P(cub(.006,.1,.13),'#fff2d8',[0,0,-.33])]);
 let f=FLE.find(f=>!f.on);if(!f){if(FLE.length>23)return;f={m:new T.Mesh(gFle,mS)};f.m.castShadow=true;S.add(f.m);FLE.push(f)}const a=d.d,b=d.p,D=hypot(b[0]-a[0],b[2]-a[2]);Object.assign(f,{on:true,a,b,t:0,T:max(.06,d.ms/1000),h:D*.035,v:d.v,e:d.e,fim:0,kf:d.k||1,n:d.n});f.m.visible=true;f.m.position.set(a[0],a[1],a[2])}
function acertouFlecha(d){const f=FLE.find(f=>f.on&&f.n===d.n),c=d.c;if(f){f.on=false;f.m.visible=false}solta(c[0],c[1],c[2],'#fff1c9',10,{f:2.4,s:.055});sonoro('crava',c[0],c[2],45)}
function flechas(dt){for(const f of FLE){if(!f.on)continue;if(!f.r)f.m.add(f.r=new T.Mesh(gRisco,mRisco));f.r.visible=!(f.fim>0);if(f.fim>0){if((f.fim-=dt)<=0){f.on=false;f.m.visible=false}continue}const{a,b,h}=f,em=k=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)+h*4*k*(1-k),lerp(a[2],b[2],k)];f.t+=dt;const k=min(f.kf,f.t/f.T),p=em(k),q=em(k+.03);f.m.position.set(...p);f.m.lookAt(q[0],q[1],q[2]);f.r.scale.z=min(1,.1+k*hypot(b[0]-a[0],b[2]-a[2])/3.4);if(k<f.kf)continue;
  if(f.n!==undefined){const y=max(chaoEm(p[0],p[2]),ondaR(p[0],p[2])-.2);f.m.position.y=p[1]>y+.5?p[1]:min(p[1],y+.25);f.fim=2.6;solta(p[0],f.m.position.y,p[2],'#d8c79a',5,{f:1.4,s:.06});continue}
  const o=f.v===undefined?BI.get(f.e):f.v===meuId?PL:PAR.get(f.v);if(o&&hypot(o.x-b[0],o.z-b[2])<(f.v===undefined?2.2:3.2)){f.on=false;f.m.visible=false;solta(b[0],b[1],b[2],'#fff1c9',8,{f:2.2,s:.05});if(f.v===undefined&&o.dor!==undefined)o.dor=.22;sonoro('crava',b[0],b[2],40)}
  else{const y=max(chaoEm(b[0],b[2]),ondaR(b[0],b[2])-.2);f.m.position.y=min(p[1],y+.25);f.fim=2.6;solta(b[0],y+.1,b[2],'#d8c79a',5,{f:1.4,s:.06})}}}
/* chegou do servidor: alguém bateu em uma planta ou pedra, ou ela cresceu de novo */
function natureN(d){
 const I=LUG[d.i],n=I&&I.nos[d.n];if(!n)return;const pt=hypot(PL.x-n.x,PL.z-n.z),t=TIPOS[n.tipo];n.hp=d.h;
 if(d.v){n.vivo=true;n.cai=0;n.po=0;n.tx=n.tz=0;n.nasce=.01;return}
 if(d.q!==meuId&&pt<70&&!doChaoP(n)){n.sac=.35;if(pt<45)sonoro(COLH[t.item],n.x,n.z,45);if(n.tipo!='arbusto')solta(n.x,n.y-I.sink+1,n.z,COR[n.tipo],7)}
 if(d.h>0)return;n.vivo=false;if(!doChaoP(n))ALTAS.includes(n.tipo)?sonoro('arvore',n.x,n.z,95):n.tipo=='arbusto'?0:sonoro('quebra',n.x,n.z,55);
 if(ALTAS.includes(n.tipo)&&pt<300){n.cai=.001;n.po=0;n.dir=d.y||0;if(n.tipo=='palma'&&pt<70)solta(n.x+1.2*cos(n.ry)*n.s,n.y-I.sink+5.3*n.s,n.z-1.2*sin(n.ry)*n.s,'#7d5230',5,{e:.7,f:1.2,vy:.4,s:.17*n.s,fixo:1,v:2.2,q:n.y-I.sink+.16})}else{n.murcha=.28;n.sac=0;n.tx=n.tz=0;if(pt>=70){n.murcha=0;n.k=0;poe(n)}if(pt<70)doChaoP(n)?solta(n.x,n.y-I.sink+.15,n.z,COR[n.tipo],4,{s:.05,f:1.6}):n.tipo=='arbusto'?soltaFolha(n.x,n.y-I.sink+.5*n.s,n.z,pt<30?13:5,.8*n.s,2):solta(n.x,n.y-I.sink+.5,n.z,COR[n.tipo],16,{s:.15,f:4})}}
const MORTE={pirata:'Um pirata derrubou você.',capitao:'O capitão pirata derrubou você.',caranguejo:'Um caranguejo gigante derrubou você.',gelado:'Um caranguejo de gelo derrubou você.',brasa:'Um caranguejo de brasa derrubou você.',rei:'O rei caranguejo venceu a luta.',tubarao:'Um tubarão pegou você no mar aberto.',lobo:'Os lobos pegaram você.',colosso:'O colosso esmagou você.',fantasma:'Um pirata fantasma derrubou você.',almirante:'O almirante fantasma derrubou você.',urso:'O urso polar derrubou você.',cobra:'Uma cobra derrubou você.',veneno:'O veneno da cobra venceu. Coma uma fruta para cortar.',polvo:'O polvo gigante esmagou você.',lava:'A lava do Vulcão Negro queimou você.',sede:'A sede venceu.',fome:'A fome venceu.'};
function machuca(d,h){if(morto||estado=='inicio'||estado=='caiu')return;J.hp=h===undefined?max(1,J.hp-d):h;PL.dor=1;tremor=calmo?0:.3;SOM.dano(fem);if(d>1.5){const a=cy+PI;impacto(PL.x+sin(a)*.3,PL.y+1.2,PL.z+cos(a)*.3,.8,1)}if(CXA&&estado=='base')abre(null)}
let perdida=null;
function morre(porque){SOM.morte(fem);morto=true;const t=carga();J.hp=maxV();J.fome=max(J.fome,60);J.sede=max(J.sede,60);PL.golpe=-1;if(t)perdida={x:PL.x,z:PL.z,mar:marN,ate:Date.now()+295e3};
 janela('Você não voltou',porque+(t?' Sua mochila ficou no lugar por 5 minutos:':' Sua mochila estava vazia.'),itensHTML(J.inv),'Acordar na sua ilha')}
function casa(){if(!MINHA)return;Object.assign(PL,{x:MINHA.x,z:MINHA.z+2.5,vy:0,vel:0,yaw:PI,bordo:false,nada:false,fundo:0,golpe:-1});PL.y=chaoEm(PL.x,PL.z);if(VAGA)Object.assign(B,VAGA,{v:0});cy=PI}
const naNeblina=()=>PL.bordo&&hypot(PL.x,PL.z)>NEBLINA-12;let passando=0;
function atravessa(){if(passando>0)return;passando=2.5;$('nebla').classList.add('on');SOM.nevoa();setTimeout(()=>manda({a:'f'}),650)}
/* o que dá para fazer aqui: junta tudo que está ao alcance e fica com o mais perto. i: ícone, r: nome curto do botão, p: onde está; f: 0 é só um recado */
const CORTE={madeira:['Cortar','machado'],pedra:['Minerar','picareta'],ferro:['Minerar','picareta'],ouro:['Minerar','picareta'],obsidiana:['Minerar','picareta'],fibra:['Colher','fibra']};
// a: a que distância o personagem para para usar. longe: procura também o que está mais distante (para o clique)
function acoes(longe){
 const L=[],d=(x,z)=>hypot(PL.x-x,PL.z-z),poe=(q,max,o)=>{if(q<=(longe||max)){o.q=o.f?q:q+50;L.push(o)}};
 const bolsas=()=>{for(const b of BOL.values()){if(d(b.x,b.z)>(longe||3.6)||abs(altoB(b)-PL.y)>2.6)continue;const l=b.it?KS.filter(k=>b.it[k]>0):0;poe(d(b.x,b.z),3.6,{t:l?'Pegar '+doChao(b.it):'Pegar a mochila de '+b.n,r:'Pegar',i:l?l.length==1?l[0]:'mao':'mochila',a:1,p:{x:b.x,y:altoB(b)+.4,z:b.z},f:()=>manda({a:'m',id:b.id})})}};
 if(PL.tor&&PL.ta>2.2){bolsas();return L}   // dentro do farol, longe do chão: só o que caiu ali
 if(!longe&&VAGA&&!pronta()){const q=max(0,d(VAGA.x,VAGA.z)-3.2);if(q<3.3)poe(q,9,J.troncos<TRONCOS?tem('madeira')?{t:`Colocar troncos (${J.troncos} de ${TRONCOS})`,r:'Colocar',i:'madeira',f:()=>{manda({a:'t'});SOM.madeira();solta(VAGA.x,.5,VAGA.z,'#ffffff',10,{e:2.5})}}:{t:'Falta madeira para a jangada',f:0}:tem('fibra')>=AMARRA?{t:`Amarrar com ${AMARRA} fibras`,r:'Amarrar',i:'fibra',f:()=>{manda({a:'a'});SOM.obra();solta(VAGA.x,.6,VAGA.z,'#e8d6a0',24,{e:3})}}:{t:`Faltam fibras para amarrar (${tem('fibra')} de ${AMARRA})`,f:0})}
 // na jangada: remar (só na própria), baú, corda na vela. Puxando um animal, primeiro se prende a corda
 const lev=levando(),J0=naMinha()?{id:meuId,r:jg.g,v:J.feitos.vela,c:J.feitos.casco}:CAR?{id:CAR.P.id,r:CAR.P.r,v:CAR.P.vela&1,c:CAR.P.vela&2}:null;
 if(J0){const em=(u,w)=>doJan(J0.r.position,J0.r.rotation.y,u*J0.r.scale.x,w*J0.r.scale.x),y=J0.r.position.y+.6,la=(u,w)=>()=>(J0.id===meuId?naMinha():CAR&&CAR.P.id===J0.id)?em(u,w):null;
  if(lev){if(lev.jan===J0.id)poe(.05,9,J0.v?{t:'Prender a corda na vela',r:'Prender',i:'corda',f:()=>{manda({a:'gm'});SOM.madeira()}}:{t:'Precisa da vela para prender a corda',f:0})}
  else if(J0.id===meuId){const[x,z]=em(0,-1.38);poe(d(x,z)*.8,9,{t:'Remar',r:'Remar',i:'vela',a:.35,p:{x,y,z,em:la(0,-1.38)},f:pegaRemo})}
  if(J0.c&&!lev&&(J0.id===meuId||grNome(CAR.P.n))){const[x,z]=em(BAUP[0]-.75,BAUP[2]),[X,Z]=em(BAUP[0],BAUP[2]);poe(d(x,z),2.4,{t:'Abrir o baú da jangada',r:'Abrir',i:'bau',a:.6,p:{x:X,y,z:Z,em:la(BAUP[0],BAUP[2])},f:()=>{manda({a:'wj'})}})}}

 if(!longe&&!J0&&!lev&&MINHA&&MINHA.cv>1&&noDeque(MINHA.m,MINHA.cv,PL.x-MINHA.x,PL.z-MINHA.z,.4)){
  if(MINHA.bau&&carga())poe(1.1,9,{t:'Guardar tudo no baú',r:'Guardar',i:'bau',f:()=>{SOM.fechaBau();manda({a:'g'});aviso('Guardado no baú','',1500)}});
  if(MINHA.cv>2&&pronta()&&VAGA&&hypot(B.x-VAGA.x,B.z-VAGA.z)>16)poe(1,9,{t:'Trazer a jangada',r:'Trazer',i:'vela',f:()=>{manda({a:'tj'});SOM.madeira()}})}
 if(!J0&&pronta()&&!longe){if(!lev&&MINHA&&NIVEIS.some(k=>!J.feitos[k])&&abs(PL.x-MINHA.x)<MINHA.m.pier.w+.5&&abs(PL.z-MINHA.z-MINHA.m.pier.z0-1.5)<4&&hypot(B.x-MINHA.x,B.z-MINHA.z-MINHA.m.pier.z0)<12)poe(1.2,9,{t:'Melhorar a jangada',r:'Melhorar',i:'martelo',f:()=>{abreMesa(1);SOM.madeira()}});
  poe(max(0,d(B.x,B.z)-2.6*jg.g.scale.x),2.6,{t:'Pule na jangada para remar',f:0})}
 for(const a of GD.values()){const q=d(a.x,a.z);if(q>(longe||4.2)||a.jp)continue;const g=GADO[a.k],p={x:a.x,y:a.y+.5,z:a.z,em:()=>{const b=GD.get(a.id);return b?[b.x,b.z]:null}},nm=g.o+' '+g.n;if(a.fi||(a.mas?!J0||a.jan!==J0.id:a.dn===2))continue;
  if(a.lt>0)poe(q+.2,4.2,{t:`Pegar ${g.da} (${a.lt} de comida)`,r:'Pegar',i:'fruta',a:1.6,p,f:()=>{if(cheia())return;manda({a:'gl',id:a.id})}});
  else if(!lev)poe(q+(a.dn?1.4:.2)+(a.mas?.6:0),J.feitos.corda?4.2:2.6,J.feitos.corda?{t:(a.mas?'Pegar a corda d':'Amarrar ')+nm,r:a.mas?'Soltar':'Amarrar',i:'corda',a:2.4,p,f:()=>{manda({a:'gp',id:a.id});SOM.pega()}}:{t:'Faça uma corda para levar '+nm,f:0,falta:'Precisa de uma corda',b:'Faça em Criar, aba Equipar.',r:'Amarrar',i:'corda'})}
 // no cercado: colher de todos de uma vez
 if(!longe&&!lev&&MINHA&&MINHA.nc&&noObjeto('cercado',MINHA.lg.cercado,MINHA.nc,PL.x-MINHA.x,PL.z-MINHA.z,1.3)){let n=0;for(const a of GD.values())if(a.dn===1&&!a.jp&&!a.mas)n+=a.lt;if(n)poe(.15,9,{t:`Colher tudo (${n} de comida)`,r:'Colher',i:'fruta',f:()=>{if(cheia())return;manda({a:'gt'});SOM.pega()}})}
 if(!longe&&!J0&&!lev&&MINHA&&(MINHA.qb.length||MINHA.cq&&MINHA.cqs||Object.keys(MINHA.dn).length)&&!(NAV.get(MINHA.i)?.f<4&&NAV.get(MINHA.i).f>1)){let q=3.6,b=null;for(const k of[...Object.keys(MINHA.dn).map(k=>MINHA.pc.get(k)),...MINHA.qb]){if(!k)continue;const[t,i,j,r,y]=k,x=MINHA.x+i*3+(naBorda(t)&&r?0:1.5),z=MINHA.z+j*3+(naBorda(t)&&!r?0:1.5),e=d(x,z);if(e<q&&abs(y-PL.y)<3.4){q=e;b={x,y:y+1,z}}}
  if(MINHA.cq&&MINHA.nc){const L=MINHA.lg.cercado,C=CERCA[MINHA.nc],[u,w]=praFarol(L,PL.x-MINHA.x,PL.z-MINHA.z),U=clamp(u,-C.l,C.l),V_=clamp(w,-C.t,C.f);MINHA.cq.forEach((h,s)=>{if(h>=100)return;const[x,z]=doFarol(L,...(s==0?[U,C.f]:s==1?[C.l,V_]:s==2?[U,-C.t]:[-C.l,V_])),X=MINHA.x+x,Z=MINHA.z+z,e=d(X,Z);if(e<q){q=e;b={x:X,y:chaoEm(X,Z)+.7,z:Z}}})}
  if(b){const so=!MINHA.qb.length&&!Object.keys(MINHA.dn).length,c=conserto(MINHA.dn,MINHA.qb,MINHA.cq,MINHA.nc);poe(q*.4+.7,9,{t:`Consertar ${so?'o cercado':'a casa'+(MINHA.cq?' e o cercado':'')} (${KS.filter(k=>c[k]).map(k=>nomeN(k,c[k])).join(', ')})`,r:'Consertar',i:'martelo',a:2.2,p:b,f:()=>{manda({a:'cs'});SOM.madeira()}})}}
 if(!longe&&J.feitos.cantil&&!(J.agua>=GOLES)&&naBeira())poe(2.2,9,{t:'Encher o cantil',r:'Encher',i:'cantil',f:encheCantil});
 if(lev&&!J0)poe(2.3,9,{t:'Soltar '+GADO[lev.k].o+' '+GADO[lev.k].n,r:'Soltar',i:'corda',f:()=>{manda({a:'gs'});SOM.pega()}});
 bolsas();
 for(const I of ISL){if(hypot(PL.x-I.x,PL.z-I.z)>I.m.r*1.9)continue;
  for(const n of I.nos)if(n.vivo&&doChaoP(n)){const q=d(n.x,n.z);if(q<(longe||2.8))poe(q*.8,2.8,pegaNo(n))}
  for(const c of I.cxs)if(!c.ab&&d(c.x,c.z)<(longe||3.8)&&alt(c.x,c.z)>-1.2)poe(d(c.x,c.z),3.8,{t:'Abrir caixa',r:'Abrir',i:'bau',a:1.2,p:{x:c.x,y:alt(c.x,c.z)+.5,z:c.z},f:()=>{manda({a:'c',i:I.i,c:c.i});SOM.abre();solta(c.x,alt(c.x,c.z)+.9,c.z,'#ffd35c',14,{vy:4})}});
  if(I===MINHA){if(I.bau)poe(d(I.bau.x,I.bau.z),4.2,{t:'Abrir o baú',r:'Abrir',i:'bau',a:1.4,p:pBau(-1.3),f:()=>{pintaBau();abre('base');SOM.bau()}});}
  else if(I.d&&I.bau&&!arromba){const q=I.d,n=q.c?'Ilha de iniciante: protegida':q.s>0?'Protegida pelo escudo':J.xp<INICIANTE?`Saques a partir de ${INICIANTE} de experiência`:'';poe(d(I.bau.x,I.bau.z),4,n?{t:n,f:0,falta:n,b:'',r:'Arrombar',i:'cadeado'}:{t:'Arrombar o baú',r:'Arrombar',i:'cadeado',a:1.6,p:{x:I.bau.x,y:I.bau.y+.7,z:I.bau.z},f:()=>{if(cheia())return;manda({a:'x',i:I.i})}})}
  if(I.f&16)poe(d(I.x+I.lg.mesa[0],I.z+I.lg.mesa[1]),4.2,{t:'Usar a bancada',r:'Usar',i:'martelo',a:1.6,p:{x:I.x+I.lg.mesa[0],y:I.lg.mesa[3]+.9,z:I.z+I.lg.mesa[1]},f:()=>{abreMesa(0);SOM.madeira()}});
  if(I.f&1&&(J.inv.carne||ASSO)){const l=I.lg.fogueira,q=d(I.x+l[0],I.z+l[1]);poe(max(0,q-1),2.9,ASSO?{t:`Assando: ${ASSO.n==1?'falta 1':'faltam '+ASSO.n}`,r:'Parar',i:'assada',f:()=>manda({a:'as'})}:{t:`Assar ${nomeN('carne',J.inv.carne)}`,r:'Assar',i:'carne',a:1.9,p:{x:I.x+l[0],y:l[3]+.9,z:I.z+l[1]},f:()=>{manda({a:'as'});SOM.chia()}})}
  if(I.f&4)poe(d(I.x+I.lg.chuva[0],I.z+I.lg.chuva[1]),4.2,{t:'Beber água',r:'Beber',i:'sede',a:1.8,p:{x:I.x+I.lg.chuva[0],y:I.lg.chuva[3]+1,z:I.z+I.lg.chuva[1]},f:()=>{manda({a:'ag'});SOM.agua()}})}
 return L}
const pegaNo=n=>({t:'Pegar '+TIPOS[n.tipo].item,r:'Pegar',i:TIPOS[n.tipo].item,a:1,no:n,p:{x:n.x,y:n.y-n.I.sink+.2,z:n.z},f:()=>{manda({a:'b',i:n.I.i,n:n.idx});SOM.pega()}}),acaoPlanta=n=>{if(doChaoP(n))return pegaNo(n);const fa=semFer(n),[r,i]=CORTE[TIPOS[n.tipo].item];if(fa)return{t:fa,f:0,falta:fa,r,i};return{t:'',r,i,rep:n,a:n.tipo=='arbusto'?1:n.r*.85+.75,p:{x:n.x,y:n.y-n.I.sink+1.2,z:n.z},f:()=>{PL.yaw=atan2(n.x-PL.x,n.z-PL.z);golpe(n)}}};
function opcoes(){
 if(PL.bordo){if(naNeblina())return{t:MINHA?'Atravessar a neblina':'Voltar ao seu mar',r:'Entrar',i:'nuvem',f:atravessa};return{t:'Largar o remo',r:'Levantar',i:'mao',f:levanta}}
 let m=null;for(const o of acoes())if(!m||o.q<m.q)m=o;
 // árvore, pedra ou arbusto só quando não há mais nada para usar por perto
 if((!m||!m.f)&&!PL.nada&&!(PL.tor&&PL.ta>2.2)){let n=null,q=3.2;const I=ISL.find(I=>hypot(PL.x-I.x,PL.z-I.z)<I.m.r*1.8);if(I)for(const v of I.nos)if(v.vivo&&!doChaoP(v)){const e=hypot(PL.x-v.x,PL.z-v.z);if(e<q){q=e;n=v}}if(n)return acaoPlanta(n)}
 return m}
const doChao=it=>{const l=KS.filter(k=>it[k]>0);return l.length==1?nomeN(l[0],it[l[0]]):'os itens do chão'};
const cheia=()=>{if(!lotada())return false;aviso('Mochila cheia','Volte e guarde o que já achou.',1800);return true};
// pegar e largar o remo, sem sair do lugar: quem larga fica em pé no convés, e a jangada desliza até parar
let desv=[0,0,0];   // a câmera desliza até o novo centro em vez de pular
function pegaRemo(){desv=[PL.x-B.x,PL.y-B.y-.15,PL.z-B.z];PL.bordo=true;PL.nada=false;CAR=null;olhou=0;SOM.madeira();cDz=max(cDz,8)}
function levanta(){PL.bordo=false;const[x,z]=doJan(B,B.yaw,0,-1.38*jg.g.scale.x);Object.assign(PL,{x,z,y:B.y+CV[2]*jg.g.scale.x+.02,yaw:B.yaw,vy:0,vel:0,nada:false,chao:true});desv=[B.x-x,B.y+.15-PL.y,B.z-z];SOM.madeira()}
const naMinha=()=>{if(PL.bordo||PL.nada||morto||!pronta()||PL.y<B.y-.2||PL.y>B.y+3.4)return false;const[u,w]=naJan(B,B.yaw,PL.x,PL.z);const k=jg.g.scale.x;return abs(u)<CV[0]*k&&abs(w)<CV[1]*k};
function usa(o=opcoes()){if(estado!='jogo'||!o||!o.f)return;if(o.p&&!PL.bordo){if(!segueP(o.p))return;if(hypot(o.p.x-PL.x,o.p.z-PL.z)>o.a+.2){irAte(o.p,o.a,()=>executa(o));return}}IR=null;executa(o)}
function executa(o){if(o.p&&!PL.bordo)PL.yaw=atan2(o.p.x-PL.x,o.p.z-PL.z);if(!PL.bordo&&!PL.nada&&/^(Pegar|Abrir|Colocar|Amarrar|Beber)/.test(o.t)){PL.pega=/baú/.test(o.t)?-1:0;PL.tp=/^Abrir/.test(o.t)?'tampa':'chao';PL.golpe=PL.mart=-1;PL.guarda=.9;empunha(H,null);const L=(o.no?[[o.no.x,o.no.z]]:[...BOL.values()].map(b=>[b.x,b.z]).concat(ISL.flatMap(I=>I.cxs.map(c=>[c.x,c.z])))).map(([x,z])=>[hypot(x-PL.x,z-PL.z),x,z]).sort((a,b)=>a[0]-b[0])[0];PL.pegaEm=null;if(L&&L[0]<3){PL.pegaEm={x:L[1],z:L[2]};PL.yaw=atan2(L[1]-PL.x,L[2]-PL.z);{const h=chaoEm(L[1],L[2],PL.y+.3,PL.y+.3);colhi={x:L[1],y:h+.7,z:L[2],c:h+.1,t:performance.now()}}}}o.f()}
let arromba=null;
function poeArromba(ms){arromba=ms?{ini:performance.now(),ms}:null;const e=$('arr');e.hidden=!ms;if(ms){const b=e.querySelector('i i');b.style.transition='none';b.style.width='0';b.offsetWidth;b.style.transition=`width ${ms}ms linear`;b.style.width='100%';SOM.madeira()}}

/* ───────── construir: a peça transparente gruda na grade; verde pode, vermelho não pode e a barra diz por quê ───────── */
let OBR=null,tOb=0,ultOb='';const OBS=[['p','piso','Piso'],['w','parede','Parede'],['d','porta','Porta'],['j','janela','Janela'],['t','telhado','Telhado'],['bau','bau','Baú'],['x','lixo','Remover']],GF={};
const mFan=new T.MeshBasicMaterial({color:'#7dff9a',transparent:true,opacity:.55,depthWrite:false,fog:false}),fanO=new T.Mesh(gB,mFan);fanO.visible=false;fanO.renderOrder=7;S.add(fanO);
const RETO={x0:-CEL*40,N:80,H:new Float32Array(6400)};
const fanGeo=(t,r)=>GF[t+r]||(GF[t+r]=t=='farol'&&r>1?(()=>{const g=new T.Group(),l=[torre(r,0).fora,baseTorre(r,.5,0)].map(q=>new T.Mesh(q));g.add(...l);return solda(g,l,mS).geometry})():t=='farol'?PECA.farol:t=='cercado'?fazCerca(RETO,[0,0,0],r||1):t=='bau'?gB.clone().scale(1.12,1.12,1.12):t=='mesa'?PECA.mesa.clone().translate(-BANCO,0,0):t=='fogueira'||t=='chuva'?PECA[t]:t=='t'?telhaGeo([['t',0,0,0,0]]):larGeo([[t,0,0,r,0]],null)),rv=V();
// ponto do chão embaixo do cursor ou do dedo
function pontoEm(x,y){rv.set(x/LW*2-1,1-y/LH*2,.5).unproject(cam).sub(cam.position).normalize();const c=cam.position;for(let t=1.5;t<46;t+=.35){const X=c.x+rv.x*t,Z=c.z+rv.z*t;if(c.y+rv.y*t<=chaoEm(X,Z,c.y+rv.y*t))return[X,Z]}return null}
const noMolde=(x,y)=>{if(!fanO.visible)return false;const g=fanO.geometry;if(!g.boundingSphere)g.computeBoundingSphere();pj.copy(g.boundingSphere.center).add(fanO.position).project(cam);return pj.z<1&&hypot((pj.x*.5+.5)*LW-x,(-pj.y*.5+.5)*LH-y)<90};
function abreObra(t='p',nova=null){if(estado!='jogo'||!MINHA)return;if(PL.bordo||ilhaEm(PL.x,PL.z)!==MINHA){aviso('Construa na sua ilha','',1800);return}IR=null;OBR={t,r:0,al:null,at:null,nova,nv:NIVO[nova]?.[1]||nvDe(t,MINHA.f)||1};ultOb='';hud.classList.add('obra');$('obP').innerHTML=OBS.map(([k,i,n],q)=>`<button class="sl" data-o="${k}" tabindex="-1" aria-label="${n}"><u>${q+1}</u>${ico(i)}<small>${n}</small></button>`).join('');miraObra()}
// ao fechar, os botões do jogo voltam para o mesmo lugar da tela: o resto do toque que colocou a peça não pode acertar um deles
let tFO=-1e4;addEventListener('click',e=>{if(performance.now()-tFO<450){e.stopPropagation();e.preventDefault()}},true);
function fechaObra(){if(!OBR)return;OBR=null;tFO=performance.now();hud.classList.remove('obra');fanO.visible=false}
const faltamTxt=c=>{const l=Object.entries(c).filter(([k,n])=>tem(k)<n);return(l.length>1||l[0]&&l[0][1]-tem(l[0][0])>1?'Faltam ':'Falta ')+faltaDe(c)};
const emLista=l=>l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:l[0]||'',faltaDe=c=>emLista(Object.entries(c).filter(([k,n])=>tem(k)<n).map(([k,n])=>nomeN(k,n-tem(k))));
// até onde vai a linha de A a B (contados da ilha) antes de bater em uma parede: apontar para a parede é apontar para o pé dela, do lado de cá. de: ignora o que está mais perto que isso
function ateParede(I,A,B,de=0){let m=1;for(const[t,i,j,r,y]of I.pl){if(!naBorda(t))continue;const a=i*3,b=j*3,p=r?A[0]-a:A[2]-b,q=r?B[0]-a:B[2]-b;if(p*q>=0)continue;const s=p/(p-q),h=A[1]+(B[1]-A[1])*s,u=r?A[2]+(B[2]-A[2])*s-b:A[0]+(B[0]-A[0])*s-a;if(s<de||s>m||u<0||u>3||h<y-.3||h>y+2.7)continue;m=s}
 if(m<1)m=max(0,m-.3/(hypot(B[0]-A[0],B[2]-A[2])||1));return[A[0]+(B[0]-A[0])*m,A[2]+(B[2]-A[2])*m]}
function miraObra(){
 const I=MINHA,o=OBR,mouse=!document.body.classList.contains('toque');if(!o||!I)return;let p=mouse?pontoEm(rato.x,rato.y):o.al;const doDedo=!p,t0=o.t,ob=TAMO[t0];const lo=t0=='farol'?FAROL[o.nv].l+3:t0=='cercado'?CERCA[o.nv].f+2:3.4;if(!p)p=[PL.x+sin(cy)*lo,PL.z+cos(cy)*lo];if(ob&&I.pl.length){const c=doDedo?{x:PL.x,y:PL.y+1,z:PL.z}:cam.position,y=doDedo?PL.y+1:chaoEm(p[0],p[1]),q=ateParede(I,[c.x-I.x,c.y,c.z-I.z],[p[0]-I.x,y,p[1]-I.z],doDedo?0:hypot(c.x-PL.x,c.z-PL.z)/(hypot(c.x-p[0],c.z-p[1])||1)-.06);p=[q[0]+I.x,q[1]+I.z]}let x=p[0]-PL.x,z=p[1]-PL.z;const h=hypot(x,z);if(h>12){x*=12/h;z*=12/h}x+=PL.x-I.x;z+=PL.z-I.z;
 const viva=n=>!!(I.nos[n]&&I.nos[n].vivo),bau=I.bau&&[I.bau.x-I.x,I.bau.z-I.z,I.bauG.rotation.y],i=floor(x/3),j=floor(z/3),t=o.t;let a=null,custo=null;
 if(t=='x'){let m=1.5;for(const q of I.pl){const d=naBorda(q[0])?ateBorda(x,z,q[1],q[2],q[3]):q[1]==i&&q[2]==j?q[0]=='t'?.7:.9:9;if(d<m){m=d;a={t:q[0],i:q[1],j:q[2],r:q[3],y:q[4]}}}if(!a)a={t:'p',i,j,r:0,e:'Aponte para uma peça da casa'}}
 else if(ob){const e=ob.solta?null:encosta(I.pc,x,z,o.r,atan2(PL.x-I.x-x,PL.z-I.z-z),ob),l0=t=='farol'&&I.f&8?I.lg.farol:t=='cercado'&&I.nc?I.lg.cercado:null,ry=e?e.ry:(t=='bau'?BAU[2]:l0?l0[2]:t=='cercado'?round(atan2(PL.x-I.x-x,PL.z-I.z-z)/(PI/2))*PI/2:0)+o.r*PI/4;[x,z]=l0&&o.nova&&hypot(x-l0[0],z-l0[1])<4.5?l0:e?[e.x,e.z]:[round(x*4)/4,round(z*4)/4];a={t,x,z,ry,par:e&&e.par,...lugarMovel(I.m,I.pc,viva,t,x,z,ry,presentes(I.d&&I.d.mv,I.f),bau,o.nv)};if(t=='farol'&&!a.e&&hypot(PL.x-I.x-x,PL.z-I.z-z)<FAROL[o.nv].q+.5)a.e='Chegue um pouco para trás';custo=o.nova?OBRAS[o.nova].c:t!='bau'||I.bau?null:DEVOLVE_BAU}
 else if(naBorda(t)){let m=1e9;for(const[u,v,r]of bordasDe(i,j)){const q=podePor(I.m,I.pc,viva,bau,t,u,v,r,presentes(I.d&&I.d.mv,I.f)),d=ateBorda(x,z,u,v,r)+(q.e?1.2:0);if(d<m){m=d;a={t,i:u,j:v,r,...q}}}custo=PECAS[t].c}
 else{a={t,i,j,r:0,...podePor(I.m,I.pc,viva,bau,t,i,j,0,presentes(I.d&&I.d.mv,I.f))};custo=PECAS[t].c}
 if(!a.e&&custo&&!paga(custo))a.e=faltamTxt(custo);o.at=a;
 fanO.geometry=fanGeo(a.t,a.t=='farol'||a.t=='cercado'?o.nv:ob?0:a.r);fanO.visible=!(t=='x'&&a.e);mFan.color.set(t=='x'||a.e?'#ff5a3c':'#7dff9a');const X=I.x+(ob?a.x:a.i*3),Z=I.z+(ob?a.z:a.j*3);fanO.position.set(X,a.y??max(altM(I.m,x,z),pisoDe(I.pc,x,z)??-99)+.35,Z);fanO.rotation.y=ob?a.ry:0;fanO.scale.setScalar(t=='x'?1.03:1);
 const n=o.nova?OBRAS[o.nova].n:ob?ob.n:OBS.find(q=>q[0]==t)[2],txt=a.e||(t=='x'?'Remover '+PECAS[a.t].n.toLowerCase()+': o material volta':n+(custo?': '+emLista(Object.entries(custo).map(([k,q])=>nomeN(k,q))):a.par?(t=='mesa'?' encostada na parede':' encostado na parede'):': escolha o lugar')),ch=t+txt+!!a.e;
 if(ch!==ultOb){ultOb=ch;$('obT').textContent=txt;$('obT').classList.toggle('nao',!!a.e);$('obOk').classList.toggle('nao',!!a.e);$('obOk').innerHTML=ico(t=='x'?'lixo':'certo')+`<span>${t=='x'?'Remover':'Colocar'}</span>`;$('obG').hidden=!ob||t=='fogueira';for(const b of $('obP').children)b.classList.toggle('usa',b.dataset.o==t)}}
function obraViva(dt){if(!OBR)return;if(PL.bordo||PL.nada||area!==MINHA){fechaObra();return}if(hypot(joy.x,joy.y)>.25)OBR.al=null;if((tOb-=dt)<=0){tOb=.07;miraObra()}}
function colocaObra(){if(!OBR)return;miraObra();const a=OBR.at,I=MINHA;if(!a||a.e){SOM.erro();return}const bau=!!TAMO[a.t],X=I.x+(bau?a.x:(a.i+.5)*3),Z=I.z+(bau?a.z:(a.j+.5)*3);PL.yaw=atan2(X-PL.x,Z-PL.z);
 if(bau){manda({a:OBR.nova?'o':a.t=='bau'?'bm':'mo',k:OBR.nova||a.t,x:a.x,z:a.z,r:r2(a.ry)});SOM.madeira();fechaObra();PL.pega=0;PL.tp='chao';PL.pegaEm=null;PL.guarda=.9;empunha(H,null)}else{manda({a:OBR.t=='x'?'cr':'cb',t:a.t,i:a.i,j:a.j,r:a.r});OBR.t=='x'?SOM.desfaz():SOM.obra();martela()}solta(X,(a.y||0)+.4,Z,'#e8d6a0',14,{e:2,f:2.4})}
function teclaObra(k){if(/^Digit[1-7]$/.test(k)){OBR.t=OBS[k[5]-1][0];miraObra()}else if(k=='KeyR')OBR.r=(OBR.r+1)%8;else if(k=='KeyE'||k=='Enter'||k=='KeyF')colocaObra();else if(k=='KeyB'||k=='Escape')fechaObra();else return false;return true}
$('obP').addEventListener('click',e=>{const b=e.target.closest('.sl');if(b&&OBR){OBR.t=b.dataset.o;miraObra()}});
for(const[k,f]of[['obOk',colocaObra],['obG',()=>{if(OBR)OBR.r=(OBR.r+1)%8;miraObra()}],['obX',fechaObra],['obA',()=>abreObra()],['fazB',abreCriacao]])$(k).onpointerdown=e=>{e.preventDefault();f()};

/* ───────── objetivo ───────── */
const perto=t=>{let m=null,d=1e9;if(MINHA)for(const n of MINHA.nos)if(n.vivo&&n.tipo==t){const q=hypot(n.x-PL.x,n.z-PL.z);if(q<d){d=q;m=n}}return m&&{x:m.x,y:m.y+2.2,z:m.z}};
const pBau=(q=0)=>MINHA&&MINHA.bau?{x:MINHA.bau.x,y:MINHA.bau.y+2+q,z:MINHA.bau.z}:null,pMesa=(q=0)=>MINHA&&{x:MINHA.x+MINHA.lg.mesa[0],y:MINHA.lg.mesa[3]+2+q,z:MINHA.z+MINHA.lg.mesa[1]},pB=()=>({x:B.x,y:2.4,z:B.z}),pI=I=>I?{x:I.x,y:min(I.m.topo,9)+3-I.sink,z:I.z}:null;
const borda=()=>{const r=hypot(PL.x,PL.z)||1;return{x:PL.x/r*NEBLINA,y:3,z:PL.z/r*NEBLINA}};
/* tutorial leve: enquanto não houver ferramentas, bancada, baú e cantil, a missão diz o próximo passo e aponta onde está. O quarto valor acende o botão Criar */
function comeco(){
 const f=J.feitos;if(!MINHA||PL.bordo||f.machado&&f.picareta&&f.mesa&&MINHA.bau&&(f.cantil||pronta())&&(J.agua!==-1||pronta())||ilhaEm(PL.x,PL.z)!==MINHA)return null;
 const dedo=document.body.classList.contains('toque'),como=dedo?'Chegue perto e toque em Pegar':'Chegue perto e aperte E',criar=dedo?'Toque no botão Criar':'Aperte C para abrir Criar',no=t=>{const p=perto(t);if(p)p.y-=1.5;return p},n=tem;
 const onde=i=>i=='madeira'?f.machado?['Corte palmeiras com o machado',perto('palma')]:['Tem gravetos no chão',no('graveto')||perto('palma')]:i=='pedra'?f.picareta?['Quebre as pedras grandes',perto('rocha')||no('pedrinha')]:['Tem pedras no chão',no('pedrinha')]:i=='coco'?['Derrube uma palmeira',perto('palma')]:['Arranque um arbusto',perto('arbusto')];
 const passo=(c,fazer,para,mesa,k)=>{if(paga(c))return mesa?[fazer,naBancada()?criar:'Vá até a bancada',naBancada()?null:pMesa(),naBancada(),k]:[fazer,criar,null,1,k];const i=Object.keys(c).find(k=>n(k)<c[k]),[d,p]=onde(i);return['Faltam itens para '+para,faltamTxt(c)+'. '+d,p]};
 if(!f.machado){if(n('madeira')<6)return['Pegue gravetos no chão',n('madeira')+' de 6. '+como,no('graveto')];if(n('pedra')<5)return['Pegue pedras no chão',n('pedra')+' de 5. '+como,no('pedrinha')];if(n('fruta')<3&&J.fome<99)return['Colha bagas nos arbustos',n('fruta')+' de 3. Elas matam a fome',perto('arbusto')];return passo(OBRAS.machado.c,'Faça um machado','o machado',0,'machado')}
 if(!f.picareta)return passo(OBRAS.picareta.c,'Faça uma picareta','a picareta',0,'picareta');
 if(!f.mesa)return passo(OBRAS.mesa.c,'Monte a bancada','a bancada',0,'mesa');
 if(!MINHA.bau)return passo(DEVOLVE_BAU,'Faça um baú','o baú',0,'bau');
 if(!f.cantil)return passo(OBRAS.cantil.c,'Faça um cantil','o cantil',1,'cantil');
 return['Encha o cantil no mar','Na beira da água, '+(dedo?'toque em Encher':'aperte E'),VAGA&&{x:VAGA.x,y:2,z:VAGA.z}]}
function meta(){{const c=comeco();if(c)return c}if(CAR&&CAR.P.vj>1.5)return['Carona com '+CAR.P.n,'Aproveite a viagem',null];
 const v=J.inv.metal+J.inv.perola;
 if(perdida&&(perdida.mar!==marN||perdida.ate<Date.now()))perdida=null;
 if(perdida&&![...BOL.values()].some(b=>!b.it&&hypot(b.x-perdida.x,b.z-perdida.z)<3))perdida=null;
 if(MINHA&&!pronta()){const f=TRONCOS-J.troncos;if(f>0&&tem('madeira')<f)return['Junte madeira','Bata nas palmeiras. '+tem('madeira')+' de '+f,perto('palma')];if(tem('fibra')<AMARRA)return['Junte fibra','Arranque os arbustos. '+tem('fibra')+' de '+AMARRA,perto('arbusto')];return[f>0?'Monte a jangada':'Amarre a jangada',document.body.classList.contains('toque')?'No fim do píer, no botão de ação':'No fim do píer, usando a ação E',{x:VAGA.x,y:2,z:VAGA.z}]}
 if(perdida)return['Recupere sua mochila','Ela some em '+ceil((perdida.ate-Date.now())/60000)+' min',PL.bordo||hypot(PL.x-perdida.x,PL.z-perdida.z)<70||hypot(PL.x-B.x,PL.z-B.z)>70?{x:perdida.x,y:3,z:perdida.z}:pB()];
 const I=ilhaEm(PL.x,PL.z);
 if(!PL.bordo&&I&&I!==MINHA){let m=null,md=1e9;for(const c of I.cxs)if(!c.ab){const d=hypot(c.x-PL.x,c.z-PL.z);if(d<md){md=d;m=c}}const r=I.m.T?1-I.t/I.m.T:1,ab=I.cxs.filter(c=>!c.ab).length;if(m&&r>.3&&!lotada())return['Saqueie a ilha',ab+(ab==1?' caixa restante':' caixas restantes'),{x:m.x,y:altI(I,m.x,m.z)-I.sink+1.8,z:m.z}];
  if(I.d&&I.bau&&!lotada()&&J.xp>=INICIANTE&&!I.d.c&&!(I.d.s>0))return[nomeIlha(I),'Arrombe o baú: dá para levar até 20%',{x:I.bau.x,y:I.bau.y+2,z:I.bau.z}];
  return['Volte para a jangada',r>.3?'Você já pode ir embora':'A maré vai cobrir tudo',pB()]}
 if(!MINHA){if(v||lotada())return['Volte ao seu mar','Atravesse a neblina na borda do mapa',PL.bordo?borda():pB()];return['Explore este mar','Para voltar, atravesse a neblina na borda',PL.bordo?pI(ISL.filter(I=>I.m.T&&!I.est).sort((a,b)=>hypot(a.x-PL.x,a.z-PL.z)-hypot(b.x-PL.x,b.z-PL.z))[0]):pB()]}
 if(MINHA&&!MINHA.bau&&(v||lotada()))return['Coloque um baú','Na sua ilha, toque em Construir e escolha Baú',I===MINHA?null:pB()];
 if(I===MINHA&&!PL.bordo){if(v||lotada())return['Guarde o saque no baú','Só o que está no baú fica seguro',pBau()]}else if(v||lotada())return['Volte para a sua ilha','Desembarque e guarde o saque no baú',pBau()];
 if(!J.saques&&!J.feitos.vela)return PL.bordo?['Navegue até a Ilha da Mata','W rema, A e D viram a jangada',pI(doTipo('mata'))]:['Suba na jangada','Pule nela e pegue o remo',pB()];
 for(const k in OBRAS){if(k=='casco'&&!J.feitos.lar)return['Construa uma casa','Piso, paredes em volta, porta e telhado. Sua vida máxima sobe para 140',I===MINHA?null:pB()];if(J.feitos[k]||!podeNivel(k,J.feitos,pronta()))continue;const o=OBRAS[k];if(paga(o.c))return['Construa: '+o.n,'Use a bancada da sua ilha',pMesa()];const f=Object.entries(o.c).filter(([i,n])=>tem(i)<n).map(([i,n])=>nomeN(i,n-tem(i)));const q=tem('perola')<(o.c.perola||0)?'vulcao':tem('metal')<(o.c.metal||0)?(J.saques<2?'mata':J.feitos.lanca?'gelo':'naufragio'):'base';
  if(q=='base'){let i=Object.keys(o.c).find(i=>tem(i)<o.c[i]);if(FEITIO[i]){const[b,n]=Object.entries(FEITIO[i])[0],q=(o.c[i]-tem(i))*n;if(tem(b)>=q)return['Próxima obra: '+o.n,'Faça '+nomeN(i,o.c[i]-tem(i))+' na bancada',pMesa()];f.splice(0,9,nomeN(b,q-tem(b))+' para '+nomeN(i,o.c[i]-tem(i)));i=b}const a=perto({madeira:'palma',pedra:'rocha',fibra:'arbusto'}[i]);if(a)return['Próxima obra: '+o.n,'Falta '+f.join(', ')+'. Tem na sua ilha',I===MINHA&&!PL.bordo?a:pBau()]}
  const D=doTipo(q=='base'?'mata':q);return['Próxima obra: '+o.n,'Falta '+f.join(', ')+'. Boa opção: '+D.m.n,PL.bordo||hypot(PL.x-B.x,PL.z-B.z)<14?pI(D):pB()]}
 return['Seu farol está aceso','Saqueie outras ilhas ou atravesse a neblina',null]}

/* ───────── simulação ───────── */
let vento=2.6,area=null,IR=null;
/* vai andando até encostar no que o jogador tocou e só então usa. Mexer no direcional cancela; se travar em algo, tenta dar a volta */
const irAte=(p,a,f)=>{IR={p,a,f,t:0,D:1e9,c:.45,d:0,l:1,n:0}};
// onde o alvo está agora. p.em: o alvo se move (baú e remo na jangada, animais); nulo: não dá mais para chegar nele
const segueP=p=>{if(!p.em)return true;const q=p.em();if(!q)return false;[p.x,p.z]=q;return true};
function vaiAte(dt){const r=IR;r.t+=dt;if(!segueP(r.p)||r.t>20){IR=null;return null}const dx=r.p.x-PL.x,dz=r.p.z-PL.z,D=hypot(dx,dz)||1;const fim=ok=>{IR=null;PL.yaw=atan2(dx,dz);if(ok)r.f();return null};if(D<=r.a)return fim(true);
 if((r.c-=dt)<=0){r.c=.45;if(r.D-D<.3){if(++r.n>6||r.t>12)return fim(D<r.a+.8);r.d=.5;r.l=-r.l}r.D=D}let x=dx/D,z=dz/D;if(r.d>0){r.d-=dt;const k=r.l*1.3,a=x-z*k,b=z+x*k,h=hypot(a,b);x=a/h;z=b/h}return[x,z,D>4&&!PL.nada]}
const CV=[JAN.l,JAN.c,JAN.a];   // meia largura, meio comprimento e altura do convés, sem a vela. Cada jangada multiplica pela própria escala (com vela é maior)
// ponto do mundo visto de dentro da jangada: [para o lado, para a frente]; e o contrário
const naJan=(p,yaw,x,z)=>{const dx=x-p.x,dz=z-p.z,s=sin(yaw),c=cos(yaw);return[dx*c-dz*s,dx*s+dz*c]},doJan=(p,yaw,u,w)=>{const s=sin(yaw),c=cos(yaw);return[p.x+u*c+w*s,p.z-u*s+w*c]};
function noConves(px,pz){let h=-99;const ve=(x,y,z,yaw,rx,rz,k)=>{if(abs(px-x)>4.1||abs(pz-z)>4.1)return;const[u,w]=naJan({x,z},yaw,px,pz);if(abs(u)<CV[0]*k&&abs(w)<CV[1]*k)h=max(h,y+CV[2]*k-w*sin(rx)+u*sin(rz))};
 if(pronta())ve(B.x,B.y,B.z,B.yaw,jg.g.rotation.x,jg.g.rotation.z,jg.g.scale.x);for(const P of PAR.values())if(P.r.visible){const p=P.r.position,r=P.r.rotation;ve(p.x,p.y,p.z,r.y,r.x,r.z,P.r.scale.x)}
 for(const I of ISL)if(I.jan&&I.jan.visible){const p=I.jan.position;ve(I.x+p.x,p.y-I.sink,I.z+p.z,I.jan.rotation.y,0,0,I.jan.scale.x)}return h}
const pisa=(x,z,y0,y1)=>max(chaoEm(x,z,y0,y1),noConves(x,z));
/* carona: em pé na jangada de outra pessoa. O que vale é o lugar dentro dela (u, w); a jangada leva a pessoa junto, vira junto e balança junto */
let CAR=null,ESP=null,avCar=-1e9;
function achaCarona(){if(!PL.bordo&&!PL.nada&&!morto)for(const P of PAR.values()){if(!P.on||!P.r.visible)continue;const p=P.r.position;if(abs(PL.x-p.x)>4.1||abs(PL.z-p.z)>4.1||PL.y<p.y-.2||PL.y>p.y+3.4)continue;const[u,w]=naJan(p,P.r.rotation.y,PL.x,PL.z);const k=P.r.scale.x;if(abs(u)>=CV[0]*k||abs(w)>=CV[1]*k)continue;
  if(!CAR&&performance.now()-avCar>6e4){avCar=performance.now();aviso('Na jangada de '+P.n,'Ande pelo convés à vontade.',2600)}if(!CAR||CAR.P!==P)CAR={P};CAR.u=u;CAR.w=w;CAR.r=P.r.rotation.y;return}CAR=null}
let tLeva=0,tVolta=-1e9;      // tVolta: quando o jogo voltou a rodar depois de ficar parado
function leva(){const ag=performance.now();if(ag-tLeva>700)tVolta=ag;tLeva=ag;if(ESP){const P=PAR.get(ESP[0]);if(P&&P.on&&P.r.visible){const e=ESP;ESP=null;sobeCarona(P,[e[1],e[2]])}else if(performance.now()>ESP[3])ESP=null}
 if(!CAR)return;const P=CAR.P,r=P.r;if(morto||PL.bordo||PAR.get(P.id)!==P||!r.visible){CAR=null;return}
 const[x,z]=doJan(r.position,r.rotation.y,CAR.u,CAR.w),dx=x-PL.x,dz=z-PL.z,g=dif(CAR.r,r.rotation.y);if(hypot(dx,dz)>90&&ag-tVolta>4000){CAR=null;return}const y=PL.chao?noConves(x,z):-99,dy=y>-50?y-PL.y:0;
 CAR.r=r.rotation.y;PL.x=x;PL.z=z;PL.y+=dy;PL.yaw+=g;cy+=g;alv.x+=dx;alv.y+=dy;alv.z+=dz;H.g.position.x+=dx;H.g.position.y+=dy;H.g.position.z+=dz;H.g.rotation.y=PL.yaw}
function sobeCarona(P,q){ const[x,z]=doJan(P.r.position,P.r.rotation.y,q[0],q[1]);Object.assign(PL,{x,z,y:P.r.position.y+.35,vy:0,vel:0,nada:false,chao:true});SOM.madeira();achaCarona()}
function anda(dt){
 const f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)+joy.y;let s=(K.KeyD?1:0)-(K.KeyA?1:0)+joy.x;if(PL.bordo)s+=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);else cy-=((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*dt*2.2;
 if(PL.bordo){navega(dt,clamp(f,-1,1),clamp(s,-1,1));return}
 noTorre();if(PL.chao)PL.yc=PL.y;const yq=min(PL.y,PL.yc??PL.y),ox=PL.x,oz=PL.z;let l=hypot(f,s),fx=sin(cy),fz=cos(cy),mx=fx*f-fz*s,mz=fz*f+fx*s,cor=(K.ShiftLeft||K.ShiftRight||(joy.c=hypot(joy.x,joy.y)>(joy.c?.78:.93)))&&!PL.nada;if(IR){if(l>.1)IR=null;else{const q=vaiAte(dt);if(q){l=1;[mx,mz,cor]=q}}}
 const v=l>.1?(PL.nada?ANDA.nado:cor?ANDA.corre:ANDA.passo)*min(1,l)*(PL.golpe>=0?.45:1):0;PL.vel=lerp(PL.vel,v,1-Math.exp(-dt*12));
 if(l>.1){PL.yaw+=dif(PL.yaw,atan2(mx,mz))*(PL.golpe>=0&&PL.alvo?0:1-Math.exp(-dt*13));const st=PL.vel*dt,ux=mx/hypot(mx,mz),uz=mz/hypot(mx,mz);
  const livre=(x,z)=>{if(CAR&&PL.chao&&CAR.P.vj>1.5){const[u,w]=naJan(CAR.P.r.position,CAR.P.r.rotation.y,x,z),k=CAR.P.r.scale.x;if(abs(u)>CV[0]*k-.12||abs(w)>CV[1]*k-.12)return false}const h=pisa(x,z,yq,PL.y);if(PL.tor&&PL.y-h>1.25&&PL.chao||tetoEm(x,z,yq,PL.y)-h<1.62)return false;return h-PL.y<(pisoEm(x,z,yq,PL.y)>-50?1.35:.55+st*1.6)||PL.nada&&h<.9};
  if(livre(PL.x+ux*st,PL.z+uz*st)){PL.x+=ux*st;PL.z+=uz*st}else if(livre(PL.x+ux*st,PL.z))PL.x+=ux*st*.8;else if(livre(PL.x,PL.z+uz*st))PL.z+=uz*st*.8}
 for(const I of ISL){if(hypot(I.x-PL.x,I.z-PL.z)>I.m.r*1.7)continue;const q=(o,r)=>{const dx=PL.x-o.x,dz=PL.z-o.z,d=hypot(dx,dz),m=r+.38;if(d<m&&d>.001){PL.x=o.x+dx/d*m;PL.z=o.z+dz/d*m}};for(const n of I.nos)if(n.vivo&&n.tipo!='arbusto'&&!doChaoP(n))q(n,n.r*.85);for(const c of I.col)q(c,c.r);for(const c of I.cxs)q(c,.55);if(I.bau)q(I.bau,.75)}
 paredes(ox,oz);torreAnda(ox,oz);cercaAnda(ox,oz);PL.x=clamp(PL.x,-W*.96,W*.96);PL.z=clamp(PL.z,-W*.96,W*.96);
 const h=pisa(PL.x,PL.z,yq,PL.y),ag=ondaR(PL.x,PL.z),era=PL.nada;if(PL.vy>0&&PL.y+1.72>tetoEm(PL.x,PL.z,yq,PL.y))PL.vy=0;PL.nada=h<ag-1.15&&PL.y<ag-.6;
 if(PL.nada){if(!era){SOM.agua();solta(PL.x,ag,PL.z,'#f2fffd',22,{e:1,s:.05,vy:3.6})}PL.y=lerp(PL.y,ag-1.12,1-Math.exp(-dt*7));PL.vy=0;PL.chao=false;PL.fundo+=(-h>2.6?dt:-dt*2);PL.fundo=max(0,PL.fundo)}
 else{PL.fundo=0;if(PL.chao&&K.Space){PL.vy=6.6;PL.chao=false}PL.vy-=17*dt;PL.y+=PL.vy*dt;if(PL.y<=h||PL.chao&&PL.y-h<.5&&PL.vy<=0){PL.y=PL.y<h?lerp(PL.y,h,1-Math.exp(-dt*22)):h;if(PL.y<h-.6)PL.y=h-.6;PL.vy=0;PL.chao=true}else PL.chao=PL.y-h<.05;if(PL.y<ag-1.1&&h<ag-1.15)PL.nada=true}

 achaCarona();if(cor&&l>.1)J.fome-=dt*CORPO.corre}
function navega(dt,f,s){
 const fx=sin(B.yaw),fz=cos(B.yaw),ve=J.feitos.vela,ca=J.feitos.casco,fv=ve?.86+.3*cos(vento-B.yaw):1,le=J.feitos.leme,vm=((ve?12.5:7.4)*fv+(ca?3:0)+(le?2.5:0))*(J.feitos.cais4&&MINHA&&hypot(B.x-MINHA.x,B.z-MINHA.z-MINHA.m.pier.z0)<PORTO[0]?PORTO[1]:1)*(presa()?.18:1);
 B.v=lerp(B.v,f>0?vm*f:f<0?vm*.35*f:0,1-Math.exp(-dt*(f?.9:.55)));B.yaw-=s*dt*(.55+.35*min(1,abs(B.v)/6))*(ca?1.25:1)*(le?1.35:1);B.inc=lerp(B.inc||0,-s*min(1,B.v/8)*.13,1-Math.exp(-dt*3));
 const nx=B.x+fx*B.v*dt,nz=B.z+fz*B.v*dt,p=(B.v>=0?2.7:-2.7)*jg.g.scale.x,noP=(x,z)=>!!noPier(x,z,1.9*jg.g.scale.x);
 if(alt(nx+fx*p,nz+fz*p)>-.5||alt(nx,nz)>-.6||(noP(nx,nz)&&!noP(B.x,B.z))){if(abs(B.v)>3){SOM.madeira();tremor=calmo?0:.18}B.v*=-.15}else{const r=hypot(nx,nz),k=r>NEBLINA+14?(NEBLINA+14)/r:1;B.x=nx*k;B.z=nz*k}
 if(B.v>3.5&&random()<dt*B.v*1.6)for(const k of[-1.7,1.7])solta(B.x+fx*2.6+fz*k,.1+B.y,B.z+fz*2.6-fx*k,'#f2fffd',1,{f:.8,vy:1.7,g:-8,s:.05,v:.55,e:.5});
 if(olhou<=0)cy+=dif(cy,B.yaw)*(1-Math.exp(-dt*1.5));PL.x=B.x;PL.z=B.z;PL.yaw=B.yaw;PL.vel=abs(f)}
function desliza(dt){B.v*=Math.exp(-dt*1.3);const fx=sin(B.yaw),fz=cos(B.yaw),nx=B.x+fx*B.v*dt,nz=B.z+fz*B.v*dt,p=(B.v>=0?2.7:-2.7)*jg.g.scale.x,q=1.9*jg.g.scale.x;if(alt(nx+fx*p,nz+fz*p)>-.5||alt(nx,nz)>-.6||noPier(nx,nz,q)&&!noPier(B.x,B.z,q)||hypot(nx,nz)>NEBLINA+14)B.v=0;else{B.x=nx;B.z=nz}}
function jangada(dt){
 if(!PL.bordo){const em=naMinha(),bx=B.x,bz=B.z;if(abs(B.v)>.15)desliza(dt);else B.v=0;for(const I of ISL){if(abs(B.x-I.x)>I.m.r*1.8||abs(B.z-I.z)>I.m.r*1.8)continue;const h=altI(I,B.x,B.z)-I.sink;if(h>-.7){const dx=B.x-I.x,dz=B.z-I.z,d=hypot(dx,dz)||1;B.x+=dx/d*dt*4;B.z+=dz/d*dt*4}}if(em){const dx=B.x-bx,dz=B.z-bz;PL.x+=dx;PL.z+=dz;alv.x+=dx;alv.z+=dz}}
 const fx=sin(B.yaw),fz=cos(B.yaw),a=ondaR(B.x+fx*2,B.z+fz*2),b=ondaR(B.x-fx*2,B.z-fz*2),c=ondaR(B.x+fz*1.7,B.z-fx*1.7),d=ondaR(B.x-fz*1.7,B.z+fx*1.7);
 B.y=(a+b+c+d)/4+.16;jg.g.position.set(B.x,B.y,B.z);jg.g.rotation.set(-atan2(a-b,4)*.8-max(0,B.v)*.004,B.yaw,atan2(c-d,3.4)*.8+(B.inc||0));if(!PL.bordo)B.inc=0;
 jg.vela.rotation.y=clamp(dif(B.yaw,vento),-1,1)*.45;jg.pano.scale.z=.7+.45*max(0,cos(vento-B.yaw))+.05*sin(uT.value*3);jg.remo.rotation.y=PL.bordo&&PL.vel>.1?-.11*sin(uT.value*4):0;uVp.value=.3+.7*max(0,cos(vento-B.yaw));uVt.value.set(sin(vento),cos(vento));if(VAGA)fant.position.set(VAGA.x,.3+sin(uT.value*1.5)*.05,VAGA.z)}
/* maré: o servidor manda o tempo de cada ilha uma vez por segundo; aqui ela desliza entre um aviso e outro */
function mares(dt){
 meteoro(dt);for(const I of ISL){const m=I.m;
  // a ilha de evento sobe empurrando a jangada de quem esperava em cima do lugar
  if(m.ev&&I.sobe>0&&!I.some){const dx=B.x-I.x,dz=B.z-I.z,D=hypot(dx,dz)||1,R_=m.r*1.25+8;if(D<R_&&pronta()){const q=min(R_-D,15*dt);B.x+=dx/D*q;B.z+=dz/D*q;B.v=0}}
  if(m.T){if(I.est==1){I.t=min(m.T,I.t+dt);I.mare=afunda(m,I.t);if(!I.av&&m.T-I.t<60&&m.T-I.t>5){I.av=1;if(hypot(PL.x-I.x,PL.z-I.z)<m.r*1.4){aviso('Falta 1 minuto','Corra para a jangada!',3000);SOM.alerta()}}}else if(I.est==2)I.mare=max(0,I.mare-dt*m.topo/9);else{I.mare=0;I.av=0}}
  if(I.some){I.sobe+=dt*m.topo/5;if(I.sobe>m.topo+4){desfaz(I);ISL=LUG.filter(I=>I.m);continue}}else if(I.sobe>0)I.sobe=max(0,I.sobe-dt*(m.ev?(m.topo+4)/7:m.topo/6));
  I.sink=I.mare+I.sobe;if(I.g.position.y!==-I.sink){/* com a maré, a ilha desce um pouquinho por quadro: a sombra só é refeita a cada 4 cm. Refazer sempre custava a sombra inteira em todo quadro */if(abs(I.sink-(I.sS??1e9))>.04&&hypot(I.x-SPA.x,I.z-SPA.z)<AR*1.5+I.m.r*2&&performance.now()-SPA.t>150){SPA.suja=true;I.sS=I.sink}I.g.position.y=-I.sink;I.g.updateMatrixWorld(true)}
  for(const c of I.cxs){const a=c.ab?1:0;if(a!==c.k||c.mv){if(!c.mv)c.mv={a:c.k*1.9};c.k=a;if(!mola(c.mv,a*1.9,dt)){c.mv.a=a*1.9;c.t.rotation.x=-c.mv.a;c.mv=null}else c.t.rotation.x=-c.mv.a;c.g.updateMatrixWorld();SPA.suja=true}}}
 // a água só precisa saber das 4 ilhas afundadas mais próximas
 const l=ISL.filter(I=>I.sink>0).sort((a,b)=>hypot(a.x-PL.x,a.z-PL.z)-hypot(b.x-PL.x,b.z-PL.z));U.uSk.value=l.length?1:0;for(let i=0;i<4;i++){const I=l[i];if(I)U.uI.value[i].set(I.x,I.z,I.m.r*1.75,I.sink);else U.uI.value[i].set(1e5,1e5,0,0)}}
// o perigo de uma ilha do tesouro. pn: o nível dela agora, a média de quem está lá
/* ilha de evento. EV: { k (molde), i (lugar), f (0 avisado, 1 surgindo, 2 no mar), em (quando surge, no relógio da página) }. O meteoro cai nos 4 segundos antes de a ilha surgir */
let EV=null;const EVT={meteoro:['Um meteoro vai cair!','Leva uma cratera com ouro e obsidiana'],fantasma:['O Navio Fantasma está chegando!','O almirante guarda ouro e pérolas'],colosso:['Um colosso está acordando!','Junte gente para derrubar o caranguejo gigante']};
const lugEv=()=>EV?LUG[EV.i]:null,naBussola=(x,z)=>['norte','nordeste','leste','sudeste','sul','sudoeste','oeste','noroeste'][(round(atan2(x,-z)/(PI/4))+8)%8];
function evento_(d,quieto){if(d.x){const m=EV&&MOLDES[EV.k];EV=null;mapaU='';if(m&&!quieto&&estado!='inicio')aviso(m.n+' afundou','Outra ilha surge daqui a pouco.',3200);return}
 const era=EV,m=MOLDES[d.k],I=LUG[d.i];EV={k:d.k,i:d.i,f:d.f,em:performance.now()+d.s*1000};mapaU='';if(d.f<2&&!m.pr)prepara('ev'+d.k,'ilha de evento',()=>m.pr,function*(){yield*terrenoP(m);yield;enfeiteDe(m);m.pr=1});if(estado=='inicio')return;const o=naBussola(I.x-PL.x,I.z-PL.z),D=round(hypot(I.x-PL.x,I.z-PL.z)/10)*10;
 if(d.f==1){if(m.id=='meteoro'){METE={t:0,I};SOM.meteoro()}else if(D<420&&!calmo)tremor=max(tremor,.25);SOM.alerta();return}
 if(quieto&&d.f==2){aviso(m.n+' está no mar',`A ${D} m, ao ${o}. Siga a estrela do mapa.`,5200);return}
 if(d.f==2)sonoro('surge',I.x,I.z,800);const T_=d.f==2?[m.n+' surgiu!',`A ${D} m, ao ${o}. Ela afunda em 10 minutos.`]:[EVT[m.id][0],`${EVT[m.id][1]}. Em ${d.s>50?'1 minuto':d.s+' segundos'}, ao ${o}.`];aviso(T_[0],T_[1],6500);SOM.alerta()}
// bola de fogo que risca o céu e cai no lugar da cratera
let METE=null;const bolaF=(()=>{const g=new T.Group(),m=new T.Mesh(new T.IcosahedronGeometry(4,1),new T.MeshBasicMaterial({color:'#ffb347',fog:false,toneMapped:false})),h=new T.Mesh(new T.IcosahedronGeometry(6.4,1),new T.MeshBasicMaterial({color:'#ff5a1e',fog:false,transparent:true,opacity:.38,depthWrite:false,toneMapped:false})),c=new T.Mesh(new T.ConeGeometry(5,74,9,1,true),new T.MeshBasicMaterial({color:'#ff7a2e',fog:false,transparent:true,opacity:.30,depthWrite:false,side:T.DoubleSide,toneMapped:false}));c.position.y=38;g.add(m,h,c);g.visible=false;S.add(g);return g})();
function meteoro(dt){if(!METE)return;const M=METE,I=M.I;M.t+=dt;const k=min(1,M.t/3.6),x=I.x+300*(1-k),z=I.z-210*(1-k),y=250*(1-k);bolaF.visible=k<1;bolaF.position.set(x,y,z);bolaF.quaternion.setFromUnitVectors(EIY,vMd.set(300,250,-210).normalize());bolaF.children[1].scale.setScalar(1+.12*sin(M.t*40));
 if(k<1){if(random()<dt*60)solta(x,y,z,random()<.5?'#ff9a2a':'#ffd35c',1,{e:5,f:3,vy:0,g:-1,s:.9,c:.5,v:1.1});return}
 const D=hypot(PL.x-I.x,PL.z-I.z);solta(I.x,1,I.z,'#ff8a2a',30,{e:14,f:16,vy:16,g:-14,s:1.1,v:1.5});solta(I.x,1,I.z,'#eafffb',40,{e:20,f:14,vy:20,g:-16,s:1.0,v:1.6});if(!calmo)tremor=max(tremor,.6*(1-min(1,D/900)));SOM.estrondo(clamp(1-D/1500,.15,1));METE=null}
function estrela(q,x,y,r){const p=1+.14*sin(uT.value*5);q.save();q.translate(x,y);q.scale(p,p);q.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,l=i&1?r*.45:r;q.lineTo(cos(a)*l,sin(a)*l)}q.closePath();q.lineJoin='round';q.strokeStyle='#4a1d02';q.lineWidth=r*.42;q.stroke();q.fillStyle='#ffd23f';q.fill();q.restore()}
const perigoDe=I=>I.m.per+(I.pn>2?', nível '+I.pn:'');
function mareS(l){for(const[i,est,t,sink,nv=0]of l){const I=LUG[i];if(!I||!I.m||!I.m.T)continue;const aq=estado!='inicio'&&hypot(PL.x-I.x,PL.z-I.z)<I.m.r*1.3;if(est==1&&I.est==1&&nv>I.pn&&aq&&I.m.ev&&!I.pn)aviso(I.m.n,`${I.m.per}, nível ${nv}.`,3800);else if(est==1&&I.est==1&&nv>I.pn&&aq&&nv>2)aviso('A ilha ficou mais perigosa',`Chegou gente mais forte. Agora ela é de nível ${nv}.`,3600);I.pn=est==1?nv:0;if(est==1&&I.est!=1&&estado!='inicio'&&hypot(PL.x-I.x,PL.z-I.z)<I.m.r*1.3){if(I.m.ev){I.t=t;I.est=1;continue}aviso(I.m.n,`${perigoDe(I)}. A maré cobre tudo em ${floor((I.m.T-t)/60)} min ${floor((I.m.T-t)%60)?floor((I.m.T-t)%60)+' s':''}.`,4200);SOM.alerta()}
 if(est!=I.est||abs(t-I.t)>1.2)I.t=t;I.est=est;if(est!=1&&abs(I.mare-sink)>1)I.mare=sink}}
/* ── braços por alvo: a mão vai até um ponto e o cotovelo se ajeita sozinho ── */
const mR_=new T.Matrix4(),vR_=V(),qT=new T.Quaternion(),qU=new T.Quaternion(),mB=new T.Matrix4(),i1=V(),i2=V(),i3=V(),i4=V(),i5=V(),OMB={E:V(.262,.39,0),D:V(-.262,.39,0)},LB=.2615,LA=.295;
// pontos no espaço do tronco: x para a esquerda do boneco, y para cima a partir da cintura, z para a frente
function alcanca(p,l,x,y,z,px,py,pz){
 const d=i1.set(x,y,z).sub(OMB[l]);let L=d.length()||.01;d.divideScalar(L);L=clamp(L,.09,LB+LA-.004);
 const cA=clamp((LB*LB+L*L-LA*LA)/(2*LB*L),-1,1),sA=Math.sqrt(1-cA*cA),cE=clamp((LB*LB+LA*LA-L*L)/(2*LB*LA),-1,1),q=i2.set(px,py,pz);q.addScaledVector(d,-q.dot(d));if(q.lengthSq()<1e-6)q.set(0,-1,0);q.normalize();
 const Y=i3.copy(d).multiplyScalar(-cA).addScaledVector(q,-sA),Z=i4.copy(d).multiplyScalar(sA).addScaledVector(q,-cA);p['b'+l].quaternion.setFromRotationMatrix(mB.makeBasis(i5.crossVectors(Y,Z),Y,Z));p['a'+l].rotation.set(Math.acos(cE)-PI,0,0)}
// vira a ferramenta: h é para onde o cabo aponta e b para onde a lâmina corta
function mira(p,f,hx,hy,hz,bx,by,bz){const Z=i3.set(hx,hy,hz).normalize(),Y=i4.set(-bx,-by,-bz);Y.addScaledVector(Z,-Y.dot(Z)).normalize();qT.setFromRotationMatrix(mB.makeBasis(i5.crossVectors(Y,Z),Y,Z));p[f].quaternion.copy(qU.copy(p.bD.quaternion).multiply(p.aD.quaternion).invert().multiply(qT))}
/* golpes com ferramenta: [tempo, mão x y z, cabo x y z, lâmina x y z, tronco inclina, tronco gira, agacha]. O acerto é em .5 */
const BATE=[.25,.55,.85],FERRO={
 martelo:{o:0,seca:1,e:[.13,.1,.4],k:[[.13,-.2,.44,.2, .05,.86,-.5, 0,.5,.86, .06,-.22,.05],[.25,-.07,.17,.43, .1,-.02,1, 0,-1,-.02, .3,.08,.1],[.31,-.08,.21,.42, .1,.14,.98, 0,-.98,.14, .28,.06,.1],[.43,-.2,.45,.2, .05,.86,-.5, 0,.5,.86, .08,-.22,.05],[.55,-.07,.17,.43, .1,-.02,1, 0,-1,-.02, .3,.08,.1],[.61,-.08,.21,.42, .1,.14,.98, 0,-.98,.14, .28,.06,.1],[.73,-.2,.47,.18, .05,.88,-.47, 0,.47,.88, .06,-.25,.05],[.85,-.06,.15,.44, .1,-.04,1, 0,-1,-.04, .34,.1,.12],[.91,-.08,.2,.42, .1,.12,.98, 0,-.98,.12, .3,.06,.1]]},
 lenha:{o:-.15,k:[[.33,-.27,.5,.04, -.45,.62,-.64, .75,.35,-.2, -.05,-.85,.04],[.5,-.02,.17,.45, .16,-.05,.98, .97,-.12,-.18, .2,.42,.1],[.64,.02,.16,.44, .22,-.07,.97, .97,-.12,-.18, .19,.46,.1]]},
 pedra:{o:-.15,k:[[.17,-.10,.47,.33, .02,.88,.48, 0,-.48,.88, -.06,-.10,.03],[.35,-.05,.83,.02, .02,.42,-.9, 0,.9,.42, -.24,-.12,0],[.5,-.04,.13,.52, 0,-.16,.98, 0,-.98,-.16, .4,.1,.12],[.59,-.04,.17,.5, 0,-.06,1, 0,-1,-.06, .36,.1,.1],[.67,-.04,.14,.51, 0,-.12,.99, 0,-.99,-.12, .38,.1,.11]]},
 luta:{o:-.15,k:[[.33,-.3,.62,-.02, -.35,.62,-.7, .3,.75,.5, -.12,-.6,.02],[.5,.04,.12,.5, .38,-.3,.87, .5,-.8,-.4, .3,.5,.1],[.62,.1,.02,.42, .5,-.45,.74, .5,-.8,-.4, .32,.6,.1]]},
 estoca:{o:.34,k:[[.32,-.32,.16,-.12, .05,.04,1, 0,-1,0, .02,-.7,.06],[.5,-.14,.3,.42, .03,.0,1, 0,-1,0, .26,.5,.12],[.6,-.14,.3,.42, .03,.0,1, 0,-1,0, .26,.5,.12]]}};
/* sem ferramenta: [tempo, mão direita x y z, mão esquerda x y z, inclina, gira, agacha]. No arco vai também para onde o cotovelo direito aponta:
   encaixa a flecha, puxa até o rosto, segura, solta em .5, a mão escapa para trás e busca outra flecha na aljava */
const MAOS={
 fruta:{k:[[.28,-.13,.1,.5, .1,.05,.52, .5,0,.2],[.42,-.09,.02,.54, .13,.1,.48, .56,.12,.22],[.58,-.12,.2,.36, .09,.04,.52, .46,-.12,.2],[.76,-.3,.42,.02, .1,.16,.36, .16,-.3,.08]]},
 chao:{k:[[.26,-.14,-.2,.46, .14,-.22,.46, .82,0,.33],[.5,-.11,-.28,.46, .11,-.28,.46, .9,0,.36],[.72,-.12,.14,.36, .12,.12,.36, .34,0,.14]]},
 arco:{k:[[.15,.157,.43,.352, .241,.43,.539, .03,-.42,.02, -.75,-.35,-.5],[.37,.144,.445,.146, .479,.445,.465, -.03,-.8,.05, -.55,.3,-.75],[.5,.127,.448,.128, .5,.448,.449, -.04,-.84,.055, -.5,.35,-.8],[.57,-.101,.48,.175, .551,.432,.399, -.06,-.9,.05, -.5,.35,-.8],[.8,-.341,.68,-.141, .227,.25,.467, .03,-.18,.02, -.75,.55,.35]]},
 tampa:{k:[[.24,-.2,-.16,.47, .2,-.16,.47, .62,0,.24],[.56,-.21,.26,.47, .21,.26,.47, .16,0,.05],[.72,-.25,.1,.42, .25,.1,.42, .3,0,.08],[.85,-.24,-.02,.4, .24,-.02,.4, .42,0,.1]]},
 bau:{k:[[.1,-.1,.02,.46, .1,-.02,.46, .62,.06,.3],[.5,-.05,-.04,.48, .13,.03,.44, .66,-.1,.31],[.9,-.1,.02,.46, .1,-.02,.46, .62,.06,.3]]}};
const chave=(L,t)=>{let i=0;while(i<L.length-1&&L[i+1][0]<t)i++;const a=L[i],b=L[min(i+1,L.length-1)],k=a===b?0:clamp((t-a[0])/(b[0]-a[0]),0,1);return[a,b,a===b||t<a[0]?0:k]},oMov=['corpo','bE','aE','bD','aD','fM','fP','fL','fH'],qMov=oMov.map(()=>new T.Quaternion());
let agac=0;const qArc=new T.Quaternion(),qDeit=new T.Quaternion().setFromAxisAngle(V(0,0,1),.42).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)),qSolto=new T.Quaternion().setFromEuler(new T.Euler(.12,0,-.5));      // qDeit: de pé e um pouco tombado, para aparecer atrás do chapéu; qSolto: braço solto, com a corda para fora do antebraço
// o corpo dá um passo até o alvo, para a ferramenta encostar nele de verdade (só no desenho)
function chega(a,tp,x,z,t){if(!a)return 0;const d=hypot(a.x-x,a.z-z),r=a.r??.5,D=tp=='lenha'?.98+r*.4:tp=='pedra'?r*.84+1.2:tp=='fruta'?r*.75+.62:.98;return clamp(d-D,-.3,.95)*ss(.04,.42,t)*(1-ss(.68,1,t))}
function gesto(p,tp,t,par=1){
 const F=FERRO[tp],M=F||MAOS[tp],L=M.k,[a,b,u]=chave(L,t),k=F?(b[0]==.5||F.seca&&b[2]<a[2]?u*u*(1.6-.6*u):u*u*(3-2*u)):u*u*(3-2*u),v=i=>lerp(a[i],b[i],k),w=tp=='bau'?1:ss(0,L[0][0],t)*(1-ss(L[L.length-1][0],1,t));
 oMov.forEach((n,i)=>qMov[i].copy(p[n].quaternion));
 if(F){const x=v(1),y=v(2),z=v(3);let hx=v(4),hy=v(5),hz=v(6);const l=hypot(hx,hy,hz);hx/=l;hy/=l;hz/=l;p.corpo.rotation.set(v(10),v(11),0);agac=lerp(agac,v(12),w);alcanca(p,'D',x,y,z,-.55,-.8,-.25);mira(p,FERR[tp],hx,hy,hz,v(7),v(8),v(9));F.e?alcanca(p,'E',F.e[0],F.e[1],F.e[2],.75,-.6,-.2):alcanca(p,'E',x+hx*F.o,y+hy*F.o,z+hz*F.o,.6,-.75,-.2)}
 else{p.corpo.rotation.set(v(7),v(8),0);agac=lerp(agac,v(9),w);L[0].length>10?alcanca(p,'D',v(1),v(2),v(3),v(10),v(11),v(12)):alcanca(p,'D',v(1),v(2),v(3),-.8,-.5,-.3);alcanca(p,'E',v(4),v(5),v(6),.8,-.5,-.3)}
 oMov.forEach((n,i)=>p[n].quaternion.copy(qMov[i].slerp(p[n].quaternion,w)));p.cab.rotation.set(-p.corpo.rotation.x*.45,-p.corpo.rotation.y*.7,0);
 if(tp=='arco'){p.cab.rotation.set(-p.corpo.rotation.x-.1*w,-p.corpo.rotation.y,.06*w);qArc.copy(p.quadril.quaternion).multiply(p.corpo.quaternion).multiply(p.bE.quaternion).multiply(p.aE.quaternion).invert().multiply(qDeit);p.fA.quaternion.copy(qSolto).slerp(qArc,w)}      // em pé na frente do corpo, com a corda para o peito
 if(F&&tp!='martelo'){const g=p.corpo.rotation.y*.42*w,b=t>.5?Math.exp(-(t-.5)*17)*sin((t-.5)*62)*.055:0;p.quadril.rotation.y+=g;p.corpo.rotation.y-=g;p.corpo.rotation.x+=b;p.cab.rotation.x+=b*1.3;for(const l of['E','D'])p['p'+l].rotation.y-=g}
 if((F||tp=='arco')&&par>0){const e=.34*w*par;p.pE.rotation.x-=e;p.jE.rotation.x+=e*.7;p.tE.rotation.x+=e*.3;p.pD.rotation.x+=e*.75;p.jD.rotation.x+=e*.25;p.tD.rotation.x-=e*.7;p.quadril.position.y-=.035*w*par}}

/* ───────── andar, trotar e correr: ângulos de uma passada de verdade, do toque do calcanhar (0) até o próximo (1), em graus.
   H coxa para a frente, K joelho dobrado, A ponta do pé para cima, T dedos dobrados. A altura do quadril sai da perna que está apoiada: o pé nunca fura o chão nem flutua ───────── */
const PASSADA=(()=>{const L={anda:{H:[27,25,17,7,-3,-11,-6,13,26,30],K:[4,15,15,9,5,11,37,59,43,13],A:[1,-5,2,6,9,0,-16,-6,1,3],T:[0,0,0,0,6,24,16,0,0,0]},
  trota:{H:[37,32,17,-1,-17,-15,6,31,47,46],K:[15,33,37,27,17,40,78,92,68,30],A:[3,13,21,13,-14,-20,-9,0,4,5],T:[0,0,2,18,26,4,0,0,0,0]},
  corre:{H:[46,34,9,-14,-26,-14,20,55,74,67],K:[18,34,32,18,24,72,114,116,84,38],A:[4,16,18,-8,-24,-18,-6,4,7,7],T:[0,4,14,30,8,0,0,0,0,0]}},N=64,o={};
 for(const g in L){o[g]={};for(const j in L[g]){const v=L[g][j],n=v.length,f=new Float32Array(N+1);for(let i=0;i<=N;i++){const x=i/N*n,k=floor(x),u=x-k,[a,b,c,d]=[-1,0,1,2].map(e=>v[(k+e+n)%n]);f[i]=.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)*PI/180}o[g][j]=f}}return o})(),
 // passos por segundo, em radianos, para cada velocidade: passada comprida e sem patinar
 CADE=[[0,2],[1.5,7],[3,8],[5.4,10],[8.3,13.6],[12,17]],cadencia=v=>{let i=0;while(i<CADE.length-2&&v>CADE[i+1][0])i++;const[a,b]=CADE[i],[c,d]=CADE[i+1];return lerp(b,d,clamp((v-a)/(c-a),0,1))},
 noCiclo=(T_,f)=>{f=(f-floor(f))*64;const i=floor(f);return lerp(T_[i],T_[i+1],f-i)},COXA=.365,CANELA=.36,TORN=.095,PERNA_={E:[0,0,0,0,0,0],D:[0,0,0,0,0,0]};
// perna parada com o pé chapado no chão. dx e dz: do quadril até o tornozelo; h: altura. Devolve coxa, joelho, tornozelo e abertura
function apoia(o,dx,dz,h){const l=clamp(hypot(dx,dz,h),.3,COXA+CANELA-.002),k=Math.acos(clamp((l*l-COXA*COXA-CANELA*CANELA)/(2*COXA*CANELA),-1,1)),a=Math.acos(clamp((COXA*COXA+l*l-CANELA*CANELA)/(2*COXA*l),-1,1));o[0]=-(atan2(dz,h)+a);o[1]=k;o[2]=-(o[0]+k);o[3]=atan2(dx,h);return o}
// quanto o quadril precisa ficar acima do chão para o ponto mais baixo do pé encostar nele
function alturaP(x,k,t,d){const s=x+k,f=s+t,c=cos(f),n=sin(f),e=f+d,y=-COXA*cos(x)-CANELA*cos(s);return .02-y+max(TORN*c-.09*n,TORN*c+.10*n,TORN*c+.10*n+.085*sin(e))}
function anima(p,vel,t){
 const A=ss(.05,1.2,vel),B=ss(2.2,4.8,vel),C=ss(4.8,6.4,vel),pa=1-A,am=lerp(.62,1,ss(.5,1.9,vel)),f0=t/(2*PI)+.22,G=PASSADA,re=p.re===undefined?uT.value:p.re,can=p.can||0,li=p.fer==null,mist=(j,f)=>lerp(lerp(noCiclo(G.anda[j],f)*am,noCiclo(G.trota[j],f),B),noCiclo(G.corre[j],f),C);agac=0;
 // parado: o peso passa de uma perna para a outra e o quadril acompanha
 const sh=clamp(sin(re*.37+(p.sem||0))*1.7,-1,1),pes=sh*(1.5-.5*sh*sh)*pa,o2=cos(2*PI*f0),bal=cos(2*PI*(f0-.22)),
  px=pes*.026+bal*A*lerp(.022,.010,B),pz=pes*.045+bal*A*lerp(.05,.06,B),py=-cos(2*PI*(f0-.02))*A*lerp(lerp(.09,.15,B),.2,C),yp=.828-.004*sin(re*2);
 let alt_=-9;for(const l of['E','D']){const s=l=='E'?1:-1,o=PERNA_[l];if(pa>.001)apoia(o,s*.132-(px+s*.108),(l=='E'?.045:-.035)-pes*s*.012,yp-.02+s*.108*sin(pz)-TORN);else o[3]=0;
  const f=f0+(s>0?0:.5),x=lerp(o[0],-mist('H',f),A),k=lerp(o[1],mist('K',f),A),a=lerp(o[2],-mist('A',f),A),d=-mist('T',f)*A;
  p['p'+l].rotation.set(x,s*lerp(.13,.03,A)-py*.8,lerp(o[3],-s*lerp(.02,.055,B),A)-pz);p['j'+l].rotation.set(k,0,0);p['t'+l].rotation.set(a,0,-lerp(o[3],-s*.03,A));if(p['d'+l])p['d'+l].rotation.set(d,0,0);alt_=max(alt_,alturaP(x,k,a,d))}
 // voo: correndo, o corpo sobe entre um pé e outro
 const vo=B*A,yv=lerp(.80,.795,C)+lerp(.035,.05,C)*cos(4*PI*(f0-.94));p.quadril.position.set(px,lerp(yp,lerp(alt_,max(alt_,yv),vo),A),0);p.quadril.rotation.set(.03*A,py,pz);
 const resp=sin(re*2)*(.010+.022*can),inc=.015+A*lerp(lerp(.035,.12,B),.24,C)+cos(4*PI*(f0-.12))*A*lerp(.012,.028,B)+can*pa*.12,tor=-py*(1.7+.5*B);
 p.corpo.rotation.set(inc+resp*.6,tor-pes*.03,-pz*1.25+sin(re*.61)*.010*pa);
 // braços: opostos às pernas, com o cotovelo fechando na frente e abrindo atrás. Quem leva ferramenta balança menos esse braço
 const oE=cos(2*PI*(f0-.53)),oD=-oE,ab=lerp(lerp(.36,.62,B),.98,C)*A,ce=lerp(lerp(.24,1.15,B),1.62,C)*A,peso=li?1:.55;
 p.bE.rotation.set(.05*pa-oE*ab+lerp(.04,.18,B)*A,-oE*.18*B-.10*B,.115+.03*pa+.05*B+resp*.8);p.aE.rotation.set(-.2*pa-ce-max(0,oE)*lerp(.18,.42,B)*A-.05*A,0,0);
 p.bD.rotation.set((li?.05:-.04)*pa-oD*ab*peso+lerp(.02,.14,B)*A*(li?1:.4),(oD*.18+.10)*B,-.115-.03*pa-.05*B-resp*.8);p.aD.rotation.set((li?-.2:-.42)*pa-(li?ce:lerp(.42,.95,B)*A)-max(0,oD)*lerp(.18,.34,B)*A*peso-(li?.05*A:0),0,0);
 p.fM.quaternion.identity();p.fP.quaternion.identity();p.fH.quaternion.identity();p.fA.quaternion.copy(qSolto);p.fL.rotation.set(-.62,0,0);
 // a cabeça fica firme olhando para a frente enquanto o corpo gira embaixo dela; parado, olha em volta
 p.cab.rotation.set(-inc*.72-cos(4*PI*(f0-.05))*A*.014+pa*(sin(re*.83)*.03+can*.05),-(tor+py)*.92+pa*sin(re*.41)*sin(re*.17)*.45,(pz*.35-p.corpo.rotation.z-pz)*.8)}
/* pulo: uma perna sobe dobrada e a outra empurra esticada; no alto o corpo se recolhe; na queda as pernas procuram o chão e os braços abrem para equilibrar */
function salta(p,vy,vel){
 const u=ss(3.2,6.2,vy),d=ss(1.5,-5.5,vy),c=ss(2.5,6.5,vel),m=(a,b,e)=>lerp(lerp(b,a,u),e,d),s=sin(uT.value*13)*.09*ss(-3,-8,vy);p.quadril.position.set(0,.84,0);p.quadril.rotation.set(.04,.10*c,0);
 p.pE.rotation.set(m(-1.25,-1.12-.18*c,-.34-.42*c),0,.05);p.jE.rotation.set(m(1.35,1.42-.25*c,.42),0,0);p.tE.rotation.set(m(.35,.30,-.06),0,0);p.pD.rotation.set(m(.36+.3*c,.05+.62*c,-.12+.42*c),0,-.05);p.jD.rotation.set(m(.12,1.12,.38+.3*c),0,0);p.tD.rotation.set(m(.85,.55,.12),0,0);if(p.dE){p.dE.rotation.set(m(0,.1,-.12),0,0);p.dD.rotation.set(m(-.4,.15,-.05),0,0)}
 const li=p.fer==null;p.corpo.rotation.set(m(.02,.26,.06)+.10*c,m(-.18,-.10,.05),0);p.bE.rotation.set(m(-2.55,-1.35,-.62)+s,0,m(.28,.55,1.28));p.aE.rotation.set(m(-.35,-.95,-.42),0,0);p.bD.rotation.set(m(li?-2.3:-.9,li?-1.2:-.85,-.5)-s,0,m(-.25,-.5,-1.15));p.aD.rotation.set(m(-.45,-1.0,-.5),0,0);p.cab.rotation.set(m(-.30,-.12,.20)-.05*c,.08,0)}
/* joelhos dobram e o pé continua chapado no chão */
function dobra(p,h){if(h<.004)return;const a=Math.acos(clamp(1-h/.73,.3,1));p.quadril.position.y-=h;for(const l of['E','D']){const s=l=='E'?1:-1;p['p'+l].rotation.x-=a*1.02;p['p'+l].rotation.z+=s*a*.12;p['j'+l].rotation.x+=a*2;p['t'+l].rotation.x-=a*.98}}
/* remada: puxa com as costas e as pernas, não só com os braços. As mãos seguem o cabo */
// r: o vaivém do remo. e: escala da jangada. fixo: o remo não se mexe (jangada dos outros). Cada mão vai até o seu ponto do cabo (REMO), já contando o giro do quadril e do tronco
function rema(p,r,e=JAN.vela,fixo=false){
 anima(p,0,0);const x=-r*.8,f=abs(r)*3;p.quadril.rotation.set(0,-.62-x*.18,0);p.quadril.position.set(-x*.10,.80-.02*f,0);p.corpo.rotation.set(.12+r*.22,-.46-x*.35,-x*.22);p.quadril.updateMatrix();p.corpo.updateMatrix();const M=mR_.multiplyMatrices(p.quadril.matrix,p.corpo.matrix).invert(),a=REMO.a-(fixo?0:r*.393);
 for(const[l,q]of[['D',.90],['E',1.19]]){const v=vR_.set(q*sin(a)*e,(REMO.y+q*REMO.q-.17)*e,(REMO.z+q*cos(a)+1.38)*e).applyMatrix4(M);alcanca(p,l,v.x,v.y,v.z,l=='D'?-.7:.5,-.8,l=='D'?-.5:-.1)}
 const h=.80-.02*f,o=PERNA_.E;
 for(const l of['E','D']){const s=l=='E'?1:-1;apoia(o,s*.185-(-x*.10+s*.108),s>0?.16:-.13,h-.02-TORN);p['p'+l].rotation.set(o[0],s*.16+x*.18,o[3]);p['j'+l].rotation.set(o[1],0,0);p['t'+l].rotation.set(o[2],0,-o[3])}p.cab.rotation.set(-.04,.98+x*.35,x*.12)}
/* nado crawl: o braço dá a volta inteira, o tronco rola com ele e a perna bate a partir do quadril. Quase parado na água: mãos remando de lado e pernas em tesoura, só para boiar */
function nada(p,t,v){anima(p,0,0);p.quadril.position.set(0,.84,0);const k=p.nk=lerp(p.nk??1,v?1:0,.12);p.quadril.rotation.set(0,sin(t)*.22*k,0);
 const br=(l,f)=>{const s=l=='E'?1:-1,a=t+f,x=((a%(2*PI))+2*PI)%(2*PI),pu=ss(0,PI,x),re_=ss(PI,2*PI,x),c=-3.0+3.35*pu+2.93*re_,al=sin(clamp((x-PI)/PI,0,1)*PI),b=sin(clamp(x/PI,0,1)*PI),fl=sin(t*1.35+f*.5);
  p['b'+l].rotation.set(lerp(-.95+.16*cos(t*1.35),c,k),lerp(-s*fl*.45,0,k),s*lerp(.85+.22*fl,.16+.55*al,k));p['a'+l].rotation.set(lerp(-.75-.15*fl,-.12-.75*b-1.25*al,k),0,0)};br('E',0);br('D',PI);
 for(const l of['E','D']){const s=l=='E'?1:-1,w=sin(t*2.2)*s,w2=sin(t*2.2-1.1)*s,g=sin(t*1.1)*s,g2=cos(t*1.1)*s;p['p'+l].rotation.set(lerp(-.55+.42*g,.10+w*.34,k),0,s*lerp(.22,.05,k));p['j'+l].rotation.set(lerp(1.0+.5*g2,.22+max(0,w2)*.55,k),0,0);p['t'+l].rotation.set(lerp(.35,.85-.2*w2,k),0,0);if(p['d'+l])p['d'+l].rotation.set(.15*k,0,0)}
 const g=sin(t);p.corpo.rotation.set(lerp(-.55,-.10,k),g*.34*k,-g*.05*k);p.cab.rotation.set(lerp(-.38,-.62,k),-g*.42*k+max(0,sin(t*.5))*max(0,g)*.35*k,-g*.10*k)}
/* a corda e as pontas do arco seguem a mão que puxa. Na soltura a corda estala, passa do ponto e treme; a flecha encaixada some quando a de verdade sai */
const CORDA=.207,cMi=V(),cPu=V(),cGi=new T.Quaternion(),PARAB=V(0,-1,0);
function corda(p,e){
 if(p.fer!='fA')return;const t=e.golpe>=0&&e.tipo=='arco'?e.golpe:-1;let x=0,y=CORDA,z=0,f=0;
 if(t>=0&&t<.5){cMi.copy(p.fM.position).applyQuaternion(p.aD.quaternion).add(p.aD.position).applyQuaternion(p.bD.quaternion).add(p.bD.position);cPu.copy(p.fA.position).applyQuaternion(p.aE.quaternion).add(p.aE.position).applyQuaternion(p.bE.quaternion).add(p.bE.position);
  cMi.sub(cPu).applyQuaternion(cGi.copy(p.bE.quaternion).multiply(p.aE.quaternion).multiply(p.fA.quaternion).invert());const q=cMi.y<CORDA-.05?0:clamp(1.7-hypot(cMi.x,cMi.z)/.1,0,1);x=cMi.x*q;z=cMi.z*q;y=lerp(CORDA,clamp(cMi.y,CORDA,.62),q);p.pux=y-CORDA;f=q>.6}
 else if(t>=.5&&p.pux){const s=(t-.5)*.8;y+=p.pux*Math.exp(-s*42)*cos(s*140);f=t<.53}
 p.fN.position.set(x,y,z);p.fC.rotation.x=(CORDA-y)*.8;p.fB.rotation.x=(y-CORDA)*.8;
 f=f&&p===H;p.fF.scale.setScalar(f?1:1e-4);if(f)p.fF.quaternion.setFromUnitVectors(PARAB,cPu.set(.032-x,-y,-z).normalize())}
/* junta tudo e passa de uma pose para a outra sem tranco. Vale para mim e para os outros jogadores */
/* o que balança sozinho: mochila, cabelo comprido e ponta do lenço. Cada um é uma mola empurrada pelo passo, pela curva e pelo vento de quem corre */
function balancaP(p,e,dt){
 if(!p.mo)return;const d=clamp(dt,.001,.05),q=p.bal||(p.bal={y:p.quadril.position.y,v:0,a:p.g.rotation.y,w:0,vel:e.vel||0,m:[0,0,0,0],c:[0,0,0,0],l:[0,0,0,0]}),y=p.quadril.position.y+(e.y||0),v=clamp((y-q.y)/d,-9,9),ay=clamp((v-q.v)/d,-60,60),wy=clamp(dif(q.a,p.g.rotation.y)/d,-9,9),av=clamp(((e.vel||0)-q.vel)/d,-25,25),vel=min(9,e.vel||0),re=p.re||0;q.y=y;q.v=v;q.a=p.g.rotation.y;q.vel=e.vel||0;
 const mol=(s,ax,az,k,c,l0,l1,l2)=>{const n=dt>.02?2:1,h=d/n;for(let i=0;i<n;i++){s[1]+=((ax-s[0])*k-s[1]*c)*h;s[0]=clamp(s[0]+s[1]*h,l0,l1);s[3]+=((az-s[2])*k-s[3]*c)*h;s[2]=clamp(s[2]+s[3]*h,-l2,l2)}},ro=p.corpo.rotation,cx=p.cab.rotation,inc=ro.x+cx.x;
 mol(q.m,clamp(-ay*.0022,-.09,.09)-av*.003,-wy*.018-ro.z*.3,210,13,-.05,.12,.10);p.mo.rotation.set(q.m[0],0,q.m[2]);p.mo.position.y=.37-clamp(q.m[1]*.004,-.018,.018);
 mol(q.c,-inc*.7+vel*.052+clamp(-v*.07,-.1,.6)+sin(re*3.1)*.012*vel*.3,wy*.075-ro.y*.35-(ro.z+cx.z)*.8,52,6.2,-.10,1.05,.55);p.cR.rotation.set(q.c[0],0,q.c[2]);
 mol(q.l,-inc*.5-av*.020+clamp(v*.05,-.6,.05)-abs(sin(re*4.3+1))*.018*vel,wy*.10-ro.z*.7+sin(re*5.7)*.016*vel,90,6,-.85,.04,.6);p.lE.rotation.set(q.l[0],0,q.l[2])}
function poseia(p,e,dt){
 {const v=e.modo==2?3:e.modo?0:e.vel||0;p.can=clamp((p.can||0)+dt*(v>5?.16:e.golpe>=0?.10:-.14),0,1);if(p.re===undefined){p.re=random()*40;p.sem=random()*6}p.re+=dt*(1+1.9*p.can)}
 if(e.modo==1)rema(p,e.rem,e.e,e.fixo);else if(e.modo==2)nada(p,e.t,e.vel>.5);
 else{p.noAr=e.ar?(p.noAr||0)+dt:0;if(!e.ar&&(p.voou||0)>.12&&(p.vq||0)<-3){p.pouso=.3;p.forca=min(1,-p.vq/9);if(e.x!==undefined)solta(e.x,e.y+.05,e.z,POEIRA[chaoTipo(e.x,e.z,e.y)],round(5+6*p.forca),{f:1.7,vy:.7,g:-2.5,s:.075,c:.9,e:.5,v:.55})}p.voou=p.noAr;if(e.ar)p.vq=e.vy;
  if(e.ar&&p.noAr>.05){salta(p,e.vy,e.vel);agac=0}else anima(p,e.vel,e.passo);
  if(e.golpe>=0)gesto(p,e.tipo||'luta',e.golpe,1-ss(.4,2.5,e.vel));else if(e.mart>=0)gesto(p,'martelo',e.mart,1-ss(.4,2.5,e.vel));else if(e.pega>=0)gesto(p,e.tp||'chao',e.pega);else if(e.arr)gesto(p,'bau',(uT.value*1.4)%1);
  if(dt>1e-4){const v=e.vel||0,a=clamp((v-(p.va??v))/dt,-30,30),w=clamp(dif(p.ya??p.g.rotation.y,p.g.rotation.y)/dt,-7,7),k=firme(9,dt);p.va=v;p.ya=p.g.rotation.y;p.la=lerp(p.la||0,a*.0075,k);p.lw=lerp(p.lw||0,w*min(1,v/5)*.045,k)}if(!(e.ar&&p.noAr>.05)&&!(e.golpe>=0)){p.corpo.rotation.x+=p.la||0;p.quadril.rotation.z-=(p.lw||0)*.7;p.corpo.rotation.z-=(p.lw||0)*.6;p.cab.rotation.z+=(p.lw||0)*.9;p.cab.rotation.y+=(p.lw||0)*1.1;p.cab.rotation.x-=(p.la||0)*.6}
  {const d=e.dor>0?e.dor*e.dor:0;if(d>.02){p.corpo.rotation.x-=.34*d;p.corpo.rotation.z+=.1*d;p.cab.rotation.x+=.3*d;p.bE.rotation.z+=.35*d;p.bD.rotation.z-=.35*d}const m=e.dor>.74?mPeF:mPe;const q=p.fan?mFanta(m):m;if(p.malha.material!==q)p.malha.material=q}
  p.pouso=max(0,(p.pouso||0)-dt);const h=agac+(p.pouso>0?sin(PI*pow(p.pouso/.3,.6))*.2*p.forca:0);if(!(e.ar&&p.noAr>.05))dobra(p,h);if(p.pouso>0)p.corpo.rotation.x+=h*.9}
 {const m=e.modo==1,g=e.golpe>=0||e.mart>=0,fE=m||p.fer=='fA'||g&&p.fer!=null||e.pega>=0||e.arr,fD=m||p.fer!=null&&p.fer!='fA'||e.pega>=0||e.arr||p.fer=='fA'&&g||g&&e.tipo=='luta';p.gE.rotation.set(0,0,fE?0:.92);p.gD.rotation.set(0,0,fD?0:-.92)}
 if(!p.qA){p.qA=NG.map(k=>p[k].quaternion.clone());p.hA=p.quadril.position.y}
 const k=dt<1e-4?1:firme(e.golpe>=0||e.mart>=0?52:e.modo==0&&!e.ar&&e.vel>1?lerp(44,78,ss(2,8,e.vel)):30,dt);NG.forEach((n,i)=>{p[n].quaternion.copy(p.qA[i].slerp(p[n].quaternion,k))});p.hA=p.quadril.position.y=lerp(p.hA,p.quadril.position.y,k);p.hX=p.quadril.position.x=lerp(p.hX||0,p.quadril.position.x,k);balancaP(p,e,dt);corda(p,e);if(p===H)p.col=!!J.feitos.colete;const g=soFer(p.malha.geometry,p);if(g!==p.malha.geometry)p.malha.geometry=g}
/* ───────── arbusto vivo: cada um é uma mola. Quem encosta empurra os ramos para fora; quando sai, eles voltam balançando. Vale nas três qualidades e só gasta quando alguém está perto ───────── */
const MOVE=[];
const balanca=(n,f=1)=>{const b=n.bl||(n.bl={x:0,z:0,s:0,v:0,t:0,d:false});b.t=max(b.t,f);b.v+=4*f;b.on=true};
function moitas(dt){
 MOVE.length=0;if(PL.chao&&!PL.bordo&&!PL.nada&&!morto)MOVE.push(PL.x,PL.y,PL.z,PL.vel);
 for(const P of PAR.values())if(P.on&&!P.modo&&hypot(P.x-PL.x,P.z-PL.z)<34)MOVE.push(P.x,P.y,P.z,P.buf.length?P.buf[P.buf.length-1].a[5]:0);
 for(const L_ of[BI,GD])for(const o of L_.values())if(o.y!=null&&hypot(o.x-PL.x,o.z-PL.z)<30)MOVE.push(o.x,o.y,o.z,3);
 dt=min(dt,.05);
 for(const I of ISL){if(hypot(PL.x-I.x,PL.z-I.z)>I.m.r+34)continue;for(const m of I.peq){const V_=m.userData.V;if(!V_||!V_.B||!V_.L||!m.visible)continue;
  for(let i=0;i<V_.n;i++){const n=V_.L[i],R_=1.02*n.s+.28,y=n.y-I.sink;if(!V_.K[i]||abs(n.x-PL.x)>36||abs(n.z-PL.z)>36){if(n.bl){n.bl=null;V_.B.fill(0,i*4,i*4+4);V_.suja=true}continue}let q=-1,bd=R_;
   for(let j=0;j<MOVE.length;j+=4){const d=hypot(MOVE[j]-n.x,MOVE[j+2]-n.z);if(d<bd&&abs(MOVE[j+1]-y)<1.1){bd=d;q=j}}
   let b=n.bl;if(q<0&&(!b||!b.on))continue;if(!b)b=n.bl={x:0,z:0,s:0,v:0,t:0,d:false};
   if(q>=0){const dx=(MOVE[q]-n.x)/n.s,dz=(MOVE[q+2]-n.z)/n.s,c=cos(n.ry),s=sin(n.ry),X=dx*c-dz*s,Z=dx*s+dz*c,w=b.d?min(1,dt*16):1,ve=MOVE[q+3];b.x+=(X-b.x)*w;b.z+=(Z-b.z)*w;b.t=min(.6,b.t+ve*dt*.5);
    // para onde a pessoa anda: os galhos são levados nesse rumo, e a moita inteira se inclina um pouco
    if(b.ux!==undefined){const mx=MOVE[q]-b.ux,mz=MOVE[q+2]-b.uz,l=hypot(mx,mz);if(l>.004&&l<1.5){const wx=mx/l,wz=mz/l;b.rw=Math.atan2(wx*s+wz*c,wx*c-wz*s);b.wx=wx;b.wz=wz}}b.ux=MOVE[q];b.uz=MOVE[q+2];
    if(!b.d)b.fo=ve>1.5?ve>5?4:3:0;if(b.fo>0&&bd<R_*.72){soltaFolha(n.x+dx*.6*n.s,y+.6*n.s,n.z+dz*.6*n.s,b.fo,.75*n.s,.7+ve*.1,b.wx||0,b.wz||0);b.fo=0}}
   else b.ux=undefined;
   b.d=q>=0;const al=b.d?1-ss(R_*.5,R_,bd):0,k=b.d?130:105,c=b.d?17:7.5;b.v+=((al-b.s)*k-b.v*c)*dt;b.s=clamp(b.s+b.v*dt,-.5,1.1);const il=b.d&&MOVE[q+3]>.4?al*(.09+.07*min(1,MOVE[q+3]/7)):0;for(const e of['ix','iz']){const v=e+'v',ab=il*(e=='ix'?b.wx||0:b.wz||0);b[v]=(b[v]||0)+((ab-(b[e]||0))*95-(b[v]||0)*7)*dt;b[e]=(b[e]||0)+b[v]*dt}b.t*=Math.exp(-dt*(b.d?2.6:2.2));
   b.on=b.d||abs(b.s)>.004||abs(b.v)>.03||b.t>.01||abs(b.ix)+abs(b.iz)>.002;if(n.k>.99&&!n.nasce&&!(n.murcha>0)){n.tx=b.on?b.iz:0;n.tz=b.on?-b.ix:0;poe(n)}const j=i*4;V_.B[j]=b.x;V_.B[j+1]=b.z;V_.B[j+2]=b.on?b.s:0;V_.B[j+3]=b.on?floor(((b.rw||0)/(2*PI)+1)%1*64)+min(.95,b.t):0;V_.suja=true}}}}
function natureza(dt){moitas(dt);for(const I of ISL){if(hypot(PL.x-I.x,PL.z-I.z)>I.m.r+260)continue;for(const n of I.nos){
  if(n.sac>0&&n.tipo=='arbusto'){n.sac=0;balanca(n)}
  if(n.sac>0){n.sac-=dt;const k=max(0,n.sac)*.28;n.tx=sin(n.sac*48)*k;n.tz=cos(n.sac*40)*k;poe(n)}
  if(n.cai){n.cai+=dt;const k=min(1,n.cai/.95),a=k*k*1.5;n.tx=cos(n.dir)*a;n.tz=-sin(n.dir)*a;if(n.cai>1.5)n.k=max(0,1-(n.cai-1.5)*2.5);poe(n);if(n.cai>.95&&!n.po){n.po=1;if(hypot(PL.x-n.x,PL.z-n.z)<70){solta(n.x+sin(n.dir)*3,n.y-I.sink+.5,n.z+cos(n.dir)*3,'#5aa648',18,{e:2.4})}}if(n.k<=0){n.cai=0;n.po=0;n.tx=n.tz=0}}
  if(n.murcha>0){n.murcha-=dt;n.k=max(0,n.murcha/.28);poe(n)}
  if(n.nasce){n.nasce+=dt;n.murcha=0;n.k=min(1,n.nasce/1.2);const fim=n.k>=1;if(n.tipo=='arbusto'){const u=n.k-1;n.k=max(.02,1+2.4*u*u*u+1.4*u*u)}poe(n);if(fim)n.nasce=0}}}}
function corpo(dt){
 J.fome=max(0,J.fome-dt*100/CORPO.fome);J.sede=max(0,J.sede-dt*100/CORPO.sede);
 if(J.fome<=0||J.sede<=0){J.hp=max(1,J.hp-dt*1.6)}else if(J.fome>45&&J.sede>45)J.hp=min(maxV(),J.hp+dt*1.1);
 if(ISL.some(I=>I.f&1&&hypot(PL.x-I.x-I.lg.fogueira[0],PL.z-I.z-I.lg.fogueira[1])<5))J.hp=min(maxV(),J.hp+dt*7);
 PL.cd-=dt;PL.dor=max(0,PL.dor-dt*1.8);if(PL.golpe>=0){const g0=PL.golpe,li=PL.lida&&PL.tipo!='arco';PL.golpe+=dt/(PL.tipo=='arco'?.8:li?LIDA:.48);if(li&&g0<.3&&PL.golpe>=.3)SOM.golpe('machado');if(MIRA){PL.golpe=min(PL.golpe,.46);PL.guarda=2.2}if(!PL.bateu&&PL.golpe>.5){PL.bateu=true;acerta()}if(PL.golpe>=1)PL.golpe=-1}
 PL.passo+=dt*(PL.bordo?4:cadencia(PL.vel));H.g.rotation.order='YXZ';
 if(PL.pega>=0&&(PL.pega+=dt/.72)>=1||PL.vel>3)PL.pega=-1;if(PL.vel>3)PL.mart=PL.ab=-1;martelando(dt);if((PL.guarda-=dt)<0&&PL.guarda>-9){PL.guarda=-10;empunha(H,ferBase())}
 aljava(H,ARMA);const mao=PL.bordo||PL.nada||arromba;if(mao)empunha(H,null);else if(H.fer===null&&PL.guarda<=-10)empunha(H,ferBase());
 if(PL.bordo){const v=V(0,.2,-1.38).multiplyScalar(jg.g.scale.x).applyEuler(jg.g.rotation);H.g.position.copy(jg.g.position).add(v);H.g.rotation.copy(jg.g.rotation);poseia(H,{modo:1,e:jg.g.scale.x,rem:PL.vel>.1?sin(uT.value*4)*.28:0},dt)}
 else{const av=PL.nada?0:PL.golpe>=0?chega(PL.alvo&&(PL.alvo.n||PL.alvo.e||PL.alvo.p||PL.alvo.g),PL.tipo,PL.x,PL.z,PL.golpe):PL.pega>=0?chega(PL.pegaEm,'chao',PL.x,PL.z,PL.pega):0;H.g.position.set(PL.x+sin(PL.yaw)*av,PL.y,PL.z+cos(PL.yaw)*av);H.g.rotation.set(PL.nada?1.08:0,PL.yaw,0);
  if(PL.nada){H.g.position.y+=.62;poseia(H,{modo:2,t:uT.value*(PL.vel>.5?6:2.5),vel:PL.vel},dt);if(PL.vel>1&&random()<dt*7)solta(PL.x,.05,PL.z,'#f2fffd',2,{f:1.2,vy:1.6,s:.045,v:.6})}
  else{poseia(H,{modo:0,vel:PL.vel,passo:PL.passo,golpe:PL.golpe,tipo:PL.tipo,pega:PL.ab>=0?PL.ab:PL.pega,tp:PL.ab>=0?'tampa':PL.tp,mart:PL.mart,dor:PL.dor,arr:!!arromba,ar:!PL.chao,vy:PL.vy,x:PL.x,y:PL.y,z:PL.z},dt);if(PL.chao&&PL.vel>5&&random()<dt*9)PL.mo||solta(PL.x,PL.y+.08,PL.z,POEIRA[chaoTipo(PL.x,PL.z,PL.y)],1,{f:.7,vy:.7,g:-1.6,s:.045,c:1.4,v:.5,a:.7})}}}
/* martelar: três batidas, cada uma com lascas e som. Vale ao colocar uma peça e ao construir na mesa */
function martela(){if(PL.bordo||PL.nada||morto)return;PL.mart=0;PL.pega=PL.golpe=-1;PL.guarda=1.3;empunha(H,'fH')}
function martelando(dt){if(!(PL.mart>=0))return;const a=PL.mart;PL.mart+=dt/1.2;for(const b of BATE)if(a<b&&PL.mart>=b){SOM.martelo();solta(PL.x+sin(PL.yaw)*.62,PL.y+1.12,PL.z+cos(PL.yaw)*.62,'#e2b87c',5,{s:.04,f:2.2,vy:2,q:PL.y+.06,v:.7,e:.12})}if(PL.mart>=1)PL.mart=-1}
/* com a janela do baú ou da mesa aberta o corpo continua: mãos na tampa, martelo na bancada */
function naJanela(dt){
 const b=estado=='base'&&!CXA&&MINHA&&MINHA.bau;if(b){if(!(PL.ab>=0))PL.ab=0;PL.ab=min(.85,PL.ab+dt/.8);PL.guarda=.4}else if(PL.ab>=0&&(PL.ab+=dt*.5)>=1)PL.ab=-1;
 if(estado=='base'||estado=='mesa')if(!PL.bordo&&!PL.nada&&!morto){martelando(dt);if(PL.mart<0&&!b&&H.fer=='fH')empunha(H,ferBase());poseia(H,{modo:0,vel:0,passo:0,golpe:-1,mart:PL.mart,pega:PL.ab>=0?PL.ab:-1,tp:'tampa',x:PL.x,y:PL.y,z:PL.z,vy:0},dt)}}
/* tampa com peso: abre, passa um pouco do ponto e volta; ao fechar, dá uma quicada */
const mola=(o,a,dt)=>{for(let t=dt;t>0;t-=.02){const h=min(t,.02);o.v=((o.v||0)+(a-o.a)*95*h)*Math.exp(-7.5*h);o.a+=o.v*h;if(o.a<0){o.a=0;o.v*=-.32}}return abs(o.v)>.01||abs(a-o.a)>.004};
let tFum=0,fogoP=null;
/* rastro de espuma atrás das jangadas: uma chamada de desenho para todas, só quando alguma anda */
const NR=8,mRas=(()=>{const p=[],ix=[];for(let j=0;j<=9;j++)for(let i=0;i<=4;i++)p.push((i/4-.5)*(5.4+j*.75),0,3.2-j*1.75);for(let j=0;j<9;j++)for(let i=0;i<4;i++){const a=j*5+i;ix.push(a,a+1,a+5,a+1,a+6,a+5)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aV',new T.InstancedBufferAttribute(new Float32Array(NR),1));g.setIndex(ix);
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`uniform float uT;attribute float aV;varying vec2 vL,vP;varying float vV,vD;void main(){vL=position.xz;vV=aV;vec4 w=instanceMatrix*vec4(position,1.);vec2 p=w.xz;vP=p;
 w.y=.3*sin(p.x*.11+uT*.9)+.22*sin(p.y*.14-uT*1.1+p.x*.05)+.12*sin((p.x+p.y)*.23+uT*1.7)+.07*sin((p.x-p.y)*.5+uT*2.1)+.07;vec4 q=viewMatrix*w;vD=-q.z;gl_Position=projectionMatrix*q;}`,
 fragmentShader:`uniform sampler2D uN;uniform vec3 uHor;uniform vec2 uF;uniform float uLuz,uT;varying vec2 vL,vP;varying float vV,vD;void main(){float t=max(0.,2.2-vL.y),s=abs(vL.x);vec4 e=texture2D(uN,vP*.034);
 float l=smoothstep(.75+t*.05,.0,abs(s-(1.75+t*.2)))*exp(-t*.13),m=smoothstep(2.1+t*.06,.3,s)*exp(-t*.24)*step(vL.y,-1.6);
 float a=(l*.9+m*.85)*(.22+.95*smoothstep(.36,.66,e.g*.7+e.r*.3)+.3*e.b)*vV*smoothstep(3.2,2.4,vL.y)*(1.-smoothstep(uF.x,uF.y,vD));gl_FragColor=vec4(vec3(.96,1.,.99)*mix(.32,1.,uLuz),min(a,.92));
 #include <colorspace_fragment>
}`}),NR);m.frustumCulled=false;m.renderOrder=6;m.count=1;m.visible=false;S.add(m);return m})();
/* gaivotas em volta da ilha mais próxima, só de dia: 1 chamada e 24 triângulos */
const mGai=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.38, 0,0,-.3, .62,0,.02, .62,0,.02, 0,0,-.3, 1.25,0,-.22, 0,0,.38, -.62,0,.02, 0,0,-.3, -.62,0,.02, -1.25,0,-.22, 0,0,-.3],3));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`uniform float uT;varying float vA,vD;void main(){vec3 p=position;float a=abs(p.x),f=instanceMatrix[3].x*.7+instanceMatrix[3].y,b=smoothstep(-.35,.5,sin(uT*.45+f));p.y+=a*a*.16*(1.-b)+a*sin(uT*8.+f)*.55*b;vA=a;vec4 q=viewMatrix*instanceMatrix*vec4(p,1.);vD=-q.z;gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform vec3 uHor;uniform vec2 uF;uniform float uLuz;varying float vA,vD;void main(){gl_FragColor=vec4(mix(mix(vec3(1.),vec3(.5,.54,.6),smoothstep(.85,1.2,vA))*mix(.3,1.,uLuz),uHor,smoothstep(uF.x,uF.y,vD)),1.);
 #include <colorspace_fragment>
}`}),6);m.frustumCulled=false;m.visible=false;S.add(m);return m})();
function gaivotas(){const c=estado=='inicio'?ISL[0]:PL;let I=null,md=230;for(const q of ISL){const d=hypot(q.x-c.x,q.z-c.z);if(d<md&&q.m.b!='vulcao'){md=d;I=q}}mGai.visible=!!I&&U.uLuz.value>.55&&!leve;if(!mGai.visible)return;
 for(let i=0;i<6;i++){const t=uT.value*(.16+i*.013)*(i%2?1:-1)+i*1.7,r=16+i*4.5+sin(uT.value*.13+i)*4,x=I.x+cos(t)*r,z=I.z+sin(t)*r;mGai.setMatrixAt(i,mat4(x,15+i*1.5+sin(uT.value*.3+i*2)*1.5,z,-t+(i%2?0:PI),1.5,0,i%2?.3:-.3))}mGai.instanceMatrix.needsUpdate=true}
/* ───────── vida nas ilhas: cardume no raso, borboletas de dia, vaga-lumes à noite e passarinhos que voam quando alguém chega. Um material só, uma chamada por tipo ───────── */
// aP: [quanto dobra como asa, quanto balança como rabo]; aM: fase, batida, ritmo e brilho próprio
const mViva=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`uniform float uT;attribute vec3 color,aK;attribute vec2 aP;attribute vec4 aM;varying vec3 vC;varying float vD,vG;void main(){vec3 p=position;
 if(aP.x>0.){float w=abs(p.x),g=aM.y>=0.?.25+aM.y*sin(uT*aM.z+aM.x):-1.25;p.x=sign(p.x)*w*cos(g);p.y+=w*sin(g);}
 p.x+=aP.y*sin(uT*aM.z*.6+aM.x)*.22;vC=mix(color*aK,aK,aM.w);vG=aM.w*(.55+.45*sin(uT*2.3+aM.x*3.));vec4 q=viewMatrix*instanceMatrix*vec4(p,1.);if(aM.w>.5){q=viewMatrix*vec4(instanceMatrix[3].xyz,1.);q.xy+=position.xz*length(instanceMatrix[0].xyz)*.8;}vD=-q.z;gl_Position=projectionMatrix*q;}`,
 fragmentShader:`uniform vec3 uHor;uniform vec2 uF;uniform float uLuz;varying vec3 vC;varying float vD,vG;void main(){gl_FragColor=vec4(mix(vC*(mix(.26,1.,uLuz)+vG*3.4),uHor,smoothstep(uF.x,uF.y,vD)),1.);
 #include <colorspace_fragment>
}`});
function bandoDe(n,ps){const pos=[],cor=[],ap=[];for(const[g,k,w,r]of ps){const q=junta([P(g,k,[0,0,0],[0,0,0],1,.04)]).attributes;pos.push(...q.position.array);cor.push(...q.color.array);for(let i=0;i<q.position.count;i++)ap.push(w,r)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cor,3));g.setAttribute('aP',new T.Float32BufferAttribute(ap,2));g.setAttribute('aK',new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3));g.setAttribute('aM',new T.InstancedBufferAttribute(new Float32Array(n*4),4));
 const m=new T.InstancedMesh(g,mViva,n);m.frustumCulled=false;m.visible=false;for(let i=0;i<n;i++)m.setMatrixAt(i,zero);S.add(m);return m}
const triG=(...v)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));return g};
const metade=s=>triG(0,0,.24,.055,0,0,0,.1*s,0, 0,0,.24,0,.1*s,0,-.055,0,0, 0,0,-.24,0,.1*s,0,.055,0,0, 0,0,-.24,-.055,0,0,0,.1*s,0);
const NPX=13,NVO=12,NPS=8,
 mPei=bandoDe(NPX,[[metade(1),'#ffffff',0,0],[metade(-1),'#fff6e2',0,0],[triG(0,0,-.16,0,.12,-.38,0,-.12,-.38),'#dddddd',0,1],[triG(0,.07,.06,0,.16,-.08,0,.06,-.12),'#cccccc',0,0]]),
 mVoa=bandoDe(NVO,[[triG(0,0,.03,.17,0,.13,.15,0,-.02,0,0,.03,.15,0,-.02,.02,0,-.05),'#ffffff',1,0],[triG(0,0,.03,-.15,0,-.02,-.17,0,.13,0,0,.03,-.02,0,-.05,-.15,0,-.02),'#ffffff',1,0],[triG(0,0,-.02,.11,0,-.13,.02,0,-.12,0,0,-.02,-.02,0,-.12,-.11,0,-.13),'#cfcfcf',1,0],[new T.OctahedronGeometry(1,0).scale(.014,.014,.08),'#3a2c26',0,0]]),
 mPas=bandoDe(NPS,[[new T.OctahedronGeometry(1,0).scale(.085,.085,.15).translate(0,.11,0),'#ffffff',0,0],[new T.OctahedronGeometry(.07,0).translate(0,.2,.12),'#f4f4f4',0,0],[new T.ConeGeometry(.022,.07,3).rotateX(PI/2).translate(0,.195,.21),'#e8932c',0,0],[triG(.03,.13,.08,.3,.13,-.02,.03,.13,-.09),'#c9c9c9',1,0],[triG(-.03,.13,.08,-.03,.13,-.09,-.3,.13,-.02),'#c9c9c9',1,0],[triG(-.045,.12,-.24,.045,.12,-.24,0,.11,-.08),'#9a9a9a',0,0],[triG(.02,.0,.01,.03,.07,.0,.04,.0,.02,-.04,.0,.02,-.03,.07,.0,-.02,.0,.01),'#8a5a34',0,0]]);
const VIV={pei:[],voa:[],pas:[],cen:null,tC:0,tP:0,salto:-1,tS:4,noite:-1},cPe=['#ff9a4a','#ffd35c','#6fc7e8','#ff7a66','#9fd0ff'],cBo=['#ffb347','#ff7a9a','#7cc8ff','#fff1c9','#c79bff','#ffe05c'],cPa={tropical:['#ffcf3f','#3fb7a6','#ff7a5c','#6fa8ff'],mata:['#8fd14f','#ffcf3f','#ff7a5c','#5fb8d8'],praia:['#ffffff','#e6dccb','#ffcf8a','#d9e4ea'],gelo:['#ffffff','#cfdde8','#8fa6b8','#eef5fb']};
const pint=(m,i,k)=>{cT.set(k);m.geometry.attributes.aK.setXYZ(i,cT.r,cT.g,cT.b);m.geometry.attributes.aK.needsUpdate=true};
for(let i=0;i<NPX;i++){VIV.pei.push({a:random()*6.28,r:.5+random()*1.9,v:.5+random()*.5,y:random(),fx:0,fz:0});pint(mPei,i,i==NPX-1?'#ff8f3f':cPe[i%5])}
for(let i=0;i<NVO;i++)VIV.voa.push({x:1e6,z:0,y:0,f:random()*9});for(let i=0;i<NPS;i++)VIV.pas.push({x:0,y:0,z:0,e:0,t:0,yaw:random()*6,f:random()*9});
const ilhaPerto=q=>{let I=null,md=q;for(const i of ISL){const d=hypot(i.x-PL.x,i.z-PL.z)-i.m.r;if(d<md){md=d;I=i}}return I};
function vidas(dt){
 const t=uT.value,I=leve||estado=='inicio'||medindo?null:ilhaPerto(26),V_=VIV,dia=U.uLuz.value>.45;if(!I||I.sink>1.2){mPei.visible=mVoa.visible=mPas.visible=false;V_.cen=null;return}const b=I.m.b;
 // cardume: procura um ponto raso na direção de quem joga e dá voltas; foge de quem entra na água
 if((V_.tC-=dt)<0){V_.tC=1.6;const a=atan2(PL.z-I.z,PL.x-I.x)+sin(t*.05)*.35;let r=I.m.r*.6,ok=null;for(;r<I.m.r*1.5;r+=.8){const h=altI(I,I.x+cos(a)*r,I.z+sin(a)*r)-I.sink;if(h<-.95){ok=[I.x+cos(a)*(r+1.2),I.z+sin(a)*(r+1.2)];break}}if(ok&&hypot(ok[0]-PL.x,ok[1]-PL.z)<48){if(!V_.cen||hypot(V_.cen[0]-ok[0],V_.cen[1]-ok[1])>25)V_.cen=[...ok];V_.alvo=ok}else V_.cen=null}
 mPei.visible=!!V_.cen&&b!='vulcao'&&CLI.nu<.8;if(mPei.visible){const C=V_.cen,q=1-Math.exp(-dt*.35);C[0]+=(V_.alvo[0]-C[0])*q;C[1]+=(V_.alvo[1]-C[1])*q;const am=mPei.geometry.attributes.aM;
  for(let i=0;i<NPX-1;i++){const p=V_.pei[i];p.a+=dt*p.v;const x0=C[0]+cos(p.a)*p.r*1.5,z0=C[1]+sin(p.a)*p.r,dx=x0+p.fx-PL.x,dz=z0+p.fz-PL.z,d=hypot(dx,dz)||1,s=d<3.4&&PL.y<.6?1:0;p.s=lerp(p.s||0,s,1-Math.exp(-dt*(s?9:1.2)));p.fx+=((s?dx/d*4:0)-p.fx)*(1-Math.exp(-dt*(s?5:.7)));p.fz+=((s?dz/d*4:0)-p.fz)*(1-Math.exp(-dt*(s?5:.7)));
   const x=x0+p.fx,z=z0+p.fz,vx=x-(p.X??x-.01),vz=z-(p.Z??z);p.X=x;p.Z=z;if(hypot(vx,vz)>1e-4)p.yaw=(p.yaw||0)+dif(p.yaw||0,atan2(vx,vz))*(1-Math.exp(-dt*9));const h=altI(I,x,z)-I.sink;mPei.setMatrixAt(i,mat4(x,max(-.5-p.y*.25,h+.16),z,p.yaw||0,h>-.42?1e-4:1.05));am.setXYZW(i,p.a,1,9+p.s*14,0)}
  // de vez em quando um pula fora da água
  if(V_.salto<0){if((V_.tS-=dt)<0){V_.tS=5+random()*7;const a=random()*6.28,x=C[0]+cos(a)*3+(C[0]-I.x)*.09,z=C[1]+sin(a)*3+(C[1]-I.z)*.09;if(altI(I,x,z)-I.sink<-1){V_.salto=0;V_.sp=[x,z,random()*6.28];solta(x,ondaR(x,z)+.05,z,'#eefbff',6,{e:.15,f:1.1,vy:2,g:-8,s:.03,v:.4})}}mPei.setMatrixAt(NPX-1,zero)}
  else{const k=V_.salto+=dt/.95,[x,z,y]=V_.sp,X=x+sin(y)*k*1.9,Z=z+cos(y)*k*1.9;if(k>=1){V_.salto=-1;solta(X,ondaR(X,Z)+.05,Z,'#eefbff',8,{e:.2,f:1.3,vy:2.2,g:-8,s:.032,v:.42});mPei.setMatrixAt(NPX-1,zero)}else{mPei.setMatrixAt(NPX-1,mat4(X,ondaR(X,Z)-.1+sin(PI*k)*1.15,Z,y,1.7,lerp(-1.05,1.05,k)*1,0));am.setXYZW(NPX-1,k,1,26,0)}}
  mPei.instanceMatrix.needsUpdate=am.needsUpdate=true}
 // borboletas e vaga-lumes: cada um fica em volta de um ponto e muda de lugar quando você se afasta
 const verde=b=='tropical'||b=='mata';mVoa.visible=verde&&CLI.nu<.35;if(mVoa.visible){const am=mVoa.geometry.attributes.aM,n=dia?0:1;if(V_.noite!==n){V_.noite=n;for(let i=0;i<NVO;i++){pint(mVoa,i,n?'#e8ff7a':cBo[i%6]);V_.voa[i].x=1e6}}
  for(let i=0;i<NVO;i++){const p=V_.voa[i];if(hypot(p.x-PL.x,p.z-PL.z)>17){const a=random()*6.28,r=3+random()*9,x=PL.x+cos(a)*r,z=PL.z+sin(a)*r,h=altI(I,x,z);if(h>1.5&&h-I.sink>.6){p.x=x;p.z=z;p.y=h-I.sink+.55+random()*.8;p.e=0}else{mVoa.setMatrixAt(i,zero);continue}}p.e=min(1,(p.e||0)+dt);
   const f=p.f,x=p.x+sin(t*.7+f)*1.3+sin(t*1.9+f*2)*.35,z=p.z+cos(t*.6+f*1.4)*1.3+cos(t*2.1+f)*.3,y=p.y+sin(t*1.7+f)*.3+(n?0:abs(sin(t*3.1+f))*.12);mVoa.setMatrixAt(i,mat4(x,y,z,atan2(x-(p.X??x),z-(p.Z??z-1)),p.e*(n?.5+.14*sin(t*2.3+f*3):1.15),n?0:-.25));p.X=x;p.Z=z;am.setXYZW(i,f,n?.2:1.05,n?5:17+i%4*2,n)}
  mVoa.instanceMatrix.needsUpdate=am.needsUpdate=true}
 // passarinhos: ciscam em grupo; quando alguém chega perto, levantam voo juntos e somem
 mPas.visible=dia&&b!='vulcao'&&CLI.nu<.6;if(mPas.visible){const am=mPas.geometry.attributes.aM,L=V_.pas;
  if((V_.tP-=dt)<0){V_.tP=2.5;if(L.every(p=>p.e!=1)&&(V_.I!==I||L.every(p=>p.e==3||hypot(p.x-PL.x,p.z-PL.z)>42||p.e==0&&!p.t)))for(let k=0;k<9;k++){const a=random()*6.28,r=15+random()*12,x=PL.x+cos(a)*r,z=PL.z+sin(a)*r;if(altI(I,x,z)<1||altI(I,x,z)-I.sink<.5||noPiso(I,x-I.x,z-I.z)||I.m.pier&&[[I.lg.farol,5],[I.lg.chuva,3.4],[I.lg.mesa,3],[I.lg.fogueira,3]].some(([q,r])=>hypot(x-I.x-q[0],z-I.z-q[1])<r)||I.nos.some(n=>n&&n.vivo&&hypot(n.x-x,n.z-z)<1.8))continue;V_.I=I;const c=cPa[b]||cPa.tropical;L.forEach((p,i)=>{const q=random()*6.28,s=.4+random()*1.5;Object.assign(p,{x:x+cos(q)*s,z:z+sin(q)*s,e:2,t:0,k:0});p.y=altI(I,p.x,p.z)-I.sink;pint(mPas,i,c[(i+floor(x))%4])});break}}
  L.forEach((p,i)=>{const d=hypot(p.x-PL.x,p.z-PL.z);if(p.e==2){p.k=min(1,p.k+dt*2);const h=altI(I,p.x,p.z)-I.sink;p.y=h;p.t-=dt;if(p.t<0){p.t=.7+random()*2.2;p.pu=.3;p.yaw+=(random()-.5)*2.6}if(p.pu>0){p.pu-=dt;p.x+=sin(p.yaw)*dt*.9;p.z+=cos(p.yaw)*dt*.9}const pu=max(0,p.pu||0)/.3;
     if(d<6.8||L.some(q=>q.e==1&&q.t>.12+i*.05)){p.e=1;p.t=0;const a=atan2(p.x-PL.x,p.z-PL.z)+(random()-.5)*.9;p.vx=sin(a);p.vz=cos(a);p.vy=2.4+random()*1.2}
     mPas.setMatrixAt(i,mat4(p.x,h+sin(pu*PI)*.16,p.z,p.yaw,p.k*1.05,max(0,sin(t*5+p.f*7)-.55)*1.5*(pu?0:1)));am.setXYZW(i,p.f,-1,0,0)}
    else if(p.e==1){p.t+=dt;const s=min(1,p.t*2.5)*6.2;p.x+=p.vx*s*dt;p.z+=p.vz*s*dt;p.y+=p.vy*dt*(1-.25*sin(p.t*3+p.f));if(p.t>5){p.e=3;p.t=0}mPas.setMatrixAt(i,mat4(p.x,p.y,p.z,atan2(p.vx,p.vz),1.05*ss(5,4,p.t),-.3));am.setXYZW(i,p.f,.95,24,0)}
    else mPas.setMatrixAt(i,zero)});mPas.instanceMatrix.needsUpdate=am.needsUpdate=true}}

/* ───────── chão que reage: capim que abre passagem, pegadas na areia, na neve e na cinza, e água que espirra no raso. Desligado na Leve ───────── */
// 0 nada (piso, píer, jangada), 1 areia, 2 neve, 3 cinza, 4 grama, 5 água rasa
function chaoTipo(x,z,y){const I=ilhaEm(x,z,1.7);if(!I)return 0;const h=altI(I,x,z)-I.sink;if(abs(y-h)>.2)return 0;if(h<ondaR(x,z)-.03)return 5;const b=I.m.b,X=x-I.x,Z=z-I.z;if(b=='gelo')return 2;return h<1.2||trilha(I.m,X,Z)>.5||b=='praia'&&tomChao(I.m,X,Z)<.5?b=='vulcao'?3:1:b=='vulcao'?3:4}
const POEIRA=['#d9c48d','#efd79b','#ffffff','#6b5f5c','#8fae6a','#eafcff'];
const NPG=96,mPeg=(()=>{const g=new T.PlaneGeometry(2,2).rotateX(-PI/2).rotateY(PI);g.setAttribute('aP',new T.InstancedBufferAttribute(new Float32Array(NPG*4),4));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute vec4 aP;uniform float uT;uniform vec3 uSol;varying vec2 vL,vS;varying float vA,vK,vE;void main(){vL=position.xz;vK=aP.z;vE=aP.w;float t=uT-aP.x;
 vec4 w=instanceMatrix*vec4(position,1.),v=viewMatrix*w;vA=(1.-smoothstep(.45,1.,t/max(aP.y,.01)))*(1.-smoothstep(26.,48.,-v.z));vS=vec2(dot(normalize(instanceMatrix[0].xyz),uSol),dot(normalize(instanceMatrix[2].xyz),uSol));
 gl_Position=projectionMatrix*v;vec4 b=projectionMatrix*vec4(v.xy,v.z+.05,1.);gl_Position.z=b.z/b.w*gl_Position.w;if(vA<.01||t<0.)gl_Position=vec4(2.,2.,2.,1.);}`,
 fragmentShader:`uniform float uLuz;varying vec2 vL,vS;varying float vA,vK,vE;void main(){vec2 a=(vL-vec2(.05*vE,.34))/vec2(.60,.50),b=(vL-vec2(0.,-.56))/vec2(.46,.30);float d=-log(exp(-5.*length(a))+exp(-5.*length(b)))/5.;
 vec2 n=normalize(d>length(b)-.12?b:a);float de=smoothstep(1.,.78,d),bo=smoothstep(.26,.04,abs(d-1.14)),l=dot(n,normalize(vS+1e-4));
 vec3 e=vK<1.5?vec3(.45,.29,.13):vK<2.5?vec3(.44,.57,.78):vec3(.06,.05,.055),c=vK<1.5?vec3(1.,.93,.72):vK<2.5?vec3(1.):vec3(.40,.36,.36);
 // dentro é fundo: o lado de onde vem o sol fica na sombra; na borda, o montinho empurrado pega luz
 float s=de*(.60+.24*l*smoothstep(.45,.95,d)+.07*step(.2,sin(vL.y*24.))),r=bo*(1.-de)*(.46+.34*l);gl_FragColor=vec4(mix(c,e,s/(s+r+.001))*mix(.16,1.,uLuz),max(s,r)*vA);
 #include <colorspace_fragment>
}`}),NPG);for(let i=0;i<NPG;i++)m.setMatrixAt(i,zero);m.frustumCulled=false;m.renderOrder=4;m.visible=false;S.add(m);return m})();
let iPeg=0,fimPeg=-9;const RAS=[],PGX=V(),PGY=V(),PGZ=V(),PGM=new T.Matrix4(),PGS=V();
function pegada(x,z,yaw,lado,k,molhada){const h=alt(x,z),i=iPeg++%NPG,v=molhada?7:k==2?55:38;PGY.set(alt(x-.25,z)-alt(x+.25,z),.5,alt(x,z-.25)-alt(x,z+.25)).normalize();PGZ.set(sin(yaw+lado*.1),0,cos(yaw+lado*.1)).addScaledVector(PGY,-(sin(yaw+lado*.1)*PGY.x+cos(yaw+lado*.1)*PGY.z)).normalize();PGX.crossVectors(PGY,PGZ);
 mPeg.setMatrixAt(i,PGM.makeBasis(PGX,PGY,PGZ).scale(PGS.set(.135,1,.215)).setPosition(x,h+.012,z));mPeg.instanceMatrix.needsUpdate=true;const a=mPeg.geometry.attributes.aP;a.setXYZW(i,uT.value,v,k,lado);a.needsUpdate=true;fimPeg=max(fimPeg,uT.value+v)}
function pisadas(o,vel,yaw,vale){o.mo=0;const n=floor(o.passo/PI);if(!vale){o.pp=n;return}const novo=o.pp!==undefined&&n!==o.pp;if(o.kc===undefined||novo||(vP+(o.id||0))%8==0)o.kc=chaoTipo(o.x,o.z,o.y);o.pp=n;
 if(o.kc==5){o.mo=.4+.5*min(1,vel/5.6);if(novo&&vel>.8){const c=vel>5?1:.35,l=n%2?-.11:.11,x=o.x+cos(yaw)*l,z=o.z-sin(yaw)*l;solta(x,ondaR(x,z)+.04,z,'#eafcff',c==1?9:4,{f:.8+1.5*c,vy:1.2+2*c,g:-9,s:.05,v:.55,e:.18,vx:sin(yaw)*vel*.22,vz:cos(yaw)*vel*.22})}}
 else if(novo&&vel>.8&&o.kc>0&&o.kc<4){const l=n%2?-1:1,x=o.x+cos(yaw)*.105*l,z=o.z-sin(yaw)*.105*l;pegada(x,z,yaw,l,o.kc,alt(x,z)<.34)}}
function chaoVivo(dt){
 if(leve||estado=='inicio'){mPeg.visible=false;PL.mo=0;return}
 const no=PL.chao&&!PL.bordo&&!PL.nada&&!morto,P=uPis.value,N=QA.agua>1?8:4,t=uT.value;let n=0;pisadas(PL,PL.vel,PL.yaw,no);
 for(const Q of PAR.values())if(Q.on)pisadas(Q,Q.buf.length?Q.buf[Q.buf.length-1].a[5]:0,Q.g.rotation.y,!Q.modo&&!Q.cr&&hypot(Q.x-PL.x,Q.z-PL.z)<42);
 mPeg.visible=t<fimPeg;
 // capim: onde estou agora e por onde passei há pouco, depois quem está mais perto
 if(no){P[n++].set(PL.x,PL.z,1,PL.y);const r=RAS[0];if(!r||hypot(r[0]-PL.x,r[1]-PL.z)>.8){RAS.unshift([PL.x,PL.z,t,PL.y]);if(RAS.length>N/2)RAS.length=N/2}}
 for(const r of RAS)if(n<N/2+1){const k=1-(t-r[2])/2.4;if(k>0)P[n++].set(r[0],r[1],k*k*(3-2*k)*.9,r[3])}
 for(const L_ of[PAR,BI,GD])for(const o of L_.values())if(n<N&&(L_!==PAR||o.on&&!o.modo)&&hypot(o.x-PL.x,o.z-PL.z)<24)P[n++].set(o.x,o.z,1,o.y);
 while(n<8)P[n++].z=0}
/* espuma em volta das estacas do píer, das jangadas paradas e de quem nada: 1 chamada para tudo, só com a água por perto */
const NA=56,mAro=(()=>{const g=new T.PlaneGeometry(2,2).rotateX(-PI/2);g.setAttribute('aO',new T.InstancedBufferAttribute(new Float32Array(NA*4),4));
 const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`uniform float uT;attribute vec4 aO;varying vec2 vL,vP;varying float vF,vD,vB,vI;void main(){vL=position.xz;vF=aO.y;vB=aO.z;vI=aO.w;vec2 c=instanceMatrix[3].xz;vec4 w=instanceMatrix*vec4(position,1.);vP=w.xz;
 w.y=(.3*sin(c.x*.11+uT*.9)+.22*sin(c.y*.14-uT*1.1+c.x*.05)+.12*sin((c.x+c.y)*.23+uT*1.7)+.07*sin((c.x-c.y)*.5+uT*2.1))*aO.x+.05;vec4 q=viewMatrix*w;vD=-q.z;gl_Position=projectionMatrix*q;}`,
 fragmentShader:`uniform sampler2D uN;uniform float uT,uLuz;varying vec2 vL,vP;varying float vF,vD,vB,vI;void main(){float d=length(vL),r=fract(uT*.42+vF),e=texture2D(uN,vP*.07+vF).r;
 float a=smoothstep(.2,.0,abs(d-vB-.03*sin(uT*2.2+vF*40.)))*.95+smoothstep(.09,.0,abs(d-mix(vB,.96,r)))*(1.-r)*.6;a*=smoothstep(.12,.55,e+.12)*(1.-smoothstep(45.,80.,vD))*smoothstep(1.,.85,d)*vI;gl_FragColor=vec4(vec3(.96,1.,.99)*mix(.32,1.,uLuz),a);
 #include <colorspace_fragment>
}`}),NA);m.frustumCulled=false;m.renderOrder=6;m.visible=false;S.add(m);return m})();
let tAro=0,nFix=0;const EST=[];
function aros(dt){
 const a=mAro.geometry.attributes.aO,bota=(i,x,z,r,k,b,f=.8)=>{mAro.setMatrixAt(i,mat4(x,0,z,0,r));a.setXYZW(i,k,abs(r==1.5||r==1.1?.3:(x*.37+z*.71)%1),b,f)},fundo=(x,z)=>clamp(-alt(x,z)/4,.12,1);
 tAro-=dt;if(tAro<=0){tAro=.7;EST.length=0;const c=estado=='inicio'?ISL[0]:PL;
  for(const I of ISL){const p=I.m.pier;if(!p||hypot(c.x-I.x,c.z-I.z-p.z0)>75)continue;for(let z=.4;z<12.5;z+=3.3)for(const k of[-1,1]){const x=I.x+k*1.35,q=I.z+p.z0+z;if(alt(x,q)<-.25)EST.push([x,q,.62,.42])}if(I.jan&&I.jan.visible)EST.push([I.x+VAGAS[0][0],I.z+p.z0+VAGAS[0][1],3.9,.68,.4])}
  EST.sort((a,b)=>hypot(a[0]-c.x,a[1]-c.z)-hypot(b[0]-c.x,b[1]-c.z));nFix=min(NA-10,EST.length);for(let i=0;i<nFix;i++){const[x,z,r,b,f]=EST[i];bota(i,x,z,r,fundo(x,z),b,f)}}
 let n=nFix;if(estado!='inicio'){if(PL.nada)bota(n++,PL.x+sin(PL.yaw)*.35,PL.z+cos(PL.yaw)*.35,1.5,fundo(PL.x,PL.z),.45);else if(PL.mo)bota(n++,PL.x,PL.z,1.1,fundo(PL.x,PL.z),.4,PL.mo);if(pronta()&&!PL.bordo&&hypot(B.x-PL.x,B.z-PL.z)<75)bota(n++,B.x,B.z,3.9,fundo(B.x,B.z),.68,.4);for(const P of PAR.values())if(P.on&&P.modo==2&&n<NA&&hypot(P.x-PL.x,P.z-PL.z)<75)bota(n++,P.x,P.z,1.5,fundo(P.x,P.z),.45);else if(P.mo&&n<NA)bota(n++,P.x,P.z,1.1,fundo(P.x,P.z),.4,P.mo)}
 if(estado!='inicio')for(const e of BI.values())if(e.f.mol&&n<NA&&hypot(e.x-PL.x,e.z-PL.z)<75)bota(n++,e.x,e.z,e.k==10?2.3:1.15,1,.52,e.cai?.4:min(1,(e.nas||0)*1.6));vulto();
 mAro.visible=n>0;if(n){mAro.count=n;mAro.instanceMatrix.needsUpdate=a.needsUpdate=true}}
const vR=new Map();
function rastros(dt){let n=0;const v=mRas.geometry.attributes.aV,bota=(o,x,z,yaw,vis)=>{let r=vR.get(o);if(!r)vR.set(o,r={x,z,v:0});const q=dt>0?min(12,hypot(x-r.x,z-r.z)/dt):0;r.v=lerp(r.v,q,1-Math.exp(-dt*2.5));r.x=x;r.z=z;if(!vis||r.v<.7||n>=NR||hypot(x-PL.x,z-PL.z)>160)return;mRas.setMatrixAt(n,mat4(x,0,z,yaw,1));v.array[n++]=ss(.6,5.5,r.v)};
 if(estado!='inicio'){bota(B,B.x,B.z,B.yaw,PL.bordo);for(const P of PAR.values())if(P.on)bota(P,P.r.position.x,P.r.position.z,P.r.rotation.y,P.r.visible);if(vR.size>PAR.size+4)for(const o of vR.keys())if(o!==B&&!PAR.has(o.id))vR.delete(o)}
 mRas.visible=n>0;if(n){mRas.count=n;mRas.instanceMatrix.needsUpdate=v.needsUpdate=true}}
// a coluna de fumaça fica no vulcão mais perto
const cLv=new T.Color();
function fumo(){const c=estado=='inicio'?ISL[0]:PL;let I=null,md=900;for(const q of ISL)if(q.m.b=='vulcao'&&q.g.visible){const d=hypot(c.x-q.x,c.z-q.z);if(d<md){md=d;I=q}}mFum.visible=!!I;if(!I)return;const n=[9,16,NFU][QL];mFum.count=n;mFum.material.uniforms.uNf.value=n;mFum.position.set(I.x,I.m.topo-3.6-I.sink,I.z)}
function efeitos(dt){
 tFum-=dt;if(tFum<=0){tFum=.16;fogoP=null;let md=70;const c=estado=='inicio'?ISL[0]:PL;for(const I of ISL){const d=hypot(c.x-I.x,c.z-I.z);if(I.m.b=='vulcao'&&d<130&&!leve&&random()<.34){const a=random()*6.28,r=random()*3.4,y=I.m.topo-3.3-I.sink;solta(I.x+cos(a)*r,y,I.z+sin(a)*r,cLv.set(random()<.5?'#ff9a2a':'#ff5a10').multiplyScalar(lerp(46,3.2,ss(.1,.75,U.uLuz.value))),QL==2?6:3,{e:.3,f:1.5,vy:6.2,g:-9.5,s:.075,v:1.5,q:y-.4})}if(I.fogo&&I.f&1&&d<md){md=d;fogoP=I}}
  if(fogoP){const f=fogoP.fogo.position;solta(fogoP.x+f.x,f.y+1-fogoP.sink,fogoP.z+f.z,'#ff9a3c',1,{e:.45,f:.35,vy:1.9,g:.5,s:.032,v:1.3})}}
 if(fogoP&&fogoP.m&&fogoP.fogo){const f=fogoP.fogo;const cl=1.25-U.uLuz.value,tr=sin(uT.value*11)*.12+sin(uT.value*23)*.09;brasa.intensity=38*(1+tr)*cl;brasa.position.set(fogoP.x+f.position.x,f.position.y+1.3-fogoP.sink,fogoP.z+f.position.z);f.scale.set(1+sin(uT.value*13)*.08,1+sin(uT.value*9)*.14,1);f.updateMatrixWorld()}else brasa.intensity=0;fumo();rastros(dt);chaoVivo(dt);aros(dt);gaivotas();riscos(dt);precipita(dt);vidas(dt);
 if(jg.leme.visible){const v=lerp(jg.vl||0,clamp((B.inc||0)*4.6,-.62,.62),firme(6,dt));jg.vl=v;for(const m of jg.folhas)m.rotation.y=v}
 {const bt=jg.tampa,q=bt.userData,ab=!!(CXA&&CXA.m)&&estado=='base'&&!CAR&&jg.casco.visible;if(q.a===undefined)q.a=0;if(ab&&!q.ab){SOM.bau();const p=jg.bau.localToWorld(kcP.set(.1,.8,0));solta(p.x,p.y,p.z,'#ffd35c',8,{e:.5,f:.6,vy:2,g:-3.5,s:.03,v:.8})}else if(!ab&&q.ab)SOM.fechaBau();q.ab=ab;if(mola(q,ab?1.72:0,dt))bt.rotation.x=-q.a}jg.ossos();
 naJanela(dt);if(MINHA&&MINHA.tampa){const bt=MINHA.tampa,q=bt.userData,ab=PL.ab>.2&&PL.ab<=.85&&estado=='base'&&!CXA;if(q.a===undefined)q.a=0;if(ab&&!q.ab)solta(MINHA.bau.x,MINHA.bau.y+.8,MINHA.bau.z,'#ffd35c',9,{e:.7,f:.7,vy:2.4,g:-3.5,s:.035,v:.9});q.ab=ab;if(mola(q,ab?1.75:0,dt)){bt.rotation.x=-q.a;bt.updateMatrixWorld();SPA.suja=true}}}

/* ───────── online ───────── */
const PAR=new Map(),ATRASO=190,MHUM=[],RTT=[],PROTOCOLO=38;
let cor=0,marN=0,meuId=0,tEnv=0,quieto=0,ultEnv='';
// quantos metros vale um ponto da tela a essa distância
const porPonto=d=>2*d*Math.tan(cam.fov*PI/360)/LH;
function poeNome(t,p,longe){const d=max(1,cam.position.distanceTo(p)),pt=(MOVEL?16:19)*ESC-(longe?4*ss(20,90,d):0),h=clamp(pt*porPonto(d),.1,4);t.scale.set(h*256/56,h,1);t.position.set(p.x,p.y+2.32+h*.5,p.z)}
function placa(t,c){const k=document.createElement('canvas');k.width=256;k.height=56;const x=k.getContext('2d');x.font='800 32px Nunito,system-ui,sans-serif';const w=min(240,x.measureText(t).width+34);x.fillStyle='#2a180cd9';x.beginPath();x.roundRect?x.roundRect(128-w/2,4,w,48,16):x.rect(128-w/2,4,w,48);x.fill();x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,30,226);const m=new T.CanvasTexture(k);m.colorSpace=T.SRGBColorSpace;return m}
function criaPar(id){
 const g=new T.Group(),p=boneco(pessoaGeo(0,0,visPad(0)));g.add(p.g);g.rotation.order='YXZ';
 const r=malhaJ(0,0);const tag=new T.Sprite(new T.SpriteMaterial({depthTest:false,fog:false,transparent:true}));soAqui(tag).renderOrder=10;tag.scale.set(3.4,.74,1);
 S.add(g,r,tag);const P={id,g,p,r,tag,det:true,buf:[],clk:0,passo:0,slot:-1,fem:0,vis:visPad(0),vela:-1,n:'',golpe:-1,gc:null,m:{},x:0,z:0,y:0,on:false};PAR.set(id,P);return P}
function tiraPar(P){if(SEL===P)seleciona(null);S.remove(P.g,P.r,P.tag);P.tag.material.map&&P.tag.material.map.dispose();P.tag.material.dispose();PAR.delete(P.id)}
function vestePar(P,s,v,n,f=P.fem,vi=P.vis){
 P.p.malha.geometry=pessoaGeo(s,f,vi,!P.det);
 if(P.slot!==s||P.vela!==v){P.r.geometry=moldeJ(s,v,1);P.r.scale.setScalar(v&1?JAN.vela:1)}
 if(P.slot!==s||P.n!==n){P.tag.material.map&&P.tag.material.map.dispose();P.tag.material.map=placa(n,CORES[s].h);P.tag.material.needsUpdate=true}
 P.slot=s;P.fem=f;P.vis=vi;P.vela=v;P.n=n}
function poeCor(s,f=fem,vi=vis){if(estado!='inicio'||marN)grava('ilhas-cor',String(s));const nova=s!==cor;cor=s;if(nova)vesteJg();H.malha.geometry=pessoaGeo(s,f,vi||visPad(s))}
/* chegam posições dos outros: o servidor já conferiu, aqui só entram números válidos */
function recebeS(l){const ag=performance.now();for(const[id,a,f,cr]of l){if(!Array.isArray(a)||a.length<12)continue;let P=PAR.get(id);if(!P)P=criaPar(id);
 if(P.slot<0)vestePar(P,0,0,'');{const v=f&1|(f&16?2:0)|(f&32?4:0);if(P.vela!==v)vestePar(P,P.slot,v,P.n)}P.pausa=!!(f&4);P.arma=!!(f&8);P.mac=!!(f&64);P.p.col=P.col=!!(f&128);P.mac=f&256?'fE':P.mac?'fM':null;equipa(P.p,!!(f&512),!!(f&1024),f&4096?2:f&2048?1:0);const u=P.buf[P.buf.length-1];if(!u||a[0]>u.a[0]||a[0]<u.a[0]-4000){if(u&&a[0]<u.a[0])P.buf=[];P.buf.push({a,r:ag,c:Array.isArray(cr)&&cr.length==4&&cr.every(Number.isFinite)?cr:null});if(P.buf.length>24)P.buf.shift()}}}
function recebeQ(d){let P=PAR.get(d.id);if(!P)P=criaPar(d.id);P.nv=d.v;P.c=!!d.c;P.h=d.h??100;if(SEL===P)pintaAlvo();vestePar(P,clamp(d.s|0,0,3),max(0,P.vela),limpaNome(d.n)||'Náufrago',d.fe?1:0,visOk(d.vi)||visPad(clamp(d.s|0,0,3)))}
const atraso=()=>{if(!RTT.length)return null;const o=[...RTT].sort((a,b)=>a-b);return round(o[o.length>>1])};
const noMar=()=>ISL.filter(I=>I.d&&I.d.o).length+(MINHA?0:1);
function pintaRede(){pintaOn();if(performance.now()-tOn>1500)quantos()}
const r2=v=>round(v*100)/100;
function transmite(dt){
 if(!ligado||morto||estado=='inicio'||estado=='caiu')return;tEnv-=dt;if(tEnv>0)return;tEnv=1/12;const h=estado=='jogo'?0:1;
 const a=[0,r2(PL.x),r2(PL.y),r2(PL.z),r2(PL.yaw%(2*PI)),r2(PL.vel),PL.bordo?1:PL.nada?2:0,nGolpe,r2(B.x),r2(B.z),r2(B.yaw%(2*PI)),pronta()?r2(B.v):-99],w=ARMA?1:0,c=CAR?[CAR.P.id,r2(CAR.u),r2(CAR.w),r2(dif(CAR.r,PL.yaw))]:undefined,k=a.join()+h+ep+w+(c||'');
 if(k===ultEnv){if(++quieto>4)return}else quieto=0;ultEnv=k;a[0]=round(performance.now());if(ws.bufferedAmount<16384)manda({p:a,h,e:ep,w,c})}
/* desenha os outros um pouco no passado, entre duas posições conhecidas: assim deslizam em vez de pular */
const mist=(a,b,k)=>[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>i==4||i==10?a[i]+dif(a[i],b[i])*k:i==6||i==7?b[i]:lerp(a[i],b[i],k));
function naFrente(x,z,yaw){let m=null,md=1e9;const fx=sin(yaw),fz=cos(yaw);for(const I of ISL){if(hypot(I.x-x,I.z-z)>I.m.r*1.8)continue;for(const n of I.nos){if(doChaoP(n))continue;const dx=n.x-x,dz=n.z-z,d=hypot(dx,dz);if(d>n.r+2.1||!n.vivo&&!n.cai)continue;const s=d-(dx*fx+dz*fz)/(d||1)*1.8;if(s<md){md=s;m=n}}}return m}
let vP=0,vDet=-1;const RP=MOVEL?[6,7,5]:[12,14,12];      // com muita gente junta: quantos têm o corpo completo, quantos se mexem em todo quadro e quantos fazem sombra, dos mais perto para os mais longe
function pares(dt){
 const ag=performance.now();if(++vP%10==0){const c=cam.position,l=[...PAR.values()].filter(P=>P.on);if(l.length>5)l.sort((a,b)=>hypot(a.x-c.x,a.z-c.z)-hypot(b.x-c.x,b.z-c.z));l.forEach((P,i)=>{P.rk=i;const s=i<RP[2];if(P.p.malha.castShadow!==s)P.p.malha.castShadow=s})}
 for(const P of PAR.values()){const b=P.buf;if(!b.length)continue;const u=b[b.length-1],alvo=u.a[0]+(ag-u.r)-ATRASO;if(abs(alvo-P.clk)>700)P.clk=alvo;else P.clk+=dt*1000+(alvo-P.clk-dt*1000)*min(1,dt*2);
  let a=u.a;if(P.clk<=b[0].a[0])a=b[0].a;else if(P.clk<u.a[0]){for(let i=b.length-1;i>0;i--)if(b[i-1].a[0]<=P.clk){a=mist(b[i-1].a,b[i].a,(P.clk-b[i-1].a[0])/max(1,b[i].a[0]-b[i-1].a[0]));break}}
  else if(b.length>1){const v=b[b.length-2].a,q=u.a[0]-v[0],k=min(220,P.clk-u.a[0])/max(40,q);if(q<400){a=mist(v,u.a,1+k)}}
  P.cr=b[0].c;for(const e of b)if(e.a[0]<=P.clk+60)P.cr=e.c;P.vj=a[11];
  const longe=!(CAR&&CAR.P===P)&&hypot(a[1]-PL.x,a[3]-PL.z)>330,modo=a[6],jv=a[11]>-90;P.x=a[1];P.z=a[3];P.y=a[2];P.modo=modo;P.on=true;P.g.visible=!longe;P.r.visible=!longe&&jv;const dc=hypot(a[1]-cam.position.x,a[3]-cam.position.z);P.tag.visible=!longe&&dc>4.5&&dc<150&&!!P.n;if(longe)continue;
  const rk=P.rk||0,det=dc<QA.gente&&rk<RP[0],po=rk<RP[1]||(vP+P.id)%2==0,dp=(P.dp||0)+dt;P.dp=po?0:dp;if(P.det!==det&&(P.det===undefined||vDet!==vP)){vDet=vP;P.det=det;P.p.malha.geometry=pessoaGeo(max(0,P.slot),P.fem,P.vis,!det)}
  if(jv){const x=a[8],z=a[9],s=sin(a[10]),c=cos(a[10]),n1=ondaR(x+s*2,z+c*2),n2=ondaR(x-s*2,z-c*2),n3=ondaR(x+c*1.7,z-s*1.7),n4=ondaR(x-c*1.7,z+s*1.7);P.r.position.set(x,(n1+n2+n3+n4)/4+.16,z);P.r.rotation.set(-atan2(n1-n2,4)*.8-max(0,a[11])*.004,a[10],atan2(n3-n4,3.4)*.8);
   if(a[11]>3.5&&random()<dt*a[11])for(const k of[-1.7,1.7])solta(x+s*2.6+c*k,.2,z+c*2.6-s*k,'#f2fffd',1,{f:.8,vy:1.7,g:-8,s:.05,v:.55,e:.5})}
  P.passo+=dt*(modo==1?4:cadencia(a[5]));if(P.gc!==null&&a[7]!==P.gc){P.golpe=0;P.no=naFrente(a[1],a[3],a[4]);P.tipo=P.no?GOLPE[TIPOS[P.no.tipo].item]:'luta';empunha(P.p,P.tipo=='luta'?P.mac||null:FERR[P.tipo]);P.guarda=2.2;if(!P.no)sonoro('golpe',P.x,P.z,28,P.mac=='fE'?'espada':P.mac=='fL'?'lanca':'machado')}if((P.guarda=(P.guarda||0)-dt)<0&&P.p.fer!==(P.arma?'fA':P.mac||null))empunha(P.p,P.arma?'fA':P.mac||null);const vy=P.yA===undefined?0:(a[2]-P.yA)/max(dt,.004);P.yA=a[2];P.vy=lerp(P.vy||0,vy,1-Math.exp(-dt*14));P.gc=a[7];aljava(P.p,!!P.arma);if(P.dor>0)P.dor-=dt*1.8;if(P.golpe>=0){P.golpe+=dt/(P.tipo=='arco'&&P.golpe>.5?.8:P.no?LIDA:.48);if(P.golpe>=1)P.golpe=-1}if(P.mart>=0&&(P.mart+=dt/1.2)>=1)P.mart=-1;
  if(modo==1&&jv){const v=pTmp.set(0,.2,-1.38).multiplyScalar(P.r.scale.x).applyEuler(P.r.rotation);P.g.position.copy(P.r.position).add(v);P.g.rotation.copy(P.r.rotation);empunha(P.p,null);P.guarda=.01;if(po)poseia(P.p,{modo:1,e:P.r.scale.x,fixo:true,rem:a[5]>.1?sin(uT.value*4)*.12:0},dp)}
  else{const nd=modo==2;P.g.position.set(a[1],nd?ondaR(a[1],a[3])-.5:max(a[2],chaoEm(a[1],a[3],a[2])-.4),a[3]);P.g.rotation.set(nd?1.08:0,a[4],0);if(nd){empunha(P.p,null);P.guarda=.01;if(po)poseia(P.p,{modo:2,t:uT.value*(a[5]>.5?6:2.5),vel:a[5]},dp)}else{if(P.golpe>=0&&P.no){const v=chega(P.no,P.tipo,a[1],a[3],P.golpe);P.g.position.x+=sin(a[4])*v;P.g.position.z+=cos(a[4])*v}if(po)poseia(P.p,{modo:0,vel:a[5],passo:P.passo,golpe:P.golpe,mart:P.mart,dor:P.dor,tipo:P.tipo,pega:-1,ar:a[2]-max(pisa(a[1],a[3],a[2],a[2]),P.cr?ondaR(a[1],a[3])+.8:-99)>.3,vy:P.vy,x:a[1],y:a[2],z:a[3]},dp)}}
  poeNome(P.tag,P.g.position,1);P.tag.material.opacity=P.pausa?.5:1}
 leva();
 // quem está de carona é desenhado a partir da jangada que aparece aqui (a minha ou a de outro), não da posição que chegou: assim não escorrega
 for(const P of PAR.values()){const c=P.cr,K=c&&P.g.visible?c[0]===meuId?jg.g:PAR.get(c[0])?.r:null;if(!K||!K.visible){P.cu=null;continue}const p=K.position,q=K.rotation,f=firme(12,dt);if(!P.cu){P.cu=naJan(p,q.y,P.g.position.x,P.g.position.z).map(v=>clamp(v,-3,3));P.cg=c[3]}
  P.cu[0]=lerp(P.cu[0],c[1],f);P.cu[1]=lerp(P.cu[1],c[2],f);P.cg+=dif(P.cg,c[3])*f;const[x,z]=doJan(p,q.y,P.cu[0],P.cu[1]),y=p.y+CV[2]*K.scale.x-P.cu[1]*sin(q.x)+P.cu[0]*sin(q.z);P.x=x;P.z=z;P.g.position.set(x,P.y-y>.45?P.y:y,z);P.g.rotation.set(0,q.y+P.cg,0);poeNome(P.tag,P.g.position,1)}
 gados(dt);
 minhaTag.visible=estado!='inicio'&&!morto&&!!minhaTag.n;if(minhaTag.visible)poeNome(minhaTag,H.g.position,0)
 alvos(dt)}
/* o meu nome em cima do meu boneco, igual ao que os outros veem */
const minhaTag=new T.Sprite(new T.SpriteMaterial({depthTest:false,fog:false,transparent:true}));soAqui(minhaTag).renderOrder=10;minhaTag.visible=false;minhaTag.n='';S.add(minhaTag);
function poeTag(){const c=max(0,cor),k=J.n+'|'+c;if(!J.n||minhaTag.n===k)return;minhaTag.n=k;const m=minhaTag.material;m.map&&m.map.dispose();m.map=placa(J.n,CORES[c].h);m.needsUpdate=true}
const pTmp=V();

/* ───────── conexão com o servidor ───────── */
let ws=null,ep=0,ligado=false,conta=le('ilhas-conta')||null,gTok=null,gPasso=false,gPronto=false,esp=800,horaDif=0,parou=0,tRec=0;
const manda=o=>{if(ws&&ws.readyState==1)ws.send(JSON.stringify(o))};
function conecta(){
 clearTimeout(tRec);const s=ws=new WebSocket((location.protocol=='https:'?'wss://':'ws://')+location.host+'/ws');parou=0;
 s.onopen=()=>manda({a:'oi',v:PROTOCOLO,f:femN??undefined,fn:fem,vi:visN||undefined,c:conta||undefined,n:gTok&&!gPasso?undefined:nome||undefined,g:gTok||undefined,ve:gTok&&!gPasso?1:undefined,am:amigo||undefined,ak:amCod||undefined});
 s.onmessage=e=>{const t0=performance.now();chegou(s,e);const q=performance.now()-t0;if(q>QF.rede*.5)QF.msg=(/[{,].t.:.([a-z0-9]+)/.exec(String(e.data).slice(0,40))||[0,'posições'])[1]+', '+round(e.data.length/1024)+' KB';QF.rede+=q};
 const chegou=(s,e)=>{if(s!==ws)return;let d;try{d=JSON.parse(e.data)}catch(x){return}if(CARR&&d.t!='mar'&&d.t!='pg'&&(!CARR.so||d.t=='av')){CARR.push(d);return}recebe(d)};
 s.onclose=e=>{if(s!==ws)return;ligado=false;largaCarga();passando=0;$('nebla').classList.remove('on');poeArromba(0);if(parou)return;
  if(e.code==4003){if(!sessionStorage.getItem('ilhas-v')){try{sessionStorage.setItem('ilhas-v','1')}catch(x){}location.reload()}else recado('O jogo foi atualizado. Recarregue a página para entrar.');return}
  if(e.code==4005){fechou();return}
  if(e.code==4001){caiu('Você ficou parado','Para dar lugar a quem está jogando, você saiu do mar depois de alguns minutos sem se mexer. Está tudo guardado.','Voltar ao jogo');return}
  if(e.code==4002){caiu('Ilha aberta em outro lugar','Alguém com o seu código entrou na sua ilha em outro aparelho ou outra aba.','Jogar aqui');return}
  if(ATU&&estado!='inicio'){fechaAtu();caiu('Atualizando o jogo','Volta sozinho em alguns segundos. Está tudo guardado.',null);esp=min(esp,1500)}else if(estado=='inicio')recado('Sem conexão com o servidor. Tentando de novo…');else caiu('Conexão perdida','Tentando voltar ao mar. Sua ilha está guardada no servidor.',null);
  tRec=setTimeout(conecta,esp*(.8+random()*.4));esp=min(12000,esp*1.7)}}
const recado=t=>{$('carga').textContent=$('vMsg').textContent=t;if(estado=='inicio')medeEntrada()};
function volta0(t){parou=1;ws.close();recado(t);trava(false);if(estado!='inicio')caiu('Não deu para entrar',t,'Tentar de novo')}
// o dono fechou o jogo por um tempo
function fechou(){const t='O jogo está fechado por enquanto. Sua ilha e seus itens estão guardados. Volte mais tarde.';parou=1;try{ws.close()}catch(e){}recado(conta?t:'O jogo está fechado por enquanto. Volte mais tarde.');trava(false);if(estado!='inicio')caiu('O jogo está fechado',t,'Tentar de novo')}
/* só para o dono: abrir e fechar o jogo para os outros. O primeiro toque pede confirmação */
let DONO=null,dnC=0;function pintaDono(){$('donoM').hidden=!DONO;if(!DONO)return;const c=performance.now()<dnC;$('dnT').textContent=DONO.f?'O jogo está fechado. Só você entra; quem tentar vê que ele volta mais tarde.':'Feche quando não quiser ninguém jogando. Todo mundo sai em 30 segundos e nada se perde.';$('dnB').textContent=DONO.f?'Abrir o jogo':c?'Toque de novo para fechar':'Fechar o jogo';$('dnB').className=c&&!DONO.f?'forte':'sec'}
$('dnB').onclick=()=>{if(!DONO)return;if(!DONO.f&&performance.now()>dnC){dnC=performance.now()+5000;pintaDono();setTimeout(pintaDono,5100);return}dnC=0;manda({a:'porta',v:DONO.f?0:1})};
function caiu(t,p,b){$('cT').textContent=t;$('cP').textContent=p;$('cB').hidden=!b;$('cB').textContent=b||'';abre('caiu')}
$('cB').onclick=()=>{$('cB').hidden=true;$('cP').textContent='Entrando no mar…';conecta()};
setInterval(()=>{if(ligado&&!document.hidden)manda({q:performance.now()})},2000);
const CHEGA={
 conta:d=>{if(d.o&&conta)grava('ilhas-outra',conta);conta=d.c;grava('ilhas-conta',conta)},
 semconta:()=>{conta=null;grava('ilhas-conta',null);meuNome='';grava('ilhas-nome-ok',null);grava('ilhas-g',null);if(VIS&&VIS.ini)largaVis();pintaEntrada();volta0('A ilha guardada neste navegador não existe mais. Comece outra ou entre com o Google.')},
 gr:chegaGrupo,chg:chamado,gv:d=>{const a=GR.get(d.id);if(a){a.h=d.h;if(a.el)barra(a.el,d.h/100)}},v:d=>{const P=PAR.get(d.id);if(P){P.h=d.h;if(SEL===P)pintaAlvo()}},ams:chegaAmigos,amp:d=>ondeAmigos(d.l),pa:()=>SOM.pega(),
 amigo:d=>{const t=(AMIGO[d.m]||AMIGO.nao)(limpaNome(d.n));if(estado!='inicio'){amigo='';volta0(t);return}if(VIS&&VIS.ini){largaVis();pintaEntrada()}volta0(t);if(d.m=='vencido'||d.m=='voce'){amigo='';semConvite()}pintaAmigo(true)},
 semnome:d=>{volta0('');gPasso=!!gTok;if(estado!='inicio'){abre(null);estado='inicio';$('inicio').hidden=false;hud.classList.remove('on')}const abriu=VIS&&VIS.ini;if(!abriu)abreCriar(gTok?'google':conta?'muda':'novo');if(d.m=='existe'||abriu&&nome.length<2||!gTok)pedeNome(d)},
 // o Google já tem uma ilha: mostra o personagem dela antes de entrar
 eis:d=>{volta0('');gPasso=true;nome=nomeMeu=limpaNome(d.n);fem=d.f?1:0;vis=visOk(d.vi);corE=clamp(d.s|0,0,3);guardaPers();abreCriar('eis',d)},
 semgoogle:()=>{gTok=null;gPasso=false;if(VIS&&VIS.ini)largaVis();pintaEntrada();volta0('O Google não confirmou a entrada. Tente de novo.')},
 versao:()=>{},fechado:()=>fechou(),dono:d=>{DONO={f:d.f};pintaDono()},cheio:()=>volta0('Os mares estão cheios agora. Tente de novo em instantes.'),espera:()=>volta0('Muitas ilhas novas saíram desta internet. Tente de novo mais tarde.'),
 pg:d=>{const x=performance.now()-d.q;if(x>=0&&x<5000){RTT.push(x);if(RTT.length>60)RTT.shift()}},
 mar:entraMar,ilha:d=>{const I=LUG[d.r.i],era=I.d,q=d.r.d;poeIlha(d.r,true);pintaRede();if(I===MINHA||estado!='jogo')return;const mesmo=era&&q&&era.n==q.n;if(q&&q.o&&!(mesmo&&era.o))aviso(q.n+' entrou no mar','Nível '+q.v+(q.c?', iniciante':''),2600);else if(era&&era.o&&!(mesmo&&q.o))aviso(era.n+' saiu do jogo','',2200)},det:detalhe,n:natureN,m:d=>mareS(d.l),i:fotoB,em:morreB,ver:versao_,atu:contaAtu,ev:d=>evento_(d),s:d=>recebeS(d.l),q:recebeQ,
 c:d=>{const I=LUG[d.i],c=I&&I.cxs[d.c];if(c)c.ab=true},
 x:d=>{const P=PAR.get(d.id);if(P)tiraPar(P)},fl:chegaFlecha,fh:acertouFlecha,gd:chegaGado,gm:morreG,as:chegaAssa,cq:chegaCerca,ch:chegaFala,pe:abrePerfil,chh:d=>{CH.g=d.l.map(([n,x])=>({c:'g',n:limpaNome(n),x:String(x).slice(0,120),eu:limpaNome(n)==meuNome}));TODAS=[...CH.g,...TODAS.filter(m=>m.c!='g')].slice(-40);acordaChat();pintaChat()},pc:d=>{const I=LUG[d.i];if(!I)return;const n=I.pl.length;poePecas(I,d.l,d.dn||{},d.qb||[]);if(I.d&&n!==I.pl.length)for(const P of PAR.values())if(P.on&&P.n==I.d.n&&hypot(P.x-I.x,P.z-I.z)<I.m.r*1.3){P.mart=0;P.guarda=1.3;empunha(P.p,'fH')}},
 pv:racha,pl:d=>{const l=KS.filter(k=>d.g[k]);aviso(l.length?'Pegaram coisas do seu baú!':'O baú estava vazio',l.length?l.map(k=>nomeN(k,d.g[k])).join(', ')+'. Derrube quem está com o saco.':'Os piratas estão indo embora.',6000);SOM.alerta()},
 bo:d=>poeBolsa(d.b),bx:d=>tiraBolsa(d.id),
 g:d=>{for(const k in d.g)ganho(k,d.g[k]);if(d.g.perola||d.g.ouro||d.g.obsidiana)SOM.brilho();else if(d.g.metal||d.g.ferro)SOM.tilinta();else if(d.c)SOM.pega();if(!d.c)return},
 cheia:d=>{if(d.g)for(const k in d.g)noChao(k,d.g[k]);const t=performance.now();if(t-tCheia<25e3)return;tCheia=t;aviso('Mochila cheia',d.g?'O que não cabe cai no chão e some em 4 minutos.':'Guarde os itens no baú da sua ilha.',2600)},
 cx:abreItens,
 tj:d=>{Object.assign(B,{x:d.x,z:d.z,yaw:VAGA?VAGA.yaw:PI,v:0});aviso('Sua jangada voltou','Ela está na ponta do cais.',2200)},
 vg:d=>{VG={em:performance.now(),nv:d.nv,l:d.l||[],b:d.b||[],m:d.m||[]}},
 av:d=>{aviso(d.a,d.b||'',d.al?5200:3600);if(/(caiu|fugiu|ilha)!$/.test(d.a)&&!d.al)SOM.vence();else if(/envenenado/.test(d.a))SOM.veneno();if(d.al)SOM.alerta()},
 arr:d=>poeArromba(d.ms),ob:d=>construiu(d.k),
 pf:d=>{const P=PAR.get(d.id);if(P&&P.on){P.dor=1;impacto(P.x,P.y+1.2,P.z,.75,1);solta(P.x,P.y+1.2,P.z,'#ff8a6b',8)}},
 d:d=>{if(d.q=='jogador'){const x=PL.x+sin(d.y)*.8,z=PL.z+cos(d.y)*.8;if(!PL.bordo&&abs(pisa(x,z)-PL.y)<.6){PL.x=x;PL.z=z}}else if(d.q=='tubarao')solta(PL.x,.1,PL.z,'#eafffb',22,{e:1.4,vy:5});if(d.p){for(let k=0;k<6;k++){const x=PL.x+sin(d.y)*d.p/6,z=PL.z+cos(d.y)*d.p/6;if(PL.bordo||abs(pisa(x,z,PL.y,PL.y)-PL.y)>.6||pisa(x,z,PL.y,PL.y)<.2)break;PL.x=x;PL.z=z}}machuca(d.d,d.h)},
 mo:d=>morre(d.q=='jogador'?limpaNome(d.n)+' venceu a luta.':MORTE[d.q]||'Você caiu.'),co:d=>{J.hp=d.v;J.fome=d.f;J.sede=d.s;const e=$('b_vida').parentNode.parentNode;if(!d.n===e.classList.contains('ven'))e.classList.toggle('ven',!!d.n)},ui:d=>sonoro('uivo',d.x,d.z,170),
 eu:d=>{const am=J.amarrada,ab=J.saques,nv0=J.n?nivel():0;Object.assign(J,{agua:d.ag??-1,fl:d.fl|0,n:d.n,inv:{...vazio(),...d.inv},bau:{...vazio(),...d.bau},feitos:d.f,troncos:d.tr,amarrada:!!d.am,xp:d.xp,poder:d.p,saques:d.s,mortes:d.mo,escudo:d.es?Date.now()+d.es:0,google:!!d.gg});grava('ilhas-g',d.gg?'1':null);if(meuNome!=d.n||nome!=d.n){nome=meuNome=d.n;grava('ilhas-nome',nome);grava('ilhas-nome-ok',nome);$('nome').value=nome}poeTag();if(estado=='pausa')pintaGoogle();if(J.hp>maxV())J.hp=maxV();vistaJangada();ferramenta();bolsa();if(estado=='base')pintaBau();if(estado=='mesa')pintaMesa();if(estado=='pausa')pintaFicha();if(nv0&&nivel()>nv0&&estado!='inicio'){SOM.nivel();aviso('Nível '+nivel()+'!','Você ficou mais forte.',2600)}if(!am&&J.amarrada&&estado=='jogo')aviso('Jangada pronta','Suba nela e siga o marcador até a Ilha da Mata.',4200)},
 ca:d=>{if(!PL.bordo&&!CAR&&!naMinha())ESP=[...d.c,performance.now()+8000]},tp:d=>{ep=d.ep;CAR=ESP=null;if(d.casa){morto=false;casa();return}PL.x=d.x;PL.z=d.z;PL.y=chaoEm(d.x,d.z);PL.vy=0;if(PL.bordo){B.x=d.x;B.z=d.z;B.v=0}},
 rs:d=>ressaca(d.s|0,d.n|0),
 rec:d=>{const l=d.l.map(r=>r.cab?'A cabana saiu da ilha: agora você constrói a sua própria casa, e é ela que aumenta a sua vida. 14 madeiras e 8 fibras voltaram para o seu baú.':r.caiu?'Você ficou tempo demais fora do ar longe de casa e a mochila se perdeu.':r.bi?r.q+' matou '+r.bi+' na sua ilha.':r.q+' levou '+KS.filter(k=>r.g[k]).map(k=>nomeN(k,r.g[k])).join(', ')+'.');recados=l}};
/* ressaca: de tempos em tempos o mar leva o que está solto no chão. s: segundos que faltam; 0 = passou, levando n itens; -1 = não vem mais */
let tRess=0;function ressaca(s,n){const e=$('ress');clearTimeout(tRess);if(s<0){e.hidden=true;return}if(!s)SOM.onda();else if(s<=10)SOM.conta();
 const novo=e.hidden;e.hidden=false;e.className=s&&s<=10?'perto':'';e.innerHTML=s>10?`${ico('onda')}<span><b>Ressaca a caminho</b><small>Em 1 minuto o mar leva o que está solto no chão</small></span>`:s?`<strong>${s}</strong><span><b>Ressaca chegando</b><small>Pegue do chão o que for seu</small></span>`:`${ico('onda')}<span><b>A ressaca passou</b><small>O mar levou ${n} ${n==1?'item':'itens'} do chão</small></span>`;
 if(novo){e.style.animation='none';e.offsetWidth;e.style.animation=''}if(s>10||!s)SOM.agua();
 if(!s)for(const b of BOL.values())if(b.it&&hypot(b.x-PL.x,b.z-PL.z)<70)solta(b.x,b.m.position.y+.3,b.z,'#d8fbff',14,{e:1.1,f:1.4,vy:3});
 tRess=setTimeout(()=>{e.hidden=true},s>10?8000:s?2600:5000)}
let recados=null;
/* ───────── entrar com o Google ───────── */
const gBotao=(e,larg)=>{if(gPronto&&!e.firstChild)google.accounts.id.renderButton(e,{type:'standard',theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'pt-BR',width:larg})};
function pintaGoogle(){const on=gPronto&&ligado;$('googleM').hidden=!on;$('gSem').hidden=on;if(!on)return;$('gTxt').textContent=J.google?'Ilha ligada ao Google. Em outro aparelho, entre com a mesma conta para abrir esta ilha.':'Sem o Google, sua ilha só abre neste navegador, e se perde se você limpar os dados dele. Ligue para abrir em qualquer aparelho.';$('gBt').hidden=J.google;if(!J.google)gBotao($('gBt'),260)}
function comGoogle(r){if(!r||!r.credential)return;if(estado!='inicio'){manda({a:'google',g:r.credential});return}gTok=r.credential;gPasso=false;addEventListener('pointerdown',ligaSom,{once:true});trava(true);recado('Entrando com o Google…');conecta()}
if(window.GOOGLE_ID){const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>{try{google.accounts.id.initialize({client_id:window.GOOGLE_ID,callback:comGoogle,auto_select:false});gPronto=true;botaoG()}catch(e){console.error(e)}gEsp=false;pintaEntrada()};s.onerror=()=>{gEsp=false;pintaEntrada()};document.head.append(s)}
/* água funda mais perto, para deixar a jangada ao alcance de quem reconectou a pé */
function aguaPerto(x,z){for(let d=4;d<90;d+=3)for(let a=0;a<16;a++){const X=x+cos(a*.393)*d,Z=z+sin(a*.393)*d;if(alt(X,Z)<-1.6&&!noPier(X,Z,2.5))return[X,Z]}return[x,z]}
function limpaMar(d){
 esp=800;ligado=true;gTok=null;gPasso=false;if(amigo){amigo='';semConvite();pintaAmigo(false)}try{sessionStorage.removeItem('ilhas-v')}catch(x){}
 horaDif=d.s-Date.now();uT.value=(d.s/1000)%4000;ep=d.ep;meuId=d.eu;marN=d.id;
 for(const m of[AM,GR])for(const A of m.values())A.on=false;ultAdd='?';ultH=-1;for(const P of[...PAR.values()])tiraPar(P);for(const e of[...BI.values()])tiraB(e);chegaNavios([]);for(const a of[...GD.values(),...MORT.splice(0)])tiraGado(a);for(const b of[...BOL.keys()])tiraBolsa(b);
 for(let i=0;i<NP;i++){pt[i].v=0;mP.setMatrixAt(i,zero)}DEST=OLHA=null;MINHA=d.casa==null?null:LUG[d.casa]}
function chegaMar(d,era){
 EV=METE=null;if(d.ev){evento_(d.ev,true);if(estado=='inicio')setTimeout(()=>{if(EV&&EV.f==2&&EV.i===d.ev.i&&estado=='jogo')evento_(d.ev,true)},12000)}
 chegaPers(d.fe?1:0,d.vi);poeCor(d.cor|0);poeTag();VAGA=MINHA?{x:MINHA.x+VAGAS[0][0],z:MINHA.z+MINHA.m.pier.z0+VAGAS[0][1],yaw:PI}:null;for(const b of d.bo)poeBolsa(b);
 const p=d.pos;Object.assign(PL,{x:p.x,z:p.z,yaw:p.y,vy:0,vel:0,nada:false,fundo:0,golpe:-1,bordo:!!p.b});cy=p.y;
 const emCasa=MINHA&&hypot(p.x-MINHA.x,p.z-MINHA.z)<MINHA.m.r*1.35;
 if(p.b)Object.assign(B,{x:p.x,z:p.z,yaw:p.y,v:0});else if(p.j)Object.assign(B,{x:p.j[0],z:p.j[1],yaw:p.j[2],v:0});else if(emCasa)Object.assign(B,VAGA,{v:0});else if(era!==d.id||hypot(B.x-p.x,B.z-p.z)>160){const[x,z]=aguaPerto(p.x,p.z);Object.assign(B,{x,z,yaw:p.y,v:0})}
 {const h=Number.isFinite(p.h)?p.h+.3:undefined;PL.y=p.b?1:p.ca?.3:chaoEm(p.x,p.z,h,h)}CAR=null;   // h: em que andar a pessoa estava
 ESP=p.ca?[...p.ca,performance.now()+15000]:null;morto=false;area=ilhaEm(PL.x,PL.z,1.25);passando=0;hora();clima();mares(0);jangada(0);
 // estava em pé na própria jangada: volta para o convés
 if(p.em&&p.j){const[x,z]=doJan(B,B.yaw,clamp(p.em[0],-1.6,1.6),clamp(p.em[1],-2,2));Object.assign(PL,{x,z,y:B.y+CV[2]*jg.g.scale.x+.05,chao:true,nada:false})}
 visiveis();vistaJangada();pintaRede();alv.set(PL.x,PL.y+1.45,PL.z);$('nebla').classList.remove('on');
 if(estado=='inicio'){ENT=null;H.g.rotation.set(0,PL.yaw,0);H.malha.geometry=pessoaGeo(cor,fem,vis);$('inicio').hidden=true;trava(false);recado('');cam.clearViewOffset();mede();hud.classList.add('on');cp=.42;bolsa();abre(null);cgA=()=>{if(recados)setTimeout(contaRecados,300);else if(!J.troncos&&!carga()&&!J.xp)aviso('Você naufragou','Não sobrou nada. Junte o que está no chão para recomeçar.',4600)}}else if(estado=='caiu')abre(null)}
/* tela de carregamento. CARR guarda o que o servidor manda enquanto o mar é montado; depois tudo é aplicado na ordem em que chegou */
const DICAS=['Guarde o saque no <b>baú da sua ilha</b>. O que está na mochila cai no chão se você for derrotado.','A maré começa a subir quando alguém pisa em uma <b>ilha do tesouro</b>. Fique de olho no relógio.','Com a <b>vela</b>, a jangada anda bem mais rápido e leva até 3 animais.','Com o <b>arco</b> na mão, segure o ataque para mirar e solte para atirar.','Toque no <b>mapa</b>, escolha uma ilha e marque o destino.','Quem é do seu <b>grupo</b> não se machuca nem se saqueia.','Amigos no mesmo mar podem ter <b>ilhas vizinhas</b>. Veja na aba Amigos.','Perto da <b>fogueira</b> a vida volta mais depressa.','Tubarões só atacam quem está <b>nadando</b>. Em cima da jangada você está a salvo.','O <b>Vulcão Negro</b> tem mais pérolas, e também mais perigo.','A <b>neblina</b> na borda do mapa leva para outro mar.'];
let CARR=null,cgV=0,cgP=false,cgM=null,cgA=null,cgF=0,cgS=0,cgI=floor(random()*DICAS.length);const cgE=$('carr'),proxDica=()=>{$('crD').innerHTML=DICAS[cgI++%DICAS.length]};
function abreCarga(k,t,nev){clearTimeout(cgF);clearInterval(cgS);cgE.classList.toggle('nev',!!nev);cgE.classList.remove('sai');cgE.hidden=false;proxDica();cgS=setInterval(proxDica,4500);poeCarga(k,t)}
function fechaCarga(){if(cgE.hidden)return;clearInterval(cgS);cgE.classList.add('sai');clearTimeout(cgF);cgF=setTimeout(()=>{cgE.hidden=true},600)}
// a conexão caiu no meio: para de montar, sem deixar o jogo parado
function largaCarga(){if(!CARR&&!cgP&&!cgM)return;cgV++;CARR=cgM=cgA=null;cgP=false;texNa=true;mede();fechaCarga()}
const recebe=d=>{const f=CHEGA[d.t];if(f)f(d)};
async function entraMar(d){
 const vez=++cgV,vale=()=>vez===cgV,era=marN,ini=estado=='inicio',novas=d.ils.filter(r=>LUG[r.i].m!==MOLDES[r.m]||LUG[r.i].some).length;cgM=null;
 if(!ini&&novas<4&&!cgP){CARR=null;limpaMar(d);montaMar(d.ils);chegaMar(d,era);return}      // voltou para o mesmo mar: já está tudo montado
 try{CARR=[];cgP=true;abreCarga(.02,ini?'Abrindo o mapa':'Procurando outro mar',!ini);if(VIS)largaVis();limpaMar(d);await folga();if(!vale())return;await constroiMar(d.ils,d.pos,vale);if(!vale())return;
  poeCarga(.86,'Acordando os caranguejos');chegaMar(d,era);const fala=[];for(const m of CARR)m.t=='av'?fala.push(m):recebe(m);CARR=fala;fala.so=true;cgP=false;if(QESC=='a'&&!avGuardada()){poeCarga(.88,'Ajustando o gráfico ao seu aparelho');await folga();await avalia(vale);if(!vale())return}await acalma(vale);if(!vale())return;poeCarga(1);await folga()}
 catch(e){console.error(e);if(!vale())return;evento('carregamento falhou: '+e.message);mede()}
 const l=CARR||[];CARR=cgM=null;cgP=false;fechaCarga();const a=cgA;cgA=null;if(a)a();for(const m of l)recebe(m)}
function contaRecados(){if(!recados)return;const r=recados;recados=null;janela('Enquanto você estava fora','','','Continuar');const p=$('perdas');p.textContent='';for(const t of r){const l=document.createElement('span');l.textContent=t;p.append(l)}}
/* hora do dia e vento saem do relógio do servidor: iguais para todos */
function hora(){const t=(Date.now()+horaDif)/1000;J.dia=(t/660)%1;vento=2.6+sin(t%100000*.021)*1.5}

/* ───────── câmera ───────── */
const alv=V(),pos=V();
function camera(dt){
 // no celular a câmera vira devagar para trás de quem anda; mexer nela com o dedo segura por um instante. De frente para a câmera ela não gira
 if(MOVEL&&!PL.bordo){const q=estado=='jogo'&&olhou<=0&&PL.vel>1&&!OBR&&!ARMA&&PL.golpe<0?sin(dif(cy,PL.yaw))*1.05*min(1,PL.vel/ANDA.passo):0;giro=lerp(giro,q,firme(5,dt));if(abs(giro)>.002)cy+=giro*dt}
 olhou-=dt;const D=PL.tor&&!PL.bordo&&PL.ta<FAROL[PL.tor.nv].H-.6?min(cDz,5.2):PL.bordo?cDz+5.5:CAR&&CAR.P.vj>1?cDz+3.5:cDz;cD=lerp(cD,D,1-Math.exp(-dt*4));const tor=PL.tor&&!PL.bordo?PL.ta>FAROL[PL.tor.nv].H-.6?2:PL.ta>-.5?1:0:0,y=(PL.bordo?B.y+1.6:PL.y+(PL.nada?1.25:1.45));desv=desv.map(v=>v*Math.exp(-dt*5));alv.lerp(pos.set(PL.x+desv[0],y+desv[1],PL.z+desv[2]),PL.bordo?1:firme(24,dt));if(alv.distanceTo(pos)>12)alv.copy(pos);
 mW=lerp(mW,MIRA?1:0,firme(11,dt));if(mW<.004)mW=0;if(MIRA&&MIRA.vai){const m=MIRA.vai,k=firme(14,dt);cy+=dif(cy,m.y)*k;cp=lerp(cp,m.p,k);if((m.t-=dt)<=0)MIRA.vai=null}else if(!MIRA&&cpV!==null){cp=lerp(cp,cpV,firme(7,dt));if(abs(cp-cpV)<.01)cpV=null}
 const p=PL.bordo?max(cp,.12):tor==1?min(cp,.4):cp,ox=-cos(cy)*LADOM*mW,oz=sin(cy)*LADOM*mW,oy=.3*mW,cDm=lerp(cD,3.1,mW);let d=cDm;const at=q=>pos.set(alv.x+ox-sin(cy)*cos(p)*q,alv.y+oy+sin(p)*q,alv.z+oz-cos(cy)*cos(p)*q);
 for(let q=1.5;q<=cDm;q+=.7){at(q);if(alt(pos.x,pos.z)>pos.y-.35){d=max(1.6,q-.6);break}}uCD.value=d-.9;at(d);if(!PL.bordo){const q=tor?99:tetoEm(PL.x,PL.z,PL.y,PL.y);if(q<90)pos.y=min(pos.y,q-.3)}pos.y=max(pos.y,alt(pos.x,pos.z)+.4,.55);cam.position.copy(pos);
 if(tremor>0){tremor-=dt;const q=max(0,tremor)*.42,t=uT.value;cam.position.x+=cos(cy)*sin(t*67)*q;cam.position.z-=sin(cy)*sin(t*67)*q;cam.position.y+=sin(t*53+1)*q*.8}cam.lookAt(alv.x+ox,alv.y+.35+oy,alv.z+oz);abreVista()}
/* alguma árvore entre a câmera e o jogador? a ilha dela passa a usar o material que fica transparente ali */
for(const m of[mTf,mT1f]){const q=new T.InstancedMesh(G.palma,m,1);q.setMatrixAt(0,new T.Matrix4().makeScale(0,0,0));q.setColorAt(0,new T.Color('#fff'));q.receiveShadow=true;q.visible=false;S.add(q)}   // só para preparar o material antes do jogo
const vFr=V();function abreVista(){cam.getWorldDirection(vFr);const c=cam.position,L=uCD.value+.8;
 for(const I of ISL){if(!I.alta.length)continue;let b=false;if(estado!='inicio'&&hypot(c.x-I.x,c.z-I.z)<I.m.r*1.4+9)for(const n of I.nos){if(!n.vivo)continue;const x=n.x-c.x,z=n.z-c.z;if(abs(x)>15||abs(z)>15||!ALTAS.includes(n.tipo)&&n.tipo!='palma')continue;const y=n.y-I.sink+3.5*n.s-c.y,t=x*vFr.x+y*vFr.y+z*vFr.z;if(t>-2&&t<L&&x*x+y*y+z*z-t*t<8.7){b=true;break}}
  if(!!I.furo!==b){I.furo=b;for(const q of I.alta){const m=(b?FURA:SEMFURO).get(q.material);if(m)matAlta(q,m)}}}mCoc.material=iCoc&&iCoc.furo?mTf:mT;for(const I of ISL){if(I.telha)I.telha.visible=I.tv&&!embaixo(I);if(I.tf&&I.tq){const no=estado!='inicio'&&PL.tor===I,em=no&&PL.ta>FAROL[I.nv].H-.6,g=em&&I.tq.fuste||I.tq.fora;const vj=I.tfv&&(!no||em&&!!I.tq.fuste);if(I.tf.visible!==vj||I.tf.geometry!==g){I.tf.visible=vj;I.tf.geometry=g;SPA.suja=true}}}}
function camInicio(t,dt){uCD.value=0;
 if(ENT){const E=ENT,p=H.g.position.set(E.x,E.y,E.z),[x0,y0,x1,y1]=livreR,F=36,k=2*Math.tan(F*PI/360),pe=LW<LH*1.05,e=LH/innerHeight,px=min((y1-y0)*(pe?.96:.6),(x1-x0)*(pe?.95:.9))*e,D=clamp(1.9*LH/(k*max(60,px)),3.4,14),a=E.az+(calmo?0:sin(t*.17)*.09),y=p.y+1;if(!E.arr)E.g*=1-min(1,dt*.5);H.g.rotation.set(0,E.az+E.g-.12,0);
  poseia(H,{modo:0,vel:0,passo:0,golpe:-1,pega:-1,t:uT.value,x:p.x,y:p.y,z:p.z,vy:0},dt);const X=p.x+sin(a)*D,Z=p.z+cos(a)*D;cam.position.set(X,max(p.y+1.25+D*.03,alt(X,Z)+.6),Z);cam.lookAt(p.x,y,p.z);cam.fov=F;cam.setViewOffset(LW,LH,LW/2-(x0+x1)/2*e,LH/2-(pe?(y0+y1)/2:y0+(y1-y0)*.62)*e,LW,LH);minhaTag.visible=false;return}
 const a=(calmo?1.9:1.9+t*.045),I=ISL[0];cam.position.set(I.x+cos(a)*50,13+sin(t*.13)*2,I.z+sin(a)*50-6);cam.lookAt(I.x,3.2,I.z-4);if(livreE[0]||livreE[1])cam.setViewOffset(LW,LH,livreE[0],livreE[1],LW,LH);else if(cam.view)cam.clearViewOffset()}
function segue(){const o=VIS?H.g.position:estado=='inicio'?ISL[0]:PL,x=o.x,z=o.z,q=2*AR/sol.shadow.mapSize.x*8,anda=estado!='inicio'&&!VIS,fx=anda?sin(cy):0,fz=anda?cos(cy):0,poeSol=(l,X,Z)=>{l.target.position.set(X,0,Z);l.position.set(X,0,Z).addScaledVector(U.uSol.value,120)};
 // as duas ficam um pouco para a frente, onde a câmera olha
 if(sombra){poeSol(sol2,round((x+fx*AR*.26)/q)*q,round((z+fz*AR*.26)/q)*q);const X=x+fx*4,Z=z+fz*4,ag=performance.now();if(SPA.suja||hypot(X-SPA.x,Z-SPA.z)>2.6||ag-SPA.t>(SPA.mole?120:600)&&(tH<PH||ag-SPA.t>900)){   // refazer pesa: só quando muda, ou a cada 0,6 s por causa do sol, e fora do quadro em que os botões são atualizados (tH==PH)
 SPA.x=round(X/q)*q;SPA.z=round(Z/q)*q;SPA.t=ag;SPA.suja=SPA.mole=false;SPA.nova=true;listaSombra()}}
 poeSol(sol,SPA.x,SPA.z);
 const cx=round(cam.position.x/CM/2)*CM*2,cz=round(cam.position.z/CM/2)*CM*2;mar.position.set(cx,0,cz);U.uC.value.set(cx,cz);ceu.position.copy(cam.position);mNuv.position.set(cam.position.x*.8+sin(uT.value*.004)*90,0,cam.position.z*.8);enquadra()}

/* ───────── painel na tela ───────── */
const mc=$('mapa').getContext('2d'),cM={tropical:'#7dc352',mata:'#3f8f45',praia:'#e2c36f',gelo:'#f3f9fd',vulcao:'#5c4a50'};
/* contorno de cada forma de ilha, guardado uma vez: praia por fora, chão por dentro */
const FORMA=MOLDES.map(m=>[1,.8].map(k=>{const p=new Path2D();for(let i=0;i<44;i++){const a=i/44*2*PI,r=costa(m,a)*k;p.lineTo(cos(a)*r,sin(a)*r)}p.closePath();return p}));
const corDono=I=>I===MINHA?'#ff6b4a':amNome(I.d.n)?'#ffe14d':grNome(I.d.n)?'#7cc4ff':I.d.o?'#6fe09b':'#b9c9cf';
const nomeCurto=I=>I===MINHA?'Sua ilha':I.d?I.d.n:{mata:'Mata',naufragio:'Naufrágio',gelo:'Gelada',vulcao:'Vulcão',meteoro:'Meteoro',fantasma:'Navio Fantasma',colosso:'Colosso'}[I.m.id];
/* a,b: centro na tela; C,D: giro vezes escala */
function desenhaIlha(g,I,a,b,C,D){const f=FORMA[I.m.i],e=hypot(C,D),som=clamp(1-I.sink/8,.18,1);g.save();g.globalAlpha=som;g.transform(-C,-D,D,-C,a,b);g.lineJoin='round';g.strokeStyle='#4fd8d04d';g.lineWidth=9/e;g.stroke(f[0]);if(I.d){g.strokeStyle=corDono(I);g.lineWidth=5/e;g.stroke(f[0])}g.fillStyle='#f3dca0';g.fill(f[0]);g.fillStyle=cM[I.m.b];g.fill(f[1]);
 if(I.m.b=='vulcao'){g.fillStyle='#ff7a2e';g.beginPath();g.arc(0,0,I.m.r*.2,0,7);g.fill()}g.restore()}
const casinha=(g,a,b,k)=>{g.beginPath();g.moveTo(a,b-11*k);g.lineTo(a+10*k,b);g.lineTo(a+7*k,b+9*k);g.lineTo(a-7*k,b+9*k);g.lineTo(a-10*k,b);g.closePath()};
const pino=(g,a,b,k)=>{g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a-13*k,b-13*k,a-10*k,b-27*k,a,b-27*k);g.bezierCurveTo(a+10*k,b-27*k,a+13*k,b-13*k,a,b);g.closePath();g.fillStyle='#ff4fa0';g.fill();g.strokeStyle='#fff';g.lineWidth=2.5*k;g.stroke();g.beginPath();g.arc(a,b-17*k,3.6*k,0,7);g.fillStyle='#fff';g.fill()};
const ARO=(()=>{const k=document.createElement('canvas');k.width=k.height=300;const x=k.getContext('2d'),c=150;x.lineWidth=25;const g=x.createRadialGradient(c,c,122,c,c,149);g.addColorStop(0,'#4a2a12');g.addColorStop(.25,'#9d6838');g.addColorStop(.6,'#d19a5e');g.addColorStop(1,'#5a3619');x.strokeStyle=g;x.beginPath();x.arc(c,c,136,0,7);x.stroke();x.lineWidth=1.2;x.strokeStyle='#4a2a1299';for(let i=0;i<26;i++){const r=127+hash(i,2)*19,a=hash(i,5)*6.3;x.beginPath();x.arc(c,c,r,a,a+.3+hash(i,9)*.7);x.stroke()}x.lineWidth=2.5;x.strokeStyle='#2a1508';for(const r of[123.5,148.5])x.beginPath(),x.arc(c,c,r,0,7),x.stroke();
 for(let i=0;i<4;i++){const a=PI/4+i*PI/2;x.save();x.translate(c,c);x.rotate(a);for(let j=-2;j<=2;j++){x.strokeStyle='#3a2413';x.lineWidth=8;x.beginPath();x.moveTo(120,j*6-2);x.lineTo(150,j*6+2);x.stroke();x.strokeStyle='#d9bb82';x.lineWidth=5;x.stroke()}x.restore()}return k})();
// minimapa leve: o aro fica parado por baixo, cada ilha vira um carimbo pronto e nada é refeito com tudo parado
$('mapaB').style.background='url('+ARO.toDataURL()+') center/100% 100% no-repeat';
const CARIMB=new Map();let mapaU='',mapaV=0;
function carimboMapa(I){const k=I.m.i+(I.d?corDono(I):'');let q=CARIMB.get(k);if(!q){if(CARIMB.size>80)CARIMB.clear();const e=122/335,l=ceil(I.m.r*1.5*e)+8;q=document.createElement('canvas');q.width=q.height=l*2;desenhaIlha(q.getContext('2d'),{m:I.m,d:I.d,sink:0},l,l,e,0);CARIMB.set(k,q)}return q}
/* o que o farol da ilha conta ao dono, uma vez por segundo. l: inimigos [id, x, z, nome, nível, com saque]; b: bichos [tipo (9 é tubarão), x, z]; m: outros mares [número, quantos, o mais forte, nível dele] */
let VG={em:-1e9,nv:0,l:[],b:[],m:[]};const vigia=()=>performance.now()-VG.em<4200?VG:null;
// inimigos à vista, com a posição mais nova. am: está perto da minha ilha
const inimigos=()=>{const v=vigia();return v?v.l.map(([id,x,z,n,nv,s])=>{const P=PAR.get(id),q=P&&P.on?P:null;if(q){x=q.x;z=q.z}return{id,x,z,n,nv,s,am:!!MINHA&&hypot(x-MINHA.x,z-MINHA.z)<MINHA.m.r+75}}):[]};
function mapa(){const mu=[round(PL.x),round(PL.z),round(cy*40),round(PL.yaw*20),BOL.size,DEST?DEST.x:'',J.feitos.vela?round(vento*20):''].join();if(mu===mapaU&&++mapaV%4&&!(VG.l.length&&vigia()))return;mapaU=mu;const s=300,c=s/2,Q=122,ALC=335,e=Q/ALC,C=cos(cy)*e,D=sin(cy)*e,pr=(x,z)=>{const dx=x-PL.x,dz=z-PL.z;return[c-dx*C+dz*D,c-dx*D-dz*C]};
 mc.save();mc.clearRect(0,0,s,s);mc.save();mc.beginPath();mc.arc(c,c,Q+.8,0,7);mc.clip();mc.fillStyle='#0f6f86';mc.fillRect(0,0,s,s);mc.strokeStyle='#ffffff1c';mc.lineWidth=2;for(const r of[100,200])mc.beginPath(),mc.arc(c,c,r*e,0,7),mc.stroke();
 mc.fillStyle='#ffffff1f';mc.beginPath();mc.moveTo(c,c);mc.arc(c,c,c,-PI/2-.5,-PI/2+.5);mc.fill();
 if(hypot(PL.x,PL.z)>NEBLINA-ALC-20){const[a,b]=pr(0,0);mc.strokeStyle='#e6f3f6c0';mc.lineWidth=60*e;mc.beginPath();mc.arc(a,b,(NEBLINA+30)*e,0,7);mc.stroke()}
 const beira=(x,z,m)=>{let[a,b]=pr(x,z);const d=hypot(a-c,b-c),f=d>Q-m;if(f){a=c+(a-c)*(Q-m)/d;b=c+(b-c)*(Q-m)/d}return[a,b,f]};
 for(const I of ISL)if(hypot(I.x-PL.x,I.z-PL.z)<ALC+I.m.r){const[a,b]=pr(I.x,I.z),q=carimboMapa(I);mc.save();mc.globalAlpha=clamp(1-I.sink/8,.18,1);mc.translate(a,b);mc.rotate(cy);mc.drawImage(q,-q.width/2,-q.height/2);mc.restore()}
 mc.restore();mc.save();
 for(const[t,x,z]of[['N',0,-1],['L',1,0],['S',0,1],['O',-1,0]]){const a=c+(-x*cos(cy)+z*sin(cy))*132,b=c+(-x*sin(cy)-z*cos(cy))*132;mc.fillStyle='#22130a';mc.strokeStyle=t=='N'?'#ffcf6b':'#a9713f';mc.lineWidth=3;mc.beginPath();mc.arc(a,b,16.5,0,7);mc.fill();mc.stroke();mc.fillStyle=t=='N'?'#ffcf6b':'#ffe3ae';mc.font='800 23px Nunito,system-ui,sans-serif';mc.textAlign='center';mc.textBaseline='middle';mc.fillText(t,a,b+1)}
 if(MINHA){const[a,b,f]=beira(MINHA.x,MINHA.z,14);if(f||PL.bordo||area!==MINHA){mc.fillStyle='#ff6b4a';mc.strokeStyle='#2a180c';mc.lineWidth=3;casinha(mc,a,b,1);mc.fill();mc.stroke()}}
 mc.fillStyle='#ff4a30';for(const e2 of BI.values())if(!e2.cai&&!e2.esc&&hypot(e2.x-PL.x,e2.z-PL.z)<34){const[u,v]=pr(e2.x,e2.z);mc.beginPath();mc.arc(u,v,4.5,0,7);mc.fill()}
 for(const o of BOL.values()){if(o.it&&hypot(o.x-PL.x,o.z-PL.z)>60)continue;const[a,b,f]=beira(o.x,o.z,14);if(f&&!(perdida&&hypot(o.x-perdida.x,o.z-perdida.z)<3))continue;mc.fillStyle='#ffd35c';mc.strokeStyle='#2a180c';mc.lineWidth=2.5;mc.fillRect(a-6,b-6,12,12);mc.strokeRect(a-6,b-6,12,12)}
 const ini=inimigos(),dele=new Set(ini.map(e=>e.id)),vb=vigia();if(vb)for(const[k,x,z]of vb.b){if(hypot(x-PL.x,z-PL.z)>ALC-8||k<9&&hypot(x-PL.x,z-PL.z)<34)continue;const[u,v]=pr(x,z);barbatana(mc,u,v,k,k>8?6:3.2)}
 for(const P of PAR.values()){if(!P.on||amNome(P.n)||grNome(P.n)||dele.has(P.id))continue;const[a,b]=beira(P.x,P.z,13);mc.fillStyle=CORES[max(0,P.slot)].h;mc.beginPath();mc.arc(a,b,8,0,7);mc.fill();mc.strokeStyle='#fff';mc.lineWidth=2.5;mc.stroke()}
 // vistos pelo farol: vermelho. Quem está perto da minha ilha aparece na borda mesmo de longe, com um anel que pulsa
 for(const E of ini){const[a,b,f]=beira(E.x,E.z,13);if(f&&!E.am&&!PAR.has(E.id))continue;if(E.am){mc.strokeStyle='#ff3b30';mc.lineWidth=3;mc.globalAlpha=.35+.65*abs(sin(uT.value*3));mc.beginPath();mc.arc(a,b,13,0,7);mc.stroke();mc.globalAlpha=1}mc.fillStyle='#ff3b30';mc.strokeStyle='#fff';mc.lineWidth=2.5;mc.beginPath();mc.arc(a,b,8,0,7);mc.fill();mc.stroke()}
 // jangada dos piratas: a vela preta, na borda quando está longe. Só aparece depois que o farol avisa ou de perto
 for(const N of NAV.values()){if(N.f==5||LUG[N.i]===MINHA?N.f==5||N.f==1&&N.s<0&&hypot(N.x-PL.x,N.z-PL.z)>120:hypot(N.x-PL.x,N.z-PL.z)>120)continue;const[a,b]=beira(N.x,N.z,14);velaPreta(mc,a,b,1)}
 // amigos (amarelo) e grupo (azul): bolinha com o nome; longe, uma seta na borda apontando para onde ele está
 for(const A of conhecidos()){
  const[a,b,f]=beira(A.x,A.z,16);mc.fillStyle=GR.has(A.id)?'#7cc4ff':'#ffe14d';mc.strokeStyle='#2a180c';mc.lineWidth=3;mc.beginPath();if(f){const g=atan2(b-c,a-c);mc.moveTo(a+cos(g)*14,b+sin(g)*14);mc.lineTo(a+cos(g+2.4)*13,b+sin(g+2.4)*13);mc.lineTo(a+cos(g-2.4)*13,b+sin(g-2.4)*13);mc.closePath()}else mc.arc(a,b,9,0,7);mc.fill();mc.stroke();
  mc.font='800 22px Nunito,system-ui,sans-serif';mc.textAlign='center';mc.textBaseline='middle';const w=mc.measureText(A.n).width/2+3,tx=f?clamp(c+(a-c)*.72,w+22,s-w-22):a,ty=f?c+(b-c)*.74:b-22;mc.lineWidth=5;mc.strokeText(A.n,tx,ty);mc.fillText(A.n,tx,ty)}
 if(pronta()&&!PL.bordo){const[a,b]=beira(B.x,B.z,14);mc.fillStyle='#ff6b4a';mc.fillRect(a-6,b-6,12,12);mc.strokeStyle='#fff';mc.lineWidth=2;mc.strokeRect(a-6,b-6,12,12)}
 {const L=lugEv();if(L&&!(EV.f==2&&hypot(L.x-PL.x,L.z-PL.z)<L.m?.r*1.2)){const[a,b]=beira(L.x,L.z,15);estrela(mc,a,b,13)}}
 if(DEST){const[a,b,f]=beira(DEST.x,DEST.z,15);if(f){const g=atan2(b-c,a-c);mc.beginPath();mc.moveTo(a+cos(g)*14,b+sin(g)*14);mc.lineTo(a+cos(g+2.4)*14,b+sin(g+2.4)*14);mc.lineTo(a+cos(g-2.4)*14,b+sin(g-2.4)*14);mc.closePath();mc.fillStyle='#ff4fa0';mc.strokeStyle='#fff';mc.lineWidth=2.5;mc.fill();mc.stroke()}else pino(mc,a,b,1)}
 mc.translate(c,c);mc.rotate(-dif(cy,PL.yaw));mc.fillStyle='#fff';mc.strokeStyle='#2a180c';mc.lineWidth=2.5;mc.beginPath();mc.moveTo(0,-14);mc.lineTo(10,11);mc.lineTo(0,5);mc.lineTo(-10,11);mc.closePath();mc.stroke();mc.fill();mc.restore();mc.restore();
 if(J.feitos.vela){mc.save();const a=-dif(cy,vento);mc.translate(c+sin(a)*(Q-14),c-cos(a)*(Q-14));mc.rotate(a);mc.fillStyle='#4fd8d0';mc.beginPath();mc.moveTo(0,-13);mc.lineTo(10,9);mc.lineTo(-10,9);mc.fill();mc.restore()}}
/* amigos e grupo que estão neste mar, com a posição mais nova que se conhece */
function conhecidos(){const l=[];for(const A of[...[...AM.values()].filter(a=>!GR.has(a.id)),...GR.values()]){if(!A.on)continue;let P=null;for(const q of PAR.values())if(q.on&&q.n==A.n)P=q;if(P){A.x=P.x;A.z=P.z}else{A.x=lerp(A.x,A.tx,.15);A.z=lerp(A.z,A.tz,.15)}l.push(A)}return l}

/* ───────── mapa grande: o mar inteiro, com o norte para cima. Tocar em uma ilha mostra o que tem lá e deixa marcar o destino ───────── */
// tubarão: uma barbatana; caranguejo e parentes: um pontinho
function velaPreta(q,x,y,e){q.save();q.translate(x,y);q.scale(e,e);q.strokeStyle='#ff3b30';q.lineWidth=3;q.globalAlpha=.4+.6*abs(sin(uT.value*3));q.beginPath();q.arc(0,0,14,0,7);q.stroke();q.globalAlpha=1;q.fillStyle='#17191c';q.strokeStyle='#fff';q.lineWidth=2;q.beginPath();q.moveTo(-1,-10);q.lineTo(8,4);q.lineTo(-1,4);q.closePath();q.moveTo(-9,6);q.lineTo(9,6);q.lineTo(5,10);q.lineTo(-5,10);q.closePath();q.fill();q.stroke();q.restore()}
function barbatana(q,x,y,k,r){q.beginPath();if(k>8){q.moveTo(x-r,y+r*.7);q.quadraticCurveTo(x-r*.2,y-r*.5,x+r*.7,y-r);q.quadraticCurveTo(x+r*.2,y,x+r,y+r*.7);q.closePath();q.fillStyle='#cfe3ea';q.strokeStyle='#0b2c38';q.lineWidth=r*.3;q.fill();q.stroke()}else{q.arc(x,y,r,0,7);q.fillStyle='#ff7a5c';q.fill()}}
let DEST=null,OLHA=null,tCar=0;const cc=$('cartaC').getContext('2d');
function destino(){if(DEST&&(!DEST.m||estado!='jogo'&&estado!='carta'))DEST=null;if(DEST&&hypot(DEST.x-PL.x,DEST.z-PL.z)<DEST.m.r*.95)DEST=null;return DEST}
function abreCarta(){if(estado!='jogo')return;destino();OLHA=DEST;abre('carta');medeCarta();pintaCarta();pintaInfo()}
function medeCarta(){const c=$('cartaC'),l=round(c.clientWidth*ESC*min(2,devicePixelRatio||1));if(l&&c.width!=l)c.width=c.height=l}
function cartaViva(dt){if((tCar-=dt)<=0){tCar=.25;destino();medeCarta();pintaCarta();pintaInfo()}}
const cartaE=()=>cc.canvas.width/2/(NEBLINA+34);
function pintaCarta(){
 const s=cc.canvas.width,c=s/2,e=cartaE(),k=s/max(1,cc.canvas.clientWidth),pr=(x,z)=>[c+x*e,c+z*e],txt=(t,a,b,q,cor)=>{cc.font=`800 ${q*k}px Nunito,system-ui,sans-serif`;cc.textAlign='center';cc.textBaseline='middle';const w=cc.measureText(t).width/2+4*k;a=clamp(a,w,s-w);cc.lineJoin='round';cc.lineWidth=3.5*k;cc.strokeStyle='#2a180cee';cc.strokeText(t,a,b);cc.fillStyle=cor;cc.fillText(t,a,b)};
 cc.clearRect(0,0,s,s);cc.save();cc.beginPath();cc.arc(c,c,c-1,0,7);cc.clip();cc.fillStyle='#dfeef1';cc.fillRect(0,0,s,s);const g=cc.createRadialGradient(c,c,0,c,c,NEBLINA*e);g.addColorStop(0,'#17849b');g.addColorStop(.9,'#0f6379');g.addColorStop(1,'#0f6379');cc.fillStyle=g;cc.beginPath();cc.arc(c,c,NEBLINA*e,0,7);cc.fill();
 cc.strokeStyle='#ffffff14';cc.lineWidth=k;for(const r of[220,440,660])cc.beginPath(),cc.arc(c,c,r*e,0,7),cc.stroke();cc.beginPath();cc.moveTo(c-NEBLINA*e,c);cc.lineTo(c+NEBLINA*e,c);cc.moveTo(c,c-NEBLINA*e);cc.lineTo(c,c+NEBLINA*e);cc.stroke();
 const[px,pz]=pr(PL.x,PL.z);if(DEST){const[a,b]=pr(DEST.x,DEST.z);cc.setLineDash([7*k,6*k]);cc.strokeStyle='#ff8cc4';cc.lineWidth=2.5*k;cc.beginPath();cc.moveTo(px,pz);cc.lineTo(a,b);cc.stroke();cc.setLineDash([])}
 for(const I of ISL){const[a,b]=pr(I.x,I.z);if(I===OLHA){cc.fillStyle='#ffffff30';cc.beginPath();cc.arc(a,b,I.m.r*1.5*e+5*k,0,7);cc.fill();cc.strokeStyle='#fff';cc.lineWidth=2*k;cc.stroke()}desenhaIlha(cc,I,a,b,-e,0)}
 const vb=vigia(),ini=inimigos(),dele=new Set(ini.map(e=>e.id));if(vb&&MINHA){const[a,b]=pr(MINHA.x,MINHA.z),r=FAROL[vb.nv].vigia*e;if(vb.nv<5){cc.save();cc.beginPath();cc.arc(c,c,NEBLINA*e,0,7);cc.clip();cc.fillStyle='#ffd35c17';cc.strokeStyle='#ffd35cb0';cc.lineWidth=1.5*k;cc.setLineDash([5*k,5*k]);cc.beginPath();cc.arc(a,b,r,0,7);cc.fill();cc.stroke();cc.restore()}for(const[q,x,z]of vb.b){const[u,v]=pr(x,z);barbatana(cc,u,v,q,(q>8?4.5:1.7)*k)}}
 const nm=[];for(const I of ISL){const[a,b]=pr(I.x,I.z),y=b+I.m.r*1.12*e+9*k;if(I===MINHA){cc.fillStyle='#ff6b4a';cc.strokeStyle='#fff';cc.lineWidth=1.5*k;casinha(cc,a,b,.8*k);cc.fill();cc.stroke()}nm.push([I===MINHA?0:I===OLHA||I===DEST||I.m.ev?1:I.d&&(amNome(I.d.n)||grNome(I.d.n))?2:I.est?3:I.d&&I.d.o?4:I.d?5:6,I,a,y])}
 // com 44 ilhas os nomes não cabem todos em um celular: ali os tesouros ficam só pela cor (a legenda explica), os mais importantes vêm primeiro e o que ficaria em cima de outro não aparece. Tocar na ilha mostra
 {const r=[],mini=s/k<430,q=mini?10.5:12;for(const[p,I,a,y]of nm.sort((a,b)=>a[0]-b[0])){if(mini&&p>5)continue;const t=nomeCurto(I);cc.font=`800 ${q*k}px Nunito,system-ui,sans-serif`;const w=cc.measureText(t).width/2+4*k,L=max(0,Math.sqrt(max(0,c*c-(y-c)**2))-w-2*k),x=clamp(a,c-L,c+L),h=I.est?19*k:7*k;if(p>1&&r.some(q=>abs(q[0]-x)<q[1]+w&&y-7*k<q[3]&&y+h>q[2]))continue;r.push([x,w,y-7*k,y+h]);txt(t,x,y,q,I.d?corDono(I):'#fdf6e6');if(I.est)txt(I.sink>2.9||I.est==2?'submersa':(I.m.ev?'afunda ':'maré ')+tempoMare(I),x,y+12*k,10.5,'#ffc2b3')}}
 for(const o of BOL.values()){if(o.it)continue;const[a,b]=pr(o.x,o.z);cc.fillStyle='#ffd35c';cc.fillRect(a-3.5*k,b-3.5*k,7*k,7*k)}
 for(const E of ini){const[a,b]=pr(E.x,E.z);cc.fillStyle='#ff3b30';cc.strokeStyle='#fff';cc.lineWidth=1.5*k;if(E.am){cc.beginPath();cc.arc(a,b,8*k,0,7);cc.globalAlpha=.5;cc.fill();cc.globalAlpha=1}cc.beginPath();cc.arc(a,b,5*k,0,7);cc.fill();cc.stroke();if(E.s){cc.fillStyle='#ffd35c';cc.beginPath();cc.arc(a+5*k,b-5*k,3*k,0,7);cc.fill();cc.strokeStyle='#2a180c';cc.lineWidth=k;cc.stroke()}if(E.n)txt(E.n+' '+E.nv,a,b-12*k,11,'#ffc2b3')}
 for(const P of PAR.values()){if(!P.on||amNome(P.n)||grNome(P.n)||dele.has(P.id))continue;const[a,b]=pr(P.x,P.z);cc.fillStyle=CORES[max(0,P.slot)].h;cc.strokeStyle='#fff';cc.lineWidth=1.5*k;cc.beginPath();cc.arc(a,b,4.5*k,0,7);cc.fill();cc.stroke()}
 for(const A of conhecidos()){const[a,b]=pr(A.x,A.z),q=GR.has(A.id)?'#7cc4ff':'#ffe14d';cc.fillStyle=q;cc.strokeStyle='#2a180c';cc.lineWidth=1.5*k;cc.beginPath();cc.arc(a,b,5.5*k,0,7);cc.fill();cc.stroke();txt(A.n,a,b-12*k,12,q)}
 if(pronta()&&!PL.bordo){const[a,b]=pr(B.x,B.z);cc.fillStyle='#ff6b4a';cc.strokeStyle='#fff';cc.lineWidth=1.5*k;cc.fillRect(a-3.5*k,b-3.5*k,7*k,7*k);cc.strokeRect(a-3.5*k,b-3.5*k,7*k,7*k)}
 {const L=lugEv();if(L){const[a,b]=pr(L.x,L.z),s=max(0,ceil((EV.em-performance.now())/1000));estrela(cc,a,b-(EV.f==2?16*k:0),9*k);if(EV.f<2)txt(MOLDES[EV.k].n+' em '+s+' s',a,b+17*k,11.5,'#ffe08a')}}
 if(DEST){const[a,b]=pr(DEST.x,DEST.z);pino(cc,a,b,.9*k)}
 cc.translate(px,pz);cc.rotate(PI-PL.yaw);cc.scale(k*.75,k*.75);cc.fillStyle='#fff';cc.strokeStyle='#2a180c';cc.lineWidth=3;cc.beginPath();cc.moveTo(0,-14);cc.lineTo(10,11);cc.lineTo(0,5);cc.lineTo(-10,11);cc.closePath();cc.stroke();cc.fill();cc.restore();
 cc.font=`800 ${14*k}px Nunito,system-ui,sans-serif`;cc.textAlign='center';cc.textBaseline='middle';cc.fillStyle='#2a180c';cc.fillText('N',c,9*k)}
const tempoMare=I=>{const r=max(0,ceil(I.m.T-I.t));return floor(r/60)+':'+String(r%60).padStart(2,'0')},rumo=I=>['norte','nordeste','leste','sudeste','sul','sudoeste','oeste','noroeste'][(round(atan2(I.x-PL.x,-(I.z-PL.z))/(PI/4))+8)%8];
let ultInfo='';const limpo=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function pintaInfo(){const I=OLHA&&OLHA.m?OLHA:null,b=$('ctB'),vb=vigia(),gente=(n,q)=>n==1?'1 '+q:n+' '+q+'s';let t='Escolha uma ilha',p='Toque em uma ilha do mapa para ver o que tem nela e marcar o destino.',l='';
 if(!I&&vb){const n=vb.l.length,q=inimigos().filter(e=>e.am).length;t='Vigia do farol';p=(n?gente(n,'inimigo')+' à vista'+(q?`, ${q} perto da sua ilha`:'')+'. ':'Nenhum inimigo à vista. ')+(vb.nv<5?`O círculo mostra até onde ele alcança.`:'Ele vê o mar inteiro.');l=vb.m.slice(0,6).map(([i,n,f,v])=>`<span>Mar ${i}: ${n} jogando, o mais forte é ${limpo(f)} (nível ${v})</span>`).join('')}
 if(I){const d=hypot(I.x-PL.x,I.z-PL.z);t=nomeIlha(I);p=d<I.m.r*1.15?'Você está aqui.':`A ${round(d)} m, para o ${rumo(I)}. `;
  if(I.d){if(I!==MINHA)p+=`Nível ${I.d.v}. `+(I.d.c?'Iniciante: ilha protegida.':I.d.s>0?'Protegida por escudo.':I.d.o?'O dono está jogando agora.':'O dono está fora.')}
  else{p+=perigoDe(I)+'. '+(I.est?'':'Fica mais difícil, e rende mais, conforme o nível de quem pisa nela. ')+(I.m.ev?`Surgiu agora e não volta. Afunda em ${tempoMare(I)}.`:I.est==2||I.sink>2.9?'Está debaixo d’água, volta daqui a pouco.':I.est==1?`A maré cobre tudo em ${tempoMare(I)}.`:`${I.m.cx} caixas, ${floor(I.m.T/60)} min ${I.m.T%60?I.m.T%60+' s ':''}até a maré cobrir.`);if(vb&&vb.nv>2){const n=vb.b.filter(q=>q[0]<9&&hypot(q[1]-I.x,q[2]-I.z)<I.m.r*1.3).length,g=inimigos().filter(e=>hypot(e.x-I.x,e.z-I.z)<I.m.r*1.6).length;if(n)p+=` O farol vê ${gente(n,'bicho')} nela.`;if(g)p+=` Tem ${gente(g,'inimigo')} lá agora!`}l=Object.keys(I.m.loot).map(k=>`<span>${ico(k)}${nomeN(k,2).replace(/^\d+ /,'')}</span>`).join('')}}
 const q=t+p+l+(DEST===I);if(q===ultInfo)return;ultInfo=q;$('ctT').textContent=t;$('ctP').textContent=p;$('ctL').innerHTML=l;b.hidden=!I;b.textContent=I&&DEST===I?'Tirar o destino':'Marcar como destino';b.classList.toggle('sec',!!I&&DEST===I);b.classList.toggle('forte',!(I&&DEST===I))}
$('mapaB').onclick=abreCarta;$('fechaC').onclick=()=>abre(null);
$('cartaC').onclick=ev=>{const c=cc.canvas,r=c.getBoundingClientRect(),q=NEBLINA+34,x=((ev.clientX-r.left)/r.width*2-1)*q,z=((ev.clientY-r.top)/r.height*2-1)*q;let m=null,md=max(75,34/r.width*2*q);for(const I of ISL){const d=hypot(I.x-x,I.z-z)-I.m.r*.4;if(d<md){md=d;m=I}}OLHA=m;pintaCarta();pintaInfo()};
$('ctB').onclick=()=>{if(!OLHA)return;if(DEST===OLHA){DEST=null;pintaCarta();pintaInfo()}else{DEST=OLHA;abre(null)}};
let tMeta=0;$('meta').addEventListener('click',e=>{if(!e.target.closest('button'))tMeta=performance.now()+7000});
let tH=0,alvoM=null,ultM='',mX=-99,mY=-99,LW=innerWidth,LH=innerHeight,PH=.16,vez=0;const pj=V();
let leve=!QL,trava30=false;U.uLeve.value=leve?1:0;if(QL==2)SQ=1;
// telas de 100 Hz ou mais: no celular o jogo desenha uma vez sim, outra não (120 vira 60), para esquentar menos
let limite=le('ilhas-fps')?le('ilhas-fps')=='60':MOVEL,rapidas=0,tQ=0,iQ=0;const QI=new Float32Array(60),telaHz=()=>{const o=[...QI].filter(v=>v>2).sort((a,b)=>a-b);return o.length?round(1000/o[o.length>>2]):0};
/* o que aparece em cada ilha depende da distância: longe só o chão e as árvores simples */
const LONGE=()=>leve?95:120;
function visiveis(x=PL.x,z=PL.z){cocos(x,z);longeJ(x,z);for(const I of ISL){const d=hypot(x-I.x,z-I.z)-I.m.r;I.g.visible=d<(leve?430:545);I.chao.renderOrder=leve?0:-2;const lg=d>LONGE();if(I.longe!==lg){I.longe=lg;const t=terreno(I.m);I.chao.geometry=lg?t.l:t.g;for(const m of I.alta)m.userData.V.longe.geometry=modelo(m.userData.tipo+(lg?'X':'L'))}
  if(d<max(85,QA.gd+12)&&!I.enf)enfeita(I);for(const l of[I.peq,I.med])for(const m of l)m.visible=d<some(m)+8;if(I.casa){const lc=d>(I.cl>1?143:150)?2:d>(I.cl?61:65)?1:0;if(I.cl!==lc&&!I.pend){I.cl=lc;I.casa.geometry=geoObras(I,lc);vesteTorre(I)}I.casa.visible=d<(I.f&8?560:380);I.claro.visible=uAce.value>.02&&d<(I.f&8?560:260);if(I.tf){I.tfv=d<560;I.td.visible=d<120;const g=(I.cl||d<1e3&&PL.tor!==I&&hypot(PL.x-I.x-I.lg.farol[0],PL.z-I.z-I.lg.farol[1])>24&&estado!='inicio'?torre(I.nv,0):I.tq).dentro;if(I.td.geometry!==g){I.td.geometry=g;I.td.material=g.attributes.aS?mTo:mS}}}if(d<150)bausPerto(I);if(I.bauG)I.bauG.visible=!!I.bau&&d<130;{const v=d<(leve?240:380);if(I.lar)I.lar.visible=v;if(I.somb)I.somb.visible=v;I.tv=v;if(I.telha)I.telha.visible=v&&!embaixo(I)}if(I.jan&&I.d)I.jan.visible=!I.d.o&&!!I.d.b&&d<260;if(I.placa)I.placa.visible=d<430&&estado!='inicio'}
 const fg=estado=='inicio'?ISL[0]:PL;brasa.visible=U.uLuz.value<.9&&ISL.some(I=>I.f&1&&hypot(fg.x-I.x,fg.z-I.z)<70)}
function placas(){for(const I of ISL)if(I.placa&&I.placa.visible){const y=min(I.m.topo,8)+13-I.sink,d=hypot(cam.position.x-I.x,cam.position.z-I.z),f=clamp(27*porPonto(d),1.4,40);I.placa.position.set(I.x,y+f*.6,I.z);I.placa.scale.set(4*f,f,1);I.placa.material.opacity=clamp((470-d)/90,0,1)*(d<30?.0:1)}}
function tela(dt){
 obraViva(dt);
 tH-=dt;if(tH<=0){tH=PH;visiveis();corpoNaTela();
  const m=meta();$('fazB').classList.toggle('luz',!!m[3]);const[a,b]=$('meta').children,ag=performance.now();if(a.textContent!=m[0]||b.textContent!=m[1]){a.textContent=m[0];b.textContent=m[1];tMeta=ag+7000}$('meta').classList.toggle('curta',ag>tMeta&&!m[3]&&J.saques>0);const de=destino();alvoM=de?{x:de.x,y:de.m.topo*.5+3,z:de.z}:m[2];marca.classList.toggle('dest',!!de);
  acao=opcoes();botaoAcao();segurando();
  pintaAdd();{const v=!!MINHA&&area===MINHA&&!PL.bordo&&!OBR;if($('obA').hidden===v)$('obA').hidden=!v;const c=!OBR&&!PL.nada;if($('fazB').hidden===c)$('fazB').hidden=!c}
  const I=ISL.find(i=>i.est==1&&hypot(PL.x-i.x,PL.z-i.z)<i.m.r+45);mareEl.hidden=!I;if(I){const r=ceil(I.m.T-I.t);poeTxt(mareEl.children[0],r>0?I.m.ev&&r>170?'A ilha afunda em':'A maré está subindo':'Ilha submersa');poeTxt(mareEl.children[1],floor(r/60)+':'+String(r%60).padStart(2,'0'));barra(mareEl.children[2].firstElementChild,I.t/I.m.T);mareEl.classList.toggle('fim',r<60)}
  if(vez++%2==0){const t=performance.now();mapa();TM.mapa+=performance.now()-t}const q=ilhaEm(PL.x,PL.z,1.25);if(q!==area){area=q;if(q===MINHA&&q){if(J.inv.metal+J.inv.perola)aviso('Sua ilha','Você voltou vivo. Guarde o saque no baú.',3000)}else if(q&&q.d)aviso(nomeIlha(q),(q.d.c?'Iniciante: ilha protegida':q.d.s>0?'Protegida por escudo':q.d.o?'O dono está jogando agora':'O dono está fora')+', nível '+q.d.v,3200)}}
 {const o=max(PL.dor*.8,J.hp<30?.35+.15*sin(uT.value*5):0),e=$('sangue');if(o>.01){e.hidden=false;e.style.opacity=o.toFixed(2)}else if(!e.hidden)e.hidden=true}
 if(alvoM){pj.set(alvoM.x,alvoM.y,alvoM.z);const d=hypot(alvoM.x-PL.x,alvoM.z-PL.z);pj.project(cam);const w=LW,h=LH,at=pj.z>1;let x=(pj.x*.5+.5)*w,y=(-pj.y*.5+.5)*h;if(at){x=w-x;y=h*.62}{const m=(DEST?82:40)*ESC;x=clamp(x,m,w-m)}{const e=ESC,pe=h>w,dir=x>w-100*e,esq=x<100*e;if(!pe&&!at){const m=DEST?60:26;if(y<(MOVEL?165:225)*e&&x>w-((MOVEL?142:196)+m)*e)x=w-((MOVEL?142:196)+m)*e;else if(y<(MOVEL?140:190)*e&&x<((MOVEL?150:225)+m)*e)x=((MOVEL?150:225)+m)*e}y=clamp(y,pe?165*e:min(150*e,h*.28),h-(!MOVEL?min(190*e,h*.32):pe?(dir?225:esq?315:190)*e:(dir?152:x>w-165*e||x<205*e?134:112)*e))}const mh=d<3.2;if(marca.hidden!==mh)marca.hidden=mh;if(abs(x-mX)+abs(y-mY)>.6){mX=x;mY=y;marca.style.transform=`translate(${((x-BOR[3])/ESC).toFixed(1)}px,${((y-BOR[0])/ESC).toFixed(1)}px) translate(-50%,-100%)`}const tm=(DEST?nomeCurto(DEST)+' ':'')+round(d)+' m';if(tm!=ultM)marca.firstElementChild.textContent=ultM=tm}else if(!marca.hidden)marca.hidden=true}

/* ───────── qualidade automática ───────── */
const DPR=window.devicePixelRatio||1,resDe=()=>QA.res.map(v=>min(v,DPR)).filter((v,i,a)=>!i||v<a[i-1]);let NIV=resDe();
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('toque');
// começa na resolução que deu certo da última vez neste aparelho, em vez de descobrir de novo no começo de cada partida
let niv=(()=>{const v=(le('ilhas-niv')||'').split(':');return v[3]=='s'&&v[0]==QL&&v[1]==DPR&&NIV[v[2]]?+v[2]:0})(),fpsM='–',nF=0,tF=0,ruim=0,bom=0,teto=niv,medindo=false;const TM={regras:0,painel:0,desenho:0,inim:0,mapa:0};
/* trocar o tamanho do desenho apaga o que está na tela. tamSujo avisa o quadro(), que desenha antes de o navegador mostrar; sem isso a tela pisca vazia por um instante */
var tamSujo=false;
function mede(){telaAuto();const w=innerWidth,h=innerHeight;LW=w;LH=h;R.setPixelRatio(NIV[niv]);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:58;cam.updateProjectionMatrix();tamSujo=true}
addEventListener('resize',mede);mede();
/* celular deitado: tela cheia sozinha. O navegador só deixa ao virar a tela ou em um toque, então tenta nos dois; em pé, volta ao normal */
if(MOVEL){const D=document,E=D.documentElement,pede=E.requestFullscreen||E.webkitRequestFullscreen,sai=D.exitFullscreen||D.webkitExitFullscreen,cheia=()=>D.fullscreenElement||D.webkitFullscreenElement,so=screen.orientation,deitada=()=>so&&so.type?so.type.startsWith('landscape'):innerWidth>innerHeight;let minha=false,indo=false;
 const enche=()=>{if(!pede||indo||cheia()||!deitada()||/INPUT|TEXTAREA/.test(D.activeElement?.tagName||''))return;indo=true;try{Promise.resolve(pede.call(E,{navigationUI:'hide'})).then(()=>{minha=true},()=>{}).finally(()=>{indo=false})}catch(e){indo=false}},
  virou=()=>{if(deitada())enche();else if(minha&&cheia()){minha=false;try{Promise.resolve(sai.call(D)).catch(()=>{})}catch(e){}}};
 if(so&&so.addEventListener)so.addEventListener('change',virou);else addEventListener('orientationchange',virou);
 addEventListener('touchend',enche,{capture:true,passive:true});addEventListener('click',enche,true);
 for(const e of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(e,()=>{if(!cheia())minha=false;mede()})}
const mudaNiv=(n,porque)=>{niv=n;grava('ilhas-niv',QL+':'+DPR+':'+n+':s');mede();evento(`resolução ${NIV[n]}x (${porque})`)};

/* ───────── log de desempenho ───────── */
/* o que foi montado neste quadro (FEZ) e no anterior (FEZ_): se ele demorou, o log mostra o motivo */
var FEZ_=[];const LOG={am:[],ev:[],med:null},T0=performance.now(),seg=()=>round((performance.now()-T0)/1000);
const evento=t=>{LOG.ev.push([seg(),t]);if(LOG.ev.length>120)LOG.ev.shift()};
const gl=R.getContext(),TQ=gl.getExtension('EXT_disjoint_timer_query_webgl2'),dbg=gl.getExtension('WEBGL_debug_renderer_info'),GPU=String(gl.getParameter(dbg?dbg.UNMASKED_RENDERER_WEBGL:gl.RENDERER)).slice(0,120);
let HZ=60,fIni=0,fila=[],qAt=null,gS=0,gN=0,pior=0,lentos=0;
function gpuIni(){if(!TQ||fila.length>3)return;qAt=gl.createQuery();gl.beginQuery(TQ.TIME_ELAPSED_EXT,qAt)}
function gpuFim(){if(qAt){gl.endQuery(TQ.TIME_ELAPSED_EXT);qAt.q=QF.n;fila.push(qAt);qAt=null}while(fila.length&&gl.getQueryParameter(fila[0],gl.QUERY_RESULT_AVAILABLE)){const q=fila.shift();if(!gl.getParameter(TQ.GPU_DISJOINT_EXT)){const v=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6,r=QF.a[q.q&15];if(v>400){gl.deleteQuery(q);continue}gS+=v;gN++;if(r.n===q.q)r.gpu=v;QF.gU=v;QF.gM=max(QF.gM,v)}gl.deleteQuery(q)}}
const d1=v=>round(v*10)/10;
/* por que um quadro atrasou. QF.a guarda os últimos 16 quadros, com o tempo de cada parte: reg regras, pai telas e botões, map minimapa, des envio do desenho, mon modelos montados, rede mensagens do servidor, nav o navegador arrumando e pintando a página depois do nosso código, gpu a placa.
   Quando um quadro chega tarde, a culpa é do que foi feito no anterior; ela é decidida 7 quadros depois, porque a resposta da placa demora.
   QF.f: para cada coisa que acontece de vez em quando, quantos quadros com ela e quantos atrasaram. Comparar com os quadros sem ela mostra o que derruba de verdade */
const QN=()=>({n:-1,t:0,reg:0,pai:0,map:0,des:0,mon:0,rede:0,nav:0,gpu:-1,fim:0,tri:0,cham:0,oq:'',msg:'',b:0,tarde:0,nov:''}),QF={a:Array.from({length:16},QN),n:0,rede:0,msg:'',tot:0,perd:0,falta:0,ms:0,f:{},c:{},m:[],s:{},telas:{},gU:-1,gM:-1,jM:0,nS:0,nN:0};
const FATOS=['sombra das construções refeita','minimapa redesenhado','botões e textos atualizados','mensagem grande do servidor','modelo sendo montado','limpeza de memória','andando','câmera girando','chovendo','de noite','fome ou sede no fim'],MCq=new MessageChannel();MCq.port1.onmessage=e=>{const r=QF.a[e.data&15];if(r.n===e.data){r.nav=performance.now()-r.fim;QF.nS+=r.nav;QF.nN++}};
let lixo=typeof WeakRef=='function'?new WeakRef({}):null,cyQ=0;
const TELAS={jogo:'jogando',base:'mochila ou baú',mesa:'criar',carta:'mapa',chat:'conversa',pausa:'menu',perfil:'perfil'},LIMQ=()=>(trava30?33.4:limite&&HZ>70?16.7:1000/HZ)*1.3;
function culpaQ(r){const g=r.gpu>=0?r.gpu:QF.gU,nav=g>=r.nav*.6?0:r.nav,cpu=r.reg+r.pai+r.des+r.mon+r.rede+nav,P=[[r.reg,'regras do jogo'],[r.pai-r.map,'telas e botões'],[r.map,'minimapa'],[r.des,r.nov?'coisa nova indo para a placa ('+r.nov+')':'envio do desenho para a placa'],[r.mon,'montagem de modelo'+(r.oq?': '+r.oq:'')],[r.rede,'mensagem do servidor'+(r.msg?' ('+r.msg+')':'')],[nav,'navegador pintando os botões e textos']].sort((a,b)=>b[0]-a[0])[0],so=r.b&1?', ao refazer a sombra das construções':'',q=LIMQ()/1.3;
 if(cpu>q*.72&&cpu>=g)return P[1];if(g>q*.75)return'placa de vídeo'+so;if(r.b&32)return'limpeza de memória do navegador';if(g>=0&&cpu+g>q*.8)return'processador e placa somados'+so;return g<0?'placa de vídeo, navegador ou outro programa (este navegador não mostra o tempo da placa)':'fora do jogo: navegador, Windows ou outro programa'}
function anotaQ(r){const dt=r.tarde;QF.tot++;for(let i=0;i<FATOS.length;i++)if(r.b>>i&1){const f=QF.f[i]=QF.f[i]||[0,0];f[0]++;if(dt)f[1]++}if(!dt)return;const c=culpaQ(r),k=QF.c[c]=QF.c[c]||[0,0],x=dt-LIMQ()/1.3;QF.perd++;QF.ms+=x;k[0]++;k[1]+=x;QF.s[c]=(QF.s[c]||0)+1;
 QF.m.push([seg(),round(dt),c,estado,[r.reg,r.pai,r.des,r.mon,r.rede,r.nav,r.gpu].map(d1),r.cham,round(r.tri/1000),FATOS.filter((_,i)=>r.b>>i&1).join(', ')]);if(QF.m.length>140){let p=0;for(let i=1;i<100;i++)if(QF.m[i][1]<QF.m[p][1])p=i;QF.m.splice(p,1)}}      // nav: com a placa pesada, o navegador fica parado esperando por ela; esse tempo é da placa
// chamada no começo de cada quadro, com o tempo desde o anterior
let iniQ=0;function comecaQ(t,dt,conta){const ag=performance.now();const falta=dt>LIMQ();if(iniQ)dt=max(dt,ag-iniQ);iniQ=ag;if(falta&&conta)QF.falta++;   // t é a hora em que o navegador queria desenhar; se algo segurou o começo, só o relógio mostra
 const r=QF.a[QF.n&15];if(r.n===QF.n){/* o que aconteceu entre um quadro e outro: mensagens, modelos montados por elas, limpeza de memória */r.rede=QF.rede;if(QF.rede>1.5){r.b|=8;r.msg=QF.msg}if(FEZ.length){r.b|=16;r.oq=[...new Set(FEZ)].join(', ')}if(lixo&&!lixo.deref()){r.b|=32;lixo=new WeakRef({})}if(conta)r.tarde=dt>LIMQ()?dt:0}QF.rede=0;QF.msg='';const v=QF.a[(QF.n-7)&15];if(v.n===QF.n-7&&v.n>=0){if(v.tarde>=0)anotaQ(v);v.n=-9}QF.n++}
const NOVO=[0,0,0];function acabaQ(t0,t1,t2,t3,mapa_,fatos,conta){const r=QF.a[QF.n&15],f=performance.now(),M_=R.info.memory,ag_=[M_.geometries,M_.textures,R.info.programs?R.info.programs.length:0];r.nov=t3-t2>7?ag_.map((v,i)=>v>NOVO[i]?v-NOVO[i]+' '+['modelo','textura','efeito'][i]+(v-NOVO[i]>1?'s':''):'').filter(v=>v).join(', '):'';for(let i=0;i<3;i++)NOVO[i]=ag_[i];Object.assign(r,{n:QF.n,reg:t1-t0,pai:t2-t1,map:mapa_,des:t3-t2,mon:f-t3,rede:0,msg:'',nav:0,gpu:-1,fim:f,tri:R.info.render.triangles,cham:R.info.render.calls,oq:FEZ.length?[...new Set(FEZ)].join(', '):'',tarde:conta?0:-1});
 let b=fatos|(mapa_>.05?2:0)|(FEZ.length?16:0)|(PL.vel>.3?64:0)|(abs(dif(cyQ,cy))>.004?128:0)|(CLI.c>.3?256:0)|(U.uLuz.value<.6?512:0)|(J.fome<=8||J.sede<=8?1024:0);cyQ=cy;r.b=b;QF.jM=max(QF.jM,f-t0);MCq.port2.postMessage(QF.n)}
// travadas de 80 ms ou mais: o Chrome diz que código estava rodando
try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(e.duration<80||!TELAS[estado]||cgP||cgM||!cgE.hidden||medindo)continue;const s=[...(e.scripts||[])].sort((a,b)=>b.duration-a.duration)[0],arrum=e.styleAndLayoutStart?e.startTime+e.duration-e.styleAndLayoutStart:0;evento(`o Chrome ficou ${round(e.duration)} ms ocupado: ${s&&s.duration>e.duration*.3?(s.invoker||s.name||'código')+' em '+(String(s.sourceURL||'').split('/').pop().split('?')[0]||'extensão ou navegador')+', '+round(s.duration)+' ms':arrum>e.duration*.4?'arrumando a página, '+round(arrum)+' ms':'nenhum código do jogo rodando'}`)}}).observe({type:'long-animation-frame'})}catch(e){}
const causasQ=()=>Object.entries(QF.c).sort((a,b)=>b[1][0]-a[1][0]),fatosQ=()=>Object.entries(QF.f).map(([i,[n,p]])=>{const N=QF.tot-n,sem=N>30?(QF.perd-p)/N*100:null;return[FATOS[i],n,p/n*100,sem]}).filter(f=>f[1]>=20).sort((a,b)=>(b[2]-(b[3]??b[2]))-(a[2]-(a[3]??a[2])));
// amostra: [segundo, fps, pior quadro ms, quadros lentos, regras, inimigos, painel, mapa, desenho, gpu, chamadas, mil triângulos, resolução, lugar, jogadores, Hz, tela, pior código ms, pior placa ms, navegador ms, causas]
function desempenho(dt){
 if(cgM){nF=tF=pior=lentos=gS=gN=0;QF.s={};for(const k in TM)TM[k]=0;return}      // carregando: não conta
 nF++;tF+=dt;pior=max(pior,dt*1000);if(dt>.045&&fpsM>30&&estado=='jogo'){const l=new Set([...FEZ_,...FEZ]);evento(`travou ${round(dt*1000)} ms (${l.size?[...l].join(', '):'nada montado: navegador ou outro programa'})`)}if(dt>(limite&&HZ>70&&HZ<115?.0245:.0205))lentos++;if(tF<1)return;
 fpsM=round(nF/tF);const I=ilhaEm(PL.x,PL.z,1.25),lg=!I?'Mar':I===MINHA?'Sua ilha':I.d?'Ilha de jogador':I.m.n,c=k=>d1(TM[k]/nF);$('fps').textContent=fpsM+' fps · log';
 if(TELAS[estado]){const T_=QF.telas[estado]=QF.telas[estado]||[0,0,0];T_[0]++;T_[1]+=fpsM;T_[2]+=lentos;const am=[seg(),fpsM,round(pior),lentos,c('regras'),c('inim'),c('painel'),c('mapa'),c('desenho'),gN?d1(gS/gN):-1,R.info.render.calls,round(R.info.render.triangles/1000),NIV[niv],lg,PAR.size,HZ,TELAS[estado],d1(QF.jM),d1(QF.gM),d1(QF.nS/max(1,QF.nN)),Object.entries(QF.s).sort((a,b)=>b[1]-a[1]).map(([k,n])=>n+'x '+k).join(' + ')];QF.s={};QF.jM=QF.nS=QF.nN=0;QF.gM=-1;LOG.am.push(am);if(LOG.am.length>600)LOG.am.shift();if(estado=='jogo')ajusta(pior,lentos,am[9]);}
 nF=tF=pior=lentos=gS=gN=0;for(const k in TM)TM[k]=0}
let sobra=0,testando=null,muito=0,meio=0,alto=0;
/* troca a qualidade: sombra, água, capim, detalhe e resolução mudam juntos, e tudo é preparado antes de voltar para o jogo não engasgar */
function poeQual(n,porque){
 QL=n;QA=QUALS[n];AR=QA.ar;leve=!n;PH=leve?.3:.16;U.uLeve.value=leve?1:0;trava30=false;testando=null;teto=ruim=bom=muito=meio=alto=0;SQ=MOVEL&&n<2?2:1;sombra=QA.som;
 medeSombra();R.shadowMap.type=QA.suave?T.PCFSoftShadowMap:T.BasicShadowMap;
 const v=new Set([mJa,mJp,mProfJ,mReL,mRe,mRef,...PRE.values(),mTf,mT1f,mPeF,mBiF]);S.traverse(o=>{if(o.material)v.add(o.material)});for(const m of v)m.needsUpdate=true;agua();
 ENFP.length=0;for(const I of ISL){for(const m of I.peq.filter(m=>m.userData.enf)){I.g.remove(m);m.traverse(q=>q.isInstancedMesh&&q.dispose())}I.peq=I.peq.filter(m=>!m.userData.enf);I.enf=false}pTo.material=n>1?mTo:mS;trocaCasas();trocaModelos();trocaJ();for(const P of PAR.values())P.det=undefined;H.malha.geometry=VIS?pessoaGeo(cor,VIS.f,VIS.v):pessoaGeo(cor,fem,vis);
 NIV=resDe();niv=0;mede();const c=cam.position.clone(),q=cam.quaternion.clone();aquece();cam.position.copy(c);cam.quaternion.copy(q);visiveis();enquadra(true);R.shadowMap.needsUpdate=true;pintaQual();if(porque)evento(`qualidade ${QA.n.toLowerCase()} (${porque})`)}
const nomeQ=()=>QA.n.toLowerCase()+(QESC=='a'?', automática':'');
function pintaQual(){document.body.classList.toggle('fosco',!MOVEL&&QL>0);for(const b of $('qual').children)b.setAttribute('aria-pressed',b.dataset.q==QESC);$('qualT').textContent=(QESC=='a'?`O jogo testou este aparelho e ficou com a ${QA.n.toLowerCase()}. `:'')+QA.d}
$('qual').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||medindo||b.dataset.q==QESC)return;QESC=b.dataset.q;grava('ilhas-qual',QESC=='a'?null:QESC);grava('ilhas-leve',null);sofreu=false;for(const c of $('qual').children)c.setAttribute('aria-pressed',c===b);if(QESC=='a'){$('qualT').textContent='Testando o seu aparelho…';medindo=true;setTimeout(async()=>{try{guardaAval(null);const n=partida();if(n!==QL)poeQual(n,'avaliação');await avalia()}finally{medindo=false;pintaQual()}},80);return}const n=+QESC;if(n===QL){pintaQual();return}$('qualT').textContent='Preparando…';setTimeout(()=>poeQual(n,'escolha do jogador'),60)});
// engasgou de verdade: na automática desce um degrau; se a pessoa escolheu a mão, respeita e só avisa uma vez
let sofreu=false;
function desceQual(porque){if(QESC=='a'&&QL){poeQual(QL-1,porque);guardaAval(QL);aviso('Gráfico ajustado para '+QA.n.toLowerCase(),'Para o jogo ficar fluido. Dá para trocar em Menu, Ajustes.',3600);return true}if(QL&&!sofreu){sofreu=true;aviso('O gráfico está pesado para este aparelho','Troque a qualidade em Menu, Ajustes.',4200);evento('pesado na qualidade '+QA.n.toLowerCase()+': '+porque)}return false}
$('conv').onclick=async()=>{const l=location.origin+'/?mar='+encodeURIComponent(J.n)+'&c='+convK,b=$('conv');try{if(MOVEL&&navigator.share)await navigator.share({title:'Ilhas à Deriva',text:J.n+' chamou você para jogar no mesmo mar. O convite vale 7 dias.',url:l});else{await navigator.clipboard.writeText(l);b.textContent='Link copiado'}}catch(e){if(e.name!='AbortError')b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent='Convidar amigo',2200)};
const pintaFps=()=>{const v=le('ilhas-fpsv')=='1';document.body.classList.toggle('verfps',v);$('fpsB').textContent='Fps na tela: '+(v?'sim':'não')};pintaFps();$('fpsB').onclick=()=>{grava('ilhas-fpsv',le('ilhas-fpsv')=='1'?null:'1');pintaFps()};$('logB').onclick=()=>{abre(null);$('fps').onclick()};
const pintaLim=()=>$('limB').textContent='Limite de 60 fps: '+(limite?'ligado':'desligado');
$('limB').onclick=()=>{limite=!limite;grava('ilhas-fps',limite?'60':'max');pintaLim();evento('limite de 60 '+(limite?'ligado':'desligado'));ruim=bom=muito=meio=0};
// pesou na alta: antes de borrar a imagem, a sombra passa a usar um mapa menor. Fica guardado para a próxima vez
function sombraMenor(porque){if(!sombra||QA.mapa<=2048)return false;QA.mapa=2048;grava('ilhas-sombra','2048');medeSombra();segue();R.shadowMap.needsUpdate=true;evento('mapa de sombra em 2048 ('+porque+')');return true}
// pausaR: segundos bons antes de tentar uma resolução maior; dobra a cada tentativa que não aguenta
let avF=0,pausaR=70,subiu=-99;function ajusta(p,lt,g=-1){
 // g: ms da placa por quadro (-1 quando o navegador não informa). Com ela folgada, quem perdeu o quadro foi o processador ou outro programa, e baixar a resolução só borraria a imagem
 const folga_=g>=0&&g<10,prev=niv?g*(NIV[niv-1]/NIV[niv])**2:99;      // prev: quanto a placa levaria um degrau acima
 if(folga_&&!trava30&&(prev<10||prev<13&&niv>teto)){if(++sobra>(prev<10?12:25)){sobra=0;testando=null;teto=ruim=0;mudaNiv(niv-1,'placa folgada: '+g+' ms');return}}else sobra=0;
 if(folga_&&!testando){if(fpsM<57&&seg()-avF>60){avF=seg();evento(`${fpsM} fps com a placa folgada (${g} ms): foi o processador ou outro programa`)}ruim=alto=0;if(fpsM<57)bom=0;else if(++bom>pausaR&&niv)teto=niv-1;if(fpsM>=43||leve)return}
 // na automática, a alta primeiro perde resolução; se mesmo assim ficar 6 segundos abaixo de 47 fps, passa para a média
 if(QL==2&&QESC=='a'){alto=fpsM<47&&niv>=min(3,NIV.length-1)?alto+1:max(0,alto-.5);if(alto>=6){alto=0;desceQual(fpsM+' fps na alta');return}}
 if(!leve){muito=fpsM<(QL==2&&QESC=='a'&&niv<3?30:43)?muito+1:0;if(muito>=3){testando=null;muito=0;if(desceQual(fpsM+' fps'))return}}
 else if(!trava30&&niv>=NIV.length-1){meio=fpsM>31&&fpsM<53?meio+1:0;if(meio>=5){trava30=true;evento('travado em 30 fps para ficar estável')}}
 if(trava30)return;
 if(testando){if(++testando.n<3)return;const g=fpsM-testando.f;if(g<2&&testando.f<50&&niv>=NIV.length-1){{const nada=fpsM-fIni<4;evento('baixar a resolução não ajudou: o limite não é a placa de vídeo'+(nada?', volta para uma boa':''));niv=nada?max(0,NIV.findIndex(v=>v<=1.2)):testando.de}mede();teto=99;ruim=-60}testando=null}
 if(teto==99){return}
 // uma travadinha sozinha não conta; muitos quadros lentos no mesmo segundo contam, mesmo com a média alta
 if((fpsM<57&&!(p>70&&lt<=3))||lt>=9){ruim++;bom=0}else{ruim=max(0,ruim-.5);bom++}
 if(ruim>=2){ruim=0;if(sombraMenor(fpsM+' fps')){alto=0}else if(niv<NIV.length-1){if(!niv)fIni=fpsM;testando={f:fpsM,n:0,de:testando?testando.de:niv};teto=niv+1;if(seg()-subiu<9)pausaR=min(900,pausaR*2);mudaNiv(niv+1,fpsM+' fps')}else if(QL==1&&SQ<3){SQ=3;evento('sombras atualizadas a cada 3 quadros')}else if(!leve)desceQual(fpsM+' fps')}
 else if(bom>25&&niv>teto){bom=0;subiu=seg();mudaNiv(niv-1,'sobrando desempenho')}
 else if(bom>pausaR&&niv>0){teto=niv-1}}
const lenta=a=>a[1]<58||a[2]>40,vg1=v=>String(d1(v)).replace('.',',');
const culpa=a=>{const cpu=a[4]+a[6]+a[8];return a[2]>60&&a[3]<=3?'travadinha isolada':cpu>9?'processador ('+(a[4]>a[8]?'regras do jogo':'envio do desenho')+')':a[9]<0?'placa de vídeo, outro app ou aquecimento':a[9]>12?'placa de vídeo':'outro app ou aquecimento'};
const resumo=()=>{const a=LOG.am;if(!a.length)return null;const m=i=>a.reduce((s,x)=>s+x[i],0)/a.length;return{segundos:a.length,fpsMedio:d1(m(1)),fpsPior:min(...a.map(x=>x[1])),abaixoDe58:a.filter(x=>x[1]<58).length,piorQuadroMs:max(...a.map(x=>x[2])),quadrosLentos:a.reduce((s,x)=>s+x[3],0),regrasMs:d1(m(4)),painelMs:d1(m(6)),desenhoMs:d1(m(8)),gpuMs:a.some(x=>x[9]>=0)?d1(m(9)):null}};
// o log desta partida é guardado quando a página fecha, recarrega ou some da tela. Ao abrir a página, o da partida anterior fica em LOGA e vai junto quando a pessoa copia
const LOGA=(()=>{const v=le('ilhas-loga')||'';return v.length<9e4?v:''})();
function guardaLog(){if(LOG.am.length<20)return;const a=textoLog(true).split('\n');grava('ilhas-loga',new Date().toLocaleString('pt-BR')+'\n'+a.slice(3).join('\n').slice(0,6e4))}
addEventListener('pagehide',guardaLog);document.addEventListener('visibilitychange',()=>{if(document.hidden)guardaLog()});
function textoLog(so){const r=resumo(),am=LOG.am.slice(-300);return['LOG ILHAS À DERIVA v15',`Placa: ${GPU}`,`Aparelho: ${APA.tipo}, ${nomeApa()}, ${navigator.hardwareConcurrency||'?'} núcleos, memória ${navigator.deviceMemory?navigator.deviceMemory+' GB ou mais':'?'}, botões em ${round(ESC*100)}%, tela ${innerWidth}x${innerHeight}, densidade ${DPR}, resolução em uso ${NIV[niv]}x, qualidade ${nomeQ()}, sombra ${sombra?QA.mapa:'simples'}, memória do jogo ${performance.memory?round(performance.memory.usedJSHeapSize/1e6)+' de '+round(performance.memory.jsHeapSizeLimit/1e6)+' MB':'?'}, tela de ${telaHz()} Hz, limite de 60 ${limite?'ligado':'desligado'}`,r?`Resumo: ${JSON.stringify(r)}`:'Sem amostras ainda',`Online: mar ${marN}, ${noMar()} jogadores, atraso ${atraso()??'?'} ms ida e volta`,LOG.med?'Cenários: '+LOG.med.map(m=>`\n  ${m.lugar}: ${m.fps} fps, pior ${m.pior} ms, maior travada ${m.travou??'?'} ms | quadro ${m.total} ms, meia resolução ${m.meiaResolucao} ms, ${m.chamadas} desenhos, ${m.milTriangulos} mil tri | `+m.partes.map(p=>p[0]+' '+p[1]).join(', ')).join(''):'Cenários: não medidos',`Quadros atrasados: ${QF.perd} de ${QF.tot} (${QF.tot?d1(QF.perd/QF.tot*100):0}%), ${round(QF.ms)} ms. Destes, ${QF.falta} a tela chegou a perder; os outros só começaram tarde`,'Por tela: '+(Object.entries(QF.telas).map(([k,[n,s,l]])=>`${TELAS[k]} ${d1(s/n)} fps em ${n} s, ${l} lentos`).join('; ')||'nada'),'Causas: '+(causasQ().map(([k,[n,m]])=>`\n  ${n}x ${k} (${round(m)} ms)`).join('')||'nenhuma'),'O que acontecia (atrasos com isso | sem isso): '+(fatosQ().map(([k,n,c,s])=>`\n  ${k}: ${d1(c)}% | ${s==null?'?':d1(s)+'%'} (${n} quadros)`).join('')||'poucos quadros ainda'),'Piores quadros (seg, ms, causa, tela | regras, telas, desenho, montar, rede, navegador, placa | desenhos, mil tri | o que acontecia):'+([...QF.m].sort((a,b)=>b[1]-a[1]).slice(0,40).sort((a,b)=>a[0]-b[0]).map(m=>`\n  ${m[0]}s ${m[1]} ms ${m[2]}, ${TELAS[m[3]]||m[3]} | ${m[4].join(' ')} | ${m[5]} ${m[6]} | ${m[7]||'nada'}`).join('')||' nenhum'),'Eventos: '+(LOG.ev.map(e=>e.join('s ')).join('; ')||'nenhum'),'seg|fps|pior ms|lentos|regras|bichos|painel|mapa|desenho|gpu|chamadas|mil tri|res|lugar|jogadores à vista|tela Hz|tela aberta|pior código|pior placa|navegador|causas dos atrasos',...am.slice(so?-150:0).map(a=>a.join('|')),...(LOGA&&!so?['','PARTIDA ANTERIOR '+LOGA]:[])].join('\n')}
/* mede de verdade: desenha a mesma cena com e sem cada parte, esperando a placa terminar */
const px1=new Uint8Array(4),custo=n=>{const t=performance.now();for(let i=0;i<n;i++){sombraQ();pinta();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px1)}return(performance.now()-t)/n},respira=()=>new Promise(r=>setTimeout(r,20));
const PARTES=()=>[['Mar',[mar]],['Chão das ilhas',ISL.flatMap(I=>I.terr)],['Árvores',[...ISL.flatMap(I=>I.alta),mCoc]],['Capim e arbustos',ISL.flatMap(I=>I.peq)],['Pedras e caixas',ISL.flatMap(I=>I.med)],['Bichos',[...BI.values()].map(e=>e.g)],['Outros jogadores',[...PAR.values()].flatMap(P=>[P.g,P.r])],['Você e sua jangada',[H.g,jg.g]],['Construções',ISL.filter(I=>I.casa).flatMap(I=>[I.casa,I.claro])],['Casa por peças',ISL.flatMap(I=>[I.lar,I.telha]).filter(Boolean)],['Baús e itens no chão',[...ISL.map(I=>I.bauG),...[...BOL.values()].map(b=>b.m)].filter(Boolean)],['Céu e nuvens',[ceu,mNuv,muro]],['Espuma, clarão e gaivotas',[mRas,mAro,mGai]]];
/* ───────── cenários de teste: sempre os mesmos, para comparar um aparelho com o outro. O que é montado aqui só existe nesta tela e some no fim ───────── */
let casaT=null;
function casaTeste(){if(casaT)return casaT;const m=MINHA.m,nada=()=>false;let bom=[];for(let a=-8;a<6&&bom.length<110;a++)for(let b=-1;b<7&&bom.length<110;b++){const mc=new Map(),poe=(t,i,j,r)=>{const q=podePor(m,mc,nada,null,t,i,j,r);if(!q.e)mc.set((naBorda(t)?'w'+i+','+j+','+r:t+i+','+j),[t,i,j,r,q.y])};
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)poe('p',a+i,b+j,0);const p=[...mc.values()];if(p.length<24)continue;for(const[,i,j]of p)for(const[u,v,r]of bordasDe(i,j)){const l=r?[[u,v],[u-1,v]]:[[u,v],[u,v-1]];if(l.filter(c=>mc.has('p'+c.join())).length==1)poe((u+v)%5==0?'d':(u+v)%3==0?'j':'w',u,v,r)}
  for(let k=0;k<3;k++)for(const[,i,j]of p)poe('t',i,j,0);if(mc.size>bom.length)bom=[...mc.values()]}
 return casaT=bom}
const CENAS=[
 {n:'Onde você está'},
 {n:'Sua ilha, de dia',casa:1,dia:.12,vai:()=>[MINHA,0,2.5,PI,.42]},
 {n:'Sua ilha, à noite',casa:1,dia:.82,vai:()=>[MINHA,0,2.5,PI,.42]},
 {n:'Casa grande, por fora',casa:1,dia:.12,lar:1,vai:()=>{const[x,z]=meioLar(),d=hypot(x,z)||1,k=min(20,d+6);return[MINHA,x-x/d*k,z-z/d*k,atan2(x,z),.3]}},
 {n:'Casa grande, por dentro',casa:1,dia:.12,lar:1,vai:()=>{const[x,z]=meioLar(),t=casaTeste().filter(p=>p[0]=='t').sort((a,b)=>hypot(a[1]*3+1.5-x,a[2]*3+1.5-z)-hypot(b[1]*3+1.5-x,b[2]*3+1.5-z))[0];return t?[MINHA,t[1]*3+1.5,t[2]*3+1.5,PI*.8,.5]:[MINHA,x,z,PI*.8,.5]}},
 {n:'Mata fechada',dia:.12,vai:()=>{const m=doTipo('mata');return m&&[m,-5,14,3.4,.3]}},
 {n:'Vulcão Negro',dia:.12,vai:()=>{const m=doTipo('vulcao');return m&&[m,-5,36,3.2,.25]}},
 {n:'8 pessoas juntas',casa:1,dia:.12,gente:7,vai:()=>[MINHA,0,2.5,PI,.42]},
 {n:'20 pessoas juntas',casa:1,dia:.12,gente:19,vai:()=>[MINHA,0,2.5,PI,.42]},
 {n:'Mar cheio de ilhas',casa:1,dia:.12,cheio:1,vai:()=>[MINHA,0,MINHA.m.pier.z1-4,PI,.16]}];
const meioLar=()=>{const l=casaTeste();return[l.reduce((s,p)=>s+p[1],0)/max(1,l.length)*3+1.5,l.reduce((s,p)=>s+p[2],0)/max(1,l.length)*3+1.5]};
const proxQ=()=>new Promise(r=>requestAnimationFrame(r)),podeCena=c=>!c.casa||!!MINHA;
/* cada cenário: primeiro o jogo roda de verdade por 2,5 segundos com a câmera girando, e conto os quadros; depois a mesma cena é desenhada com e sem cada parte */
async function medirTudo(quais=CENAS,anda=()=>{}){
 if(medindo)return;medindo=true;const g={x:PL.x,y:PL.y,z:PL.z,cy,cp,bordo:PL.bordo,cd:cD,dia:J.dia,fo:J.fome,se:J.sede,al:LOG.med},out=[],N=MOVEL?7:6,larO=MINHA?MINHA.pl:null,extra=[],falsas=[],cs=quais.filter(c=>podeCena(c)&&(!c.vai||c.vai()));
 try{for(let l=0;l<cs.length;l++){const c=cs[l];anda(l/cs.length,c.n);await respira();
  if(c.lar&&MINHA.pl!==casaTeste())poePecas(MINHA,casaTeste());if(!c.lar&&larO&&MINHA.pl!==larO)poePecas(MINHA,larO);
  if(c.cheio)for(let i=0;i<NCASA;i++)if(!LUG[i].m){poeIlha({i,m:i%6,e:[0,0,0],d:{n:'teste',k:i%4,o:1,f:31,p:0,v:5,s:0,c:0,b:0}},false);falsas.push(i)}
  if(c.vai){const[I,x,z,a,b]=c.vai();PL.bordo=false;PL.x=I.x+x;PL.z=I.z+z;cy=a;cp=b;PL.y=max(chaoEm(PL.x,PL.z),-.9);H.g.position.set(PL.x,PL.y,PL.z)}
  if(c.gente)for(let k=0;k<c.gente;k++){const P=criaPar(-101-k),q=cy+(k-(c.gente-1)/2)*2.1/c.gente,r=3.5+k%(c.gente>9?5:3)*1.6;vestePar(P,k%4,0,'teste '+(k+1),k%2,[k%8,(k*3)%8,k%3,(k*5)%8,(k*2)%8,(k*7)%8]);const x=PL.x+sin(q)*r,z=PL.z+cos(q)*r;P.buf=[{a:[performance.now(),x,chaoEm(x,z),z,q+PI,k%2?5:0,0,0,0,0,0,-99],r:performance.now()}];P.golpe=-1;extra.push(P)}
  if(c.dia)J.dia=c.dia;clima();visiveis();alv.set(PL.x,PL.y+1.45,PL.z);cD=cDz;for(let i=0;i<20;i++)camera(.05);segue();custo(3);
  const fr=[],a0=cy;let t0=await proxQ(),ini=t0,k=0;while(t0-ini<2500||fr.length<12){const t=await proxQ(),dt=min(.05,(t-t0)/1000);if(t-ini>350)fr.push(t-t0);t0=t;uT.value+=dt;cy=a0+sin((t-ini)/2500*2*PI)*.5;clima();pares(dt);natureza(dt);efeitos(dt);particulas(dt);camera(dt);segue();if(++k%10==0){visiveis();J.fome=max(5,J.fome-.05);J.sede=max(5,J.sede-.05);corpoNaTela()}if(k%20==0)mapa();sombraQ();pinta();if(t-ini>9000)break}cy=a0;camera(.016);segue();
  const or=[...fr].sort((a,b)=>b-a),fps=d1(1000/(fr.reduce((s,v)=>s+v,0)/fr.length)),pior=round(or[floor(or.length*.05)]);
  await respira();custo(4);const base=custo(N),ps=[];
  for(const[n,o]of PARTES()){anda((l+.45+.5*ps.length/14)/cs.length,c.n);const v=o.map(m=>m.visible);if(!v.some(Boolean)){ps.push([n,0]);continue}o.forEach(m=>m.visible=false);custo(2);const q=custo(N);o.forEach((m,i)=>m.visible=v[i]);ps.push([n,d1(max(0,base-q))]);await respira()}
  if(sombra){ligaSombra(false);custo(3);const q=custo(N);ligaSombra(true);custo(3);ps.push(['Sombras',d1(max(0,base-q))])}
  const pr=NIV[niv];R.setPixelRatio(pr/2);R.setSize(innerWidth,innerHeight,false);custo(2);const meia=custo(N);mede();custo(2);const b2=custo(N);
  out.push({lugar:c.n,fps,pior,travou:round(or[0]),total:d1((base+b2)/2),meiaResolucao:d1(meia),chamadas:R.info.render.calls,milTriangulos:round(R.info.render.triangles/1000),partes:ps.sort((a,b)=>b[1]-a[1])});
  for(const P of extra.splice(0))tiraPar(P);for(const i of falsas.splice(0))poeIlha({i,m:-1},false)}
  const era=new Map((LOG.med||[]).map(m=>[m.lugar,m]));for(const m of out)era.set(m.lugar,m);LOG.med=[...era.values()];evento('medição feita: '+out.map(m=>m.lugar+' '+m.fps).join(', '))}
 finally{for(const P of extra)tiraPar(P);for(const i of falsas)poeIlha({i,m:-1},false);if(larO&&MINHA&&MINHA.pl!==larO)poePecas(MINHA,larO);J.dia=g.dia;J.fome=g.fo;J.sede=g.se;corpoNaTela();PL.x=g.x;PL.y=g.y;PL.z=g.z;PL.bordo=g.bordo;cy=g.cy;cp=g.cp;cD=g.cd;mede();clima();visiveis();alv.set(PL.x,PL.y+1.45,PL.z);H.g.position.set(PL.x,PL.y,PL.z);camera(.016);segue();medindo=false}
 return out}
const semCena=new Set();
function pintaCenas(){const l=$('lCen');l.textContent='';CENAS.forEach((c,i)=>{const b=el('button',semCena.has(i)?'sec':'',c.n);b.type='button';b.disabled=!podeCena(c);b.setAttribute('aria-pressed',!semCena.has(i));b.onclick=()=>{if(medindo)return;semCena.has(i)?semCena.delete(i):semCena.add(i);pintaCenas()};l.append(b)});const n=CENAS.filter((c,i)=>podeCena(c)&&!semCena.has(i)).length;$('lMede').disabled=!n;$('lMede').textContent='Medir '+n+(n==1?' cenário':' cenários');$('lTudo').textContent=n>1?'Desmarcar todos':'Marcar todos'}
$('lTudo').onclick=()=>{const v=$('lTudo').textContent=='Marcar todos';semCena.clear();if(!v)CENAS.forEach((c,i)=>semCena.add(i));pintaCenas()};
function pintaLog(){
 const r=resumo(),n=$('lNum');n.textContent='';for(const[v,t]of r?[[r.fpsMedio,'fps em média'],[r.fpsPior,'fps no pior segundo'],[r.abaixoDe58+' s','abaixo de 58 fps, em '+r.segundos+' s']]:[['–','fps em média'],['–','fps no pior segundo'],['–','sem amostras ainda']]){const d=document.createElement('div'),b=document.createElement('b');b.textContent=v;d.append(b,t);n.append(d)}
 pintaCenas();if(LOG.med){const b=$('lBar'),vg=v=>String(v).replace('.',',');b.textContent='';b.className='';for(const m of LOG.med){const h=el('p','cen'),q=el('b',m.fps>=57?'bom':m.fps>=40?'medio':'ruim',vg(m.fps)+' fps');h.append(el('span','',m.lugar),q,el('small','',`${vg(m.total)} ms por quadro · pior ${m.pior} ms · ${m.chamadas} desenhos · ${m.milTriangulos} mil triângulos`));b.append(h);const g=el('div','b'),mx=max(m.total,1);for(const[k,v]of m.partes.filter(p=>p[1]>.05).slice(0,5)){const i=el('i'),j=el('i');j.style.width=min(100,v/mx*100)+'%';i.append(j);g.append(el('span','',k),i,el('span','',vg(v)+' ms'))}b.append(g)}}
 {const u=$('lPor');u.textContent='';const p=t=>{const l=document.createElement('li');l.textContent=t;u.append(l)},c=causasQ();if(!c.length)p('Nenhum quadro atrasado até agora.');else{p(`${QF.perd} quadros atrasados de ${QF.tot} (${vg1(QF.perd/QF.tot*100)}%)`);for(const[k,[n]]of c.slice(0,6))p(`${round(n/QF.perd*100)}%: ${k}`);for(const[k,,a,b]of fatosQ().slice(0,3))if(b!=null&&a>b*1.4+.4)p(`Com ${k}: ${vg1(a)}% atrasam. Sem isso: ${vg1(b)}%`)}}const u=$('lQue');u.textContent='';const q=LOG.am.filter(lenta).slice(-12).reverse();for(const a of q){const l=document.createElement('li');l.textContent=`${floor(a[0]/60)}:${String(a[0]%60).padStart(2,'0')} · ${a[13]} · ${a[1]} fps · pior quadro ${a[2]} ms · ${a[16]} · ${a[20]||culpa(a)}`;u.append(l)}if(!q.length){const l=document.createElement('li');l.textContent='Nenhuma queda até agora.';u.append(l)}}
$('fps').onclick=()=>{if(estado!='jogo')return;pintaLog();$('lEst').textContent='';abre('log')};
$('lFecha').onclick=()=>{if(!medindo)abre(null)};
$('lMede').onclick=async()=>{if(medindo)return;const e=$('lEst'),f=$('medE'),q=CENAS.filter((c,i)=>!semCena.has(i));$('lMede').disabled=true;$('log').style.visibility='hidden';f.hidden=false;try{await medirTudo(q,(p,n)=>{f.firstElementChild.textContent=n;f.lastElementChild.textContent='Medindo… '+round(p*100)+'%'});e.textContent='Medido. Use “Copiar log” para enviar.'}catch(x){console.error(x);e.textContent='A medição falhou. Copie o log mesmo assim.';evento('medição falhou: '+x.message)}f.hidden=true;$('log').style.visibility='';$('lMede').disabled=false;pintaLog()};
$('lCopia').onclick=async()=>{try{await navigator.clipboard.writeText(textoLog());$('lEst').textContent='Log copiado. Cole na conversa com o Claude.'}catch(e){$('lEst').textContent='O navegador não deixou copiar.'}};
/* desenha tudo uma vez antes de começar, para não travar na primeira aparição */
function aquece(){const m=[],cs=sol.castShadow,bv=brasa.visible;for(const I of ISL)I.g.updateMatrixWorld(true);enquadra(true);S.traverse(o=>{m.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false});R.setPixelRatio(1);R.setSize(64,64,false);camInicio(0);segue();
 for(const c of[QA.som]){ligaSombra(c);for(const b of[true,false]){brasa.visible=b;R.shadowMap.needsUpdate=SPA.nova=true;pinta()}}
 ligaSombra(cs);SPA.suja=true;for(const[o,v,f]of m){o.visible=v;o.frustumCulled=f}brasa.visible=bv;mede();visiveis(ISL[0].x,ISL[0].z)}
function passo(dt){
 uT.value+=dt;if(estado!='inicio')hora();
 if(estado=='inicio'){J.dia=.1;mares(dt);efeitos(dt);particulas(dt);sons(dt);return}
 if(passando>0&&(passando-=dt)<=0)$('nebla').classList.remove('on');
 if(estado=='jogo')anda(dt);mares(dt);jangada(dt);{const t=performance.now();bichos(dt);TM.inim+=performance.now()-t}tubaroes(dt);natureza(dt);bolsasNoChao();if(estado=='jogo')corpo(dt);flechas(dt);baloes(dt);efeitos(dt);particulas(dt);folhasNoAr(dt);sons(dt)}
// limite de 60: em tela de 60 Hz desenha sempre, em 120 uma vez sim, outra não, e em 90 duas a cada três
let ult=0,proxQd=0;
function quadro(t){requestAnimationFrame(quadro);{const d=t-tQ;tQ=t;if(d>2&&d<200){QI[iQ++%60]=d;if(d<10.2)rapidas++;if(iQ%10==0)HZ=telaHz()||60}}if(trava30&&t-ult<25&&!tamSujo)return;if(limite&&!medindo&&HZ>70){if(t<proxQd-2.5&&!tamSujo)return;proxQd=t-proxQd>30?t+16.667:proxQd+16.667}else proxQd=t+16.667;if(medindo||cgP){ult=t;iniQ=0;return}const real=clamp((t-ult)/1000||.016,.001,.25),contaQ=!!TELAS[estado]&&!document.hidden&&!cgM&&cgE.hidden&&t-ult<900;comecaQ(t,t-ult,contaQ);const mapaA=TM.mapa,hudA=tH;ult=t;if(cgM)cgM.push(real*1000);const t0=performance.now(),n=real>.04?2:1;for(let i=0;i<n;i++)passo(min(.05,real/n));clima();pares(min(.05,real));transmite(real);const t1=performance.now();
 if(VIS)camVisual(real);else if(estado=='inicio')camInicio(uT.value,real);else{camera(min(.05,real));miraViva(min(.05,real));if(estado=='jogo')tela(real);else if(estado=='carta')cartaViva(real);placas()}segue();const t2=performance.now();sombraQ();const somF=sombra&&SPA.nova?1:0;gpuIni();pinta();gpuFim();tamSujo=false;const t3=performance.now(),hudF=tH>hudA?4:0;
 TM.regras+=t1-t0;TM.painel+=t2-t1;TM.desenho+=t3-t2;desempenho(real);if(tamSujo&&!medindo){tamSujo=false;segue();pinta()}aosPoucos();acabaQ(t0,t1,t2,t3,max(0,TM.mapa-mapaA),somF|hudF,contaQ);FEZ_=FEZ.slice();FEZ.length=0}

/* mar de demonstração atrás da tela de início; também serve para preparar todos os materiais */
proxDica();poeCarga(.5,'Preparando o mar');await folga();
montaMar([{i:0,m:0,e:[0,0,0],d:{n:'·',o:1,f:9,p:0,v:1,s:0,c:0,b:0,u:0}},{i:NCASA,m:6,e:[0,0,0]},{i:NCASA+3,m:9,e:[0,0,0]},{i:7,m:2,e:[0,0,0],d:{n:'·',o:0,f:0,p:0,v:1,s:0,c:0,b:2}},{i:NCASA+4,m:8,e:[0,0,0]}]);poeCarga(.7);await folga();
agua();clima();mares(0);H.g.visible=jg.g.visible=fant.visible=false;vistaJangada();ferramenta();bolsa();
{for(const I of ISL)enfeita(I);detalhe({i:NCASA,h:[],c:[[6,6,0,0]]});const e=FB.map((_,k)=>criaB(-1-k,k,LUG[NCASA]));poeBolsa([-1,0,0,'']);const px=[0,1,2,3].map(s=>{const P=criaPar(-1-s);vestePar(P,s,1,'·');return P});aquece();px.forEach(P=>tiraPar(P));e.forEach(tiraB);tiraBolsa(-1)}   // todos os modelos prontos antes do jogo
/* modelos que ainda podem aparecer: piratas e outros cortes de roupa. Um de cada vez, só na tela de início; montar no meio do jogo travava 0,16 s. O que sobrar é feito na tela de carregamento (constroiMar) */
MONTA.push(...[1,2,5].map(n=>()=>{if(QL)pessoaGeo(4,0,null,false,n)}),...[[0,0,1],[1,0],[1,0,1],[0,2],[1,1],[1,2],[0,1],[0,2,1],[1,1,1],[1,2,1],[0,1,1]].map(a=>()=>molde(a[0],a[1],a[2],'',QL)));
{const f=()=>{if(!MONTA.length)return;if(estado=='inicio'&&!cgP&&!CARR)MONTA.shift()();setTimeout(f,350)};setTimeout(f,1000)}
for(const fi of[0,1])for(const k of[0,1,2])for(const v of[0,1,2])preparaG(k,v,!!fi,0);for(const[s,v]of[[0,1],[1,1],[2,1],[3,1],[0,3],[1,3],[2,3],[3,3],[4,3],[0,7],[1,7],[2,7],[3,7],[0,0],[1,0],[2,0],[3,0]])prepara('J'+s+'.'+v+'.0','jangada simples',()=>MJ[s+'.'+v+'.0'],()=>moldeJP(s,v,0));   // o modelo simples de cada animal, e as jangadas simples, para nada chegar no meio do jogo sem estar pronto
H.g.visible=jg.g.visible=true;for(const o of[H.g,jg.g])o.position.y=-50;fant.position.y=-50;
PH=leve?.3:.16;pintaQual();evento('qualidade '+nomeQ());
// o chão das outras formas de ilha é preparado aos poucos, enquanto a pessoa está na tela de início
{let i=0;const f=()=>{if(cgP)return;if(i<MOLDES.length){const m=MOLDES[i++];terreno(m);moldeA(m);enfeiteDe(m);setTimeout(f,60)}};setTimeout(f,400)}
poeCarga(1);await folga();mundoOk=true;recado('');trava(false);pintaEntrada();fechaCarga();addEventListener('keydown',e=>{if(e.key=='Enter'&&estado=='inicio'&&!VIS&&conta&&!$('jogar').disabled&&!$('en').hidden&&document.activeElement===document.body){e.preventDefault();$('jogar').click()}});
window.ilhas={sons,EV:()=>EV,lugEv,ESC:()=>ESC,NAV,racha,vg:vigia,carr:()=>!!CARR||cgP,GD,pisa,dest:()=>DEST,sel:()=>SEL,pessoaEm,seleciona,poe:poeIlha,PAR,BI,BOL,LUG,J,PL,B,K,U,S,R,cam,FIX,LOG,ilhas:()=>ISL,minha:()=>MINHA,vaga:()=>VAGA,marN:()=>marN,conta:()=>conta,atraso,poeQual,qual:()=>QL,leve:()=>leve,quadro,sombraQ,visiveis,passo,camera,clima,segue,tela,placas,pares,transmite,golpe,usa,opcoes,constroi,guarda,meta,alt,chaoEm,abre,medirTudo,texto:textoLog,avalia,niv:()=>niv,estado:()=>estado,ws:()=>ws,manda,olhar:(a,b)=>{cy=a;cp=b},desenha:pinta,noMar,aosPoucos,fila:()=>FILA.length};
if(!window.semCiclo)requestAnimationFrame(quadro)}
}

