await p.click('#jogar');await p.waitForFunction(()=>window.ilhas.estado()!='inicio'&&!window.ilhas.carr(),null,{timeout:100000});return 'entrou'
