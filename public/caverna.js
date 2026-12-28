'use strict';
/* A caverna da Ilha do Abismo (28/12, pedido do dono). O formato (salas, túneis, tochas, baús) sai de escava, em mundo.js; as regras estão em servidor/caverna.js. Aqui é só o desenho.
   faz(m, q): o chão, as paredes e o teto, em pedaços de 24 m (só os que estão perto e na vista são desenhados), com a luz das tochas já pintada nos pontos. Um material só (mPe), sem sombra: custa bem menos que uma ilha.
   q: 0 Leve, 1 Média, 2 Alta. boca(q): o portal de pedra na ilha de cima. planta(m): o mapinha. tapa e teto: para a câmera não entrar na pedra. */
window.MODELO_CAVERNA = ({ T, uT, uF, Mundo, P, junta, rochedo, PI, ss, lerp, clamp, hash, ruido }) => {
  const { cavD, veCava } = Mundo, { sin, cos, min, max, abs, floor, ceil, hypot, exp, sqrt, round } = Math, PED = 24;
  // o chão, sem a parede
  function chao(m, x, z) { const g = 1.5, a = (x - m.x0) / g, b = (z - m.x0) / g, i = clamp(floor(a), 0, m.N - 2), j = clamp(floor(b), 0, m.N - 2), u = clamp(a - i, 0, 1), v = clamp(b - j, 0, 1), q = j * m.N + i, Y = m.Y; return lerp(lerp(Y[q], Y[q + 1], u), lerp(Y[q + m.N], Y[q + m.N + 1], u), v); }
  // altura do vão, pela distância até a parede: baixo nos túneis, alto no meio das salas
  const vao = d => d < 0 ? 2.35 + 2.7 * (1 - exp(d * .55)) + .28 * max(0, -d - 2) : 2.35 - 1.5 * d, teto = (m, x, z) => chao(m, x, z) + vao(cavD(m, x, z));
  const tapa = (m, x, y, z) => { const d = cavD(m, x, z); if (d > -.22) return true; const c = chao(m, x, z); return y > c + vao(d) - .45 || y < c + .22; };

  /* ── material da pedra. aL: a luz das tochas (rgb) e o brilho próprio (a). uPl e uPc: a tocha de quem joga ── */
  const uPl = { value: new T.Vector3() }, uPc = { value: new T.Color(1.55, .92, .46) }, FUNDO = new T.Color(.008, .010, .018), MAT = [];
  const mPe = q => MAT[q] || (MAT[q] = new T.ShaderMaterial({
    uniforms: { uT, uF, uPl, uPc, uFu: { value: FUNDO } }, defines: { NV: q }, side: T.DoubleSide,
    vertexShader: `attribute vec3 color;attribute vec4 aL;varying vec3 vP,vN,vC;varying vec4 vL;void main(){vC=color;vL=aL;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform float uT;uniform vec2 uF;uniform vec3 uPl,uPc,uFu;varying vec3 vP,vN,vC;varying vec4 vL;
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+e.yyy),f.x),f.y),f.z);}
void main(){vec3 n=normalize(vN),b=vC,d=uPl-vP;float L=length(d),r=.5,dc=distance(vP,cameraPosition),br=step(.01,vL.a);d/=L;
#if NV>0
 vec3 g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,n)<0.)g=-g;n=normalize(mix(n,g,.60*(1.-br)));r=n3(vP*1.45);b*=mix(.74+.52*r,1.,br);
#endif
#if NV>1
 float p=smoothstep(26.,10.,dc)*(1.-br);float a=n3(vP*5.1);b*=1.+(a-.5)*.5*p;b*=1.-.16*p*smoothstep(.55,.9,sin(vP.y*4.3+r*6.));n=normalize(n+(vec3(a,n3(vP*5.1+vec3(9.,1.,4.)),n3(vP*5.1+vec3(3.,17.,8.)))-.5)*.75*p);
#endif
 float at=smoothstep(15.,1.,L);at*=at*(.55+.45*at);float fl=.90+.06*sin(uT*8.3+vP.x*.6)+.05*sin(uT*13.1+vP.z*.5);
 vec3 c=b*(vec3(.034,.042,.070)*(.70+.30*n.y)+vL.rgb*fl+uPc*(.26+.74*max(dot(n,d),0.))*at)+b*vL.a;
#if NV>1
 c+=uPc*pow(max(dot(n,normalize(normalize(cameraPosition-vP)+d)),0.),30.)*at*.16*r*(1.-br);
#endif
 c=mix(c,uFu,smoothstep(uF.x,uF.y,dc));gl_FragColor=vec4(pow(1.-exp(-c*1.9),vec3(.4545)),1.);}` }));
  // chama das tochas: quadros que olham para a câmera, todos numa malha
  const mCh = new T.ShaderMaterial({
    uniforms: { uT, uF }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `uniform float uT;attribute vec3 aC;varying vec2 vU;varying float vS,vD;void main(){vU=aC.xy;vS=aC.z;vec4 p=modelViewMatrix*vec4(position,1.);p.x+=aC.x*.34+sin(uT*7.+aC.z*9.)*.05*(aC.y+.2);p.y+=(aC.y+.72)*.46*(1.+.09*sin(uT*11.+aC.z*5.));vD=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform float uT;uniform vec2 uF;varying vec2 vU;varying float vS,vD;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec2 p=vU;float y=p.y*.5+.5,w=(n(vec2(p.x*2.6+vS*7.,p.y*2.2-uT*3.4))-.5)*.75*y;p.x+=w;float r=mix(.62,.05,pow(y,.75))*smoothstep(0.,.16,y),f=smoothstep(r,r*.25,abs(p.x))*smoothstep(1.,.72,y);vec3 c=mix(vec3(1.,.27,.03),vec3(1.,.86,.42),f*smoothstep(1.,.1,y));float hl=exp(-dot(vU,vU)*2.6)*.22;gl_FragColor=vec4((c*f*1.25+vec3(1.,.42,.10)*hl)*smoothstep(uF.y,uF.x,vD),1.);}`
  });
  // o facho de claridade que desce pela saída
  const mFa = new T.ShaderMaterial({ uniforms: { uT, uF }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: `varying vec2 vU;varying float vD;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}`, fragmentShader: `uniform float uT;uniform vec2 uF;varying vec2 vU;varying float vD;void main(){float a=(.5+.5*vU.y)*(.72+.28*sin(vU.x*25.+uT*.5)*sin(vU.x*13.-uT*.3));gl_FragColor=vec4(vec3(.62,.82,1.)*a*.30*smoothstep(uF.y,uF.x*.5,vD)*smoothstep(.0,.12,vU.y),1.);}` });
  const chamas = l => { const p = [], c = [], x = []; l.forEach(([a, b, d], i) => { for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(a, b, d); c.push(u, v, hash(i, 3)); } x.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(c, 3)); g.setIndex(x); g.computeBoundingSphere(); g.boundingSphere.radius += 1; const o = new T.Mesh(g, mCh); o.renderOrder = 9; return o; };

  /* ── a malha ── */
  const lin = h => new T.Color(h), ALTO = [lin('#8a7258'), lin('#6f6072')], BAIXO = [lin('#4a6a80'), lin('#38465c')], BRI = lin('#38f0d0'), MAD = lin('#6b4526'), FER = lin('#4c5058'), COR = new T.Color(), VEL = [1.9, .98, .40];
  function* faz(m, q) {
    const c = [1.5, 1, .75][q], N = round((m.r * 2 + 4) / PED) * PED, X0 = -N / 2, n = N / c, cor = (x, y, z, ch) => { const k = clamp((y - 3) / 30, 0, 1); return COR.copy(BAIXO[ch]).lerp(ALTO[ch], ss(.05, .95, k + (ruido(x * .09, z * .09) - .5) * .3)); };
    const G = new T.Group(), D = new Float32Array((n + 1) * (n + 1)), Y = new Float32Array((n + 1) * (n + 1)); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = X0 + i * c, z = X0 + j * c; D[j * (n + 1) + i] = cavD(m, x, z); Y[j * (n + 1) + i] = chao(m, x, z); } yield;
    // cogumelos que brilham, nos cantos
    const cog = []; for (let k = 0; k < 900 && cog.length < 46; k++) { const x = (hash(k, 3) - .5) * m.r * 2, z = (hash(k, 7) - .5) * m.r * 2, d = cavD(m, x, z); if (d > -.35 || d < -1.1 || cog.some(o => hypot(o[0] - x, o[2] - z) < 5) || m.tocha.some(t => hypot(t[0] - x, t[1] - z) < 5)) continue; cog.push([x, chao(m, x, z), z, .7 + hash(k, 9) * .7]); }
    const TO = m.tocha.map(([x, z, r]) => [x + sin(r) * .32, chao(m, x, z) + 2.12, z + cos(r) * .32, r, x, z]), [sx, sz] = m.saida, sy = chao(m, sx, sz);
    const luz = (x, y, z, nx, ny, nz) => {      // a luz pintada em um ponto
      let r = 0, g = 0, b = 0; for (const t of TO) { const dx = t[0] - x, dy = t[1] + .25 - y, dz = t[2] - z, d = sqrt(dx * dx + dy * dy + dz * dz); if (d > 11) continue; let k = (.30 + .70 * max(0, (nx * dx + ny * dy + nz * dz) / (d + .01))) / (1 + .16 * d * d) * ss(11, 7, d); if (k < .012 || d > 3 && !veCava(m, t[0] + sin(t[3]) * .5, t[2] + cos(t[3]) * .5, x, z)) continue; k *= 1.55; r += VEL[0] * k; g += VEL[1] * k; b += VEL[2] * k; }
      for (const o of cog) { const d = hypot(o[0] - x, o[1] + .3 - y, o[2] - z); if (d < 4) { const k = .55 / (1 + d * d * .9) * ss(4, 2, d); r += .15 * k; g += .95 * k; b += .85 * k; } } { const d = hypot(sx - x, sz - z), k = .85 * ss(5.5, .5, d) * max(.25, ny); r += .60 * k; g += .82 * k; b += k; } return [r, g, b];
    };
    const np = N / PED, ce = PED / c;
    for (let bj = 0; bj < np; bj++) for (let bi = 0; bi < np; bi++) {
      const pos = [], nor = [], col = [], aL = [], idx = [], W = ce + 3, junt = (p, nn, C, br = 0) => { const L = br ? [0, 0, 0] : luz(p[0], p[1], p[2], nn[0], nn[1], nn[2]); pos.push(...p); nor.push(...nn); col.push(C.r, C.g, C.b); aL.push(...L, br); return pos.length / 3 - 1; };
      for (const te of [0, 1]) {
        const PX = new Float32Array(W * W * 3), NX = new Float32Array(W * W * 3), V = new Int32Array(W * W).fill(-1), dd = new Float32Array(W * W), out = new Float32Array(W * W);
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
          const I = clamp(bi * ce + i - 1, 0, n), J = clamp(bj * ce + j - 1, 0, n), q_ = J * (n + 1) + I, d = D[q_], x = X0 + I * c, z = X0 + J * c, k = j * W + i, a = ruido(x * .9 + 3, z * .9), b = ruido(x * .83 + 17, z * .87 + 5), e = ruido(x * .37 + 31, z * .41 + te * 9), w = ss(-.4, .8, d); dd[k] = d;
          const ych = Y[q_] + 7 * ss(.20, 1.55, d) + (a - .5) * (.10 + .8 * w), yte = Y[q_] + vao(d) + (e - .5) * 1.5 * ss(-.2, -2.2, d) + (a - .5) * .7; PX[k * 3] = x + (b - .5) * c * .75 * w; PX[k * 3 + 1] = te ? yte : ych; PX[k * 3 + 2] = z + (e - .5) * c * .75 * w; out[k] = te ? ych - yte : ych - yte;
        }
        const usa = (a, b, e) => min(dd[a], dd[b], dd[e]) < 1.1 && min(out[a], out[b], out[e]) < .5;
        const tri = []; for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + 1, e = a + W, f = e + 1, dentro = i > 0 && j > 0 && i <= ce && j <= ce; for (const t of (i + j) & 1 ? [[a, e, b], [b, e, f]] : [[a, e, f], [a, f, b]]) { if (!usa(...t)) continue; const [A, B, C] = t.map(v => v * 3), ux = PX[B] - PX[A], uy = PX[B + 1] - PX[A + 1], uz = PX[B + 2] - PX[A + 2], vx = PX[C] - PX[A], vy = PX[C + 1] - PX[A + 1], vz = PX[C + 2] - PX[A + 2], s = te ? -1 : 1, nx = (uy * vz - uz * vy) * s, ny = (uz * vx - ux * vz) * s, nz = (ux * vy - uy * vx) * s; for (const v of [A, B, C]) { NX[v] += nx; NX[v + 1] += ny; NX[v + 2] += nz; } if (dentro) tri.push(te ? [t[0], t[2], t[1]] : t); } }
        for (const t of tri) for (const k of t) { if (V[k] < 0) { const l = hypot(NX[k * 3], NX[k * 3 + 1], NX[k * 3 + 2]) || 1, p = [PX[k * 3], PX[k * 3 + 1], PX[k * 3 + 2]], nn = [NX[k * 3] / l, NX[k * 3 + 1] / l, NX[k * 3 + 2] / l], C = cor(p[0], p[1], p[2], 0), pl = te ? 0 : ss(.75, .97, nn[1]) * ss(.2, -.6, dd[k]); if (pl) C.lerp(cor2(p), pl); C.multiplyScalar((te ? .62 : .85) * lerp(1, .55, ss(-1.1, .2, dd[k]) * (te ? 1 : pl))); V[k] = junt(p, nn, C); } idx.push(V[k]); }
      }
      function cor2(p) { return new T.Color().copy(BAIXO[1]).lerp(ALTO[0], ss(0, 1, (p[1] - 3) / 30)).multiplyScalar(1.18); }
      yield;
      // cone de pedra: do teto (s -1) ou do chão (s 1)
      const cone = (x, y, z, r, h, s, C) => { const L = q ? [5, 7][q - 1] : 4, a0 = hash(x, z) * 6, b = junt([x + (hash(x, 1) - .5) * r, y + s * h, z + (hash(z, 1) - .5) * r], [0, s, 0], C), v = []; for (let k = 0; k < L; k++) { const a = a0 + k / L * 2 * PI, R = r * (.8 + .4 * hash(k, x)); v.push(junt([x + cos(a) * R, y - s * .25, z + sin(a) * R], [cos(a), .2 * s, sin(a)], C)); } for (let k = 0; k < L; k++) s > 0 ? idx.push(b, v[(k + 1) % L], v[k]) : idx.push(b, v[k], v[(k + 1) % L]); };
      const caixa = (p, u, v, w, C) => { for (const [a, b, e, s] of [[u, v, w, 1], [u, v, w, -1], [v, w, u, 1], [v, w, u, -1], [w, u, v, 1], [w, u, v, -1]]) { const l = hypot(...e), nn = e.map(t => t / l * s), V_ = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => junt([0, 1, 2].map(k => p[k] + a[k] * i + b[k] * j + e[k] * s), nn, C)); s > 0 ? idx.push(V_[0], V_[1], V_[2], V_[0], V_[2], V_[3]) : idx.push(V_[0], V_[2], V_[1], V_[0], V_[3], V_[2]); } };
      const x0 = X0 + bi * PED, z0 = X0 + bj * PED, aqui = (x, z) => x >= x0 && x < x0 + PED && z >= z0 && z < z0 + PED, nc = [26, 60, 110][q];
      for (let k = 0; k < nc; k++) { const x = x0 + hash(k + bi * 31, bj + 2.3) * PED, z = z0 + hash(k + bj * 17, bi + 9.1) * PED, d = cavD(m, x, z), e = hash(k, bi * 7 + bj); if (d > -.35) continue; const y = chao(m, x, z); if (d < -.9 && e < .75) { const h = (.35 + 1.1 * hash(k, 5.5)) * min(1, (vao(d) - 2.4) / 1.6), C = cor(x, y + 4, z, 0).multiplyScalar(.75).clone(); cone(x, y + vao(d) + (ruido(x * .37 + 31, z * .41 + 9) - .5) * 1.5 * ss(-.2, -2.2, d), z, .10 + .20 * hash(k, 8.2), h, -1, C); } else if (d > -.95 && !m.tocha.some(t => hypot(t[0] - x, t[1] - z) < 1.2)) cone(x, y, z, .12 + .20 * hash(k, 8.2), .3 + .9 * hash(k, 5.5), 1, cor(x, y, z, 0).clone()); }
      for (const [x, y, z, e] of cog) if (aqui(x, z)) for (let k = 0; k < [3, 5, 7][q]; k++) { const a = k * 2.4, r = .10 + .07 * k, X = x + cos(a) * r, Z = z + sin(a) * r, h = e * (.10 + .20 * hash(k, x)), R = e * (.05 + .06 * hash(k, z)); cone(X, y, Z, R * .4, h, 1, COR.set('#b8d8d0').clone()); const L = q ? 6 : 4, b = junt([X, y + h + R * .7, Z], [0, 1, 0], BRI, 1.1), v = []; for (let i = 0; i < L; i++) { const g = i / L * 2 * PI; v.push(junt([X + cos(g) * R, y + h, Z + sin(g) * R], [cos(g), .4, sin(g)], BRI, .55)); } for (let i = 0; i < L; i++) idx.push(b, v[(i + 1) % L], v[i]); }
      for (const [x, y, z, r, wx, wz] of TO) if (aqui(wx, wz)) { const s = sin(r), o = cos(r); caixa([x - s * .10, y - .30, z - o * .10], [o * .035, 0, -s * .035], [s * .11, .36, o * .11], [s * .035, -.012, o * .035], MAD); caixa([x - s * .02, y - .02, z - o * .02], [o * .065, 0, -s * .065], [0, .05, 0], [s * .065, 0, o * .065], FER); caixa([x - s * .22, y - .46, z - o * .22], [o * .05, 0, -s * .05], [0, .09, 0], [s * .12, 0, o * .12], FER); }
      if (aqui(sx, sz)) { const r = m.saida[2], s = sin(r), o = cos(r), al = teto(m, sx, sz) - sy + 1.2, bx = sx - s * .4, bz = sz - o * .4; for (const l of [-.36, .36]) caixa([bx + o * l, sy + al / 2, bz - s * l], [o * .05, 0, -s * .05], [0, al / 2, 0], [s * .05, 0, o * .05], MAD); for (let y = .35; y < al; y += .38) caixa([bx, sy + y, bz], [o * .38, 0, -s * .38], [0, .03, 0], [s * .03, 0, o * .03], MAD); }
      yield; if (!idx.length) continue; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('aL', new T.Float32BufferAttribute(aL, 4)); g.setIndex(idx); g.computeBoundingSphere(); const o = new T.Mesh(g, mPe(q)); o.userData.pc = [x0 + PED / 2, z0 + PED / 2]; G.add(o);
    }
    G.add(chamas(TO.map(t => [t[0], t[1] + .02, t[2]]))); { const h = teto(m, sx, sz) - sy + 1, g = new T.CylinderGeometry(.75, 1.75, h, 18, 1, true).translate(sx, sy + h / 2, sz), o = new T.Mesh(g, mFa); o.renderOrder = 8; G.add(o); } G.userData.q = q; return G;
  }
  // só os pedaços perto de quem joga
  function perto(G, x, z, R = 46) { for (const o of G.children) if (o.userData.pc) o.visible = hypot(o.userData.pc[0] - x, o.userData.pc[1] - z) < R + PED * .75; }
  function larga(G) { for (const o of G.children) o.geometry.dispose(); }

  /* ── o portal na ilha de cima: dois montes de pedra, uma viga de rocha, o vão escuro e duas tochas. Origem no meio do vão, virado para +z ── */
  function boca(q) {
    const d = [0, 1, 2][q], l = [], pe = (r, e, x, y, z, s, c = '#96909c') => l.push(P(rochedo(r, e, r * .2, s, d, 7), c, [x, y, z], [0, s, 0])); for (const s of [-1, 1]) { pe(1.25, [1, .9, .95], s * 2.45, .35, .2, 11 + s, '#a39da6'); pe(1.05, [.95, 1, .9], s * 2.35, 1.65, 0, 21 + s); pe(.95, [1, .95, .95], s * 2.15, 2.85, -.1, 31 + s, '#8a8590'); pe(.55, [1, .8, 1], s * 3.5, .2, 1.1, 41 + s, '#a39da6'); pe(1.7, [1, 1, .9], s * 3.9, 1.2, -1.6, 51 + s, '#7d7883'); }
    pe(1.25, [1.45, .66, .95], -.85, 3.95, -.1, 61, '#948f9b'); pe(1.2, [1.45, .70, .95], .95, 4.02, -.05, 71, '#9c97a2'); pe(.85, [1, .9, .9], 0, 4.75, -.2, 81, '#87828d'); pe(2.4, [1.5, .8, .9], 0, 5.1, -2.6, 91, '#7d7883');
    // degraus que descem para o escuro, e os suportes das tochas
    for (let k = 0; k < 4; k++) l.push(P(new T.BoxGeometry(2.7, .30, .62), ['#7d7982', '#5b5861', '#3c3a43', '#23222a'][k], [0, .02 - k * .20, .45 - k * .60])); for (const s of [-1, 1]) { l.push(P(new T.CylinderGeometry(.05, .04, .85, 5 + q), '#6b4526', [s * 1.62, 2.05, .85], [.35, 0, 0])); l.push(P(new T.CylinderGeometry(.10, .08, .12, 5 + q), '#4c5058', [s * 1.62, 2.40, .98], [.35, 0, 0])); }
    const G = new T.Group(), pd = new T.Mesh(junta(l)); pd.castShadow = pd.receiveShadow = true; G.add(pd);
    // o vão: de fora para dentro fica preto
    const g = new T.BufferGeometry(), p = [], c = [], x = [], arco = (z, e) => { for (let k = 0; k <= 10; k++) { const a = PI * k / 10; p.push(-cos(a) * 1.75 * e, k === 0 || k === 10 ? -.9 : 1.2 + sin(a) * 2.35 * e, z); const v = z > -.5 ? .085 : .008; c.push(v, v * .95, v * 1.1); } }; arco(-.1, 1.12); arco(-1.5, .9); for (let k = 0; k < 10; k++) x.push(k, k + 1, k + 11, k + 1, k + 12, k + 11); const m0 = p.length / 3; p.push(0, .6, -1.5); c.push(.004, .004, .006); for (let k = 0; k < 11; k++) x.push(m0, 11 + k, 11 + (k + 1) % 11); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(x); G.add(new T.Mesh(g, mVao)); G.add(chamas([[-1.62, 2.44, 1.0], [1.62, 2.44, 1.0]])); return G;
  }
  const mVao = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false });

  /* ── o mapinha: a planta da caverna, clara em cima e escura no fundo ── */
  const MAPAS = new Map(); function planta(m) { let k = MAPAS.get(m.i); if (k) return k; const e = 2, n = m.r * 2 * e; k = document.createElement('canvas'); k.width = k.height = n; const g = k.getContext('2d'), o = g.createImageData(n, n), a = o.data; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / e - m.r, z = j / e - m.r, d = cavD(m, x, z); if (d > .9) continue; const h = clamp((chao(m, x, z) - 3) / 30, 0, 1), q = (j * n + i) * 4, b = ss(-.1, -.8, d); a[q] = lerp(28, lerp(58, 214, h), b); a[q + 1] = lerp(24, lerp(96, 178, h), b); a[q + 2] = lerp(34, lerp(150, 122, h), b); a[q + 3] = 255 * ss(.9, .4, d); } g.putImageData(o, 0, 0); MAPAS.set(m.i, k); return k; }
  return { faz, perto, larga, boca, planta, tapa, teto, chao, uPl, uPc, mats: q => [mPe(q), mCh, mFa, mVao], FUNDO };
};
