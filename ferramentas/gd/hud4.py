import json
L={1:'pe',2:'deitado',3:'pc'}
base=open('/tmp/gd/pega.js').read().replace('const m=mg||12','const m=0')
for i,n in L.items():
    s="await p.evaluate(()=>{const q=document.getElementById('inicio');q.hidden=false});await new Promise(r=>setTimeout(r,300));{const LAY='%s';const L_=[['fundo','#inicio','#inicio>*']];"%n+base.replace('return JSON.stringify(out)',"await p.evaluate(()=>{document.getElementById('inicio').hidden=true});return JSON.stringify(out)")+'}'
    open(f'/tmp/gd/pf{i}.js','w').write(s)
