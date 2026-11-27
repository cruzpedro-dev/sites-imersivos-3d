import * as THREE from 'three';

/* =====================================================================
   Efeitos: partículas de luz e preloader.
   (Camada 4 acrescenta folhas, brilho/bloom e cursor.)
   ===================================================================== */

// Pontinhos de luz subindo devagar em volta da árvore.
export function criarParticulas(qtd = 260) {
  const rnd = Math.random;
  const pos = new Float32Array(qtd * 3), vel = new Float32Array(qtd), fase = new Float32Array(qtd), tam = new Float32Array(qtd);
  for (let i = 0; i < qtd; i++) {
    const ang = rnd() * Math.PI * 2, raio = 0.4 + Math.pow(rnd(), 0.7) * 3.2;
    pos[i * 3] = Math.cos(ang) * raio;
    pos[i * 3 + 1] = rnd() * 5.5;
    pos[i * 3 + 2] = Math.sin(ang) * raio;
    vel[i] = 0.08 + rnd() * 0.22;
    fase[i] = rnd() * 6.2832;
    tam[i] = 0.5 + rnd() * 1.2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aVel', new THREE.BufferAttribute(vel, 1));
  g.setAttribute('aFase', new THREE.BufferAttribute(fase, 1));
  g.setAttribute('aTam', new THREE.BufferAttribute(tam, 1));

  const uniformes = { uTempo: { value: 0 }, uOpacidade: { value: 0 }, uPixel: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uniformes,
    // fundo claro: mistura normal (a "aditiva" some no claro)
    transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    vertexShader: `
      attribute float aVel; attribute float aFase; attribute float aTam;
      uniform float uTempo; uniform float uPixel;
      varying float vAlfa; varying float vFase;
      void main(){
        vec3 p = position;
        p.y = mod(position.y + uTempo * aVel, 5.5);
        p.x += sin(uTempo * 0.5 + aFase) * 0.18;
        p.z += cos(uTempo * 0.4 + aFase) * 0.18;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aTam * uPixel * 26.0 / -mv.z;
        vAlfa = smoothstep(0.0, 0.8, p.y) * (1.0 - smoothstep(4.0, 5.5, p.y));
        vFase = aFase;
      }`,
    fragmentShader: `
      uniform float uOpacidade; varying float vAlfa; varying float vFase;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        // pólen dourado e alguns pontos verdes (cor da marca)
        vec3 cor = mix(vec3(1.0, 0.72, 0.25), vec3(0.18, 0.45, 0.28), step(4.6, vFase));
        gl_FragColor = vec4(cor, a * vAlfa * uOpacidade * 0.85);
      }`
  });
  const pontos = new THREE.Points(g, mat);
  pontos.frustumCulled = false;
  return { pontos, uniformes };
}

// Cursor personalizado: anel verde que segue o mouse com atraso e cresce sobre links.
// Só em computador com mouse e para quem não pediu "reduzir movimento".
export function iniciarCursor(reduzMovimento) {
  if (reduzMovimento || !matchMedia('(pointer: fine)').matches) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.innerHTML = '<i></i>';
  document.body.appendChild(c);
  document.body.classList.add('com-cursor');
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
  document.addEventListener('mouseover', (e) => c.classList.toggle('sobre-link', !!e.target.closest('a, button')));
  document.addEventListener('mouseleave', () => { x = y = -100; });
  gsap.ticker.add(() => {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    c.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
  });
}

// Botão magnético: é "puxado" pelo mouse quando ele chega perto e volta com elástico.
export function iniciarBotaoMagnetico(botao, aoClicar) {
  if (!botao) return;
  botao.addEventListener('click', aoClicar);
  if (!matchMedia('(pointer: fine)').matches) return;
  botao.addEventListener('mousemove', (e) => {
    const r = botao.getBoundingClientRect();
    gsap.to(botao, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
  });
  botao.addEventListener('mouseleave', () => gsap.to(botao, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
}

// Preloader: contador 0 → 100 e cortina roxa que sobe.
// "pronto" = promessa de que as fontes carregaram; "aoAbrir" roda quando a cortina sobe.
export function iniciarPreloader(pronto, aoAbrir) {
  const el = document.getElementById('preloader');
  if (!el) { aoAbrir(); return; }
  const num = el.querySelector('.pl-num');
  const cont = { v: 0 };
  const mostrar = () => { num.textContent = Math.round(cont.v); };
  gsap.to(cont, { v: 86, duration: 1.4, ease: 'power2.out', onUpdate: mostrar });
  const minimo = new Promise((r) => setTimeout(r, 1400));
  const limite = new Promise((r) => setTimeout(r, 4000));   // fontes lentas não travam a abertura
  Promise.all([Promise.race([pronto, limite]), minimo]).then(() => {
    gsap.timeline()
      .to(cont, { v: 100, duration: 0.45, ease: 'power1.out', onUpdate: mostrar, overwrite: true })
      .to(el, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=0.1')
      .add(aoAbrir, '-=0.6')
      .add(() => el.remove());
  });
}
